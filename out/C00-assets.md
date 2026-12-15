**لنز — Lens EFL**

*سند کاری برای نویسنده و ویراستار، نه برای فراگیر*

---

# نشان‌ها و تصویرها — Marks & Images

تصویرهای ثابت، رنگ‌ها و قلم‌های مجموعه. Markdown فقط متن را منتقل می‌کند؛ رنگ، قلم و اندازهٔ تصویر در Word, Kelk یا صفحهٔ وب اعمال می‌شوند. این فایل تنها جای ثبت آن‌هاست تا پس از تبدیل فراموش نشوند.

## رنگ‌ها — Colors

کد رنگ‌ها متن است، نه رنگ؛ Markdown رنگ منتقل نمی‌کند. پیش‌نمایش رنگی در زبانهٔ «نشان‌ها و رنگ‌ها»ی build.html است.

| Id | نام | کد | کاربرد | کجا |
|---|---|---|---|---|
| `brand.navy` | سرمه‌ای نشان — Brand Navy | `#1D2B45` | قاب نشان روشن | SVG |
| `brand.teal` | سبز-آبی نشان — Brand Teal | `#1FA3A0` | عدسی نشان روشن؛ تضاد با سفید حدود 3:1، کمینهٔ مجاز گرافیک — روشن‌ترش نکن | SVG |
| `brand.paper` | استخوانی نشان — Brand Off-white | `#F2F1EC` | قاب نشان تیره | SVG |
| `brand.teal-dark` | سبز-آبی نشان تیره — Brand Teal (dark) | `#2BB8B4` | عدسی نشان تیره | SVG |
| `ink` | جوهر — Ink | `#1E2A2F` | متن اصلی و عنوان‌ها | Word · وب · SVG |
| `accent` | سبز-آبی — Teal | `#1F6F8B` | رنگ شاخص مجموعه: زمینهٔ لوگو، پیوندها، و عنوان‌های H1 و H2 | Word · وب · SVG |
| `muted` | خاکستری — Muted | `#5F6F74` | نیمهٔ انگلیسی عنوان‌ها، زیرنویس جدول و متن کم‌اهمیت | Word · وب · SVG |
| `paper` | زمینه — Paper | `#F3F6F5` | زمینهٔ نقل‌قول، بلوک پرامپت و سطر سرستون جدول | Word · وب |
| `line` | خط — Rule | `#D3DCDB` | خط جدول و خط جداکنندهٔ افقی | Word · وب |
| `G` | سری گرامر — Grammar Series | `#1F6F8B` | نشان سری G و خانهٔ جاری نوار پیشرفت در جزوه‌های گرامر؛ عمداً همان رنگ شاخص است | Word · وب · SVG |
| `P` | سری تلفظ — Pronunciation Series | `#8A4B9B` | نشان سری P و خانهٔ جاری نوار پیشرفت در جزوه‌های تلفظ | Word · وب · SVG |
| `done` | تمام‌شده — Done | `#9DBFCB` | جزوه‌های پشت سر در نوار پیشرفت | Word · وب |
| `future` | جلوتر (زمینه) — Ahead (fill) | `#E4EAE9` | زمینهٔ خانه‌های جلوتر در نسخهٔ تصویری وب؛ برای متن روی کاغذ سفید بسیار کم‌رنگ است — به جایش `progress.future` | وب |

## قلم‌ها — Fonts

| قلم | کاربرد | کجا | یادداشت |
|---|---|---|---|
| Sahel | همهٔ متن فارسی و انگلیسی جزوه در PDF و Word ساختهٔ Kelk؛ در وب برای فارسی (D-046) | Word · PDF · Kelk · وب | در PDF و Word جاسازی می‌شود و در وب از `assets/fonts/` می‌آید، پس نصبش لازم نیست؛ Tahoma نه |
| Lens Serif | متن انگلیسی در صفحهٔ وب | وب | Source Serif 4 که به وزن‌ها و حروف لاتین سایت بریده و به نام Lens Serif شده (D-047)؛ در `assets/fonts/` |
| JetBrains Mono | پرامپت‌ها، کد و Idها در صفحهٔ وب | وب | زیرمجموعهٔ خودمیزبان |

