window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-17T15:47:15.420Z",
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
            "price": 48649.58,
            "previousClose": 47916.42,
            "change": 733.1600000000035,
            "changePct": 1.5300809200687437,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48664.16,
            "dayLow": 48154.67,
            "volume": 223687540,
            "marketTime": "2026-12-17T15:47:13.000Z"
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
            "price": 7132.19,
            "previousClose": 6974.08,
            "change": 158.10999999999967,
            "changePct": 2.267109066715605,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7137.6,
            "dayLow": 7055.47,
            "volume": 840727606,
            "marketTime": "2026-12-17T15:47:13.000Z"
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
            "price": 24144.844,
            "previousClose": 23448.498,
            "change": 696.3460000000014,
            "changePct": 2.969682748976081,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24176.062,
            "dayLow": 23860.512,
            "volume": 2963383000,
            "marketTime": "2026-12-17T15:47:04.000Z"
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
            "price": 2649.699,
            "previousClose": 2606.771,
            "change": 42.927999999999884,
            "changePct": 1.6467883062992448,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2653.292,
            "dayLow": 2620.109,
            "volume": 0,
            "marketTime": "2026-12-17T15:32:10.000Z"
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
            "price": 34510.68,
            "previousClose": 34241.1,
            "change": 269.58000000000175,
            "changePct": 0.7872994734398188,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34529.01,
            "dayLow": 34243.42,
            "volume": 51240080,
            "marketTime": "2026-12-17T15:47:01.000Z"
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
            "price": 165313.08,
            "previousClose": 163610,
            "change": 1703.0799999999872,
            "changePct": 1.0409388179206571,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165646.92,
            "dayLow": 163644.16,
            "volume": 0,
            "marketTime": "2026-12-17T15:32:01.000Z"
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
            "price": 67350.99,
            "previousClose": 67429,
            "change": -78.00999999999476,
            "changePct": -0.11569206127926376,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 67758.3,
            "dayLow": 67248.17,
            "volume": 8768471,
            "marketTime": "2026-12-17T15:27:13.000Z"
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
            "price": 10581.33,
            "previousClose": 10496.61,
            "change": 84.71999999999935,
            "changePct": 0.8071177265802896,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10588.26,
            "dayLow": 10494.16,
            "volume": 0,
            "marketTime": "2026-12-17T15:32:12.000Z"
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
            "price": 25133.63,
            "previousClose": 24823.37,
            "change": 310.26000000000204,
            "changePct": 1.2498705856618262,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25171.35,
            "dayLow": 25003.9,
            "volume": 0,
            "marketTime": "2026-12-17T15:32:13.000Z"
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
            "price": 8067.8,
            "previousClose": 8012.95,
            "change": 54.850000000000364,
            "changePct": 0.6845169382062832,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8071.73,
            "dayLow": 8028.07,
            "volume": 0,
            "marketTime": "2026-12-17T15:32:00.000Z"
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
            "price": 6043.6,
            "previousClose": 5948.72,
            "change": 94.88000000000011,
            "changePct": 1.5949649672534614,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6047.63,
            "dayLow": 5981.62,
            "volume": null,
            "marketTime": "2026-12-17T15:32:00.000Z"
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
            "dayHigh": 5192.3,
            "dayLow": 5103.24,
            "volume": 211023,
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
            "price": 3691.7,
            "previousClose": 3638.8,
            "change": 52.899999999999636,
            "changePct": 1.453775970100023,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3718.2,
            "dayLow": 3671,
            "volume": 72124,
            "marketTime": "2026-12-17T15:37:00.000Z"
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
            "price": 43.35,
            "previousClose": 41.768,
            "change": 1.5820000000000007,
            "changePct": 3.7875885845623456,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 44.035,
            "dayLow": 42.485,
            "volume": 30960,
            "marketTime": "2026-12-17T15:37:12.000Z"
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
            "price": 1309.8,
            "previousClose": 1258.3,
            "change": 51.5,
            "changePct": 4.092823650957642,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1326.9,
            "dayLow": 1273,
            "volume": 22053,
            "marketTime": "2026-12-17T15:37:13.000Z"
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
            "price": 916,
            "previousClose": 866.1,
            "change": 49.89999999999998,
            "changePct": 5.761459415771848,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 926,
            "dayLow": 876,
            "volume": 4866,
            "marketTime": "2026-12-17T15:37:13.000Z"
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
            "price": 5.461,
            "previousClose": 5.293,
            "change": 0.16800000000000015,
            "changePct": 3.174003400717932,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.492,
            "dayLow": 5.332,
            "volume": 28055,
            "marketTime": "2026-12-17T15:37:12.000Z"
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
            "price": 45467.96,
            "previousClose": 43981.74,
            "change": 1486.2200000000012,
            "changePct": 3.3791750849329776,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45959.277,
            "dayLow": 43844.637,
            "volume": 31646584832,
            "marketTime": "2026-12-17T15:47:14.000Z"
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
            "price": 1462.79,
            "previousClose": 1358.6888,
            "change": 104.10120000000006,
            "changePct": 7.661886960428324,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1481.9448,
            "dayLow": 1354.8904,
            "volume": 12407267328,
            "marketTime": "2026-12-17T15:47:07.000Z"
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
            "price": 57.2,
            "previousClose": 54.154156,
            "change": 3.0458440000000024,
            "changePct": 5.624395660418015,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 57.785522,
            "dayLow": 54.043915,
            "volume": 2309712640,
            "marketTime": "2026-12-17T15:47:10.000Z"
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
            "price": 0.7702,
            "previousClose": 0.7330874,
            "change": 0.03711260000000005,
            "changePct": 5.0625068716226815,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7744344,
            "dayLow": 0.7296504,
            "volume": 1415821056,
            "marketTime": "2026-12-17T15:47:09.000Z"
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
            "price": 439.95,
            "previousClose": 429.83954,
            "change": 10.11045999999999,
            "changePct": 2.3521475013676008,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 442.8486,
            "dayLow": 428.79636,
            "volume": 862693504,
            "marketTime": "2026-12-17T15:47:00.000Z"
          }
        }
      ]
    }
  ]
};
