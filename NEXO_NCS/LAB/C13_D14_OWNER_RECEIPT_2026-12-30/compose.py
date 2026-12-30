import json, hashlib, subprocess, shutil
from pathlib import Path
def sha(b):
    return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
def manifest(root):
    return {str(p.relative_to(root)):sha(p.read_bytes()) for p in sorted(Path(root).rglob("*")) if p.is_file()}
m=json.load(open('inputs.json'))
assert manifest("c13")==m["c13"]
out='combined'
shutil.copytree("c13",out)
shared=[p for p in m['rc5'] if m['rc5'][p]!=m['d14'][p]]
assert len(shared)==2
for p in shared:
    for k in ['d14','rc5','c13']:
        assert sha(Path(k,p).read_bytes())==m[k][p]
    def merge(a,b):
        return subprocess.run(['git','merge-file','-p',a+'/'+p,'rc5/'+p,b+'/'+p],capture_output=True,check=True).stdout
    x=merge('c13','d14')
    assert x==merge('d14','c13')
    Path(out,p).write_bytes(x)
    print(p,sha(x))
combined=manifest(out)
assert len(combined)==35 and [p for p in combined if combined[p]!=m['c13'][p]]==shared
Path('before.json').write_text(json.dumps(combined,sort_keys=True,indent=2)+'\n')
