window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-27T16:06:54.311Z",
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
            "previousClose": 25028.963,
            "change": 158.18700000000172,
            "changePct": 0.6320157970587983,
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
            "dayHigh": 8388.84,
            "dayLow": 8368.05,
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
            "price": 60245.04,
            "previousClose": 60615.4,
            "change": -370.3600000000006,
            "changePct": -0.6109998449238982,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60722.85,
            "dayLow": 60153.62,
            "volume": 0,
            "marketTime": "2026-12-25T06:45:03.000Z"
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
            "price": 22697.41,
            "previousClose": 22593.5,
            "change": 103.90999999999985,
            "changePct": 0.4599110363600144,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22697.41,
            "dayLow": 22512.29,
            "volume": 0,
            "marketTime": "2026-12-24T04:09:14.000Z"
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
            "price": 3557.737,
            "previousClose": 3583.72,
            "change": -25.98299999999972,
            "changePct": -0.7250287410846752,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3600.393,
            "dayLow": 3555.592,
            "volume": 4266460232,
            "marketTime": "2026-12-25T07:00:19.000Z"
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
            "price": 10310.053,
            "previousClose": 10478.1,
            "change": -168.04700000000048,
            "changePct": -1.603792672335638,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10519.891,
            "dayLow": 10310.053,
            "volume": 1606207826,
            "marketTime": "2026-12-25T08:29:37.000Z"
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
            "price": 5246.43,
            "previousClose": 5223.44,
            "change": 22.99000000000069,
            "changePct": 0.4401314076547389,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5297.6,
            "dayLow": 5230.48,
            "volume": 166544,
            "marketTime": "2026-12-24T11:05:40.000Z"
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
            "price": 3651.5,
            "previousClose": 3646.7,
            "change": 4.800000000000182,
            "changePct": 0.13162585351139885,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3677.6,
            "dayLow": 3621.4,
            "volume": 61849,
            "marketTime": "2026-12-24T18:44:57.000Z"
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
            "price": 42.81,
            "previousClose": 42.753,
            "change": 0.05700000000000216,
            "changePct": 0.13332397726475842,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.065,
            "dayLow": 41.85,
            "volume": 25240,
            "marketTime": "2026-12-24T18:44:59.000Z"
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
            "price": 1377.6,
            "previousClose": 1378.4,
            "change": -0.8000000000001819,
            "changePct": -0.058038305281498975,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1393.8,
            "dayLow": 1337.2,
            "volume": 18067,
            "marketTime": "2026-12-24T18:44:50.000Z"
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
            "previousClose": 929.6,
            "change": -1.6000000000000227,
            "changePct": -0.17211703958692154,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 945.5,
            "dayLow": 913.5,
            "volume": 3005,
            "marketTime": "2026-12-24T18:44:55.000Z"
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
            "price": 5.5125,
            "previousClose": 5.5135,
            "change": -0.0009999999999994458,
            "changePct": -0.01813729935611582,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.548,
            "dayLow": 5.473,
            "volume": 19813,
            "marketTime": "2026-12-24T18:44:55.000Z"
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
            "price": 49967.78,
            "previousClose": 49297.465,
            "change": 670.3150000000023,
            "changePct": 1.3597352318217628,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 50029.508,
            "dayLow": 49126.22,
            "volume": 13569809408,
            "marketTime": "2026-12-27T16:06:50.000Z"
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
            "price": 1599,
            "previousClose": 1578.0779,
            "change": 20.9221,
            "changePct": 1.3257964007987184,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1600.0875,
            "dayLow": 1574.6176,
            "volume": 4813095424,
            "marketTime": "2026-12-27T16:06:50.000Z"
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
            "price": 60.84,
            "previousClose": 59.9265,
            "change": 0.9135000000000062,
            "changePct": 1.5243673500037649,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.7835,
            "dayLow": 59.5191,
            "volume": 932087104,
            "marketTime": "2026-12-27T16:06:52.000Z"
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
            "price": 0.8046,
            "previousClose": 0.8038507,
            "change": 0.0007492999999999528,
            "changePct": 0.09321382689595875,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.8086234,
            "dayLow": 0.7978979,
            "volume": 655295744,
            "marketTime": "2026-12-27T16:06:47.000Z"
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
            "price": 470.23,
            "previousClose": 466.57996,
            "change": 3.65003999999999,
            "changePct": 0.7822967793130227,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 470.8188,
            "dayLow": 465.12253,
            "volume": 503794688,
            "marketTime": "2026-12-27T16:06:21.000Z"
          }
        }
      ]
    }
  ]
};
