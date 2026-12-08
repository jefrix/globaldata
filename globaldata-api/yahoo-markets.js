const HOSTS = ['query1.finance.yahoo.com', 'query2.finance.yahoo.com'];

function finite(value) {
  return Number.isFinite(value) ? value : null;
}

async function fetchYahooChart(symbol, fetchQuote = fetch) {
  let failure;
  for (const host of HOSTS) {
    try {
      const url = `https://${host}/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=5m`;
      const response = await fetchQuote(url, {
        signal: AbortSignal.timeout(8000),
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { chart } = await response.json();
      const meta = chart?.result?.[0]?.meta;
      const price = finite(meta?.regularMarketPrice);
      const seconds = finite(meta?.regularMarketTime);
      if (chart?.error || meta?.symbol !== symbol || price === null || price <= 0 ||
          seconds === null || seconds <= 0 || seconds * 1000 > Date.now() + 60000) {
        throw new Error(chart?.error?.description || 'invalid quote metadata');
      }

      const previousClose = finite(meta.chartPreviousClose) ?? finite(meta.previousClose);
      const change = previousClose > 0 ? price - previousClose : null;
      return {
        symbol,
        price,
        previousClose,
        change,
        changePct: change === null ? null : (change / previousClose) * 100,
        currency: meta.currency || null,
        exchange: meta.exchangeName || null,
        exchangeName: meta.fullExchangeName || null,
        dayHigh: finite(meta.regularMarketDayHigh),
        dayLow: finite(meta.regularMarketDayLow),
        volume: finite(meta.regularMarketVolume),
        marketTime: new Date(seconds * 1000).toISOString(),
        sourceUrl: `https://finance.yahoo.com/quote/${encodeURIComponent(symbol)}`,
        ok: true,
      };
    } catch (error) {
      failure = error;
    }
  }
  throw new Error(`${symbol}: ${failure.message}`);
}

module.exports = { fetchYahooChart };
