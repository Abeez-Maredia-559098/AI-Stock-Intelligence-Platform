import { useCallback, useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { periodLabel } from "./forecastPeriods";
import "./NotificationsPage.css";

const modelLabels = new Map([
  ["hist_gradient_boosting", "Gradient Boosting"],
  ["volatility_calibrated_gradient_boosting", "Volatility-calibrated Gradient Boosting"],
  ["ridge", "Ridge regression"],
  ["hybrid", "Hybrid (experimental)"],
  ["peer_confirmed_ridge", "Peer-confirmed Ridge"],
  ["self_learning_catboost", "Self-learning CatBoost hybrid"],
  ["pooled_catboost", "Pooled CatBoost"],
]);

type Channel = "email";
type Notice = {
  _id: string;
  title: string;
  body: string;
  createdAt: number;
  readAt?: number;
  modelType?: string;
  targetKey?: string;
  delivery?: { state: string; error?: string };
};
type Data = {
  preferences: {
    enabled?: boolean;
    channel?: Channel;
    email?: string;
    emailVerifiedAt?: number;
  };
  items: Notice[];
  providers: { email: boolean };
  setupIssues?: { email?: string | null };
};
async function response(r: Response) {
  const value = await r.json();
  if (!r.ok)
    throw new Error(
      value.error || value.detail || "Notifications could not be loaded.",
    );
  return value;
}
export default function NotificationsPage() {
  const fetcher = useAuthenticatedFetch();
  const [data, setData] = useState<Data | null>(null);
  const channel: Channel = "email";
  const [contact, setContact] = useState("");
  const [code, setCode] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    const v = await response(await fetcher("/api/notifications"));
    setData(v as Data);
    return v as Data;
  }, [fetcher]);
  useEffect(() => {
    let live = true;
    fetcher("/api/notifications")
      .then(response)
      .then((v: Data) => {
        if (!live) return;
        setData(v);
        setEnabled(
          v.preferences.channel === "email" && (v.preferences.enabled ?? false),
        );
        setContact(v.preferences.email ?? "");
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    const timer = window.setInterval(() => {
      fetcher("/api/notifications")
        .then(response)
        .then((v: Data) => {
          if (live) setData(v);
        })
        .catch(() => {});
    }, 30000);
    return () => {
      live = false;
      window.clearInterval(timer);
    };
  }, [fetcher]);
  async function action(body: Record<string, unknown>, success: string) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await response(
        await fetcher("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
      );
      await load();
      setMessage(success);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }
  const verified =
    data &&
    data.preferences.emailVerifiedAt &&
    data.preferences.email === contact.trim();
  return (
    <section className="notifications-page">
      <div className="notifications-heading">
        <div>
          <h1>
            <Bell size={28} aria-hidden="true" /> Notifications
          </h1>
          <p>
            Results from your saved predictions, with optional email alerts.
          </p>
        </div>
      </div>
      {error && (
        <p className="notification-error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="notification-success" role="status">
          {message}
        </p>
      )}
      <div className="notification-settings">
        <h2>Delivery preferences</h2>

        {data && !data.providers[channel] && (
          <p className="risk-caption">
            {data.setupIssues?.[channel] ??
              "Email" +
                " delivery is not configured yet. In-app notifications still work."}
          </p>
        )}
        <div className="notification-contact">
          <label>
            Email address
            <input
              type="email"
              autoComplete="email"
              value={contact}
              placeholder="you@example.com"
              onChange={(e) => setContact(e.target.value)}
            />
          </label>
          <button
            type="button"
            disabled={
              busy || !contact.trim() || !data?.providers[channel] || !!verified
            }
            onClick={() =>
              void action(
                { action: "challenge", channel, destination: contact },
                "Verification requested. Enter the code when it arrives.",
              )
            }
          >
            {verified ? "Verified" : "Send verification code"}
          </button>
        </div>
        {!verified && (
          <div className="notification-contact">
            <label>
              Verification code
              <input
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
            </label>
            <button
              type="button"
              disabled={busy || code.length !== 6}
              onClick={() =>
                void action(
                  { action: "verify", channel, code },
                  "Contact verified. You can now enable alerts.",
                )
              }
            >
              Verify contact
            </button>
          </div>
        )}
        <label className="notification-optin">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />{" "}
          Notify me when a saved prediction's actual result is available
        </label>
        <button
          type="button"
          disabled={busy || !data || (enabled && !verified)}
          onClick={() =>
            void action(
              { action: "preferences", channel, enabled },
              enabled
                ? "Result alerts enabled."
                : "External alerts turned off.",
            )
          }
        >
          Save preferences
        </button>
        <p className="risk-caption">
          Alerts cover newly confirmed results after you opt in. Turn alerts off
          here at any time. Provider acceptance does not confirm delivery.
        </p>
      </div>
      <div className="notification-inbox">
        <div className="notification-inbox-heading">
          <h2>
            Inbox{" "}
            {data ? `· ${data.items.filter((x) => !x.readAt).length} unread` : ""}
          </h2>
          <button
            type="button"
            disabled={busy || !data?.items.length}
            onClick={() =>
              void action({ action: "read" }, "All notifications marked as read.")
            }
          >
            <CheckCheck size={17} aria-hidden="true" /> Mark all as read
          </button>
        </div>
        {!data && !error && <p>Loading notifications…</p>}
        {data && !data.items.length && (
          <p>
            No notifications yet. A saved prediction's result will appear here
            once its actual prices are confirmed.
          </p>
        )}
        {data?.items.map((item) => (
          <article
            key={item._id}
            className={
              item.readAt ? "notification-item" : "notification-item unread"
            }
          >
            <div>
              <h3>{item.title}</h3>
              <time dateTime={new Date(item.createdAt).toISOString()}>
                {new Date(item.createdAt).toLocaleString()}
              </time>
            </div>
            <small>
              {item.modelType ? modelLabels.get(item.modelType) ?? item.modelType : "Model unavailable"}
              {" · "}
              {item.targetKey ? periodLabel(item.targetKey) : "Period unavailable"}
            </small>
            <p>{item.body}</p>
            {item.delivery && (
              <small>
                {(
                  {
                    queued: "Queued for delivery",
                    processing: "Delivery being processed",
                    accepted: "Accepted by delivery service",
                    failed: "Delivery request failed",
                    unknown: "Delivery outcome unknown",
                    skipped: "Delivery skipped after preferences changed",
                  } as Record<string, string>
                )[item.delivery.state] ?? item.delivery.state}
                {item.delivery.error ? ` · ${item.delivery.error}` : ""}
              </small>
            )}
            {!item.readAt && (
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void action(
                    { action: "read", id: item._id },
                    "Marked as read.",
                  )
                }
              >
                Mark read
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
