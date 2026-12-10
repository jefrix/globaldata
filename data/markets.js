window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-10T00:02:52.719Z",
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
            "price": 50735.17,
            "previousClose": 50738.8,
            "change": -3.6300000000046566,
            "changePct": -0.007154288237019118,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50979.72,
            "dayLow": 50151.32,
            "volume": 559434414,
            "marketTime": "2026-12-09T21:52:59.000Z"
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
            "price": 7258.07,
            "previousClose": 7257.08,
            "change": 0.9899999999997817,
            "changePct": 0.013641850441221286,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7287.51,
            "dayLow": 7157.31,
            "volume": 3087131000,
            "marketTime": "2026-12-09T21:52:42.000Z"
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
            "price": 24063.383,
            "previousClose": 24026.105,
            "change": 37.278000000002066,
            "changePct": 0.15515623526993685,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24159.428,
            "dayLow": 23674.977,
            "volume": 7913897000,
            "marketTime": "2026-12-09T22:15:59.000Z"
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
            "price": 2734.8547,
            "previousClose": 2716.4946,
            "change": 18.360099999999875,
            "changePct": 0.6758747100031002,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2742.052,
            "dayLow": 2699.6953,
            "volume": 0,
            "marketTime": "2026-12-09T21:30:08.000Z"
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
            "price": 35679.24,
            "previousClose": 35425.11,
            "change": 254.12999999999738,
            "changePct": 0.7173725078058963,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35741.22,
            "dayLow": 35345.51,
            "volume": 307806219,
            "marketTime": "2026-12-09T21:20:01.000Z"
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
            "price": 168112.33,
            "previousClose": 167726.17,
            "change": 386.1599999999744,
            "changePct": 0.23023240797782146,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 169547.95,
            "dayLow": 167039.45,
            "volume": 0,
            "marketTime": "2026-12-09T21:18:00.000Z"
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
            "price": 71062.25,
            "previousClose": 70871.57,
            "change": 190.67999999999302,
            "changePct": 0.2690500577311791,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71278.73,
            "dayLow": 70586.84,
            "volume": 194789302,
            "marketTime": "2026-12-09T21:26:02.000Z"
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
            "price": 10978.17,
            "previousClose": 10951.74,
            "change": 26.43000000000029,
            "changePct": 0.24133151444428275,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 11020.64,
            "dayLow": 10950.71,
            "volume": 0,
            "marketTime": "2026-12-09T16:35:30.000Z"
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
            "price": 25975.26,
            "previousClose": 25758.99,
            "change": 216.2699999999968,
            "changePct": 0.8395903721380256,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26072.25,
            "dayLow": 25829.32,
            "volume": 0,
            "marketTime": "2026-12-09T17:00:00.000Z"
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
            "price": 8375.78,
            "previousClose": 8310.46,
            "change": 65.32000000000153,
            "changePct": 0.7859974056791265,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8403.76,
            "dayLow": 8334.14,
            "volume": 0,
            "marketTime": "2026-12-09T17:05:02.000Z"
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
            "price": 6210.3,
            "previousClose": 6173.87,
            "change": 36.43000000000029,
            "changePct": 0.5900674941325342,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-09T17:00:00.000Z"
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
            "price": 59354.99,
            "previousClose": 60012.33,
            "change": -657.3400000000038,
            "changePct": -1.0953415739732213,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 59657.64,
            "dayLow": 59111.52,
            "volume": 0,
            "marketTime": "2026-12-09T06:45:03.000Z"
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
            "price": 22443.29,
            "previousClose": 22351.9,
            "change": 91.38999999999942,
            "changePct": 0.4088690446897105,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22453.09,
            "dayLow": 22294.89,
            "volume": 0,
            "marketTime": "2026-12-09T08:09:00.000Z"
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
            "price": 3635.071,
            "previousClose": 3600.62,
            "change": 34.45100000000002,
            "changePct": 0.956807438718888,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3644.24,
            "dayLow": 3613.716,
            "volume": 520117140,
            "marketTime": "2026-12-09T07:00:24.000Z"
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
            "price": 10667.45,
            "previousClose": 10599.2,
            "change": 68.25,
            "changePct": 0.6439165220016605,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10754.401,
            "dayLow": 10603.301,
            "volume": 4022453132,
            "marketTime": "2026-12-09T08:29:28.000Z"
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
            "price": 5260.88,
            "previousClose": 5328.41,
            "change": -67.52999999999975,
            "changePct": -1.2673574293269427,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-09T11:05:40.000Z"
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
            "price": 9135.4,
            "previousClose": 9084.4,
            "change": 51,
            "changePct": 0.5614019638060852,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9137,
            "dayLow": 9084.4,
            "volume": 0,
            "marketTime": "2026-12-09T23:42:45.000Z"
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
            "price": 25963.35,
            "previousClose": 25921.2,
            "change": 42.14999999999782,
            "changePct": 0.16260821258274238,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 26041.85,
            "dayLow": 25840.2,
            "volume": 0,
            "marketTime": "2026-12-09T10:11:12.000Z"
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
            "price": 84492.79,
            "previousClose": 84478.1,
            "change": 14.689999999987776,
            "changePct": 0.017389122151170274,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84925.69,
            "dayLow": 84222.16,
            "volume": 0,
            "marketTime": "2026-12-09T10:12:27.000Z"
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
            "price": 3856.9,
            "previousClose": 3801.8,
            "change": 55.09999999999991,
            "changePct": 1.4493134830869563,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3866.9,
            "dayLow": 3840.1,
            "volume": 4472,
            "marketTime": "2026-12-09T23:52:48.000Z"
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
            "price": 47.075,
            "previousClose": 45.892,
            "change": 1.1829999999999998,
            "changePct": 2.5777913361805975,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 47.265,
            "dayLow": 46.73,
            "volume": 1270,
            "marketTime": "2026-12-09T23:52:48.000Z"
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
            "price": 1371.7,
            "previousClose": 1355.1,
            "change": 16.600000000000136,
            "changePct": 1.2250018448823068,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1376,
            "dayLow": 1363.5,
            "volume": 521,
            "marketTime": "2026-12-09T23:52:22.000Z"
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
            "price": 946,
            "previousClose": 933.4,
            "change": 12.600000000000023,
            "changePct": 1.349903578315837,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 948,
            "dayLow": 940,
            "volume": 109,
            "marketTime": "2026-12-09T23:47:52.000Z"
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
            "price": 5.684,
            "previousClose": 5.6575,
            "change": 0.026500000000000412,
            "changePct": 0.4684047724259905,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.69,
            "dayLow": 5.6595,
            "volume": 621,
            "marketTime": "2026-12-09T23:52:22.000Z"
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
            "price": 50299.02,
            "previousClose": 47294.383,
            "change": 3004.636999999995,
            "changePct": 6.353052539029836,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 50937.14,
            "dayLow": 46837.734,
            "volume": 38810914816,
            "marketTime": "2026-12-10T00:02:48.000Z"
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
            "price": 1507.22,
            "previousClose": 1428.6082,
            "change": 78.61180000000013,
            "changePct": 5.50268436090456,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1535.5015,
            "dayLow": 1403.2307,
            "volume": 13607688192,
            "marketTime": "2026-12-10T00:02:48.000Z"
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
            "price": 62.24,
            "previousClose": 59.65107,
            "change": 2.588930000000005,
            "changePct": 4.340123320503731,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 63.18531,
            "dayLow": 58.90689,
            "volume": 3377937920,
            "marketTime": "2026-12-10T00:02:45.000Z"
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
            "price": 0.8147,
            "previousClose": 0.7889355,
            "change": 0.025764499999999968,
            "changePct": 3.2657295811888254,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.8312843,
            "dayLow": 0.7813271,
            "volume": 2057350784,
            "marketTime": "2026-12-10T00:02:46.000Z"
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
            "price": 457.2,
            "previousClose": 446.01346,
            "change": 11.18653999999998,
            "changePct": 2.508117131711671,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 465.68463,
            "dayLow": 440.71115,
            "volume": 1077807104,
            "marketTime": "2026-12-10T00:02:39.000Z"
          }
        }
      ]
    }
  ]
};
