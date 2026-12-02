/* P02-sounds.js — داده‌های جزوه (بخش 1 از 1). ویرایش فقط در همین فایل؛ Markdown از آن ساخته می‌شود. */
window.EFL = window.EFL || {};
(EFL.parts = EFL.parts || []).push({
 "file": "P02",
 "part": 1,
 "of": 1,
 "units": [
  {
   "type": "prose",
   "id": "P02.START",
   "title": {
    "fa": "قبل از شروع",
    "en": "Before You Start"
   },
   "content": [
    {
     "p": "اگر [[file:P01]] را نخوانده‌ای، برگرد و بخوان. این جزوه فرض می‌گیرد که کلید بازنویسی ([[sec:P01.S05]])، هجا و واک‌داری ([[sec:P01.S06]])، چهار ابزار ([[sec:P01.S10]]) و ساختار درس ([[sec:P01.S13]]) را می‌شناسی، و آزمون تشخیصی ([[sec:P01.S12]]) را داده‌ای."
    },
    {
     "p": "این جزوه کنار [[file:G02]] خوانده می‌شود: **یک درس گرامر، بعد یک درس تلفظ**. هر درس حدود بیست دقیقه است، به‌علاوهٔ چند دقیقه تمرین دهان در روزهای بعد. کلمه‌های مثال از واژگان جزوه‌های گرامر 1 و 2 یا از کلمه‌های پایهٔ مدرسه‌اند؛ هر کلمهٔ دیگری با برچسب «فقط برای مقایسه» می‌آید."
    },
    {
     "p": "سه درس اول دربارهٔ **هجا**اند: شمردن، آغاز و پایان آن. شش درس بعد دربارهٔ **صدا**اند: همخوان‌ها و واکه‌هایی که فارسی ندارد یا با هم یکی می‌کند. اگر وقتت کم است، [[lessons:P.L02,P.L06]] را جدی‌تر بگیر؛ دام‌های آن‌ها در مسیر گفتن بحرانی‌اند."
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L01",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** هر کار تلفظ، از خوشه‌های همخوان تا تکیهٔ کلمه، روی یک واحد سوار است: **هجا — syllable**. اگر هجاهای کلمه را درست نشماری، نمی‌دانی کجا واکهٔ اضافه گذاشته‌ای و تکیه باید کجا بنشیند."
      },
      {
       "p": "**چرا حالا؟** املای انگلیسی در شمردن هجا گمراهت می‌کند: *name* دو حرف صدادار دارد ولی یک هجاست. پیش از هر صدای تازه، باید هجا را از روی **صدا** بشماری، نه از روی حرف."
      },
      {
       "p": "**به کجا وصل است؟** همان چیزی است که در [[sec:P01.S06]] دیدی، این بار با تمرین. [[lessons:P.L02,P.L03]] هجاهایی را تمرین می‌کنند که فارسی ندارد، و [[lesson:P.L11]] تکیه را روی همین هجاها می‌گذارد."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس هجاهای هر کلمه را از روی صدا می‌شماری، هستهٔ هر هجا را پیدا می‌کنی، و بازنویسی را هجا به هجا می‌خوانی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "هجای فارسی قاعدهٔ ساده‌ای دارد: **همیشه با یک همخوان شروع می‌شود**، بعد یک واکه می‌آید، و در پایان حداکثر دو همخوان. حتی «آب» با یک همخوان شروع می‌شود: همان گرفتگی کوتاه گلو پیش از «آ»، که خط فارسی با «ا» نشانش می‌دهد."
      },
      {
       "table": {
        "head": [
         "الگوی هجا",
         "فارسی",
         "انگلیسی"
        ],
        "rows": [
         [
          "همخوان + واکه",
          "«نه»، «تو»",
          "*no*, *go*"
         ],
         [
          "همخوان + واکه + همخوان",
          "«سر»، «در»",
          "*sun*, *red*"
         ],
         [
          "همخوان + واکه + دو همخوان",
          "«دست»، «فکر»",
          "*desk*, *first*"
         ],
         [
          "دو یا سه همخوان در آغاز",
          "ندارد",
          "*school*, *street*"
         ],
         [
          "سه همخوان در پایان",
          "ندارد",
          "*friends*"
         ]
        ]
       }
      },
      {
       "p": "سه سطر اول در هر دو زبان هست. دو سطر آخر فقط در انگلیسی است، و همین‌جاست که گوش فارسی واکه‌ای اضافه می‌کند تا هجا را به الگوی خودش برگرداند. این تفاوت از نوع **ترتیب متفاوت** است: صداها آشنا‌اند، ولی جایشان در هجا فرق دارد ([[sec:P01.S04]])."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*name* · *five* · *home*",
        "",
        "*teacher* · *window* · *student*",
        "",
        "*beautiful* · *delicious* · *dangerous*"
       ]
      },
      {
       "p": "هر کلمه را آرام بگو و دستت را زیر چانه بگذار. فک در هر کلمهٔ سطر اول چند بار پایین می‌آید؟ در سطر دوم و سوم چطور؟ حالا حرف‌های صدادار هر کلمه را بشمار. این دو عدد همیشه یکی‌اند؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "هجا یعنی یک هستهٔ واکه",
        "en": "A Syllable Has One Vowel Sound"
       },
       "lvl": 4
      },
      {
       "p": "هر هجا دقیقاً **یک صدای واکه** دارد که هستهٔ آن است. همخوان‌ها دور این هسته می‌نشینند. پس شمار هجاها برابر شمار **صداهای** واکه است، نه حرف‌های صدادار."
      },
      {
       "table": {
        "head": [
         "کلمه",
         "حرف صدادار",
         "صدای واکه",
         "هجا"
        ],
        "rows": [
         [
          "*name*",
          "2 (*a*, *e*)",
          "1",
          "[[pron:name|N EY1 M]]"
         ],
         [
          "*teacher*",
          "3 (*e*, *a*, *e*)",
          "2",
          "[[pron:teacher|T IY1 . CH ER0]]"
         ],
         [
          "*beautiful*",
          "5",
          "3",
          "[[pron:beautiful|B Y UW1 . DX AH0 . F AH0 L]]"
         ]
        ]
       }
      },
      {
       "p": "*e* پایانی در *name*, *five* و *home* صدا ندارد؛ فقط می‌گوید واکهٔ قبلی «بلند» است. و *ea* در *teacher* دو حرف است ولی یک صدا."
      },
      {
       "h": {
        "fa": "هجا در بازنویسی",
        "en": "Syllables in Respelling"
       },
       "lvl": 4
      },
      {
       "p": "در بازنویسی، **خط تیره** مرز هجاست و هر تکه یک هسته دارد: [[pron:student|S T UW1 . D AH0 N T]] دو تکه است و [[pron:dangerous|D EY1 N . JH ER0 . AH0 S]] سه تکه. هجای پرتکیه با حروف بزرگ و پررنگ می‌آید؛ جای تکیه را در [[lesson:P.L11]] یاد می‌گیری. فعلاً فقط تکه‌ها را بشمار."
      },
      {
       "p": "همخوان میان دو واکه معمولاً به هجای **بعدی** می‌رود: [[pron:teacher|T IY1 . CH ER0]]، نه ✗ [[rsx:TEECH-er]]."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**یک ضرب، یک واکه.** هر بار که فک پایین می‌آید، یک هجا گفته‌ای."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه دستت را زیر چانه بگذار و *beautiful* را آرام بگو. باید **سه** بار پایین‌آمدن فک را ببینی و حس کنی. حالا *name* را بگو: فقط **یک** بار. اگر در *name* دو بار پایین آمد، *e* پایانی را خوانده‌ای."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L01.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، یک کلمه شمار هجای متفاوتی دارد. هر کلمه را با دست زیر چانه بگو؛ اگر مطمئن نیستی، صدایش را در دیکشنری بشنو."
         }
        ],
        "items": [
         {
          "id": "P.L01.X01.01",
          "q": "*name* · *five* · *teacher* · *home*",
          "a": [
           "*teacher*"
          ],
          "why": "دو هجا؛ بقیه یک هجا"
         },
         {
          "id": "P.L01.X01.02",
          "q": "*window* · *student* · *school* · *doctor*",
          "a": [
           "*school*"
          ],
          "why": "یک هجا؛ بقیه دو هجا"
         },
         {
          "id": "P.L01.X01.03",
          "q": "*beautiful* · *delicious* · *dangerous* · *brother*",
          "a": [
           "*brother*"
          ],
          "why": "دو هجا؛ بقیه سه هجا"
         },
         {
          "id": "P.L01.X01.04",
          "q": "*like* · *nice* · *time* · *city*",
          "a": [
           "*city*"
          ],
          "why": "دو هجا؛ *e* پایانی در بقیه صدا ندارد"
         },
         {
          "id": "P.L01.X01.05",
          "q": "*street* · *friend* · *desk* · *water*",
          "a": [
           "*water*"
          ],
          "why": "دو هجا؛ بقیه با چند همخوان ولی یک هجا"
         },
         {
          "id": "P.L01.X01.06",
          "q": "*parents* · *lesson* · *remember* · *weekend*",
          "a": [
           "*remember*"
          ],
          "why": "سه هجا؛ بقیه دو هجا"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L01.X02",
        "type": "B.controlled",
        "title": {
         "fa": "هجاها را بشمار",
         "en": "Count the Syllables"
        },
        "intro": [
         {
          "p": "هر کلمه چند هجا دارد؟ پاسخ‌نامه بازنویسی را هم نشان می‌دهد تا تکه‌ها را ببینی."
         }
        ],
        "items": [
         {
          "id": "P.L01.X02.01",
          "q": "*hospital*",
          "a": [
           "3 — [[pron:hospital|HH AA1 S . P IH0 . T AH0 L]]"
          ]
         },
         {
          "id": "P.L01.X02.02",
          "q": "*understand*",
          "a": [
           "3 — [[pron:understand|AH2 N . D ER0 . S T AE1 N D]]"
          ]
         },
         {
          "id": "P.L01.X02.03",
          "q": "*desk*",
          "a": [
           "1 — [[pron:desk|D EH1 S K]]"
          ]
         },
         {
          "id": "P.L01.X02.04",
          "q": "*birthday*",
          "a": [
           "2 — [[pron:birthday|B ER1 TH . D EY2]]"
          ]
         },
         {
          "id": "P.L01.X02.05",
          "q": "*dangerous*",
          "a": [
           "3 — [[pron:dangerous|D EY1 N . JH ER0 . AH0 S]]"
          ]
         },
         {
          "id": "P.L01.X02.06",
          "q": "*students*",
          "a": [
           "2 — [[pron:students|S T UW1 . D AH0 N T S]]"
          ]
         },
         {
          "id": "P.L01.X02.07",
          "q": "*home*",
          "a": [
           "1 — [[pron:home|HH OW1 M]]"
          ]
         },
         {
          "id": "P.L01.X02.08",
          "q": "*expensive*",
          "a": [
           "3 — [[pron:expensive|IH0 K . S P EH1 N . S IH0 V]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L01.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "intro": [
         {
          "p": "کسی که از روی املا می‌خواند، *e* پایانی را هم خوانده است. بازنویسی درست را بنویس."
         }
        ],
        "items": [
         {
          "id": "P.L01.X03.01",
          "q": "*name* — ✗ [[rsx:NAY-mee]]",
          "a": [
           "[[pron:name|N EY1 M]]"
          ],
          "why": "*e* پایانی صدا ندارد؛ یک هجا"
         },
         {
          "id": "P.L01.X03.02",
          "q": "*five* — ✗ [[rsx:FAI-vee]]",
          "a": [
           "[[pron:five|F AY1 V]]"
          ],
          "why": "یک هجا"
         },
         {
          "id": "P.L01.X03.03",
          "q": "*home* — ✗ [[rsx:HOH-mee]]",
          "a": [
           "[[pron:home|HH OW1 M]]"
          ],
          "why": "یک هجا"
         },
         {
          "id": "P.L01.X03.04",
          "q": "*like* — ✗ [[rsx:LAI-kee]]",
          "a": [
           "[[pron:like|L AY1 K]]"
          ],
          "why": "یک هجا"
         },
         {
          "id": "P.L01.X03.05",
          "q": "*time* — ✗ [[rsx:TAI-mee]]",
          "a": [
           "[[pron:time|T AY1 M]]"
          ],
          "why": "یک هجا"
         },
         {
          "id": "P.L01.X03.06",
          "q": "*nice* — ✗ [[rsx:NAI-see]]",
          "a": [
           "[[pron:nice|N AY1 S]]"
          ],
          "why": "یک هجا"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L01.X04",
        "type": "B.free",
        "title": {
         "fa": "بازنویسی خودت",
         "en": "Your Own Respellings"
        },
        "intro": [
         {
          "p": "پنج کلمهٔ دو یا سه‌هجایی از واژگان [[file:G02]] انتخاب کن. هر کدام را با کلید [[sec:P01.S05]] بازنویسی کن و با پرامپت 🤖 همین درس وارسی کن. فعلاً اگر جای تکیه را نمی‌دانی، همهٔ تکه‌ها را کوچک بنویس."
         }
        ],
        "sample": [
         "[[pron:student|S T UW1 . D AH0 N T]]",
         "[[pron:window|W IH1 N . D OW0]]",
         "[[pron:remember|R IH0 . M EH1 M . B ER0]]",
         "[[pron:delicious|D IH0 . L IH1 . SH AH0 S]]",
         "[[pron:weekend|W IY1 . K EH2 N D]]"
        ],
        "sampleWhy": [
         "دو هجا",
         "دو هجا؛ *ow* یک صداست",
         "سه هجا",
         "سه هجا؛ *ci* اینجا صدای `sh` دارد",
         "دو هجا"
        ],
        "sampleNote": "هر کلمه‌ای با شمار هجای درست پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L01.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** هر کلمه را با دست زیر چانه بگو و برای هر هجا یک ضربه با انگشت روی میز بزن. بعد همهٔ کلمه‌ها را به ترتیبی که خودت به هم می‌ریزی برای دیکتهٔ ماشینی بخوان ([[sec:P01.S10]]): هر کلمه‌ای که درست تایپ شد، فهم‌پذیر بوده."
         }
        ],
        "items": [
         {
          "id": "P.L01.X05.01",
          "q": "*school* · *teacher* · *beautiful* · *understand*"
         },
         {
          "id": "P.L01.X05.02",
          "q": "*desk* · *birthday* · *delicious* · *dangerous*"
         },
         {
          "id": "P.L01.X05.03",
          "q": "*name* · *five* · *home* · *like*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک جمله از درس اول گرامر بردار و ضرب بزن.** مثلاً *My father is a teacher.* هر هجا یک ضربه: [[pron:my|M AY1]] · [[pron:father|F AA1 . DH ER0]] · [[pron:is|IH1 Z]] · [[pron:a|AH0]] · [[pron:teacher|T IY1 . CH ER0]] = هفت ضربه. سه جملهٔ دیگر از [[lesson:G.L01]] بنویس، هجاهایشان را بشمار و آرام و با ضرب بخوان."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "ref": "V.teacher",
         "form": "[[pron:teacher|T IY1 . CH ER0]]"
        },
        {
         "ref": "V.student",
         "form": "[[pron:student|S T UW1 . D AH0 N T]]"
        },
        {
         "ref": "V.window",
         "form": "[[pron:window|W IH1 N . D OW0]]"
        },
        {
         "ref": "V.beautiful",
         "form": "[[pron:beautiful|B Y UW1 . DX AH0 . F AH0 L]]"
        },
        {
         "ref": "V.delicious",
         "form": "[[pron:delicious|D IH0 . L IH1 . SH AH0 S]]"
        },
        {
         "ref": "V.understand",
         "form": "[[pron:understand|AH2 N . D ER0 . S T AE1 N D]]"
        },
        {
         "ref": "V.remember",
         "form": "[[pron:remember|R IH0 . M EH1 M . B ER0]]"
        },
        {
         "ref": "V.dangerous",
         "form": "[[pron:dangerous|D EY1 N . JH ER0 . AH0 S]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-7",
        "en": [
         "I will send you 5 English words with my respelling.",
         "Check only the number of syllables and the hyphens.",
         "If one is wrong, show the correct respelling and explain in Persian in one line.",
         "Use the dictionary pronunciation, not a guess.",
         "Wait for my 5 words."
        ],
        "what": "شمار هجا و جای خط تیره را در بازنویسی تو وارسی می‌کند؛ هنوز سراغ تکیه نمی‌رود.",
        "give": "پنج کلمه و بازنویسی‌ات، مثلاً *student* = STOO-duhnt. پیش از آن، کلید فشردهٔ [[sec:P01.S14]] را فرستاده باش.",
        "output": "برای هر کلمه «درست» یا صورت درست، با یک خط توضیح فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "بگویی هجا چیست و هستهٔ آن کدام صداست.",
        "هجاهای *beautiful*, *hospital* و *desk* را درست بشماری.",
        "توضیح دهی چرا *name* یک هجاست.",
        "خط تیره و حروف بزرگ را در یک بازنویسی بخوانی.",
        "بگویی کدام الگوی هجای انگلیسی در فارسی نیست."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L02",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** وقتی *school* را «اسکول» می‌گویی، یک هجا اضافه کرده‌ای. شنونده باید کلمهٔ دوهجایی‌ای را که شنیده، در ذهنش به کلمهٔ یک‌هجایی برگرداند. با چند کلمه مشکلی نیست؛ ولی در هر جمله چندبار تکرار می‌شود و گوش شنونده را خسته می‌کند."
      },
      {
       "p": "**چرا حالا؟** این یکی از سه دام **بحرانی** سری است ([[sec:P01.S08]]). *school*, *student*, *please* و *friend* از روز اول در جمله‌هایت هستند."
      },
      {
       "p": "**به کجا وصل است؟** به شمردن هجا در [[lesson:P.L01]] تکیه دارد. [[lesson:P.L03]] همین کار را برای پایان کلمه می‌کند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *school* و *street* را بدون واکه در آغاز، و *please* و *blue* را بدون واکه در میان می‌گویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "در [[lesson:P.L01]] دیدی که هجای فارسی با یک همخوان شروع می‌شود، نه دو. پس وقتی کلمهٔ انگلیسی وارد فارسی می‌شود، فارسی به دو شکل یک واکه اضافه می‌کند. کلمه‌های قرضی خودمان این را خوب نشان می‌دهند:"
      },
      {
       "table": {
        "head": [
         "راه فارسی",
         "کلمهٔ قرضی",
         "انگلیسی"
        ],
        "rows": [
         [
          "واکه **پیش از** خوشهٔ *s*",
          "«اسکی»، «اسپری»، «استودیو»",
          "*ski*, *spray*, *studio*"
         ],
         [
          "واکه **میان** همخوان و *l* یا *r*",
          "«کلاس»، «پلاستیک»، «گرم»",
          "*class*, *plastic*, *gram*"
         ]
        ]
       }
      },
      {
       "p": "در فارسی این کلمه‌ها درست‌اند؛ زبان ما همین‌طور می‌گویدشان. ولی در انگلیسی، همان واکهٔ اضافه یک هجای تازه است. این تفاوت از نوع **ترتیب متفاوت** است."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*school* ← «اسکول»",
        "",
        "*student* ← «استیودنت»",
        "",
        "*please* ← «پلیز»",
        "",
        "*blue* ← «بلو»"
       ]
      },
      {
       "p": "در دو سطر اول، واکهٔ اضافه کجا نشسته؟ در دو سطر آخر کجا؟ آیا این دو جا یکی‌اند؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "خوشهٔ *s*: بدون واکه در آغاز",
        "en": "s-Clusters: No Vowel Before"
       },
       "lvl": 4
      },
      {
       "p": "کلمه‌هایی که با *s* و یک همخوان دیگر شروع می‌شوند، مستقیم با **صدای خودِ *s*** آغاز می‌شوند. دهان پیش از *s* باز نمی‌شود."
      },
      {
       "table": {
        "head": [
         "کلمه",
         "درست",
         "✗"
        ],
        "rows": [
         [
          "*school*",
          "[[pron:school|S K UW1 L]]",
          "[[rsx:eh-SKOOL]]"
         ],
         [
          "*street*",
          "[[pron:street|S T R IY1 T]]",
          "[[rsx:eh-STREET]]"
         ],
         [
          "*speak*",
          "[[pron:speak|S P IY1 K]]",
          "[[rsx:eh-SPEEK]]"
         ],
         [
          "*small*",
          "[[pron:small|S M AO1 L]]",
          "[[rsx:eh-SMAHL]]"
         ]
        ]
       }
      },
      {
       "p": "**راه عملی:** *s* را کش بده، «سسسس»، و بقیه را به آن بچسبان: «سسسس-کول». بعد کم‌کم *s* را کوتاه کن."
      },
      {
       "h": {
        "fa": "همخوان + *l* یا *r*: بدون واکه در میان",
        "en": "Consonant + l/r: No Vowel Between"
       },
       "lvl": 4
      },
      {
       "p": "در *please*, *blue*, *class*, *friend* و *three*، دو همخوان آغازی پشت سر هم می‌آیند و میانشان هیچ صدایی نیست."
      },
      {
       "table": {
        "head": [
         "کلمه",
         "درست",
         "✗"
        ],
        "rows": [
         [
          "*please*",
          "[[pron:please|P L IY1 Z]]",
          "[[rsx:puh-LEEZ]]"
         ],
         [
          "*blue*",
          "[[pron:blue|B L UW1]]",
          "[[rsx:buh-LOO]]"
         ],
         [
          "*class*",
          "[[pron:class|K L AE1 S]]",
          "[[rsx:kuh-LAS]]"
         ],
         [
          "*friend*",
          "[[pron:friend|F R EH1 N D]]",
          "[[rsx:fuh-REND]]"
         ]
        ]
       }
      },
      {
       "p": "**راه عملی:** از آخر شروع کن. اول «لیز» را بگو، بعد لب‌ها را برای *p* ببند و بی‌آنکه دهان باز شود، «لیز» را رها کن."
      },
      {
       "p": "خوشه‌های *s* پرتکرارترند و دیرتر جا می‌افتند، پس تمرین بیشتری می‌گیرند."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "p": "گاهی واکهٔ اضافه کلمه را به کلمهٔ **دیگری** تبدیل می‌کند. این دو جفت را در دیکشنری بشنو؛ عضو دوم هر جفت فقط برای مقایسه است:"
      },
      {
       "table": {
        "head": [
         "کلمه",
         "معنی",
         "عضو دوم",
         "معنی"
        ],
        "rows": [
         [
          "*sport* [[pron:sport|S P AO1 R T]]",
          "ورزش",
          "*support* [[pron:support|S AH0 . P AO1 R T]] — فقط برای مقایسه",
          "پشتیبانی"
         ],
         [
          "*sleep* [[pron:sleep|S L IY1 P]]",
          "خوابیدن",
          "*asleep* [[pron:asleep|AH0 . S L IY1 P]] — فقط برای مقایسه",
          "در خواب"
         ]
        ]
       }
      },
      {
       "p": "اگر *sport* را «اسپورت» بگویی، شنونده چیزی نزدیک به *support* می‌شنود."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-01",
         "wrong": "[[rsx:eh-SKOOL]] · [[rsx:puh-LEEZ]]",
         "right": "[[pron:school|S K UW1 L]] · [[pron:please|P L IY1 Z]]",
         "why": "هجای فارسی با دو همخوان شروع نمی‌شود، پس واکه‌ای پیش یا میان خوشه می‌نشیند"
        }
       ]
      },
      {
       "p": "`P-01` در مسیر گفتن **بحرانی** است: یک هجای اضافه، شکل کلمه را عوض می‌کند. در شنیدن مشکل کمتری داری، چون فارسی‌زبان خوشه را بهتر می‌شنود تا بگوید."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**«سسس» را بکش، بعد بقیه.** و برای *please*: **از آخر شروع کن.**"
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *school* را بگو. پیش از *s* لب‌ها و فک نباید تکان بخورند؛ اولین حرکت، صدای «سسس» است. در *please* لب‌ها برای *p* بسته‌اند و بلافاصله با «لی» باز می‌شوند؛ میان این دو، فک پایین نمی‌آید. اگر پایین آمد، یک واکه گذاشته‌ای."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L02.X01",
        "type": "B.recognize",
        "title": {
         "fa": "دو همخوان در آغاز",
         "en": "Two Consonant Sounds First"
        },
        "intro": [
         {
          "p": "کدام کلمه با **دو صدای** همخوان شروع می‌شود؟ به صدا گوش بده، نه به حرف."
         }
        ],
        "items": [
         {
          "id": "P.L02.X01.01",
          "q": "*knife* · *friend* · *name* · *home*",
          "a": [
           "*friend*"
          ],
          "why": "*k* در *knife* صدا ندارد؛ فقط *friend* با دو صدای همخوان شروع می‌شود"
         },
         {
          "id": "P.L02.X01.02",
          "q": "*city* · *school* · *cat* · *sun*",
          "a": [
           "*school*"
          ],
          "why": "`s` + `k`"
         },
         {
          "id": "P.L02.X01.03",
          "q": "*three* · *think* · *this* · *them*",
          "a": [
           "*three*"
          ],
          "why": "`th` + `r`؛ *th* دو حرف است ولی یک صدا"
         },
         {
          "id": "P.L02.X01.04",
          "q": "*write* · *rain* · *bright* · *red*",
          "a": [
           "*bright*"
          ],
          "why": "*w* در *write* صدا ندارد"
         },
         {
          "id": "P.L02.X01.05",
          "q": "*cooks* · *come* · *class* · *coffee*",
          "a": [
           "*class*"
          ],
          "why": "`k` + `l`"
         },
         {
          "id": "P.L02.X01.06",
          "q": "*phone* · *fly* · *fish* · *five*",
          "a": [
           "*fly*"
          ],
          "why": "*ph* یک صداست: `f`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L02.X02",
        "type": "B.controlled",
        "title": {
         "fa": "چند هجا؟",
         "en": "How Many Syllables?"
        },
        "intro": [
         {
          "p": "هر کلمه چند هجا دارد؟ اگر عددت یکی بیشتر از پاسخ است، واکه‌ای در خوشه گذاشته‌ای."
         }
        ],
        "items": [
         {
          "id": "P.L02.X02.01",
          "q": "*student*",
          "a": [
           "2 — [[pron:student|S T UW1 . D AH0 N T]]"
          ]
         },
         {
          "id": "P.L02.X02.02",
          "q": "*street*",
          "a": [
           "1 — [[pron:street|S T R IY1 T]]"
          ]
         },
         {
          "id": "P.L02.X02.03",
          "q": "*please*",
          "a": [
           "1 — [[pron:please|P L IY1 Z]]"
          ]
         },
         {
          "id": "P.L02.X02.04",
          "q": "*breakfast*",
          "a": [
           "2 — [[pron:breakfast|B R EH1 K . F AH0 S T]]"
          ]
         },
         {
          "id": "P.L02.X02.05",
          "q": "*sleep*",
          "a": [
           "1 — [[pron:sleep|S L IY1 P]]"
          ]
         },
         {
          "id": "P.L02.X02.06",
          "q": "*black*",
          "a": [
           "1 — [[pron:black|B L AE1 K]]"
          ]
         },
         {
          "id": "P.L02.X02.07",
          "q": "*spring*",
          "a": [
           "1 — [[pron:spring|S P R IH1 NG]]"
          ]
         },
         {
          "id": "P.L02.X02.08",
          "q": "*brother*",
          "a": [
           "2 — [[pron:brother|B R AH1 . DH ER0]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L02.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L02.X03.01",
          "q": "*street* — ✗ [[rsx:eh-STREET]]",
          "a": [
           "[[pron:street|S T R IY1 T]]"
          ],
          "why": "خوشهٔ *s*؛ بدون واکه در آغاز",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.02",
          "q": "*speak* — ✗ [[rsx:eh-SPEEK]]",
          "a": [
           "[[pron:speak|S P IY1 K]]"
          ],
          "why": "خوشهٔ *s*",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.03",
          "q": "*blue* — ✗ [[rsx:buh-LOO]]",
          "a": [
           "[[pron:blue|B L UW1]]"
          ],
          "why": "همخوان + *l*؛ بدون واکه در میان",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.04",
          "q": "*class* — ✗ [[rsx:kuh-LAS]]",
          "a": [
           "[[pron:class|K L AE1 S]]"
          ],
          "why": "همخوان + *l*",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.05",
          "q": "*friend* — ✗ [[rsx:fuh-REND]]",
          "a": [
           "[[pron:friend|F R EH1 N D]]"
          ],
          "why": "همخوان + *r*",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.06",
          "q": "*small* — ✗ [[rsx:eh-SMAHL]]",
          "a": [
           "[[pron:small|S M AO1 L]]"
          ],
          "why": "خوشهٔ *s*",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.07",
          "q": "*glass* — ✗ [[rsx:guh-LAS]]",
          "a": [
           "[[pron:glass|G L AE1 S]]"
          ],
          "why": "همخوان + *l*",
          "pit": [
           "P-01"
          ]
         },
         {
          "id": "P.L02.X03.08",
          "q": "*stop* — ✗ [[rsx:eh-STAHP]]",
          "a": [
           "[[pron:stop|S T AA1 P]]"
          ],
          "why": "خوشهٔ *s*",
          "pit": [
           "P-01"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L02.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ روز مدرسه‌ات گفت‌وگو کن. جواب‌هایت را با **دیکتهٔ ماشینی** تایپ کن، نه با دست. بعد متن تایپ‌شده را نگاه کن: هر کلمهٔ خوشه‌دار که درست تایپ شده، درست گفته شده است."
         }
        ],
        "sample": [
         "*I am a student. I go to school by bus.*",
         "*My school is on a small street.*",
         "*My best friend is in my class.*",
         "*I sleep at ten. Please don't play music at night!*"
        ],
        "sampleWhy": [
         "*student*, *school*: خوشهٔ *s*",
         "*small*, *street*: خوشهٔ *s*",
         "*friend*, *class*: همخوان + *r* و *l*",
         "*sleep*: خوشهٔ *s* · *please*, *play*: همخوان + *l*"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است؛ معیار، درست تایپ‌شدن کلمه‌های خوشه‌دار است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L02.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول را با کشیدن *s* تمرین کن. بعد همهٔ کلمه‌های سه سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان. اگر به‌جای *sport* کلمهٔ *support* تایپ شد، همان واکهٔ اضافه را گذاشته‌ای."
         }
        ],
        "items": [
         {
          "id": "P.L02.X05.01",
          "q": "«سسسس» ← «سسسس-کول» ← *school* (سه بار، هر بار *s* کوتاه‌تر)"
         },
         {
          "id": "P.L02.X05.02",
          "q": "*school* · *sport* · *street* · *student* · *speak* · *small* · *sleep* · *stop*"
         },
         {
          "id": "P.L02.X05.03",
          "q": "*please* · *blue* · *black* · *class* · *glass* · *friend* · *three* · *play*"
         },
         {
          "id": "P.L02.X05.04",
          "q": "*sport* · *support* · *sleep* · *asleep*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**پنج جمله دربارهٔ مدرسه یا کلاست بنویس** و در هر کدام دست‌کم یک کلمهٔ خوشه‌دار بگذار: *school*, *student*, *class*, *friend*, *speak*, *small*, *please*. صدایت را ضبط کن، کنار صدای دیکشنری همان کلمه‌ها گوش بده و هر خوشه‌ای را که واکه گرفته، دوباره ضبط کن."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.school",
         "en": "school",
         "fa": "مدرسه",
         "pos": "n",
         "theme": "TH.school",
         "form": "[[pron:school|S K UW1 L]]"
        },
        {
         "ref": "V.student",
         "form": "[[pron:student|S T UW1 . D AH0 N T]]"
        },
        {
         "id": "V.street",
         "en": "street",
         "fa": "خیابان",
         "pos": "n",
         "theme": "TH.city",
         "form": "[[pron:street|S T R IY1 T]]"
        },
        {
         "ref": "V.speak",
         "form": "[[pron:speak|S P IY1 K]]"
        },
        {
         "id": "V.small",
         "en": "small",
         "fa": "کوچک",
         "pos": "adj",
         "theme": "TH.describing",
         "form": "[[pron:small|S M AO1 L]]"
        },
        {
         "id": "V.please",
         "en": "please",
         "fa": "لطفاً",
         "pos": "adv",
         "theme": "TH.communication",
         "form": "[[pron:please|P L IY1 Z]]"
        },
        {
         "ref": "V.friend",
         "form": "[[pron:friend|F R EH1 N D]]"
        },
        {
         "id": "V.class",
         "en": "class",
         "fa": "کلاس",
         "pos": "n",
         "theme": "TH.school",
         "form": "[[pron:class|K L AE1 S]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 short questions about my school day, one at a time.",
         "Use words like school, street, student, class, friend, small.",
         "I will answer with voice typing. Do not correct my grammar.",
         "If a cluster word comes out wrong in my text, tell me which word.",
         "Wait for my first answer after each question."
        ],
        "what": "گفت‌وگوی کوتاهی دربارهٔ روز مدرسه‌ات می‌سازد که پر از کلمه‌های خوشه‌دار است.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی گوشی تایپ کن و بفرست.",
        "output": "پرسش بعدی، و نام هر کلمهٔ خوشه‌داری که در متن تو اشتباه تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "دو راه فارسی برای «ترمیم» خوشه را نام ببری و برای هرکدام یک مثال بزنی.",
        "*school* و *street* را بدون واکه در آغاز بگویی و دیکتهٔ ماشینی درست تایپشان کند.",
        "*please* و *blue* را بدون واکه در میان بگویی.",
        "بگویی چرا *sport* با واکهٔ اضافه به *support* نزدیک می‌شود.",
        "بازنویسی درست *class* و *speak* را بنویسی."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L03",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** پایان کلمهٔ انگلیسی پر از اطلاعات دستوری است: *-s* جمع، *'s* مالکیت، *-s* سوم‌شخص و *-ed* گذشته. همه کوچک‌اند، همه در پایان می‌آیند، و همه همان‌جایی می‌نشینند که فارسی‌زبان یا واکه اضافه می‌کند یا صدا را می‌خورد."
      },
      {
       "p": "**چرا حالا؟** سه درس اول گرامر سه بار گفتند «یک قاعده، سه کاربرد» ([[lessons:G.L02,G.L03,G.L05]]). اینجا آن قاعده را با کلید بازنویسی کامل می‌کنی، و *-ed* را هم که در [[lesson:G.L15]] می‌آید، از همین حالا با همان قاعده می‌بندی."
      },
      {
       "p": "**به کجا وصل است؟** به واک‌داری در [[sec:P01.S06]] و شمردن هجا در [[lesson:P.L01]]. دام `P-07` در [[lesson:P.L10]] با حرف‌های خاموش ادامه پیدا می‌کند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس خوشهٔ پایانی را کامل می‌گویی، سه صدای *-s* را درست انتخاب می‌کنی، و *-ed* را از روی املا نمی‌خوانی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی دو همخوان در پایان را می‌پذیرد: «دست»، «گوشت»، «فکر». پس *desk* برایت سخت نیست. ولی سه همخوان در پایان، مثل *friends*, *parents* یا *asked*، در فارسی نیست. فارسی‌زبان یا واکه‌ای میانشان می‌گذارد، یا یکی را نمی‌گوید."
      },
      {
       "p": "یک تفاوت دیگر هم هست: فارسی هیچ پایانهٔ دستوری کوچکی از جنس *-s* ندارد که بی‌تکیه در آخر کلمه بیاید. شناسهٔ فعل فارسی («می‌روم») واکه دارد و شنیده می‌شود؛ *-s* انگلیسی فقط یک همخوان است. ذهن فارسی‌زبان آن را زائد می‌بیند و جا می‌اندازد، همان‌طور که در [[lesson:G.L05]] دیدی."
      },
      {
       "p": "و املای فارسی تقریباً آوایی است: هر حرفی که نوشته شده، خوانده می‌شود. پس *worked* را از روی املا «وُرکِد» می‌خوانی. این دام `P-07` است: تلفظ از روی املا."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*books* · *dogs* · *boxes*",
        "",
        "*worked* · *played* · *wanted*"
       ]
      },
      {
       "p": "انگشتت را روی گلو بگذار و آخرین صدای هر کلمه را بگو. کدام *-s* لرزش دارد؟ کدام یک هجای تازه ساخته است؟ در سطر دوم، کدام *-ed* هجای تازه دارد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "سه صدای *-s*",
        "en": "The Three Sounds of -s"
       },
       "lvl": 4
      },
      {
       "p": "*-s* جمع، *'s* مالکیت و *-s* سوم‌شخص همه یک قاعده دارند. صدای پایانی کلمه را نگاه کن:"
      },
      {
       "table": {
        "head": [
         "آخرین صدای کلمه",
         "*-s* چه می‌شود",
         "نمونه"
        ],
        "rows": [
         [
          "بی‌واک: `p`, `t`, `k`, `f`, `th`",
          "`s`",
          "[[pron:books|B UH1 K S]] · [[pron:cats|K AE1 T S]] · [[pron:works|W ER1 K S]]"
         ],
         [
          "واک‌دار، یا واکه",
          "`z`",
          "[[pron:dogs|D AA1 G Z]] · [[pron:plays|P L EY1 Z]] · [[pron:cars|K AA1 R Z]]"
         ],
         [
          "خش‌دار: `s`, `z`, `sh`, `ch`, `j`",
          "`iz`، یک هجای تازه",
          "[[pron:boxes|B AA1 K . S IH0 Z]] · [[pron:watches|W AA1 . CH IH0 Z]] · [[pron:buses|B AH1 . S IH0 Z]]"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "سه صدای *-ed*",
        "en": "The Three Sounds of -ed"
       },
       "lvl": 4
      },
      {
       "p": "*-ed* هم دقیقاً همین منطق را دارد، فقط با `t` و `d`. و فقط **بعد از `t` و `d`** هجای تازه می‌سازد. پس *worked* یک هجاست."
      },
      {
       "table": {
        "head": [
         "آخرین صدای فعل",
         "*-ed* چه می‌شود",
         "نمونه"
        ],
        "rows": [
         [
          "بی‌واک: `p`, `k`, `f`, `s`, `sh`, `ch`",
          "`t`",
          "[[pron:worked|W ER1 K T]] · [[pron:liked|L AY1 K T]] · [[pron:finished|F IH1 . N IH0 SH T]]"
         ],
         [
          "واک‌دار، یا واکه",
          "`d`",
          "[[pron:lived|L IH1 V D]] · [[pron:played|P L EY1 D]]"
         ],
         [
          "`t` یا `d`",
          "`id`، یک هجای تازه",
          "[[pron:wanted|W AA1 N . T IH0 D]] · [[pron:started|S T AA1 R . T IH0 D]] · [[pron:needed|N IY1 . DX IH0 D]]"
         ]
        ]
       }
      },
      {
       "p": "لازم نیست جدول را حفظ کنی. دهانت خودش راحت‌ترین صدا را انتخاب می‌کند، به شرطی که *e* را از روی املا نخوانی."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "p": "در این جفت‌ها تنها فرق، یک همخوان پایانی است؛ و همان یک صدا معنای جمله را عوض می‌کند:"
      },
      {
       "table": {
        "head": [
         "حال",
         "گذشته",
         "جمله"
        ],
        "rows": [
         [
          "[[pron:work|W ER1 K]]",
          "[[pron:worked|W ER1 K T]]",
          "*I work in a bank.* ↔ *I worked in a bank.*"
         ],
         [
          "[[pron:like|L AY1 K]]",
          "[[pron:liked|L AY1 K T]]",
          "*We like the film.* ↔ *We liked the film.*"
         ],
         [
          "[[pron:live|L IH1 V]]",
          "[[pron:lived|L IH1 V D]]",
          "*They live in Rasht.* ↔ *They lived in Rasht.*"
         ]
        ]
       }
      },
      {
       "p": "اگر `t` یا `d` پایانی را نگویی، شنونده حال می‌شنود. اگر با واکه بگویی، کلمهٔ دیگری می‌شنود."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-02",
         "wrong": "[[rsx:ASK-uh]]",
         "right": "[[pron:ask|AE1 S K]]",
         "why": "سه همخوان پایانی در فارسی نیست؛ واکه‌ای اضافه می‌شود یا همخوانی می‌افتد"
        },
        {
         "id": "P-07",
         "wrong": "[[rsx:WER-ked]] برای *worked*",
         "right": "[[pron:worked|W ER1 K T]]",
         "why": "املای فارسی آوایی است، پس *-ed* از روی حرف‌ها خوانده می‌شود"
        }
       ]
      },
      {
       "p": "`P-02` معمولاً واکه‌ای اضافه است: *desk* و *ask* با «ـِه» در پایان، یا *asked* با واکه‌ای میان `k` و `t`. `P-07` همیشه یک هجای اضافه است: *worked*, *liked* و *finished* در گوش شنونده سه کلمهٔ دیگر می‌شوند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**«ت» و «د»؟ هجای تازه. بقیه؟ نه.** این تنها چیزی است که دربارهٔ *-ed* باید یادت بماند."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "انگشت روی گلو، *books* و *dogs* را پشت سر هم بگو. در *dogs* لرزش تا آخر ادامه دارد؛ در *books* پیش از *s* قطع می‌شود. در آینه *worked* را بگو: پس از `k` دهان نباید دوباره باز شود. اگر باز شد، واکه گذاشته‌ای."
      }
     ]
    },
    {
     "block": "bridge",
     "content": [
      {
       "p": "سه بلوک 🔊 جزوهٔ گرامر همین قاعده را با تقریب فارسی نشان دادند: «با س»، «با ز»، «با یک هجای اضافه». این همان مثال‌ها با کلید است:"
      },
      {
       "table": {
        "head": [
         "درس گرامر",
         "`s`",
         "`z`",
         "`iz`"
        ],
        "rows": [
         [
          "[[lesson:G.L02]] جمع",
          "[[pron:books|B UH1 K S]]",
          "[[pron:dogs|D AA1 G Z]]",
          "[[pron:boxes|B AA1 K . S IH0 Z]]"
         ],
         [
          "[[lesson:G.L03]] مالکیت",
          "[[rs:MARKS]]",
          "[[rs:AH-leez]]",
          "[[rs:JOR-jiz]]"
         ],
         [
          "[[lesson:G.L05]] سوم‌شخص",
          "[[pron:works|W ER1 K S]]",
          "[[pron:plays|P L EY1 Z]]",
          "[[pron:watches|W AA1 . CH IH0 Z]]"
         ]
        ]
       }
      },
      {
       "p": "*-ed* را در [[lesson:G.L15]] می‌بینی؛ قاعده‌اش را از همین حالا داری."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L03.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، پایانهٔ یک کلمه صدای دیگری دارد."
         }
        ],
        "items": [
         {
          "id": "P.L03.X01.01",
          "q": "*books* · *cats* · *maps* · *dogs*",
          "a": [
           "*dogs*"
          ],
          "why": "`z`؛ بقیه `s`"
         },
         {
          "id": "P.L03.X01.02",
          "q": "*boxes* · *watches* · *buses* · *cars*",
          "a": [
           "*cars*"
          ],
          "why": "بدون هجای تازه"
         },
         {
          "id": "P.L03.X01.03",
          "q": "*worked* · *liked* · *finished* · *wanted*",
          "a": [
           "*wanted*"
          ],
          "why": "هجای تازه بعد از `t`"
         },
         {
          "id": "P.L03.X01.04",
          "q": "*plays* · *reads* · *lives* · *works*",
          "a": [
           "*works*"
          ],
          "why": "`s`؛ بقیه `z`"
         },
         {
          "id": "P.L03.X01.05",
          "q": "*Ali's* · *Reza's* · *Mark's* · *Sara's*",
          "a": [
           "*Mark's*"
          ],
          "why": "`s` بعد از `k`؛ بقیه بعد از واکه `z`"
         },
         {
          "id": "P.L03.X01.06",
          "q": "*needed* · *started* · *wanted* · *lived*",
          "a": [
           "*lived*"
          ],
          "why": "بدون هجای تازه"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L03.X02",
        "type": "B.controlled",
        "title": {
         "fa": "چند هجا؟",
         "en": "How Many Syllables?"
        },
        "items": [
         {
          "id": "P.L03.X02.01",
          "q": "*watches*",
          "a": [
           "2 — [[pron:watches|W AA1 . CH IH0 Z]]"
          ]
         },
         {
          "id": "P.L03.X02.02",
          "q": "*worked*",
          "a": [
           "1 — [[pron:worked|W ER1 K T]]"
          ]
         },
         {
          "id": "P.L03.X02.03",
          "q": "*finished*",
          "a": [
           "2 — [[pron:finished|F IH1 . N IH0 SH T]]"
          ]
         },
         {
          "id": "P.L03.X02.04",
          "q": "*started*",
          "a": [
           "2 — [[pron:started|S T AA1 R . T IH0 D]]"
          ]
         },
         {
          "id": "P.L03.X02.05",
          "q": "*boxes*",
          "a": [
           "2 — [[pron:boxes|B AA1 K . S IH0 Z]]"
          ]
         },
         {
          "id": "P.L03.X02.06",
          "q": "*friends*",
          "a": [
           "1 — [[pron:friends|F R EH1 N D Z]]"
          ]
         },
         {
          "id": "P.L03.X02.07",
          "q": "*likes*",
          "a": [
           "1 — [[pron:likes|L AY1 K S]]"
          ]
         },
         {
          "id": "P.L03.X02.08",
          "q": "*needed*",
          "a": [
           "2 — [[pron:needed|N IY1 . DX IH0 D]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L03.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L03.X03.01",
          "q": "*worked* — ✗ [[rsx:WER-ked]]",
          "a": [
           "[[pron:worked|W ER1 K T]]"
          ],
          "why": "بعد از `k`، *-ed* فقط `t` است",
          "pit": [
           "P-07"
          ]
         },
         {
          "id": "P.L03.X03.02",
          "q": "*liked* — ✗ [[rsx:LAI-ked]]",
          "a": [
           "[[pron:liked|L AY1 K T]]"
          ],
          "why": "یک هجا",
          "pit": [
           "P-07"
          ]
         },
         {
          "id": "P.L03.X03.03",
          "q": "*finished* — ✗ [[rsx:FIH-nih-shed]]",
          "a": [
           "[[pron:finished|F IH1 . N IH0 SH T]]"
          ],
          "why": "دو هجا، نه سه",
          "pit": [
           "P-07"
          ]
         },
         {
          "id": "P.L03.X03.04",
          "q": "*desk* — ✗ [[rsx:DES-kuh]]",
          "a": [
           "[[pron:desk|D EH1 S K]]"
          ],
          "why": "خوشهٔ پایانی بدون واکه",
          "pit": [
           "P-02"
          ]
         },
         {
          "id": "P.L03.X03.05",
          "q": "*asked* — ✗ [[rsx:AS-kid]]",
          "a": [
           "[[pron:asked|AE1 S K T]]"
          ],
          "why": "خوشهٔ سه‌همخوانی `skt` کامل و بدون واکه؛ بعد از `k`، *-ed* فقط `t` است",
          "pit": [
           "P-02",
           "P-07"
          ]
         },
         {
          "id": "P.L03.X03.06",
          "q": "*dogs* — ✗ [[rsx:DAHGS]]",
          "a": [
           "[[pron:dogs|D AA1 G Z]]"
          ],
          "why": "بعد از `g` واک‌دار، `z`"
         },
         {
          "id": "P.L03.X03.07",
          "q": "*watches* — ✗ [[rsx:WAHCHS]]",
          "a": [
           "[[pron:watches|W AA1 . CH IH0 Z]]"
          ],
          "why": "بعد از `ch`، یک هجای تازه"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L03.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ کارهای هرروزهٔ یک دوست یا یکی از اعضای خانواده‌ات حرف بزن. جواب‌ها را با دیکتهٔ ماشینی تایپ کن. هر *-s* که در متن تایپ‌شده نیامده، در گفتارت هم شنیده نشده است."
         }
        ],
        "sample": [
         "*My friend Reza works in a bank.*",
         "*He lives in Shiraz.*",
         "*He likes coffee and he watches TV at night.*",
         "*Yesterday he worked late.*"
        ],
        "sampleWhy": [
         "*works*: `s`",
         "*lives*: `z`",
         "*likes*: `s` · *watches*: `iz`",
         "*worked*: یک هجا، با `t`"
        ],
        "sampleNote": "هر متنی با پایانه‌های درست و شنیدنی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L03.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** هر کلمه را دو بار بگو: یک بار آرام و با پایانهٔ اغراق‌شده، یک بار عادی. بعد همه را درهم برای دیکتهٔ ماشینی بخوان. اگر *work* به‌جای *worked* تایپ شد، `t` پایانی شنیده نشده است."
         }
        ],
        "items": [
         {
          "id": "P.L03.X05.01",
          "q": "*books* · *dogs* · *boxes* · *works* · *plays* · *watches*"
         },
         {
          "id": "P.L03.X05.02",
          "q": "*work* · *worked* · *like* · *liked* · *live* · *lived*"
         },
         {
          "id": "P.L03.X05.03",
          "q": "*desk* · *friends* · *started* · *finished* · *needed*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**روز یک نفر را تعریف کن.** شش جمله دربارهٔ کارهای هرروزهٔ یکی از اعضای خانواده‌ات بنویس، با فعل‌های *-s* دار، و دو جمله دربارهٔ دیروزش، با *-ed*. بخوان و ضبط کن؛ هر پایانه باید شنیده شود."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "ref": "V.work",
         "form": "[[pron:work|W ER1 K]]"
        },
        {
         "ref": "V.watch",
         "form": "[[pron:watch|W AA1 CH]]"
        },
        {
         "ref": "V.finish",
         "form": "[[pron:finish|F IH1 . N IH0 SH]]"
        },
        {
         "ref": "V.start",
         "form": "[[pron:start|S T AA1 R T]]"
        },
        {
         "ref": "V.need",
         "form": "[[pron:need|N IY1 D]]"
        },
        {
         "ref": "V.live",
         "form": "[[pron:live|L IH1 V]]"
        },
        {
         "ref": "V.desk",
         "form": "[[pron:desk|D EH1 S K]]"
        },
        {
         "id": "V.ask",
         "en": "ask",
         "fa": "پرسیدن",
         "pos": "v",
         "theme": "TH.communication",
         "form": "[[pron:ask|AE1 S K]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about the daily routine of one person in my family.",
         "Ask one question at a time. I will answer with voice typing.",
         "After each answer, list any verb in my text with a missing -s or -ed.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی می‌سازد که در هر جواب به *-s* سوم‌شخص یا *-ed* نیاز داری، و فقط همین دو پایانه را وارسی می‌کند.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن. اگر پایانه‌ای در متن نیامد، همان جمله را دوباره بگو.",
        "output": "پرسش بعدی، و فهرست فعل‌هایی که پایانه‌شان در متن تو نیامده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "سه صدای *-s* را با یک مثال برای هرکدام بگویی.",
        "بگویی *-ed* کِی هجای تازه می‌سازد.",
        "*worked*, *liked* و *finished* را بدون هجای اضافه بگویی.",
        "*friends* و *desk* را کامل و بدون واکهٔ اضافه بگویی.",
        "تفاوت *I work* و *I worked* را در گفتار خودت شنیدنی کنی."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L04",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** انگلیسی دو صدای جدا دارد که فارسی هر دو را با یک حرف، «و»، می‌نویسد و تقریباً با یک صدا می‌گوید. نتیجه: *wet* را مثل *vet* می‌گویی، و وقتی آگاه می‌شوی، گاهی *very* را هم با `w` می‌گویی. خطا در **هر دو جهت** رخ می‌دهد."
      },
      {
       "p": "**چرا حالا؟** *we*, *what*, *where*, *work*, *very* و *have* در هر جمله‌ای هستند. این دام در هر دو مسیر **مهم** است."
      },
      {
       "p": "**به کجا وصل است؟** اولین درس «یک به چند» این سری است. [[lesson:P.L06]] و [[lesson:P.L07]] همین نوع تفاوت را برای واکه‌ها دارند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *wet* و *vet* را در هر دو جهت از هم جدا می‌کنی و *we* و *very* را درست می‌گویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "در فارسی معیار، «و» در آغاز هجا صدای `v` دارد: «ورزش»، «وقت». صدای `w` فقط در واکهٔ مرکب «ـَو» می‌آید، مثل «نو» و «نوروز» در تلفظ رسمی. پس فارسی‌زبان هر دو صدای انگلیسی را با یک «و» می‌شنود."
      },
      {
       "p": "این تفاوت از نوع **یک به چند** است: یک صدای فارسی جای دو صدای انگلیسی را گرفته. راهبردش این است که اول تفاوت را بشنوی، بعد بگویی ([[sec:P01.S04]])."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*wet* · *vet*",
        "",
        "*we* · *V*",
        "",
        "*one* · *very*"
       ]
      },
      {
       "p": "در هر جفت، لب‌ها و دندان‌ها چه فرقی می‌کنند؟ در آینه نگاه کن. *one* با کدام صدا شروع می‌شود، با اینکه حرف اولش *o* است؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "صدای `w`",
        "en": "The w Sound"
       },
       "lvl": 4
      },
      {
       "p": "لب‌ها گرد و جلو، مثل «او»، بعد سریع باز می‌شوند و به واکهٔ بعدی می‌لغزند. **دندان‌ها به لب نمی‌خورند.** `w` بیشتر حرکت است تا صدا: [[pron:we|W IY1]], [[pron:work|W ER1 K]], [[pron:woman|W UH1 . M AH0 N]]."
      },
      {
       "p": "دو کلمه با املای گمراه‌کننده: *one* و *once* با `w` شروع می‌شوند: [[pron:one|W AH1 N]], [[pron:once|W AH1 N S]]. و در *what*, *where* و *why* حرف *h* صدا ندارد: [[pron:what|W AH1 T]]."
      },
      {
       "h": {
        "fa": "صدای `v`",
        "en": "The v Sound"
       },
       "lvl": 4
      },
      {
       "p": "دندان‌های بالا روی لب پایین، و هوا با لرزش بیرون می‌آید. این همان «و» فارسی است، پس برایت آشناست: [[pron:very|V EH1 . R IY0]], [[pron:voice|V OY1 S]], [[pron:seven|S EH1 . V AH0 N]], [[pron:have|HH AE1 V]]."
      },
      {
       "p": "خطر اصلی اینجا **جهت دوم** است: وقتی تازه به `w` حساس شده‌ای، ممکن است *very* را هم با `w` بگویی. `v` همان «و» خودت است؛ تغییرش نده."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "table": {
        "head": [
         "`w`",
         "`v`",
         "فرق"
        ],
        "rows": [
         [
          "*wet* [[pron:wet|W EH1 T]]",
          "*vet* [[pron:vet|V EH1 T]] — فقط برای مقایسه",
          "«خیس» در برابر «دامپزشک»"
         ],
         [
          "*we* [[pron:we|W IY1]]",
          "*V* [[pron:V|V IY1]]",
          "«ما» در برابر نام حرف *v*"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-04",
         "wrong": "[[rsx:VET]] برای *wet*",
         "right": "[[pron:wet|W EH1 T]]",
         "why": "فارسی «و» را تقریباً همیشه `v` می‌گوید؛ `w` و `v` یک صدا شنیده می‌شوند"
        }
       ]
      },
      {
       "p": "`P-04` در هر دو جهت رخ می‌دهد. اگر *very* را با `w` بگویی (✗ [[rsx:WEH-ree]])، همان دام است، این بار در جهت معکوس."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`w` بوسه است، `v` گازِ لب.** لب‌های گرد برای `w`؛ دندان روی لب برای `v`."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *we* را بگو: لب‌ها گرد و جلو می‌آیند و **هیچ دندانی دیده نمی‌شود**. حالا *V* را بگو: دندان‌های بالا روی لب پایین دیده می‌شوند. *wet* و *vet* را پشت سر هم بگو و این دو تصویر را جدا ببین."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L04.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، یک کلمه صدای دیگری دارد: `w` یا `v`. به صدا فکر کن، نه به حرف."
         }
        ],
        "items": [
         {
          "id": "P.L04.X01.01",
          "q": "*we* · *water* · *very* · *window*",
          "a": [
           "*very*"
          ],
          "why": "`v`؛ بقیه `w`"
         },
         {
          "id": "P.L04.X01.02",
          "q": "*voice* · *village* · *vowel* · *woman*",
          "a": [
           "*woman*"
          ],
          "why": "`w`؛ بقیه `v`"
         },
         {
          "id": "P.L04.X01.03",
          "q": "*what* · *when* · *where* · *vacation*",
          "a": [
           "*vacation*"
          ],
          "why": "`v`؛ بقیه `w`"
         },
         {
          "id": "P.L04.X01.04",
          "q": "*seven* · *five* · *have* · *one*",
          "a": [
           "*one*"
          ],
          "why": "*one* صدای `w` دارد؛ بقیه `v`"
         },
         {
          "id": "P.L04.X01.05",
          "q": "*love* · *live* · *well* · *give*",
          "a": [
           "*well*"
          ],
          "why": "`w`؛ بقیه `v`"
         },
         {
          "id": "P.L04.X01.06",
          "q": "*weekend* · *weather* · *work* · *verb*",
          "a": [
           "*verb*"
          ],
          "why": "`v`؛ بقیه `w`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L04.X02",
        "type": "B.controlled",
        "title": {
         "fa": "هجا و جای صدا",
         "en": "Syllables and Position"
        },
        "intro": [
         {
          "p": "هر کلمه چند هجا دارد، و صدای `w` یا `v` در کدام هجاست؟"
         }
        ],
        "items": [
         {
          "id": "P.L04.X02.01",
          "q": "*seven*",
          "a": [
           "2 — `v` در هجای دوم — [[pron:seven|S EH1 . V AH0 N]]"
          ]
         },
         {
          "id": "P.L04.X02.02",
          "q": "*vacation*",
          "a": [
           "3 — `v` در هجای اول — [[pron:vacation|V EY0 . K EY1 . SH AH0 N]]"
          ]
         },
         {
          "id": "P.L04.X02.03",
          "q": "*window*",
          "a": [
           "2 — `w` در هجای اول — [[pron:window|W IH1 N . D OW0]]"
          ]
         },
         {
          "id": "P.L04.X02.04",
          "q": "*eleven*",
          "a": [
           "3 — `v` در هجای سوم — [[pron:eleven|IH0 . L EH1 . V AH0 N]]"
          ]
         },
         {
          "id": "P.L04.X02.05",
          "q": "*weekend*",
          "a": [
           "2 — `w` در هجای اول — [[pron:weekend|W IY1 . K EH2 N D]]"
          ]
         },
         {
          "id": "P.L04.X02.06",
          "q": "*village*",
          "a": [
           "2 — `v` در هجای اول — [[pron:village|V IH1 . L IH0 JH]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L04.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L04.X03.01",
          "q": "*very* — ✗ [[rsx:WEH-ree]]",
          "a": [
           "[[pron:very|V EH1 . R IY0]]"
          ],
          "why": "جهت معکوس: `v` همان «و» فارسی است",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.02",
          "q": "*we* — ✗ [[rsx:VEE]]",
          "a": [
           "[[pron:we|W IY1]]"
          ],
          "why": "`w`؛ لب‌ها گرد",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.03",
          "q": "*work* — ✗ [[rsx:VERK]]",
          "a": [
           "[[pron:work|W ER1 K]]"
          ],
          "why": "`w`",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.04",
          "q": "*voice* — ✗ [[rsx:WOYS]]",
          "a": [
           "[[pron:voice|V OY1 S]]"
          ],
          "why": "`v`",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.05",
          "q": "*woman* — ✗ [[rsx:VU-muhn]]",
          "a": [
           "[[pron:woman|W UH1 . M AH0 N]]"
          ],
          "why": "`w`",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.06",
          "q": "*village* — ✗ [[rsx:WIH-lij]]",
          "a": [
           "[[pron:village|V IH1 . L IH0 JH]]"
          ],
          "why": "`v`",
          "pit": [
           "P-04"
          ]
         },
         {
          "id": "P.L04.X03.07",
          "q": "*one* — ✗ [[rsx:AHN]]",
          "a": [
           "[[pron:one|W AH1 N]]"
          ],
          "why": "از روی املا خوانده شده؛ *one* با `w` شروع می‌شود"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L04.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ آخر هفته و هوای شهرت گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. اگر کلمهٔ `w`داری با `v` تایپ شد، یا *very* درست تایپ نشد، همان دام است."
         }
        ],
        "sample": [
         "*On the weekend we go to my grandparents' village.*",
         "*The weather is very warm there.*",
         "*My brother works seven days a week.*",
         "*We have a big window.*"
        ],
        "sampleWhy": [
         "*weekend*, *we*: `w` · *village*: `v`",
         "*weather*, *warm*: `w` · *very*: `v`",
         "*works*, *week*: `w` · *seven*: `v`",
         "*we*, *window*: `w` · *have*: `v`"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L04.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول را با شروع از «او» تمرین کن. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان. هر دو عضو هر جفت کلمهٔ واقعی‌اند، پس دیکته هر خطا را نشان می‌دهد."
         }
        ],
        "items": [
         {
          "id": "P.L04.X05.01",
          "q": "«او» ← *we* · «او» ← *one* · «او» ← *work* (لب‌ها گرد، بعد باز)"
         },
         {
          "id": "P.L04.X05.02",
          "q": "*wet* · *vet* · *we* · *V* · *one* · *very* · *well* · *voice*"
         },
         {
          "id": "P.L04.X05.03",
          "q": "*seven* · *woman* · *window* · *village* · *weekend* · *vacation*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**چهار جمله دربارهٔ هوای امروز و برنامهٔ آخر هفته‌ات بنویس**، با دست‌کم سه کلمهٔ `w`دار و سه کلمهٔ `v`دار: *weather*, *warm*, *we*, *weekend*, *very*, *have*, *seven*, *village*. بخوان و ضبط کن، و در آینه لب‌هایت را نگاه کن."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.wet",
         "en": "wet",
         "fa": "خیس",
         "pos": "adj",
         "theme": "TH.nature",
         "form": "[[pron:wet|W EH1 T]]"
        },
        {
         "id": "V.woman",
         "en": "woman",
         "fa": "زن",
         "pos": "n",
         "theme": "TH.people",
         "form": "[[pron:woman|W UH1 . M AH0 N]]"
        },
        {
         "ref": "V.window",
         "form": "[[pron:window|W IH1 N . D OW0]]"
        },
        {
         "ref": "V.weekend",
         "form": "[[pron:weekend|W IY1 . K EH2 N D]]"
        },
        {
         "id": "V.very",
         "en": "very",
         "fa": "خیلی",
         "pos": "adv",
         "theme": "TH.function",
         "form": "[[pron:very|V EH1 . R IY0]]"
        },
        {
         "id": "V.village",
         "en": "village",
         "fa": "روستا",
         "pos": "n",
         "theme": "TH.city",
         "form": "[[pron:village|V IH1 . L IH0 JH]]"
        },
        {
         "id": "V.voice",
         "en": "voice",
         "fa": "صدا",
         "pos": "n",
         "theme": "TH.communication",
         "form": "[[pron:voice|V OY1 S]]"
        },
        {
         "id": "V.weather",
         "en": "weather",
         "fa": "هوا، آب‌وهوا",
         "pos": "n",
         "theme": "TH.nature",
         "form": "[[pron:weather|W EH1 . DH ER0]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about my weekend and the weather in my city, one at a time.",
         "Use many words with w and v, like we, what, weather, very, have, seven.",
         "I will answer with voice typing. If a w word comes out as a v word, or the other way, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی پر از کلمه‌های `w`دار و `v`دار می‌سازد و فقط جابه‌جایی این دو صدا را در متن دیکته‌شدهٔ تو نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که `w` و `v` در آن جابه‌جا شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "فرق لب و دندان را در `w` و `v` توضیح دهی.",
        "*wet* و *vet* را طوری بگویی که دیکتهٔ ماشینی هر دو را درست تایپ کند.",
        "*very* را با `v` بگویی، نه با `w`.",
        "بگویی *one* با کدام صدا شروع می‌شود.",
        "بازنویسی درست *woman* و *voice* را بنویسی."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L05",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** دو حرف *th* دو صدا دارند که هیچ‌کدام در فارسی نیست: `th` در *think* و `dh` در *this*. فارسی‌زبان جایشان «س»، «ز»، «ت» یا «د» می‌گذارد، و *think* «سینک» می‌شود."
      },
      {
       "p": "**چرا حالا؟** *the*, *this*, *they*, *that* و *three* از پرتکرارترین کلمه‌های انگلیسی‌اند. این دام در مسیر گفتن **ثانویه** است، چون شنونده از بافت جمله معمولاً کلمه را حدس می‌زند؛ ولی در مسیر شنیدن **مهم** است، و یاد گرفتنش به‌اندازهٔ یک درس وقت می‌خواهد، نه بیشتر."
      },
      {
       "p": "**به کجا وصل است؟** به واک‌داری در [[sec:P01.S06]]. همان جفت بی‌واک و واک‌دار، مثل «س» و «ز»، اینجا هم هست."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *think* را از *sink*، و *they* را از *day* جدا می‌کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "خط فارسی حرف‌هایی دارد که در عربی همین صداها را داشتند: «ث» در عربی صدای `th` و «ذ» صدای `dh` دارد. فارسی این حرف‌ها را نگه داشت ولی صدایشان را نه: «ث» را «س» می‌خوانیم و «ذ» را «ز». پس دهان فارسی‌زبان این دو صدا را هیچ‌وقت تمرین نکرده است."
      },
      {
       "p": "این تفاوت از نوع **در فارسی نیست** است: صدای تازه را از صفر می‌سازی، با آینه و ضبط ([[sec:P01.S04]])."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*think* · *three* · *birthday*",
        "",
        "*this* · *they* · *mother*"
       ]
      },
      {
       "p": "انگشتت را روی گلو بگذار و صدای *th* را در هر کلمه کش بده. در کدام سطر لرزش حس می‌کنی؟ نوک زبانت کجاست؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "جای زبان",
        "en": "Where the Tongue Goes"
       },
       "lvl": 4
      },
      {
       "p": "نوک زبان را آرام میان دندان‌های بالا و پایین، یا درست پشت دندان‌های بالا بگذار و هوا را از روی آن بیرون بده. زبان فشار نمی‌آورد؛ فقط لمس می‌کند."
      },
      {
       "table": {
        "head": [
         "نشانه",
         "صدا",
         "نمونه"
        ],
        "rows": [
         [
          "`th`",
          "بی‌واک، مثل «س» ولی با زبان میان دندان‌ها",
          "[[pron:think|TH IH1 NG K]] · [[pron:three|TH R IY1]] · [[pron:birthday|B ER1 TH . D EY2]]"
         ],
         [
          "`dh`",
          "واک‌دار، مثل «ز» ولی با زبان میان دندان‌ها",
          "[[pron:this|DH IH1 S]] · [[pron:they|DH EY1]] · [[pron:mother|M AH1 . DH ER0]]"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "کدام صدا در کدام کلمه؟",
        "en": "Which Sound in Which Word?"
       },
       "lvl": 4
      },
      {
       "p": "املا نمی‌گوید کدام صداست، ولی دو راهنما کمک می‌کنند:"
      },
      {
       "ul": [
        "کلمه‌های دستوری کوچک تقریباً همیشه `dh` دارند: *the*, *this*, *that*, *they*, *them*, *then*, *there*.",
        "کلمه‌های معنادار با *th* در آغاز بیشتر `th` دارند: *think*, *three*, *thirsty*. *th* میان دو واکه بیشتر `dh` است: *mother*, *brother*, *weather*."
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "p": "عضو دوم دو جفت اول فقط برای مقایسه است:"
      },
      {
       "table": {
        "head": [
         "`th` یا `dh`",
         "جای‌گزین فارسی",
         "فرق"
        ],
        "rows": [
         [
          "*think* [[pron:think|TH IH1 NG K]]",
          "*sink* [[pron:sink|S IH1 NG K]] — فقط برای مقایسه",
          "«فکر کردن» در برابر «ظرف‌شویی»"
         ],
         [
          "*three* [[pron:three|TH R IY1]]",
          "*tree* [[pron:tree|T R IY1]] — فقط برای مقایسه",
          "«سه» در برابر «درخت»"
         ],
         [
          "*they* [[pron:they|DH EY1]]",
          "*day* [[pron:day|D EY1]]",
          "«آن‌ها» در برابر «روز»"
         ],
         [
          "*then* [[pron:then|DH EH1 N]]",
          "*ten* [[pron:ten|T EH1 N]]",
          "«سپس» در برابر «ده»"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-03",
         "wrong": "[[rsx:SINK]] برای *think*",
         "right": "[[pron:think|TH IH1 NG K]]",
         "why": "فارسی این دو صدا را ندارد و نزدیک‌ترین صدای خودش را می‌گذارد"
        }
       ]
      },
      {
       "p": "فارسی‌زبان معمولاً `th` را «س» یا «ت»، و `dh` را «ز» یا «د» می‌گوید. بافت جمله معمولاً به شنونده کمک می‌کند که منظورت را بفهمد؛ برای همین این دام در گفتن ثانویه است. ولی در شنیدن باید بدانی *three* و *tree*، یا *they* و *day*، دو کلمهٔ جدا هستند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**زبان را به دندان‌ها نشان بده.** اگر نوک زبانت دیده نمی‌شود، `th` نگفته‌ای."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *think* را بگو. باید **نوک زبانت را ببینی**، کمی میان دندان‌ها. حالا *sink* را بگو: زبان پشت دندان‌ها پنهان است. *they* و *day* را هم امتحان کن: در *they* زبان دیده می‌شود، در *day* نه."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L05.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، یک کلمه صدای دیگری دارد. انگشت روی گلو کمک می‌کند."
         }
        ],
        "items": [
         {
          "id": "P.L05.X01.01",
          "q": "*think* · *three* · *thirsty* · *this*",
          "a": [
           "*this*"
          ],
          "why": "`dh`؛ بقیه `th`"
         },
         {
          "id": "P.L05.X01.02",
          "q": "*mother* · *father* · *brother* · *birthday*",
          "a": [
           "*birthday*"
          ],
          "why": "`th`؛ بقیه `dh`"
         },
         {
          "id": "P.L05.X01.03",
          "q": "*math* · *both* · *teeth* · *weather*",
          "a": [
           "*weather*"
          ],
          "why": "`dh`؛ بقیه `th`"
         },
         {
          "id": "P.L05.X01.04",
          "q": "*those* · *these* · *there* · *third*",
          "a": [
           "*third*"
          ],
          "why": "`th`؛ بقیه `dh`"
         },
         {
          "id": "P.L05.X01.05",
          "q": "*together* · *than* · *them* · *nothing*",
          "a": [
           "*nothing*"
          ],
          "why": "`th`؛ بقیه `dh`"
         },
         {
          "id": "P.L05.X01.06",
          "q": "*teeth* · *tooth* · *ten* · *thirty*",
          "a": [
           "*ten*"
          ],
          "why": "*ten* اصلاً *th* ندارد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L05.X02",
        "type": "B.controlled",
        "title": {
         "fa": "هجا و صدای *th*",
         "en": "Syllables and the th Sound"
        },
        "intro": [
         {
          "p": "هر کلمه چند هجا دارد، و *th* آن `th` است یا `dh`؟"
         }
        ],
        "items": [
         {
          "id": "P.L05.X02.01",
          "q": "*birthday*",
          "a": [
           "2 — `th` — [[pron:birthday|B ER1 TH . D EY2]]"
          ]
         },
         {
          "id": "P.L05.X02.02",
          "q": "*thirsty*",
          "a": [
           "2 — `th` — [[pron:thirsty|TH ER1 S . T IY0]]"
          ]
         },
         {
          "id": "P.L05.X02.03",
          "q": "*together*",
          "a": [
           "3 — `dh` — [[pron:together|T AH0 . G EH1 . DH ER0]]"
          ]
         },
         {
          "id": "P.L05.X02.04",
          "q": "*weather*",
          "a": [
           "2 — `dh` — [[pron:weather|W EH1 . DH ER0]]"
          ]
         },
         {
          "id": "P.L05.X02.05",
          "q": "*mother*",
          "a": [
           "2 — `dh` — [[pron:mother|M AH1 . DH ER0]]"
          ]
         },
         {
          "id": "P.L05.X02.06",
          "q": "*nothing*",
          "a": [
           "2 — `th` — [[pron:nothing|N AH1 . TH IH0 NG]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L05.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L05.X03.01",
          "q": "*think* — ✗ [[rsx:SINK]]",
          "a": [
           "[[pron:think|TH IH1 NG K]]"
          ],
          "why": "`th`، نه «س»",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.02",
          "q": "*three* — ✗ [[rsx:TREE]]",
          "a": [
           "[[pron:three|TH R IY1]]"
          ],
          "why": "`th`، نه «ت»",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.03",
          "q": "*they* — ✗ [[rsx:DAY]]",
          "a": [
           "[[pron:they|DH EY1]]"
          ],
          "why": "`dh`، نه «د»",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.04",
          "q": "*this* — ✗ [[rsx:ZIS]]",
          "a": [
           "[[pron:this|DH IH1 S]]"
          ],
          "why": "`dh`، نه «ز»",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.05",
          "q": "*math* — ✗ [[rsx:MAS]]",
          "a": [
           "[[pron:math|M AE1 TH]]"
          ],
          "why": "`th` در پایان",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.06",
          "q": "*then* — ✗ [[rsx:TEN]]",
          "a": [
           "[[pron:then|DH EH1 N]]"
          ],
          "why": "`dh`",
          "pit": [
           "P-03"
          ]
         },
         {
          "id": "P.L05.X03.07",
          "q": "*mother* — ✗ [[rsx:MUH-zer]]",
          "a": [
           "[[pron:mother|M AH1 . DH ER0]]"
          ],
          "why": "`dh` میان دو واکه",
          "pit": [
           "P-03"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L05.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ تولد و سن اعضای خانواده‌ات گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. اگر *sink*, *tree* یا *day* در متنت آمد، احتمالاً همان دام است."
         }
        ],
        "sample": [
         "*My mother's birthday is on the third of May.*",
         "*My brother is thirty.*",
         "*They have three children.*",
         "*I think this is the best day of the year.*"
        ],
        "sampleWhy": [
         "*mother's*: `dh` · *birthday*, *third*: `th`",
         "*brother*: `dh` · *thirty*: `th`",
         "*they*: `dh` · *three*: `th`",
         "*think*: `th` · *this*, *the*: `dh`"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L05.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول: «س» را کش بده و آرام نوک زبان را جلو بیاور تا صدا `th` شود؛ همین کار را با «ز» برای `dh` بکن. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان."
         }
        ],
        "items": [
         {
          "id": "P.L05.X05.01",
          "q": "«سسس» ← زبان جلو ← `th` · «ززز» ← زبان جلو ← `dh`"
         },
         {
          "id": "P.L05.X05.02",
          "q": "*think* · *sink* · *three* · *tree* · *they* · *day* · *then* · *ten*"
         },
         {
          "id": "P.L05.X05.03",
          "q": "*this* · *that* · *mother* · *brother* · *birthday* · *thirsty* · *math* · *both*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**پنج جمله دربارهٔ تولد اعضای خانواده‌ات بنویس**: *My mother's birthday is…*، *My brother is thirty…*. در هر جمله دست‌کم یک `th` و یک `dh` بگذار. بخوان و ضبط کن، و در آینه نوک زبانت را نگاه کن."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.think",
         "en": "think",
         "fa": "فکر کردن",
         "pos": "v",
         "theme": "TH.communication",
         "form": "[[pron:think|TH IH1 NG K]]"
        },
        {
         "id": "V.three",
         "en": "three",
         "fa": "سه",
         "pos": "num",
         "theme": "TH.numbers",
         "form": "[[pron:three|TH R IY1]]"
        },
        {
         "ref": "V.birthday",
         "form": "[[pron:birthday|B ER1 TH . D EY2]]"
        },
        {
         "ref": "V.thirsty",
         "form": "[[pron:thirsty|TH ER1 S . T IY0]]"
        },
        {
         "id": "V.mother",
         "en": "mother",
         "fa": "مادر",
         "pos": "n",
         "theme": "TH.people",
         "form": "[[pron:mother|M AH1 . DH ER0]]"
        },
        {
         "ref": "V.brother",
         "form": "[[pron:brother|B R AH1 . DH ER0]]"
        },
        {
         "ref": "V.together",
         "form": "[[pron:together|T AH0 . G EH1 . DH ER0]]"
        },
        {
         "id": "V.nothing",
         "en": "nothing",
         "fa": "هیچ‌چیز",
         "pos": "pron",
         "theme": "TH.function",
         "form": "[[pron:nothing|N AH1 . TH IH0 NG]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about the birthdays and ages of people in my family, one at a time.",
         "Use words like this, they, the, three, thirty, birthday, mother, brother.",
         "I will answer with voice typing. If my text has sink, tree, day or ten where I meant a th word, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی پر از کلمه‌های *th*دار می‌سازد و جایی را که دیکتهٔ ماشینی کلمهٔ دیگری نوشته، نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که به‌جای کلمهٔ *th*دار تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "جای نوک زبان را برای `th` و `dh` توضیح دهی.",
        "فرق `th` و `dh` را با انگشت روی گلو نشان دهی.",
        "*think* و *sink* را طوری بگویی که دیکتهٔ ماشینی هر دو را درست تایپ کند.",
        "*they* و *day* را از هم جدا بگویی.",
        "بگویی چرا «ث» و «ذ» فارسی کمکی به این صداها نمی‌کنند."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L06",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** انگلیسی دو واکه دارد که فارسی هر دو را «ای» می‌شنود: `ee` در *seat* و `ih` در *sit*. اگر *sit* را با «ای» فارسی بگویی، شنونده *seat* می‌شنود. *live* و *leave*, *it* و *eat*, *his* و *he's* هم همین‌طورند."
      },
      {
       "p": "**چرا حالا؟** این تنها دامی است که در **هر دو مسیر بحرانی** است ([[sec:P01.S08]]). تقابلش بار کارکردی بالایی دارد: صدها جفت کلمه فقط با همین یک واکه از هم جدا می‌شوند."
      },
      {
       "p": "**به کجا وصل است؟** همان منطق «یک به چند» [[lesson:P.L04]] است، این بار برای واکه. [[lesson:P.L07]] سه واکهٔ دیگر را با همین روش جدا می‌کند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *sit* را شل، کوتاه و ثابت می‌گویی تا *seat* نشود."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "«ای» فارسی در «سیب» به `ee` انگلیسی نزدیک است. ولی فارسی واکهٔ `ih` را ندارد: واکه‌ای کوتاه و شل، کمی به سوی کسره. پس گوش فارسی‌زبان *sit* و *seat* را هر دو «سیت» می‌شنود و دهانش هر دو را با «ای» می‌گوید."
      },
      {
       "p": "این تفاوت از نوع **یک به چند** است: یک واکهٔ فارسی جای دو واکهٔ انگلیسی را گرفته."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*seat* · *sit*",
        "",
        "*leave* · *live*",
        "",
        "*eat* · *it*"
       ]
      },
      {
       "p": "هر جفت را در آینه بگو. در کلمهٔ اول هر جفت لب‌ها چه می‌کنند؟ در کلمهٔ دوم؟ کدام واکه کوتاه‌تر است؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "`ee` و `ih`: دو نشانه",
        "en": "Two Cues: ee and ih"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "",
         "`ee` — *seat*",
         "`ih` — *sit*"
        ],
        "rows": [
         [
          "کشش",
          "بلند",
          "کوتاه"
         ],
         [
          "لب و زبان",
          "کشیده، مثل لبخند؛ زبان سفت",
          "شل؛ زبان کمی پایین‌تر"
         ],
         [
          "حرکت",
          "در پایان کمی به سوی `y` می‌رود",
          "ثابت می‌ماند"
         ],
         [
          "نزدیک‌ترین صدای فارسی",
          "«ای»",
          "بین «ای» و کسره؛ معادل ندارد"
         ]
        ]
       }
      },
      {
       "p": "`ih` را از «ای» نساز؛ از **کسره** بساز و کمی بالا ببر. در بازنویسی، `ih` در هجای بسته `i` نوشته می‌شود: [[pron:sit|S IH1 T]], [[pron:fish|F IH1 SH]], [[pron:big|B IH1 G]]."
      },
      {
       "p": "املا هم کمک می‌کند: *ee* و *ea* معمولاً `ee` دارند (*see*, *teacher*)؛ *i* میان دو همخوان معمولاً `ih` دارد (*sit*, *big*, *fish*)."
      },
      {
       "h": {
        "fa": "یک جفت کوچک‌تر: *full* و *fool*",
        "en": "A Smaller Pair: full and fool"
       },
       "lvl": 4
      },
      {
       "p": "همین رابطه میان `u` در *book* و `oo` در *food* هم هست: [[pron:full|F UH1 L]] در برابر [[pron:fool|F UW1 L]] (فقط برای مقایسه). جفت‌های این تقابل کم‌اند و کمتر به سوءتفاهم می‌رسند؛ همین‌قدر که بدانی `u` کوتاه و شل است، کافی است."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "table": {
        "head": [
         "`ih`",
         "`ee`",
         "فرق"
        ],
        "rows": [
         [
          "*sit* [[pron:sit|S IH1 T]]",
          "*seat* [[pron:seat|S IY1 T]]",
          "«نشستن» در برابر «صندلی»"
         ],
         [
          "*live* [[pron:live|L IH1 V]]",
          "*leave* [[pron:leave|L IY1 V]]",
          "«زندگی کردن» در برابر «ترک کردن»"
         ],
         [
          "*it* [[pron:it|IH1 T]]",
          "*eat* [[pron:eat|IY1 T]]",
          "«آن» در برابر «خوردن»"
         ],
         [
          "*his* [[pron:his|HH IH1 Z]]",
          "*he's* [[rs:HEEZ]]",
          "«مالِ او» در برابر «او هست»"
         ],
         [
          "*ship* [[pron:ship|SH IH1 P]]",
          "*sheep* [[pron:sheep|SH IY1 P]]",
          "«کشتی» در برابر «گوسفند»"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-05",
         "wrong": "[[rsx:SEET]] برای *sit*",
         "right": "[[pron:sit|S IH1 T]]",
         "why": "فارسی فقط یک «ای» دارد و واکهٔ کوتاه را کش می‌دهد"
        }
       ]
      },
      {
       "p": "`P-05` در هر دو مسیر بحرانی است: اگر *I live in Tabriz* را با «ای» بگویی، شنونده *leave* می‌شنود، نه *live*. و اگر خودت فرق را نشنوی، *his* و *he's* را در گفتار دیگران قاطی می‌کنی."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`ee` لبخند است، `ih` بی‌حوصله.** برای *seat* لبخند بزن؛ برای *sit* دهان را شل و بی‌حرکت نگه دار."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *seat* را بگو: لب‌ها کشیده می‌شوند و در پایان کمی **حرکت** می‌کنند. حالا *sit* را بگو: لب‌ها شل‌اند و **هیچ حرکتی** نمی‌بینی. اگر در *sit* هم لبخند دیدی، «ای» گفته‌ای."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L06.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، واکهٔ یک کلمه فرق دارد. اگر مطمئن نیستی، هر دو کلمهٔ مشکوک را در دیکشنری بشنو."
         }
        ],
        "items": [
         {
          "id": "P.L06.X01.01",
          "q": "*sit* · *big* · *fish* · *eat*",
          "a": [
           "*eat*"
          ],
          "why": "`ee`؛ بقیه `ih`"
         },
         {
          "id": "P.L06.X01.02",
          "q": "*see* · *tea* · *sheep* · *his*",
          "a": [
           "*his*"
          ],
          "why": "`ih`؛ بقیه `ee`"
         },
         {
          "id": "P.L06.X01.03",
          "q": "*live* · *leave* · *read* · *teeth*",
          "a": [
           "*live*"
          ],
          "why": "`ih`؛ بقیه `ee`"
         },
         {
          "id": "P.L06.X01.04",
          "q": "*city* · *this* · *six* · *three*",
          "a": [
           "*three*"
          ],
          "why": "`ee`؛ بقیه `ih`"
         },
         {
          "id": "P.L06.X01.05",
          "q": "*feet* · *fits* · *film* · *sister*",
          "a": [
           "*feet*"
          ],
          "why": "`ee`؛ بقیه `ih`"
         },
         {
          "id": "P.L06.X01.06",
          "q": "*people* · *teacher* · *English* · *street*",
          "a": [
           "*English*"
          ],
          "why": "هجای پرتکیه `ih`؛ بقیه `ee`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L06.X02",
        "type": "B.controlled",
        "title": {
         "fa": "واکهٔ هجای پرتکیه",
         "en": "The Stressed Vowel"
        },
        "intro": [
         {
          "p": "هجای پرتکیه را در پاسخ‌نامه با حروف بزرگ می‌بینی. واکهٔ آن کدام است: `ee` مثل *see* یا `ih` مثل *sit*؟"
         }
        ],
        "items": [
         {
          "id": "P.L06.X02.01",
          "q": "*teacher*",
          "a": [
           "`ee` (*see*) — [[pron:teacher|T IY1 . CH ER0]]"
          ]
         },
         {
          "id": "P.L06.X02.02",
          "q": "*sister*",
          "a": [
           "`ih` (*sit*) — [[pron:sister|S IH1 S . T ER0]]"
          ]
         },
         {
          "id": "P.L06.X02.03",
          "q": "*English*",
          "a": [
           "`ih` (*sit*) — [[pron:English|IH1 NG . G L IH0 SH]]"
          ]
         },
         {
          "id": "P.L06.X02.04",
          "q": "*people*",
          "a": [
           "`ee` (*see*) — [[pron:people|P IY1 . P AH0 L]]"
          ]
         },
         {
          "id": "P.L06.X02.05",
          "q": "*city*",
          "a": [
           "`ih` (*sit*) — [[pron:city|S IH1 . DX IY0]]"
          ]
         },
         {
          "id": "P.L06.X02.06",
          "q": "*evening*",
          "a": [
           "`ee` (*see*) — [[pron:evening|IY1 V . N IH0 NG]]"
          ]
         },
         {
          "id": "P.L06.X02.07",
          "q": "*busy*",
          "a": [
           "`ih` (*sit*) — [[pron:busy|B IH1 . Z IY0]]"
          ]
         },
         {
          "id": "P.L06.X02.08",
          "q": "*easy*",
          "a": [
           "`ee` (*see*) — [[pron:easy|IY1 . Z IY0]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L06.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L06.X03.01",
          "q": "*sit* — ✗ [[rsx:SEET]]",
          "a": [
           "[[pron:sit|S IH1 T]]"
          ],
          "why": "`ih` کوتاه، در هجای بسته `i`",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.02",
          "q": "*live* — ✗ [[rsx:LEEV]]",
          "a": [
           "[[pron:live|L IH1 V]]"
          ],
          "why": "[[rsx:LEEV]] یعنی *leave*",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.03",
          "q": "*it* — ✗ [[rsx:EET]]",
          "a": [
           "[[pron:it|IH1 T]]"
          ],
          "why": "[[rsx:EET]] یعنی *eat*",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.04",
          "q": "*fish* — ✗ [[rsx:FEESH]]",
          "a": [
           "[[pron:fish|F IH1 SH]]"
          ],
          "why": "`ih`",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.05",
          "q": "*his* — ✗ [[rsx:HEEZ]]",
          "a": [
           "[[pron:his|HH IH1 Z]]"
          ],
          "why": "[[rsx:HEEZ]] یعنی *he's*",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.06",
          "q": "*big* — ✗ [[rsx:BEEG]]",
          "a": [
           "[[pron:big|B IH1 G]]"
          ],
          "why": "`ih`",
          "pit": [
           "P-05"
          ]
         },
         {
          "id": "P.L06.X03.07",
          "q": "*city* — ✗ [[rsx:SEE-dee]]",
          "a": [
           "[[pron:city|S IH1 . DX IY0]]"
          ],
          "why": "`ih` در هجای باز با `h` نوشته می‌شود"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L06.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ جایی که خودت و خانواده‌ات زندگی می‌کنید گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. اگر *leave* به‌جای *live* یا *he's* به‌جای *his* تایپ شد، همان دام است."
         }
        ],
        "sample": [
         "*I live in a big city.*",
         "*My sister lives in a village. Her house is near a big park.*",
         "*His teacher is very busy.*",
         "*We eat fish on Fridays.*"
        ],
        "sampleWhy": [
         "*live*, *big*, *city*: `ih`",
         "*sister*, *lives*, *village*, *big*: `ih`",
         "*his*, *busy*: `ih` · *teacher*: `ee`",
         "*eat*: `ee` · *fish*: `ih`"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L06.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول را با اغراق تمرین کن. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان. *sit* و *seat* بهترین آزمون این درس‌اند: اگر هر دو درست تایپ شدند، تقابل را ساخته‌ای."
         }
        ],
        "items": [
         {
          "id": "P.L06.X05.01",
          "q": "*seat* (لبخند، بلند) ← *sit* (شل، کوتاه) · پنج بار"
         },
         {
          "id": "P.L06.X05.02",
          "q": "*sit* · *seat* · *live* · *leave* · *it* · *eat* · *ship* · *sheep* · *fit* · *feet*"
         },
         {
          "id": "P.L06.X05.03",
          "q": "*his* · *big* · *fish* · *city* · *sister* · *teacher* · *people* · *easy*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**پنج جمله دربارهٔ شهر یا روستایت بنویس** و در آن‌ها *live*, *big*, *city*, *his* یا *it* را با *eat*, *see*, *teacher* یا *people* کنار هم بگذار. ضبط کن و گوش بده: آیا `ih` و `ee` دو صدای جدا شنیده می‌شوند؟"
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.sit",
         "en": "sit",
         "fa": "نشستن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "[[pron:sit|S IH1 T]]"
        },
        {
         "ref": "V.seat",
         "form": "[[pron:seat|S IY1 T]]"
        },
        {
         "ref": "V.live",
         "form": "[[pron:live|L IH1 V]]"
        },
        {
         "id": "V.leave",
         "en": "leave",
         "fa": "ترک کردن، رفتن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "[[pron:leave|L IY1 V]]"
        },
        {
         "id": "V.fish",
         "en": "fish",
         "fa": "ماهی",
         "pos": "n",
         "theme": "TH.food",
         "form": "[[pron:fish|F IH1 SH]]"
        },
        {
         "id": "V.big",
         "en": "big",
         "fa": "بزرگ",
         "pos": "adj",
         "theme": "TH.describing",
         "form": "[[pron:big|B IH1 G]]"
        },
        {
         "ref": "V.city",
         "form": "[[pron:city|S IH1 . DX IY0]]"
        },
        {
         "id": "V.sheep",
         "en": "sheep",
         "fa": "گوسفند",
         "pos": "n",
         "theme": "TH.nature",
         "form": "[[pron:sheep|SH IY1 P]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about where I live and what people in my family do, one at a time.",
         "Use words like live, big, city, his, it, eat, see, teacher.",
         "I will answer with voice typing. If my text shows leave for live, he's for his, or seat for sit, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی می‌سازد که جفت‌های `ih` و `ee` در آن زیاد می‌آیند، و جابه‌جایی‌شان را در متن دیکته‌شدهٔ تو نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که با واکهٔ دیگر تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "دو نشانهٔ فرق `ee` و `ih` را بگویی: کشش و حرکت.",
        "*sit* و *seat* را طوری بگویی که دیکتهٔ ماشینی هر دو را درست تایپ کند.",
        "*live* و *leave* را در یک جمله از هم جدا بگویی.",
        "واکهٔ هجای پرتکیهٔ *English* و *people* را نام ببری.",
        "بگویی چرا `ih` را باید از کسره ساخت، نه از «ای»."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L07",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** سه واکهٔ انگلیسی در گوش فارسی‌زبان به هم نزدیک‌اند: `a` در *cat*, `eh` در *bed* و `uh` در *cup*. فارسی برای دو تای اول همتای نزدیک دارد، فتحه و کسره، ولی سومی را ندارد. نتیجه: *man* و *men*, *bad* و *bed*، یا *cap* و *cup* یکی می‌شوند."
      },
      {
       "p": "**چرا حالا؟** *man* و *men* را در [[lesson:G.L02]] دیدی: مفرد و جمع فقط با همین یک واکه از هم جدا می‌شوند. *ran* و *run* هم گذشته و حال‌اند. این دام در هر دو مسیر **مهم** است."
      },
      {
       "p": "**به کجا وصل است؟** واکهٔ `uh` همان صدایی است که هجاهای بی‌تکیه می‌گیرند، مثل هجای اول *about*. در [[lesson:P.L13]] می‌بینی که نیمی از هجاهای انگلیسی همین صدا را دارند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *bad*, *bed* و *bud* را سه کلمهٔ جدا می‌گویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فتحهٔ تهرانی در «کَت» به `a` انگلیسی نزدیک است، و کسره در «دِل» به `eh`. پس این دو برایت آشنا‌اند؛ فقط باید `a` را کمی بازتر بگویی. ولی `uh` در فارسی نیست. کلمه‌های قرضی نشان می‌دهند فارسی جایش چه می‌گذارد:"
      },
      {
       "table": {
        "head": [
         "انگلیسی",
         "فارسی",
         "`uh` چه شد"
        ],
        "rows": [
         [
          "*bug*",
          "«باگ»",
          "«آ»"
         ],
         [
          "*mug*",
          "«ماگ»",
          "«آ»"
         ],
         [
          "*cup*",
          "«کاپ»",
          "«آ»"
         ]
        ]
       }
      },
      {
       "p": "پس فارسی‌زبان `uh` را با «آ» می‌گوید، یا با فتحه؛ و با فتحه، *cup* به *cap* نزدیک می‌شود. این تفاوت از نوع **یک به چند** است."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*man* · *men*",
        "",
        "*bad* · *bed*",
        "",
        "*cap* · *cup*"
       ]
      },
      {
       "p": "دو انگشتت را روی هم بگذار و میان دندان‌ها ببر، بعد هر کلمه را بگو. در کدام کلمه دهان بیشتر از همه باز است؟ در کدام کمتر؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "سه دهانه",
        "en": "Three Mouth Openings"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "نشانه",
         "لنگر",
         "دهان",
         "از کدام صدای فارسی"
        ],
        "rows": [
         [
          "`a`",
          "*cat*",
          "بازترین؛ فک پایین، لب‌ها کمی کشیده",
          "فتحه، بازتر و کمی کشیده‌تر"
         ],
         [
          "`eh`",
          "*bed*",
          "نیمه‌باز",
          "کسره"
         ],
         [
          "`uh`",
          "*cup*",
          "نیمه‌باز و شل؛ زبان وسط دهان، بی‌حرکت",
          "معادل ندارد؛ نه «آ» و نه فتحه"
         ]
        ]
       }
      },
      {
       "p": "`uh` کوتاه و بی‌حال است، انگار دهان خسته است: [[pron:cup|K AH1 P]], [[pron:bus|B AH1 S]], [[pron:much|M AH1 CH]]. در املا گاهی با *o* نوشته می‌شود: [[pron:mother|M AH1 . DH ER0]], [[pron:love|L AH1 V]], [[pron:come|K AH1 M]], [[pron:money|M AH1 . N IY0]]."
      },
      {
       "h": {
        "fa": "`uh` در هجای بی‌تکیه",
        "en": "uh in Unstressed Syllables"
       },
       "lvl": 4
      },
      {
       "p": "همین `uh` در هجاهای بی‌تکیه هم می‌آید، هر حرفی که نوشته شده باشد: [[pron:about|AH0 . B AW1 T]], [[pron:lesson|L EH1 . S AH0 N]], [[pron:woman|W UH1 . M AH0 N]]. پس اگر `uh` را یاد بگیری، دو کار را با هم یاد گرفته‌ای. باقی‌اش در [[lesson:P.L13]]."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "table": {
        "head": [
         "`a` — *cat*",
         "`eh` — *bed*",
         "`uh` — *cup*"
        ],
        "rows": [
         [
          "*man* [[pron:man|M AE1 N]]",
          "*men* [[pron:men|M EH1 N]]",
          "—"
         ],
         [
          "*bad* [[pron:bad|B AE1 D]]",
          "*bed* [[pron:bed|B EH1 D]]",
          "*bud* [[pron:bud|B AH1 D]] — فقط برای مقایسه"
         ],
         [
          "*cap* [[pron:cap|K AE1 P]]",
          "—",
          "*cup* [[pron:cup|K AH1 P]]"
         ],
         [
          "*ran* [[pron:ran|R AE1 N]]",
          "—",
          "*run* [[pron:run|R AH1 N]]"
         ],
         [
          "*bag* [[pron:bag|B AE1 G]]",
          "—",
          "*bug* [[pron:bug|B AH1 G]] — فقط برای مقایسه"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-06",
         "wrong": "[[rsx:BED]] برای *bad*",
         "right": "[[pron:bad|B AE1 D]]",
         "why": "فتحه و کسرهٔ فارسی دو صدا را می‌پوشانند و `uh` همتایی ندارد"
        }
       ]
      },
      {
       "p": "`P-06` دو شکل دارد: `a` و `eh` یکی می‌شوند (*bad* ← *bed*)، یا `uh` با «آ» یا فتحه گفته می‌شود (*cup* ← «کاپ»). در *man* و *men* این یعنی مفرد و جمع شنیده نمی‌شوند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**دو انگشت، یک انگشت، شل.** `a` دو انگشت جا دارد، `eh` یک انگشت، و `uh` همان یک انگشت ولی بی‌حال."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *man*, *men* و *cup* را پشت سر هم بگو. فک در *man* از همه پایین‌تر است، در *men* کمی بالاتر. در *cup* فک مثل *men* است، ولی لب‌ها شل‌اند و هیچ کشیدگی‌ای نمی‌بینی. اگر در *cup* فک تا جای «آ» پایین رفت، «کاپ» گفته‌ای."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L07.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، واکهٔ یک کلمه فرق دارد. ردیف‌های چهارم و پنجم دام املا دارند."
         }
        ],
        "items": [
         {
          "id": "P.L07.X01.01",
          "q": "*cat* · *bag* · *man* · *men*",
          "a": [
           "*men*"
          ],
          "why": "`eh`؛ بقیه `a`"
         },
         {
          "id": "P.L07.X01.02",
          "q": "*bed* · *red* · *ten* · *bad*",
          "a": [
           "*bad*"
          ],
          "why": "`a`؛ بقیه `eh`"
         },
         {
          "id": "P.L07.X01.03",
          "q": "*sun* · *bus* · *much* · *cat*",
          "a": [
           "*cat*"
          ],
          "why": "`a`؛ بقیه `uh`"
         },
         {
          "id": "P.L07.X01.04",
          "q": "*mother* · *brother* · *come* · *home*",
          "a": [
           "*home*"
          ],
          "why": "`oh`؛ بقیه `uh` با املای *o*"
         },
         {
          "id": "P.L07.X01.05",
          "q": "*love* · *some* · *money* · *phone*",
          "a": [
           "*phone*"
          ],
          "why": "`oh`؛ بقیه `uh`"
         },
         {
          "id": "P.L07.X01.06",
          "q": "*black* · *apple* · *lamp* · *desk*",
          "a": [
           "*desk*"
          ],
          "why": "`eh`؛ بقیه `a`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L07.X02",
        "type": "B.controlled",
        "title": {
         "fa": "واکهٔ هجای پرتکیه",
         "en": "The Stressed Vowel"
        },
        "intro": [
         {
          "p": "واکهٔ هجای پرتکیه کدام است: `a`, `eh` یا `uh`؟"
         }
        ],
        "items": [
         {
          "id": "P.L07.X02.01",
          "q": "*mother*",
          "a": [
           "`uh` (*cup*) — [[pron:mother|M AH1 . DH ER0]]"
          ]
         },
         {
          "id": "P.L07.X02.02",
          "q": "*apple*",
          "a": [
           "`a` (*cat*) — [[pron:apple|AE1 . P AH0 L]]"
          ]
         },
         {
          "id": "P.L07.X02.03",
          "q": "*seven*",
          "a": [
           "`eh` (*bed*) — [[pron:seven|S EH1 . V AH0 N]]"
          ]
         },
         {
          "id": "P.L07.X02.04",
          "q": "*money*",
          "a": [
           "`uh` (*cup*) — [[pron:money|M AH1 . N IY0]]"
          ]
         },
         {
          "id": "P.L07.X02.05",
          "q": "*family*",
          "a": [
           "`a` (*cat*) — [[pron:family|F AE1 M . L IY0]]"
          ]
         },
         {
          "id": "P.L07.X02.06",
          "q": "*lesson*",
          "a": [
           "`eh` (*bed*) — [[pron:lesson|L EH1 . S AH0 N]]"
          ]
         },
         {
          "id": "P.L07.X02.07",
          "q": "*Monday*",
          "a": [
           "`uh` (*cup*) — [[pron:Monday|M AH1 N . D EY2]]"
          ]
         },
         {
          "id": "P.L07.X02.08",
          "q": "*cousin*",
          "a": [
           "`uh` (*cup*) — [[pron:cousin|K AH1 . Z AH0 N]]"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L07.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L07.X03.01",
          "q": "*man* — ✗ [[rsx:MEN]]",
          "a": [
           "[[pron:man|M AE1 N]]"
          ],
          "why": "[[rsx:MEN]] یعنی *men*",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.02",
          "q": "*cup* — ✗ [[rsx:KAHP]]",
          "a": [
           "[[pron:cup|K AH1 P]]"
          ],
          "why": "`uh`، نه «آ»",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.03",
          "q": "*mother* — ✗ [[rsx:MAH-dher]]",
          "a": [
           "[[pron:mother|M AH1 . DH ER0]]"
          ],
          "why": "*o* اینجا `uh` است",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.04",
          "q": "*bus* — ✗ [[rsx:BAHS]]",
          "a": [
           "[[pron:bus|B AH1 S]]"
          ],
          "why": "`uh`",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.05",
          "q": "*run* — ✗ [[rsx:RAN]]",
          "a": [
           "[[pron:run|R AH1 N]]"
          ],
          "why": "[[rsx:RAN]] یعنی *ran*",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.06",
          "q": "*bed* — ✗ [[rsx:BAD]]",
          "a": [
           "[[pron:bed|B EH1 D]]"
          ],
          "why": "`eh`",
          "pit": [
           "P-06"
          ]
         },
         {
          "id": "P.L07.X03.07",
          "q": "*about* — ✗ [[rsx:a-BOWT]]",
          "a": [
           "[[pron:about|AH0 . B AW1 T]]"
          ],
          "why": "هجای بی‌تکیه `uh` می‌گیرد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L07.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ اعضای خانواده و کارهایشان گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. اگر *men* به‌جای *man* یا *cap* به‌جای *cup* تایپ شد، همان دام است."
         }
        ],
        "sample": [
         "*My mother has a black bag.*",
         "*My cousin is a funny man.*",
         "*My brother runs every Monday.*",
         "*We come home at one.*"
        ],
        "sampleWhy": [
         "*mother*: `uh` · *has*, *black*, *bag*: `a`",
         "*cousin*, *funny*: `uh` · *man*: `a`",
         "*brother*, *runs*, *Monday*: `uh` · *every*: `eh`",
         "*come*, *one*: `uh` · *home*: `oh`، نه `uh`"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L07.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول را با دو انگشت و یک انگشت میان دندان‌ها شروع کن و بعد بدون انگشت تکرار کن. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان."
         }
        ],
        "items": [
         {
          "id": "P.L07.X05.01",
          "q": "*man* (دو انگشت) ← *men* (یک انگشت) ← *cup* (یک انگشت، شل) · پنج بار"
         },
         {
          "id": "P.L07.X05.02",
          "q": "*bad* · *bed* · *man* · *men* · *cap* · *cup* · *ran* · *run* · *bag*"
         },
         {
          "id": "P.L07.X05.03",
          "q": "*mother* · *money* · *love* · *come* · *bus* · *much* · *apple* · *seven*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**پنج جمله دربارهٔ خانواده‌ات بنویس** با *man*, *men*, *mother*, *brother*, *cousin*, *bag* یا *money*. ضبط کن و گوش بده: آیا سه دهانه را می‌شنوی؟"
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.man",
         "en": "man",
         "fa": "مرد",
         "pos": "n",
         "theme": "TH.people",
         "form": "[[pron:man|M AE1 N]]"
        },
        {
         "id": "V.men",
         "en": "men",
         "fa": "مردها",
         "pos": "n",
         "theme": "TH.people",
         "form": "[[pron:men|M EH1 N]]"
        },
        {
         "ref": "V.bag",
         "form": "[[pron:bag|B AE1 G]]"
        },
        {
         "id": "V.bed",
         "en": "bed",
         "fa": "تخت‌خواب",
         "pos": "n",
         "theme": "TH.home",
         "form": "[[pron:bed|B EH1 D]]"
        },
        {
         "id": "V.cup",
         "en": "cup",
         "fa": "فنجان",
         "pos": "n",
         "theme": "TH.food",
         "form": "[[pron:cup|K AH1 P]]"
        },
        {
         "ref": "V.cousin",
         "form": "[[pron:cousin|K AH1 . Z AH0 N]]"
        },
        {
         "id": "V.money",
         "en": "money",
         "fa": "پول",
         "pos": "n",
         "theme": "TH.money",
         "form": "[[pron:money|M AH1 . N IY0]]"
        },
        {
         "id": "V.run",
         "en": "run",
         "fa": "دویدن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "[[pron:run|R AH1 N]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about people in my family and what they do, one at a time.",
         "Use words like man, men, mother, brother, cousin, bag, money, run.",
         "I will answer with voice typing. If my text has men for man, bed for bad, or cap for cup, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی پر از سه واکهٔ این درس می‌سازد و جابه‌جایی‌شان را در متن دیکته‌شدهٔ تو نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که با واکهٔ دیگری تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "سه دهانهٔ `a`, `eh` و `uh` را در آینه نشان دهی.",
        "*man* و *men* را طوری بگویی که دیکتهٔ ماشینی هر دو را درست تایپ کند.",
        "*cup* را بدون «آ» بگویی.",
        "سه کلمه نام ببری که *o* در آن‌ها `uh` است.",
        "بگویی هجای اول *about* چه صدایی دارد."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L08",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** پنج واکهٔ انگلیسی در حرکت‌اند: از یک جا شروع می‌شوند و به سوی `y` یا `w` می‌لغزند. فارسی‌زبان بعضی از آن‌ها را صاف و بی‌حرکت می‌گوید، به‌خصوص `oh` در *go* و `ay` در *late*. *go* با «اُ»ی فارسی «گُ» می‌شود، و *late* با کسره به *let* نزدیک می‌شود."
      },
      {
       "p": "**چرا حالا؟** *go*, *know*, *home*, *phone*, *name* و *day* در هر گفت‌وگویی هستند. این دام در هر دو مسیر **مهم** است."
      },
      {
       "p": "**به کجا وصل است؟** `ee` در [[lesson:P.L06]] هم کمی حرکت داشت. اینجا حرکت بزرگ‌تر و آشکارتر است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *day*, *my*, *go* و *now* را سُرخورده می‌گویی، نه صاف."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی هم واکهٔ مرکب دارد، و همین کار را آسان می‌کند: «ـِی» در «کِی»، «ـای» در «چای»، «ـُی» در «هُی»، و «ـَو» در «نو» به تلفظ رسمی. پس سه تا از پنج واکهٔ انگلیسی همتای نزدیک دارند."
      },
      {
       "p": "دشواری در دو جاست. `oh` انگلیسی با «اُ»ی ساده و بی‌حرکت فارسی، مثل «گُل»، شنیده می‌شود. و `ay` در کلمه‌هایی که املایشان *a* است، مثل *late* و *name*، گاهی با کسرهٔ ساده گفته می‌شود. این تفاوت از نوع **در فارسی نیست** است: حرکتِ پایانی این دو واکه را باید بسازی."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*go* · *know* · *home*",
        "",
        "*day* · *name* · *late*"
       ]
      },
      {
       "p": "در آینه، هر کلمه را آرام و کش‌دار بگو. لب‌ها در پایان واکهٔ سطر اول چه می‌کنند؟ در سطر دوم؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "پنج واکهٔ در حرکت",
        "en": "Five Moving Vowels"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "نشانه",
         "لنگر",
         "از … به …",
         "همتای فارسی"
        ],
        "rows": [
         [
          "`ay`",
          "*day*",
          "`eh` ← `y`",
          "«ـِی» در «کِی»"
         ],
         [
          "`ai`",
          "*my*",
          "`ah` ← `y`",
          "«ـای» در «چای»"
         ],
         [
          "`oy`",
          "*boy*",
          "`oh` ← `y`",
          "«ـُی» در «هُی»"
         ],
         [
          "`ow`",
          "*now*",
          "`a` ← `w`",
          "نزدیک به «آو»"
         ],
         [
          "`oh`",
          "*go*",
          "«اُ» ← `w`",
          "«ـَو» در «نو»؛ نه «اُ»ی ساده"
         ]
        ]
       }
      },
      {
       "p": "هر پنج واکه دو تکه دارند و تکهٔ دوم **باید شنیده شود**: [[pron:day|D EY1]], [[pron:my|M AY1]], [[pron:boy|B OY1]], [[pron:now|N AW1]], [[pron:go|G OW1]]."
      },
      {
       "h": {
        "fa": "`oh` و `ay`: حرکت را جا نینداز",
        "en": "oh and ay: Keep the Glide"
       },
       "lvl": 4
      },
      {
       "p": "`oh` با «اُ» شروع می‌شود، ولی لب‌ها در پایان گردتر و کوچک‌تر می‌شوند، به سوی `w`: [[pron:home|HH OW1 M]], [[pron:phone|F OW1 N]], [[pron:cold|K OW1 L D]]. `ay` با کسره شروع می‌شود و به سوی `y` می‌رود: [[pron:name|N EY1 M]], [[pron:late|L EY1 T]], [[pron:eight|EY1 T]]."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "table": {
        "head": [
         "واکهٔ مرکب",
         "جفت",
         "فرق"
        ],
        "rows": [
         [
          "*know* [[pron:know|N OW1]]",
          "*now* [[pron:now|N AW1]]",
          "`oh` در برابر `ow`: «دانستن» در برابر «حالا»"
         ],
         [
          "*late* [[pron:late|L EY1 T]]",
          "*let* [[pron:let|L EH1 T]] — فقط برای مقایسه",
          "`ay` در برابر `eh`: حرکت دارد یا ندارد"
         ],
         [
          "*my* [[pron:my|M AY1]]",
          "*me* [[pron:me|M IY1]]",
          "`ai` در برابر `ee`: «مال من» در برابر «من»"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-09",
         "wrong": "*go* با «اُ»ی صاف",
         "right": "[[pron:go|G OW1]] سُرخورده",
         "why": "«اُ»ی فارسی بی‌حرکت است و حرکت پایانی جا می‌افتد"
        }
       ]
      },
      {
       "p": "`P-09` معنای کلمه را کمتر عوض می‌کند تا [[lesson:P.L06]]، ولی لهجه را فوراً نشان می‌دهد، و در *late* و *let* به سوءتفاهم هم می‌رسد."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**همیشه یک قدم دیگر.** `oh` یک قدم به سوی `w` برمی‌دارد، `ay` یک قدم به سوی `y`."
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *go* را آرام و کش‌دار بگو. لب‌ها گرد شروع می‌شوند و در پایان **گردتر و کوچک‌تر** می‌شوند. اگر از اول تا آخر یک شکل ماندند، «گُ» گفته‌ای. حالا *day* را بگو: لب‌ها در پایان کمی کشیده‌تر می‌شوند."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L08.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، واکهٔ مرکب یک کلمه فرق دارد. ردیف چهارم دام املا دارد: *ow* دو صدا دارد."
         }
        ],
        "items": [
         {
          "id": "P.L08.X01.01",
          "q": "*day* · *name* · *late* · *my*",
          "a": [
           "*my*"
          ],
          "why": "`ai`؛ بقیه `ay`"
         },
         {
          "id": "P.L08.X01.02",
          "q": "*go* · *home* · *phone* · *now*",
          "a": [
           "*now*"
          ],
          "why": "`ow`؛ بقیه `oh`"
         },
         {
          "id": "P.L08.X01.03",
          "q": "*boy* · *noisy* · *voice* · *nice*",
          "a": [
           "*nice*"
          ],
          "why": "`ai`؛ بقیه `oy`"
         },
         {
          "id": "P.L08.X01.04",
          "q": "*know* · *now* · *house* · *how*",
          "a": [
           "*know*"
          ],
          "why": "`oh`؛ بقیه `ow`"
         },
         {
          "id": "P.L08.X01.05",
          "q": "*five* · *nice* · *time* · *eight*",
          "a": [
           "*eight*"
          ],
          "why": "`ay`؛ بقیه `ai`"
         },
         {
          "id": "P.L08.X01.06",
          "q": "*old* · *cold* · *open* · *outside*",
          "a": [
           "*outside*"
          ],
          "why": "`ow`؛ بقیه `oh`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L08.X02",
        "type": "B.controlled",
        "title": {
         "fa": "واکهٔ هجای پرتکیه",
         "en": "The Stressed Vowel"
        },
        "intro": [
         {
          "p": "واکهٔ هجای پرتکیه کدام است؟ یکی از کلمه‌ها دام دارد: هجای پرتکیه‌اش اصلاً واکهٔ مرکب ندارد."
         }
        ],
        "items": [
         {
          "id": "P.L08.X02.01",
          "q": "*table*",
          "a": [
           "`ay` (*day*) — [[pron:table|T EY1 . B AH0 L]]"
          ]
         },
         {
          "id": "P.L08.X02.02",
          "q": "*okay*",
          "a": [
           "`ay` (*day*) — [[pron:okay|OW2 . K EY1]]"
          ]
         },
         {
          "id": "P.L08.X02.03",
          "q": "*open*",
          "a": [
           "`oh` (*go*) — [[pron:open|OW1 . P AH0 N]]"
          ]
         },
         {
          "id": "P.L08.X02.04",
          "q": "*noisy*",
          "a": [
           "`oy` (*boy*) — [[pron:noisy|N OY1 . Z IY0]]"
          ]
         },
         {
          "id": "P.L08.X02.05",
          "q": "*Friday*",
          "a": [
           "`ai` (*my*) — [[pron:Friday|F R AY1 . D EY2]]"
          ]
         },
         {
          "id": "P.L08.X02.06",
          "q": "*window*",
          "a": [
           "`ih` (*sit*) — [[pron:window|W IH1 N . D OW0]]"
          ],
          "why": "*ow* در هجای بی‌تکیه است؛ هجای پرتکیه `ih` دارد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L08.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "items": [
         {
          "id": "P.L08.X03.01",
          "q": "*name* — ✗ [[rsx:NEM]]",
          "a": [
           "[[pron:name|N EY1 M]]"
          ],
          "why": "`ay`، با حرکت به سوی `y`",
          "pit": [
           "P-09"
          ]
         },
         {
          "id": "P.L08.X03.02",
          "q": "*late* — ✗ [[rsx:LET]]",
          "a": [
           "[[pron:late|L EY1 T]]"
          ],
          "why": "[[rsx:LET]] یعنی *let*",
          "pit": [
           "P-09"
          ]
         },
         {
          "id": "P.L08.X03.03",
          "q": "*eight* — ✗ [[rsx:ET]]",
          "a": [
           "[[pron:eight|EY1 T]]"
          ],
          "why": "`ay`",
          "pit": [
           "P-09"
          ]
         },
         {
          "id": "P.L08.X03.04",
          "q": "*know* — ✗ [[rsx:NOW]]",
          "a": [
           "[[pron:know|N OW1]]"
          ],
          "why": "[[rsx:NOW]] یعنی *now*"
         },
         {
          "id": "P.L08.X03.05",
          "q": "*how* — ✗ [[rsx:HOH]]",
          "a": [
           "[[pron:how|HH AW1]]"
          ],
          "why": "`ow`"
         },
         {
          "id": "P.L08.X03.06",
          "q": "*okay* — ✗ [[rsx:OH-keh]]",
          "a": [
           "[[pron:okay|OW2 . K EY1]]"
          ],
          "why": "تکیه روی هجای دوم، با `ay`",
          "pit": [
           "P-09"
          ]
         },
         {
          "id": "P.L08.X03.07",
          "q": "*table* — ✗ [[rsx:TEB-l]]",
          "a": [
           "[[pron:table|T EY1 . B AH0 L]]"
          ],
          "why": "*a* اینجا `ay` است",
          "pit": [
           "P-09"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L08.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ برنامهٔ روزانه و ساعت‌هایت گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. اگر *let* به‌جای *late* یا *now* به‌جای *know* تایپ شد، همان دام است."
         }
        ],
        "sample": [
         "*I go home at five.*",
         "*My phone is old, but it's okay.*",
         "*I don't know his name.*",
         "*It's late. I go to bed at eight.*"
        ],
        "sampleWhy": [
         "*go*, *home*: `oh` · *five*: `ai`",
         "*phone*, *old*: `oh` · *okay*: `ay`",
         "*don't*, *know*: `oh` · *name*: `ay`",
         "*late*, *eight*: `ay` · *go*: `oh`"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L08.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول دو تکهٔ هر واکه را جدا و بعد پیوسته تمرین می‌کند. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان."
         }
        ],
        "items": [
         {
          "id": "P.L08.X05.01",
          "q": "«اُ» ← «او» ← *go* · کسره ← «ای» ← *day* (آرام، بعد تند)"
         },
         {
          "id": "P.L08.X05.02",
          "q": "*know* · *now* · *go* · *home* · *phone* · *how* · *house*"
         },
         {
          "id": "P.L08.X05.03",
          "q": "*day* · *late* · *eight* · *name* · *my* · *nice* · *boy* · *voice*"
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**برنامهٔ یک روزت را در شش جمله بنویس**، با ساعت‌ها: *I go to school at eight…*، *I go home at…*. کلمه‌های *go*, *home*, *phone*, *day*, *late*, *eight* و *five* را به کار ببر. ضبط کن و در آینه حرکت لب‌ها را وارسی کن."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.phone",
         "en": "phone",
         "fa": "تلفن، گوشی",
         "pos": "n",
         "theme": "TH.communication",
         "form": "[[pron:phone|F OW1 N]]"
        },
        {
         "id": "V.home",
         "en": "home",
         "fa": "خانه",
         "pos": "n",
         "theme": "TH.home",
         "form": "[[pron:home|HH OW1 M]]"
        },
        {
         "ref": "V.old",
         "form": "[[pron:old|OW1 L D]]"
        },
        {
         "ref": "V.cold",
         "form": "[[pron:cold|K OW1 L D]]"
        },
        {
         "ref": "V.know",
         "form": "[[pron:know|N OW1]]"
        },
        {
         "id": "V.late",
         "en": "late",
         "fa": "دیر",
         "pos": "adj",
         "theme": "TH.time",
         "form": "[[pron:late|L EY1 T]]"
        },
        {
         "ref": "V.noisy",
         "form": "[[pron:noisy|N OY1 . Z IY0]]"
        },
        {
         "id": "V.nice",
         "en": "nice",
         "fa": "خوب، دلپذیر",
         "pos": "adj",
         "theme": "TH.describing",
         "form": "[[pron:nice|N AY1 S]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about my daily plan and times, one at a time.",
         "Use words like go, home, phone, know, day, late, eight, five.",
         "I will answer with voice typing. If my text has let for late, now for know, or another wrong vowel word, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی پر از واکه‌های مرکب می‌سازد و کلمه‌هایی را که دیکتهٔ ماشینی با واکهٔ دیگر نوشته، نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که با واکهٔ دیگر تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج واکهٔ مرکب را با لنگرشان نام ببری.",
        "*go* را سُرخورده بگویی و در آینه حرکت لب را ببینی.",
        "*know* و *now* را از هم جدا بگویی.",
        "*late* را طوری بگویی که دیکتهٔ ماشینی *let* ننویسد.",
        "بگویی چرا *ow* در املا دو صدا دارد."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "P.L09",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** «ر» و «ل» فارسی با R و L آمریکایی فرق دارند. «ر» فارسی با ضربهٔ نوک زبان گفته می‌شود و گاهی می‌لرزد؛ R آمریکایی هیچ ضربه‌ای ندارد. «ل» فارسی همیشه روشن است؛ L آمریکایی در پایان هجا تیره می‌شود."
      },
      {
       "p": "**چرا حالا؟** این دو دام در هر دو مسیر **ثانویه**اند: کلمه را عوض نمی‌کنند، ولی لهجه را از همان کلمهٔ اول نشان می‌دهند. و یک بخشش مهم است: واکه‌های R‌دار، مثل *bird* و *word*، که املایشان گمراه‌کننده است."
      },
      {
       "p": "**به کجا وصل است؟** این آخرین درس صداست. با [[lesson:P.L10]] از صدا به کلمه می‌رسی."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس *car* و *bird* را با واکهٔ R‌دار، و *ball* را با L تیره می‌گویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "«ر» فارسی ضربه‌ای است: نوک زبان یک‌بار به لثهٔ بالا می‌خورد، و در آغاز کلمه گاهی چند بار، مثل «رادیو». «ل» فارسی در همه‌جای کلمه یکی است: نوک زبان به لثه، و پشت زبان پایین."
      },
      {
       "p": "هر دو تفاوت از نوع **در فارسی نیست** است. خبر خوب این است که فارسی R پس از واکه را می‌گوید، درست مثل آمریکایی: در «کار» و «سرد» صدای «ر» هست. پس *car* را بدون R نمی‌گویی؛ فقط باید R را عوض کنی."
      }
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*car* · *park* · *dark*",
        "",
        "*bird* · *girl* · *work*",
        "",
        "*ball* · *tall* · *school*"
       ]
      },
      {
       "p": "در سطر دوم، حرف صدادار هر کلمه فرق دارد: *i*, *i*, *o*. آیا صدایشان هم فرق دارد؟ در سطر سوم، به آخرین صدای هر کلمه دقت کن: «ل» فارسی است؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "R آمریکایی و واکه‌های R‌دار",
        "en": "The American R and R-Vowels"
       },
       "lvl": 4
      },
      {
       "p": "نوک زبان به هیچ‌جا نمی‌خورد. زبان کمی عقب کشیده می‌شود و لب‌ها کمی گرد. هیچ ضربه و لرزشی نیست: [[pron:red|R EH1 D]], [[pron:room|R UW1 M]], [[pron:right|R AY1 T]]."
      },
      {
       "p": "پس از واکه، R با واکه یکی می‌شود و پنج واکهٔ R‌دار کلید را می‌سازد:"
      },
      {
       "table": {
        "head": [
         "نشانه",
         "لنگر",
         "املاهای رایج"
        ],
        "rows": [
         [
          "`er`",
          "*bird*",
          "*ir*, *ur*, *er*، و *or* پس از `w`: [[pron:bird|B ER1 D]] · [[pron:nurse|N ER1 S]] · [[pron:work|W ER1 K]]"
         ],
         [
          "`ar`",
          "*car*",
          "*ar*: [[pron:car|K AA1 R]] · [[pron:park|P AA1 R K]]"
         ],
         [
          "`or`",
          "*more*",
          "*or*, *oor*, *our*: [[pron:door|D AO1 R]] · [[pron:four|F AO1 R]]"
         ],
         [
          "`air`",
          "*chair*",
          "*air*, *ere*: [[pron:chair|CH EH1 R]] · [[pron:where|W EH1 R]]"
         ],
         [
          "`eer`",
          "*here*",
          "*ere*, *ear*: [[pron:here|HH IY1 R]] · [[pron:near|N IH1 R]]"
         ]
        ]
       }
      },
      {
       "p": "`er` مهم‌ترین است: *bird*, *girl*, *work*, *word* و *world* همه همین یک واکه را دارند، هر حرفی که نوشته شده باشد."
      },
      {
       "h": {
        "fa": "L تیره در پایان هجا",
        "en": "Dark L at Syllable End"
       },
       "lvl": 4
      },
      {
       "p": "L در آغاز هجا همان «ل» فارسی است: [[pron:like|L AY1 K]], [[pron:live|L IH1 V]]. ولی در پایان هجا **تیره** می‌شود: پشت زبان بالا می‌رود، انگار «ل» را با کمی «او» می‌گویی: [[pron:ball|B AO1 L]], [[pron:tall|T AO1 L]], [[pron:school|S K UW1 L]], [[pron:people|P IY1 . P AH0 L]]."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "table": {
        "head": [
         "کلمه",
         "جفت",
         "فرق"
        ],
        "rows": [
         [
          "*word* [[pron:word|W ER1 D]]",
          "*world* [[pron:world|W ER1 L D]]",
          "L تیره پیش از `d`"
         ],
         [
          "*first* [[pron:first|F ER1 S T]]",
          "*fast* [[pron:fast|F AE1 S T]]",
          "`er` در برابر `a`"
         ],
         [
          "*four* [[pron:four|F AO1 R]]",
          "*far* [[pron:far|F AA1 R]]",
          "`or` در برابر `ar`"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "P-08",
         "wrong": "R لرزان در *car*",
         "right": "[[pron:car|K AA1 R]] با زبان عقب‌کشیده",
         "why": "«ر» فارسی ضربه‌ای است و گاهی می‌لرزد"
        },
        {
         "id": "P-10",
         "wrong": "*ball* با L فارسی",
         "right": "[[pron:ball|B AO1 L]] با L تیره",
         "why": "«ل» فارسی همیشه روشن است"
        }
       ]
      },
      {
       "p": "هر دو دام **ثانویه**اند: اگر وقتت کم است، اول سراغ واکه‌های R‌دار برو، چون *word* و *work* با املا گمراهت می‌کنند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**R: زبان عقب، نوک آزاد.** و برای *bird*, *word* و *work*: **سه املا، یک صدا.**"
      }
     ]
    },
    {
     "block": "mirror",
     "content": [
      {
       "p": "روبه‌روی آینه *red* را بگو. نوک زبانت نباید به سقف دهان ضربه بزند و لب‌ها کمی گردند. حالا *ball* را بگو و در پایان دهان را باز نگه دار: پشت زبان بالا رفته و نوک آن پشت دندان‌های بالاست."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "P.L09.X01",
        "type": "B.recognize",
        "title": {
         "fa": "کدام فرق دارد؟",
         "en": "Odd One Out"
        },
        "intro": [
         {
          "p": "در هر ردیف، واکهٔ R‌دار یک کلمه فرق دارد. ردیف آخر دام املا دارد."
         }
        ],
        "items": [
         {
          "id": "P.L09.X01.01",
          "q": "*bird* · *girl* · *work* · *car*",
          "a": [
           "*car*"
          ],
          "why": "`ar`؛ بقیه `er`"
         },
         {
          "id": "P.L09.X01.02",
          "q": "*door* · *four* · *more* · *here*",
          "a": [
           "*here*"
          ],
          "why": "`eer`؛ بقیه `or`"
         },
         {
          "id": "P.L09.X01.03",
          "q": "*chair* · *there* · *where* · *near*",
          "a": [
           "*near*"
          ],
          "why": "`eer`؛ بقیه `air`"
         },
         {
          "id": "P.L09.X01.04",
          "q": "*park* · *dark* · *hard* · *word*",
          "a": [
           "*word*"
          ],
          "why": "`er`؛ بقیه `ar`"
         },
         {
          "id": "P.L09.X01.05",
          "q": "*nurse* · *shirt* · *first* · *start*",
          "a": [
           "*start*"
          ],
          "why": "`ar`؛ بقیه `er`"
         },
         {
          "id": "P.L09.X01.06",
          "q": "*world* · *word* · *work* · *four*",
          "a": [
           "*four*"
          ],
          "why": "`or`؛ بقیه با املای *or* صدای `er` دارند"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L09.X02",
        "type": "B.controlled",
        "title": {
         "fa": "واکهٔ هجای پرتکیه",
         "en": "The Stressed Vowel"
        },
        "intro": [
         {
          "p": "واکهٔ هجای پرتکیه کدام است؟ دو کلمه دام دارند: R‌شان در هجای بی‌تکیه است."
         }
        ],
        "items": [
         {
          "id": "P.L09.X02.01",
          "q": "*thirsty*",
          "a": [
           "`er` (*bird*) — [[pron:thirsty|TH ER1 S . T IY0]]"
          ]
         },
         {
          "id": "P.L09.X02.02",
          "q": "*morning*",
          "a": [
           "`or` (*more*) — [[pron:morning|M AO1 R . N IH0 NG]]"
          ]
         },
         {
          "id": "P.L09.X02.03",
          "q": "*birthday*",
          "a": [
           "`er` (*bird*) — [[pron:birthday|B ER1 TH . D EY2]]"
          ]
         },
         {
          "id": "P.L09.X02.04",
          "q": "*carpet*",
          "a": [
           "`ar` (*car*) — [[pron:carpet|K AA1 R . P AH0 T]]"
          ]
         },
         {
          "id": "P.L09.X02.05",
          "q": "*doctor*",
          "a": [
           "`ah` (*father*) — [[pron:doctor|D AA1 K . T ER0]]"
          ],
          "why": "*or* در هجای بی‌تکیه است"
         },
         {
          "id": "P.L09.X02.06",
          "q": "*teacher*",
          "a": [
           "`ee` (*see*) — [[pron:teacher|T IY1 . CH ER0]]"
          ],
          "why": "*er* در هجای بی‌تکیه است"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L09.X03",
        "type": "B.respell",
        "title": {
         "fa": "بازنویسی را درست کن",
         "en": "Fix the Respelling"
        },
        "intro": [
         {
          "p": "هر ✗ از روی املا ساخته شده است. بازنویسی درست را بنویس."
         }
        ],
        "items": [
         {
          "id": "P.L09.X03.01",
          "q": "*bird* — ✗ [[rsx:BIRD]]",
          "a": [
           "[[pron:bird|B ER1 D]]"
          ],
          "why": "*ir* صدای `er` دارد"
         },
         {
          "id": "P.L09.X03.02",
          "q": "*girl* — ✗ [[rsx:GIRL]]",
          "a": [
           "[[pron:girl|G ER1 L]]"
          ],
          "why": "`er`"
         },
         {
          "id": "P.L09.X03.03",
          "q": "*work* — ✗ [[rsx:WORK]]",
          "a": [
           "[[pron:work|W ER1 K]]"
          ],
          "why": "*or* پس از `w` صدای `er` دارد"
         },
         {
          "id": "P.L09.X03.04",
          "q": "*word* — ✗ [[rsx:WORD]]",
          "a": [
           "[[pron:word|W ER1 D]]"
          ],
          "why": "`er`"
         },
         {
          "id": "P.L09.X03.05",
          "q": "*world* — ✗ [[rsx:WORLD]]",
          "a": [
           "[[pron:world|W ER1 L D]]"
          ],
          "why": "`er`، با L تیره"
         },
         {
          "id": "P.L09.X03.06",
          "q": "*nurse* — ✗ [[rsx:NURS]]",
          "a": [
           "[[pron:nurse|N ER1 S]]"
          ],
          "why": "*ur* صدای `er` دارد"
         },
         {
          "id": "P.L09.X03.07",
          "q": "*shirt* — ✗ [[rsx:SHIRT]]",
          "a": [
           "[[pron:shirt|SH ER1 T]]"
          ],
          "why": "`er`"
         }
        ]
       }
      },
      {
       "band": {
        "id": "P.L09.X04",
        "type": "B.free",
        "title": {
         "fa": "گفت‌وگوی هدایت‌شده",
         "en": "Guided Talk"
        },
        "intro": [
         {
          "p": "با پرامپت `AI-1` همین درس، دربارهٔ اتاقت و چیزهای درونش گفت‌وگو کن و جواب‌ها را با دیکتهٔ ماشینی تایپ کن. *word*, *world* و *work* بهترین آزمون‌اند."
         }
        ],
        "sample": [
         "*My room is small, but there are four chairs.*",
         "*There is a door near my bed.*",
         "*My sister works in a hospital. She is a nurse.*",
         "*My school shirt is blue.*"
        ],
        "sampleWhy": [
         "*room*: R آغازی · *four*: `or` · *chairs*, *there*: `air` · *small*: L تیره",
         "*there*: `air` · *door*: `or` · *near*: `eer`",
         "*works*, *nurse*: `er` · *hospital*: L تیره",
         "*shirt*: `er` · *school*: L تیره"
        ],
        "sampleNote": "هر جواب درستی پذیرفته است",
        "items": []
       }
      }
     ]
    },
    {
     "block": "mouth",
     "content": [
      {
       "band": {
        "id": "P.L09.X05",
        "type": "B.mouth",
        "title": {
         "fa": "تمرین و دیکته",
         "en": "Drill & Dictation"
        },
        "intro": [
         {
          "p": "**این بند پاسخ‌نامه ندارد.** سطر اول را آرام و با زبان عقب‌کشیده تمرین کن؛ نوک زبان نباید به جایی بخورد. بعد کلمه‌های دو سطر دیگر را درهم برای دیکتهٔ ماشینی بخوان."
         }
        ],
        "items": [
         {
          "id": "P.L09.X05.01",
          "q": "«ر» بدون ضربه: زبان را عقب بکش و صدا را کش بده ← *red* · *room* · *right*",
          "pit": [
           "P-08"
          ]
         },
         {
          "id": "P.L09.X05.02",
          "q": "*bird* · *girl* · *word* · *world* · *work* · *first* · *nurse* · *shirt*"
         },
         {
          "id": "P.L09.X05.03",
          "q": "*car* · *park* · *four* · *door* · *chair* · *here*",
          "pit": [
           "P-08"
          ]
         },
         {
          "id": "P.L09.X05.04",
          "q": "L تیره: *ball* · *tall* · *school* · *people* · *well*",
          "pit": [
           "P-10"
          ]
         }
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**اتاقت را در شش جمله توصیف کن**: *My room is…*، *There is a chair near the door…*. دست‌کم چهار کلمهٔ R‌دار و دو کلمه با L پایانی به کار ببر. ضبط کن و کنار صدای دیکشنری گوش بده."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.bird",
         "en": "bird",
         "fa": "پرنده",
         "pos": "n",
         "theme": "TH.nature",
         "form": "[[pron:bird|B ER1 D]]"
        },
        {
         "id": "V.girl",
         "en": "girl",
         "fa": "دختر",
         "pos": "n",
         "theme": "TH.people",
         "form": "[[pron:girl|G ER1 L]]"
        },
        {
         "id": "V.world",
         "en": "world",
         "fa": "جهان",
         "pos": "n",
         "theme": "TH.nature",
         "form": "[[pron:world|W ER1 L D]]"
        },
        {
         "id": "V.word",
         "en": "word",
         "fa": "کلمه",
         "pos": "n",
         "theme": "TH.communication",
         "form": "[[pron:word|W ER1 D]]"
        },
        {
         "id": "V.shirt",
         "en": "shirt",
         "fa": "پیراهن",
         "pos": "n",
         "theme": "TH.money",
         "form": "[[pron:shirt|SH ER1 T]]"
        },
        {
         "id": "V.door",
         "en": "door",
         "fa": "در",
         "pos": "n",
         "theme": "TH.home",
         "form": "[[pron:door|D AO1 R]]"
        },
        {
         "id": "V.ball",
         "en": "ball",
         "fa": "توپ",
         "pos": "n",
         "theme": "TH.free",
         "form": "[[pron:ball|B AO1 L]]"
        },
        {
         "ref": "V.tall",
         "form": "[[pron:tall|T AO1 L]]"
        }
       ],
       "cols": [
        "Word",
        "بازنویسی",
        "معنی"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-1",
        "en": [
         "Ask me 6 questions about my room and the things in it, one at a time.",
         "Use words like room, door, four, chair, near, work, world, word.",
         "I will answer with voice typing. If a word with r or a final l comes out wrong in my text, tell me.",
         "Do not correct anything else.",
         "Wait for my answer after each question."
        ],
        "what": "گفت‌وگویی پر از R و L پایانی می‌سازد و کلمه‌هایی را که در متن دیکته‌شدهٔ تو درست نیامده‌اند، نشان می‌دهد.",
        "give": "جواب‌هایت را با دیکتهٔ ماشینی تایپ کن.",
        "output": "پرسش بعدی، و هر کلمه‌ای که اشتباه تایپ شده است."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "فرق «ر» فارسی و R آمریکایی را توضیح دهی.",
        "پنج واکهٔ R‌دار را با لنگرشان نام ببری.",
        "*bird*, *word* و *work* را با یک واکه بگویی.",
        "*word* و *world* را طوری بگویی که دیکتهٔ ماشینی هر دو را درست تایپ کند.",
        "*ball* را با L تیره بگویی."
       ]
      }
     ]
    },
    {
     "block": "key"
    }
   ]
  },
  {
   "type": "review",
   "id": "P02.REV",
   "title": {
    "fa": "مرور اول",
    "en": "Review 1"
   },
   "content": [
    {
     "p": "نه درس تمام شد. حالا هجای انگلیسی را می‌شناسی، با خوشه‌هایی که فارسی ندارد، و صداهایی را که فارسی یا ندارد یا با هم یکی می‌کند."
    },
    {
     "p": "روی نردبان [[sec:P01.S09]]، پله‌های **هجا** و **صدا** ساخته شد. [[file:P03]] از اینجا به **کلمه** می‌رسد: املا، تکیه و کاهش واکه."
    },
    {
     "h": {
      "fa": "آنچه ساختی",
      "en": "What You Have Built"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "محور",
       "درس",
       "دام"
      ],
      "rows": [
       [
        "شمردن هجا از روی صدا",
        "[[lesson:P.L01]]",
        "—"
       ],
       [
        "خوشهٔ آغازی بدون واکه",
        "[[lesson:P.L02]]",
        "`P-01`"
       ],
       [
        "خوشهٔ پایانی، *-s* و *-ed*",
        "[[lesson:P.L03]]",
        "`P-02` `P-07`"
       ],
       [
        "`w` و `v`",
        "[[lesson:P.L04]]",
        "`P-04`"
       ],
       [
        "`th` و `dh`",
        "[[lesson:P.L05]]",
        "`P-03`"
       ],
       [
        "`ih` و `ee`",
        "[[lesson:P.L06]]",
        "`P-05`"
       ],
       [
        "`a`, `eh` و `uh`",
        "[[lesson:P.L07]]",
        "`P-06`"
       ],
       [
        "واکه‌های مرکب",
        "[[lesson:P.L08]]",
        "`P-09`"
       ],
       [
        "R آمریکایی، واکه‌های R‌دار و L تیره",
        "[[lesson:P.L09]]",
        "`P-08` `P-10`"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "خودآزمایی",
      "en": "Self-test"
     },
     "lvl": 3
    },
    {
     "band": {
      "id": "P02.REV.X01",
      "type": "B.recognize",
      "title": {
       "fa": "کدام فرق دارد؟",
       "en": "Odd One Out"
      },
      "items": [
       {
        "id": "P02.REV.X01.01",
        "q": "*sit* · *his* · *eat* · *big*",
        "a": [
         "*eat*"
        ],
        "why": "`ee`؛ بقیه `ih` — [[lesson:P.L06]]"
       },
       {
        "id": "P02.REV.X01.02",
        "q": "*man* · *bag* · *cat* · *men*",
        "a": [
         "*men*"
        ],
        "why": "`eh`؛ بقیه `a` — [[lesson:P.L07]]"
       },
       {
        "id": "P02.REV.X01.03",
        "q": "*we* · *one* · *very* · *work*",
        "a": [
         "*very*"
        ],
        "why": "`v`؛ بقیه `w` — [[lesson:P.L04]]"
       },
       {
        "id": "P02.REV.X01.04",
        "q": "*think* · *three* · *they* · *birthday*",
        "a": [
         "*they*"
        ],
        "why": "`dh`؛ بقیه `th` — [[lesson:P.L05]]"
       },
       {
        "id": "P02.REV.X01.05",
        "q": "*worked* · *liked* · *wanted* · *finished*",
        "a": [
         "*wanted*"
        ],
        "why": "هجای تازه — [[lesson:P.L03]]"
       },
       {
        "id": "P02.REV.X01.06",
        "q": "*go* · *know* · *now* · *home*",
        "a": [
         "*now*"
        ],
        "why": "`ow`؛ بقیه `oh` — [[lesson:P.L08]]"
       },
       {
        "id": "P02.REV.X01.07",
        "q": "*bird* · *word* · *car* · *girl*",
        "a": [
         "*car*"
        ],
        "why": "`ar`؛ بقیه `er` — [[lesson:P.L09]]"
       },
       {
        "id": "P02.REV.X01.08",
        "q": "*school* · *teacher* · *name* · *desk*",
        "a": [
         "*teacher*"
        ],
        "why": "دو هجا؛ بقیه یک هجا — [[lesson:P.L01]]"
       }
      ]
     }
    },
    {
     "band": {
      "id": "P02.REV.X02",
      "type": "B.respell",
      "title": {
       "fa": "بازنویسی را درست کن",
       "en": "Fix the Respelling"
      },
      "items": [
       {
        "id": "P02.REV.X02.01",
        "q": "*school* — ✗ [[rsx:eh-SKOOL]]",
        "a": [
         "[[pron:school|S K UW1 L]]"
        ],
        "why": "`P-01`",
        "pit": [
         "P-01"
        ]
       },
       {
        "id": "P02.REV.X02.02",
        "q": "*please* — ✗ [[rsx:puh-LEEZ]]",
        "a": [
         "[[pron:please|P L IY1 Z]]"
        ],
        "why": "`P-01`",
        "pit": [
         "P-01"
        ]
       },
       {
        "id": "P02.REV.X02.03",
        "q": "*desk* — ✗ [[rsx:DES-kuh]]",
        "a": [
         "[[pron:desk|D EH1 S K]]"
        ],
        "why": "`P-02`",
        "pit": [
         "P-02"
        ]
       },
       {
        "id": "P02.REV.X02.04",
        "q": "*worked* — ✗ [[rsx:WER-ked]]",
        "a": [
         "[[pron:worked|W ER1 K T]]"
        ],
        "why": "`P-07`",
        "pit": [
         "P-07"
        ]
       },
       {
        "id": "P02.REV.X02.05",
        "q": "*wet* — ✗ [[rsx:VET]]",
        "a": [
         "[[pron:wet|W EH1 T]]"
        ],
        "why": "`P-04`",
        "pit": [
         "P-04"
        ]
       },
       {
        "id": "P02.REV.X02.06",
        "q": "*think* — ✗ [[rsx:SINK]]",
        "a": [
         "[[pron:think|TH IH1 NG K]]"
        ],
        "why": "`P-03`",
        "pit": [
         "P-03"
        ]
       },
       {
        "id": "P02.REV.X02.07",
        "q": "*live* — ✗ [[rsx:LEEV]]",
        "a": [
         "[[pron:live|L IH1 V]]"
        ],
        "why": "`P-05`",
        "pit": [
         "P-05"
        ]
       },
       {
        "id": "P02.REV.X02.08",
        "q": "*cup* — ✗ [[rsx:KAHP]]",
        "a": [
         "[[pron:cup|K AH1 P]]"
        ],
        "why": "`P-06`",
        "pit": [
         "P-06"
        ]
       },
       {
        "id": "P02.REV.X02.09",
        "q": "*late* — ✗ [[rsx:LET]]",
        "a": [
         "[[pron:late|L EY1 T]]"
        ],
        "why": "`P-09`",
        "pit": [
         "P-09"
        ]
       },
       {
        "id": "P02.REV.X02.10",
        "q": "*work* — ✗ [[rsx:WORK]]",
        "a": [
         "[[pron:work|W ER1 K]]"
        ],
        "why": "`er` با املای *or*"
       }
      ]
     }
    },
    {
     "band": {
      "id": "P02.REV.X03",
      "type": "B.free",
      "title": {
       "fa": "خودت را معرفی کن",
       "en": "Introduce Yourself"
      },
      "intro": [
       {
        "p": "متن معرفی‌ای را که در [[lesson:G.L05]] نوشتی بردار و با دیکتهٔ ماشینی بخوان. هر کلمه‌ای که اشتباه تایپ شد، زیرش خط بکش و بنویس به کدام دام برمی‌گردد. بعد همان جمله را دوباره بخوان."
       }
      ],
      "sample": [
       "*My name is Sara. I live in a big city.*",
       "*I am a student. My school is on a small street.*",
       "*My mother works in a hospital. She is a nurse.*",
       "*I think English is very interesting.*"
      ],
      "sampleWhy": [
       "*name*: `ay` · *live*, *big*, *city*: `ih`",
       "*student*, *school*, *small*, *street*: خوشهٔ *s*",
       "*mother*: `uh` و `dh` · *works*: `er` و `s` · *nurse*: `er`",
       "*think*: `th` · *very*: `v`"
      ],
      "sampleNote": "هر متنی پذیرفته است؛ ارزش تمرین در یافتن کلمه‌هایی است که دیکته درست ننوشت",
      "items": []
     }
    },
    {
     "h": {
      "fa": "امتیاز پایان جزوه",
      "en": "End-of-Handbook Score"
     },
     "lvl": 3
    },
    {
     "band": {
      "id": "P02.REV.X04",
      "type": "B.mouth",
      "title": {
       "fa": "دیکتهٔ امتیازدار",
       "en": "Scored Dictation"
      },
      "intro": [
       {
        "p": "**این بند پاسخ‌نامه ندارد؛ امتیازش را دیکتهٔ ماشینی می‌دهد.** سی‌ودو کلمه را به ترتیبی که خودت به هم می‌ریزی، یکی‌یکی و با فاصله برای دیکتهٔ ماشینی بخوان. هر کلمه‌ای که درست تایپ شد، یک امتیاز."
       }
      ],
      "after": [
       {
        "quote": [
         "**امتیاز من:** ……… از 32 · **تاریخ:** ………",
         "",
         "**کلمه‌هایی که درست تایپ نشدند:** ………"
        ]
       },
       {
        "p": "امتیازت را با آزمون تشخیصی [[sec:P01.S12]] مقایسه کن. هر کلمه‌ای که هنوز درست تایپ نمی‌شود، به درسی برمی‌گردد که در جدول «آنچه ساختی» آمده است؛ همان درس را یک بار دیگر، فقط بند 👄 آن را، تمرین کن."
       }
      ],
      "items": [
       {
        "id": "P02.REV.X04.01",
        "q": "*sit* · *seat* · *live* · *leave*"
       },
       {
        "id": "P02.REV.X04.02",
        "q": "*man* · *men* · *cap* · *cup*"
       },
       {
        "id": "P02.REV.X04.03",
        "q": "*wet* · *we* · *very* · *one*"
       },
       {
        "id": "P02.REV.X04.04",
        "q": "*think* · *they* · *day* · *three*"
       },
       {
        "id": "P02.REV.X04.05",
        "q": "*school* · *please* · *friend* · *street*"
       },
       {
        "id": "P02.REV.X04.06",
        "q": "*worked* · *desk* · *friends* · *watches*"
       },
       {
        "id": "P02.REV.X04.07",
        "q": "*go* · *know* · *now* · *late*"
       },
       {
        "id": "P02.REV.X04.08",
        "q": "*bird* · *word* · *world* · *car*"
       }
      ]
     }
    }
   ]
  }
 ],
 "meta": {
  "id": "P02",
  "kind": "handbook",
  "series": "P",
  "version": "1.0.0",
  "intro": [
   {
    "p": "نُه درس دربارهٔ دو پلهٔ اول نردبان: **هجا** و **صدا**. هر درس یک تفاوت مشخص میان صداهای فارسی و انگلیسی را می‌گیرد، نامش را می‌گذارد، و با آینه، ضبط و دیکتهٔ ماشینی تمرینش می‌دهد."
   },
   {
    "p": "این جزوه را کنار [[file:G02]] بخوان: یک درس گرامر، بعد یک درس تلفظ."
   }
  ],
  "compareOnly": [
   "support",
   "asleep",
   "vet",
   "sink",
   "tree",
   "bud",
   "bug",
   "fool",
   "let"
  ],
  "loanwords": [
   "ski",
   "spray",
   "studio",
   "plastic",
   "gram",
   "mug"
  ]
 }
});
