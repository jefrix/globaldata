window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-31T02:37:23.544Z",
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
            "price": 49962.51,
            "previousClose": 50455.94,
            "change": -493.4300000000003,
            "changePct": -0.9779423393955206,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50495.69,
            "dayLow": 49858.83,
            "volume": 366927464,
            "marketTime": "2026-12-30T21:32:20.000Z"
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
            "price": 7331.44,
            "previousClose": 7393.4,
            "change": -61.960000000000036,
            "changePct": -0.8380447426082728,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7401.7,
            "dayLow": 7300.64,
            "volume": 1974604000,
            "marketTime": "2026-12-30T21:31:57.000Z"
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
            "price": 24729.818,
            "previousClose": 24936.332,
            "change": -206.5139999999992,
            "changePct": -0.8281651046352737,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24999.65,
            "dayLow": 24565.922,
            "volume": 7001674000,
            "marketTime": "2026-12-30T22:15:59.000Z"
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
            "price": 2645.1746,
            "previousClose": 2686.3296,
            "change": -41.1550000000002,
            "changePct": -1.5320160266260774,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2685.6543,
            "dayLow": 2634.9631,
            "volume": 0,
            "marketTime": "2026-12-30T21:30:06.000Z"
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
            "price": 35318.87,
            "previousClose": 35533.16,
            "change": -214.29000000000087,
            "changePct": -0.6030704840211252,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35643.74,
            "dayLow": 35306.26,
            "volume": 223814399,
            "marketTime": "2026-12-30T21:20:01.000Z"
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
            "price": 168104.05,
            "previousClose": 168224.94,
            "change": -120.89000000001397,
            "changePct": -0.07186211509423869,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 168942.27,
            "dayLow": 167790.22,
            "volume": 0,
            "marketTime": "2026-12-30T21:20:00.000Z"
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
            "price": 70631.05,
            "previousClose": 70801.2,
            "change": -170.14999999999418,
            "changePct": -0.240320785523401,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71190.38,
            "dayLow": 70572.18,
            "volume": 65952280,
            "marketTime": "2026-12-30T21:26:01.000Z"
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
            "price": 10948.63,
            "previousClose": 10945.47,
            "change": 3.1599999999998545,
            "changePct": 0.028870391129845085,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10986.97,
            "dayLow": 10946.08,
            "volume": 0,
            "marketTime": "2026-12-30T16:35:30.000Z"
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
            "price": 26585.06,
            "previousClose": 26493.64,
            "change": 91.42000000000189,
            "changePct": 0.34506394742286034,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26648.7,
            "dayLow": 26536.95,
            "volume": 0,
            "marketTime": "2026-12-30T17:00:00.000Z"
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
            "price": 8405.01,
            "previousClose": 8396.09,
            "change": 8.920000000000073,
            "changePct": 0.10623992834760075,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-30T17:05:02.000Z"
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
            "price": 6311.32,
            "previousClose": 6296.88,
            "change": 14.4399999999996,
            "changePct": 0.22931991716531996,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-30T17:00:00.000Z"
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
            "price": 61060.46,
            "previousClose": 60755.81,
            "change": 304.65000000000146,
            "changePct": 0.5014335254521362,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61155.06,
            "dayLow": 60507.19,
            "volume": 0,
            "marketTime": "2026-12-30T06:45:03.000Z"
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
            "price": 22622.63,
            "previousClose": 22723.81,
            "change": -101.18000000000029,
            "changePct": -0.4452598397891915,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22678.6,
            "dayLow": 22564.56,
            "volume": 0,
            "marketTime": "2026-12-31T02:22:22.000Z"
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
            "price": 3582.1812,
            "previousClose": 3583.5686,
            "change": -1.3874000000000706,
            "changePct": -0.03871559763081054,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3590.1804,
            "dayLow": 3577.3203,
            "volume": 4217271512,
            "marketTime": "2026-12-31T02:22:20.000Z"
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
            "price": 10412.665,
            "previousClose": 10324.182,
            "change": 88.48300000000017,
            "changePct": 0.8570461078659808,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10416.543,
            "dayLow": 10301.854,
            "volume": 1625772530,
            "marketTime": "2026-12-31T02:22:22.000Z"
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
            "price": 5177.8,
            "previousClose": 5238.44,
            "change": -60.63999999999942,
            "changePct": -1.157596536373413,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5188.46,
            "dayLow": 5137.86,
            "volume": 170302,
            "marketTime": "2026-12-30T11:05:40.000Z"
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
            "price": 8978.6,
            "previousClose": 9075.8,
            "change": -97.19999999999891,
            "changePct": -1.0709799687079806,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9075.8,
            "dayLow": 8969.2,
            "volume": 0,
            "marketTime": "2026-12-31T02:17:15.000Z"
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
            "price": 25078.65,
            "previousClose": 25390.7,
            "change": -312.0499999999993,
            "changePct": -1.228993292819809,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25496.3,
            "dayLow": 25027.25,
            "volume": 0,
            "marketTime": "2026-12-30T10:11:23.000Z"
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
            "price": 81642.69,
            "previousClose": 82519.1,
            "change": -876.4100000000035,
            "changePct": -1.0620692663880282,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82940.27,
            "dayLow": 81465.57,
            "volume": null,
            "marketTime": "2026-12-30T10:12:27.000Z"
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
            "price": 3541.7,
            "previousClose": 3564.2,
            "change": -22.5,
            "changePct": -0.6312777060771001,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T02:04:58.000Z"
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
            "price": 40.66,
            "previousClose": 41.472,
            "change": -0.8120000000000047,
            "changePct": -1.957947530864209,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T02:04:55.000Z"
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
            "price": 1387.6,
            "previousClose": 1388.6,
            "change": -1,
            "changePct": -0.07201497911565606,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T02:04:28.000Z"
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
            "price": 901.5,
            "previousClose": 922.9,
            "change": -21.399999999999977,
            "changePct": -2.3187777657384308,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T02:02:48.000Z"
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
            "price": 5.527,
            "previousClose": 5.4355,
            "change": 0.09149999999999991,
            "changePct": 1.6833777941311732,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T02:04:57.000Z"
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
            "price": 50794.8,
            "previousClose": 49941.16,
            "change": 853.6399999999994,
            "changePct": 1.709291494230409,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 51566.57,
            "dayLow": 49927.26,
            "volume": 27303415808,
            "marketTime": "2026-12-31T02:37:19.000Z"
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
            "price": 1641.56,
            "previousClose": 1594.5442,
            "change": 47.0157999999999,
            "changePct": 2.9485416584877298,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1654.233,
            "dayLow": 1594.5442,
            "volume": 9692068864,
            "marketTime": "2026-12-31T02:37:19.000Z"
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
            "price": 61.12,
            "previousClose": 60.36486,
            "change": 0.7551399999999973,
            "changePct": 1.2509595814518535,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 61.87156,
            "dayLow": 60.32021,
            "volume": 2079566080,
            "marketTime": "2026-12-31T02:37:21.000Z"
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
            "price": 0.7671,
            "previousClose": 0.7568647,
            "change": 0.010235300000000058,
            "changePct": 1.3523288904873036,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7760906,
            "dayLow": 0.7555665,
            "volume": 1341057024,
            "marketTime": "2026-12-31T02:37:16.000Z"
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
            "price": 470.86,
            "previousClose": 463.3189,
            "change": 7.541100000000029,
            "changePct": 1.6276262418822174,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 474.3995,
            "dayLow": 463.3189,
            "volume": 753305024,
            "marketTime": "2026-12-31T02:36:59.000Z"
          }
        }
      ]
    }
  ]
};
