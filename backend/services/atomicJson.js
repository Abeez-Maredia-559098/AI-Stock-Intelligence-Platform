const fs=require('fs'),path=require('path');
function atomicJson(file,value,{rename=fs.renameSync,wait=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms)}={}){
 fs.mkdirSync(path.dirname(file),{recursive:true});const temp=file+'.tmp';fs.writeFileSync(temp,JSON.stringify(value));
 // Windows virus scanners can briefly prevent replacing a file just read.
 for(let attempt=0;;attempt++){
  try{rename(temp,file);return;}
  catch(error){if(!['EPERM','EBUSY','EACCES'].includes(error.code)||attempt>=6)throw error;wait(25*(attempt+1));}
 }
}
module.exports={atomicJson};
