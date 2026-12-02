/* C00-assets.js — نشان‌ها — Marks (بخشی از کتاب مقدس پروژه)
 * فقط تصویرهای ثابت اینجاست: لوگو و دو نشان سری. نوار پیشرفت و نقشهٔ هر جزوه جدول‌اند و build.html آن‌ها را
 * از کاتالوگ registry می‌سازد، تا با جابه‌جایی درس‌ها خودکار درست بماند.
 * رنگ‌ها، قلم‌ها و کارهای پس از تبدیل هم اینجا ثبت می‌شوند: colors · progress · fonts · handoff.
 */
window.EFL = window.EFL || {};
EFL.files = EFL.files || {};
EFL.files['C00A'] = {
  id: 'C00A',
  kind: 'assets',
  file: 'C00-assets',
  version: '1.4.0',
  updated: '2026-10-07',
  title: { fa: 'نشان‌ها و تصویرها', en: 'Marks & Images' },
  audienceNote: 'سند کاری برای نویسنده و ویراستار، نه برای فراگیر',
  intro: 'تصویرهای ثابت، رنگ‌ها و قلم‌های مجموعه. Markdown فقط متن را منتقل می‌کند؛ رنگ، قلم و اندازهٔ تصویر در Word, Kelk یا صفحهٔ وب اعمال می‌شوند. این فایل تنها جای ثبت آن‌هاست تا پس از تبدیل فراموش نشوند.',
  colors: [
    { id: 'brand.navy', hex: '#1D2B45', title: { fa: 'سرمه‌ای نشان', en: 'Brand Navy' }, use: 'قاب نشان روشن', where: ['SVG'] },
    { id: 'brand.teal', hex: '#1FA3A0', title: { fa: 'سبز-آبی نشان', en: 'Brand Teal' }, use: 'عدسی نشان روشن؛ تضاد با سفید حدود 3:1، کمینهٔ مجاز گرافیک — روشن‌ترش نکن', where: ['SVG'] },
    { id: 'brand.paper', hex: '#F2F1EC', title: { fa: 'استخوانی نشان', en: 'Brand Off-white' }, use: 'قاب نشان تیره', where: ['SVG'] },
    { id: 'brand.teal-dark', hex: '#2BB8B4', title: { fa: 'سبز-آبی نشان تیره', en: 'Brand Teal (dark)' }, use: 'عدسی نشان تیره', where: ['SVG'] },
    { id: 'ink', hex: '#1E2A2F', title: { fa: 'جوهر', en: 'Ink' }, use: 'متن اصلی و عنوان‌ها', where: ['Word', 'وب', 'SVG'] },
    { id: 'accent', hex: '#1F6F8B', title: { fa: 'سبز-آبی', en: 'Teal' }, use: 'رنگ شاخص مجموعه: زمینهٔ لوگو، پیوندها، و عنوان‌های H1 و H2', where: ['Word', 'وب', 'SVG'] },
    { id: 'muted', hex: '#5F6F74', title: { fa: 'خاکستری', en: 'Muted' }, use: 'نیمهٔ انگلیسی عنوان‌ها، زیرنویس جدول و متن کم‌اهمیت', where: ['Word', 'وب', 'SVG'] },
    { id: 'paper', hex: '#F3F6F5', title: { fa: 'زمینه', en: 'Paper' }, use: 'زمینهٔ نقل‌قول، بلوک پرامپت و سطر سرستون جدول', where: ['Word', 'وب'] },
    { id: 'line', hex: '#D3DCDB', title: { fa: 'خط', en: 'Rule' }, use: 'خط جدول و خط جداکنندهٔ افقی', where: ['Word', 'وب'] },
    { id: 'G', hex: '#1F6F8B', title: { fa: 'سری گرامر', en: 'Grammar Series' }, use: 'نشان سری G و خانهٔ جاری نوار پیشرفت در جزوه‌های گرامر؛ عمداً همان رنگ شاخص است', where: ['Word', 'وب', 'SVG'] },
    { id: 'P', hex: '#8A4B9B', title: { fa: 'سری تلفظ', en: 'Pronunciation Series' }, use: 'نشان سری P و خانهٔ جاری نوار پیشرفت در جزوه‌های تلفظ', where: ['Word', 'وب', 'SVG'] },
    { id: 'done', hex: '#9DBFCB', title: { fa: 'تمام‌شده', en: 'Done' }, use: 'جزوه‌های پشت سر در نوار پیشرفت', where: ['Word', 'وب'] },
    { id: 'future', hex: '#E4EAE9', title: { fa: 'جلوتر (زمینه)', en: 'Ahead (fill)' }, use: 'زمینهٔ خانه‌های جلوتر در نسخهٔ تصویری وب؛ برای متن روی کاغذ سفید بسیار کم‌رنگ است — به جایش `progress.future`', where: ['وب'] }
  ],
  coverIntro: 'رنگ‌های جلد هر جزوه و سربرگ صفحه‌های PDF و Word (D-038). خنثی‌ها برای هر دو سری؛ هر سری یک خانواده: `dark` خانهٔ شماره و جزوهٔ جاری در نوار جزوه‌ها، `hero` خانهٔ عنوان، `accent` نام لاتین، شعار، خط کنار نسخه، رایانامه و خط زیر سربرگ صفحه‌ها، `light` جزوه‌های پشت سر، و `steps` خط بالای هر پنج جزوه به ترتیب.',
  cover: {
    fit: { titleFaChars: 22, titleFaSmall: '26pt' },   // a Persian title longer than this many characters is set smaller, so the cover keeps to one page
    neutral: { ink: '#1D2B45', slate: '#3C4A63', muted: '#7A8496', rule: '#D5DAE1', panel: '#F5F7F9', paper: '#FFFFFF' },
    series: {
      G: { dark: '#136F6D', hero: '#1FA3A0', accent: '#137A78', light: '#E6F6F5', number: '#FFFFFF', title: '#FFFFFF', soft: '#E6F6F5', current: '#FFFFFF',
           steps: ['#A8DEDB', '#6CC6C2', '#1FA3A0', '#168684', '#0E6664'] },
      P: { dark: '#1D2B45', hero: '#F2B13C', accent: '#B5760F', light: '#FBEFD3', number: '#F2B13C', title: '#1D2B45', soft: '#4A3A12', current: '#F2B13C',
           steps: ['#F8DA93', '#F2B13C', '#D9922A', '#B5760F', '#8A5709'] }
    }
  },
  progressIntro: 'نوار پیشرفت در Markdown فقط نویسه است و بدون رنگ هم خواناست: سه وضعیت با سه نویسهٔ متفاوت و نشانه‌های ✓ و ◀ از هم جدا می‌شوند. رنگ متن این نویسه‌ها پس از تبدیل اعمال می‌شود.',
  progress: [
    { id: 'done', glyph: '█████ ✓', hex: '#9DBFCB', title: { fa: 'تمام‌شده', en: 'Done' }, bold: false },
    { id: 'currentG', glyph: '▓▓▓▓▓ ◀', hex: '#1F6F8B', title: { fa: 'جاری، سری گرامر', en: 'Current, Grammar' }, bold: true },
    { id: 'currentP', glyph: '▓▓▓▓▓ ◀', hex: '#8A4B9B', title: { fa: 'جاری، سری تلفظ', en: 'Current, Pronunciation' }, bold: true },
    { id: 'future', glyph: '░░░░░', hex: '#B8C4C3', title: { fa: 'جلوتر', en: 'Ahead' }, bold: false, note: 'کمی تیره‌تر از `future` تا روی کاغذ سفید خوانا بماند' }
  ],
  fonts: [
    { id: 'fa', family: 'Vazirmatn', use: 'همهٔ متن فارسی و انگلیسی جزوه در PDF و Word ساختهٔ Kelk (قلم پیش‌فرض Kelk)؛ در وب برای فارسی', where: ['Word', 'PDF', 'Kelk', 'وب'], note: 'در PDF و Word جاسازی می‌شود، پس نصبش لازم نیست؛ Tahoma نه' },
    { id: 'en', family: 'Source Serif 4', use: 'متن انگلیسی در صفحهٔ وب', where: ['وب'], note: 'زیرمجموعهٔ خودمیزبان' },
    { id: 'mono', family: 'JetBrains Mono', use: 'پرامپت‌ها، کد و Idها در صفحهٔ وب', where: ['وب'], note: 'زیرمجموعهٔ خودمیزبان' }
  ],
  handoff: [
    { id: 'HO.digits', where: ['Word', 'Kelk'], text: 'رقم‌ها لاتین می‌مانند (`C.TYP.01`)؛ اگر Word یا قلم آن‌ها را فارسی نشان داد، تنظیم «Numeral» سند را روی Context یا Arabic بگذار، نه Hindi.' },
    { id: 'HO.font', where: ['Word', 'Kelk'], text: 'قلم کل سند Vazirmatn؛ پرامپت‌ها هم، چون Word قلم کد جدا ندارد.' },
    { id: 'HO.progress', where: ['Word', 'وب'], text: 'رنگ نویسه‌های نوار پیشرفت از جدول «نوار پیشرفت» همین سند؛ خانهٔ جاری پررنگ است و در Markdown هم پررنگ می‌آید.' },
    { id: 'HO.logo', where: ['Word', 'Kelk', 'وب'], text: 'نشان سربرگ همان `logo` (نسخهٔ روشن) است، 48 پیکسل، در Word حدود 1.3 سانتی‌متر؛ SVG است و Kelk مستقیم می‌پذیرد. در وب favicon از `favicon` می‌آید. نشان در 32 پیکسل کاملاً خواناست و در 16 پیکسل دسته‌ها محو می‌شوند — پذیرفته‌شده.' },
    { id: 'HO.tables', where: ['Word', 'وب'], text: 'سطر سرستون جدول‌ها با `paper` و خط جدول با `line`؛ جدول نقشهٔ جزوه ستون جزوهٔ جاری را پررنگ دارد.' },
    { id: 'HO.quote', where: ['Word', 'وب'], text: 'نقل‌قول‌ها و بلوک پرامپت روی زمینهٔ `paper`، با نوار کناری `accent` در سمت راست.' },
    { id: 'HO.marks', where: ['وب'], text: 'یک نشان برای همه‌چیز: لوگو، favicon و تصویر کوچک بالای سربرگ. نشان متنی یا نشان جدا برای سری‌ها نداریم؛ اگر در اپ نشانهٔ سری لازم شد، فقط رنگ عوض می‌شود، نه شکل، و favicon همیشه نسخهٔ اصلی می‌ماند.' }
  ],
  svgs: {
    logo: {
      alt: 'نشان Lens EFL',
      file: 'assets/brand/lens-efl-mark.svg',
      note: 'نسخهٔ روشن — قاب سرمه‌ای `#1D2B45`، عدسی سبز-آبی `#1FA3A0`. تنها نشان مجموعه: بالای سربرگ هر دو سری، در README و هر جای روشن. دو عدسیِ هم‌پوشان فارسی و انگلیسی‌اند و هم‌پوشانیِ سبز-آبی جایی است که به هم می‌رسند. بازطراحی یا تغییر سبک ممنوع.',
      svg: '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" role=\"img\" aria-label=\"Lens EFL\"><path d=\"M24 15.2A11 11 0 0 1 24 31.3A11 11 0 0 1 24 15.2Z\" fill=\"#1FA3A0\"/><g fill=\"none\" stroke=\"#1D2B45\" stroke-width=\"4\" stroke-linecap=\"round\"><circle cx=\"16.5\" cy=\"23.25\" r=\"11\"/><circle cx=\"31.5\" cy=\"23.25\" r=\"11\"/><path d=\"M6.2 19.45L2.5 13.75M41.8 19.45L45.5 13.75\"/></g></svg>\n'
    },
    'logo.dark': {
      alt: 'نشان Lens EFL — نسخهٔ تیره',
      file: 'assets/brand/lens-efl-mark-dark.svg',
      note: 'نسخهٔ تیره — قاب استخوانی `#F2F1EC`، عدسی `#2BB8B4`. فقط روی زمینهٔ تیره. جزوه‌ها همیشه نسخهٔ روشن را به کار می‌برند.',
      svg: '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" role=\"img\" aria-label=\"Lens EFL\"><path d=\"M24 15.2A11 11 0 0 1 24 31.3A11 11 0 0 1 24 15.2Z\" fill=\"#2BB8B4\"/><g fill=\"none\" stroke=\"#F2F1EC\" stroke-width=\"4\" stroke-linecap=\"round\"><circle cx=\"16.5\" cy=\"23.25\" r=\"11\"/><circle cx=\"31.5\" cy=\"23.25\" r=\"11\"/><path d=\"M6.2 19.45L2.5 13.75M41.8 19.45L45.5 13.75\"/></g></svg>\n'
    },
    favicon: {
      alt: 'favicon Lens EFL',
      file: 'assets/brand/favicon.svg',
      note: 'نسخهٔ تطبیقی برای اپ و صفحهٔ وب؛ با `prefers-color-scheme` به رنگ‌های تیره می‌رود. پیوند: `<link rel="icon" href="favicon.svg" type="image/svg+xml">`. Word و نمایشگرهای Markdown CSS درونی آن را نادیده می‌گیرند، پس در جزوه به کار نمی‌رود.',
      svg: '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><style>.lens{fill:#1FA3A0}.frame{stroke:#1D2B45}@media (prefers-color-scheme:dark){.lens{fill:#2BB8B4}.frame{stroke:#F2F1EC}}</style><path d=\"M24 15.2A11 11 0 0 1 24 31.3A11 11 0 0 1 24 15.2Z\" class=\"lens\"/><g class=\"frame\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\"><circle cx=\"16.5\" cy=\"23.25\" r=\"11\"/><circle cx=\"31.5\" cy=\"23.25\" r=\"11\"/><path d=\"M6.2 19.45L2.5 13.75M41.8 19.45L45.5 13.75\"/></g></svg>\n'
    }
  }
};
