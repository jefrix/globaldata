window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-28T19:59:15.656Z",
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
            "price": 50513.06,
            "previousClose": 50539.15,
            "change": -26.090000000003783,
            "changePct": -0.05162334546584931,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50549.64,
            "dayLow": 50309.73,
            "volume": 202796964,
            "marketTime": "2026-12-28T19:59:09.000Z"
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
            "price": 7416.35,
            "previousClose": 7430.93,
            "change": -14.579999999999927,
            "changePct": -0.19620693506734588,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7421.49,
            "dayLow": 7379.1,
            "volume": 1062739000,
            "marketTime": "2026-12-28T19:59:13.000Z"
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
            "price": 25064.143,
            "previousClose": 25187.15,
            "change": -123.00700000000143,
            "changePct": -0.48837204685723246,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25085.332,
            "dayLow": 24879.4,
            "volume": 5514483000,
            "marketTime": "2026-12-28T19:59:11.000Z"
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
            "price": 2694.1785,
            "previousClose": 2701.3967,
            "change": -7.218199999999797,
            "changePct": -0.26720251786787913,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2701.6055,
            "dayLow": 2687.7947,
            "volume": 0,
            "marketTime": "2026-12-28T19:44:10.000Z"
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
            "price": 166802.78,
            "previousClose": 166987.44,
            "change": -184.6600000000035,
            "changePct": -0.11058316721305715,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 166983.94,
            "dayLow": 165165.73,
            "volume": 0,
            "marketTime": "2026-12-28T19:44:01.000Z"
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
            "price": 71218.33,
            "previousClose": 70820.65,
            "change": 397.68000000000757,
            "changePct": 0.561531135339774,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71246.74,
            "dayLow": 70561.51,
            "volume": 31796500,
            "marketTime": "2026-12-28T19:39:13.000Z"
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
            "price": 26454.58,
            "previousClose": 26305.62,
            "change": 148.96000000000276,
            "changePct": 0.566266828153082,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 26473.57,
            "dayLow": 26308.46,
            "volume": 0,
            "marketTime": "2026-12-28T17:00:00.000Z"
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
            "price": 8401.16,
            "previousClose": 8382.2,
            "change": 18.959999999999127,
            "changePct": 0.22619360072533615,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8402.27,
            "dayLow": 8372.96,
            "volume": 0,
            "marketTime": "2026-12-28T17:05:02.000Z"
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
            "price": 6290.64,
            "previousClose": 6257.19,
            "change": 33.45000000000073,
            "changePct": 0.5345850134005956,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6290.64,
            "dayLow": 6242.54,
            "volume": null,
            "marketTime": "2026-12-28T17:00:00.000Z"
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
            "price": 59947.27,
            "previousClose": 60245.04,
            "change": -297.7700000000041,
            "changePct": -0.4942647560695521,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60344.83,
            "dayLow": 59787.45,
            "volume": 0,
            "marketTime": "2026-12-28T06:45:03.000Z"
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
            "price": 22383.55,
            "previousClose": 22697.41,
            "change": -313.8600000000006,
            "changePct": -1.3828009451298653,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22684.93,
            "dayLow": 22330.91,
            "volume": 0,
            "marketTime": "2026-12-28T08:08:28.000Z"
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
            "price": 3553.6697,
            "previousClose": 3557.7366,
            "change": -4.06690000000026,
            "changePct": -0.11431144171831775,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3562.5876,
            "dayLow": 3545.269,
            "volume": 3641309132,
            "marketTime": "2026-12-28T07:00:19.000Z"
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
            "price": 10274.878,
            "previousClose": 10310.053,
            "change": -35.17499999999927,
            "changePct": -0.34117186400495975,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10343.605,
            "dayLow": 10225.597,
            "volume": 948848163,
            "marketTime": "2026-12-28T08:29:34.000Z"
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
            "price": 5139.09,
            "previousClose": 5246.43,
            "change": -107.34000000000015,
            "changePct": -2.0459626831960045,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-28T11:05:40.000Z"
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
            "price": 25390.65,
            "previousClose": 25280.4,
            "change": 110.25,
            "changePct": 0.43610860587648925,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25390.65,
            "dayLow": 25163.55,
            "volume": 0,
            "marketTime": "2026-12-28T10:11:03.000Z"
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
            "price": 82479.22,
            "previousClose": 82179.2,
            "change": 300.0200000000041,
            "changePct": 0.3650802149449059,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82570.64,
            "dayLow": 81864.4,
            "volume": null,
            "marketTime": "2026-12-28T10:12:26.000Z"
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
            "price": 3600.2,
            "previousClose": 3646.7,
            "change": -46.5,
            "changePct": -1.275125455891628,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3659.9,
            "dayLow": 3594.1,
            "volume": 75765,
            "marketTime": "2026-12-28T19:49:06.000Z"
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
            "price": 41.98,
            "previousClose": 42.753,
            "change": -0.7730000000000032,
            "changePct": -1.8080602530816627,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 43.24,
            "dayLow": 41.67,
            "volume": 28704,
            "marketTime": "2026-12-28T19:49:02.000Z"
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
            "price": 1377.1,
            "previousClose": 1383.3,
            "change": -6.2000000000000455,
            "changePct": -0.448203571170393,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1396.1,
            "dayLow": 1361,
            "volume": 22210,
            "marketTime": "2026-12-28T19:47:37.000Z"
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
            "price": 923.5,
            "previousClose": 929.6,
            "change": -6.100000000000023,
            "changePct": -0.6561962134251315,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 944,
            "dayLow": 916.5,
            "volume": 6472,
            "marketTime": "2026-12-28T19:48:46.000Z"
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
            "price": 5.4775,
            "previousClose": 5.5135,
            "change": -0.03599999999999959,
            "changePct": -0.652942776820524,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.5925,
            "dayLow": 5.4415,
            "volume": 30647,
            "marketTime": "2026-12-28T19:49:04.000Z"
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
            "price": 48547.65,
            "previousClose": 49241.266,
            "change": -693.6160000000018,
            "changePct": -1.4086071629433772,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49326.066,
            "dayLow": 47721.895,
            "volume": 21430843392,
            "marketTime": "2026-12-28T19:59:09.000Z"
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
            "price": 1547.9,
            "previousClose": 1577.6466,
            "change": -29.746599999999944,
            "changePct": -1.8855046497739065,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1579.7827,
            "dayLow": 1522.3206,
            "volume": 7371117056,
            "marketTime": "2026-12-28T19:59:07.000Z"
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
            "price": 59.17,
            "previousClose": 59.747044,
            "change": -0.5770440000000008,
            "changePct": -0.9658117981535634,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 59.96555,
            "dayLow": 58.164406,
            "volume": 1506906752,
            "marketTime": "2026-12-28T19:59:11.000Z"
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
            "price": 0.7621,
            "previousClose": 0.7892675,
            "change": -0.02716750000000001,
            "changePct": -3.4421156325326976,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7912127,
            "dayLow": 0.7563888,
            "volume": 1172619392,
            "marketTime": "2026-12-28T19:59:06.000Z"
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
            "price": 458.38,
            "previousClose": 464.1075,
            "change": -5.7275000000000205,
            "changePct": -1.2340890849641561,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 465.5479,
            "dayLow": 451.897,
            "volume": 598254272,
            "marketTime": "2026-12-28T19:58:55.000Z"
          }
        }
      ]
    }
  ]
};
