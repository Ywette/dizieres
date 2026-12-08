/* ======================================================================
   script.js — page behaviour: language switch, mobile menu, contact
   form sending, popup. Started by js/render.js after the page is built.
   ====================================================================== */
document.documentElement.classList.add('js');

window.initSite = function initSite() {
var menuToggle = document.querySelector('.menu-toggle');
var siteHeader = document.querySelector('header');
var siteTopbar = document.querySelector('.topbar');
var headerInner = document.querySelector('.header-inner');

// Burger menu: switch it on only when logo, phones, menu and language picker
// do not fit in one row (works for any language and any number of menu items).
// Text in the current language: EN/RU from siteTranslations, LV from the content files
function uiText(key) {
  var copy = siteLanguage !== 'lv' && typeof siteTranslations !== 'undefined' ? siteTranslations[siteLanguage] : null;
  if (copy && copy[key]) return copy[key];
  return (window.siteContactMessages || {})[key] || '';
}

function updateCompactHeader() {
  if (!headerInner) return;
  var root = document.documentElement;
  var wasCompact = root.classList.contains('nav-compact');
  root.classList.remove('nav-compact');
  var gap = parseFloat(window.getComputedStyle(headerInner).columnGap) || 0;
  var needed = 0;
  var visible = 0;
  Array.prototype.forEach.call(headerInner.children, function (child) {
    if (window.getComputedStyle(child).display === 'none') return;
    needed += Math.max(child.offsetWidth, child.scrollWidth);
    visible += 1;
  });
  needed += gap * Math.max(visible - 1, 0) + 24; // 24px extra breathing room around the phones
  var compact = needed > headerInner.clientWidth;
  root.classList.toggle('nav-compact', compact);
  if (wasCompact && !compact) setMenu(false);
}
var languagePicker = document.querySelector('.language-picker');
var siteLanguage = 'lv';
var languageStorageKey = 'dizieres-language';

if (siteHeader && 'ResizeObserver' in window) {
  function updateHeaderHeight() {
    var height = siteHeader.getBoundingClientRect().height + (siteTopbar ? siteTopbar.getBoundingClientRect().height : 0);
    document.documentElement.style.setProperty('--header-height', height + 'px');
  }
  updateHeaderHeight();
  var headerObserver = new ResizeObserver(updateHeaderHeight);
  headerObserver.observe(siteHeader);
  if (siteTopbar) headerObserver.observe(siteTopbar);
}

function updateMenuLabel() {
  if (!menuToggle) return;
  var open = menuToggle.getAttribute('aria-expanded') === 'true';
  var copy = siteLanguage === 'lv' ? null : siteTranslations[siteLanguage];
  var label = copy ? copy[open ? 'closeMenu' : 'openMenu'] : (open ? 'Aizvērt izvēlni' : 'Atvērt izvēlni');
  menuToggle.setAttribute('aria-label', label);
}

// LANGUAGE SWITCH
// 1. Elements with data-i18n="key" (or data-i18n-alt / -aria-label / -placeholder / -content) are translatable.
//    Latvian text is what the page shows first; EN/RU texts are in siteTranslations[en|ru][key]
//    (js/translations.js + texts from content/ files, registered by js/render.js).
// 2. At start the Latvian text of every such element is remembered.
// 3. setLanguage(lang) puts the EN/RU text (or the remembered Latvian) into each element.
// 4. The choice is saved in the browser (localStorage) and used on the next visit.
if (languagePicker && typeof siteTranslations !== 'undefined') {
  var languageButton = languagePicker.querySelector('.language-face');
  var languageMenu = languagePicker.querySelector('.language-menu');
  var languageFlag = languageButton.querySelector('.language-flag');
  var countryCodeSelect = document.querySelector('#contact-country-code');
  var translatedContent = [];
  [null, 'aria-label', 'alt', 'content', 'placeholder'].forEach(function (attribute) {
    var marker = attribute ? 'data-i18n-' + attribute : 'data-i18n';
    document.querySelectorAll('[' + marker + ']').forEach(function (element) {
      translatedContent.push({
        element: element,
        attribute: attribute,
        key: element.getAttribute(marker),
        latvian: attribute ? element.getAttribute(attribute) : element.textContent
      });
    });
  });

  function setLanguage(language) {
    var copy = Object.hasOwn(siteTranslations, language) ? siteTranslations[language] : null;
    siteLanguage = copy ? language : 'lv';
    document.documentElement.lang = siteLanguage;
    languageFlag.dataset.flag = siteLanguage;
    languageMenu.querySelectorAll('[data-lang]').forEach(function (option) {
      option.setAttribute('aria-current', option.dataset.lang === siteLanguage ? 'true' : 'false');
    });
    languagePicker.dataset.language = siteLanguage;
    translatedContent.forEach(function (item) {
      var value = copy ? copy[item.key] : item.latvian;
      if (item.attribute) item.element.setAttribute(item.attribute, value);
      else item.element.textContent = value;
    });
    if (countryCodeSelect) {
      var selectedRegion = countryCodeSelect.value;
      Array.from(countryCodeSelect.options).sort(function (first, second) {
        return first.textContent.localeCompare(second.textContent, siteLanguage);
      }).forEach(function (option) { countryCodeSelect.appendChild(option); });
      countryCodeSelect.value = selectedRegion;
    }
    updateMenuLabel();
    updateCompactHeader();
    document.querySelectorAll('.field-error[data-error]').forEach(function (error) {
      error.textContent = uiText(error.dataset.error);
    });
  }

  var savedLanguage;
  try { savedLanguage = window.localStorage.getItem(languageStorageKey); } catch {}
  setLanguage(savedLanguage);
  languagePicker.hidden = false;
  function setLanguageMenu(open) {
    languageMenu.hidden = !open;
    languageButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  languageButton.addEventListener('click', function () {
    setLanguageMenu(languageMenu.hidden);
    if (!languageMenu.hidden) languageMenu.querySelector('[aria-current="true"]').focus();
  });
  languageMenu.addEventListener('click', function (event) {
    var option = event.target.closest('[data-lang]');
    if (!option) return;
    setLanguage(option.dataset.lang);
    try { window.localStorage.setItem(languageStorageKey, siteLanguage); } catch {}
    setLanguageMenu(false);
    languageButton.focus();
  });
  document.addEventListener('click', function (event) {
    if (!languagePicker.contains(event.target)) setLanguageMenu(false);
  });
  languagePicker.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !languageMenu.hidden) {
      setLanguageMenu(false);
      languageButton.focus();
    }
  });
}

