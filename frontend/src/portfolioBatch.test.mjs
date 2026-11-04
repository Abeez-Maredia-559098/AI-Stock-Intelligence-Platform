import test from "node:test";
import assert from "node:assert/strict";
import {batchTradeValidation} from "./portfolioTrade.ts";

const holdings=[{symbol:"AAPL",shares:10},{symbol:"MSFT",shares:5}];
test("basket allows multiple portfolio stocks and applies separate BUY and SELL limits",()=>{
  assert.equal(batchTradeValidation(holdings,[{action:"SELL",symbol:"AAPL",shares:2},{action:"BUY",symbol:"MSFT",shares:1}]),null);
  assert.equal(batchTradeValidation(holdings,[{action:"BUY",symbol:"MSFT",shares:1000}]),null);
  assert.match(batchTradeValidation(holdings,[{action:"BUY",symbol:"MSFT",shares:1001}]),/limit is 1,000/);
  assert.match(batchTradeValidation(holdings,[{action:"SELL",symbol:"MSFT",shares:6}]),/cannot sell/);
});
test("selection is required, stocks cannot repeat, and edited holdings are rechecked",()=>{
  assert.match(batchTradeValidation(holdings,[{action:"BUY",symbol:"",shares:1}]),/select a stock/);
  assert.match(batchTradeValidation(holdings,[{action:"BUY",symbol:"AAPL",shares:1},{action:"SELL",symbol:"aapl",shares:1}]),/already selected/);
  assert.match(batchTradeValidation([{symbol:"MSFT",shares:1}],[{action:"SELL",symbol:"MSFT",shares:2}]),/cannot sell/);
  assert.match(batchTradeValidation(holdings,[{action:"BUY",symbol:"MSFT",shares:""}]),/greater than zero/);
});
