const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),os=require('os'),path=require('path'),vm=require('vm');
test('retry rechecks empty and recent caches, retaining successful older ranges',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'news-range-test-')),cache=path.join(folder,'cache-AAA');fs.mkdirSync(cache);
 const article={id:1,datetime:Date.parse('2026-01-02T12:00:00Z')/1000,url:'https://example.test/1',headline:'Saved headline'};
 fs.writeFileSync(path.join(cache,'2026-01-01_2026-01-07.json'),JSON.stringify([article]));
 fs.writeFileSync(path.join(cache,'2026-01-08_2026-01-14.json'),'[]');
 fs.writeFileSync(path.join(cache,'2026-01-15_2026-01-21.json'),JSON.stringify([article]));
 const calls=[],request={get:async(url,options)=>{calls.push(options.params.from);return {data:[]};}};
 const fakeRequire=name=>name==='axios'?request:name==='dotenv'?{config(){}}:require(name);fakeRequire.resolve=()=> 'dotenv';
 const context={require:fakeRequire,__dirname:path.resolve(__dirname,'../scripts'),process:{argv:['node','script','--symbol','AAA','--from','2026-01-01','--to','2026-01-21','--out',folder,'--refresh-empty','--refresh-from','2026-01-15'],env:{FINNHUB_API_KEY:'fixture'}},console:{log(){},error(message){throw Error(message);}},setTimeout:callback=>callback()};
 try{vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/downloadFinnhubHistory.js'),'utf8'),context);for(let i=0;i<50&&!fs.existsSync(path.join(folder,'AAA_2026-01-01_2026-01-21.json'));i++)await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(calls,['2026-01-08','2026-01-15']);assert.equal(JSON.parse(fs.readFileSync(path.join(folder,'AAA_2026-01-01_2026-01-21.json'))).articles.length,1);}finally{fs.rmSync(folder,{recursive:true,force:true});}
});
test('shared network errors stop after three bounded attempts without erasing a saved range',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'news-range-test-')),cache=path.join(folder,'cache-AAA');fs.mkdirSync(cache);const file=path.join(cache,'2026-01-01_2026-01-07.json');fs.writeFileSync(file,'[]');let calls=0;const errors=[];
 const fakeRequire=name=>name==='axios'?{get:async()=>{calls++;throw Error('DNS unavailable');}}:name==='dotenv'?{config(){}}:require(name);fakeRequire.resolve=()=> 'dotenv';
 const processFixture={argv:['node','script','--symbol','AAA','--from','2026-01-01','--to','2026-01-07','--out',folder,'--refresh-empty'],env:{FINNHUB_API_KEY:'fixture'}};
 try{vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/downloadFinnhubHistory.js'),'utf8'),{require:fakeRequire,__dirname:path.resolve(__dirname,'../scripts'),process:processFixture,console:{log(){},error(message){errors.push(message);}},setTimeout:callback=>callback()});for(let i=0;i<50&&!processFixture.exitCode;i++)await new Promise(resolve=>setImmediate(resolve));assert.equal(calls,3);assert.equal(processFixture.exitCode,1);assert.match(errors[0],/NEWS_NETWORK_COOLDOWN/);assert.equal(fs.readFileSync(file,'utf8'),'[]');}finally{fs.rmSync(folder,{recursive:true,force:true});}
});
