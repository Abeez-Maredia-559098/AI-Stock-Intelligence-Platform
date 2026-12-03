const fs=require('fs'),path=require('path'),{fork}=require('child_process');
const folder=path.join(__dirname,'../storage/backups'),report=path.join(folder,'status.json');
let job=null;
function status(){let last=null;try{last=JSON.parse(fs.readFileSync(report,'utf8'));if(last.file&&!path.isAbsolute(last.file))last.file=path.resolve(__dirname,'..',last.file);}catch{}return {running:!!job,folder,last,scope:'SQLite database; model weight files and external research files require a separate backup.'};}
function run(){
 if(job)return job;
 fs.mkdirSync(folder,{recursive:true});
 job=new Promise((resolve,reject)=>{
  const {databasePath}=require('../database/db');
  const child=fork(path.join(__dirname,'../scripts/backupDatabase.js'),[databasePath,folder],{windowsHide:true,silent:true});
  let message;child.on('message',value=>message=value);
  child.stdout.resume();child.stderr.resume();
  const timer=setTimeout(()=>{child.kill();},10*60*1000);
  child.once('error',reject);
  child.once('exit',code=>{clearTimeout(timer);if(code===0&&message?.ok)resolve(status());else reject(new Error(message?.error||'Database backup failed; previous snapshots retained.'));});
 }).catch(error=>{fs.writeFileSync(report,JSON.stringify({...status().last,error:error.message},null,2));throw error;}).finally(()=>{job=null;});
 return job;
}
function start(){
 if(process.env.ENABLE_DATABASE_BACKUPS==='false')return;
 const day=value=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Regina',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
 const tick=()=>{const last=status().last;if(!last?.completedAt||day(last.completedAt)!==day(Date.now())||last.error)run().catch(e=>console.warn(e.message));};
 setTimeout(tick,1000).unref();setInterval(tick,60*60*1000).unref();
}
module.exports={start,run,status};
