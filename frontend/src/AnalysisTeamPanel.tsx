import { Info } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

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

const scoreGuides: Record<Role, { inputs: string[]; example: string[] }> = {
  technical: {
    inputs: [
      "45% trend: price vs. 20-day average,",
      "then 20-day vs. 50-day average",
      "35% how much price moved in 20 days",
      "20% recent gains versus losses (RSI)",
      "High volume adds ±0.10 in the day's direction",
    ],
    example: [
      "Uptrend, 5% gain in 20 days, RSI 70 out of 100",
      "0.45 + 0.175 + 0.08 = 0.705 → Positive",
    ],
  },
  fundamental: {
    inputs: [
      "Read comparable SEC financial statements",
      "Score available measures such as sales,",
      "profit margins, cash flow, and liabilities",
      "Average the scores from a recent quarter",
      "or use annual data if quarter coverage is thin",
    ],
    example: [
      "Revenue grew 12% → 12% ÷ 20% = +0.60",
      "Operating cash flow was $0 → score 0",
      "Net profit margin was −6% → −6% ÷ 20% = −0.30",
      "Average: (+0.60 + 0 − 0.30) ÷ 3 = +0.10",
      "+0.10 is between the cutoffs → Neutral",
    ],
  },
  sentiment: {
    inputs: [
      "Read a sample of SEC-filed announcements",
      "Count reliable positive and negative phrases",
      "Check for wording that reverses their meaning",
      "Subtract negative matches from positive matches",
      "Divide by the total number of matches",
    ],
    example: [
      "Four positive matches and one negative match",
      "(4 − 1) ÷ 5 = 0.60 → Positive",
    ],
  },
};

function SpecialistScoreGuide({ role, id }: { role: Role; id: string }) {
  const guide = scoreGuides[role];
  const extraHeight = (guide.example.length - 2) * 18;
  const summary = [
    ...guide.inputs,
    "Illustrative example.",
    ...guide.example,
    "Positive at +0.25 or higher. Negative at −0.25 or lower.",
    "Scores between the cutoffs are Neutral.",
  ];
  return (
    <div id={id} className="chart-info-popup" popover="auto" role="dialog"
      aria-label={`How ${titles[role]} is scored`}>
      <strong>How {titles[role]} is scored</strong>
      <svg className="metric-picture" viewBox={`0 0 328 ${275 + extraHeight}`} role="img"
        aria-label={summary.join(" ")}>
        <rect width="328" height={275 + extraHeight} rx="12" className="metric-picture-background" />
        <g fill="currentColor" textAnchor="middle">
          <text x="164" y="25">What goes into the score</text>
          {guide.inputs.map((line, index) => (
            <text key={line} x="164" y={45 + index * 16} className="metric-picture-caption">{line}</text>
          ))}
          <text x="164" y="130" aria-hidden="true">↓</text>
          <text x="164" y="153">Example</text>
          {guide.example.map((line, index) => (
            <text key={line} x="164" y={173 + index * 18} className="metric-picture-caption">{line}</text>
          ))}
          <path d={`M16 ${208 + extraHeight}H312`} stroke="currentColor" opacity=".2" />
          <g className="metric-picture-caption">
            <text x="61" y={230 + extraHeight}>Negative</text>
            <text x="164" y={230 + extraHeight}>Neutral</text>
            <text x="267" y={230 + extraHeight}>Positive</text>
            <text x="61" y={252 + extraHeight}>≤ −0.25</text>
            <text x="164" y={252 + extraHeight}>Between cutoffs</text>
            <text x="267" y={252 + extraHeight}>≥ +0.25</text>
          </g>
        </g>
      </svg>
      <small>
        {role === "sentiment"
          ? "Neutral disclosure scores may appear as Mixed disclosure signals. No reliable matches means there is not enough evidence."
          : role === "technical"
            ? "RSI means Relative Strength Index. It runs from 0 to 100. Above 50 means recent gains were stronger than recent losses."
            : "The app needs usable evidence and sufficient coverage before it can label a score."}
      </small>
    </div>
  );
}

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

