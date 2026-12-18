window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-18T20:30:03.388Z",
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
            "price": 49642.55,
            "previousClose": 48973.79,
            "change": 668.760000000002,
            "changePct": 1.3655467547028768,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49850.11,
            "dayLow": 49019.63,
            "volume": 530753771,
            "marketTime": "2026-12-18T20:30:01.000Z"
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
            "price": 7298.94,
            "previousClose": 7196.6,
            "change": 102.33999999999924,
            "changePct": 1.422060417419326,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7317.13,
            "dayLow": 7181.06,
            "volume": 2412902000,
            "marketTime": "2026-12-18T20:29:56.000Z"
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
            "price": 24820.057,
            "previousClose": 24420.176,
            "change": 399.8810000000012,
            "changePct": 1.6375025306942965,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24844.986,
            "dayLow": 24312.744,
            "volume": 6290170000,
            "marketTime": "2026-12-18T20:29:50.000Z"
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
            "price": 2689.7422,
            "previousClose": 2667.8628,
            "change": 21.87940000000026,
            "changePct": 0.8201096398210681,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2702.0737,
            "dayLow": 2654.6687,
            "volume": 0,
            "marketTime": "2026-12-18T20:15:00.000Z"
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
            "price": 34924.11,
            "previousClose": 34530.09,
            "change": 394.0200000000041,
            "changePct": 1.1410917260858693,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34934.35,
            "dayLow": 34446.75,
            "volume": 193090574,
            "marketTime": "2026-12-18T20:30:01.000Z"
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
            "price": 164994.55,
            "previousClose": 165026.19,
            "change": -31.64000000001397,
            "changePct": -0.01917271434310758,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165255.08,
            "dayLow": 163721.62,
            "volume": 0,
            "marketTime": "2026-12-18T20:15:01.000Z"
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
            "price": 69685.18,
            "previousClose": 68198.43,
            "change": 1486.75,
            "changePct": 2.180035522811889,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69867.56,
            "dayLow": 68064.66,
            "volume": 99456481,
            "marketTime": "2026-12-18T20:10:00.000Z"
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
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6126.81,
            "dayLow": 6037.41,
            "volume": null,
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
            "previousClose": 8721.8,
            "change": 66.5,
            "changePct": 0.7624572909261851,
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
            "volume": null,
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
            "price": 3673,
            "previousClose": 3734.6,
            "change": -61.59999999999991,
            "changePct": -1.6494403684464174,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3731.8,
            "dayLow": 3644.3,
            "volume": 98013,
            "marketTime": "2026-12-18T20:19:49.000Z"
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
            "price": 43.06,
            "previousClose": 43.722,
            "change": -0.661999999999999,
            "changePct": -1.5141118887516558,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.655,
            "dayLow": 42.325,
            "volume": 30048,
            "marketTime": "2026-12-18T20:19:43.000Z"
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
            "price": 1321,
            "previousClose": 1319.3,
            "change": 1.7000000000000455,
            "changePct": 0.12885621162738162,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1323.1,
            "dayLow": 1291.7,
            "volume": 26662,
            "marketTime": "2026-12-18T20:19:11.000Z"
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
            "price": 918.5,
            "previousClose": 923.5,
            "change": -5,
            "changePct": -0.5414185165132648,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 923,
            "dayLow": 900,
            "volume": 4536,
            "marketTime": "2026-12-18T20:13:06.000Z"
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
            "price": 5.463,
            "previousClose": 5.481,
            "change": -0.017999999999999794,
            "changePct": -0.32840722495894537,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.509,
            "dayLow": 5.426,
            "volume": 27287,
            "marketTime": "2026-12-18T20:20:00.000Z"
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
            "price": 45636.6,
            "previousClose": 44769.47,
            "change": 867.1299999999974,
            "changePct": 1.9368779661675632,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45884.19,
            "dayLow": 43881.867,
            "volume": 25938642944,
            "marketTime": "2026-12-18T20:30:00.000Z"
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
            "price": 1498.79,
            "previousClose": 1435.1484,
            "change": 63.641599999999926,
            "changePct": 4.434496112039697,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1506.2456,
            "dayLow": 1415.6372,
            "volume": 11304608768,
            "marketTime": "2026-12-18T20:29:56.000Z"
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
            "price": 57.46,
            "previousClose": 55.9912,
            "change": 1.4688000000000017,
            "changePct": 2.6232693709011445,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 57.9772,
            "dayLow": 54.6619,
            "volume": 2791570944,
            "marketTime": "2026-12-18T20:29:57.000Z"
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
            "price": 0.771,
            "previousClose": 0.7610628,
            "change": 0.00993719999999998,
            "changePct": 1.305700396866064,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7728314,
            "dayLow": 0.7489175,
            "volume": 1746110976,
            "marketTime": "2026-12-18T20:29:56.000Z"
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
            "price": 443.36,
            "previousClose": 434.7941,
            "change": 8.5659,
            "changePct": 1.9701049301266964,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 444.4653,
            "dayLow": 428.6068,
            "volume": 734949888,
            "marketTime": "2026-12-18T20:29:38.000Z"
          }
        }
      ]
    }
  ]
};
