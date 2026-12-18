#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Assemble the static pages of the Luadhan site from shared chrome + bodies."""
import os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
BASE_URL = "https://omarabdelaziz2.github.io/luadhan/"

# --------------------------------------------------------------------------- icons
I = {
    "phone": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/></svg>',
    "pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    "mail": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    "clock": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    "users": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5M18 20c0-2.2-.8-4.2-2-5.6"/></svg>',
    "book": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5"/></svg>',
    "heart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 20s-7-4.4-7-9.3A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.7C19 15.6 12 20 12 20z"/></svg>',
    "mosque": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 21V12c0-3.3 3.6-5.4 8-9 4.4 3.6 8 5.7 8 9v9"/><path d="M9 21v-5a3 3 0 0 1 6 0v5M2 21h20"/></svg>',
    "arrow": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    "play": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    "close": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    "check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    "target": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1"/></svg>',
    "needle": '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 10 L57 50 L50 90 L43 50 Z" opacity=".92"/><circle cx="50" cy="50" r="5" fill="#C9A227"/></svg>',
    "khatim": '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="17" y="17" width="66" height="66" rx="7"/><rect x="17" y="17" width="66" height="66" rx="7" transform="rotate(45 50 50)"/></svg>',
    "star8": '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M50 3l11 33 33 14-33 14-11 33-11-33-33-14 33-14z"/><path d="M50 15l7.6 22.4L80 45l-22.4 7.6L50 75l-7.6-22.4L20 45l22.4-7.6z" stroke-opacity=".55"/><circle cx="50" cy="50" r="6"/></svg>',
    "star8fill": '<svg viewBox="0 0 100 100"><path d="M50 2l11.5 34.5L96 48l-34.5 11.5L50 94 38.5 59.5 4 48l34.5-11.5z" fill="currentColor" opacity=".95"/><circle cx="50" cy="48" r="7" fill="#0A3527"/></svg>',
    "lantern": '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M50 6v10M34 26h32M38 26v44M62 26v44M34 70h32M44 82h12M50 70v12"/><path d="M40 40h20l-3 14H43z" fill="currentColor" fill-opacity=".18"/></svg>',
    "x": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-6.1L4.7 21H1.5l7.5-8.6L1 3h6.6l4.5 5.6zm-1.1 16h1.8L7.7 4.8H5.8z"/></svg>',
    "facebook": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.4h2.6l.4-3h-3V8.7c0-.9.3-1.5 1.6-1.5h1.5V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21z"/></svg>',
    "instagram": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    "youtube": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12z"/></svg>',
    "whatsapp": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.5-5.8c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.4-.3h-.5a1.6 1.6 0 0 0-1.1.5 4.3 4.3 0 0 0-1.4 3.2 7.6 7.6 0 0 0 1.6 4 8.9 8.9 0 0 0 3.4 3 4 4 0 0 0 2.5.5 3.6 3.6 0 0 0 2.4-1.7 3 3 0 0 0 .2-1.7c-.1-.1-.2-.2-.4-.3z"/></svg>',
}

