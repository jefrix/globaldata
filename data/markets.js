window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-09T01:51:01.641Z",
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
            "price": 50738.8,
            "previousClose": 50420.61,
            "change": 318.1900000000023,
            "changePct": 0.6310713019933759,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50771.34,
            "dayLow": 50262.12,
            "volume": 539156618,
            "marketTime": "2026-12-08T21:30:37.000Z"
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
            "price": 7257.08,
            "previousClose": 7222.54,
            "change": 34.539999999999964,
            "changePct": 0.4782251119412279,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7270.1,
            "dayLow": 7204.89,
            "volume": 3050025000,
            "marketTime": "2026-12-08T21:27:48.000Z"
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
            "price": 24026.105,
            "previousClose": 23826.035,
            "change": 200.0699999999997,
            "changePct": 0.8397116851377064,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24086.846,
            "dayLow": 23804.6,
            "volume": 7790792000,
            "marketTime": "2026-12-08T22:15:59.000Z"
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
            "price": 2716.4946,
            "previousClose": 2725.2556,
            "change": -8.760999999999967,
            "changePct": -0.3214744334439664,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2730.8005,
            "dayLow": 2702.9534,
            "volume": 0,
            "marketTime": "2026-12-08T21:30:07.000Z"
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
            "price": 35425.11,
            "previousClose": 35298.12,
            "change": 126.98999999999796,
            "changePct": 0.35976420273940357,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35471.87,
            "dayLow": 35193.94,
            "volume": 238030273,
            "marketTime": "2026-12-08T21:20:01.000Z"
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
            "price": 167726.17,
            "previousClose": 168866.78,
            "change": -1140.609999999986,
            "changePct": -0.6754496058964268,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-09T01:32:17.000Z"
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
            "price": 70871.57,
            "previousClose": 70972.5,
            "change": -100.92999999999302,
            "changePct": -0.14221001091971258,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71632.76,
            "dayLow": 70825.88,
            "volume": 202128210,
            "marketTime": "2026-12-08T21:26:01.000Z"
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
            "price": 10951.74,
            "previousClose": 10976.93,
            "change": -25.19000000000051,
            "changePct": -0.22948128484011932,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 11025.61,
            "dayLow": 10930.07,
            "volume": 0,
            "marketTime": "2026-12-08T16:35:30.000Z"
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
            "price": 25758.99,
            "previousClose": 25799.36,
            "change": -40.36999999999898,
            "changePct": -0.15647674981084406,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25984.54,
            "dayLow": 25683.14,
            "volume": 0,
            "marketTime": "2026-12-08T17:00:00.000Z"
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
            "price": 8310.46,
            "previousClose": 8346.75,
            "change": -36.29000000000087,
            "changePct": -0.43478000419325935,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-08T17:05:02.000Z"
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
            "price": 6173.87,
            "previousClose": 6188.39,
            "change": -14.520000000000437,
            "changePct": -0.23463291744703282,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-08T17:00:00.000Z"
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
            "price": 59426.16,
            "previousClose": 60012.33,
            "change": -586.1699999999983,
            "changePct": -0.9767492780233632,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 59648.64,
            "dayLow": 59111.52,
            "volume": 0,
            "marketTime": "2026-12-09T01:35:55.000Z"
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
            "price": 22386.36,
            "previousClose": 22552.78,
            "change": -166.41999999999825,
            "changePct": -0.7379134634399762,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22415.96,
            "dayLow": 22352.51,
            "volume": 0,
            "marketTime": "2026-12-09T01:35:58.000Z"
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
            "price": 3630.322,
            "previousClose": 3639.5947,
            "change": -9.272699999999986,
            "changePct": -0.2547728734740708,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3634.2297,
            "dayLow": 3626.3403,
            "volume": 662012804,
            "marketTime": "2026-12-09T01:36:00.000Z"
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
            "price": 10685.626,
            "previousClose": 10768.176,
            "change": -82.54999999999927,
            "changePct": -0.7666107983376134,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10694.354,
            "dayLow": 10669.781,
            "volume": 2173079233,
            "marketTime": "2026-12-09T01:35:58.000Z"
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
            "price": 5263.62,
            "previousClose": 5328.41,
            "change": -64.78999999999996,
            "changePct": -1.2159349599599123,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5309.76,
            "dayLow": 5227.81,
            "volume": 63906,
            "marketTime": "2026-12-09T01:30:50.000Z"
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
            "price": 9089.3,
            "previousClose": 9135.8,
            "change": -46.5,
            "changePct": -0.508986624050439,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9135.8,
            "dayLow": 9085.8,
            "volume": 0,
            "marketTime": "2026-12-09T01:30:45.000Z"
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
            "price": 25935.35,
            "previousClose": 25698.9,
            "change": 236.4499999999971,
            "changePct": 0.9200782912887208,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 26142.05,
            "dayLow": 25873.95,
            "volume": 0,
            "marketTime": "2026-12-08T10:12:03.000Z"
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
            "price": 84539.02,
            "previousClose": 83796.9,
            "change": 742.1200000000099,
            "changePct": 0.8856174870430886,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 85230.97,
            "dayLow": 84325.91,
            "volume": 0,
            "marketTime": "2026-12-08T10:12:27.000Z"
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
            "price": 3772.2,
            "previousClose": 3797.1,
            "change": -24.90000000000009,
            "changePct": -0.6557636090700822,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3796.1,
            "dayLow": 3767.8,
            "volume": 10517,
            "marketTime": "2026-12-09T01:40:56.000Z"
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
            "price": 44.73,
            "previousClose": 45.352,
            "change": -0.6219999999999999,
            "changePct": -1.371494090668548,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 45.385,
            "dayLow": 44.39,
            "volume": 4494,
            "marketTime": "2026-12-09T01:40:51.000Z"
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
            "price": 1321.7,
            "previousClose": 1328.9,
            "change": -7.2000000000000455,
            "changePct": -0.5418014899541007,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1336.9,
            "dayLow": 1320.1,
            "volume": 1153,
            "marketTime": "2026-12-09T01:40:55.000Z"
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
            "price": 932.5,
            "previousClose": 933.8,
            "change": -1.2999999999999545,
            "changePct": -0.13921610623259312,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 941,
            "dayLow": 930,
            "volume": 317,
            "marketTime": "2026-12-09T01:39:15.000Z"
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
            "price": 5.5665,
            "previousClose": 5.5805,
            "change": -0.014000000000000234,
            "changePct": -0.2508735776364167,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.581,
            "dayLow": 5.5405,
            "volume": 2044,
            "marketTime": "2026-12-09T01:40:55.000Z"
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
            "price": 47640.83,
            "previousClose": 47294.383,
            "change": 346.4470000000001,
            "changePct": 0.7325330790339312,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47538.734,
            "dayLow": 47294.383,
            "volume": 26216736768,
            "marketTime": "2026-12-09T01:50:59.000Z"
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
            "price": 1432.29,
            "previousClose": 1428.6082,
            "change": 3.6818000000000666,
            "changePct": 0.25771936630351605,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1433.9802,
            "dayLow": 1425.6577,
            "volume": 9748445184,
            "marketTime": "2026-12-09T01:50:56.000Z"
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
            "price": 59.97,
            "previousClose": 59.65107,
            "change": 0.3189300000000017,
            "changePct": 0.5346593112244286,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.05095,
            "dayLow": 59.65107,
            "volume": 2459744256,
            "marketTime": "2026-12-09T01:50:52.000Z"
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
            "price": 0.7906,
            "previousClose": 0.7889355,
            "change": 0.0016644999999999577,
            "changePct": 0.21098049206810413,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7905743,
            "dayLow": 0.7880934,
            "volume": 1333015168,
            "marketTime": "2026-12-09T01:50:54.000Z"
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
            "price": 446.71,
            "previousClose": 446.01346,
            "change": 0.6965399999999704,
            "changePct": 0.1561701747745394,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 447.97528,
            "dayLow": 445.13535,
            "volume": 834270528,
            "marketTime": "2026-12-09T01:50:38.000Z"
          }
        }
      ]
    }
  ]
};
