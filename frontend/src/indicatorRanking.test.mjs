import test from "node:test";
import assert from "node:assert/strict";
import {rankIndicators, toggleComparison} from "./indicatorRanking.ts";
const stock = (ticker, score, coverage = 100) => ({ticker, met: 0, enhanced: {rise: {score, coverage}, fall: {score, coverage}}});
test("lowest fall pressure includes zero scores and excludes incomplete coverage", () => {
  const rows = [stock("HIGH", 90), stock("ZERO", 0), stock("MISSING", 0, 30), stock("LOW", 10)];
  assert.deepEqual(rankIndicators(rows, {}, "fall", "least", "").map(r => r.ticker), ["ZERO", "LOW", "HIGH"]);
  assert.equal(rows[0].ticker, "HIGH");
});
test("search accepts company names or codes without dropping zero scores", () => {
  const rows = [stock("AAPL", 0), stock("AMD", 20)];
  assert.deepEqual(rankIndicators(rows, {AAPL: "Apple Inc."}, "rise", "most", "apple").map(r => r.ticker), ["AAPL"]);
  assert.deepEqual(rankIndicators(rows, {}, "rise", "most", " amd ").map(r => r.ticker), ["AMD"]);
});
test("least and most use their own indicator direction", () => {
  const a = stock("A", 10), b = stock("B", 90);
  a.enhanced.fall.score = 90; b.enhanced.fall.score = 10;
  assert.deepEqual(rankIndicators([a, b], {}, "rise", "least", "").map(r => r.ticker), ["A", "B"]);
  assert.deepEqual(rankIndicators([a, b], {}, "fall", "least", "").map(r => r.ticker), ["B", "A"]);
  assert.deepEqual(rankIndicators([a, b], {}, "rise", "most", "").map(r => r.ticker), ["B", "A"]);
  assert.deepEqual(rankIndicators([a, b], {}, "fall", "most", "").map(r => r.ticker), ["A", "B"]);
});
test("comparison enforces five unique stocks and supports removal", () => {
  let selected = [];
  for (const ticker of ["A", "B", "C", "D", "E", "F"]) selected = toggleComparison(selected, ticker);
  assert.deepEqual(selected, ["A", "B", "C", "D", "E"]);
  selected = toggleComparison(selected, "C");
  selected = toggleComparison(selected, "F");
  assert.deepEqual(selected, ["A", "B", "D", "E", "F"]);
});
