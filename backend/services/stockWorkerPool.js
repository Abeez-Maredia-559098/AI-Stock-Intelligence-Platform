const {fork}=require('child_process');

// Each lane retains its process between stocks. A failed process is replaced.
class StockWorkerPool {
 constructor(file,{size=2,env=process.env,log,onStage,timeout=45*60*1000}={}) {
  this.file=file;this.env=env;this.log=log;this.onStage=onStage;this.timeout=timeout;
  this.slots=Array.from({length:size},()=>({child:null}));
 }
 async run(items,processItem) {
  let next=0;
  const results=await Promise.allSettled(this.slots.map(async slot=>{
   while(next<items.length)await processItem(items[next++],payload=>this.execute(slot,payload));
  }));
  const failure=results.find(result=>result.status==='rejected');if(failure)throw failure.reason;
 }
 execute(slot,payload) {
  return new Promise((resolve,reject)=>{
   let settled=false;
   let child=slot.child;
   if(!child){
    child=slot.child=fork(this.file,[],{env:this.env,windowsHide:true,silent:true});
    child.once('exit',()=>{if(slot.child===child)slot.child=null;});
   }
   const output=data=>this.log?.(payload.symbol,data);
   child.stdout.on('data',output);child.stderr.on('data',output);
   const cleanup=()=>{clearTimeout(timer);child.removeListener('message',message);child.removeListener('error',failed);child.removeListener('exit',exited);child.stdout.removeListener('data',output);child.stderr.removeListener('data',output);};
   const failed=error=>{if(settled)return;settled=true;cleanup();slot.child=null;child.kill();reject(error);};
   const exited=code=>failed(new Error('Worker exited ('+code+'); inspect its stock log.'));
   const message=value=>{if(value?.type==='stage'){this.onStage?.(payload.symbol,value);return;}if(value?.type!=='done'||settled)return;settled=true;cleanup();value.error?reject(new Error(value.error)):resolve(value.result);};
   const timer=setTimeout(()=>failed(new Error('Stock worker exceeded its time limit.')),this.timeout);
   child.on('message',message);child.once('error',failed);child.once('exit',exited);
   child.send(payload,error=>{if(error)failed(error);});
  });
 }
 close(){for(const slot of this.slots){slot.child?.kill();slot.child=null;}}
}

// The next network sync waits for the previous one to finish and a short gap.
function pacedQueue(gap=1200) {
 let tail=Promise.resolve(),nextAt=0;
 return operation=>{
  const job=tail.then(async()=>{const delay=nextAt-Date.now();if(delay>0)await new Promise(r=>setTimeout(r,delay));try{return await operation();}finally{nextAt=Date.now()+gap;}});
  tail=job.catch(()=>{});return job;
 };
}
// Bounded look-ahead: download upcoming inputs while compute workers are busy.
// Errors are retained for the stock that owns them, never left unhandled.
function prefetch(items,operation,depth=3){
 const pending=new Map();let next=0,stopped=false;
 function fill(index){
  while(!stopped&&next<items.length&&next<index+depth){
   const i=next++;
   pending.set(i,Promise.resolve().then(()=>operation(items[i])).then(value=>({value}),error=>({error})));
  }
 }
 return {
  async take(index){fill(index);const result=await pending.get(index);pending.delete(index);if(result.error)throw result.error;return result.value;},
  stop(){stopped=true;}
 };
}
module.exports={StockWorkerPool,pacedQueue,prefetch};