## رنگ‌های جلد — Cover Colors

رنگ‌های جلد هر جزوه و سربرگ صفحه‌های PDF و Word (D-038). خنثی‌ها برای هر دو سری؛ هر سری یک خانواده: `dark` خانهٔ شماره و جزوهٔ جاری در نوار جزوه‌ها، `hero` خانهٔ عنوان، `accent` نام لاتین، شعار، خط کنار نسخه، رایانامه و خط زیر سربرگ صفحه‌ها، `light` جزوه‌های پشت سر، و `steps` خط بالای هر پنج جزوه به ترتیب.

| نقش | `G` | `P` |
|---|---|---|
| `dark` | `#136F6D` | `#1D2B45` |
| `hero` | `#1FA3A0` | `#F2B13C` |
| `accent` | `#137A78` | `#B5760F` |
| `light` | `#E6F6F5` | `#FBEFD3` |
| `number` | `#FFFFFF` | `#F2B13C` |
| `title` | `#FFFFFF` | `#1D2B45` |
| `soft` | `#E6F6F5` | `#4A3A12` |
| `current` | `#FFFFFF` | `#F2B13C` |
| `steps` | `#A8DEDB` `#6CC6C2` `#1FA3A0` `#168684` `#0E6664` | `#F8DA93` `#F2B13C` `#D9922A` `#B5760F` `#8A5709` |

| خنثی | رنگ |
|---|---|
| `ink` | `#1D2B45` |
| `slate` | `#3C4A63` |
| `muted` | `#7A8496` |
| `rule` | `#D5DAE1` |
| `panel` | `#F5F7F9` |
| `paper` | `#FFFFFF` |

## نشان‌های ثابت — Fixed Marks

### `logo`

![نشان Lens EFL](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkxlbnMgRUZMIj48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHJ4PSIxMSIgZmlsbD0iIzBGNTU2MCIvPjxnIHRyYW5zZm9ybT0ibWF0cml4KC44IDAgMCAuOCA0LjggNC44KSI+PHBhdGggZD0iTTI0IDE1LjJBMTEgMTEgMCAwIDEgMjQgMzEuM0ExMSAxMSAwIDAgMSAyNCAxNS4yWiIgZmlsbD0iI0ZGNkE0RCIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSI0LjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTYuNSIgY3k9IjIzLjI1IiByPSIxMSIvPjxjaXJjbGUgY3g9IjMxLjUiIGN5PSIyMy4yNSIgcj0iMTEiLz48cGF0aCBkPSJNNi4yIDE5LjQ1TDIuNSAxMy43NU00MS44IDE5LjQ1TDQ1LjUgMTMuNzUiLz48L2c+PC9nPjwvc3ZnPg==)

کاشی گوشه‌گرد Ocean Teal `#0F5560` با عینک سفید و هم‌پوشانی Coral `#FF6A4D` (D-045). تنها نشان مجموعه، یکی برای زمینهٔ روشن و تیره: بالای سربرگ و جلد هر دو سری، README، سایت و favicon. دو عدسی دو زبان‌اند و هم‌پوشانی جایی است که فارسی کمک می‌کند انگلیسی دیده شود. بازطراحی یا تغییر رنگ فقط با تصمیم تازه.

### `favicon`

![favicon Lens EFL](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMTEiIGZpbGw9IiMwRjU1NjAiLz48ZyB0cmFuc2Zvcm09Im1hdHJpeCguOCAwIDAgLjggNC44IDQuOCkiPjxwYXRoIGQ9Ik0yNCAxNS4yQTExIDExIDAgMCAxIDI0IDMxLjNBMTEgMTEgMCAwIDEgMjQgMTUuMloiIGZpbGw9IiNGRjZBNEQiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iNC42IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxjaXJjbGUgY3g9IjE2LjUiIGN5PSIyMy4yNSIgcj0iMTEiLz48Y2lyY2xlIGN4PSIzMS41IiBjeT0iMjMuMjUiIHI9IjExIi8+PHBhdGggZD0iTTYuMiAxOS40NUwyLjUgMTMuNzVNNDEuOCAxOS40NUw0NS41IDEzLjc1Ii8+PC9nPjwvZz48L3N2Zz4=)

