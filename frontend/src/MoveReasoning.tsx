import { useEffect, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
import "./MoveReasoning.css";

type Metrics = {
  from: string;
  through: string;
  stockReturn: number;
  marketReturn: number | null;
  sectorReturn: number | null;
  marketExcess: number | null;
  sectorExcess: number | null;
  volumeRatio: number | null;
  priorDailyVolatility: number | null;
};
type Source = {
  title: string;
  url: string;
  summary: string;
  publishedAt: string;
  retrievedAt: string;
  publicationPrecision?: string;
  publisher: string;
  publisherGroup?: string;
  deliveryProvider?: string;
  relationship: string;
  categories: string[];
};
type Evidence = {
  retrievedAt: string;
  cached: boolean;
  warning: string | null;
  sourcesFound?: number;
  sourcesOmitted?: number;
  window: { from: string; through: string };
  sources: Source[];
  coverage: {
    provider: string;
    status: string;
    message: string;
    documentsChecked: number;
    truncated: boolean;
  }[];
};
type Report = {
  ticker: string;
  date: string;
  kind: string;
  asOf: string;
  sector: string | null;
  sectorETF: string | null;
  eventMove: number;
  overview?: string[];
  newsExplanation?: {
    source: Source;
    explanation: string;
    phases: { labels: string[]; date: string }[];
  }[];
  period: Metrics;
  recovered: boolean | null;
  phases: {
    labels: string[];
    date: string;
    metrics: Metrics;
    evidence: Evidence;
    strength: string;
    reasoning: string;
    explanation?: string[];
    explanationSources?: Source[];
    communityDiscussion?: {
      posts: {
        title: string;
        url: string;
        publishedAt: string;
        label: string;
      }[];
      coverage: { status: string; message: string; documentsChecked: number };
    };
  }[];
  warnings: string[];
  limits: string[];
  method: string;
};
const pct = (value: number | null) =>
  value == null
    ? "Unavailable"
    : `${value > 0 ? "+" : ""}${(value * 100).toFixed(1)}%`;
const pp = (value: number | null) =>
  value == null
    ? "Unavailable"
    : `${value > 0 ? "+" : ""}${(value * 100).toFixed(1)} pp`;
const day = (value: string) =>
  new Date(`${value.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const relationship: Record<string, string> = {
  possible_catalyst:
    "Possible catalyst · published during the trading interval",
  earlier_context: "Earlier context",
  later_reporting: "Later reporting · cannot establish the trigger",
  timing_unresolved: "Timing unresolved",
};
function safeLink(url: string) {
  try {
    return new URL(url).protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}
function Comparison({
  metrics: m,
  sector,
}: {
  metrics: Metrics;
  sector: string | null;
}) {
  return (
    <dl className="move-metrics">
      <div>
        <dt>Stock move</dt>
        <dd>{pct(m.stockReturn)}</dd>
      </div>
      <div>
        <dt>SPY move</dt>
        <dd>{pct(m.marketReturn)}</dd>
      </div>
      <div>
        <dt>{sector ?? "Sector"} move</dt>
        <dd>{pct(m.sectorReturn)}</dd>
      </div>
      <div>
        <dt>Stock minus SPY</dt>
        <dd>{pp(m.marketExcess)}</dd>
      </div>
      <div>
        <dt>Stock minus sector</dt>
        <dd>{pp(m.sectorExcess)}</dd>
      </div>
    </dl>
  );
}

// Temporarily hidden at the user's request; retain the panel for later restoration.
const SHOW_EVENT_EXPLANATION_PANELS = false;

export default function MoveReasoning({
  ticker,
  kind,
  date,
  years,
  threshold = 0.2,
}: {
  ticker: string;
  kind: "incline" | "decline";
  date: string;
  years: number;
  threshold?: number;
}) {
  const apiFetch = useAuthenticatedFetch();
  const [retry, setRetry] = useState(0);
  const key = `${ticker}:${kind}:${date}:${years}:${threshold}:${retry}`;
  const [snapshot, setSnapshot] = useState<{
    key: string;
    report?: Report;
    error?: string;
  } | null>(null);
  const current = snapshot?.key === key ? snapshot : null;
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      apiFetch("/api/moves/reasoning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker, kind, date, years, threshold }),
        signal: controller.signal,
      })
        .then(stockResponse)
        .then((report: Report) => {
          if (
            report.ticker !== ticker ||
            report.kind !== kind ||
            report.date !== date
          )
            throw new Error("Research did not match this movement.");
          if (!controller.signal.aborted) setSnapshot({ key, report });
        })
        .catch((reason) => {
          if (!controller.signal.aborted)
            setSnapshot({
              key,
              error:
                reason instanceof Error
                  ? reason.message
                  : "Research is unavailable.",
            });
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [apiFetch, ticker, kind, date, years, threshold, key]);
  const report = current?.report;
  return (
    <section
      className="move-reasoning"
      data-kind={kind}
      aria-label={`Reasoning for the selected ${kind}`}
    >
      <header>
        <h4>Why did this {kind === "incline" ? "rise" : "decline"} happen?</h4>
        <span className="move-method">Sourced historical research</span>
      </header>
      {!current && (
        <p role="status">
          Checking dated SEC filings and supported company announcements
          {kind === "decline"
            ? " around the onset, major drops, trough, and recovery"
            : " around this incline"}
          …
        </p>
      )}
      {current?.error && (
        <p role="alert">
          {current.error}{" "}
          <button type="button" className="move-retry" onClick={() => setRetry((value) => value + 1)}>
            Retry research
          </button>
        </p>
      )}
      {report && (
        <>
          <h4>What happened</h4>
          <p>
            <strong>
              {kind === "decline" ? "Maximum decline" : "Selected incline"}:{" "}
              {pct(report.eventMove)}
            </strong>
          </p>
          <p>
            {day(report.period.from)} – {day(report.period.through)} ·{" "}
            {kind === "decline"
              ? report.recovered
                ? "Full peak-to-recovery period"
                : "Peak to latest available session · not recovered"
              : "Selected daily incline"}
          </p>
          <section
            className="move-news-explanation"
            aria-label="News explanation"
          >
            <h4>News explanation</h4>
            {report.newsExplanation?.length ? (
              report.newsExplanation.map((story) => (
                <article
                  className="move-news-story"
                  key={`${story.source.url}:${story.explanation}`}
                >
                  <p className="move-strength">
                    {story.phases
                      .map(
                        (phase) =>
                          `${phase.labels.join(" / ")} · ${day(phase.date)}`,
                      )
                      .join("; ")}
                  </p>
                  <h5>{story.source.title}</h5>
                  <small>
                    {story.source.publisherGroup ?? story.source.publisher}
                    {story.source.deliveryProvider === "Finnhub"
                      ? " · via Finnhub"
                      : ""}
                  </small>
                  <p>
                    On {day(story.source.publishedAt)}, {story.source.publisher}{" "}
                    reported:
                  </p>
                  <blockquote>{story.explanation}</blockquote>
                  <p className="move-source-timing">
                    {relationship[story.source.relationship] ?? "Context only"}
                  </p>
                  {safeLink(story.source.url) && (
                    <a
                      href={safeLink(story.source.url)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read the source
                    </a>
                  )}
                </article>
              ))
            ) : (
              <p>
                Historical news explaining this move was not verified in the
                checked sources. No news-based cause can be stated from the
                available evidence. Source coverage for each phase is shown
                below.
              </p>
            )}
            <p className="risk-caption">
              These are dated source excerpts, not an inferred cause. Earlier
              context and later reporting are labeled separately.
            </p>
          </section>
          <details className="move-coverage">
            <summary>Price-path explanation</summary>
            <div className="move-overview">
              {report.overview?.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </details>
          <Comparison metrics={report.period} sector={report.sectorETF} />
          <p className="risk-caption">
            A stock moving with its market or sector provides context; it does
            not prove what caused the move. Daily volume and volatility appear
            within each phase below.
          </p>
          {SHOW_EVENT_EXPLANATION_PANELS && (
            <div className="move-phases">
              {report.phases.map((phase) => (
                <article className="move-phase" key={phase.date}>
                  <header className="move-phase-heading">
                    <h4>
                      {phase.labels.join(" / ")} · {day(phase.date)}
                    </h4>
                    <strong>{pct(phase.metrics.stockReturn)}</strong>
                  </header>
                  <p className="move-strength">{phase.strength}</p>
                  <div className="move-explanation">
                    {(phase.explanation ?? [phase.reasoning]).map(
                      (paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ),
                    )}
                  </div>
                  {(phase.explanationSources ?? []).map((source) => (
                    <div className="move-explanation-source" key={source.url}>
                      <span className="move-source-timing">
                        {relationship[source.relationship] ?? "Context only"}
                      </span>
                      <blockquote>{source.summary}</blockquote>
                      {safeLink(source.url) && (
                        <a
                          href={safeLink(source.url)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {source.title}
                        </a>
                      )}
                      <small> · {source.publishedAt}</small>
                    </div>
                  ))}
                  {phase.communityDiscussion && (
                    <section className="move-community">
                      <h4>Reddit discussion · unverified</h4>
                      <p>{phase.communityDiscussion.coverage.message}</p>
                      <small>
                        Access:{" "}
                        {phase.communityDiscussion.coverage.status.replaceAll(
                          "_",
                          " ",
                        )}
                      </small>
                      {phase.communityDiscussion.posts.map((post) => (
                        <p key={post.url}>
                          {safeLink(post.url) && (
                            <a
                              href={safeLink(post.url)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {post.title}
                            </a>
                          )}
                          <br />
                          <small>
                            {post.publishedAt} · Community opinion, not verified
                            reporting
                          </small>
                        </p>
                      ))}
                    </section>
                  )}
                  <details className="move-measurement-details">
                    <summary>
                      Numbers, all sources and collection details
                    </summary>
                    <Comparison
                      metrics={phase.metrics}
                      sector={report.sectorETF}
                    />
                    <dl className="move-metrics">
                      <div>
                        <dt>Volume / prior 20-session average</dt>
                        <dd>
                          {phase.metrics.volumeRatio == null
                            ? "Unavailable"
                            : `${phase.metrics.volumeRatio.toFixed(2)}×`}
                        </dd>
                      </div>
                      <div>
                        <dt>Prior daily volatility</dt>
                        <dd>{pct(phase.metrics.priorDailyVolatility)}</dd>
                      </div>
                    </dl>
                    <h4>Possible catalysts and dated context</h4>
                    {!phase.evidence.sources.length && (
                      <p>No verified catalyst found in the checked sources.</p>
                    )}
                    <ol className="move-sources">
                      {phase.evidence.sources.map((source) => (
                        <li key={`${source.url}:${source.publishedAt}`}>
                          <span className="move-source-timing">
                            {relationship[source.relationship] ??
                              "Context only"}
                          </span>
                          <h5>
                            {safeLink(source.url) ? (
                              <a
                                href={safeLink(source.url)}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {source.title}
                              </a>
                            ) : (
                              source.title
                            )}
                          </h5>
                          <p>{source.summary}</p>
                          <small>
                            {source.publisher} · {source.categories.join(" · ")}
                          </small>
                          <p className="risk-caption">
                            Published / SEC accepted: {source.publishedAt} ·{" "}
                            {source.publicationPrecision === "timestamp"
                              ? "Timestamp available"
                              : "Date only"}
                            <br />
                            Retrieved: {source.retrievedAt}
                          </p>
                        </li>
                      ))}
                    </ol>
                    <details className="move-coverage">
                      <summary>Source coverage and collection details</summary>
                      <p>
                        Checked {day(phase.evidence.window.from)} –{" "}
                        {day(phase.evidence.window.through)} ·{" "}
                        {phase.evidence.cached
                          ? "Cached evidence"
                          : "New collection"}{" "}
                        · Retrieved {phase.evidence.retrievedAt}
                      </p>
                      {!!phase.evidence.sourcesOmitted && (
                        <p>
                          Showing {phase.evidence.sources.length} of{" "}
                          {phase.evidence.sourcesFound} matched source groups;{" "}
                          {phase.evidence.sourcesOmitted} additional groups
                          omitted from this bounded review.
                        </p>
                      )}
                      {phase.evidence.coverage.map((provider) => (
                        <p key={provider.provider}>
                          <strong>
                            {provider.provider}:{" "}
                            {provider.status.replaceAll("_", " ")}
                          </strong>{" "}
                          · {provider.documentsChecked} documents checked
                          {provider.truncated
                            ? " · Bounded sample / incomplete coverage"
                            : ""}
                          <br />
                          {provider.message}
                        </p>
                      ))}
                      {phase.evidence.warning && (
                        <p role="status">{phase.evidence.warning}</p>
                      )}
                    </details>
                  </details>
                </article>
              ))}
            </div>
          )}
          {report.warnings.map((warning) => (
            <p role="status" key={warning}>
              {warning}
            </p>
          ))}
          <details className="move-coverage">
            <summary>How this reasoning works and its limits</summary>
            <p>{report.method}</p>
            <p>
              Prices through {day(report.asOf)}.{" "}
              {report.sector
                ? `Current sector: ${report.sector}.`
                : "Sector mapping unavailable."}
            </p>
            <ul>
              {report.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </details>
        </>
      )}
    </section>
  );
}
