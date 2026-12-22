window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-22T03:19:19.102Z",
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
            "price": 49799.83,
            "previousClose": 49574.63,
            "change": 225.20000000000437,
            "changePct": 0.45426461074949903,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49931.82,
            "dayLow": 49654.39,
            "volume": 579098283,
            "marketTime": "2026-12-21T21:43:59.000Z"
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
            "price": 7349.16,
            "previousClose": 7301.33,
            "change": 47.82999999999993,
            "changePct": 0.6550861281437755,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7366.67,
            "dayLow": 7316.62,
            "volume": 2973489000,
            "marketTime": "2026-12-21T21:43:54.000Z"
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
            "price": 25017.283,
            "previousClose": 24888.18,
            "change": 129.10299999999916,
            "changePct": 0.5187321853184892,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25174.377,
            "dayLow": 24881.688,
            "volume": 7944042000,
            "marketTime": "2026-12-21T22:15:59.000Z"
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
            "price": 2695.6587,
            "previousClose": 2687.1677,
            "change": 8.490999999999985,
            "changePct": 0.3159832562738822,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2701.1182,
            "dayLow": 2683.381,
            "volume": 0,
            "marketTime": "2026-12-21T21:32:00.000Z"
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
            "price": 34956.56,
            "previousClose": 34779.31,
            "change": 177.25,
            "changePct": 0.5096420831810636,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34956.6,
            "dayLow": 34702.84,
            "volume": 285497041,
            "marketTime": "2026-12-21T21:20:00.000Z"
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
            "price": 167388.4,
            "previousClose": 165061.4,
            "change": 2327,
            "changePct": 1.4097784218478702,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-21T21:17:00.000Z"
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
            "price": 69650.22,
            "previousClose": 69837.42,
            "change": -187.1999999999971,
            "changePct": -0.2680511393462088,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69905.63,
            "dayLow": 68953.4,
            "volume": 134436966,
            "marketTime": "2026-12-21T21:26:01.000Z"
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
            "price": 10753.45,
            "previousClose": 10684.84,
            "change": 68.61000000000058,
            "changePct": 0.6421247299912828,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10753.45,
            "dayLow": 10661.37,
            "volume": 0,
            "marketTime": "2026-12-21T16:35:29.000Z"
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
            "price": 25786.97,
            "previousClose": 25464.88,
            "change": 322.09000000000015,
            "changePct": 1.2648400463697458,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25809,
            "dayLow": 25619.57,
            "volume": 0,
            "marketTime": "2026-12-21T17:00:00.000Z"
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
            "price": 8221.56,
            "previousClose": 8154.31,
            "change": 67.24999999999909,
            "changePct": 0.824717235425181,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-21T17:05:02.000Z"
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
            "price": 6160.26,
            "previousClose": 6120.59,
            "change": 39.67000000000007,
            "changePct": 0.648140130281559,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-21T17:00:00.000Z"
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
            "price": 61489.32,
            "previousClose": 61438.76,
            "change": 50.55999999999767,
            "changePct": 0.0822933275346014,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61653.91,
            "dayLow": 61127.3,
            "volume": 0,
            "marketTime": "2026-12-22T02:35:03.000Z"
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
            "price": 22286.42,
            "previousClose": 22214.8,
            "change": 71.61999999999898,
            "changePct": 0.3223976808253911,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22342.33,
            "dayLow": 22154.74,
            "volume": 0,
            "marketTime": "2026-12-22T03:04:16.000Z"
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
            "price": 3615.8008,
            "previousClose": 3624.2612,
            "change": -8.460399999999936,
            "changePct": -0.23343792108581843,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3627.8225,
            "dayLow": 3613.329,
            "volume": 306416020,
            "marketTime": "2026-12-22T03:04:15.000Z"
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
            "price": 10745.683,
            "previousClose": 10833.033,
            "change": -87.34999999999854,
            "changePct": -0.8063300462575766,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10871.723,
            "dayLow": 10744.64,
            "volume": 107648856,
            "marketTime": "2026-12-22T03:04:16.000Z"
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
            "price": 5205.49,
            "previousClose": 5290.34,
            "change": -84.85000000000036,
            "changePct": -1.6038666701951172,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5289.79,
            "dayLow": 5179.83,
            "volume": 83755,
            "marketTime": "2026-12-22T02:59:10.000Z"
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
            "price": 8876.4,
            "previousClose": 8875.3,
            "change": 1.1000000000003638,
            "changePct": 0.012393947246857728,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8921.4,
            "dayLow": 8872,
            "volume": 0,
            "marketTime": "2026-12-22T02:59:14.000Z"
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
            "price": 25562.55,
            "previousClose": 25728.55,
            "change": -166,
            "changePct": -0.6451976500813299,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25761.15,
            "dayLow": 25532.85,
            "volume": 0,
            "marketTime": "2026-12-21T10:11:08.000Z"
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
            "price": 83165.62,
            "previousClose": 83654.4,
            "change": -488.77999999999884,
            "changePct": -0.5842848672634061,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 83802.17,
            "dayLow": 83109.14,
            "volume": null,
            "marketTime": "2026-12-21T10:12:27.000Z"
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
            "price": 3631.8,
            "previousClose": 3635.9,
            "change": -4.099999999999909,
            "changePct": -0.1127643774581234,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3646.4,
            "dayLow": 3620.5,
            "volume": 13323,
            "marketTime": "2026-12-22T03:09:08.000Z"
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
            "price": 42.075,
            "previousClose": 42.306,
            "change": -0.23099999999999454,
            "changePct": -0.546021840873622,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 42.515,
            "dayLow": 41.885,
            "volume": 4757,
            "marketTime": "2026-12-22T03:09:00.000Z"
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
            "price": 1318.8,
            "previousClose": 1315.7,
            "change": 3.099999999999909,
            "changePct": 0.23561602188948158,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1327,
            "dayLow": 1311.7,
            "volume": 1826,
            "marketTime": "2026-12-22T03:08:59.000Z"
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
            "price": 913,
            "previousClose": 914.1,
            "change": -1.1000000000000227,
            "changePct": -0.12033694344163906,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 920,
            "dayLow": 911,
            "volume": 394,
            "marketTime": "2026-12-22T03:08:50.000Z"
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
            "price": 5.493,
            "previousClose": 5.4825,
            "change": 0.010500000000000398,
            "changePct": 0.19151846785226445,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.511,
            "dayLow": 5.4775,
            "volume": 2048,
            "marketTime": "2026-12-22T03:09:00.000Z"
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
            "price": 45549.87,
            "previousClose": 44983.715,
            "change": 566.1550000000061,
            "changePct": 1.2585776875031467,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45652.316,
            "dayLow": 44798.625,
            "volume": 21361487872,
            "marketTime": "2026-12-22T03:19:09.000Z"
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
            "price": 1505.43,
            "previousClose": 1485.6511,
            "change": 19.77890000000002,
            "changePct": 1.3313287352595788,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1509.5531,
            "dayLow": 1477.5543,
            "volume": 8058705408,
            "marketTime": "2026-12-22T03:19:16.000Z"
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
            "price": 57.9,
            "previousClose": 58.006542,
            "change": -0.10654200000000458,
            "changePct": -0.18367238646979606,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 58.1554,
            "dayLow": 57.39465,
            "volume": 1858581376,
            "marketTime": "2026-12-22T03:19:11.000Z"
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
            "price": 0.7553,
            "previousClose": 0.7537793,
            "change": 0.0015206999999999304,
            "changePct": 0.20174340155002007,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7565675,
            "dayLow": 0.7492254,
            "volume": 1089520768,
            "marketTime": "2026-12-22T03:19:11.000Z"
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
            "price": 445.37,
            "previousClose": 441.19257,
            "change": 4.177430000000015,
            "changePct": 0.9468495808984307,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 446.78256,
            "dayLow": 439.2559,
            "volume": 655731136,
            "marketTime": "2026-12-22T03:19:06.000Z"
          }
        }
      ]
    }
  ]
};
