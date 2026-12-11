window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-11T02:34:52.676Z",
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
            "price": 49148.59,
            "previousClose": 50735.17,
            "change": -1586.5800000000017,
            "changePct": -3.127179824173255,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50480.35,
            "dayLow": 49106.27,
            "volume": 607510691,
            "marketTime": "2026-12-10T21:31:14.000Z"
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
            "price": 7046.57,
            "previousClose": 7258.07,
            "change": -211.5,
            "changePct": -2.9139977983127747,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7266.13,
            "dayLow": 7038.67,
            "volume": 3282371000,
            "marketTime": "2026-12-10T21:26:47.000Z"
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
            "price": 23334.34,
            "previousClose": 24063.383,
            "change": -729.0430000000015,
            "changePct": -3.0296779135336105,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24194.922,
            "dayLow": 23303.293,
            "volume": 8123349000,
            "marketTime": "2026-12-10T22:15:59.000Z"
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
            "price": 2653.026,
            "previousClose": 2734.8547,
            "change": -81.82870000000003,
            "changePct": -2.9920675493290383,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2718.8557,
            "dayLow": 2651.5857,
            "volume": 0,
            "marketTime": "2026-12-10T21:32:00.000Z"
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
            "price": 34845.65,
            "previousClose": 35679.24,
            "change": -833.5899999999965,
            "changePct": -2.336344608237161,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35538.8,
            "dayLow": 34826.74,
            "volume": 295300434,
            "marketTime": "2026-12-10T21:20:01.000Z"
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
            "price": 165566.44,
            "previousClose": 168112.33,
            "change": -2545.889999999985,
            "changePct": -1.5143981408145286,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-10T21:22:00.000Z"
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
            "price": 69502.22,
            "previousClose": 71062.25,
            "change": -1560.0299999999988,
            "changePct": -2.1953005991225987,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71140.95,
            "dayLow": 69287.11,
            "volume": 192475155,
            "marketTime": "2026-12-10T21:26:03.000Z"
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
            "price": 10877.32,
            "previousClose": 10978.17,
            "change": -100.85000000000036,
            "changePct": -0.9186412671693037,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10986.25,
            "dayLow": 10874.9,
            "volume": 0,
            "marketTime": "2026-12-10T16:35:29.000Z"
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
            "price": 25605.05,
            "previousClose": 25975.26,
            "change": -370.2099999999991,
            "changePct": -1.4252407868102155,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25952.24,
            "dayLow": 25594.77,
            "volume": 0,
            "marketTime": "2026-12-10T17:00:00.000Z"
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
            "price": 8260.81,
            "previousClose": 8375.78,
            "change": -114.97000000000116,
            "changePct": -1.3726482787274876,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-10T17:05:02.000Z"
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
            "price": 6120.96,
            "previousClose": 6210.3,
            "change": -89.34000000000015,
            "changePct": -1.4385778464808487,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-10T17:00:00.000Z"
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
            "price": 57885.91,
            "previousClose": 59814.04,
            "change": -1928.1299999999974,
            "changePct": -3.2235408275381454,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58869.91,
            "dayLow": 57746.62,
            "volume": 0,
            "marketTime": "2026-12-11T02:19:50.000Z"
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
            "price": 22118.05,
            "previousClose": 22424.43,
            "change": -306.380000000001,
            "changePct": -1.3662777604603595,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22120.27,
            "dayLow": 21892.99,
            "volume": 0,
            "marketTime": "2026-12-11T02:19:50.000Z"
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
            "price": 3614.0786,
            "previousClose": 3652.7078,
            "change": -38.62920000000031,
            "changePct": -1.0575496895755063,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3616.8462,
            "dayLow": 3604.432,
            "volume": 3123537016,
            "marketTime": "2026-12-11T02:19:45.000Z"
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
            "price": 10563.041,
            "previousClose": 10795.1,
            "change": -232.0590000000011,
            "changePct": -2.1496697575752064,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10596.868,
            "dayLow": 10534.767,
            "volume": 3319894080,
            "marketTime": "2026-12-11T02:19:49.000Z"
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
            "price": 5112.68,
            "previousClose": 5351.09,
            "change": -238.40999999999985,
            "changePct": -4.4553539559229955,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5192.66,
            "dayLow": 5104.62,
            "volume": 86132,
            "marketTime": "2026-12-11T02:14:50.000Z"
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
            "price": 8898.1,
            "previousClose": 9096.5,
            "change": -198.39999999999964,
            "changePct": -2.1810586489309034,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9096.5,
            "dayLow": 8894.7,
            "volume": 0,
            "marketTime": "2026-12-11T02:14:44.000Z"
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
            "price": 25719.45,
            "previousClose": 25935.3,
            "change": -215.84999999999854,
            "changePct": -0.8322633630611506,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 26008.25,
            "dayLow": 25704.4,
            "volume": 0,
            "marketTime": "2026-12-10T10:11:09.000Z"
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
            "price": 83968.29,
            "previousClose": 84406.9,
            "change": -438.6100000000006,
            "changePct": -0.5196376125648503,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84804.73,
            "dayLow": 83792.71,
            "volume": null,
            "marketTime": "2026-12-10T10:12:28.000Z"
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
            "price": 3675,
            "previousClose": 3745.8,
            "change": -70.80000000000018,
            "changePct": -1.890116930962683,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3712.6,
            "dayLow": 3667.9,
            "volume": 18296,
            "marketTime": "2026-12-11T02:24:41.000Z"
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
            "price": 42.8,
            "previousClose": 44.323,
            "change": -1.5230000000000032,
            "changePct": -3.436139250502004,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.445,
            "dayLow": 42.545,
            "volume": 7162,
            "marketTime": "2026-12-11T02:24:42.000Z"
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
            "price": 1265.3,
            "previousClose": 1302.7,
            "change": -37.40000000000009,
            "changePct": -2.8709603131956776,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1291.4,
            "dayLow": 1261.5,
            "volume": 2722,
            "marketTime": "2026-12-11T02:22:46.000Z"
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
            "price": 882.5,
            "previousClose": 911,
            "change": -28.5,
            "changePct": -3.128430296377607,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 898.5,
            "dayLow": 878,
            "volume": 891,
            "marketTime": "2026-12-11T02:19:46.000Z"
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
            "price": 5.491,
            "previousClose": 5.552,
            "change": -0.06099999999999994,
            "changePct": -1.0987031700288175,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.526,
            "dayLow": 5.478,
            "volume": 5911,
            "marketTime": "2026-12-11T02:24:46.000Z"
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
            "price": 46910.31,
            "previousClose": 46875.61,
            "change": 34.69999999999709,
            "changePct": 0.07402570334550759,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47393.344,
            "dayLow": 46813.445,
            "volume": 29694072832,
            "marketTime": "2026-12-11T02:34:45.000Z"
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
            "price": 1452.09,
            "previousClose": 1447.9744,
            "change": 4.1155999999998585,
            "changePct": 0.284231544425085,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1462.5444,
            "dayLow": 1446.9335,
            "volume": 9283846144,
            "marketTime": "2026-12-11T02:34:50.000Z"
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
            "price": 57.97,
            "previousClose": 57.879406,
            "change": 0.09059399999999584,
            "changePct": 0.15652199333212893,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 58.663815,
            "dayLow": 57.86527,
            "volume": 2506640896,
            "marketTime": "2026-12-11T02:34:48.000Z"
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
            "price": 0.778,
            "previousClose": 0.7804948,
            "change": -0.0024948000000000192,
            "changePct": -0.3196433851961626,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7852861,
            "dayLow": 0.77671,
            "volume": 1334892032,
            "marketTime": "2026-12-11T02:34:49.000Z"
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
            "price": 441.55,
            "previousClose": 440.23117,
            "change": 1.3188299999999913,
            "changePct": 0.2995766973974131,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 444.58398,
            "dayLow": 440.23117,
            "volume": 711834176,
            "marketTime": "2026-12-11T02:34:49.000Z"
          }
        }
      ]
    }
  ]
};
