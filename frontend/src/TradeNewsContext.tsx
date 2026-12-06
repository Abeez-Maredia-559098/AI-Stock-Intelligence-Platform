import { useEffect, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
type Agent = {
  agent: string;
  status: string;
  score: number | null;
  confidence: number;
  summary: string;
  warnings: string[];
};
type News = {
  ticker: string;
  provider: string;
  fetchedAt?: string;
  providerMessage?: string;
  message: string;
  headlines: {
    title: string;
    url: string;
    published_at_utc: string;
    publisher?: string;
  }[];
};
type Report = { ticker: string; as_of: string; agents: Agent[] };
function safeLink(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}
export default function TradeNewsContext({
  ticker,
  priceDate,
}: {
  ticker: string;
  priceDate: string;
}) {
  const fetcher = useAuthenticatedFetch();
  const [state, setState] = useState<{
    key: string;
    news?: News;
    report?: Report;
    newsError?: boolean;
    sentimentError?: boolean;
  } | null>(null);
  const key = `${ticker}:${priceDate}`;
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    const news = fetcher(
      `/api/risk/news?ticker=${encodeURIComponent(ticker)}&date=${priceDate}&window=3`,
      { signal: controller.signal },
    )
      .then(stockResponse)
      .then((data: News) => {
        if (data.ticker !== ticker || !Array.isArray(data.headlines))
          throw Error();
        return data;
      });
    const sentiment = fetcher("/api/analysis-team", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticker, use_ai: false }),
      signal: controller.signal,
    })
      .then(stockResponse)
      .then((data: Report) => {
        if (data.ticker !== ticker || !Array.isArray(data.agents))
          throw Error();
        return data;
      });
    let mounted = true;
    void Promise.allSettled([news, sentiment]).then(([n, s]) => {
      if (mounted)
        setState({
          key,
          news: n.status === "fulfilled" ? n.value : undefined,
          report: s.status === "fulfilled" ? s.value : undefined,
          newsError: n.status === "rejected",
          sentimentError: s.status === "rejected",
        });
      clearTimeout(timeout);
    });
    return () => {
      mounted = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [key, ticker, priceDate, fetcher]);
  const current = state?.key === key ? state : null;
  const sentiment = current?.report?.agents.find(
    (agent) => agent.agent === "sentiment",
  );
  const score =
    sentiment?.status === "ok" && sentiment.confidence >= 0.25
      ? sentiment.score
      : null;
  const label =
    score == null
      ? "Not enough evidence"
      : score >= 0.25
        ? "Positive disclosure signals"
        : score <= -0.25
          ? "Negative disclosure signals"
          : "Mixed disclosure signals";
  const articles =
    current?.news?.headlines
      .filter((row) => row.published_at_utc?.slice(0, 10) <= priceDate)
      .slice(0, 5) ?? [];
  return (
    <section>
      <h4>Sentiment and news context</h4>
      {!current ? (
        <p role="status">
          Checking available disclosure sentiment and dated news…
        </p>
      ) : (
        <>
          <p>
            <strong>{label}</strong>
          </p>
          <p>{sentiment?.summary ?? "Disclosure sentiment is unavailable."}</p>
          {current.report && (
            <p className="portfolio-help">
              Analysis as of {current.report.as_of}. Rules-based SEC disclosure
              tone; this is not a measure of broad-market investor sentiment.
            </p>
          )}
          {sentiment?.warnings?.map((warning, i) => (
            <p className="portfolio-help" key={i}>
              {warning}
            </p>
          ))}
          <h4>News around the saved closing date</h4>
          {current.news ? (
            <>
              <p className="portfolio-help">
                {current.news.provider} · up to three calendar days before{" "}
                {priceDate}.{" "}
                {current.news.fetchedAt
                  ? `Retrieved ${new Date(current.news.fetchedAt).toLocaleString()}.`
                  : "Retrieval time unavailable."}
              </p>
              {articles.length ? (
                <ul>
                  {articles.map((article, i) => (
                    <li key={article.url + String(i)}>
                      {safeLink(article.url) ? (
                        <a
                          href={safeLink(article.url)!}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {article.title}
                        </a>
                      ) : (
                        article.title
                      )}
                      <small>
                        {" "}
                        · {article.published_at_utc.slice(0, 10)}
                        {article.publisher ? ` · ${article.publisher}` : ""}
                      </small>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  No matching articles were found in the available sources. This
                  does not mean no news occurred.
                </p>
              )}
              {current.news.providerMessage && (
                <p className="portfolio-help">{current.news.providerMessage}</p>
              )}
            </>
          ) : (
            <p>News is unavailable from the configured sources.</p>
          )}
          <p className="portfolio-help">
            Missing sentiment is not neutral. News and disclosure tone provide
            context only, are not verified causes or buy/sell signals, and do
            not change the portfolio-balance verdict. Retrieved evidence is not
            a verified historical point-in-time snapshot.
          </p>
        </>
      )}
    </section>
  );
}
