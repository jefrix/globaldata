window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-30T16:58:31.370Z",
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
            "price": 50113.16,
            "previousClose": 50455.94,
            "change": -342.77999999999884,
            "changePct": -0.6793650063798213,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50495.69,
            "dayLow": 50094.93,
            "volume": 130779850,
            "marketTime": "2026-12-30T16:58:29.000Z"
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
            "price": 7349.45,
            "previousClose": 7393.4,
            "change": -43.94999999999982,
            "changePct": -0.5944491032542514,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7401.7,
            "dayLow": 7343.81,
            "volume": 601318521,
            "marketTime": "2026-12-30T16:58:29.000Z"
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
            "price": 24776.938,
            "previousClose": 24936.332,
            "change": -159.39400000000023,
            "changePct": -0.6392038732881814,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24999.65,
            "dayLow": 24742.934,
            "volume": 3516473000,
            "marketTime": "2026-12-30T16:58:27.000Z"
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
            "price": 2648.921,
            "previousClose": 2686.3296,
            "change": -37.408600000000206,
            "changePct": -1.3925543611625397,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2685.6543,
            "dayLow": 2648.921,
            "volume": 0,
            "marketTime": "2026-12-30T16:43:25.000Z"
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
            "price": 35465.57,
            "previousClose": 35533.16,
            "change": -67.59000000000378,
            "changePct": -0.19021668773619846,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35643.74,
            "dayLow": 35452.03,
            "volume": 44111945,
            "marketTime": "2026-12-30T16:58:16.000Z"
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
            "price": 168298.12,
            "previousClose": 168224.94,
            "change": 73.17999999999302,
            "changePct": 0.04350127870456843,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 168942.27,
            "dayLow": 168011.7,
            "volume": 0,
            "marketTime": "2026-12-30T16:43:01.000Z"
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
            "price": 70983.66,
            "previousClose": 70801.2,
            "change": 182.4600000000064,
            "changePct": 0.25770749648311947,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71190.38,
            "dayLow": 70751.46,
            "volume": 16356943,
            "marketTime": "2026-12-30T16:38:30.000Z"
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
            "price": 10948.63,
            "previousClose": 10945.47,
            "change": 3.1599999999998545,
            "changePct": 0.028870391129845085,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10986.97,
            "dayLow": 10946.08,
            "volume": 0,
            "marketTime": "2026-12-30T16:35:30.000Z"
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
            "price": 26585.06,
            "previousClose": 26493.64,
            "change": 91.42000000000189,
            "changePct": 0.34506394742286034,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26648.7,
            "dayLow": 26536.95,
            "volume": 0,
            "marketTime": "2026-12-30T16:30:14.000Z"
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
            "price": 8405.01,
            "previousClose": 8396.09,
            "change": 8.920000000000073,
            "changePct": 0.10623992834760075,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8420.75,
            "dayLow": 8392.36,
            "volume": 0,
            "marketTime": "2026-12-30T16:43:30.000Z"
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
            "price": 6311.32,
            "previousClose": 6296.88,
            "change": 14.4399999999996,
            "changePct": 0.22931991716531996,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6326.94,
            "dayLow": 6300.01,
            "volume": 0,
            "marketTime": "2026-12-30T16:30:00.000Z"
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
            "price": 61060.46,
            "previousClose": 60755.81,
            "change": 304.65000000000146,
            "changePct": 0.5014335254521362,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61155.06,
            "dayLow": 60507.19,
            "volume": 0,
            "marketTime": "2026-12-30T06:45:03.000Z"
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
            "price": 22723.81,
            "previousClose": 22383.6,
            "change": 340.21000000000276,
            "changePct": 1.5199074322271788,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22797.34,
            "dayLow": 22421.68,
            "volume": 0,
            "marketTime": "2026-12-30T08:09:10.000Z"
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
            "price": 3583.569,
            "previousClose": 3553.67,
            "change": 29.898999999999887,
            "changePct": 0.8413555563684835,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3591.587,
            "dayLow": 3552.049,
            "volume": 1238707340,
            "marketTime": "2026-12-30T07:00:29.000Z"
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
            "price": 10324.182,
            "previousClose": 10274.9,
            "change": 49.28200000000106,
            "changePct": 0.4796348382952736,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10399.413,
            "dayLow": 10220.182,
            "volume": 3102563283,
            "marketTime": "2026-12-30T08:29:10.000Z"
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
            "price": 5177.8,
            "previousClose": 5238.44,
            "change": -60.63999999999942,
            "changePct": -1.157596536373413,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5188.46,
            "dayLow": 5137.86,
            "volume": 170302,
            "marketTime": "2026-12-30T11:05:40.000Z"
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
            "price": 9075.8,
            "previousClose": 9096.5,
            "change": -20.700000000000728,
            "changePct": -0.22756005056890813,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9085.8,
            "dayLow": 9038.7,
            "volume": 0,
            "marketTime": "2026-12-30T06:18:14.000Z"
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
            "price": 25078.65,
            "previousClose": 25390.7,
            "change": -312.0499999999993,
            "changePct": -1.228993292819809,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25496.3,
            "dayLow": 25027.25,
            "volume": 0,
            "marketTime": "2026-12-30T10:11:23.000Z"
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
            "price": 81642.69,
            "previousClose": 82519.1,
            "change": -876.4100000000035,
            "changePct": -1.0620692663880282,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82940.27,
            "dayLow": 81465.57,
            "volume": 0,
            "marketTime": "2026-12-30T10:12:27.000Z"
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
            "price": 3543.7,
            "previousClose": 3564.2,
            "change": -20.5,
            "changePct": -0.5751641322035801,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-30T16:04:58.000Z"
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
            "price": 40.88,
            "previousClose": 41.472,
            "change": -0.5919999999999987,
            "changePct": -1.427469135802466,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-30T16:04:59.000Z"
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
            "price": 1382.1,
            "previousClose": 1388.6,
            "change": -6.5,
            "changePct": -0.4680973642517644,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-30T16:04:58.000Z"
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
            "price": 900,
            "previousClose": 922.9,
            "change": -22.899999999999977,
            "changePct": -2.4813089175425262,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-30T16:03:23.000Z"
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
            "price": 5.506,
            "previousClose": 5.4355,
            "change": 0.07050000000000001,
            "changePct": 1.2970287921994297,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-30T16:04:55.000Z"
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
            "price": 48667.25,
            "previousClose": 48033.723,
            "change": 633.5270000000019,
            "changePct": 1.3189212920264413,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49124.6,
            "dayLow": 47681.387,
            "volume": 20140068864,
            "marketTime": "2026-12-30T16:58:26.000Z"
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
            "price": 1570.77,
            "previousClose": 1536.2722,
            "change": 34.49779999999987,
            "changePct": 2.2455525785078887,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1591.8898,
            "dayLow": 1532.769,
            "volume": 7261776896,
            "marketTime": "2026-12-30T16:58:24.000Z"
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
            "price": 59.54,
            "previousClose": 59.27845,
            "change": 0.2615499999999997,
            "changePct": 0.44122273777401355,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.75999,
            "dayLow": 58.92817,
            "volume": 1408557952,
            "marketTime": "2026-12-30T16:58:28.000Z"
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
            "price": 0.747,
            "previousClose": 0.7494726,
            "change": -0.002472600000000047,
            "changePct": -0.3299119941142674,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7585195,
            "dayLow": 0.7463733,
            "volume": 997705024,
            "marketTime": "2026-12-30T16:58:23.000Z"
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
            "price": 458.47,
            "previousClose": 456.48083,
            "change": 1.9891700000000014,
            "changePct": 0.43576200122138786,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 462.082,
            "dayLow": 453.71524,
            "volume": 600392960,
            "marketTime": "2026-12-30T16:58:24.000Z"
          }
        }
      ]
    }
  ]
};
