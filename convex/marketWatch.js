import {
  mutationGeneric as mutation,
  queryGeneric as query,
} from "convex/server";
import { v } from "convex/values";
import { marketScanFields, indicatorDetails } from "./schema.js";

function authorize(secret) {
  if (
    !process.env.PREDICTION_STORE_SECRET ||
    secret !== process.env.PREDICTION_STORE_SECRET
  )
    throw new Error("Unauthorized market scan access");
}
const current = (ctx) =>
  ctx.db
    .query("marketScans")
    .withIndex("by_key", (q) => q.eq("key", "latest"))
    .unique();
function invalidFall(row, expectedSession) {
  const f = row.fall;
  return (
    !f ||
    f.checks
      .map((c) => c.id)
      .sort()
      .join(",") !== "breakdown,momentum,volume" ||
    f.checks.some((c) =>
      c.value === null
        ? c.status !== "unknown"
        : !Number.isFinite(c.value) ||
          c.status !==
            ((
              c.id === "volume"
                ? c.value >= 1.5
                : c.id === "momentum"
                  ? c.value <= -0.02
                  : c.value < 0
            )
              ? "met"
              : "not_met"),
    ) ||
    f.met !== f.checks.filter((c) => c.status === "met").length ||
    f.checks.find((c) => c.id === "volume").value !==
      row.checks.find((c) => c.id === "volume").value ||
    f.checks.find((c) => c.id === "momentum").value !==
      row.checks.find((c) => c.id === "momentum").value ||
    (["stale", "incomplete"].includes(row.status) && f.status !== row.status) ||
    (["watch", "no_signal"].includes(f.status) &&
      (row.asOf !== expectedSession ||
        f.checks.some((c) => c.status === "unknown"))) ||
    (f.status === "watch" && f.met !== 3) ||
    (f.status === "no_signal" && f.met === 3)
  );
}
export const latest = query({
  args: { secret: v.string() },
  handler: async (ctx, { secret }) => {
    authorize(secret);
    return (await current(ctx))?.scan ?? null;
  },
});
export const indicator = query({
  args: {
    secret: v.string(),
    ticker: v.string(),
    expectedSession: v.string(),
    version: v.string(),
  },
  handler: async (ctx, { secret, ticker, expectedSession, version }) => {
    authorize(secret);
    const row = await ctx.db
      .query("marketIndicatorDetails")
      .withIndex("by_ticker", (q) => q.eq("ticker", ticker))
      .unique();
    return row?.expectedSession === expectedSession &&
      row?.enhanced.version === version
      ? row.enhanced
      : null;
  },
});

function validSummary(s) {
  return (
    s &&
    Number.isSafeInteger(s.score) &&
    Number.isSafeInteger(s.coverage) &&
    s.score >= 0 &&
    s.score <= s.coverage &&
    s.coverage <= 100 &&
    (s.stage !== "limited_history" ||
      (Number.isSafeInteger(s.historySessions) &&
        s.historySessions >= 2 &&
        s.historySessions < 26 &&
        s.strength === "limited"))
  );
}