var contactForm = document.querySelector('#contact-form');
var arrivalDate = document.querySelector('#contact-arrival');
if (arrivalDate) {
  function updateArrivalDate() {
    arrivalDate.classList.toggle('is-empty', !arrivalDate.value);
  }
  updateArrivalDate();
  arrivalDate.addEventListener('input', updateArrivalDate);
  window.addEventListener('pageshow', updateArrivalDate);
}

if (contactForm) {
  var careTopic = document.querySelector('#contact-care');
  var residentFields = document.querySelector('#resident-fields');
  function updateResidentFields() {
    var hideFields = ['', 'general', 'prices-availability'].includes(careTopic.value);
    residentFields.disabled = hideFields;
    residentFields.hidden = hideFields;
  }
  updateResidentFields();
  careTopic.addEventListener('change', updateResidentFields);
  window.addEventListener('pageshow', updateResidentFields);
  document.querySelectorAll('[data-reservation]').forEach(function (link) {
    link.addEventListener('click', function () {
      careTopic.value = 'reservation';
      updateResidentFields();
    });
  });

  var contactStatus = document.querySelector('#contact-status');
  // Texts come from content/sections/contact-form.js (messages, errors)
  function contactText(key) { return uiText(key); }

  // ---- Validation: error text appears above the field, on the right ----
  var namePattern = /^[\p{L}][\p{L}\s'’.-]*$/u;
  var fieldRules = {
    'contact-name': { pattern: namePattern, error: 'errorName' },
    'contact-country-code': { required: true },
    'contact-phone': { required: true, pattern: /^\+?(?=(?:[\s()-]*\d){7})[\d\s()-]{7,20}$/, error: 'errorPhone' },
    'contact-email': { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, error: 'errorEmail' },
    'contact-resident': { pattern: namePattern, error: 'errorName' },
    'contact-age': { pattern: /^\d{1,3}$/, max: 120, error: 'errorAge' },
    'contact-message': { required: true },
    'contact-consent': { required: true, checkbox: true, error: 'errorConsent' }
  };
  function validateField(field) {
    var rule = fieldRules[field.id];
    if (!rule) return true;
    var value = field.value.trim();
    var errorKey = '';
    if (rule.checkbox) {
      errorKey = field.checked ? '' : rule.error;
    } else if (!field.disabled && !field.matches(':disabled')) {
      if (field.validity && field.validity.badInput) errorKey = rule.error;
      else if (!value) errorKey = rule.required ? 'errorRequired' : '';
      else if (rule.pattern && !rule.pattern.test(value)) errorKey = rule.error;
      else if (rule.max && Number(value) > rule.max) errorKey = rule.error;
    }
    var error = document.getElementById(field.id + '-error');
    field.classList.toggle('is-invalid', !!errorKey);
    field.setAttribute('aria-invalid', errorKey ? 'true' : 'false');
    if (error) {
      error.textContent = errorKey ? uiText(errorKey) : '';
      if (errorKey) error.dataset.error = errorKey; else delete error.dataset.error;
    }
    return !errorKey;
  }
  Object.keys(fieldRules).forEach(function (id) {
    var field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('blur', function () { if (field.value.trim()) validateField(field); });
    field.addEventListener('input', function () { if (field.classList.contains('is-invalid')) validateField(field); });
    field.addEventListener('change', function () { if (field.classList.contains('is-invalid')) validateField(field); });
  });
  function validateForm() {
    var firstInvalid = null;
    Object.keys(fieldRules).forEach(function (id) {
      var field = document.getElementById(id);
      if (field && !validateField(field) && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }
  function showContactStatus(key, state) {
    contactStatus.textContent = contactText(key);
    contactStatus.className = 'form-status' + (state ? ' ' + state : '');
  }

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var submitButton = contactForm.querySelector('[type="submit"]');
    var payload = {};
    contactForm.querySelectorAll('input[type="hidden"]').forEach(function (field) {
      payload[field.name] = field.value;
    });
    if (contactForm.querySelector('[name="botcheck"]').checked) return;
    if (!validateForm()) return;
    function latvianText(element) {
      var items = typeof translatedContent !== 'undefined' ? translatedContent : [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].element === element && !items[i].attribute) return items[i].latvian.trim();
      }
      return element.textContent.trim();
    }
    var lines = [];
    var messageText = '';
    var messageLabel = '';
    var countryCode = contactForm.querySelector('#contact-country-code');
    contactForm.querySelectorAll('label').forEach(function (label) {
      var field = label.control;
      if (!field || field === countryCode || field.type === 'checkbox' || field.matches(':disabled') || !field.value.trim()) return;
      var value = field.tagName === 'SELECT' ? latvianText(field.selectedOptions[0]) : field.value.trim();
      if (field.id === 'contact-phone' && !value.startsWith('+')) {
        value = countryCode.selectedOptions[0].dataset.dialCode + ' ' + value;
      }
      if (field.id === 'contact-message') {
        messageLabel = latvianText(label);
        messageText = value;
      } else {
        lines.push(latvianText(label) + ': ' + value);
      }
    });
    if (messageText) lines.push('', messageLabel + ':', messageText);
    var consentBox = contactForm.querySelector('#contact-consent');
    if (consentBox && consentBox.checked) {
      lines.push('', (window.siteConsentEmailLine || 'Piekrišana datu apstrādei') + ': Jā, ' + new Date().toLocaleString('lv-LV'));
    }
    var newsletterBox = contactForm.querySelector('#contact-newsletter');
    if (newsletterBox) {
      lines.push((window.siteNewsletterEmailLine || 'Piekrišana jaunumu saņemšanai') + ': ' + (newsletterBox.checked ? 'Jā, ' + new Date().toLocaleString('lv-LV') : 'Nē'));
    }
    payload.message = lines.join(String.fromCharCode(10));
    payload.replyto = contactForm.querySelector('#contact-email').value.trim();

    submitButton.disabled = true;
    showContactStatus('contactSending');
    fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (response) {
      return response.json().then(function (result) {
        if (!response.ok || !result.success) throw new Error(result.message || 'Send failed');
      });
    }).then(function () {
      contactForm.reset();
      updateResidentFields();
      contactForm.querySelectorAll('.is-invalid').forEach(function (field) {
        field.classList.remove('is-invalid');
        field.setAttribute('aria-invalid', 'false');
      });
      contactForm.querySelectorAll('.field-error').forEach(function (error) {
        error.textContent = '';
        delete error.dataset.error;
      });
      showContactStatus('contactSent', 'ok');
    }).catch(function () {
      showContactStatus('contactFailed', 'err');
    }).finally(function () {
      submitButton.disabled = false;
    });
  });
}

