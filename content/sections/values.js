/* ======================================================================
   VALUES — "Mūsu vērtības" cards.
   type: "cards" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     items   - one { } block = one card (icon + title).
               Copy a block to add a card, delete a block to remove one.
               Optional: text: { lv: "...", en: "...", ru: "..." } adds a line under the title.
     Available icons: leaf, heart-plus, home-heart, clock, bed, utensils,
                      medical, sprout, person, sun

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "cards",
  id: "vertibas",
  eyebrow: {
    lv: "Kāpēc „Dižieres”",
    en: "Why Dižieres",
    ru: "Почему «Дижиерес»"
  },
  title: {
    lv: "Mūsu vērtības",
    en: "Our values",
    ru: "Наши ценности"
  },
  items: [
    {
      icon: "leaf",
      title: {
        lv: "Daba un mierpilna vide",
        en: "Nature and a peaceful setting",
        ru: "Природа и спокойная обстановка"
      }
    },
    {
      icon: "heart-plus",
      title: {
        lv: "Profesionāla aprūpe",
        en: "Professional care",
        ru: "Профессиональный уход"
      }
    },
    {
      icon: "home-heart",
      title: {
        lv: "Ģimeniska vide",
        en: "A family-like setting",
        ru: "Семейная атмосфера"
      }
    }
  ]
});
