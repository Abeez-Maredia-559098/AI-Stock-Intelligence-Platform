import test from "node:test";
import assert from "node:assert/strict";
import {filteredPredictionPage, matchesPredictionFilter} from "./predictionFilters.ts";

const win = {status: "settled", predictedReturn: -.02, actualReturn: -.01};
const loss = {status: "settled", predictedReturn: .02, actualReturn: -.01};
const pending = {status: "pending", predictedReturn: .02};

test("stock search matches company names and tickers across pages with other filters", async () => {
  const apple = {...win, ticker: "AAPL", modelType: "ridge", targetKey: "open_to_close"};
  const names = {AAPL: "Apple Inc.", MSFT: "Microsoft"};
  const result = await filteredPredictionPage(async cursor => cursor
    ? {rows: [apple, {...apple, ...loss}], hasMore: false, cursor: null}
    : {rows: [{...apple, ticker: "MSFT"}], hasMore: true, cursor: "older"},
  "wins", null, "open_to_close", "ridge", " APPLE ", names);
  assert.deepEqual(result.rows, [apple]);
  const tickerResult = await filteredPredictionPage(async () => ({rows: [apple], hasMore: false, cursor: null}), "all", null, "all", "all", "aapl");
  assert.deepEqual(tickerResult.rows, [apple]);
});

test("model filter combines with period and outcome while searching older pages", async () => {
  const matching = {...win, targetKey: "open_to_close", modelType: "ridge"};
  const result = await filteredPredictionPage(async cursor => cursor
    ? {rows: [matching, {...matching, ...loss}, {...matching, targetKey: "open_to_close_5d"}], hasMore: false, cursor: null}
    : {rows: [{...matching, modelType: "hybrid"}], hasMore: true, cursor: "older"},
  "wins", null, "open_to_close", "ridge");
  assert.deepEqual(result.rows, [matching]);
  const next = await filteredPredictionPage(async cursor => {
    assert.equal(cursor, "next");
    return {rows: [matching, {...matching, modelType: "hybrid"}], hasMore: false, cursor: null};
  }, "all", "next", "all", "ridge");
  assert.deepEqual(next.rows, [matching]);
});

test("session and outcome filters combine across older pages", async () => {
  const matching = {...win, targetKey: "open_to_close_5d"};
  const calls = [];
  const result = await filteredPredictionPage(async cursor => {
    calls.push(cursor);
    return cursor ? {rows: [matching, {...loss, targetKey: "open_to_close_5d"}], hasMore: false, cursor: null}
      : {rows: [{...win, targetKey: "open_to_close"}, win], hasMore: true, cursor: "older"};
  }, "wins", null, "open_to_close_5d");
  assert.deepEqual(calls, [null, "older"]);
  assert.deepEqual(result.rows, [matching]);
});
test("outcome filters match overall directional counts and exclude unknown results", () => {
  assert.equal(matchesPredictionFilter(win, "wins"), true);
  assert.equal(matchesPredictionFilter(loss, "losses"), true);
  assert.equal(matchesPredictionFilter(pending, "pending"), true);
  assert.equal(matchesPredictionFilter(pending, "wins"), false);
  assert.equal(matchesPredictionFilter({...pending, status: "settled"}, "losses"), false);
  assert.equal(matchesPredictionFilter({...pending, status: "settled"}, "all"), true);
});
test("filters automatically search older pages instead of showing a false empty result", async () => {
  const calls = [];
  const result = await filteredPredictionPage(async cursor => {
    calls.push(cursor);
    return cursor ? {rows: [win, loss], hasMore: false, cursor: null} : {rows: [pending], hasMore: true, cursor: "older"};
  }, "wins");
  assert.deepEqual(calls, [null, "older"]);
  assert.deepEqual(result.rows, [win]);
});
test("load more preserves the selected filter and rejects looping cursors", async () => {
  const result = await filteredPredictionPage(async cursor => {
    assert.equal(cursor, "next-page");
    return {rows: [win, loss, pending], hasMore: false, cursor: null};
  }, "losses", "next-page");
  assert.deepEqual(result.rows, [loss]);
  await assert.rejects(filteredPredictionPage(async () => ({rows: [pending], hasMore: true, cursor: "stuck"}), "wins"), /fully searched/);
});

test("peer-confirmed Ridge history stays distinct from Ridge and Hybrid", async () => {
  const selected = {...win, ticker: "AAPL", modelType: "peer_confirmed_ridge", targetKey: "open_to_close"};
  const result = await filteredPredictionPage(async () => ({
    rows: [selected, {...selected, modelType: "ridge"}, {...selected, modelType: "hybrid"}],
    hasMore: false, cursor: null,
  }), "wins", null, "open_to_close", "peer_confirmed_ridge");
  assert.deepEqual(result.rows, [selected]);
});

test("pooled CatBoost has its own saved-history filter",async()=>{
 const selected={...win,ticker:"AMD",modelType:"pooled_catboost",targetKey:"open_to_close"};
 const page=await filteredPredictionPage(async()=>({rows:[selected,{...selected,modelType:"ridge"}],hasMore:false,cursor:null}),"all",null,"all","pooled_catboost");
 assert.deepEqual(page.rows,[selected]);
});


test("self-learning CatBoost has an isolated saved-history filter",async()=>{
 const selected={...win,ticker:"AAPL",modelType:"self_learning_catboost",targetKey:"open_to_close"};
 const page=await filteredPredictionPage(async()=>({rows:[selected,{...selected,modelType:"pooled_catboost"}],hasMore:false,cursor:null}),"all",null,"all","self_learning_catboost");
 assert.deepEqual(page.rows,[selected]);
});
