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
| Vazirmatn | همهٔ متن فارسی و انگلیسی جزوه در PDF و Word ساختهٔ Kelk (قلم پیش‌فرض Kelk)؛ در وب برای فارسی | Word · PDF · Kelk · وب | در PDF و Word جاسازی می‌شود، پس نصبش لازم نیست؛ Tahoma نه |
| Source Serif 4 | متن انگلیسی در صفحهٔ وب | وب | زیرمجموعهٔ خودمیزبان |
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

![نشان Lens EFL](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkxlbnMgRUZMIj48cGF0aCBkPSJNMjQgMTUuMkExMSAxMSAwIDAgMSAyNCAzMS4zQTExIDExIDAgMCAxIDI0IDE1LjJaIiBmaWxsPSIjMUZBM0EwIi8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMUQyQjQ1IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTYuNSIgY3k9IjIzLjI1IiByPSIxMSIvPjxjaXJjbGUgY3g9IjMxLjUiIGN5PSIyMy4yNSIgcj0iMTEiLz48cGF0aCBkPSJNNi4yIDE5LjQ1TDIuNSAxMy43NU00MS44IDE5LjQ1TDQ1LjUgMTMuNzUiLz48L2c+PC9zdmc+Cg==)

نسخهٔ روشن — قاب سرمه‌ای `#1D2B45`، عدسی سبز-آبی `#1FA3A0`. تنها نشان مجموعه: بالای سربرگ هر دو سری، در README و هر جای روشن. دو عدسیِ هم‌پوشان فارسی و انگلیسی‌اند و هم‌پوشانیِ سبز-آبی جایی است که به هم می‌رسند. بازطراحی یا تغییر سبک ممنوع.

### `logo.dark`

![نشان Lens EFL — نسخهٔ تیره](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkxlbnMgRUZMIj48cGF0aCBkPSJNMjQgMTUuMkExMSAxMSAwIDAgMSAyNCAzMS4zQTExIDExIDAgMCAxIDI0IDE1LjJaIiBmaWxsPSIjMkJCOEI0Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRjJGMUVDIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTYuNSIgY3k9IjIzLjI1IiByPSIxMSIvPjxjaXJjbGUgY3g9IjMxLjUiIGN5PSIyMy4yNSIgcj0iMTEiLz48cGF0aCBkPSJNNi4yIDE5LjQ1TDIuNSAxMy43NU00MS44IDE5LjQ1TDQ1LjUgMTMuNzUiLz48L2c+PC9zdmc+Cg==)

نسخهٔ تیره — قاب استخوانی `#F2F1EC`، عدسی `#2BB8B4`. فقط روی زمینهٔ تیره. جزوه‌ها همیشه نسخهٔ روشن را به کار می‌برند.

### `favicon`

![favicon Lens EFL](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHN0eWxlPi5sZW5ze2ZpbGw6IzFGQTNBMH0uZnJhbWV7c3Ryb2tlOiMxRDJCNDV9QG1lZGlhIChwcmVmZXJzLWNvbG9yLXNjaGVtZTpkYXJrKXsubGVuc3tmaWxsOiMyQkI4QjR9LmZyYW1le3N0cm9rZTojRjJGMUVDfX08L3N0eWxlPjxwYXRoIGQ9Ik0yNCAxNS4yQTExIDExIDAgMCAxIDI0IDMxLjNBMTEgMTEgMCAwIDEgMjQgMTUuMloiIGNsYXNzPSJsZW5zIi8+PGcgY2xhc3M9ImZyYW1lIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTYuNSIgY3k9IjIzLjI1IiByPSIxMSIvPjxjaXJjbGUgY3g9IjMxLjUiIGN5PSIyMy4yNSIgcj0iMTEiLz48cGF0aCBkPSJNNi4yIDE5LjQ1TDIuNSAxMy43NU00MS44IDE5LjQ1TDQ1LjUgMTMuNzUiLz48L2c+PC9zdmc+Cg==)

نسخهٔ تطبیقی برای اپ و صفحهٔ وب؛ با `prefers-color-scheme` به رنگ‌های تیره می‌رود. پیوند: `<link rel="icon" href="favicon.svg" type="image/svg+xml">`. Word و نمایشگرهای Markdown CSS درونی آن را نادیده می‌گیرند، پس در جزوه به کار نمی‌رود.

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
| `HO.font` | Word · Kelk | قلم کل سند Vazirmatn؛ پرامپت‌ها هم، چون Word قلم کد جدا ندارد. |
| `HO.progress` | Word · وب | رنگ نویسه‌های نوار پیشرفت از جدول «نوار پیشرفت» همین سند؛ خانهٔ جاری پررنگ است و در Markdown هم پررنگ می‌آید. |
| `HO.logo` | Word · Kelk · وب | نشان سربرگ همان `logo` (نسخهٔ روشن) است، 48 پیکسل، در Word حدود 1.3 سانتی‌متر؛ SVG است و Kelk مستقیم می‌پذیرد. در وب favicon از `favicon` می‌آید. نشان در 32 پیکسل کاملاً خواناست و در 16 پیکسل دسته‌ها محو می‌شوند — پذیرفته‌شده. |
| `HO.tables` | Word · وب | سطر سرستون جدول‌ها با `paper` و خط جدول با `line`؛ جدول نقشهٔ جزوه ستون جزوهٔ جاری را پررنگ دارد. |
| `HO.quote` | Word · وب | نقل‌قول‌ها و بلوک پرامپت روی زمینهٔ `paper`، با نوار کناری `accent` در سمت راست. |
| `HO.marks` | وب | یک نشان برای همه‌چیز: لوگو، favicon و تصویر کوچک بالای سربرگ. نشان متنی یا نشان جدا برای سری‌ها نداریم؛ اگر در اپ نشانهٔ سری لازم شد، فقط رنگ عوض می‌شود، نه شکل، و favicon همیشه نسخهٔ اصلی می‌ماند. |
