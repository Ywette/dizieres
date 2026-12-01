document.documentElement.classList.add('js');

var menuToggle = document.querySelector('.menu-toggle');
var siteHeader = document.querySelector('header');
function setMenu(open) {
  if (!menuToggle || !siteHeader) return;
  siteHeader.classList.toggle('is-menu-open', open);
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuToggle.setAttribute('aria-label', open ? 'Aizvērt izvēlni' : 'Atvērt izvēlni');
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
    if (window.matchMedia('(min-width: 761px)').matches) setMenu(false);
  });
}

var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
navLinks.forEach(function (link) {
  link.addEventListener('click', function () { setMenu(false); });
});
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
