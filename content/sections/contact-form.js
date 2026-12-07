/* ======================================================================
   CONTACT FORM — "Uzrakstiet mums". Messages are sent by Web3Forms
   (web3forms.com) to the email of the Web3Forms account.
   type: "contact-form" (do not change)

   Section settings:
     id      - the address of the section (used in links, e.g. "#cenas"). Must be unique.
     menu    - text in the top menu. Delete the menu line to hide it from the menu.
     soft    - true = light grey-beige background, false = page background.
     eyebrow - small uppercase line above the title.
     title   - section title.
     web3forms - access key from the Web3Forms dashboard, email subject and sender name.
     fields    - labels and example texts of the form fields.
     topics    - choices in "Par ko vēlaties interesēties?". One { } = one choice.
                 value "reservation" = "Rezervēt vietu" (opened by the reservation buttons);
                 value "general" hides the resident fields. Keep these two values.
     messages  - texts shown while sending, after success and after an error.
     errors    - short error texts shown above a field that is filled in wrongly.
     consent   - text of the required consent checkbox. emailLine = how consent is recorded in the email.

   TEXTS: every text has three languages side by side:
     { lv: "latviski", en: "in English", ru: "по-русски" }
   Change all three. A plain "text" (without lv/en/ru) is shown the same in all languages.
   Keep the quotes "..." and the commas between items.
   ====================================================================== */

addSection({
  type: "contact-form",
  id: "kontaktforma",
  menu: {
    lv: "Sazināties",
    en: "Contact",
    ru: "Связаться"
  },
  eyebrow: {
    lv: "Kontaktforma",
    en: "Contact form",
    ru: "Контактная форма"
  },
  title: {
    lv: "Uzrakstiet mums",
    en: "Write to us",
    ru: "Напишите нам"
  },
  web3forms: {
    accessKey: "055163e1-8206-471d-82fd-22b36bbd2317",
    subject: "Jauna ziņa no dizieres.lv",
    fromName: "dizieres.lv"
  },
  fields: {
    name: {
      label: {
        lv: "Vārds un uzvārds",
        en: "Full name",
        ru: "Имя и фамилия"
      },
      placeholder: {
        lv: "Vārds, uzvārds",
        en: "First and last name",
        ru: "Имя, фамилия"
      }
    },
    phone: {
      label: {
        lv: "Tālruņa numurs",
        en: "Phone number",
        ru: "Номер телефона"
      },
      placeholder: "+371 …"
    },
    email: {
      label: {
        lv: "E-pasta adrese",
        en: "Email address",
        ru: "Адрес электронной почты"
      },
      placeholder: {
        lv: "vards@piemers.lv",
        en: "name@example.com",
        ru: "name@example.com"
      }
    },
    topic: {
      label: {
        lv: "Par ko vēlaties interesēties?",
        en: "What would you like to ask about?",
        ru: "Что вас интересует?"
      },
      placeholder: {
        lv: "Izvēlieties tematu",
        en: "Select a topic",
        ru: "Выберите тему"
      }
    },
    resident: {
      label: {
        lv: "Nākamā iemītnieka vārds un uzvārds",
        en: "Prospective resident’s full name",
        ru: "Имя и фамилия будущего проживающего"
      }
    },
    age: {
      label: {
        lv: "Vecums",
        en: "Age",
        ru: "Возраст"
      }
    },
    relationship: {
      label: {
        lv: "Radniecība (pamats)",
        en: "Relationship or basis for representing the resident",
        ru: "Степень родства или основание для представительства"
      }
    },
    arrival: {
      label: {
        lv: "Plānotā ierašanās",
        en: "Planned arrival",
        ru: "Планируемая дата заезда"
      }
    },
    message: {
      label: {
        lv: "Ziņa",
        en: "Message",
        ru: "Сообщение"
      }
    }
  },
  topics: [
    {
      value: "reservation",
      text: {
        lv: "Rezervēt vietu",
        en: "Reserve a place",
        ru: "Забронировать место"
      }
    },
    {
      value: "general",
      text: {
        lv: "Vispārīgs jautājums",
        en: "General enquiry",
        ru: "Общий вопрос"
      }
    },
    {
      value: "boarding",
      text: {
        lv: "Pansijas tipa izmitināšana",
        en: "Boarding accommodation",
        ru: "Проживание в пансионе"
      }
    },
    {
      value: "level-iii",
      text: {
        lv: "Trešais (III) aprūpes līmenis",
        en: "Level III care",
        ru: "Третий (III) уровень ухода"
      }
    },
    {
      value: "level-iv",
      text: {
        lv: "Ceturtais (IV) aprūpes līmenis",
        en: "Level IV care",
        ru: "Четвёртый (IV) уровень ухода"
      }
    },
    {
      value: "short-stay",
      text: {
        lv: "Īslaicīga izmitināšana un sociālā aprūpe",
        en: "Short-term accommodation and social care",
        ru: "Краткосрочное проживание и социальный уход"
      }
    },
    {
      value: "prices-availability",
      text: {
        lv: "Cenas un brīvās vietas",
        en: "Prices and availability",
        ru: "Цены и наличие свободных мест"
      }
    }
  ],
  consent: {
    // Required checkbox before the send button; the privacy policy link text comes from content/privacy.js
    text: {
      lv: "Piekrītu formā norādīto datu apstrādei, lai saņemtu atbildi.",
      en: "I agree to the processing of the data in this form to receive a reply.",
      ru: "Я согласен(-на) на обработку указанных в форме данных для получения ответа."
    },
    emailLine: "Piekrišana datu apstrādei"
  },
  sendButton: {
    lv: "Nosūtīt",
    en: "Send",
    ru: "Отправить"
  },
  messages: {
    sending: {
      lv: "Sūta…",
      en: "Sending…",
      ru: "Отправка…"
    },
    sent: {
      lv: "Paldies! Jūsu ziņa ir nosūtīta. Sazināsimies ar jums tuvākajā laikā.",
      en: "Thank you! Your message has been sent. We will contact you soon.",
      ru: "Спасибо! Ваше сообщение отправлено. Мы скоро свяжемся с вами."
    },
    failed: {
      lv: "Neizdevās nosūtīt ziņu. Lūdzu, mēģiniet vēlreiz vai zvaniet +371 20684222.",
      en: "The message could not be sent. Please try again or call +371 20684222.",
      ru: "Не удалось отправить сообщение. Попробуйте ещё раз или позвоните +371 20684222."
    }
  },
  errors: {
    required: {
      lv: "Obligāts lauks",
      en: "Required",
      ru: "Обязательное поле"
    },
    name: {
      lv: "Tikai burti",
      en: "Letters only",
      ru: "Только буквы"
    },
    phone: {
      lv: "Tikai cipari",
      en: "Numbers only",
      ru: "Только цифры"
    },
    email: {
      lv: "Nepareizs e-pasts",
      en: "Invalid email",
      ru: "Неверный e-mail"
    },
    age: {
      lv: "Nepareizs vecums",
      en: "Invalid age",
      ru: "Неверный возраст"
    },
    consent: {
      lv: "Nepieciešama piekrišana",
      en: "Consent required",
      ru: "Требуется согласие"
    }
  }
});
