window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-24T02:34:57.098Z",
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
            "price": 50106.46,
            "previousClose": 49781.23,
            "change": 325.2299999999959,
            "changePct": 0.6533185298956974,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50118.84,
            "dayLow": 49794.08,
            "volume": 436793872,
            "marketTime": "2026-12-23T21:35:03.000Z"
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
            "price": 7378.44,
            "previousClose": 7318.07,
            "change": 60.36999999999989,
            "changePct": 0.8249442817573471,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7380.31,
            "dayLow": 7301.82,
            "volume": 2125244000,
            "marketTime": "2026-12-23T21:31:24.000Z"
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
            "price": 25028.963,
            "previousClose": 24745.98,
            "change": 282.9830000000002,
            "changePct": 1.143551397034994,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25039.291,
            "dayLow": 24659.3,
            "volume": 6637260000,
            "marketTime": "2026-12-23T22:15:59.000Z"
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
            "price": 2688.7798,
            "previousClose": 2676.8665,
            "change": 11.913299999999708,
            "changePct": 0.4450464750483339,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2689.7644,
            "dayLow": 2669.7664,
            "volume": 0,
            "marketTime": "2026-12-23T21:30:08.000Z"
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
            "price": 35274.84,
            "previousClose": 34952.24,
            "change": 322.59999999999854,
            "changePct": 0.9229737493219278,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35322.9,
            "dayLow": 34981.54,
            "volume": 246126308,
            "marketTime": "2026-12-23T21:20:01.000Z"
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
            "price": 70770.78,
            "previousClose": 70671.15,
            "change": 99.63000000000466,
            "changePct": 0.1409769050029675,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70998.45,
            "dayLow": 70566.28,
            "volume": 100436702,
            "marketTime": "2026-12-23T21:26:37.000Z"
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
            "price": 10907.42,
            "previousClose": 10802.32,
            "change": 105.10000000000036,
            "changePct": 0.9729391464055903,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10947.92,
            "dayLow": 10802.94,
            "volume": 0,
            "marketTime": "2026-12-23T16:35:30.000Z"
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
            "price": 8355.68,
            "previousClose": 8267.09,
            "change": 88.59000000000015,
            "changePct": 1.0715983496006471,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-23T17:05:02.000Z"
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
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-23T17:00:00.000Z"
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
            "price": 60492.25,
            "previousClose": 60196.63,
            "change": 295.6200000000026,
            "changePct": 0.4910906142088064,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61036.02,
            "dayLow": 60390.58,
            "volume": 0,
            "marketTime": "2026-12-24T02:19:55.000Z"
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
            "price": 22591.57,
            "previousClose": 22593.49,
            "change": -1.9200000000018917,
            "changePct": -0.008498023103123472,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22625.24,
            "dayLow": 22512.29,
            "volume": 0,
            "marketTime": "2026-12-24T02:19:54.000Z"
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
            "price": 3572.9402,
            "previousClose": 3578.6267,
            "change": -5.686499999999796,
            "changePct": -0.1589017373619829,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3579.7766,
            "dayLow": 3568.723,
            "volume": 2566711912,
            "marketTime": "2026-12-24T02:19:55.000Z"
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
            "price": 10459.739,
            "previousClose": 10437.285,
            "change": 22.453999999999724,
            "changePct": 0.21513257518597723,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10494.346,
            "dayLow": 10442.429,
            "volume": 1033938974,
            "marketTime": "2026-12-24T02:19:55.000Z"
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
            "price": 5263.2,
            "previousClose": 5223.44,
            "change": 39.76000000000022,
            "changePct": 0.7611842004502822,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5297.6,
            "dayLow": 5236.93,
            "volume": 78752,
            "marketTime": "2026-12-24T02:14:50.000Z"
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
            "price": 9040.2,
            "previousClose": 8968.5,
            "change": 71.70000000000073,
            "changePct": 0.7994647934437278,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9041,
            "dayLow": 8968.5,
            "volume": 0,
            "marketTime": "2026-12-24T02:14:44.000Z"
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
            "price": 3638.3,
            "previousClose": 3618.6,
            "change": 19.700000000000273,
            "changePct": 0.5444094401149692,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3644.3,
            "dayLow": 3621.4,
            "volume": 8982,
            "marketTime": "2026-12-24T02:24:52.000Z"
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
            "price": 42.24,
            "previousClose": 41.807,
            "change": 0.43299999999999983,
            "changePct": 1.0357117229172144,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 42.405,
            "dayLow": 41.85,
            "volume": 3572,
            "marketTime": "2026-12-24T02:24:52.000Z"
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
            "price": 1356.5,
            "previousClose": 1343.4,
            "change": 13.099999999999909,
            "changePct": 0.9751377102873238,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1357.3,
            "dayLow": 1337.2,
            "volume": 2069,
            "marketTime": "2026-12-24T02:24:23.000Z"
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
            "price": 926,
            "previousClose": 917.6,
            "change": 8.399999999999977,
            "changePct": 0.9154315605928485,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 927,
            "dayLow": 913.5,
            "volume": 433,
            "marketTime": "2026-12-24T02:23:33.000Z"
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
            "price": 5.5005,
            "previousClose": 5.4715,
            "change": 0.028999999999999915,
            "changePct": 0.5300191903499939,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.508,
            "dayLow": 5.473,
            "volume": 2931,
            "marketTime": "2026-12-24T02:24:46.000Z"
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
            "price": 47176.35,
            "previousClose": 47000.47,
            "change": 175.87999999999738,
            "changePct": 0.37420902386720256,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47193.61,
            "dayLow": 46905.84,
            "volume": 20637835264,
            "marketTime": "2026-12-24T02:34:49.000Z"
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
            "price": 1532.42,
            "previousClose": 1524.096,
            "change": 8.32400000000007,
            "changePct": 0.5461598219534773,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1534.187,
            "dayLow": 1520.573,
            "volume": 8133185536,
            "marketTime": "2026-12-24T02:34:53.000Z"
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
            "price": 59.17,
            "previousClose": 59.146927,
            "change": 0.023073000000003674,
            "changePct": 0.039009634431225265,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.206306,
            "dayLow": 58.813927,
            "volume": 2601605632,
            "marketTime": "2026-12-24T02:34:54.000Z"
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
            "price": 0.7744,
            "previousClose": 0.7745851,
            "change": -0.00018510000000004911,
            "changePct": -0.023896664162536704,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.77543,
            "dayLow": 0.7716788,
            "volume": 1238936192,
            "marketTime": "2026-12-24T02:34:51.000Z"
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
            "price": 453.76,
            "previousClose": 453.4993,
            "change": 0.2606999999999857,
            "changePct": 0.0574863070350904,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 454.1958,
            "dayLow": 451.9018,
            "volume": 626209664,
            "marketTime": "2026-12-24T02:34:48.000Z"
          }
        }
      ]
    }
  ]
};
