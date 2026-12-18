# -*- coding: utf-8 -*-
"""Page bodies for the Luadhan site."""
from build import I, programme_modal

HOME = f"""
<main id="main">
  <section class="hero">
    <div class="pattern-bg"></div>
    <div class="container hero__grid">
      <div>
        <span class="eyebrow eyebrow--solo hero__eyebrow" data-en="Al Luadhan center — Shibin El-Qanater">مركز اللؤذن — شبين القناطر</span>
        <h1 data-en-html="Where your day begins <em>with the adhan</em>">حيث يبدأ يومك <em>بالأذان</em></h1>
        <p class="hero__sub" data-en="A community Islamic center on El-Gomhoreya Street: prayer times calculated for your city, Qur’an circles, lessons with scholars, programmes for families and youth, and a door that stays open.">مركز إسلامي مجتمعي على شارع الجمهورية: مواقيت محسوبة لمدينتك، وحلقات قرآن، ودروس مع العلماء، وبرامج للأسرة والشباب، وبابٌ لا يُغلق.</p>
        <div class="hero__cta">
          <a class="btn" href="prayer.html">{I['clock']}<span data-en="Today’s prayer times">مواقيت الصلاة اليوم</span></a>
          <a class="btn btn--light" href="programmes.html"><span data-en="Explore the programmes">استكشف البرامج</span>{I['arrow']}</a>
        </div>
        <div class="hero__facts" data-stats></div>
      </div>

      <div class="hero__visual">
        <div class="arch">
          <div class="arch__inner">
            <picture class="arch__photo">
              <source type="image/webp" srcset="img/hero-hall-700.webp 700w, img/hero-hall-1100.webp 1100w, img/hero-hall-1600.webp 1600w" sizes="(max-width: 620px) 86vw, 380px">
              <img src="img/hero-hall-800.jpg" alt="قاعة الصلاة في مسجد بأقواس ونقوش إسلامية" data-en-alt="The prayer hall of a mosque, with arches and Islamic patterns" width="800" height="1000" fetchpriority="high" decoding="async">
            </picture>
            <div class="arch__stage" aria-hidden="true">
              <picture>
                <source media="(max-width: 820px)" srcset="media/hero-loop-m.webp" type="image/webp">
                <source media="(max-width: 820px)" srcset="media/hero-loop-m.jpg">
                <source srcset="media/hero-loop-d.webp" type="image/webp">
                <img class="arch__poster" src="media/hero-loop-d.jpg" alt="" width="660" height="748" decoding="async">
              </picture>
            </div>
            <div class="countdown">
              <span class="countdown__label" data-en="Next prayer">الصلاة القادمة</span>
              <span class="countdown__value" data-next-countdown>--:--:--</span>
              <span class="countdown__name"><span data-next-name>—</span> · <span data-next-at>—</span></span>
              <span class="countdown__bar"><i></i></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="prayers">
    <div class="container">
      <div class="prayers__card reveal">
        <div class="prayers__head">
          <div class="prayers__city">{I['pin']}<span data-prayer-city>القاهرة</span>
            <span class="prayers__date" data-prayer-date></span>
          </div>
          <div style="display:flex;align-items:center;gap:14px">
            <a class="link-arrow" href="prayer.html"><span data-en="Full timetable">الجدول الكامل</span>{I['arrow']}</a>
          </div>
        </div>
        <div class="prayers__grid" data-prayer-strip></div>
      </div>
    </div>
  </section>

  <section class="section" id="about">
    <div class="container split">
      <div>
        <span class="eyebrow" data-en="Welcome">أهلًا بك في المركز</span>
        <h2 class="h2" style="margin:14px 0 16px" data-en="A house for the community, not only for prayer">بيتٌ للمجتمع، لا للصلاة وحدها</h2>
        <p class="lede" data-en="Since 1998 the center has stood on El-Gomhoreya Street: it opens five times a day, teaches children to read the Qur’an, marries, feeds, reconciles and gathers people on what is good.">منذ ١٩٩٨ والمركز يقف على شارع الجمهورية: يفتح أبوابه خمس مرات في اليوم، ويُعلّم الصغار كتاب الله، ويُزوّج، ويُطعم، ويُصلح بين الناس، ويجمعهم على الخير.</p>
        <ul class="about__list">
          <li>{I['mosque']}<div><b data-en="Five prayers, on time">خمس صلوات في وقتها</b><span data-en="Adhan, iqama and a clean, cool hall — every day of the year.">أذان وإقامة وقاعة نظيفة باردة، كل يوم في السنة.</span></div></li>
          <li>{I['users']}<div><b data-en="Circles for every age">حلقات لكل الأعمار</b><span data-en="From six-year-olds to grandparents, one teacher for every ten students.">من ست سنوات إلى الأجداد، ومدرّس لكل عشرة طلاب.</span></div></li>
          <li>{I['heart']}<div><b data-en="A zakat committee that works all year">لجنة زكاة تعمل طول العام</b><span data-en="Monthly food baskets, school fees and medicine, distributed quietly.">سلال غذاء شهرية، ومصاريف دراسة، ودواء، تُوزّع بهدوء.</span></div></li>
        </ul>
        <div style="margin-top:28px"><a class="link-arrow" href="classes.html"><span data-en="Meet the scholars">تعرّف على العلماء</span>{I['arrow']}</a></div>
      </div>
      <div class="about__media reveal" data-delay="1">
        <div class="about__frame">
          <picture>
            <source type="image/webp" srcset="img/about-hall-460.webp 460w, img/about-hall-700.webp 700w, img/about-hall-1000.webp 1000w" sizes="(max-width: 820px) 90vw, 460px">
            <img src="img/about-hall-800.jpg" alt="ممر داخل المسجد بأعمدة وقناطر مزخرفة" data-en-alt="A hallway inside the mosque, with carved columns and arches" width="800" height="1000" loading="lazy" decoding="async">
          </picture>
        </div>
        <div class="about__badge">
          <b data-en="1998">١٩٩٨</b>
          <span data-en="The year the center opened its door">عام افتتاح المركز</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight" style="background:linear-gradient(180deg,rgba(201,162,39,.06),transparent)">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="Programmes and events">البرامج والفعاليات</span>
          <h2 class="h2" style="margin-top:14px" data-en="What is coming this month">ما ينتظرك هذا الشهر</h2>
          <p class="lede" data-en="Circles, lessons, courses and family gatherings. Booking takes a minute, and most of them are free.">حلقات ودروس ودورات ولقاءات للأسرة. التسجيل دقيقة واحدة، وأكثرها مجانًا.</p>
        </div>
        <a class="btn btn--ghost" href="programmes.html"><span data-en="All programmes">كل البرامج</span>{I['arrow']}</a>
      </div>
      <div class="grid grid--3" data-programmes-featured></div>
    </div>
  </section>

  <section class="verse">
    <div class="pattern-bg"></div>
    <div class="container reveal">
      <span class="divider" style="margin-bottom:22px">{I['star8']}</span>
      <q>إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا</q>
      <cite data-en="Surah An-Nisa — verse 103">سورة النساء — الآية ١٠٣</cite>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="Knowledge">العلم في المركز</span>
          <h2 class="h2" style="margin-top:14px" data-en="Scholars who teach, students who memorise">علماء يُعلّمون، وطلاب يحفظون</h2>
          <p class="lede" data-en="Four resident teachers, weekly circles, and a schedule you can plan your week around.">أربعة مدرّسين مقيمين، وحلقات أسبوعية، وجدول تستطيع ترتيب أسبوعك عليه.</p>
        </div>
        <a class="btn btn--ghost" href="classes.html"><span data-en="Classes and scholars">الدروس والعلماء</span>{I['arrow']}</a>
      </div>
      <div class="grid grid--4" data-scholars></div>
    </div>
  </section>

  <section class="section" style="background:linear-gradient(180deg,transparent,rgba(201,162,39,.07))">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="Zakat and giving">الزكاة والتبرعات</span>
          <h2 class="h2" style="margin-top:14px" data-en="A trace that stays">أثرٌ يبقى</h2>
          <p class="lede" data-en="Every pound is recorded by the zakat committee and reported at the end of the year. Choose a project and follow it.">كل جنيه يُسجّل عند لجنة الزكاة ويُعلن عنه في نهاية العام. اختر مشروعًا وتابعه.</p>
        </div>
        <a class="btn btn--ghost" href="charity.html"><span data-en="Give and calculate zakat">تبرّع واحسب زكاتك</span>{I['arrow']}</a>
      </div>
      <div class="grid grid--3" data-projects></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band reveal">
        <div class="pattern-bg"></div>
        <div style="position:relative">
          <span class="eyebrow" data-en="Visit us">زُرنا</span>
          <h2 class="h2" style="margin:14px 0 12px" data-en="The door is open from Fajr to Isha">الباب مفتوح من الفجر إلى العشاء</h2>
          <p class="lede" data-en="Come for a prayer, stay for a lesson, or just sit in the courtyard. If you are new to the city, start here.">تعال لصلاة، أو ابقَ لدرس، أو اجلس في الساحة فقط. وإن كنت جديدًا في المدينة، فابدأ من هنا.</p>
          <div class="hero__cta">
            <a class="btn" href="contact.html"><span data-en="Contact the center">تواصل مع المركز</span>{I['arrow']}</a>
            <a class="btn btn--ghost" href="https://maps.google.com/?q=Shibin+El-Qanater+Qalyubia" target="_blank" rel="noopener"><span data-en="Open in maps">افتح في الخرائط</span>{I['pin']}</a>
          </div>
        </div>
        <ul class="info-list">
          <li>{I['pin']}<div><b data-en="Address">العنوان</b><span data-en="El-Gomhoreya St, Shibin El-Qanater, Qalyubia">شارع الجمهورية، شبين القناطر، القليوبية</span></div></li>
          <li>{I['phone']}<div><b data-en="Phone">الهاتف</b><span dir="ltr">+20 100 000 0000</span></div></li>
          <li>{I['clock']}<div><b data-en="Open">مواعيد العمل</b><span data-en="Daily, from Fajr to Isha">يوميًا من الفجر إلى العشاء</span></div></li>
          <li>{I['mail']}<div><b data-en="Email">البريد</b><span dir="ltr">info@luadhan.org</span></div></li>
        </ul>
      </div>
    </div>
  </section>
  {programme_modal()}
</main>
"""

