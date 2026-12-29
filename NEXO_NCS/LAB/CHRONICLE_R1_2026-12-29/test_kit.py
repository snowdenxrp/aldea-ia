"""Linux lab only. Run on ext4, with a tmpfs at /dev/shm. No device evidence."""
import json, subprocess, pathlib, tempfile, os, hashlib
P=pathlib.Path
here=P(__file__).resolve().parent
if not __debug__: raise RuntimeError("Assertions required")
if not P('/dev/shm').is_dir(): raise RuntimeError("Linux tmpfs required")
with tempfile.TemporaryDirectory(dir=here) as work:
 os.chdir(work)
 for name in ['r1.mjs','fault.mjs']:
  P(name).write_bytes((here/name).read_bytes())
 expected=hashlib.sha256(P('r1.mjs').read_bytes()).hexdigest()
 results={}
 tampered=P('r1.mjs').read_text().replace("a partial owner must never be visible","altered marker")
 assert tampered!=P('r1.mjs').read_text()
 P("corrupt.mjs").write_text(tampered)
 for mode,why in [('linux','NOT_TERMUX_HOME'),('argument','BAD_ARGUMENTS'),('damage','SOURCE_DIGEST'),('space','LOW_SPACE'),('unsupported','ENOTSUP'),('replace','REPLACED'),('contract','CONTRACT_FAILED'),('marker','MISSING_MARKER'),('cleanup','EIO'),('both','CONTRACT_FAILED'),('timeout','ETIMEDOUT'),('residue','TEST_RESIDUE'),('ext4',None),('tmpfs',None)]:
  with tempfile.TemporaryDirectory(dir='/dev/shm' if mode=='tmpfs' else os.getcwd()) as d:
   opts=['--import','./fault.mjs'] if mode in ['space','unsupported','replace','contract','marker','cleanup','both','timeout','residue'] else []
   cmd=['node',*opts,'corrupt.mjs' if mode=='damage' else 'r1.mjs']+([] if mode=='linux' else ['--unknown'] if mode=='argument' else ['--lab'])
   env={**os.environ,'HOME':d,'LAB_FAULT':mode}
   p=subprocess.run(cmd,env=env,capture_output=True,text=True,timeout=215)
   r=json.loads(p.stdout)
   assert r['status']==('STOP' if why else 'LAB_OK') and p.returncode==int(bool(why)), (mode,r)
   assert (r['kit']==expected)==(mode!='damage')
   assert r.get('failure',{}).get('code',r['cleanup'])==(why or 'OK'), (mode,r)
   if mode in ('both','cleanup','timeout'):
    assert r['cleanup']==('RETAINED' if mode=='timeout' else 'EIO')
    assert [x.name for x in P(d).iterdir()]==[r.pop('folder')]
   else: assert not list(P(d).iterdir()), mode
   if why is None: assert r['link']=='OK' and r['exit']==0 and r['residue']==0 and r['collision']=='EEXIST_INTACT' and r['scope']=='LAB_ONLY'
   results[mode]=r
   print(mode,why or r['status'],r['cleanup'],flush=True)
 assert results['ext4']['fsMagic']=='ef53' and results['tmpfs']['fsMagic']=='1021994'
 os.chdir(here)
