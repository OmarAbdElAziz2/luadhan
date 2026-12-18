/* ==========================================================================
   Data layer. One interface, two back ends:

     window.API_BASE = ''          -> seeded content + localStorage
     window.API_BASE = 'https://…' -> `${API_BASE}/api/luadhan/…`

   The Express router in server/ implements exactly this contract, so the
   site switches from demo to live by editing js/config.js only.
   ========================================================================== */
(function () {
  'use strict';

  var BASE = (typeof window.API_BASE === 'string' ? window.API_BASE : '').replace(/\/$/, '');
  var PREFIX = '/api/' + (window.API_SLUG || 'luadhan');
  var DB_KEY = 'luadhan:db:v1';
  var data = window.LUADHAN_DATA || {};

  function readDb() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* corrupt or blocked: start clean */ }
    return { registrations: [], messages: [], donations: [], subscribers: [] };
  }

  function writeDb(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { /* full or blocked */ }
    return db;
  }

  function id() {
    return 'lcl-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function local(payload) {
    var db = readDb();
    return Object.assign({ id: id(), createdAt: new Date().toISOString(), status: 'received', demo: true }, payload);
  }

  function request(path, options) {
    var opts = options || {};
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 12000);
    return fetch(BASE + PREFIX + path, {
      method: opts.method || 'GET',
      headers: Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: controller.signal
    }).then(function (res) {
      clearTimeout(timer);
      return res.json().catch(function () { return {}; }).then(function (body) {
        if (!res.ok) throw new Error(body.error || ('HTTP ' + res.status));
        return body;
      });
    }).catch(function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  function content() {
    if (!BASE) {
      return Promise.resolve({
        site: data.site,
        stats: data.stats,
        programmes: data.programmes,
        scholars: data.scholars,
        classes: data.classes,
        projects: data.projects,
        zakat: data.zakat,
        source: 'seed'
      });
    }
    return request('/site').then(function (body) {
      return Object.assign({ source: 'api' }, body);
    });
  }

  /* Every write resolves with the stored record. In demo mode it is also kept
     in localStorage so the admin view of the same browser can show it. */
  function submit(kind, payload) {
    if (!BASE) {
      var db = readDb();
      var rec = local(Object.assign({ kind: kind }, payload));
      db[kind].unshift(rec);
      writeDb(db);
      return new Promise(function (resolve) { setTimeout(function () { resolve(rec); }, 420); });
    }
    return request('/' + kind, { method: 'POST', body: payload });
  }

  window.LuadhanApi = {
    base: BASE,
    content: content,
    register: function (payload) { return submit('registrations', payload); },
    message: function (payload) { return submit('messages', payload); },
    donate: function (payload) { return submit('donations', payload); },
    subscribe: function (payload) { return submit('subscribers', payload); },
    local: readDb,
    isLive: !!BASE
  };
})();
