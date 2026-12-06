import { StockIdentity } from "./StockIdentity";
import { useEffect, useRef, useState } from "react";

import { useAuthenticatedFetch } from "./useAuthenticatedFetch";

import "./AnalysisTeamPanel.css";

type Role = "technical" | "fundamental" | "sentiment";

type Evidence = {
  metric?: string;
  value?: unknown;
  explanation?: string;
  source?: unknown;
  session?: string;
  available_at?: string;
};

type Specialist = {
  agent: Role;
  status: string;
  score: number | null;
  confidence: number;
  summary: string;

  evidence: Evidence[];
  sources: (string | { name?: string; url?: string })[];

  metrics?: {
    documents_analyzed?: number;
    positive_signals?: number;
    negative_signals?: number;
    lookback_days?: number;
    latest_directional_at?: string | null;
  };

  warnings: string[];
  ai_status: string;
  ai_findings?: { evidence_id: string; interpretation: string }[];
};

type TeamReport = {
  ticker: string;
  as_of: string;
  mode: "ai" | "partial_ai" | "evidence_only";
  cached: boolean;

  ai_requested: boolean;
  ai_configured: boolean;

  agents: Specialist[];
  warnings: string[];
  reviewer_status: string;

  verdict: {
    label: string;
    score: number | null;
    summary: string;
    missing_agents: string[];
    disagreement: boolean;
  };

  review: {
    summary: string;
    agreements: string[];
    disagreements: string[];
    limitations: string[];
    explainer?: {
      state: string;
      summary: string;
      decision: string;
      context: string;
      rule: string;
      perspectives: {
        agent: Role;
        direction: string;
        score: number | null;
        lens: string;
        finding: string;
      }[];
    };
  } | null;
};

const titles: Record<Role, string> = {
  technical: "Technical",
  fundamental: "Fundamental",
  sentiment: "Disclosure sentiment",
};

const subtitles: Record<Role, string> = {
  technical: "Yahoo prices and volume",
  fundamental: "SEC financial statements",
  sentiment: "SEC-filed announcements",
};

const scoreLabel = (value: number | null) =>
  value == null
    ? "Not enough evidence"
    : value >= 0.25
      ? "Positive"
      : value <= -0.25
        ? "Negative"
        : "Neutral";

