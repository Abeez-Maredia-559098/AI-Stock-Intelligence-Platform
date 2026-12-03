const { getLiveQuote, saveLiveQuote } = require("../services/yahooFinance");

async function syncLiveQuotes() {
  const symbols = (process.env.LIVE_SYMBOLS || "AAPL,MSFT,NVDA")

    .split(",")

    .map((symbol) => symbol.trim().toUpperCase());

  for (const symbol of symbols) {
    try {
      const quote = await getLiveQuote(symbol);

      await saveLiveQuote(quote);

      console.log(`Live ${symbol}: ${quote.price}`);
    } catch (error) {
      console.error(symbol, error.message);
    }
  }
}

module.exports = {
  syncLiveQuotes,
};
