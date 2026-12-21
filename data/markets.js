window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-21T01:14:24.239Z",
  "refreshMs": 60000,
  "source": "Yahoo Finance chart API via optional GlobalData API route; static fallbacks are generated snapshots.",
  "categories": [
    {
      "id": "americas",
      "label": "AMERICAS",
      "items": [
        {
          "id": "dow",
          "label": "DOW",
          "name": "Dow Jones Industrial Average",
          "symbol": "^DJI",
          "type": "index",
          "exchange": "New York",
          "region": "United States",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EDJI",
          "fallback": {
            "price": 49574.63,
            "previousClose": 48973.8,
            "change": 600.8299999999945,
            "changePct": 1.2268396571227767,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49850.11,
            "dayLow": 49019.63,
            "volume": 1240573574,
            "marketTime": "2026-12-18T21:40:41.000Z"
          }
        },
        {
          "id": "sp500",
          "label": "S&P 500",
          "name": "S&P 500",
          "symbol": "^GSPC",
          "type": "index",
          "exchange": "New York",
          "region": "United States",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EGSPC",
          "fallback": {
            "price": 7301.33,
            "previousClose": 7196.6,
            "change": 104.72999999999956,
            "changePct": 1.4552705444237495,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7317.13,
            "dayLow": 7181.06,
            "volume": 6803049000,
            "marketTime": "2026-12-18T21:40:32.000Z"
          }
        },
        {
          "id": "nasdaq",
          "label": "NASDAQ",
          "name": "Nasdaq Composite",
          "symbol": "^IXIC",
          "type": "index",
          "exchange": "New York",
          "region": "United States",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EIXIC",
          "fallback": {
            "price": 24888.18,
            "previousClose": 24420.2,
            "change": 467.97999999999956,
            "changePct": 1.9163643213405277,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24897.027,
            "dayLow": 24312.744,
            "volume": 12719463000,
            "marketTime": "2026-12-18T22:15:59.000Z"
          }
        },
        {
          "id": "russell",
          "label": "RUSSELL 2000",
          "name": "Russell 2000",
          "symbol": "^RUT",
          "type": "index",
          "exchange": "Chicago",
          "region": "United States",
          "sourceUrl": "https://finance.yahoo.com/quote/%5ERUT",
          "fallback": {
            "price": 2687.168,
            "previousClose": 2667.86,
            "change": 19.307999999999993,
            "changePct": 0.723726132555681,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2702.074,
            "dayLow": 2654.669,
            "volume": 0,
            "marketTime": "2026-12-18T21:32:01.000Z"
          }
        },
        {
          "id": "tsx",
          "label": "TSX",
          "name": "S&P/TSX Composite",
          "symbol": "^GSPTSE",
          "type": "index",
          "exchange": "Toronto",
          "region": "Canada",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EGSPTSE",
          "fallback": {
            "price": 34779.31,
            "previousClose": 34530.1,
            "change": 249.20999999999913,
            "changePct": 0.7217181531475413,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34945.42,
            "dayLow": 34446.75,
            "volume": 571249163,
            "marketTime": "2026-12-18T21:20:01.000Z"
          }
        },
        {
          "id": "bovespa",
          "label": "IBOVESPA",
          "name": "Bovespa Index",
          "symbol": "^BVSP",
          "type": "index",
          "exchange": "Sao Paulo",
          "region": "Brazil",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EBVSP",
          "fallback": {
            "price": 165061.4,
            "previousClose": 165026,
            "change": 35.39999999999418,
            "changePct": 0.021451165270923476,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-18T21:19:00.000Z"
          }
        },
        {
          "id": "mexico-ipc",
          "label": "IPC MEXICO",
          "name": "S&P/BMV IPC",
          "symbol": "^MXX",
          "type": "index",
          "exchange": "Mexico City",
          "region": "Mexico",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EMXX",
          "fallback": {
            "price": 69837.42,
            "previousClose": 68198.4,
            "change": 1639.020000000004,
            "changePct": 2.403311514639646,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69958.06,
            "dayLow": 68064.66,
            "volume": 604911782,
            "marketTime": "2026-12-18T21:26:02.000Z"
          }
        }
      ]
    },
    {
      "id": "europe",
      "label": "EUROPE",
      "items": [
        {
          "id": "ftse",
          "label": "FTSE 100",
          "name": "FTSE 100",
          "symbol": "^FTSE",
          "type": "index",
          "exchange": "London",
          "region": "United Kingdom",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EFTSE",
          "fallback": {
            "price": 10684.84,
            "previousClose": 10596.2,
            "change": 88.63999999999942,
            "changePct": 0.8365263018818011,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10712.59,
            "dayLow": 10588.37,
            "volume": 0,
            "marketTime": "2026-12-18T16:35:29.000Z"
          }
        },
        {
          "id": "dax",
          "label": "DAX",
          "name": "DAX Performance Index",
          "symbol": "^GDAXI",
          "type": "index",
          "exchange": "Frankfurt",
          "region": "Germany",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EGDAXI",
          "fallback": {
            "price": 25464.88,
            "previousClose": 25175.5,
            "change": 289.380000000001,
            "changePct": 1.1494508549979188,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25483.46,
            "dayLow": 25156.29,
            "volume": 0,
            "marketTime": "2026-12-18T17:00:00.000Z"
          }
        },
        {
          "id": "cac",
          "label": "CAC 40",
          "name": "CAC 40",
          "symbol": "^FCHI",
          "type": "index",
          "exchange": "Paris",
          "region": "France",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EFCHI",
          "fallback": {
            "price": 8154.31,
            "previousClose": 8074.45,
            "change": 79.86000000000058,
            "changePct": 0.9890456935147358,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-18T17:05:02.000Z"
          }
        },
        {
          "id": "eurostoxx",
          "label": "EURO STOXX 50",
          "name": "Euro Stoxx 50",
          "symbol": "^STOXX50E",
          "type": "index",
          "exchange": "Eurozone",
          "region": "Europe",
          "sourceUrl": "https://finance.yahoo.com/quote/%5ESTOXX50E",
          "fallback": {
            "price": 6120.59,
            "previousClose": 6051.28,
            "change": 69.3100000000004,
            "changePct": 1.1453775069076362,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-18T17:00:00.000Z"
          }
        }
      ]
    },
    {
      "id": "asia",
      "label": "ASIA PACIFIC",
      "items": [
        {
          "id": "nikkei",
          "label": "NIKKEI 225",
          "name": "Nikkei 225",
          "symbol": "^N225",
          "type": "index",
          "exchange": "Tokyo",
          "region": "Japan",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EN225",
          "fallback": {
            "price": 60990.34,
            "previousClose": 60482.35,
            "change": 507.98999999999796,
            "changePct": 0.8398979206330408,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61424.67,
            "dayLow": 60905.43,
            "volume": 0,
            "marketTime": "2026-12-21T00:59:20.000Z"
          }
        },
        {
          "id": "hang-seng",
          "label": "HANG SENG",
          "name": "Hang Seng Index",
          "symbol": "^HSI",
          "type": "index",
          "exchange": "Hong Kong",
          "region": "Hong Kong",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EHSI",
          "fallback": {
            "price": 22006.64,
            "previousClose": 21872.7,
            "change": 133.9399999999987,
            "changePct": 0.6123615282978265,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22194.42,
            "dayLow": 21929.93,
            "volume": 0,
            "marketTime": "2026-12-18T08:09:08.000Z"
          }
        },
        {
          "id": "shanghai",
          "label": "SHANGHAI",
          "name": "Shanghai Composite",
          "symbol": "000001.SS",
          "type": "index",
          "exchange": "Shanghai",
          "region": "China",
          "sourceUrl": "https://finance.yahoo.com/quote/000001.SS",
          "fallback": {
            "price": 3619.74,
            "previousClose": 3616.04,
            "change": 3.699999999999818,
            "changePct": 0.10232187697038247,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3641.237,
            "dayLow": 3603.734,
            "volume": 3646229336,
            "marketTime": "2026-12-18T07:00:24.000Z"
          }
        },
        {
          "id": "shenzhen",
          "label": "SHENZHEN",
          "name": "Shenzhen Component",
          "symbol": "399001.SZ",
          "type": "index",
          "exchange": "Shenzhen",
          "region": "China",
          "sourceUrl": "https://finance.yahoo.com/quote/399001.SZ",
          "fallback": {
            "price": 10722.548,
            "previousClose": 10813.2,
            "change": -90.65200000000004,
            "changePct": -0.8383457255946439,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10917.909,
            "dayLow": 10692.828,
            "volume": 1567154181,
            "marketTime": "2026-12-18T08:29:07.000Z"
          }
        },
        {
          "id": "kospi",
          "label": "KOSPI",
          "name": "KOSPI Composite",
          "symbol": "^KS11",
          "type": "index",
          "exchange": "Seoul",
          "region": "South Korea",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EKS11",
          "fallback": {
            "price": 5172.54,
            "previousClose": 5150.48,
            "change": 22.0600000000004,
            "changePct": 0.4283095944455741,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5220.3,
            "dayLow": 5169.95,
            "volume": 48615,
            "marketTime": "2026-12-21T00:54:20.000Z"
          }
        },
        {
          "id": "asx",
          "label": "ASX 200",
          "name": "S&P/ASX 200",
          "symbol": "^AXJO",
          "type": "index",
          "exchange": "Sydney",
          "region": "Australia",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EAXJO",
          "fallback": {
            "price": 8845.6,
            "previousClose": 8788.3,
            "change": 57.30000000000109,
            "changePct": 0.6520032315692579,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8868.4,
            "dayLow": 8788.3,
            "volume": 0,
            "marketTime": "2026-12-21T00:54:15.000Z"
          }
        },
        {
          "id": "nifty",
          "label": "NIFTY 50",
          "name": "Nifty 50",
          "symbol": "^NSEI",
          "type": "index",
          "exchange": "Mumbai",
          "region": "India",
          "sourceUrl": "https://finance.yahoo.com/quote/%5ENSEI",
          "fallback": {
            "price": 25728.55,
            "previousClose": 25666.7,
            "change": 61.849999999998545,
            "changePct": 0.24097371302114626,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25819.6,
            "dayLow": 25543.3,
            "volume": 0,
            "marketTime": "2026-12-18T10:11:20.000Z"
          }
        },
        {
          "id": "sensex",
          "label": "SENSEX",
          "name": "BSE Sensex",
          "symbol": "^BSESN",
          "type": "index",
          "exchange": "Mumbai",
          "region": "India",
          "sourceUrl": "https://finance.yahoo.com/quote/%5EBSESN",
          "fallback": {
            "price": 83654.4,
            "previousClose": 83537.3,
            "change": 117.09999999999127,
            "changePct": 0.14017690301217692,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83987.3,
            "dayLow": 83170.22,
            "volume": 0,
            "marketTime": "2026-12-18T10:12:21.000Z"
          }
        }
      ]
    },
    {
      "id": "metals",
      "label": "PRECIOUS / INDUSTRIAL METALS",
      "items": [
        {
          "id": "gold",
          "label": "GOLD",
          "name": "Gold Futures",
          "symbol": "GC=F",
          "type": "metal",
          "exchange": "COMEX",
          "region": "USD/oz",
          "sourceUrl": "https://finance.yahoo.com/quote/GC%3DF",
          "fallback": {
            "price": 3696,
            "previousClose": 3677.9,
            "change": 18.09999999999991,
            "changePct": 0.492128660376843,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3707.4,
            "dayLow": 3674.2,
            "volume": 7178,
            "marketTime": "2026-12-21T01:04:21.000Z"
          }
        },
        {
          "id": "silver",
          "label": "SILVER",
          "name": "Silver Futures",
          "symbol": "SI=F",
          "type": "metal",
          "exchange": "COMEX",
          "region": "USD/oz",
          "sourceUrl": "https://finance.yahoo.com/quote/SI%3DF",
          "fallback": {
            "price": 43.7,
            "previousClose": 43.139,
            "change": 0.5609999999999999,
            "changePct": 1.3004473909919096,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.825,
            "dayLow": 43.02,
            "volume": 2424,
            "marketTime": "2026-12-21T01:04:22.000Z"
          }
        },
        {
          "id": "platinum",
          "label": "PLATINUM",
          "name": "Platinum Futures",
          "symbol": "PL=F",
          "type": "metal",
          "exchange": "NYMEX",
          "region": "USD/oz",
          "sourceUrl": "https://finance.yahoo.com/quote/PL%3DF",
          "fallback": {
            "price": 1339.6,
            "previousClose": 1320.6,
            "change": 19,
            "changePct": 1.4387399666818113,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1344.6,
            "dayLow": 1320,
            "volume": 1630,
            "marketTime": "2026-12-21T01:04:22.000Z"
          }
        },
        {
          "id": "palladium",
          "label": "PALLADIUM",
          "name": "Palladium Futures",
          "symbol": "PA=F",
          "type": "metal",
          "exchange": "NYMEX",
          "region": "USD/oz",
          "sourceUrl": "https://finance.yahoo.com/quote/PA%3DF",
          "fallback": {
            "price": 941.5,
            "previousClose": 918.3,
            "change": 23.200000000000045,
            "changePct": 2.5264074921049815,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 947,
            "dayLow": 926.5,
            "volume": 510,
            "marketTime": "2026-12-21T01:04:06.000Z"
          }
        },
        {
          "id": "copper",
          "label": "COPPER",
          "name": "Copper Futures",
          "symbol": "HG=F",
          "type": "metal",
          "exchange": "COMEX",
          "region": "USD/lb",
          "sourceUrl": "https://finance.yahoo.com/quote/HG%3DF",
          "fallback": {
            "price": 5.517,
            "previousClose": 5.45,
            "change": 0.06700000000000017,
            "changePct": 1.2293577981651407,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.542,
            "dayLow": 5.462,
            "volume": 2889,
            "marketTime": "2026-12-21T01:04:19.000Z"
          }
        }
      ]
    },
    {
      "id": "crypto",
      "label": "CRYPTO",
      "items": [
        {
          "id": "btc",
          "label": "BTC",
          "name": "Bitcoin",
          "symbol": "BTC-USD",
          "type": "crypto",
          "exchange": "Crypto",
          "region": "USD",
          "sourceUrl": "https://finance.yahoo.com/quote/BTC-USD",
          "fallback": {
            "price": 45871.11,
            "previousClose": 46405.54,
            "change": -534.4300000000003,
            "changePct": -1.1516512899106448,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 46405.54,
            "dayLow": 45795.445,
            "volume": 16799942656,
            "marketTime": "2026-12-21T01:14:17.000Z"
          }
        },
        {
          "id": "eth",
          "label": "ETH",
          "name": "Ethereum",
          "symbol": "ETH-USD",
          "type": "crypto",
          "exchange": "Crypto",
          "region": "USD",
          "sourceUrl": "https://finance.yahoo.com/quote/ETH-USD",
          "fallback": {
            "price": 1516.22,
            "previousClose": 1540.2036,
            "change": -23.983600000000024,
            "changePct": -1.5571707532692447,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1540.6962,
            "dayLow": 1513.4845,
            "volume": 7192764416,
            "marketTime": "2026-12-21T01:14:19.000Z"
          }
        },
        {
          "id": "sol",
          "label": "SOL",
          "name": "Solana",
          "symbol": "SOL-USD",
          "type": "crypto",
          "exchange": "Crypto",
          "region": "USD",
          "sourceUrl": "https://finance.yahoo.com/quote/SOL-USD",
          "fallback": {
            "price": 58.71,
            "previousClose": 59.444466,
            "change": -0.7344659999999976,
            "changePct": -1.2355498323426737,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.444466,
            "dayLow": 58.679012,
            "volume": 1944357376,
            "marketTime": "2026-12-21T01:14:19.000Z"
          }
        },
        {
          "id": "xrp",
          "label": "XRP",
          "name": "XRP",
          "symbol": "XRP-USD",
          "type": "crypto",
          "exchange": "Crypto",
          "region": "USD",
          "sourceUrl": "https://finance.yahoo.com/quote/XRP-USD",
          "fallback": {
            "price": 0.7681,
            "previousClose": 0.7776027,
            "change": -0.009502699999999975,
            "changePct": -1.222050797920323,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7776027,
            "dayLow": 0.7683768,
            "volume": 1024923648,
            "marketTime": "2026-12-21T01:14:15.000Z"
          }
        },
        {
          "id": "bnb",
          "label": "BNB",
          "name": "BNB",
          "symbol": "BNB-USD",
          "type": "crypto",
          "exchange": "Crypto",
          "region": "USD",
          "sourceUrl": "https://finance.yahoo.com/quote/BNB-USD",
          "fallback": {
            "price": 446.92,
            "previousClose": 450.85037,
            "change": -3.930369999999982,
            "changePct": -0.8717681655667671,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 450.91248,
            "dayLow": 446.9378,
            "volume": 569216704,
            "marketTime": "2026-12-21T01:14:16.000Z"
          }
        }
      ]
    }
  ]
};
