const fs = require('node:fs');
const path = require('node:path');
const { fetchYahooChart } = require('../globaldata-api/yahoo-markets');

const file = path.join(__dirname, '../data/markets.js');
const prefix = 'window.GLOBALDATA_MARKETS = ';
const MAX_QUOTE_AGE = 7 * 24 * 60 * 60 * 1000;

async function main() {
  const config = JSON.parse(fs.readFileSync(file, 'utf8').trim().slice(prefix.length, -1));
  const items = config.categories.flatMap(category => category.items);
  let updated = 0;
  let verified = 0;

  for (let offset = 0; offset < items.length; offset += 4) {
    await Promise.all(items.slice(offset, offset + 4).map(async item => {
      try {
        const { symbol, sourceUrl, ok, ...quote } = await fetchYahooChart(item.symbol);
        const time = Date.parse(quote.marketTime);
        if (Date.now() - time > MAX_QUOTE_AGE) {
          throw new Error(`stale quote at ${quote.marketTime}`);
        }
        verified++;
        if (time < Date.parse(item.fallback?.marketTime) ||
            JSON.stringify(quote) === JSON.stringify(item.fallback)) return;
        item.fallback = quote;
        updated++;
      } catch (error) {
        console.warn(`${item.symbol}: ${error.message}. Keeping its previous quote.`);
      }
    }));
  }

  if (!verified) throw new Error('Yahoo Finance returned no recent market quotes');
  console.log(`Verified ${verified}/${items.length} quotes and updated ${updated}.`);
  if (!updated) return;
  config.generatedAt = new Date().toISOString();
  const temporary = file + '.tmp';
  fs.writeFileSync(temporary, prefix + JSON.stringify(config, null, 2) + ';\n');
  fs.renameSync(temporary, file);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