export const save = mutation({
  args: {
    secret: v.string(),
    scan: v.object(marketScanFields),
    details: v.optional(v.array(indicatorDetails)),
    lease: v.object({ key: v.string(), owner: v.string() }),
  },
  handler: async (ctx, { secret, scan, lease, details = [] }) => {
    authorize(secret);
    const lock = await ctx.db
      .query("operationLocks")
      .withIndex("by_key", (q) => q.eq("key", lease.key))
      .unique();
    if (
      lease.key !== "market-checklist" ||
      !lock ||
      lock.owner !== lease.owner ||
      lock.expiresAt <= Date.now()
    )
      throw new Error("Market scan lease expired");
    const day = (value) =>
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value;
    const symbols = [
      ...scan.rows.map((row) => row.ticker),
      ...scan.unavailable,
    ];
    if (
      !day(scan.expectedSession) ||
      !Number.isFinite(Date.parse(scan.startedAt)) ||
      !Number.isFinite(Date.parse(scan.updatedAt)) ||
      Date.parse(scan.updatedAt) < Date.parse(scan.startedAt) ||
      scan.universe.length < 400 ||
      scan.universe.length > 600 ||
      new Set(scan.universe).size !== scan.universe.length ||
      scan.universe.some((t) => !/^[A-Z][A-Z0-9.-]{0,14}$/.test(t)) ||
      !Number.isSafeInteger(scan.processed) ||
      scan.processed < 1 ||
      scan.processed > scan.universe.length ||
      scan.complete !== (scan.processed === scan.universe.length) ||
      symbols.length !== scan.processed ||
      new Set(symbols).size !== symbols.length ||
      symbols.some(
        (t) => !scan.universe.slice(0, scan.processed).includes(t),
      ) ||
      scan.rows.some(
        (row) =>
          !day(row.asOf) ||
          row.asOf > scan.expectedSession ||
          row.checks
            .map((c) => c.id)
            .sort()
            .join(",") !== "breakout,momentum,volume" ||
          row.checks.some((c) =>
            c.value === null
              ? c.status !== "unknown"
              : !Number.isFinite(c.value) ||
                c.status !==
                  (c.id === "breakout"
                    ? c.value > 0
                      ? "met"
                      : "not_met"
                    : c.value >= (c.id === "volume" ? 1.5 : 0.02)
                      ? "met"
                      : "not_met"),
          ) ||
          row.met !== row.checks.filter((c) => c.status === "met").length ||
          ((row.status === "watch" || row.status === "no_signal") &&
            (row.asOf !== scan.expectedSession ||
              row.checks.some((c) => c.status === "unknown"))) ||
          (row.status === "watch" && row.met !== 3) ||
          (row.status === "no_signal" && row.met === 3) ||
          ((scan.ruleVersion !== "price_volume_v2" || row.fall) &&
            invalidFall(row, scan.expectedSession)) ||
          (scan.ruleVersion === "risk_indicators_v2" &&
            (!row.enhanced ||
              !validSummary(row.enhanced.rise) ||
              !validSummary(row.enhanced.fall))),
      )
    )
      throw new Error("Invalid market scan");
    if (
      details.length > 24 ||
      new Set(details.map((d) => d.ticker)).size !== details.length
    )
      throw new Error("Invalid indicator details");
    for (const detail of details) {
      const row = scan.rows.find((r) => r.ticker === detail.ticker);
      if (detail.expectedSession !== scan.expectedSession || !row?.enhanced)
        throw new Error("Invalid indicator details");
      for (const direction of ["rise", "fall"]) {
        const d = detail.enhanced[direction],
          summary = row.enhanced[direction];
        const weights = {
          volume: 20,
          momentum: 20,
          break: 20,
          market: 15,
          sector: 15,
          confirmation: 10,
        };
        if (
          !validSummary(d) ||
          d.factors.length !== 6 ||
          new Set(d.factors.map((f) => f.id)).size !== 6 ||
          d.factors.some(
            (f) =>
              weights[f.id] !== f.weight ||
              (f.value === null
                ? f.status !== "unknown"
                : !Number.isFinite(f.value)),
          ) ||
          d.score !==
            d.factors
              .filter((f) => f.status === "met")
              .reduce((s, f) => s + f.weight, 0) ||
          d.coverage !==
            d.factors
              .filter((f) => f.status !== "unknown")
              .reduce((s, f) => s + f.weight, 0) ||
          ["score", "coverage", "stage", "strength", "historySessions"].some(
            (k) => summary[k] !== d[k],
          ) ||
          (d.stage === "limited_history" && !d.limitedMetrics) ||
          d.validation.length !== 2 ||
          d.validation
            .map((r) => r.horizon)
            .sort((a, b) => a - b)
            .join(",") !== "5,10" ||
          d.validation.some(
            (r) =>
              r.through > scan.expectedSession ||
              r.from > r.through ||
              [r.development, r.holdout, r.baseline, ...r.folds].some(
                (s) =>
                  !Number.isSafeInteger(s.samples) ||
                  s.samples < 0 ||
                  (s.successRate !== null &&
                    (!Number.isFinite(s.successRate) ||
                      s.successRate < 0 ||
                      s.successRate > 1)),
              ),
          )
        )
          throw new Error("Invalid indicator details");
      }
    }
    const old = await current(ctx);
    if (
      old &&
      (old.scan.expectedSession > scan.expectedSession ||
        Date.parse(old.scan.updatedAt) > Date.parse(scan.updatedAt))
    )
      throw new Error("Outdated market scan write");
    for (const detail of details) {
      const existing = await ctx.db
        .query("marketIndicatorDetails")
        .withIndex("by_ticker", (q) => q.eq("ticker", detail.ticker))
        .unique();
      if (existing) await ctx.db.replace(existing._id, detail);
      else await ctx.db.insert("marketIndicatorDetails", detail);
    }
    const value = { key: "latest", scan };
    const id = old
      ? (await ctx.db.replace(old._id, value), old._id)
      : await ctx.db.insert("marketScans", value);
    return { id };
  },
});
