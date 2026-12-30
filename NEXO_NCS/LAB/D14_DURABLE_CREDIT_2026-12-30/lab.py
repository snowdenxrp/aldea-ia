"""Disposable D14 model. Linux, Python 3.12, no product connections."""
import json, os, sqlite3, struct, hashlib, tempfile, multiprocessing as mp, signal
from pathlib import Path
MAX=2**53-1
S=json.loads(Path('shapes.json').read_bytes())
D=S['steps']
R=S['ceiling']
Z=[0]*len(R)
N=['C_bytes','J_bytes','missions','effectJournal','executions','attempts','entries',
   'C_revisions','J_revisions','snapshot_nodes','snapshot_raw','projection_nodes','projection_raw']
PH=['AVAILABLE','HOLD','ADMIT','PREPARED','APPEND','LINEAGE','OBSERVE','OUTCOME','STOP_RELEASE_UNKNOWN']
ID=('root-one','instance-one','C-one','J-one',7,'A',S['op'],'v1')
def meter(x):
    if type(x)==str:return 0,len(x.encode())
    if type(x) not in (list,dict):return 0,0
    pairs=[meter(v) for v in (x.values() if type(x)==dict else x)]
    return 1+sum(a for a,b in pairs),sum(b for a,b in pairs)+(sum(len(k.encode()) for k in x) if type(x)==dict else 0)
def usage(c,j):
    a,b=json.loads(c),json.loads(j)
    s=a['snapshot']
    mem={'version':4,'nexo':{k:s[k] for k in ['missions','attempts','doNotRepeat','executions','effectJournal']}}
    assert not s['doNotRepeat']
    return [len(c.encode()),len(j.encode()),*[len(s[k]) for k in N[2:6]],len(b['entries']),
            a['storeRevision'],b['storeRevision'],*meter(s),*meter(mem)]
def sub(a,b):return [x-y for x,y in zip(a,b,strict=True)]
def add(a,b):return [x+y for x,y in zip(a,b,strict=True)]
U0=usage(**D[0])
LIMIT=add(U0,R)
assert LIMIT[7:9]==[MAX,MAX] and max(LIMIT)<=MAX
def connect(path):
    db=sqlite3.connect(path.as_uri()+'?mode=rw',uri=True,timeout=0,isolation_level=None)
    db.execute('PRAGMA synchronous=FULL')
    assert db.execute('pragma synchronous').fetchone()==(2,)
    assert db.execute('pragma journal_mode').fetchone()==('delete',)
    return db
def init(path,short=None,legacy=False):
    assert not path.exists()
    db=sqlite3.connect(path,isolation_level=None)
    db.execute('pragma journal_mode=delete')
    db.execute('pragma synchronous=full')
    db.executescript('''BEGIN IMMEDIATE;
    CREATE TABLE gate(id INTEGER PRIMARY KEY CHECK(id=1),phase INTEGER, binding TEXT, debt INTEGER,lim TEXT,credit TEXT,slots BLOB CHECK(length(slots)=256));
    CREATE TABLE docs(id INTEGER PRIMARY KEY CHECK(id=1),c TEXT,j TEXT);''')
    lim=LIMIT.copy()
    if short!=None:lim[short]-=1
    db.execute("insert into gate values(1,0,?,?,?,?,zeroblob(256))",(json.dumps(ID),int(legacy),json.dumps(lim),json.dumps(Z)))
    db.execute('insert into docs values(1,?,?)',(D[0]['c'],D[0]['j']))
    db.commit();db.close()
def readgate(db):
    p,b,debt,lim,r,slots=db.execute("select phase,binding,debt,lim,credit,slots from gate").fetchone()
    return p,tuple(json.loads(b)),debt,json.loads(lim),json.loads(r),slots
def inspect(path):
    db=connect(path)
    try:
        db.execute("begin")
        assert db.execute("pragma integrity_check").fetchall()==[('ok',)]
        p,b,debt,lim,r,slots=readgate(db)
        c,j=db.execute("select c,j from docs").fetchone()
        return dict(p=p,b=b,debt=debt,lim=lim,r=r,slots=slots.hex(),u=usage(c,j),
                    sha=[hashlib.sha256(x.encode()).hexdigest() for x in (c,j)])
    finally:db.close()
def pack(p,u):
    # Lab codes, 0=unknown/no evidence, 1=confirmed by this transaction.
    # Eight frames are preallocated. No diagnostic strings accepted here.
    fact=int(2<=p<=7)
    return struct.pack('>12B2H2Q',1,p,1,0,fact,fact,0,0,int(p==6),int(p==8),0,0,
                       0,0,u[7] if p>=2 else 2**64-1,u[8] if p>=2 else 2**64-1)
