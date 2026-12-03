const fs=require('fs'),path=require('path');
const {atomicJson}=require('./atomicJson');
const file=path.join(__dirname,'../storage/workflow-progress.json');
let state;try{state=JSON.parse(fs.readFileSync(file,'utf8'));}catch{state=null;}
function save(){atomicJson(file,state);}
function start(total,scheduled){state={startedAt:new Date().toISOString(),finishedAt:null,total,scheduled,skipped:total-scheduled,processed:0,stocks:{}};save();}
function stage(symbol,details){if(!state)return;state.stocks[symbol]={startedAt:new Date().toISOString(),...state.stocks[symbol],...details,updatedAt:new Date().toISOString()};save();}
function complete(symbol,status,error){stage(symbol,{stage:'finished',status,error,finishedAt:new Date().toISOString()});state.processed++;save();}
function finish(){if(state){state.finishedAt=new Date().toISOString();save();}}
function get(){return state;}
module.exports={start,stage,complete,finish,get};
