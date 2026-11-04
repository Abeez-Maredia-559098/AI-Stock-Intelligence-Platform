import test from "node:test";
import assert from "node:assert/strict";
import {confirmedHybridForecast} from "./hybridReceipt.ts";

function receipt() {
  const hybrid = {ridgeReturn: .01, boostingReturn: .03, ridgeWeight: .5, feedbackSamples: 0};
  return {saved: true, recordId: "saved-1", rows: [{_id: "saved-1", key: "identity-key", ticker: "AAPL", modelType: "hybrid", targetKey: "open_to_close", signalDate: "2026-10-21", predictedReturn: .02, hybrid}]};
}
test("older response without forecast is recovered only from matching saved row", () => {
  const result = confirmedHybridForecast(receipt(), "AAPL", "open_to_close");
  assert.equal(result.as_of, "2026-10-21");
  assert.equal(result.predicted_return, .02);
});
test("explicit forecast agrees with authenticated saved row", () => {
  const value = receipt();
  value.forecast = confirmedHybridForecast(value, "AAPL", "open_to_close");
  assert.deepEqual(confirmedHybridForecast(value, "AAPL", "open_to_close"), value.forecast);
});
test("other stocks, models, periods and receipt identities cannot confirm a save", () => {
  for (const change of [{ticker: "MSFT"}, {modelType: "ridge"}, {targetKey: "open_to_close_5d"}, {_id: "different"}]) {
    const value = receipt(); Object.assign(value.rows[0], change);
    assert.throws(() => confirmedHybridForecast(value, "AAPL", "open_to_close"));
  }
  assert.throws(() => confirmedHybridForecast({...receipt(), saved: false}, "AAPL", "open_to_close"));
});
test("inconsistent blend, missing metadata and unsafe sample counts are rejected", () => {
  for (const change of [{ridgeWeight: 2}, {feedbackSamples: 1.5}, {feedbackSamples: 61}, {ridgeReturn: undefined}, {boostingReturn: Infinity}]) {
    const value = receipt(); Object.assign(value.rows[0].hybrid, change);
    assert.throws(() => confirmedHybridForecast(value, "AAPL", "open_to_close"));
  }
  const value = receipt(); value.rows[0].predictedReturn = .9;
  assert.throws(() => confirmedHybridForecast(value, "AAPL", "open_to_close"));
});
test("explicit forecast mismatches are not silently replaced", () => {
  for (const change of [{ticker: "MSFT"}, {as_of: "2026-10-20"}, {predicted_return: .03}]) {
    const value = receipt(); value.forecast = {...confirmedHybridForecast(value, "AAPL", "open_to_close"), ...change};
    assert.throws(() => confirmedHybridForecast(value, "AAPL", "open_to_close"), /disagreed/);
  }
});
test("newer saved session is preserved for the caller's state reload", () => {
  const value = receipt(); value.rows[0].signalDate = "2026-10-22";
  assert.equal(confirmedHybridForecast(value, "AAPL", "open_to_close").as_of, "2026-10-22");
});
