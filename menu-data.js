/* iana's bistro — 2–4 decembrie 2026 (v30).
   Alergenii ingredientelor compuse se confirmă pe etichetele furnizorilor. */
window.IANA_MENU = {
  "title": "iana's bistro",
  "week": "2–4 decembrie 2026",
  "days": [
    {
      "key": "miercuri",
      "label": "Miercuri",
      "date": "2 dec",
      "menus": [
        {
          "label": "Meniul zilei – cu pui",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de linte verde",
              "quantity": "300 ml",
              "ingredients": "Linte verde, ceapă, țelină, morcov, cartof, smântână vegetală de gătit, roșii, ardei, ulei de măsline.",
              "allergens": [
                9
              ],
              "note": "Compoziția smântânii vegetale de gătit și eventualii alergeni suplimentari se verifică pe eticheta produsului."
            },
            {
              "name": "Orzo cu pui și spanac",
              "quantity": "250 g",
              "ingredients": "Făină, ou, sare, piept de pui, spanac, rozmarin.",
              "allergens": [
                1,
                3
              ]
            }
          ]
        },
        {
          "label": "Meniul zilei – cu tofu",
          "price": 40,
          "dishes": [
            {
              "name": "Supă cremă de linte verde",
              "quantity": "300 ml",
              "ingredients": "Linte verde, ceapă, țelină, morcov, cartof, smântână vegetală de gătit, roșii, ardei, ulei de măsline.",
              "allergens": [
                9
              ],
              "note": "Compoziția smântânii vegetale de gătit și eventualii alergeni suplimentari se verifică pe eticheta produsului."
            },
            {
              "name": "Orzo cu tofu și spanac",
              "quantity": "250 g",
              "ingredients": "Orzo, tofu, spanac, rozmarin (rețetă de confirmat).",
              "allergens": [
                1,
                6
              ],
              "note": "Pentru varianta de post este necesar orzo fără ou. Confirmați compoziția pastelor și a tofu-ului; rețeta inițială pentru varianta cu pui conține ou."
            }
          ],
          "fast": true
        }
      ],
      "dessert": {
        "name": "Budincă de avocado și kaki cu cacao",
        "quantity": "120 g",
        "ingredients": "Avocado, kaki, cacao, miere.",
        "allergens": [],
        "allergenStatus": "none",
        "included": true,
        "note": "Conține miere; pentru un meniu strict vegan, verificați cu personalul dacă există o alternativă fără miere."
      }
    },
    {
      "key": "joi",
      "label": "Joi",
      "date": "3 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Ciorbă de legume",
              "quantity": "300 ml",
              "ingredients": "Cartof, usturoi, țelină, ceapă, dovlecei, praz, lapte, ardei, ulei de măsline.",
              "allergens": [
                7,
                9
              ]
            },
            {
              "name": "Pulpe de pui la cuptor cu legume și cartofi",
              "quantity": "250 g",
              "ingredients": "Pulpe de pui, ardei, porumb, fasole verde, ulei de măsline, cartofi.",
              "allergens": [],
              "allergenStatus": "none"
            }
          ]
        }
      ],
      "dessert": {
        "name": "iana’s Tiramisu",
        "quantity": "150 g",
        "ingredients": "Mascarpone, frișcă lichidă, gălbenuș de ou pasteurizat, zahăr, cacao, biscuiți amaretti, cafea decofeinizată.",
        "allergens": [
          3,
          7,
          8
        ],
        "included": true,
        "note": "Alergenii biscuiților amaretti, inclusiv prezența glutenului și tipul de fructe cu coajă lemnoasă, trebuie confirmați pe etichetă."
      }
    },
    {
      "key": "vineri",
      "label": "Vineri",
      "date": "4 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de legume",
              "quantity": "300 ml",
              "ingredients": "Cartof, usturoi, țelină, ceapă, dovlecei, praz, lapte, ardei, smântână de gătit vegetală, ulei de măsline.",
              "allergens": [
                7,
                9
              ],
              "note": "Compoziția smântânii vegetale de gătit și eventualii alergeni suplimentari se verifică pe eticheta produsului."
            },
            {
              "name": "Bol cu orez și pui",
              "quantity": "250 g",
              "ingredients": "Orez, avocado, morcov, sos de soia, susan, piept de pui.",
              "allergens": [
                6,
                11
              ],
              "note": "Verificați eticheta sosului de soia pentru gluten și alți alergeni."
            }
          ],
          "alternative": {
            "name": "Pui și salată de ceapă roșie cu lămâie și pătrunjel",
            "quantity": "250 g",
            "ingredients": "Pui, ceapă roșie, lămâie, pătrunjel (menționate în denumire).",
            "allergens": [],
            "note": "Alternativă indicată în document; lista completă a ingredientelor și alergenii nu sunt precizate."
          }
        }
      ]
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
  ]
};
