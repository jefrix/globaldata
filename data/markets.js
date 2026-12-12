window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-12T02:26:29.540Z",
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
            "price": 48993.88,
            "previousClose": 49148.59,
            "change": -154.70999999999913,
            "changePct": -0.3147801391657404,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49501.76,
            "dayLow": 48968.95,
            "volume": 606975879,
            "marketTime": "2026-12-11T21:40:00.000Z"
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
            "price": 7066.17,
            "previousClose": 7046.57,
            "change": 19.600000000000364,
            "changePct": 0.2781495110387091,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7124.74,
            "dayLow": 7029.13,
            "volume": 3638493000,
            "marketTime": "2026-12-11T21:39:52.000Z"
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
            "price": 23587.96,
            "previousClose": 23334.34,
            "change": 253.61999999999898,
            "changePct": 1.0868959653454908,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23717.385,
            "dayLow": 23278.072,
            "volume": 9732739000,
            "marketTime": "2026-12-11T22:15:59.000Z"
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
            "price": 2646.159,
            "previousClose": 2653.026,
            "change": -6.866999999999734,
            "changePct": -0.25883651347554587,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2673.525,
            "dayLow": 2636.402,
            "volume": 0,
            "marketTime": "2026-12-11T21:30:07.000Z"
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
            "price": 34711.97,
            "previousClose": 34845.65,
            "change": -133.6800000000003,
            "changePct": -0.38363468610859686,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34901.58,
            "dayLow": 34512.26,
            "volume": 294783467,
            "marketTime": "2026-12-11T21:20:01.000Z"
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
            "price": 165174.38,
            "previousClose": 165566.44,
            "change": -392.0599999999977,
            "changePct": -0.236799196745426,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 166708.98,
            "dayLow": 164996.3,
            "volume": 0,
            "marketTime": "2026-12-11T21:21:00.000Z"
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
            "price": 69131.93,
            "previousClose": 69502.22,
            "change": -370.29000000000815,
            "changePct": -0.5327743487905972,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69709.9,
            "dayLow": 69063.72,
            "volume": 144876347,
            "marketTime": "2026-12-11T21:26:02.000Z"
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
            "price": 10790.92,
            "previousClose": 10877.32,
            "change": -86.39999999999964,
            "changePct": -0.7943133051155951,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10877.42,
            "dayLow": 10665.62,
            "volume": 0,
            "marketTime": "2026-12-11T16:35:30.000Z"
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
            "price": 25315.6,
            "previousClose": 25605.05,
            "change": -289.4500000000007,
            "changePct": -1.1304410653367236,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25317.92,
            "dayLow": 24890.77,
            "volume": 0,
            "marketTime": "2026-12-11T17:00:00.000Z"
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
            "price": 8230.29,
            "previousClose": 8260.81,
            "change": -30.519999999998618,
            "changePct": -0.3694552955460617,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8230.29,
            "dayLow": 8086.3,
            "volume": 0,
            "marketTime": "2026-12-11T17:05:02.000Z"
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
            "price": 6075.43,
            "previousClose": 6120.96,
            "change": -45.529999999999745,
            "changePct": -0.7438375679631911,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6076.77,
            "dayLow": 5956.32,
            "volume": null,
            "marketTime": "2026-12-11T17:00:00.000Z"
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
            "price": 57564.61,
            "previousClose": 59814.04,
            "change": -2249.4300000000003,
            "changePct": -3.760705680472344,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58869.91,
            "dayLow": 57559.83,
            "volume": 0,
            "marketTime": "2026-12-11T06:45:03.000Z"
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
            "price": 22227.41,
            "previousClose": 22424.43,
            "change": -197.02000000000044,
            "changePct": -0.8785953533713028,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22278.24,
            "dayLow": 21892.99,
            "volume": 0,
            "marketTime": "2026-12-11T08:08:58.000Z"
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
            "price": 3629.098,
            "previousClose": 3652.7078,
            "change": -23.609800000000178,
            "changePct": -0.6463643218327011,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3634.0154,
            "dayLow": 3604.432,
            "volume": 5778552,
            "marketTime": "2026-12-11T07:00:29.000Z"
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
            "price": 10684.357,
            "previousClose": 10795.1,
            "change": -110.7430000000004,
            "changePct": -1.0258635862567311,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10741.985,
            "dayLow": 10530.456,
            "volume": 3450678006,
            "marketTime": "2026-12-11T08:29:13.000Z"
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
            "price": 5064.32,
            "previousClose": 5351.09,
            "change": -286.77000000000044,
            "changePct": -5.359095062875049,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5192.66,
            "dayLow": 5064.08,
            "volume": 213598,
            "marketTime": "2026-12-11T11:05:40.000Z"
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
            "price": 8874.8,
            "previousClose": 9096.5,
            "change": -221.70000000000073,
            "changePct": -2.437201121310402,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9096.5,
            "dayLow": 8874.1,
            "volume": 0,
            "marketTime": "2026-12-11T06:10:44.000Z"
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
            "price": 25921.8,
            "previousClose": 25963.3,
            "change": -41.5,
            "changePct": -0.1598410063435696,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25953.9,
            "dayLow": 25549.9,
            "volume": 0,
            "marketTime": "2026-12-11T10:11:01.000Z"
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
            "price": 84623.56,
            "previousClose": 84512.5,
            "change": 111.05999999999767,
            "changePct": 0.13141251294186976,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84708.39,
            "dayLow": 83317.45,
            "volume": null,
            "marketTime": "2026-12-11T10:12:25.000Z"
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
            "price": 3753.4,
            "previousClose": 3745.8,
            "change": 7.599999999999909,
            "changePct": 0.2028939078434489,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3763.1,
            "dayLow": 3662.3,
            "volume": 123580,
            "marketTime": "2026-12-11T21:59:55.000Z"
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
            "price": 43.885,
            "previousClose": 44.323,
            "change": -0.4380000000000024,
            "changePct": -0.988200257202812,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 44.545,
            "dayLow": 42.505,
            "volume": 50317,
            "marketTime": "2026-12-11T21:59:59.000Z"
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
            "price": 1290.3,
            "previousClose": 1302.7,
            "change": -12.400000000000091,
            "changePct": -0.9518691947493737,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1309.1,
            "dayLow": 1256.5,
            "volume": 22211,
            "marketTime": "2026-12-11T21:59:53.000Z"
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
            "price": 912,
            "previousClose": 911,
            "change": 1,
            "changePct": 0.10976948408342481,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 927.5,
            "dayLow": 867.5,
            "volume": 6881,
            "marketTime": "2026-12-11T21:59:33.000Z"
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
            "price": 5.489,
            "previousClose": 5.552,
            "change": -0.06299999999999972,
            "changePct": -1.1347262247838568,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.564,
            "dayLow": 5.423,
            "volume": 38938,
            "marketTime": "2026-12-11T21:59:58.000Z"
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
            "price": 47376.76,
            "previousClose": 46934.47,
            "change": 442.2900000000009,
            "changePct": 0.9423564386686392,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47541.18,
            "dayLow": 46934.47,
            "volume": 25250691072,
            "marketTime": "2026-12-12T02:26:23.000Z"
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
            "price": 1454.63,
            "previousClose": 1448.7328,
            "change": 5.897200000000112,
            "changePct": 0.4070591899348252,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1458.9388,
            "dayLow": 1448.7328,
            "volume": 7941972992,
            "marketTime": "2026-12-12T02:26:25.000Z"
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
            "price": 57.43,
            "previousClose": 57.271847,
            "change": 0.15815299999999866,
            "changePct": 0.27614440302579846,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 57.715252,
            "dayLow": 57.271847,
            "volume": 2996865536,
            "marketTime": "2026-12-12T02:26:23.000Z"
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
            "price": 0.776,
            "previousClose": 0.7747245,
            "change": 0.001275499999999985,
            "changePct": 0.16463917173136836,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7790545,
            "dayLow": 0.773929,
            "volume": 1290224256,
            "marketTime": "2026-12-12T02:26:23.000Z"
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
            "price": 446.62,
            "previousClose": 445.41867,
            "change": 1.2013299999999845,
            "changePct": 0.2697080479361102,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 448.66708,
            "dayLow": 445.41867,
            "volume": 854201024,
            "marketTime": "2026-12-12T02:26:13.000Z"
          }
        }
      ]
    }
  ]
};
