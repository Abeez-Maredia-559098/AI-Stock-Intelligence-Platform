import { useId, useState } from "react";
import { Info } from "lucide-react";

type Explanation = {
  source: string;
  method: string;
  purpose: string;
  used: string;
  schedule: string;
  links: { label: string; url: string }[];
};
const yahoo = [{ label: "Yahoo Finance", url: "https://finance.yahoo.com/" }];
const priceMethod =
  "The backend uses yfinance to download daily Open, High, Low, Close and Volume history and saves validated data.";
const sources: Record<string, Explanation> = {
  "Forecast graph incidents": {
    source:
      "Curated documented history; Federal Reserve archives; official UN, WHO and ECB reports; and the USGS worldwide earthquake catalog.",
    method:
      "The backend reads dated official release links, rejects future dates and untrusted domains, merges older and newer announcements, and retains the curated incident periods.",
    purpose:
      "Keep source-linked context dates available for the forecast price-history graph without inferring that an announcement caused a price move.",
    used: "Forecast graph labels, dotted lines, incident checkboxes and the chart information legend. Up to six discovered international reports and announcements are shown in the selected range to avoid overcrowding.",
    schedule:
      "Checks recent official releases every 24 hours. Older archive pages are revisited every 30 days. Failures preserve saved dates. Historical backfill includes Federal Reserve releases and worldwide magnitude 7+ earthquakes from 2015. UN/WHO/ECB history is limited to their available feed entries; saved reports accumulate over time. Coverage is not exhaustive and report dates are not incident start dates.",
    links: [
      {
        label: "Federal Reserve calendars",
        url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      },
      {
        label: "Federal Reserve feeds",
        url: "https://www.federalreserve.gov/feeds/feeds.htm",
      },
      { label: "UN News", url: "https://news.un.org/en" },
      { label: "WHO", url: "https://www.who.int/news" },
      {
        label: "ECB feeds",
        url: "https://www.ecb.europa.eu/home/html/rss.en.html",
      },
      {
        label: "USGS catalog",
        url: "https://earthquake.usgs.gov/earthquakes/search/",
      },
    ],
  },

  "Stock directory": {
    source:
      "Wikipedia’s S&P 500 constituent table; SEC issuer names are a fallback when the saved directory is unavailable.",
    method:
      "The backend reads the constituent table, normalizes stock codes, and saves company names and GICS sectors.",
    purpose:
      "Identify the stocks available in this project and group them by sector.",
    used: "Stock search, stock dropdowns, portfolio sector labels and risk views.",
    schedule:
      "The saved directory is refreshed by the trusted universe-import workflow. A loaded directory status does not prove today’s membership has been independently verified.",
    links: [
      {
        label: "S&P 500 constituent table",
        url: "https://en.wikipedia.org/wiki/List_of_S%26P_500_companies",
      },
      {
        label: "SEC issuer directory",
        url: "https://www.sec.gov/files/company_tickers.json",
      },
    ],
  },
  "Historical prices": {
    source: "Yahoo Finance, downloaded through the yfinance Python library.",
    method: priceMethod,
    purpose:
      "Calculate price changes, historical risk and features used by supported forecasting models.",
    used: "Price-history charts, portfolio valuation, daily-close purchase estimates, what-if simulations, risk calculations and applicable model training/backtests.",
    schedule:
      "Checks use the latest completed US trading session. Current verified histories are reused; due histories are updated incrementally, with periodic full refreshes for adjustment changes.",
    links: yahoo,
  },
  "SEC fundamentals": {
    source:
      "SEC EDGAR Company Facts, based on company filings such as 10-K and 10-Q.",
    method:
      "The backend retrieves company facts by CIK and extracts supported financial figures, retaining filing availability dates.",
    purpose:
      "Provide reported financial-health measures and fundamental features where supported.",
    used: "Investment Risk Indicators and model pipelines that explicitly include fundamental features. Availability does not mean every model uses these inputs.",
    schedule:
      "Successful checks are reused for 24 hours, then become due for refresh. Financial figures change when companies file reports; they are not live prices.",
    links: [
      { label: "SEC EDGAR", url: "https://www.sec.gov/edgar/search/" },
      {
        label: "SEC data APIs",
        url: "https://www.sec.gov/search-filings/edgar-application-programming-interfaces",
      },
    ],
  },
  "News and sentiment": {
    source:
      "Yahoo Finance’s company-news search feed. Wikipedia supplies optional context for company relationships found in headlines.",
    method:
      "The backend fetches recent headlines, publication times, publishers and article links, and keeps a saved news archive.",
    purpose:
      "Provide company context for research. A headline or historical event is not proof of what caused a price move.",
    used: "News/context views and research features that request these records. This news refresh does not run a separate sentiment analysis and does not feed every forecasting model.",
    schedule:
      "Recent news imports are reused for 1 hour before becoming due. Coverage depends on what the provider returns.",
    links: yahoo,
  },
  "Market benchmark (SPY)": {
    source: "Yahoo Finance’s SPY price history, downloaded through yfinance.",
    method: priceMethod,
    purpose:
      "Use SPY as an S&P 500 market proxy for comparisons and relevant market features.",
    used: "Portfolio return comparisons, market context, and model features or regime rules that use SPY.",
    schedule:
      "Checked against the latest completed trading session. SPY is an ETF proxy, not the index itself.",
    links: yahoo,
  },
  "Sector and volatility inputs": {
    source:
      "Yahoo Finance sector ETF histories and the VIX series, downloaded through yfinance.",
    method:
      "The backend imports configured sector ETFs and the VIX, and checks their latest saved closing dates.",
    purpose:
      "Represent sector performance and market volatility alongside a stock’s own history.",
    used: "Applicable forecasting features, market-regime rules and research/risk calculations. Exact inputs depend on the selected model.",
    schedule:
      "Checked against completed trading sessions. Shared market inputs are reused within an update run instead of downloaded for every stock.",
    links: yahoo,
  },
};
export default function DataSourceInfo({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const info = sources[name];
  return (
    <>
      <div className="data-source-heading">
        <strong>{name}</strong>
        <button
          type="button"
          className="chart-info-button"
          aria-label={"About " + name}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          <Info size={15} aria-hidden="true" />
        </button>
      </div>
      <div id={id} className="data-source-explanation" hidden={!open}>
        {info ? (
          <>
            <dl>
              {[
                ["Collected from", info.source],
                ["How collected", info.method],
                ["Why collected", info.purpose],
                ["Where used", info.used],
                ["Refresh schedule", info.schedule],
                [
                  "Stored in",
                  "Convex stores the imported datasets. The browser displays backend results and may cache public directory metadata; Convex is storage, not the original financial-data provider.",
                ],
              ].map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <p>
              {info.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            </p>
          </>
        ) : (
          <p>
            The backend checks saved dataset availability and freshness against
            the project’s update schedule. A failed check is not proof that a
            provider’s underlying data is missing.
          </p>
        )}
      </div>
    </>
  );
}
