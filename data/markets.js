window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-16T19:25:49.792Z",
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
            "price": 48032.63,
            "previousClose": 47713.51,
            "change": 319.11999999999534,
            "changePct": 0.6688252446738782,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48094.78,
            "dayLow": 47513.97,
            "volume": 414533321,
            "marketTime": "2026-12-16T19:25:43.000Z"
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
            "price": 6983.2,
            "previousClose": 6893.46,
            "change": 89.73999999999978,
            "changePct": 1.3018136030382388,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 6993.77,
            "dayLow": 6885.91,
            "volume": 1944229000,
            "marketTime": "2026-12-16T19:25:40.000Z"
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
            "price": 23482.043,
            "previousClose": 23106.428,
            "change": 375.6150000000016,
            "changePct": 1.6255866116562958,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23527.016,
            "dayLow": 23045.117,
            "volume": 5517069000,
            "marketTime": "2026-12-16T19:25:45.000Z"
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
            "price": 2608.814,
            "previousClose": 2620.58,
            "change": -11.766000000000076,
            "changePct": -0.4489845759335749,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2609.968,
            "dayLow": 2576.302,
            "volume": 0,
            "marketTime": "2026-12-16T19:10:45.000Z"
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
            "price": 34294.89,
            "previousClose": 34394,
            "change": -99.11000000000058,
            "changePct": -0.288160725707974,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34316.52,
            "dayLow": 33899.4,
            "volume": 130891031,
            "marketTime": "2026-12-16T19:25:46.000Z"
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
            "price": 163558.61,
            "previousClose": 162465.66,
            "change": 1092.9499999999825,
            "changePct": 0.6727267780772764,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 163650.45,
            "dayLow": 162382.34,
            "volume": 0,
            "marketTime": "2026-12-16T19:10:31.000Z"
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
            "price": 67814.99,
            "previousClose": 68378.4,
            "change": -563.4099999999889,
            "changePct": -0.8239590279971293,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68104.65,
            "dayLow": 67309.69,
            "volume": 74996438,
            "marketTime": "2026-12-16T19:05:48.000Z"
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
            "price": 3662.2,
            "previousClose": 3738.1,
            "change": -75.90000000000009,
            "changePct": -2.0304432733206736,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3727.2,
            "dayLow": 3632.7,
            "volume": 103111,
            "marketTime": "2026-12-16T19:15:47.000Z"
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
            "price": 42.465,
            "previousClose": 43.334,
            "change": -0.8689999999999998,
            "changePct": -2.0053537637882486,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.02,
            "dayLow": 41.545,
            "volume": 33699,
            "marketTime": "2026-12-16T19:15:47.000Z"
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
            "price": 1275.7,
            "previousClose": 1305.1,
            "change": -29.399999999999864,
            "changePct": -2.2527009424565065,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1298.6,
            "dayLow": 1253.9,
            "volume": 27400,
            "marketTime": "2026-12-16T19:15:36.000Z"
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
            "price": 873,
            "previousClose": 897.3,
            "change": -24.299999999999955,
            "changePct": -2.708124373119353,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 893.5,
            "dayLow": 860.5,
            "volume": 3815,
            "marketTime": "2026-12-16T19:15:10.000Z"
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
            "price": 5.3355,
            "previousClose": 5.3155,
            "change": 0.019999999999999574,
            "changePct": 0.37625811306555496,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.372,
            "dayLow": 5.2665,
            "volume": 36381,
            "marketTime": "2026-12-16T19:15:45.000Z"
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
            "price": 43564.91,
            "previousClose": 44238.887,
            "change": -673.976999999999,
            "changePct": -1.5234944767032654,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45093.348,
            "dayLow": 42559.08,
            "volume": 30967406592,
            "marketTime": "2026-12-16T19:25:46.000Z"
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
            "price": 1344.47,
            "previousClose": 1379.6539,
            "change": -35.183899999999994,
            "changePct": -2.55019755316895,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1409.9564,
            "dayLow": 1306.3992,
            "volume": 10261622784,
            "marketTime": "2026-12-16T19:25:46.000Z"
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
            "price": 53.85,
            "previousClose": 54.871025,
            "change": -1.0210250000000016,
            "changePct": -1.8607726026623368,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 56.033875,
            "dayLow": 53.029934,
            "volume": 2186696192,
            "marketTime": "2026-12-16T19:25:44.000Z"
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
            "price": 0.7293,
            "previousClose": 0.74128336,
            "change": -0.011983359999999998,
            "changePct": -1.616569404714548,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.74780303,
            "dayLow": 0.71576947,
            "volume": 1300356352,
            "marketTime": "2026-12-16T19:25:43.000Z"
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
            "price": 424.35,
            "previousClose": 430.6219,
            "change": -6.27189999999996,
            "changePct": -1.4564749261474996,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 435.7278,
            "dayLow": 416.0889,
            "volume": 781144640,
            "marketTime": "2026-12-16T19:25:18.000Z"
          }
        }
      ]
    }
  ]
};