همان نشان، بی برچسب دسترسی‌پذیری؛ کاشی در هر دو تم مرورگر خواناست، پس نسخهٔ تطبیقی لازم نیست. پیوند: `<link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml">`.

## جدول‌های ساختنی — Generated Tables

### نوار پیشرفت — Progress Bar

نوار پیشرفت در Markdown فقط نویسه است و بدون رنگ هم خواناست: سه وضعیت با سه نویسهٔ متفاوت و نشانه‌های ✓ و ◀ از هم جدا می‌شوند. رنگ متن این نویسه‌ها پس از تبدیل اعمال می‌شود.

| جزوهٔ 1 | **جزوهٔ 2** | جزوهٔ 3 | جزوهٔ 4 | جزوهٔ 5 |
|---|---|---|---|---|
| █████ ✓ | **▓▓▓▓▓ ◀** | ░░░░░ | ░░░░░ | ░░░░░ |

| Id | وضعیت | نویسه | رنگ متن | پررنگ | یادداشت |
|---|---|---|---|---|---|
| `done` | تمام‌شده — Done | `█████ ✓` | `#9DBFCB` | — | — |
| `currentG` | جاری، سری گرامر — Current, Grammar | `▓▓▓▓▓ ◀` | `#1F6F8B` | بله | — |
| `currentP` | جاری، سری تلفظ — Current, Pronunciation | `▓▓▓▓▓ ◀` | `#8A4B9B` | بله | — |
| `future` | جلوتر — Ahead | `░░░░░` | `#B8C4C3` | — | کمی تیره‌تر از `future` تا روی کاغذ سفید خوانا بماند |

## پس از تبدیل — After Conversion

آنچه Markdown منتقل نمی‌کند و باید در مقصد اعمال شود:

| Id | کجا | کار |
|---|---|---|
| `HO.digits` | Word · Kelk | رقم‌ها لاتین می‌مانند (`C.TYP.01`)؛ اگر Word یا قلم آن‌ها را فارسی نشان داد، تنظیم «Numeral» سند را روی Context یا Arabic بگذار، نه Hindi. |
| `HO.font` | Word · Kelk | قلم کل سند Sahel؛ پرامپت‌ها هم، چون Word قلم کد جدا ندارد. |
| `HO.progress` | Word · وب | رنگ نویسه‌های نوار پیشرفت از جدول «نوار پیشرفت» همین سند؛ خانهٔ جاری پررنگ است و در Markdown هم پررنگ می‌آید. |
| `HO.logo` | Word · Kelk · وب | نشان سربرگ و جلد همان `logo` است، 48 پیکسل، در Word حدود 1.3 سانتی‌متر؛ SVG است و Kelk مستقیم می‌پذیرد. کاشی رنگی است، پس روی زمینهٔ روشن و تیره یکسان دیده می‌شود؛ در 16 پیکسل هم عینک خواناست. |
| `HO.tables` | Word · وب | سطر سرستون جدول‌ها با `paper` و خط جدول با `line`؛ جدول نقشهٔ جزوه ستون جزوهٔ جاری را پررنگ دارد. |
| `HO.quote` | Word · وب | نقل‌قول‌ها و بلوک پرامپت روی زمینهٔ `paper`، با نوار کناری `accent` در سمت راست. |
| `HO.marks` | وب | یک نشان برای همه‌چیز: لوگو، favicon و تصویر کوچک بالای سربرگ. نشان متنی یا نشان جدا برای سری‌ها نداریم؛ اگر در اپ نشانهٔ سری لازم شد، فقط رنگ عوض می‌شود، نه شکل، و favicon همیشه نسخهٔ اصلی می‌ماند. |
