// Linux test doubles loaded only with --import by test_kit.py, not by the phone.
import fs from 'node:fs/promises';
import child from 'node:child_process';
import {syncBuiltinESMExports} from 'node:module';
const fault=process.env.LAB_FAULT;
const {statfs,mkdir,lstat,opendir,rmdir,readdir}=fs;
const stop=(code,syscall)=>{throw Object.assign(new Error(),{code,syscall});};
if(fault==='space')fs.statfs=async(...args)=>({...await statfs(...args),bavail:1n});
if(fault==='unsupported')fs.mkdir=async(name,...args)=>{
  if(name.includes('/sample.lock/owner.json/v2-'))stop('EACCES','mkdir');
  return mkdir(name,...args);
};
if(fault==='inspect')fs.opendir=async(name,...args)=>{
  if(name.endsWith('/sample.lock/owner.json'))stop('EIO','opendir');
  return opendir(name,...args);
};
if(fault==='collision')fs.mkdir=async(name,...args)=>{
  try{return await mkdir(name,...args);}
  catch(e){if(e.code==='EEXIST'&&name.endsWith('/sample.lock'))return;throw e;}
};
if(fault==='replace'){
  let n=0;
  fs.lstat=async(name,...args)=>{
    const s=await lstat(name,...args);
    if(name.endsWith('/sample.lock')&&args[0]?.bigint&&++n===2)s.ino+=1n;
    return s;
  };
}
if(fault==='release')fs.rmdir=async(name,...args)=>{
  if(name.endsWith('/sample.lock/owner.json'))stop('EACCES','rmdir');
  return rmdir(name,...args);
};
if(fault==='cleanup'||fault==='both')fs.rm=async()=>stop('EIO','rm');
if(fault==='contract'||fault==='both')child.spawnSync=()=>({status:1,stderr:'ERR_ASSERTION chronicle-store.test.mjs:25:2'});
if(fault==='timeout')child.spawnSync=()=>({status:null,signal:'SIGKILL',error:{code:'ETIMEDOUT'}});
if(fault==='marker')child.spawnSync=()=>({status:0,stdout:''});
if(fault==='residue')fs.readdir=async(name,...args)=>name.endsWith('/temp')?['unfinished']:readdir(name,...args);
syncBuiltinESMExports();
