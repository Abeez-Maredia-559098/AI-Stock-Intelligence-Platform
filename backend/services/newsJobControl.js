const fs=require('fs'),path=require('path'),{atomicJson}=require('./atomicJson');
const folder=path.join(__dirname,'../storage/news-job-controls');
function read(kind){try{return JSON.parse(fs.readFileSync(path.join(folder,kind+'.json'),'utf8'));}catch(e){if(e.code==='ENOENT')return {};throw e;}}
function blocked(kind){const state=read(kind);return state.paused||[state,read(kind==='history'?'live':'history')].some(s=>Date.parse(s.cooldownUntil)>Date.now());}
function write(kind,state){fs.mkdirSync(folder,{recursive:true});atomicJson(path.join(folder,kind+'.json'),state);return state;}
function status(){return ['history','live'].map(kind=>{const state=read(kind),other=read(kind==='history'?'live':'history'),shared=Date.parse(other.cooldownUntil)>Date.parse(state.cooldownUntil||'1970-01-01')?other:state;return {kind,...state,cooldownUntil:shared.cooldownUntil,reason:shared.reason};});}
async function action(input){const {kind,action}=input||{};if(!['history','live'].includes(kind)||!['pause','resume'].includes(action))throw Object.assign(Error('Choose a news collector and pause or resume.'),{status:400});const current=read(kind),effective=status().find(s=>s.kind===kind);if(action==='resume'&&Date.parse(effective.cooldownUntil)>Date.now())throw Object.assign(Error('Network/provider cooldown ends '+effective.cooldownUntil+'. Saved data is retained.'),{status:429});
 write(kind,{...current,paused:action==='pause',updatedAt:new Date().toISOString()});
 if(action==='resume'){if(kind==='history')require('./modelBHistory').launch();else require('./modelBNews').run(true).catch(error=>console.warn(error.message));}return status();
}
module.exports={read,write,blocked,status,action};
