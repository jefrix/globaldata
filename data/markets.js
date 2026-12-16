window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-16T18:38:22.525Z",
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
            "price": 47885.46,
            "previousClose": 47713.51,
            "change": 171.9499999999971,
            "changePct": 0.36038011037124934,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 47948,
            "dayLow": 47513.97,
            "volume": 362951356,
            "marketTime": "2026-12-16T18:38:20.000Z"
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
            "price": 6950.05,
            "previousClose": 6893.46,
            "change": 56.590000000000146,
            "changePct": 0.8209230197897738,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 6953.93,
            "dayLow": 6885.91,
            "volume": 1669400000,
            "marketTime": "2026-12-16T18:38:20.000Z"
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
            "price": 23336.646,
            "previousClose": 23106.428,
            "change": 230.21800000000076,
            "changePct": 0.9963374693829818,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23365.797,
            "dayLow": 23045.117,
            "volume": 4927714000,
            "marketTime": "2026-12-16T18:38:19.000Z"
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
            "price": 2595.142,
            "previousClose": 2620.58,
            "change": -25.438000000000102,
            "changePct": -0.9707011424951768,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2598.593,
            "dayLow": 2576.302,
            "volume": 0,
            "marketTime": "2026-12-16T18:23:20.000Z"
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
            "price": 34188.49,
            "previousClose": 34394,
            "change": -205.51000000000204,
            "changePct": -0.5975170087806072,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34220.95,
            "dayLow": 33899.4,
            "volume": 113875304,
            "marketTime": "2026-12-16T18:38:16.000Z"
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
            "price": 162875.7,
            "previousClose": 162465.66,
            "change": 410.04000000000815,
            "changePct": 0.25238564260287877,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 163470.23,
            "dayLow": 162382.34,
            "volume": 0,
            "marketTime": "2026-12-16T18:23:01.000Z"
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
            "price": 67744.43,
            "previousClose": 68378.4,
            "change": -633.9700000000012,
            "changePct": -0.9271495092017379,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68104.65,
            "dayLow": 67309.69,
            "volume": 60689200,
            "marketTime": "2026-12-16T18:18:20.000Z"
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
            "price": 10496.61,
            "previousClose": 10757.7,
            "change": -261.09000000000015,
            "changePct": -2.427005772609388,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10606.9,
            "dayLow": 10472.72,
            "volume": 0,
            "marketTime": "2026-12-16T16:35:30.000Z"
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
            "price": 24823.37,
            "previousClose": 25358.3,
            "change": -534.9300000000003,
            "changePct": -2.1094868346852915,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25054.23,
            "dayLow": 24778.39,
            "volume": 0,
            "marketTime": "2026-12-16T17:00:00.000Z"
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
            "price": 8012.95,
            "previousClose": 8216.08,
            "change": -203.1300000000001,
            "changePct": -2.4723469099619297,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8075.45,
            "dayLow": 8002.44,
            "volume": 0,
            "marketTime": "2026-12-16T17:05:02.000Z"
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
            "price": 5948.72,
            "previousClose": 6008.3,
            "change": -59.57999999999993,
            "changePct": -0.9916282475908315,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6004.84,
            "dayLow": 5940.83,
            "volume": null,
            "marketTime": "2026-12-16T17:00:00.000Z"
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
            "price": 58033.11,
            "previousClose": 58198.21,
            "change": -165.09999999999854,
            "changePct": -0.28368570098633367,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58375.63,
            "dayLow": 56803.63,
            "volume": 0,
            "marketTime": "2026-12-16T06:45:03.000Z"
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
            "price": 21956.81,
            "previousClose": 22332.4,
            "change": -375.59000000000015,
            "changePct": -1.6818165535276108,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22004.6,
            "dayLow": 21714.37,
            "volume": 0,
            "marketTime": "2026-12-16T08:08:48.000Z"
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
            "price": 3622.139,
            "previousClose": 3632.58,
            "change": -10.440999999999804,
            "changePct": -0.28742656734331534,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3638.814,
            "dayLow": 3606.472,
            "volume": 2652073836,
            "marketTime": "2026-12-16T07:00:29.000Z"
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
            "price": 10806.192,
            "previousClose": 10748.9,
            "change": 57.29199999999946,
            "changePct": 0.5330033770897438,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10909.475,
            "dayLow": 10680.823,
            "volume": 1857144127,
            "marketTime": "2026-12-16T08:29:25.000Z"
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
            "price": 5039.69,
            "previousClose": 5010.04,
            "change": 29.649999999999636,
            "changePct": 0.5918116422224101,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-16T11:05:40.000Z"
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
            "price": 8721.8,
            "previousClose": 8865.7,
            "change": -143.90000000000146,
            "changePct": -1.6231092863507837,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8838.3,
            "dayLow": 8685.9,
            "volume": 0,
            "marketTime": "2026-12-16T06:05:14.000Z"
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
            "price": 25666.7,
            "previousClose": 25931.5,
            "change": -264.7999999999993,
            "changePct": -1.0211518809170286,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25880.4,
            "dayLow": 25637,
            "volume": 0,
            "marketTime": "2026-12-16T10:11:04.000Z"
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
            "price": 83528.36,
            "previousClose": 84602.5,
            "change": -1074.1399999999994,
            "changePct": -1.2696315120711557,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84334.64,
            "dayLow": 83449.81,
            "volume": null,
            "marketTime": "2026-12-16T10:12:19.000Z"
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
            "price": 3638.2,
            "previousClose": 3738.1,
            "change": -99.90000000000009,
            "changePct": -2.6724806719991467,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3727.2,
            "dayLow": 3632.7,
            "volume": 98160,
            "marketTime": "2026-12-16T18:28:19.000Z"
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
            "price": 41.79,
            "previousClose": 43.334,
            "change": -1.544000000000004,
            "changePct": -3.5630221073522037,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.02,
            "dayLow": 41.545,
            "volume": 31812,
            "marketTime": "2026-12-16T18:28:17.000Z"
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
            "price": 1258.7,
            "previousClose": 1305.1,
            "change": -46.399999999999864,
            "changePct": -3.555283120067418,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1298.6,
            "dayLow": 1253.9,
            "volume": 26595,
            "marketTime": "2026-12-16T18:28:01.000Z"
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
            "price": 862,
            "previousClose": 897.3,
            "change": -35.299999999999955,
            "changePct": -3.9340242951075397,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 893.5,
            "dayLow": 860.5,
            "volume": 3655,
            "marketTime": "2026-12-16T18:28:00.000Z"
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
            "price": 5.287,
            "previousClose": 5.3155,
            "change": -0.028500000000000192,
            "changePct": -0.5361678111184308,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.372,
            "dayLow": 5.2665,
            "volume": 34998,
            "marketTime": "2026-12-16T18:28:12.000Z"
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
            "price": 42753.55,
            "previousClose": 44238.887,
            "change": -1485.3369999999995,
            "changePct": -3.3575370013264565,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45093.348,
            "dayLow": 42559.08,
            "volume": 30534776832,
            "marketTime": "2026-12-16T18:38:20.000Z"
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
            "price": 1323.7,
            "previousClose": 1379.6539,
            "change": -55.953899999999976,
            "changePct": -4.055647579440031,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1409.9564,
            "dayLow": 1306.3992,
            "volume": 10209213440,
            "marketTime": "2026-12-16T18:38:19.000Z"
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
            "price": 53.32,
            "previousClose": 54.871025,
            "change": -1.5510250000000028,
            "changePct": -2.8266740050873893,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 56.033875,
            "dayLow": 53.029934,
            "volume": 2173086976,
            "marketTime": "2026-12-16T18:38:18.000Z"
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
            "price": 0.7201,
            "previousClose": 0.74128336,
            "change": -0.021183359999999984,
            "changePct": -2.8576602609830584,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.74780303,
            "dayLow": 0.71576947,
            "volume": 1288521600,
            "marketTime": "2026-12-16T18:38:18.000Z"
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
            "price": 418.69,
            "previousClose": 430.6219,
            "change": -11.931899999999985,
            "changePct": -2.770853038361492,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 435.7278,
            "dayLow": 416.0889,
            "volume": 775111360,
            "marketTime": "2026-12-16T18:37:51.000Z"
          }
        }
      ]
    }
  ]
};
