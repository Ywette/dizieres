/* ======================================================================
   POPUP — advertisement window shown shortly after the page opens
   (once per visit). To turn it off set show: false.
   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

var sitePopup = {
  // true = popup is shown, false = popup is turned off
  show: true,
  // How many seconds after opening the page it appears
  delaySeconds: 1.5,
  eyebrow: {
    lv: "Sociālās aprūpes centrs „Dižieres”",
    en: "Dižieres Social Care Centre",
    ru: "Центр социального ухода «Дижиерес»"
  },
  intro: {
    lv: "Mēs paplašināmies!",
    en: "We’re expanding!",
    ru: "Мы расширяемся!"
  },
  title: {
    lv: "18 jaunas vietas",
    en: "18 new places",
    ru: "18 новых мест"
  },
  // Text paragraphs. One { } block = one paragraph.
  paragraphs: [
    {
      lv: "Jau drīzumā mūsu ģimenei varēs pievienoties vēl 18 jauni klienti.",
      en: "We’ll soon be able to welcome 18 more residents into our community.",
      ru: "Уже скоро мы сможем принять ещё 18 человек."
    },
    {
      lv: "Parūpējieties par sava tuvinieka nākotni savlaicīgi!",
      en: "Plan ahead for your loved one’s future!",
      ru: "Позаботьтесь о будущем близкого человека заранее!"
    }
  ],
  closeButton: {
    lv: "Aizvērt",
    en: "Close",
    ru: "Закрыть"
  },
  // Button that opens the contact form with "Rezervēt vietu" selected
  actionButton: {
    text: {
      lv: "Piesakieties vietas rezervācijai",
      en: "Request a reservation",
      ru: "Подать заявку на бронирование места"
    },
    link: "#kontaktforma"
  },
  note: {
    lv: "Profesionāla aprūpe. Ģimeniska vide. Cieņpilna ikdiena.",
    en: "Professional care. A family-like setting. Dignity in everyday life.",
    ru: "Профессиональный уход. Семейная атмосфера. Уважение и достоинство каждый день."
  }
};