PRAYER = f"""
<main id="main">
  <section class="page-hero">
    <div class="pattern-bg"></div>
    <div class="container">
      <nav class="crumbs" aria-label="مسار التصفح" data-en-aria="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span>/</span><span data-en="Prayer times">مواقيت الصلاة</span></nav>
      <h1 data-en="Prayer times, calculated for your city">مواقيت الصلاة، محسوبة لمدينتك</h1>
      <p data-en="No copied table and no fixed numbers: the times below are computed from the sun’s position for the city you pick, with the calculation method you trust.">لا جدول منسوخ ولا أرقام ثابتة: المواقيت أدناه تُحسب من موضع الشمس للمدينة التي تختارها، وبطريقة الحساب التي تثق بها.</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container prayer-panel">
      <aside class="controls reveal">
        <div class="next-card">
          <span class="label" data-en="Next prayer">الصلاة القادمة</span>
          <span class="big" data-next-name>—</span>
          <span class="sub"><span data-next-at>—</span> · <span data-prayer-city>القاهرة</span></span>
          <span class="countdown__value" style="font-size:1.4rem;margin-top:6px" data-next-countdown>--:--:--</span>
        </div>

        <div class="field">
          <label for="city-select" data-en="City">المدينة</label>
          <select id="city-select"></select>
        </div>
        <div class="field">
          <label for="method-select" data-en="Calculation method">طريقة الحساب</label>
          <select id="method-select"></select>
          <span class="hint" data-en="Each authority uses different sun angles for Fajr and Isha.">كل جهة تستخدم زوايا مختلفة للفجر والعشاء.</span>
        </div>
        <div class="field">
          <label for="asr-select" data-en="Asr madhab">مذهب العصر</label>
          <select id="asr-select">
            <option value="shafi" data-en="Shafi’i, Maliki, Hanbali (shadow x1)">الشافعي والمالكي والحنبلي (الظل × ١)</option>
            <option value="hanafi" data-en="Hanafi (shadow x2)">الحنفي (الظل × ٢)</option>
          </select>
        </div>
        <button class="btn btn--ghost" type="button" data-use-location>{I['pin']}<span data-en="Use my location">استخدم موقعي</span></button>
        <p class="form-note" data-en="Your location is used in the browser only. Nothing is sent anywhere.">موقعك يُستخدم داخل المتصفح فقط، ولا يُرسل إلى أي مكان.</p>
      </aside>

      <div>
        <div class="times-list reveal" data-times-list></div>
        <p class="form-note" style="margin-top:14px" data-times-note></p>

        <div class="qibla reveal" style="margin-top:26px">
          <div class="compass" aria-hidden="true">
            <span class="compass__n">ش</span>
            <div class="compass__needle">{I['needle']}</div>
          </div>
          <div>
            <span class="eyebrow eyebrow--solo" data-en="Qibla">اتجاه القبلة</span>
            <p style="margin-top:6px"><b data-qibla-deg>—</b> <span data-en="from north" style="color:var(--muted)">من الشمال</span></p>
            <p class="form-note" data-qibla-note></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:var(--cream-2);border-block:1px solid var(--line)">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="This month">هذا الشهر</span>
          <h2 class="h2" style="margin-top:14px" data-month-title>—</h2>
          <p class="lede" data-en="The whole month for the city you chose, with the Hijri date beside each day. Scroll the table sideways on a phone.">الشهر كامل للمدينة التي اخترتها، ومع كل يوم تاريخه الهجري. حرّك الجدول جانبيًا على الهاتف.</p>
        </div>
      </div>
      <div class="month-table">
        <table>
          <thead>
            <tr>
              <th data-en="Day">اليوم</th>
              <th data-en="Fajr">الفجر</th>
              <th data-en="Sunrise">الشروق</th>
              <th data-en="Dhuhr">الظهر</th>
              <th data-en="Asr">العصر</th>
              <th data-en="Maghrib">المغرب</th>
              <th data-en="Isha">العشاء</th>
            </tr>
          </thead>
          <tbody data-month-body></tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid--3">
        <div class="card reveal">
          <div class="card__icon">{I['star8']}</div>
          <h3 data-en="How the times are worked out">كيف تُحسب المواقيت</h3>
          <p data-en="From the sun’s declination and the equation of time for that date, then the hour angle that puts the sun at the method’s angle below the horizon. Dhuhr is solar noon plus one minute.">من ميل الشمس ومعادلة الزمن لذلك التاريخ، ثم زاوية الساعة التي تضع الشمس عند زاوية الطريقة تحت الأفق. والظهر هو الزوال الشمسي بزيادة دقيقة.</p>
        </div>
        <div class="card reveal" data-delay="1">
          <div class="card__icon">{I['clock']}</div>
          <h3 data-en="Why it may differ from your mosque">لماذا تختلف عن مسجدك</h3>
          <p data-en="Most mosques add a minute or two of caution (temkin) and follow their own authority. Expect a minute or two of difference; follow your mosque for the iqama.">معظم المساجد تضيف دقيقة أو دقيقتين احتياطًا وتتبع جهة إفتاء محلية. توقّع فرق دقيقة أو دقيقتين، واتبع مسجدك في الإقامة.</p>
        </div>
        <div class="card reveal" data-delay="2">
          <div class="card__icon">{I['target']}</div>
          <h3 data-en="A calculation that works offline">حساب يعمل بلا إنترنت</h3>
          <p data-en="Nothing here calls an external prayer API. The page computes every time on your device, so it keeps working with no connection.">لا يوجد هنا أي اتصال بخدمة مواقيت خارجية. الصفحة تحسب كل وقت على جهازك، فتعمل بلا إنترنت.</p>
        </div>
      </div>
    </div>
  </section>
</main>
"""

