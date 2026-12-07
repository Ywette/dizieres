/* ======================================================================
   HERO — first screen: big title, short sentence, buttons and main photo.
   type: "hero" (do not change)
     title    - big heading
     subtitle - sentence under the heading
     buttons  - one { } block = one button.
                style: "primary" (green) or "secondary" (outlined)
                link:  "#section-id" of the section to scroll to
     image    - main photo. Put the file in images/photos/.
                width/height = real pixel size of the photo.
                alt = description for Google and blind visitors.

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "hero",
  title: {
    lv: "Sociālās aprūpes centrs „Dižieres”",
    en: "Dižieres Social Care Centre",
    ru: "Центр социального ухода «Дижиерес»"
  },
  subtitle: {
    lv: "Vieta, kur rūpes kļūst par mājām.",
    en: "A place where care feels like home.",
    ru: "Место, где забота дарит ощущение дома."
  },
  buttons: [
    {
      text: {
        lv: "Sazinieties ar mums!",
        en: "Contact us!",
        ru: "Свяжитесь с нами!"
      },
      link: "#kontaktforma",
      style: "primary"
    },
    {
      text: {
        lv: "Mūsu pakalpojumu cenas",
        en: "Our prices",
        ru: "Стоимость услуг"
      },
      link: "#cenas",
      style: "secondary"
    }
  ],
  image: {
    src: "images/photos/1-dizieres-home.webp",
    width: 1448,
    height: 1086,
    alt: {
      lv: "Sociālās aprūpes centra „Dižieres” ēka zaļumos Puzes pagastā, Ventspils novadā",
      en: "The Dižieres social care centre building surrounded by greenery in Puze parish, Ventspils municipality",
      ru: "Здание центра социального ухода «Дижиерес» в окружении зелени, Пузская волость, Вентспилсский край"
    }
  }
});