const evidenceLabels: Record<string, [string, string?]> = {
  close: ["Latest closing price", "The most recent completed closing price, adjusted for events such as stock splits and dividends."],
  sma20: ["Average closing price over 20 market days", "Add the last 20 closing prices and divide by 20."],
  sma50: ["Average closing price over 50 market days", "Add the last 50 closing prices and divide by 50."],
  rsi14: ["Recent gains and losses (RSI)", "On a scale from 0 to 100, higher numbers mean recent gains were stronger than recent losses."],
  relative_volume20: ["Shares traded compared with usual", "Shares traded on the latest market day divided by the average over the previous 20 market days. 1× means typical activity."],
  annualized_volatility20: ["How much the price varies", "Shows how much daily price changes varied over 20 market days, expressed on a yearly scale."],
  annual_revenue_usd: ["Full-year sales", "Money the company earned from sales during its financial year, before expenses."],
  annual_revenue_growth: ["Change in full-year sales", "Compares sales with the previous financial year."],
  annual_net_margin: ["Full-year profit margin", "The share of full-year sales left as profit after expenses."],
  annual_net_income_growth: ["Change in full-year profit", "Compares profit with the previous financial year."],
  annual_operating_cash_flow_usd: ["Full-year cash from business operations"],
  annual_cash_conversion: ["Cash from operations for each dollar of profit"],
  quarterly_revenue_usd: ["Sales for the quarter", "Sales reported for one quarter."],
  quarterly_revenue_growth_yoy: ["Change in quarterly sales from a year ago", "Compares sales with the same quarter a year earlier."],
  quarterly_net_income_usd: ["Profit or loss for the quarter"],
  quarterly_net_margin: ["Quarterly profit margin", "The share of quarterly sales left as profit after expenses."],
  quarterly_operating_cash_flow_usd: ["Cash from business operations for the quarter"],
  filing_excerpt: ["Excerpt from an SEC filing"],
};

function evidenceDescription(evidence: Evidence): [string, string?] {
  const metric = evidence.metric ?? "";
  const returnPeriod = /^return_(\d+)d$/.exec(metric);
  if (returnPeriod) {
    const days = Number(returnPeriod[1]);
    return [`Price change over ${days} market ${days === 1 ? "day" : "days"}`,
      "Percentage change between the closing prices at the start and end of the period."];
  }
  return evidenceLabels[metric] ?? [metric.replaceAll("_", " ") || "Evidence"];
}

