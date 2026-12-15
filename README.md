<p align="center"><img src="assets/brand/lens-efl-mark.svg" width="72" alt="Lens EFL"></p>

<h1 align="center">لنز — Lens EFL</h1>

<p align="center"><b>انگلیسی از دریچهٔ فارسی — English through the Lens of Persian</b><br>
<i>زبانِ تازه را با زبانی که بلدی بشناس — Make sense of a new language through the one you already speak.</i></p>

---

**Lens EFL** is a free, self-study English series for Persian-speaking teenagers who learn English as a foreign language. It teaches English *through* Persian: every lesson starts from what the learner's own language already does, shows exactly where English differs, and names the predictable mistakes that difference causes.

## دو سری — Two Series

| سری | محتوا | سطح | وضعیت |
|---|---|---|---|
| گرامر — Grammar (G) | پنج جزوه: مبانی و نقشهٔ راه، و 29 درس در چهار جزوهٔ آموزشی | A1 تا A2+ | نسخهٔ 1.1.0 |
| تلفظ — Pronunciation (P) | پنج جزوه: مبانی صدا و نقشهٔ راه، و 29 درس در چهار جزوهٔ آموزشی، هر کدام همتای یک جزوهٔ گرامر | شروع از A1، هدفِ تلفظ B1 | نسخهٔ 1.1.0 |

## رویکرد آموزشی — Pedagogy

- **تقابلی — contrastive.** هر درس با بخش 🪟 «از دریچهٔ فارسی» شروع می‌شود: همان موضوع در فارسی رسمی و محاوره. تفاوت‌ها در پنج نوع دسته‌بندی می‌شوند (همسان، در فارسی نیست، در انگلیسی نیست، یک به چند، ترتیب متفاوت) و هر نوع راهبرد خودش را دارد.
- **دام‌های کددار — coded pitfalls.** هر خطای قابل‌پیش‌بینی فارسی‌زبان یک کد ثابت دارد (`G-01`, `P-03`). تمرین‌ها، پاسخ‌نامه و پرامپت‌ها به همین کدها ارجاع می‌دهند.
- **مارپیچ — spiral.** هر موضوع سه بار برمی‌گردد و هر بار عمیق‌تر؛ بلوک 📈 «قاعدهٔ کامل‌تر» قاعدهٔ ساده‌شدهٔ قبلی را صریحاً کامل می‌کند، و بخش «چه چیزی هنوز نگفته‌ایم» هر ساده‌سازی را اعلام می‌کند.
- **نردبان زبان — language ladder.** واژه، گروه، بند، جمله. هیچ درسی ساختاری را به کار نمی‌برد که هنوز آموزش داده نشده؛ این را checker خودکار می‌سنجد.
- **گرامر صریح، تولید فوری — explicit grammar, immediate use.** کشف، قاعده، تمرین کنترل‌شده تا آزاد، و یک خروجی کوچک کامل در پایان هر درس.
- **دستیار هوش مصنوعی به‌جای صوت — AI tutor instead of audio.** پرامپت‌های آماده و محدودشده در شش الگو؛ مدل فقط در دامنهٔ همان درس حرف می‌زند.
- **انگلیسی آمریکایی — American English**، یکدست در املا، واژگان و تلفظ.

## دریافت و استفاده — Get Started

