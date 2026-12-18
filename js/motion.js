/* ==========================================================================
   Motion. Everything here is progressive: without JS the page is fully
   readable, and `prefers-reduced-motion` turns the movement off.
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealObserver = null;

  function revealAll() {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('[data-progress]').forEach(function (el) {
      el.style.width = Math.min(100, parseFloat(el.getAttribute('data-progress')) || 0) + '%';
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      el.textContent = el.getAttribute('data-count');
    });
  }

  function countUp(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var start = performance.now();
    var dur = 1400;
    function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toLocaleString('en-US');
    }
    requestAnimationFrame(frame);
  }

  function initReveal() {
    var items = document.querySelectorAll('.reveal, [data-progress], [data-count]');
    if (!items.length) return;

    if (reduced || !('IntersectionObserver' in window)) { revealAll(); return; }

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-in');
        if (el.hasAttribute('data-progress')) {
          el.style.width = Math.min(100, parseFloat(el.getAttribute('data-progress')) || 0) + '%';
        }
        if (el.hasAttribute('data-count')) countUp(el);
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { revealObserver.observe(el); });
  }

  function initHeader() {
    var header = document.querySelector('.header');
    if (!header) return;
    var last = 0;
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (y > 12 && last <= 12) header.classList.add('is-stuck');
      else if (y <= 12 && last > 12) header.classList.remove('is-stuck');
      last = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* The eight-point star follows the pointer with a small, slow tilt. */
  function initStar() {
    var stage = document.querySelector('.star-stage');
    if (!stage || reduced) return;
    var box = stage.closest('.hero__visual') || stage;
    var raf = null, tx = 0, ty = 0, cx = 0, cy = 0;

    function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      stage.style.transform = 'perspective(900px) rotateX(' + (14 - cy * 10).toFixed(2) + 'deg) rotateY(' + (cx * 14).toFixed(2) + 'deg)';
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
      else raf = null;
    }

    box.addEventListener('pointermove', function (e) {
      var r = box.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    box.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* Re-observes nodes that a page rendered after load (cards, tables). */
  function refresh() {
    if (reduced || !revealObserver) { revealAll(); return; }
    document.querySelectorAll('.reveal:not(.is-in), [data-count], [data-progress]').forEach(function (el) { revealObserver.observe(el); });
  }

  window.Motion = { init: function () { initReveal(); initHeader(); initStar(); initSmoothAnchors(); }, refresh: refresh, reduced: reduced };
})();
