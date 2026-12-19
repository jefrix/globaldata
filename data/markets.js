window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-19T01:15:02.448Z",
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
            "previousClose": 48973.79,
            "change": 600.8399999999965,
            "changePct": 1.2268603267176106,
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
            "previousClose": 24420.176,
            "change": 468.0040000000008,
            "changePct": 1.9164644841216578,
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
            "price": 2687.1677,
            "previousClose": 2667.8628,
            "change": 19.30490000000009,
            "changePct": 0.7236091751045102,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2702.0737,
            "dayLow": 2654.6687,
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
            "previousClose": 34530.09,
            "change": 249.22000000000116,
            "changePct": 0.7217473224077933,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34945.42,
            "dayLow": 34446.75,
            "volume": 571249163,
            "marketTime": "2026-12-18T21:20:00.000Z"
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
            "previousClose": 165026.19,
            "change": 35.20999999999185,
            "changePct": 0.02133600733313412,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165255.08,
            "dayLow": 163721.62,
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
            "previousClose": 68198.43,
            "change": 1638.9900000000052,
            "changePct": 2.4032664681577063,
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
            "previousClose": 10596.25,
            "change": 88.59000000000015,
            "changePct": 0.8360504895599872,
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
            "previousClose": 25175.51,
            "change": 289.3700000000026,
            "changePct": 1.1494106772812254,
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
            "dayHigh": 8168.9,
            "dayLow": 8057.04,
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
            "dayHigh": 6126.81,
            "dayLow": 6037.41,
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
            "price": 60482.35,
            "previousClose": 59765.96,
            "change": 716.3899999999994,
            "changePct": 1.1986589021576821,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60915.44,
            "dayLow": 60168.13,
            "volume": 0,
            "marketTime": "2026-12-18T06:45:03.000Z"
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
            "previousClose": 21956.8,
            "change": 49.840000000000146,
            "changePct": 0.22699118268600227,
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
            "previousClose": 3622.14,
            "change": -2.400000000000091,
            "changePct": -0.06625917275423068,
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
            "previousClose": 10806.2,
            "change": -83.65200000000004,
            "changePct": -0.7741111584090619,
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
            "price": 5150.48,
            "previousClose": 5153.66,
            "change": -3.180000000000291,
            "changePct": -0.06170372123889219,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5236.44,
            "dayLow": 5113.76,
            "volume": 227718,
            "marketTime": "2026-12-18T11:05:40.000Z"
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
            "price": 8788.3,
            "previousClose": 8724.4,
            "change": 63.899999999999636,
            "changePct": 0.7324285910778924,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8799.1,
            "dayLow": 8724.4,
            "volume": 0,
            "marketTime": "2026-12-18T06:00:45.000Z"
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
            "price": 83912.12,
            "previousClose": 83537.3,
            "change": 374.81999999999243,
            "changePct": 0.4486857966441248,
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
            "price": 3675.1,
            "previousClose": 3734.6,
            "change": -59.5,
            "changePct": -1.5932094467948374,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3731.8,
            "dayLow": 3644.2,
            "volume": 102032,
            "marketTime": "2026-12-18T21:59:56.000Z"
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
            "price": 43.105,
            "previousClose": 43.722,
            "change": -0.6170000000000044,
            "changePct": -1.4111888751658304,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.655,
            "dayLow": 42.325,
            "volume": 31263,
            "marketTime": "2026-12-18T21:59:56.000Z"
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
            "price": 1321.1,
            "previousClose": 1319.3,
            "change": 1.7999999999999545,
            "changePct": 0.13643598878192637,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1323.1,
            "dayLow": 1291.7,
            "volume": 27236,
            "marketTime": "2026-12-18T21:59:35.000Z"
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
            "price": 924.5,
            "previousClose": 923.5,
            "change": 1,
            "changePct": 0.10828370330265295,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 925,
            "dayLow": 900,
            "volume": 4709,
            "marketTime": "2026-12-18T21:57:20.000Z"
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
            "price": 5.466,
            "previousClose": 5.481,
            "change": -0.01499999999999968,
            "changePct": -0.2736726874657851,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.509,
            "dayLow": 5.426,
            "volume": 28346,
            "marketTime": "2026-12-18T21:59:45.000Z"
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
            "price": 46270.62,
            "previousClose": 45702.73,
            "change": 567.8899999999994,
            "changePct": 1.242573474276043,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 46268.97,
            "dayLow": 45702.73,
            "volume": 26190467072,
            "marketTime": "2026-12-19T01:14:57.000Z"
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
            "price": 1545.72,
            "previousClose": 1514.8109,
            "change": 30.90910000000008,
            "changePct": 2.040459307495086,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1555.6272,
            "dayLow": 1514.8109,
            "volume": 11938807808,
            "marketTime": "2026-12-19T01:14:57.000Z"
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
            "price": 59.01,
            "previousClose": 57.69354,
            "change": 1.3164599999999993,
            "changePct": 2.281815260426036,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.25682,
            "dayLow": 57.69354,
            "volume": 3070319104,
            "marketTime": "2026-12-19T01:14:56.000Z"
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
            "price": 0.7793,
            "previousClose": 0.769992,
            "change": 0.009307999999999983,
            "changePct": 1.208843728246525,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.779939,
            "dayLow": 0.769992,
            "volume": 1760929664,
            "marketTime": "2026-12-19T01:14:59.000Z"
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
            "price": 447.35,
            "previousClose": 442.86603,
            "change": 4.483969999999999,
            "changePct": 1.012489036470013,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 448.11496,
            "dayLow": 442.86603,
            "volume": 759510464,
            "marketTime": "2026-12-19T01:14:48.000Z"
          }
        }
      ]
    }
  ]
};
