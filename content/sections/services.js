/* ======================================================================
   SERVICES — "Mūsu pakalpojumi": list with icons.
   type: "icon-list" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     items  - one { } block = one service (icon + text).
     button - button under the list. Delete the button block to remove it.
     Available icons: leaf, heart-plus, home-heart, clock, bed, utensils,
                      medical, sprout, person, sun

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "icon-list",
  id: "aprupe",
  menu: {
    lv: "Pakalpojumi",
    en: "Services",
    ru: "Услуги"
  },
  eyebrow: {
    lv: "Ko mēs piedāvājam",
    en: "What we offer",
    ru: "Что мы предлагаем"
  },
  title: {
    lv: "Mūsu pakalpojumi",
    en: "Our services",
    ru: "Наши услуги"
  },
  items: [
    {
      icon: "clock",
      text: {
        lv: "Diennakts sociālā aprūpe.",
        en: "Round-the-clock social care.",
        ru: "Круглосуточный социальный уход."
      }
    },
    {
      icon: "bed",
      text: {
        lv: "Izmitināšana mājīgās divvietīgās istabās.",
        en: "Accommodation in comfortable twin rooms.",
        ru: "Проживание в уютных двухместных комнатах."
      }
    },
    {
      icon: "utensils",
      text: {
        lv: "Ēdināšana.",
        en: "Meals.",
        ru: "Питание."
      }
    },
    {
      icon: "medical",
      text: {
        lv: "Veselības aprūpes organizēšana.",
        en: "Healthcare coordination.",
        ru: "Организация медицинской помощи."
      }
    },
    {
      icon: "sprout",
      text: {
        lv: "Sociālā rehabilitācija.",
        en: "Social rehabilitation.",
        ru: "Социальная реабилитация."
      }
    },
    {
      icon: "person",
      text: {
        lv: "Individuāla pieeja un atbalsts ikdienā.",
        en: "Individual attention and daily support.",
        ru: "Индивидуальный подход и повседневная поддержка."
      }
    },
    {
      icon: "sun",
      text: {
        lv: "Saturīga brīvā laika pavadīšana un klientu spējām pielāgotas aktivitātes.",
        en: "Meaningful leisure and activities suited to residents’ abilities.",
        ru: "Содержательный досуг и занятия с учётом возможностей проживающих."
      }
    }
  ],
  button: {
    text: {
      lv: "Skatīt cenas",
      en: "View prices",
      ru: "Посмотреть цены"
    },
    link: "#cenas",
    style: "secondary"
  }
});
