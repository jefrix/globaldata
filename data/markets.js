window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-21T18:54:07.832Z",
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
            "price": 49753.53,
            "previousClose": 49574.63,
            "change": 178.90000000000146,
            "changePct": 0.36087006599948696,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49931.82,
            "dayLow": 49654.39,
            "volume": 321679795,
            "marketTime": "2026-12-21T18:54:05.000Z"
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
            "price": 7338.36,
            "previousClose": 7301.33,
            "change": 37.029999999999745,
            "changePct": 0.5071678721547958,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7366.67,
            "dayLow": 7316.62,
            "volume": 1446990000,
            "marketTime": "2026-12-21T18:54:06.000Z"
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
            "price": 24959.133,
            "previousClose": 24888.18,
            "change": 70.95300000000134,
            "changePct": 0.2850871377497323,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25174.377,
            "dayLow": 24881.688,
            "volume": 5217686000,
            "marketTime": "2026-12-21T18:54:03.000Z"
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
            "price": 2694.651,
            "previousClose": 2687.1677,
            "change": 7.483299999999872,
            "changePct": 0.27848280552046945,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2701.1182,
            "dayLow": 2683.381,
            "volume": 0,
            "marketTime": "2026-12-21T18:39:05.000Z"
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
            "price": 34901.69,
            "previousClose": 34779.31,
            "change": 122.38000000000466,
            "changePct": 0.351875871027932,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34902.78,
            "dayLow": 34702.84,
            "volume": 83585217,
            "marketTime": "2026-12-21T18:54:01.000Z"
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
            "price": 166502.23,
            "previousClose": 165061.4,
            "change": 1440.8300000000163,
            "changePct": 0.8729054763863727,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 167094.45,
            "dayLow": 165210.66,
            "volume": 0,
            "marketTime": "2026-12-21T18:39:01.000Z"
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
            "price": 69181.3,
            "previousClose": 69837.42,
            "change": -656.1199999999953,
            "changePct": -0.9394963330546796,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69905.63,
            "dayLow": 68953.4,
            "volume": 45053551,
            "marketTime": "2026-12-21T18:34:05.000Z"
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
            "price": 10753.45,
            "previousClose": 10684.84,
            "change": 68.61000000000058,
            "changePct": 0.6421247299912828,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10753.45,
            "dayLow": 10661.37,
            "volume": 0,
            "marketTime": "2026-12-21T16:35:29.000Z"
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
            "price": 25786.97,
            "previousClose": 25464.88,
            "change": 322.09000000000015,
            "changePct": 1.2648400463697458,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25809,
            "dayLow": 25619.57,
            "volume": 0,
            "marketTime": "2026-12-21T17:00:00.000Z"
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
            "price": 8221.56,
            "previousClose": 8154.31,
            "change": 67.24999999999909,
            "changePct": 0.824717235425181,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8230.29,
            "dayLow": 8172.17,
            "volume": 0,
            "marketTime": "2026-12-21T17:05:02.000Z"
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
            "price": 6160.26,
            "previousClose": 6120.59,
            "change": 39.67000000000007,
            "changePct": 0.648140130281559,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6177.13,
            "dayLow": 6125.06,
            "volume": 0,
            "marketTime": "2026-12-21T17:00:00.000Z"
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
            "price": 61438.76,
            "previousClose": 60482.35,
            "change": 956.4100000000035,
            "changePct": 1.5813042978654162,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61632.06,
            "dayLow": 60858.94,
            "volume": 0,
            "marketTime": "2026-12-21T06:45:03.000Z"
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
            "price": 22214.8,
            "previousClose": 22006.64,
            "change": 208.15999999999985,
            "changePct": 0.9458963294714681,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22242.07,
            "dayLow": 22037.53,
            "volume": 0,
            "marketTime": "2026-12-21T08:08:26.000Z"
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
            "price": 3624.261,
            "previousClose": 3619.74,
            "change": 4.5210000000001855,
            "changePct": 0.12489847337102072,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3635.614,
            "dayLow": 3613.73,
            "volume": 2821020636,
            "marketTime": "2026-12-21T07:00:34.000Z"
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
            "price": 10833.033,
            "previousClose": 10722.548,
            "change": 110.48499999999876,
            "changePct": 1.0303987447759502,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10880.44,
            "dayLow": 10740.123,
            "volume": 3443178623,
            "marketTime": "2026-12-21T08:29:34.000Z"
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
            "price": 5290.34,
            "previousClose": 5150.48,
            "change": 139.86000000000058,
            "changePct": 2.7154750625184567,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-21T11:05:40.000Z"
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
            "price": 8875.3,
            "previousClose": 8788.3,
            "change": 87,
            "changePct": 0.9899525505501633,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8875.3,
            "dayLow": 8788.3,
            "volume": 0,
            "marketTime": "2026-12-21T05:50:44.000Z"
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
            "price": 25562.55,
            "previousClose": 25728.55,
            "change": -166,
            "changePct": -0.6451976500813299,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25761.15,
            "dayLow": 25532.85,
            "volume": 0,
            "marketTime": "2026-12-21T10:11:08.000Z"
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
            "price": 83165.62,
            "previousClose": 83654.4,
            "change": -488.77999999999884,
            "changePct": -0.5842848672634061,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83802.17,
            "dayLow": 83109.14,
            "volume": 0,
            "marketTime": "2026-12-21T10:12:27.000Z"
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
            "price": 3640.4,
            "previousClose": 3677.9,
            "change": -37.5,
            "changePct": -1.0196035781288235,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3708,
            "dayLow": 3629.4,
            "volume": 79473,
            "marketTime": "2026-12-21T18:43:54.000Z"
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
            "price": 42.365,
            "previousClose": 43.139,
            "change": -0.7740000000000009,
            "changePct": -1.7942001437214603,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.84,
            "dayLow": 42.1,
            "volume": 26838,
            "marketTime": "2026-12-21T18:43:59.000Z"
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
            "price": 1318.4,
            "previousClose": 1320.6,
            "change": -2.199999999999818,
            "changePct": -0.16659094351051176,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1344.6,
            "dayLow": 1309.4,
            "volume": 20916,
            "marketTime": "2026-12-21T18:44:04.000Z"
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
            "price": 914.5,
            "previousClose": 918.3,
            "change": -3.7999999999999545,
            "changePct": -0.41380812370684467,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 947,
            "dayLow": 907,
            "volume": 4444,
            "marketTime": "2026-12-21T18:43:12.000Z"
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
            "previousClose": 5.45,
            "change": 0.040000000000000036,
            "changePct": 0.733944954128441,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.546,
            "dayLow": 5.462,
            "volume": 28225,
            "marketTime": "2026-12-21T18:43:44.000Z"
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
            "price": 44832.42,
            "previousClose": 46405.54,
            "change": -1573.1200000000026,
            "changePct": -3.3899400804300575,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 46405.54,
            "dayLow": 44660.273,
            "volume": 20608124928,
            "marketTime": "2026-12-21T18:54:01.000Z"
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
            "price": 1475.94,
            "previousClose": 1540.2036,
            "change": -64.2636,
            "changePct": -4.172409413924236,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1540.6962,
            "dayLow": 1470.451,
            "volume": 8393031168,
            "marketTime": "2026-12-21T18:54:05.000Z"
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
            "price": 57.28,
            "previousClose": 59.444466,
            "change": -2.1644659999999973,
            "changePct": -3.6411564366647644,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.444466,
            "dayLow": 57.19603,
            "volume": 1772599552,
            "marketTime": "2026-12-21T18:54:03.000Z"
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
            "price": 0.7504,
            "previousClose": 0.7776027,
            "change": -0.027202700000000024,
            "changePct": -3.4982774622567576,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7776027,
            "dayLow": 0.7461901,
            "volume": 1145314688,
            "marketTime": "2026-12-21T18:54:01.000Z"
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
            "price": 438.68,
            "previousClose": 450.85037,
            "change": -12.170369999999991,
            "changePct": -2.6994255322447644,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 450.91248,
            "dayLow": 436.79218,
            "volume": 651974848,
            "marketTime": "2026-12-21T18:53:52.000Z"
          }
        }
      ]
    }
  ]
};