همهٔ درس‌ها را می‌توان [روی وب](https://mohsen-1984.github.io/Lens-EFL/read.html) خواند و چاپ کرد، با مسیر هم‌قدم گرامر و تلفظ. صفحهٔ معرفی پروژه `index.html` است و با GitHub Pages منتشر می‌شود: جزوه‌ها، مسیر هم‌قدم، و دریافت هر جزوه یا همهٔ جزوه‌ها با هم در سه قالب Markdown, PDF و Word. فایل‌های دریافت را GitHub Actions با [کلک — Kelk](https://mohsen-1984.github.io/kelk/) از همین Markdown می‌سازد و به هر انتشار (Releases) پیوست می‌کند.

**فراگیر.** از جزوهٔ گرامر 1 شروع کن، بعد به ترتیب جزوه‌های 2 تا 5. جزوهٔ تلفظ 1 را کنار جزوهٔ گرامر 1 بخوان؛ از آن به بعد هر جزوهٔ تلفظ کنار جزوهٔ گرامر همتایش می‌آید: یک درس گرامر، بعد یک درس تلفظ. پرامپت مادر جزوهٔ 1 را یک‌بار در دستیار هوش مصنوعی‌ات ثابت کن.

**معلم.** دام‌های کددار (`G-01`, `P-03`) را برای بازخورد روی برگهٔ شاگرد به کار ببرید؛ پنج نوع تفاوت، «چرا»ی هر خطا را توضیح می‌دهد. محتوا با مجوز آزاد است: چاپ، کپی و بومی‌سازی با ذکر منبع.

**قلم.** جزوه‌ها و سایت با ساحل (Sahel) چیده شده‌اند، کار زنده‌یاد صابر راستی‌کردار ([rastikerdar.github.io](https://rastikerdar.github.io/))؛ قلم در خود فایل‌های PDF و Word هست و نصبش لازم نیست.

**PDF و Word** با [کلک — Kelk](https://mohsen-1984.github.io/kelk/) از همین Markdown ساخته می‌شوند.

## نویسنده و ویراستار — Authoring

هیچ فایل Markdown را دستی ویرایش نکن؛ همه از داده ساخته می‌شوند.

1. داده را فقط در `data/` ویرایش کن.
2. `build.html` را در مرورگر باز کن (آفلاین، بدون نصب) و زبانهٔ «وارسی» را اجرا کن؛ صفر خطا و صفر هشدار شرط هر تغییر است.
3. Markdown را از زبانهٔ «ساخت» بگیر و در `out/` بگذار.

همان renderer و checker با Node هم اجرا می‌شوند و GitHub Actions هر push را با آن‌ها می‌سنجد:

```
node tools/check.js            # وارسی؛ با هر خطا یا هشدار شکست می‌خورد
node tools/render.js           # ساخت out/
node tools/render.js --verify  # آیا out/ با داده یکی است؟
```

جزئیات بیشتر در `CONTRIBUTING.md`.

## ساختار — Structure

```
lens-efl/              ریشهٔ GitHub Pages (main، پوشهٔ /)
├── README.md · CHANGELOG.md · CONTRIBUTING.md
├── LICENSE            مجوز کد (MIT)
├── LICENSE-CONTENT.md مجوز محتوا (CC BY-SA 4.0)
├── THIRD_PARTY.md     قلم‌ها، نمادها و واژه‌نامهٔ تلفظ
├── index.html         صفحهٔ معرفی و دریافت
├── read.html          خواندن درس‌ها روی وب
├── build.html         ساخت Markdown و وارسی خودکار در مرورگر
├── lib/               renderer و checker، مشترک میان build.html، Node و خوانندهٔ وب
├── vendor/            کد بیرونی با نسخهٔ ثابت (marked)
├── scripts/           اسکریپت صفحه‌ها؛ `config.js` تنها شیء تنظیمات سایت
├── styles/            CSS صفحه‌ها بر پایهٔ token
├── data/              تنها منبع محتوا، به‌علاوهٔ زیرمجموعهٔ CMUdict
├── out/               جزوه‌ها و سندهای قاعدهٔ ساخته‌شده
├── assets/brand/      نشان (کاشی) و favicon
├── tools/             اجرای build با Node: check.js, render.js, headless-build.js
├── docs/              نقشهٔ راه، کارهای باز، تصمیم‌ها، چک‌لیست انتشار
└── .github/           وارسی خودکار و قالب PR
```

`registry.js` سه نوع رکورد دارد:

| نوع | فایل‌ها | نقش |
|---|---|---|
| کتاب مقدس پروژه — Series Bible | `C00-core`, `C00-schema`, `C00-assets` | تنها مرجع برای هر دو سری |
| قواعد سری — Series Conventions | `G00`, `P00` | آنچه مختص یک سری است |
| کاتالوگ — Catalog | سری ← جزوه ← درس | Id، شماره، سطح، پلهٔ نردبان، نقش‌ها و مبحث‌های مارپیچ هر درس |

مشخصات کامل (spec) همان سندهای قاعدهٔ ساخته‌شده در `out/` است: `C00-core.md`, `C00-schema.md`, `C00-assets.md`, `G00-conventions.md` و `P00-conventions.md`. چرایی تصمیم‌ها در `docs/decisions/` ثبت می‌شود، برنامهٔ نسخه‌ها در `docs/ROADMAP.md` و کارهای باز در `docs/BACKLOG.md`.

## مجوز — License

- **محتوا** (داده، جزوه‌ها، نشان): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fa)، در `LICENSE-CONTENT.md`. آزاد برای کپی، چاپ، ترجمه و بومی‌سازی، حتی در کلاس پولی، با ذکر منبع و همان مجوز.
- **کد** (`build.html`, `lib/`, `tools/`, `index.html`): MIT، در `LICENSE`.
- **قلم‌ها، نمادها و CMUdict**: مجوز خودشان، در `THIRD_PARTY.md`.

## نسخه — Release

نسخهٔ فعلی **1.1.0** (2026-12-07). شمارهٔ نسخه در `release` فایل `data/registry.js` است و در سربرگ هر جزوه، نام zipها و صفحهٔ معرفی دیده می‌شود. تاریخچه در `CHANGELOG.md`.
