import TradeNewsContext from "./TradeNewsContext";
import TradeMarketPerformance from "./TradeMarketPerformance";
import { useId, useState } from "react";
export type TradeAssessment = {
  verdict: "favorable" | "caution" | "mixed" | "neutral" | "insufficient";
  headline: string;
  recommendation: string;
  basis: string;
  positives: string[];
  cautions: string[];
  evidence: string[];
  limits: string[];
  metrics: {
    largestWeightBefore: number;
    largestWeightAfter: number;
    targetWeightBefore: number;
    targetWeightAfter: number;
    effectiveHoldingsBefore: number;
    effectiveHoldingsAfter: number;
  };
  priceDate: string;
  assessedOn: string;
  reference: { label: string; url: string };
};

export default function TradeDecision({
  assessment,
  ticker,
}: {
  assessment: TradeAssessment;
  ticker: string;
}) {
  const m = assessment.metrics;
  const titleId = useId();
  const [tab, setTab] = useState("impact");
  const tabs = [
    { id: "impact", label: "Portfolio impact" },
    { id: "market", label: "Market performance" },
    { id: "news", label: "Sentiment & news" },
  ];
  const metrics = [
    {
      label: `${ticker} allocation`,
      before: m.targetWeightBefore,
      after: m.targetWeightAfter,
      percent: true,
    },
    {
      label: "Largest stock position",
      before: m.largestWeightBefore,
      after: m.largestWeightAfter,
      percent: true,
    },
    {
      label: "Effective holdings",
      before: m.effectiveHoldingsBefore,
      after: m.effectiveHoldingsAfter,
      percent: false,
    },
  ];
  return (
    <section
      className={`portfolio-decision decision-${assessment.verdict}`}
      aria-labelledby={titleId}
    >
      <header className="decision-review-header">
        <div>
          <p className="portfolio-eyebrow">Trade decision review · {ticker}</p>
          <h3 id={titleId}>Is this a good decision?</h3>
        </div>
        <span className="decision-review-date">
          Saved close · {assessment.priceDate}
        </span>
      </header>
      <div className="decision-verdict-summary">
        <p className="portfolio-decision-verdict">
          <strong>{assessment.headline}</strong>
        </p>
        <p>{assessment.recommendation}</p>
        <p className="portfolio-help">{assessment.basis}</p>
      </div>
      <div
        className="decision-review-tabs"
        role="tablist"
        aria-label="Trade review sections"
      >
        {tabs.map((item) => (
          <button
            type="button"
            key={item.id}
            id={`${titleId}-${item.id}-tab`}
            role="tab"
            aria-selected={tab === item.id}
            aria-controls={`${titleId}-${item.id}`}
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const i = tabs.findIndex((t) => t.id === tab);
              const next =
                event.key === "Home"
                  ? tabs[0]
                  : event.key === "End"
                    ? tabs[2]
                    : tabs[(i + (event.key === "ArrowRight" ? 1 : 2)) % 3];
              setTab(next.id);
              document.getElementById(`${titleId}-${next.id}-tab`)?.focus();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${titleId}-${tab}`}
        aria-labelledby={`${titleId}-${tab}-tab`}
        className="decision-review-body"
      >
        {tab === "impact" ? (
          <>
            <div className="decision-impact-grid">
              {metrics.map((metric) => (
                <div className="decision-impact-card" key={metric.label}>
                  <span>{metric.label}</span>
                  <div className="decision-before-after">
                    <div>
                      <small>Before</small>
                      <strong>
                        {metric.before.toFixed(2)}
                        {metric.percent ? "%" : ""}
                      </strong>
                    </div>
                    <span aria-hidden="true">→</span>
                    <div>
                      <small>After</small>
                      <strong>
                        {metric.after.toFixed(2)}
                        {metric.percent ? "%" : ""}
                      </strong>
                    </div>
                  </div>
                  {metric.percent && (
                    <div className="decision-weight-bars" aria-hidden="true">
                      <i
                        style={{
                          width: `${Math.max(0, Math.min(100, metric.before))}%`,
                        }}
                      />
                      <i
                        style={{
                          width: `${Math.max(0, Math.min(100, metric.after))}%`,
                        }}
                      />
                    </div>
                  )}
                  <small>
                    {metric.percent
                      ? `${metric.after - metric.before > 0 ? "+" : ""}${(metric.after - metric.before).toFixed(2)} percentage points`
                      : `${metric.after - metric.before > 0 ? "+" : ""}${(metric.after - metric.before).toFixed(2)} effective holdings`}
                  </small>
                </div>
              ))}
            </div>
            <p className="portfolio-help">
              Allocation bars use the same 0–100% scale. Effective holdings
              describes diversification, not the actual stock count.
            </p>
            <div className="portfolio-decision-reasons decision-reason-cards">
              <div>
                <h4>What supports this trade</h4>
                {assessment.positives.length ? (
                  <ul>
                    {assessment.positives.map((reason, i) => (
                      <li key={i}>{reason}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No supporting balance factors identified.</p>
                )}
              </div>
              <div>
                <h4>What to consider</h4>
                {assessment.cautions.length ? (
                  <ul>
                    {assessment.cautions.map((reason, i) => (
                      <li key={i}>{reason}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No additional balance concerns identified.</p>
                )}
              </div>
            </div>
            <details>
              <summary>Detailed reasoning</summary>
              <ul>
                {assessment.evidence.map((reason, i) => (
                  <li key={i}>{reason}</li>
                ))}
              </ul>
            </details>
          </>
        ) : tab === "market" ? (
          <TradeMarketPerformance
            ticker={ticker}
            priceDate={assessment.priceDate}
          />
        ) : (
          <TradeNewsContext ticker={ticker} priceDate={assessment.priceDate} />
        )}
      </div>
      <details>
        <summary>Method, sources and limitations</summary>
        <ul>
          {assessment.limits.map((limit, i) => (
            <li key={i}>{limit}</li>
          ))}
        </ul>
        <p>
          The 30% position-review threshold and seven-day freshness check are
          app rules, not regulatory limits. Assessed: {assessment.assessedOn}.
        </p>
        <a href={assessment.reference.url} target="_blank" rel="noreferrer">
          {assessment.reference.label}
        </a>
      </details>
    </section>
  );
}
