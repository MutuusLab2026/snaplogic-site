/* Web fonts: Google Fonts for every language but Chinese and Japanese, requested at once without blocking the page (those two use the device fonts). */
window.loadWebFonts = function (lang) {
  if (window.__webFontsLoaded || ['ko', 'en', 'fr', 'de', 'it'].indexOf(lang) < 0) return;
  window.__webFontsLoaded = true;
  var pc = document.createElement('link'); pc.rel = 'preconnect'; pc.href = 'https://fonts.googleapis.com';
  var pg = document.createElement('link'); pg.rel = 'preconnect'; pg.href = 'https://fonts.gstatic.com'; pg.crossOrigin = '';
  var css = document.createElement('link'); css.rel = 'stylesheet';
  css.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&family=Inter:wght@400..800&family=Space+Grotesk:wght@400..700&family=Noto+Sans+KR:wght@400..800&display=swap';
  document.head.appendChild(pc); document.head.appendChild(pg); document.head.appendChild(css);
};
/* The language to show: the saved choice, else the first of the browser's languages the site has, else Korean.
   Search engines' crawlers get Korean, the language of the pages' own titles and descriptions (they report English).
   Used by site.js too. */
window.siteLang = function () {
  var has = ['ko', 'en', 'zh', 'ja', 'fr', 'de', 'it'], saved = null;
  try { saved = localStorage.getItem('lang'); } catch (_) {}
  if (has.indexOf(saved) >= 0) return saved;
  if (/bot|crawl|spider|yeti|slurp/i.test(navigator.userAgent)) return 'ko';
  var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (var i = 0; i < list.length; i++) {
    var l = String(list[i]).toLowerCase().split('-')[0];
    if (has.indexOf(l) >= 0) return l;
  }
  return 'ko';
};
(function () {
  var lang = window.siteLang();
  // Right away (2026-11-24): waiting for the load event meant waiting for every image, so the headline showed in the
  // fallback font for a long time and then jumped. The stylesheet still does not block the page (display=swap).
  window.loadWebFonts(lang);
})();
