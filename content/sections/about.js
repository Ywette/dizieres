/* ======================================================================
   ABOUT US — "Par mums": text paragraphs and a photo.
   type: "text-image" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     paragraphs - one { } block = one paragraph. The first one is shown slightly larger.
     image      - photo next to the text (file in images/photos/).

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "text-image",
  id: "par-mums",
  menu: {
    lv: "Par mums",
    en: "About us",
    ru: "О нас"
  },
  soft: true,
  eyebrow: {
    lv: "Iepazīstieties ar mums",
    en: "Get to know us",
    ru: "Познакомьтесь с нами"
  },
  title: {
    lv: "Par mums",
    en: "About us",
    ru: "О нас"
  },
  paragraphs: [
    {
      lv: "Sociālās aprūpes centrs „Dižieres” nodrošina ilgstošas sociālās aprūpes un sociālās rehabilitācijas pakalpojumus senioriem un pilngadīgām personām, kurām vecuma, veselības stāvokļa vai funkcionālo traucējumu dēļ nepieciešams atbalsts ikdienā.",
      en: "Dižieres Social Care Centre provides long-term social care and social rehabilitation for older people and adults who need daily support due to age, health conditions or functional limitations.",
      ru: "Центр социального ухода «Дижиерес» предоставляет услуги долгосрочного социального ухода и социальной реабилитации пожилым людям и совершеннолетним, которым необходима повседневная поддержка в силу возраста, состояния здоровья или функциональных ограничений."
    },
    {
      lv: "Mūsu mērķis ir nodrošināt cieņpilnu, drošu un pilnvērtīgu ikdienu ģimeniskā vidē, respektējot katra klienta individuālās vajadzības, intereses un dzīves pieredzi.",
      en: "Our aim is to help every resident lead a safe, fulfilling life with dignity in a family-like setting, respecting their individual needs, interests and life experience.",
      ru: "Наша цель — обеспечить каждому проживающему достойную, безопасную и полноценную повседневную жизнь в семейной атмосфере, уважая его индивидуальные потребности, интересы и жизненный опыт."
    },
    {
      lv: "Sociālās aprūpes centrs „Dižieres” piedāvā ģimenisku vidi dabas ieskautā vietā, nodrošinot klientu individuālajām vajadzībām atbilstošu sociālo aprūpi, sociālo rehabilitāciju un veselības aprūpes organizēšanu.",
      en: "Surrounded by nature, Dižieres Social Care Centre offers a family-like environment and provides social care, social rehabilitation and healthcare coordination tailored to each resident’s needs.",
      ru: "Центр социального ухода «Дижиерес» расположен среди природы. Здесь мы создаём семейную атмосферу, обеспечиваем социальный уход и социальную реабилитацию, а также организуем медицинскую помощь с учётом индивидуальных потребностей проживающих."
    },
    {
      lv: "Piedāvājam arī pansijas tipa izmitināšanu personām, kuras vēlas dzīvot mierpilnā vidē, saglabājot savu patstāvību.",
      en: "We also offer boarding accommodation for people who want to live in a peaceful setting while maintaining their independence.",
      ru: "Мы также предлагаем проживание в пансионе для тех, кто хочет жить в спокойной обстановке и сохранять самостоятельность."
    },
    {
      lv: "Mēs rūpējamies ne tikai par klientu ikdienas vajadzībām, bet arī par viņu emocionālo labsajūtu, socializēšanās iespējām un dzīves kvalitāti.",
      en: "We support residents with their everyday needs and look after their emotional well-being, opportunities to socialise and quality of life.",
      ru: "Мы заботимся о повседневных потребностях проживающих, их эмоциональном благополучии, возможностях для общения и качестве жизни."
    },
    {
      lv: "Pie mums ikviens ir gaidīts, cienīts un novērtēts. Aicinām iepazīties ar mūsu centru klātienē!",
      en: "Everyone is welcome, respected and valued here. We invite you to visit our centre in person!",
      ru: "Здесь каждого ждут, уважают и ценят. Приглашаем вас лично познакомиться с нашим центром!"
    }
  ],
  image: {
    src: "images/photos/senioru-aprupe-dizieres.webp",
    width: 1086,
    height: 1448,
    alt: {
      lv: "Aprūpētāja sirsnīgi sarunājas ar seniori — senioru aprūpe sociālās aprūpes centrā „Dižieres”",
      en: "A carer talking warmly with an elderly woman — senior care at the Dižieres social care centre",
      ru: "Сотрудница тепло беседует с пожилой женщиной — уход за пожилыми в центре социального ухода «Дижиерес»"
    }
  }
});
