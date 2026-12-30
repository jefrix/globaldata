window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-30T02:39:59.402Z",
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
            "price": 50455.94,
            "previousClose": 50481.92,
            "change": -25.979999999995925,
            "changePct": -0.05146396967467943,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50584.99,
            "dayLow": 50344.04,
            "volume": 328953370,
            "marketTime": "2026-12-29T21:37:02.000Z"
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
            "price": 7393.4,
            "previousClose": 7418.97,
            "change": -25.57000000000062,
            "changePct": -0.34465700764392654,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7418.03,
            "dayLow": 7376.74,
            "volume": 1845033000,
            "marketTime": "2026-12-29T21:36:57.000Z"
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
            "price": 24936.332,
            "previousClose": 25090.63,
            "change": -154.2980000000025,
            "changePct": -0.6149626374467381,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25114.648,
            "dayLow": 24882.174,
            "volume": 6649702000,
            "marketTime": "2026-12-29T22:15:59.000Z"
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
            "price": 2686.3296,
            "previousClose": 2692.1924,
            "change": -5.862799999999879,
            "changePct": -0.21777046841079706,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2697.4438,
            "dayLow": 2678.425,
            "volume": 0,
            "marketTime": "2026-12-29T21:30:06.000Z"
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
            "price": 35533.16,
            "previousClose": 35460.25,
            "change": 72.91000000000349,
            "changePct": 0.20561050754014282,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35533.16,
            "dayLow": 35333.32,
            "volume": 249872458,
            "marketTime": "2026-12-29T21:20:01.000Z"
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
            "price": 168224.94,
            "previousClose": 166996.88,
            "change": 1228.0599999999977,
            "changePct": 0.7353790082784766,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-29T21:18:00.000Z"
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
            "price": 70801.2,
            "previousClose": 71043.25,
            "change": -242.0500000000029,
            "changePct": -0.34070794903105206,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71338.96,
            "dayLow": 70741.29,
            "volume": 61918072,
            "marketTime": "2026-12-29T21:26:01.000Z"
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
            "price": 10945.47,
            "previousClose": 10938,
            "change": 7.469999999999345,
            "changePct": 0.0682940208447554,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10975.62,
            "dayLow": 10923.03,
            "volume": 0,
            "marketTime": "2026-12-29T16:35:29.000Z"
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
            "price": 26493.64,
            "previousClose": 26454.58,
            "change": 39.05999999999767,
            "changePct": 0.14764929172943841,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26545.62,
            "dayLow": 26434.7,
            "volume": 0,
            "marketTime": "2026-12-29T17:00:00.000Z"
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
            "price": 8396.09,
            "previousClose": 8401.16,
            "change": -5.069999999999709,
            "changePct": -0.06034880897399537,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-29T17:05:02.000Z"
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
            "price": 6296.88,
            "previousClose": 6290.64,
            "change": 6.239999999999782,
            "changePct": 0.09919499446796799,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-29T17:00:00.000Z"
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
            "price": 60943.65,
            "previousClose": 60755.81,
            "change": 187.84000000000378,
            "changePct": 0.3091720775346486,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61155.06,
            "dayLow": 60507.19,
            "volume": 0,
            "marketTime": "2026-12-30T02:24:50.000Z"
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
            "price": 22667.66,
            "previousClose": 22496.09,
            "change": 171.5699999999997,
            "changePct": 0.7626658677130101,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22683.69,
            "dayLow": 22421.68,
            "volume": 0,
            "marketTime": "2026-12-30T02:24:56.000Z"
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
            "price": 3561.299,
            "previousClose": 3562.5017,
            "change": -1.2026999999998225,
            "changePct": -0.03375998388996762,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3573.6917,
            "dayLow": 3552.049,
            "volume": 2644037216,
            "marketTime": "2026-12-30T02:24:55.000Z"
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
            "price": 10263.323,
            "previousClose": 10317.806,
            "change": -54.483000000000175,
            "changePct": -0.5280483079445395,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10339.715,
            "dayLow": 10226.241,
            "volume": 2463788097,
            "marketTime": "2026-12-30T02:24:58.000Z"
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
            "price": 5151.25,
            "previousClose": 5238.44,
            "change": -87.1899999999996,
            "changePct": -1.6644268140896832,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5184.06,
            "dayLow": 5142.25,
            "volume": 73687,
            "marketTime": "2026-12-30T02:19:50.000Z"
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
            "price": 9066.7,
            "previousClose": 9078,
            "change": -11.299999999999272,
            "changePct": -0.12447675699492479,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9085.8,
            "dayLow": 9038.7,
            "volume": 0,
            "marketTime": "2026-12-30T02:19:44.000Z"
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
            "price": 25274.85,
            "previousClose": 25390.65,
            "change": -115.80000000000291,
            "changePct": -0.4560733970969743,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25428.95,
            "dayLow": 25141.8,
            "volume": 0,
            "marketTime": "2026-12-29T10:11:17.000Z"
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
            "price": 81906.22,
            "previousClose": 82519.08,
            "change": -612.8600000000006,
            "changePct": -0.742688842386513,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82747.95,
            "dayLow": 81795.52,
            "volume": null,
            "marketTime": "2026-12-29T10:12:22.000Z"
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
            "price": 3563,
            "previousClose": 3564.2,
            "change": -1.199999999999818,
            "changePct": -0.033668144324106905,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3567.3,
            "dayLow": 3541.3,
            "volume": 10460,
            "marketTime": "2026-12-30T02:29:43.000Z"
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
            "price": 41.43,
            "previousClose": 41.472,
            "change": -0.04200000000000159,
            "changePct": -0.10127314814815198,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 41.54,
            "dayLow": 41.065,
            "volume": 2573,
            "marketTime": "2026-12-30T02:29:44.000Z"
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
            "price": 1387.7,
            "previousClose": 1388.6,
            "change": -0.8999999999998636,
            "changePct": -0.06481348120408063,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1388.7,
            "dayLow": 1372.3,
            "volume": 2530,
            "marketTime": "2026-12-30T02:29:40.000Z"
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
            "price": 914.5,
            "previousClose": 922.9,
            "change": -8.399999999999977,
            "changePct": -0.910174450102934,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 921.5,
            "dayLow": 908,
            "volume": 567,
            "marketTime": "2026-12-30T02:26:21.000Z"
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
            "previousClose": 5.4355,
            "change": 0.03049999999999997,
            "changePct": 0.5611259313770577,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.468,
            "dayLow": 5.4115,
            "volume": 3326,
            "marketTime": "2026-12-30T02:29:55.000Z"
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
            "price": 48009.2,
            "previousClose": 48033.723,
            "change": -24.523000000001048,
            "changePct": -0.05105371490775564,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 48373.617,
            "dayLow": 47949.438,
            "volume": 18342338560,
            "marketTime": "2026-12-30T02:39:56.000Z"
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
            "price": 1538.56,
            "previousClose": 1536.2722,
            "change": 2.2877999999998337,
            "changePct": 0.14891892205039142,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1547.2838,
            "dayLow": 1532.769,
            "volume": 6544417792,
            "marketTime": "2026-12-30T02:39:57.000Z"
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
            "price": 59.19,
            "previousClose": 59.27845,
            "change": -0.0884500000000017,
            "changePct": -0.14921105393275583,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.57591,
            "dayLow": 59.21645,
            "volume": 1217468544,
            "marketTime": "2026-12-30T02:39:55.000Z"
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
            "price": 0.7486,
            "previousClose": 0.7494726,
            "change": -0.0008726000000000012,
            "changePct": -0.1164285392154431,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7518247,
            "dayLow": 0.7481756,
            "volume": 990034112,
            "marketTime": "2026-12-30T02:39:54.000Z"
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
            "price": 454.83,
            "previousClose": 456.48083,
            "change": -1.6508300000000418,
            "changePct": -0.36164278793482774,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 457.5221,
            "dayLow": 455.07208,
            "volume": 554059136,
            "marketTime": "2026-12-30T02:39:46.000Z"
          }
        }
      ]
    }
  ]
};