PROGRAMMES = f"""
<main id="main">
  <section class="page-hero">
    <div class="pattern-bg"></div>
    <div class="container">
      <nav class="crumbs" aria-label="مسار التصفح" data-en-aria="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span>/</span><span data-en="Programmes">البرامج</span></nav>
      <h1 data-en="Programmes and events">البرامج والفعاليات</h1>
      <p data-en="Everything running at the center: Qur’an circles, lessons, courses, family gatherings, youth trips and camps. Filter by type, open a card, and book a seat.">كل ما يجري في المركز: حلقات قرآن، ودروس، ودورات، ولقاءات أسرية، ورحلات ومخيمات للشباب. صنّف بالنوع، وافتح البطاقة، واحجز مقعدك.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="filters" data-filters>
        <button type="button" data-filter="all" aria-pressed="true" data-en="All">الكل</button>
        <button type="button" data-filter="quran" aria-pressed="false" data-en="Qur’an">القرآن</button>
        <button type="button" data-filter="lecture" aria-pressed="false" data-en="Lessons">الدروس</button>
        <button type="button" data-filter="class" aria-pressed="false" data-en="Courses">الدورات</button>
        <button type="button" data-filter="family" aria-pressed="false" data-en="Family">الأسرة</button>
        <button type="button" data-filter="youth" aria-pressed="false" data-en="Youth">الشباب</button>
        <button type="button" data-filter="trip" aria-pressed="false" data-en="Trips">الرحلات</button>
      </div>
      <p class="form-note" style="margin-bottom:18px"><span data-en="Programmes open now:">برامج متاحة الآن:</span> <b data-programmes-count>0</b></p>
      <div class="grid grid--3" data-programmes-all></div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="cta-band reveal">
        <div class="pattern-bg"></div>
        <div style="position:relative">
          <span class="eyebrow" data-en="Not sure where to start?">لا تعرف من أين تبدأ؟</span>
          <h2 class="h2" style="margin:14px 0 12px" data-en="Tell us your age and what you want to learn">قل لنا سنّك وماذا تريد أن تتعلم</h2>
          <p class="lede" data-en="Write one line and the programmes office will suggest the right circle or course, and whether there is a waiting list.">اكتب سطرًا واحدًا، وسيقترح مكتب البرامج الحلقة أو الدورة المناسبة، وهل هناك قائمة انتظار.</p>
          <div class="hero__cta"><a class="btn" href="contact.html"><span data-en="Ask the programmes office">اسأل مكتب البرامج</span>{I['arrow']}</a></div>
        </div>
        <ul class="info-list">
          <li>{I['users']}<div><b data-en="Ages">الأعمار</b><span data-en="Children 6+, youth, adults, and a separate sisters’ track">أطفال من ٦ سنوات، وشباب، وكبار، ومسار مستقل للأخوات</span></div></li>
          <li>{I['clock']}<div><b data-en="Times">المواعيد</b><span data-en="After Asr, after Isha, and weekday mornings">بعد العصر، وبعد العشاء، وصباح أيام الأسبوع</span></div></li>
          <li>{I['heart']}<div><b data-en="Cost">التكلفة</b><span data-en="Most circles are free; courses cover materials only">معظم الحلقات مجانية، والدورات بتكلفة المواد فقط</span></div></li>
        </ul>
      </div>
    </div>
  </section>
  {programme_modal()}
</main>
"""

