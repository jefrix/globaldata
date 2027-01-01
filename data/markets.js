window.GLOBALDATA_MARKETS = {
  "generatedAt": "2027-01-01T02:42:45.287Z",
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
            "price": 49520.78,
            "previousClose": 49962.51,
            "change": -441.7300000000032,
            "changePct": -0.8841229153619448,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49843.87,
            "dayLow": 49236.86,
            "volume": 373683592,
            "marketTime": "2026-12-31T21:30:41.000Z"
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
            "price": 7265.61,
            "previousClose": 7331.44,
            "change": -65.82999999999993,
            "changePct": -0.8979136431587782,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7322.6,
            "dayLow": 7217.92,
            "volume": 2139651000,
            "marketTime": "2026-12-31T21:30:26.000Z"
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
            "price": 24493.168,
            "previousClose": 24729.818,
            "change": -236.64999999999782,
            "changePct": -0.9569419394837351,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24704.324,
            "dayLow": 24283.197,
            "volume": 5893253000,
            "marketTime": "2026-12-31T22:15:59.000Z"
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
            "price": 2621.4421,
            "previousClose": 2645.1746,
            "change": -23.732499999999618,
            "changePct": -0.8971997538461023,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2638.3472,
            "dayLow": 2600.326,
            "volume": 0,
            "marketTime": "2026-12-31T21:30:06.000Z"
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
            "price": 35173.12,
            "previousClose": 35318.87,
            "change": -145.75,
            "changePct": -0.4126689217407012,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35427,
            "dayLow": 35051.43,
            "volume": 180803804,
            "marketTime": "2026-12-31T21:20:01.000Z"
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
            "price": 70557.97,
            "previousClose": 70631.05,
            "change": -73.08000000000175,
            "changePct": -0.10346724280610545,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71418.51,
            "dayLow": 70469.36,
            "volume": 58185409,
            "marketTime": "2026-12-31T21:26:01.000Z"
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
            "marketTime": "2026-12-31T17:05:02.000Z"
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
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-31T17:00:00.000Z"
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
            "previousClose": 22723.81,
            "change": 49.669999999998254,
            "changePct": 0.2185813030473246,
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
            "price": 3610.9717,
            "previousClose": 3583.5686,
            "change": 27.403099999999995,
            "changePct": 0.7646874682404572,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3616.709,
            "dayLow": 3577.3203,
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
            "previousClose": 10324.182,
            "change": 173.58699999999953,
            "changePct": 1.6813632305203405,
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
            "previousClose": 9075.8,
            "change": -81.29999999999927,
            "changePct": -0.8957888009872329,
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
            "price": 3588.9,
            "previousClose": 3533.6,
            "change": 55.30000000000018,
            "changePct": 1.5649762282091968,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T21:59:55.000Z"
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
            "price": 42.54,
            "previousClose": 40.569,
            "change": 1.9709999999999965,
            "changePct": 4.858389410633726,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T21:59:58.000Z"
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
            "price": 1450.9,
            "previousClose": 1370.1,
            "change": 80.80000000000018,
            "changePct": 5.897379753302692,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T21:59:58.000Z"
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
            "price": 951.5,
            "previousClose": 892.5,
            "change": 59,
            "changePct": 6.610644257703082,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T21:59:55.000Z"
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
            "price": 6.026,
            "previousClose": 5.4795,
            "change": 0.5465,
            "changePct": 9.973537731544848,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": null,
            "dayLow": null,
            "volume": null,
            "marketTime": "2026-12-31T21:59:59.000Z"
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
            "price": 49223.86,
            "previousClose": 49322.438,
            "change": -98.57800000000134,
            "changePct": -0.19986441059544002,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49405.066,
            "dayLow": 49080.523,
            "volume": 24545482752,
            "marketTime": "2027-01-01T02:42:42.000Z"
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
            "price": 1591.78,
            "previousClose": 1597.6152,
            "change": -5.835199999999986,
            "changePct": -0.3652443967733899,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1601.7073,
            "dayLow": 1584.8401,
            "volume": 8399026688,
            "marketTime": "2027-01-01T02:42:40.000Z"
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
            "price": 59.94,
            "previousClose": 59.759136,
            "change": 0.1808639999999997,
            "changePct": 0.30265497814426184,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.943882,
            "dayLow": 59.464893,
            "volume": 2488165120,
            "marketTime": "2027-01-01T02:42:40.000Z"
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
            "price": 0.7406,
            "previousClose": 0.73910785,
            "change": 0.0014921500000000254,
            "changePct": 0.20188528643012318,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7411365,
            "dayLow": 0.7376394,
            "volume": 1318725376,
            "marketTime": "2027-01-01T02:42:41.000Z"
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
            "price": 463.32,
            "previousClose": 463.01132,
            "change": 0.3086799999999812,
            "changePct": 0.0666679164561206,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 463.79736,
            "dayLow": 461.94696,
            "volume": 728752000,
            "marketTime": "2027-01-01T02:42:26.000Z"
          }
        }
      ]
    }
  ]
};
