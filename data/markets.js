window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-08T11:20:28.448Z",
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
            "price": 50420.61,
            "previousClose": 50760.8,
            "change": -340.1900000000023,
            "changePct": -0.6701825030338416,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50905.92,
            "dayLow": 50322.21,
            "volume": 613189506,
            "marketTime": "2026-12-07T21:48:23.000Z"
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
            "price": 7222.54,
            "previousClose": 7297.07,
            "change": -74.52999999999975,
            "changePct": -1.0213688507853118,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7265.63,
            "dayLow": 7200.67,
            "volume": 3197399000,
            "marketTime": "2026-12-07T21:37:39.000Z"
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
            "price": 23826.035,
            "previousClose": 24186.78,
            "change": -360.744999999999,
            "changePct": -1.4914965944205842,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23971.643,
            "dayLow": 23720.295,
            "volume": 8221011000,
            "marketTime": "2026-12-07T22:15:59.000Z"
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
            "price": 2725.256,
            "previousClose": 2772.91,
            "change": -47.653999999999996,
            "changePct": -1.7185555968278814,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2768.134,
            "dayLow": 2720.942,
            "volume": 0,
            "marketTime": "2026-12-07T21:30:07.000Z"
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
            "price": 35298.12,
            "previousClose": 35458.8,
            "change": -160.6800000000003,
            "changePct": -0.4531456225252977,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35673.9,
            "dayLow": 35230.52,
            "volume": 293585338,
            "marketTime": "2026-12-07T21:20:00.000Z"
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
            "price": 168866.78,
            "previousClose": 170284.48,
            "change": -1417.7000000000116,
            "changePct": -0.8325479808847005,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-07T21:18:00.000Z"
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
            "price": 70972.5,
            "previousClose": 71555.7,
            "change": -583.1999999999971,
            "changePct": -0.8150294106549123,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-07T21:26:03.000Z"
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
            "price": 10970.08,
            "previousClose": 10976.93,
            "change": -6.850000000000364,
            "changePct": -0.062403604650848314,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 11025.61,
            "dayLow": 10964.08,
            "volume": 0,
            "marketTime": "2026-12-08T11:05:16.000Z"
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
            "price": 25799.46,
            "previousClose": 25799.36,
            "change": 0.09999999999854481,
            "changePct": 0.00038760651426448096,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25984.54,
            "dayLow": 25793.88,
            "volume": 0,
            "marketTime": "2026-12-08T11:05:27.000Z"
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
            "price": 8368.77,
            "previousClose": 8346.75,
            "change": 22.020000000000437,
            "changePct": 0.263815257435534,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8406.46,
            "dayLow": 8365.63,
            "volume": 0,
            "marketTime": "2026-12-08T11:05:15.000Z"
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
            "price": 6215.76,
            "previousClose": 6188.39,
            "change": 27.36999999999989,
            "changePct": 0.44227981752927475,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6246.34,
            "dayLow": 6211.57,
            "volume": null,
            "marketTime": "2026-12-08T11:05:15.000Z"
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
            "price": 60012.33,
            "previousClose": 59623.36,
            "change": 388.97000000000116,
            "changePct": 0.6523785308308709,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60012.33,
            "dayLow": 58608.7,
            "volume": 0,
            "marketTime": "2026-12-08T06:45:03.000Z"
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
            "price": 22552.78,
            "previousClose": 22272.5,
            "change": 280.27999999999884,
            "changePct": 1.2584128409473514,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22612.6,
            "dayLow": 22315.63,
            "volume": 0,
            "marketTime": "2026-12-08T08:08:34.000Z"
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
            "price": 3639.595,
            "previousClose": 3618.69,
            "change": 20.904999999999745,
            "changePct": 0.5776952433062723,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3644.407,
            "dayLow": 3583.173,
            "volume": 3415024740,
            "marketTime": "2026-12-08T07:00:24.000Z"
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
            "price": 10768.176,
            "previousClose": 10701.1,
            "change": 67.07599999999911,
            "changePct": 0.6268140658436899,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10823.065,
            "dayLow": 10502.201,
            "volume": 1387914702,
            "marketTime": "2026-12-08T08:29:31.000Z"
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
            "price": 5328.41,
            "previousClose": 5223.94,
            "change": 104.47000000000025,
            "changePct": 1.9998315447727244,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5328.41,
            "dayLow": 5105.98,
            "volume": 197202,
            "marketTime": "2026-12-08T06:30:40.000Z"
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
            "price": 9135.8,
            "previousClose": 9161.9,
            "change": -26.100000000000364,
            "changePct": -0.2848754079394052,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9175.1,
            "dayLow": 9128.6,
            "volume": 0,
            "marketTime": "2026-12-08T06:07:45.000Z"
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
            "price": 84406.94,
            "previousClose": 83796.9,
            "change": 610.0400000000081,
            "changePct": 0.727998291106244,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 85230.97,
            "dayLow": 84325.91,
            "volume": null,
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
            "price": 3809.2,
            "previousClose": 3784.8,
            "change": 24.399999999999636,
            "changePct": 0.6446839991545031,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3820.9,
            "dayLow": 3786.6,
            "volume": 36216,
            "marketTime": "2026-12-08T11:10:23.000Z"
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
            "price": 45.74,
            "previousClose": 45.062,
            "change": 0.6780000000000044,
            "changePct": 1.5045936709422671,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 46.215,
            "dayLow": 45.21,
            "volume": 12353,
            "marketTime": "2026-12-08T11:10:08.000Z"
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
            "price": 1344.3,
            "previousClose": 1343.5,
            "change": 0.7999999999999545,
            "changePct": 0.059545962039445816,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1366.2,
            "dayLow": 1341.2,
            "volume": 5431,
            "marketTime": "2026-12-08T11:10:22.000Z"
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
            "price": 938,
            "previousClose": 951,
            "change": -13,
            "changePct": -1.3669821240799158,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 962.5,
            "dayLow": 937.5,
            "volume": 1760,
            "marketTime": "2026-12-08T11:10:24.000Z"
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
            "price": 5.6185,
            "previousClose": 5.5465,
            "change": 0.07200000000000006,
            "changePct": 1.2981159289642128,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.661,
            "dayLow": 5.5595,
            "volume": 11034,
            "marketTime": "2026-12-08T11:10:22.000Z"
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
            "price": 47816.1,
            "previousClose": 47401.727,
            "change": 414.3729999999996,
            "changePct": 0.874172791214969,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47939.355,
            "dayLow": 46555.207,
            "volume": 35407454208,
            "marketTime": "2026-12-08T11:20:23.000Z"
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
            "price": 1459.29,
            "previousClose": 1441.9761,
            "change": 17.313899999999876,
            "changePct": 1.200706447215032,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1460.4426,
            "dayLow": 1424.389,
            "volume": 11874148352,
            "marketTime": "2026-12-08T11:20:23.000Z"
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
            "price": 60.19,
            "previousClose": 59.237026,
            "change": 0.9529739999999975,
            "changePct": 1.6087472048309743,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.32431,
            "dayLow": 58.825966,
            "volume": 3336166656,
            "marketTime": "2026-12-08T11:20:20.000Z"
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
            "price": 0.7971,
            "previousClose": 0.78780943,
            "change": 0.009290569999999998,
            "changePct": 1.1792915451646724,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.79858094,
            "dayLow": 0.7831772,
            "volume": 1890258048,
            "marketTime": "2026-12-08T11:20:25.000Z"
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
            "price": 449.67,
            "previousClose": 450.51587,
            "change": -0.8458699999999908,
            "changePct": -0.18775587195185617,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 453.06955,
            "dayLow": 444.39395,
            "volume": 1029307392,
            "marketTime": "2026-12-08T11:20:16.000Z"
          }
        }
      ]
    }
  ]
};
