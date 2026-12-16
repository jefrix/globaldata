window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-16T04:17:42.552Z",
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
            "price": 47713.51,
            "previousClose": 48499.55,
            "change": -786.0400000000009,
            "changePct": -1.6207160684996065,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48714.05,
            "dayLow": 47706.92,
            "volume": 648661900,
            "marketTime": "2026-12-15T21:35:06.000Z"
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
            "price": 6893.46,
            "previousClose": 6984.58,
            "change": -91.11999999999989,
            "changePct": -1.3045881069441525,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7025.14,
            "dayLow": 6893.32,
            "volume": 3542142000,
            "marketTime": "2026-12-15T21:34:59.000Z"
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
            "price": 23106.428,
            "previousClose": 23308.75,
            "change": -202.32200000000012,
            "changePct": -0.8680087949804263,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23543.523,
            "dayLow": 23104.197,
            "volume": 8690359000,
            "marketTime": "2026-12-15T22:15:59.000Z"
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
            "price": 2585.5518,
            "previousClose": 2620.5781,
            "change": -35.02629999999999,
            "changePct": -1.3365867630504882,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2632.689,
            "dayLow": 2584.3179,
            "volume": 0,
            "marketTime": "2026-12-15T21:30:08.000Z"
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
            "price": 34220.9,
            "previousClose": 34393.97,
            "change": -173.0699999999997,
            "changePct": -0.503198671162415,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34547.82,
            "dayLow": 34212.59,
            "volume": 298642053,
            "marketTime": "2026-12-15T21:20:00.000Z"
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
            "price": 162465.66,
            "previousClose": 163550.44,
            "change": -1084.7799999999988,
            "changePct": -0.6632693864962997,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-15T21:17:00.000Z"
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
            "price": 68113.26,
            "previousClose": 68358.04,
            "change": -244.77999999999884,
            "changePct": -0.3580851645249028,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68553.13,
            "dayLow": 67882.56,
            "volume": 184561535,
            "marketTime": "2026-12-15T22:18:33.000Z"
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
            "price": 10604.86,
            "previousClose": 10757.71,
            "change": -152.84999999999854,
            "changePct": -1.4208414244295353,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10762.49,
            "dayLow": 10592.96,
            "volume": 0,
            "marketTime": "2026-12-15T16:35:30.000Z"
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
            "price": 25141.77,
            "previousClose": 25358.32,
            "change": -216.54999999999927,
            "changePct": -0.8539603569952555,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25345.38,
            "dayLow": 25079,
            "volume": 0,
            "marketTime": "2026-12-15T17:00:00.000Z"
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
            "price": 8124.02,
            "previousClose": 8216.08,
            "change": -92.05999999999949,
            "changePct": -1.1204856817362963,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-15T17:05:02.000Z"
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
            "price": 6008.3,
            "previousClose": 6075.15,
            "change": -66.84999999999945,
            "changePct": -1.10038435264972,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-15T17:00:00.000Z"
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
            "price": 58172.06,
            "previousClose": 58198.21,
            "change": -26.150000000001455,
            "changePct": -0.04493265342697216,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58289.05,
            "dayLow": 56803.63,
            "volume": 0,
            "marketTime": "2026-12-16T04:02:40.000Z"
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
            "price": 21943.49,
            "previousClose": 22126.36,
            "change": -182.86999999999898,
            "changePct": -0.826480270591272,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 21948.91,
            "dayLow": 21714.37,
            "volume": 0,
            "marketTime": "2026-12-16T04:02:38.000Z"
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
            "price": 3632.1687,
            "previousClose": 3627.5642,
            "change": 4.604500000000371,
            "changePct": 0.12693090311124944,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3638.814,
            "dayLow": 3606.472,
            "volume": 956005824,
            "marketTime": "2026-12-16T03:30:24.000Z"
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
            "price": 10856.516,
            "previousClose": 10771.868,
            "change": 84.64799999999923,
            "changePct": 0.7858247056127983,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10909.475,
            "dayLow": 10680.823,
            "volume": 741056934,
            "marketTime": "2026-12-16T04:02:25.000Z"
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
            "price": 5050.64,
            "previousClose": 5010.04,
            "change": 40.600000000000364,
            "changePct": 0.8103727714748857,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5058.55,
            "dayLow": 4862.12,
            "volume": 143768,
            "marketTime": "2026-12-16T03:57:40.000Z"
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
            "price": 8719.2,
            "previousClose": 8838.3,
            "change": -119.09999999999854,
            "changePct": -1.3475442109907851,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8838.3,
            "dayLow": 8685.9,
            "volume": 0,
            "marketTime": "2026-12-16T03:57:15.000Z"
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
            "price": 25704.65,
            "previousClose": 25900.6,
            "change": -195.9499999999971,
            "changePct": -0.7565461803973541,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25880.4,
            "dayLow": 25696.05,
            "volume": 0,
            "marketTime": "2026-12-16T04:17:41.000Z"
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
            "price": 84106.78,
            "previousClose": 84459.91,
            "change": -353.13000000000466,
            "changePct": -0.41810368966768335,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84334.64,
            "dayLow": 84060.79,
            "volume": null,
            "marketTime": "2026-12-16T04:02:40.000Z"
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
            "price": 3711.2,
            "previousClose": 3738.1,
            "change": -26.90000000000009,
            "changePct": -0.7196169176854577,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3727.2,
            "dayLow": 3691.6,
            "volume": 17101,
            "marketTime": "2026-12-16T04:07:12.000Z"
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
            "price": 42.925,
            "previousClose": 43.334,
            "change": -0.409000000000006,
            "changePct": -0.9438316333595006,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.02,
            "dayLow": 42.15,
            "volume": 5750,
            "marketTime": "2026-12-16T04:07:25.000Z"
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
            "price": 1287.9,
            "previousClose": 1305.1,
            "change": -17.199999999999818,
            "changePct": -1.3179066738180845,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1298.6,
            "dayLow": 1274.7,
            "volume": 3344,
            "marketTime": "2026-12-16T04:07:20.000Z"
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
            "price": 889.5,
            "previousClose": 897.3,
            "change": -7.7999999999999545,
            "changePct": -0.8692744901370728,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 893.5,
            "dayLow": 878,
            "volume": 289,
            "marketTime": "2026-12-16T04:06:20.000Z"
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
            "price": 5.3515,
            "previousClose": 5.3155,
            "change": 0.03599999999999959,
            "changePct": 0.6772646035180057,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.372,
            "dayLow": 5.2665,
            "volume": 5689,
            "marketTime": "2026-12-16T04:05:48.000Z"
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
            "price": 45035.84,
            "previousClose": 44238.887,
            "change": 796.9529999999941,
            "changePct": 1.8014761537739274,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45042.31,
            "dayLow": 44086.426,
            "volume": 35379650560,
            "marketTime": "2026-12-16T04:17:29.000Z"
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
            "price": 1406.19,
            "previousClose": 1379.6539,
            "change": 26.536100000000033,
            "changePct": 1.9233881772812755,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1407.7941,
            "dayLow": 1375.078,
            "volume": 10595632128,
            "marketTime": "2026-12-16T04:17:33.000Z"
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
            "price": 55.96,
            "previousClose": 54.871025,
            "change": 1.0889749999999978,
            "changePct": 1.9846084522751266,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 56.033875,
            "dayLow": 54.727997,
            "volume": 2641348608,
            "marketTime": "2026-12-16T04:17:37.000Z"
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
            "price": 0.7469,
            "previousClose": 0.74128336,
            "change": 0.005616640000000062,
            "changePct": 0.7576913637991364,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.74632365,
            "dayLow": 0.73600966,
            "volume": 1462393088,
            "marketTime": "2026-12-16T04:17:39.000Z"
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
            "price": 434.86,
            "previousClose": 430.6219,
            "change": 4.238100000000031,
            "changePct": 0.9841812504194587,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 435.7278,
            "dayLow": 429.1421,
            "volume": 963027520,
            "marketTime": "2026-12-16T04:17:34.000Z"
          }
        }
      ]
    }
  ]
};
