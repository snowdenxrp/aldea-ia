// Linux lab fixtures only. Loaded by test_kit.py in an isolated process.
import fs from 'node:fs/promises';
import child from 'node:child_process';
import {syncBuiltinESMExports} from 'node:module';
const fault=process.env.LAB_FAULT;
const link=fs.link, stat=fs.statfs;
if(fault==='space')fs.statfs=async(...args)=>({...await stat(...args),bavail:1n});
if(fault==='unsupported')fs.link=async()=>{throw Object.assign(new Error(),{code:'ENOTSUP'})};
if(fault==='replace')fs.link=async(from,to)=>{
  if(from.endsWith('.other.tmp')){await fs.unlink(to);await link(from,to);throw Object.assign(new Error(),{code:'EEXIST'})}
  return link(from,to);
};
if(fault==='cleanup')fs.rm=async()=>{throw Object.assign(new Error(),{code:'EIO'})};
if(fault==='contract'||fault==='both')child.spawnSync=()=>({status:1,stderr:'ERR_ASSERTION chronicle-store.test.mjs:25:2'});
if(fault==='both')fs.rm=async()=>{throw Object.assign(new Error(),{code:'EIO'})};
if(fault==='timeout')child.spawnSync=()=>({status:null,signal:'SIGKILL',error:{code:'ETIMEDOUT'}});
if(fault==='marker')child.spawnSync=()=>({status:0,stdout:''});
if(fault==='residue'){
  const readdir=fs.readdir;
  fs.readdir=async(name,...opts)=>name.endsWith('/temp')?['unfinished']:readdir(name,...opts);
}
syncBuiltinESMExports();
