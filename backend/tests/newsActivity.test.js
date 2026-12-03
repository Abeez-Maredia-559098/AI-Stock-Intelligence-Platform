const test=require('node:test'),assert=require('node:assert/strict');
const {resolveHistoryRetry,historySummary,elapsed}=require('../services/newsActivity');
test('historical retry resolves running, completed and interrupted workers without stale queued labels',()=>{
 const job={symbol:'ECHO',stage:'history',status:'queued',pid:12,startedAt:'2026-10-18T12:00:00Z',finishedAt:'2026-10-18T12:00:00.020Z'};
 const progress={run:{pid:12,startedAt:job.startedAt,finishedAt:'2026-10-18T12:00:45Z',status:'completed',total:1,processed:1},stocks:{ECHO:{status:'completed',lastAttemptAt:job.startedAt,finishedAt:'2026-10-18T12:00:45Z'}}};
 assert.equal(resolveHistoryRetry(job,{running:true,progress},()=>true).status,'running');
 const completed=resolveHistoryRetry(job,{running:false,progress},()=>false);assert.equal(completed.status,'completed');assert.equal(completed.elapsedSeconds,45);
 assert.equal(resolveHistoryRetry(job,{running:false,progress:null},()=>false).status,'interrupted');
 const old=resolveHistoryRetry(job,{running:false,progress:{finishedAt:'2026-10-18T12:00:45Z',stocks:{ECHO:{status:'completed'}}}},()=>false);assert.equal(old.status,'completed');assert.equal(old.elapsedSeconds,null,'old runs do not invent exact duration');
 const report=historySummary({running:false,progress});assert.equal(report.total,1);assert.equal(report.elapsedSeconds,45);
 const interrupted=historySummary({running:false,progress:{run:{startedAt:job.startedAt,status:'running'}}});assert.equal(interrupted.status,'interrupted');assert.equal(interrupted.elapsedSeconds,null);
 assert.equal(elapsed('bad','bad'),null);
 const paused=resolveHistoryRetry(job,{running:false,progress:{...progress,run:{...progress.run,status:'paused'}}},()=>false);assert.equal(paused.status,'paused');assert.equal(paused.elapsedSeconds,45);
});