# --------------------------------------------------------------------------- chrome
def head(slug, title_ar, title_en, desc_ar, desc_en, extra=""):
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title_ar}</title>
<meta name="description" content="{desc_ar}">
<meta name="theme-color" content="#0A3527">
<script>document.documentElement.className+=" js";</script>
<link rel="canonical" href="{BASE_URL}{slug}">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preload" href="fonts/amiri-700-arabic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/ibm-plex-sans-arabic-400-arabic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="css/site.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="اللؤذن">
<meta property="og:title" content="{title_ar}">
<meta property="og:description" content="{desc_ar}">
<meta property="og:url" content="{BASE_URL}{slug}">
<meta property="og:image" content="{BASE_URL}img/og.png">
<meta property="og:locale" content="ar_EG">
<meta property="og:locale:alternate" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{BASE_URL}img/og.png">
{extra}
</head>
<body data-page="{slug.split('.')[0].replace('-', '')}" data-title-ar="{title_ar}" data-title-en="{title_en}">
<a class="skip" href="#main" data-en="Skip to content">تخطَّ إلى المحتوى</a>
"""

def header(active):
    nav = [
        ("index.html", "الرئيسية", "Home"),
        ("prayer.html", "مواقيت الصلاة", "Prayer times"),
        ("programmes.html", "البرامج والفعاليات", "Programmes"),
        ("classes.html", "الدروس والعلماء", "Classes"),
        ("charity.html", "الزكاة والتبرعات", "Charity"),
        ("contact.html", "تواصل معنا", "Contact"),
    ]
    parts = []
    for href, ar, en in nav:
        cur = ' aria-current="page"' if href == active else ''
        parts.append('<a href="%s" data-en="%s"%s>%s</a>' % (href, en, cur, ar))
    items = "".join(parts)
    drawer_items = "".join('<a href="%s" data-en="%s">%s</a>' % (h, e, a) for h, a, e in nav)
    return f"""
<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
  <clipPath id="archClip" clipPathUnits="objectBoundingBox">
    <path d="M0.5,0 C0.63,0.05 0.75,0.13 0.84,0.26 C0.92,0.38 0.96,0.52 0.96,0.68 L0.96,1 L0.04,1 L0.04,0.68 C0.04,0.52 0.08,0.38 0.16,0.26 C0.25,0.13 0.37,0.05 0.5,0 Z"/>
  </clipPath>
</defs></svg>
<div class="topbar">
  <div class="container topbar__in">
    <div class="topbar__meta">
      <span class="topbar__item">{I['phone']}<a href="tel:+201000000000" dir="ltr">+20 100 000 0000</a></span>
      <span class="topbar__item">{I['pin']}<span data-en="El-Gomhoreya St, Shibin El-Qanater">شارع الجمهورية، شبين القناطر</span></span>
      <span class="topbar__item">{I['clock']}<span data-en="Open daily, Fajr to Isha">يوميًا من الفجر إلى العشاء</span></span>
    </div>
    <div class="topbar__social">
      <a href="#" aria-label="X" data-en-aria="X">{I['x']}</a>
      <a href="#" aria-label="فيسبوك" data-en-aria="Facebook">{I['facebook']}</a>
      <a href="#" aria-label="إنستجرام" data-en-aria="Instagram">{I['instagram']}</a>
      <a href="#" aria-label="يوتيوب" data-en-aria="YouTube">{I['youtube']}</a>
    </div>
  </div>
</div>

<header class="header">
  <div class="container header__in">
    <a class="brand" href="index.html" aria-label="اللؤذن" data-en-aria="Al Luadhan">
      <svg class="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8CE84"/><stop offset=".55" stop-color="#D2AC46"/><stop offset="1" stop-color="#A87C22"/></linearGradient></defs>
        <rect width="64" height="64" rx="15" fill="url(#bm)"/>
        <path d="M17 51V30.5c0-6.4 5.2-11.4 11.6-15.1a7.4 7.4 0 0 1 6.8 0C41.8 19.1 47 24.1 47 30.5V51z" fill="#0A3527"/>
        <path d="M32 24.2c1.9 2.4 3 5 3 7.7 0 3.1-1.4 5.3-3 6.9-1.6-1.6-3-3.8-3-6.9 0-2.7 1.1-5.3 3-7.7z" fill="url(#bm)"/>
        <rect x="13" y="51" width="38" height="3.4" rx="1.7" fill="#0A3527"/>
        <circle cx="32" cy="45.6" r="2.2" fill="url(#bm)"/>
      </svg>
      <span class="brand__text">
        <span class="brand__ar">اللؤذن</span>
        <span class="brand__en">Al Luadhan</span>
      </span>
    </a>

    <nav class="nav" aria-label="التنقل الرئيسي" data-en-aria="Main navigation">{items}</nav>

    <div class="header__actions">
      <div class="lang" role="group" aria-label="اللغة" data-en-aria="Language">
        <button type="button" data-lang="ar" aria-pressed="true">ع</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <a class="btn btn--sm" href="prayer.html">{I['clock']}<span data-en="Prayer times">مواقيت الصلاة</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="القائمة" data-en-aria="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="drawer" id="drawer">
  <div class="drawer__panel">
    <div class="drawer__head">
      <span class="brand__ar" style="color:#F7F3E7">اللؤذن</span>
      <button class="modal__close" type="button" data-close-modal aria-label="إغلاق" data-en-aria="Close" style="position:static">{I['close']}</button>
    </div>
    {drawer_items}
    <a class="btn" href="prayer.html" style="margin-top:16px;justify-content:center">{I['clock']}<span data-en="Prayer times">مواقيت الصلاة</span></a>
  </div>
