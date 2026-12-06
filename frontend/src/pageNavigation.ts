export type AppPage =
  | "dashboard"
  | "predictions"
  | "portfolio"
  | "notifications";

export function readAppPage(href: string): AppPage {
  const url = new URL(href);
  if (url.searchParams.has("view")) {
    const page = url.searchParams.get("view");
    return page === "predictions" ||
      page === "portfolio" ||
      page === "notifications"
      ? page
      : "dashboard";
  }
  return url.hash === "#predictions"
    ? "predictions"
    : url.hash === "#portfolio"
      ? "portfolio"
      : "dashboard";
}

export function appPageUrl(href: string, page: AppPage): string {
  const url = new URL(href);
  if (
    page === "predictions" ||
    page === "portfolio" ||
    page === "notifications"
  )
    url.searchParams.set("view", page);
  else url.searchParams.delete("view");
  if (["#predictions", "#dashboard", "#portfolio"].includes(url.hash))
    url.hash = "";
  return `${url.pathname}${url.search}${url.hash}`;
}
