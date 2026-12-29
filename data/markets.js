window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-29T04:12:40.563Z",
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
            "price": 50481.92,
            "previousClose": 50539.15,
            "change": -57.2300000000032,
            "changePct": -0.11323894446187402,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 50549.64,
            "dayLow": 50309.73,
            "volume": 345753971,
            "marketTime": "2026-12-28T21:36:55.000Z"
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
            "price": 7418.97,
            "previousClose": 7430.93,
            "change": -11.960000000000036,
            "changePct": -0.1609488987246554,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7422.55,
            "dayLow": 7379.1,
            "volume": 1866570000,
            "marketTime": "2026-12-28T21:36:52.000Z"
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
            "price": 25090.63,
            "previousClose": 25187.15,
            "change": -96.52000000000044,
            "changePct": -0.38321128035526225,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 25107.078,
            "dayLow": 24879.4,
            "volume": 7277242000,
            "marketTime": "2026-12-28T22:15:59.000Z"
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
            "price": 2692.1924,
            "previousClose": 2701.3967,
            "change": -9.204299999999876,
            "changePct": -0.34072374486871465,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2701.6055,
            "dayLow": 2686.8,
            "volume": 0,
            "marketTime": "2026-12-28T21:32:02.000Z"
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
            "price": 166996.88,
            "previousClose": 166987.44,
            "change": 9.440000000002328,
            "changePct": 0.005653119779548886,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 0,
            "dayLow": 0,
            "volume": 0,
            "marketTime": "2026-12-28T21:18:00.000Z"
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
            "price": 71043.25,
            "previousClose": 70820.65,
            "change": 222.60000000000582,
            "changePct": 0.31431510442223537,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 71355.53,
            "dayLow": 70561.51,
            "volume": 60241320,
            "marketTime": "2026-12-28T22:07:35.000Z"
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
            "dayHigh": 0,
            "dayLow": 0,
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
            "dayHigh": 0,
            "dayLow": 0,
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
            "price": 60490.63,
            "previousClose": 59947.27,
            "change": 543.3600000000006,
            "changePct": 0.906396571520272,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 60602.9,
            "dayLow": 60290.57,
            "volume": 0,
            "marketTime": "2026-12-29T03:57:35.000Z"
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
            "price": 22600.69,
            "previousClose": 22383.55,
            "change": 217.13999999999942,
            "changePct": 0.9700874079402035,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22645.82,
            "dayLow": 22524.09,
            "volume": 0,
            "marketTime": "2026-12-29T03:57:38.000Z"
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
            "price": 3562.1387,
            "previousClose": 3553.6697,
            "change": 8.469000000000051,
            "changePct": 0.23831702760670334,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3568.8462,
            "dayLow": 3547.2566,
            "volume": 4007008920,
            "marketTime": "2026-12-29T03:30:15.000Z"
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
            "price": 10346.059,
            "previousClose": 10274.878,
            "change": 71.18099999999868,
            "changePct": 0.692767349646377,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10388.237,
            "dayLow": 10236.562,
            "volume": 376357049,
            "marketTime": "2026-12-29T03:57:22.000Z"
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
            "price": 5220.19,
            "previousClose": 5139.09,
            "change": 81.09999999999945,
            "changePct": 1.5781004029896235,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5232.28,
            "dayLow": 5172.13,
            "volume": 115407,
            "marketTime": "2026-12-29T03:52:30.000Z"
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
            "price": 9075,
            "previousClose": 9026.9,
            "change": 48.100000000000364,
            "changePct": 0.5328518095913367,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9107.8,
            "dayLow": 9026.9,
            "volume": 0,
            "marketTime": "2026-12-29T03:52:14.000Z"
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
            "price": 25395.8,
            "previousClose": 25390.65,
            "change": 5.149999999997817,
            "changePct": 0.0202830569520584,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25401.3,
            "dayLow": 25293.2,
            "volume": 0,
            "marketTime": "2026-12-29T04:12:37.000Z"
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
            "price": 82387.98,
            "previousClose": 82519.08,
            "change": -131.10000000000582,
            "changePct": -0.15887234806787207,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 82690.42,
            "dayLow": 82311.27,
            "volume": null,
            "marketTime": "2026-12-29T03:57:38.000Z"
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
            "price": 3622.8,
            "previousClose": 3603.1,
            "change": 19.700000000000273,
            "changePct": 0.5467514085093468,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3629.3,
            "dayLow": 3605.5,
            "volume": 12647,
            "marketTime": "2026-12-29T04:02:37.000Z"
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
            "price": 42.555,
            "previousClose": 41.894,
            "change": 0.6610000000000014,
            "changePct": 1.5777915691984568,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 42.7,
            "dayLow": 42.06,
            "volume": 4696,
            "marketTime": "2026-12-29T04:02:37.000Z"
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
            "price": 1402.7,
            "previousClose": 1364.9,
            "change": 37.799999999999955,
            "changePct": 2.76943365814345,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1405.8,
            "dayLow": 1375.2,
            "volume": 3098,
            "marketTime": "2026-12-29T04:02:34.000Z"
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
            "price": 937,
            "previousClose": 919.5,
            "change": 17.5,
            "changePct": 1.9032082653616094,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 937,
            "dayLow": 923.5,
            "volume": 476,
            "marketTime": "2026-12-29T04:02:03.000Z"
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
            "previousClose": 5.4535,
            "change": 0.03049999999999997,
            "changePct": 0.559273860823324,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.515,
            "dayLow": 5.435,
            "volume": 7438,
            "marketTime": "2026-12-29T04:02:15.000Z"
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
            "price": 49149.44,
            "previousClose": 48965.51,
            "change": 183.9300000000003,
            "changePct": 0.3756317456920193,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 49149.363,
            "dayLow": 48678.3,
            "volume": 20469903360,
            "marketTime": "2026-12-29T04:12:36.000Z"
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
            "price": 1579.99,
            "previousClose": 1572.8462,
            "change": 7.143800000000056,
            "changePct": 0.45419571220632105,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1583.8074,
            "dayLow": 1564.8225,
            "volume": 7022132736,
            "marketTime": "2026-12-29T04:12:29.000Z"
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
            "price": 60.13,
            "previousClose": 60.013065,
            "change": 0.11693500000000512,
            "changePct": 0.19484923824504735,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 60.271214,
            "dayLow": 59.659817,
            "volume": 1394167296,
            "marketTime": "2026-12-29T04:12:35.000Z"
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
            "price": 0.7713,
            "previousClose": 0.7722208,
            "change": -0.0009208000000000549,
            "changePct": -0.11924050737820774,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.7722208,
            "dayLow": 0.7660099,
            "volume": 1107374208,
            "marketTime": "2026-12-29T04:12:30.000Z"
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
            "price": 463.66,
            "previousClose": 462.37494,
            "change": 1.285060000000044,
            "changePct": 0.27792596199094266,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 463.76904,
            "dayLow": 460.36304,
            "volume": 571361536,
            "marketTime": "2026-12-29T04:11:59.000Z"
          }
        }
      ]
    }
  ]
};
