window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-18T01:28:51.887Z",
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
            "price": 48973.79,
            "previousClose": 47916.42,
            "change": 1057.3700000000026,
            "changePct": 2.2066965770815155,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48985.3,
            "dayLow": 48154.67,
            "volume": 806326016,
            "marketTime": "2026-12-17T22:04:58.000Z"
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
            "price": 7196.6,
            "previousClose": 6974.08,
            "change": 222.52000000000044,
            "changePct": 3.190671744516846,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7198.5,
            "dayLow": 7055.47,
            "volume": 3752076000,
            "marketTime": "2026-12-17T22:04:54.000Z"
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
            "price": 24420.176,
            "previousClose": 23448.498,
            "change": 971.6779999999999,
            "changePct": 4.143881625168485,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24424.713,
            "dayLow": 23860.512,
            "volume": 8404252000,
            "marketTime": "2026-12-17T22:15:59.000Z"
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
            "price": 2667.863,
            "previousClose": 2606.771,
            "change": 61.09199999999964,
            "changePct": 2.343589060949337,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2668.926,
            "dayLow": 2620.109,
            "volume": 0,
            "marketTime": "2026-12-17T21:30:07.000Z"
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
            "price": 34530.09,
            "previousClose": 34241.1,
            "change": 288.98999999999796,
            "changePct": 0.843985736439536,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34646.54,
            "dayLow": 34243.42,
            "volume": 273887932,
            "marketTime": "2026-12-17T21:20:01.000Z"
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
            "price": 165026.19,
            "previousClose": 163610,
            "change": 1416.1900000000023,
            "changePct": 0.8655889004339602,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165829.3,
            "dayLow": 163644.16,
            "volume": 0,
            "marketTime": "2026-12-17T21:16:00.000Z"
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
            "price": 68198.43,
            "previousClose": 67429,
            "change": 769.429999999993,
            "changePct": 1.1410965608269334,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68271.51,
            "dayLow": 67248.17,
            "volume": 195147584,
            "marketTime": "2026-12-17T21:26:32.000Z"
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
            "dayHigh": 0,
            "dayLow": 0,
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
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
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
            "price": 60638.3,
            "previousClose": 59765.96,
            "change": 872.3400000000038,
            "changePct": 1.4595933872726277,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60915.44,
            "dayLow": 60168.13,
            "volume": 0,
            "marketTime": "2026-12-18T01:13:50.000Z"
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
            "previousClose": 21872.67,
            "change": 0,
            "changePct": 0,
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
            "price": 5204.77,
            "previousClose": 5153.66,
            "change": 51.11000000000058,
            "changePct": 0.991722387584757,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5236.44,
            "dayLow": 5125.33,
            "volume": 60569,
            "marketTime": "2026-12-18T01:08:40.000Z"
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
            "price": 8785.6,
            "previousClose": 8724.4,
            "change": 61.20000000000073,
            "changePct": 0.7014809041309514,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8799.1,
            "dayLow": 8724.4,
            "volume": 0,
            "marketTime": "2026-12-18T01:08:45.000Z"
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
            "volume": null,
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
            "price": 3716.9,
            "previousClose": 3734.6,
            "change": -17.699999999999818,
            "changePct": -0.4739463396347619,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3723.8,
            "dayLow": 3704.4,
            "volume": 7294,
            "marketTime": "2026-12-18T01:18:48.000Z"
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
            "price": 43.4,
            "previousClose": 43.722,
            "change": -0.32200000000000273,
            "changePct": -0.7364713416586678,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.655,
            "dayLow": 43.28,
            "volume": 1442,
            "marketTime": "2026-12-18T01:18:48.000Z"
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
            "price": 1310.3,
            "previousClose": 1319.3,
            "change": -9,
            "changePct": -0.6821799439096491,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1315.9,
            "dayLow": 1303.2,
            "volume": 2123,
            "marketTime": "2026-12-18T01:18:47.000Z"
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
            "price": 915,
            "previousClose": 923.5,
            "change": -8.5,
            "changePct": -0.9204114780725501,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 921.5,
            "dayLow": 913.5,
            "volume": 492,
            "marketTime": "2026-12-18T01:18:15.000Z"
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
            "price": 5.47,
            "previousClose": 5.481,
            "change": -0.01100000000000012,
            "changePct": -0.2006933041415822,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.492,
            "dayLow": 5.464,
            "volume": 1039,
            "marketTime": "2026-12-18T01:18:47.000Z"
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
            "price": 45280.37,
            "previousClose": 44769.47,
            "change": 510.90000000000146,
            "changePct": 1.1411794689550745,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45327.906,
            "dayLow": 44769.47,
            "volume": 28308846592,
            "marketTime": "2026-12-18T01:28:46.000Z"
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
            "price": 1450.2,
            "previousClose": 1435.1484,
            "change": 15.051600000000008,
            "changePct": 1.0487835264980268,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1454.7987,
            "dayLow": 1435.1484,
            "volume": 13002507264,
            "marketTime": "2026-12-18T01:28:46.000Z"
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
            "price": 56.26,
            "previousClose": 55.9912,
            "change": 0.2687999999999988,
            "changePct": 0.48007544042635064,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 56.6504,
            "dayLow": 55.9912,
            "volume": 2285129728,
            "marketTime": "2026-12-18T01:28:47.000Z"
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
            "price": 0.7717,
            "previousClose": 0.7610628,
            "change": 0.010637200000000013,
            "changePct": 1.3976770379527172,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7728314,
            "dayLow": 0.7610628,
            "volume": 1749098112,
            "marketTime": "2026-12-18T01:28:48.000Z"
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
            "price": 438.97,
            "previousClose": 434.7941,
            "change": 4.175900000000013,
            "changePct": 0.9604316157923976,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 439.0395,
            "dayLow": 434.7941,
            "volume": 830821696,
            "marketTime": "2026-12-18T01:28:21.000Z"
          }
        }
      ]
    }
  ]
};
