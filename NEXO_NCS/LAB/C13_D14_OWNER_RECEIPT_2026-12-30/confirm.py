from pathlib import Path
import json,hashlib,subprocess
def sha(b):return hashlib.sha256(b).hexdigest()
def blob(b):return hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
def manifest(root):
    return {str(p.relative_to(root)):blob(p.read_bytes()) for p in Path(root).rglob("*") if p.is_file()}
def j(p):return json.loads(Path(p).read_bytes())
def lines(p):return [json.loads(line) for line in Path(p).read_text().splitlines()]
red=j('red/before.json')
green=j('before.json')
p='src/nexo/core/continuity-owner.mjs'
assert manifest('original')==red and manifest('combined')==green and manifest('c13')==j('inputs.json')['c13']
assert len(red)==len(green)==35 and [f for f in red if red[f]!=green[f]]==[p]
assert not list(Path('negative-home').iterdir())
assert not Path('logs/negative-err').read_bytes() and Path('logs/negative-exit').read_text().strip()=='0'
for log in ['logs','red/suite']:
    assert Path(log,'exit').read_text().strip()=='0' and not Path(log,'err').read_bytes()
    assert all(q in Path(log,'out').read_text() for q in ['C13-R2','C13-R1','D14-OP','runtime tests passed'])
for folder in ['logs','red']:
    a=lines(folder+'/cross-out')
    assert len(a)==3
    assert a[0]['result']==a[1]['result']
    assert all(v['result']['journalSettled']=='UNKNOWN' for v in a[:2])
    assert all(d['counts']['dispatch']==d['counts']['outcome']==d['counts']['lineage']==d['counts']['prepare']==0 for d in a)
    assert all(d['result']['status']=='unknown' and d['result']['authorization']=='NOT_EVALUATED' and d['result']['redispatchAuthorized']==False and d['first']['code']=='NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED' for d in a)
    v=a[2]['result']
    if folder=='red':
        assert v['code']=='NEXO_CHRONICLE_RECOVERY_UNKNOWN' and v['journalSettled']=='UNKNOWN' and 'lockRelease' not in v
    else:
        assert v['code']=='NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED' and v['journalSettled']==True and v['lockRelease']=={'status':'not_owned'}
root=Path('negative-tmp/not_owned')
assert sorted(p.name for p in root.iterdir())==['chronicle.json','continuity.json']
r=j('logs/negative-out')
jb=(root/'chronicle.json').read_bytes()
cb=(root/'continuity.json').read_bytes()
assert sha(jb)==r['chronicleBefore'] and sha(cb)!=r['continuityBefore']
c=json.loads(cb)
s=c['snapshot']
assert c['storeRevision']==2 and s['attempts']==[] and s['executions']==[] and len(s['missions'])==1
assert len(s['effectJournal'])==1 and s['effectJournal'][0]['status']=='reconciled_observed'
assert s['effectJournal'][0]['reconciliation']['status']=='not_applied'
assert r['result']['journalSettled']==False and r['result']['lockRelease']=={'status':'not_owned'}
entries=json.loads(jb)['entries']
assert len(entries)==10000 and all(e['operationKey']!='joint:s' for e in entries)
print(json.dumps(dict(manifestCounts=[len(red),len(green)],changed=[p],negative=dict(continuityAfter=sha(cb),chronicleAfter=sha(jb),entries=10000,revision=2,journal='reconciled_observed',observation='not_applied',attempts=0,executions=0)),indent=2))
