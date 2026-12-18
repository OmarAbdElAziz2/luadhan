# اللؤذن — Al Luadhan

Arabic-first (RTL) site for a community Islamic center in Shibin El-Qanater, with an English switch, a real prayer-time engine, and a self-contained Express + Mongoose API.

**Live demo:** https://omarabdelaziz2.github.io/luadhan/

## What runs where

The live demo is a **static GitHub Pages deploy**. There is no server behind that URL: the content comes from `data/site.js`, and registrations, messages, donations and newsletter signups are kept in the visitor's browser (localStorage). The prayer times are not fetched from any service — they are computed on the device, so they work offline.

`server/` carries the real API. Point the front end at it by editing one constant in `js/config.js`:

```js
window.API_BASE = 'https://your-shared-service.example'; // empty = demo mode
window.API_SLUG = 'luadhan';
```

With `API_BASE` set, every form posts to `${API_BASE}/api/luadhan/...` and `GET /site` supplies the content.

## Pages

| File | Arabic | What it does |
| --- | --- | --- |
| `index.html` | الرئيسية | Hero with a live countdown to the next prayer, today's six times, mission, featured programmes, scholars, charity projects, visit details |
| `prayer.html` | مواقيت الصلاة | Calculated times for 31 cities, 10 calculation methods, both Asr madhabs, geolocation, qibla bearing, the whole month with Hijri dates |
| `programmes.html` | البرامج والفعاليات | Filterable programme list, detail modal, booking form |
| `classes.html` | الدروس والعلماء | Scholars, the weekly schedule, registration form |
| `charity.html` | الزكاة والتبرعات | Projects with progress, pledge form, zakat calculator |
| `contact.html` | تواصل معنا | Contact form, address and hours, FAQ |

## The prayer-time engine (`js/prayer.js`)

No API, no key, no table of numbers. For the chosen city and date it computes:

1. Julian day → the sun's declination and the equation of time.
2. Solar noon for that longitude: `12 − lon/15 − EqT/60` (UTC).
3. Hour angles for Fajr, sunrise, Asr (shadow ×1 or ×2) and Isha, from the method's sun-depression angles.
4. Local clock times through `Intl` with the city's IANA zone, so daylight saving is handled.

Methods included: Egyptian General Authority, Umm al-Qura, Muslim World League, ISNA, Karachi, Dubai, Kuwait, Qatar, Diyanet (with its own temkin offsets), MUIS Singapore.

**Accuracy check.** The engine was compared against published tables (Aladhan, which uses the same astronomical basis) for Cairo, Riyadh, London and Istanbul on 18 Dec 2026, across methods and both Asr madhabs: every time agreed within one minute, which is the rounding difference between the two implementations. No calculation can beat a local mosque's own temkin adjustments — the page says so and tells the reader to follow their mosque for the iqama.

## The API (`server/luadhan-router.js`)

One file. It defines its own models (prefixed `Luadhan*`) and connects lazily from `MONGODB_URI`, so the shared service can mount it without touching its own setup:

```js
const luadhan = require('./luadhan-router');
app.use('/api/luadhan', luadhan);
```

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/health` | service + database state |
| GET | `/site` | site settings, stats, programmes, scholars, classes, projects, zakat config |
| GET | `/programmes` `?category=&upcoming=1` | published programmes |
| GET | `/programmes/:slug` | one programme |
| GET | `/scholars`, `/classes`, `/projects` | content lists |
| POST | `/registrations` | `{ name, phone, email?, kind, slug, seats?, notes?, locale }` → `{ id, status, remaining }`; goes to `waitlist` when the circle is full |
| POST | `/messages` | `{ name, phone, email?, subject, body, locale }` |
| POST | `/donations` | `{ amount, projectSlug?, frequency?, name?, phone?, anonymous?, note? }` → records a **pledge**; money never moves through this API |
| POST | `/subscribers` | `{ email, locale }` (upsert) |
| GET/PATCH | `/registrations`, `/messages`, `/donations`, `/subscribers`, `/admin/summary` | staff only, header `x-admin-token: $LUADHAN_ADMIN_TOKEN` |

A donation only moves a project's `raised` total when staff mark it `received` (`PATCH /donations/:id`), so the progress bars cannot be inflated by pledges.

### Models

`LuadhanMessage`, `LuadhanRegistration`, `LuadhanDonation`, `LuadhanSubscriber`, `LuadhanProgramme`, `LuadhanScholar`, `LuadhanClass`, `LuadhanProject`. Bilingual fields are `{ ar, en }` objects.

### Environment

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | required by the router (also accepts `MONGO_URL`) |
| `LUADHAN_ADMIN_TOKEN` | enables the staff endpoints; without it they return 503 |
| `PORT` | local dev only (default 4050) |

### Run it locally

```bash
npm install
MONGODB_URI=mongodb://127.0.0.1:27017/luadhan node server/seed.js
MONGODB_URI=mongodb://127.0.0.1:27017/luadhan npm start
# site:  http://localhost:4050/
# api:   http://localhost:4050/api/luadhan/health
```

## Build and deploy

The pages are generated so the header, footer and modal stay identical across all six:

```bash
python3 build.py     # writes the six .html files from build.py + pages.py
```

Static files only — no build step, no framework, no runtime dependency. Deploy is a push of the repository root to GitHub Pages.

## Notes for the owner

- **Placeholders to replace:** phone `+20 100 000 0000`, email `info@luadhan.org`, the four social links (currently `#`), and the two photos-free geometric panels if real photography is added.
- **Iqama times** on the prayer page are computed as adhan + 15 minutes (Fajr) or + 10 minutes (the rest). Change `iqamaOffset()` in `js/app.js` to the center's real practice.
- **Zakat nisab** defaults to 5,950 EGP (gold) with a 420 EGP silver option; both are editable in the calculator and should be checked against the day's gold price.
- **Payments are not connected.** The donation form records a pledge and says so plainly; no card data is collected anywhere.

## Files

```
index.html prayer.html programmes.html classes.html charity.html contact.html
build.py pages.py            # the generator that writes the six pages
css/site.css css/fonts.css   # design system + self-hosted fonts
js/config.js                 # API_BASE switch
js/i18n.js                   # Arabic/English layer (data-en attributes)
js/prayer.js                 # astronomical prayer-time engine
js/api.js                    # data layer: localStorage demo or real API
js/motion.js                 # scroll reveals, header state, 3D star tilt
js/app.js                    # page behaviour, forms, modal, zakat, month table
data/site.js                 # bilingual content (seed for both demo and API)
server/luadhan-router.js     # the mountable API
server/app.js server/index.js server/seed.js
fonts/                       # Amiri, IBM Plex Sans Arabic, Cormorant Garamond (woff2)
```

Designed and built by Omar Abdelaziz.
