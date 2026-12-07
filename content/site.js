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
        lv: "Ventspils novads,",
        en: "Ventspils Municipality,",
        ru: "Вентспилсский край,"
      },
      "LV-3613"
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
    // One line under the name at the top of the footer
    unitNumber: {
      label: { lv: "VID struktūrvienības reģistrācijas numurs", en: "Structural unit registration number (State Revenue Service)", ru: "Регистрационный номер структурного подразделения (СГД)" },
      value: "91443058158"
    },
    // Company details block in the footer (title + label/value rows).
    // The same details are also in content/sections/legal-details.js — update both.
    legal: {
      title: { lv: "Juridiskie rekvizīti", en: "Company details", ru: "Юридические реквизиты" },
      items: [
        { label: { lv: "Juridiskā persona", en: "Legal entity", ru: "Юридическое лицо" },
          value: { lv: "SIA „IP17”", en: "SIA “IP17”", ru: "SIA «IP17»" } },
        { label: { lv: "Juridiskā adrese", en: "Legal address", ru: "Юридический адрес" },
          value: { lv: "Bākas iela 1, Rīga, LV-1030, Latvija.", en: "Bākas iela 1, Riga, LV-1030, Latvia.", ru: "Bākas iela 1, Рига, LV-1030, Латвия." } },
        { label: { lv: "Uzņēmuma reģistrācijas numurs", en: "Company registration number", ru: "Регистрационный номер предприятия" },
          value: "40203713792" },
        { label: { lv: "Labklājības ministrijas Sociālo pakalpojumu sniedzēju reģistrācijas numurs", en: "Register of Social Service Providers (Ministry of Welfare), registration number", ru: "Номер в Регистре поставщиков социальных услуг (Министерство благосостояния)" },
          value: "2051" },
        { label: { lv: "Reģistrācijas datums", en: "Registration date", ru: "Дата регистрации" },
          value: "19.05.2026." },
        { label: { lv: "Pārreģistrācijas termiņš", en: "Re-registration due", ru: "Срок перерегистрации" },
          value: "19.05.2031." }
      ]
    },
    copyrightYear: "2026",
    developedBy: {
      lv: "Mājaslapu izstrādājs - Digital Flow",
      en: "Website developed by Digital Flow",
      ru: "Сайт разработан Digital Flow"
    }
  }
};
