window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-29T17:12:50.398Z",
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
            "price": 50420.87,
            "previousClose": 50481.92,
            "change": -61.049999999995634,
            "changePct": -0.12093438601383552,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50584.99,
            "dayLow": 50387.31,
            "volume": 132120111,
            "marketTime": "2026-12-29T17:12:48.000Z"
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
            "price": 7391.89,
            "previousClose": 7418.97,
            "change": -27.079999999999927,
            "changePct": -0.36501023727013215,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7418.03,
            "dayLow": 7388.49,
            "volume": 610150826,
            "marketTime": "2026-12-29T17:12:47.000Z"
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
            "price": 24985.365,
            "previousClose": 25090.63,
            "change": -105.26499999999942,
            "changePct": -0.41953908690215996,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25114.648,
            "dayLow": 24971.871,
            "volume": 3568169000,
            "marketTime": "2026-12-29T17:12:46.000Z"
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
            "price": 2686.4243,
            "previousClose": 2692.1924,
            "change": -5.768099999999777,
            "changePct": -0.21425288920657293,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2697.4438,
            "dayLow": 2684.7295,
            "volume": 0,
            "marketTime": "2026-12-29T16:57:45.000Z"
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
            "price": 35444.12,
            "previousClose": 35460.25,
            "change": -16.12999999999738,
            "changePct": -0.04548755296422721,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35515.96,
            "dayLow": 35333.32,
            "volume": 57566816,
            "marketTime": "2026-12-29T17:12:46.000Z"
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
            "price": 168301.47,
            "previousClose": 166996.88,
            "change": 1304.5899999999965,
            "changePct": 0.7812062117567684,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 168513.66,
            "dayLow": 166998.56,
            "volume": 0,
            "marketTime": "2026-12-29T16:57:31.000Z"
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
            "price": 71208.65,
            "previousClose": 71043.25,
            "change": 165.39999999999418,
            "changePct": 0.23281592551015637,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71338.96,
            "dayLow": 70888.98,
            "volume": 14900902,
            "marketTime": "2026-12-29T16:52:48.000Z"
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
            "marketTime": "2026-12-29T16:30:14.000Z"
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
            "dayHigh": 8416.33,
            "dayLow": 8385.57,
            "volume": 0,
            "marketTime": "2026-12-29T16:57:45.000Z"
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
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6314.55,
            "dayLow": 6288.51,
            "volume": 0,
            "marketTime": "2026-12-29T16:30:00.000Z"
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
            "price": 60755.81,
            "previousClose": 59947.27,
            "change": 808.5400000000009,
            "changePct": 1.348751994878167,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60755.81,
            "dayLow": 60290.57,
            "volume": 0,
            "marketTime": "2026-12-29T06:45:02.000Z"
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
            "price": 22496.09,
            "previousClose": 22383.55,
            "change": 112.54000000000087,
            "changePct": 0.5027799433065839,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22645.82,
            "dayLow": 22478.29,
            "volume": 0,
            "marketTime": "2026-12-29T08:08:28.000Z"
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
            "price": 3562.5017,
            "previousClose": 3553.6697,
            "change": 8.83199999999988,
            "changePct": 0.24853182050092837,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3568.8462,
            "dayLow": 3547.2566,
            "volume": 1443164136,
            "marketTime": "2026-12-29T07:00:24.000Z"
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
            "price": 10317.806,
            "previousClose": 10274.878,
            "change": 42.927999999999884,
            "changePct": 0.4177957149466872,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10388.237,
            "dayLow": 10236.562,
            "volume": 897231088,
            "marketTime": "2026-12-29T08:29:22.000Z"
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
            "price": 5238.44,
            "previousClose": 5139.09,
            "change": 99.34999999999945,
            "changePct": 1.9332216404071432,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5239.77,
            "dayLow": 5172.13,
            "volume": 193554,
            "marketTime": "2026-12-29T11:05:40.000Z"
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
            "price": 9078,
            "previousClose": 9026.9,
            "change": 51.100000000000364,
            "changePct": 0.5660858101895486,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9107.8,
            "dayLow": 9026.9,
            "volume": 0,
            "marketTime": "2026-12-29T06:01:14.000Z"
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
            "volume": 0,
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
            "price": 3567.6,
            "previousClose": 3603.1,
            "change": -35.5,
            "changePct": -0.985262690460992,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3637.7,
            "dayLow": 3565.2,
            "volume": 81751,
            "marketTime": "2026-12-29T17:02:32.000Z"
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
            "price": 41.595,
            "previousClose": 41.894,
            "change": -0.2989999999999995,
            "changePct": -0.7137060199551236,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.165,
            "dayLow": 41.505,
            "volume": 27377,
            "marketTime": "2026-12-29T17:02:42.000Z"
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
            "price": 1399,
            "previousClose": 1364.9,
            "change": 34.09999999999991,
            "changePct": 2.4983515275844317,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1452.8,
            "dayLow": 1375.2,
            "volume": 26199,
            "marketTime": "2026-12-29T17:02:06.000Z"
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
            "price": 928,
            "previousClose": 919.5,
            "change": 8.5,
            "changePct": 0.9244154431756388,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 968.5,
            "dayLow": 923.5,
            "volume": 5303,
            "marketTime": "2026-12-29T17:01:31.000Z"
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
            "price": 5.4435,
            "previousClose": 5.4535,
            "change": -0.009999999999999787,
            "changePct": -0.18336847895846314,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.5225,
            "dayLow": 5.434,
            "volume": 25391,
            "marketTime": "2026-12-29T17:02:46.000Z"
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
            "price": 48053.19,
            "previousClose": 48965.51,
            "change": -912.3199999999997,
            "changePct": -1.863189007936402,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49195.637,
            "dayLow": 47965.48,
            "volume": 19665061888,
            "marketTime": "2026-12-29T17:12:44.000Z"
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
            "price": 1538.99,
            "previousClose": 1572.8462,
            "change": -33.856199999999944,
            "changePct": -2.1525435862705424,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1583.8074,
            "dayLow": 1534.7064,
            "volume": 6826051584,
            "marketTime": "2026-12-29T17:12:44.000Z"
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
            "price": 59.42,
            "previousClose": 60.013065,
            "change": -0.5930649999999957,
            "changePct": -0.9882264803505632,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.281902,
            "dayLow": 59.270863,
            "volume": 1255539200,
            "marketTime": "2026-12-29T17:12:46.000Z"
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
            "price": 0.7475,
            "previousClose": 0.7722208,
            "change": -0.024720799999999987,
            "changePct": -3.2012605721057996,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7728016,
            "dayLow": 0.7472021,
            "volume": 1002733568,
            "marketTime": "2026-12-29T17:12:47.000Z"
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
            "price": 457.67,
            "previousClose": 462.37494,
            "change": -4.704939999999965,
            "changePct": -1.0175594724056551,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 463.95953,
            "dayLow": 456.6476,
            "volume": 547674176,
            "marketTime": "2026-12-29T17:12:19.000Z"
          }
        }
      ]
    }
  ]
};