CLASSES = f"""
<main id="main">
  <section class="page-hero">
    <div class="pattern-bg"></div>
    <div class="container">
      <nav class="crumbs" aria-label="مسار التصفح" data-en-aria="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span>/</span><span data-en="Classes and scholars">الدروس والعلماء</span></nav>
      <h1 data-en="Classes and scholars">الدروس والعلماء</h1>
      <p data-en="Four resident teachers, a weekly schedule, and a place for every level — from a child learning the letters to an adult studying tafsir.">أربعة مدرّسين مقيمين، وجدول أسبوعي، ومكان لكل مستوى: من طفل يتعلم الحروف إلى راشد يدرس التفسير.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="The teachers">المدرّسون</span>
          <h2 class="h2" style="margin-top:14px" data-en="Who you will be learning from">ممّن ستتعلّم</h2>
        </div>
      </div>
      <div class="grid grid--4" data-scholars></div>
    </div>
  </section>

  <section class="section" style="background:var(--cream-2);border-block:1px solid var(--line)">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="Weekly schedule">الجدول الأسبوعي</span>
          <h2 class="h2" style="margin-top:14px" data-en="The week at a glance">أسبوعك في نظرة</h2>
          <p class="lede" data-en="Fixed times, same room each week. The Friday majlis follows Isha and is open to everyone.">مواعيد ثابتة، ونفس القاعة كل أسبوع. ومجلس الجمعة بعد العشاء ومفتوح للجميع.</p>
        </div>
      </div>
      <div class="table-wrap reveal">
        <table>
          <thead>
            <tr>
              <th data-en="Day">اليوم</th>
              <th data-en="Time">الوقت</th>
              <th data-en="Class">الحلقة</th>
              <th data-en="Teacher">المدرّس</th>
              <th data-en="Room">القاعة</th>
              <th data-en="Level">المستوى</th>
            </tr>
          </thead>
          <tbody data-schedule></tbody>
        </table>
      </div>
      <p class="form-note" style="margin-top:14px" data-en="Times are local to the center. On public holidays the schedule follows the announcement on the contact page.">المواعيد بتوقيت المركز. وفي الأعياد والمناسبات يُعمل بإعلان صفحة التواصل.</p>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div>
        <span class="eyebrow" data-en="Join a circle">سجّل في حلقة</span>
        <h2 class="h2" style="margin:14px 0 14px" data-en="One form, and we place you">نموذج واحد، ونحدّد مكانك</h2>
        <p class="lede" data-en="Tell us the age and the level, and the programmes office will call you with the right circle and its first session. If the circle is full, you go on the waiting list and we tell you where you stand.">قل لنا السن والمستوى، وسيتصل بك مكتب البرامج بالحلقة المناسبة وأول موعد لها. وإن كانت الحلقة مكتملة، تُسجَّل في قائمة الانتظار ونخبرك بموضعك.</p>
        <ul class="about__list">
          <li>{I['book']}<div><b data-en="Memorisation, from zero">التحفيظ من الصفر</b><span data-en="Letters, then short surahs, then juz’ by juz’.">الحروف، ثم السور القصيرة، ثم جزء بعد جزء.</span></div></li>
          <li>{I['users']}<div><b data-en="Separate sisters’ track">مسار مستقل للأخوات</b><span data-en="Morning circles with Sheikhah Mariam, in a closed hall.">حلقات صباحية مع الشيخة مريم، في قاعة مغلقة.</span></div></li>
          <li>{I['star8']}<div><b data-en="Tajweed with correction">تجويد مع تصحيح فردي</b><span data-en="One-to-one correction of recitation every session.">تصحيح فردي للتلاوة في كل لقاء.</span></div></li>
        </ul>
      </div>
      <div class="card reveal" data-delay="1">
        <h3 class="h3" data-en="Register for a circle">التسجيل في حلقة</h3>
        <p style="color:var(--muted);font-size:.92rem;margin:6px 0 18px" data-en="We use your number to confirm the place. Nothing is charged here.">نستخدم رقمك لتأكيد المكان. لا يتم تحصيل أي مبلغ هنا.</p>
        <form id="registration-form" novalidate>
          <input type="hidden" name="slug" value="class-general">
          <input type="hidden" name="kind" value="class">
          <div class="form-grid">
            <div class="field field--full">
              <label for="c-name" data-en="Student name">اسم الطالب</label>
              <input id="c-name" name="name" required autocomplete="name">
            </div>
            <div class="field">
              <label for="c-phone" data-en="Mobile">رقم الموبايل</label>
              <input id="c-phone" name="phone" required inputmode="tel" dir="ltr" autocomplete="tel" pattern="[0-9+\s]{{8,20}}" data-error="رقم الهاتف: أدخل ٨ أرقام على الأقل، ويمكنك استخدام + والمسافات.">
            </div>
            <div class="field">
              <label for="c-email" data-en="Email (optional)">البريد (اختياري)</label>
              <input id="c-email" name="email" type="email" dir="ltr" autocomplete="email" pattern="[^@\s]+@[^@\s]+\.[A-Za-z]{{2,}}">
            </div>
            <div class="field">
              <label for="c-seats" data-en="Age of student">سن الطالب</label>
              <input id="c-seats" name="seats" type="number" min="4" max="90" value="10">
            </div>
            <div class="field">
              <label for="c-notes" data-en="Level">المستوى</label>
              <input id="c-notes" name="notes" placeholder="مبتدئ / متوسط / حافظ جزء" data-en-placeholder="Beginner / intermediate / memorised a juz’">
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:18px;flex-wrap:wrap">
            <button class="btn" type="submit" data-en="Send registration">أرسل التسجيل</button>
            <span class="form-status" role="status" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </div>
  </section>
</main>
"""

