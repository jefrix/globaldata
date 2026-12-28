window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-28T02:06:48.809Z",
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
            "price": 50539.15,
            "previousClose": 50106.5,
            "change": 432.65000000000146,
            "changePct": 0.8634608284354355,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50554.51,
            "dayLow": 50223.47,
            "volume": 233653745,
            "marketTime": "2026-12-24T18:50:51.000Z"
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
            "price": 7430.93,
            "previousClose": 7378.44,
            "change": 52.49000000000069,
            "changePct": 0.7113969890654487,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7436.59,
            "dayLow": 7393.87,
            "volume": 1107468000,
            "marketTime": "2026-12-24T18:41:06.000Z"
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
            "price": 25187.15,
            "previousClose": 25029,
            "change": 158.15000000000146,
            "changePct": 0.6318670342402871,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25258.414,
            "dayLow": 25108.719,
            "volume": 6177668000,
            "marketTime": "2026-12-24T19:15:59.000Z"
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
            "price": 2701.397,
            "previousClose": 2688.78,
            "change": 12.616999999999734,
            "changePct": 0.4692462752623768,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2709.375,
            "dayLow": 2693.392,
            "volume": 0,
            "marketTime": "2026-12-24T18:22:02.000Z"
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
            "price": 35460.25,
            "previousClose": 35274.8,
            "change": 185.4499999999971,
            "changePct": 0.5257294159002944,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35546.96,
            "dayLow": 35347.62,
            "volume": 90358219,
            "marketTime": "2026-12-24T18:20:01.000Z"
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
            "previousClose": 165945,
            "change": 1042.4400000000023,
            "changePct": 0.6281840368796905,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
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
            "price": 70820.65,
            "previousClose": 70770.8,
            "change": 49.84999999999127,
            "changePct": 0.07043865549067026,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70972.24,
            "dayLow": 70618.17,
            "volume": 25315641,
            "marketTime": "2026-12-24T19:30:02.000Z"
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
            "price": 10938,
            "previousClose": 10907.4,
            "change": 30.600000000000364,
            "changePct": 0.2805434842400606,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10954.93,
            "dayLow": 10905.14,
            "volume": 0,
            "marketTime": "2026-12-24T16:28:01.000Z"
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
            "previousClose": 25939.9,
            "change": 365.7199999999975,
            "changePct": 1.409874363432386,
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
            "price": 8382.2,
            "previousClose": 8355.68,
            "change": 26.520000000000437,
            "changePct": 0.31738888995270803,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-24T17:05:02.000Z"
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
            "price": 6257.19,
            "previousClose": 6173.03,
            "change": 84.15999999999985,
            "changePct": 1.36334992702125,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-24T17:00:00.000Z"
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
            "price": 59936.39,
            "previousClose": 60245.04,
            "change": -308.65000000000146,
            "changePct": -0.5123243340862608,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60344.83,
            "dayLow": 59833.46,
            "volume": 0,
            "marketTime": "2026-12-28T01:51:45.000Z"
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
            "price": 22494.58,
            "previousClose": 22697.41,
            "change": -202.8299999999981,
            "changePct": -0.8936261890673788,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22684.93,
            "dayLow": 22489.39,
            "volume": 0,
            "marketTime": "2026-12-28T01:51:46.000Z"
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
            "price": 3549.4072,
            "previousClose": 3557.7366,
            "change": -8.329400000000078,
            "changePct": -0.23412076093548007,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3558.508,
            "dayLow": 3548.346,
            "volume": 1894653808,
            "marketTime": "2026-12-28T01:51:45.000Z"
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
            "price": 10249.193,
            "previousClose": 10310.053,
            "change": -60.86000000000058,
            "changePct": -0.5902976444447045,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10319.087,
            "dayLow": 10245.804,
            "volume": 3702050148,
            "marketTime": "2026-12-28T01:51:46.000Z"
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
            "price": 5181.15,
            "previousClose": 5246.43,
            "change": -65.28000000000065,
            "changePct": -1.2442746782097664,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5234.55,
            "dayLow": 5159.74,
            "volume": 69983,
            "marketTime": "2026-12-28T01:46:40.000Z"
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
            "price": 9026.9,
            "previousClose": 8968.5,
            "change": 58.399999999999636,
            "changePct": 0.6511679768077119,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9041,
            "dayLow": 8968.5,
            "volume": 0,
            "marketTime": "2026-12-24T04:46:44.000Z"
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
            "price": 25280.4,
            "previousClose": 25526,
            "change": -245.59999999999854,
            "changePct": -0.9621562328606069,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25496.25,
            "dayLow": 25253,
            "volume": 0,
            "marketTime": "2026-12-24T10:11:08.000Z"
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
            "price": 82179.2,
            "previousClose": 82965.3,
            "change": -786.1000000000058,
            "changePct": -0.9475045591349707,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82998.66,
            "dayLow": 82102.55,
            "volume": null,
            "marketTime": "2026-12-24T10:12:25.000Z"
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
            "price": 3624.4,
            "previousClose": 3646.7,
            "change": -22.299999999999727,
            "changePct": -0.6115117777716765,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3659.9,
            "dayLow": 3621,
            "volume": 11915,
            "marketTime": "2026-12-28T01:56:39.000Z"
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
            "price": 42.25,
            "previousClose": 42.753,
            "change": -0.5030000000000001,
            "changePct": -1.1765256239328237,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.225,
            "dayLow": 42.14,
            "volume": 4799,
            "marketTime": "2026-12-28T01:56:34.000Z"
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
            "price": 1376.3,
            "previousClose": 1378.4,
            "change": -2.1000000000001364,
            "changePct": -0.15235055136391004,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1390.5,
            "dayLow": 1367.5,
            "volume": 1578,
            "marketTime": "2026-12-28T01:56:44.000Z"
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
            "price": 924.5,
            "previousClose": 929.6,
            "change": -5.100000000000023,
            "changePct": -0.548623063683307,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 943.5,
            "dayLow": 921.5,
            "volume": 1214,
            "marketTime": "2026-12-28T01:56:29.000Z"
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
            "price": 5.4855,
            "previousClose": 5.5135,
            "change": -0.02799999999999958,
            "changePct": -0.5078443819715168,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.5855,
            "dayLow": 5.481,
            "volume": 8550,
            "marketTime": "2026-12-28T01:56:44.000Z"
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
            "price": 48727.18,
            "previousClose": 49241.266,
            "change": -514.086000000003,
            "changePct": -1.0440145872772704,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49326.066,
            "dayLow": 48737.785,
            "volume": 17550280704,
            "marketTime": "2026-12-28T02:06:37.000Z"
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
            "price": 1564.48,
            "previousClose": 1577.6466,
            "change": -13.166600000000017,
            "changePct": -0.8345722039397173,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1579.7827,
            "dayLow": 1563.1124,
            "volume": 6216900608,
            "marketTime": "2026-12-28T02:06:43.000Z"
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
            "price": 59.47,
            "previousClose": 59.747044,
            "change": -0.2770440000000036,
            "changePct": -0.4636949068141406,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.96555,
            "dayLow": 59.345943,
            "volume": 1275537536,
            "marketTime": "2026-12-28T02:06:41.000Z"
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
            "price": 0.7839,
            "previousClose": 0.7892675,
            "change": -0.0053674999999999695,
            "changePct": -0.680060942582834,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7912127,
            "dayLow": 0.7832202,
            "volume": 837915200,
            "marketTime": "2026-12-28T02:06:44.000Z"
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
            "price": 461.79,
            "previousClose": 464.1075,
            "change": -2.3174999999999955,
            "changePct": -0.49934551801037375,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 465.5479,
            "dayLow": 461.7179,
            "volume": 561964224,
            "marketTime": "2026-12-28T02:06:37.000Z"
          }
        }
      ]
    }
  ]
};
