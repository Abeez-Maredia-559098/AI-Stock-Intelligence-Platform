export const FORECAST_PERIODS = [
  { key: "open_to_close", sessions: 1, label: "1 trading session" },
  { key: "open_to_close_5d", sessions: 5, label: "5 trading sessions" },
  { key: "open_to_close_15d", sessions: 15, label: "15 trading sessions" },
  { key: "open_to_close_21d", sessions: 21, label: "1 month (21 sessions)" },
  { key: "open_to_close_63d", sessions: 63, label: "3 months (63 sessions)" },
  {
    key: "open_to_close_126d",
    sessions: 126,
    label: "6 months (126 sessions)",
  },
  { key: "open_to_close_252d", sessions: 252, label: "1 year (252 sessions)" },
] as const;
export type Period = (typeof FORECAST_PERIODS)[number]["key"];
export const periodLabel = (key: string) =>
  FORECAST_PERIODS.find((period) => period.key === key)?.label ?? key;
export const periodSessions = (key: string) =>
  FORECAST_PERIODS.find((period) => period.key === key)?.sessions;
