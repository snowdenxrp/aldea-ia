"""Replay the six-file lab in fresh temporary trees. Usage: python3 -B replay.py BASE_CHECKOUT"""
from pathlib import Path
from hashlib import sha256, sha1
import difflib, json, os, subprocess, sys, tempfile
if not __debug__: raise RuntimeError('Assertions required')
here=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve(strict=True)
manifest=json.loads((here/'manifest.json').read_text())
def digest(b): return sha256(b).hexdigest()
def blob(b): return sha1(b'blob %d\0'%len(b)+b).hexdigest()
kit=(here/'r1-dir.mjs').read_bytes()
assert digest(kit)==manifest['kit']
payload=json.loads(kit.decode().split('\nconst payload = ',1)[1].rsplit(';\nawait main();',1)[0])
store='src/nexo/core/chronicle-store.mjs'
test='tests/nexo/chronicle-store.test.mjs'
known={store,test,'src/nexo/core/resource-limits.mjs','src/nexo/core/lock-deadline.mjs',
       'src/nexo/adapters/chronicle-observation.mjs','src/nexo/adapters/chronicle-effect.mjs'}
assert set(payload)==set(manifest['files'])==known
diff=[]
report=dict(base=manifest['base'],proposal=manifest['files'][store]['sha256'],kit=manifest['kit'])
def run(args,cwd,multiple=False):
    out=subprocess.run(args,cwd=cwd,check=True,timeout=180,capture_output=True,text=True,
                       env={'PATH':os.environ['PATH'],'HOME':str(cwd),'TMPDIR':str(cwd)}).stdout
    return [json.loads(s) for s in out.splitlines()] if multiple else json.loads(out)
with tempfile.TemporaryDirectory(dir=here) as root:
    wd=Path(root)
    for p,item in payload.items():
        original=(base/p).read_bytes()
        proposed=item['content'].encode()
        assert {k:v for k,v in item.items() if k!='content'}==manifest['files'][p]
        assert blob(original)==item['baseBlob'] and blob(proposed)==item['labBlob']
        assert digest(proposed)==item['sha256']
        assert (original!=proposed)==(p in [test,store])
        diff.extend(difflib.unified_diff(original.decode().splitlines(True),proposed.decode().splitlines(True),'a/'+p,'b/'+p,n=3))
        for folder,b in [('original',original),('candidate',proposed)]:
            out=wd/folder/p
            out.parent.mkdir(parents=True,exist_ok=True)
            out.write_bytes(b)
    patch=(here/'lab-only.diff').read_bytes()
    assert digest(patch)==manifest['diff'] and patch==''.join(diff).encode()
    report.update(baseFiles=6,variants=2,diff='MATCH')
    for name in ['compare.mjs','concurrent.mjs']:
        (wd/name).write_bytes((here/name).read_bytes())
    report['comparison']=run(['node','compare.mjs'],wd,True)
    report['concurrency']=run(['node','concurrent.mjs'],wd,True)
    report['parser']=run([sys.executable,'-B',str(here/'test_review.py')],wd)
    assert set(x.name for x in wd.iterdir())=={'original','candidate','compare.mjs','concurrent.mjs'}
print(json.dumps(report,indent=2))
