const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {atomicJson}=require('./atomicJson');
const hash=value=>crypto.createHash('sha256').update(typeof value==='string'?value:JSON.stringify(value)).digest('hex');
const stringify=value=>JSON.stringify(value,(_,v)=>v instanceof Map?{__researchMap:[...v]}:v);
const parse=text=>JSON.parse(text,(_,v)=>v&&Array.isArray(v.__researchMap)?new Map(v.__researchMap):v);
function fingerprint(){return hash(['backtesting.js','featureAblation.js','seededBacktestModel.js','featureEngineering.js','researchCheckpoint.js'].map(name=>fs.readFileSync(path.join(__dirname,name),'utf8')).join('\n')+'|'+process.version);}
function createStore(folder,options,revision=fingerprint()){
 fs.mkdirSync(folder,{recursive:true});const manifest=path.join(folder,'manifest.json');
 const contract={version:1,optionsHash:hash(options),revision};
 if(fs.existsSync(manifest)){const old=JSON.parse(fs.readFileSync(manifest,'utf8'));if(old.version!==contract.version||old.optionsHash!==contract.optionsHash||old.revision!==revision)throw Error('Resume blocked: experiment settings, runtime or research code changed. Start a new run; existing results are preserved.');}
 else atomicJson(manifest,{...contract,createdAt:new Date().toISOString()});
 function file(kind,key){if(!/^[A-Za-z0-9_.-]+$/.test(key))throw Error('Invalid checkpoint key');return path.join(folder,kind+'-'+key+'.json');}
 function read(kind,key){const name=file(kind,key);if(!fs.existsSync(name))return null;const record=JSON.parse(fs.readFileSync(name,'utf8'));if(hash(record.payload)!==record.sha256)throw Error('Checkpoint checksum failed for '+key);return {value:parse(record.payload),sha256:record.sha256};}
 async function get(kind,key,compute){const saved=read(kind,key);if(saved)return saved;const value=await compute(),payload=stringify(value),record={payload,sha256:hash(payload),completedAt:new Date().toISOString()};atomicJson(file(kind,key),record);return {value,sha256:record.sha256};}
 return {get,read,folder};
}
module.exports={createStore,fingerprint,hash};
