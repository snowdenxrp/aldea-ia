"""Run in Linux lab on ext4 with /dev/shm as tmpfs. stdout contains JSON only."""
import json, subprocess, pathlib, tempfile, os, hashlib
P=pathlib.Path
here=P(__file__).resolve().parent
if not __debug__: raise RuntimeError("Assertions required")
if not P('/dev/shm').is_dir(): raise RuntimeError("Linux tmpfs required")
controls={
 'linux':('environment','NOT_TERMUX_HOME'),'argument':('environment','BAD_ARGUMENTS'),
 'damage':('sources','SOURCE_DIGEST'),'space':('environment','LOW_SPACE'),
 'unsupported':('mkdir-marker','EACCES'),'inspect':('empty-slot','EIO'),
 'collision':('collision','NO_EEXIST'),'replace':('collision','REPLACED'),
 'release':('rmdir-slot','EACCES'),'contract':('store','CONTRACT_FAILED'),
 'marker':('store','MISSING_MARKER'),'cleanup':(None,'EIO'),
 'both':('store','CONTRACT_FAILED'),'timeout':('store','ETIMEDOUT'),
 'residue':('residue','TEST_RESIDUE'),'ext4':(None,None),'tmpfs':(None,None)
}
results={}
manifest=json.loads((here/'manifest.json').read_text())
expected=manifest['kit']
assert hashlib.sha256((here/'r1-dir.mjs').read_bytes()).hexdigest()==expected
with tempfile.TemporaryDirectory(dir=here) as work:
 wt=P(work)
 for name in ['r1-dir.mjs','fault.mjs']:
  (wt/name).write_bytes((here/name).read_bytes())
 original=(wt/'r1-dir.mjs').read_text()
 tampered=original.replace("a partial owner must never be visible","altered marker")
 assert tampered!=original
 (wt/'corrupt.mjs').write_text(tampered)
 for mode,(phase,why) in controls.items():
  with tempfile.TemporaryDirectory(dir='/dev/shm' if mode=='tmpfs' else wt) as d:
   opts=[] if mode in ['linux','argument','damage','ext4','tmpfs'] else ['--import','./fault.mjs']
   cmd=['node',*opts,'corrupt.mjs' if mode=='damage' else 'r1-dir.mjs']+([] if mode=='linux' else ['--unknown'] if mode=='argument' else ['--lab'])
   env={'PATH':os.environ['PATH'],'HOME':d,'LAB_FAULT':mode}
   p=subprocess.run(cmd,env=env,cwd=wt,capture_output=True,text=True,timeout=215)
   r=json.loads(p.stdout)
   assert r['status']==('STOP' if why else 'LAB_OK') and p.returncode==int(bool(why)),(mode,r)
   assert (r['kit']==expected)==(mode!='damage')
   assert r['schema']=='CHRONICLE-DIR/1' and r['base']==manifest['base']
   assert r['proposal']==manifest['files']['src/nexo/core/chronicle-store.mjs']['sha256']
   assert r.get('failure',{}).get('code',r['cleanup'])==(why or 'OK'), (mode,r)
   assert r.get('failure',{}).get('phase')==phase, (mode,r)
   if mode in ('both','cleanup','timeout'):
    assert r['cleanup']==('RETAINED' if mode=='timeout' else 'EIO')
    assert [x.name for x in P(d).iterdir()]==[r.pop('folder')]
   else: assert not list(P(d).iterdir()),mode
   if why is None:
    assert r['directory']==r['release']==r['store']==r['cleanup']=='OK'
    assert r['exit']==r['residue']==0 and r['collision']=='EEXIST_INTACT' and r['scope']=='LAB_ONLY'
    assert [r['files'],r['publicationFaults'],r['markerCases'],r['releaseFaults']]==[6,10,9,6]
   results[mode]=r
assert results['ext4']['fsMagic']=='ef53' and results['tmpfs']['fsMagic']=='1021994'
print(json.dumps(results,indent=2))
