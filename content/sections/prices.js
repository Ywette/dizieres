/* ======================================================================
   PRICES — "Mūsu pakalpojumu cenas": price cards.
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
  id: "cenas",
  menu: {
    lv: "Pakalpojumu cenas",
    en: "Service prices",
    ru: "Стоимость услуг"
  },
  soft: true,
  eyebrow: {
    lv: "Pakalpojumu maksa",
    en: "Service fees",
    ru: "Стоимость услуг"
  },
  title: {
    lv: "Mūsu pakalpojumu cenas",
    en: "Our prices",
    ru: "Стоимость услуг"
  },
  lead: {
    lv: "Cenas norādītas par diennakti vienai personai.",
    en: "Prices are per person per day.",
    ru: "Цены указаны за сутки на одного человека."
  },
  cards: [
    {
      title: {
        lv: "Pansijas tipa izmitināšana — 30,00–36,00 €",
        en: "Boarding accommodation — €30.00–€36.00",
        ru: "Проживание в пансионе — 30,00–36,00 €"
      },
      paragraphs: [
        {
          lv: "Piemērota personām, kuras spēj patstāvīgi veikt ikdienas pašaprūpi un vēlas dzīvot mierīgā vidē.",
          en: "For people who can manage their daily personal care independently and wish to live in a peaceful setting.",
          ru: "Подходит людям, которые могут самостоятельно обслуживать себя в быту и хотят жить в спокойной обстановке."
        }
      ],
      list: [
        {
          lv: "Izmitināšana divvietīgā istabā.",
          en: "Accommodation in a twin room.",
          ru: "Проживание в двухместной комнате."
        },
        {
          lv: "Ēdināšana.",
          en: "Meals.",
          ru: "Питание."
        },
        {
          lv: "Pakalpojums neietver individuālu aprūpi.",
          en: "Individual social care is not included in this service.",
          ru: "Индивидуальный социальный уход в эту услугу не входит."
        }
      ]
    },
    {
      title: {
        lv: "Trešais (III) aprūpes līmenis — 42,80 €",
        en: "Level III care — €42.80",
        ru: "Третий (III) уровень ухода — 42,80 €"
      },
      paragraphs: [
        {
          lv: "Piemērots personām ar izteiktiem funkcionāliem ierobežojumiem, kurām nepieciešama regulāra palīdzība ikdienā un pašaprūpē.",
          en: "For people with significant functional limitations who need regular help with daily activities and personal care.",
          ru: "Подходит людям с выраженными функциональными ограничениями, которым регулярно требуется помощь в быту и самообслуживании."
        }
      ],
      list: [
        {
          lv: "Izmitināšana divvietīgā istabā un ēdināšana.",
          en: "Accommodation in a twin room and meals.",
          ru: "Проживание в двухместной комнате и питание."
        },
        {
          lv: "Palīdzība personīgajā higiēnā, ģērbšanās, ēšanas un pārvietošanās laikā.",
          en: "Help with personal hygiene, dressing, eating and getting around.",
          ru: "Помощь с личной гигиеной, одеванием, приёмом пищи и передвижением."
        },
        {
          lv: "Diennakts aprūpe un uzraudzība atbilstoši individuālajām vajadzībām.",
          en: "Round-the-clock care and supervision tailored to individual needs.",
          ru: "Круглосуточный уход и наблюдение с учётом индивидуальных потребностей."
        },
        {
          lv: "Gultasveļa, higiēnas nodrošināšana, veļas mazgāšana un telpu uzkopšana.",
          en: "Bed linen, hygiene support, laundry and room cleaning.",
          ru: "Постельное бельё, помощь в соблюдении гигиены, стирка и уборка помещений."
        },
        {
          lv: "Veselības aprūpes organizēšana, atbalsts ārsta nozīmēto medikamentu lietošanā.",
          en: "Healthcare coordination and help with taking prescribed medication.",
          ru: "Организация медицинской помощи и помощь в приёме назначенных врачом лекарств."
        },
        {
          lv: "Sociālā rehabilitācija un individuālajām spējām pielāgotas aktivitātes.",
          en: "Social rehabilitation and activities suited to individual abilities.",
          ru: "Социальная реабилитация и занятия с учётом индивидуальных возможностей."
        },
        {
          lv: "Medikamentiem un inkontinences līdzekļiem cenā iekļauti 50,00 € kalendārajā mēnesī (par papildus izdevumiem tiek izrakstīts rēķins nākamā mēneša pirmajā datumā).",
          en: "The price includes €50.00 per calendar month for medicines and incontinence products. Additional costs are invoiced on the first day of the following month.",
          ru: "В стоимость включено 50,00 € за календарный месяц на лекарства и средства при недержании. Счёт за дополнительные расходы выставляется в первый день следующего месяца."
        }
      ]
    },
    {
      title: {
        lv: "Ceturtais (IV) aprūpes līmenis — no 46,00 €",
        en: "Level IV care — from €46.00",
        ru: "Четвёртый (IV) уровень ухода — от 46,00 €"
      },
      paragraphs: [
        {
          lv: "Piemērots personām ar ļoti izteiktiem funkcionāliem ierobežojumiem, kurām nepieciešama pilna palīdzība pašaprūpē.",
          en: "For people with very significant functional limitations who need full assistance with personal care.",
          ru: "Подходит людям с тяжёлыми функциональными ограничениями, которым необходима полная помощь в самообслуживании."
        }
      ],
      list: [
        {
          lv: "Ietver III līmeņa pakalpojumus, kā arī pastiprinātu palīdzību ķermeņa kopšanā, ēšanā, pozicionēšanā un pārvietošanā, inkontinences aprūpi, izgulējumu profilaksi un klienta stāvokļa novērošanu atbilstoši individuālajām vajadzībām.",
          en: "Includes Level III services plus additional help with personal hygiene, eating, changing body position and mobility, as well as continence care, pressure sore prevention and monitoring of the resident’s condition according to individual needs.",
          ru: "Включает услуги III уровня, а также усиленную помощь при уходе за телом, приёме пищи, смене положения тела и передвижении, уход при недержании, профилактику пролежней и наблюдение за состоянием проживающего с учётом его потребностей."
        },
        {
          lv: "Medikamentiem un inkontinences līdzekļiem cenā iekļauti 50,00 € kalendārajā mēnesī (par papildus izdevumiem tiek izrakstīts rēķins nākamā mēneša pirmajā datumā).",
          en: "The price includes €50.00 per calendar month for medicines and incontinence products. Additional costs are invoiced on the first day of the following month.",
          ru: "В стоимость включено 50,00 € за календарный месяц на лекарства и средства при недержании. Счёт за дополнительные расходы выставляется в первый день следующего месяца."
        }
      ]
    }
  ]
});
