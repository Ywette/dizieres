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

if (languagePicker && typeof siteTranslations !== 'undefined') {
  var languageButton = languagePicker.querySelector('.language-face');
  var languageMenu = languagePicker.querySelector('.language-menu');
  var languageFlag = languageButton.querySelector('.language-flag');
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
    updateMenuLabel();
    updateCompactHeader();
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
    var hideFields = !careTopic.value || careTopic.value === 'general';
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
  // Texts come from content/sections/contact-form.js (messages)
  var contactMessages = window.siteContactMessages || {};
  function contactText(key) {
    var copy = siteLanguage !== 'lv' && typeof siteTranslations !== 'undefined' ? siteTranslations[siteLanguage] : null;
    return copy && copy[key] ? copy[key] : contactMessages[key];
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
    contactForm.querySelectorAll('label').forEach(function (label) {
      var field = label.control;
      if (!field || field.matches(':disabled') || !field.value.trim()) return;
      var value = field.tagName === 'SELECT' ? latvianText(field.selectedOptions[0]) : field.value.trim();
      if (field.id === 'contact-message') {
        messageLabel = latvianText(label);
        messageText = value;
      } else {
        lines.push(latvianText(label) + ': ' + value);
      }
    });
    if (messageText) lines.push('', messageLabel + ':', messageText);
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
navLinks.forEach(function (link) {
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

updateCompactHeader();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateCompactHeader);
};
