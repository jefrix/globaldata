window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-23T16:34:50.173Z",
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
            "price": 49839.58,
            "previousClose": 49781.23,
            "change": 58.349999999998545,
            "changePct": 0.11721285311752751,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49997.87,
            "dayLow": 49794.08,
            "volume": 124930543,
            "marketTime": "2026-12-23T16:34:48.000Z"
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
            "price": 7329.07,
            "previousClose": 7318.07,
            "change": 11,
            "changePct": 0.15031285571195685,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7347.93,
            "dayLow": 7301.82,
            "volume": 564209718,
            "marketTime": "2026-12-23T16:34:48.000Z"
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
            "price": 24832.56,
            "previousClose": 24745.98,
            "change": 86.58000000000175,
            "changePct": 0.34987501000163157,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24899.408,
            "dayLow": 24659.3,
            "volume": 2684209000,
            "marketTime": "2026-12-23T16:34:47.000Z"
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
            "price": 2670.7554,
            "previousClose": 2676.8665,
            "change": -6.111100000000079,
            "changePct": -0.2282930433773996,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2687.0024,
            "dayLow": 2669.7664,
            "volume": 0,
            "marketTime": "2026-12-23T16:19:45.000Z"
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
            "price": 35143.28,
            "previousClose": 34952.24,
            "change": 191.04000000000087,
            "changePct": 0.546574411253759,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35216.07,
            "dayLow": 34981.54,
            "volume": 59530702,
            "marketTime": "2026-12-23T16:34:46.000Z"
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
            "price": 166485.77,
            "previousClose": 165944.88,
            "change": 540.8899999999849,
            "changePct": 0.3259455790380425,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 166635.55,
            "dayLow": 165299.12,
            "volume": 0,
            "marketTime": "2026-12-23T16:19:31.000Z"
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
            "price": 70593.94,
            "previousClose": 70671.15,
            "change": -77.20999999999185,
            "changePct": -0.10925250261244067,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70998.45,
            "dayLow": 70574.15,
            "volume": 13389772,
            "marketTime": "2026-12-23T16:14:47.000Z"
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
            "price": 10909.33,
            "previousClose": 10802.32,
            "change": 107.01000000000022,
            "changePct": 0.9906205333669085,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10947.92,
            "dayLow": 10802.94,
            "volume": 0,
            "marketTime": "2026-12-23T16:19:49.000Z"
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
            "price": 26319.83,
            "previousClose": 25939.93,
            "change": 379.90000000000146,
            "changePct": 1.4645374910418087,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26419.69,
            "dayLow": 26116.01,
            "volume": 0,
            "marketTime": "2026-12-23T16:19:48.000Z"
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
            "price": 8353.99,
            "previousClose": 8267.09,
            "change": 86.89999999999964,
            "changePct": 1.0511558480674534,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8378.4,
            "dayLow": 8303.08,
            "volume": 0,
            "marketTime": "2026-12-23T16:19:30.000Z"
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
            "price": 6241,
            "previousClose": 6173.03,
            "change": 67.97000000000025,
            "changePct": 1.1010800206705662,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6261.96,
            "dayLow": 6187.53,
            "volume": null,
            "marketTime": "2026-12-23T16:19:30.000Z"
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
            "price": 60196.63,
            "previousClose": 61013.6,
            "change": -816.9700000000012,
            "changePct": -1.3389965515885,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60903.52,
            "dayLow": 60182.46,
            "volume": 0,
            "marketTime": "2026-12-23T06:45:03.000Z"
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
            "price": 22593.49,
            "previousClose": 22006.6,
            "change": 586.890000000003,
            "changePct": 2.6668817536557357,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22858.21,
            "dayLow": 22422.93,
            "volume": 0,
            "marketTime": "2026-12-23T08:08:32.000Z"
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
            "price": 3578.627,
            "previousClose": 3619.74,
            "change": -41.11299999999983,
            "changePct": -1.1357998088260437,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3606.91,
            "dayLow": 3568.367,
            "volume": 898857536,
            "marketTime": "2026-12-23T07:00:29.000Z"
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
            "price": 10437.285,
            "previousClose": 10722.5,
            "change": -285.21500000000015,
            "changePct": -2.659967358358593,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10637.393,
            "dayLow": 10415.487,
            "volume": 2200375185,
            "marketTime": "2026-12-23T08:29:58.000Z"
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
            "price": 5223.44,
            "previousClose": 5173.41,
            "change": 50.029999999999745,
            "changePct": 0.9670604108315356,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5312.77,
            "dayLow": 5177.49,
            "volume": 207095,
            "marketTime": "2026-12-23T11:05:40.000Z"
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
            "price": 8968.5,
            "previousClose": 8788.3,
            "change": 180.20000000000073,
            "changePct": 2.05045344378322,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9003.1,
            "dayLow": 8890.6,
            "volume": 0,
            "marketTime": "2026-12-23T06:00:44.000Z"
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
            "price": 25526,
            "previousClose": 25728.6,
            "change": -202.59999999999854,
            "changePct": -0.7874505414208257,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25526,
            "dayLow": 25312.4,
            "volume": 0,
            "marketTime": "2026-12-23T10:11:13.000Z"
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
            "price": 82815.05,
            "previousClose": 83654.4,
            "change": -839.3499999999913,
            "changePct": -1.0033542766429397,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83070.55,
            "dayLow": 82347.31,
            "volume": null,
            "marketTime": "2026-12-23T10:12:24.000Z"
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
            "price": 3596.7,
            "previousClose": 3607.3,
            "change": -10.600000000000364,
            "changePct": -0.293848584814137,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3628.6,
            "dayLow": 3581.6,
            "volume": 64879,
            "marketTime": "2026-12-23T16:24:39.000Z"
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
            "price": 41.315,
            "previousClose": 41.345,
            "change": -0.030000000000001137,
            "changePct": -0.0725601644697089,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 41.97,
            "dayLow": 40.84,
            "volume": 23427,
            "marketTime": "2026-12-23T16:24:45.000Z"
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
            "price": 1331.9,
            "previousClose": 1303.5,
            "change": 28.40000000000009,
            "changePct": 2.1787495205216794,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1333.6,
            "dayLow": 1293.9,
            "volume": 17308,
            "marketTime": "2026-12-23T16:24:43.000Z"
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
            "price": 906.5,
            "previousClose": 896,
            "change": 10.5,
            "changePct": 1.171875,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 913.5,
            "dayLow": 893.5,
            "volume": 3027,
            "marketTime": "2026-12-23T16:24:11.000Z"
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
            "price": 5.435,
            "previousClose": 5.454,
            "change": -0.019000000000000128,
            "changePct": -0.34836817015035076,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.495,
            "dayLow": 5.418,
            "volume": 18926,
            "marketTime": "2026-12-23T16:24:45.000Z"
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
            "price": 46777.83,
            "previousClose": 47973.51,
            "change": -1195.6800000000003,
            "changePct": -2.49237547971787,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47973.51,
            "dayLow": 46163.81,
            "volume": 31653056512,
            "marketTime": "2026-12-23T16:34:44.000Z"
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
            "price": 1500.3,
            "previousClose": 1544.7859,
            "change": -44.48590000000013,
            "changePct": -2.879745342056794,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1544.7859,
            "dayLow": 1485.0933,
            "volume": 11413920768,
            "marketTime": "2026-12-23T16:34:42.000Z"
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
            "price": 58.61,
            "previousClose": 60.40651,
            "change": -1.7965099999999978,
            "changePct": -2.9740337589441896,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.40651,
            "dayLow": 58.10601,
            "volume": 3413302528,
            "marketTime": "2026-12-23T16:34:45.000Z"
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
            "price": 0.7612,
            "previousClose": 0.77939534,
            "change": -0.018195340000000004,
            "changePct": -2.3345456491951833,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.77939534,
            "dayLow": 0.7546929,
            "volume": 1748490240,
            "marketTime": "2026-12-23T16:34:43.000Z"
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
            "price": 448.97,
            "previousClose": 461.24448,
            "change": -12.274479999999983,
            "changePct": -2.6611657227854484,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 461.24448,
            "dayLow": 445.84445,
            "volume": 819035904,
            "marketTime": "2026-12-23T16:34:19.000Z"
          }
        }
      ]
    }
  ]
};
