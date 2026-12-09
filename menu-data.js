/* iana's bistro — 7–11 decembrie 2026 (v29).
   Notă: documentul sursă este intitulat „07–11.11”; intervalul de publicare a fost
   interpretat drept 7–11 decembrie 2026 din cererea „săptămâna aceasta”.
   Vineri nu este inclusă în document. Desertul de miercuri a fost actualizat conform confirmării din 9 decembrie. Confirmați alergenii ingredientelor compuse. */
window.IANA_MENU = {
  "title": "iana's bistro",
  "week": "7–11 decembrie 2026",
  "days": [
    {
      "key": "luni",
      "label": "Luni",
      "date": "7 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Ciorbă rădăuțeană",
              "quantity": "300 ml",
              "ingredients": "Piept de pui, ceapă, țelină, morcov, cartof, smântână vegetală de gătit, ardei, ulei de măsline.",
              "allergens": [
                9
              ],
              "check": "Verificați compoziția smântânii vegetale de gătit pentru alergeni suplimentari."
            },
            {
              "name": "Mămăligă cu brânză și smântână, cu cârnat",
              "quantity": "250 g",
              "ingredients": "Mălai, telemea de vacă, smântână, cârnat de porc.",
              "allergens": [
                7
              ],
              "check": "Verificați compoziția cârnatului de porc pentru alergeni suplimentari."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Cornulețe cu rahat",
        "quantity": "120 g",
        "ingredients": "Făină, lapte, zahăr, rahat turcesc, zahăr vanilat, zahăr pudră.",
        "allergens": [
          1,
          7
        ],
        "included": true,
        "check": "Verificați tipul de făină și compoziția rahatului turcesc."
      }
    },
    {
      "key": "marti",
      "label": "Marți",
      "date": "8 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă clară de vită cu tăiței",
              "quantity": "300 ml",
              "ingredients": "Cartof, usturoi, țelină, ceapă, dovlecei, praz, lapte, ardei, ulei de măsline, tăiței de grâu, pulpă de vită.",
              "allergens": [
                1,
                7,
                9
              ],
              "check": "Conține lapte conform listei transmise; verificați și compoziția tăițeilor pentru ouă."
            },
            {
              "name": "Pui teriyaki cu orez",
              "quantity": "250 g",
              "ingredients": "Pulpe de pui, ardei, sos de soia, ghimbir, usturoi, miere, ulei de susan, susan, ulei de măsline, orez.",
              "allergens": [
                6,
                11
              ],
              "check": "Verificați eticheta sosului de soia: poate conține grâu (gluten)."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Pavlova",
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
      "key": "miercuri",
      "label": "Miercuri",
      "date": "9 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de zucchini",
              "quantity": "300 ml",
              "ingredients": "Zucchini, cartof, usturoi, țelină, ceapă, dovlecei, praz, lapte, ardei, smântână vegetală de gătit, ulei de măsline.",
              "allergens": [
                7,
                9
              ],
              "check": "Lista ingredientelor include lapte. Verificați și alergenii smântânii vegetale folosite."
            },
            {
              "name": "Noodles cu legume",
              "quantity": "250 g",
              "ingredients": "Noodles din orez, morcov, sos de soia, susan, ardei, ghimbir, ulei de susan.",
              "allergens": [
                6,
                11
              ],
              "check": "Verificați compoziția sosului de soia pentru posibilul conținut de grâu (gluten)."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Salată de fructe cu frișcă vegetală (de post)",
        "quantity": "",
        "ingredients": "Căpșune, banane, kaki, mandarine, struguri, măr, frișcă vegetală.",
        "allergens": [],
        "included": true,
        "note": "Desert de post. Pentru alergenii frișcii vegetale, consultați personalul.",
        "check": "De confirmat gramajul și eticheta frișcii vegetale (poate conține derivate din lapte sau soia)."
      }
    },
    {
      "key": "joi",
      "label": "Joi",
      "date": "10 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de legume",
              "quantity": "300 ml",
              "ingredients": "Cartof, usturoi, țelină, ceapă, dovlecei, praz, lapte, ardei, smântână vegetală de gătit, ulei de măsline.",
              "allergens": [
                7,
                9
              ],
              "check": "Conține lapte conform listei transmise; verificați compoziția smântânii vegetale."
            },
            {
              "name": "Tocăniță de cartofi cu afumătură",
              "quantity": "250 g",
              "ingredients": "Cartofi, ardei, ulei de măsline, kaiser afumat.",
              "allergens": [],
              "check": "Verificați eticheta kaiserului afumat pentru alergeni și ingrediente suplimentare."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Brioșă cu afine",
        "quantity": "150 g",
        "ingredients": "Smântână, lapte, ouă, făină, unt, afine, praf de copt, vanilie.",
        "allergens": [
          1,
          3,
          7
        ],
        "included": true,
        "check": "Alergenul gluten presupune folosirea făinii de grâu; verificați sortimentul."
      }
    },
    {
      "key": "vineri",
      "label": "Vineri",
      "date": "11 dec",
      "menus": [],
      "pending": "Meniul de vineri nu este precizat în documentul primit. Va fi anunțat după confirmare."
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
