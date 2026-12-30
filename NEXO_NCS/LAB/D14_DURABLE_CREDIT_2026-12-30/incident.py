"""Separate terminal STOP branch. Slot eight is used just once."""
import sys,json,struct,hashlib,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import lab as L
raw=Path(sys.argv[1]).read_bytes()
assert __debug__
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()=='4e806d1af6299ae84563a63f1d7a1e052db7d007'
e=json.loads(raw)
pos=[json.loads(s)['result'] for s in e['green']['out'].splitlines()]
neg=json.loads(e['negative']['out'])['result']
assert pos[0]==pos[1]
UNKNOWN="UNKNOWN"
def classify(r,diagnostic):
    # Closed illustrative repertoire for the three C13 observation receipts.
    # A projected receipt alone does not provide a store version or prove causality.
    quality=0 if diagnostic is None else 3 if type(diagnostic)!=str else 2 if len(diagnostic)>48 else 1
    known=type(r)==dict and r.get('status')=='unknown' and r.get('authorization')=='NOT_EVALUATED' and all(
        r.get(k) is False for k in ['dispatchAttempted','redispatchAuthorized','terminalOutcomeRecorded'])
    kind=0
    if known and r.get('code')=='NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED' and r.get('lockRelease')=={'status':'not_owned'}:
        if r.get('journalSettled') is True:kind=1
        elif r.get('journalSettled') is False:kind=2
    if known and r.get('code')=='NEXO_EFFECT_OBSERVATION_COMMIT_OUTCOME_UNKNOWN' and 'lockRelease' not in r and r.get('journalSettled')==UNKNOWN:kind=3
    # Version 2: 0 unknown, 1 affirmative, 2 negative for ternary fields.
    # Byte 8 (zero-based) encodes journalSettled. No claim of applied solely from false.
    code={0:0,1:1,2:1,3:2}[kind]
    lock=3 if kind in (1,2) else 0
    settled=kind if kind in (1,2) else 0
    return struct.pack('>12B2H2Q',2,8,6,2 if kind else 0,0,0,lock,0,settled,1,0,quality,
                       code,0,2**64-1,2**64-1)
def stop(db,slot):
    assert len(slot)==32
    try:
        db.execute('begin immediate')
        p,b,debt,lim,r,slots=L.readgate(db)
        if p!=4 or b!=L.ID or debt or any(slots[224:]):return 'STOP_STATE'
        c,j=db.execute("select c,j from docs").fetchone()
        if dict(c=c,j=j)!=L.D[3] or L.add(L.usage(c,j),r)!=L.LIMIT:return 'STOP_BASE'
        db.execute('update gate set phase=9,slots=? where id=1',(slots[:224]+slot,))
        db.commit()
        return 'STOP_INCIDENT'
    finally:
        if db.in_transaction:db.rollback()
if __name__=='__main__':
    records=[]
    for label,r,diag in [('lost-before',pos[0],None),('lost-after',pos[1],None),('confirmed',pos[2],'x'*48),
                         ('negative',neg,'x'*49),('oversized',pos[2],'🛡'*262144),
                         ('unclassified',dict(pos[2],code='OTHER'),{}),
                         ('contradiction',dict(pos[2],redispatchAuthorized=True),None)]:
        slot=classify(r,diag)
        result=dict(status='blocked',verified=False,code='NEXO_LAB_STOP',diagnostic=slot.hex())
        assert len(json.dumps(result,indent=2).encode())+32*5<512
        records.append(dict(label=label,frame=slot.hex(),jsonBytes=len(json.dumps(result,indent=2).encode())))
    assert records[0]['frame']==records[1]['frame']
    with tempfile.TemporaryDirectory() as d:
        f=Path(d)/'case.db';L.init(f)
        db=L.connect(f)
        for i in range(4):assert L.transition(db,i)=='OK'
        before=L.inspect(f)
        # Separate synthetic unknown at APPEND. C13 samples above are never
        # attributed to this different operation.
        x=classify({},'🔴'*262144)
        assert stop(db,x)=='STOP_INCIDENT'
        db.close()
        after=L.inspect(f);db=L.connect(f)
        assert L.transition(db,0)=='STOP_STATE' and stop(db,x)=='STOP_STATE'
        db.close()
        assert L.inspect(f)==after and after==dict(before,p=9,slots=before['slots'][:448]+x.hex())
    print(json.dumps(dict(samples=records,before=before,after=after,diagnosticBytes=1048576)))
