/* ==========================================================================
   Bilingual layer. Arabic lives in the HTML; English lives in data-en /
   data-en-html / data-en-placeholder / data-en-aria attributes. Switching
   swaps text in place and flips the document direction.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'luadhan:lang';
  var listeners = [];
  var current = 'ar';

  function read() {
    try { return localStorage.getItem(KEY) || 'ar'; } catch (e) { return 'ar'; }
  }

  function store(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
  }

  function text(el, lang) {
    if (!el.dataset.arText) el.dataset.arText = el.textContent;
    var en = el.getAttribute('data-en');
    if (lang === 'en') {
      if (el.hasAttribute('data-en-html')) el.innerHTML = el.getAttribute('data-en-html');
      else el.textContent = en || el.dataset.arText;
    } else {
      if (el.hasAttribute('data-en-html')) {
        if (!el.dataset.arHtml) el.dataset.arHtml = el.innerHTML;
        el.innerHTML = el.dataset.arHtml;
      } else {
        el.textContent = el.dataset.arText;
      }
    }
  }

  function apply(lang) {
    current = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = current;
    html.dir = current === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-en]').forEach(function (el) { text(el, current); });

    document.querySelectorAll('[data-en-placeholder]').forEach(function (el) {
      if (!el.dataset.arPlaceholder) el.dataset.arPlaceholder = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', current === 'en' ? el.getAttribute('data-en-placeholder') : el.dataset.arPlaceholder);
    });

    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (!el.dataset.arAria) el.dataset.arAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', current === 'en' ? el.getAttribute('data-en-aria') : el.dataset.arAria);
    });

    document.querySelectorAll('[data-en-title]').forEach(function (el) {
      if (!el.dataset.arTitle) el.dataset.arTitle = el.getAttribute('title') || '';
      el.setAttribute('title', current === 'en' ? el.getAttribute('data-en-title') : el.dataset.arTitle);
    });

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === current));
    });

    document.querySelectorAll('[data-lang-block]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang-block') !== current;
    });

    if (document.body && document.body.dataset.titleAr) {
      document.title = current === 'en' ? document.body.dataset.titleEn : document.body.dataset.titleAr;
    }

    store(current);
    listeners.forEach(function (fn) { fn(current); });
  }

  function pick(obj, lang) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang || current] != null ? obj[lang || current] : (obj.ar || obj.en || '');
  }

  /* Arabic keeps Latin digits on purpose: easier to scan for times and prices. */
  function locale() {
    return current === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
  }

  function fmtDate(iso, opts) {
    var d = iso instanceof Date ? iso : new Date(iso);
    if (isNaN(d.getTime())) return '';
    var base = { day: 'numeric', month: 'long', year: 'numeric' };
    if (opts && opts.time) { base.hour = '2-digit'; base.minute = '2-digit'; base.hour12 = false; }
    try { return new Intl.DateTimeFormat(locale(), base).format(d); } catch (e) { return d.toDateString(); }
  }

  function fmtNumber(n) {
    try { return new Intl.NumberFormat(locale()).format(n); } catch (e) { return String(n); }
  }

  function fmtMoney(n, currencyAr, currencyEn) {
    var unit = current === 'ar' ? (currencyAr || 'ج.م') : (currencyEn || 'EGP');
    return fmtNumber(Math.round(n)) + ' ' + unit;
  }

  function onChange(fn) { listeners.push(fn); }

  function init() { apply(read()); }

  window.I18N = {
    init: init,
    apply: apply,
    pick: pick,
    fmtDate: fmtDate,
    fmtNumber: fmtNumber,
    fmtMoney: fmtMoney,
    onChange: onChange,
    get lang() { return current; }
  };
})();
