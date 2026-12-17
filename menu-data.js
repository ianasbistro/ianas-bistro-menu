/* iana's bistro — 14–18 decembrie 2026 (v31).
   Sursă: Meniu saptamana 14-18.11.docx (titlul documentului spune .11,
   dar perioada de publicare este 14–18 decembrie 2026, săptămâna următoare).
   Desertul este inclus în fiecare zi, confirmat explicit de utilizator.
   Verificați ingredientele procesate și alergenii la etichetele furnizorilor. */
window.IANA_MENU = {
  "title": "iana's bistro",
  "week": "14–18 decembrie 2026",
  "days": [
    {
      "key": "luni",
      "label": "Luni",
      "date": "14 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă de pui cu tăiței",
              "quantity": "300 ml",
              "ingredients": "Piept de pui, ceapă, țelină, morcov, cartof, ardei, ulei de măsline, tăiței din grâu.",
              "allergens": [
                1,
                9
              ],
              "check": "Verificați compoziția tăițeilor pentru ouă și posibile urme."
            },
            {
              "name": "Orzo cu ciuperci",
              "quantity": "250 g",
              "ingredients": "Orzo, ciuperci, praz, roșii uscate, smântână de gătit.",
              "allergens": [
                1,
                7
              ],
              "check": "Alergenul 1 presupune orzo din grâu; verificați ambalajul pentru ouă sau alți alergeni și compoziția smântânii."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Cozonac (felie)",
        "quantity": "120 g",
        "ingredients": "Făină, lapte, zahăr, ou, rahat turcesc, cacao, nucă, smântână, vanilie, portocală, lămâie, stafide.",
        "allergens": [
          1,
          3,
          7,
          8
        ],
        "included": true,
        "check": "Alergenul 1 presupune făină de grâu; verificați tipul de făină și compoziția ingredientelor procesate."
      }
    },
    {
      "key": "marti",
      "label": "Marți",
      "date": "15 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de ceapă coaptă",
              "quantity": "300 ml",
              "ingredients": "Usturoi, ceapă, ardei, orez, ulei de măsline.",
              "allergens": [],
              "check": "Alergenii suplimentari depind de ingredientele efectiv utilizate."
            },
            {
              "name": "Ceafă de porc cu cartofi",
              "quantity": "250 g",
              "ingredients": "Ceafă de porc, ardei, cimbru, rozmarin, usturoi, cartofi, castraveți în oțet, ulei de măsline.",
              "allergens": [],
              "check": "Verificați eticheta castraveților în oțet pentru alergeni și conservanți."
            }
          ]
        }
      ],
      "dessert": {
        "name": "iana’s Tiramisu",
        "quantity": "150 g",
        "ingredients": "Gălbenuș de ou, zahăr, pișcoturi, mascarpone, frișcă, cafea decofeinizată, biscuiți amaretti.",
        "allergens": [
          1,
          3,
          7
        ],
        "included": true,
        "check": "Alergenii biscuiților amaretti sunt identificați din rețeta comunicată anterior: grâu, ouă și lapte. Verificați și eticheta pișcoturilor."
      }
    },
    {
      "key": "miercuri",
      "label": "Miercuri",
      "date": "16 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Ciorbă de legume",
              "quantity": "300 ml",
              "ingredients": "Fasole, mazăre, cartof, morcov, țelină, ceapă, ardei, suc de roșii, ulei de măsline.",
              "allergens": [
                9
              ]
            },
            {
              "name": "Fasole cu cârnați măcelărești din porc",
              "quantity": "250 g",
              "ingredients": "Fasole boabe, sos de roșii, ceapă, cârnați măcelărești din porc.",
              "allergens": [],
              "check": "Verificați compoziția și alergenii cârnaților măcelărești."
            }
          ],
          "alternative": {
            "name": "Fasole cu chiftele vegetale",
            "quantity": "250 g",
            "ingredients": "Fasole boabe, sos de roșii, ceapă, chiftele vegetale.",
            "allergens": [],
            "check": "Compoziția chiftelelor vegetale nu este detaliată în document. Confirmați ingredientele și alergenii înainte de servire."
          }
        }
      ],
      "dessert": {
        "name": "Negresă de post",
        "quantity": "150 g",
        "ingredients": "Făină, măr, zahăr, ulei de floarea-soarelui, apă minerală, dulceață de fructe de pădure, cacao.",
        "allergens": [
          1
        ],
        "included": true,
        "check": "Alergenul 1 presupune făină din grâu; verificați sortimentul și etichetele produselor compuse."
      }
    },
    {
      "key": "joi",
      "label": "Joi",
      "date": "17 dec",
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
              "check": "Conține lapte conform listei transmise; verificați și compoziția smântânii vegetale."
            },
            {
              "name": "Șnițel de pui cu cartofi Crispers și salată de varză",
              "quantity": "250 g",
              "ingredients": "Piept de pui, ou, făină, boia, cartofi Crispers, varză albă.",
              "allergens": [
                1,
                3
              ],
              "check": "Alergenul 1 presupune făină de grâu. Compoziția cartofilor Crispers și eventualii alergeni trebuie confirmați conform etichetei produsului utilizat."
            }
          ]
        }
      ],
      "dessert": {
        "name": "Orez cu lapte",
        "quantity": "150 g",
        "ingredients": "Orez, lapte, unt, vanilie, coajă de lămâie, zahăr.",
        "allergens": [
          7
        ],
        "included": true
      }
    },
    {
      "key": "vineri",
      "label": "Vineri",
      "date": "18 dec",
      "menus": [
        {
          "label": "Meniul zilei",
          "price": 45,
          "dishes": [
            {
              "name": "Supă cremă de roșii",
              "quantity": "300 ml",
              "ingredients": "Roșii, usturoi, ceapă, ardei, smântână vegetală de gătit, ulei de măsline, busuioc.",
              "allergens": [],
              "check": "Verificați compoziția smântânii vegetale de gătit pentru alergeni (inclusiv lapte sau soia, dacă sunt prezente)."
            },
            {
              "name": "Orez cu pui și legume",
              "quantity": "250 g",
              "ingredients": "Orez, piept de pui, boia, ardei, ceapă, morcov, porumb, fasole.",
              "allergens": []
            }
          ]
        }
      ],
      "dessert": {
        "name": "Ruladă cu mere",
        "quantity": "150 g",
        "ingredients": "Ou, făină, lapte, ulei de floarea-soarelui, unt, măr, vanilie, scorțișoară.",
        "allergens": [
          1,
          3,
          7
        ],
        "included": true,
        "check": "Alergenul 1 presupune făină de grâu; verificați tipul de făină folosit."
      }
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
