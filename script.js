// 1) Ielieciet savu Web3Forms Access Key (web3forms.com -> "Create your Access Key")
const WEB3FORMS_KEY = 'IEVIETOJIET_ACCESS_KEY_SEIT';

document.getElementById('year').textContent = String(new Date().getFullYear());

document.querySelectorAll('.photo-slot img').forEach(function (img) {
  var slot = img.closest('.photo-slot');
  function markEmpty() { if (slot) slot.classList.add('is-empty'); }
  if (img.complete) {
    if (img.naturalWidth === 0) markEmpty();
  } else {
    img.addEventListener('error', markEmpty);
  }
});

var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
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

const form = document.getElementById('interest-form');
const btn = document.getElementById('submit-btn');
const statusEl = document.getElementById('form-status');

var fieldRules = {
  name: {
    pattern: /^[\p{L}][\p{L}\s.'-]{1,99}$/u,
    empty: 'Ievadiet vārdu un uzvārdu.',
    invalid: 'Izmantojiet tikai burtus.'
  },
  phone: {
    pattern: /^\+?[0-9][0-9\s()-]{6,18}$/,
    empty: 'Ievadiet tālruņa numuru.',
    invalid: 'Ievadiet derīgu tālruņa numuru.'
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i,
    empty: 'Ievadiet e-pasta adresi.',
    invalid: 'Ievadiet derīgu e-pasta adresi.'
  }
};

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = 'form-status ' + (type || '');
}

function setFieldError(id, message) {
  var input = document.getElementById(id);
  var error = document.getElementById(id + '-error');
  if (message) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
  }
  if (error) error.textContent = message || '';
  return !message;
}

function validateField(id) {
  var rule = fieldRules[id];
  var value = document.getElementById(id).value.trim();
  if (!value) return setFieldError(id, rule.empty);
  if (id === 'phone') {
    var digits = value.replace(/\D/g, '').length;
    if (!rule.pattern.test(value) || digits < 8 || digits > 15) return setFieldError(id, rule.invalid);
  } else if (!rule.pattern.test(value)) {
    return setFieldError(id, rule.invalid);
  }
  return setFieldError(id, '');
}

function validateConsent() {
  var consent = document.getElementById('consent');
  if (consent.checked) return setFieldError('consent', '');
  return setFieldError('consent', 'Atzīmējiet piekrišanu, lai nosūtītu ziņu.');
}

Object.keys(fieldRules).forEach(function (id) {
  var input = document.getElementById(id);
  input.addEventListener('blur', function () { validateField(id); });
  input.addEventListener('input', function () {
    if (input.classList.contains('is-invalid')) validateField(id);
  });
});
document.getElementById('consent').addEventListener('change', function () {
  if (document.getElementById('consent-error').textContent) validateConsent();
});

form.addEventListener('submit', async function (event) {
  event.preventDefault();
  var fieldsOk = Object.keys(fieldRules).map(validateField).every(Boolean);
  var consentOk = validateConsent();
  if (!fieldsOk || !consentOk) {
    var firstInvalid = form.querySelector('.is-invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // Surogātpasta slazds: cilvēki šo lauku neredz, boti to atzīmē
  if (document.getElementById('botcheck').checked) {
    setStatus('Paldies! Ziņa nosūtīta.', 'ok');
    form.reset();
    return;
  }

  const value = id => document.getElementById(id).value.trim();
  const payload = {
    access_key: WEB3FORMS_KEY,
    subject: 'Pieteikums no Dižieres mājaslapas',
    from_name: 'Dižieres mājaslapa',
    name: value('name'),
    phone: value('phone'),
    email: value('email'),
    interests: value('care'),
    message: value('message') || 'Nav norādīta.'
  };

  btn.disabled = true;
  setStatus('Sūta...', '');

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setStatus('Paldies! Ziņa nosūtīta, drīz ar Jums sazināsimies.', 'ok');
      form.reset();
    } else {
      throw new Error(data.message || 'Kļūda');
    }
  } catch (err) {
    setStatus('Neizdevās nosūtīt ziņu. Rakstiet uz info@dizieres.lv vai zvaniet +371 2037 1237, +371 2068 4222 vai +371 2071 2333.', 'err');
  } finally {
    btn.disabled = false;
  }
});
