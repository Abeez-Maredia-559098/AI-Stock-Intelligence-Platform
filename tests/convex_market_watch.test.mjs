import test from "node:test";
import assert from "node:assert/strict";
import {save, latest} from "../convex/marketWatch.js";

process.env.PREDICTION_STORE_SECRET = "scan-test";
const secret = "scan-test";
const universe = Array.from({length: 400}, (_, i) => "A" + String.fromCharCode(65 + Math.floor(i / 26), 65 + i % 26));
const scan = {expectedSession: "2026-10-19", startedAt: "2026-10-19T22:00:00Z", updatedAt: "2026-10-19T22:01:00Z",
  ruleVersion: "price_volume_v2", universe, processed: 1, complete: false, unavailable: [],
  rows: [{ticker: universe[0], asOf: "2026-10-19", status: "watch", met: 3,
    checks: [{id: "volume", value: 2, status: "met"}, {id: "momentum", value: .03, status: "met"}, {id: "breakout", value: .01, status: "met"}]}]};
const lease = {key: "market-checklist", owner: "worker"};
function context() {
  let record = null;
  return {db: {query: table => ({withIndex: () => ({unique: async () => table === "operationLocks" ? {owner: "worker", expiresAt: Date.now() + 10000} : record})}),
    insert: async (table, value) => {assert.equal(table, "marketScans"); record = {...value, _id: "scan-id"}; return record._id;},
    replace: async (id, value) => {record = {...value, _id: id};}}};
}
test("shared scan is stored separately and requires service authorization and a live lease", async () => {
  const ctx = context();
  await assert.rejects(latest._handler(ctx, {secret: "wrong"}), /Unauthorized/);
  await assert.rejects(save._handler(ctx, {secret, scan, lease: {...lease, owner: "other"}}), /lease/);
  assert.equal((await save._handler(ctx, {secret, scan, lease})).id, "scan-id");
  assert.deepEqual(await latest._handler(ctx, {secret}), scan);
});
test("invalid coverage, fake scores, future bars and incomplete current checks are rejected", async () => {
  for (const candidate of [
    {...scan, processed: 2}, {...scan, complete: true}, {...scan, unavailable: [universe[0]]},
    {...scan, rows: [{...scan.rows[0], met: 2}]},
    {...scan, rows: [{...scan.rows[0], asOf: "2026-10-20"}]},
    {...scan, rows: [{...scan.rows[0], checks: scan.rows[0].checks.map(c => ({...c, value: 0}))}]},
    {...scan, rows: [{...scan.rows[0], checks: scan.rows[0].checks.map(c => ({...c, value: null, status: "unknown"})), met: 0}]},
  ]) await assert.rejects(save._handler(context(), {secret, scan: candidate, lease}), /Invalid/);
});

test("bearish rankings require verified negative momentum and breakdown checks", async () => {
  const candidate = structuredClone(scan);
  candidate.ruleVersion = "price_volume_rise_fall_v1";
  candidate.rows[0].status = "no_signal";
  candidate.rows[0].met = 1;
  candidate.rows[0].checks[1] = {id: "momentum", value: -.03, status: "not_met"};
  candidate.rows[0].checks[2] = {id: "breakout", value: -.1, status: "not_met"};
  candidate.rows[0].fall = {status: "watch", met: 3, checks: [
    {id: "volume", value: 2, status: "met"}, {id: "momentum", value: -.03, status: "met"},
    {id: "breakdown", value: -.01, status: "met"}]};
  assert.equal((await save._handler(context(), {secret, scan: candidate, lease})).id, "scan-id");
  for (const change of [
    row => {delete row.fall;},
    row => {row.fall.met = 2;},
    row => {row.fall.checks[1].value = .03;},
    row => {row.fall.checks[2].value = 0;},
    row => {row.fall.checks[0].value = 3;},
  ]) {
    const invalid = structuredClone(candidate);
    change(invalid.rows[0]);
    await assert.rejects(save._handler(context(), {secret, scan: invalid, lease}), /Invalid/);
  }
});

test("enhanced reports are committed with summaries and reject inconsistent scores", async () => {
  const candidate = structuredClone(scan);
  candidate.ruleVersion = "risk_indicators_v2";
  candidate.rows[0].fall = {status: "no_signal", met: 1, checks: [
    {id: "volume", value: 2, status: "met"}, {id: "momentum", value: .03, status: "not_met"}, {id: "breakdown", value: .01, status: "not_met"}]};
  const summary = {score: 0, coverage: 70, stage: "no_signal", strength: "limited"};
  candidate.rows[0].enhanced = {version: "risk_indicators_v2", sector: null, rise: summary, fall: summary};
  const stats = {samples: 0, successRate: null, averageReturn: null, alignedReturn: null, afterIllustrativeCosts: null, worstAlignedReturn: null};
  const signal = {...summary, factors: Object.entries({volume: 20, momentum: 20, break: 20, market: 15, sector: 15, confirmation: 10}).map(([id, weight]) =>
    ({id, weight, label: id, value: ["market", "sector"].includes(id) ? null : 0, status: ["market", "sector"].includes(id) ? "unknown" : "not_met"})),
    validation: [5, 10].map(horizon => ({horizon, status: "insufficient", from: "2026-01-01", through: "2026-10-19", development: stats, holdout: stats, baseline: stats, folds: [stats, stats]}))};
  const detail = {ticker: universe[0], expectedSession: candidate.expectedSession, enhanced: {version: "risk_indicators_v2", sector: null, rise: signal, fall: structuredClone(signal)}};
  const writes = [];
  const ctx = {db: {query: table => ({withIndex: () => ({unique: async () => table === "operationLocks" ? {owner: "worker", expiresAt: Date.now()+10000} : null})}),
    insert: async (table, value) => {writes.push({table, value}); return table;}}};
  await save._handler(ctx, {secret, scan: candidate, lease, details: [detail]});
  assert.deepEqual(writes.map(w => w.table), ["marketIndicatorDetails", "marketScans"]);
  const bad = structuredClone(detail);
  bad.enhanced.rise.score = 50;
  await assert.rejects(save._handler(ctx, {secret, scan: candidate, lease, details: [bad]}), /Invalid indicator/);
  const limited = structuredClone(candidate);
  const limitedDetail = structuredClone(detail);
  for (const direction of ["rise", "fall"]) {
    Object.assign(limited.rows[0].enhanced[direction], {stage: "limited_history", historySessions: 16});
    Object.assign(limitedDetail.enhanced[direction], {stage: "limited_history", historySessions: 16,
      limitedMetrics: {return5: .01, directionalVolumeRatio: .8, range10: -.02}});
  }
  await save._handler(ctx, {secret, scan: limited, lease, details: [limitedDetail]});
  limited.rows[0].enhanced.rise.historySessions = 26;
  await assert.rejects(save._handler(ctx, {secret, scan: limited, lease, details: [limitedDetail]}), /Invalid/);
});