function evidenceValue(evidence: Evidence, role: Role): string {
  const { metric = "", value } = evidence;
  if (value == null) return "";
  if (typeof value !== "number") return typeof value === "string" ? value : JSON.stringify(value);

  if (role === "sentiment" && (value === 1 || value === -1)) {
    return value === 1 ? "Positive wording matched" : "Negative wording matched";
  }
  if (metric.endsWith("_usd") || ["close", "sma20", "sma50"].includes(metric)) {
    return new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD", maximumFractionDigits: metric.endsWith("_usd") ? 0 : 2,
    }).format(value);
  }
  if (/^return_\d+d$|^annualized_volatility20$|_growth(?:_yoy)?$|_margin$/.test(metric)) {
    return new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 2 }).format(value);
  }
  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
  if (metric === "relative_volume20" || metric === "annual_cash_conversion") return `${number}×`;
  if (metric === "rsi14") return `${number} / 100`;
  return number;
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
  const overviewId = useId();
  const comparisonInfoId = useId();
  const uncertaintyInfoId = useId();
  const coverageInfoId = useId();

  const run = useCallback(async () => {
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
  }, [apiFetch, ticker]);

  useEffect(() => {
    // Defer the request so a discarded mount cannot start an analysis.
    const start = window.setTimeout(() => void run(), 0);
    return () => {
      window.clearTimeout(start);
      pending.current?.abort();
      pending.current = null;
    };
  }, [run]);

  return (
    <section
      className="analysis-team"
      aria-label={`${ticker} three specialist analysis`}
    >
      <header className="team-heading backtest-status-heading">
        <h3>Three perspectives. One review.</h3>
        <button
          type="button"
          className="backtest-info-button"
          popoverTarget={overviewId}
          aria-haspopup="dialog"
          aria-label="How the three specialists work"
        >
          <Info size={16} aria-hidden="true" />
        </button>
      </header>

      <div
        id={overviewId}
        className="chart-info-popup"
        popover="auto"
        role="dialog"
        aria-label="How the three specialists work"
      >
        <p className="team-caption">
          Three specialists calculate evidence scores. The combined review
          explains their agreement and disagreement. SEC disclosures cover only
          announcements filed with the regulator.
        </p>
      </div>

      {busy && (
        <p role="status">
          Collecting prices, SEC financials, and filed announcements.
        </p>
      )}

      {error && (
        <div className="team-actions">
          <p className="team-error" role="alert">{error}</p>
          <button type="button" onClick={() => void run()}>Retry analysis</button>
        </div>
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
              <div className="backtest-status-heading">
                <h4>
                  {report.review.explainer.state === "opposed"
                    ? "Why the specialists disagree"
                    : "How the specialists compare"}
                </h4>
                <button
                  type="button"
                  className="backtest-info-button"
                  popoverTarget={comparisonInfoId}
                  aria-haspopup="dialog"
                  aria-label="How specialist opinions are combined"
                >
                  <Info size={16} aria-hidden="true" />
                </button>
              </div>
              <div
                id={comparisonInfoId}
                className="chart-info-popup team-comparison-popup"
                popover="auto"
                role="dialog"
                aria-label="How specialist opinions are combined"
              >
                <strong>From three views to one outlook</strong>
                <svg
                  className="metric-picture"
                  viewBox="0 0 328 272"
                  role="img"
                  aria-label={report.review.explainer.perspectives
                    .map((view) => `${titles[view.agent]}: ${view.direction}.`)
                    .concat(report.review.explainer.decision, report.review.explainer.context, report.review.explainer.rule)
                    .join(" ")}
                >
                  <rect width="328" height="272" rx="12" className="metric-picture-background" />
                  <g fill="currentColor">
                    {report.review.explainer.perspectives.map((view, index) => (
                      <text key={view.agent} x="16" y={27 + index * 22} className="metric-picture-caption">
                        {titles[view.agent]}: {view.direction}
                      </text>
                    ))}
                    <text x="164" y="96" textAnchor="middle">↓</text>
                    <text x="164" y="122" textAnchor="middle">Combined outlook: {report.verdict.label}</text>
                    <path d="M16 140H312" stroke="currentColor" opacity=".2" />
                    <g className="metric-picture-caption">
                      <text x="16" y="161">2+ agree and none oppose → Positive or Negative</text>
                      <text x="16" y="180">Opposite views or too little agreement → Neutral</text>
                      <text x="16" y="199">A specialist lacks usable data → Insufficient evidence</text>
                      <text x="16" y="225">Positive ≥ +0.25 · Negative ≤ −0.25</text>
                      <text x="16" y="244">Scores between the cutoffs are Neutral.</text>
                      <text x="16" y="261">Prices, finances, and disclosures can tell different stories.</text>
                    </g>
                  </g>
                </svg>
              </div>
            </section>
          )}

          <div className="team-specialists">
            {report.agents.map((agent) => {
              const outlook =
                agent.agent === "sentiment" && agent.status === "ok" &&
                agent.score != null && Math.abs(agent.score) < 0.25
                  ? "Mixed disclosure signals"
                  : scoreLabel(agent.status === "ok" && agent.confidence >= 0.25 ? agent.score : null);
              return (
                <article className="team-specialist" key={agent.agent}>
                  <div className="team-card-heading">
                    <div className="backtest-status-heading">
                      <h4>{titles[agent.agent]}</h4>
                      <button
                        type="button"
                        className="backtest-info-button"
                        popoverTarget={`${overviewId}-${agent.agent}`}
                        aria-haspopup="dialog"
                        aria-label={`How ${titles[agent.agent]} is scored`}
                      >
                        <Info size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <span>Rules-based</span>
                    <SpecialistScoreGuide role={agent.agent} id={`${overviewId}-${agent.agent}`} />
                  </div>

                  <p className="team-source-label">{subtitles[agent.agent]}</p>

                  <strong data-outlook={outlook.toLowerCase()}>{outlook}</strong>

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

                    <ol className="team-evidence-list">
                      {agent.evidence.slice(0, 30).map((e, i) => {
                        const [label, description] = evidenceDescription(e);
                        return (
                        <li key={i}>
                          <span className="team-evidence-id">E{i + 1}</span>{" "}
                          <strong>
                            {label}
                          </strong>
                          {e.value != null && (
                            <span className="team-evidence-value">
                              {" "}
                              {evidenceValue(e, agent.agent)}
                            </span>
                          )}
                          {(description || e.explanation) && <p>{description || e.explanation}</p>}
                          {(e.session || e.available_at) && (
                            <p>{e.session ? "Market date" : "Available since"} · {(e.session ?? e.available_at)?.slice(0, 10)}</p>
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
                                  {source.label === "Original source" ? (agent.agent === "technical" ? "View on Yahoo Finance" : "Open SEC filing") : source.label}
                                </a>
                              </p>
                            ) : null;
                          })}
                        </li>
                        );
                      })}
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
              );
            })}
          </div>

          {report.review && (
            <div className="team-review">
              {(
                [
                  ["agreements", "Where they agree"],
                  ["disagreements", "Where they differ"],
                ] as const
              ).map(
                ([key, title]) =>
                  !report.review?.explainer &&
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
              {report.review.limitations.length > 0 && (
                <div className="team-uncertainty">
                  <div className="backtest-status-heading">
                    <h4 style={{ margin: 0 }}>What remains uncertain</h4>
                    <button type="button" className="backtest-info-button"
                      popoverTarget={uncertaintyInfoId} aria-haspopup="dialog"
                      aria-label="What remains uncertain">
                      <Info size={16} aria-hidden="true" />
                    </button>
                  </div>
                  <div id={uncertaintyInfoId} className="chart-info-popup" popover="auto"
                    role="dialog" aria-label="What remains uncertain">
                    <strong>Different time windows, one review</strong>
                    <svg className="metric-picture" viewBox="0 0 328 190" role="img"
                      aria-label="Technical uses recent stock prices. Fundamental uses company reporting periods. Disclosure sentiment uses recent SEC filings. Together they describe available evidence. Future stock returns remain unknown.">
                      <rect width="328" height="190" rx="12" className="metric-picture-background" />
                      <g fill="currentColor" className="metric-picture-caption">
                        <text x="16" y="28">Technical</text>
                        <text x="132" y="28">Recent stock prices</text>
                        <text x="16" y="54">Fundamental</text>
                        <text x="132" y="54">Company reporting periods</text>
                        <text x="16" y="80">Disclosures</text>
                        <text x="132" y="80">Recent SEC filings</text>
                        <path d="M16 96H312 M164 103v12m-4-4 4 4 4-4" fill="none" stroke="currentColor" opacity=".5" />
                        <text x="164" y="138" textAnchor="middle">One review of the available evidence</text>
                        <text x="164" y="164" textAnchor="middle">Future stock returns are still unknown</text>
                      </g>
                    </svg>
                  </div>
                </div>
              )}

            </div>
          )}

          <section className="team-limitations">
            <div className="backtest-status-heading">
              <h4 style={{ margin: 0 }}>Coverage and analysis limits</h4>
              <button type="button" className="backtest-info-button"
                popoverTarget={coverageInfoId} aria-haspopup="dialog"
                aria-label="Explain coverage and analysis limits">
                <Info size={16} aria-hidden="true" />
              </button>
            </div>
            <div id={coverageInfoId} className="chart-info-popup" popover="auto"
              role="dialog" aria-label="Coverage and analysis limits">
              <strong>From data to a stock review</strong>
              <svg className="metric-picture" viewBox="0 0 328 281" role="img"
                aria-label="Yahoo provides prices and volume. SEC filings provide financial statements and filed announcements, a subset of company news. The specialists and review use fixed rules without an external AI model. The result is Positive, Neutral, or Negative. Conflicting views or no clear agreement lead to Neutral. Missing or old data gets no vote. Completeness measures how much evidence was available. It gives no odds of making money.">
                <rect width="328" height="281" rx="12" className="metric-picture-background" />
                <g fill="currentColor" textAnchor="middle">
                  <text x="84" y="26">Yahoo</text>
                  <text x="244" y="26">SEC filings</text>
                  <g className="metric-picture-caption">
                    <text x="84" y="47">Prices and volume</text>
                    <text x="244" y="47">Financial statements</text>
                    <text x="244" y="64">and filed announcements</text>
                    <text x="244" y="81">(a subset of company news)</text>
                  </g>
                  <path d="M84 59V91H164 M244 87v4H164v14m-4-4 4 4 4-4"
                    fill="none" stroke="currentColor" opacity=".55" />
                  <text x="164" y="126">Specialists and review use fixed rules</text>
                  <text x="164" y="145" className="metric-picture-caption">No external AI model is called</text>
                  <path d="M164 151v12m-4-4 4 4 4-4" fill="none" stroke="currentColor" opacity=".55" />
                  <text x="164" y="183">Positive · Neutral · Negative</text>
                  <g className="metric-picture-caption">
                    <text x="164" y="204">Conflicting views or no clear agreement → Neutral</text>
                    <text x="164" y="221">Missing or old data → No vote</text>
                    <path d="M16 230H312" stroke="currentColor" opacity=".25" />
                    <text x="164" y="249">Completeness = how much evidence was available</text>
                    <text x="164" y="267">It gives no odds of making money</text>
                  </g>
                </g>
              </svg>
            </div>
          </section>
        </>
      )}
    </section>
  );
}
