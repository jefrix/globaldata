window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-17T20:33:10.483Z",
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
            "price": 48929.63,
            "previousClose": 47916.42,
            "change": 1013.2099999999991,
            "changePct": 2.1145361026554137,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48953.47,
            "dayLow": 48154.67,
            "volume": 542265692,
            "marketTime": "2026-12-17T20:33:09.000Z"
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
            "price": 7189.68,
            "previousClose": 6974.08,
            "change": 215.60000000000036,
            "changePct": 3.091447187299262,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7194.56,
            "dayLow": 7055.47,
            "volume": 2347127000,
            "marketTime": "2026-12-17T20:33:09.000Z"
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
            "price": 24400.55,
            "previousClose": 23448.498,
            "change": 952.0519999999997,
            "changePct": 4.0601833004399674,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24424.086,
            "dayLow": 23860.512,
            "volume": 6311705000,
            "marketTime": "2026-12-17T20:33:06.000Z"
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
            "price": 2667.736,
            "previousClose": 2606.771,
            "change": 60.96499999999969,
            "changePct": 2.3387171331889025,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2667.955,
            "dayLow": 2620.109,
            "volume": 0,
            "marketTime": "2026-12-17T20:18:05.000Z"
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
            "price": 34623.93,
            "previousClose": 34241.1,
            "change": 382.83000000000175,
            "changePct": 1.1180423526113406,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34646.54,
            "dayLow": 34243.42,
            "volume": 145455024,
            "marketTime": "2026-12-17T20:33:01.000Z"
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
            "price": 165385.92,
            "previousClose": 163610,
            "change": 1775.9200000000128,
            "changePct": 1.0854593240022081,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165829.3,
            "dayLow": 163644.16,
            "volume": 0,
            "marketTime": "2026-12-17T20:18:01.000Z"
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
            "price": 68146.61,
            "previousClose": 67429,
            "change": 717.6100000000006,
            "changePct": 1.0642453543727484,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68243.59,
            "dayLow": 67248.17,
            "volume": 72189677,
            "marketTime": "2026-12-17T20:13:09.000Z"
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
            "price": 10596.25,
            "previousClose": 10496.61,
            "change": 99.63999999999942,
            "changePct": 0.9492588559544407,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10600.75,
            "dayLow": 10494.16,
            "volume": 0,
            "marketTime": "2026-12-17T16:35:29.000Z"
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
            "price": 25175.51,
            "previousClose": 24823.37,
            "change": 352.1399999999994,
            "changePct": 1.4185825695705274,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25196.85,
            "dayLow": 25003.9,
            "volume": 0,
            "marketTime": "2026-12-17T17:00:00.000Z"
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
            "price": 8074.45,
            "previousClose": 8012.95,
            "change": 61.5,
            "changePct": 0.7675075970772313,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8082.47,
            "dayLow": 8028.07,
            "volume": 0,
            "marketTime": "2026-12-17T17:05:02.000Z"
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
            "price": 6051.28,
            "previousClose": 5948.72,
            "change": 102.55999999999949,
            "changePct": 1.724068371010898,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6053.98,
            "dayLow": 5981.62,
            "volume": 0,
            "marketTime": "2026-12-17T17:00:00.000Z"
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
            "price": 59765.96,
            "previousClose": 58033.11,
            "change": 1732.8499999999985,
            "changePct": 2.985967838015227,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 59765.96,
            "dayLow": 58485.15,
            "volume": 0,
            "marketTime": "2026-12-17T06:45:03.000Z"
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
            "price": 21872.67,
            "previousClose": 22332.4,
            "change": -459.7300000000032,
            "changePct": -2.058578567462535,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 21928.18,
            "dayLow": 21757.25,
            "volume": 0,
            "marketTime": "2026-12-17T08:09:34.000Z"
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
            "price": 3616.042,
            "previousClose": 3632.58,
            "change": -16.53800000000001,
            "changePct": -0.4552687070897272,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3633.414,
            "dayLow": 3612.021,
            "volume": 381995936,
            "marketTime": "2026-12-17T07:00:24.000Z"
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
            "price": 10813.229,
            "previousClose": 10748.9,
            "change": 64.32899999999972,
            "changePct": 0.5984705411716522,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10930.454,
            "dayLow": 10800.969,
            "volume": 1015328666,
            "marketTime": "2026-12-17T08:29:01.000Z"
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
            "price": 5153.66,
            "previousClose": 5039.69,
            "change": 113.97000000000025,
            "changePct": 2.261448620847716,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-17T11:05:40.000Z"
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
            "price": 8724.4,
            "previousClose": 8865.7,
            "change": -141.3000000000011,
            "changePct": -1.5937827808295013,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8782.1,
            "dayLow": 8721.8,
            "volume": 0,
            "marketTime": "2026-12-17T06:07:14.000Z"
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
            "price": 25660.25,
            "previousClose": 25931.5,
            "change": -271.25,
            "changePct": -1.0460251046025104,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25679.65,
            "dayLow": 25455.9,
            "volume": 0,
            "marketTime": "2026-12-17T10:11:07.000Z"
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
            "price": 83527.41,
            "previousClose": 84602.5,
            "change": -1075.0899999999965,
            "changePct": -1.2707544103306598,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83669.79,
            "dayLow": 82946.72,
            "volume": 0,
            "marketTime": "2026-12-17T10:12:20.000Z"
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
            "price": 3726.9,
            "previousClose": 3638.8,
            "change": 88.09999999999991,
            "changePct": 2.4211278443442867,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3739.1,
            "dayLow": 3671,
            "volume": 105400,
            "marketTime": "2026-12-17T20:23:07.000Z"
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
            "price": 43.82,
            "previousClose": 41.768,
            "change": 2.0519999999999996,
            "changePct": 4.912851944072016,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 44.035,
            "dayLow": 42.485,
            "volume": 39792,
            "marketTime": "2026-12-17T20:23:02.000Z"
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
            "price": 1316.8,
            "previousClose": 1258.3,
            "change": 58.5,
            "changePct": 4.649129778272272,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1327,
            "dayLow": 1273,
            "volume": 28686,
            "marketTime": "2026-12-17T20:22:47.000Z"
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
            "price": 923.5,
            "previousClose": 866.1,
            "change": 57.39999999999998,
            "changePct": 6.627410229765614,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 923.5,
            "dayLow": 876,
            "volume": 6390,
            "marketTime": "2026-12-17T20:21:15.000Z"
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
            "price": 5.49,
            "previousClose": 5.293,
            "change": 0.19700000000000006,
            "changePct": 3.721896844889478,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.497,
            "dayLow": 5.332,
            "volume": 36424,
            "marketTime": "2026-12-17T20:22:56.000Z"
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
            "price": 46052.41,
            "previousClose": 43981.74,
            "change": 2070.6700000000055,
            "changePct": 4.70802201095274,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 46411.395,
            "dayLow": 43844.637,
            "volume": 27970136064,
            "marketTime": "2026-12-17T20:33:07.000Z"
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
            "price": 1489.06,
            "previousClose": 1358.6888,
            "change": 130.37120000000004,
            "changePct": 9.59536871136349,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1499.8356,
            "dayLow": 1354.8904,
            "volume": 12604975104,
            "marketTime": "2026-12-17T20:33:05.000Z"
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
            "price": 57.88,
            "previousClose": 54.154156,
            "change": 3.725844000000002,
            "changePct": 6.880070294143264,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 58.422493,
            "dayLow": 54.043915,
            "volume": 2145667968,
            "marketTime": "2026-12-17T20:33:05.000Z"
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
            "price": 0.7855,
            "previousClose": 0.7330874,
            "change": 0.05241260000000003,
            "changePct": 7.149570433211652,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7869439,
            "dayLow": 0.7296504,
            "volume": 1573453312,
            "marketTime": "2026-12-17T20:33:05.000Z"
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
            "price": 446.87,
            "previousClose": 429.83954,
            "change": 17.030460000000005,
            "changePct": 3.962050582875648,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 446.63663,
            "dayLow": 428.79636,
            "volume": 830245760,
            "marketTime": "2026-12-17T20:32:29.000Z"
          }
        }
      ]
    }
  ]
};
