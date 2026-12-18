/* ==========================================================================
   Hero loop — the gold star turning over the prayer hall.

   The motion is pre-rendered: 168 frames, 7s, 24fps, baked offline from a
   three.js scene (tools/hero-render.html). The page ships a 21KB still of
   frame one, so the hero paints as an image and the largest-contentful paint
   never waits on a video. The 197KB mp4 is attached only once the arch is on
   screen, then fades in over the still.

   It plays while the arch is visible, pauses and rewinds when the arch leaves
   or the tab hides, and never starts for reduced-motion or Save-Data — those
   visitors keep the still, which is frame one of the same loop.
   ========================================================================== */
(function () {
  'use strict';
  var stage = document.querySelector('.arch__stage');
  var arch = document.querySelector('.arch');
  if (!stage || !arch) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conn = navigator.connection || {};
  window.__hero = { status: reduced ? 'reduced-motion (still)' : (conn.saveData ? 'save-data (still)' : 'still') };
  if (reduced || conn.saveData) return;

  var video = null, inView = false;

  function attach() {
    if (video) return;
    video = document.createElement('video');
    video.muted = true; video.loop = true; video.playsInline = true;
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    video.preload = 'auto';
    var src = document.createElement('source');
    src.src = window.matchMedia('(max-width: 820px)').matches ? 'media/hero-loop-m.mp4' : 'media/hero-loop-d.mp4';
    src.type = 'video/mp4';
    video.appendChild(src);
    video.addEventListener('canplay', function () {
      video.classList.add('is-live');
      window.__hero.status = 'running';
      if (inView) video.play().catch(function () {});
    });
    video.addEventListener('error', function () { window.__hero.status = 'still (video failed)'; });
    stage.appendChild(video);
  }

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (rows) {
      inView = rows[0].isIntersecting;
      if (inView) { attach(); if (video && video.paused) video.play().catch(function () {}); }
      else if (video && !video.paused) { video.pause(); video.currentTime = 0; }
    }, { threshold: 0.15 }).observe(arch);
  } else { inView = true; attach(); }

  document.addEventListener('visibilitychange', function () {
    if (!video) return;
    if (document.hidden) { video.pause(); video.currentTime = 0; }
    else if (inView) video.play().catch(function () {});
  });
})();