function setMenu(open) {
  if (!menuToggle || !siteHeader) return;
  siteHeader.classList.toggle('is-menu-open', open);
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  updateMenuLabel();
}
if (menuToggle) {
  menuToggle.addEventListener('click', function () {
    setMenu(!siteHeader.classList.contains('is-menu-open'));
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && siteHeader.classList.contains('is-menu-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.addEventListener('resize', updateCompactHeader);
}

var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
document.querySelectorAll('nav a[href^="#"], .reservation-header').forEach(function (link) {
  link.addEventListener('click', function () { setMenu(false); });
});
navLinks = navLinks.filter(function (link) { return !link.hasAttribute('data-reservation'); });
var navSections = navLinks.map(function (link) {
  return document.querySelector(link.getAttribute('href'));
}).filter(Boolean);
if ('IntersectionObserver' in window && navSections.length) {
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  navSections.forEach(function (section) { navObserver.observe(section); });
}

var reservationPromo = document.querySelector('#reservation-promo');
if (reservationPromo && typeof reservationPromo.showModal === 'function') {
  var promoStorageKey = 'dizieres-promo-seen';
  var promoSeen = false;
  try { promoSeen = window.sessionStorage.getItem(promoStorageKey) === '1'; } catch (error) {}
  function closePromo() {
    if (reservationPromo.open) reservationPromo.close();
  }
  reservationPromo.addEventListener('close', function () {
    try { window.sessionStorage.setItem(promoStorageKey, '1'); } catch (error) {}
  });
  reservationPromo.querySelectorAll('[data-promo-close], [data-reservation]').forEach(function (control) {
    control.addEventListener('click', closePromo);
  });
  reservationPromo.addEventListener('click', function (event) {
    if (event.target === reservationPromo) closePromo();
  });
  if (!promoSeen) {
    window.setTimeout(function () {
      if (!document.querySelector('dialog[open]')) reservationPromo.showModal();
    }, Number(reservationPromo.dataset.delay) || 0);
  }
}

var privacyDialog = document.querySelector('#privacy-policy');
if (privacyDialog && typeof privacyDialog.showModal === 'function') {
  function openPrivacy(event) {
    if (event) event.preventDefault();
    var openDialog = document.querySelector('dialog[open]');
    if (openDialog && openDialog !== privacyDialog) openDialog.close();
    if (!privacyDialog.open) privacyDialog.showModal();
  }
  document.querySelectorAll('[data-privacy]').forEach(function (link) { link.addEventListener('click', openPrivacy); });
  privacyDialog.querySelectorAll('[data-privacy-close]').forEach(function (button) {
    button.addEventListener('click', function () { privacyDialog.close(); });
  });
  privacyDialog.addEventListener('click', function (event) { if (event.target === privacyDialog) privacyDialog.close(); });
  if (window.location.hash === '#privatuma-politika') openPrivacy();
}

updateCompactHeader();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateCompactHeader);
};
