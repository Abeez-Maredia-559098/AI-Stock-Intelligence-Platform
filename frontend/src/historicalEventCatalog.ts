export type HistoricalEvent = {
  id: string;
  name: string;
  start: string;
  end: string;
  color: string;
  note: string;
  source: string;
  authority: string;
  autoDiscovered?: boolean;
  combinedCount?: number;
  category?: string;
  tickers?: string[];
  sectors?: string[];
  marketWide?: boolean;
  indirectExposure?: { tickers?: string[]; sectors?: string[]; reason: string }[];
};
// Selected documented periods and announcement dates, not inferred market-impact windows.
export const historicalEvents: HistoricalEvent[] = [
  {
    id: "yuan",
    name: "China renminbi devaluation announcement",
    start: "2015-08-11",
    end: "2015-08-11",
    color: "#c4a5ef",
    note: "Announcement date; subsequent effects have no assigned end date.",
    authority: "Congressional Research Service",
    source: "https://sgp.fas.org/crs/row/IN10342.pdf",
  },
  {
    id: "brexit",
    name: "UK EU referendum",
    start: "2016-06-23",
    end: "2016-06-23",
    color: "#83b5ed",
    note: "Voting date, not the duration of Brexit or its market effects.",
    authority: "UK Government",
    source: "https://www.gov.uk/government/topical-events/eu-referendum",
  },
  {
    id: "shutdown",
    name: "US partial government shutdown",
    start: "2018-12-22",
    end: "2019-01-25",
    color: "#e8b66d",
    note: "Official shutdown dates.",
    authority: "Congressional Budget Office",
    source: "https://www.cbo.gov/publication/54943",
  },
  {
    id: "covid",
    name: "COVID-19 global health emergency (WHO)",
    start: "2020-01-30",
    end: "2023-05-05",
    color: "#d69de3",
    note: "WHO declared a pandemic on Mar 11, 2020. May 5, 2023 ended the international health emergency, not the pandemic or COVID-19 itself.",
    authority: "World Health Organization",
    source: "https://www.who.int/europe/emergencies/situations/covid-19",
  },
  {
    id: "rates",
    name: "Federal Reserve rate-hike cycle",
    start: "2022-03-16",
    end: "2023-07-26",
    color: "#e3ba69",
    note: "First through final rate increase of this cycle; not the end of elevated interest rates.",
    authority: "Federal Reserve Bank of St. Louis",
    source:
      "https://www.stlouisfed.org/publications/page-one-economics/2023/08/25/the-rise-and-fall-of-inflation-during-the-early-2020s",
  },
  {
    id: "svb",
    name: "Silicon Valley Bank resolution milestones",
    start: "2023-03-10",
    end: "2023-03-26",
    color: "#79c7bc",
    note: "Bank closure through First Citizens purchase agreement; not the end of wider banking stress.",
    authority: "FDIC",
    source: "https://www.fdic.gov/news/press-releases/2023/pr23023.html",
  },
  {
    id: "tariffs",
    name: "US reciprocal-tariff announcement",
    start: "2025-04-02",
    end: "2025-04-02",
    color: "#ed9d7d",
    note: "Executive-order announcement date; later policy changes and market effects are not assigned an end date.",
    authority: "White House",
    source:
      "https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/",
  },
];
export type IncidentFilter = {
  ticker: string;
  sector?: string | null;
};

export function incidentRelevance(event: HistoricalEvent, filter: IncidentFilter) {
  const ticker = filter.ticker.toUpperCase().replaceAll(".", "-");
  const sector = filter.sector?.trim().toLowerCase();
  const matchesTicker = (tickers: unknown) =>
    Array.isArray(tickers) && tickers.some(
      (value) => typeof value === "string" && value.toUpperCase().replaceAll(".", "-") === ticker,
    );
  const matchesSector = (sectors: unknown) =>
    !!sector && Array.isArray(sectors) && sectors.some(
      (value) => typeof value === "string" && value.trim().toLowerCase() === sector,
    );

  if (matchesTicker(event.tickers)) return "Direct exposure · Company event";
  if ((event.id === "svb" && sector === "financials") || matchesSector(event.sectors)) {
    return "Direct exposure · " + filter.sector;
  }

  if (Array.isArray(event.indirectExposure)) {
    for (const exposure of event.indirectExposure) {
      if (
        exposure && typeof exposure.reason === "string" && exposure.reason.trim() &&
        (matchesTicker(exposure.tickers) || matchesSector(exposure.sectors))
      ) {
        return "Indirect exposure · " + exposure.reason;
      }
    }
  }

  if (event.id === "rates" && sector === "real estate") {
    return "Indirect exposure · Higher rates can raise property financing and refinancing costs.";
  }

  if (
    event.marketWide === true ||
    ["yuan", "brexit", "covid", "rates", "tariffs"].includes(event.id) ||
    (event.id.startsWith("fed-") && event.authority === "Federal Reserve")
  ) return "Broad market event";

  return null;
}

