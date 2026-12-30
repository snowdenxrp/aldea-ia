"""Two distinct, equally sized requests compete for the same free domain."""
import sys, os, json, tempfile, multiprocessing as mp
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import lab as L
FREE=L.ID[:4]+(6,None,None,'v1')
def request(who):
    return L.ID[:5]+(who,'lab-'+('u' if who=='A' else 'v')+':step','v1')
def claim(db,who,gate=None):
    try:
        db.execute('begin immediate')
        p,b,debt,lim,r,slots=L.readgate(db)
        if (p,b,debt,r,slots)!=(0,FREE,0,L.Z,bytes(256)):return 'STOP_STATE'
        db.execute('update gate set phase=1,binding=?,slots=? where id=1',
                   (json.dumps(request(who)),L.pack(1,L.Z)+bytes(224)))
        if gate is not None:
            gate.send(('held',os.getpid()))
            assert L.recv(gate)=='commit'
        db.commit()
        return 'OK'
    except L.sqlite3.OperationalError as e:
        if e.sqlite_errorcode==L.sqlite3.SQLITE_BUSY:return 'BUSY'
        raise
    finally:
        if db.in_transaction:db.rollback()
def client(path,who,first,pipe):
    db=L.connect(path)
    pipe.send(('ready',who,os.getpid()))
    assert L.recv(pipe)=='start'
    if first:
        assert claim(db,who,pipe)=='OK'
        if who=='B':
            L.D=json.loads(json.dumps(L.D).replace('lab-u','lab-v'))
        for i in range(1,8):
            assert L.transition(db,i,request(who))=='OK'
            if i==1:
                pipe.send(('admitted',os.getpid()))
                assert L.recv(pipe)=='finish'
        pipe.send(('complete',os.getpid()))
    else:
        pipe.send(claim(db,who))
        assert L.recv(pipe)=='next'
        pipe.send(claim(db,who))
    db.close()
def trial(root,w):
    path=root/(w+'.db')
    L.init(path)
    db=L.connect(path)
    db.execute('update gate set binding=? where id=1',(json.dumps(FREE),))
    db.close()
    loser='B' if w=='A' else 'A'
    a,x=L.spawn(client,path,w,True)
    b,y=L.spawn(client,path,loser,False)
    try:
        assert L.recv(x)==('ready',w,a.pid) and L.recv(y)==('ready',loser,b.pid)
        x.send('start');assert L.recv(x)==('held',a.pid)
        y.send('start');busy=L.recv(y)
        assert busy=='BUSY'
        x.send('commit');assert L.recv(x)==('admitted',a.pid)
        admission=L.inspect(path)
        y.send('next');stop=L.recv(y);L.join(b,0)
        assert stop=='STOP_STATE' and admission==L.inspect(path)
        x.send('finish');assert L.recv(x)==('complete',a.pid);L.join(a,0)
        final=L.inspect(path)
        return dict(winner=w,other=loser,pids=[a.pid,b.pid],concurrent=busy,subsequent=stop,admission=admission,final=final)
    finally:
        for c in (a,b):
            if c.is_alive():c.kill();c.join()
if __name__=='__main__':
    assert __debug__
    mp.set_start_method('spawn')
    with tempfile.TemporaryDirectory() as d:
        print(json.dumps([trial(Path(d),w) for w in 'AB']))
