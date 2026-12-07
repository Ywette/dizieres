/* ======================================================================
   GALLERY — photos and videos.
   type: "gallery" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     items - one { } block = one photo or video.
       Photo: { image: "images/photos/name.webp", width: 1600, height: 1200,
                alt: { lv: "...", en: "...", ru: "..." } }
              width/height = real pixel size (keeps the layout steady while loading).
       Video: { video: "videos/name.mp4", label: { lv: "...", en: "...", ru: "..." } }
     Put new photos in images/photos/ and videos in videos/.
     Also put an 800 px wide copy of each photo (same file name) in images/photos/mobile/ for phones.

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "gallery",
  id: "galerija",
  eyebrow: {
    lv: "Mūsu ikdiena",
    en: "Our everyday life",
    ru: "Наши будни"
  },
  title: {
    lv: "Galerija",
    en: "Gallery",
    ru: "Галерея"
  },
  items: [
    {
      image: "images/photos/1-dizieres-home.webp",
      width: 1448,
      height: 1086,
      alt: {
        lv: "Sociālās aprūpes centra „Dižieres” ēka zaļumos Puzes pagastā, Ventspils novadā",
        en: "The Dižieres social care centre building surrounded by greenery in Puze parish, Ventspils municipality",
        ru: "Здание центра социального ухода «Дижиерес» в окружении зелени, Пузская волость, Вентспилсский край"
      }
    },
    {
      image: "images/photos/2-dizieres_eka.webp",
      width: 621,
      height: 350,
      alt: {
        lv: "Sociālās aprūpes centra „Dižieres” ēka un sēta Puzes pagastā, Ventspils novadā",
        en: "The Dižieres social care centre building and grounds in Puze parish, Ventspils municipality",
        ru: "Здание и территория центра социального ухода «Дижиерес», Пузская волость, Вентспилсский край"
      }
    },
    {
      image: "images/photos/3-socialais-aprupes-nams-dizieres.webp",
      width: 1048,
      height: 885,
      alt: {
        lv: "Mājīga divvietīga istaba sociālās aprūpes centrā „Dižieres”",
        en: "A cosy twin room at the Dižieres social care centre",
        ru: "Уютная двухместная комната в центре социального ухода «Дижиерес»"
      }
    },
    {
      image: "images/photos/4-istabina-dizieres-socialais-aprupes-nams.webp",
      width: 1600,
      height: 1200,
      alt: {
        lv: "Divvietīga istaba ar iebūvētu skapi sociālās aprūpes centrā „Dižieres”",
        en: "A twin room with a built-in wardrobe at the Dižieres social care centre",
        ru: "Двухместная комната со встроенным шкафом в центре социального ухода «Дижиерес»"
      }
    },
    {
      image: "images/photos/5-dizieres-noskana.webp",
      width: 1200,
      height: 1600,
      alt: {
        lv: "Ziedošs kalanhoja augs iemītnieka istabā sociālās aprūpes centrā „Dižieres”",
        en: "A flowering kalanchoe in a resident’s room at the Dižieres social care centre",
        ru: "Цветущее каланхоэ в комнате проживающего в центре социального ухода «Дижиерес»"
      }
    },
    {
      image: "images/photos/7-svetku-aktivitates.webp",
      width: 1600,
      height: 1200,
      alt: {
        lv: "Latvijas dzimšanas dienai izkrāsotas Latvijas kartes — svētku aktivitāte senioriem centrā „Dižieres”",
        en: "Maps of Latvia coloured for Latvia’s birthday — a holiday activity for seniors at Dižieres",
        ru: "Раскрашенные карты Латвии ко дню рождения Латвии — праздничное занятие для пожилых в «Дижиерес»"
      }
    },
    {
      image: "images/photos/8-svetku-mielasts.webp",
      width: 1200,
      height: 1103,
      alt: {
        lv: "Iemītnieki kopā svin Latvijas dzimšanas dienu pie svētku galda sociālās aprūpes centrā „Dižieres”",
        en: "Residents celebrating Latvia’s birthday together at a festive table at the Dižieres social care centre",
        ru: "Проживающие вместе отмечают день рождения Латвии за праздничным столом в центре социального ухода «Дижиерес»"
      }
    },
    {
      image: "images/photos/9-uzkodas-aktivitate-garsigi.webp",
      width: 1600,
      height: 1200,
      alt: {
        lv: "Svētku galds ar mājās gatavotiem ēdieniem — ēdināšana senioriem centrā „Dižieres”",
        en: "A festive table with home-cooked food — meals for seniors at Dižieres",
        ru: "Праздничный стол с домашними блюдами — питание для пожилых в «Дижиерес»"
      }
    },
    {
      image: "images/photos/10-izzinosa-nodarbiba.webp",
      width: 1080,
      height: 1134,
      alt: {
        lv: "Seniore spēlē mēles bungas izzinošā nodarbībā centrā „Dižieres”",
        en: "An elderly woman playing a tongue drum during an activity session at Dižieres",
        ru: "Пожилая женщина играет на язычковом барабане на познавательном занятии в «Дижиерес»"
      }
    },
    {
      video: "videos/garsigs-ediens.mp4",
      label: {
        lv: "Video: garšīgs ēdiens senioriem sociālās aprūpes centrā „Dižieres”",
        en: "Video: delicious food for seniors at the Dižieres social care centre",
        ru: "Видео: вкусная еда для пожилых в центре социального ухода «Дижиерес»"
      }
    },
    {
      image: "images/photos/pastaiga-ektivitate.webp",
      width: 1200,
      height: 1600,
      alt: {
        lv: "Iemītnieki ar aprūpētāju pastaigā pa koku aleju pie sociālās aprūpes centra „Dižieres” Puzes pagastā",
        en: "Residents walking with a carer along the tree-lined lane at the Dižieres social care centre in Puze parish",
        ru: "Проживающие с сотрудником на прогулке по аллее у центра социального ухода «Дижиерес» в Пузской волости"
      }
    }
  ]
});
