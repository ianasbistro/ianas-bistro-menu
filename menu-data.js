/* iana's bistro — 21–23 decembrie 2026 (v33) */
window.IANA_MENU = {
  "title": "iana's bistro",
  "week": "21–23 decembrie 2026",
  "holiday": {
    "start": "2026-12-24",
    "end": "2026-12-27",
    "title": "24–27 decembrie · Închis de Crăciun",
    "message": "Vă așteptăm din nou pe 28 decembrie!"
  },
  "days": [
    {
      "key": "luni",
      "label": "Luni",
      "date": "21 dec",
      "isoDate": "2026-12-21",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de usturoi copt",
              "quantity": "300 ml",
              "ingredients": "Usturoi, ceapă, țelină, morcov, cartof, ardei, ulei de măsline, lapte.",
              "allergens": [
                7,
                9
              ]
            },
            {
              "name": "Mazăre cu pui și chiflă japoneză",
              "quantity": "250 g",
              "ingredients": "Mazăre, piept de pui, sos de roșii, ceapă, usturoi, praz, morcov, ardei, chiflă japoneză.",
              "allergens": [],
              "allergenMessage": "întreabă personalul despre chifla japoneză",
              "note": "Pentru compoziția chiflei japoneze, întreabă personalul înainte de a comanda."
            }
          ]
        }
      ],
      "dessert": {
        "name": "iana’s Pavlova",
        "quantity": "150 g",
        "ingredients": "Albuș de ou, zahăr, amidon, zeamă de lămâie, smântână pentru frișcă, mascarpone, lapte condensat, afine, căpșune, coacăze.",
        "allergens": [
          3,
          7
        ],
        "included": true
      }
    },
    {
      "key": "marti",
      "label": "Marți",
      "date": "22 dec",
      "isoDate": "2026-12-22",
      "menus": [],
      "unavailable": true
    },
    {
      "key": "miercuri",
      "label": "Miercuri",
      "date": "23 dec",
      "isoDate": "2026-12-23",
      "menus": [],
      "unavailable": true
    }
  ],
  "drinks": [
    {
      "category": "Cafea",
      "items": [
        {
          "name": "Espresso",
          "price": 12
        },
        {
          "name": "Espresso dublu",
          "price": 14
        },
        {
          "name": "Cappuccino",
          "price": 16,
          "allergens": [
            7
          ],
          "note": "Preparat cu lapte."
        },
        {
          "name": "Long Black",
          "price": 16
        }
      ]
    },
    {
      "category": "Ciocolată caldă și ceai",
      "items": [
        {
          "name": "Ciocolată caldă Classic",
          "price": 18,
          "ingredients": "Lapte, zahăr, amidon, unt de cacao, cacao.",
          "allergens": [
            7
          ],
          "check": "Compoziția exactă a amestecului se verifică la produsul folosit."
        },
        {
          "name": "Ciocolată caldă albă",
          "price": 18,
          "ingredients": "Lapte, zahăr, lapte praf, amidon, unt de cacao, alune de pădure.",
          "allergens": [
            7,
            8
          ],
          "check": "Compoziția exactă a amestecului se verifică la produsul folosit."
        },
        {
          "name": "Ceai",
          "price": 14,
          "note": "Blueberry Merlot · Cherry Blossom · Earl Grey · Mango Peach · Raspberry Nectar"
        }
      ]
    },
    {
      "category": "Limonadă",
      "items": [
        {
          "name": "Limonadă clasică",
          "price": 18
        },
        {
          "name": "Limonadă cu căpșune",
          "price": 22
        }
      ]
    },
    {
      "category": "Băuturi răcoritoare și apă",
      "items": [
        {
          "name": "Pepsi",
          "price": 13
        },
        {
          "name": "Pepsi Zero",
          "price": 13
        },
        {
          "name": "7UP",
          "price": 13
        },
        {
          "name": "Lipton Ice Tea",
          "price": 13
        },
        {
          "name": "Evervess Tonic",
          "price": 14
        },
        {
          "name": "Aqua Carpatica plată",
          "price": 11
        },
        {
          "name": "Aqua Carpatica carbogazoasă",
          "price": 11
        }
      ]
    }
  ],
  "pastry": [
    {
      "name": "Pain au Chocolat",
      "price": 12,
      "category": "Produse de patiserie"
    }
  ],
  "allergenLegend": [
    "Cereale care conțin gluten",
    "Crustacee",
    "Ouă",
    "Pește",
    "Arahide",
    "Soia",
    "Lapte și produse derivate",
    "Fructe cu coajă lemnoasă",
    "Țelină",
    "Muștar",
    "Semințe de susan",
    "Dioxid de sulf și sulfiți",
    "Lupin",
    "Moluște"
  ],
  "menuPause": {
    "start": "2026-12-22",
    "end": "2026-12-23",
    "bannerTitle": "22–23 decembrie · Meniul zilei indisponibil",
    "bannerMessage": "Vă așteptăm din nou din 28 decembrie!",
    "title": "Un mic anunț de Crăciun",
    "message": "Ne cerem scuze! Din cauza volumului mare de comenzi pentru cozonaci și patiserie, în zilele de 22 și 23 decembrie nu vom pregăti meniul zilei.",
    "thanks": "Vă mulțumim pentru înțelegere și pentru că ne-ați ales să facem parte din sărbătorile voastre!",
    "returnMessage": "Vă așteptăm cu drag începând cu 28 decembrie!",
    "greeting": "Crăciun fericit!"
  }
};