CHARITY = f"""
<main id="main">
  <section class="page-hero">
    <div class="pattern-bg"></div>
    <div class="container">
      <nav class="crumbs" aria-label="مسار التصفح" data-en-aria="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span>/</span><span data-en="Zakat and charity">الزكاة والتبرعات</span></nav>
      <h1 data-en="Zakat and giving">الزكاة والتبرعات</h1>
      <p data-en="The zakat committee works all year: food baskets, school fees, medicine and the upkeep of the hall. Every pound is recorded and reported.">لجنة الزكاة تعمل طول العام: سلال غذاء، ومصاريف دراسة، ودواء، وصيانة القاعة. كل جنيه يُسجّل ويُعلن عنه.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-en="Open projects">المشروعات المفتوحة</span>
          <h2 class="h2" style="margin-top:14px" data-en="Choose where your money goes">اختر إلى أين يذهب مالك</h2>
          <p class="lede" data-en="Each project has a target and a running total. When a project reaches its target it closes, and the committee publishes what was spent.">لكل مشروع هدف ومجموع جارٍ. وعندما يصل المشروع إلى هدفه يُغلق، وتنشر اللجنة ما أُنفق.</p>
        </div>
      </div>
      <div class="grid grid--3" data-projects></div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="donate reveal">
        <div class="pattern-bg"></div>
        <div style="position:relative" class="donate-grid">
          <div>
            <span class="eyebrow" style="color:var(--gold-300)" data-en="Give now">تبرّع الآن</span>
            <h2 class="h2" style="margin:14px 0 12px" data-en="A pledge takes a minute">التبرّع دقيقة واحدة</h2>
            <p data-en="This build records your pledge and the treasurer follows up. Card payment is not connected yet, and nothing is charged on this site.">هذه النسخة تسجّل نيّتك، ويتابع أمين الصندوق معك. الدفع بالبطاقة غير موصول بعد، ولا يُحصّل أي مبلغ من الموقع.</p>
            <div class="amounts">
              <button type="button" data-amount="100" aria-pressed="false">100</button>
              <button type="button" data-amount="250" aria-pressed="false">250</button>
              <button type="button" data-amount="500" aria-pressed="true">500</button>
              <button type="button" data-amount="1000" aria-pressed="false">1,000</button>
              <button type="button" data-amount="5000" aria-pressed="false">5,000</button>
            </div>
          </div>
          <form id="donate-form" novalidate>
            <div class="field">
              <label for="donation-amount" style="color:#F7F3E7" data-en="Amount (EGP)">المبلغ (جنيه)</label>
              <input id="donation-amount" name="amount" type="number" min="10" step="10" value="500" required>
            </div>
            <div class="field" style="margin-top:12px">
              <label for="donation-project" style="color:#F7F3E7" data-en="Project">المشروع</label>
              <select id="donation-project" name="project"></select>
            </div>
            <div class="field" style="margin-top:12px">
              <label for="donation-frequency" style="color:#F7F3E7" data-en="Frequency">التكرار</label>
              <select id="donation-frequency" name="frequency">
                <option value="once" data-en="One time">مرة واحدة</option>
                <option value="monthly" data-en="Every month">كل شهر</option>
              </select>
            </div>
            <div class="form-grid" style="margin-top:12px">
              <div class="field">
                <label for="d-name" style="color:#F7F3E7" data-en="Name">الاسم</label>
                <input id="d-name" name="name" autocomplete="name">
              </div>
              <div class="field">
                <label for="d-phone" style="color:#F7F3E7" data-en="Mobile">الموبايل</label>
                <input id="d-phone" name="phone" inputmode="tel" dir="ltr" autocomplete="tel" pattern="[0-9+\s]{{8,20}}">
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;margin-top:14px;font-size:.86rem;color:rgba(247,243,231,.8)">
              <input type="checkbox" name="anonymous" style="width:18px;height:18px;min-height:0">
              <span data-en="Keep my name off the published list">لا تُظهر اسمي في القائمة المنشورة</span>
            </label>
            <div style="display:flex;align-items:center;gap:14px;margin-top:18px;flex-wrap:wrap">
              <button class="btn" type="submit" data-en="Record my pledge">سجّل نيّتي</button>
              <span class="form-status" role="status" aria-live="polite"></span>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:var(--cream-2);border-block:1px solid var(--line)">
    <div class="container split">
      <div>
        <span class="eyebrow" data-en="Zakat calculator">حاسبة الزكاة</span>
        <h2 class="h2" style="margin:14px 0 14px" data-en="Work out 2.5% before you give">احسب ٢٫٥٪ قبل أن تُخرج</h2>
        <p class="lede" data-en="Enter what you have held for a full lunar year, subtract what you owe, and compare it with the nisab. The result is an estimate to take to a scholar, not a fatwa.">أدخل ما ملكته وحال عليه الحول، واطرح ما عليك من دين، وقارنه بالنصاب. النتيجة تقدير تأخذه إلى عالم، وليست فتوى.</p>
        <div class="card" style="margin-top:22px;background:#fff">
          <p class="form-note" data-en="The nisab is set from the price of 21k gold at the last update and can be edited. Check today’s gold price, or use the silver nisab (420 EGP) which is lower and safer for most people.">النصاب محدد على سعر جرام الذهب عيار ٢١ وقت آخر تحديث، ويمكن تعديله. تحقّق من سعر الذهب اليوم، أو استخدم نصاب الفضة (٤٢٠ جنيهًا) فهو أقل وأحوط لأكثر الناس.</p>
        </div>
      </div>
      <form id="zakat-form" class="card" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="z-cash" data-en="Cash and bank">النقد والبنك</label>
            <input id="z-cash" type="number" min="0" step="100" value="0">
          </div>
          <div class="field">
            <label for="z-gold" data-en="Gold value">قيمة الذهب</label>
            <input id="z-gold" type="number" min="0" step="100" value="0">
          </div>
          <div class="field">
            <label for="z-silver" data-en="Silver value">قيمة الفضة</label>
            <input id="z-silver" type="number" min="0" step="100" value="0">
          </div>
          <div class="field">
            <label for="z-invest" data-en="Investments">استثمارات وأسهم</label>
            <input id="z-invest" type="number" min="0" step="100" value="0">
          </div>
          <div class="field">
            <label for="z-debts" data-en="Debts due now">ديون مستحقة عليك</label>
            <input id="z-debts" type="number" min="0" step="100" value="0">
          </div>
          <div class="field">
            <label for="z-nisab" data-en="Nisab (EGP)">النصاب (جنيه)</label>
            <select id="z-nisab">
              <option value="5950" data-en="Gold nisab — 5,950">نصاب الذهب — ٥٩٥٠</option>
              <option value="420" data-en="Silver nisab — 420">نصاب الفضة — ٤٢٠</option>
            </select>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;margin-top:18px;flex-wrap:wrap">
          <button class="btn" type="submit" data-en="Calculate">احسب</button>
        </div>
        <p id="zakat-result" style="margin-top:16px;font-weight:600;color:var(--em-800)"></p>
      </form>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid--3">
        <div class="card reveal"><div class="card__icon">{I['check']}</div><h3 data-en="Recorded">مسجّل</h3><p data-en="Every pledge and every basket is written in the committee’s ledger with a date.">كل تبرّع وكل سلة يُكتب في دفتر اللجنة بتاريخه.</p></div>
        <div class="card reveal" data-delay="1"><div class="card__icon">{I['users']}</div><h3 data-en="Distributed quietly">يُوزّع بهدوء</h3><p data-en="Families are visited, not asked to queue, and their names are never published.">الأسر تُزار ولا تُطلب للاصطفاف، وأسماؤها لا تُنشر أبدًا.</p></div>
        <div class="card reveal" data-delay="2"><div class="card__icon">{I['book']}</div><h3 data-en="Reported yearly">يُعلن سنويًا</h3><p data-en="A one-page report each year: what came in, what went out, and what is left.">تقرير من صفحة واحدة كل عام: ما دخل، وما خرج، وما تبقّى.</p></div>
      </div>
    </div>
  </section>
</main>
"""

