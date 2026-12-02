/* C00-core.js — قواعد بالادستی مجموعه — Series Core Rules
 * منبع واحد قواعد مشترک دو سری گرامر (G) و تلفظ (P).
 * این فایل داده است، نه متن. خروجی Markdown آن را build.html می‌سازد.
 * Ids دائمی‌اند: هرگز دوباره استفاده یا شماره‌گذاری مجدد نمی‌شوند.
 */
window.EFL = window.EFL || {};
EFL.files = EFL.files || {};
EFL.files['C00'] = {
  id: 'C00',
  kind: 'core',
  file: 'C00-core',
  version: '2.3.0',
  updated: '2026-10-15',
  title: { fa: 'قواعد بالادستی مجموعه', en: 'Series Core Rules' },
  audienceNote: 'سند کاری برای نویسنده و ویراستار، نه برای فراگیر',

  intro: [
    'این سند قواعدی را نگه می‌دارد که هر دو سری جزوه — گرامر و تلفظ — باید از آن پیروی کنند. هر چیزی که فقط به یک سری مربوط است، در `G00` یا `P00` می‌آید، نه اینجا.',
    'هر قاعده یک **Id** دائمی دارد. checker هر خطا را با همین Id گزارش می‌کند، و هر جا قاعده‌ای عوض شود، Id آن ثابت می‌ماند تا تاریخچه گم نشود.',
    'ترتیب اولویت در تعارض: **منشور** بر همهٔ قواعد مقدم است؛ بعد `C00`؛ بعد `G00` یا `P00`. قاعدهٔ سری اختصاصی فقط وقتی می‌تواند از `C00` جدا شود که استثنا صریحاً در همین سند ثبت شده باشد.'
  ],

  /* ───────────── سری‌ها و فایل‌ها ───────────── */
  series: [
    { id: 'C', title: { fa: 'مشترک', en: 'Common' }, files: ['C00'] },
    { id: 'G', title: { fa: 'گرامر', en: 'Grammar' }, files: ['G00', 'G01', 'G02', 'G03', 'G04', 'G05'] },
    { id: 'P', title: { fa: 'تلفظ', en: 'Pronunciation' }, files: ['P00', 'P01', 'P02', 'P03', 'P04'] }
  ],

  /* ───────────── سربرگ ───────────── */
  header: {
    note: 'هر جزوهٔ فراگیر با همین سربرگ باز می‌شود و متن آن در هیچ فایلی تکرار نمی‌شود. به ترتیب: نشان، نام تجاری، عنوان، شعار، و دو سطر سری. نام تجاری، عنوان و شعار در هر دو سری یکسان‌اند و فقط از اینجا خوانده می‌شوند؛ دو سطر سری در فایل قواعد همان سری (`G00`, `P00`) می‌آیند.',
    brand: { fa: 'لنز', en: 'Lens EFL' },
    title: { fa: 'انگلیسی از دریچهٔ فارسی', en: 'English through the Lens of Persian' },
    tagline: { fa: 'زبانِ تازه را با زبانی که بلدی بشناس', en: 'Make sense of a new language through the one you already speak.' },
    authorDoc: { fa: 'سند کاری برای نویسنده و ویراستار، نه برای فراگیر' }
  },

  /* ───────────── منشور ───────────── */
  charter: [
    { id: 'C.CH.01', title: { fa: 'عینک تقابلی', en: 'The Contrastive Lens' },
      text: 'هر موضوع اول از دریچهٔ فارسی دیده می‌شود — هم فارسی رسمی و هم محاوره — و تفاوت با یکی از پنج نوع تفاوت برچسب می‌خورد. اما هر خطایی از فارسی نمی‌آید: خطای رشدی جداگانه نام‌گذاری می‌شود تا عینک چیزی را نشان ندهد که آنجا نیست.' },
    { id: 'C.CH.02', title: { fa: 'چرا پیش از چه', en: 'Why Before What' },
      text: 'هر بخش با یکی دو بند توضیحی باز می‌شود: این موضوع چیست، چرا مهم است، و کجای مسیر می‌نشیند. حجم توضیح کم نمی‌شود؛ نبودِ همین توضیح، شکایت اصلی فراگیران از کتاب‌های دیگر است.' },
    { id: 'C.CH.03', title: { fa: 'ساده‌سازی صادقانه', en: 'Honest Simplification' },
      text: 'هر جا قاعده عمداً ساده شده، همان‌جا اعلام می‌شود و جایی که کامل می‌شود نام برده می‌شود. ساده‌سازی مجاز است؛ قاعدهٔ غلط مجاز نیست.' },
    { id: 'C.CH.04', title: { fa: 'اول تولید، بعد بازخورد', en: 'Produce First, Then Check' },
      text: 'فراگیر پیش از دیدن پاسخ، خودش جواب می‌دهد. خطای خودِ او ارزشمندترین دادهٔ یادگیری است، و هیچ بخشی از جزوه نباید این ترتیب را دور بزند.' },
    { id: 'C.CH.05', title: { fa: 'مربی مقید', en: 'The Constrained Tutor' },
      text: 'دستیار هوش مصنوعی فقط با پرامپت‌های آماده و محدودکننده به کار می‌رود: سطح را بالا نمی‌برد، فقط خطاهای همان درس را می‌گیرد، و هرگز تمرین را به‌جای فراگیر انجام نمی‌دهد. آنچه مدل نمی‌تواند — مثلاً شنیدن صدای واقعی — صریح گفته می‌شود.' },
    { id: 'C.CH.06', title: { fa: 'سقف زبانی', en: 'The Language Ceiling' },
      text: 'همهٔ مثال‌ها در دامنهٔ A1 تا A2+ می‌مانند. هر استثنا — مثلاً عضو دوم یک جفت کمینه — برچسب می‌خورد.' },
    { id: 'C.CH.07', title: { fa: 'هر نشانه یک کار', en: 'One Sign, One Job' },
      text: 'هر نشانه یک کار دارد و هر کار یک نشانه. استثناها فقط وقتی مجازند که در فهرست استثناهای اعلام‌شدهٔ همین سند ثبت شده باشند.' },
    { id: 'C.CH.08', title: { fa: 'دو زبان، مرز روشن', en: 'Two Languages, Clear Borders' },
      text: 'توضیح به فارسی است و جمع‌بندی کوتاه به انگلیسی ساده. هر اصطلاح مهم با معادل انگلیسی‌اش می‌آید، و برای هر اصطلاح فقط یک معادل فارسی برگزیده به کار می‌رود — همان که در اصطلاح‌نامه ثبت شده.' },
    { id: 'C.CH.09', title: { fa: 'آگاهی از گونهٔ زبانی', en: 'Register Awareness' },
      text: 'فارسی رسمی و محاوره فاصلهٔ زیادی دارند و انتقال اغلب از محاوره می‌آید؛ پس مقایسه با هر دو انجام می‌شود. مبنای انگلیسی، آمریکایی معاصر است و صورت غیررسمی برچسب می‌خورد.' },
    { id: 'C.CH.10', title: { fa: 'وزن بر پایهٔ اثر', en: 'Weight by Impact' },
      text: 'خطایی که معنا را خراب می‌کند وزن بیشتری می‌گیرد تا خطایی که فقط لهجه یا ناآشنایی می‌سازد. هدف فهم‌پذیری و دقت است، نه تقلید از گویشور بومی.' },
    { id: 'C.CH.11', title: { fa: 'بی‌طرفی', en: 'Neutrality' },
      text: 'جزوه‌های گرامر هیچ گونهٔ زبانی را به شهر یا قومیتی نسبت نمی‌دهند؛ فراگیر «نوجوان فارسی‌زبان» است. جزوه‌های تلفظ لهجه‌ها را فقط برای نشان‌دادن تنوع نام می‌برند، نه برای برتری‌دادن یکی بر دیگری.' },
    { id: 'C.CH.13', title: { fa: 'مارپیچ و مرور', en: 'Spiral & Review' },
      text: 'هر موضوع یک‌بار برای همیشه تمام نمی‌شود؛ سه بار برمی‌گردد و هر بار یک لایه عمیق‌تر. مرور با فاصلهٔ زمانی جزء ساختار است، نه توصیه: جدول مرور، ارجاع به درس‌های قبل، و بخش «چه چیزی هنوز نگفته‌ایم».' },
    { id: 'C.CH.14', title: { fa: 'خودآموز به‌تمامی', en: 'Fully Self-Study' },
      text: 'هیچ بخشی به معلم نیاز ندارد. هر تمرین پاسخ یا نمونه‌پاسخ دارد، هر تصمیم — «برو درس بعد» یا «برگرد» — معیار روشنی دارد که فراگیر خودش می‌سنجد، و هر جا متن کافی نیست، منبع یا پرامپت بعدی نام برده می‌شود.' },
    { id: 'C.CH.12', title: { fa: 'یک صدا', en: 'One Voice' },
      text: 'لحن همهٔ جزوه‌ها یکی است: خطاب با «تو»، مستقیم، محترمانه، بی‌اغراق و بی‌تملق. سختی‌ها پنهان نمی‌شوند و پیشرفت بزرگ‌نمایی نمی‌شود.' }
  ],

  /* ───────────── صدا و لحن ───────────── */
  voice: [
    { id: 'C.VOI.01', title: { fa: 'خطاب', en: 'Address' }, text: 'فراگیر همیشه «تو» است، هرگز «شما» یا «زبان‌آموز عزیز».' , check: false },
    { id: 'C.VOI.02', title: { fa: 'جمله‌ها', en: 'Sentences' }, text: 'جملهٔ کوتاه و فعال بر جملهٔ بلند و مجهول مقدم است. هر بند یک فکر.' , check: false },
    { id: 'C.VOI.03', title: { fa: 'اصطلاح', en: 'Terminology' }, text: 'هیچ اصطلاحی پیش از تعریف به کار نمی‌رود. اولین بار با ارجاع اصطلاح‌نامه می‌آید و پررنگ و دوزبانه چاپ می‌شود؛ بعد از آن ساده.', check: true },
    { id: 'C.VOI.04', title: { fa: 'تشویق', en: 'Encouragement' }, text: 'تشویق از جنس اطلاع است («این نشانهٔ پیشرفت است، نه پس‌رفت»)، نه از جنس تعریف. علامت تعجب فقط در مثال‌های انگلیسی و جملهٔ امری.', check: false },
    { id: 'C.VOI.05', title: { fa: 'مثال فارسی', en: 'Persian Examples' }, text: 'مثال فارسی باید چیزی باشد که یک نوجوان فارسی‌زبان واقعاً می‌گوید یا می‌نویسد. مثالِ ساختگی برای جاانداختن قاعده ممنوع است.', check: false }
  ],

  /* ───────────── فضای نام‌ها و Id ───────────── */
  namespaces: [
    { id: 'C.NS.01', thing: { fa: 'فایل داده', en: 'Data file' }, pattern: '^(C00|G0[0-5]|P0[0-5])$', example: '`G02` → `G02-sentence-engine.js`', note: 'خروجی Markdown همان نام را با پسوند `.md` می‌گیرد.' },
    { id: 'C.NS.02', thing: { fa: 'بخش جزوهٔ مبانی', en: 'Foundations section' }, pattern: '^[GP]01\\.S\\d{2}$', example: '`G01.S10` → «بند 1.10»', note: '' },
    { id: 'C.NS.03', thing: { fa: 'درس گرامر', en: 'Grammar lesson' }, pattern: '^G\\.L\\d{2}$', example: '`G.L21` → «درس 21»', note: 'شماره‌گذاری پیوسته در چهار جزوهٔ آموزشی (2 تا 5).' },
        { id: 'C.NS.04', thing: { fa: 'درس تلفظ', en: 'Pronunciation lesson' }, pattern: '^P\\.L\\d{2}$', example: '`P.L12` → «درس تلفظ 12»', note: 'شماره‌گذاری پیوسته از 1 تا 29، مثل گرامر.' },
    { id: 'C.NS.05', thing: { fa: 'دام گرامر', en: 'Grammar pitfall' }, pattern: '^G-\\d{2,3}$', example: '`G-01`', note: 'کد همان Id است و به فراگیر نشان داده می‌شود.' },
    { id: 'C.NS.06', thing: { fa: 'دام تلفظ', en: 'Pronunciation pitfall' }, pattern: '^P-\\d{2}$', example: '`P-12`', note: '' },
    { id: 'C.NS.07', thing: { fa: 'الگوی پرامپت', en: 'Prompt pattern' }, pattern: '^AI-\\d$', example: '`AI-3`', note: 'پیشوند P برای فایل‌های تلفظ آزاد ماند.' },
    { id: 'C.NS.08', thing: { fa: 'کد پدیدهٔ تلفظ', en: 'Phenomenon code' }, pattern: '^[A-Z]{3}$', example: '`RED`', note: 'فقط در سری P؛ تعریف در `P00`.' },
    { id: 'C.NS.09', thing: { fa: 'قاعده', en: 'Rule' }, pattern: '^[CGP]\\.[A-Z]{2,4}\\.\\d{2}$', example: '`C.TYP.04`', note: '' },
    { id: 'C.NS.10', thing: { fa: 'اصطلاح', en: 'Term' }, pattern: '^T\\.[a-z0-9-]+$', example: '`T.ezafe`', note: '' },
    { id: 'C.NS.11', thing: { fa: 'بند تمرین', en: 'Exercise band' }, pattern: '^[GP][0-9A-Z.]+\\.X\\d{2}$', example: '`G.L01.X03` · `G02.REV.X01`', note: 'حرف بند (الف، ب…) Id نیست؛ هنگام رندر از جایگاه ساخته می‌شود.' },
    { id: 'C.NS.12', thing: { fa: 'قلم تمرین', en: 'Exercise item' }, pattern: '^[GP][0-9A-Z.]+\\.X\\d{2}\\.\\d{2}$', example: '`G.L01.X03.07`', note: 'پیشرفت فراگیر در اپ با همین Id ثبت می‌شود.' },
    { id: 'C.NS.13', thing: { fa: 'واژه', en: 'Vocabulary entry' }, pattern: '^V\\.[a-z0-9-]+(\\.[a-z]+)?$', example: '`V.record.n` · `V.record.v`', note: 'یکتا در کل مجموعه؛ پسوند نوع کلمه فقط برای هم‌نگاشت‌ها.' },
    { id: 'C.NS.14', thing: { fa: 'ساختار دستوری', en: 'Grammar structure' }, pattern: '^ST\\.[a-z0-9-]+$', example: '`ST.past-ed`', note: 'برای وارسی دامنهٔ ساختار؛ تعریف در `G00`.' },
    { id: 'C.NS.15', thing: { fa: 'تکهٔ مجاز', en: 'Allowed chunk' }, pattern: '^CH\\.[a-z0-9-]+$', example: '`CH.be-born`', note: 'عبارت ثابتی که پیش از ساختارش مجاز است؛ تعریف در `G00`.' }
  ],
  fileRules: [
    { id: 'C.FIL.01', title: { fa: 'سقف حجم فایل داده', en: 'Data File Size Cap' }, text: 'هیچ فایل دادهٔ جزوه بالای 250 KB (256,000 بایت) نمی‌رود. از 95 درصد سقف به بالا checker اطلاع می‌دهد تا پیش از رسیدن به سقف، جای شکستن قطعه انتخاب شود. هر جزوه یک فایل است؛ فقط اگر جزوه‌ای به سقف برسد، دوقطعه‌ای می‌شود و مرز قطعه‌ها روی مرز درس است. حجم از روی خود داده تخمین زده می‌شود و ممکن است چند بایت با فایل روی دیسک فرق کند.', check: true }
  ],
  idRules: [
    { id: 'C.ID.01', title: { fa: 'دائمی‌بودن', en: 'Permanence' }, text: 'Id پس از انتشار هرگز تغییر نمی‌کند و پس از حذف رکورد دوباره به کار نمی‌رود. رکورد تازه همیشه شمارهٔ بعدیِ آزاد را می‌گیرد، حتی اگر ترتیب کدها دیگر درس‌به‌درس نباشد. اگر Idی عمداً کنار گذاشته شود، با جانشین و دلیلش در فهرست `EFL.retired` در `ids-baseline.js` ثبت می‌شود؛ checker کنار رفتنش را می‌پذیرد و استفادهٔ دوباره‌اش را خطا می‌گیرد.', check: true },
    { id: 'C.ID.02', title: { fa: 'یکتایی', en: 'Uniqueness' }, text: 'هر Id در کل مجموعه یکتاست، نه فقط در فایل خودش.', check: true },
    { id: 'C.ID.04', title: { fa: 'معافیت صریح', en: 'Explicit Waiver' }, text: 'اگر رکوردی عمداً از قاعده‌ای پیروی نمی‌کند — مثلاً بخشی که برای معرفی IPA یک نمونهٔ آن را نشان می‌دهد — Id آن قاعده در فیلد `allow` همان رکورد می‌آید. checker آن مورد را گزارش نمی‌کند ولی تعداد معافیت‌ها را می‌شمارد. معافیت بی‌نام وجود ندارد.', check: true },
    { id: 'C.ID.03', title: { fa: 'ارجاع با Id', en: 'Reference by Id' }, text: 'هر ارجاع درون‌متنی — به درس، بخش، بند تمرین، دام یا اصطلاح — با نشانهٔ ارجاع نوشته می‌شود، نه با متن دستی. «تمرین د» یا «درس 6» دستی ممنوع است، چون با جابه‌جایی کهنه می‌شود.', check: true }
  ],

  /* ───────────── نشانه‌گذاری درون‌متنی ───────────── */
  markup: {
    intro: 'متن داده یک زیرمجموعهٔ کوچک و بسته از Markdown درون‌خطی است، به‌علاوهٔ نشانهٔ ارجاع. هر چیز دیگری خطاست.',
    inline: [
      { sign: '**…**', job: { fa: 'پررنگ — هجای پرتکیه، و اصطلاح تازه در اولین معرفی', en: 'bold' } },
      { sign: '*…*', job: { fa: 'ایتالیک — فقط انگلیسی واقعی', en: 'italic' } },
      { sign: '`…`', job: { fa: 'کد — کد دام، الگو، سرواژه، نشانه، و متن ساده‌ای که فراگیر تایپ می‌کند', en: 'code' } }
    ],
    refs: [
      { sign: '[[term:T.ezafe]]', renders: 'اولین بار در هر فایل: **کسرهٔ اضافه — ezafe** · بعد از آن: کسرهٔ اضافه' },
      { sign: '[[lesson:G.L06]]', renders: 'درس 6' },
      { sign: '[[sec:G01.S04]]', renders: 'بخش 1.4' },
      { sign: '[[lessons:G.L11-G.L20]]', renders: 'درس‌های 11 تا 20' },
      { sign: '[[lessons:G.L12,G.L15,G.L17]]', renders: 'درس‌های 12، 15 و 17' },
      { sign: '[[band:G.L01.X04]]', renders: 'تمرین «ت» — حرف از جایگاه کنونی بند ساخته می‌شود' },
      { sign: '[[pit:G-10]]', renders: '`G-10`' },
      { sign: '[[ai:AI-3]]', renders: '`AI-3`' },
      { sign: '[[block:window]]', renders: '🪟 از دریچهٔ فارسی' },
      { sign: '[[file:G03]]', renders: 'جزوهٔ 3' },
      { sign: '[[pron:W AA1 . DX ER0]]', renders: 'بازنویسی ساختهٔ build: **WAH**-der — فقط سری تلفظ (`P00`)' },
      { sign: '[[rs:uh-BOWT]]', renders: 'بازنویسی دستی، هجای پرتکیه با حروف بزرگ: uh-**BOWT**' },
      { sign: '[[rsx:eh-SKOOL]]', renders: 'صورت ✗، همان نمایش، بدون وارسی: eh-**SKOOL**' }
    ],
    rules: [
      { id: 'C.MRK.01', title: { fa: 'زیرمجموعهٔ بسته', en: 'Closed Subset' }, text: 'در رشته‌های متنی فقط `**`, `*`, `` ` `` و `[[…]]` مجازند؛ همه باید جفت و بسته باشند. سرتیتر، فهرست و جدول در متن درون‌خطی نمی‌آیند؛ ساختار داده‌اند.', check: true },
      { id: 'C.MRK.02', title: { fa: 'HTML ممنوع', en: 'No HTML' }, text: 'هیچ برچسب HTML در داده نمی‌آید. `<br>` فقط خروجی رندر بعضی جدول‌های ساختنی است، نه چیزی که نویسنده بنویسد.', check: true },
      { id: 'C.MRK.03', title: { fa: 'بلوک کد فقط برای پرامپت', en: 'Fenced Code Only for Prompts' }, text: 'بلوک کد سه‌بک‌تیکی با برچسب `prompt` فقط و فقط برای پرامپت می‌آید، تا فراگیر آن را عیناً و با یک کلیک کپی کند؛ نقل‌قول شکل نمایشی را تغییر می‌دهد و مثلاً بولت فهرست را در کپی از دست می‌دهد. هیچ چیز دیگری در بلوک کد نمی‌آید. نقل‌قول و جدول برای بقیهٔ محتوا آزادند و تشویق می‌شوند.', check: true },
      { id: 'C.MRK.04', title: { fa: 'تأکید سازگار با GFM', en: 'GFM-Safe Emphasis' }, text: 'هر `*` یا `**` باید طبق قاعدهٔ delimiter-run در CommonMark جفت شود؛ وگرنه GFM, Kelk و markdown-it آن را نویسهٔ خام نشان می‌دهند. رایج‌ترین دام: `**` که از یک سو به حرف و از سوی دیگر به نشانه چسبیده — `Ali**\'s**` یا `tired**,**`. چاره: کل کلمه را با نشانه‌اش پررنگ کن — `**Ali\'s**`, `**tired,**`. ستارهٔ عمدی با `\\*` گریز داده می‌شود.', check: true }
    ]
  },

  /* ───────────── تایپوگرافی ───────────── */
  typography: [
    { id: 'C.TYP.01', area: 'chars', title: { fa: 'ارقام', en: 'Digits' }, text: 'همه‌جا ارقام ASCII، حتی در متن فارسی.', ok: ['درس 21', 'سال 1900'], bad: ['درس ۲۱'], check: true, severity: 'error' },
    { id: 'C.TYP.02', area: 'chars', title: { fa: 'حروف فارسی', en: 'Persian Letters' }, text: '«ی» و «ک» فارسی؛ هرگز «ي» و «ك» عربی.', ok: ['کتاب'], bad: ['كتاب'], check: true, severity: 'error' },
    { id: 'C.TYP.03', area: 'chars', title: { fa: 'نیم‌فاصله', en: 'ZWNJ' }, text: 'پیشوند «می» و «نمی»، پسوند «ها»، «ای»، «ام» و مانند آن با نیم‌فاصله می‌چسبند.', ok: ['می‌روم', 'کتاب‌ها'], bad: ['می روم', 'میروم', 'کتاب ها'], check: true, severity: 'warn' },
    { id: 'C.TYP.04', area: 'chars', title: { fa: 'نویسه‌های نامرئی', en: 'Invisible Characters' }, text: 'هیچ نشانهٔ جهت (RLM, LRM, RLE و خانواده)، BOM یا فاصلهٔ نشکن در داده نمی‌آید. جهت متن را مبدل Kelk مدیریت می‌کند. نیم‌فاصله استثناست و الزامی است.', ok: [], bad: [], check: true, severity: 'error' },
    { id: 'C.TYP.05', area: 'punct', title: { fa: 'نشانه‌گذاری هر زبان', en: 'Each Language Its Own Marks' }, text: 'در متن فارسی `،` `؛` `؟` `« »` و در متن انگلیسی `,` `;` `?` `" "`. مثال انگلیسی درون متن فارسی نشانه‌گذاری خودش را نگه می‌دارد. میان دو عنصر انگلیسی پشت سر هم، حتی درون جملهٔ فارسی، ویرگول لاتین می‌آید: *can*, *do* و *will*. هر رشتهٔ انگلیسی، از جمله بخش انگلیسی عنوان‌ها، فقط نشانه‌های انگلیسی دارد؛ زیرعنوان فارسی کنار بخش فارسی عنوان می‌نشیند.', ok: ['*Where do you live?*', '*can*, *do* و *will*'], bad: ['*Where do you live؟*', 'من، تو, شما', '*can*، *do*'], check: true, severity: 'error' },
    { id: 'C.TYP.06', area: 'punct', title: { fa: 'فاصله‌گذاری', en: 'Spacing' }, text: 'هیچ فاصله‌ای پیش از نشانه، یک فاصله پس از آن — در هر دو زبان.', ok: ['بله، درست است.'], bad: ['بله ، درست است .'], check: true, severity: 'warn' },
    { id: 'C.TYP.07', area: 'dash', title: { fa: 'hyphen', en: 'Hyphen' }, text: 'همیشه بدون فاصله. دو کار دارد (استثنای اعلام‌شدهٔ `C.EXC.01`): مرز هجا در نشانه‌گذاری تکیه، و صفت مرکب انگلیسی.', ok: ['**WA**-ter', '*a five-meter rope*'], bad: ['WA - ter'], check: true, severity: 'error' },
    { id: 'C.TYP.08', area: 'dash', title: { fa: 'en dash', en: 'En Dash' }, text: 'دو مقدار هم‌رتبه را وصل می‌کند: در بازه بدون فاصله، در زنجیرهٔ صورت‌های فعل با فاصله.', ok: ['*A1–A2*', '*go – went – gone*'], bad: ['A1 - A2'], check: true, severity: 'warn' },
    { id: 'C.TYP.09', area: 'dash', title: { fa: 'em dash', en: 'Em Dash' }, text: 'همیشه با فاصله در دو طرف. کار اصلی: جداکردن فارسی از انگلیسی در عنوان و اصطلاح. کارهای فرعی اعلام‌شده (`C.EXC.02`): جداکردن دو وجه یک سطر، و جملهٔ معترضه در نثر فارسی — حداکثر یک جفت در هر جمله.', ok: ['**تکیه — stress**'], bad: ['تکیه—stress'], check: true, severity: 'error' },
    { id: 'C.TYP.10', area: 'punct', title: { fa: 'نقطهٔ وسط', en: 'Middle Dot' }, text: 'فقط وقتی ویرگول ابهام می‌سازد — اقلامی که خودشان نشانه‌گذاری داخلی دارند. یک فاصله در دو طرف؛ هرگز در پایان سطر.', ok: ['*city → cities · baby → babies*'], bad: ['*am · is · are*'], check: true, severity: 'warn' },
    { id: 'C.TYP.11', area: 'punct', title: { fa: 'نشانگر ترتیب', en: 'Ordinal Marker' }, text: 'بعد از برچسب ترتیب‌دار (درس، ضمیمه، حرف تمرین) دونقطه می‌آید، نه خط تیره. شمارهٔ چندقسمتی (0.5، 3.8) و شمارهٔ زیرعنوان (1.) با فاصله می‌آیند.', ok: ['درس 21: حال کامل — The Present Perfect', '3.8 ⚠️ دام فارسی — Persian Pitfall'], bad: ['درس 21 — حال کامل'], check: true, severity: 'error' },
    { id: 'C.TYP.12', area: 'emph', title: { fa: 'تأکید', en: 'Emphasis' }, text: 'پررنگ برای اصطلاح تازه در اولین معرفی و برای هجای پرتکیه؛ ایتالیک فقط برای انگلیسی واقعی؛ کد برای کد، نشانه و متن ساده. پررنگ برای «مهم است» فقط در جملهٔ کلیدی قاعده، نه پراکنده.', ok: [], bad: [], check: false, severity: 'warn' },
    { id: 'C.TYP.13', area: 'list', title: { fa: 'فهرست عمودی', en: 'Vertical List' }, text: 'هر جا محتوای یک قلم ممکن است خودش شبیه جداکننده باشد، فقط فهرست عمودی بی‌ابهام است. سطر فشرده فقط برای اقلام کوتاه، هم‌شکل و بدون نشانهٔ داخلی.', ok: [], bad: [], check: false, severity: 'warn' },
    { id: 'C.TYP.14', area: 'chars', title: { fa: 'املای انگلیسی', en: 'English Spelling' }, text: 'املای آمریکایی در همهٔ مثال‌ها.', ok: ['*color, center*'], bad: ['*colour, centre*'], check: true, severity: 'warn' }
  ],
  exceptions: [
    { id: 'C.EXC.01', sign: '-', jobs: { fa: 'مرز هجا · صفت مرکب انگلیسی', en: 'syllable boundary · English compound adjective' }, why: 'هر دو درون کلمه‌اند و در یک بافت با هم نمی‌آیند؛ ابهام عملی نمی‌سازند.' },
    { id: 'C.EXC.02', sign: '—', jobs: { fa: 'جداکنندهٔ دوزبانه · دو وجه یک سطر · جملهٔ معترضهٔ فارسی', en: 'bilingual separator · two facets · Persian parenthetical' }, why: 'هر سه «جدا می‌کنند»؛ کار واحد است، جایگاه‌ها سه‌تا.' },
    { id: 'C.EXC.03', sign: '**', jobs: { fa: 'هجای پرتکیه · اصطلاح تازه', en: 'stressed syllable · new term' }, why: 'اولی همیشه درون کلمهٔ انگلیسیِ خط‌تیره‌دار است و دومی در نثر فارسی؛ بافت تکلیف را روشن می‌کند.' }
  ],

  /* ───────────── عنوان‌ها ───────────── */
  headings: [
    { id: 'C.HDG.01', title: { fa: 'یک H1', en: 'One H1' }, text: 'هر فایل فقط یک H1 دارد: عنوان جزوه. پیش از آن فقط سربرگ می‌آید.', check: true },
    { id: 'C.HDG.02', title: { fa: 'سطوح', en: 'Levels' }, text: 'واحد اصلی جزوه — درس، بخش مبانی، مرور، ضمیمه — H2. در درس: بلوک H3، و زیربخش و بند تمرین درون بلوک H4. در واحدهای دیگر: زیربخش H3 و بند تمرین H4. هیچ سطحی جا انداخته نمی‌شود و سطح پنجم وجود ندارد.', check: true },
    { id: 'C.HDG.03', title: { fa: 'دوزبانه', en: 'Bilingual' }, text: 'هر عنوان از دو فیلد جدای `fa` و `en` ساخته می‌شود و به شکل «فارسی — English» رندر می‌شود. هر دو فیلد اجباری‌اند، از جمله در بند تمرین؛ انگلیسی بند تمرین یک دستور کوتاه است (*Complete*, *Make it negative*) تا فراگیر زبان کلاس را هم ببیند.', check: true },
    { id: 'C.HDG.04', title: { fa: 'شماره در عنوان', en: 'Numbered Headings' }, text: 'شماره‌ها از داده خوانده نمی‌شوند؛ رندر آن‌ها را از کاتالوگ و از جایگاه می‌سازد: «درس 21: …»، «3.8 ⚠️ …»، «#### 1. …». قاعدهٔ شماره‌گذاری هر سری در قواعد همان سری است.', check: true },
    { id: 'C.HDG.05', title: { fa: 'عنوان بلوک', en: 'Block Headings' }, text: 'عنوان بلوک از رجیستری بلوک‌ها می‌آید و در فایل‌های جزوه تکرار نمی‌شود. فقط یک زیرعنوان اختیاری می‌تواند بعد از دونقطه بیاید: «🔀 تمایز — Contrast: *its* یا *it\'s*؟».', check: true }
  ],

  /* ───────────── ترتیب‌نماها ───────────── */
  ordinals: {
    id: 'C.ORD.01',
    text: 'بندهای تمرین و هر فهرست حرف‌دار با ترتیب الفبای فارسی نام‌گذاری می‌شوند، نه ترتیب ابجد. حرف از جایگاه ساخته می‌شود و در داده ذخیره نمی‌شود.',
    sequence: ['الف', 'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ه', 'ی'],
    ok: 'الف، ب، پ، ت، ث',
    bad: 'الف، ب، ج، د، ه'
  },

  /* ───────────── واژه‌های هم‌نگاشت ───────────── */
  homographsIntro: 'بعضی اصطلاح‌های فارسی هم‌نگاشت دارند و فراگیر ممکن است آن‌ها را درست نخواند. رندر اولین بارِ هر کدام در هر فایل را خودکار با اِعراب و یکی دو معادل ساده می‌نویسد؛ بعد از آن ساده.',
  homographs: [
    { word: 'معین', voweled: 'مُعَیَّن', alt: ['مشخص', 'شناخته‌شده'] },
    { word: 'نامعین', voweled: 'نامُعَیَّن', alt: ['نامشخص'] },
    { word: 'صرف', voweled: 'صَرف', alt: ['تغییر شکل فعل برای شخص و زمان'] },
    { word: 'وجهی', voweled: 'وَجهی', alt: ['modal'] },
    { word: 'ملکی', voweled: 'مِلکی', alt: ['مربوط به مالکیت'] },
    { word: 'مسند', voweled: 'مُسنَد', alt: ['complement'] }
  ],
  homographRule: { id: 'C.HMG.01', title: { fa: 'هم‌نگاشت‌ها', en: 'Homographs' }, text: 'اصطلاحی که هم‌نگاشت دارد، اولین بار در هر فایل با اِعراب و یکی دو معادل ساده می‌آید. این کار را رندر انجام می‌دهد؛ نویسنده فقط فهرست را به‌روز نگه می‌دارد.', check: true },

  /* ───────────── رجیستری بلوک‌ها ───────────── */
  blocksIntro: 'عنوان هر بلوک فقط یک‌بار و فقط اینجا تعریف می‌شود. ترتیب و اجباری‌بودن بلوک‌ها در هر سری، در `G00` و `P00` می‌آید. نام آیکون Lucide برای صفحهٔ وب است و در Markdown اثری ندارد؛ emoji جای آن را در Markdown می‌گیرد.',
  blocks: [
    { id: 'why', jobL: 'این درس چه چیزی را حل می‌کند، چرا حالا، و به کدام درس‌ها وصل است', emoji: '🧭', lucide: 'compass', title: { fa: 'چرا این درس', en: 'Why This Lesson' }, series: ['G', 'P'], job: 'این درس چه چیزی را حل می‌کند، چرا حالا، و به کدام درس‌ها وصل است' },
    { id: 'cando', jobL: 'چه کاری بعد از این درس می‌توانی انجام دهی', emoji: '🎯', lucide: 'target', title: { fa: 'توانایی تازه', en: 'Can-do' }, series: ['G', 'P'], job: 'چه کاری بعد از این درس می‌توانی انجام دهی' },
    { id: 'window', jobL: 'همین موضوع در فارسی — رسمی و محاوره — چگونه است', emoji: '🪟', lucide: 'glasses', title: { fa: 'از دریچهٔ فارسی', en: 'Through Persian' }, series: ['G', 'P'], job: 'همین موضوع در فارسی رسمی و محاوره چگونه است، و نوع تفاوت' },
    { id: 'notice', jobL: 'چند نمونه و یک سؤال؛ قاعده را خودت پیدا کن', emoji: '🔍', lucide: 'search', title: { fa: 'کشف', en: 'Notice' }, series: ['G', 'P'], job: 'چند نمونه و یک سؤال؛ قاعده را خودت پیدا کن' },
    { id: 'rule', jobL: 'جمع‌بندی، با کمترین اصطلاح فنی', emoji: '📐', lucide: 'ruler', title: { fa: 'قاعده', en: 'The Rule' }, series: ['G', 'P'], job: 'جمع‌بندی، با کمترین اصطلاح فنی' },
    { id: 'contrast', jobL: 'وقتی یک صورت فارسی به چند صورت انگلیسی نگاشت می‌شود', emoji: '🔀', lucide: 'shuffle', title: { fa: 'تمایز', en: 'Contrast' }, series: ['G', 'P'], job: 'G: انتخاب میان چند صورت انگلیسی · P: جفت کمینه' },
    { id: 'fuller', jobL: 'جایی که قاعدهٔ ساده‌شدهٔ قبلی را کامل می‌کنیم', emoji: '📈', lucide: 'trending-up', title: { fa: 'قاعدهٔ کامل‌تر', en: 'The Fuller Rule' }, series: ['G'], job: 'کامل‌کردن قاعده‌ای که پیش‌تر عمداً ساده شده بود' },
    { id: 'pitfall', jobL: 'خطای مشخص و قابل‌پیش‌بینی، با کد', emoji: '⚠️', lucide: 'triangle-alert', title: { fa: 'دام فارسی', en: 'Persian Pitfall' }, series: ['G', 'P'], job: 'خطای مشخص و قابل‌پیش‌بینی، با کد' },
    { id: 'mnemonic', jobL: 'قلاب حافظه، فقط جایی که واقعاً کمک می‌کند', emoji: '🧠', lucide: 'brain', title: { fa: 'یادیار', en: 'Mnemonic' }, series: ['G', 'P'], job: 'قلاب حافظه، فقط جایی که واقعاً کمک می‌کند' },
    { id: 'sound', jobL: 'ساختار همین درس در گفتار واقعی چه شکلی می‌شود', emoji: '🔊', lucide: 'volume-2', title: { fa: 'نکتهٔ تلفظ', en: 'Sound Note' }, series: ['G'], job: 'ساختار همین درس در گفتار واقعی چه شکلی می‌شود' },
    { id: 'spoken', jobL: 'جایی که انگلیسیِ گفتاری و نوشتاری فرق دارند، و کِی کدام را به کار ببری', emoji: '💬', lucide: 'message-circle', title: { fa: 'گفتار و نوشتار', en: 'Spoken & Written' }, series: ['G', 'P'], job: 'تفاوت دستوری صورت گفتاری و نوشتاری انگلیسی در همین ساختار، با برچسب رسمی یا محاوره' },
    { id: 'bridge', emoji: '🔗', lucide: 'link', title: { fa: 'پل به گرامر', en: 'Grammar Bridge' }, series: ['P'], job: 'ارجاع به بلوک 🔊 درس گرامر مربوط' },
    { id: 'practice', jobL: 'از کنترل‌شده به آزاد، در چند تمرین حرف‌دار', emoji: '✏️', lucide: 'pencil', title: { fa: 'تمرین', en: 'Practice' }, series: ['G', 'P'], job: 'از کنترل‌شده به آزاد، در بندهای حرف‌دار' },
    { id: 'mouth', emoji: '👄', lucide: 'smile', title: { fa: 'تمرین دهان', en: 'Mouth Workout' }, series: ['P'], job: 'تمرین فیزیکی صدا؛ پاسخ‌نامه ندارد و این صریح گفته می‌شود' },
    { id: 'mirror', emoji: '🪞', lucide: 'scan-face', title: { fa: 'آزمون آینه', en: 'Mirror Test' }, series: ['P'], job: 'خودسنجش فیزیکی همان صدا' },
    { id: 'realspeech', emoji: '🗣️', lucide: 'ear', title: { fa: 'در گفتار واقعی', en: 'In Real Speech' }, series: ['P'], job: 'ستون «بگو» و «بشنو» برای صورت‌های پیوسته' },
    { id: 'output', jobL: 'یک چیز کامل که در پایان درس می‌سازی', emoji: '🎬', lucide: 'clapperboard', title: { fa: 'خروجی کوچک', en: 'Mini-output' }, series: ['G', 'P'], job: 'یک چیز کامل که در پایان درس می‌سازی' },
    { id: 'wordbank', jobL: 'کلمات همین درس، با هم‌آیند، مترادف و متضاد', emoji: '📒', lucide: 'notebook-text', title: { fa: 'واژگان درس', en: 'Word Bank' }, series: ['G', 'P'], job: 'کلمات همین درس، با هم‌آیند، مترادف و متضاد' },
    { id: 'ai', jobL: 'پرامپت آماده برای کار با دستیار', emoji: '🤖', lucide: 'bot', title: { fa: 'تمرین با هوش مصنوعی', en: 'AI Practice' }, series: ['G', 'P'], job: 'پرامپت آماده برای کار با دستیار' },
    { id: 'selfcheck', jobL: 'پنج جمله؛ اگر همه را توانستی، برو درس بعد', emoji: '☑️', lucide: 'square-check', title: { fa: 'خودسنجی', en: 'Self-check' }, series: ['G', 'P'], job: 'پنج جمله؛ اگر همه را توانستی، برو درس بعد' },
    { id: 'key', jobL: 'جواب تمرین‌ها، در انتهای همان درس', emoji: '🗝️', lucide: 'key-round', title: { fa: 'پاسخ‌نامه', en: 'Answer Key' }, series: ['G', 'P'], job: 'از داده‌های بندها ساخته می‌شود؛ نویسنده آن را جدا نمی‌نویسد' }
  ],

  /* ───────────── انواع واحد ───────────── */
  unitTypesIntro: 'هر واحد H2 یک نوع دارد. نام آیکون Lucide فقط برای صفحهٔ وب است و در Markdown اثری ندارد.',
  unitTypes: [
    { id: 'section', lucide: 'map', title: { fa: 'بخش', en: 'Section' }, heading: '## 1.4: عنوان — Title' },
    { id: 'lesson', lucide: 'book-open', title: { fa: 'درس', en: 'Lesson' }, heading: '## درس 6: عنوان — Title' },
    { id: 'review', lucide: 'rotate-ccw', title: { fa: 'مرور', en: 'Review' }, heading: '## ◆ عنوان — Title' },
    { id: 'prose', lucide: 'file-text', title: { fa: 'متن', en: 'Prose' }, heading: '## عنوان — Title' },
    { id: 'appendix', lucide: 'paperclip', title: { fa: 'ضمیمه', en: 'Appendix' }, heading: '## ضمیمهٔ الف: عنوان — Appendix A: Title' }
  ],

  /* ───────────── موضوع‌های واژگان ───────────── */
  themesIntro: 'هر واژه یک موضوع دارد. ضمیمهٔ واژگان موضوعی از همین رجیستری ساخته می‌شود. یک واژه یک موضوع دارد، هرچند ممکن است به چند موضوع بخورد؛ موضوعِ کاربرد اصلی در سطح A1–A2 انتخاب می‌شود.',
  themes: [
    { id: 'TH.people', lucide: 'users', title: { fa: 'مردم و خانواده', en: 'People & Family' } },
    { id: 'TH.body', lucide: 'heart-pulse', title: { fa: 'بدن و سلامت', en: 'Body & Health' } },
    { id: 'TH.feelings', lucide: 'smile', title: { fa: 'احساس و شخصیت', en: 'Feelings & Character' } },
    { id: 'TH.home', lucide: 'house', title: { fa: 'خانه', en: 'Home' } },
    { id: 'TH.food', lucide: 'utensils', title: { fa: 'خوراک', en: 'Food & Drink' } },
    { id: 'TH.school', lucide: 'graduation-cap', title: { fa: 'مدرسه و یادگیری', en: 'School & Learning' } },
    { id: 'TH.work', lucide: 'briefcase', title: { fa: 'کار و شغل', en: 'Work & Jobs' } },
    { id: 'TH.city', lucide: 'building-2', title: { fa: 'شهر و مکان', en: 'Places & the City' } },
    { id: 'TH.travel', lucide: 'bus', title: { fa: 'سفر و حمل‌ونقل', en: 'Travel & Transport' } },
    { id: 'TH.nature', lucide: 'cloud-sun', title: { fa: 'طبیعت و هوا', en: 'Nature & Weather' } },
    { id: 'TH.money', lucide: 'shopping-cart', title: { fa: 'خرید و پول', en: 'Shopping & Money' } },
    { id: 'TH.free', lucide: 'gamepad-2', title: { fa: 'اوقات فراغت', en: 'Free Time' } },
    { id: 'TH.time', lucide: 'clock', title: { fa: 'زمان و تقویم', en: 'Time & Calendar' } },
    { id: 'TH.numbers', lucide: 'ruler', title: { fa: 'عدد و اندازه', en: 'Numbers & Measures' } },
    { id: 'TH.communication', lucide: 'message-square', title: { fa: 'ارتباط و گفت‌وگو', en: 'Communication' } },
    { id: 'TH.actions', lucide: 'hand', title: { fa: 'کارهای روزمره', en: 'Everyday Actions' } },
    { id: 'TH.describing', lucide: 'palette', title: { fa: 'توصیف', en: 'Describing Things' } },
    { id: 'TH.function', lucide: 'puzzle', title: { fa: 'کلمه‌های دستوری', en: 'Grammar Words' } }
  ],

  /* ───────────── انواع بند تمرین ───────────── */
  bandsIntro: 'هر بند تمرین یک **نوع** دارد. نوع تعیین می‌کند بند کجای ترتیب بنشیند و پاسخ‌نامه‌اش چه شکلی باشد. عنوان خودِ بند (مثلاً «کامل کن — Complete») جدا و آزاد است.',
  bandTypes: [
    { id: 'B.recognize', lucide: 'scan-search', rank: 1, title: { fa: 'تشخیص', en: 'Recognize' }, series: ['G', 'P'], key: 'full', job: 'انتخاب یا شناسایی صورت درست' },
    { id: 'B.controlled', lucide: 'list-checks', rank: 1, title: { fa: 'کنترل‌شده', en: 'Controlled' }, series: ['G', 'P'], key: 'full', job: 'کامل‌کردن، تبدیل، مرتب‌کردن' },
    { id: 'B.error', lucide: 'bug', rank: 1, title: { fa: 'خطایابی', en: 'Error Fix' }, series: ['G', 'P'], key: 'full', job: 'یافتن و اصلاح خطا، معمولاً با کد دام' },
    { id: 'B.backtrans', lucide: 'repeat-2', rank: 2, title: { fa: 'ترجمهٔ معکوس', en: 'Back-translation' }, series: ['G'], key: 'full', pattern: 'AI-3', job: 'جملهٔ فارسی‌ای که عمداً دام‌های درس را فعال می‌کند' },
    { id: 'B.respell', lucide: 'spell-check', rank: 2, title: { fa: 'بازنویسی', en: 'Respelling' }, series: ['P'], key: 'full', pattern: 'AI-7', job: 'صورت ✗ داده می‌شود، بازنویسی درست خواسته می‌شود' },
    { id: 'B.free', lucide: 'feather', rank: 3, title: { fa: 'آزاد', en: 'Free' }, series: ['G', 'P'], key: 'sample', job: 'تولید آزاد؛ نمونه‌پاسخ و مسیر خودسنجی و پرامپت' },
    { id: 'B.mouth', lucide: 'smile', rank: 4, title: { fa: 'تمرین دهان', en: 'Mouth Workout' }, series: ['P'], key: 'none', job: 'بدون پاسخ‌نامه — صریحاً اعلام می‌شود' }
  ],
  bandRules: [
    { id: 'C.BND.01', title: { fa: 'ترتیب بر پایهٔ نوع', en: 'Order by Type' }, text: 'بندها به ترتیب rank می‌آیند: بندهای rank 1 به هر ترتیب، سپس rank 2، سپس آزاد، سپس تمرین دهان. پس ترجمهٔ معکوس همیشه پیش از آزاد است و آزاد همیشه آخرین بندِ پاسخ‌دار.', check: true },
    { id: 'C.BND.02', title: { fa: 'فقط تمرین پاسخ‌دار', en: 'Only Answerable Exercises' }, text: 'هر بند با پاسخ کامل یا نمونه‌پاسخ طراحی می‌شود. آنچه پاسخ نوشتنی ندارد فقط در `B.mouth` می‌آید.', check: true },
    { id: 'C.BND.03', title: { fa: 'تعداد پاسخ', en: 'Answer Count' }, text: 'هر قلم بند پاسخ‌دار دست‌کم یک پاسخ دارد؛ پاسخ‌های پذیرفتنی دیگر — صورت کوتاه‌شده، ترتیب‌های درست دیگر — در فیلد `accept` می‌آیند تا تصحیح خودکار اپ آن‌ها را بشناسد.', check: true }
  ],

  /* ───────────── پنج نوع تفاوت ───────────── */
  contrastIntro: 'هر تفاوت میان فارسی و انگلیسی یکی از این پنج شکل را دارد. هر دام از نوع انتقالی، دقیقاً یکی از این‌ها را برچسب می‌گیرد. نوع پنجم در بازبینی 1405 اضافه شد، چون تفاوت ترتیب در هیچ‌کدام از چهار نوع قبلی جا نمی‌گرفت.',
  contrastTypes: [
    { id: 'CT.same', lucide: 'equal', n: 1, title: { fa: 'همسان', en: 'Same' }, happens: 'دو زبان مشابه‌اند', error: 'خطایی در کار نیست', strategy: 'به فارسی‌ات اعتماد کن', example: '*and* = «و» · «خوب ← بهتر» = *good → better*', happensL: 'دو زبان مشابه‌اند', learnerExample: '*and* = «و» · *good → better* = «خوب ← بهتر»' },
    { id: 'CT.absentFa', lucide: 'circle-plus', n: 2, title: { fa: 'در فارسی نیست', en: 'Absent in Persian' }, happens: 'انگلیسی کلمه‌ای مستقل می‌خواهد که فارسی ندارد — یا فقط به‌صورت پی‌بستی سبک دارد که گوش آن را کلمه حساب نمی‌کند', error: 'فراموش می‌کنی بیاوری‌اش', strategy: 'به یاد بیاور؛ تمرین آگاهانه تا خودکار شود', example: '*the* · فاعل بی‌معنای *It* · *is* در برابر «ـه» در «سرده»', happensL: 'انگلیسی کلمه‌ای مستقل می‌خواهد که فارسی ندارد، یا فقط به شکل یک پسوند سبک دارد', learnerExample: '*the* · *It* در *It is cold* · *is* در برابر «ـه» در «هوا سرده»' },
    { id: 'CT.absentEn', lucide: 'circle-minus', n: 3, title: { fa: 'در انگلیسی نیست', en: 'Absent in English' }, happens: 'فارسی ابزاری دارد که انگلیسی زائد می‌داند', error: 'نابجا اضافه‌اش می‌کنی', strategy: 'جلویش را بگیر؛ الگو را بشناس و هنگام تولید مکث کن', example: 'ضمیر تکراری در بند موصولی · جفت‌کردن حرف ربط', happensL: 'فارسی چیزی دارد که انگلیسی زائد می‌داند', learnerExample: '«اگرچه… **اما**» · «مردی که **باهاش** حرف زدم»' },
    { id: 'CT.oneToMany', lucide: 'git-fork', n: 4, title: { fa: 'یک به چند', en: 'One to Many' }, happens: 'یک صورت فارسی به چند صورت انگلیسی نگاشت می‌شود', error: 'انتخاب غلط می‌کنی', strategy: 'تشخیص بده؛ قاعدهٔ انتخاب، نه حفظ فهرست', example: 'کسرهٔ اضافه ← صفت پیشین، *\'s*, *of*، اسم مرکب · «تو» ← *in / on*', happensL: 'یک صورت فارسی به چند صورت انگلیسی نگاشت می‌شود', learnerExample: '«او» ← *he / she* · «تو» ← *in / on* · «خوب» ← *good / well*' },
    { id: 'CT.order', lucide: 'arrow-left-right', n: 5, title: { fa: 'ترتیب متفاوت', en: 'Different Order' }, happens: 'اجزا در هر دو زبان هستند، ولی جایشان فرق دارد', error: 'ترتیب فارسی را می‌آوری', strategy: 'قالب ثابت انگلیسی را جا بینداز', example: 'SOV در برابر SVO · صفت پس از اسم («ماشینِ قرمز») · صاحب پس از چیز («کتابِ علی»)', happensL: 'اجزا در هر دو زبان هستند، ولی جایشان فرق دارد', learnerExample: '«ماشینِ قرمز» ← *a red car* · «کتابِ علی» ← *Ali\'s book*' }
  ],
  pitfallSources: [
    { id: 'SRC.transfer', lucide: 'arrow-right-left', title: { fa: 'انتقالی', en: 'Transfer' }, text: 'از الگوی فارسی می‌آید؛ نوع تفاوت اجباری است.' },
    { id: 'SRC.developmental', lucide: 'sprout', title: { fa: 'رشدی', en: 'Developmental' }, text: 'هر زبان‌آموزی در هر جای دنیا مرتکبش می‌شود؛ نوع تفاوت ندارد. مثال: *goed*, *Does she works*, *I have went*.', learner: 'این خطاها از فارسی نمی‌آیند. هر زبان‌آموزی، با هر زبان مادری، از این مسیر می‌گذرد: ذهنت قاعده‌ای را گرفته و دارد آن را بیش از حد به کار می‌برد. نشانهٔ پیشرفت‌اند، نه پس‌رفت. راهبرد: **قاعده و استثنایش را با هم تمرین کن.**' }
  ],
  pitfallRules: [
    { id: 'C.PIT.01', title: { fa: 'منبع و نوع', en: 'Source and Type' }, text: 'هر دام یک منبع دارد. دام انتقالی دقیقاً یک نوع تفاوت دارد؛ دام رشدی هیچ.', check: true },
    { id: 'C.PIT.02', title: { fa: 'غلط اول', en: 'Wrong First' }, text: 'هر جا خطا نشان داده می‌شود، صورت غلط پیش از صورت درست می‌آید؛ فراگیر باید اول خودش را بشناسد.', check: true },
    { id: 'C.PIT.03', title: { fa: 'دام بی‌تمرین نه', en: 'No Unpracticed Pitfall' }, text: 'هر دام دست‌کم در یک قلم تمرین فعال می‌شود.', check: true },
    { id: 'C.PIT.04', title: { fa: 'دام واقعی', en: 'Real Pitfall' }, text: 'صورت «غلط» باید واقعاً غلط باشد. جملهٔ درست انگلیسی — مثل *He speaks good English* — هرگز به‌عنوان غلط نمی‌آید.', check: false }
  ],

  /* ───────────── گونهٔ زبانی ───────────── */
  register: {
    intro: 'فارسی [[term:T.diglossia]] دارد: فاصلهٔ فارسی رسمی و محاوره، در واژه و در دستور، بسیار بیشتر از فاصلهٔ انگلیسی رسمی و محاوره است. انتقال اغلب از محاوره می‌آید، چون نوجوان با محاوره فکر می‌کند؛ و گاهی فارسی رسمی به انگلیسی نزدیک‌تر است. پس هر دو دیده می‌شوند.',
    persian: [
      { id: 'C.REG.01', title: { fa: 'دو صورت، وقتی فرق دارند', en: 'Both Forms When They Differ' }, text: 'مثال فارسی دو فیلد دارد: `fa` برای رسمی و `faSpoken` برای محاوره. هر جا متفاوت‌اند، هر دو نمایش داده می‌شوند، محاوره اول و با برچسب.', ok: ['«هوا سرده.» (محاوره) · «هوا سرد است.» (رسمی)'], bad: ['«هوا سرد!»'], check: true },
      { id: 'C.REG.02', title: { fa: 'املای محاوره', en: 'Spelling Colloquial Persian' }, text: 'محاوره به املای رایج نوشته می‌شود: «می‌رم»، «دارم می‌خونم»، «اونجا»، «رو» برای «را». فعل ربطی محاوره با «ـه» نوشته می‌شود، هرگز با «ـِ» — کسره برای کسرهٔ اضافه رزرو است.', ok: ['«سرده»', '«گرسنمه»'], bad: ['«سردِ»'], check: true },
      { id: 'C.REG.03', title: { fa: 'کسرهٔ اضافهٔ نوشته', en: 'Written Ezafe' }, text: 'کسرهٔ اضافه فقط جایی نوشته می‌شود که موضوع درس است یا ابهام می‌سازد: «کتابِ بزرگ». بعد از «ه» به شکل «ـهٔ» و بعد از «ا» و «و» به شکل «ی».', ok: ['«خانهٔ علی»', '«صدای باران»'], bad: [], check: false }
    ],
    english: [
      { id: 'C.REG.04', title: { fa: 'مبنای آمریکایی', en: 'American Base' }, text: 'مبنا انگلیسی آمریکایی معاصر است. تفاوت مهم با بریتانیایی در حاشیه می‌آید.', check: false },
      { id: 'C.REG.05', title: { fa: 'برچسب گونه', en: 'Register Labels' }, text: 'صورت خنثی برچسب ندارد. صورت محاوره‌ای (*gonna*, *There\'s two books*) برچسب «محاوره — informal» و صورت رسمی (*Whom*) برچسب «رسمی — formal» می‌گیرد. صورت محاوره‌ای هرگز پاسخ تمرین نوشتاری نیست، مگر تمرین دربارهٔ خودِ گفتار باشد.', check: true }
    ],
    neutrality: [
      { id: 'C.REG.06', title: { fa: 'بی‌نامی گونه در گرامر', en: 'No Named Varieties in Grammar' }, text: 'در جزوه‌های G هیچ گونهٔ زبانی به شهر یا قومیت نسبت داده نمی‌شود. اسم شهر به‌عنوان محتوای خنثی در مثال (*I live in Mashhad*) مجاز است.', check: true },
      { id: 'C.REG.07', title: { fa: 'لهجه در تلفظ', en: 'Accents in Pronunciation' }, text: 'جزوه‌های P می‌توانند لهجه‌ها را برای نشان‌دادن تنوع نام ببرند، بدون داوری و بدون رتبه‌بندی.', check: false }
    ],
    labels: {
      faFormal: { fa: 'رسمی', en: 'formal' },
      faSpoken: { fa: 'محاوره', en: 'colloquial' },
      enInformal: { fa: 'محاوره', en: 'informal' },
      enFormal: { fa: 'رسمی', en: 'formal' }
    }
  },

  /* ───────────── اصطلاح‌نامه ───────────── */
  glossaryIntro: 'برای هر اصطلاح فقط یک معادل فارسی برگزیده است. معادل‌های رایج دیگر ثبت می‌شوند تا فراگیر اگر آن‌ها را جای دیگری دید گیج نشود، ولی در متن به کار نمی‌روند. اصطلاح انگلیسی همیشه همراه می‌آید، چون فراگیر برای کار با منابع و دستیار هوش مصنوعی به آن نیاز دارد.',
  glossary: [
    { id: 'T.vowel-letter', en: 'vowel (letter)', fa: 'حرف صدادار', alt: ['مصوت'], series: ['G', 'P'], note: 'دربارهٔ **حرف** است: *a, e, i, o, u*.' },
    { id: 'T.consonant-letter', en: 'consonant (letter)', fa: 'حرف بی‌صدا', alt: ['صامت'], series: ['G', 'P'], note: 'دربارهٔ **حرف** است.' },
    { id: 'T.vowel-sound', en: 'vowel (sound)', fa: 'واکه', alt: ['مصوت', 'صدای صدادار'], series: ['P'], note: 'دربارهٔ **صدا** است. در `P01` معرفی می‌شود و جدایی حرف و صدا را صریح می‌کند.' },
    { id: 'T.consonant-sound', en: 'consonant (sound)', fa: 'همخوان', alt: ['صامت'], series: ['P'], note: 'دربارهٔ **صدا** است.' },
    { id: 'T.syllable', en: 'syllable', fa: 'هجا', alt: ['بخش'], series: ['G', 'P'], note: '' },
    { id: 'T.stress', en: 'stress', fa: 'تکیه', alt: ['استرس'], series: ['G', 'P'], note: '' },
    { id: 'T.primary-stress', en: 'primary stress', fa: 'تکیهٔ اصلی', alt: [], series: ['G', 'P'], note: 'در هر کلمهٔ چندهجایی دقیقاً یکی.' },
    { id: 'T.voiced', en: 'voiced sound', fa: 'صدای واک‌دار', alt: [], series: ['G', 'P'], note: '' },
    { id: 'T.voiceless', en: 'voiceless sound', fa: 'صدای بی‌واک', alt: [], series: ['G', 'P'], note: '' },
    { id: 'T.determiner', en: 'determiner', fa: 'تعیین‌کننده', alt: ['معرّف', 'وابستهٔ پیشین'], series: ['G'], note: '' },
    { id: 'T.interjection', en: 'interjection', fa: 'صوت', alt: ['شبه‌جمله', 'حرف ندا'], series: ['G'], note: '' },
    { id: 'T.article', en: 'article', fa: 'حرف تعریف', alt: ['ادات تعریف'], series: ['G'], note: '' },
    { id: 'T.complement', en: 'complement', fa: 'مسند', alt: ['متمم'], series: ['G'], note: '' },
    { id: 'T.modifier', en: 'modifier', fa: 'وابسته', alt: ['توصیف‌گر'], series: ['G'], note: '' },
    { id: 'T.clause', en: 'clause', fa: 'بند', alt: ['جمله‌واره'], series: ['G'], note: '' },
    { id: 'T.phrase', en: 'phrase', fa: 'گروه', alt: ['عبارت'], series: ['G'], note: '' },
    { id: 'T.auxiliary', en: 'auxiliary verb', fa: 'فعل کمکی', alt: ['فعل معین'], series: ['G'], note: '' },
    { id: 'T.linking-verb', en: 'linking verb', fa: 'فعل ربطی', alt: ['رابطه'], series: ['G'], note: '' },
    { id: 'T.tense', en: 'tense', fa: 'زمان', alt: ['زمان دستوری', 'زمان فعل'], series: ['G'], note: '' },
    { id: 'T.countable', en: 'countable', fa: 'شمردنی', alt: ['شمارا'], series: ['G'], note: '' },
    { id: 'T.base-form', en: 'base form', fa: 'صورت ساده', alt: ['شکل ساده', 'مصدر بدون to'], series: ['G'], note: 'یکی از پنج صورت فعل؛ تعریف در `G00`.' },
    { id: 'T.past-participle', en: 'past participle', fa: 'صورت سوم', alt: ['قسمت سوم فعل', 'اسم مفعول', 'صفت مفعولی'], series: ['G'], note: '«قسمت سوم فعل» همان است که در مدرسه شنیده‌ای. همتای فارسی‌اش صفت مفعولی است: «رفته».' },
    { id: 'T.infinitive', en: 'infinitive', fa: 'مصدر', alt: [], series: ['G'], note: '' },
    { id: 'T.subjunctive', en: 'subjunctive', fa: 'التزامی', alt: ['وجه التزامی'], series: ['G'], note: 'صورت «بروم» در «می‌توانم بروم» و «باید بروم».' },
    { id: 'T.dummy-subject', en: 'dummy subject', fa: 'فاعل بی‌معنا', alt: ['فاعل صوری', 'فاعل ظاهری'], series: ['G'], note: '*It* در *It is cold* و *There* در *There is*: فقط جای فاعل را پر می‌کنند.' },
    { id: 'T.compound-noun', en: 'compound noun', fa: 'اسم مرکب', alt: [], series: ['G'], note: '*bus stop*, *phone number* — یکی از نگاشت‌های کسرهٔ اضافه.' },
    { id: 'T.ezafe', en: 'ezafe', fa: 'کسرهٔ اضافه', alt: ['نقش‌نمای اضافه'], series: ['G'], note: 'مهم‌ترین ابزار ناخودآگاه فارسی برای ساختن گروه؛ یک به چند در برابر انگلیسی.' },
    { id: 'T.clitic', en: 'clitic', fa: 'پی‌بست', alt: ['واژه‌بست'], series: ['G'], note: 'مثل «ـم» در «کتابم» یا «ـه» در «سرده».' },
    { id: 'T.indefinite-i', en: 'indefinite marker -i', fa: 'یای نکره', alt: ['یای وحدت'], series: ['G'], note: '«ـی» در «کتابی»؛ در محاوره بیشتر «یه» به کار می‌رود که تقریباً همان *a* است.' },
    { id: 'T.object-marker', en: 'object marker rā', fa: 'نشانهٔ مفعولی «را»', alt: ['حرف نشانهٔ مفعول'], series: ['G'], note: 'مفعولِ معین را نشان می‌دهد؛ در محاوره «رو» یا «ـو».' },
    { id: 'T.personal-ending', en: 'personal ending', fa: 'شناسه', alt: [], series: ['G'], note: 'پایانهٔ فعل فارسی که فاعل را نشان می‌دهد و فاعل جدا را بی‌نیاز می‌کند.' },
    { id: 'T.verb-stem', en: 'verb stem', fa: 'بن فعل', alt: [], series: ['G'], note: 'فارسی دو بن دارد: بن مضارع («رو») و بن ماضی («رفت»).' },
    { id: 'T.diglossia', en: 'diglossia', fa: 'دوگانگی زبانی', alt: [], series: ['G', 'P'], note: 'فاصلهٔ زیاد میان گونهٔ رسمی و محاورهٔ یک زبان.' },
    { id: 'T.register', en: 'register', fa: 'گونهٔ کاربردی', alt: ['سطح رسمیت'], series: ['G', 'P'], note: 'رسمی یا محاوره بودن یک صورت.' },
    { id: 'T.contrastive-analysis', en: 'contrastive analysis', fa: 'تحلیل تقابلی', alt: [], series: ['G', 'P'], note: '' },
    { id: 'T.contrastive-teaching', en: 'contrastive teaching', fa: 'آموزش تقابلی', alt: [], series: ['G', 'P'], note: 'نشان‌دادن آگاهانهٔ تفاوت دو زبان در خودِ آموزش.' },
    { id: 'T.noticing', en: 'noticing', fa: 'توجه آگاهانه', alt: [], series: ['G', 'P'], note: 'چیزی که فراگیر آگاهانه ببیند، بهتر آموخته می‌شود.' },
    { id: 'T.focus-on-form', en: 'focus on form', fa: 'تمرکز بر صورت', alt: [], series: ['G', 'P'], note: 'توجه به ساختار زبان، درون استفادهٔ معنادار از آن.' },
    { id: 'T.transfer', en: 'transfer', fa: 'انتقال', alt: [], series: ['G', 'P'], note: 'مثبت یا منفی.' },
    { id: 'T.developmental-error', en: 'developmental error', fa: 'خطای رشدی', alt: [], series: ['G', 'P'], note: '' },
    { id: 'T.minimal-pair', en: 'minimal pair', fa: 'جفت کمینه', alt: [], series: ['P'], note: '' },
    { id: 'T.respelling', en: 'respelling', fa: 'بازنویسی', alt: ['آوانگاری با حروف انگلیسی'], series: ['P'], note: '' },
    { id: 'T.intelligibility', en: 'intelligibility', fa: 'فهم‌پذیری', alt: [], series: ['P'], note: '' }
  ],

  /* ───────────── پرامپت‌ها ───────────── */
  prompts: {
    intro: 'پرامپت‌ها کوتاه و انگلیسی‌اند و در بلوک کد می‌آیند (`C.MRK.03`) تا عیناً کپی شوند. بالای بلوک، نام الگو پررنگ می‌آید و زیر آن توضیح فارسی کافی تا فراگیر بداند چه می‌خواهد. سطح همیشه به شکل *still learning at the A1–A2 stage* بیان می‌شود.',
    master: {
      en: [
        'You are my English tutor. I\'m a Persian speaker, still learning at the A1–A2 stage.',
        'Rules:',
        '- Use only simple English that I can understand.',
        '- Explain my mistakes in Persian, one short line each.',
        '- Never introduce grammar or vocabulary above my level.',
        '- Use American English.',
        '- Do not use phonetic symbols or respelling. If stress matters, split the word into syllables with hyphens and put the stressed one in CAPITALS, like re-CORD.',
        '- Never do my exercises for me. Wait until I answer first.',
        '- Keep your replies short.'
      ],
      series: ['G']
    },
    addenda: {
      P: {
        en: [
          'In this chat we work on pronunciation.',
          'You may use respelling, but only with the key I send next. Show stress in CAPITALS.',
          'You cannot hear me. Check only my respelling and my stress marks.'
        ],
        note: 'جایگزین سطر «Do not use phonetic symbols or respelling» در پرامپت مادر برای گفت‌وگوهای تلفظ. کلید فشرده در `P00` تعریف می‌شود.'
      }
    },
    patterns: [
      { id: 'AI-1', lucide: 'users', name: { en: 'Role-play', fa: 'نقش‌آفرینی' }, skill: 'Speaking', skillFa: 'گفتار', series: ['G', 'P'], job: 'گفت‌وگوی موقعیتی، محدود به ساختار همان درس' },
      { id: 'AI-2', lucide: 'search-check', name: { en: 'Error hunt', fa: 'شکار خطا' }, skill: 'Writing', skillFa: 'نوشتار', series: ['G'], job: 'تو می‌نویسی، مدل فقط خطاهای کدهای مشخص‌شده را می‌گیرد' },
      { id: 'AI-3', lucide: 'repeat-2', name: { en: 'Back-translation', fa: 'ترجمهٔ معکوس' }, skill: 'All', skillFa: 'همه', series: ['G'], job: 'از فارسی به انگلیسی ترجمه می‌کنی، بعد مقایسه می‌شود' },
      { id: 'AI-4', lucide: 'audio-lines', name: { en: 'Sound drill', fa: 'تمرین صدا' }, skill: 'Pronunciation', skillFa: 'تلفظ', series: ['G', 'P'], job: 'جفت کمینه و تمرین تکیه؛ الگوی پیش‌فرض سری P' },
      { id: 'AI-5', lucide: 'headphones', name: { en: 'Dictation', fa: 'دیکته' }, skill: 'Listening', skillFa: 'شنیدن', series: ['G', 'P'], job: 'مدل می‌خواند، تو می‌نویسی' },
      { id: 'AI-6', lucide: 'calendar-clock', name: { en: 'Spaced quiz', fa: 'آزمون فاصله‌دار' }, skill: 'Review', skillFa: 'مرور', series: ['G', 'P'], job: 'آزمون از درس‌های قبل، با فاصلهٔ زمانی' },
      { id: 'AI-7', lucide: 'spell-check', name: { en: 'Respelling check', fa: 'وارسی بازنویسی' }, skill: 'Pronunciation', skillFa: 'تلفظ', series: ['P'], job: 'تو کلمه را با کلید بازنویسی می‌کنی، مدل تصحیح می‌کند' }
    ],
    rules: [
      { id: 'C.PRM.01', title: { fa: 'کوتاه و انگلیسی', en: 'Short and English' }, text: 'هر پرامپت درس حداکثر شش سطر، به انگلیسی ساده، بدون Markdown داخلی. پرامپت مادر از این سقف مستثناست، چون یک‌بار و برای کل مجموعه نوشته می‌شود.', check: true },
      { id: 'C.PRM.02', title: { fa: 'سه پرسش راهنما', en: 'Three Guide Questions' }, text: 'زیر هر پرامپت سه بند فارسی می‌آید: این پرامپت چه می‌کند؟ تو چه باید بدهی؟ خروجی چه شکلی است؟', check: true },
      { id: 'C.PRM.03', title: { fa: 'منتظر بمان', en: 'Wait for Me' }, text: 'هر پرامپتی که در آن فراگیر اول می‌فرستد (`AI-2`, `AI-3`, `AI-7`) دستوری دارد که مدل را وادار به صبر کند. در نقش‌آفرینی و آزمون (`AI-1`, `AI-4` تا `AI-6`) مدل خودش آغاز می‌کند و این دستور لازم نیست.', check: true }
    ]
  },

  /* ───────────── پاسخ‌نامه ───────────── */
  answerKey: {
    id: 'C.KEY.01',
    text: 'پاسخ‌نامه در پایان همان درس می‌آید و از داده‌های بندها ساخته می‌شود. هر سؤال یک سطر دارد و چهار ستون: «تمرین» — حرف تمرین فقط در اولین سطرِ آن تمرین می‌آید؛ «سؤال» — شماره و متن سؤال؛ «پاسخ» — فقط پاسخ؛ «چرا» — فقط دلیل. تمرین آزاد شماره ندارد: هر سطر یک جملهٔ نمونه‌پاسخ است و اولین سطرش برچسب «نمونه‌پاسخ» می‌گیرد. ستون اول «تمرین» نام دارد، نه «بند» یا «بخش»: «بند» اصطلاح دستوری *clause* است و «بخش» نام بخش‌های جزوهٔ مبانی.',
    head: { fa: ['تمرین', 'سؤال', 'پاسخ', 'چرا'], en: ['Exercise', 'Question', 'Answer', 'Why'] },
    sampleLabel: 'نمونه‌پاسخ',
    noKeyText: 'این بند پاسخ‌نامه ندارد؛ سنجشش با آینه و ضبط است.'
  }
};
