const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),os=require('os');
const {StockWorkerPool,pacedQueue,prefetch}=require('../services/stockWorkerPool');

test('two lanes reuse processes, isolate a crash, and continue remaining stocks',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'stock-workers-'));
 const file=path.join(dir,'worker.cjs');
 fs.writeFileSync(file,`process.on('message',task=>{if(task.crash)process.exit(2);else setTimeout(()=>process.send({type:'done',result:{pid:process.pid,symbol:task.symbol}}),20);});`);
 const pool=new StockWorkerPool(file,{size:2,timeout:5000});
 try{
  const results=[],errors=[];let active=0,peak=0;
  await pool.run(['A','B','C','D','E','F'],async(symbol,execute)=>{
   peak=Math.max(peak,++active);
   try{results.push(await execute({symbol,crash:symbol==='C'}));}catch(e){errors.push(symbol);}finally{active--;}
  });
  assert.equal(peak,2);assert.deepEqual(errors,['C']);assert.equal(results.length,5);
  assert.ok(new Set(results.map(r=>r.pid)).size<=3);
  assert.ok(results.some((r,i)=>results.slice(i+1).some(s=>s.pid===r.pid)),'a process handled multiple stocks');
 }finally{pool.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('Yahoo pacing serializes operations and recovers after a failure',async()=>{
 const queue=pacedQueue(25),events=[];let active=0;
 const jobs=[0,1,2].map(n=>queue(async()=>{
  assert.equal(active++,0);events.push({start:Date.now(),n});
  await new Promise(r=>setTimeout(r,10));active--;events.at(-1).end=Date.now();
  if(n===1)throw new Error('provider failure');return n;
 }));
 const results=await Promise.allSettled(jobs);
 assert.deepEqual(results.map(r=>r.status),['fulfilled','rejected','fulfilled']);
 for(let i=1;i<events.length;i++)assert.ok(events[i].start-events[i-1].end>=20);
});

test('look-ahead prepares upcoming stocks without downloading the entire universe',async()=>{
 const started=[];
 const inputs=prefetch(['A','B','C','D','E'],async symbol=>{started.push(symbol);if(symbol==='B')throw new Error('B unavailable');return symbol;},3);
 assert.equal(await inputs.take(0),'A');
 assert.deepEqual(started,['A','B','C']);
 await assert.rejects(inputs.take(1),/B unavailable/);
 assert.deepEqual(started,['A','B','C','D']);
 assert.equal(await inputs.take(2),'C');
 assert.equal(await inputs.take(3),'D');
 assert.equal(await inputs.take(4),'E');
 inputs.stop();
});