CONTACT = f"""
<main id="main">
  <section class="page-hero">
    <div class="pattern-bg"></div>
    <div class="container">
      <nav class="crumbs" aria-label="مسار التصفح" data-en-aria="Breadcrumb"><a href="index.html" data-en="Home">الرئيسية</a><span>/</span><span data-en="Contact">تواصل</span></nav>
      <h1 data-en="Contact the center">تواصل مع المركز</h1>
      <p data-en="A question, a booking, a marriage or a funeral, or a family that needs help: write here and the right person at the center will answer.">سؤال، أو حجز، أو عقد، أو عزاء، أو أسرة تحتاج مساعدة: اكتب هنا وسيجيبك المسؤول في المركز.</p>
    </div>
  </section>

  <section class="section">
    <div class="container split" style="align-items:start">
      <div class="card reveal">
        <h2 class="h3" data-en="Send a message">أرسل رسالة</h2>
        <p style="color:var(--muted);font-size:.92rem;margin:6px 0 18px" data-en="We answer within one working day, and the same day for anything urgent.">نرد خلال يوم عمل واحد، وفي نفس اليوم في الأمور العاجلة.</p>
        <form id="contact-form" novalidate>
          <div class="form-grid">
            <div class="field">
              <label for="m-name" data-en="Name">الاسم</label>
              <input id="m-name" name="name" required autocomplete="name">
            </div>
            <div class="field">
              <label for="m-phone" data-en="Mobile">الموبايل</label>
              <input id="m-phone" name="phone" required inputmode="tel" dir="ltr" autocomplete="tel" pattern="[0-9+\s]{{8,20}}" data-error="رقم الهاتف: أدخل ٨ أرقام على الأقل، ويمكنك استخدام + والمسافات.">
            </div>
            <div class="field">
              <label for="m-email" data-en="Email (optional)">البريد (اختياري)</label>
              <input id="m-email" name="email" type="email" dir="ltr" autocomplete="email" pattern="[^@\s]+@[^@\s]+\.[A-Za-z]{{2,}}">
            </div>
            <div class="field">
              <label for="m-subject" data-en="Subject">الموضوع</label>
              <select id="m-subject" name="subject">
                <option value="general" data-en="General question">سؤال عام</option>
                <option value="programmes" data-en="Programmes and booking">البرامج والتسجيل</option>
                <option value="classes" data-en="Classes and Qur’an circles">الدروس وحلقات القرآن</option>
                <option value="charity" data-en="Zakat and help">الزكاة والمساعدة</option>
                <option value="visit" data-en="Visiting the center">زيارة المركز</option>
              </select>
            </div>
            <div class="field field--full">
              <label for="m-body" data-en="Message">الرسالة</label>
              <textarea id="m-body" name="body" required placeholder="اكتب ما تحتاجه بالتفصيل…" data-en-placeholder="Tell us what you need…"></textarea>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:18px;flex-wrap:wrap">
            <button class="btn" type="submit" data-en="Send message">أرسل الرسالة</button>
            <span class="form-status" role="status" aria-live="polite"></span>
          </div>
          <p class="form-note" style="margin-top:12px" data-en="By sending you agree that the center may call you back on this number.">بالإرسال توافق أن يتصل بك المركز على هذا الرقم.</p>
        </form>
      </div>

      <div>
        <ul class="info-list reveal">
          <li>{I['pin']}<div><b data-en="Address">العنوان</b><span data-en="El-Gomhoreya St, Shibin El-Qanater, Qalyubia">شارع الجمهورية، شبين القناطر، القليوبية</span></div></li>
          <li>{I['phone']}<div><b data-en="Phone and WhatsApp">الهاتف وواتساب</b><span dir="ltr">+20 100 000 0000</span></div></li>
          <li>{I['mail']}<div><b data-en="Email">البريد</b><span dir="ltr">info@luadhan.org</span></div></li>
          <li>{I['clock']}<div><b data-en="Open">المواعيد</b><span data-en="Daily, from Fajr to Isha. The office answers 10:00–14:00.">يوميًا من الفجر إلى العشاء، والمكتب يرد من ١٠:٠٠ إلى ١٤:٠٠.</span></div></li>
        </ul>

        <div class="card reveal" data-delay="1" style="margin-top:20px;padding:0;overflow:hidden">
          <picture class="map-photo">
            <source type="image/webp" srcset="img/mosque-prayer-460.webp 460w, img/mosque-prayer-700.webp 700w, img/mosque-prayer-1000.webp 1000w" sizes="(max-width: 820px) 90vw, 520px">
            <img src="img/mosque-prayer-800.jpg" alt="مصلّون داخل مسجد تاريخي في وقت الصلاة" data-en-alt="Worshippers inside a historic mosque at prayer time" width="800" height="600" loading="lazy" decoding="async">
          </picture>
          <div class="map-photo__cap">
            <p data-en="Shibin El-Qanater, Qalyubia">شبين القناطر، القليوبية</p>
            <a class="btn btn--light btn--sm" href="https://maps.google.com/?q=Shibin+El-Qanater+Qalyubia" target="_blank" rel="noopener"><span data-en="Open in maps">افتح في الخرائط</span>{I['arrow']}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:var(--cream-2);border-block:1px solid var(--line)">
    <div class="container" style="max-width:820px">
      <div class="section-head" style="justify-content:center;text-align:center">
        <div>
          <span class="eyebrow eyebrow--solo" data-en="Common questions">أسئلة متكررة</span>
          <h2 class="h2" style="margin-top:12px" data-en="Before you write">قبل أن تكتب</h2>
        </div>
      </div>
      <div class="card" style="padding:0;background:#fff">
        <details style="padding:18px 22px;border-bottom:1px solid var(--line)">
          <summary style="cursor:pointer;font-weight:600" data-en="Is there a fee for the Qur’an circles?">هل حلقات القرآن بمقابل؟</summary>
          <p style="margin-top:10px;color:var(--muted)" data-en="No. Circles are free; only some courses charge for printed materials, and that is stated on the card.">لا. الحلقات مجانية، وبعض الدورات فقط تتحمل تكلفة المطبوعات، ويُذكر ذلك في بطاقة الدورة.</p>
        </details>
        <details style="padding:18px 22px;border-bottom:1px solid var(--line)">
          <summary style="cursor:pointer;font-weight:600" data-en="Can I visit before deciding?">هل أستطيع الزيارة قبل أن أقرر؟</summary>
          <p style="margin-top:10px;color:var(--muted)" data-en="Yes, at any prayer. Ask for the programmes office after the prayer and someone will walk you through the halls and the schedule.">نعم، في أي صلاة. اطلب مكتب البرامج بعد الصلاة وسيرافقك أحدهم في القاعات ويشرح لك الجدول.</p>
        </details>
        <details style="padding:18px 22px;border-bottom:1px solid var(--line)">
          <summary style="cursor:pointer;font-weight:600" data-en="How do I get help from the zakat committee?">كيف أحصل على مساعدة من لجنة الزكاة؟</summary>
          <p style="margin-top:10px;color:var(--muted)" data-en="Write through this form and choose “Zakat and help”. The committee visits families in confidence; nothing you write is published.">اكتب من هذا النموذج واختر «الزكاة والمساعدة». اللجنة تزور الأسر بسرية، ولا يُنشر أي شيء تكتبه.</p>
        </details>
        <details style="padding:18px 22px">
          <summary style="cursor:pointer;font-weight:600" data-en="Is the hall available for a wedding or a funeral?">هل القاعة متاحة لعقد أو عزاء؟</summary>
          <p style="margin-top:10px;color:var(--muted)" data-en="Yes, by booking through the office. Priority goes to the five prayers and to the centre’s own programmes.">نعم، بالحجز من المكتب. والأولوية للصلوات الخمس وبرامج المركز.</p>
        </details>
      </div>
    </div>
  </section>
</main>
"""

