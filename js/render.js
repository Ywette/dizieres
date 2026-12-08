/* ======================================================================
   render.js — builds the page from the files in the content/ folder.
   You normally do NOT need to edit this file: change texts, photos and
   sections in content/ instead.

   How it works:
     1. loads every section file listed in content/sections.js (in order)
     2. builds each section by its "type" (see RENDERERS below)
     3. fills the top bar, header menu, footer and popup from content/site.js
        and content/popup.js
     4. starts the page behaviour (js/script.js -> initSite)
   Every built section gets  data-section="<type>"  so it can be found.
   ====================================================================== */
(function () {
  var version = (document.currentScript && document.currentScript.src.split('?')[1]) || '';
  var LANGUAGES = ['en', 'ru'];
  var keyCount = 0;
  var sections = [];

  window.addSection = function (section) { sections.push(section); };

  /* ---------- icons (names used in content files) ---------- */
  var LINE_ICONS = {
    'leaf': '<path d="M5 19c0-8 5.5-13 15-14-.5 9.5-6 15-14 15"/><path d="M5 19c3-4 6.5-7 10-9"/>',
    'heart-plus': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9.5 11.5h5M12 9v5"/>',
    'home-heart': '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.5V19h12V9.5"/><path d="M12 17s-2.6-1.6-2.6-3.3a1.3 1.3 0 0 1 2.6-.5 1.3 1.3 0 0 1 2.6.5C14.6 15.4 12 17 12 17z"/>',
    'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'bed': '<path d="M3 19V6"/><path d="M3 15h18v4"/><path d="M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.8"/>',
    'utensils': '<path d="M6 3v6a2 2 0 0 0 4 0V3"/><path d="M8 3v18"/><path d="M18 21V3c-2.2 1.2-3.5 4-3.5 8H18"/>',
    'medical': '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
    'sprout': '<path d="M12 21v-9"/><path d="M12 12C12 8 9.5 5.5 5 5.5 5 9.5 7.5 12 12 12z"/><path d="M12 14.5c0-3.4 2.2-5.5 7-5.5 0 3.4-2.2 5.5-7 5.5z"/>',
    'person': '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/>',
    'pin': '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
    'mail': '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
    'document': '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V7.5h4"/><path d="M9.5 12h5M9.5 15.5h5"/>',
    'sun': '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    'chevron-left': '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    'chevron-right': '<path d="M9.5 5.5L16 12l-6.5 6.5"/>'
  };
  var FILLED_ICONS = {
    whatsapp: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path fill="currentColor" d="M8.8 7.4h.6c.2 0 .3.1.4.4l.9 2c.1.2 0 .4-.1.6l-.6.7c-.1.2-.1.3 0 .5a6.3 6.3 0 0 0 3 2.6c.2.1.4.1.5-.1l.8-1c.1-.2.3-.2.5-.1l2 .9c.3.1.4.2.4.4 0 1.1-.9 2-2 2-1.2 0-2.9-.6-4.7-2.1C8.7 12.7 7.6 11 7.6 9.5c0-1 .5-2.1 1.2-2.1z"/>',
    phone: '<path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z"/>',
    facebook: '<path fill="currentColor" d="M14.2 8.5V6.7c0-.8.5-1.2 1.3-1.2H17V3h-2.3C12.2 3 11 4.5 11 6.8v1.7H9v2.8h2V21h3.4v-9.7h2.4l.4-2.8h-2.8z"/>',
    tiktok: '<path fill="currentColor" d="M14.6 3c.4 2.6 1.9 4.4 4.4 4.7v2.6a7.2 7.2 0 0 1-4.2-1.4v6.5a5.8 5.8 0 1 1-5.8-5.8c.3 0 .5 0 .8.1v2.7a3.1 3.1 0 1 0 2.2 3V3h2.6z"/>',
    instagram: '<path fill="currentColor" fill-rule="evenodd" d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5zm0 1.8A2.7 2.7 0 0 0 5.3 8v8A2.7 2.7 0 0 0 8 18.7h8A2.7 2.7 0 0 0 18.7 16V8A2.7 2.7 0 0 0 16 5.3H8zM12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6zm0 1.8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.4-2.6a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1z"/>'
  };
  var SVG_START = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"';
  function lineIcon(name) {
    if (!LINE_ICONS[name]) console.warn('Unknown icon: ' + name);
    return SVG_START + ' fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (LINE_ICONS[name] || '') + '</svg>';
  }
  function filledIcon(name) { return SVG_START + '>' + (FILLED_ICONS[name] || '') + '</svg>'; }

  /* ---------- texts in three languages ---------- */
  // A text is either "plain" (same in every language) or { lv, en, ru }.
  // Translated texts are registered in siteTranslations so the language switch works.
  function text(value, fixedKey) {
    if (value == null) return { lv: '' };
    if (typeof value !== 'object') return { lv: String(value) };
    var key = fixedKey || 'content' + (++keyCount);
    LANGUAGES.forEach(function (language) {
      siteTranslations[language][key] = value[language] != null ? value[language] : value.lv;
    });
    return { lv: value.lv != null ? value.lv : '', key: key };
  }

  /* ---------- small helpers to create elements ---------- */
  function el(tag, className, attributes) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attributes) {
      Object.keys(attributes).forEach(function (name) {
        var value = attributes[name];
        if (value == null || value === false) return;
        node.setAttribute(name, value === true ? '' : value);
      });
    }
    return node;
  }
  function withText(node, value) {
    var t = text(value);
    node.textContent = t.lv;
    if (t.key) node.setAttribute('data-i18n', t.key);
    return node;
  }
  function withAttribute(node, attribute, value) {
    var t = text(value);
    node.setAttribute(attribute, t.lv);
    if (t.key) node.setAttribute('data-i18n-' + attribute, t.key);
    return node;
  }
  function withHtml(node, html) { node.innerHTML = html; return node; }
  function list(value) { return Array.isArray(value) ? value : (value == null ? [] : [value]); }
  function telLink(phone) { return 'tel:' + String(phone).replace(/[^\d+]/g, ''); }
  function shortPhone(phone) { return String(phone).replace(/^\+371\s*/, ''); }

  function button(data, extraClass) {
    var className = 'btn' + (data.style === 'secondary' ? ' btn-secondary' : '') + (extraClass ? ' ' + extraClass : '');
    return withText(el('a', className, { href: data.link, 'data-reservation': data.reservation || null }), data.text);
  }
  function image(data, options) {
    var lazy = !(options && options.priority);
    var img = el('img', null, {
      src: data.src || data.image,
      width: data.width,
      height: data.height,
      loading: lazy ? 'lazy' : null,
      decoding: lazy ? 'async' : null,
      fetchpriority: lazy ? null : 'high'
    });
    return withAttribute(img, 'alt', data.alt || '');
  }
  function sectionHeader(section, titleId, extraClass) {
    var header = el('div', 'section-header' + (extraClass ? ' ' + extraClass : ''));
    if (section.eyebrow) header.appendChild(withText(el('p', 'eyebrow'), section.eyebrow));
    header.appendChild(withText(el('h2', null, { id: titleId }), section.title));
    if (section.lead) header.appendChild(withText(el('p', 'lead'), section.lead));
    return header;
  }
  // Standard section: <section class="content"> + container + header
  function shell(section, extraClass) {
    var node = el('section', 'content' + (section.soft ? ' soft-section' : '') + (extraClass ? ' ' + extraClass : ''), {
      id: section.id,
      'aria-labelledby': section.id + '-title'
    });
    var container = el('div', 'container');
    container.appendChild(sectionHeader(section, section.id + '-title'));
    node.appendChild(container);
    return { node: node, body: container };
  }

  // Price heading "Name — price": the part after " — " is wrapped separately,
  // so on phones the price can move to its own line (see .price-amount in style.css).
  var PRICE_SEPARATOR = ' — ';
  function splitPart(value, index) {
    if (typeof value !== 'object') return String(value).split(PRICE_SEPARATOR)[index];
    var part = {};
    Object.keys(value).forEach(function (language) { part[language] = value[language].split(PRICE_SEPARATOR)[index]; });
    return part;
  }
  function priceTitle(value) {
    var h3 = el('h3');
    var texts = typeof value === 'object' && value ? Object.keys(value).map(function (k) { return value[k]; }) : [String(value)];
    var splittable = texts.every(function (t) { return t.split(PRICE_SEPARATOR).length === 2; });
    if (!splittable) return withText(h3, value);
    h3.appendChild(withText(el('span', 'price-name'), splitPart(value, 0)));
    h3.appendChild(el('span', 'price-separator', { 'aria-hidden': 'true' })).textContent = PRICE_SEPARATOR;
    h3.appendChild(withText(el('span', 'price-amount'), splitPart(value, 1)));
    return h3;
  }

  /* ---------- RENDERERS: one per section "type" ---------- */
  var RENDERERS = {
    'hero': function (s) {
      var wrap = el('div', 'container hero', { id: s.id });
      var grid = el('div', 'hero-grid');
      var copy = el('div', 'hero-copy');
      copy.appendChild(withText(el('h1'), s.title));
      if (s.subtitle) copy.appendChild(withText(el('p', 'subtitle'), s.subtitle));
      if (s.buttons && s.buttons.length) {
        var buttons = el('div', 'btns');
        s.buttons.forEach(function (b) { buttons.appendChild(button(b)); });
        copy.appendChild(buttons);
      }
      grid.appendChild(copy);
      if (s.image) {
        var figure = el('figure', 'photo-slot hero-photo');
        figure.appendChild(image(s.image, { priority: true }));
        grid.appendChild(figure);
      }
      wrap.appendChild(grid);
      return wrap;
    },

    'cards': function (s) {
      var node = el('section', 'values' + (s.soft ? ' soft-section' : ''), { id: s.id, 'aria-labelledby': s.id + '-title' });
      var container = el('div', 'container');
      container.appendChild(sectionHeader(s, s.id + '-title', 'values-heading'));
      var grid = el('ul', 'values-grid');
      list(s.items).forEach(function (item) {
        var card = el('li', 'value-card');
        if (item.icon) card.appendChild(withHtml(el('span', 'value-icon'), lineIcon(item.icon)));
        card.appendChild(withText(el('h3'), item.title));
        if (item.text) card.appendChild(withText(el('p'), item.text));
        grid.appendChild(card);
      });
      container.appendChild(grid);
      node.appendChild(container);
      return node;
    },

    'text-image': function (s) {
      var parts = shell(s);
      var grid = el('div', 'about-grid');
      var textBox = el('div', 'about-text');
      list(s.paragraphs).forEach(function (paragraph, index) {
        textBox.appendChild(withText(el('p', index === 0 ? 'lead' : null), paragraph));
      });
      grid.appendChild(textBox);
      if (s.image) {
        var figure = el('figure', 'photo-slot about-photo');
        figure.appendChild(image(s.image));
        grid.appendChild(figure);
      }
      parts.body.appendChild(grid);
      return parts.node;
    },

    'gallery': function (s) {
      var parts = shell(s);
      // Slider: one photo at a time in a row that scrolls sideways.
      // Arrows move it by one photo; on phones it can also be swiped.
      var gallery = el('div', 'gallery');
      var track = withAttribute(el('div', 'gallery-track', { tabindex: '0', role: 'region' }), 'aria-label', s.title);
      list(s.items).forEach(function (item) {
        var figure = el('figure', 'gallery-item');
        if (item.video) {
          var video = el('video', null, { src: item.video + '#t=0.1', controls: true, muted: true, playsinline: true, preload: 'metadata' });
          video.muted = true; // the attribute alone does not mute a video created by script
          figure.appendChild(withAttribute(video, 'aria-label', item.label || ''));
        } else {
          // Blurred copy of the same photo fills the frame behind it (same file, downloaded once).
          var backdrop = image(item);
          backdrop.className = 'gallery-backdrop';
          backdrop.alt = '';
          backdrop.removeAttribute('data-i18n-alt');
          backdrop.setAttribute('aria-hidden', 'true');
          figure.appendChild(backdrop);
          figure.appendChild(image(item));
        }
        track.appendChild(figure);
      });
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      function arrow(direction, label) {
        var button = withAttribute(el('button', 'gallery-arrow gallery-arrow--' + direction, { type: 'button' }), 'aria-label', label);
        button.innerHTML = lineIcon(direction === 'prev' ? 'chevron-left' : 'chevron-right');
        button.addEventListener('click', function () {
          var step = track.clientWidth * (direction === 'prev' ? -1 : 1);
          track.scrollBy({ left: step, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        });
        return button;
      }
      var prev = arrow('prev', { lv: 'Iepriekšējie attēli', en: 'Previous photos', ru: 'Предыдущие фото' });
      var next = arrow('next', { lv: 'Nākamie attēli', en: 'Next photos', ru: 'Следующие фото' });
      // Hide an arrow when the row is already at that end.
      function updateArrows() {
        var max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
      }
      track.addEventListener('scroll', updateArrows, { passive: true });
      window.addEventListener('resize', updateArrows);
      window.addEventListener('load', updateArrows);
      setTimeout(updateArrows, 0);
      gallery.appendChild(prev);
      gallery.appendChild(track);
      gallery.appendChild(next);
      parts.body.appendChild(gallery);
      return parts.node;
    },

    'icon-list': function (s) {
      var parts = shell(s, 'services');
      var ul = el('ul', 'service-list');
      list(s.items).forEach(function (item) {
        var li = el('li', 'service-item');
        li.appendChild(withHtml(el('span', 'service-icon'), lineIcon(item.icon)));
        li.appendChild(withText(el('p'), item.text));
        ul.appendChild(li);
      });
      parts.body.appendChild(ul);
      if (s.button) parts.body.appendChild(button(s.button, 'services-cta'));
      return parts.node;
    },

    'price-cards': function (s) {
      var parts = shell(s);
      var grid = el('div', 'price-grid');
      list(s.cards).forEach(function (card) {
        var article = el('article', 'price');
        article.appendChild(priceTitle(card.title));
        list(card.paragraphs).forEach(function (p) { article.appendChild(withText(el('p'), p)); });
        if (card.list && card.list.length) {
          var ul = el('ul');
          card.list.forEach(function (item) { ul.appendChild(withText(el('li'), item)); });
          article.appendChild(ul);
        }
        grid.appendChild(article);
      });
      parts.body.appendChild(grid);
      return parts.node;
    },

    'table': function (s) {
      var parts = shell(s);
      var wrap = el('div', 'table-wrap', { role: 'region', 'aria-labelledby': s.id + '-title', tabindex: '0' });
      var table = el('table');
      var headRow = el('tr');
      list(s.columns).forEach(function (column) { headRow.appendChild(withText(el('th', null, { scope: 'col' }), column)); });
      var thead = el('thead');
      thead.appendChild(headRow);
      var tbody = el('tbody');
      list(s.rows).forEach(function (row) {
        var tr = el('tr');
        row.forEach(function (cell, index) {
          tr.appendChild(withText(index === 0 ? el('th', null, { scope: 'row' }) : el('td'), cell));
        });
        tbody.appendChild(tr);
      });
      table.appendChild(thead);
      table.appendChild(tbody);
      wrap.appendChild(table);
      parts.body.appendChild(wrap);
      return parts.node;
    },

    'details': function (s) {
      var parts = shell(s, 'details');
      if (s.intro) {
        var intro = el('div', 'details-intro');
        if (s.intro.name) intro.appendChild(withText(el('p', 'details-name'), s.intro.name));
        if (s.intro.status) intro.appendChild(withText(el('p', 'details-status'), s.intro.status));
        if (s.intro.serviceLabel) intro.appendChild(withText(el('p', 'details-label'), s.intro.serviceLabel));
        if (s.intro.service) intro.appendChild(withText(el('p', 'details-service'), s.intro.service));
        parts.body.appendChild(intro);
      }
      var grid = el('div', 'details-grid');
      list(s.cards).forEach(function (card) {
        var box = el('div', 'details-card' + (card.wide ? ' details-card--wide' : '') + (card.table ? ' details-card--table' : ''));
        var head = el('h3', 'details-card-title');
        if (card.icon) head.appendChild(withHtml(el('span', 'details-icon'), lineIcon(card.icon)));
        head.appendChild(withText(el('span'), card.title));
        box.appendChild(head);
        var rows = el('dl', 'details-list');
        list(card.items).forEach(function (item) {
          var row = el('div', 'details-item');
          row.appendChild(withText(el('dt'), item.label));
          var value = el('dd');
          // item.link (e.g. Google Maps) makes the whole group one clickable link, item.icon puts an icon in front of it.
          var target = value;
          if (item.link) {
            target = el('span', 'details-place-lines');
            var place = el('a', 'details-place', { href: item.link, target: '_blank', rel: 'noopener noreferrer' });
            if (item.icon) place.appendChild(withHtml(el('span', 'details-icon'), lineIcon(item.icon)));
            place.appendChild(target);
            value.appendChild(place);
          }
          list(item.values).forEach(function (line) {
            var isLine = line && typeof line === 'object' && 'text' in line;
            var data = isLine ? line : { text: line };
            var className = 'details-value' + (data.strong ? ' is-strong' : '') + (data.link ? ' is-link' : '') + (data.note ? ' is-note' : '');
            var node = el('span', className);
            if (data.link) node.appendChild(withText(el('a', null, { href: data.link }), data.text));
            else withText(node, data.text);
            target.appendChild(node);
          });
          row.appendChild(value);
          rows.appendChild(row);
        });
        box.appendChild(rows);
        grid.appendChild(box);
      });
      parts.body.appendChild(grid);
      return parts.node;
    },

    'contact-form': function (s) {
      var parts = shell(s);
      var f = s.fields || {};
      var form = el('form', 'form-card', { id: 'contact-form', action: 'https://api.web3forms.com/submit', method: 'POST', novalidate: true, 'aria-labelledby': s.id + '-title' });
      var web3 = s.web3forms || {};
      form.appendChild(el('input', null, { type: 'hidden', name: 'access_key', value: web3.accessKey }));
      form.appendChild(el('input', null, { type: 'hidden', name: 'subject', value: web3.subject }));
      form.appendChild(el('input', null, { type: 'hidden', name: 'from_name', value: web3.fromName }));
      form.appendChild(el('input', 'form-trap', { type: 'checkbox', name: 'botcheck', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' }));

      function field(id, data, control) {
        var box = el('div', 'field');
        var head = el('div', 'field-head');
        head.appendChild(withText(el('label', null, { for: id }), (data || {}).label));
        head.appendChild(el('span', 'field-error', { id: id + '-error', 'aria-live': 'polite' }));
        control.setAttribute('aria-describedby', id + '-error');
        box.appendChild(head);
        if (data && data.placeholder) withAttribute(control, 'placeholder', data.placeholder);
        box.appendChild(control);
        return box;
      }
      var grid = el('div', 'form-grid');
      var pair = el('div', 'form-pair');
      pair.appendChild(field('contact-name', f.name, el('input', null, { id: 'contact-name', name: 'name', autocomplete: 'given-name', maxlength: '120' })));
      var phoneFields = el('div', 'form-phone-fields');
      var countryCode = el('select', null, {
        id: 'contact-country-code', name: 'country-code', autocomplete: 'tel-country-code', required: true
      });
      var regions = {};
      ['lv', 'en', 'ru'].forEach(function (language) {
        regions[language] = Intl.DisplayNames && new Intl.DisplayNames(language, { type: 'region' });
      });
      Object.keys(s.countryCallingCodes).forEach(function (region) {
        var code = '+' + s.countryCallingCodes[region];
        var labels = {};
        Object.keys(regions).forEach(function (language) {
          var name = regions[language] ? regions[language].of(region) : region;
          labels[language] = name + ' (' + code + ')';
        });
        countryCode.appendChild(withText(el('option', null, {
          value: region, 'data-dial-code': code, selected: region === 'LV'
        }), labels));
      });
      phoneFields.appendChild(field('contact-country-code', f.countryCode, countryCode));
      phoneFields.appendChild(field('contact-phone', f.phone, el('input', null, {
        id: 'contact-phone', name: 'phone', type: 'tel', autocomplete: 'tel-national', required: true, maxlength: '40'
      })));
      pair.appendChild(phoneFields);
      grid.appendChild(pair);
      grid.appendChild(field('contact-email', f.email, el('input', null, { id: 'contact-email', name: 'email', type: 'email', autocomplete: 'email', required: true, maxlength: '254' })));

      var select = el('select', null, { id: 'contact-care', name: 'care' });
      select.appendChild(withText(el('option', null, { value: '' }), (f.topic || {}).placeholder));
      list(s.topics).forEach(function (topic) { select.appendChild(withText(el('option', null, { value: topic.value }), topic.text)); });
      grid.appendChild(field('contact-care', { label: (f.topic || {}).label }, select));

      var resident = el('fieldset', 'form-pair resident-fields', { id: 'resident-fields', disabled: true, hidden: true });
      resident.appendChild(field('contact-resident', f.resident, el('input', null, { id: 'contact-resident', name: 'resident', maxlength: '120' })));
      resident.appendChild(field('contact-age', f.age, el('input', null, { id: 'contact-age', name: 'age', type: 'number', min: '0', step: '1', inputmode: 'numeric' })));
      resident.appendChild(field('contact-relationship', f.relationship, el('input', null, { id: 'contact-relationship', name: 'relationship', maxlength: '120' })));
      resident.appendChild(field('contact-arrival', f.arrival, el('input', null, { id: 'contact-arrival', name: 'arrival', type: 'date' })));
      grid.appendChild(resident);
      grid.appendChild(field('contact-message', f.message, el('textarea', null, { id: 'contact-message', name: 'message', rows: '3', required: true, maxlength: '1200' })));
      form.appendChild(grid);

      if (s.consent) {
        var consentBox = el('div', 'field consent-field');
        var consentHead = el('div', 'field-head');
        consentHead.appendChild(el('span'));
        consentHead.appendChild(el('span', 'field-error', { id: 'contact-consent-error', 'aria-live': 'polite' }));
        consentBox.appendChild(consentHead);
        var consentLine = el('div', 'checkline');
        consentLine.appendChild(el('input', null, { type: 'checkbox', id: 'contact-consent', required: true, 'aria-describedby': 'contact-consent-error' }));
        var consentText = el('span');
        consentText.appendChild(withText(el('label', null, { for: 'contact-consent' }), s.consent.text));
        if (window.sitePrivacy) {
          consentText.appendChild(document.createTextNode(' '));
          consentText.appendChild(withText(el('a', null, { href: '#privatuma-politika', 'data-privacy': true }), window.sitePrivacy.linkText));
        }
        consentLine.appendChild(consentText);
        consentBox.appendChild(consentLine);
        form.appendChild(consentBox);
        window.siteConsentEmailLine = text(s.consent.emailLine).lv;
      }
      if (s.newsletter) {
        var newsLine = el('div', 'checkline newsletter-line');
        newsLine.appendChild(el('input', null, { type: 'checkbox', id: 'contact-newsletter', name: 'newsletter' }));
        newsLine.appendChild(withText(el('label', null, { for: 'contact-newsletter' }), s.newsletter.text));
        form.appendChild(newsLine);
        window.siteNewsletterEmailLine = text(s.newsletter.emailLine).lv;
      }

      var send = el('button', 'btn', { type: 'submit' });
      send.appendChild(withText(el('span'), s.sendButton));
      form.appendChild(send);
      form.appendChild(el('p', 'form-status', { id: 'contact-status', role: 'status', 'aria-live': 'polite' }));
      parts.body.appendChild(form);

      // status messages used by js/script.js
      var messages = s.messages || {};
      window.siteContactMessages = {
        contactSending: text(messages.sending, 'contactSending').lv,
        contactSent: text(messages.sent, 'contactSent').lv,
        contactFailed: text(messages.failed, 'contactFailed').lv
      };
      var errors = s.errors || {};
      ['required', 'name', 'phone', 'email', 'age', 'consent'].forEach(function (name) {
        var key = 'error' + name.charAt(0).toUpperCase() + name.slice(1);
        window.siteContactMessages[key] = text(errors[name], key).lv;
      });
      return parts.node;
    }
  };

  /* ---------- shared parts: top bar, header, footer, popup ---------- */
  function renderTopbar(info) {
    var phones = document.querySelector('.topbar-phones');
    if (phones) {
      phones.innerHTML = filledIcon('phone');
      list(info.phones).forEach(function (phone, index) {
        if (index > 0) phones.appendChild(withText(el('span', 'topbar-sep', { 'aria-hidden': 'true' }), '|'));
        phones.appendChild(withText(el('a', index > 0 ? 'topbar-phone-2' : null, { href: telLink(phone) }), phone));
      });
    }
    var social = document.querySelector('.social');
    if (social) {
      list(info.social).forEach(function (item) {
        var li = el('li');
        var link = el('a', null, { href: item.link, target: '_blank', rel: 'noopener noreferrer', 'aria-label': item.name });
        link.innerHTML = filledIcon(item.icon);
        li.appendChild(link);
        social.appendChild(li);
      });
    }
  }

  function renderHeader(info) {
    var phones = document.querySelector('.header-phones');
    if (phones) {
      list(info.phones).forEach(function (phone) {
        var href = telLink(phone);
        var number = shortPhone(phone);
        var link = el('a', null, { href: href, 'aria-label': phone });
        link.innerHTML = filledIcon('phone');
        link.appendChild(document.createTextNode(number));
        var row = el('span', 'header-phone-row');
        if (href === 'tel:+37120684222') {
          row.classList.add('header-phone-row-whatsapp');
          var whatsapp = el('a', 'header-whatsapp', {
            href: 'https://wa.me/' + href.slice(5),
            'aria-label': 'WhatsApp +371 20684222'
          });
          whatsapp.innerHTML = filledIcon('whatsapp');
          whatsapp.appendChild(document.createTextNode(number));
          row.appendChild(whatsapp);
        }
        row.appendChild(link);
        phones.appendChild(row);
      });
    }
    var nav = document.querySelector('#galvena-izvelne');
    if (nav) {
      sections.forEach(function (section) {
        if (section.menu && section.id) nav.appendChild(withText(el('a', null, { href: '#' + section.id }), section.menu));
      });
      if (info.reservationButton) {
        var reservation = info.reservationButton;
        var attributes = { href: reservation.link, 'data-reservation': true };
        nav.appendChild(withText(el('a', 'btn reservation-nav', attributes), reservation.text));
        var tools = document.querySelector('.header-tools');
        if (tools) tools.prepend(withText(el('a', 'btn reservation-nav reservation-header', attributes), reservation.text));
      }
    }
  }

  function renderFooter(info) {
    var footer = document.querySelector('footer');
    if (!footer) return;
    var labels = info.footer || {};
    var top = el('div', 'container footer-grid');
    top.appendChild(withText(el('p', 'footer-name', { id: 'footer-title' }), info.name));
    if (labels.unitNumber) {
      var unit = el('p', 'footer-unit');
      unit.appendChild(withText(el('span', 'footer-unit-label'), labels.unitNumber.label));
      unit.appendChild(document.createTextNode(' '));
      unit.appendChild(withText(el('span'), labels.unitNumber.value));
      top.appendChild(unit);
    }
    var contacts = el('address', 'footer-contacts');

    var addressBox = el('div');
    addressBox.appendChild(withText(el('h2', 'footer-heading'), labels.addressTitle));
    var map = el('a', 'footer-map', { href: (info.address || {}).mapLink, target: '_blank', rel: 'noopener noreferrer' });
    // Map pin in front of the address shows that it opens Google Maps.
    map.appendChild(withHtml(el('span', 'footer-map-icon', { 'aria-hidden': 'true' }), lineIcon('pin')));
    var mapLines = el('span', 'footer-map-lines');
    list((info.address || {}).lines).forEach(function (line, index) {
      if (index > 0) mapLines.appendChild(el('br'));
      mapLines.appendChild(withText(el('span'), line));
    });
    map.appendChild(mapLines);
    addressBox.appendChild(map);
    contacts.appendChild(addressBox);

    var phoneBox = el('div');
    phoneBox.appendChild(withText(el('h2', 'footer-heading'), labels.phoneTitle));
    list(info.phones).forEach(function (phone) {
      phoneBox.appendChild(withText(el('a', null, { href: telLink(phone) }), shortPhone(phone)));
    });
    contacts.appendChild(phoneBox);

    var emailBox = el('div');
    emailBox.appendChild(withText(el('h2', 'footer-heading'), labels.emailTitle));
    emailBox.appendChild(withText(el('a', null, { href: 'mailto:' + info.email }), info.email));
    contacts.appendChild(emailBox);

    if (list(info.social).length) {
      var socialBox = el('div', 'footer-social');
      socialBox.appendChild(withText(el('h2', 'footer-heading'), labels.socialTitle));
      var socialList = el('ul', 'footer-social-list');
      list(info.social).forEach(function (item) {
        var li = el('li');
        var link = el('a', null, { href: item.link, target: '_blank', rel: 'noopener noreferrer', 'aria-label': item.name });
        link.innerHTML = filledIcon(item.icon);
        li.appendChild(link);
        socialList.appendChild(li);
      });
      socialBox.appendChild(socialList);
      contacts.appendChild(socialBox);
    }
    top.appendChild(contacts);

    if (labels.legal && list(labels.legal.items).length) {
      var legal = el('div', 'footer-legal');
      legal.appendChild(withText(el('h2', 'footer-heading'), labels.legal.title));
      var legalList = el('dl', 'footer-legal-list');
      var row = null;
      list(labels.legal.items).forEach(function (item) {
        // item.under: true stacks this row in the same column, under the previous one.
        if (!item.under || !row) {
          row = el('div');
          legalList.appendChild(row);
        }
        row.appendChild(withText(el('dt'), item.label));
        row.appendChild(withText(el('dd'), item.value));
      });
      legal.appendChild(legalList);
      top.appendChild(legal);
    }

    var bottom = el('div', 'container footer-bottom');
    var copyright = el('p');
    copyright.appendChild(document.createTextNode('© ' + (labels.copyrightYear || '') + ' '));
    copyright.appendChild(withText(el('span'), info.name));
    bottom.appendChild(copyright);
    if (window.sitePrivacy) {
      var privacyLine = el('p');
      privacyLine.appendChild(withText(el('a', null, { href: '#privatuma-politika', 'data-privacy': true }), window.sitePrivacy.linkText));
      bottom.appendChild(privacyLine);
    }
    if (labels.developedBy) bottom.appendChild(withText(el('p'), labels.developedBy));

    footer.appendChild(top);
    footer.appendChild(bottom);
  }

  function renderPopup(popup) {
    if (!popup || !popup.show) return;
    var dialog = el('dialog', 'promo', { id: 'reservation-promo', 'aria-labelledby': 'rezervacija-title', 'data-delay': Math.round((popup.delaySeconds || 0) * 1000) });
    var close = el('button', 'promo-close', { type: 'button', 'aria-label': 'Aizvērt', 'data-i18n-aria-label': 'promoClose', 'data-promo-close': true });
    close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    dialog.appendChild(close);
    var card = el('div', 'reservation-card');
    if (popup.eyebrow) card.appendChild(withText(el('p', 'eyebrow'), popup.eyebrow));
    if (popup.intro) card.appendChild(withText(el('p', 'reservation-intro'), popup.intro));
    card.appendChild(withText(el('h2', null, { id: 'rezervacija-title' }), popup.title));
    list(popup.paragraphs).forEach(function (p) { card.appendChild(withText(el('p'), p)); });
    var actions = el('div', 'promo-actions');
    if (popup.closeButton) actions.appendChild(withText(el('button', 'btn btn-secondary', { type: 'button', 'data-promo-close': true }), popup.closeButton));
    if (popup.actionButton) actions.appendChild(withText(el('a', 'btn', { href: popup.actionButton.link, 'data-reservation': true }), popup.actionButton.text));
    card.appendChild(actions);
    if (popup.note) card.appendChild(withText(el('p', 'reservation-note'), popup.note));
    dialog.appendChild(card);
    document.body.appendChild(dialog);
  }

  function renderPrivacy(privacy) {
    if (!privacy) return;
    var dialog = el('dialog', 'promo privacy', { id: 'privacy-policy', 'aria-labelledby': 'privacy-title' });
    var close = el('button', 'promo-close', { type: 'button', 'data-privacy-close': true });
    withAttribute(close, 'aria-label', privacy.closeButton);
    close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    dialog.appendChild(close);
    var body = el('div', 'privacy-body');
    body.appendChild(withText(el('h2', null, { id: 'privacy-title' }), privacy.title));
    if (privacy.updated) body.appendChild(withText(el('p', 'privacy-updated'), privacy.updated));
    list(privacy.sections).forEach(function (part) {
      body.appendChild(withText(el('h3'), part.heading));
      list(part.paragraphs).forEach(function (p) { body.appendChild(withText(el('p'), p)); });
    });
    if (privacy.closeButton) body.appendChild(withText(el('button', 'btn btn-secondary', { type: 'button', 'data-privacy-close': true }), privacy.closeButton));
    dialog.appendChild(body);
    document.body.appendChild(dialog);
  }

  /* ---------- build the page ---------- */
  function build() {
    var main = document.querySelector('#sections');
    sections.forEach(function (section) {
      var renderer = RENDERERS[section.type];
      if (!renderer) { console.warn('Unknown section type: ' + section.type); return; }
      try {
        var node = renderer(section);
        node.setAttribute('data-section', section.type);
        main.appendChild(node);
      } catch (error) {
        console.error('Section "' + (section.id || section.type) + '" could not be built:', error);
      }
    });
    var info = window.siteInfo || {};
    renderTopbar(info);
    renderHeader(info);
    renderFooter(info);
    renderPopup(window.sitePopup);
    renderPrivacy(window.sitePrivacy);
    if (typeof window.initSite === 'function') window.initSite();
  }

  /* ---------- load section files in the order of content/sections.js ---------- */
  var files = window.siteSectionFiles || [];
  var remaining = files.length;
  if (!remaining) { build(); return; }
  files.forEach(function (name) {
    var script = document.createElement('script');
    script.src = 'content/sections/' + name + '.js' + (version ? '?' + version : '');
    script.async = false; // keep the order of the list
    script.onload = script.onerror = function (event) {
      if (event.type === 'error') console.error('Section file not found: content/sections/' + name + '.js');
      remaining -= 1;
      if (remaining === 0) build();
    };
    document.body.appendChild(script);
  });
})();
