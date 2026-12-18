window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-18T15:44:51.147Z",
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
            "price": 49501.62,
            "previousClose": 48973.79,
            "change": 527.8300000000017,
            "changePct": 1.0777805842676291,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49511.81,
            "dayLow": 49019.63,
            "volume": 244112885,
            "marketTime": "2026-12-18T15:44:49.000Z"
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
            "price": 7257.67,
            "previousClose": 7196.6,
            "change": 61.06999999999971,
            "changePct": 0.8485951699413571,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7258.66,
            "dayLow": 7181.06,
            "volume": 1025176000,
            "marketTime": "2026-12-18T15:44:50.000Z"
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
            "price": 24605.318,
            "previousClose": 24420.176,
            "change": 185.14199999999983,
            "changePct": 0.7581517840002456,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24614.877,
            "dayLow": 24312.744,
            "volume": 2953963000,
            "marketTime": "2026-12-18T15:44:49.000Z"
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
            "price": 2687.6643,
            "previousClose": 2667.8628,
            "change": 19.801500000000033,
            "changePct": 0.7422233257272464,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2688.504,
            "dayLow": 2654.6687,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:45.000Z"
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
            "price": 34787.34,
            "previousClose": 34530.09,
            "change": 257.25,
            "changePct": 0.745002402252644,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34787.34,
            "dayLow": 34446.75,
            "volume": 93216520,
            "marketTime": "2026-12-18T15:44:31.000Z"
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
            "price": 164420.52,
            "previousClose": 165026.19,
            "change": -605.6700000000128,
            "changePct": -0.3670144720665324,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 165024.98,
            "dayLow": 163721.62,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:31.000Z"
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
            "price": 68438.67,
            "previousClose": 68198.43,
            "change": 240.24000000000524,
            "changePct": 0.3522661738694062,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68440.64,
            "dayLow": 68064.66,
            "volume": 11438476,
            "marketTime": "2026-12-18T15:24:49.000Z"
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
            "price": 10673.08,
            "previousClose": 10596.25,
            "change": 76.82999999999993,
            "changePct": 0.7250678306004477,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10679.24,
            "dayLow": 10588.37,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:49.000Z"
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
            "price": 25435.25,
            "previousClose": 25175.51,
            "change": 259.7400000000016,
            "changePct": 1.0317169344335095,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25438.69,
            "dayLow": 25156.29,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:49.000Z"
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
            "price": 8149.83,
            "previousClose": 8074.45,
            "change": 75.38000000000011,
            "changePct": 0.9335620382812465,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8159.03,
            "dayLow": 8057.04,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:45.000Z"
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
            "price": 6109.69,
            "previousClose": 6051.28,
            "change": 58.409999999999854,
            "changePct": 0.9652503272034985,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6113.33,
            "dayLow": 6037.41,
            "volume": 0,
            "marketTime": "2026-12-18T15:29:30.000Z"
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
            "price": 60482.35,
            "previousClose": 59765.96,
            "change": 716.3899999999994,
            "changePct": 1.1986589021576821,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60915.44,
            "dayLow": 60168.13,
            "volume": 0,
            "marketTime": "2026-12-18T06:45:03.000Z"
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
            "price": 22006.64,
            "previousClose": 21956.8,
            "change": 49.840000000000146,
            "changePct": 0.22699118268600227,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22194.42,
            "dayLow": 21929.93,
            "volume": 0,
            "marketTime": "2026-12-18T08:09:08.000Z"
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
            "price": 3619.74,
            "previousClose": 3622.14,
            "change": -2.400000000000091,
            "changePct": -0.06625917275423068,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3641.237,
            "dayLow": 3603.734,
            "volume": 3646229336,
            "marketTime": "2026-12-18T07:00:24.000Z"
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
            "price": 10722.548,
            "previousClose": 10806.2,
            "change": -83.65200000000004,
            "changePct": -0.7741111584090619,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10917.909,
            "dayLow": 10692.828,
            "volume": 1567154181,
            "marketTime": "2026-12-18T08:29:07.000Z"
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
            "price": 5150.48,
            "previousClose": 5153.66,
            "change": -3.180000000000291,
            "changePct": -0.06170372123889219,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5236.44,
            "dayLow": 5113.76,
            "volume": 227718,
            "marketTime": "2026-12-18T11:05:40.000Z"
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
            "price": 8788.3,
            "previousClose": 8721.8,
            "change": 66.5,
            "changePct": 0.7624572909261851,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8799.1,
            "dayLow": 8724.4,
            "volume": 0,
            "marketTime": "2026-12-18T06:00:45.000Z"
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
            "price": 25728.55,
            "previousClose": 25666.7,
            "change": 61.849999999998545,
            "changePct": 0.24097371302114626,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25819.6,
            "dayLow": 25543.3,
            "volume": 0,
            "marketTime": "2026-12-18T10:11:20.000Z"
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
            "price": 83912.12,
            "previousClose": 83537.3,
            "change": 374.81999999999243,
            "changePct": 0.4486857966441248,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83987.3,
            "dayLow": 83170.22,
            "volume": 0,
            "marketTime": "2026-12-18T10:12:21.000Z"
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
            "price": 3653,
            "previousClose": 3734.6,
            "change": -81.59999999999991,
            "changePct": -2.1849729556043465,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3731.8,
            "dayLow": 3644.2,
            "volume": 74165,
            "marketTime": "2026-12-18T15:34:30.000Z"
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
            "price": 42.575,
            "previousClose": 43.722,
            "change": -1.1469999999999985,
            "changePct": -2.6233932573990177,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.655,
            "dayLow": 42.325,
            "volume": 20995,
            "marketTime": "2026-12-18T15:34:41.000Z"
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
            "price": 1308.9,
            "previousClose": 1319.3,
            "change": -10.399999999999864,
            "changePct": -0.788296824073362,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1322,
            "dayLow": 1291.7,
            "volume": 17996,
            "marketTime": "2026-12-18T15:34:42.000Z"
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
            "price": 909,
            "previousClose": 923.5,
            "change": -14.5,
            "changePct": -1.570113697888468,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 922.5,
            "dayLow": 900,
            "volume": 3020,
            "marketTime": "2026-12-18T15:34:42.000Z"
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
            "price": 5.432,
            "previousClose": 5.481,
            "change": -0.04899999999999949,
            "changePct": -0.8939974457215742,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.509,
            "dayLow": 5.426,
            "volume": 17930,
            "marketTime": "2026-12-18T15:34:43.000Z"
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
            "price": 44877.96,
            "previousClose": 44769.47,
            "change": 108.48999999999796,
            "changePct": 0.24233032019364528,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45415.117,
            "dayLow": 43881.867,
            "volume": 26301163520,
            "marketTime": "2026-12-18T15:44:46.000Z"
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
            "price": 1472.24,
            "previousClose": 1435.1484,
            "change": 37.09159999999997,
            "changePct": 2.5845132113166813,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1475.0834,
            "dayLow": 1415.6372,
            "volume": 11240951808,
            "marketTime": "2026-12-18T15:44:44.000Z"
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
            "price": 55.79,
            "previousClose": 55.9912,
            "change": -0.20120000000000005,
            "changePct": -0.3593421823429397,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 56.6504,
            "dayLow": 54.6619,
            "volume": 2514741248,
            "marketTime": "2026-12-18T15:44:46.000Z"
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
            "price": 0.7583,
            "previousClose": 0.7610628,
            "change": -0.002762800000000065,
            "changePct": -0.36301866284885626,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7728314,
            "dayLow": 0.7489175,
            "volume": 1782385024,
            "marketTime": "2026-12-18T15:44:45.000Z"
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
            "price": 438.01,
            "previousClose": 434.7941,
            "change": 3.2158999999999764,
            "changePct": 0.7396374513821545,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 439.9352,
            "dayLow": 428.6068,
            "volume": 710847296,
            "marketTime": "2026-12-18T15:44:17.000Z"
          }
        }
      ]
    }
  ]
};
