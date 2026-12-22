window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-22T16:42:21.280Z",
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
            "price": 49733.09,
            "previousClose": 49799.83,
            "change": -66.74000000000524,
            "changePct": -0.13401652174315704,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49907.04,
            "dayLow": 49654.9,
            "volume": 177718293,
            "marketTime": "2026-12-22T16:42:20.000Z"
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
            "price": 7302.21,
            "previousClose": 7349.16,
            "change": -46.94999999999982,
            "changePct": -0.638848521463675,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7319.7,
            "dayLow": 7289.16,
            "volume": 789011154,
            "marketTime": "2026-12-22T16:42:19.000Z"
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
            "price": 24668.13,
            "previousClose": 25017.283,
            "change": -349.1529999999984,
            "changePct": -1.3956471612045098,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 24793.602,
            "dayLow": 24611.078,
            "volume": 2945485000,
            "marketTime": "2026-12-22T16:42:17.000Z"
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
            "price": 2675.293,
            "previousClose": 2687.17,
            "change": -11.876999999999953,
            "changePct": -0.4419891558777432,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2692.126,
            "dayLow": 2674.956,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:20.000Z"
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
            "price": 34934,
            "previousClose": 34779.3,
            "change": 154.6999999999971,
            "changePct": 0.44480481205773864,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 35051.7,
            "dayLow": 34881.89,
            "volume": 53458895,
            "marketTime": "2026-12-22T16:42:16.000Z"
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
            "price": 164904.02,
            "previousClose": 167388.4,
            "change": -2484.3800000000047,
            "changePct": -1.4842008167830056,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 167336.45,
            "dayLow": 164813.62,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:01.000Z"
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
            "price": 70439.52,
            "previousClose": 69837.4,
            "change": 602.1200000000099,
            "changePct": 0.8621741359214545,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 70563.01,
            "dayLow": 69591.44,
            "volume": 43709286,
            "marketTime": "2026-12-22T16:22:19.000Z"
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
            "price": 10802.34,
            "previousClose": 10684.8,
            "change": 117.54000000000087,
            "changePct": 1.1000673854447522,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10832.01,
            "dayLow": 10753.74,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:19.000Z"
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
            "price": 25961.31,
            "previousClose": 25464.9,
            "change": 496.40999999999985,
            "changePct": 1.949389159195598,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26069,
            "dayLow": 25842.73,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:20.000Z"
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
            "price": 8270.85,
            "previousClose": 8154.31,
            "change": 116.53999999999996,
            "changePct": 1.4291828493152696,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8315.8,
            "dayLow": 8257.83,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:15.000Z"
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
            "price": 6177.06,
            "previousClose": 6160.26,
            "change": 16.800000000000182,
            "changePct": 0.27271576199706155,
            "currency": "EUR",
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6203.81,
            "dayLow": 6155.39,
            "volume": 0,
            "marketTime": "2026-12-22T16:27:15.000Z"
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
            "price": 61013.6,
            "previousClose": 61438.76,
            "change": -425.1600000000035,
            "changePct": -0.6920061537700362,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 61653.91,
            "dayLow": 60973.58,
            "volume": 0,
            "marketTime": "2026-12-22T06:45:02.000Z"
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
            "price": 22230.68,
            "previousClose": 22006.6,
            "change": 224.08000000000175,
            "changePct": 1.0182399825506974,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22342.33,
            "dayLow": 22154.74,
            "volume": 0,
            "marketTime": "2026-12-22T08:08:28.000Z"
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
            "price": 3603.057,
            "previousClose": 3619.74,
            "change": -16.682999999999993,
            "changePct": -0.460889456148784,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3627.823,
            "dayLow": 3595.259,
            "volume": 2284763236,
            "marketTime": "2026-12-22T07:00:29.000Z"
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
            "price": 10621.371,
            "previousClose": 10722.5,
            "change": -101.12900000000081,
            "changePct": -0.9431475868500893,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10871.723,
            "dayLow": 10620.225,
            "volume": 3658283529,
            "marketTime": "2026-12-22T08:29:46.000Z"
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
            "price": 5173.41,
            "previousClose": 5290.34,
            "change": -116.93000000000029,
            "changePct": -2.2102549174533257,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5289.79,
            "dayLow": 5152.49,
            "volume": 169452,
            "marketTime": "2026-12-22T11:05:40.000Z"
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
            "price": 8890.6,
            "previousClose": 8788.3,
            "change": 102.30000000000109,
            "changePct": 1.1640476542676184,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8921.4,
            "dayLow": 8872,
            "volume": 0,
            "marketTime": "2026-12-22T06:26:44.000Z"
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
            "volume": 0,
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
            "price": 3610.8,
            "previousClose": 3635.9,
            "change": -25.09999999999991,
            "changePct": -0.6903380180973049,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3646.4,
            "dayLow": 3583.9,
            "volume": 85227,
            "marketTime": "2026-12-22T16:32:13.000Z"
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
            "price": 41.445,
            "previousClose": 42.306,
            "change": -0.8609999999999971,
            "changePct": -2.0351723159835418,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 42.515,
            "dayLow": 40.88,
            "volume": 31062,
            "marketTime": "2026-12-22T16:32:07.000Z"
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
            "price": 1310.8,
            "previousClose": 1315.7,
            "change": -4.900000000000091,
            "changePct": -0.3724253249221016,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1327.3,
            "dayLow": 1296.9,
            "volume": 20479,
            "marketTime": "2026-12-22T16:32:17.000Z"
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
            "price": 902.5,
            "previousClose": 914.1,
            "change": -11.600000000000023,
            "changePct": -1.2690077672027156,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 920,
            "dayLow": 898,
            "volume": 2948,
            "marketTime": "2026-12-22T16:32:00.000Z"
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
            "price": 5.453,
            "previousClose": 5.4825,
            "change": -0.029499999999999638,
            "changePct": -0.5380756953944302,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.511,
            "dayLow": 5.409,
            "volume": 22195,
            "marketTime": "2026-12-22T16:32:14.000Z"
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
            "price": 45394.4,
            "previousClose": 44983.715,
            "change": 410.68500000000495,
            "changePct": 0.9129637247612942,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45836.383,
            "dayLow": 44684.35,
            "volume": 21659637760,
            "marketTime": "2026-12-22T16:42:18.000Z"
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
            "price": 1472.25,
            "previousClose": 1485.6511,
            "change": -13.401100000000042,
            "changePct": -0.9020354779126837,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1510.5734,
            "dayLow": 1447.7399,
            "volume": 8342077440,
            "marketTime": "2026-12-22T16:42:17.000Z"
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
            "price": 57.44,
            "previousClose": 58.006542,
            "change": -0.5665420000000054,
            "changePct": -0.9766863882353224,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 58.132076,
            "dayLow": 56.542004,
            "volume": 2143237888,
            "marketTime": "2026-12-22T16:42:13.000Z"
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
            "previousClose": 0.7537793,
            "change": -0.013179300000000005,
            "changePct": -1.748429546950945,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7571204,
            "dayLow": 0.7375663,
            "volume": 1114323200,
            "marketTime": "2026-12-22T16:42:10.000Z"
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
            "price": 442.03,
            "previousClose": 441.19257,
            "change": 0.8374299999999835,
            "changePct": 0.18981054010043358,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 446.4793,
            "dayLow": 436.18286,
            "volume": 662429440,
            "marketTime": "2026-12-22T16:42:13.000Z"
          }
        }
      ]
    }
  ]
};
