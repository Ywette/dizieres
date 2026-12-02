document.documentElement.classList.add('js');

var menuToggle = document.querySelector('.menu-toggle');
var siteHeader = document.querySelector('header');
var languageSelect = document.querySelector('#site-language');
var siteLanguage = 'lv';
var languageStorageKey = 'dizieres-language';

if (siteHeader && 'ResizeObserver' in window) {
  function updateHeaderHeight() {
    var height = siteHeader.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--header-height', height + 'px');
  }
  updateHeaderHeight();
  var headerObserver = new ResizeObserver(updateHeaderHeight);
  headerObserver.observe(siteHeader);
}

function updateMenuLabel() {
  if (!menuToggle) return;
  var open = menuToggle.getAttribute('aria-expanded') === 'true';
  var copy = siteLanguage === 'lv' ? null : siteTranslations[siteLanguage];
  var label = copy ? copy[open ? 'closeMenu' : 'openMenu'] : (open ? 'Aizvērt izvēlni' : 'Atvērt izvēlni');
  menuToggle.setAttribute('aria-label', label);
}

if (languageSelect && typeof siteTranslations !== 'undefined') {
  var languagePicker = languageSelect.closest('.language-picker');
  var languageCode = languagePicker.querySelector('.language-code');
  var languageCodes = { lv: 'LV', ru: 'RU', en: 'ENG' };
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
    languageSelect.value = siteLanguage;
    languagePicker.dataset.language = siteLanguage;
    languageCode.textContent = languageCodes[siteLanguage];
    translatedContent.forEach(function (item) {
      var value = copy ? copy[item.key] : item.latvian;
      if (item.attribute) item.element.setAttribute(item.attribute, value);
      else item.element.textContent = value;
    });
    updateMenuLabel();
  }

  var savedLanguage;
  try { savedLanguage = window.localStorage.getItem(languageStorageKey); } catch {}
  setLanguage(savedLanguage);
  languagePicker.hidden = false;
  languageSelect.addEventListener('change', function () {
    setLanguage(languageSelect.value);
    try { window.localStorage.setItem(languageStorageKey, siteLanguage); } catch {}
  });
}

var aboutGallery = document.querySelector('#about-gallery');
if (aboutGallery) {
  var galleryPhoto = aboutGallery.querySelector('img');
  var galleryControls = aboutGallery.querySelector('.gallery-controls');
  var galleryPlayback = aboutGallery.querySelector('.gallery-playback');
  var galleryCount = aboutGallery.querySelector('.gallery-count');
  var galleryTotal = 6;
  var galleryIndex = 0;
  var galleryRequest = 0;
  var galleryMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var galleryPaused = galleryMotion.matches;
  var galleryFade;
  var galleryVisible = false;

  function updateGalleryControls() {
    galleryPlayback.setAttribute('aria-pressed', String(galleryPaused));
    galleryPlayback.firstElementChild.textContent = galleryPaused ? '▶' : '❚❚';
    galleryCount.textContent = (galleryIndex + 1) + ' / ' + galleryTotal;
  }

  function changeGalleryPhoto(direction) {
    var nextIndex = (galleryIndex + direction + galleryTotal) % galleryTotal;
    var request = ++galleryRequest;
    var nextPhoto = new Image();
    nextPhoto.onload = function () {
      if (request !== galleryRequest) return;
      if (galleryFade) galleryFade.cancel();
      function showPhoto() {
        galleryPhoto.src = nextPhoto.src;
        galleryIndex = nextIndex;
        updateGalleryControls();
      }
      if (galleryMotion.matches || !galleryPhoto.animate) {
        showPhoto();
        return;
      }
      galleryFade = galleryPhoto.animate([{ opacity: 1 }, { opacity: 0 }], 500);
      galleryFade.onfinish = function () {
        if (request !== galleryRequest) return;
        showPhoto();
        galleryFade = galleryPhoto.animate([{ opacity: 0 }, { opacity: 1 }], 500);
      };
    };
    nextPhoto.src = 'Photos/Par_mums_' + (nextIndex + 1) + '.jpeg';
  }

  galleryPlayback.addEventListener('click', function () {
    galleryPaused = !galleryPaused;
    updateGalleryControls();
  });
  aboutGallery.querySelector('.gallery-prev').addEventListener('click', function () { changeGalleryPhoto(-1); });
  aboutGallery.querySelector('.gallery-next').addEventListener('click', function () { changeGalleryPhoto(1); });
  if ('IntersectionObserver' in window) {
    var galleryObserver = new IntersectionObserver(function (entries) {
      galleryVisible = entries[0].isIntersecting;
    });
    galleryObserver.observe(galleryPhoto);
  } else {
    galleryVisible = true;
  }
  window.setInterval(function () {
    if (galleryVisible && !document.hidden && !galleryPaused && !aboutGallery.matches(':hover, :focus-within')) {
      changeGalleryPhoto(1);
    }
  }, 6000);
  updateGalleryControls();
  galleryControls.hidden = false;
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

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var labels = contactForm.querySelectorAll('label');
    var body = Array.from(labels, function (label) {
      var field = label.control;
      if (field.matches(':disabled') || !field.value.trim()) return '';
      var value = field.tagName === 'SELECT' ? field.selectedOptions[0].textContent : field.value.trim();
      return label.textContent + ': ' + value;
    }).filter(Boolean).join('\r\n\r\n');
    var subject = document.querySelector('#kontaktforma-title').textContent;
    window.location.href = contactForm.getAttribute('action') +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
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
  window.addEventListener('resize', function () {
    if (!window.matchMedia('(max-width: 980px)').matches) setMenu(false);
  });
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
