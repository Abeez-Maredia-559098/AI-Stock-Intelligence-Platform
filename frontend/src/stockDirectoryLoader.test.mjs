import test from "node:test";
import assert from "node:assert/strict";
import {createStockDirectoryLoader} from "./stockDirectoryLoader.ts";

const directory = {stocks:[{ticker:"AAPL",name:"Apple Inc.",sector:"Information Technology"}]};
test("parallel views share one request and reuse fresh company metadata", async () => {
  let calls=0, time=0;
  const load=createStockDirectoryLoader(100,()=>time);
  const fetcher=async()=>{calls++; return Response.json(directory);};
  const values=await Promise.all([load(fetcher),load(fetcher),load(fetcher)]);
  assert.deepEqual(values,[directory,directory,directory]);
  await load(fetcher);
  assert.equal(calls,1);
  time=101;
  await load(fetcher);
  assert.equal(calls,2);
});
test("one cancelled consumer does not cancel another and failures remain retryable", async()=>{
  const load=createStockDirectoryLoader();
  let finish;
  const fetcher=()=>new Promise(resolve=>{finish=()=>resolve(Response.json(directory));});
  const controller=new AbortController();
  const cancelled=load(fetcher,controller.signal);
  const active=load(fetcher);
  controller.abort();
  await assert.rejects(cancelled,{name:"AbortError"});
  finish();
  assert.deepEqual(await active,directory);
  const retry=createStockDirectoryLoader();
  await assert.rejects(retry(async()=>{throw new Error("offline");}));
  assert.deepEqual(await retry(async()=>Response.json(directory)),directory);
});
