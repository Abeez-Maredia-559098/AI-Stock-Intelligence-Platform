import test from "node:test";
import assert from "node:assert/strict";
import {waitForTraining} from "./trainingJob.ts";

const selection={ticker:"A",model_type:"ridge",target_key:"open_to_close"};
const job=(status,message="")=>({jobId:"job-a",status,message,elapsedSeconds:3});
test("long training uses a quick submission and short status polls",async()=>{
  const states=["queued","running","completed"],urls=[],progress=[];
  const result=await waitForTraining(async(url)=>{urls.push(url);return Response.json(job(states.shift()));},selection,{signal:new AbortController().signal,intervalMs:0,onProgress:j=>progress.push(j.status)});
  assert.equal(result.status,"completed");
  assert.deepEqual(urls,["/api/action/train","/api/training-jobs/job-a","/api/training-jobs/job-a"]);
  assert.deepEqual(progress,["queued","running","completed"]);
});
test("temporary tunnel timeout is retried and real training failures remain visible",async()=>{
  let calls=0;
  await waitForTraining(async()=>++calls===1?new Response("Gateway timeout",{status:504}):Response.json(job("completed")),selection,{signal:new AbortController().signal,intervalMs:0});
  assert.equal(calls,2);
  await assert.rejects(waitForTraining(async()=>Response.json(job("failed","Insufficient history")),selection,{signal:new AbortController().signal}),/Insufficient history/);
});
test("cancelling the browser wait stops polling without cancelling the server job",async()=>{
  const controller=new AbortController();let calls=0;
  await assert.rejects(waitForTraining(async()=>{calls++;return Response.json(job("running"));},selection,{signal:controller.signal,intervalMs:0,onProgress:()=>controller.abort()}),{name:"AbortError"});
  assert.equal(calls,1);
});
