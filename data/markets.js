window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-31T17:09:18.898Z",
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
            "price": 49387.25,
            "previousClose": 49962.51,
            "change": -575.260000000002,
            "changePct": -1.1513833072037454,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49843.87,
            "dayLow": 49370.49,
            "volume": 118083483,
            "marketTime": "2026-12-31T17:09:17.000Z"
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
            "price": 7241.56,
            "previousClose": 7331.44,
            "change": -89.8799999999992,
            "changePct": -1.225952882380531,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7322.6,
            "dayLow": 7237.22,
            "volume": 609835079,
            "marketTime": "2026-12-31T17:09:15.000Z"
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
            "price": 24369.877,
            "previousClose": 24729.818,
            "change": -359.9409999999989,
            "changePct": -1.455493930444611,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24704.324,
            "dayLow": 24342.281,
            "volume": 2534494000,
            "marketTime": "2026-12-31T17:09:13.000Z"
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
            "price": 2608.435,
            "previousClose": 2645.1746,
            "change": -36.73959999999988,
            "changePct": -1.3889291088762112,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2638.3472,
            "dayLow": 2608.435,
            "volume": 0,
            "marketTime": "2026-12-31T16:54:15.000Z"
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
            "price": 35140.65,
            "previousClose": 35318.87,
            "change": -178.22000000000116,
            "changePct": -0.5046027803267804,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35427,
            "dayLow": 35130.05,
            "volume": 67976778,
            "marketTime": "2026-12-31T17:09:16.000Z"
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
            "price": 70561.12,
            "previousClose": 70631.05,
            "change": -69.93000000000757,
            "changePct": -0.09900744785757477,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71418.51,
            "dayLow": 70469.36,
            "volume": 7922852,
            "marketTime": "2026-12-31T16:49:17.000Z"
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
            "price": 10960.29,
            "previousClose": 10948.63,
            "change": 11.660000000001673,
            "changePct": 0.1064973425899101,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10981.5,
            "dayLow": 10939.94,
            "volume": 0,
            "marketTime": "2026-12-31T16:28:01.000Z"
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
            "price": 8377.92,
            "previousClose": 8405.01,
            "change": -27.090000000000146,
            "changePct": -0.32230776643930403,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8377.92,
            "dayLow": 8340.82,
            "volume": 0,
            "marketTime": "2026-12-31T16:54:15.000Z"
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
            "price": 6300.81,
            "previousClose": 6296.88,
            "change": 3.930000000000291,
            "changePct": 0.062411861112174456,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6300.87,
            "dayLow": 6284.59,
            "volume": 0,
            "marketTime": "2026-12-31T16:30:00.000Z"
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
            "price": 22773.48,
            "previousClose": 22496.1,
            "change": 277.380000000001,
            "changePct": 1.2330137223785502,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22773.48,
            "dayLow": 22564.56,
            "volume": 0,
            "marketTime": "2026-12-31T04:08:52.000Z"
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
            "price": 3610.972,
            "previousClose": 3562.5,
            "change": 48.47200000000021,
            "changePct": 1.360617543859655,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3616.709,
            "dayLow": 3577.32,
            "volume": 1970577340,
            "marketTime": "2026-12-31T07:00:24.000Z"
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
            "price": 10497.769,
            "previousClose": 10317.8,
            "change": 179.96900000000096,
            "changePct": 1.7442574967531932,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10517.384,
            "dayLow": 10301.854,
            "volume": 4091080112,
            "marketTime": "2026-12-31T08:29:49.000Z"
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
            "price": 8994.5,
            "previousClose": 9078,
            "change": -83.5,
            "changePct": -0.9198061246970698,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9075.8,
            "dayLow": 8969.2,
            "volume": 0,
            "marketTime": "2026-12-31T03:17:15.000Z"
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
            "price": 25309.9,
            "previousClose": 25274.8,
            "change": 35.10000000000218,
            "changePct": 0.1388735024609579,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25309.9,
            "dayLow": 25045.1,
            "volume": 0,
            "marketTime": "2026-12-31T10:11:14.000Z"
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
            "price": 82115.24,
            "previousClose": 82182,
            "change": -66.75999999999476,
            "changePct": -0.08123433355235303,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82263.3,
            "dayLow": 81465.63,
            "volume": 0,
            "marketTime": "2026-12-31T10:12:22.000Z"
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
            "price": 3581.8,
            "previousClose": 3533.6,
            "change": 48.20000000000027,
            "changePct": 1.3640479963776395,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T16:04:51.000Z"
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
            "price": 42.595,
            "previousClose": 40.569,
            "change": 2.0259999999999962,
            "changePct": 4.993960906110567,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T16:04:57.000Z"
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
            "price": 1466.7,
            "previousClose": 1370.1,
            "change": 96.60000000000014,
            "changePct": 7.050580249616827,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T16:04:53.000Z"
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
            "price": 958,
            "previousClose": 892.5,
            "change": 65.5,
            "changePct": 7.3389355742296924,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T16:04:49.000Z"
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
            "price": 6.0675,
            "previousClose": 5.4795,
            "change": 0.5880000000000001,
            "changePct": 10.730906104571588,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T16:04:59.000Z"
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
            "price": 49012.33,
            "previousClose": 49941.16,
            "change": -928.8300000000017,
            "changePct": -1.8598486699147592,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 51566.57,
            "dayLow": 49012.71,
            "volume": 30957406208,
            "marketTime": "2026-12-31T17:09:15.000Z"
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
            "price": 1581.05,
            "previousClose": 1594.5442,
            "change": -13.494200000000092,
            "changePct": -0.8462731857793652,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1654.233,
            "dayLow": 1580.3882,
            "volume": 10327470080,
            "marketTime": "2026-12-31T17:09:16.000Z"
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
            "price": 59.23,
            "previousClose": 60.36486,
            "change": -1.1348600000000033,
            "changePct": -1.8800010469667343,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 62.66361,
            "dayLow": 59.18959,
            "volume": 2931436032,
            "marketTime": "2026-12-31T17:09:17.000Z"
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
            "price": 0.7335,
            "previousClose": 0.7568647,
            "change": -0.023364699999999905,
            "changePct": -3.087037881407325,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7760906,
            "dayLow": 0.73298,
            "volume": 1533480192,
            "marketTime": "2026-12-31T17:09:11.000Z"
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
            "price": 460.27,
            "previousClose": 463.3189,
            "change": -3.0489000000000033,
            "changePct": -0.6580564703922079,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 477.8131,
            "dayLow": 460.0049,
            "volume": 837639936,
            "marketTime": "2026-12-31T17:09:00.000Z"
          }
        }
      ]
    }
  ]
};
