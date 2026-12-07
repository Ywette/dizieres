/* ======================================================================
   SITE INFO — shared details used in the top bar, header, footer and form.
   Change a phone number or email here once; it updates everywhere.
   (Google business info in index.html <head> has to be updated by hand.)
   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

var siteInfo = {
  // Full name: footer, copyright line
  name: {
    lv: "Sociālās aprūpes centrs „Dižieres”",
    en: "Dižieres Social Care Centre",
    ru: "Центр социального ухода «Дижиерес»"
  },
  // Phone numbers, written as they should appear. Add or remove numbers freely.
  phones: ["+371 20684222", "+371 20712333"],
  email: "info@dizieres.lv",
  // Address lines in the footer and the map link opened on click
  address: {
    lines: [
      {
        lv: "Stikli, Puzes pagasts,",
        en: "Stikli, Puze Parish,",
        ru: "Стикли, Пузская волость,"
      },
      {
        lv: "Ventspils novads, LV-3613",
        en: "Ventspils Municipality, LV-3613",
        ru: "Вентспилсский край, LV-3613"
      }
    ],
    mapLink: "https://www.google.com/maps/search/?api=1&query=57.325646%2C22.259612"
  },
  // Social media icons in the top bar. Available icons: facebook, tiktok, instagram
  social: [
    {
      name: "Facebook",
      icon: "facebook",
      link: "https://www.facebook.com/profile.php?id=61590666352729"
    },
    {
      name: "TikTok",
      icon: "tiktok",
      link: "https://www.tiktok.com/@dizieres"
    },
    {
      name: "Instagram",
      icon: "instagram",
      link: "https://www.instagram.com/dizieres"
    }
  ],
  // Green button at the end of the menu (always visible, also on mobile)
  reservationButton: {
    text: {
      lv: "Brīvas vietas",
      en: "Available places",
      ru: "Свободные места"
    },
    link: "#kontaktforma"
  },
  footer: {
    addressTitle: {
      lv: "Adrese",
      en: "Address",
      ru: "Адрес"
    },
    phoneTitle: {
      lv: "Tālrunis",
      en: "Phone",
      ru: "Телефон"
    },
    emailTitle: {
      lv: "E-pasts",
      en: "Email",
      ru: "Эл. почта"
    },
    socialTitle: {
      lv: "Sociālie tīkli",
      en: "Social media",
      ru: "Социальные сети"
    },
    copyrightYear: "2026",
    developedBy: {
      lv: "Mājaslapu izstrādājs - Digital Flow",
      en: "Website developed by Digital Flow",
      ru: "Сайт разработан Digital Flow"
    }
  }
};