</div>
"""

def footer():
    return f"""
<footer class="footer">
  <div class="pattern-bg" style="opacity:.35"></div>
  <div class="container">
    <div class="footer__grid">
      <div>
        <div class="brand" style="margin-bottom:14px">
          <svg class="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
            <defs><linearGradient id="fm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8CE84"/><stop offset=".55" stop-color="#D2AC46"/><stop offset="1" stop-color="#A87C22"/></linearGradient></defs>
            <rect width="64" height="64" rx="15" fill="url(#fm)"/>
            <path d="M17 51V30.5c0-6.4 5.2-11.4 11.6-15.1a7.4 7.4 0 0 1 6.8 0C41.8 19.1 47 24.1 47 30.5V51z" fill="#0A3527"/>
            <path d="M32 24.2c1.9 2.4 3 5 3 7.7 0 3.1-1.4 5.3-3 6.9-1.6-1.6-3-3.8-3-6.9 0-2.7 1.1-5.3 3-7.7z" fill="url(#fm)"/>
          </svg>
          <span class="brand__text"><span class="brand__ar">اللؤذن</span><span class="brand__en">Al Luadhan</span></span>
        </div>
        <p data-en="A community Islamic center in Shibin El-Qanater: prayer, knowledge, family and service, open to everyone.">مركز إسلامي مجتمعي في شبين القناطر: صلاة وعلم وأسرة وخدمة، وأبوابه مفتوحة للجميع.</p>
        <div class="footer__social">
          <a href="#" aria-label="X" data-en-aria="X">{I['x']}</a>
          <a href="#" aria-label="فيسبوك" data-en-aria="Facebook">{I['facebook']}</a>
          <a href="#" aria-label="إنستجرام" data-en-aria="Instagram">{I['instagram']}</a>
          <a href="#" aria-label="يوتيوب" data-en-aria="YouTube">{I['youtube']}</a>
        </div>
      </div>
      <div>
        <h4 data-en="The center">المركز</h4>
        <ul>
          <li><a href="index.html" data-en="Home">الرئيسية</a></li>
          <li><a href="classes.html" data-en="Classes and scholars">الدروس والعلماء</a></li>
          <li><a href="charity.html" data-en="Zakat and charity">الزكاة والتبرعات</a></li>
          <li><a href="contact.html" data-en="Contact us">تواصل معنا</a></li>
        </ul>
      </div>
      <div>
        <h4 data-en="Programmes">البرامج</h4>
        <ul>
          <li><a href="programmes.html" data-en="Qur’an circles">حلقات القرآن</a></li>
          <li><a href="programmes.html" data-en="Weekly majlis">مجلس العلم</a></li>
          <li><a href="programmes.html" data-en="Family forum">ملتقى الأسرة</a></li>
          <li><a href="programmes.html" data-en="Youth trips">رحلات الشباب</a></li>
        </ul>
      </div>
      <div>
        <h4 data-en="Stay in touch">ابقَ على تواصل</h4>
        <p style="margin-bottom:10px" data-en="A short newsletter: prayer-time changes, new courses, and the center’s news. No more than once a month.">نشرة قصيرة: تغيّر المواقيت، والدورات الجديدة، وأخبار المركز. مرة في الشهر لا أكثر.</p>
        <form class="newsletter" data-newsletter>
          <input type="email" required placeholder="بريدك الإلكتروني" data-en-placeholder="Your email" aria-label="البريد الإلكتروني" data-en-aria="Email address">
          <button type="submit" data-en="Join">اشترك</button>
        </form>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span id="year">2026</span> <span data-en="Al Luadhan Islamic Center. All rights reserved.">مركز اللؤذن الإسلامي. جميع الحقوق محفوظة.</span></span>
      <span data-en="Designed and built by Omar Abdelaziz">تصميم وتطوير: <a href="https://omarabdelaziz2.github.io/" style="color:#E8CE84">عمر عبد العزيز</a></span>
    </div>
  </div>
