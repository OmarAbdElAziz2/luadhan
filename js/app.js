/* ==========================================================================
   Page behaviour: prayer widgets, content rendering, forms, drawers.
   ========================================================================== */
(function () {
  'use strict';

  var P = window.LuadhanPrayer;
  var API = window.LuadhanApi;
  var I = window.I18N;
  var CITY_KEY = 'luadhan:city';
  var ASR_KEY = 'luadhan:asr';
  var METHOD_KEY = 'luadhan:method';

  var store = { content: null, place: null };
  var tickTimer = null;

  /* ---------------- small helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(msg) {
    var el = $('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-on'); }, 3600);
  }

  function storeGet(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ---------------- place (city) state ---------------- */
  function loadPlace() {
    if (store.place) return store.place;
    var saved = storeGet('luadhan:place', '');
    if (saved) {
      try {
        var parsed = JSON.parse(saved);
        if (parsed && typeof parsed.lat === 'number') { store.place = parsed; return store.place; }
      } catch (e) { /* fall through to default city */ }
    }
    var id = storeGet(CITY_KEY, 'cairo');
    var city = P.CITIES.find(function (c) { return c.id === id; }) || P.CITIES[0];
    store.place = {
      id: city.id, lat: city.lat, lon: city.lon, tz: city.tz,
      nameAr: city.nameAr, nameEn: city.nameEn,
      countryAr: city.countryAr, countryEn: city.countryEn,
      method: storeGet(METHOD_KEY, city.method)
    };
    return store.place;
  }

  function savePlace(place) {
    store.place = place;
    storeSet('luadhan:place', JSON.stringify(place));
    storeSet(METHOD_KEY, place.method || 'mwl');
    if (place.id) storeSet(CITY_KEY, place.id);
  }

  function placeName(place) {
    return I.lang === 'ar' ? place.nameAr : place.nameEn;
  }

  function methodOptions(selected) {
    return Object.keys(P.METHODS).map(function (key) {
      var m = P.METHODS[key];
      var label = I.lang === 'ar' ? m.labelAr : m.labelEn;
      return '<option value="' + key + '"' + (key === selected ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
  }

  function cityOptions(selectedId) {
    return P.CITIES.map(function (c) {
      var label = I.lang === 'ar' ? c.nameAr + ' — ' + c.countryAr : c.nameEn + ', ' + c.countryEn;
      return '<option value="' + c.id + '"' + (c.id === selectedId ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
  }

  /* ---------------- prayer computation ---------------- */
  function timesFor(place, date) {
    return P.computeTimes({
      date: date || new Date(),
      lat: place.lat, lon: place.lon, tz: place.tz,
      method: place.method || 'mwl',
      asr: storeGet(ASR_KEY, 'shafi')
    });
  }

  function prayerLabel(id) {
    var p = P.PRAYERS.find(function (x) { return x.id === id; });
    return p ? (I.lang === 'ar' ? p.ar : p.en) : id;
  }

  function hhmm(date, place) { return P.formatInZone(date, place.tz); }

  function countdownText(ms) {
    var total = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    return [h, m, s].map(function (n) { return String(n).padStart(2, '0'); }).join(':');
  }

  /* Hero + strip: today's times, the next prayer and a live countdown. */
  function renderPrayerWidgets() {
    var place = loadPlace();
    var now = new Date();
    var today = timesFor(place, now);
    var next = P.nextPrayer({ lat: place.lat, lon: place.lon, tz: place.tz, method: place.method, asr: storeGet(ASR_KEY, 'shafi'), now: now });

    $$('[data-prayer-city]').forEach(function (el) { el.textContent = placeName(place); });
    $$('[data-prayer-date]').forEach(function (el) {
      el.textContent = I.fmtDate(now) + ' · ' + P.hijri(now, I.lang);
    });

    var strip = $('[data-prayer-strip]');
    if (strip) {
      strip.innerHTML = P.PRAYERS.map(function (p) {
        var isNext = !next.tomorrow && p.id === next.prayer.id;
        return '<div class="ptile' + (isNext ? ' is-next' : '') + '">' +
          '<div class="ptile__name">' + esc(I.lang === 'ar' ? p.ar : p.en) + '</div>' +
          '<div class="ptile__time">' + hhmm(today.times[p.id], place) + '</div>' +
          '</div>';
      }).join('');
    }

    var nameEl = $('[data-next-name]');
    if (nameEl) nameEl.textContent = (I.lang === 'ar' ? next.prayer.ar : next.prayer.en);
    var labelEl = $('[data-next-at]');
    if (labelEl) labelEl.textContent = hhmm(next.at, place);

    tickCountdown();
    if (!tickTimer) tickTimer = setInterval(tickCountdown, 1000);
  }

  function tickCountdown() {
    var place = loadPlace();
    var now = new Date();
    var next = P.nextPrayer({ lat: place.lat, lon: place.lon, tz: place.tz, method: place.method, asr: storeGet(ASR_KEY, 'shafi'), now: now });
    var value = $('[data-next-countdown]');
    if (value) value.textContent = countdownText(next.at.getTime() - now.getTime());

    /* progress bar under the countdown: share of the wait already passed */
    var bar = $('.countdown__bar i');
    if (bar) {
      var today = timesFor(place, now);
      var ids = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
      var idx = ids.indexOf(next.prayer.id);
      var prevTime = idx > 0 ? today.times[ids[idx - 1]] : (today.times.fajr ? new Date(today.times.fajr.getTime() - 6 * 3600 * 1000) : null);
      var from = prevTime ? prevTime.getTime() : now.getTime();
      var span = Math.max(1, next.at.getTime() - from);
      var pct = Math.min(1, Math.max(0, (now.getTime() - from) / span));
      bar.style.width = (pct * 100).toFixed(2) + '%';
    }

    /* the prayer list on the prayer page marks what is past */
    $$('[data-time-id]').forEach(function (row) {
      var t = new Date(row.getAttribute('data-time-iso'));
      row.classList.toggle('is-past', t.getTime() < now.getTime());
      row.classList.toggle('is-next', row.getAttribute('data-time-id') === next.prayer.id && !next.tomorrow);
    });
  }

  /* ---------------- prayer page ---------------- */
  function renderPrayerPage() {
    var place = loadPlace();
    var citySel = $('#city-select');
    if (citySel) {
      citySel.innerHTML = cityOptions(place.id || '');
      citySel.value = place.id || '';
    }
    var methodSel = $('#method-select');
    if (methodSel) methodSel.innerHTML = methodOptions(place.method);
    var asrSel = $('#asr-select');
    if (asrSel) asrSel.value = storeGet(ASR_KEY, 'shafi');

    renderTimesList();
    renderMonthTable();
    renderQibla();
  }

  function renderTimesList() {
    var place = loadPlace();
    var today = timesFor(place);
    var list = $('[data-times-list]');
    if (!list) return;
    list.innerHTML = P.PRAYERS.map(function (p) {
      var t = today.times[p.id];
      return '<div class="trow" data-time-id="' + p.id + '" data-time-iso="' + (t ? t.toISOString() : '') + '">' +
        '<span class="trow__icon">' + prayerIcon(p.id) + '</span>' +
        '<span class="trow__name">' + esc(I.lang === 'ar' ? p.ar : p.en) +
        '<small>' + rowSub(p, t, place) + '</small></span>' +
        '<span class="trow__time">' + hhmm(t, place) + '</span>' +
        '</div>';
    }).join('');
    var sub = $('[data-times-note]');
    if (sub) {
      sub.textContent = I.lang === 'ar'
        ? 'محسوبة فلكيًا لـ ' + placeName(place) + ' — ' + (P.METHODS[place.method] ? P.METHODS[place.method].labelAr : '') + '، بفارق دقيقة أو دقيقتين عن تقويم مسجدك.'
        : 'Calculated astronomically for ' + placeName(place) + ' — ' + (P.METHODS[place.method] ? P.METHODS[place.method].labelEn : '') + ', within a minute or two of your local mosque.';
    }
    tickCountdown();
  }

  /* The iqama the center keeps: 15 minutes after Fajr, 10 after the rest. */
  function iqamaOffset(id) { return id === 'fajr' ? 15 : 10; }

  function rowSub(p, t, place) {
    if (!t) return '';
    if (p.id === 'sunrise') return I.lang === 'ar' ? 'شروق الشمس' : 'Sun rises';
    var iq = new Date(t.getTime() + iqamaOffset(p.id) * 60000);
    return (I.lang === 'ar' ? 'الإقامة ' : 'Iqama ') + hhmm(iq, place);
  }

  function prayerIcon(id) {
    var icons = {
      fajr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v3M5 8l2 2M19 8l-2 2"/></svg>',
      sunrise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="14" r="4"/><path d="M12 4v2M4 14H2M22 14h-2M5.6 7.6 4.2 6.2M18.4 7.6l1.4-1.4M3 20h18"/></svg>',
      dhuhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>',
      asr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="13" r="3.4"/><path d="M9 5v2M3 13H1M17 13h-2M4.5 8.5 6 10M3 20h18"/></svg>',
      maghrib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18h18M6 18a6 6 0 0 1 12 0"/><path d="M12 3v3M4.5 7.5 6 9M19.5 7.5 18 9"/></svg>',
      isha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5z"/><path d="M17 4l.7 1.6L19.4 6l-1.7.7L17 8.4l-.7-1.7L14.6 6l1.7-.4z"/></svg>'
    };
    return icons[id] || icons.dhuhr;
  }

  function renderMonthTable() {
    var body = $('[data-month-body]');
    if (!body) return;
    var place = loadPlace();
    var now = new Date();
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: place.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
    var y = 0, m = 0;
    parts.forEach(function (p) { if (p.type === 'year') y = +p.value; if (p.type === 'month') m = +p.value; });

    var head = $('[data-month-title]');
    if (head) head.textContent = I.lang === 'ar'
      ? new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1))
      : new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));

    var days = new Date(y, m, 0).getDate();
    var rows = [];
    for (var d = 1; d <= days; d++) {
      var date = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
      var t = timesFor(place, date);
      var isToday = d === Number(new Intl.DateTimeFormat('en-CA', { timeZone: place.tz, day: '2-digit' }).format(now));
      rows.push('<tr' + (isToday ? ' class="is-today"' : '') + '>' +
        '<td>' + d + '<br><span class="muted" style="font-size:.74rem">' + P.hijri(date, I.lang) + '</span></td>' +
        ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (id) {
          return '<td>' + hhmm(t.times[id], place) + '</td>';
        }).join('') +
        '</tr>');
    }
    body.innerHTML = rows.join('');
  }

  function renderQibla() {
    var place = loadPlace();
    var bearing = P.qibla(place.lat, place.lon);
    var needle = $('.compass__needle');
    if (needle) needle.style.transform = 'rotate(' + bearing.toFixed(1) + 'deg)';
    var out = $('[data-qibla-deg]');
    if (out) out.textContent = bearing.toFixed(0) + '°';
    var note = $('[data-qibla-note]');
    if (note) note.textContent = I.lang === 'ar'
      ? 'من ' + placeName(place) + ' إلى الكعبة، بزاوية ' + bearing.toFixed(0) + '° من الشمال.'
      : 'From ' + placeName(place) + ' to the Kaaba: ' + bearing.toFixed(0) + '° from north.';
  }

  function wirePrayerControls() {
    var citySel = $('#city-select');
    if (citySel) {
      citySel.addEventListener('change', function () {
        var city = P.CITIES.find(function (c) { return c.id === citySel.value; });
        if (!city) return;
        savePlace({ id: city.id, lat: city.lat, lon: city.lon, tz: city.tz, nameAr: city.nameAr, nameEn: city.nameEn, countryAr: city.countryAr, countryEn: city.countryEn, method: city.method });
        renderPrayerWidgets();
        renderPrayerPage();
      });
    }
    var methodSel = $('#method-select');
    if (methodSel) {
      methodSel.addEventListener('change', function () {
        var place = loadPlace();
        place.method = methodSel.value;
        savePlace(place);
        renderPrayerWidgets();
        renderPrayerPage();
      });
    }
    var asrSel = $('#asr-select');
    if (asrSel) {
      asrSel.addEventListener('change', function () {
        storeSet(ASR_KEY, asrSel.value);
        renderPrayerWidgets();
        renderPrayerPage();
      });
    }
    var geo = $('[data-use-location]');
    if (geo) {
      geo.addEventListener('click', function () {
        if (!navigator.geolocation) { toast(I.lang === 'ar' ? 'جهازك لا يدعم تحديد الموقع.' : 'This device cannot share a location.'); return; }
        geo.disabled = true;
        navigator.geolocation.getCurrentPosition(function (pos) {
          geo.disabled = false;
          var tz = 'UTC';
          try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { /* keep UTC */ }
          savePlace({ id: '', lat: pos.coords.latitude, lon: pos.coords.longitude, tz: tz, nameAr: 'موقعك الحالي', nameEn: 'Your location', countryAr: '', countryEn: '', method: storeGet(METHOD_KEY, 'mwl') });
          renderPrayerWidgets();
          renderPrayerPage();
          toast(I.lang === 'ar' ? 'تم الحساب على موقعك الحالي.' : 'Times now follow your current location.');
        }, function () {
          geo.disabled = false;
          toast(I.lang === 'ar' ? 'لم نتمكن من قراءة موقعك. اختر المدينة يدويًا.' : 'We could not read your location. Pick a city instead.');
        }, { timeout: 9000, maximumAge: 600000 });
      });
    }
  }

  /* ---------------- content rendering ---------------- */
  function progCard(p, delay) {
    var d = new Date(p.startAt);
    var day = new Intl.DateTimeFormat('en-GB', { day: '2-digit' }).format(d);
    var month = new Intl.DateTimeFormat(I.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month: 'short' }).format(d);
    var left = Math.max(0, p.seats - p.taken);
    var price = p.price ? I.fmtMoney(p.price, 'ج.م', 'EGP') : (I.lang === 'ar' ? 'مجانًا' : 'Free');
    return '<article class="card reveal" data-delay="' + (delay % 4) + '" data-category="' + esc(p.category) + '">' +
      '<div class="prog">' +
        '<div class="prog__date"><div class="prog__day">' + day + '</div><div class="prog__month">' + esc(month) + '</div></div>' +
        '<div>' +
          '<div class="prog__meta">' +
            '<span>' + clockIcon() + esc(I.lang === 'ar' ? p.placeAr : p.placeEn) + '</span>' +
            '<span>' + peopleIcon() + (I.lang === 'ar' ? left + ' مقعدًا متاحًا' : left + ' seats left') + '</span>' +
          '</div>' +
          '<h3 class="h3">' + esc(I.lang === 'ar' ? p.titleAr : p.titleEn) + '</h3>' +
          '<p>' + esc(I.lang === 'ar' ? p.descAr : p.descEn) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="card__foot">' +
        '<span class="price">' + esc(price) + '</span>' +
        '<button class="btn btn--sm" type="button" data-open-programme="' + esc(p.slug) + '">' +
          (I.lang === 'ar' ? 'التفاصيل والتسجيل' : 'Details and booking') + '</button>' +
      '</div>' +
      '</article>';
  }

  function clockIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  }
  function peopleIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5M18 20c0-2.2-.8-4.2-2-5.6"/></svg>';
  }

  function renderProgrammeLists() {
    var home = $('[data-programmes-featured]');
    if (home && store.content) {
      home.innerHTML = store.content.programmes.filter(function (p) { return p.featured; }).slice(0, 3)
        .map(function (p, i) { return progCard(p, i); }).join('');
    }
    var all = $('[data-programmes-all]');
    if (all && store.content) {
      all.innerHTML = store.content.programmes.map(function (p, i) { return progCard(p, i); }).join('');
      var count = $('[data-programmes-count]');
      if (count) count.textContent = String(store.content.programmes.length);
    }
  }

  function renderScholars() {
    var wrap = $('[data-scholars]');
    if (!wrap || !store.content) return;
    wrap.innerHTML = store.content.scholars.map(function (s, i) {
      return '<article class="card scholar reveal" data-delay="' + (i % 4) + '">' +
        '<div class="scholar__avatar">' + esc(s.initials) + '</div>' +
        '<span class="scholar__role">' + esc(I.lang === 'ar' ? s.roleAr : s.roleEn) + '</span>' +
        '<h3>' + esc(I.lang === 'ar' ? s.nameAr : s.nameEn) + '</h3>' +
        '<p>' + esc(I.lang === 'ar' ? s.bioAr : s.bioEn) + '</p>' +
        '</article>';
    }).join('');
  }

  function renderSchedule() {
    var body = $('[data-schedule]');
    if (!body || !store.content) return;
    var bySlug = {};
    store.content.scholars.forEach(function (s) { bySlug[s.slug] = s; });
    body.innerHTML = store.content.classes.map(function (c) {
      var teacher = bySlug[c.teacher];
      return '<tr>' +
        '<td>' + esc(I.lang === 'ar' ? c.dayAr : c.dayEn) + '</td>' +
        '<td>' + esc(c.time) + '</td>' +
        '<td>' + esc(I.lang === 'ar' ? c.titleAr : c.titleEn) + '</td>' +
        '<td>' + esc(teacher ? (I.lang === 'ar' ? teacher.nameAr : teacher.nameEn) : '') + '</td>' +
        '<td class="muted">' + esc(I.lang === 'ar' ? c.roomAr : c.roomEn) + '</td>' +
        '<td class="muted">' + esc(I.lang === 'ar' ? c.levelAr : c.levelEn) + '</td>' +
        '</tr>';
    }).join('');
  }

  var PROJECT_PHOTOS = { 'student-sponsor': 'students', 'hall-restore': 'about-hall', 'food-basket': 'food-basket' };
  var PROJECT_ALT = {
    'student-sponsor': { ar: 'طالب يقرأ القرآن في المسجد', en: 'A student reading the Qur’an in the mosque' },
    'hall-restore': { ar: 'ممر داخل المسجد بأعمدته وقبابه', en: 'A colonnade inside the mosque' },
    'food-basket': { ar: 'صناديق مواد غذائية أساسية معدة للتوزيع', en: 'Boxes of basic food staples packed for distribution' }
  };

  function renderProjects() {
    var wrap = $('[data-projects]');
    if (!wrap || !store.content) return;
    wrap.innerHTML = store.content.projects.map(function (p, i) {
      var pct = Math.min(100, Math.round((p.raised / p.goal) * 100));
      var photo = PROJECT_PHOTOS[p.slug];
      return '<article class="card reveal" data-delay="' + (i % 3) + '">' +
        (photo ? '<picture class="project__photo"><source type="image/webp" srcset="img/' + photo + '-420.webp 420w, img/' + photo + '-600.webp 600w, img/' + photo + '-900.webp 900w" sizes="(max-width: 620px) 92vw, 360px"><img src="img/' + photo + '-800.jpg" alt="' + esc(I.lang === 'ar' ? PROJECT_ALT[p.slug].ar : PROJECT_ALT[p.slug].en) + '" width="800" height="533" loading="lazy" decoding="async"></picture>' : '') +
        '<div class="project">' +
          '<div class="project__top"><h3 class="h3">' + esc(I.lang === 'ar' ? p.titleAr : p.titleEn) + '</h3>' +
          '<span class="tag">' + pct + '%</span></div>' +
          '<p>' + esc(I.lang === 'ar' ? p.descAr : p.descEn) + '</p>' +
          '<div class="progress"><span data-progress="' + pct + '"></span></div>' +
          '<div class="project__stats"><span>' + (I.lang === 'ar' ? 'تم جمع ' : 'Raised ') + '<b>' + I.fmtMoney(p.raised, 'ج.م', 'EGP') + '</b></span>' +
          '<span>' + (I.lang === 'ar' ? 'الهدف ' : 'Goal ') + '<b>' + I.fmtMoney(p.goal, 'ج.م', 'EGP') + '</b></span></div>' +
          '<button class="btn btn--sm btn--ghost" type="button" data-donate-to="' + esc(p.slug) + '">' +
            (I.lang === 'ar' ? 'تبرّع لهذا المشروع' : 'Give to this project') + '</button>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function renderStats() {
    var wrap = $('[data-stats]');
    if (!wrap || !store.content) return;
    wrap.innerHTML = store.content.stats.map(function (s, i) {
      return '<div class="hero__fact reveal" data-delay="' + (i % 4) + '">' +
        '<b><span data-count="' + s.value + '">' + s.value + '</span>+</b>' +
        '<span>' + esc(I.lang === 'ar' ? s.labelAr : s.labelEn) + '</span>' +
        '</div>';
    }).join('');
  }

  /* ---------------- programme modal + registration ---------------- */
  function openProgramme(slug) {
    if (!store.content) return;
    var p = store.content.programmes.find(function (x) { return x.slug === slug; });
    if (!p) return;
    var modal = $('#programme-modal');
    if (!modal) return;
    var place = I.lang === 'ar' ? p.placeAr : p.placeEn;
    $('#pm-title').textContent = I.lang === 'ar' ? p.titleAr : p.titleEn;
    $('#pm-meta').textContent = I.fmtDate(p.startAt, { time: true }) + ' · ' + place;
    $('#pm-desc').textContent = I.lang === 'ar' ? p.descAr : p.descEn;
    $('#pm-slug').value = p.slug;
    $('#pm-kind').value = p.category === 'class' ? 'class' : 'programme';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var first = modal.querySelector('input[name="name"]');
    if (first) setTimeout(function () { first.focus(); }, 120);
  }

  function closeModal(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function wireForms() {
    /* programme / class registration */
    var reg = $('#registration-form');
    if (reg) {
      reg.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = reg.querySelector('button[type="submit"]');
        var status = reg.querySelector('.form-status');
        if (!reg.reportValidity()) return;
        var fd = new FormData(reg);
        btn.disabled = true;
        var original = btn.textContent;
        btn.textContent = I.lang === 'ar' ? 'جارٍ الإرسال…' : 'Sending…';
        API.register({
          name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'),
          kind: fd.get('kind') || 'programme', slug: fd.get('slug'),
          seats: Number(fd.get('seats') || 1), notes: fd.get('notes') || '', locale: I.lang
        }).then(function () {
          reg.reset();
          status.textContent = I.lang === 'ar' ? 'تم تسجيل طلبك، وسيتواصل معك فريق المركز لتأكيد المقعد.' : 'Request received. The center team will call you to confirm the seat.';
          status.dataset.state = 'ok';
          toast(I.lang === 'ar' ? 'تم التسجيل بنجاح' : 'Registration sent');
        }).catch(function (err) {
          status.textContent = (I.lang === 'ar' ? 'تعذّر الإرسال: ' : 'Could not send: ') + err.message;
          status.dataset.state = 'err';
        }).then(function () {
          btn.disabled = false;
          btn.textContent = original;
        });
      });
    }

    /* contact */
    var contact = $('#contact-form');
    if (contact) {
      contact.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!contact.reportValidity()) return;
        var btn = contact.querySelector('button[type="submit"]');
        var status = contact.querySelector('.form-status');
        var fd = new FormData(contact);
        btn.disabled = true;
        var original = btn.textContent;
        btn.textContent = I.lang === 'ar' ? 'جارٍ الإرسال…' : 'Sending…';
        API.message({
          name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'),
          subject: fd.get('subject') || '', body: fd.get('body'), locale: I.lang
        }).then(function () {
          contact.reset();
          status.textContent = I.lang === 'ar' ? 'وصلت رسالتك. نرد عادةً خلال يوم عمل واحد.' : 'Your message arrived. We usually reply within one working day.';
          status.dataset.state = 'ok';
          toast(I.lang === 'ar' ? 'تم إرسال الرسالة' : 'Message sent');
        }).catch(function (err) {
          status.textContent = (I.lang === 'ar' ? 'تعذّر الإرسال: ' : 'Could not send: ') + err.message;
          status.dataset.state = 'err';
        }).then(function () {
          btn.disabled = false;
          btn.textContent = original;
        });
      });
    }

    /* donation */
    var donate = $('#donate-form');
    if (donate) {
      $$('.amounts button').forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.amounts button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true');
          var input = $('#donation-amount');
          if (input) input.value = b.dataset.amount;
        });
      });
      donate.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!donate.reportValidity()) return;
        var fd = new FormData(donate);
        var btn = donate.querySelector('button[type="submit"]');
        var status = donate.querySelector('.form-status');
        var amount = Number(fd.get('amount') || 0);
        if (!amount || amount < 10) {
          status.textContent = I.lang === 'ar' ? 'أدخل مبلغًا صحيحًا (١٠ جنيهات على الأقل).' : 'Enter a valid amount (10 EGP or more).';
          status.dataset.state = 'err';
          return;
        }
        btn.disabled = true;
        var original = btn.textContent;
        btn.textContent = I.lang === 'ar' ? 'جارٍ التسجيل…' : 'Sending…';
        API.donate({
          name: fd.get('name') || '', email: fd.get('email') || '', phone: fd.get('phone') || '',
          amount: amount, currency: 'EGP', projectSlug: fd.get('project') || '',
          frequency: fd.get('frequency') || 'once', anonymous: fd.get('anonymous') === 'on',
          note: fd.get('note') || '', locale: I.lang
        }).then(function () {
          donate.reset();
          $$('.amounts button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          status.textContent = I.lang === 'ar'
            ? 'سجّلنا نيّة التبرع. الدفع الإلكتروني غير موصول بعد، وسيتواصل معك أمين الصندوق لإتمامه.'
            : 'Pledge recorded. Online payment is not connected yet; the treasurer will contact you to complete it.';
          status.dataset.state = 'ok';
          toast(I.lang === 'ar' ? 'تم تسجيل التبرع' : 'Donation pledged');
        }).catch(function (err) {
          status.textContent = (I.lang === 'ar' ? 'تعذّر التسجيل: ' : 'Could not save: ') + err.message;
          status.dataset.state = 'err';
        }).then(function () {
          btn.disabled = false;
          btn.textContent = original;
        });
      });
    }

    /* newsletter (appears in the footer of every page) */
    $$('[data-newsletter]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        if (!input || !input.value) return;
        API.subscribe({ email: input.value, locale: I.lang }).then(function () {
          input.value = '';
          toast(I.lang === 'ar' ? 'تم الاشتراك في النشرة' : 'Subscribed to the newsletter');
        }).catch(function (err) {
          toast((I.lang === 'ar' ? 'تعذّر الاشتراك: ' : 'Could not subscribe: ') + err.message);
        });
      });
    });

    /* filters on the programmes page */
    var filters = $('[data-filters]');
    if (filters) {
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-filter]');
        if (!b) return;
        $$('button', filters).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        var cat = b.dataset.filter;
        $$('[data-category]').forEach(function (card) {
          var show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    }
  }

  /* ---------------- zakat calculator ---------------- */
  function wireZakat() {
    var form = $('#zakat-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cash = Number($('#z-cash').value || 0);
      var gold = Number($('#z-gold').value || 0);
      var silver = Number($('#z-silver').value || 0);
      var invest = Number($('#z-invest').value || 0);
      var debts = Number($('#z-debts').value || 0);
      var nisab = Number($('#z-nisab').value || 0);
      var net = cash + gold + silver + invest - debts;
      var out = $('#zakat-result');
      if (net <= 0) {
        out.textContent = I.lang === 'ar' ? 'أدخل قيمة أموالك أولًا.' : 'Enter your assets first.';
        return;
      }
      if (net < nisab) {
        out.textContent = I.lang === 'ar'
          ? 'صافي مالك ' + I.fmtMoney(net) + '، وهو أقل من النصاب (' + I.fmtMoney(nisab) + ')، فلا تجب الزكاة عليه.'
          : 'Your net wealth is ' + I.fmtMoney(net) + ', below the nisab (' + I.fmtMoney(nisab) + '), so no zakat is due.';
        return;
      }
      out.textContent = I.lang === 'ar'
        ? 'صافي مالك ' + I.fmtMoney(net) + '، وزكاته ' + I.fmtMoney(net * 0.025) + ' (٢٫٥٪).'
        : 'Net wealth ' + I.fmtMoney(net) + '. Zakat due: ' + I.fmtMoney(net * 0.025) + ' (2.5%).';
    });
  }

  /* ---------------- chrome ---------------- */
  function wireChrome() {
    var burger = $('.burger');
    var drawer = $('.drawer');
    if (burger && drawer) {
      burger.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer || e.target.closest('a')) {
          drawer.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    }

    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { I.apply(b.dataset.lang); });
    });

    document.addEventListener('click', function (e) {
      var open = e.target.closest('[data-open-programme]');
      if (open) { openProgramme(open.getAttribute('data-open-programme')); return; }
      var donateTo = e.target.closest('[data-donate-to]');
      if (donateTo) {
        var sel = $('#donation-project');
        if (sel) sel.value = donateTo.getAttribute('data-donate-to');
        var form = $('#donate-form');
        if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var closer = e.target.closest('[data-close-modal]');
      if (closer) { closeModal(closer.closest('.modal')); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        $$('.modal.is-open').forEach(closeModal);
        if (drawer && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          if (burger) burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      }
    });
  }

  function updateLiveNote() {
    var live = $('[data-live-note]');
    if (!live) return;
    var isApi = store.content && store.content.source === 'api';
    live.textContent = isApi
      ? (I.lang === 'ar' ? 'متصل بالخادم' : 'Connected to the API')
      : (I.lang === 'ar' ? 'نسخة تجريبية: البيانات في متصفحك' : 'Demo build: data stays in your browser');
  }

  /* Everything text-dependent re-renders on a language switch. */
  function rerender() {
    updateLiveNote();
    renderPrayerWidgets();
    if (document.body.dataset.page === 'prayer') renderPrayerPage();
    if (store.content) {
      renderProgrammeLists();
      renderScholars();
      renderSchedule();
      renderProjects();
      renderStats();
      var sel = $('#donation-project');
      if (sel && store.content.projects) {
        var keep = sel.value;
        sel.innerHTML = '<option value="">' + (I.lang === 'ar' ? 'حيث الحاجة أكثر' : 'Where the need is greatest') + '</option>' +
          store.content.projects.map(function (p) {
            return '<option value="' + esc(p.slug) + '">' + esc(I.lang === 'ar' ? p.titleAr : p.titleEn) + '</option>';
          }).join('');
        sel.value = keep || '';
      }
    }
    if (window.Motion) window.Motion.refresh();
  }

  function init() {
    I.init();
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    wireChrome();
    wireForms();
    wireZakat();
    wirePrayerControls();

    API.content().then(function (content) {
      store.content = content;
      renderPrayerWidgets();
      if (document.body.dataset.page === 'prayer') renderPrayerPage();
      renderProgrammeLists();
      renderScholars();
      renderSchedule();
      renderProjects();
      renderStats();

      var sel = $('#donation-project');
      if (sel) {
        sel.innerHTML = '<option value="">' + (I.lang === 'ar' ? 'حيث الحاجة أكثر' : 'Where the need is greatest') + '</option>' +
          content.projects.map(function (p) {
            return '<option value="' + esc(p.slug) + '">' + esc(I.lang === 'ar' ? p.titleAr : p.titleEn) + '</option>';
          }).join('');
      }

      updateLiveNote();
      if (window.Motion) window.Motion.refresh();
    });

    I.onChange(rerender);
    if (window.Motion) window.Motion.init();
    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
