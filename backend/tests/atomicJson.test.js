const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {atomicJson}=require('../services/atomicJson');
test('transient Windows replacement failures retry without losing the previous JSON',()=>{
 const dir=fs.mkdtempSync(path.join(__dirname,'tmp-atomic-')),file=path.join(dir,'state.json');
 try{
  fs.writeFileSync(file,JSON.stringify({old:true}));let attempts=0;
  atomicJson(file,{saved:true},{wait:()=>{},rename:(from,to)=>{if(++attempts<3){assert.equal(JSON.parse(fs.readFileSync(file,'utf8')).old,true);throw Object.assign(Error('busy'),{code:'EPERM'});}fs.renameSync(from,to);}});
  assert.equal(attempts,3);assert.deepEqual(JSON.parse(fs.readFileSync(file,'utf8')),{saved:true});
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
