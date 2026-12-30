import json,hashlib
from pathlib import Path
def digest(b): return hashlib.sha256(b).hexdigest()
def blob(b): return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
def manifest():
    return {str(p.relative_to("combined")):blob(p.read_bytes()) for p in sorted(Path("combined").rglob("*")) if p.is_file()}
initial=json.load(open('before.json'))
assert len(initial)==35 and initial==manifest()
assert not list(Path('tmp').iterdir()) and not list(Path('home').iterdir())
assert not list(Path('cross-home').iterdir())
import sys
red='--red' in sys.argv
for prefix in ['','cross-']:
    if red and prefix=='cross-':
        assert Path('red/cross-exit').read_text().strip()=='1' and 'chronicleApplied is not defined' in Path('red/cross-err').read_text()
        continue
    assert Path('logs/'+prefix+'exit').read_text().strip()=='0'
    assert not Path('logs/'+prefix+'err').read_bytes()
data=[json.loads(line) for line in open('red/cross-out' if red else 'logs/cross-out')]
assert [r['mode'] for r in data]==['before','after','not_owned']
assert {p.name for p in Path('red/cross-tmp' if red else 'cross-tmp').iterdir()}=={'before','after','not_owned'}
receipt=[]
for item in data:
    mode=item['mode']
    root=Path("red/cross-tmp" if red else "cross-tmp",mode)
    assert sorted(p.name for p in root.iterdir())==['chronicle.json','continuity.json']
    cb=(root/"continuity.json").read_bytes()
    jb=(root/"chronicle.json").read_bytes()
    c,j=json.loads(cb),json.loads(jb)
    assert digest(jb)==item['chronicleBefore']
    assert len(j['entries'])==j['storeRevision']==10000
    assert [e for e in j['entries'] if e['operationKey']=='joint:s']==[{'operationKey':'joint:s','content':'fixture-only'}]
    assert (digest(cb)==item['continuityBefore'])==(mode=='before')
    assert c['storeRevision']==item['initialRevision']+(mode!='before')
    s=c['snapshot']
    assert [m['missionId'] for m in s['missions']]==['joint']
    assert s['attempts']==[] and s['executions']==[]
    assert len(s['effectJournal'])==1
    e=s['effectJournal'][0]
    assert e['status']==('prepared' if mode=='before' else 'settled_observed')
    if mode!='before':
        assert e['settlement']['observedRevision']==10000
        assert e['settlement']['source']=='nexo-chronicle-store'
    receipt.append(dict(mode=mode,revision=c['storeRevision'],journal=e['status'],chronicleAfter=digest(jb),continuityAfter=digest(cb),entries=len(j['entries']),attempts=0,executions=0))
assert data[0]['result']==data[1]['result']
print(json.dumps(dict(filesVerified=len(initial),observations=receipt),indent=2))
