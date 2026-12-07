/* ======================================================================
   LEGAL DETAILS — "Juridiskā informācija un rekvizīti".
   type: "details" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#rekviziti"). Must be unique.
     soft    - true = light grey-beige background, false = page background.
     title   - section title. (No "menu" line, so the section is not in the menu.)
     intro   - name, legal status and registered service shown at the top (no card).
     cards   - one { } block = one card.
               icon   - pin, mail, document (or any icon listed in README)
               title  - card title
               wide   - true = card takes the full width
               table  - true = rows shown as "label | value" table
               items  - one { } block = one group: label + values.
                        link   - (optional) makes the whole group clickable, e.g. a Google Maps link
                        icon   - (optional) icon in front of a linked group, e.g. "pin"
                        values - one line each. A line can be:
                          "plain text"  or  { lv: "...", en: "...", ru: "..." }
                          { text: ..., strong: true }        -> bold line
                          { text: ..., link: "tel:+371..." } -> clickable (tel: / mailto:)
                          { text: ..., note: true }          -> grey italic note

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "details",
  id: "rekviziti",
  soft: true,
  title: {
    lv: "Juridiskā informācija un rekvizīti",
    en: "Legal information and company details",
    ru: "Юридическая информация и реквизиты"
  },
  intro: {
    name: { lv: "Sociālās aprūpes centrs „Dižieres”", en: "Dižieres Social Care Centre", ru: "Центр социального ухода «Дижиерес»" },
    status: { lv: "SIA „IP17” struktūrvienība", en: "Structural unit of SIA “IP17”", ru: "Структурное подразделение SIA «IP17»" },
    serviceLabel: { lv: "Reģistrētais pakalpojums", en: "Registered service", ru: "Зарегистрированная услуга" },
    service: {
      lv: "Ilgstoša sociālā aprūpe un sociālā rehabilitācija ar izmitināšanu.",
      en: "Long-term social care and social rehabilitation with accommodation.",
      ru: "Долгосрочный социальный уход и социальная реабилитация с проживанием."
    }
  },
  cards: [
    {
      title: { lv: "Kur mūs atrast?", en: "Where to find us", ru: "Где нас найти" },
      items: [
        {
          label: { lv: "Sociālās aprūpes centra adrese", en: "Social care centre address", ru: "Адрес центра социального ухода" },
          link: "https://www.google.com/maps/search/?api=1&query=57.325646%2C22.259612",  // opens Google Maps
          icon: "pin",
          values: [
            { text: { lv: "„Dižieres”", en: "“Dižieres”", ru: "«Dižieres»" }, strong: true },
            { lv: "Stikli, Puzes pagasts,", en: "Stikli, Puze Parish,", ru: "Stikli, Puzes pagasts," },
            { lv: "Ventspils novads, LV-3613, Latvija.", en: "Ventspils Municipality, LV-3613, Latvia.", ru: "Ventspils novads, LV-3613, Латвия." }
          ]
        }
      ]
    },
    {
      icon: "mail",
      title: { lv: "Saziņai ar mums", en: "Contact us", ru: "Связаться с нами" },
      items: [
        {
          label: { lv: "Tālruņi", en: "Phone", ru: "Телефоны" },
          values: [
            { text: "+371 20684222", link: "tel:+37120684222" },
            { text: "+371 20712333", link: "tel:+37120712333" }
          ]
        },
        {
          label: { lv: "Elektroniskajai sarakstei", en: "For email correspondence", ru: "Для электронной переписки" },
          values: [
            { text: "info@dizieres.lv", link: "mailto:info@dizieres.lv" }
          ]
        }
        // Postal address for letters and documents — add when the approved address is known:
        // ,{
        //   label: { lv: "Vēstuļu un dokumentu nosūtīšanai pa pastu", en: "For letters and documents by post", ru: "Для отправки писем и документов по почте" },
        //   values: [
        //     { lv: "...", en: "...", ru: "..." }
        //   ]
        // }
      ]
    },
    {
      icon: "document",
      title: { lv: "Juridiskie rekvizīti", en: "Company details", ru: "Юридические реквизиты" },
      wide: true,
      table: true,
      items: [
        {
          label: { lv: "Juridiskā persona", en: "Legal entity", ru: "Юридическое лицо" },
          values: [{ lv: "SIA „IP17”", en: "SIA “IP17”", ru: "SIA «IP17»" }]
        },
        {
          label: { lv: "Uzņēmuma reģistrācijas numurs", en: "Company registration number", ru: "Регистрационный номер предприятия" },
          values: ["40203713792"]
        },
        {
          label: { lv: "Juridiskā adrese", en: "Legal address", ru: "Юридический адрес" },
          values: [{ lv: "Bākas iela 1, Rīga, LV-1030, Latvija.", en: "Bākas iela 1, Riga, LV-1030, Latvia.", ru: "Bākas iela 1, Рига, LV-1030, Латвия." }]
        },
        {
          label: { lv: "VID struktūrvienības reģistrācijas numurs", en: "Structural unit registration number (State Revenue Service)", ru: "Регистрационный номер структурного подразделения (СГД)" },
          values: ["91443058158"]
        },
        {
          label: {
            lv: "Labklājības ministrijas Sociālo pakalpojumu sniedzēju reģistrācijas numurs un derīguma termiņš",
            en: "Register of Social Service Providers (Ministry of Welfare), registration number",
            ru: "Номер в Регистре поставщиков социальных услуг (Министерство благосостояния)"
          },
          values: ["Nr. 2051 (19.05.2026. līdz 19.05.2031.)"]
        },
        {
          label: { lv: "Reģistrācijas datums", en: "Registration date", ru: "Дата регистрации" },
          values: ["19.05.2026."]
        },
        {
          label: { lv: "Pārreģistrācijas termiņš", en: "Re-registration due", ru: "Срок перерегистрации" },
          values: ["19.05.2031."]
        }
      ]
    }
  ]
});
