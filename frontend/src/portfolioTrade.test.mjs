import test from "node:test";
import assert from "node:assert/strict";
import {availableShares, tradeValidation} from "./portfolioTrade.ts";

test("sell limits reflect the actual holdings, including duplicate share classes and fractions", () => {
  const holdings = [{symbol:"AAPL",shares:10},{symbol:"aapl",shares:"2.5"},{symbol:"BRK.B",shares:1}];
  assert.equal(availableShares(holdings,"AAPL"),12.5);
  assert.match(tradeValidation(holdings,{action:"SELL",symbol:"AAPL",shares:300}),/12.5 AAPL shares/);
  assert.equal(tradeValidation(holdings,{action:"SELL",symbol:"AAPL",shares:12.5}),null);
  assert.equal(tradeValidation(holdings,{action:"SELL",symbol:"BRK-B",shares:1}),null);
});
test("unknown holdings, invalid quantities and empty symbols produce actionable errors", () => {
  assert.match(tradeValidation([],{action:"SELL",symbol:"AAPL",shares:1}),/do not hold/);
  for(const shares of ["",0,-1,Infinity,NaN,1000000001])assert.match(tradeValidation([],{action:"BUY",symbol:"AAPL",shares}),/greater than zero/);
  assert.match(tradeValidation([],{action:"BUY",symbol:"",shares:1}),/valid trade symbol/);
  assert.equal(tradeValidation([],{action:"BUY",symbol:"AAPL",shares:300}),null);
});
