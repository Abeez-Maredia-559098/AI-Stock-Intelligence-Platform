import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import type { Analysis, Simulation } from "./PortfolioPage";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );
const percent = (value: number | null) =>
  value === null ? "Unavailable" : value.toFixed(2) + "%";
const clean = (text: string) =>
  text
    .replaceAll("→", "to")
    .replaceAll("—", "-")
    .replaceAll("–", "-")
    .replaceAll("’", "'");

function makeReport(title: string, date: string) {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  pdf.setProperties({ title });
  let y = 19;

  function reserve(height: number) {
    if (y + height <= 278) return;
    pdf.addPage();
    y = 19;
  }

  function paragraph(text: string, size = 10, bold = false) {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    pdf.setTextColor(28, 39, 53);
    const lineHeight = size * 0.43;
    for (const line of pdf.splitTextToSize(clean(text), 178) as string[]) {
      reserve(lineHeight);
      pdf.text(line, 16, y);
      y += lineHeight;
    }
    y += 2;
  }

  function priceRow(entries: string[]) {
    const columnWidth = 178 / 5;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(28, 39, 53);
    const columns = entries.map(
      (entry) => pdf.splitTextToSize(entry, columnWidth - 3) as string[],
    );
    const rowHeight = Math.max(...columns.map((lines) => lines.length)) * 4 + 2;
    reserve(rowHeight);
    columns.forEach((lines, index) =>
      pdf.text(lines, 16 + index * columnWidth, y, { lineHeightFactor: 1.25 }),
    );
    y += rowHeight;
  }
  function heading(text: string) {
    reserve(20);
    y += 4;
    paragraph(text, 13, true);
  }

  function portfolio(title: string, result: Analysis) {
    heading(title);
    const { summary } = result;
    paragraph(
      "Holdings: " +
        summary.holdingsCount +
        "  |  Value: " +
        money(summary.totalValue) +
        "  |  Cost: " +
        money(summary.totalCost),
    );
    paragraph(
      "Profit/loss: " +
        money(summary.profitLoss) +
        "  |  Return: " +
        percent(summary.returnPct) +
        "  |  Effective holdings: " +
        summary.effectiveHoldings.toFixed(2),
    );
    heading("Positions");
    if (!result.holdings.length) paragraph("No stock holdings.");
    for (const row of result.holdings) {
      reserve(23);
      paragraph(row.symbol + " | " + row.company, 10, true);
      paragraph(
        "Shares: " +
          row.shares +
          "  |  Average price: " +
          money(Number(row.avgPrice)) +
          "  |  Saved close: " +
          money(row.currentPrice),
        9,
      );
      paragraph(
        "Value: " +
          money(row.currentValue) +
          "  |  P/L: " +
          money(row.profitLoss) +
          "  |  Return: " +
          percent(row.returnPct) +
          "  |  Weight: " +
          percent(row.weightPct),
        9,
      );
    }
    if (result.findings.length) {
      heading("Portfolio findings");
      for (const finding of result.findings) paragraph(finding.message);
    }
    paragraph(result.note, 9);
  }

  async function charts(section: Element, history: Analysis["priceHistory"]) {
    const cards = section.querySelectorAll<HTMLElement>(
      ".portfolio-chart-card",
    );
    if (!cards.length) return;

    for (const [index, card] of Array.from(cards).entries()) {
      const canvas = await html2canvas(card, {
        scale: 1.5,
        scrollX: 0,
        scrollY: 0,
        logging: false,
        // Keep the chart and its ancestors, skipping unrelated dashboard branches.
        ignoreElements: (element) =>
          element.ownerDocument.body.contains(element) &&
          !element.contains(card) &&
          !card.contains(element),
        async onclone(document, clone) {
          document
            .querySelectorAll("[data-pdf-chart-view]")
            .forEach((node) => node.removeAttribute("hidden"));
          // Export in a standalone layout: dashboard grid placement and hidden
          // ancestors must not clip or displace a later simulation chart.
          const host = document.createElement("div");
          host.className = "portfolio-page portfolio-results";
          host.style.width = "760px";
          host.appendChild(clone);
          document.body.replaceChildren(host);
          document.body.style.margin = "0";
          document.body.style.padding = "0";
          document.defaultView?.scrollTo(0, 0);
          clone.style.margin = "0";
          clone.style.width = "760px";
          clone.style.maxWidth = "none";
          clone.style.boxSizing = "border-box";
          clone
            .querySelectorAll(
              ".backtest-info-button, .chart-info-popup, .price-history-header-actions",
            )
            .forEach((node) => node.remove());
          clone
            .querySelectorAll<HTMLElement>(
              ".portfolio-chart-legend, .portfolio-bar-list",
            )
            .forEach((list) => {
              list.style.maxHeight = "none";
              list.style.overflow = "visible";
              list.scrollTop = 0;
            });
          clone
            .querySelectorAll<SVGSVGElement>(".portfolio-donut")
            .forEach((donut) => {
              const total = Number(donut.getAttribute("data-total-value"));
              const center = donut.querySelector(".donut-total");
              const caption = donut.querySelectorAll(":scope > text")[1];
              if (center && Number.isFinite(total))
                center.textContent = money(total);
              if (caption) caption.textContent = "Stock value";
              donut
                .querySelectorAll("circle[stroke-dasharray]")
                .forEach((slice) => {
                  const weight = Number(
                    slice.getAttribute("stroke-dasharray")?.split(" ")[0],
                  );
                  const offset = -Number(
                    slice.getAttribute("stroke-dashoffset"),
                  );
                  slice.setAttribute("opacity", "1");
                  (slice as SVGElement).style.opacity = "1";
                  // The legend retains exact percentages for slices too narrow for an inline label.
                  if (!Number.isFinite(weight) || weight < 5) return;
                  const angle =
                    ((offset + weight / 2) * Math.PI) / 50 - Math.PI / 2;
                  const label = document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "text",
                  );
                  label.setAttribute("x", String(120 + 72 * Math.cos(angle)));
                  label.setAttribute("y", String(100 + 72 * Math.sin(angle)));
                  label.setAttribute("text-anchor", "middle");
                  label.setAttribute("dominant-baseline", "central");
                  label.style.fill = "#10151c";
                  label.style.fontSize = "8px";
                  label.style.fontWeight = "700";
                  label.textContent = weight.toFixed(2) + "%";
                  donut.appendChild(label);
                });
            });
          clone.querySelectorAll(".position-bubbles").forEach((chart) => {
            chart
              .querySelectorAll("circle[data-return-label]")
              .forEach((bubble) => {
                bubble.setAttribute("fill-opacity", "0.95");
                (bubble as SVGElement).style.fillOpacity = "0.95";
                bubble.parentElement?.querySelector("text")?.remove();
                const label = document.createElementNS(
                  "http://www.w3.org/2000/svg",
                  "text",
                );
                label.setAttribute("x", bubble.getAttribute("cx") ?? "0");
                label.setAttribute("y", bubble.getAttribute("cy") ?? "0");
                label.setAttribute("text-anchor", "middle");
                label.setAttribute("dominant-baseline", "central");
                const radius = Number(bubble.getAttribute("r"));
                label.style.fill = "#10151c";
                label.style.fontSize = Math.min(11, radius * 0.48) + "px";
                label.style.fontWeight = "700";
                label.textContent = bubble.getAttribute("data-return-label");
                chart.appendChild(label);
              });
          });
          // SVG images need explicit styles when rendered outside the dashboard document.
          clone.querySelectorAll<SVGElement>("svg, svg *").forEach((node) => {
            const style = document.defaultView!.getComputedStyle(node);
            for (const property of [
              "fill",
              "stroke",
              "font-family",
              "font-size",
              "font-weight",
            ]) {
              node.style.setProperty(
                property,
                style.getPropertyValue(property),
              );
            }
          });
          const historyChart = clone.querySelector<SVGSVGElement>(
            ".portfolio-price-history > svg",
          );
          if (historyChart) {
            if (history?.length) {
              const namespace = "http://www.w3.org/2000/svg";
              const addLabel = (
                value: string,
                x: number,
                y: number,
                color: string,
                angle = 0,
              ) => {
                const text = document.createElementNS(namespace, "text");
                text.setAttribute("x", String(x));
                text.setAttribute("y", String(y));
                text.setAttribute("dominant-baseline", "central");
                text.style.fill = color;
                text.style.fontSize = "9px";
                text.style.fontFamily = "sans-serif";
                if (angle) {
                  text.setAttribute("text-anchor", "end");
                  text.setAttribute(
                    "transform",
                    "rotate(" + angle + " " + x + " " + y + ")",
                  );
                }
                text.textContent = value;
                historyChart.appendChild(text);
              };
              const bySymbol = new Map(history.map((row) => [row.symbol, row]));
              for (const label of historyChart.querySelectorAll<SVGTextElement>(
                'text[x="582"]',
              )) {
                const symbol = label.parentElement
                  ?.getAttribute("aria-label")
                  ?.split(" · ")[0];
                const row = symbol ? bySymbol.get(symbol) : undefined;
                const close = row?.points.at(-1)?.close;
                if (close !== undefined)
                  addLabel(
                    money(close),
                    764,
                    Number(label.getAttribute("y")),
                    label.style.fill || "#fff",
                  );
              }
              const dates = [
                ...new Set(
                  history.flatMap((row) =>
                    row.points.map((point) => point.date),
                  ),
                ),
              ].sort();
              const step = Math.max(1, Math.ceil(dates.length / 36));
              historyChart
                .querySelectorAll('text[y="318"]')
                .forEach((label) => label.remove());
              dates.forEach((date, index) => {
                if (index % step !== 0 && index !== dates.length - 1) return;
                const x = 60 + (index * 505) / Math.max(1, dates.length - 1);
                addLabel(date, x, 316, "#d1d5db", -55);
              });
              historyChart.setAttribute("viewBox", "0 0 840 388");
            }
            const { width, height } = historyChart.viewBox.baseVal;
            const svg = historyChart.cloneNode(true) as SVGSVGElement;
            svg.setAttribute("width", String(width));
            svg.setAttribute("height", String(height));
            svg.style.width = width + "px";
            svg.style.height = height + "px";
            svg.style.maxHeight = "none";

            const source = new XMLSerializer().serializeToString(svg);
            const vector = new Image();
            vector.src =
              "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
            await vector.decode();

            const bitmap = document.createElement("canvas");
            bitmap.width = width * 2;
            bitmap.height = height * 2;
            const context = bitmap.getContext("2d");
            if (!context) throw new Error("Chart canvas unavailable.");
            context.drawImage(vector, 0, 0, bitmap.width, bitmap.height);

            const image = document.createElement("img");
            image.alt =
              historyChart.getAttribute("aria-label") ??
              "Stock prices since purchase";
            image.style.display = "block";
            image.style.width = "100%";
            image.style.height = "auto";
            image.src = bitmap.toDataURL("image/png");
            historyChart.replaceWith(image);
            await image.decode();
          }
          clone
            .querySelectorAll<HTMLElement>(
              "[data-active=true], [aria-pressed=true]",
            )
            .forEach((node) => {
              node.style.backgroundColor = "rgba(128, 128, 128, 0.1)";
            });
        },
      });
      if (!canvas.width || !canvas.height)
        throw new Error("A chart could not be rendered.");
      if (index % 2 === 0) {
        pdf.addPage();
        y = 19;
        paragraph("Charts", 13, true);
      }
      const slotHeight = 119;
      const scale = Math.min(
        178 / canvas.width,
        (slotHeight - 5) / canvas.height,
      );
      const width = canvas.width * scale;
      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.94),
        "JPEG",
        16 + (178 - width) / 2,
        y,
        width,
        canvas.height * scale,
      );
      y += slotHeight;
    }
  }
  function save(filename: string) {
    const count = pdf.getNumberOfPages();
    for (let page = 1; page <= count; page++) {
      pdf.setPage(page);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);
      pdf.setTextColor(100);
      pdf.text(page + " / " + count, 194, 289, { align: "right" });
    }
    pdf.save(filename);
  }

  paragraph(title, 22, true);
  paragraph("Common saved closing date: " + date);
  return { paragraph, heading, portfolio, charts, priceRow, save };
}

