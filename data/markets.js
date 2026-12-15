window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-15T06:34:57.199Z",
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
            "price": 48499.55,
            "previousClose": 48993.9,
            "change": -494.34999999999854,
            "changePct": -1.0090031616180761,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49144.18,
            "dayLow": 48495.06,
            "volume": 575213409,
            "marketTime": "2026-12-14T21:53:36.000Z"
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
            "price": 6984.58,
            "previousClose": 7066.17,
            "change": -81.59000000000015,
            "changePct": -1.1546566244514376,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7126.6,
            "dayLow": 6983.69,
            "volume": 3395065000,
            "marketTime": "2026-12-14T21:53:31.000Z"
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
            "price": 23308.75,
            "previousClose": 23587.96,
            "change": -279.2099999999991,
            "changePct": -1.1836971064899175,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23914.219,
            "dayLow": 23305.498,
            "volume": 7579645000,
            "marketTime": "2026-12-14T22:15:59.000Z"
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
            "price": 2620.578,
            "previousClose": 2646.16,
            "change": -25.58199999999988,
            "changePct": -0.9667593796293452,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2670.142,
            "dayLow": 2620.43,
            "volume": 0,
            "marketTime": "2026-12-14T21:32:02.000Z"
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
            "price": 34393.97,
            "previousClose": 34712,
            "change": -318.02999999999884,
            "changePct": -0.9161961281401211,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34766.01,
            "dayLow": 34389.84,
            "volume": 282690965,
            "marketTime": "2026-12-14T21:20:00.000Z"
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
            "price": 163550.44,
            "previousClose": 165174.38,
            "change": -1623.9400000000023,
            "changePct": -0.9831670020495928,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-14T21:18:00.000Z"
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
            "price": 68358.04,
            "previousClose": 69131.9,
            "change": -773.8600000000006,
            "changePct": -1.119396400214663,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-14T22:21:49.000Z"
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
            "price": 10757.71,
            "previousClose": 10790.9,
            "change": -33.19000000000051,
            "changePct": -0.3075739743672957,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10823.19,
            "dayLow": 10757.71,
            "volume": 0,
            "marketTime": "2026-12-14T16:35:30.000Z"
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
            "price": 25358.32,
            "previousClose": 25315.6,
            "change": 42.720000000001164,
            "changePct": 0.168749703739991,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25470.7,
            "dayLow": 25274.05,
            "volume": 0,
            "marketTime": "2026-12-14T17:00:00.000Z"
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
            "price": 8216.08,
            "previousClose": 8230.29,
            "change": -14.210000000000946,
            "changePct": -0.17265491252435752,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-14T17:05:02.000Z"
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
            "price": 6075.15,
            "previousClose": 6075.43,
            "change": -0.28000000000065484,
            "changePct": -0.004608727283511699,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-14T17:00:00.000Z"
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
            "price": 58207.11,
            "previousClose": 58683.56,
            "change": -476.4499999999971,
            "changePct": -0.8118968924175648,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58497.51,
            "dayLow": 57990.33,
            "volume": 0,
            "marketTime": "2026-12-15T06:19:55.000Z"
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
            "price": 22119.95,
            "previousClose": 22227.4,
            "change": -107.45000000000073,
            "changePct": -0.48341236491897716,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22167.57,
            "dayLow": 22010.56,
            "volume": 0,
            "marketTime": "2026-12-15T06:19:54.000Z"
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
            "price": 3633.095,
            "previousClose": 3629.1,
            "change": 3.994999999999891,
            "changePct": 0.1100823895731694,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3642.43,
            "dayLow": 3615.519,
            "volume": 3715478432,
            "marketTime": "2026-12-15T06:19:55.000Z"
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
            "price": 10776.315,
            "previousClose": 10684.4,
            "change": 91.91500000000087,
            "changePct": 0.8602729212683995,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10816.479,
            "dayLow": 10637.373,
            "volume": 4094125364,
            "marketTime": "2026-12-15T06:19:55.000Z"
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
            "price": 4991.53,
            "previousClose": 5131.24,
            "change": -139.71000000000004,
            "changePct": -2.722733686204505,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5105.4,
            "dayLow": 4899.99,
            "volume": 205274,
            "marketTime": "2026-12-15T06:14:50.000Z"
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
            "price": 8838.3,
            "previousClose": 8874.8,
            "change": -36.5,
            "changePct": -0.4112768738450444,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8865.7,
            "dayLow": 8806.9,
            "volume": 0,
            "marketTime": "2026-12-15T05:56:14.000Z"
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
            "price": 25889,
            "previousClose": 25931.5,
            "change": -42.5,
            "changePct": -0.16389333436168366,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 26050.2,
            "dayLow": 25815.25,
            "volume": 0,
            "marketTime": "2026-12-15T06:34:56.000Z"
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
            "price": 84348.23,
            "previousClose": 84602.55,
            "change": -254.32000000000698,
            "changePct": -0.3006055964034264,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84984.44,
            "dayLow": 84212.8,
            "volume": 0,
            "marketTime": "2026-12-15T06:19:55.000Z"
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
            "price": 3716,
            "previousClose": 3689.6,
            "change": 26.40000000000009,
            "changePct": 0.7155247181266287,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3729.8,
            "dayLow": 3673.3,
            "volume": 22118,
            "marketTime": "2026-12-15T06:24:53.000Z"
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
            "price": 42.59,
            "previousClose": 42.119,
            "change": 0.47100000000000364,
            "changePct": 1.1182601676203225,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 42.87,
            "dayLow": 41.895,
            "volume": 7026,
            "marketTime": "2026-12-15T06:24:26.000Z"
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
            "price": 1284.9,
            "previousClose": 1264.2,
            "change": 20.700000000000045,
            "changePct": 1.637399145704797,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1290.6,
            "dayLow": 1259.3,
            "volume": 4219,
            "marketTime": "2026-12-15T06:24:22.000Z"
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
            "price": 895.5,
            "previousClose": 880.6,
            "change": 14.899999999999977,
            "changePct": 1.6920281626163953,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 899.5,
            "dayLow": 875.5,
            "volume": 616,
            "marketTime": "2026-12-15T06:22:01.000Z"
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
            "price": 5.307,
            "previousClose": 5.3085,
            "change": -0.0015000000000000568,
            "changePct": -0.028256569652445263,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.343,
            "dayLow": 5.2625,
            "volume": 7812,
            "marketTime": "2026-12-15T06:24:47.000Z"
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
            "price": 44050.74,
            "previousClose": 45697.246,
            "change": -1646.5060000000012,
            "changePct": -3.6030748986492562,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45833.2,
            "dayLow": 44116.53,
            "volume": 27304982528,
            "marketTime": "2026-12-15T06:34:51.000Z"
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
            "price": 1371.08,
            "previousClose": 1383.2863,
            "change": -12.206300000000056,
            "changePct": -0.8824131345767001,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1392.7247,
            "dayLow": 1368.1765,
            "volume": 9267993600,
            "marketTime": "2026-12-15T06:34:54.000Z"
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
            "price": 55.14,
            "previousClose": 55.793827,
            "change": -0.6538269999999997,
            "changePct": -1.1718626148373004,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 55.847065,
            "dayLow": 54.923763,
            "volume": 2430160896,
            "marketTime": "2026-12-15T06:34:54.000Z"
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
            "price": 0.7375,
            "previousClose": 0.7449963,
            "change": -0.0074962999999999,
            "changePct": -1.0062197624337061,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7496315,
            "dayLow": 0.7353186,
            "volume": 1410571776,
            "marketTime": "2026-12-15T06:34:46.000Z"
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
            "price": 422.44,
            "previousClose": 434.7254,
            "change": -12.285399999999981,
            "changePct": -2.8260138469019713,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 435.8951,
            "dayLow": 422.1286,
            "volume": 818195456,
            "marketTime": "2026-12-15T06:34:49.000Z"
          }
        }
      ]
    }
  ]
};
