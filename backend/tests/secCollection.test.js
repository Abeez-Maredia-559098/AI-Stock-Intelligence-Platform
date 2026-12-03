const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {createBatch}=require('../services/secCollection'),{createClient}=require('../services/secClient');
test('SEC checkpoints resume failed stocks without repeating completed work, pause persists and blocks cool down',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'tmp-sec-batch-'));try{
  const calls=[];let fail=true;const deps={folder,members:async()=>[{symbol:'AAA'},{symbol:'BBB'}],sync:async symbol=>{calls.push(symbol);if(symbol==='BBB'&&fail)throw Error('Offline');return {filings:1};}};
  let batch=createBatch(deps);await batch.run();assert.equal(batch.status().counts.completed,1);assert.equal(batch.status().counts.failed,1);
  fail=false;batch=createBatch(deps);await batch.run();assert.deepEqual(calls,['AAA','BBB','BBB']);assert.equal(batch.status().counts.completed,2);
  batch.pause();const count=calls.length;await createBatch(deps).run({automatic:true});assert.equal(calls.length,count);
  await batch.run();assert.equal(batch.status().paused,false);
  const blocked=createBatch({...deps,sync:async()=>{throw Object.assign(Error('SEC HTTP 403'),{secBlocked:true});}});await blocked.run({mode:'refresh'});assert.equal(blocked.status().job.processed,1);assert.equal(blocked.status().job.status,'provider_cooldown');await assert.rejects(blocked.run(),e=>e.status===429);
 }finally{fs.rmSync(folder,{recursive:true,force:true});}
});
test('SEC cache is persistent and requests are serialized with bounded retries',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'tmp-sec-cache-'));try{
  let time=10000,calls=0;const starts=[];let failure=false;
  const deps={folder,now:()=>time,sleep:async ms=>{time+=ms;},userAgent:()=> 'Fixture tests test@fixture.invalid',request:async()=>{calls++;starts.push(time);if(failure)throw {response:{status:403}};return {data:{valid:true}};}};
  const client=createClient(deps),url='https://www.sec.gov/files/company_tickers.json',options={validate:v=>assert.equal(v.valid,true)};
  await client.get(url,options);await createClient(deps).get(url,options);assert.equal(calls,1);
  await Promise.all([client.get(url,{...options,force:true}),client.get('https://www.sec.gov/files/company_tickers_exchange.json',options)]);assert.ok(starts.slice(1).every((v,i)=>v-starts[i]>=400));
  failure=true;await assert.rejects(client.get(url,{...options,force:true}),e=>e.secBlocked===true);await client.get(url,options);assert.equal(calls,4,'failed refresh does not overwrite valid cached data');
  let attempts=0;const retry=createClient({...deps,folder:path.join(folder,'retry'),request:async()=>{if(++attempts<3)throw {response:{status:429,headers:{'retry-after':'1'}}};return {data:{valid:true}};}});await retry.get(url,options);assert.equal(attempts,3);
  let longAttempts=0;const long=createClient({...deps,folder:path.join(folder,'long'),request:async()=>{longAttempts++;throw {response:{status:429,headers:{'retry-after':'7200'}}};}});await assert.rejects(long.get(url,options),e=>e.secBlocked&&e.retryAfterMs===7200000);assert.equal(longAttempts,1,'long provider cooldown does not retry early');
 }finally{fs.rmSync(folder,{recursive:true,force:true});}
});

test('shared DNS outage stops the batch, preserves saved data and resumes after cooldown',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'tmp-sec-network-'));try{
  let time=Date.now(),offline=false;const calls=[];
  const deps={folder,now:()=>time,members:async()=>[{symbol:'AAA'},{symbol:'BBB'},{symbol:'NEW'}],sync:async symbol=>{calls.push(symbol);if(offline)throw Object.assign(Error('SEC download failed: ENOTFOUND'),{code:'ENOTFOUND'});return {filings:12,cik:'0000000001'};}};
  const batch=createBatch(deps);await batch.run();const saved=batch.status().stocks.find(r=>r.symbol==='AAA');
  offline=true;calls.length=0;await batch.run({mode:'refresh'});
  assert.deepEqual(calls,['AAA']);let state=batch.status();assert.equal(state.job.status,'network_cooldown');assert.equal(state.job.processed,1);assert.equal(state.counts.refresh_failed,1);assert.equal(state.counts.completed,2);assert.equal(state.savedDataStocks,3);
  const refreshed=state.stocks.find(r=>r.symbol==='AAA');assert.deepEqual(refreshed.result,saved.result);assert.equal(refreshed.lastSuccess,saved.lastSuccess);assert.equal(refreshed.hasSavedData,true);
  await assert.rejects(createBatch(deps).run({automatic:true}),e=>e.status===429);assert.equal(calls.length,1);
  time+=3600001;offline=false;await createBatch(deps).run({mode:'retry'});assert.equal(batch.status().counts.completed,3);
  // A previous failed refresh is reclassified when read, without changing old data.
  const file=path.join(folder,'progress.json'),old=JSON.parse(fs.readFileSync(file));old.stocks.AAA.status='failed';old.stocks.AAA.error='SEC download failed: EAI_AGAIN';old.stocks.NEW={symbol:'NEW',status:'failed',attempts:1,error:'SEC download failed: EAI_AGAIN'};fs.writeFileSync(file,JSON.stringify(old));
  state=createBatch(deps).status();assert.equal(state.counts.refresh_failed,1);assert.equal(state.counts.failed,1);assert.equal(state.savedDataStocks,2);
 }finally{fs.rmSync(folder,{recursive:true,force:true});}
});
