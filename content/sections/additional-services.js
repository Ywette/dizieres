/* ======================================================================
   ADDITIONAL SERVICES — short-term stay (same layout as price cards).
   type: "price-cards" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     lead  - sentence under the title (delete the line if not needed).
     cards - one { } block = one price card:
               title      - heading with the price
               paragraphs - description paragraphs (one { } = one paragraph)
               list       - bullet points (one { } = one bullet). Can be left out.
     When a price changes, also update the comparison table (comparison.js).

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "price-cards",
  id: "papildu-pakalpojumi",
  eyebrow: {
    lv: "Īslaicīgi un individuāli",
    en: "Short-term and individual",
    ru: "Краткосрочно и индивидуально"
  },
  title: {
    lv: "Papildu pakalpojumi un apraksts",
    en: "Additional services and details",
    ru: "Дополнительные услуги и их описание"
  },
  cards: [
    {
      title: {
        lv: "Īslaicīga izmitināšana un sociālā aprūpe — no 50,00 €",
        en: "Short-term accommodation and social care — from €50.00",
        ru: "Краткосрочное проживание и социальный уход — от 50,00 €"
      },
      paragraphs: [
        {
          lv: "Piemērota personām, kurām nepieciešama īslaicīga palīdzība ikdienā, piemēram, pēc ārstēšanās stacionārā vai laikā, kad tuvinieki nevar nodrošināt nepieciešamo aprūpi. Pakalpojuma saturs tiek noteikts individuāli.",
          en: "For people who temporarily need help with everyday activities, for example after a hospital stay or when relatives are unable to provide the required care. Services are tailored to each person.",
          ru: "Подходит людям, которым временно нужна помощь в повседневной жизни, например после лечения в стационаре или когда близкие не могут обеспечить необходимый уход. Перечень услуг определяется индивидуально."
        },
        {
          lv: "Īpašos gadījumos pakalpojuma maksa tiek noteikta individuāli, izvērtējot klienta aprūpes vajadzības un nepieciešamo pakalpojumu apjomu.",
          en: "In special cases, the price is set individually based on the resident’s care needs and the services required.",
          ru: "В особых случаях стоимость определяется индивидуально с учётом потребностей проживающего в уходе и объёма необходимых услуг."
        }
      ]
    }
  ]
});
