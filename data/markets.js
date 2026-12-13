window.GLOBALDATA_MARKETS = {
  "generatedAt": "2026-12-13T01:08:02.462Z",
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
            "price": 48993.88,
            "previousClose": 49148.6,
            "change": -154.72000000000116,
            "changePct": -0.3148004215786435,
            "currency": "USD",
            "exchange": "DJI",
            "exchangeName": "DJI",
            "dayHigh": 49501.76,
            "dayLow": 48968.95,
            "volume": 606975879,
            "marketTime": "2026-12-11T21:40:01.000Z"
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
            "price": 7066.17,
            "previousClose": 7046.57,
            "change": 19.600000000000364,
            "changePct": 0.2781495110387091,
            "currency": "USD",
            "exchange": "SNP",
            "exchangeName": "SNP",
            "dayHigh": 7124.74,
            "dayLow": 7029.13,
            "volume": 3638493000,
            "marketTime": "2026-12-11T21:39:52.000Z"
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
            "price": 23587.96,
            "previousClose": 23334.3,
            "change": 253.65999999999985,
            "changePct": 1.0870692499882142,
            "currency": "USD",
            "exchange": "NIM",
            "exchangeName": "Nasdaq GIDS",
            "dayHigh": 23717.385,
            "dayLow": 23278.072,
            "volume": 9732739000,
            "marketTime": "2026-12-11T22:15:59.000Z"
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
            "price": 2646.159,
            "previousClose": 2653.03,
            "change": -6.871000000000095,
            "changePct": -0.25898689423037413,
            "currency": "USD",
            "exchange": "WCB",
            "exchangeName": "Chicago Options",
            "dayHigh": 2673.525,
            "dayLow": 2636.402,
            "volume": 0,
            "marketTime": "2026-12-11T21:30:07.000Z"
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
            "price": 34711.97,
            "previousClose": 34845.65,
            "change": -133.6800000000003,
            "changePct": -0.38363468610859686,
            "currency": "CAD",
            "exchange": "TSI",
            "exchangeName": "Toronto",
            "dayHigh": 34901.58,
            "dayLow": 34512.26,
            "volume": 294783467,
            "marketTime": "2026-12-11T21:20:01.000Z"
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
            "price": 165174.38,
            "previousClose": 165566,
            "change": -391.61999999999534,
            "changePct": -0.23653407100491367,
            "currency": "BRL",
            "exchange": "SAO",
            "exchangeName": "São Paulo",
            "dayHigh": 166708.98,
            "dayLow": 164996.3,
            "volume": 0,
            "marketTime": "2026-12-11T21:21:00.000Z"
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
            "price": 69131.93,
            "previousClose": 69502.2,
            "change": -370.2700000000041,
            "changePct": -0.5327457260345775,
            "currency": "MXN",
            "exchange": "MEX",
            "exchangeName": "Mexico",
            "dayHigh": 69709.9,
            "dayLow": 69063.72,
            "volume": 144876347,
            "marketTime": "2026-12-11T21:26:02.000Z"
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
            "price": 10790.92,
            "previousClose": 10877.3,
            "change": -86.3799999999992,
            "changePct": -0.7941308964540759,
            "currency": "GBP",
            "exchange": "FGI",
            "exchangeName": "FTSE Index",
            "dayHigh": 10877.42,
            "dayLow": 10665.62,
            "volume": 0,
            "marketTime": "2026-12-11T16:35:30.000Z"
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
            "price": 25315.6,
            "previousClose": 25605.1,
            "change": -289.5,
            "changePct": -1.130634131481619,
            "currency": "EUR",
            "exchange": "GER",
            "exchangeName": "XETRA",
            "dayHigh": 25317.92,
            "dayLow": 24890.77,
            "volume": 0,
            "marketTime": "2026-12-11T17:00:00.000Z"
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
            "price": 8230.29,
            "previousClose": 8260.81,
            "change": -30.519999999998618,
            "changePct": -0.3694552955460617,
            "currency": "EUR",
            "exchange": "PAR",
            "exchangeName": "Paris",
            "dayHigh": 8230.29,
            "dayLow": 8086.3,
            "volume": 0,
            "marketTime": "2026-12-11T17:05:02.000Z"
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
            "price": 6075.43,
            "previousClose": 6120.96,
            "change": -45.529999999999745,
            "changePct": -0.7438375679631911,
            "currency": null,
            "exchange": "ZRH",
            "exchangeName": "Zurich",
            "dayHigh": 6076.77,
            "dayLow": 5956.32,
            "volume": null,
            "marketTime": "2026-12-11T17:00:00.000Z"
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
            "price": 57564.61,
            "previousClose": 59814,
            "change": -2249.3899999999994,
            "changePct": -3.7606413214297647,
            "currency": "JPY",
            "exchange": "OSA",
            "exchangeName": "Osaka",
            "dayHigh": 58869.91,
            "dayLow": 57559.83,
            "volume": 0,
            "marketTime": "2026-12-11T06:45:03.000Z"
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
            "price": 22227.41,
            "previousClose": 22424.4,
            "change": -196.9900000000016,
            "changePct": -0.8784627459374681,
            "currency": "HKD",
            "exchange": "HKG",
            "exchangeName": "HKSE",
            "dayHigh": 22278.24,
            "dayLow": 21892.99,
            "volume": 0,
            "marketTime": "2026-12-11T08:08:58.000Z"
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
            "price": 3629.098,
            "previousClose": 3652.7078,
            "change": -23.609800000000178,
            "changePct": -0.6463643218327011,
            "currency": "CNY",
            "exchange": "SHH",
            "exchangeName": "Shanghai",
            "dayHigh": 3634.0154,
            "dayLow": 3604.432,
            "volume": 5778552,
            "marketTime": "2026-12-11T07:00:29.000Z"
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
            "price": 10684.357,
            "previousClose": 10795.1,
            "change": -110.7430000000004,
            "changePct": -1.0258635862567311,
            "currency": "CNY",
            "exchange": "SHZ",
            "exchangeName": "Shenzhen",
            "dayHigh": 10741.985,
            "dayLow": 10530.456,
            "volume": 3450678006,
            "marketTime": "2026-12-11T08:29:13.000Z"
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
            "price": 5064.32,
            "previousClose": 5351.09,
            "change": -286.77000000000044,
            "changePct": -5.359095062875049,
            "currency": "KRW",
            "exchange": "KSC",
            "exchangeName": "KSE",
            "dayHigh": 5192.66,
            "dayLow": 5064.08,
            "volume": 213598,
            "marketTime": "2026-12-11T11:05:40.000Z"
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
            "price": 8874.8,
            "previousClose": 9096.5,
            "change": -221.70000000000073,
            "changePct": -2.437201121310402,
            "currency": "AUD",
            "exchange": "ASX",
            "exchangeName": "ASX",
            "dayHigh": 9096.5,
            "dayLow": 8874.1,
            "volume": 0,
            "marketTime": "2026-12-11T06:10:44.000Z"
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
            "price": 25921.8,
            "previousClose": 25719.4,
            "change": 202.39999999999782,
            "changePct": 0.7869545945861793,
            "currency": "INR",
            "exchange": "NSI",
            "exchangeName": "NSE",
            "dayHigh": 25953.9,
            "dayLow": 25549.9,
            "volume": 0,
            "marketTime": "2026-12-11T10:11:01.000Z"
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
            "price": 84605.19,
            "previousClose": 83839.8,
            "change": 765.3899999999994,
            "changePct": 0.9129196395983762,
            "currency": "INR",
            "exchange": "BSE",
            "exchangeName": "BSE",
            "dayHigh": 84708.39,
            "dayLow": 83317.45,
            "volume": null,
            "marketTime": "2026-12-11T10:12:25.000Z"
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
            "price": 3743.7,
            "previousClose": 3745.8,
            "change": -2.100000000000364,
            "changePct": -0.056062790325173896,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 3763.1,
            "dayLow": 3662.3,
            "volume": 123580,
            "marketTime": "2026-12-11T21:59:55.000Z"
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
            "price": 43.682,
            "previousClose": 44.323,
            "change": -0.6409999999999982,
            "changePct": -1.4462017462716834,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 44.545,
            "dayLow": 42.505,
            "volume": 50317,
            "marketTime": "2026-12-11T21:59:59.000Z"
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
            "previousClose": 1302.7,
            "change": -15,
            "changePct": -1.1514546710677822,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 1309.1,
            "dayLow": 1256.5,
            "volume": 22211,
            "marketTime": "2026-12-11T21:59:53.000Z"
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
            "price": 909.4,
            "previousClose": 911,
            "change": -1.6000000000000227,
            "changePct": -0.17563117453348218,
            "currency": "USD",
            "exchange": "NYM",
            "exchangeName": "NY Mercantile",
            "dayHigh": 927.5,
            "dayLow": 867.5,
            "volume": 6881,
            "marketTime": "2026-12-11T21:59:33.000Z"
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
            "price": 5.464,
            "previousClose": 5.552,
            "change": -0.08799999999999919,
            "changePct": -1.5850144092218874,
            "currency": "USD",
            "exchange": "CMX",
            "exchangeName": "COMEX",
            "dayHigh": 5.564,
            "dayLow": 5.423,
            "volume": 38938,
            "marketTime": "2026-12-11T21:59:58.000Z"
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
            "price": 47726.78,
            "previousClose": 47601.47,
            "change": 125.30999999999767,
            "changePct": 0.26324817279802004,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 47760.44,
            "dayLow": 47595.426,
            "volume": 15540512768,
            "marketTime": "2026-12-13T01:07:59.000Z"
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
            "price": 1463.39,
            "previousClose": 1457.6844,
            "change": 5.705600000000004,
            "changePct": 0.3914153159627697,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 1463.534,
            "dayLow": 1457.5067,
            "volume": 4710620160,
            "marketTime": "2026-12-13T01:07:48.000Z"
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
            "price": 57.32,
            "previousClose": 57.089127,
            "change": 0.23087300000000255,
            "changePct": 0.4044080057486298,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 57.452206,
            "dayLow": 57.084698,
            "volume": 1623057536,
            "marketTime": "2026-12-13T01:07:56.000Z"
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
            "price": 0.7815,
            "previousClose": 0.7774511,
            "change": 0.004048900000000022,
            "changePct": 0.5207915970535024,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 0.781975,
            "dayLow": 0.7774511,
            "volume": 829805184,
            "marketTime": "2026-12-13T01:07:57.000Z"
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
            "price": 451.46,
            "previousClose": 449.6458,
            "change": 1.8141999999999712,
            "changePct": 0.40347313374215243,
            "currency": "USD",
            "exchange": "CCC",
            "exchangeName": "CCC",
            "dayHigh": 451.4792,
            "dayLow": 449.6458,
            "volume": 569283200,
            "marketTime": "2026-12-13T01:07:58.000Z"
          }
        }
      ]
    }
  ]
};