JSONLD = """<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Mosque",
  "name": "اللؤذن — مركز إسلامي مجتمعي",
  "alternateName": "Al Luadhan Islamic Center",
  "url": "https://omarabdelaziz2.github.io/luadhan/",
  "telephone": "+20 100 000 0000",
  "email": "info@luadhan.org",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "El-Gomhoreya St",
    "addressLocality": "Shibin El-Qanater",
    "addressRegion": "Qalyubia",
    "addressCountry": "EG"
  },
  "openingHours": "Mo-Su 00:00-24:00"
}
</script>"""

PAGES = {
    "index.html": (
        "اللؤذن — مركز إسلامي مجتمعي في شبين القناطر",
        "Al Luadhan — Community Islamic Center",
        "مركز اللؤذن الإسلامي في شبين القناطر: مواقيت صلاة محسوبة لمدينتك، حلقات قرآن، دروس مع العلماء، برامج للأسرة والشباب، وزكاة وتبرعات.",
        "Al Luadhan Islamic Center in Shibin El-Qanater: prayer times calculated for your city, Qur’an circles, classes with scholars, family and youth programmes, zakat and charity.",
        HOME,
        JSONLD,
    ),
    "prayer.html": (
        "مواقيت الصلاة — اللؤذن",
        "Prayer times — Al Luadhan",
        "مواقيت الصلاة محسوبة فلكيًا لأي مدينة تختارها، بطرق حساب متعددة، مع جدول الشهر كامل واتجاه القبلة.",
        "Prayer times calculated astronomically for any city you choose, with several calculation methods, the full month table and the qibla direction.",
        PRAYER,
        "",
    ),
    "programmes.html": (
        "البرامج والفعاليات — اللؤذن",
        "Programmes and events — Al Luadhan",
        "حلقات القرآن، الدروس الأسبوعية، الدورات، لقاءات الأسرة، ورحلات الشباب في مركز اللؤذن، مع التسجيل أونلاين.",
        "Qur’an circles, weekly lessons, courses, family gatherings and youth trips at Al Luadhan, with online booking.",
        PROGRAMMES,
        "",
    ),
    "classes.html": (
        "الدروس والعلماء — اللؤذن",
        "Classes and scholars — Al Luadhan",
        "علماء المركز والجدول الأسبوعي للحلقات والدروس، والتسجيل في حلقة مناسبة لمستواك.",
        "The center’s scholars, the weekly class schedule, and registration for the circle that fits your level.",
        CLASSES,
        "",
    ),
    "charity.html": (
        "الزكاة والتبرعات — اللؤذن",
        "Zakat and charity — Al Luadhan",
        "مشروعات الزكاة المفتوحة، والتبرع أونلاين، وحاسبة زكاة تحسب ٢٫٥٪ وتقارن مالك بالنصاب.",
        "Open zakat projects, online giving, and a zakat calculator that works out 2.5% against the nisab.",
        CHARITY,
        "",
    ),
    "contact.html": (
        "تواصل معنا — اللؤذن",
        "Contact — Al Luadhan",
        "عنوان المركز ومواعيد العمل ونموذج تواصل يصل إلى مكتب المركز، وأسئلة متكررة عن الحلقات والزيارة والزكاة.",
        "The center’s address, opening hours, a contact form that reaches the office, and answers about circles, visits and zakat.",
        CONTACT,
        "",
    ),
}
