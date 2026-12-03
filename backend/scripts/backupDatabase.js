const fs=require('fs'),path=require('path'),{DatabaseSync,backup}=require('node:sqlite');
async function snapshot(source,folder){
 source=path.resolve(source);folder=path.resolve(folder);
 fs.mkdirSync(folder,{recursive:true});
 const name='database-'+new Date().toISOString().replace(/[:.]/g,'-')+'.sqlite';
 const target=path.join(folder,name),temp=target+'.tmp';
 const db=new DatabaseSync(source,{readOnly:true});
 try{await backup(db,temp);}finally{db.close();}
 const copy=new DatabaseSync(temp,{readOnly:true});let prices,predictions;
 try{if(Object.values(copy.prepare('PRAGMA quick_check').get())[0]!=='ok')throw Error('Backup integrity check failed.');prices=copy.prepare('SELECT COUNT(*) n FROM stock_prices').get().n;predictions=copy.prepare('SELECT COUNT(*) n FROM predictions').get().n;}finally{copy.close();}
 // Windows may briefly retain a handle after the native backup completes.
 for(let attempt=0;;attempt++){try{await fs.promises.rename(temp,target);break;}catch(error){if(!['EPERM','EBUSY','EACCES'].includes(error.code)||attempt>=9)throw error;await new Promise(resolve=>setTimeout(resolve,100*(attempt+1)));}}
 const result={completedAt:new Date().toISOString(),file:target,bytes:fs.statSync(target).size,prices,predictions,integrity:'ok',retained:7,error:null};
 fs.writeFileSync(path.join(folder,'status.json.tmp'),JSON.stringify(result,null,2));fs.renameSync(path.join(folder,'status.json.tmp'),path.join(folder,'status.json'));
 // Rotate only this service's completed snapshots inside the explicitly named folder.
 const own=fs.readdirSync(folder).filter(name=>/^database-\d{4}-\d{2}-\d{2}T[\d-]+Z\.sqlite$/.test(name)).sort().reverse();
 for(const name of own.slice(7)){const file=path.resolve(folder,name);if(path.dirname(file)!==path.resolve(folder))throw Error('Invalid backup rotation path');fs.unlinkSync(file);}
 return result;
}
if(require.main===module)snapshot(process.argv[2],process.argv[3]).then(result=>process.send?.({ok:true,result})).catch(error=>{process.send?.({error:error.message});process.exitCode=1;}).finally(()=>process.disconnect?.());
module.exports={snapshot};
