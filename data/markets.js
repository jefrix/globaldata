window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-24T16:27:44.125Z",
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
            "price": 50528.67,
            "previousClose": 50106.46,
            "change": 422.2099999999991,
            "changePct": 0.842625880974228,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50536.08,
            "dayLow": 50223.47,
            "volume": 114791609,
            "marketTime": "2026-12-24T16:27:41.000Z"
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
            "price": 7435.44,
            "previousClose": 7378.44,
            "change": 57,
            "changePct": 0.7725210207035634,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7436.59,
            "dayLow": 7393.87,
            "volume": 498312254,
            "marketTime": "2026-12-24T16:27:43.000Z"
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
            "price": 25250.25,
            "previousClose": 25028.963,
            "change": 221.28700000000026,
            "changePct": 0.8841237249821348,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25258.414,
            "dayLow": 25108.719,
            "volume": 3870979000,
            "marketTime": "2026-12-24T16:27:42.000Z"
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
            "price": 2705.5361,
            "previousClose": 2688.7798,
            "change": 16.75630000000001,
            "changePct": 0.6231934649315654,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2707.65,
            "dayLow": 2693.3923,
            "volume": 0,
            "marketTime": "2026-12-24T16:12:40.000Z"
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
            "price": 35524.94,
            "previousClose": 35274.84,
            "change": 250.10000000000582,
            "changePct": 0.7090039246103054,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35535.08,
            "dayLow": 35347.62,
            "volume": 34103270,
            "marketTime": "2026-12-24T16:27:31.000Z"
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
            "price": 166987.44,
            "previousClose": 165944.88,
            "change": 1042.5599999999977,
            "changePct": 0.6282568043075494,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 167098.38,
            "dayLow": 165299.12,
            "volume": 0,
            "marketTime": "2026-12-23T21:17:00.000Z"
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
            "price": 70683.07,
            "previousClose": 70770.78,
            "change": -87.70999999999185,
            "changePct": -0.12393533037221272,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70972.24,
            "dayLow": 70618.17,
            "volume": 11223665,
            "marketTime": "2026-12-24T16:07:41.000Z"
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
            "price": 10946.32,
            "previousClose": 10907.42,
            "change": 38.899999999999636,
            "changePct": 0.35663795838062196,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10954.93,
            "dayLow": 10905.14,
            "volume": 0,
            "marketTime": "2026-12-24T12:29:59.000Z"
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
            "price": 26305.62,
            "previousClose": 25939.93,
            "change": 365.6899999999987,
            "changePct": 1.409757081071532,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26419.69,
            "dayLow": 26116.01,
            "volume": 0,
            "marketTime": "2026-12-23T17:00:00.000Z"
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
            "price": 8382.2,
            "previousClose": 8355.68,
            "change": 26.520000000000437,
            "changePct": 0.31738888995270803,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8388.84,
            "dayLow": 8368.05,
            "volume": 0,
            "marketTime": "2026-12-24T16:12:30.000Z"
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
            "price": 6241.5,
            "previousClose": 6173.03,
            "change": 68.47000000000025,
            "changePct": 1.10917977071228,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6261.66,
            "dayLow": 6245.59,
            "volume": 0,
            "marketTime": "2026-12-24T16:12:30.000Z"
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
            "price": 60615.39,
            "previousClose": 60196.63,
            "change": 418.76000000000204,
            "changePct": 0.6956535606727521,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61036.02,
            "dayLow": 60390.58,
            "volume": 0,
            "marketTime": "2026-12-24T06:45:03.000Z"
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
            "price": 22697.41,
            "previousClose": 22214.8,
            "change": 482.6100000000006,
            "changePct": 2.1724706051821334,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22697.41,
            "dayLow": 22512.29,
            "volume": 0,
            "marketTime": "2026-12-24T04:09:14.000Z"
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
            "price": 3583.724,
            "previousClose": 3624.26,
            "change": -40.53600000000006,
            "changePct": -1.1184628034412558,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3586.271,
            "dayLow": 3568.085,
            "volume": 3716819132,
            "marketTime": "2026-12-24T07:00:29.000Z"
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
            "price": 10478.057,
            "previousClose": 10833,
            "change": -354.9429999999993,
            "changePct": -3.276497738391944,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10556.885,
            "dayLow": 10439.16,
            "volume": 989268775,
            "marketTime": "2026-12-24T08:29:04.000Z"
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
            "price": 5246.43,
            "previousClose": 5223.44,
            "change": 22.99000000000069,
            "changePct": 0.4401314076547389,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5297.6,
            "dayLow": 5230.48,
            "volume": 166544,
            "marketTime": "2026-12-24T11:05:40.000Z"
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
            "price": 9026.9,
            "previousClose": 8875.3,
            "change": 151.60000000000036,
            "changePct": 1.7081112751118317,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9041,
            "dayLow": 8968.5,
            "volume": 0,
            "marketTime": "2026-12-24T04:46:44.000Z"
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
            "price": 25280.4,
            "previousClose": 25562.6,
            "change": -282.1999999999971,
            "changePct": -1.1039565615391123,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25496.25,
            "dayLow": 25253,
            "volume": 0,
            "marketTime": "2026-12-24T10:11:08.000Z"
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
            "price": 82141.19,
            "previousClose": 83277.8,
            "change": -1136.6100000000006,
            "changePct": -1.3648415303958563,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82998.66,
            "dayLow": 82102.55,
            "volume": 0,
            "marketTime": "2026-12-24T10:12:25.000Z"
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
            "price": 3650.2,
            "previousClose": 3618.6,
            "change": 31.59999999999991,
            "changePct": 0.8732659039407481,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3677.6,
            "dayLow": 3621.4,
            "volume": 53436,
            "marketTime": "2026-12-24T16:17:39.000Z"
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
            "price": 42.86,
            "previousClose": 41.807,
            "change": 1.0529999999999973,
            "changePct": 2.5187169612744214,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.065,
            "dayLow": 41.85,
            "volume": 22017,
            "marketTime": "2026-12-24T16:17:35.000Z"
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
            "price": 1384.6,
            "previousClose": 1343.4,
            "change": 41.19999999999982,
            "changePct": 3.066845317850217,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1393.8,
            "dayLow": 1337.2,
            "volume": 16155,
            "marketTime": "2026-12-24T16:17:37.000Z"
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
            "price": 929.5,
            "previousClose": 917.6,
            "change": 11.899999999999977,
            "changePct": 1.2968613775065363,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 945.5,
            "dayLow": 913.5,
            "volume": 2494,
            "marketTime": "2026-12-24T16:15:36.000Z"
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
            "price": 5.5225,
            "previousClose": 5.4715,
            "change": 0.051000000000000156,
            "changePct": 0.9321027140637879,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.548,
            "dayLow": 5.473,
            "volume": 16401,
            "marketTime": "2026-12-24T16:17:24.000Z"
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
            "price": 49691.43,
            "previousClose": 47000.47,
            "change": 2690.959999999999,
            "changePct": 5.72538955461509,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49840.766,
            "dayLow": 46905.84,
            "volume": 27189315584,
            "marketTime": "2026-12-24T16:27:40.000Z"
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
            "price": 1580.85,
            "previousClose": 1524.096,
            "change": 56.753999999999905,
            "changePct": 3.7237811791383155,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1598.859,
            "dayLow": 1520.573,
            "volume": 10067887104,
            "marketTime": "2026-12-24T16:27:35.000Z"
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
            "price": 61.67,
            "previousClose": 59.146927,
            "change": 2.5230730000000037,
            "changePct": 4.265771914067495,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 62.010742,
            "dayLow": 58.813927,
            "volume": 2537493248,
            "marketTime": "2026-12-24T16:27:38.000Z"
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
            "price": 0.8157,
            "previousClose": 0.7745851,
            "change": 0.041114899999999954,
            "changePct": 5.307990045251317,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.8216318,
            "dayLow": 0.7716788,
            "volume": 2373587968,
            "marketTime": "2026-12-24T16:27:42.000Z"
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
            "price": 468.48,
            "previousClose": 453.4993,
            "change": 14.980700000000013,
            "changePct": 3.30335680782749,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 470.0841,
            "dayLow": 451.9018,
            "volume": 703216832,
            "marketTime": "2026-12-24T16:27:42.000Z"
          }
        }
      ]
    }
  ]
};
