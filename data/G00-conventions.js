/* G00-conventions.js — قواعد اختصاصی سری گرامر — Grammar Series Conventions
 * فقط آنچه مختص گرامر است. هر قاعدهٔ مشترک در C00 است و اینجا تکرار نمی‌شود.
 */
window.EFL = window.EFL || {};
EFL.files = EFL.files || {};
EFL.files['G00'] = {
  id: 'G00',
  kind: 'conventions',
  series: 'G',
  file: 'G00-conventions',
  version: '2.2.0',
  updated: '2026-10-07',
  title: { fa: 'قواعد سری گرامر', en: 'Grammar Series Conventions' },
  audienceNote: 'سند کاری برای نویسنده و ویراستار، نه برای فراگیر',

  intro: [
    'این سند فقط قواعدی را نگه می‌دارد که مختص پنج جزوهٔ گرامر است. هر قاعدهٔ مشترک — تایپوگرافی، عنوان‌ها، بلوک‌ها، اصطلاح‌نامه، پرامپت‌ها — در `C00` است و اینجا تکرار نمی‌شود.',
    'جزوه‌های گرامر پیش‌نیاز جزوه‌های تلفظ‌اند. هر جا گرامر به صدا اشاره می‌کند، فقط تا جایی پیش می‌رود که برای فهم همان ساختار لازم است و بقیه را به سری P می‌سپارد.'
  ],

  /* ───────────── جزوه‌ها ───────────── */
  /* فهرست جزوه‌ها و درس‌ها در کاتالوگ registry.js است — تنها مرجع. */

  naming: [
    { id: 'G.NAM.01', title: { fa: 'عنوان جزوه', en: 'Handbook Title' }, text: 'H1 هر جزوه نام سری را صریح دارد، چون حالا دو سری داریم: «جزوهٔ گرامر 2: موتور پایه — Grammar Handbook 2: The Core Engine».', check: true },
    { id: 'G.NAM.02', title: { fa: 'ارجاع درون‌سری', en: 'In-Series References' }, text: 'ارجاع از یک جزوهٔ گرامر به جزوهٔ گرامر دیگر کوتاه رندر می‌شود («جزوهٔ 3»)؛ ارجاع میان دو سری کامل («جزوهٔ تلفظ 2»).', check: true },
    { id: 'G.NAM.03', title: { fa: 'شماره‌گذاری', en: 'Numbering' }, text: 'درس‌ها در چهار جزوهٔ آموزشی پیوسته‌اند، از 1 تا 29. بخش‌های جزوهٔ مبانی «0.n» شماره می‌گیرند — «درس صفر» پیش از درس 1 — تا با بلوک‌های درس برخورد نکنند. بلوک‌های هر درس «درس.جایگاه» شماره می‌گیرند، و جایگاه ثابت است: ⚠️ همیشه x.8 است، حتی اگر بلوک‌های اختیاری پیش از آن نباشند. زیرعنوان‌های درون بلوک شمارهٔ یک‌قسمتی می‌گیرند؛ تمرین‌ها حرف الفبا را نگه می‌دارند.', check: true }
  ],

  /* ───────────── مبحث‌های مارپیچ و نردبان ───────────── */
  topicsIntro: 'هر درس در کاتالوگ با مبحث‌هایش برچسب می‌خورد: «intro» جایی که مبحث معرفی می‌شود و «extend» جایی که کامل‌تر می‌شود. سطر «در مسیر مارپیچ» زیر قاعدهٔ هر درس، و جدول مارپیچ جزوهٔ مبانی، از همین برچسب‌ها ساخته می‌شوند. در جدول زیر، شمارهٔ پررنگ درس معرفی است.',
  topics: [
    { id: 'TP.be', lucide: 'equal', title: { fa: 'فعل *be*', en: 'The Verb be' } },
    { id: 'TP.nouns', lucide: 'box', title: { fa: 'اسم و جمع', en: 'Nouns & Plurals' } },
    { id: 'TP.articles', lucide: 'tag', title: { fa: 'حرف تعریف', en: 'Articles' } },
    { id: 'TP.pronouns', lucide: 'user', title: { fa: 'ضمیر', en: 'Pronouns' } },
    { id: 'TP.possession', lucide: 'link-2', title: { fa: 'مالکیت و اضافه', en: 'Possession & Ezafe' } },
    { id: 'TP.adjectives', lucide: 'palette', title: { fa: 'صفت', en: 'Adjectives' } },
    { id: 'TP.adverbs', lucide: 'gauge', title: { fa: 'قید', en: 'Adverbs' } },
    { id: 'TP.present', lucide: 'circle-dot', title: { fa: 'زمان حال', en: 'Present Tenses' } },
    { id: 'TP.past', lucide: 'history', title: { fa: 'زمان گذشته', en: 'Past Tenses' } },
    { id: 'TP.future', lucide: 'arrow-right', title: { fa: 'آینده', en: 'The Future' } },
    { id: 'TP.perfect', lucide: 'check-check', title: { fa: 'حال کامل', en: 'Present Perfect' } },
    { id: 'TP.questions', lucide: 'circle-help', title: { fa: 'سؤال و منفی', en: 'Questions & Negatives' } },
    { id: 'TP.modals', lucide: 'key', title: { fa: 'افعال وجهی', en: 'Modal Verbs' } },
    { id: 'TP.prepositions', lucide: 'map-pin', title: { fa: 'حرف اضافه', en: 'Prepositions' } },
    { id: 'TP.quantity', lucide: 'hash', title: { fa: 'عدد و مقدار', en: 'Numbers & Quantity' } },
    { id: 'TP.verbforms', lucide: 'git-branch', title: { fa: 'صورت‌های فعل', en: 'Verb Forms' } },
    { id: 'TP.clauses', lucide: 'workflow', title: { fa: 'بند و اتصال جمله‌ها', en: 'Clauses & Linking' } },
    { id: 'TP.passive', lucide: 'refresh-cw', title: { fa: 'مجهول', en: 'The Passive' } },
    { id: 'TP.functions', lucide: 'message-circle', title: { fa: 'زبان کارکردی و ادب', en: 'Functional Language & Politeness' } }
  ],
  rungs: [
    { id: 'word', title: { fa: 'واژه', en: 'Word' } }, { id: 'phrase', title: { fa: 'گروه', en: 'Phrase' } },
    { id: 'clause', title: { fa: 'بند', en: 'Clause' } }, { id: 'sentence', title: { fa: 'جمله', en: 'Sentence' } }
  ],

  /* ───────────── اسکلت درس ───────────── */
  skeletonIntro: 'هر درس گرامر بلوک‌های زیر را به همین ترتیب دارد. عنوان بلوک‌ها از رجیستری `C00` می‌آید.',
  skeleton: [
    { block: 'why', num: 1, status: 'required' },
    { block: 'cando', num: 2, status: 'required' },
    { block: 'window', num: 3, status: 'required' },
    { block: 'notice', num: 4, status: 'required' },
    { block: 'rule', num: 5, status: 'required' },
    { block: 'contrast', num: 6, status: 'optional', when: 'وقتی یک صورت فارسی به چند صورت انگلیسی نگاشت می‌شود' },
    { block: 'fuller', num: 7, status: 'optional', when: 'از جزوهٔ 3 به بعد، برای کامل‌کردن قاعدهٔ ساده‌شدهٔ قبلی', handbooks: ['G03', 'G04', 'G05'] },
    { block: 'pitfall', num: 8, status: 'required' },
    { block: 'mnemonic', num: 9, status: 'optional', when: 'فقط جایی که واقعاً کمک می‌کند' },
    { block: 'sound', num: 10, status: 'optional', when: 'وقتی ساختار درس در گفتار واقعی شکل دیگری می‌گیرد' },
    { block: 'spoken', num: 11, status: 'optional', when: 'وقتی ساختار درس صورت محاوره‌ای و رسمی متفاوت دارد' },
    { block: 'practice', num: 12, status: 'required' },
    { block: 'output', num: 13, status: 'required' },
    { block: 'wordbank', num: 14, status: 'required' },
    { block: 'ai', num: 15, status: 'required' },
    { block: 'selfcheck', num: 16, status: 'required' },
    { block: 'key', num: 17, status: 'required', derived: true }
  ],

  /* ───────────── قواعد بلوک‌ها ───────────── */
  blockRules: [
    { id: 'G.WIN.01', block: 'window', title: { fa: 'نوع تفاوت', en: 'Contrast Type' }, text: 'بلوک 🪟 دست‌کم یک نوع تفاوت را با نام می‌گوید (یکی از پنج نوع `C00`) و دلیلش را از خودِ فارسی می‌آورد. همین نوع‌ها در فیلد `contrast` بلوک هم ثبت می‌شوند.', check: true },
    { id: 'G.WIN.02', block: 'window', title: { fa: 'رسمی و محاوره', en: 'Formal and Colloquial' }, text: 'هر مثال فارسی که صورت رسمی و محاوره‌اش فرق دارد، هر دو را نشان می‌دهد (`C.REG.01`). اگر منبع خطا محاوره است، صریح گفته می‌شود.', check: true },
    { id: 'G.WIN.03', block: 'window', title: { fa: 'ارجاع به دستور فارسی', en: 'Link to Persian Grammar' }, text: 'هر ابزار دستور فارسی که در بلوک 🪟 به کار می‌رود — کسرهٔ اضافه، پی‌بست، شناسه، «را»، یای نکره — با ارجاع اصطلاح می‌آید و به بخش «دستور فارسی‌ای که بلدی ولی نمی‌بینی» در جزوهٔ 1 وصل است.', check: true },
    { id: 'G.SND.01', block: 'sound', title: { fa: 'دامنهٔ نکتهٔ تلفظ', en: 'Sound Note Scope' }, text: 'بلوک 🔊 فقط می‌گوید ساختار همین درس در گفتار واقعی چه شکلی می‌شود — کاهش، ادغام، بی‌تکیه‌شدن. تولید صدا را آموزش نمی‌دهد؛ آن کار سری P است.', check: false },
    { id: 'G.SND.02', block: 'sound', title: { fa: 'تقریب با خط فارسی', en: 'Persian-Script Hints' }, text: 'تقریب با خط فارسی («شبیه دیجو شنیده می‌شود») فقط برای شناخت گفتار پیوسته مجاز است، کم و با واژهٔ «شبیه». برای صداهایی که فارسی ندارد (*th*, *w*، واکهٔ *cat* در برابر *cup*) هرگز.', check: true },
    { id: 'G.SND.03', block: 'sound', title: { fa: 'پیوند به درس تلفظ', en: 'Link to the Pronunciation Lesson' }, text: 'هر بلوک 🔊 با یک سطر 🔗 تمام می‌شود که درس یا درس‌های تلفظ همان پدیده را نام می‌برد. این سطر از `P00.soundMap` ساخته می‌شود و نویسنده آن را نمی‌نویسد؛ `P.MAP.01` کامل‌بودن نگاشت را می‌سنجد.', check: true, derived: true },
    { id: 'G.SPK.01', block: 'spoken', title: { fa: 'گفتار و نوشتار', en: 'Spoken and Written' }, text: 'بلوک 💬 تفاوت دستوری صورت گفتاری و نوشتاری را با برچسب‌های `C00` نشان می‌دهد و همیشه دو ستون دارد: «بشناس» و «کِی خودت بگو». فراگیر صورت محاوره‌ای را باید بشناسد؛ کِی تولیدش کند، صریح گفته می‌شود.', check: true },
    { id: 'G.PIT.01', block: 'pitfall', title: { fa: 'جدول دام', en: 'Pitfall Table' }, text: 'جدول دام از رکوردهای دام ساخته می‌شود و چهار ستون دارد: کد، غلط، درست، چرا. ستون «غلط» پیش از «درست» است (`C.PIT.02`).', check: true },
    { id: 'G.PRC.01', block: 'practice', title: { fa: 'بندهای اجباری', en: 'Required Bands' }, text: 'هر درس — نه واحد مرور — دست‌کم یک بند rank 1، دقیقاً یک بند ترجمهٔ معکوس و دقیقاً یک بند آزاد دارد. در هر بند ترجمهٔ معکوس دست‌کم نیمی از اقلام یک دام را با کد فعال می‌کنند؛ بقیه جملهٔ «کنترل»اند — جایی که فارسی کمک می‌کند یا نکتهٔ غیر دامی درس تمرین می‌شود — و راهنمای کوتاه یا ستون «چرا» دارند. نسبت بیشتر از این، تمرین را به شکار دام تبدیل می‌کند و فراگیر جملهٔ عادی را فراموش می‌کند.', check: true },
    { id: 'G.WB.01', block: 'wordbank', title: { fa: 'واژگان درس', en: 'Word Bank' }, text: 'هر واژه یک Id، معنی، نوع کلمه و موضوع (از رجیستری موضوع‌های `C00`) دارد؛ مترادف با `=` و متضاد با `↔`. واژه‌ای که در درس بعدی دوباره می‌آید — معمولاً با نکتهٔ تازه، مثل *cheap* و *cheaper* — رکورد تکراری نمی‌سازد؛ با `{ref}` می‌آید و فقط نکتهٔ تازه‌اش را دارد. ضمیمهٔ واژگان موضوعی از همین فیلدها ساخته می‌شود.', check: true },
    { id: 'G.SLF.01', block: 'selfcheck', title: { fa: 'خودسنجی', en: 'Self-check' }, text: 'دقیقاً پنج قلم، هرکدام یک توانایی قابل‌آزمون که با «بتوانی» شروع شود.', check: true },
    { id: 'G.AI.01', block: 'ai', title: { fa: 'پرامپت درس', en: 'Lesson Prompts' }, text: 'یک یا دو پرامپت از الگوهای `C00`، هرکدام با سه پرسش راهنمای `C.PRM.02`. ارجاع به بند تمرین فقط با نشانهٔ ارجاع.', check: true }
  ],

  /* ───────────── نشانه‌گذاری تکیه ───────────── */
  stressIntro: 'جزوه‌های گرامر هیچ نظام آوانویسی ندارند — نه IPA و نه بازنویسی. تنها چیزی که علامت می‌خورد جای تکیه است، روی املای واقعی کلمه.',
  stress: [
    { id: 'G.STR.01', title: { fa: 'روی املای واقعی', en: 'On Real Spelling' }, text: 'مرز هجا با hyphen و هجای پرتکیه پررنگ. حروف کلمه دست نمی‌خورند.', ok: ['**WA**-ter · com-**PU**-ter · **RE**-cord · re-**CORD**'], bad: ['WAH-ter'], check: true },
    { id: 'G.STR.02', title: { fa: 'تک‌هجایی', en: 'One Syllable' }, text: 'کلمهٔ تک‌هجایی خط تیره ندارد؛ فقط پررنگ می‌شود.', ok: ['*a red **CAR***'], bad: ['*a red **CAR**-*'], check: true },
    { id: 'G.STR.03', title: { fa: 'کانال متن ساده', en: 'Plain-Text Channel' }, text: 'در هر چیزی که فراگیر تایپ یا کپی می‌کند — پرامپت، ورودی اپ — حروف بزرگ جای پررنگی را می‌گیرد.', ok: ['`re-CORD`'], bad: ['`**RE**-cord`'], check: true },
    { id: 'G.STR.04', title: { fa: 'بدون آوانویسی', en: 'No Transcription' }, text: 'هیچ IPA و هیچ بازنویسی در جزوه‌های گرامر نمی‌آید. نظام نوشتن صدا در جزوه‌های تلفظ ساخته می‌شود.', ok: [], bad: ['`/ˈwɔːtər/` در متن آموزشی'], check: true }
  ],

  /* ───────────── پنج صورت فعل ───────────── */
  verbFormsIntro: 'صورت‌های فعل هم مارپیچی معرفی می‌شوند. اول همان «سه صورت» آشنا که فراگیر از مدرسه می‌شناسد — صورت ساده، صورت گذشته و صورت سوم — چون همتای فارسی روشنی دارند: «رو / رفت / رفته» تقریباً همان *go / went / gone* است. در جزوهٔ 1 فقط همین سه معرفی می‌شوند و دو صورت دیگر (-s و -ing) فقط نام برده می‌شوند. هر صورت در درس خودش کامل می‌شود، و در جزوهٔ 4، پیش از ضمیمهٔ افعال بی‌قاعده، نقشهٔ کامل پنج صورت جمع‌بندی می‌شود. فعل انگلیسی فقط همین پنج صورت را دارد — *be* استثناست و هشت صورت دارد — در حالی که فعل فارسی صورت‌های صرف‌شدهٔ بسیار بیشتری دارد، ولی همه از دو بن و یک صفت مفعولی ساخته می‌شوند.',
  verbForms: [
    { id: 'VF.base', n: 1, examples: { go: 'go', eat: 'eat', see: 'see' }, faAnalogShort: 'بن مضارع: «رو»، «خور»، «بین»', title: { fa: 'صورت ساده', en: 'base form' }, term: 'T.base-form', example: 'go', faAnalog: 'بن مضارع — «رو» در «می‌روم»',
      uses: [
        { fa: 'حال ساده با *I, you, we, they*', lessons: ['G.L05'] },
        { fa: 'بعد از *do / does / did* در منفی و سؤال', lessons: ['G.L06', 'G.L16'] },
        { fa: 'بعد از فعل وجهی', lessons: ['G.L14', 'G.L23'] },
        { fa: 'بعد از *to* در مصدر', lessons: ['G.L24'] },
        { fa: 'جملهٔ امری', lessons: ['G.L08'] }
      ] },
    { id: 'VF.s', n: 2, examples: { go: 'goes', eat: 'eats', see: 'sees' }, title: { fa: 'صورت -s', en: '-s form' }, term: null, example: 'goes', faAnalog: 'شناسهٔ سوم‌شخص — «ـد» در «می‌رود»؛ فارسی هر شش شخص را نشان می‌دهد، انگلیسی فقط همین یکی را',
      uses: [ { fa: 'حال ساده با فاعل سوم‌شخص مفرد', lessons: ['G.L05'] } ] },
    { id: 'VF.ing', n: 3, examples: { go: 'going', eat: 'eating', see: 'seeing' }, title: { fa: 'صورت -ing', en: '-ing form' }, term: null, example: 'going', faAnalog: 'همتای واحد ندارد — «دارم می‌…» برای استمرار، مصدر برای «شنا کردن»',
      uses: [
        { fa: 'زمان‌های استمراری', lessons: ['G.L12', 'G.L17'] },
        { fa: '*be going to* برای آینده', lessons: ['G.L18'] },
        { fa: 'بعد از حرف اضافه و برخی فعل‌ها', lessons: ['G.L24'] }
      ] },
    { id: 'VF.past', n: 4, examples: { go: 'went', eat: 'ate', see: 'saw' }, faAnalogShort: 'بن ماضی: «رفت»، «خورد»، «دید»', title: { fa: 'صورت گذشته', en: 'past form' }, term: null, example: 'went', faAnalog: 'بن ماضی — «رفت»',
      uses: [ { fa: 'گذشتهٔ ساده در جملهٔ مثبت', lessons: ['G.L15', 'G.L16'] } ] },
    { id: 'VF.pp', n: 5, examples: { go: 'gone', eat: 'eaten', see: 'seen' }, faAnalogShort: 'صفت مفعولی: «رفته»، «خورده»، «دیده»', title: { fa: 'صورت سوم', en: 'past participle' }, term: 'T.past-participle', example: 'gone', faAnalog: 'صفت مفعولی — «رفته»',
      uses: [
        { fa: 'حال کامل', lessons: ['G.L21', 'G.L22'] },
        { fa: 'مجهول', lessons: ['G.L28'] },
        { fa: 'صفت: *a broken window*', lessons: [] }
      ] }
  ],
  verbFormRules: [
    { id: 'G.VF.01', title: { fa: 'نام‌گذاری یکدست', en: 'Consistent Naming' }, text: 'در همهٔ جزوه‌ها فقط نام‌های همین رجیستری به کار می‌رود. «صورت سوم» هرگز برای صورت -s به کار نمی‌رود، حتی اگر آن صورت مال سوم‌شخص است؛ برای پرهیز از همین ابهام، صورت دوم «صورت -s» نام دارد.', check: true }
  ],

  /* ───────────── سطر سری در سربرگ ───────────── */
  seriesLine: { fa: 'مجموعهٔ پنج جزوهٔ خودآموز گرامر برای نوجوانان فارسی‌زبان — سطح A1 تا A2+', en: 'A five-handbook self-study grammar series for Persian-speaking teenagers — CEFR A1–A2+' },

  /* ───────────── دامنهٔ ساختار (نشت ساختار) ───────────── */
  scopeIntro: [
    'مارپیچ فقط وقتی کار می‌کند که هر ساختار اولین بار در درس خودش دیده شود. اگر فراگیر در تمرین درس 9 به *was* برخورد کند، یا باید حدس بزند یا جلو بپرد؛ هر دو اعتماد او را به نقشه کم می‌کنند. این بخش ساختارهایی را که شکل ظاهری قابل‌تشخیص دارند به درس معرفی‌شان وصل می‌کند تا checker هر کاربرد زودهنگام را پیدا کند.',
    'تشخیص بر پایهٔ الگوی متنی است و فقط روی انگلیسی کار می‌کند: رشتهٔ تمام‌انگلیسی، و ایتالیک‌های درون متن فارسی. ساختارهایی که شکل ظاهری مطمئنی ندارند یا عمداً زود و به‌صورت تکه به کار می‌روند — *and / but / so*, *because*, *want to*, *I\'d like* — عمداً در فهرست نیستند. قاب‌های حال سادهٔ اول‌شخص و جمع (*I have*, *I know*, *we like*) هم از درس 1 آزادند: درس‌های واژه و گروه بدون فعلی جز *be* جمله نمی‌سازند، و این قاب‌ها از فارسی شفاف‌اند. آنچه درس 5 تازه می‌آورد — *-s* سوم‌شخص و *do / does* — سنجیده می‌شود. الگوها در داده‌اند و در این سند چاپ نمی‌شوند؛ ستون «نمونه» نشان می‌دهد هر کدام چه چیزی را می‌گیرد.',
    'سه راه برای کاربردی که عمدی است: (1) اگر پیش‌نگری آگاهانه است، در همان رشته با `[[lesson:…]]` به درس آن ساختار ارجاع بده — توضیحِ دارای ارجاع گزارش نمی‌شود. (2) اگر یک تکهٔ ثابت است، در فهرست تکه‌ها با درس معرفی‌اش ثبت کن. (3) در غیر این صورت، روی همان رکورد `allow: [\'G.SCP.01\']` بگذار تا تصمیم ویراستار در داده ثبت شود.'
  ],
  scope: {
    fromHandbook: 'G02',
    practiceKeys: ['q', 'a', 'accept', 'sample', 'right'],
    skipKeys: ['wrong', 'title', 'h', 'subtitle', 'head', 'cols', 'short', 'prompt', 'derived', 'scope', 'note', 'syn', 'ant', 'form'],
    exemptUnits: ['START', 'CODES', 'PREREQ', 'IDX', 'TRK', 'SMP', 'BACK', 'NEXT', 'VFM'],
    promptPatterns: ['AI-1', 'AI-5'],
    promptTerms: ['present simple', 'present continuous', 'past simple', 'past continuous', 'the verb be', 'was/were', 'regular verbs', 'imperative', 'can', 'will', 'going to', 'future', 'present perfect', 'modal', 'there is', 'comparative']
  },
  structures: [
    { id: 'ST.present-s', topic: 'TP.present', lesson: 'G.L05', title: { fa: 'حال ساده سوم‌شخص مفرد (-s)', en: 'Present Simple -s' }, ex: 'She **speaks** English.',
      detect: ["\\b(he|she|it|my \\w+|his \\w+|her \\w+)\\s+(has|knows|likes|agrees|lives|wants|needs|goes|works|plays|speaks|loves|thinks|sees|reads|eats|drinks|studies|watches|comes|gets|makes|takes|gives|helps|sleeps|walks|understands|remembers|uses|buys|teaches|learns|writes|meets|calls|starts|finishes|looks|listens|talks|waits|opens|closes|stays|visits|does|doesn['’]t)\\b"] },
    { id: 'ST.imperative', topic: 'TP.functions', lesson: 'G.L08', title: { fa: 'جملهٔ امری', en: 'Imperatives' }, ex: '**Close** the door, please.',
      detect: ["^\\s*(please,?\\s+)?(close|open|sit|stand|come|go|look|listen|read|write|take|give|put|turn|wait|stop|help|tell|bring|show|try|let['’]s|don['’]t\\s+(?!you\\b|they\\b|we\\b|I\\b)\\w+)\\b(?=\\s+\\w|\\s*!)"] },
    { id: 'ST.can', topic: 'TP.modals', lesson: 'G.L14', title: { fa: 'توانایی، اجازه و درخواست', en: 'can / could' }, ex: '**Can** you help me?',
      detect: ["\\b(can|can['’]t|cannot|could|couldn['’]t)\\b"] },
    { id: 'ST.be-past', topic: 'TP.past', lesson: 'G.L15', title: { fa: 'گذشتهٔ فعل «بودن»', en: 'was / were' }, ex: 'She **was** at home.',
      detect: ["\\b(was|were|wasn['’]t|weren['’]t)\\b"] },
    { id: 'ST.past-time', topic: 'TP.past', lesson: 'G.L15', title: { fa: 'قید زمان گذشته', en: 'Past Time Markers' }, ex: 'I saw him **yesterday**.',
      detect: ["\\b(yesterday|ago|last (night|week|weekend|month|year|summer|winter|spring|fall|monday|tuesday|wednesday|thursday|friday|saturday|sunday))\\b"] },
    { id: 'ST.past-ed', topic: 'TP.past', lesson: 'G.L15', title: { fa: 'گذشتهٔ با قاعده', en: 'Regular Past -ed' }, ex: 'We **watched** a film.',
      detect: ["\\b(I|you|he|she|it|we|they)\\s+(?!(?:need|feed|speed|bleed|breed|seed|shed|embed|proceed|exceed|succeed|tired|bored|interested|excited|married|worried|surprised|scared|pleased|confused|annoyed|amazed|relaxed|named|called|closed|crowded|retired|tied)\\b)\\w{2,}ed\\b"] },
    { id: 'ST.past-irregular', topic: 'TP.past', lesson: 'G.L16', title: { fa: 'گذشتهٔ بی‌قاعده', en: 'Irregular Past' }, ex: 'He **went** home.',
      detect: ["(?<!\\b(?:am|is|are|was|were|be|been|being|have|has|had|isn['’]t|aren['’]t)\\s|['’](?:s|re|ve)\\s)\\b(went|saw|ate|came|took|gave|bought|brought|wrote|told|said|knew|thought|found|met|ran|sat|slept|spoke|drank|drove|flew|felt|forgot|paid|sang|swam|taught|understood|won|wore|broke|began|became|built|caught|chose|fell|got|had|made|sent|spent|stood|stole|threw|woke|heard|kept|meant|sold)\\b"] },
    { id: 'ST.did', topic: 'TP.past', lesson: 'G.L16', title: { fa: 'منفی و سؤال گذشته', en: 'did / didn\'t' }, ex: 'When **did** you arrive?',
      detect: ["\\b(did|didn['’]t)\\b"] },
    { id: 'ST.past-cont', topic: 'TP.past', lesson: 'G.L17', title: { fa: 'گذشتهٔ استمراری', en: 'Past Continuous' }, ex: 'I **was reading**.',
      detect: ["\\b(was|were|wasn['’]t|weren['’]t)\\s+(?!(?:boring|interesting|amazing|exciting|surprising|tiring|relaxing|annoying|confusing|shocking|frightening|disappointing|charming|missing)\\b)\\w+ing\\b"] },
    { id: 'ST.while', topic: 'TP.clauses', lesson: 'G.L17', title: { fa: 'همزمانی دو کار', en: 'while' }, ex: 'He called **while** I was cooking.',
      detect: ["\\bwhile\\b"] },
    { id: 'ST.will', topic: 'TP.future', lesson: 'G.L18', title: { fa: 'آینده با پیش‌بینی و تصمیم', en: 'will' }, ex: 'It **will** rain.',
      detect: ["\\b(will|won['’]t)\\b", "['’]ll\\b"] },
    { id: 'ST.going-to', topic: 'TP.future', lesson: 'G.L18', title: { fa: 'آینده با برنامهٔ قبلی', en: 'be going to' }, ex: 'I\'m **going to** visit her.',
      detect: ["(\\b(am|is|are|was|were)|['’](m|s|re))\\s+(not\\s+)?going\\s+to\\s+(be|have|do|make|go|get|see|visit|buy|eat|watch|play|study|travel|stay|take|meet|call|cook|learn|start|leave|come|rain|work|read|write|clean|help|move|tell|ask|try|fly|spend|sleep|change|win|need|wear|bring|give|open|close|use|look|live|sell|join|finish|stop|begin|send|show|wait)\\b"] },
    { id: 'ST.comparative', topic: 'TP.adjectives', lesson: 'G.L19', title: { fa: 'صفت مقایسه‌ای', en: 'Comparatives' }, ex: 'She is **taller than** me.',
      detect: ["\\b(?!(?:rather|other|never|neither|either|number|over|under|after|whether)\\b)\\w+er\\s+than\\b", "\\bmore\\s+(?!than\\b)\\w+\\s+than\\b", "\\b(less\\s+\\w+|better|worse)\\s+than\\b"] },
    { id: 'ST.superlative', topic: 'TP.adjectives', lesson: 'G.L19', title: { fa: 'صفت عالی', en: 'Superlatives' }, ex: 'It\'s **the biggest** city.',
      detect: ["\\bthe\\s+(best|worst|most\\s+\\w+|least\\s+\\w+|(?!(?:rest|west|east|test|guest|nest|chest|interest|forest|contest|request|quest|pest|vest|protest|harvest|honest|modest)\\b)\\w+est)\\b"] },
    { id: 'ST.perfect', topic: 'TP.perfect', lesson: 'G.L21', title: { fa: 'حال کامل', en: 'Present Perfect' }, ex: 'I **have** never **been** there.',
      detect: ["\\b(have|has|haven['’]t|hasn['’]t)\\s+((never|ever|just|already|not|always|recently)\\s+)?(been|gone|seen|done|eaten|had|made|got|gotten|written|taken|given|known|met|heard|bought|lost|found|forgotten|broken|won|spoken|drunk|flown|swum|sung|become|begun|chosen|driven|ridden|said|told|thought|sent|spent|taught|understood|\\w+ed)\\b",
        "['’]ve\\s+((never|ever|just|already|not)\\s+)?(been|gone|seen|done|eaten|had|made|written|\\w+ed)\\b",
        "\\b(have|has)\\s+(you|he|she|they|we|it)\\s+(ever|never|already|just)\\b"] },
    { id: 'ST.modal-advice', topic: 'TP.modals', lesson: 'G.L23', title: { fa: 'الزام و توصیه', en: 'should / must / have to / might' }, ex: 'You **should** rest.',
      detect: ["\\b(should|shouldn['’]t|must|mustn['’]t|might)\\b", "\\b(have|has|had)\\s+to\\s+(?!(?:the|a|an|my|your|his|her|our|their|school|work)\\b)\\w+"] },
    { id: 'ST.if', topic: 'TP.clauses', lesson: 'G.L25', title: { fa: 'جملهٔ شرطی', en: 'if-clauses' }, ex: 'We stay home **if** it rains.',
      detect: ["\\bif\\b"] },
    { id: 'ST.subordinate', topic: 'TP.clauses', lesson: 'G.L25', title: { fa: 'حرف ربط وابسته‌ساز', en: 'although / unless' }, ex: 'I went out **although** it was late.',
      detect: ["\\b(although|though|unless|whereas)\\b"] },
    { id: 'ST.relative', topic: 'TP.clauses', lesson: 'G.L26', title: { fa: 'بند موصولی', en: 'Relative Clauses' }, ex: 'the man **who** lives here',
      detect: ["\\b(the|a|an|this|that)\\s+([a-z]+\\s+){0,2}(who|which|whose|where)\\b(?![^.!?]*\\?)"] },
    { id: 'ST.noun-clause', topic: 'TP.clauses', lesson: 'G.L27', title: { fa: 'بند اسمی', en: 'Noun Clauses' }, ex: 'I don\'t know **where he lives**.',
      detect: ["\\b(know|knows|think|thinks|wonder|remember|understand|sure|tell me|ask me|believe|hope|guess|say|says)\\s+(that|if|whether|where|what|when|why|how|who)\\s+(?!to\\b)\\w+"] },
    { id: 'ST.passive', topic: 'TP.passive', lesson: 'G.L28', title: { fa: 'مجهول', en: 'The Passive' }, ex: 'It **was built** in 1900.',
      detect: ["(\\b(am|is|are|was|were|be|been|being|isn['’]t|aren['’]t|wasn['’]t|weren['’]t)|['’](s|re))\\s+((not|often|usually|always|never|also)\\s+)?(made|built|written|spoken|sold|stolen|eaten|taken|given|known|found|grown|held|invented|discovered|painted|produced|played|cleaned|seen|sent|taught|paid|caught|broken|chosen|driven|worn|hidden|drawn|sung|shown|thrown|bought|brought|cooked|delivered|designed|translated|printed|planted|recycled|celebrated|called|born)\\b"] },
    { id: 'ST.too-enough', topic: 'TP.adverbs', lesson: 'G.L29', title: { fa: 'بیش از حد و به‌اندازهٔ کافی', en: 'too / enough' }, ex: 'It\'s **too** heavy.',
      detect: ["\\btoo\\s+(much|many|\\w+)\\s+(to|for)\\b", "\\btoo\\s+(big|small|hot|cold|expensive|cheap|difficult|hard|easy|late|early|heavy|young|old|fast|slow|tired|long|short|loud|busy|far|high|low|dark|tall|sweet|salty|spicy|full|noisy|crowded|dangerous)\\b", "\\b\\w+\\s+enough\\s+(to|for)\\b", "\\b(old|big|tall|good|warm|fast|strong|rich|cheap|hot|cold|long|large|easy|quiet|loud|clean|safe)\\s+enough\\b"] }
  ],
  chunksIntro: 'تکه (chunk) عبارتی است که فراگیر پیش از تحلیل دستوری‌اش، یکجا یاد می‌گیرد. تکه از درسی که در ستون «از درس» آمده مجاز است و پیش از آن مثل هر ساختار دیگری گزارش می‌شود. اولین بار که یک تکه به کار می‌رود، متن همان درس باید آن را به‌عنوان تکه معرفی کند.',
  chunks: [
    { id: 'CH.best-friend', since: 'G.L01', en: 'best friend', ex: 'My **best friend** is Ali.', covers: ['ST.superlative'], note: 'تکهٔ واژگانی رایج A1؛ *best* اینجا صفت عالی تحلیل‌شده نیست. تحلیل عالی در درس 19',
      match: ["\\b(my|your|his|her|our|their|the)\\s+best\\s+friends?\\b"] },
    { id: 'CH.be-called', since: 'G.L01', en: 'be called', ex: 'What is it **called**?', covers: ['ST.passive'], note: 'نام‌بردن؛ تحلیل مجهولش در درس 28',
      match: ["(\\b(is|are|am)|['’](s|re))\\s+called\\b"] },
    { id: 'CH.give-tell', since: 'G.L02', en: 'give / tell + pronoun', ex: '**Give** it to me.', covers: ['ST.imperative'], note: 'ضمیر مفعولی پیش از درس 5 فعلی جز *be* ندارد که پشتش بنشیند؛ این دو فرمان کلاسی تنها قاب آن‌اند. تحلیل امری در درس 8',
      match: ["\\b(give|tell)\\s+(me|him|her|it|us|them)\\b"] },
    { id: 'CH.be-born', since: 'G.L15', en: 'be born', ex: 'I **was born** in 2011.', covers: ['ST.passive'], note: 'به *was/were* نیاز دارد، پس پیش از درس 15 نشت گذشته است',
      match: ["\\b(was|were|wasn['’]t|weren['’]t)\\s+born\\b"] }
  ],
  scopeRules: [
    { id: 'G.SCP.01', title: { fa: 'ساختار جلوتر در تمرین', en: 'Early Structure in Practice' }, text: 'هیچ قلم تمرین، پاسخ، پاسخ پذیرفتنی، نمونه‌پاسخ یا صورت درست دام، و هیچ محتوای واحد مرور، ساختاری را به کار نمی‌برد که درسش هنوز نرسیده. فراگیر در تمرین باید فقط با ابزارهایی کار کند که به او داده شده. صورت غلط دام سنجیده نمی‌شود، چون عمداً نادرست است.', check: true },
    { id: 'G.SCP.02', title: { fa: 'ساختار جلوتر در توضیح', en: 'Early Structure in Explanation' }, text: 'مثال‌های توضیحی هم در دامنهٔ درس می‌مانند، مگر پیش‌نگری آگاهانه باشد؛ آن‌وقت همان رشته با `[[lesson:…]]` به درس آن ساختار ارجاع می‌دهد تا فراگیر بداند کجا کامل می‌شود. جزوهٔ مبانی و واحدهای رو به جلو (چه چیزی هنوز نگفته‌ایم، از اینجا به بعد) از این قاعده بیرون‌اند.', check: true },
    { id: 'G.SCP.03', title: { fa: 'دامنهٔ پرامپت', en: 'Prompt Scope' }, text: 'در پرامپت‌هایی که مدل خودش انگلیسی تولید می‌کند (`AI-1` نقش‌آفرینی و `AI-5` دیکته)، تا وقتی ساختاری جلوتر از درس مانده، یک سطر *only* ساختارهای مجاز را نام می‌برد. *Use only simple English* کافی نیست، چون از نگاه مدل گذشته و آینده هم ساده‌اند و پرامپت مادر فقط سطح A1–A2 را می‌بندد، نه درس را.', check: true },
    { id: 'G.SCP.04', title: { fa: 'یکپارچگی رجیستری ساختار', en: 'Structure Registry Integrity' }, text: 'هر ساختار و هر تکه یک Id یکتا با الگوی `C00`، یک درس موجود در کاتالوگ، یک مبحث موجود و الگوهای معتبر دارد. هر تکه فقط ساختارهای موجود را پوشش می‌دهد.', check: true }
  ],

  /* ───────────── ساختار جزوه ───────────── */
  structureIntro: 'هر جزوه با سربرگ مشترک `C00` باز می‌شود. ترتیب واحدهای اصلی:',
  structure: [
    { handbook: 'G01', units: ['header', 'title', 'diagram', 'sections'] },
    { handbook: 'G02', units: ['header', 'title', 'diagram', 'start', 'codes', 'lessons', 'review', 'pitfallIndex', 'reviewTracker', 'simplified'] },
    { handbook: 'G03', units: ['header', 'title', 'diagram', 'prereq', 'codes', 'newMarker', 'lessons', 'review', 'pitfallIndex', 'reviewTracker', 'simplified'] },
    { handbook: 'G04', units: ['header', 'title', 'diagram', 'prereq', 'codes', 'lessons', 'review', 'pitfallIndex', 'reviewTracker', 'simplified'] },
    { handbook: 'G05', units: ['header', 'title', 'diagram', 'prereq', 'codes', 'lessons', 'review', 'lookingBack', 'whereNext', 'verbFormsMap', 'appendices', 'pitfallIndex', 'reviewTracker'] }
  ],
  appendices: [
    { id: 'G05.APX.A', title: { fa: 'افعال بی‌قاعده', en: 'Irregular Verbs' }, derived: false },
    { id: 'G05.APX.B', title: { fa: 'نمایهٔ تجمعی دام‌ها', en: 'Cumulative Pitfall Index' }, derived: true, from: 'رکوردهای دام، گروه‌بندی بر پایهٔ منبع و نوع تفاوت' },
    { id: 'G05.APX.C', title: { fa: 'واژگان موضوعی', en: 'Thematic Vocabulary' }, derived: true, from: 'فیلد موضوع، مترادف و متضاد واژگان درس‌ها' },
    { id: 'G05.APX.D', title: { fa: 'کتابخانهٔ پرامپت', en: 'Prompt Library' }, derived: true, from: 'پرامپت‌های درس‌ها، گروه‌بندی بر پایهٔ الگو' }
  ],
  unitRules: [
    { id: 'G.UNT.01', title: { fa: 'نشان مرور', en: 'Review Marker' }, text: 'واحد مرور H2 است و با نشان ◆ شروع می‌شود؛ ◆ هیچ کار دیگری ندارد.', check: true },
    { id: 'G.UNT.02', title: { fa: 'ضمیمه‌های ساختنی', en: 'Derived Appendices' }, text: 'ضمیمه‌ای که از داده ساخته می‌شود، دستی نوشته نمی‌شود. نمایهٔ دام‌ها، واژگان موضوعی و کتابخانهٔ پرامپت همیشه با درس‌ها هم‌گام‌اند چون از آن‌ها ساخته می‌شوند.', check: true }
  ]
};
