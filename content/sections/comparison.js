/* ======================================================================
   COMPARISON TABLE — "Pakalpojumu salīdzinājums".
   type: "table" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     columns - column headings, left to right.
     rows    - one [ ] line = one table row. First cell = row name.
               Every row must have as many cells as there are columns.

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "table",
  id: "salidzinajums",
  soft: true,
  eyebrow: {
    lv: "Izvēlieties piemērotāko",
    en: "Choose what suits best",
    ru: "Выберите подходящее"
  },
  title: {
    lv: "Pakalpojumu salīdzinājums",
    en: "Compare services",
    ru: "Сравнение услуг"
  },
  columns: [
    {
      lv: "Pakalpojums",
      en: "Service",
      ru: "Услуга"
    },
    {
      lv: "Pansija",
      en: "Boarding",
      ru: "Пансион"
    },
    {
      lv: "III līmenis",
      en: "Level III",
      ru: "III уровень"
    },
    {
      lv: "IV līmenis",
      en: "Level IV",
      ru: "IV уровень"
    }
  ],
  rows: [
    [
      {
        lv: "Izmitināšana un ēdināšana",
        en: "Accommodation and meals",
        ru: "Проживание и питание"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      }
    ],
    [
      {
        lv: "Sociālā aprūpe",
        en: "Social care",
        ru: "Социальный уход"
      },
      {
        lv: "Nē",
        en: "No",
        ru: "Нет"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      }
    ],
    [
      {
        lv: "Palīdzība pašaprūpē",
        en: "Help with personal care",
        ru: "Помощь в самообслуживании"
      },
      {
        lv: "Nē",
        en: "No",
        ru: "Нет"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      }
    ],
    [
      {
        lv: "Sociālā rehabilitācija",
        en: "Social rehabilitation",
        ru: "Социальная реабилитация"
      },
      {
        lv: "Nē",
        en: "No",
        ru: "Нет"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      }
    ],
    [
      {
        lv: "Pastiprināta aprūpe",
        en: "Enhanced care",
        ru: "Усиленный уход"
      },
      {
        lv: "Nē",
        en: "No",
        ru: "Нет"
      },
      {
        lv: "Pēc vajadzības",
        en: "As needed",
        ru: "По необходимости"
      },
      {
        lv: "Jā",
        en: "Yes",
        ru: "Да"
      }
    ],
    [
      {
        lv: "Cena diennaktī",
        en: "Price per day",
        ru: "Цена за сутки"
      },
      {
        lv: "30–36 €",
        en: "€30–€36",
        ru: "30–36 €"
      },
      {
        lv: "42,80 €",
        en: "€42.80",
        ru: "42,80 €"
      },
      {
        lv: "No 46 €",
        en: "From €46",
        ru: "От 46 €"
      }
    ]
  ]
});