function appendClosingPrices(
  report: ReturnType<typeof makeReport>,
  history: Analysis["priceHistory"],
) {
  if (!history?.length) return;
  report.heading("Daily closing prices");
  for (const row of history) {
    report.heading(row.symbol + " | " + row.company);
    for (let index = 0; index < row.points.length; index += 5) {
      report.priceRow(
        row.points
          .slice(index, index + 5)
          .map((point) => point.date + "  " + money(point.close)),
      );
    }
  }
}
export async function downloadPortfolioAnalysis(
  result: Analysis,
  section: Element,
) {
  const report = makeReport("Portfolio Analysis Report", result.priceDate);
  report.portfolio("Portfolio summary", result);
  await report.charts(section, result.priceHistory);
  appendClosingPrices(report, result.priceHistory);
  report.save("portfolio-analysis-" + result.priceDate + ".pdf");
}

export async function downloadTradeSimulation(
  result: Simulation,
  section: Element,
) {
  const report = makeReport(
    "What-If Trade Simulation",
    result.before.priceDate,
  );
  const { summary } = result;
  report.heading("Simulation summary");
  report.paragraph(
    "Trades: " +
      summary.tradeCount +
      "  |  Purchases: " +
      money(summary.totalBuyValue) +
      "  |  Sales: " +
      money(summary.totalSellValue),
  );
  report.paragraph(
    "Net cash " +
      (summary.netCashFlow < 0 ? "required: " : "received: ") +
      money(Math.abs(summary.netCashFlow)) +
      "  |  Realized P/L: " +
      money(summary.realizedProfitLoss),
  );
  report.paragraph(result.note, 9);
  for (const [index, trade] of result.trades.entries()) {
    report.heading(
      "Trade " + (index + 1) + " | " + trade.action + " " + trade.symbol,
    );
    report.paragraph(
      trade.shares +
        " shares at " +
        money(trade.price) +
        "  |  Trade value: " +
        money(trade.tradeValue),
    );
    if (trade.realizedProfitLoss !== null)
      report.paragraph("Realized P/L: " + money(trade.realizedProfitLoss));
    if (trade.assessment) {
      report.paragraph(trade.assessment.headline, 10, true);
      report.paragraph(trade.assessment.recommendation);
      for (const reason of trade.assessment.evidence)
        report.paragraph(reason, 9);
    }
  }
  report.portfolio("Before all trades", result.before);
  report.portfolio("After all trades", result.after);
  await report.charts(section, result.after.priceHistory);
  appendClosingPrices(report, result.after.priceHistory);
  report.save("what-if-simulation-" + result.before.priceDate + ".pdf");
}
