import {
  mutationGeneric as mutation,
  queryGeneric as query,
} from "convex/server";
import { v } from "convex/values";
const channel = v.literal("email");
function authorize(secret) {
  if (
    !process.env.PREDICTION_STORE_SECRET ||
    secret !== process.env.PREDICTION_STORE_SECRET
  )
    throw new Error("Unauthorized");
}
async function owner(ctx) {
  const u = await ctx.auth.getUserIdentity();
  if (!u?.tokenIdentifier) throw new Error("Sign in to access notifications");
  return u.tokenIdentifier;
}
const pref = (ctx, id) =>
  ctx.db
    .query("notificationPreferences")
    .withIndex("by_owner", (q) => q.eq("ownerId", id))
    .unique();
export const read = query({
  args: { secret: v.string() },
  handler: async (ctx, { secret }) => {
    authorize(secret);
    const id = await owner(ctx);
    const p = await pref(ctx, id);
    const rows = await ctx.db
      .query("notifications")
      .withIndex("by_owner", (q) => q.eq("ownerId", id))
      .order("desc")
      .take(100);
    const items = await Promise.all(
      rows.map(async (row) => {
        const [prediction, delivery] = await Promise.all([
          ctx.db.get(row.predictionId),
          ctx.db
            .query("notificationDeliveries")
            .withIndex("by_notification", (q) => q.eq("notificationId", row._id))
            .unique(),
        ]);
        const ownedPrediction = prediction?.ownerId === id ? prediction : null;
        return {
          ...row,
          modelType: ownedPrediction?.modelType,
          targetKey: ownedPrediction?.targetKey,
          readAt: row.readAt ?? (
            p?.readThrough != null && row._creationTime <= p.readThrough
              ? p.readThrough
              : undefined
          ),
          delivery,
        };
      }),
    );
    const { ownerId, sms, smsVerifiedAt, readThrough, ...saved } = p ?? {};
    const preferences = {
      ...saved,
      channel: "email",
      enabled: p?.channel === "email" && !!p.enabled,
    };
    return { preferences, items };
  },
});
export const preferences = mutation({
  args: { secret: v.string(), enabled: v.boolean(), channel },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const id = await owner(ctx);
    const p = await pref(ctx, id);
    if (a.enabled && !p?.emailVerifiedAt)
      throw new Error("Verify your selected contact first");
    const data = {
      enabled: a.enabled,
      channel: a.channel,
      updatedAt: Date.now(),
    };
    if (p) await ctx.db.patch(p._id, data);
    else
      await ctx.db.insert("notificationPreferences", { ownerId: id, ...data });
    return { saved: true };
  },
});
export const markRead = mutation({
  args: { secret: v.string(), id: v.optional(v.id("notifications")) },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const id = await owner(ctx);
    if (a.id) {
      const row = await ctx.db.get(a.id);
      if (!row || row.ownerId !== id) throw new Error("Notification not found");
      if (!row.readAt) await ctx.db.patch(row._id, { readAt: Date.now() });
    } else {
      const latest = await ctx.db
        .query("notifications")
        .withIndex("by_owner", (q) => q.eq("ownerId", id))
        .order("desc")
        .first();
      if (!latest) return { saved: true };
      const p = await pref(ctx, id);
      const readThrough = latest._creationTime;
      if (p) {
        await ctx.db.patch(p._id, { readThrough });
      } else {
        await ctx.db.insert("notificationPreferences", {
          ownerId: id,
          enabled: false,
          channel: "email",
          updatedAt: Date.now(),
          readThrough,
        });
      }
    }
    return { saved: true };
  },
});
export const beginChallenge = mutation({
  args: {
    secret: v.string(),
    channel,
    destination: v.string(),
    digest: v.string(),
  },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const id = await owner(ctx);
    const old = await ctx.db
      .query("notificationChallenges")
      .withIndex("by_owner_channel", (q) =>
        q.eq("ownerId", id).eq("channel", a.channel),
      )
      .unique();
    const now = Date.now();
    if (old && now - old.createdAt < 60000)
      throw new Error("Wait one minute before requesting another code");
    // Bound both rapid retries and daily paid message usage per signed-in account.
    const p = await pref(ctx, id);
    const day = new Date(now).toISOString().slice(0, 10);
    const count = p?.verificationDay === day ? (p.verificationCount ?? 0) : 0;
    if (count >= 5) throw new Error("Daily verification limit reached");
    const usage = { verificationDay: day, verificationCount: count + 1 };
    if (p) await ctx.db.patch(p._id, usage);
    else
      await ctx.db.insert("notificationPreferences", {
        ownerId: id,
        enabled: false,
        channel: a.channel,
        updatedAt: now,
        ...usage,
      });
    const data = {
      ownerId: id,
      channel: a.channel,
      destination: a.destination,
      digest: a.digest,
      attempts: 0,
      createdAt: now,
      expiresAt: now + 600000,
    };
    if (old) await ctx.db.replace(old._id, data);
    else await ctx.db.insert("notificationChallenges", data);
    return { created: true };
  },
});
export const verifyChallenge = mutation({
  args: { secret: v.string(), channel, digest: v.string() },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const id = await owner(ctx);
    const c = await ctx.db
      .query("notificationChallenges")
      .withIndex("by_owner_channel", (q) =>
        q.eq("ownerId", id).eq("channel", a.channel),
      )
      .unique();
    if (!c || c.expiresAt < Date.now() || c.attempts >= 5)
      return { verified: false };
    if (c.digest !== a.digest) {
      await ctx.db.patch(c._id, { attempts: c.attempts + 1 });
      return { verified: false };
    }
    const p = await pref(ctx, id);
    const data = { email: c.destination, emailVerifiedAt: Date.now() };
    await ctx.db.patch(p._id, { ...data, updatedAt: Date.now() });
    await ctx.db.delete(c._id);
    return { verified: true };
  },
});
export async function enqueueResultNotification(
  ctx,
  p,
  actualReturn,
  directionCorrect,
) {
  if (!p.ownerId) return;
  const existing = await ctx.db
    .query("notifications")
    .withIndex("by_prediction", (q) => q.eq("predictionId", p._id))
    .unique();
  if (existing) return;
  const title = `${p.ticker} prediction result is available`;
  const pct = (x) => `${x >= 0 ? "+" : ""}${(100 * x).toFixed(2)}%`;
  const body = `${p.ticker}: predicted ${pct(p.predictedReturn)}, actual ${pct(actualReturn)}. Direction ${directionCorrect ? "matched" : "did not match"}. ${p.entryDate} to ${p.exitDate}.`;
  const notificationId = await ctx.db.insert("notifications", {
    ownerId: p.ownerId,
    predictionId: p._id,
    title,
    body,
    createdAt: Date.now(),
  });
  const prefs = await pref(ctx, p.ownerId);
  if (!prefs?.enabled || prefs.channel !== "email") return;
  const destination = prefs.email;
  const verified = prefs.emailVerifiedAt;
  if (!destination || !verified) return;
  await ctx.db.insert("notificationDeliveries", {
    ownerId: p.ownerId,
    notificationId,
    channel: prefs.channel,
    destination,
    state: "queued",
    createdAt: Date.now(),
  });
}
export const claim = mutation({
  args: { secret: v.string(), channels: v.array(channel) },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const legacy = await ctx.db
      .query("notificationDeliveries")
      .withIndex("by_state", (q) => q.eq("state", "queued"))
      .take(100);
    for (const row of legacy)
      if (row.channel !== "email")
        await ctx.db.patch(row._id, {
          state: "skipped",
          error: "Delivery method removed",
          finishedAt: Date.now(),
        });
    // A crashed/ambiguous attempt is never blindly resent.
    const expired = await ctx.db
      .query("notificationDeliveries")
      .withIndex("by_state", (q) => q.eq("state", "processing"))
      .take(100);
    for (const r of expired)
      if ((r.claimedAt ?? 0) < Date.now() - 600000)
        await ctx.db.patch(r._id, {
          state: "unknown",
          error: "Delivery attempt ended without confirmation",
        });
    for (const c of a.channels) {
      const rows = await ctx.db
        .query("notificationDeliveries")
        .withIndex("by_state_channel", (q) =>
          q.eq("state", "queued").eq("channel", c),
        )
        .take(20);
      for (const row of rows) {
        const p = await pref(ctx, row.ownerId);
        const dest = p?.email;
        if (!p?.enabled || p.channel !== c || dest !== row.destination) {
          await ctx.db.patch(row._id, {
            state: "skipped",
            error: "Notification preferences changed",
          });
          continue;
        }
        await ctx.db.patch(row._id, {
          state: "processing",
          claimedAt: Date.now(),
        });
        const n = await ctx.db.get(row.notificationId);
        return { ...row, title: n.title, body: n.body };
      }
    }
    return null;
  },
});
export const finish = mutation({
  args: {
    secret: v.string(),
    id: v.id("notificationDeliveries"),
    state: v.union(
      v.literal("accepted"),
      v.literal("failed"),
      v.literal("unknown"),
    ),
    providerId: v.optional(v.string()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, a) => {
    authorize(a.secret);
    const r = await ctx.db.get(a.id);
    if (!r || r.state !== "processing") return { updated: false };
    await ctx.db.patch(r._id, {
      state: a.state,
      providerId: a.providerId,
      error: a.error,
      finishedAt: Date.now(),
    });
    return { updated: true };
  },
});
