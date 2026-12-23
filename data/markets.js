window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-23T02:16:17.294Z",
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
            "price": 49781.23,
            "previousClose": 49574.6,
            "change": 206.63000000000466,
            "changePct": 0.41680618703934,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49907.04,
            "dayLow": 49585.4,
            "volume": 493496960,
            "marketTime": "2026-12-22T21:37:04.000Z"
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
            "price": 7318.07,
            "previousClose": 7301.33,
            "change": 16.73999999999978,
            "changePct": 0.2292732967829119,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7322.54,
            "dayLow": 7277.36,
            "volume": 2678926000,
            "marketTime": "2026-12-22T21:36:55.000Z"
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
            "price": 24745.98,
            "previousClose": 25017.283,
            "change": -271.3029999999999,
            "changePct": -1.0844622895300016,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24793.602,
            "dayLow": 24559.45,
            "volume": 7031039000,
            "marketTime": "2026-12-22T22:15:59.000Z"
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
            "price": 2676.866,
            "previousClose": 2687.17,
            "change": -10.304000000000087,
            "changePct": -0.38345173546891664,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2692.126,
            "dayLow": 2668.724,
            "volume": 0,
            "marketTime": "2026-12-22T21:30:08.000Z"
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
            "price": 34952.24,
            "previousClose": 34779.3,
            "change": 172.93999999999505,
            "changePct": 0.49724980088729515,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35051.7,
            "dayLow": 34816.09,
            "volume": 228573322,
            "marketTime": "2026-12-22T21:20:01.000Z"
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
            "price": 165944.88,
            "previousClose": 167388.4,
            "change": -1443.5199999999895,
            "changePct": -0.8623775602132464,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-22T21:18:00.000Z"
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
            "price": 70671.15,
            "previousClose": 69837.4,
            "change": 833.75,
            "changePct": 1.1938445589326063,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70841.04,
            "dayLow": 69591.44,
            "volume": 153081882,
            "marketTime": "2026-12-22T21:26:01.000Z"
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
            "price": 10802.32,
            "previousClose": 10684.8,
            "change": 117.52000000000044,
            "changePct": 1.0998802036537927,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10832.01,
            "dayLow": 10753.74,
            "volume": 0,
            "marketTime": "2026-12-22T16:35:30.000Z"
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
            "price": 25939.93,
            "previousClose": 25464.9,
            "change": 475.02999999999884,
            "changePct": 1.8654304552540901,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26069,
            "dayLow": 25842.73,
            "volume": 0,
            "marketTime": "2026-12-22T17:00:00.000Z"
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
            "price": 8267.09,
            "previousClose": 8154.31,
            "change": 112.77999999999975,
            "changePct": 1.3830722648513454,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-22T17:05:02.000Z"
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
            "price": 6173.03,
            "previousClose": 6160.26,
            "change": 12.769999999999527,
            "changePct": 0.20729644527989932,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-22T17:00:00.000Z"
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
            "price": 60564.98,
            "previousClose": 61013.6,
            "change": -448.61999999999534,
            "changePct": -0.7352786919637513,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60903.52,
            "dayLow": 60348.33,
            "volume": 0,
            "marketTime": "2026-12-23T02:01:10.000Z"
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
            "price": 22611.89,
            "previousClose": 22230.68,
            "change": 381.2099999999991,
            "changePct": 1.7147923500315738,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22645.57,
            "dayLow": 22422.93,
            "volume": 0,
            "marketTime": "2026-12-23T02:01:14.000Z"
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
            "price": 3599.7793,
            "previousClose": 3603.0574,
            "change": -3.278099999999995,
            "changePct": -0.0909810651365142,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3599.7793,
            "dayLow": 3591.4434,
            "volume": 2004948708,
            "marketTime": "2026-12-23T02:01:15.000Z"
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
            "price": 10606.234,
            "previousClose": 10621.371,
            "change": -15.136999999998807,
            "changePct": -0.14251455861958695,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10628.933,
            "dayLow": 10581.625,
            "volume": 4130250526,
            "marketTime": "2026-12-23T02:01:13.000Z"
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
            "price": 5221.16,
            "previousClose": 5173.41,
            "change": 47.75,
            "changePct": 0.9229888990047184,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5312.77,
            "dayLow": 5196.04,
            "volume": 83251,
            "marketTime": "2026-12-23T01:56:10.000Z"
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
            "price": 8953.9,
            "previousClose": 8788.3,
            "change": 165.60000000000036,
            "changePct": 1.8843234755299703,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8994.5,
            "dayLow": 8890.6,
            "volume": 0,
            "marketTime": "2026-12-23T01:56:15.000Z"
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
            "price": 25465.2,
            "previousClose": 25728.6,
            "change": -263.3999999999978,
            "changePct": -1.023763438352642,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25609.55,
            "dayLow": 25247.85,
            "volume": 0,
            "marketTime": "2026-12-22T10:11:11.000Z"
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
            "price": 82756.25,
            "previousClose": 83654.4,
            "change": -898.1499999999942,
            "changePct": -1.073643466452445,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83375.72,
            "dayLow": 82152.71,
            "volume": null,
            "marketTime": "2026-12-22T10:12:27.000Z"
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
            "price": 3613.6,
            "previousClose": 3607.3,
            "change": 6.299999999999727,
            "changePct": 0.1746458570121622,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3624.5,
            "dayLow": 3607.9,
            "volume": 6630,
            "marketTime": "2026-12-23T02:05:58.000Z"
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
            "price": 41.65,
            "previousClose": 41.345,
            "change": 0.3049999999999997,
            "changePct": 0.7376950054420117,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 41.92,
            "dayLow": 41.49,
            "volume": 2320,
            "marketTime": "2026-12-23T02:06:04.000Z"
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
            "price": 1310,
            "previousClose": 1303.5,
            "change": 6.5,
            "changePct": 0.49865746068277716,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1317.4,
            "dayLow": 1307.8,
            "volume": 1334,
            "marketTime": "2026-12-23T02:06:06.000Z"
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
            "price": 904,
            "previousClose": 896,
            "change": 8,
            "changePct": 0.8928571428571428,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 908,
            "dayLow": 902,
            "volume": 354,
            "marketTime": "2026-12-23T02:02:33.000Z"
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
            "price": 5.484,
            "previousClose": 5.454,
            "change": 0.03000000000000025,
            "changePct": 0.5500550055005546,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.494,
            "dayLow": 5.468,
            "volume": 1941,
            "marketTime": "2026-12-23T02:06:04.000Z"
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
            "price": 46913.83,
            "previousClose": 47973.51,
            "change": -1059.6800000000003,
            "changePct": -2.2088856954598493,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47973.51,
            "dayLow": 46884.008,
            "volume": 32298452992,
            "marketTime": "2026-12-23T02:16:11.000Z"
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
            "price": 1512.8,
            "previousClose": 1544.7859,
            "change": -31.98590000000013,
            "changePct": -2.070571721298086,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1544.7859,
            "dayLow": 1510.9861,
            "volume": 11851053056,
            "marketTime": "2026-12-23T02:16:14.000Z"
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
            "price": 58.44,
            "previousClose": 60.40651,
            "change": -1.9665099999999995,
            "changePct": -3.255460380015332,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.40651,
            "dayLow": 58.30623,
            "volume": 3087697152,
            "marketTime": "2026-12-23T02:16:12.000Z"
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
            "price": 0.7633,
            "previousClose": 0.77939534,
            "change": -0.016095340000000014,
            "changePct": -2.0651060089735735,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.77939534,
            "dayLow": 0.762421,
            "volume": 1696669184,
            "marketTime": "2026-12-23T02:16:08.000Z"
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
            "price": 450.72,
            "previousClose": 461.24448,
            "change": -10.524479999999983,
            "changePct": -2.281757388185975,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 461.24448,
            "dayLow": 449.98636,
            "volume": 838344320,
            "marketTime": "2026-12-23T02:15:51.000Z"
          }
        }
      ]
    }
  ]
};
