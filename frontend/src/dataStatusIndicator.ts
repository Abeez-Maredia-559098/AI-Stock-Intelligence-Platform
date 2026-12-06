export function dataStatusIndicator({
  checking = false,
  updating = false,
  error = false,
  allCurrent = false,
}: {
  checking?: boolean;
  updating?: boolean;
  error?: boolean;
  allCurrent?: boolean;
}) {
  if (error) return { color: "#fb8793", label: "Data needs attention" };
  if (checking) return { color: "#f5c96b", label: "Checking data…" };
  if (updating) return { color: "#f5c96b", label: "Updating data…" };
  if (allCurrent) return { color: "#6ee7a0", label: "Data up to date" };
  return { color: "#f5c96b", label: "Updates available" };
}
