window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-17T02:21:19.894Z",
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
            "price": 47916.42,
            "previousClose": 48499.6,
            "change": -583.1800000000003,
            "changePct": -1.2024429067456233,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 48094.78,
            "dayLow": 47513.97,
            "volume": 736264703,
            "marketTime": "2026-12-16T21:36:46.000Z"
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
            "price": 6974.08,
            "previousClose": 6984.58,
            "change": -10.5,
            "changePct": -0.15033115806533823,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 6993.77,
            "dayLow": 6885.91,
            "volume": 3910135000,
            "marketTime": "2026-12-16T21:36:38.000Z"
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
            "price": 23448.498,
            "previousClose": 23106.428,
            "change": 342.0699999999997,
            "changePct": 1.4804105593473802,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23543.521,
            "dayLow": 23045.117,
            "volume": 8589333000,
            "marketTime": "2026-12-16T22:15:59.000Z"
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
            "price": 2606.771,
            "previousClose": 2620.58,
            "change": -13.808999999999742,
            "changePct": -0.5269444168848019,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2614.051,
            "dayLow": 2576.302,
            "volume": 0,
            "marketTime": "2026-12-16T21:32:02.000Z"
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
            "price": 34241.1,
            "previousClose": 34394,
            "change": -152.90000000000146,
            "changePct": -0.4445542827237351,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34316.52,
            "dayLow": 33899.4,
            "volume": 306248074,
            "marketTime": "2026-12-16T21:20:00.000Z"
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
            "price": 163610,
            "previousClose": 162465.66,
            "change": 1144.3399999999965,
            "changePct": 0.704358077885503,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-16T21:18:00.000Z"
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
            "price": 67429,
            "previousClose": 68378.4,
            "change": -949.3999999999942,
            "changePct": -1.3884501538497453,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 68104.65,
            "dayLow": 67309.69,
            "volume": 326822125,
            "marketTime": "2026-12-16T21:26:50.000Z"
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
            "price": 10496.61,
            "previousClose": 10757.7,
            "change": -261.09000000000015,
            "changePct": -2.427005772609388,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10606.9,
            "dayLow": 10472.72,
            "volume": 0,
            "marketTime": "2026-12-16T16:35:30.000Z"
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
            "price": 24823.37,
            "previousClose": 25358.3,
            "change": -534.9300000000003,
            "changePct": -2.1094868346852915,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25054.23,
            "dayLow": 24778.39,
            "volume": 0,
            "marketTime": "2026-12-16T17:00:00.000Z"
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
            "price": 8012.95,
            "previousClose": 8216.08,
            "change": -203.1300000000001,
            "changePct": -2.4723469099619297,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-16T17:05:02.000Z"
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
            "price": 5948.72,
            "previousClose": 6008.3,
            "change": -59.57999999999993,
            "changePct": -0.9916282475908315,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": null,
            "marketTime": "2026-12-16T17:00:00.000Z"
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
            "price": 59423.77,
            "previousClose": 58033.11,
            "change": 1390.6599999999962,
            "changePct": 2.3963216860168206,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 59426.63,
            "dayLow": 58485.15,
            "volume": 0,
            "marketTime": "2026-12-17T02:06:15.000Z"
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
            "price": 21806.05,
            "previousClose": 21956.81,
            "change": -150.76000000000204,
            "changePct": -0.6866206885244351,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 21881.93,
            "dayLow": 21757.25,
            "volume": 0,
            "marketTime": "2026-12-17T02:06:18.000Z"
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
            "price": 3626.062,
            "previousClose": 3622.139,
            "change": 3.9229999999997744,
            "changePct": 0.10830616936566416,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3633.414,
            "dayLow": 3622.851,
            "volume": 257973512,
            "marketTime": "2026-12-17T02:06:10.000Z"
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
            "price": 10888.852,
            "previousClose": 10806.192,
            "change": 82.66000000000167,
            "changePct": 0.7649318094662919,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10909.855,
            "dayLow": 10853.655,
            "volume": 109486878,
            "marketTime": "2026-12-17T02:06:16.000Z"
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
            "price": 5141.18,
            "previousClose": 5039.69,
            "change": 101.49000000000069,
            "changePct": 2.0138143417551615,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5192.3,
            "dayLow": 5103.24,
            "volume": 90716,
            "marketTime": "2026-12-17T02:01:10.000Z"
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
            "price": 8746.8,
            "previousClose": 8865.7,
            "change": -118.90000000000146,
            "changePct": -1.3411236563384892,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 8782.1,
            "dayLow": 8721.8,
            "volume": 0,
            "marketTime": "2026-12-17T02:01:14.000Z"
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
            "price": 25666.7,
            "previousClose": 25931.5,
            "change": -264.7999999999993,
            "changePct": -1.0211518809170286,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25880.4,
            "dayLow": 25637,
            "volume": 0,
            "marketTime": "2026-12-16T10:11:04.000Z"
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
            "price": 83528.36,
            "previousClose": 84602.5,
            "change": -1074.1399999999994,
            "changePct": -1.2696315120711557,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84334.64,
            "dayLow": 83449.81,
            "volume": null,
            "marketTime": "2026-12-16T10:12:19.000Z"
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
            "price": 3695.7,
            "previousClose": 3638.8,
            "change": 56.899999999999636,
            "changePct": 1.5637023194459612,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3699.7,
            "dayLow": 3671,
            "volume": 12393,
            "marketTime": "2026-12-17T02:11:14.000Z"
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
            "price": 42.905,
            "previousClose": 41.768,
            "change": 1.1370000000000005,
            "changePct": 2.722179659069145,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.035,
            "dayLow": 42.485,
            "volume": 4355,
            "marketTime": "2026-12-17T02:11:11.000Z"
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
            "price": 1287.7,
            "previousClose": 1258.3,
            "change": 29.40000000000009,
            "changePct": 2.3364857347214567,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1291.2,
            "dayLow": 1273,
            "volume": 2096,
            "marketTime": "2026-12-17T02:10:41.000Z"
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
            "price": 887,
            "previousClose": 866.1,
            "change": 20.899999999999977,
            "changePct": 2.4131162683292895,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 888.5,
            "dayLow": 876,
            "volume": 481,
            "marketTime": "2026-12-17T02:10:23.000Z"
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
            "price": 5.409,
            "previousClose": 5.293,
            "change": 0.11599999999999966,
            "changePct": 2.191573776686183,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.431,
            "dayLow": 5.332,
            "volume": 4640,
            "marketTime": "2026-12-17T02:11:15.000Z"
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
            "price": 44852.57,
            "previousClose": 43981.74,
            "change": 870.8300000000017,
            "changePct": 1.9799807829340126,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 45192.582,
            "dayLow": 43844.637,
            "volume": 32133847040,
            "marketTime": "2026-12-17T02:21:13.000Z"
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
            "price": 1390.62,
            "previousClose": 1358.6888,
            "change": 31.93119999999999,
            "changePct": 2.3501481722672617,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1393.227,
            "dayLow": 1354.8904,
            "volume": 10558481408,
            "marketTime": "2026-12-17T02:21:13.000Z"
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
            "price": 55.19,
            "previousClose": 54.154156,
            "change": 1.0358439999999973,
            "changePct": 1.9127691695536668,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 55.141098,
            "dayLow": 54.043915,
            "volume": 2141544832,
            "marketTime": "2026-12-17T02:21:13.000Z"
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
            "price": 0.7411,
            "previousClose": 0.7330874,
            "change": 0.008012600000000036,
            "changePct": 1.0929938231103191,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7408074,
            "dayLow": 0.7296504,
            "volume": 1280768896,
            "marketTime": "2026-12-17T02:21:12.000Z"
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
            "price": 433.57,
            "previousClose": 429.83954,
            "change": 3.7304599999999937,
            "changePct": 0.8678726950061397,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 434.86218,
            "dayLow": 428.79636,
            "volume": 783340416,
            "marketTime": "2026-12-17T02:20:58.000Z"
          }
        }
      ]
    }
  ]
};
