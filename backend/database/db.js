const fs=require('fs'),path=require('path');
const {DatabaseSync}=require('node:sqlite');
const databasePath=path.resolve(__dirname,'..',process.env.SQLITE_PATH||'storage/stock-intelligence.sqlite');
fs.mkdirSync(path.dirname(databasePath),{recursive:true});
const db=new DatabaseSync(databasePath);db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=10000;');
db.exec(fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8'));
const statements=new Map();let closed=false,tail=Promise.resolve();
function lock(){let release;const gate=new Promise(r=>release=r),wait=tail;tail=tail.then(()=>gate);return wait.then(()=>release);}
const normalize=v=>v instanceof Date?v.toISOString().slice(0,19).replace('T',' '):typeof v==='boolean'?Number(v):v===undefined?null:v;
function execute(sql,values=[]){
  if(closed)throw new Error('SQLite connection is closed.');
  let s=statements.get(sql);if(!s){s=db.prepare(sql);if(statements.size>128)statements.delete(statements.keys().next().value);statements.set(sql,s);}
  const params=values.map(normalize);
  if(s.columns().length)return [s.all(...params).map(r=>({...r})),[]];
  const r=s.run(...params);return [{affectedRows:Number(r.changes),insertId:Number(r.lastInsertRowid)},[]];
}
async function query(sql,values){const release=await lock();try{return execute(sql,values);}finally{release();}}
async function getConnection(){
  const unlock=await lock();let released=false,transaction=false;
  const check=()=>{if(released)throw new Error('Connection already released.');};
  return {execute:async(...args)=>{check();return execute(...args);},query:async(...args)=>{check();return execute(...args);},beginTransaction:async()=>{check();db.exec('BEGIN IMMEDIATE');transaction=true;},commit:async()=>{check();db.exec('COMMIT');transaction=false;},rollback:async()=>{check();if(transaction)db.exec('ROLLBACK');transaction=false;},release:()=>{if(!released){try{if(transaction)db.exec('ROLLBACK');}finally{released=true;unlock();}}}};
}
const pool={execute:query,query,getConnection,end:async()=>{const release=await lock();try{if(!closed){db.close();closed=true;}}finally{release();}}};
async function testConnection(){await query('SELECT 1');console.log('SQLite ready: '+databasePath);}
module.exports={pool,testConnection,databasePath};