function sourceUrl(source: string | { url?: string }, role: Role) {
  try {
    const url = new URL(
      typeof source === "string" ? source : (source.url ?? ""),
    );

    const allowed =
      role === "technical"
        ? url.hostname === "finance.yahoo.com"
        : url.hostname === "sec.gov" || url.hostname.endsWith(".sec.gov");

    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      allowed
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function evidenceValue(value: unknown): string {
  if (value == null) return "";

  if (typeof value === "number")
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(
      value,
    );

  return typeof value === "string" ? value : JSON.stringify(value);
}

function evidenceSources(value: unknown): { url: string; label: string }[] {
  if (Array.isArray(value)) return value.flatMap(evidenceSources);

  if (typeof value === "string")
    return [{ url: value, label: "Original source" }];

  if (
    value &&
    typeof value === "object" &&
    "url" in value &&
    typeof value.url === "string"
  ) {
    const row = value as { url: string; end?: string; filed?: string };

    return [
      {
        url: row.url,
        label:
          [
            row.end && `Period ended ${row.end}`,
            row.filed && `filed ${row.filed}`,
          ]
            .filter(Boolean)
            .join(" · ") || "Original filing",
      },
    ];
  }

  return [];
}

export default function AnalysisTeamPanel({ ticker }: { ticker: string }) {
  const apiFetch = useAuthenticatedFetch();

  const [report, setReport] = useState<TeamReport | null>(null);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const pending = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      pending.current?.abort();
      pending.current = null;
    },
    [ticker],
  );

  async function run() {
    if (pending.current) return;

    const controller = new AbortController();

    pending.current = controller;

    setBusy(true);
    setError("");
    setReport(null);

    try {
      const response = await apiFetch("/api/analysis-team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({ ticker }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok)
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : typeof data.detail === "string"
              ? data.detail
              : "Analysis could not be completed. Please retry.",
        );

      if (
        data.ticker !== ticker ||
        !Array.isArray(data.agents) ||
        !data.verdict
      )
        throw new Error(
          "The analysis response did not match the selected stock.",
        );

      if (!controller.signal.aborted) setReport(data);
    } catch (reason) {
      if (!controller.signal.aborted)
        setError(
          reason instanceof Error
            ? reason.message
            : "Analysis could not be completed.",
        );
    } finally {
      if (!controller.signal.aborted) setBusy(false);

      if (pending.current === controller) pending.current = null;
    }
  }

  return (
    <section
      className="analysis-team"
      aria-label={`${ticker} three specialist analysis`}
    >
      <header className="team-heading">
        <div>
          <h3>Three perspectives. One review.</h3>
          <StockIdentity ticker={ticker} />

          <p>
            Prices and volume from Yahoo. Financials and filed announcements
            from SEC.gov.
          </p>
        </div>
      </header>

      <div className="team-actions">
        <button type="button" disabled={busy} onClick={() => void run()}>
          {busy ? "Analyzing evidence…" : "Run three-agent analysis"}
        </button>
      </div>

      <p className="team-caption">
        Three specialists calculate evidence scores; the combined review
        explains their agreement and disagreement. SEC disclosures cover only
        announcements filed with the regulator.
      </p>

      {busy && (
        <p role="status">
          Collecting prices, SEC financials, and filed announcements.
        </p>
      )}

      {error && (
        <p className="team-error" role="alert">
          {error}
        </p>
      )}

      {report && (
        <>
          <div
            className="team-verdict"
            data-outlook={report.verdict.label.toLowerCase()}
            aria-live="polite"
          >
            <div>
              <span className="team-kicker">COMBINED RESEARCH OUTLOOK</span>

              <h3>{report.verdict.label}</h3>
            </div>

            <span className="team-mode">Evidence-based review</span>
          </div>

          <p className="team-caption">
            Evidence cutoff: {new Date(report.as_of).toLocaleString()} ·{" "}
            {report.cached ? "Recent cached analysis" : "New analysis"}. Scores
            describe evidence, not expected returns or probabilities.
          </p>

          {report.verdict.missing_agents.length > 0 && (
            <p className="team-notice">
              Missing usable evidence:{" "}
              {report.verdict.missing_agents
                .map((r) => titles[r as Role] ?? r)
                .join(", ")}
              . No complete verdict was inferred.
            </p>
          )}

          {report.review?.explainer && (
            <section
              className="team-explainer"
              aria-label="Understanding the three perspectives"
            >
              <h4>
                {report.review.explainer.state === "opposed"
                  ? "Why the specialists disagree"
                  : "How the specialists compare"}
              </h4>
              <div className="team-perspectives">
                {report.review.explainer.perspectives.map((view) => (
                  <div key={view.agent}>
                    <strong>
                      {titles[view.agent]} · {view.direction}
                    </strong>
                  </div>
                ))}
              </div>
              <p>
                <strong>What this means:</strong>{" "}
                {report.review.explainer.decision}
              </p>
              <details>
                <summary>Why views can differ and how votes work</summary>
                <p>{report.review.explainer.context}</p>
                <p>{report.review.explainer.rule}</p>
              </details>
            </section>
          )}

          <div className="team-specialists">
            {report.agents.map((agent) => (
              <article className="team-specialist" key={agent.agent}>
                <div className="team-card-heading">
                  <h4>{titles[agent.agent]}</h4>
                  <span>Rules-based</span>
                </div>

                <p className="team-source-label">{subtitles[agent.agent]}</p>

                <strong>
                  {agent.agent === "sentiment" &&
                  agent.status === "ok" &&
                  agent.score != null &&
                  Math.abs(agent.score) < 0.25
                    ? "Mixed disclosure signals"
                    : scoreLabel(
                        agent.status === "ok" && agent.confidence >= 0.25
                          ? agent.score
                          : null,
                      )}
                </strong>

                <p>{agent.summary}</p>

                {agent.agent === "sentiment" && agent.metrics && (
                  <p className="team-caption">
                    {agent.metrics.documents_analyzed ?? 0} documents reviewed ·{" "}
                    {agent.metrics.lookback_days ?? 120}-day window ·{" "}
                    {agent.metrics.positive_signals ?? 0} positive /{" "}
                    {agent.metrics.negative_signals ?? 0} negative matches
                    {agent.metrics.latest_directional_at && (
                      <>
                        {" "}
                        · Latest matched disclosure:{" "}
                        {new Date(
                          agent.metrics.latest_directional_at,
                        ).toLocaleDateString()}
                      </>
                    )}
                  </p>
                )}

                <small>
                  Evidence completeness: {Math.round(agent.confidence * 100)}% ·{" "}
                  {agent.status === "ok"
                    ? "Usable evidence"
                    : "Evidence incomplete"}
                </small>

                {agent.ai_findings && (
                  <ul>
                    {agent.ai_findings.map((f, i) => (
                      <li key={i}>
                        {f.interpretation} <small>({f.evidence_id})</small>
                      </li>
                    ))}
                  </ul>
                )}

                <details>
                  <summary>Evidence and sources</summary>

                  <ol>
                    {agent.evidence.slice(0, 30).map((e, i) => (
                      <li key={i}>
                        <span className="team-evidence-id">E{i + 1}</span>{" "}
                        <strong>
                          {(e.metric ?? "Evidence").replaceAll("_", " ")}
                        </strong>
                        {e.value != null && (
                          <span className="team-evidence-value">
                            {" "}
                            {evidenceValue(e.value)}
                          </span>
                        )}
                        {e.explanation && <p>{e.explanation}</p>}
                        {(e.session || e.available_at) && (
                          <p>Available: {e.session ?? e.available_at}</p>
                        )}
                        {evidenceSources(e.source).map((source, j) => {
                          const url = sourceUrl(source, agent.agent);

                          return url ? (
                            <p key={j}>
                              <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {source.label}
                              </a>
                            </p>
                          ) : null;
                        })}
                      </li>
                    ))}
                  </ol>

                  <ul className="team-sources">
                    {agent.sources.map((source, i) => {
                      const url = sourceUrl(source, agent.agent);

                      return url ? (
                        <li key={i}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {typeof source === "string"
                              ? `Source ${i + 1}`
                              : (source.name ?? `Source ${i + 1}`)}
                          </a>
                        </li>
                      ) : null;
                    })}
                  </ul>

                  {agent.warnings.length > 0 && (
                    <ul>
                      {agent.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  )}
                </details>
              </article>
            ))}
          </div>

          {report.review && (
            <div className="team-review">
              {(
                [
                  ["agreements", "Where they agree"],
                  ["disagreements", "Where they differ"],
                  ["limitations", "What remains uncertain"],
                ] as const
              ).map(
                ([key, title]) =>
                  (key === "limitations" || !report.review?.explainer) &&
                  report.review![key].length > 0 && (
                    <div key={key}>
                      <h4>{title}</h4>
                      <ul>
                        {report.review![key].map((text, i) => (
                          <li key={i}>{text}</li>
                        ))}
                      </ul>
                    </div>
                  ),
              )}
            </div>
          )}

          <details className="team-limitations">
            <summary>Coverage and analysis limits</summary>
            <ul>
              {report.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>

            <p>
              The reports use technical, accounting, and disclosure-tone rules.
              The combined decision is Positive, Negative, or Neutral. It is
              Neutral when evidence conflicts or has no clear directional
              consensus. Missing or stale evidence cannot cast a neutral vote.
            </p>
          </details>
        </>
      )}
    </section>
  );
}