function combineMatchingEvents(events: HistoricalEvent[]) {
  const groups = new Map<string, HistoricalEvent>();
  for (const event of events) {
    const title = event.name.trim().replace(/\s+/g, " ").toLowerCase();
    const key = JSON.stringify([title, event.start, event.end]);
    const previous = groups.get(key);
    if (!previous) {
      groups.set(key, event);
      continue;
    }

    // Prefer the curated entry when both a curated and imported event exist.
    const display = previous.autoDiscovered && !event.autoDiscovered ? event : previous;
    groups.set(key, { ...display, combinedCount: (previous.combinedCount ?? 1) + 1 });
  }
  return [...groups.values()];
}

export function allEventsInRange(from: string, to: string) {
  return combineMatchingEvents(
    historicalEvents.filter((event) => event.start <= to && event.end >= from),
  ).sort((a, b) => b.start.localeCompare(a.start));
}

export function eventsInRange(from: string, to: string, filter?: IncidentFilter) {
  const matching = combineMatchingEvents(historicalEvents.filter(
    (event) => event.start <= to && event.end >= from &&
      (!filter || incidentRelevance(event, filter) !== null),
  ));
  const discovered = matching
    .filter((event) => event.autoDiscovered)
    .sort((a, b) => b.start.localeCompare(a.start));
  const groups = new Set<string>(),
    featured: HistoricalEvent[] = [];
  for (const event of discovered) {
    const group = event.category ?? event.authority;
    if (!groups.has(group)) {
      groups.add(group);
      featured.push(event);
    }
  }
  for (const event of discovered)
    if (featured.length < 6 && !featured.includes(event)) featured.push(event);
  return [
    ...matching.filter((event) => !event.autoDiscovered),
    ...featured.slice(0, 6).sort((a, b) => a.start.localeCompare(b.start)),
  ];
}
export type EventPrice = { date: string; close: number };

export function priceChangesAfterEvent(event: HistoricalEvent, prices: readonly EventPrice[]) {
  const firstEventSession = prices.findIndex((price) => price.date >= event.start);
  const before = firstEventSession > 0 ? prices[firstEventSession - 1] : null;
  const firstAfter = prices.findIndex((price) => price.date > event.end);
  if (!before || !Number.isFinite(before.close) || before.close <= 0) return null;

  const changes = [1, 5, 20].map((sessions) => {
    const after = firstAfter < 0 ? undefined : prices[firstAfter + sessions - 1];
    const change = after && Number.isFinite(after.close) && after.close > 0
      ? (after.close / before.close - 1) * 100
      : null;
    return { sessions, after, change };
  });
  return { before, changes };
}

export function incidentDetails(
  event: HistoricalEvent,
  filter: IncidentFilter,
  prices: readonly EventPrice[],
) {
  const relevance = (incidentRelevance(event, filter) ?? "Other historical event") +
    (event.combinedCount ? ` · ${event.combinedCount} matching entries combined` : "");
  const firstSession = prices.findIndex((price) => price.date >= event.start);
  if (firstSession <= 0) return relevance;

  const before = prices[firstSession - 1];
  // For a single date on a market holiday, use the next available close.
  const after = event.start === event.end
    ? prices[firstSession]
    : [...prices].reverse().find((price) => price.date <= event.end);
  if (!after || after.date < event.start || prices[prices.length - 1].date < event.end ||
      !Number.isFinite(before.close) || before.close <= 0 || !Number.isFinite(after.close)) {
    return relevance;
  }

  const change = (after.close / before.close - 1) * 100;
  const shownChange = new Intl.NumberFormat("en-US", {
    signDisplay: "exceptZero",
    maximumFractionDigits: 2,
  }).format(change);
  return relevance + " · " + filter.ticker + " closing-price change " +
    shownChange + "% (" + before.date + " to " + after.date + ")";
}

export function eventBounds(event: HistoricalEvent, from: string, to: string) {
  return {
    start: event.start < from ? from : event.start,
    end: event.end > to ? to : event.end,
  };
}

let revision = 0;
const listeners = new Set<() => void>();
export const incidentRevision = () => revision;
export function subscribeIncidents(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function installIncidentCatalog(value: unknown) {
  if (!Array.isArray(value)) return;
  const safe = value.filter((event): event is HistoricalEvent => {
    if (!event || typeof event !== "object") return false;
    const e = event as HistoricalEvent;
    if (
      ![
        "id",
        "name",
        "start",
        "end",
        "color",
        "note",
        "source",
        "authority",
      ].every(
        (key) => typeof (event as Record<string, unknown>)[key] === "string",
      )
    )
      return false;
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(e.start) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(e.end) ||
      e.start > e.end ||
      !/^#[0-9a-f]{6}$/i.test(e.color)
    )
      return false;
    try {
      return new URL(e.source).protocol === "https:";
    } catch {
      return false;
    }
  });
  if (!safe.length) return;
  if (JSON.stringify(safe) === JSON.stringify(historicalEvents)) return;
  historicalEvents.splice(0, historicalEvents.length, ...safe);
  revision++;
  listeners.forEach((listener) => listener());
}