</footer>

<div class="toast" role="status" aria-live="polite"></div>

<script src="js/config.js"></script>
<script src="data/site.js"></script>
<script src="js/i18n.js"></script>
<script src="js/prayer.js"></script>
<script src="js/api.js"></script>
<script src="js/motion.js"></script>
<script src="js/app.js"></script>
<script src="js/hero-loop.js" defer></script>
</body>
</html>
"""

def programme_modal():
    return f"""
<div class="modal" id="programme-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="pm-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-close-modal aria-label="إغلاق" data-en-aria="Close">{I['close']}</button>
    <span class="eyebrow" data-en="Booking">التسجيل</span>
    <h3 class="h3" id="pm-title" style="margin-top:10px">—</h3>
    <p class="modal__meta" id="pm-meta">—</p>
    <p id="pm-desc" style="color:var(--muted);font-size:.94rem;margin-bottom:20px"></p>
    <form id="registration-form" novalidate>
      <input type="hidden" name="slug" id="pm-slug" value="">
      <input type="hidden" name="kind" id="pm-kind" value="programme">
      <div class="form-grid">
        <div class="field field--full">
          <label for="r-name" data-en="Full name">الاسم الكامل</label>
          <input id="r-name" name="name" required autocomplete="name" placeholder="مثال: أحمد محمود" data-en-placeholder="e.g. Ahmed Mahmoud">
        </div>
        <div class="field">
          <label for="r-phone" data-en="Mobile">رقم الموبايل</label>
          <input id="r-phone" name="phone" required inputmode="tel" autocomplete="tel" dir="ltr" placeholder="+20 1XX XXX XXXX">
        </div>
        <div class="field">
          <label for="r-email" data-en="Email (optional)">البريد الإلكتروني (اختياري)</label>
          <input id="r-email" name="email" type="email" autocomplete="email" dir="ltr" placeholder="name@example.com">
        </div>
        <div class="field">
          <label for="r-seats" data-en="Seats">عدد المقاعد</label>
          <input id="r-seats" name="seats" type="number" min="1" max="10" value="1">
        </div>
        <div class="field">
          <label for="r-notes" data-en="Notes (optional)">ملاحظات (اختياري)</label>
          <input id="r-notes" name="notes" placeholder="سنّ الطالب، مستوى الحفظ…" data-en-placeholder="Student age, memorisation level…">
        </div>
      </div>
      <p class="form-note" style="margin-top:14px" data-en="We use the number only to confirm your seat. Nothing is charged on this site.">نستخدم الرقم لتأكيد المقعد فقط. لا يتم تحصيل أي مبلغ من الموقع.</p>
      <div style="display:flex;align-items:center;gap:14px;margin-top:18px;flex-wrap:wrap">
        <button class="btn" type="submit" data-en="Send booking request">أرسل طلب التسجيل</button>
        <span class="form-status" role="status" aria-live="polite"></span>
      </div>
    </form>
  </div>
</div>
"""

def write(slug, html):
    path = os.path.join(ROOT, slug)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", slug, len(html), "bytes")

if __name__ == "__main__":
    import pages
    for slug, (title_ar, title_en, desc_ar, desc_en, body, extra) in pages.PAGES.items():
        html = head(slug, title_ar, title_en, desc_ar, desc_en, extra) + header(slug) + body + footer()
        write(slug, html)