def transition(db,old,binding=ID,pause=lambda edge:None):
    try:
        db.execute('begin immediate')
        p,b,debt,lim,r,slots=readgate(db)
        if p!=old or b!=binding or p>=8:return 'STOP_STATE'
        if debt:return 'STOP_DEBT'
        if slots[32*p:]!=bytes(256-32*p):return 'STOP_SLOT'
        if p==0:
            if r!=Z:return 'STOP_UNKNOWN'
            u=Z
        else:
            c,j=db.execute('select c,j from docs').fetchone()
            if {'c':c,'j':j}!=D[p-1]:return 'STOP_BASE'
            u=usage(c,j)
            if p==1:
                if r!=Z or any(x>y for x,y in zip(R,sub(lim,u),strict=True)):return 'STOP_CAPACITY'
                r=R
            elif add(u,r)!=LIMIT:return 'STOP_LEDGER'
            after=D[min(6,p)]
            v=usage(**after)
            delta=sub(v,u)
            if any(d<0 or d>avail for d,avail in zip(delta,r,strict=True)):return 'STOP_COST'
            r=sub(r,delta)
            if any(x>y for x,y in zip(add(v,r),lim,strict=True)):return 'STOP_LIMIT'
            if p<7:
                db.execute('update docs set c=?,j=? where id=1',(after['c'],after['j']))
            u=v
        slots=slots[:32*p]+pack(p+1,u)+slots[32*(p+1):]
        db.execute('update gate set phase=?,credit=?,slots=? where id=1',(p+1,json.dumps(r),slots))
        pause('pre')
        db.commit()
        pause('post')
        return 'OK'
    except sqlite3.OperationalError as e:
        if e.sqlite_errorcode==sqlite3.SQLITE_BUSY:return 'BUSY'
        raise
    finally:
        if db.in_transaction:db.rollback()
def actor(path,at,side,pipe):
    db=connect(path)
    def barrier(edge):
        if edge==side:
            pipe.send((os.getpid(),at,edge))
            assert pipe.recv()=='resume'
    for old in range(at):
        result=transition(db,old,pause=barrier if old==at-1 else lambda e:None)
        assert result=='OK',result
    db.close()
    pipe.send('done')
def contender(path,pipe):
    db=connect(path)
    # Same protocol, fresh admission only. No automatic continuation.
    pipe.send((os.getpid(),transition(db,0)))
    db.close()
def spawn(fn,*args):
    a,b=mp.Pipe()
    child=mp.Process(target=fn,args=(*args,b))
    child.start();b.close()
    return child,a
def recv(pipe):
    assert pipe.poll(15),'no barrier'
    return pipe.recv()
def join(child,rc):
    child.join(15)
    assert child.exitcode==rc,(child.pid,child.exitcode)
def compete(path):
    b,q=spawn(contender,path)
    pid,decision=recv(q);join(b,0)
    return [pid,decision]
def run(path):
    cases=[]
    def fresh(**kw):
        f=path/('lab-%02d.db'%len(cases));init(f,**kw)
        return f
    for at in range(1,9):
        for side in ['pre','post']:
            f=fresh()
            a,q=spawn(actor,f,at,side)
            try:
                hit=recv(q)
                assert hit==(a.pid,at,side)
                a.kill();join(a,-signal.SIGKILL)
            finally:
                if a.is_alive():a.kill();a.join()
            state=inspect(f)
            denied=None
            if state['p']>0:
                denied=compete(f)
                assert denied[1]=='STOP_STATE' and inspect(f)==state
            cases.append(dict(kind='cut',hit=hit,exit=a.exitcode,state=state,contender=denied))
    for i,k in enumerate(N):
        f=fresh(short=i);db=connect(f)
        assert transition(db,0)=='OK'
        res=transition(db,1);db.close()
        assert res=='STOP_CAPACITY'
        cases.append(dict(kind='short',dimension=k,result=res,state=inspect(f)))
    f=fresh(legacy=True);db=connect(f);result=transition(db,0);db.close()
    assert result=='STOP_DEBT'
    cases.append(dict(kind='legacy',result=result,state=inspect(f)))
    f=fresh();db=connect(f);trace=[]
    for i in range(8):
        if i>=1:
            other=ID[:5]+('B',)+ID[6:]
            before=inspect(f)
            assert transition(db,i,other)=='STOP_STATE' and inspect(f)==before
        assert transition(db,i)=='OK'
        trace.append(inspect(f))
    db.close()
    cases.append(dict(kind='exact',trace=trace,rejectedWrongOwner=7))
    f=fresh();a,q=spawn(actor,f,2,'pre')
    try:
        hit=recv(q);assert hit==(a.pid,2,'pre')
        b1=compete(f)
        assert b1[1]=='BUSY'
        q.send('resume');assert recv(q)=='done';join(a,0)
    finally:
        if a.is_alive():a.kill();a.join()
    b2=compete(f)
    assert b2[1]=='STOP_STATE'
    cases.append(dict(kind='race',hit=hit,whilePending=b1,after=b2,state=inspect(f)))
    return cases
if __name__=='__main__':
    assert __debug__
    mp.set_start_method('spawn')
    with tempfile.TemporaryDirectory() as d:
        cases=run(Path(d))
    print(json.dumps(dict(sqlite=sqlite3.sqlite_version,vector=N,phase=PH,base=U0,reserve=R,cases=cases),separators=(',',':')))
