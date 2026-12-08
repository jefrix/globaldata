const express = require('express');
const { fetchYahooChart } = require('../yahoo-markets');

const router = express.Router();
const CACHE_TTL_MS = Number(process.env.MARKETS_CACHE_TTL_MS || 45000);
const MAX_SYMBOLS = 80;
let cache = null;

function compactSymbol(value) {
  return String(value || '').trim().slice(0, 24);
}

function parseSymbols(value) {
  return [...new Set(String(value || '')
    .split(',')
    .map(compactSymbol)
    .filter(Boolean))]
    .slice(0, MAX_SYMBOLS);
}

router.get('/', async (req, res) => {
  const symbols = parseSymbols(req.query.symbols);
  const cacheKey = symbols.join(',');

  if (!symbols.length) {
    res.json({ ok: true, generatedAt: new Date().toISOString(), source: 'Yahoo Finance chart API', quotes: {} });
    return;
  }

  if (cache && cache.key === cacheKey && Date.now() - cache.time < CACHE_TTL_MS) {
    res.json(cache.payload);
    return;
  }

  const results = await Promise.allSettled(symbols.map(symbol => fetchYahooChart(symbol)));
  const quotes = {};
  results.forEach((result, index) => {
    const symbol = symbols[index];
    quotes[symbol] = result.status === 'fulfilled'
      ? result.value
      : { symbol, ok: false, error: result.reason?.message || 'quote unavailable' };
  });

  const payload = {
    ok: true,
    generatedAt: new Date().toISOString(),
    source: 'Yahoo Finance chart API',
    quotes,
  };
  cache = { key: cacheKey, time: Date.now(), payload };
  res.json(payload);
});

module.exports = router;
