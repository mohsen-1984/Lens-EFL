/* P00-conventions.js — قواعد سری تلفظ. ویرایش فقط در همین فایل؛ Markdown از آن ساخته می‌شود. */
window.EFL = window.EFL || {};
EFL.files = EFL.files || {};
EFL.files.P00 = {
 "id": "P00",
 "kind": "conventions",
 "file": "P00-conventions",
 "series": "P",
 "version": "1.7.0",
 "updated": "2026-10-08",
 "title": {
  "fa": "قواعد سری تلفظ",
  "en": "Pronunciation Series Conventions"
 },
 "seriesLine": {
  "fa": "مجموعهٔ پنج جزوهٔ خودآموز تلفظ آمریکایی برای نوجوانان فارسی‌زبان — شروع از A1، هدفِ تلفظ B1",
  "en": "A five-handbook self-study American English pronunciation series for Persian-speaking teenagers — A1 entry, B1 pronunciation target"
 },
 "intro": [
  "این سند قواعد اختصاصی سری تلفظ را نگه می‌دارد. قواعد مشترک هر دو سری در `C00` است و فهرست جزوه‌ها و درس‌ها در کاتالوگ `registry.js`.",
  "قرارداد آوانگاری و نقشهٔ درس‌ها حالا در همین سند و در جزوه‌های `P01` تا `P05` زندگی می‌کنند. این سند ثبت‌های ساختاری را نگه می‌دارد: اصل‌ها، کلید، دام‌ها، کدها، اسکلت درس و قاعده‌هایی که checker می‌سنجد."
 ],
 "principles": [
  {
   "n": 1,
   "title": {
    "fa": "فهم‌پذیری پیش از لهجه",
    "en": "Intelligibility First"
   },
   "text": "ترتیب و وزن درس‌ها بر پایهٔ اثر هر خطا بر فهم است، نه ترتیب جدول صداها."
  },
  {
   "n": 2,
   "title": {
    "fa": "مسیر جفت‌شده با گرامر",
    "en": "Paired Path"
   },
   "text": "هر جزوهٔ تلفظ کنار جزوهٔ گرامر همتایش خوانده می‌شود؛ یک درس گرامر، یک درس تلفظ."
  },
  {
   "n": 3,
   "title": {
    "fa": "دو مسیر موازی",
    "en": "Two Tracks"
   },
   "text": "تولید پلکانی است، از صدا تا گفتار پیوسته؛ شناخت شنیداری از روز اول."
  },
  {
   "n": 4,
   "title": {
    "fa": "نردبان شش‌پله",
    "en": "Six Rungs"
   },
   "text": "صدا، هجا، کلمه، گروه آهنگ، جمله، گفتار پیوسته."
  },
  {
   "n": 5,
   "title": {
    "fa": "فقط تمرین پاسخ‌دار",
    "en": "Written Answers Only"
   },
   "text": "هر تمرین پاسخ نوشتنی دارد؛ آنچه ندارد به بند 👄 می‌رود و با ابزار سنجیده می‌شود."
  },
  {
   "n": 6,
   "title": {
    "fa": "تقسیم کار با ابزارها",
    "en": "Tool Division of Labor"
   },
   "text": "مدل متنی بازنویسی و تکیه را می‌سنجد؛ صدا را آینه، ضبط و دیکتهٔ ماشینی؛ داور تلفظ دیکشنری است."
  },
  {
   "n": 7,
   "title": {
    "fa": "شنیدن پیش از گفتن",
    "en": "Perception Before Production"
   },
   "text": "در هر درس، اول تشخیص شنیداری، بعد تولید کنترل‌شده، هدایت‌شده و آزاد."
  }
 ],
 "rungs": [
  {
   "id": "sound",
   "title": {
    "fa": "صدا",
    "en": "Sound"
   }
  },
  {
   "id": "syllable",
   "title": {
    "fa": "هجا",
    "en": "Syllable"
   }
  },
  {
   "id": "word",
   "title": {
    "fa": "کلمه",
    "en": "Word"
   }
  },
  {
   "id": "group",
   "title": {
    "fa": "گروه آهنگ",
    "en": "Thought Group"
   }
  },
  {
   "id": "sentence",
   "title": {
    "fa": "جمله",
    "en": "Sentence"
   }
  },
  {
   "id": "connected",
   "title": {
    "fa": "گفتار پیوسته",
    "en": "Connected Speech"
   }
  }
 ],
 "diffTypes": {
  "notInPersian": "در فارسی نیست",
  "notInEnglish": "در انگلیسی نیست",
  "oneToMany": "یک به چند",
  "order": "ترتیب متفاوت",
  "same": "همسان"
 },
 "priorities": {
  "critical": "بحرانی",
  "important": "مهم",
  "secondary": "ثانویه",
  "none": "—"
 },
 "keyIntro": "هجده نشانهٔ واکه. حرف تک یعنی واکهٔ کوتاه و شل؛ حرف دوتایی یعنی واکهٔ بلند. `ih` و `eh` در هجای بسته `i` و `e` نوشته می‌شوند. واکهٔ *law* و *caught* همان `ah` است (ادغام *cot* و *caught*). ستون ARPAbet نگاشت داده به کلید است: تلفظ هر کلمه در داده به ARPAbet گسترش‌یافته ذخیره می‌شود و build بازنویسی را می‌سازد.",
 "vowels": [
  {
   "key": "ee",
   "anchor": "see",
   "fa": "«ای» در «سیب»",
   "arpa": [
    "IY"
   ],
   "group": "long"
  },
  {
   "key": "ih",
   "anchor": "sit",
   "fa": null,
   "arpa": [
    "IH"
   ],
   "group": "lax"
  },
  {
   "key": "eh",
   "anchor": "bed",
   "fa": "کسره",
   "arpa": [
    "EH"
   ],
   "group": "lax"
  },
  {
   "key": "a",
   "anchor": "cat",
   "fa": "«ـَ» در «کَت»، با فتحهٔ تهرانی",
   "arpa": [
    "AE"
   ],
   "group": "lax"
  },
  {
   "key": "ah",
   "anchor": "father, law",
   "fa": "«آ» در «آب»",
   "arpa": [
    "AA",
    "AO"
   ],
   "group": "long"
  },
  {
   "key": "oo",
   "anchor": "food",
   "fa": "«او» در «دود»",
   "arpa": [
    "UW"
   ],
   "group": "long"
  },
  {
   "key": "u",
   "anchor": "book",
   "fa": null,
   "arpa": [
    "UH"
   ],
   "group": "lax"
  },
  {
   "key": "uh",
   "anchor": "cup, about",
   "fa": null,
   "arpa": [
    "AH"
   ],
   "group": "lax"
  },
  {
   "key": "ay",
   "anchor": "day",
   "fa": "«ـِی» در «کِی»",
   "arpa": [
    "EY"
   ],
   "group": "glide"
  },
  {
   "key": "ai",
   "anchor": "my",
   "fa": "«ـای» در «چای»",
   "arpa": [
    "AY"
   ],
   "group": "glide"
  },
  {
   "key": "oy",
   "anchor": "boy",
   "fa": "«ـُی» در «هُی»",
   "arpa": [
    "OY"
   ],
   "group": "glide"
  },
  {
   "key": "ow",
   "anchor": "now",
   "fa": null,
   "arpa": [
    "AW"
   ],
   "group": "glide"
  },
  {
   "key": "oh",
   "anchor": "go",
   "fa": "«ـَو» در «نوروز»، در تلفظ رسمی",
   "arpa": [
    "OW"
   ],
   "group": "glide"
  },
  {
   "key": "er",
   "anchor": "bird, letter",
   "fa": null,
   "arpa": [
    "ER"
   ],
   "group": "r"
  },
  {
   "key": "ar",
   "anchor": "car",
   "fa": null,
   "arpa": [
    "AA R"
   ],
   "group": "r"
  },
  {
   "key": "or",
   "anchor": "more",
   "fa": null,
   "arpa": [
    "AO R"
   ],
   "group": "r"
  },
  {
   "key": "air",
   "anchor": "chair",
   "fa": null,
   "arpa": [
    "EH R"
   ],
   "group": "r"
  },
  {
   "key": "eer",
   "anchor": "here",
   "fa": null,
   "arpa": [
    "IY R",
    "IH R"
   ],
   "group": "r"
  }
 ],
 "consonantNote": "همخوان‌ها یک‌به‌یک‌اند و جز `HH` ← `h`, `JH` ← `j` و `DH` ← `dh` همان حرف ARPAbet را می‌گیرند. `NG` پیش از `K` و `G` درون هجا `n` نوشته می‌شود. نمادهای گسترش‌یافته: `DX` ← `d` (`FLP`), `Q` ← `t` (`GLT`), `EN` / `EL` / `EM` ← `n` / `l` / `m` بدون واکه (`SYL`).",
 "pitfallsIntro": "هر دام خطای قابل‌پیش‌بینی از روی فارسی است، به یکی از پنج نوع تفاوت `G01` بخش 0.4 وصل است، و اولویتش در دو مسیر جدا سنجیده می‌شود: تولید (خطای من فهم شنونده را مختل می‌کند؟) و شناخت (ندانستنش فهم من از گفتار طبیعی را مختل می‌کند؟).",
 "pitfalls": [
  {
   "id": "P-01",
   "title": {
    "fa": "واکهٔ اضافه پیش یا میان خوشهٔ آغازین",
    "en": "Vowel Inserted in Initial Clusters"
   },
   "type": "order",
   "wrong": "[[rsx:eh-SKOOL]] · [[rsx:puh-LEEZ]]",
   "right": "[[rs:SKOOL]] · [[rs:PLEEZ]]",
   "production": "critical",
   "recognition": "important",
   "lessons": [
    "P.L02"
   ]
  },
  {
   "id": "P-02",
   "title": {
    "fa": "شکستن یا خوردن خوشهٔ پایانی",
    "en": "Broken or Dropped Final Clusters"
   },
   "type": "order",
   "wrong": "[[rsx:ASK-uh]]",
   "right": "[[rs:ASK]]",
   "production": "important",
   "recognition": "important",
   "lessons": [
    "P.L03"
   ]
  },
  {
   "id": "P-03",
   "title": {
    "fa": "TH به‌جای S, Z, T یا D",
    "en": "TH Replaced by S, Z, T or D"
   },
   "type": "notInPersian",
   "wrong": "[[rsx:SINK]] برای *think*",
   "right": "[[rs:THINK]]",
   "production": "secondary",
   "recognition": "important",
   "lessons": [
    "P.L05"
   ]
  },
  {
   "id": "P-04",
   "title": {
    "fa": "W و V جابه‌جا",
    "en": "W and V Swapped"
   },
   "type": "oneToMany",
   "wrong": "[[rsx:VET]] برای *wet*",
   "right": "[[rs:WET]]",
   "production": "important",
   "recognition": "important",
   "lessons": [
    "P.L04"
   ]
  },
  {
   "id": "P-05",
   "title": {
    "fa": "واکهٔ کوتاه کشیده می‌شود",
    "en": "Short Vowel Lengthened"
   },
   "type": "oneToMany",
   "wrong": "[[rsx:SEET]] برای *sit*",
   "right": "[[rs:SIT]]",
   "production": "critical",
   "recognition": "critical",
   "lessons": [
    "P.L06"
   ]
  },
  {
   "id": "P-06",
   "title": {
    "fa": "واکه‌های *cat*, *bet* و *cup* یکی می‌شوند",
    "en": "The *cat*, *bet*, *cup* Vowels Merged"
   },
   "type": "oneToMany",
   "wrong": "[[rsx:BED]] برای *bad*",
   "right": "[[rs:BAD]]",
   "production": "important",
   "recognition": "important",
   "lessons": [
    "P.L07"
   ]
  },
  {
   "id": "P-07",
   "title": {
    "fa": "تلفظ املایی",
    "en": "Spelling Pronunciation"
   },
   "type": "notInPersian",
   "wrong": "[[rsx:WER-ked]] برای *worked*",
   "right": "[[rs:WERKT]]",
   "production": "important",
   "recognition": "important",
   "lessons": [
    "P.L03",
    "P.L10"
   ]
  },
  {
   "id": "P-08",
   "title": {
    "fa": "R فارسی به‌جای R آمریکایی",
    "en": "Persian R for American R"
   },
   "type": "notInPersian",
   "wrong": "R لرزان در *car*",
   "right": "[[rs:KAR]] با زبان عقب‌کشیده",
   "production": "secondary",
   "recognition": "secondary",
   "lessons": [
    "P.L09"
   ]
  },
  {
   "id": "P-09",
   "title": {
    "fa": "واکهٔ مرکب صاف می‌شود",
    "en": "Gliding Vowel Flattened"
   },
   "type": "notInPersian",
   "wrong": "*go* با «اُ»ی صاف",
   "right": "[[rs:GOH]] سُرخورده",
   "production": "important",
   "recognition": "important",
   "lessons": [
    "P.L08"
   ]
  },
  {
   "id": "P-10",
   "title": {
    "fa": "L روشن در پایان هجا",
    "en": "Clear L at Syllable End"
   },
   "type": "notInPersian",
   "wrong": "*ball* با L فارسی",
   "right": "L تیره",
   "production": "secondary",
   "recognition": "secondary",
   "lessons": [
    "P.L09"
   ]
  },
  {
   "id": "P-11",
   "title": {
    "fa": "هجای بی‌تکیه با واکهٔ کامل",
    "en": "Full Vowel in Unstressed Syllables"
   },
   "type": "notInPersian",
   "wrong": "[[rsx:a-BOWT]] برای *about*",
   "right": "[[rs:uh-BOWT]]",
   "production": "important",
   "recognition": "critical",
   "lessons": [
    "P.L13",
    "P.L18"
   ]
  },
  {
   "id": "P-12",
   "title": {
    "fa": "ضرب یکنواخت هجاها",
    "en": "Even Syllable Timing"
   },
   "type": "notInPersian",
   "wrong": "همهٔ هجاها هم‌اندازه",
   "right": "هجای پرتکیه بلند، بقیه کوتاه",
   "production": "secondary",
   "recognition": "critical",
   "lessons": [
    "P.L20"
   ]
  },
  {
   "id": "P-13",
   "title": {
    "fa": "واکهٔ اضافه در همخوان هجایی",
    "en": "Vowel Added to Syllabic Consonants"
   },
   "type": "notInPersian",
   "wrong": "[[rsx:BUH-tuhn]]",
   "right": "[[rs:BUH-tn]]",
   "production": "secondary",
   "recognition": "secondary",
   "lessons": [
    "P.L25"
   ]
  },
  {
   "id": "P-14",
   "title": {
    "fa": "وضعیت دهان فارسی",
    "en": "Persian Articulatory Setting"
   },
   "type": "notInPersian",
   "wrong": "فک و زبان در حالت فارسی",
   "right": "زبان شل‌تر، لب‌ها فعال‌تر",
   "production": "secondary",
   "recognition": "none",
   "lessons": [
    "P.L28"
   ]
  },
  {
   "id": "P-15",
   "title": {
    "fa": "تکیه روی هجای آخر",
    "en": "Stress on the Last Syllable"
   },
   "type": "order",
   "wrong": "[[rsx:prah-BLEM]]",
   "right": "[[rs:PRAH-bluhm]]",
   "production": "critical",
   "recognition": "important",
   "lessons": [
    "P.L11",
    "P.L12"
   ]
  }
 ],
 "codesIntro": "کد پدیده برای یادداشت نویسنده و نمایه است و در متن درس دیده نمی‌شود.",
 "codes": [
  {
   "id": "RED",
   "title": {
    "fa": "کاهش واکه",
    "en": "vowel reduction"
   },
   "lessons": [
    "P.L07",
    "P.L13",
    "P.L18"
   ]
  },
  {
   "id": "FLP",
   "title": {
    "fa": "T و D روان",
    "en": "flapping"
   },
   "lessons": [
    "P.L16",
    "P.L25"
   ]
  },
  {
   "id": "LNK",
   "title": {
    "fa": "اتصال و هجابندی دوباره",
    "en": "linking & resyllabification"
   },
   "lessons": [
    "P.L24"
   ]
  },
  {
   "id": "WKF",
   "title": {
    "fa": "صورت ضعیف",
    "en": "weak form"
   },
   "lessons": [
    "P.L18",
    "P.L19"
   ]
  },
  {
   "id": "SYN",
   "title": {
    "fa": "هجای بلعیده",
    "en": "syncope"
   },
   "lessons": [
    "P.L10"
   ]
  },
  {
   "id": "ASM",
   "title": {
    "fa": "همگون‌شدن",
    "en": "assimilation"
   },
   "lessons": [
    "P.L26"
   ]
  },
  {
   "id": "COA",
   "title": {
    "fa": "ادغام",
    "en": "coalescence"
   },
   "lessons": [
    "P.L26"
   ]
  },
  {
   "id": "DIS",
   "title": {
    "fa": "ناهمگون‌شدن",
    "en": "dissimilation"
   },
   "lessons": [
    "P.L10"
   ]
  },
  {
   "id": "ING",
   "title": {
    "fa": "کوتاه‌شدن پایانهٔ -ing",
    "en": "-ing reduction"
   },
   "lessons": [
    "P.L27"
   ]
  },
  {
   "id": "AUX",
   "title": {
    "fa": "افتادن فعل کمکی",
    "en": "auxiliary ellipsis"
   },
   "lessons": [
    "P.L27"
   ]
  },
  {
   "id": "SYL",
   "title": {
    "fa": "همخوان هجایی",
    "en": "syllabic consonant"
   },
   "lessons": [
    "P.L25"
   ]
  },
  {
   "id": "UNR",
   "title": {
    "fa": "T رهانشده",
    "en": "unreleased T"
   },
   "lessons": [
    "P.L25"
   ]
  },
  {
   "id": "GLT",
   "title": {
    "fa": "T چاکنایی",
    "en": "glottal T"
   },
   "lessons": [
    "P.L25"
   ]
  },
  {
   "id": "YOD",
   "title": {
    "fa": "صدای افزودهٔ Y",
    "en": "yod"
   },
   "lessons": [
    "P.L10"
   ]
  }
 ],
 "skeletonIntro": "هر درس تلفظ بلوک‌های زیر را به همین ترتیب دارد. عنوان و نشان بلوک‌ها از `C00` می‌آید؛ جدول بعدی تفاوت‌ها با اسکلت گرامر را نشان می‌دهد.",
 "skeleton": [
  {
   "block": "why",
   "num": 1,
   "status": "required"
  },
  {
   "block": "cando",
   "num": 2,
   "status": "required"
  },
  {
   "block": "window",
   "num": 3,
   "status": "required"
  },
  {
   "block": "notice",
   "num": 4,
   "status": "required"
  },
  {
   "block": "rule",
   "num": 5,
   "status": "required"
  },
  {
   "block": "contrast",
   "num": 6,
   "status": "optional",
   "when": "وقتی جفت کمینهٔ واقعی هست"
  },
  {
   "block": "fuller",
   "num": 7,
   "status": "optional",
   "when": "وقتی درس قاعدهٔ ساده‌شدهٔ درسی قبلی را کامل می‌کند"
  },
  {
   "block": "pitfall",
   "num": 8,
   "status": "optional",
   "when": "وقتی درس در کاتالوگ دام دارد؛ آن‌وقت اجباری است"
  },
  {
   "block": "mnemonic",
   "num": 9,
   "status": "optional",
   "when": "فقط جایی که واقعاً کمک می‌کند"
  },
  {
   "block": "mirror",
   "num": 10,
   "status": "optional",
   "when": "وقتی صدا جای زبان یا لب دیدنی دارد"
  },
  {
   "block": "realspeech",
   "num": 11,
   "status": "optional",
   "when": "وقتی صورت گفتاری با صورت جدا فرق دارد"
  },
  {
   "block": "bridge",
   "num": 12,
   "status": "optional",
   "when": "وقتی یکی از ده خانوادهٔ 🔊 گرامر به این درس می‌رسد"
  },
  {
   "block": "practice",
   "num": 13,
   "status": "required"
  },
  {
   "block": "mouth",
   "num": 14,
   "status": "required"
  },
  {
   "block": "output",
   "num": 15,
   "status": "required"
  },
  {
   "block": "wordbank",
   "num": 16,
   "status": "required"
  },
  {
   "block": "ai",
   "num": 17,
   "status": "required"
  },
  {
   "block": "selfcheck",
   "num": 18,
   "status": "required"
  },
  {
   "block": "key",
   "num": 19,
   "status": "required",
   "derived": true
  }
 ],
 "blocks": [
  {
   "emoji": "📈",
   "title": {
    "fa": "قاعدهٔ کامل‌تر",
    "en": "Fuller Rule"
   },
   "status": "می‌ماند، وقتی درس قاعدهٔ ساده‌شدهٔ درسی قبلی را کامل می‌کند",
   "lucide": "trending-up"
  },
  {
   "emoji": "🔀",
   "title": {
    "fa": "تمایز",
    "en": "Contrast"
   },
   "status": "می‌ماند؛ محتوایش جفت کمینه",
   "lucide": "git-compare"
  },
  {
   "emoji": "🔊",
   "title": {
    "fa": "نکتهٔ تلفظ",
    "en": "Sound Note"
   },
   "status": "حذف — در این سری همه‌چیز تلفظ است",
   "lucide": "—"
  },
  {
   "emoji": "🔗",
   "title": {
    "fa": "پل به گرامر",
    "en": "Grammar Bridge"
   },
   "status": "جایگزین 🔊: همان مثال بلوک 🔊 گرامر، این بار با بازنویسی",
   "lucide": "link"
  },
  {
   "emoji": "👄",
   "title": {
    "fa": "تمرین دهان",
    "en": "Mouth Practice"
   },
   "status": "افزوده؛ بدون پاسخ‌نامه، و صریحاً گفته می‌شود",
   "lucide": "smile"
  },
  {
   "emoji": "🪞",
   "title": {
    "fa": "آزمون آینه",
    "en": "Mirror Test"
   },
   "status": "افزوده؛ خودسنجش فیزیکی همان صدا",
   "lucide": "scan-face"
  },
  {
   "emoji": "🗣️",
   "title": {
    "fa": "در گفتار واقعی",
    "en": "In Real Speech"
   },
   "status": "افزوده؛ دو ستون 🗣️ بگو و 👂 بشنو؛ برای 👂 عبارت جست‌وجو در YouGlish",
   "lucide": "mic · ear"
  }
 ],
 "bands": [
  {
   "id": "A",
   "label": "الف",
   "title": {
    "fa": "تشخیص جفت کمینه",
    "en": "Minimal-Pair Discrimination"
   },
   "text": "صدای دو عضو جفت از دیکشنری یا YouGlish، با عبارت جست‌وجو در خود درس؛ در اپ، پخش تصادفی با صداهای مختلف و بازخورد فوری",
   "key": true
  },
  {
   "id": "B",
   "label": "ب",
   "title": {
    "fa": "هجا، تکیه و واکهٔ پرتکیه",
    "en": "Syllables, Stress & the Stressed Vowel"
   },
   "text": "شمارش هجا، علامت‌گذاری تکیه، و نام‌بردن کلمهٔ لنگر واکهٔ هجای پرتکیه",
   "key": true
  },
  {
   "id": "C",
   "label": "پ",
   "title": {
    "fa": "بازنویسی و تصحیح",
    "en": "Respelling & Correction"
   },
   "text": "صورت ✗ داده می‌شود و بازنویسی درست خواسته می‌شود (`AI-7`)",
   "key": true
  },
  {
   "id": "D",
   "label": "ت",
   "title": {
    "fa": "تمرین هدایت‌شده",
    "en": "Guided Practice"
   },
   "text": "گفت‌وگوی کوتاه با هوش مصنوعی روی صدا یا الگوی تکیهٔ درس؛ متن دیکتهٔ صوتی بازخورد است",
   "key": "sample"
  },
  {
   "id": "M",
   "label": "ث 👄",
   "title": {
    "fa": "تمرین دهان",
    "en": "Mouth Practice"
   },
   "text": "کلمه‌های تنها و هر دو عضو جفت‌ها به ترتیب تصادفی برای دیکتهٔ ماشینی؛ جمله فقط برای روانی",
   "key": false
  }
 ],
 "prompts": [
  {
   "id": "AI-7",
   "title": {
    "fa": "بررسی بازنویسی",
    "en": "Respelling Check"
   },
   "text": "فراگیر کلمه را با کلید بازنویسی می‌کند و مدل تصحیح می‌کند. نسخهٔ فشردهٔ کلید داخل خود پرامپت می‌آید، چون مدل کلید ما را نمی‌شناسد؛ و پرامپت صریحاً می‌گوید داور دیکشنری است. `AI-4` (تمرین صدا) الگوی پیش‌فرض این سری است."
  }
 ],
 "tools": [
  {
   "title": {
    "fa": "آینه",
    "en": "Mirror"
   },
   "text": "جای زبان و شکل لب؛ بلوک 🪞"
  },
  {
   "title": {
    "fa": "ضبط، مقایسه، تکرار",
    "en": "Record, Compare, Repeat"
   },
   "text": "صدای خود را کنار نمونهٔ دیکشنری"
  },
  {
   "title": {
    "fa": "دیکتهٔ ماشینی",
    "en": "Machine Dictation"
   },
   "text": "کلمهٔ تنها را در میکروفون کیبورد گوشی بخوان؛ اگر درست تایپ شد، فهم‌پذیر بوده. جمله سنجه نیست، چون سیستم از بافت حدس می‌زند"
  },
  {
   "title": {
    "fa": "دیکشنری و YouGlish",
    "en": "Dictionary & YouGlish"
   },
   "text": "صوت از Merriam-Webster یا Cambridge، نماد فقط از Cambridge؛ YouGlish برای شنیدن کلمه در گفتار واقعی"
  }
 ],
 "vocIntro": "هر کلمهٔ مثال از واژگان جزوه‌های گرامر تا همتای همان جزوهٔ تلفظ است، یا از این فهرست پایه: کلمه‌های بسیار رایج مدرسه که جفت‌های کمینهٔ درس‌های صدا به آن‌ها نیاز دارند. لنگرهای کلید واکه هم مجازند. کلمهٔ بیرون از این دو، فقط در فهرست `compareOnly` جزوه و با برچسب «فقط برای مقایسه» می‌آید؛ منبع انگلیسی کلمه‌های قرضی فارسی در بلوک 🪟 در فهرست `loanwords` جزوه ثبت می‌شود.",
 "vocA1": [
  {
   "en": "sit",
   "fa": "نشستن"
  },
  {
   "en": "seat",
   "fa": "صندلی"
  },
  {
   "en": "leave",
   "fa": "ترک کردن"
  },
  {
   "en": "ship",
   "fa": "کشتی"
  },
  {
   "en": "ask",
   "fa": "پرسیدن"
  },
  {
   "en": "wet",
   "fa": "خیس"
  },
  {
   "en": "week",
   "fa": "هفته"
  },
  {
   "en": "sport",
   "fa": "ورزش"
  },
  {
   "en": "cup",
   "fa": "فنجان"
  },
  {
   "en": "cap",
   "fa": "کلاه لبه‌دار"
  },
  {
   "en": "run",
   "fa": "دویدن"
  },
  {
   "en": "money",
   "fa": "پول"
  },
  {
   "en": "some",
   "fa": "مقداری"
  },
  {
   "en": "bird",
   "fa": "پرنده"
  },
  {
   "en": "ball",
   "fa": "توپ"
  },
  {
   "en": "sixteen",
   "fa": "شانزده"
  },
  {
   "en": "sixty",
   "fa": "شصت"
  },
  {
   "en": "seventeen",
   "fa": "هفده"
  },
  {
   "en": "seventy",
   "fa": "هفتاد"
  },
  {
   "en": "eighteen",
   "fa": "هجده"
  },
  {
   "en": "eighty",
   "fa": "هشتاد"
  },
  {
   "en": "nineteen",
   "fa": "نوزده"
  },
  {
   "en": "ninety",
   "fa": "نود"
  },
  {
   "en": "february",
   "fa": "فوریه"
  },
  {
   "en": "wednesday",
   "fa": "چهارشنبه"
  },
  {
   "en": "Iranian",
   "fa": "ایرانی"
  },
  {
   "en": "sell",
   "fa": "فروختن"
  },
  {
   "en": "button",
   "fa": "دکمه"
  },
  {
   "en": "internet",
   "fa": "اینترنت"
  }
 ],
 "diagnosticIntro": "آزمون تشخیصی بیست کلمه است، ده جفت کمینه که هر دو عضوشان کلمهٔ واقعی‌اند. در `P01` بخش 0.12 و در درس 29 از همین داده ساخته می‌شود.",
 "diagnostic": [
  {
   "words": [
    "sit",
    "seat"
   ],
   "pit": "P-05"
  },
  {
   "words": [
    "live",
    "leave"
   ],
   "pit": "P-05"
  },
  {
   "words": [
    "bad",
    "bed"
   ],
   "pit": "P-06"
  },
  {
   "words": [
    "cap",
    "cup"
   ],
   "pit": "P-06"
  },
  {
   "words": [
    "wet",
    "vet"
   ],
   "pit": "P-04"
  },
  {
   "words": [
    "think",
    "sink"
   ],
   "pit": "P-03"
  },
  {
   "words": [
    "school",
    "sport"
   ],
   "pit": "P-01"
  },
  {
   "words": [
    "please",
    "blue"
   ],
   "pit": "P-01"
  },
  {
   "words": [
    "worked",
    "walked"
   ],
   "pit": "P-07"
  },
  {
   "words": [
    "problem",
    "doctor"
   ],
   "pit": "P-15"
  }
 ],
 "soundMapIntro": "هر بلوک 🔊 جزوه‌های گرامر به درس یا درس‌های تلفظی می‌رسد که همان پدیده را آموزش می‌دهند. ضمیمهٔ پ `P05` و پیوندهای بلوک 🔊 از همین نگاشت ساخته می‌شوند.",
 "soundMap": [
  {
   "g": "G.L01",
   "fa": "بی‌تکیه‌بودن *be*",
   "p": [
    "P.L18"
   ]
  },
  {
   "g": "G.L02",
   "fa": "سه صدای *-s* جمع",
   "p": [
    "P.L03"
   ]
  },
  {
   "g": "G.L03",
   "fa": "سه صدای *'s*",
   "p": [
    "P.L03"
   ]
  },
  {
   "g": "G.L04",
   "fa": "تکیهٔ گروه اسمی — *a red car*",
   "p": [
    "P.L17",
    "P.L23"
   ]
  },
  {
   "g": "G.L05",
   "fa": "سه صدای *-s* سوم‌شخص",
   "p": [
    "P.L03"
   ]
  },
  {
   "g": "G.L06",
   "fa": "*don't* و `t` پایانی",
   "p": [
    "P.L19",
    "P.L25"
   ]
  },
  {
   "g": "G.L07",
   "fa": "آهنگ سؤال Wh و بله/خیر",
   "p": [
    "P.L22"
   ]
  },
  {
   "g": "G.L08",
   "fa": "آهنگ امری و تکیهٔ *Don't*",
   "p": [
    "P.L22",
    "P.L19"
   ]
  },
  {
   "g": "G.L09",
   "fa": "حرف اضافهٔ بی‌تکیه و کاهش واکه",
   "p": [
    "P.L18",
    "P.L13"
   ]
  },
  {
   "g": "G.L10",
   "fa": "*-teen* و *-ty*، صفت مرکب عددی",
   "p": [
    "P.L16"
   ]
  },
  {
   "g": "G.L11",
   "fa": "*there's* و *some* بی‌تکیه",
   "p": [
    "P.L18",
    "P.L24"
   ]
  },
  {
   "g": "G.L12",
   "fa": "*-ing* کوتاه‌شده و *is* بی‌تکیه",
   "p": [
    "P.L27",
    "P.L18"
   ]
  },
  {
   "g": "G.L13",
   "fa": "*-ly* و جای تکیه",
   "p": [
    "P.L14"
   ]
  },
  {
   "g": "G.L14",
   "fa": "*can* و *can't*",
   "p": [
    "P.L19"
   ]
  },
  {
   "g": "G.L15",
   "fa": "سه صدای *-ed*",
   "p": [
    "P.L03"
   ]
  },
  {
   "g": "G.L16",
   "fa": "*read* / *read* و *did you*",
   "p": [
    "P.L26"
   ]
  },
  {
   "g": "G.L17",
   "fa": "*was* و *were* بی‌تکیه، قوی در پاسخ کوتاه",
   "p": [
    "P.L18"
   ]
  },
  {
   "g": "G.L18",
   "fa": "*'ll*, *gonna* (محاوره) و *won't*",
   "p": [
    "P.L18",
    "P.L27",
    "P.L19"
   ]
  },
  {
   "g": "G.L19",
   "fa": "*-er* و *-est*, *than* بی‌تکیه",
   "p": [
    "P.L14",
    "P.L18"
   ]
  },
  {
   "g": "G.L20",
   "fa": "مکث جای ویرگول، *and* کوتاه",
   "p": [
    "P.L21",
    "P.L18"
   ]
  },
  {
   "g": "G.L21",
   "fa": "*have* کوتاه‌شده، *haven't* با تکیه",
   "p": [
    "P.L18",
    "P.L19"
   ]
  },
  {
   "g": "G.L22",
   "fa": "صورت سوم فعل را بشنو، نه *have*",
   "p": [
    "P.L18"
   ]
  },
  {
   "g": "G.L23",
   "fa": "*have to* و *l* خاموش",
   "p": [
    "P.L27",
    "P.L10"
   ]
  },
  {
   "g": "G.L24",
   "fa": "*want to* ← *wanna* (محاوره)",
   "p": [
    "P.L27"
   ]
  },
  {
   "g": "G.L25",
   "fa": "مکث در جملهٔ مرکب، تکیهٔ بند نتیجه",
   "p": [
    "P.L21"
   ]
  },
  {
   "g": "G.L26",
   "fa": "مکث در بند موصولی، *that* بی‌تکیه",
   "p": [
    "P.L21",
    "P.L23"
   ]
  },
  {
   "g": "G.L27",
   "fa": "آهنگ سؤال غیرمستقیم",
   "p": [
    "P.L22"
   ]
  },
  {
   "g": "G.L28",
   "fa": "*was* و *is* بی‌تکیه در مجهول",
   "p": [
    "P.L18"
   ]
  },
  {
   "g": "G.L29",
   "fa": "*too* و *to*، آهنگ و ادب",
   "p": [
    "P.L22",
    "P.L18"
   ]
  }
 ],
 "rules": [
  {
   "id": "P.CAT.01",
   "title": {
    "fa": "شمارهٔ پیوستهٔ درس‌ها",
    "en": "Continuous Lesson Numbers"
   },
   "text": "درس‌های تلفظ از 1 تا 29 پیوسته‌اند و Id هر درس `P.Lnn` با همان شماره است.",
   "check": true
  },
  {
   "id": "P.PAR.01",
   "title": {
    "fa": "جزوهٔ همتا",
    "en": "Paired Handbook"
   },
   "text": "هر جزوهٔ تلفظ یک جزوهٔ گرامر همتا با همان شمارهٔ ترتیب دارد (`P02` با `G02`).",
   "check": true
  },
  {
   "id": "P.PIT.01",
   "title": {
    "fa": "ثبت کامل دام",
    "en": "Complete Pitfall Record"
   },
   "text": "هر دام نوع تفاوت، صورت ✗، صورت ✓ و اولویت در دو مسیر دارد.",
   "check": true
  },
  {
   "id": "P.PIT.02",
   "title": {
    "fa": "ارجاع دوطرفهٔ دام و درس",
    "en": "Two-Way Pitfall Links"
   },
   "text": "هر دام دست‌کم یک درس دارد، و هر دامی که درس در کاتالوگ نام می‌برد، همان درس را در ثبت دام هم دارد.",
   "check": true
  },
  {
   "id": "P.PIT.03",
   "title": {
    "fa": "حداکثر دو دام",
    "en": "Two Pitfalls Max"
   },
   "text": "هیچ درسی بیش از دو دام ندارد.",
   "check": true
  },
  {
   "id": "P.COD.01",
   "title": {
    "fa": "ارجاع دوطرفهٔ کد و درس",
    "en": "Two-Way Code Links"
   },
   "text": "هر کد پدیده الگوی `C.NS.08` را دارد، دست‌کم یک درس دارد، و ارجاعش با کاتالوگ دوطرفه است.",
   "check": true
  },
  {
   "id": "P.PRN.01",
   "title": {
    "fa": "تلفظ ARPAbet معتبر",
    "en": "Valid ARPAbet"
   },
   "text": "هر `[[pron:…]]` فقط واج‌های ARPAbet گسترش‌یافتهٔ `P00` را دارد، هر هجا یک هسته، و دقیقاً یک تکیهٔ اصلی در کلمهٔ چندهجایی.",
   "check": true
  },
  {
   "id": "P.PRN.02",
   "title": {
    "fa": "آزمون‌های مرجع مبدل",
    "en": "Converter Reference Tests"
   },
   "text": "مبدل ARPAbet هر نمونهٔ `pronTests` را دقیقاً به بازنویسی مرجعش تبدیل می‌کند؛ هر تغییر در نگاشت کلید که یکی را بشکند، خطاست.",
   "check": true
  },
  {
   "id": "P.CMU.01",
   "title": {
    "fa": "هم‌خوانی با CMUdict",
    "en": "CMUdict Agreement"
   },
   "text": "هر `[[pron:word|…]]` و هر نمونهٔ `pronTests` با یکی از صورت‌های CMUdict مقایسه می‌شود: شمار هجا، جای تکیهٔ اصلی و همخوان‌ها. هم‌ارزی‌های اعلام‌شده: `AA` و `AO` (D-021)، `DX` با `T` یا `D`, `Q` با `T`, `EN` / `EL` / `EM` با `AH0` و همخوان. اختلاف واکهٔ بی‌تکیه فقط برای بازبینی است. داور نهایی Merriam-Webster می‌ماند.",
   "check": true
  },
  {
   "id": "P.KEY.01",
   "title": {
    "fa": "نشانه‌های کلید",
    "en": "Key Symbols Only"
   },
   "text": "هر بازنویسی فقط از نشانه‌های کلید ساخته می‌شود؛ `c`, `q`, `x`، آپاستروف و نشانهٔ آوایی ندارد.",
   "check": true
  },
  {
   "id": "P.KEY.02",
   "title": {
    "fa": "یک تکیهٔ اصلی",
    "en": "One Primary Stress"
   },
   "text": "هر کلمهٔ چندهجایی دقیقاً یک هجای پرتکیه دارد؛ تکیهٔ ثانویه فقط پیش از اصلی علامت می‌خورد.",
   "check": true
  },
  {
   "id": "P.KEY.03",
   "title": {
    "fa": "خوانش یکتا",
    "en": "Unique Parse"
   },
   "text": "درون هجا بلندترین نشانه خوانده می‌شود و خط تیره تنها جداکننده است؛ هر بازنویسی فقط یک خوانش دارد.",
   "check": true
  },
  {
   "id": "P.KEY.04",
   "title": {
    "fa": "هجای باز و بسته",
    "en": "Open & Closed Syllables"
   },
   "text": "`ih` و `eh` فقط در هجای باز؛ `air` فقط در پایان هجا؛ `ng` پیش از k و g نمی‌آید.",
   "check": true
  },
  {
   "id": "P.LSN.01",
   "title": {
    "fa": "اسکلت درس تلفظ",
    "en": "Pronunciation Lesson Skeleton"
   },
   "text": "درس‌های هر جزوه همان درس‌های کاتالوگ‌اند، به همان ترتیب. بلوک‌ها فقط از بلوک‌های سری P، به ترتیب اسکلت، و همهٔ بلوک‌های اجباری حاضر؛ خودسنجی پنج قلم؛ واژگان حداکثر هشت کلمه؛ و دام‌های بلوک ⚠️ دقیقاً همان دام‌های کاتالوگ آن درس.",
   "check": true
  },
  {
   "id": "P.PRC.01",
   "title": {
    "fa": "بندهای درس تلفظ",
    "en": "Pronunciation Exercise Bands"
   },
   "text": "بلوک ✏️ یک بند از هر نوع دارد: تشخیص (الف)، کنترل‌شده (ب)، بازنویسی (پ) و آزاد (ت)؛ بلوک 👄 دقیقاً یک بند `B.mouth` بدون پاسخ. ترتیب بندها بر پایهٔ رتبهٔ نوعشان است.",
   "check": true
  },
  {
   "id": "P.MAP.01",
   "title": {
    "fa": "نگاشت 🔊 به درس تلفظ",
    "en": "Sound-Note Map"
   },
   "text": "هر درس گرامری که بلوک 🔊 دارد، دقیقاً یک ردیف در `soundMap` دارد، و هر درس تلفظ آن ردیف در کاتالوگ هست.",
   "check": true
  },
  {
   "id": "P.VOC.01",
   "title": {
    "fa": "واژگان جفت‌شده",
    "en": "Paired Vocabulary"
   },
   "text": "هر کلمهٔ مثال در درس‌ها و مرورهای جزوهٔ تلفظ — هر `[[pron:word|…]]` و هر کلمهٔ ایتالیک — از واژگان جزوه‌های گرامر تا همتای همان جزوه، از فهرست پایهٔ `vocA1` یا از لنگرهای کلید است. عضو بیرون از سطح فقط در `compareOnly` جزوه و با برچسب «فقط برای مقایسه» در همان درس. تکه‌های املایی کوتاه (*ea*, *th*) کلمه شمرده نمی‌شوند.",
   "check": true
  }
 ],
 "consonants": {
  "B": "b",
  "CH": "ch",
  "D": "d",
  "DH": "dh",
  "F": "f",
  "G": "g",
  "HH": "h",
  "JH": "j",
  "K": "k",
  "L": "l",
  "M": "m",
  "N": "n",
  "NG": "ng",
  "P": "p",
  "R": "r",
  "S": "s",
  "SH": "sh",
  "T": "t",
  "TH": "th",
  "V": "v",
  "W": "w",
  "Y": "y",
  "Z": "z",
  "ZH": "zh",
  "DX": "d",
  "Q": "t",
  "EN": "n",
  "EL": "l",
  "EM": "m"
 },
 "markupIntro": "سه نشانهٔ درون‌خطی بازنویسی را در داده مشخص می‌کنند تا checker آن را بیابد: `[[pron:…]]` تلفظ ARPAbet که build به بازنویسی تبدیل می‌کند، `[[rs:…]]` بازنویسی دستی که هجای پرتکیه‌اش با حروف بزرگ نوشته می‌شود، و `[[rsx:…]]` صورت ✗ که عمداً سنجیده نمی‌شود. هر سه یک‌جور نمایش داده می‌شوند: هجای پرتکیه پررنگ.",
 "pronTests": [
  {
   "arpa": "W AA1 . DX ER0",
   "expect": "WAH-der",
   "word": "water"
  },
  {
   "arpa": "F EH1 B . Y AH0 . W EH2 . R IY0",
   "expect": "FEB-yuh-weh-ree",
   "word": "february"
  },
  {
   "arpa": "D IH1 K . SH AH0 . N EH2 . R IY0",
   "expect": "DIK-shuh-neh-ree",
   "word": "dictionary"
  },
  {
   "arpa": "IH2 N . F ER0 . M EY1 . SH AH0 N",
   "expect": "In-fer-MAY-shuhn",
   "word": "information"
  },
  {
   "arpa": "K AH1 M F . T ER0 . B AH0 L",
   "expect": "KUHMF-ter-buhl",
   "word": "comfortable",
   "allow": [
    "P.CMU.01"
   ],
   "why": "هجای بلعیده (`SYN`)؛ Merriam-Webster هر دو صورت سه‌هجایی و چهارهجایی را دارد"
  },
  {
   "arpa": "B Y UW1 . DX AH0 . F AH0 L",
   "expect": "BYOO-duh-fuhl",
   "word": "beautiful"
  },
  {
   "arpa": "K AA1 R",
   "expect": "KAR",
   "word": "car"
  },
  {
   "arpa": "CH EH1 R",
   "expect": "CHAIR",
   "word": "chair"
  },
  {
   "arpa": "V EH1 . R IY0",
   "expect": "VEH-ree",
   "word": "very"
  },
  {
   "arpa": "TH AE1 NG K",
   "expect": "THANK",
   "word": "thank"
  },
  {
   "arpa": "S IH1 NG . IH0 NG",
   "expect": "SING-ing",
   "word": "singing"
  },
  {
   "arpa": "B AH1 . Q EN0",
   "expect": "BUH-tn",
   "word": "button"
  },
  {
   "arpa": "L IH1 . DX EL0",
   "expect": "LIH-dl",
   "word": "little"
  },
  {
   "arpa": "K AO1 . F IY0",
   "expect": "KAH-fee",
   "word": "coffee"
  },
  {
   "arpa": "B IH1 Z . N IH0 S",
   "expect": "BIZ-nis",
   "word": "business"
  },
  {
   "arpa": "S IH1 . DX IY0",
   "expect": "SIH-dee",
   "word": "city"
  },
  {
   "arpa": "AH2 N . D ER0 . S T AE1 N D",
   "expect": "Uhn-der-STAND",
   "word": "understand"
  },
  {
   "arpa": "N OW1 T . B UH2 K",
   "expect": "NOHT-buk",
   "word": "notebook"
  },
  {
   "arpa": "T UH1 R",
   "expect": "TUR",
   "word": "tour"
  },
  {
   "arpa": "F AY1 . ER0",
   "expect": "FAI-er",
   "word": "fire"
  },
  {
   "arpa": "S IY1 . Y IH0 T",
   "expect": "SEE-yit"
  },
  {
   "arpa": "N EY1 M",
   "expect": "NAYM",
   "word": "name"
  },
  {
   "arpa": "IH1 NG . G L IH0 SH",
   "expect": "IN-glish",
   "word": "english"
  }
 ]
};
