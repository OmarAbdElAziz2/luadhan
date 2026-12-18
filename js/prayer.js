/* ==========================================================================
   Luadhan prayer engine
   Real astronomical calculation (solar declination, equation of time, hour
   angles). No network, no API key: every time on the site is computed here
   from latitude, longitude and the chosen method.

   Works in the browser (window.LuadhanPrayer) and in Node (module.exports)
   so the numbers can be tested against published tables.
   ========================================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LuadhanPrayer = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEG = Math.PI / 180;
  var KAABA = { lat: 21.4224779, lon: 39.8251832 };

  /* Calculation methods. fajr/isha are sun-depression angles in degrees;
     ishaMinutes, when set, means "isha is N minutes after maghrib". */
  var METHODS = {
    egyptian:   { id: 'egyptian',   fajr: 19.5, isha: 17.5, labelAr: 'الهيئة المصرية العامة للمساحة', labelEn: 'Egyptian General Authority' },
    umm_al_qura:{ id: 'umm_al_qura',fajr: 18.5, isha: 0,    ishaMinutes: 90, labelAr: 'أم القرى — مكة المكرمة', labelEn: 'Umm al-Qura, Makkah' },
    mwl:        { id: 'mwl',        fajr: 18,   isha: 17,   labelAr: 'رابطة العالم الإسلامي', labelEn: 'Muslim World League' },
    isna:       { id: 'isna',       fajr: 15,   isha: 15,   labelAr: 'الجمعية الإسلامية لأمريكا الشمالية', labelEn: 'ISNA, North America' },
    karachi:    { id: 'karachi',    fajr: 18,   isha: 18,   labelAr: 'جامعة العلوم الإسلامية — كراتشي', labelEn: 'University of Islamic Sciences, Karachi' },
    dubai:      { id: 'dubai',      fajr: 18.2, isha: 18.2, labelAr: 'دائرة الشؤون الإسلامية — دبي', labelEn: 'Dubai Islamic Affairs' },
    kuwait:     { id: 'kuwait',     fajr: 18,   isha: 17.5, labelAr: 'وزارة الأوقاف — الكويت', labelEn: 'Kuwait Ministry of Awqaf' },
    qatar:      { id: 'qatar',      fajr: 18,   isha: 0,    ishaMinutes: 90, labelAr: 'مؤسسة قطر الخيرية', labelEn: 'Qatar' },
    diyanet:    { id: 'diyanet',    fajr: 18,   isha: 17,   offsets: { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 }, labelAr: 'رئاسة الشؤون الدينية — تركيا', labelEn: 'Diyanet, Türkiye' },
    singapore:  { id: 'singapore',  fajr: 20,   isha: 18,   labelAr: 'المجلس الإسلامي — سنغافورة', labelEn: 'MUIS, Singapore' }
  };

  /* City table: [id, ar, en, lat, lon, IANA zone, method, countryAr, countryEn] */
  var CITIES = [
    ['cairo','القاهرة','Cairo',30.0444,31.2357,'Africa/Cairo','egyptian','مصر','Egypt'],
    ['alexandria','الإسكندرية','Alexandria',31.2001,29.9187,'Africa/Cairo','egyptian','مصر','Egypt'],
    ['giza','الجيزة','Giza',30.0131,31.2089,'Africa/Cairo','egyptian','مصر','Egypt'],
    ['mansoura','المنصورة','Mansoura',31.0409,31.3785,'Africa/Cairo','egyptian','مصر','Egypt'],
    ['aswan','أسوان','Aswan',24.0889,32.8998,'Africa/Cairo','egyptian','مصر','Egypt'],
    ['makkah','مكة المكرمة','Makkah',21.4225,39.8262,'Asia/Riyadh','umm_al_qura','السعودية','Saudi Arabia'],
    ['madinah','المدينة المنورة','Madinah',24.4672,39.6111,'Asia/Riyadh','umm_al_qura','السعودية','Saudi Arabia'],
    ['riyadh','الرياض','Riyadh',24.7136,46.6753,'Asia/Riyadh','umm_al_qura','السعودية','Saudi Arabia'],
    ['jeddah','جدة','Jeddah',21.4858,39.1925,'Asia/Riyadh','umm_al_qura','السعودية','Saudi Arabia'],
    ['dammam','الدمام','Dammam',26.4207,50.0888,'Asia/Riyadh','umm_al_qura','السعودية','Saudi Arabia'],
    ['amman','عمّان','Amman',31.9539,35.9106,'Asia/Amman','mwl','الأردن','Jordan'],
    ['dubai','دبي','Dubai',25.2048,55.2708,'Asia/Dubai','dubai','الإمارات','UAE'],
    ['abudhabi','أبوظبي','Abu Dhabi',24.4539,54.3773,'Asia/Dubai','dubai','الإمارات','UAE'],
    ['doha','الدوحة','Doha',25.2854,51.5310,'Asia/Qatar','qatar','قطر','Qatar'],
    ['kuwait','مدينة الكويت','Kuwait City',29.3759,47.9774,'Asia/Kuwait','kuwait','الكويت','Kuwait'],
    ['manama','المنامة','Manama',26.2285,50.5860,'Asia/Bahrain','umm_al_qura','البحرين','Bahrain'],
    ['muscat','مسقط','Muscat',23.5880,58.3829,'Asia/Muscat','mwl','عُمان','Oman'],
    ['beirut','بيروت','Beirut',33.8938,35.5018,'Asia/Beirut','mwl','لبنان','Lebanon'],
    ['damascus','دمشق','Damascus',33.5138,36.2765,'Asia/Damascus','mwl','سوريا','Syria'],
    ['baghdad','بغداد','Baghdad',33.3152,44.3661,'Asia/Baghdad','karachi','العراق','Iraq'],
    ['khartoum','الخرطوم','Khartoum',15.5007,32.5599,'Africa/Khartoum','egyptian','السودان','Sudan'],
    ['casablanca','الدار البيضاء','Casablanca',33.5731,-7.5898,'Africa/Casablanca','mwl','المغرب','Morocco'],
    ['tunis','تونس','Tunis',36.8065,10.1815,'Africa/Tunis','mwl','تونس','Tunisia'],
    ['algiers','الجزائر','Algiers',36.7538,3.0588,'Africa/Algiers','mwl','الجزائر','Algeria'],
    ['istanbul','إسطنبول','Istanbul',41.0082,28.9784,'Europe/Istanbul','diyanet','تركيا','Türkiye'],
    ['london','لندن','London',51.5074,-0.1278,'Europe/London','mwl','بريطانيا','United Kingdom'],
    ['paris','باريس','Paris',48.8566,2.3522,'Europe/Paris','mwl','فرنسا','France'],
    ['berlin','برلين','Berlin',52.5200,13.4050,'Europe/Berlin','mwl','ألمانيا','Germany'],
    ['newyork','نيويورك','New York',40.7128,-74.0060,'America/New_York','isna','الولايات المتحدة','United States'],
    ['toronto','تورونتو','Toronto',43.6532,-79.3832,'America/Toronto','isna','كندا','Canada'],
    ['sydney','سيدني','Sydney',-33.8688,151.2093,'Australia/Sydney','mwl','أستراليا','Australia']
  ].map(function (c) {
    return { id: c[0], nameAr: c[1], nameEn: c[2], lat: c[3], lon: c[4], tz: c[5], method: c[6], countryAr: c[7], countryEn: c[8] };
  });

  var PRAYERS = [
    { id: 'fajr', ar: 'الفجر', en: 'Fajr' },
    { id: 'sunrise', ar: 'الشروق', en: 'Sunrise' },
    { id: 'dhuhr', ar: 'الظهر', en: 'Dhuhr' },
    { id: 'asr', ar: 'العصر', en: 'Asr' },
    { id: 'maghrib', ar: 'المغرب', en: 'Maghrib' },
    { id: 'isha', ar: 'العشاء', en: 'Isha' }
  ];

  function julianDay(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100);
    var B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  /* Sun declination (degrees) and equation of time (hours) for a Julian day. */
  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = (357.529 + 0.98560028 * D) * DEG;
    var q = 280.459 + 0.98564736 * D;
    var L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * DEG;
    var e = (23.439 - 0.00000036 * D) * DEG;
    var RA = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / DEG / 15;
    var decl = Math.asin(Math.sin(e) * Math.sin(L)) / DEG;
    var eqt = q / 15 - RA;
    eqt = ((eqt + 12) % 24 + 24) % 24 - 12;
    return { decl: decl, eqt: eqt };
  }

  /* Hour angle (hours) at which the sun sits `alt` degrees above the horizon. */
  function hourAngle(alt, lat, decl) {
    var cosH = (Math.sin(alt * DEG) - Math.sin(lat * DEG) * Math.sin(decl * DEG)) /
               (Math.cos(lat * DEG) * Math.cos(decl * DEG));
    if (cosH > 1 || cosH < -1) return null;
    return Math.acos(cosH) / DEG / 15;
  }

  /* Asr altitude: shadow length = shadowFactor x object height + noon shadow. */
  function asrAltitude(lat, decl, shadowFactor) {
    var noonShadow = Math.abs(lat - decl);
    return Math.atan(1 / (shadowFactor + Math.tan(noonShadow * DEG))) / DEG;
  }

  /**
   * computeTimes({ date: Date, lat, lon, tz, method, asr })
   * Returns { fajr, sunrise, dhuhr, asr, maghrib, isha } as real Date instants
   * plus `null` for a prayer that does not occur that day (polar latitudes).
   */
  function computeTimes(opts) {
    var date = opts.date || new Date();
    var lat = opts.lat, lon = opts.lon;
    var tz = opts.tz || 'UTC';
    var method = METHODS[opts.method] || METHODS.mwl;
    var shadowFactor = opts.asr === 'hanafi' ? 2 : 1;

    /* The calendar day in the city's own timezone, not the viewer's. */
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(date);
    var y = 0, m = 0, d = 0;
    parts.forEach(function (p) {
      if (p.type === 'year') y = +p.value;
      if (p.type === 'month') m = +p.value;
      if (p.type === 'day') d = +p.value;
    });

    var jd = julianDay(y, m, d);
    var sun = sunPosition(jd);
    var noonUTC = 12 - lon / 15 - sun.eqt;

    var out = { date: { y: y, m: m, d: d }, method: method.id, asr: opts.asr || 'shafi', times: {} };
    var midnightUTC = Date.UTC(y, m - 1, d, 0, 0, 0);

    function toDate(hoursUTC) {
      if (hoursUTC === null || isNaN(hoursUTC)) return null;
      return new Date(midnightUTC + hoursUTC * 3600 * 1000);
    }

    var fajrH = hourAngle(-method.fajr, lat, sun.decl);
    var riseH = hourAngle(-0.833, lat, sun.decl);
    var asrH = hourAngle(asrAltitude(lat, sun.decl, shadowFactor), lat, sun.decl);

    /* `offsets` carries a method's own temkin adjustment, in minutes. */
    var off = method.offsets || {};
    var adjust = function (hours, key) { return hours === null ? null : hours + (off[key] || 0) / 60; };

    out.times.fajr = toDate(adjust(fajrH === null ? null : noonUTC - fajrH, 'fajr'));
    out.times.sunrise = toDate(adjust(riseH === null ? null : noonUTC - riseH, 'sunrise'));
    out.times.dhuhr = toDate(adjust(noonUTC + 1 / 60, 'dhuhr')); /* one minute after true noon */
    out.times.asr = toDate(adjust(asrH === null ? null : noonUTC + asrH, 'asr'));
    out.times.maghrib = toDate(adjust(riseH === null ? null : noonUTC + riseH, 'maghrib'));
    if (method.ishaMinutes) {
      out.times.isha = out.times.maghrib ? new Date(out.times.maghrib.getTime() + method.ishaMinutes * 60000) : null;
    } else {
      var ishaH = hourAngle(-method.isha, lat, sun.decl);
      out.times.isha = toDate(adjust(ishaH === null ? null : noonUTC + ishaH, 'isha'));
    }
    return out;
  }

  /* "05:12" in the city's timezone, DST included. */
  function formatInZone(date, tz) {
    if (!date) return '—';
    return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
  }

  /* Minutes from `now` to `target`, rounded up. */
  function minutesUntil(target, now) {
    if (!target) return null;
    return Math.max(0, Math.ceil((target.getTime() - (now || new Date()).getTime()) / 60000));
  }

  /* The next prayer from now, looking into tomorrow after isha. */
  function nextPrayer(opts) {
    var now = opts.now || new Date();
    var today = computeTimes(opts);
    var list = PRAYERS.filter(function (p) { return p.id !== 'sunrise'; });
    for (var i = 0; i < list.length; i++) {
      var t = today.times[list[i].id];
      if (t && t.getTime() > now.getTime()) {
        return { prayer: list[i], at: t, today: today, tomorrow: false };
      }
    }
    var next = new Date(now.getTime() + 24 * 3600 * 1000);
    var tomorrow = computeTimes(Object.assign({}, opts, { date: next }));
    return { prayer: list[0], at: tomorrow.times.fajr, today: today, tomorrow: true, tomorrowTimes: tomorrow };
  }

  /* Great-circle bearing from a place to the Kaaba, in degrees from north. */
  function qibla(lat, lon) {
    var p1 = lat * DEG, p2 = KAABA.lat * DEG, dl = (KAABA.lon - lon) * DEG;
    var bearing = Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) / DEG;
    return (bearing + 360) % 360;
  }

  /* Hijri date through the browser's Umm al-Qura calendar, with an arithmetic
     fallback for engines that lack it. */
  function hijri(date, lang) {
    var d = date || new Date();
    try {
      return new Intl.DateTimeFormat(lang === 'en' ? 'en-u-ca-islamic-umalqura' : 'ar-SA-u-ca-islamic-umalqura', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(d);
    } catch (e) {
      var jd = Math.floor(d.getTime() / 86400000) + 2440588;
      var l = jd - 1948440 + 10632;
      var n = Math.floor((l - 1) / 10631);
      l = l - 10631 * n + 354;
      var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
      l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
      var month = Math.floor((24 * l) / 709);
      var day = l - Math.floor((709 * month) / 24);
      var year = 30 * n + j - 30;
      return day + '/' + month + '/' + year + ' هـ';
    }
  }

  return {
    METHODS: METHODS,
    CITIES: CITIES,
    PRAYERS: PRAYERS,
    computeTimes: computeTimes,
    formatInZone: formatInZone,
    minutesUntil: minutesUntil,
    nextPrayer: nextPrayer,
    qibla: qibla,
    hijri: hijri,
    julianDay: julianDay,
    sunPosition: sunPosition
  };
});
