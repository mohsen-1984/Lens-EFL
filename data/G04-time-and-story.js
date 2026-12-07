/* G04-time-and-story.js — داده‌های جزوه. ویرایش فقط در همین فایل؛ Markdown از آن ساخته می‌شود. */
window.EFL = window.EFL || {};
(EFL.parts = EFL.parts || []).push({
 "file": "G04",
 "part": 1,
 "of": 1,
 "units": [
  {
   "type": "prose",
   "id": "G04.PREREQ",
   "title": {
    "fa": "سیاههٔ پیش‌نیاز",
    "en": "Prerequisite Check"
   },
   "content": [
    {
     "p": "پیش از شروع، این جمله‌ها را به انگلیسی بساز. هر کدام از یک درس جزوهٔ قبل آمده. اگر بیش از دو تا را نتوانستی، ستون آخر می‌گوید کجا برگردی؛ جواب‌ها زیر جدول است."
    },
    {
     "derived": "prereq",
     "scope": "G04"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G04.CODES",
   "title": {
    "fa": "دربارهٔ کدهای دام",
    "en": "About the Pitfall Codes"
   },
   "content": [
    {
     "derived": "codesNote",
     "scope": "G04"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "G.L15",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا زبانت فقط در «حال» زندگی می‌کرد. با این درس می‌توانی از دیروز حرف بزنی — و بخش بزرگی از هر مکالمهٔ واقعی دربارهٔ چیزهایی است که قبلاً اتفاق افتاده‌اند."
      },
      {
       "p": "**چرا حالا؟** چون گذشته را در دو مرحله می‌سازیم: اول فعل‌های باقاعده که یک قاعدهٔ ساده دارند، بعد فعل‌های بی‌قاعده که حفظ‌کردنی‌اند. با هم آوردنشان بار زیادی می‌سازد."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L01]] (*be*) و [[lesson:G.L05]] (حال ساده). مبنای [[lessons:G.L16,G.L17,G.L21,G.L22]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دربارهٔ گذشته خبر بدهی، بگویی کجا بودی، و اتفاق‌های دیروز و هفتهٔ پیش را تعریف کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "خبر خوب: فارسی هم گذشتهٔ ساده دارد و کارش دقیقاً همین است. «رفتم»، «خواندم»، «بود»."
      },
      {
       "p": "تفاوت در روش ساخت است. فارسی گذشته را با تغییر **بن فعل** می‌سازد و شخص را با پسوند نشان می‌دهد: «رفت‌**م**»، «رفت‌**ی**». انگلیسی برای فعل‌های باقاعده فقط *-ed* اضافه می‌کند و **برای همهٔ فاعل‌ها یکسان است**:"
      },
      {
       "quote": [
        "*I worked, you worked, he worked, they worked*"
       ]
      },
      {
       "p": "این ساده‌تر از فارسی است. تنها استثنا خودِ *be* است که دو صورت دارد: *was* و *were*."
      }
     ],
     "contrast": [
      "CT.same"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **was** at home yesterday.*",
        "*They **were** at school.*",
        "*She **worked** in a bank last year.*",
        "*We **watched** a film last night.*"
       ]
      },
      {
       "p": "سؤال: در دو جملهٔ اول چه چیزی *was* را به *were* تبدیل کرد؟ و در دو جملهٔ آخر، فعل با تغییر فاعل عوض شد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "گذشتهٔ *be*",
        "en": "Past of *be*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "فاعل",
         "صورت"
        ],
        "rows": [
         [
          "I / he / she / it",
          "*was*"
         ],
         [
          "you / we / they",
          "*were*"
         ]
        ]
       }
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "*I was tired.*"
         ],
         [
          "منفی",
          "*I wasn't tired. · They weren't here.*"
         ],
         [
          "پرسشی",
          "*Were you tired? · Was he here?*"
         ],
         [
          "پاسخ کوتاه",
          "*Yes, I was. / No, I wasn't.*"
         ]
        ]
       }
      },
      {
       "p": "مثل [[lesson:G.L01]]، *be* برای منفی و سؤال به کمکی نیاز ندارد."
      },
      {
       "h": {
        "fa": "گذشتهٔ فعل‌های باقاعده",
        "en": "Regular Past Forms"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "قاعده",
         "نمونه"
        ],
        "rows": [
         [
          "حالت عادی",
          "*work → worked · play → played*"
         ],
         [
          "پایان *e*",
          "*like → liked · live → lived*"
         ],
         [
          "حرف بی‌صدا + *y*",
          "*study → studied · carry → carried*"
         ],
         [
          "تک‌هجایی با یک صدادار و یک بی‌صدا",
          "*stop → stopped · plan → planned*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "نشانه‌های زمان گذشته",
        "en": "Past Time Markers"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*yesterday, last night, last week, last year, two days ago, in 2020, when I was a child*"
       ]
      },
      {
       "p": "توجه به *ago*: **بعد** از مدت زمان می‌آید، نه قبل از آن. *two days ago* درست است، *ago two days* غلط."
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*was* یا *did*؟",
     "content": [
      {
       "p": "این یکی از گیج‌کننده‌ترین نقطه‌های سطح A2 است، و ریشه‌اش ساده است: **کدام فعل در جمله است؟**"
      },
      {
       "table": {
        "head": [
         "فعل جمله",
         "گذشته",
         "منفی"
        ],
        "rows": [
         [
          "*be*",
          "*was / were*",
          "*wasn't / weren't*"
         ],
         [
          "فعل اصلی",
          "*-ed*",
          "*didn't + شکل ساده* ([[lesson:G.L16]])"
         ]
        ]
       }
      },
      {
       "quote": [
        "*I **was** tired.* ✓ — *I tired yesterday* ✗",
        "*I **worked** yesterday.* ✓ — *I was work yesterday* ✗"
       ]
      },
      {
       "p": "این دقیقاً همان تصمیمی است که در [[lesson:G.L06]] برای زمان حال گرفتی. همان سؤال، یک زمان بعدتر: **فعل این جمله چیست؟**"
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-39",
         "wrong": "*I was walk to school.*",
         "right": "*I **walked** to school.*",
         "why": "خلط *be* با فعل اصلی",
         "source": "SRC.developmental",
         "short": "*be* با فعل اصلی در گذشته — *I was walk*"
        },
        {
         "id": "G-40",
         "wrong": "*He worked, she worked**s***",
         "right": "*he/she **worked***",
         "why": "گذشته برای همهٔ فاعل‌ها یکسان است",
         "source": "SRC.developmental",
         "short": "*-s* در گذشته — *she workeds*"
        },
        {
         "id": "G-41",
         "wrong": "*ago two days*",
         "right": "*two days **ago***",
         "why": "جایگاه *ago* بعد از مدت زمان است — همان «دو روز پیش» فارسی",
         "source": "SRC.developmental",
         "short": "جای *ago* — *ago two days*"
        }
       ]
      },
      {
       "p": "`G-40` جالب است چون خطای **بیش‌تعمیم** است: فراگیر قاعدهٔ *-s* سوم‌شخص را از [[lesson:G.L05]] یاد گرفته و آن را به گذشته هم می‌برد. همان‌طور که در [[sec:G01.S04]] گفتیم، هر خطایی از فارسی نمی‌آید؛ این یکی نشانهٔ آن است که ذهنت قاعده‌ای را گرفته و دارد بیش از حد به کارش می‌برد."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**گذشته، شخص را فراموش می‌کند.**"
      },
      {
       "p": "در زمان حال باید حواست به *he/she/it* باشد. در گذشته این نگرانی تمام می‌شود: یک صورت برای همه. تنها *be* استثناست و دو صورت دارد."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "پایانهٔ *-ed* سه صدای مختلف دارد — دقیقاً همان الگوی سه‌گانهٔ [[lesson:G.L02]]، فقط با صداهای دیگر:"
      },
      {
       "table": {
        "head": [
         "بعد از",
         "صدا",
         "نمونه"
        ],
        "rows": [
         [
          "صدای بی‌واک: *p, k, f, s, sh, ch*",
          "صدای «ت»",
          "*worked, stopped, watched*"
         ],
         [
          "صدای واک‌دار و صداهای صدادار",
          "صدای «د»",
          "*played, lived, cleaned*"
         ],
         [
          "صدای *t* یا *d*",
          "یک هجای اضافه، «اید»",
          "*wanted, needed, started*"
         ]
        ]
       }
      },
      {
       "p": "فقط در گروه سوم یک هجا اضافه می‌شود. فارسی‌زبان‌ها معمولاً برای همه یک هجا اضافه می‌کنند و می‌گویند «وورک‌اِد» — که بلافاصله شنیده می‌شود."
      },
      {
       "p": "اگر می‌خواهی این را در گفتار درست کنی، لازم نیست جدول را حفظ کنی: فقط بدان که **جز بعد از *t* و *d*، هیچ هجای تازه‌ای اضافه نمی‌شود**."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L15.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*was* یا *were*",
         "en": "Was or Were?"
        },
        "items": [
         {
          "id": "G.L15.X01.01",
          "q": "I ___ at home yesterday.",
          "a": [
           "was"
          ],
          "why": "I ← was"
         },
         {
          "id": "G.L15.X01.02",
          "q": "They ___ very tired after the match.",
          "a": [
           "were"
          ],
          "why": "they ← were"
         },
         {
          "id": "G.L15.X01.03",
          "q": "She ___ not at school last Monday.",
          "a": [
           "was"
          ],
          "why": "she ← was"
         },
         {
          "id": "G.L15.X01.04",
          "q": "___ you at the party?",
          "a": [
           "Were"
          ],
          "why": "you ← Were"
         },
         {
          "id": "G.L15.X01.05",
          "q": "It ___ very cold last week.",
          "a": [
           "was"
          ],
          "why": "it ← was"
         },
         {
          "id": "G.L15.X01.06",
          "q": "We ___ in Isfahan two years ago.",
          "a": [
           "were"
          ],
          "why": "we ← were"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L15.X02",
        "type": "B.controlled",
        "title": {
         "fa": "گذشتهٔ ساده بساز",
         "en": "Make the Past Simple"
        },
        "items": [
         {
          "id": "G.L15.X02.01",
          "q": "work → ___",
          "a": [
           "worked"
          ],
          "why": "حالت عادی + ed"
         },
         {
          "id": "G.L15.X02.02",
          "q": "live → ___",
          "a": [
           "lived"
          ],
          "why": "e پایانی ← فقط d"
         },
         {
          "id": "G.L15.X02.03",
          "q": "study → ___",
          "a": [
           "studied"
          ],
          "why": "حرف بی‌صدا + y ← ied"
         },
         {
          "id": "G.L15.X02.04",
          "q": "stop → ___",
          "a": [
           "stopped"
          ],
          "why": "تک‌هجایی ← p دو برابر"
         },
         {
          "id": "G.L15.X02.05",
          "q": "play → ___",
          "a": [
           "played"
          ],
          "why": "صدادار + y ← فقط ed"
         },
         {
          "id": "G.L15.X02.06",
          "q": "want → ___",
          "a": [
           "wanted"
          ],
          "why": "بعد از t ← هجای اضافه"
         },
         {
          "id": "G.L15.X02.07",
          "q": "carry → ___",
          "a": [
           "carried"
          ],
          "why": "حرف بی‌صدا + y ← ied"
         },
         {
          "id": "G.L15.X02.08",
          "q": "watch → ___",
          "a": [
           "watched"
          ],
          "why": "حالت عادی + ed"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L15.X03",
        "type": "B.controlled",
        "title": {
         "fa": "جمله را به گذشته ببر",
         "en": "Put It in the Past"
        },
        "items": [
         {
          "id": "G.L15.X03.01",
          "q": "*I work in a shop.*",
          "a": [
           "*I worked in a shop.*"
          ],
          "why": "فعل اصلی ← ed"
         },
         {
          "id": "G.L15.X03.02",
          "q": "*She lives in Tehran.*",
          "a": [
           "*She lived in Tehran.*"
          ],
          "why": "e پایانی ← d"
         },
         {
          "id": "G.L15.X03.03",
          "q": "*They are at school.*",
          "a": [
           "*They were at school.*"
          ],
          "why": "فعل جمله be است ← were"
         },
         {
          "id": "G.L15.X03.04",
          "q": "*We watch TV every night.*",
          "a": [
           "*We watched TV every night.*"
          ],
          "why": "گذشتهٔ باقاعده"
         },
         {
          "id": "G.L15.X03.05",
          "q": "*He is my teacher.*",
          "a": [
           "*He was my teacher.*"
          ],
          "why": "فعل be ← was"
         },
         {
          "id": "G.L15.X03.06",
          "q": "*I study English.*",
          "a": [
           "*I studied English.*"
          ],
          "why": "حرف بی‌صدا + y ← ied"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L15.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L15.X04.01",
          "q": "من دیروز کار کردم.",
          "pit": [
           "G-39"
          ],
          "a": [
           "*I worked yesterday.*"
          ],
          "why": "`G-39` be با فعل اصلی نمی‌آید"
         },
         {
          "id": "G.L15.X04.02",
          "q": "او پارسال در یک بانک کار می‌کرد.",
          "pit": [
           "G-40"
          ],
          "a": [
           "*She worked in a bank last year.*"
          ],
          "why": "`G-40` گذشته برای همه یکسان",
          "accept": [
           "*He worked in a bank last year.*"
          ]
         },
         {
          "id": "G.L15.X04.03",
          "q": "دو روز پیش آنجا بودم.",
          "pit": [
           "G-41"
          ],
          "a": [
           "*I was there two days ago.*"
          ],
          "why": "`G-41` ago بعد از مدت زمان"
         },
         {
          "id": "G.L15.X04.04",
          "q": "آن‌ها دیشب خسته بودند.",
          "a": [
           "*They were tired last night.*"
          ],
          "why": "فعل be جمع ← were"
         },
         {
          "id": "G.L15.X04.05",
          "q": "من دیروز خانه نبودم.",
          "a": [
           "*I wasn't at home yesterday.*"
          ],
          "why": "منفی be ← wasn't"
         },
         {
          "id": "G.L15.X04.06",
          "q": "آیا هفتهٔ پیش در مشهد بودی؟",
          "a": [
           "*Were you in Mashhad last week?*"
          ],
          "why": "سؤال be ← وارونگی"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L15.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله دربارهٔ دیروزت بنویس. چهار جمله با *was/were* و چهار جمله با فعل باقاعده."
         }
        ],
        "items": [],
        "sample": [
         "*I was at home yesterday.*",
         "*The weather was cold.*",
         "*My parents were at work.*",
         "*My friends were in the park.*",
         "*I studied for two hours.*",
         "*I watched a film in the evening.*",
         "*I helped my mother.*",
         "*I called my cousin.*"
        ],
        "sampleWhy": [
         "*I* ← *was*",
         "I ← was",
         "فاعل جمع ← were",
         "فاعل جمع ← were",
         "گذشتهٔ باقاعده + ed",
         "watched با صدای «ت»",
         "helped با صدای «ت»",
         "called با صدای «د»"
        ],
        "sampleNote": "چهار جمله با was/were، چهار با فعل باقاعده"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**آخر هفتهٔ گذشته‌ات را تعریف کن.** ده جمله، به ترتیب زمانی. فعلاً فقط از فعل‌های باقاعده و *was/were* استفاده کن؛ در درس بعد می‌توانی بقیه را هم اضافه کنی."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.yesterday",
         "en": "yesterday",
         "fa": "دیروز",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.last-night",
         "en": "last night",
         "fa": "دیشب",
         "pos": "phr",
         "theme": "TH.time",
         "note": "بدون *in* یا *on*"
        },
        {
         "id": "V.ago",
         "en": "ago",
         "fa": "پیش",
         "pos": "adv",
         "theme": "TH.time",
         "note": "بعد از مدت زمان"
        },
        {
         "id": "V.arrive",
         "en": "arrive",
         "fa": "رسیدن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*arrived*"
        },
        {
         "ref": "V.finish",
         "note": "*finished*"
        },
        {
         "id": "V.happen",
         "en": "happen",
         "fa": "اتفاق افتادن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*happened*"
        },
        {
         "id": "V.travel",
         "en": "travel",
         "fa": "سفر کردن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*traveled*"
        },
        {
         "id": "V.clean",
         "en": "clean",
         "fa": "تمیز کردن",
         "pos": "v",
         "theme": "TH.home",
         "note": "*cleaned*"
        },
        {
         "id": "V.visit",
         "en": "visit",
         "fa": "دیدن کردن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*visited*"
        },
        {
         "id": "V.invite",
         "en": "invite",
         "fa": "دعوت کردن",
         "pos": "v",
         "theme": "TH.people",
         "note": "*invited*"
        },
        {
         "id": "V.decide",
         "en": "decide",
         "fa": "تصمیم گرفتن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*decided*"
        },
        {
         "id": "V.enjoy",
         "en": "enjoy",
         "fa": "لذت بردن",
         "pos": "v",
         "theme": "TH.feelings",
         "note": "*enjoyed*"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-5",
        "en": [
         "Read me 8 short sentences in past simple, one at a time, with regular verbs and was/were only.",
         "Rules: write each sentence, wait for my answer, then show the correct sentence.",
         "Use only words at A2 level. Keep sentences under 8 words.",
         "At the end, tell me in Persian which -ed endings I heard wrong."
        ],
        "what": "دیکته است: گوش تو را برای پایانهٔ *-ed* و *was/were* در گذشتهٔ ساده تمرین می‌دهد.",
        "give": "هر جمله را که مدل نوشت، بخوان و دوباره خودت بنویس؛ اگر دستیارت صدا دارد، به جای خواندن گوش بده.",
        "output": "هشت جمله، هر کدام با جواب درست، و در پایان پایانه‌های *-ed* که اشتباه شنیدی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "*was* و *were* را با فاعل درست به کار ببری.",
        "گذشتهٔ هشت فعل باقاعده را بسازی.",
        "یک جملهٔ حال را به گذشته ببری.",
        "بگویی چرا *I was walk* غلط است.",
        "سه فعل نام ببری که *-ed* آن‌ها یک هجای اضافه می‌سازد."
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
   "id": "G.L16",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** پرکاربردترین فعل‌های انگلیسی دقیقاً همان‌هایی هستند که از قاعدهٔ *-ed* پیروی نمی‌کنند: *go, come, see, take, make, have*. بدون این درس، گذشتهٔ تو نیمه‌کاره است."
      },
      {
       "p": "**چرا حالا؟** چون حالا مفهوم گذشته را داری و فقط باید صورت‌های استثنایی را اضافه کنی. و چون *did* — کمکی گذشته — همان کاری را می‌کند که *do* در [[lesson:G.L06]] می‌کرد."
      },
      {
       "p": "**به کجا وصل است؟** مستقیماً روی [[lesson:G.L15]] سوار است و [[lesson:G.L06]] را به گذشته می‌برد. مبنای [[lessons:G.L21,G.L22]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی هر ماجرایی را در گذشته تعریف کنی، دربارهٔ گذشته سؤال بپرسی و آن را نفی کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی هم فعل بی‌قاعده دارد. بن گذشتهٔ «رفتن» می‌شود «رفت» و بن گذشتهٔ «دیدن» می‌شود «دید» — هیچ قاعده‌ای این‌ها را از مصدر نمی‌سازد. پس مفهوم برایت آشناست و فقط فهرست تازه است."
      },
      {
       "p": "اما یک چیز کاملاً تازه هست: **در جملهٔ منفی و پرسشی، فعل به شکل ساده برمی‌گردد.** فارسی چنین چیزی ندارد؛ «نرفتم» هنوز گذشته است. در انگلیسی، به‌محض آمدن *didn't*، فعل اصلی نشانهٔ گذشته را از دست می‌دهد، چون *did* آن را با خودش برده است."
      }
     ],
     "contrast": [
      "CT.same"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **went** to school.*",
        "*I **didn't go** to school.*",
        "***Did** you **go** to school?*"
       ]
      },
      {
       "p": "سؤال: کلمهٔ *went* در دو جملهٔ آخر چه شد؟ و کجا رفت؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "افعال بی‌قاعدهٔ پرکاربرد",
        "en": "Common Irregular Verbs"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "مصدر",
         "گذشته",
         "معنی"
        ],
        "rows": [
         [
          "go",
          "went",
          "رفتن"
         ],
         [
          "come",
          "came",
          "آمدن"
         ],
         [
          "see",
          "saw",
          "دیدن"
         ],
         [
          "do",
          "did",
          "انجام دادن"
         ],
         [
          "have",
          "had",
          "داشتن"
         ],
         [
          "make",
          "made",
          "ساختن"
         ],
         [
          "take",
          "took",
          "گرفتن، بردن"
         ],
         [
          "give",
          "gave",
          "دادن"
         ],
         [
          "get",
          "got",
          "گرفتن، شدن"
         ],
         [
          "say",
          "said",
          "گفتن"
         ],
         [
          "tell",
          "told",
          "گفتن به کسی"
         ],
         [
          "know",
          "knew",
          "دانستن"
         ],
         [
          "think",
          "thought",
          "فکر کردن"
         ],
         [
          "find",
          "found",
          "پیدا کردن"
         ],
         [
          "buy",
          "bought",
          "خریدن"
         ],
         [
          "eat",
          "ate",
          "خوردن"
         ],
         [
          "drink",
          "drank",
          "نوشیدن"
         ],
         [
          "write",
          "wrote",
          "نوشتن"
         ],
         [
          "read",
          "read",
          "خواندن (املا یکی، تلفظ متفاوت)"
         ],
         [
          "leave",
          "left",
          "ترک کردن"
         ],
         [
          "meet",
          "met",
          "ملاقات کردن"
         ],
         [
          "sleep",
          "slept",
          "خوابیدن"
         ],
         [
          "sit",
          "sat",
          "نشستن"
         ],
         [
          "begin",
          "began",
          "شروع کردن"
         ],
         [
          "run",
          "ran",
          "دویدن"
         ]
        ]
       }
      },
      {
       "p": "فهرست کامل‌تر در ضمیمهٔ [[file:G05]] می‌آید. این بیست‌وپنج تا بیش از نیمی از کاربرد روزمره را پوشش می‌دهند."
      },
      {
       "h": {
        "fa": "منفی و پرسشی با *did*",
        "en": "Negatives and Questions with *did*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حالت",
         "ساختار",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "فعل گذشته",
          "*I went to school.*"
         ],
         [
          "منفی",
          "*didn't* + شکل ساده",
          "*I **didn't go** to school.*"
         ],
         [
          "پرسشی",
          "*Did* + فاعل + شکل ساده",
          "***Did** you **go** to school?*"
         ],
         [
          "پاسخ کوتاه",
          "*Yes, I did. / No, I didn't.*",
          "—"
         ]
        ]
       }
      },
      {
       "p": "**قانون طلایی، نسخهٔ گذشته:** نشانهٔ گذشته فقط **یک بار** در جمله ظاهر می‌شود. اگر *did* آمد، فعل اصلی به شکل ساده برمی‌گردد."
      },
      {
       "quote": [
        "*I didn't **go***  ✓ — *I didn't went* ✗",
        "*Did you **see** him?* ✓ — *Did you saw him?* ✗"
       ]
      },
      {
       "p": "این دقیقاً همان قاعدهٔ [[lesson:G.L06]] است، فقط برای *-ed* به‌جای *-s*."
      },
      {
       "h": {
        "fa": "سؤال Wh- در گذشته",
        "en": "Wh- Questions in the Past"
       },
       "lvl": 4
      },
      {
       "quote": [
        "**Q**uestion word → *did* → **S**ubject → **M**ain verb"
       ]
      },
      {
       "quote": [
        "*Where **did** you **go**? · What **did** she **say**? · When **did** they **arrive**?*"
       ]
      },
      {
       "p": "و مثل [[lesson:G.L07]]، اگر کلمهٔ پرسشی خودش فاعل باشد، *did* نمی‌آید:"
      },
      {
       "quote": [
        "*Who **called** you?* — نه *Who did call you?*"
       ]
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L06]] و 7 گفتیم سؤال و منفی با *do* و *does* ساخته می‌شوند. **این ناتمام بود** — فقط زمان حال را پوشش می‌داد."
      },
      {
       "p": "حالا تصویر کامل:"
      },
      {
       "table": {
        "head": [
         "زمان",
         "فعل *be*",
         "فعل اصلی"
        ],
        "rows": [
         [
          "حال",
          "*am/is/are*",
          "*do / does*"
         ],
         [
          "گذشته",
          "*was/were*",
          "*did*"
         ]
        ]
       }
      },
      {
       "p": "سه ستون، یک منطق: **در جملهٔ منفی و پرسشی، همیشه یک فعل کمکی بار زمان و شخص را حمل می‌کند، و فعل اصلی خالی می‌ماند.** همین منطق در [[lesson:G.L21]] برای *have* و در [[lesson:G.L23]] برای افعال وجهی هم تکرار می‌شود."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-42",
         "wrong": "*I didn't went.*",
         "right": "*I didn't **go**.*",
         "why": "نشانهٔ گذشته دو بار آمده",
         "source": "SRC.developmental",
         "short": "گذشته بعد از *didn't* — *I didn't went*"
        },
        {
         "id": "G-43",
         "wrong": "*Did you saw him?*",
         "right": "*Did you **see** him?*",
         "why": "همان خطا در پرسشی",
         "source": "SRC.developmental",
         "short": "گذشته بعد از *did* — *Did you saw…*"
        },
        {
         "id": "G-44",
         "wrong": "*I goed to school.*",
         "right": "*I **went** to school.*",
         "why": "بیش‌تعمیم قاعدهٔ *-ed*",
         "source": "SRC.developmental",
         "short": "بیش‌تعمیم *-ed* — *goed*"
        }
       ]
      },
      {
       "p": "`G-44` را با دقت بخوان: این خطا **از فارسی نمی‌آید**. بچه‌های انگلیسی‌زبان هم در چهارسالگی دقیقاً همین را می‌گویند. همان‌طور که در [[sec:G01.S04]] گفتیم، این یک **خطای رشدی** است و نشانهٔ آن است که ذهنت قاعده را گرفته و دارد به‌کارش می‌برد — یعنی نشانهٔ پیشرفت، نه پس‌رفت. راهش فقط تماس مکرر با صورت درست است."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`did` نشانهٔ گذشته را می‌دزدد.**"
      },
      {
       "p": "به‌محض آمدن *did* یا *didn't*، فعل اصلی هرچه داشت پس می‌دهد و لخت می‌شود. همان‌طور که *does* در [[lesson:G.L06]] پایانهٔ *-s* را می‌دزدید."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "سه فعل بی‌قاعده هستند که تلفظشان تلهٔ واقعی است:"
      },
      {
       "table": {
        "head": [
         "فعل",
         "نکته"
        ],
        "rows": [
         [
          "*read* → *read*",
          "املا یکی است، اما گذشته‌اش شبیه *red* تلفظ می‌شود"
         ],
         [
          "*say* → *said*",
          "گذشته‌اش شبیه *sed* است، نه «سِید»"
         ],
         [
          "*eat* → *ate*",
          "شبیه «اِیت»"
         ]
        ]
       }
      },
      {
       "p": "و در گفتار سریع، *did you* اغلب به یک صدای واحد ادغام می‌شود که شبیه «دیجو» شنیده می‌شود. اگر منتظر شنیدن دو کلمهٔ جدا باشی، سؤال را نمی‌شنوی."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L16.X01",
        "type": "B.controlled",
        "title": {
         "fa": "گذشتهٔ فعل را بنویس",
         "en": "Write the Past Form"
        },
        "items": [
         {
          "id": "G.L16.X01.01",
          "q": "go → ___",
          "a": [
           "went"
          ],
          "why": "هر سه صورت متفاوت"
         },
         {
          "id": "G.L16.X01.02",
          "q": "see → ___",
          "a": [
           "saw"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L16.X01.03",
          "q": "buy → ___",
          "a": [
           "bought"
          ],
          "why": "دو صورت آخر یکی"
         },
         {
          "id": "G.L16.X01.04",
          "q": "take → ___",
          "a": [
           "took"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L16.X01.05",
          "q": "write → ___",
          "a": [
           "wrote"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L16.X01.06",
          "q": "think → ___",
          "a": [
           "thought"
          ],
          "why": "دو صورت آخر یکی"
         },
         {
          "id": "G.L16.X01.07",
          "q": "eat → ___",
          "a": [
           "ate"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L16.X01.08",
          "q": "leave → ___",
          "a": [
           "left"
          ],
          "why": "دو صورت آخر یکی"
         },
         {
          "id": "G.L16.X01.09",
          "q": "meet → ___",
          "a": [
           "met"
          ],
          "why": "دو صورت آخر یکی"
         },
         {
          "id": "G.L16.X01.10",
          "q": "begin → ___",
          "a": [
           "began"
          ],
          "why": "هر سه متفاوت"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L16.X02",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L16.X02.01",
          "q": "I ___ (go) to the cinema last night.",
          "a": [
           "went"
          ],
          "why": "جملهٔ مثبت ← صورت گذشته"
         },
         {
          "id": "G.L16.X02.02",
          "q": "She ___ (not / see) the film.",
          "a": [
           "didn't see"
          ],
          "why": "didn't + شکل ساده"
         },
         {
          "id": "G.L16.X02.03",
          "q": "___ you ___ (have) breakfast this morning?",
          "a": [
           "Did / have"
          ],
          "why": "Did + فاعل + شکل ساده"
         },
         {
          "id": "G.L16.X02.04",
          "q": "They ___ (buy) a new car last month.",
          "a": [
           "bought"
          ],
          "why": "مثبت ← صورت گذشته"
         },
         {
          "id": "G.L16.X02.05",
          "q": "He ___ (not / come) to school yesterday.",
          "a": [
           "didn't come"
          ],
          "why": "didn't + شکل ساده"
         },
         {
          "id": "G.L16.X02.06",
          "q": "What time ___ the class ___ (begin)?",
          "a": [
           "did / begin"
          ],
          "why": "سؤال Wh- با did"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L16.X03",
        "type": "B.controlled",
        "title": {
         "fa": "منفی و پرسشی کن",
         "en": "Make It Negative and a Question"
        },
        "items": [
         {
          "id": "G.L16.X03.01",
          "q": "*He went to Tehran.*",
          "a": [
           "*He didn't go to Tehran. / Did he go to Tehran?*"
          ],
          "why": "did نشانهٔ گذشته را می‌گیرد"
         },
         {
          "id": "G.L16.X03.02",
          "q": "*They saw the match.*",
          "a": [
           "*They didn't see the match. / Did they see the match?*"
          ],
          "why": "فعل به شکل ساده برمی‌گردد"
         },
         {
          "id": "G.L16.X03.03",
          "q": "*She wrote a letter.*",
          "a": [
           "*She didn't write a letter. / Did she write a letter?*"
          ],
          "why": "همان الگو در منفی و پرسشی"
         },
         {
          "id": "G.L16.X03.04",
          "q": "*I took the bus.*",
          "a": [
           "*I didn't take the bus. / Did you take the bus?*"
          ],
          "why": "در سؤال، فاعل به you تغییر می‌کند"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L16.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L16.X04.01",
          "q": "من به مدرسه نرفتم.",
          "pit": [
           "G-42"
          ],
          "a": [
           "*I didn't go to school.*"
          ],
          "why": "`G-42` بعد از didn't شکل ساده"
         },
         {
          "id": "G.L16.X04.02",
          "q": "او را دیدی؟",
          "pit": [
           "G-43"
          ],
          "a": [
           "*Did you see him?*"
          ],
          "why": "`G-43` بعد از Did شکل ساده",
          "accept": [
           "*Did you see her?*"
          ]
         },
         {
          "id": "G.L16.X04.03",
          "q": "من دیروز به مدرسه رفتم.",
          "pit": [
           "G-44"
          ],
          "a": [
           "*I went to school yesterday.*"
          ],
          "why": "`G-44` go بی‌قاعده است، نه goed"
         },
         {
          "id": "G.L16.X04.04",
          "q": "آن‌ها دیشب یک فیلم دیدند.",
          "a": [
           "*They saw a film last night.*"
          ],
          "why": "`G-44` مثبت ← صورت گذشته",
          "pit": [
           "G-44"
          ]
         },
         {
          "id": "G.L16.X04.05",
          "q": "کی به خانه آمدی؟ *(سؤال Wh-)*",
          "a": [
           "*When did you come home?*"
          ],
          "why": "`G-43` سؤال Wh- با did",
          "pit": [
           "G-43"
          ]
         },
         {
          "id": "G.L16.X04.06",
          "q": "چه کسی به تو زنگ زد؟ *(سؤال از فاعل)*",
          "a": [
           "*Who called you?*"
          ],
          "why": "سؤال از فاعل ← بدون did"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L16.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "یک ماجرای کوتاه از دوران کودکی‌ات را در ده جمله تعریف کن. دست‌کم پنج فعل بی‌قاعده در آن باشد."
         }
        ],
        "items": [],
        "sample": [
         "*When I was six, we went to Kish.*",
         "*We took a plane for the first time.*",
         "*I saw the sea and I was very happy.*",
         "*My father bought me a small boat.*",
         "*We ate fish every night.*",
         "*One day I lost my hat in the water.*",
         "*My brother found it.*",
         "*We came back after a week.*",
         "*I didn't want to leave.*",
         "*I never forgot that trip.*"
        ],
        "sampleWhy": [
         "*went* بی‌قاعده؛ *when* + گذشته",
         "take → took",
         "see → saw",
         "buy → bought",
         "eat → ate",
         "lose → lost",
         "find → found",
         "come → came",
         "بعد از didn't شکل ساده",
         "never با گذشتهٔ ساده"
        ],
        "sampleNote": "دست‌کم پنج فعل بی‌قاعده"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**بهترین روز سال گذشته‌ات را تعریف کن.** دوازده جمله، به ترتیب زمانی، با دست‌کم یک جملهٔ منفی و یک سؤال از خواننده در پایان."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.forget",
         "en": "forget",
         "fa": "فراموش کردن",
         "pos": "v",
         "theme": "TH.school",
         "form": "forgot"
        },
        {
         "id": "V.lose",
         "en": "lose",
         "fa": "گم کردن، باختن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "lost"
        },
        {
         "id": "V.win",
         "en": "win",
         "fa": "بردن",
         "pos": "v",
         "theme": "TH.free",
         "form": "won"
        },
        {
         "id": "V.break",
         "en": "break",
         "fa": "شکستن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "broke"
        },
        {
         "id": "V.catch",
         "en": "catch",
         "fa": "گرفتن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "caught"
        },
        {
         "id": "V.bring",
         "en": "bring",
         "fa": "آوردن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "brought"
        },
        {
         "id": "V.feel",
         "en": "feel",
         "fa": "حس کردن",
         "pos": "v",
         "theme": "TH.feelings",
         "form": "felt"
        },
        {
         "id": "V.hear",
         "en": "hear",
         "fa": "شنیدن",
         "pos": "v",
         "theme": "TH.communication",
         "form": "heard"
        },
        {
         "id": "V.choose",
         "en": "choose",
         "fa": "انتخاب کردن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "chose"
        },
        {
         "ref": "V.build",
         "form": "built"
        },
        {
         "id": "V.send",
         "en": "send",
         "fa": "فرستادن",
         "pos": "v",
         "theme": "TH.communication",
         "form": "sent"
        },
        {
         "id": "V.spend",
         "en": "spend",
         "fa": "خرج کردن، گذراندن",
         "pos": "v",
         "theme": "TH.money",
         "form": "spent"
        }
       ],
       "cols": [
        "Word",
        "گذشته",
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
        "pattern": "AI-6",
        "en": [
         "Quiz me on 20 irregular verbs, past simple only.",
         "Rules: give me the base form, I write the past form. One verb at a time.",
         "After each answer, say only correct or incorrect and show the right form.",
         "At the end, list the verbs I got wrong so I can review them.",
         "Use only the most common irregular verbs at A2 level."
        ],
        "what": "آزمون سریع فعل‌های بی‌قاعده است — همان چیزی که فقط با تکرار جا می‌افتد.",
        "give": "برای هر فعلی که مدل می‌دهد، صورت گذشته‌اش را بنویس.",
        "output": "بیست فعل، هر کدام با «درست» یا «غلط»، و در پایان فهرست فعل‌هایی که باید مرور کنی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "گذشتهٔ پانزده فعل بی‌قاعده را بدون نگاه‌کردن بگویی.",
        "یک جملهٔ گذشته را منفی و پرسشی کنی.",
        "بگویی چرا *I didn't went* غلط است.",
        "پنج سؤال Wh- در زمان گذشته بسازی.",
        "یک ماجرای کوتاه در هشت جملهٔ گذشته تعریف کنی."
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
   "id": "G.L17",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** با گذشتهٔ ساده می‌توانستی بگویی چه اتفاقی افتاد. اما نمی‌توانستی **صحنه** بسازی: اینکه وقتی آن اتفاق افتاد، چه چیزی در جریان بود. این تفاوت بین گزارش‌کردن و **تعریف‌کردن** است."
      },
      {
       "p": "**چرا حالا؟** چون این ساختار ترکیب دو چیزی است که هر دو را داری: *be* در گذشته از [[lesson:G.L15]]، و شکل *-ing* از [[lesson:G.L12]]. و چون اینجا اولین بار دو بند را با *when* و *while* به هم وصل می‌کنی — پیش‌درآمد [[lesson:G.L20]]."
      },
      {
       "p": "**به کجا وصل است؟** به [[lessons:G.L12,G.L15,G.L16]]. مبنای [[lessons:G.L20,G.L25]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی صحنهٔ گذشته را توصیف کنی و بگویی وقتی اتفاقی افتاد، چه چیزی در جریان بود."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این را دقیقاً دارد: «داشتم می‌خواندم که تلفن زنگ زد.» ساختار «داشتم می‌…» همان گذشتهٔ استمراری است و کارش هم همان است."
      },
      {
       "p": "پس مفهوم آشناست. تفاوت در **نقطهٔ اتصال** است. فارسی از «که» استفاده می‌کند و انگلیسی از دو کلمهٔ متفاوت — *when* و *while* — که بین‌شان تقسیم کار وجود دارد. و مهم‌تر، انگلیسی یک قاعدهٔ **نشانه‌گذاری** به این اتصال اضافه می‌کند که فارسی ندارد."
      }
     ],
     "contrast": [
      "CT.same"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **was reading** when the phone **rang**.*",
        "***While** I was reading, the phone rang.*",
        "*I was reading **while** my brother was watching TV.*"
       ]
      },
      {
       "p": "سؤال: کدام فعل عمل کوتاه است و کدام صحنهٔ در جریان؟ و چرا در جملهٔ دوم ویرگول هست و در جملهٔ اول نیست؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "ساختار",
        "en": "The Pattern"
       },
       "lvl": 4
      },
      {
       "quote": [
        "**Subject + was/were + verb-ing**"
       ]
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "*I was reading. · They were playing.*"
         ],
         [
          "منفی",
          "*I wasn't reading. · They weren't playing.*"
         ],
         [
          "پرسشی",
          "*Was he reading? · Were they playing?*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "دو زمان، دو نقش",
        "en": "Two Tenses, Two Jobs"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "زمان",
         "نقش در ماجرا",
         "نمونه"
        ],
        "rows": [
         [
          "گذشتهٔ استمراری",
          "صحنهٔ در جریان، پس‌زمینه",
          "*I **was walking** home…*"
         ],
         [
          "گذشتهٔ ساده",
          "اتفاق کوتاه، رویداد",
          "*…when I **saw** Ali.*"
         ]
        ]
       }
      },
      {
       "p": "عمل بلندتر قطع می‌شود؛ عمل کوتاه‌تر آن را قطع می‌کند."
      },
      {
       "h": {
        "fa": "*when* یا *while*؟",
        "en": "*when* or *while*?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کلمه",
         "معمولاً با",
         "نمونه"
        ],
        "rows": [
         [
          "*when*",
          "گذشتهٔ ساده — لحظهٔ کوتاه",
          "*…when the phone rang.*"
         ],
         [
          "*while*",
          "گذشتهٔ استمراری — بازهٔ در جریان",
          "*While I was reading…*"
         ]
        ]
       }
      },
      {
       "p": "و وقتی دو کار **هم‌زمان** در جریان‌اند، هر دو استمراری می‌شوند و *while* می‌آید:"
      },
      {
       "quote": [
        "*I was cooking **while** he was studying.*"
       ]
      },
      {
       "h": {
        "fa": "ویرگول",
        "en": "The Comma Rule"
       },
       "lvl": 4
      },
      {
       "p": "اینجا اولین قاعدهٔ ویرگولِ بند را یاد می‌گیری، و ساده است:"
      },
      {
       "table": {
        "head": [
         "ترتیب",
         "ویرگول"
        ],
        "rows": [
         [
          "بند وابسته **اول** بیاید",
          "✓ لازم است"
         ],
         [
          "بند وابسته **آخر** بیاید",
          "✗ لازم نیست"
         ]
        ]
       }
      },
      {
       "quote": [
        "***While I was reading**, the phone rang.* — ویرگول",
        "*The phone rang **while I was reading**.* — بدون ویرگول"
       ]
      },
      {
       "p": "منطقش این است: وقتی بند وابسته اول می‌آید، خواننده هنوز نمی‌داند جملهٔ اصلی کجا شروع می‌شود. ویرگول این مرز را نشان می‌دهد."
      },
      {
       "p": "همین قاعده در [[lesson:G.L25]] برای همهٔ حروف ربط وابسته‌ساز تکرار می‌شود. اینجا فقط با *when* و *while* تمرینش می‌کنی."
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "کدام زمان؟",
     "content": [
      {
       "table": {
        "head": [
         "موقعیت",
         "زمان",
         "نمونه"
        ],
        "rows": [
         [
          "اتفاق کامل و تمام‌شده",
          "گذشتهٔ ساده",
          "*I read a book yesterday.*"
         ],
         [
          "صحنه در یک لحظهٔ مشخص",
          "گذشتهٔ استمراری",
          "*At eight I was reading.*"
         ],
         [
          "دو اتفاق پشت سر هم",
          "هر دو ساده",
          "*I got up and had breakfast.*"
         ],
         [
          "یکی در جریان، یکی قطع‌کننده",
          "استمراری + ساده",
          "*I was sleeping when you called.*"
         ],
         [
          "دو کار هم‌زمان",
          "هر دو استمراری",
          "*She was cooking while I was cleaning.*"
         ]
        ]
       }
      },
      {
       "p": "و مثل [[lesson:G.L12]]، فعل‌های حالتی اینجا هم استمراری نمی‌شوند: *I was knowing him* غلط است."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-45",
         "wrong": "*When I was reading, the phone was ringing.*",
         "right": "*…the phone **rang**.*",
         "why": "اتفاق کوتاه باید ساده باشد",
         "source": "SRC.developmental",
         "short": "استمراری برای اتفاق کوتاه"
        },
        {
         "id": "G-46",
         "wrong": "*The phone rang, while I was reading.*",
         "right": "*The phone rang **while** I was reading.*",
         "why": "ویرگول اضافه",
         "source": "SRC.developmental",
         "short": "ویرگول اضافه قبل از *while* پایانی"
        }
       ]
      },
      {
       "p": "`G-46` را جدی بگیر. در فارسی عادت داری قبل از «که» ویرگول بگذاری یا نگذاری، و هیچ قاعدهٔ سختی وجود ندارد. در انگلیسی این قاعده هست و در نوشتار رسمی رعایت‌نکردنش دیده می‌شود."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**خط و نقطه.**"
      },
      {
       "p": "گذشتهٔ استمراری یک **خط** است: چیزی که ادامه داشت. گذشتهٔ ساده یک **نقطه** روی آن خط است: چیزی که در یک لحظه اتفاق افتاد."
      },
      {
       "quote": [
        "ــــــــــ●ــــــــــ",
        "*I was reading* · *the phone rang*"
       ]
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*was* و *were* در وسط جمله بی‌تکیه‌اند و بسیار کوتاه ادا می‌شوند — همان کاهشِ صدادار که در [[lesson:G.L09]] دیدی. جملهٔ *I was reading* عملاً سه هجای سریع است."
      },
      {
       "p": "اما در پاسخ کوتاه، هر دو تکیه می‌گیرند و کاملاً واضح شنیده می‌شوند: *Yes, I **WAS**.*"
      },
      {
       "p": "این الگو در کل انگلیسی تکرار می‌شود: **فعل کمکی در وسط جمله محو می‌شود و در انتهای جمله برجسته.**"
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L17.X01",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L17.X01.01",
          "q": "I ___ (watch) TV when you called.",
          "a": [
           "was watching"
          ],
          "why": "صحنهٔ در جریان، قطع‌شده با called"
         },
         {
          "id": "G.L17.X01.02",
          "q": "While she ___ (cook), the children were playing.",
          "a": [
           "was cooking"
          ],
          "why": "بعد از While ← استمراری"
         },
         {
          "id": "G.L17.X01.03",
          "q": "They ___ (walk) home when it started to rain.",
          "a": [
           "were walking"
          ],
          "why": "عمل بلند، قطع‌شده با started"
         },
         {
          "id": "G.L17.X01.04",
          "q": "What ___ you ___ (do) at eight o'clock last night?",
          "a": [
           "were / doing"
          ],
          "why": "پرسش از صحنه در ساعت مشخص"
         },
         {
          "id": "G.L17.X01.05",
          "q": "He ___ (not / listen) when the teacher explained.",
          "a": [
           "wasn't listening"
          ],
          "why": "منفی استمراری"
         },
         {
          "id": "G.L17.X01.06",
          "q": "While I was studying, my brother ___ (play) football.",
          "a": [
           "was playing"
          ],
          "why": "دو کار هم‌زمان با while"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L17.X02",
        "type": "B.recognize",
        "title": {
         "fa": "با *when* یا *while* وصل کن",
         "en": "Join with When or While"
        },
        "items": [
         {
          "id": "G.L17.X02.01",
          "q": "I was sleeping. / The phone rang.",
          "a": [
           "*I was sleeping when the phone rang.*"
          ],
          "why": "عمل بلند + when + عمل کوتاه"
         },
         {
          "id": "G.L17.X02.02",
          "q": "She was cooking. / I was cleaning the house.",
          "a": [
           "*She was cooking while I was cleaning the house.*"
          ],
          "why": "دو کار هم‌زمان ← هر دو استمراری"
         },
         {
          "id": "G.L17.X02.03",
          "q": "We were walking in the park. / We saw Ali.",
          "a": [
           "*We were walking in the park when we saw Ali.*"
          ],
          "why": "when برای اتفاق کوتاه"
         },
         {
          "id": "G.L17.X02.04",
          "q": "He was reading. / His mother came in.",
          "a": [
           "*He was reading when his mother came in.*"
          ],
          "why": "بند وابسته در آخر ← بدون ویرگول"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L17.X03",
        "type": "B.recognize",
        "title": {
         "fa": "ویرگول لازم است یا نه؟",
         "en": "Comma or No Comma?"
        },
        "items": [
         {
          "id": "G.L17.X03.01",
          "q": "*While I was reading the phone rang.*",
          "a": [
           "لازم است: *While I was reading, the phone rang.*"
          ],
          "why": "بند وابسته اول آمده"
         },
         {
          "id": "G.L17.X03.02",
          "q": "*The phone rang while I was reading.*",
          "a": [
           "لازم نیست"
          ],
          "why": "بند وابسته آخر آمده"
         },
         {
          "id": "G.L17.X03.03",
          "q": "*When she arrived we were having dinner.*",
          "a": [
           "لازم است: *When she arrived, we were having dinner.*"
          ],
          "why": "بند وابسته اول آمده"
         },
         {
          "id": "G.L17.X03.04",
          "q": "*We were having dinner when she arrived.*",
          "a": [
           "لازم نیست"
          ],
          "why": "بند وابسته آخر آمده"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L17.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L17.X04.01",
          "q": "داشتم کتاب می‌خواندم که تلفن زنگ زد.",
          "pit": [
           "G-45"
          ],
          "a": [
           "*I was reading a book when the phone rang.*"
          ],
          "why": "`G-45` زنگ زدن کوتاه است ← ساده"
         },
         {
          "id": "G.L17.X04.02",
          "q": "وقتی داشتم می‌خواندم، برادرم تلویزیون تماشا می‌کرد.",
          "a": [
           "*While I was reading, my brother was watching TV.*"
          ],
          "why": "دو کار هم‌زمان، بند اول ← ویرگول"
         },
         {
          "id": "G.L17.X04.03",
          "q": "تلفن زنگ زد وقتی داشتم می‌خواندم.",
          "pit": [
           "G-46"
          ],
          "a": [
           "*The phone rang while I was reading.*"
          ],
          "why": "`G-46` بند وابسته آخر ← بدون ویرگول"
         },
         {
          "id": "G.L17.X04.04",
          "q": "ساعت هشت دیشب چه کار می‌کردی؟",
          "a": [
           "*What were you doing at eight o'clock last night?*"
          ],
          "why": "پرسش از صحنه"
         },
         {
          "id": "G.L17.X04.05",
          "q": "وقتی رسیدیم، باران می‌بارید.",
          "a": [
           "*When we arrived, it was raining.*"
          ],
          "why": "`G-45` صحنه با استمراری، اتفاق با ساده",
          "pit": [
           "G-45"
          ]
         },
         {
          "id": "G.L17.X04.06",
          "q": "او گوش نمی‌داد.",
          "a": [
           "*He wasn't listening.*"
          ],
          "why": "منفی استمراری",
          "accept": [
           "*She wasn't listening.*"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L17.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "یک اتفاق غیرمنتظره را در هشت جمله تعریف کن: چهار جمله برای توصیف صحنه (استمراری) و چهار جمله برای اتفاق‌ها (ساده)."
         }
        ],
        "items": [],
        "sample": [
         "*It was Friday afternoon.*",
         "*I was walking home from school.*",
         "*The sun was shining and the street was quiet.*",
         "*I was listening to music.*",
         "*Suddenly a cat ran in front of me.*",
         "*I stopped and looked at it.*",
         "*It jumped on the wall and disappeared.*",
         "*I laughed and walked home.*"
        ],
        "sampleWhy": [
         "صحنه‌سازی با *was*",
         "گذشتهٔ استمراری برای پس‌زمینه",
         "دو کار هم‌زمان با and",
         "صحنهٔ در جریان",
         "اتفاق کوتاه ← گذشتهٔ ساده",
         "دو اتفاق پشت سر هم ← هر دو ساده",
         "اتفاق‌های کوتاه",
         "پایان ماجرا با گذشتهٔ ساده"
        ],
        "sampleNote": "چهار جملهٔ صحنه، چهار جملهٔ اتفاق"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک خاطرهٔ کوتاه بنویس.** ده تا دوازده جمله. با توصیف صحنه شروع کن (کجا بودی، چه کار می‌کردی، هوا چطور بود) و بعد بگو چه اتفاقی افتاد. دست‌کم سه جمله با *when* یا *while* داشته باشد."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.suddenly",
         "en": "suddenly",
         "fa": "ناگهان",
         "pos": "adv",
         "theme": "TH.time",
         "note": "معمولاً اول جمله"
        },
        {
         "id": "V.at-that-moment",
         "en": "at that moment",
         "fa": "در آن لحظه",
         "pos": "phr",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.ring",
         "en": "ring",
         "fa": "زنگ زدن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "گذشته: *rang*"
        },
        {
         "id": "V.explain",
         "en": "explain",
         "fa": "توضیح دادن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "*explained*"
        },
        {
         "id": "V.notice",
         "en": "notice",
         "fa": "متوجه شدن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*noticed*"
        },
        {
         "ref": "V.happen"
        },
        {
         "ref": "V.wait-for",
         "note": "*waiting for the bus*"
        },
        {
         "id": "V.look-for",
         "en": "look for",
         "fa": "دنبال گشتن",
         "pos": "phr",
         "theme": "TH.actions",
         "note": "*looking for my keys*"
        },
        {
         "id": "V.cross",
         "en": "cross",
         "fa": "رد شدن از",
         "pos": "v",
         "theme": "TH.city",
         "note": "*crossing the street*"
        },
        {
         "ref": "V.shout",
         "note": "*shouted*"
        },
        {
         "id": "V.fall",
         "en": "fall",
         "fa": "افتادن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "گذشته: *fell*"
        },
        {
         "id": "V.laugh",
         "en": "laugh",
         "fa": "خندیدن",
         "pos": "v",
         "theme": "TH.feelings",
         "note": "*laughed*"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-3",
        "en": [
         "I'll send you 6 Persian sentences with \"داشتم می‌…\" and \"وقتی\" and my English translation of each.",
         "For each: show my English, then the natural English, then explain the difference in Persian in one line.",
         "Focus only on: past simple vs past continuous, when vs while, and comma placement.",
         "Don't translate anything before I try."
        ],
        "what": "ترجمهٔ جمله‌های «داشتم می‌…» و «وقتی» را بررسی می‌کند — جایی که فارسی و انگلیسی شبیه‌اند ولی ویرگول و *when/while* فرق دارند.",
        "give": "شش جملهٔ فارسی با «داشتم می‌…» و «وقتی» بنویس، خودت ترجمه کن، و هر دو را بفرست.",
        "output": "برای هر جمله: ترجمهٔ تو، انگلیسی طبیعی، و یک سطر توضیح به فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "گذشتهٔ استمراری را برای پنج فاعل مختلف بسازی.",
        "تفاوت *when* و *while* را با دو جمله نشان دهی.",
        "بگویی کجا ویرگول لازم است و کجا نه.",
        "یک صحنهٔ گذشته را در پنج جمله توصیف کنی.",
        "بگویی چرا در «تلفن زنگ زد» نباید استمراری به کار ببری."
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
   "id": "G.L18",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** حال و گذشته را داری. با این درس، زمان کامل می‌شود و می‌توانی دربارهٔ برنامه‌ها، پیش‌بینی‌ها و تصمیم‌هایت حرف بزنی."
      },
      {
       "p": "**چرا حالا؟** چون آینده در انگلیسی از دو ساختار موجود ساخته می‌شود: یک فعل وجهی مثل [[lesson:G.L14]]، و یک ساختار استمراری‌شکل مثل [[lesson:G.L12]]. اگر آن دو را نداشتی، این درس نصفه می‌ماند."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L12]] (*be* کمکی) و [[lesson:G.L14]] (افعال وجهی). مبنای [[lesson:G.L25]] است، جایی که شرطی نوع اول ساخته می‌شود."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی از برنامه‌هایت بگویی، پیش‌بینی کنی، تصمیم لحظه‌ای بگیری و قول بدهی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی برای آینده معمولاً از **حال** استفاده می‌کند. فعل «می‌رم» حال است و فقط «فردا» می‌گوید که آینده است:"
      },
      {
       "example": {
        "faSpoken": "فردا می‌رم مشهد.",
        "fa": "فردا به مشهد خواهم رفت.",
        "en": "I'm going to Mashhad tomorrow."
       }
      },
      {
       "p": "جالب اینکه صورت رسمی «خواهم رفت» به *will go* نزدیک‌تر است؛ ولی ذهنت با محاوره فکر می‌کند و همان حال را به انگلیسی می‌برد: *Tomorrow I go*."
      },
      {
       "p": "انگلیسی دو ساختار مجزا دارد و **انتخاب بین آن‌ها معنا دارد**. این باز از نوع **یک به چند** است: یک صورت فارسی، دو صورت انگلیسی با دو کاربرد متفاوت."
      }
     ],
     "contrast": [
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*— The phone is ringing. — OK, **I'll get** it.*",
        "*I'**m going to** study medicine. I decided last year.*",
        "*Look at those clouds! It'**s going to** rain.*",
        "*I think she'**ll** like this present.*"
       ]
      },
      {
       "p": "سؤال: در کدام جمله تصمیم همین لحظه گرفته شد و در کدام از قبل؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "ساختار",
        "en": "The Patterns"
       },
       "lvl": 4
      },
      {
       "p": "**will**"
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "*I will go. → I'll go.*"
         ],
         [
          "منفی",
          "*I will not go. → I won't go.*"
         ],
         [
          "پرسشی",
          "*Will you go?*"
         ]
        ]
       }
      },
      {
       "p": "*will* یک فعل وجهی است، پس همان **سه «نه»** [[lesson:G.L14]] درباره‌اش صدق می‌کند: نه *-s*، نه *to*، نه *do*."
      },
      {
       "p": "**be going to**"
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "*I am going to travel. → I'm going to travel.*"
         ],
         [
          "منفی",
          "*I'm not going to travel.*"
         ],
         [
          "پرسشی",
          "*Are you going to travel?*"
         ]
        ]
       }
      },
      {
       "p": "اینجا *be* دوباره فعل کمکی است، دقیقاً مثل [[lesson:G.L12]]."
      },
      {
       "h": {
        "fa": "کِی کدام؟",
        "en": "Which One, When?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "موقعیت",
         "کدام",
         "نمونه"
        ],
        "rows": [
         [
          "تصمیم همین لحظه",
          "*will*",
          "*— It's cold. — I'**ll** close the window.*"
         ],
         [
          "قول و وعده",
          "*will*",
          "*I'**ll** help you tomorrow.*"
         ],
         [
          "پیش‌بینی بر اساس نظر",
          "*will*",
          "*I think Iran **will** win.*"
         ],
         [
          "پیشنهاد",
          "*will* یا *shall*",
          "*I'**ll** carry that for you.*"
         ],
         [
          "نقشهٔ از پیش تعیین‌شده",
          "*going to*",
          "*I'**m going to** study medicine.*"
         ],
         [
          "پیش‌بینی بر اساس نشانهٔ موجود",
          "*going to*",
          "*Look at the sky — it'**s going to** rain.*"
         ]
        ]
       }
      },
      {
       "p": "**تست ساده:** آیا قبل از این لحظه تصمیم گرفته بودی؟ اگر بله، *going to*. اگر همین حالا تصمیم گرفتی، *will*."
      },
      {
       "h": {
        "fa": "نشانه‌های زمانی",
        "en": "Time Markers"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*tomorrow, next week, next year, tonight, soon, in two days, later*"
       ]
      },
      {
       "p": "توجه: *in two days* یعنی «دو روز دیگر»، در حالی که *two days ago* یعنی «دو روز پیش». همان الگو، دو جهت."
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "سه راه گفتن آینده",
     "content": [
      {
       "p": "در عمل، یک راه سوم هم وجود دارد که در انگلیسی روزمره بسیار رایج است:"
      },
      {
       "table": {
        "head": [
         "ساختار",
         "کاربرد",
         "نمونه"
        ],
        "rows": [
         [
          "*will*",
          "تصمیم لحظه‌ای، پیش‌بینی، قول",
          "*I'll call you.*"
         ],
         [
          "*be going to*",
          "نقشه و قصد",
          "*I'm going to call her tonight.*"
         ],
         [
          "**حال استمراری**",
          "قرار قطعی با زمان و مکان مشخص",
          "*I'**m meeting** Ali at five.*"
         ]
        ]
       }
      },
      {
       "p": "راه سوم دقیقاً همان ساختار [[lesson:G.L12]] است، فقط با یک نشانهٔ زمان آینده. وقتی می‌گویی *I'm meeting Ali at five*، یعنی قرار گذاشته‌ای و همه‌چیز مشخص است."
      },
      {
       "p": "در سطح A2 لازم نیست بین این سه وسواس داشته باشی. اگر تردید داری، *going to* برای برنامه و *will* برای بقیه، تقریباً همیشه قابل قبول است."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-47",
         "wrong": "*I will to go.*",
         "right": "*I **will go**.*",
         "why": "*will* فعل وجهی است",
         "source": "SRC.developmental",
         "short": "*to* بعد از *will* — *I will to go*"
        },
        {
         "id": "G-48",
         "wrong": "*He wills come.*",
         "right": "*He **will** come.*",
         "why": "افعال وجهی صرف نمی‌شوند",
         "source": "SRC.developmental",
         "short": "صرف *will* — *He wills*"
        },
        {
         "id": "G-49",
         "wrong": "*Tomorrow I go to Mashhad.*",
         "right": "*Tomorrow I'**m going to** Mashhad.*",
         "why": "انتقال عادت فارسی: حال برای آینده",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حال ساده برای آینده — *Tomorrow I go*"
        }
       ]
      },
      {
       "p": "`G-49` کاملاً قابل فهم است، چون در فارسی همین کار را می‌کنی. و جالب اینکه انگلیسی هم گاهی برای برنامه‌های ثابت از حال ساده استفاده می‌کند (*The train leaves at six*)، اما این فقط برای جدول زمانی و برنامهٔ رسمی است، نه برای کارهای شخصی."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`will` تصمیم همین‌الان، `going to` نقشهٔ از قبل.**"
      },
      {
       "p": "اگر جمله‌ات با «تازه تصمیم گرفتم» شروع می‌شود، *will*. اگر با «از قبل قرار بود»، *going to*."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*will* در گفتار طبیعی تقریباً همیشه کوتاه می‌شود و به فاعل می‌چسبد: *I'll, he'll, we'll, they'll*. صدایش آن‌قدر کوتاه است که ممکن است اصلاً نشنوی‌اش."
      },
      {
       "p": "و *going to* در گفتار محاوره‌ای به یک صورت ادغام‌شده تبدیل می‌شود که شبیه «گانا» شنیده می‌شود و گاهی *gonna* نوشته می‌شود. باید بشناسی‌اش، چون مدام می‌شنوی‌اش؛ اینکه کجا می‌شود نوشتش، در 💬 همین درس آمده."
      },
      {
       "p": "*won't* اما تکیه می‌گیرد، دقیقاً مثل *can't* در [[lesson:G.L14]]. باز همان الگو: **منفی برجسته می‌شود.**"
      }
     ]
    },
    {
     "block": "spoken",
     "content": [
      {
       "p": "در گفتار آمریکایی، *going to* اغلب *gonna* شنیده می‌شود. این صورتِ محاوره است و باید بشناسی‌اش؛ ولی جای نوشتنش محدود است."
      },
      {
       "table": {
        "head": [
         "بشناس",
         "کِی خودت بگو"
        ],
        "rows": [
         [
          "*I'm gonna call you.* (محاوره)",
          "در گفتار دوستانه، اگر خواستی — شنیدنش مهم‌تر از گفتنش است"
         ],
         [
          "*I'm going to call you.*",
          "همیشه، و در هر نوشته‌ای"
         ]
        ]
       }
      },
      {
       "p": "*gonna* را هرگز در نوشتهٔ رسمی یا جواب تمرین ننویس."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L18.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*will* یا *be going to*",
         "en": "Will or Be Going To?"
        },
        "items": [
         {
          "id": "G.L18.X01.01",
          "q": "— I'm cold. — I ___ (close) the window.",
          "a": [
           "will close (*I'll close*)"
          ],
          "why": "تصمیم همین لحظه"
         },
         {
          "id": "G.L18.X01.02",
          "q": "She ___ (study) medicine. She decided last year.",
          "a": [
           "is going to study"
          ],
          "why": "نقشهٔ از پیش تعیین‌شده"
         },
         {
          "id": "G.L18.X01.03",
          "q": "Look at those clouds! It ___ (rain).",
          "a": [
           "is going to rain"
          ],
          "why": "پیش‌بینی با نشانهٔ موجود"
         },
         {
          "id": "G.L18.X01.04",
          "q": "I think Iran ___ (win) the match.",
          "a": [
           "will win"
          ],
          "why": "پیش‌بینی بر اساس نظر"
         },
         {
          "id": "G.L18.X01.05",
          "q": "We ___ (visit) my grandmother next Friday. We planned it last week.",
          "a": [
           "are going to visit"
          ],
          "why": "برنامه‌ریزی‌شده از قبل"
         },
         {
          "id": "G.L18.X01.06",
          "q": "— The phone is ringing. — Don't worry, I ___ (answer) it.",
          "a": [
           "will answer (*I'll answer*)"
          ],
          "why": "تصمیم لحظه‌ای"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L18.X02",
        "type": "B.controlled",
        "title": {
         "fa": "منفی و پرسشی کن",
         "en": "Make It Negative and a Question"
        },
        "items": [
         {
          "id": "G.L18.X02.01",
          "q": "*He will come tomorrow.*",
          "a": [
           "*He won't come tomorrow. / Will he come tomorrow?*"
          ],
          "why": "will not ← won't، و وارونگی"
         },
         {
          "id": "G.L18.X02.02",
          "q": "*They are going to buy a car.*",
          "a": [
           "*They aren't going to buy a car. / Are they going to buy a car?*"
          ],
          "why": "be کمکی است ← not بعد از آن"
         },
         {
          "id": "G.L18.X02.03",
          "q": "*She will help us.*",
          "a": [
           "*She won't help us. / Will she help us?*"
          ],
          "why": "will فعل وجهی است، بدون do"
         },
         {
          "id": "G.L18.X02.04",
          "q": "*I am going to travel next month.*",
          "a": [
           "*I'm not going to travel next month. / Are you going to travel next month?*"
          ],
          "why": "I'm not، و Are در سؤال"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L18.X03",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L18.X03.01",
          "q": "*I will to call you.*",
          "a": [
           "*I will call you.*"
          ],
          "why": "`G-47` بعد از will بدون to"
         },
         {
          "id": "G.L18.X03.02",
          "q": "*He wills be here soon.*",
          "a": [
           "*He will be here soon.*"
          ],
          "why": "`G-48` will صرف نمی‌شود"
         },
         {
          "id": "G.L18.X03.03",
          "q": "*Do you will come?*",
          "a": [
           "*Will you come?*"
          ],
          "why": "بدون do، فقط وارونگی"
         },
         {
          "id": "G.L18.X03.04",
          "q": "*She is going travel next week.*",
          "a": [
           "*She is going to travel next week.*"
          ],
          "why": "going to کامل نوشته می‌شود"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L18.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L18.X04.01",
          "q": "من به تو زنگ خواهم زد.",
          "pit": [
           "G-47"
          ],
          "a": [
           "*I will call you.*"
          ],
          "why": "`G-47` بدون to"
         },
         {
          "id": "G.L18.X04.02",
          "q": "او فردا می‌آید.",
          "pit": [
           "G-48"
          ],
          "a": [
           "*He will come tomorrow.*"
          ],
          "why": "`G-48` بدون s",
          "accept": [
           "*She will come tomorrow.*",
           "*He is going to come tomorrow.*",
           "*She is going to come tomorrow.*"
          ]
         },
         {
          "id": "G.L18.X04.03",
          "q": "فردا به مشهد می‌روم.",
          "pit": [
           "G-49"
          ],
          "a": [
           "*Tomorrow I'm going to Mashhad.*"
          ],
          "why": "`G-49` حال ساده برای آینده کافی نیست",
          "accept": [
           "*I'm going to go to Mashhad tomorrow.*"
          ]
         },
         {
          "id": "G.L18.X04.04",
          "q": "فکر می‌کنم باران می‌آید. *(پیش‌بینی)*",
          "a": [
           "*I think it will rain.*"
          ],
          "why": "`G-47` پیش‌بینی بر اساس نظر ← will",
          "pit": [
           "G-47"
          ]
         },
         {
          "id": "G.L18.X04.05",
          "q": "می‌خواهم پزشکی بخوانم. *(نقشه)*",
          "a": [
           "*I'm going to study medicine.*"
          ],
          "why": "`G-49` نقشهٔ از قبل ← going to",
          "pit": [
           "G-49"
          ]
         },
         {
          "id": "G.L18.X04.06",
          "q": "ما هفتهٔ آینده امتحان نداریم.",
          "a": [
           "*We don't have an exam next week.*"
          ],
          "why": "برنامهٔ ثابت ← حال ساده"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L18.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله دربارهٔ آینده‌ات بنویس: چهار تا برنامهٔ قطعی با *going to* و چهار تا پیش‌بینی یا قول با *will*."
         }
        ],
        "items": [],
        "sample": [
         "*I'm going to finish high school next year.*",
         "*I'm going to study computer science.*",
         "*We're going to visit my aunt in Shiraz.*",
         "*I'm going to start English classes in summer.*",
         "*I think I will find a good job.*",
         "*I will help my family.*",
         "*I promise I won't forget my friends.*",
         "*Maybe it will be difficult, but I will try.*"
        ],
        "sampleWhy": [
         "برنامهٔ قطعی ← *going to*",
         "going to برای نقشهٔ از پیش",
         "برنامهٔ خانوادگی",
         "برنامهٔ تعیین‌شده",
         "I think ← پیش‌بینی با will",
         "قول ← will",
         "منفی ← won't",
         "but دو بند مستقل را وصل می‌کند"
        ],
        "sampleNote": "چهار برنامهٔ قطعی، چهار پیش‌بینی یا قول"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**برنامهٔ تعطیلات آینده‌ات را بنویس.** ده جمله: کجا می‌روی، با چه کسی، چه کار می‌کنی، و چه چیزی فکر می‌کنی اتفاق بیفتد. دست‌کم چهار *going to* و سه *will* داشته باشد."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.tomorrow",
         "en": "tomorrow",
         "fa": "فردا",
         "pos": "adv",
         "theme": "TH.time",
         "note": "بدون حرف اضافه"
        },
        {
         "id": "V.next-week",
         "en": "next week",
         "fa": "هفتهٔ آینده",
         "pos": "phr",
         "theme": "TH.time",
         "note": "بدون *in*"
        },
        {
         "id": "V.soon",
         "en": "soon",
         "fa": "به‌زودی",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.later",
         "en": "later",
         "fa": "بعداً",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.plan",
         "en": "plan",
         "fa": "برنامه، برنامه‌ریزی کردن",
         "pos": "n",
         "theme": "TH.time",
         "note": "*plan to do*"
        },
        {
         "ref": "V.decide"
        },
        {
         "id": "V.promise",
         "en": "promise",
         "fa": "قول دادن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "*I promise I'll…*"
        },
        {
         "id": "V.hope",
         "en": "hope",
         "fa": "امیدوار بودن",
         "pos": "v",
         "theme": "TH.feelings",
         "note": "*I hope it won't rain.*"
        },
        {
         "id": "V.probably",
         "en": "probably",
         "fa": "احتمالاً",
         "pos": "adv",
         "theme": "TH.function",
         "note": "*I'll probably go.*"
        },
        {
         "id": "V.sure",
         "en": "sure",
         "fa": "مطمئن",
         "pos": "adj",
         "theme": "TH.feelings",
         "note": "*I'm sure he'll come.*"
        },
        {
         "id": "V.worry",
         "en": "worry",
         "fa": "نگران بودن",
         "pos": "v",
         "theme": "TH.feelings",
         "note": "*Don't worry.*"
        },
        {
         "id": "V.cloud",
         "en": "cloud",
         "fa": "ابر",
         "pos": "n",
         "theme": "TH.nature",
         "note": "*cloudy*"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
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
         "Let's do a role-play. We are two friends planning a trip for next month.",
         "Rules: one short turn at a time. Ask me about my plans and react to my answers.",
         "Use only future forms: will, be going to, and present continuous for arrangements.",
         "After 8 turns, tell me in Persian if I chose the right future form each time."
        ],
        "what": "یک برنامه‌ریزی سفر می‌سازد که در آن باید بین *will*, *be going to* و حال استمراری برای قرار انتخاب کنی.",
        "give": "دربارهٔ برنامه‌هایت برای سفر حرف بزن و به پیشنهادهای دوستت واکنش نشان بده.",
        "output": "هشت نوبت گفت‌وگو، و در پایان گزارش فارسی دربارهٔ انتخاب صورت آینده در هر جمله."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج جمله با *will* و پنج جمله با *going to* بسازی.",
        "تفاوت تصمیم لحظه‌ای و نقشهٔ از پیش را با دو جمله نشان دهی.",
        "بگویی چرا *I will to go* غلط است.",
        "سه نشانهٔ زمانی آینده نام ببری.",
        "بگویی *gonna* چیست و کجا نباید به کار برود."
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
   "id": "G.L19",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** صفت در [[lesson:G.L04]] به تو اجازه داد توصیف کنی. اما توصیف به‌تنهایی کافی نیست؛ بخش بزرگی از حرف‌زدن، **مقایسه** است: کدام بهتر، کدام ارزان‌تر، کدام بهترین."
      },
      {
       "p": "**چرا حالا؟** چون این درس هم صفت [[lesson:G.L04]] را کامل می‌کند و هم قید [[lesson:G.L13]] را. و حالا که زمان‌ها را ساخته‌ای، طبیعی است که به مصالح اولیه برگردیم و لایه‌ای رویشان بگذاریم."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L04]] (صفت) و [[lesson:G.L13]] (قید). و مبحث صفت همین‌جا کامل می‌شود."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دو چیز را مقایسه کنی، بهترین را انتخاب کنی، و بگویی چیزی به‌اندازهٔ چیز دیگری هست یا نه."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این را ساده و منظم انجام می‌دهد: **پسوند «ـتر» برای مقایسه‌ای و «ـترین» برای عالی** — «بزرگ‌تر»، «بزرگ‌ترین». و فارسی هم چند استثنای معروف دارد که درست مثل انگلیسی‌اند: «خوب ← **بهتر** ← **بهترین**»، همان *good → better → best*؛ و «زیاد ← بیشتر»، همان *much → more*. پس استثناهای انگلیسی برایت آشنا هستند — از نوع **همسان**."
      },
      {
       "p": "انگلیسی دو راه دارد و انتخاب بین آن‌ها به **تعداد هجاهای صفت** بستگی دارد — چیزی که در فارسی هیچ نقشی ندارد."
      },
      {
       "p": "و یک دام بسیار مشخص: فارسی می‌گوید «بزرگ‌تر **از**». حرف اضافهٔ «از» در ذهنت مستقیماً به *from* نگاشت می‌شود، در حالی که انگلیسی اینجا *than* می‌خواهد. این یکی از خالص‌ترین نمونه‌های انتقال منفی است."
      }
     ],
     "contrast": [
      "CT.same",
      "CT.absentFa",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*My brother is **taller than** me.*",
        "*This book is **more interesting than** that one.*",
        "*He is **the best** student in our class.*",
        "*She is **as tall as** her sister.*"
       ]
      },
      {
       "p": "سؤال: چرا *tall* پسوند گرفت ولی *interesting* کلمهٔ *more* را جلوی خودش آورد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "قاعدهٔ هجا",
        "en": "The Syllable Rule"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "تعداد هجا",
         "مقایسه‌ای",
         "عالی",
         "نمونه"
        ],
        "rows": [
         [
          "یک هجا",
          "*-er*",
          "*the -est*",
          "*tall → taller → the tallest*"
         ],
         [
          "دو هجا با پایان *-y*",
          "*-ier*",
          "*the -iest*",
          "*happy → happier → the happiest*"
         ],
         [
          "دو هجای دیگر",
          "*more*",
          "*the most*",
          "*modern → more modern → the most modern*"
         ],
         [
          "سه هجا و بیشتر",
          "*more*",
          "*the most*",
          "*interesting → more interesting → the most interesting*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "قواعد املایی",
        "en": "Spelling Rules"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "قاعده",
         "نمونه"
        ],
        "rows": [
         [
          "پایان *e*",
          "*nice → nicer → the nicest*"
         ],
         [
          "حرف بی‌صدا + *y*",
          "*easy → easier → the easiest*"
         ],
         [
          "تک‌هجایی با یک صدادار و یک بی‌صدا",
          "*big → bigger → the biggest*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "بی‌قاعده‌ها",
        "en": "Irregular Forms"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "صفت",
         "مقایسه‌ای",
         "عالی"
        ],
        "rows": [
         [
          "good / well",
          "better",
          "the best"
         ],
         [
          "bad / badly",
          "worse",
          "the worst"
         ],
         [
          "far",
          "farther / further",
          "the farthest / furthest"
         ],
         [
          "much / many",
          "more",
          "the most"
         ],
         [
          "little",
          "less",
          "the least"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*than* و *the*",
        "en": "Using *than* and *the*"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*He is taller **than** me.* — در مقایسه‌ای همیشه *than*",
        "***The** tallest boy in the class.* — در عالی همیشه *the*"
       ]
      },
      {
       "h": {
        "fa": "برابری",
        "en": "*as … as*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "برابر",
          "*She is **as tall as** her sister.*"
         ],
         [
          "نابرابر",
          "*This book isn't **as interesting as** that one.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "مقایسهٔ قیدها",
        "en": "Comparing Adverbs"
       },
       "lvl": 4
      },
      {
       "p": "قیدها هم مقایسه می‌شوند، با همان منطق:"
      },
      {
       "quote": [
        "*He runs **faster than** me.* · *She speaks English **more fluently than** I do.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*than* یا *from*؟",
     "content": [
      {
       "p": "این جدول کوچک، یکی از پرتکرارترین خطاهای فارسی‌زبان‌ها را حل می‌کند:"
      },
      {
       "table": {
        "head": [
         "فارسی",
         "انگلیسی"
        ],
        "rows": [
         [
          "بزرگ‌تر **از** من",
          "bigger **than** me"
         ],
         [
          "متفاوت **از** این",
          "different **from** this"
         ],
         [
          "**از** ایران",
          "**from** Iran"
         ]
        ]
       }
      },
      {
       "p": "**قاعدهٔ عملی:** بعد از هر صفت مقایسه‌ای، *than* می‌آید. *from* فقط برای مبدأ و تفاوت است."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L04]] گفتیم وقتی چند صفت پیاپی می‌آیند، «نظر پیش از واقعیت و اندازه پیش از رنگ» — و قول دادیم قاعدهٔ کامل را بعداً بگوییم. **حالا کاملش می‌کنیم.**"
      },
      {
       "p": "ترتیب صفت‌ها در انگلیسی هشت رده دارد:"
      },
      {
       "table": {
        "head": [
         "ترتیب",
         "رده",
         "نمونه"
        ],
        "rows": [
         [
          "1",
          "**O**pinion — نظر",
          "*nice, beautiful, terrible*"
         ],
         [
          "2",
          "**S**ize — اندازه",
          "*big, small, tall*"
         ],
         [
          "3",
          "**A**ge — سن",
          "*old, new, young*"
         ],
         [
          "4",
          "**S**hape — شکل",
          "*round, square*"
         ],
         [
          "5",
          "**C**olor — رنگ",
          "*red, blue*"
         ],
         [
          "6",
          "**O**rigin — منشأ",
          "*Iranian, French*"
         ],
         [
          "7",
          "**M**aterial — جنس",
          "*wooden, plastic*"
         ],
         [
          "8",
          "**P**urpose — کاربرد",
          "*running (shoes), writing (desk)*"
         ]
        ]
       }
      },
      {
       "quote": [
        "*a **nice big old round red Iranian wooden** table*"
       ]
      },
      {
       "p": "در عمل هیچ‌کس بیش از سه صفت پیاپی به کار نمی‌برد. اما وقتی دو یا سه تا می‌آیند، ترتیبشان همین است و جابه‌جایی‌اش فوراً غیرطبیعی به گوش می‌رسد."
      },
      {
       "p": "**یادیار: `OSASCOMP`** — حرف اول هر هشت رده."
      },
      {
       "p": "و یادت باشد از [[lesson:G.L04]]: صفت‌های هم‌رتبه ویرگول می‌خواهند (*kind, clever, and funny*)، ولی صفت‌های لایه‌ای نه (*a big old table*)."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-50",
         "wrong": "*He is taller from me.*",
         "right": "*…taller **than** me.*",
         "why": "نگاشت مستقیم «از» به *from*",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*from* به‌جای *than* — *taller from me*"
        },
        {
         "id": "G-51",
         "wrong": "*This is more bigger.*",
         "right": "*This is **bigger**.*",
         "why": "دو نشانهٔ مقایسه با هم",
         "source": "SRC.developmental",
         "short": "مقایسهٔ مضاعف — *more bigger*"
        },
        {
         "id": "G-52",
         "wrong": "*She is best student.*",
         "right": "*She is **the** best student.*",
         "why": "صفت عالی همیشه *the* می‌گیرد",
         "source": "SRC.transfer",
         "contrast": "CT.absentFa",
         "short": "صفت عالی بدون *the* — *She is best student*"
        }
       ]
      },
      {
       "p": "`G-51` خطای **بیش‌جبران** است: فراگیر می‌داند دو راه وجود دارد و برای اطمینان هر دو را می‌آورد. اما انگلیسی فقط یکی را می‌پذیرد."
      },
      {
       "p": "`G-52` یک بازگشت به [[lesson:G.L02]] است. آنجا گفتیم *the* یعنی «همان که هر دو می‌دانیم کدام است» — و صفت عالی ذاتاً یکتاست، پس همیشه *the* می‌خواهد."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**صفت کوتاه، پسوند کوتاه. صفت بلند، کلمهٔ جدا.**"
      },
      {
       "p": "اگر خودِ صفت کوتاه است (یک هجا)، دم کوتاهی به آن اضافه کن: *-er*. اگر بلند است، به آن دم اضافه نکن؛ *more* را جلویش بگذار."
      },
      {
       "p": "و برای ترتیب صفت‌ها: **`OSASCOMP`**."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "پایانه‌های *-er* و *-est* هیچ‌وقت تکیه نمی‌گیرند و جای تکیهٔ کلمه را هم عوض نمی‌کنند:"
      },
      {
       "quote": [
        "**BIG** → **BIG**-ger → the **BIG**-gest"
       ]
      },
      {
       "p": "اما در جملهٔ مقایسه‌ای، تکیهٔ اصلی معمولاً روی خودِ صفت می‌افتد، نه روی *than*:"
      },
      {
       "quote": [
        "*He is **TALL**-er than me.*"
       ]
      },
      {
       "p": "و *than* آن‌قدر بی‌تکیه است که در گفتار سریع تقریباً شبیه *then* شنیده می‌شود — که کلمهٔ کاملاً دیگری است. در نوشتار حواست باشد این دو را قاطی نکنی."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L19.X01",
        "type": "B.controlled",
        "title": {
         "fa": "مقایسه‌ای و عالی بساز",
         "en": "Make Comparatives and Superlatives"
        },
        "items": [
         {
          "id": "G.L19.X01.01",
          "q": "tall → ___ → ___",
          "a": [
           "taller / the tallest"
          ],
          "why": "یک هجا ← er"
         },
         {
          "id": "G.L19.X01.02",
          "q": "big → ___ → ___",
          "a": [
           "bigger / the biggest"
          ],
          "why": "تک‌هجایی ← g دو برابر"
         },
         {
          "id": "G.L19.X01.03",
          "q": "happy → ___ → ___",
          "a": [
           "happier / the happiest"
          ],
          "why": "دو هجا با y ← ier"
         },
         {
          "id": "G.L19.X01.04",
          "q": "beautiful → ___ → ___",
          "a": [
           "more beautiful / the most beautiful"
          ],
          "why": "سه هجا ← more"
         },
         {
          "id": "G.L19.X01.05",
          "q": "good → ___ → ___",
          "a": [
           "better / the best"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L19.X01.06",
          "q": "bad → ___ → ___",
          "a": [
           "worse / the worst"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L19.X01.07",
          "q": "easy → ___ → ___",
          "a": [
           "easier / the easiest"
          ],
          "why": "دو هجا با y ← ier"
         },
         {
          "id": "G.L19.X01.08",
          "q": "expensive → ___ → ___",
          "a": [
           "more expensive / the most expensive"
          ],
          "why": "سه هجا ← more"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L19.X02",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L19.X02.01",
          "q": "My brother is ___ (tall) than me.",
          "a": [
           "taller"
          ],
          "why": "مقایسهٔ دو نفر ← than"
         },
         {
          "id": "G.L19.X02.02",
          "q": "This is ___ (interesting) book in the library.",
          "a": [
           "the most interesting"
          ],
          "why": "عالی ← the most"
         },
         {
          "id": "G.L19.X02.03",
          "q": "Tehran is ___ (big) than Mashhad.",
          "a": [
           "bigger"
          ],
          "why": "مقایسهٔ دو شهر"
         },
         {
          "id": "G.L19.X02.04",
          "q": "She is ___ (good) student in our class.",
          "a": [
           "the best"
          ],
          "why": "عالی بی‌قاعده"
         },
         {
          "id": "G.L19.X02.05",
          "q": "Today is ___ (hot) than yesterday.",
          "a": [
           "hotter"
          ],
          "why": "تک‌هجایی ← t دو برابر"
         },
         {
          "id": "G.L19.X02.06",
          "q": "This exercise isn't ___ (difficult) as that one.",
          "a": [
           "as difficult"
          ],
          "why": "ساختار as … as"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L19.X03",
        "type": "B.controlled",
        "title": {
         "fa": "با *as … as* بازنویسی کن",
         "en": "Rewrite with As … As"
        },
        "items": [
         {
          "id": "G.L19.X03.01",
          "q": "*Ali is 15. Reza is 15.* (old)",
          "a": [
           "*Ali is as old as Reza.*"
          ],
          "why": "برابری ← as + صفت + as"
         },
         {
          "id": "G.L19.X03.02",
          "q": "*This book costs 20,000. That book costs 30,000.* (expensive — منفی)",
          "a": [
           "*This book isn't as expensive as that book.*"
          ],
          "why": "نابرابری ← منفی + as … as"
         },
         {
          "id": "G.L19.X03.03",
          "q": "*My bag is heavy. Your bag is heavy too.* (heavy)",
          "a": [
           "*My bag is as heavy as your bag.*"
          ],
          "why": "برابری در وزن"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L19.X04",
        "type": "B.controlled",
        "title": {
         "fa": "صفت‌ها را مرتب کن",
         "en": "Put the Adjectives in Order"
        },
        "items": [
         {
          "id": "G.L19.X04.01",
          "q": "table / wooden / old / a / big",
          "a": [
           "*a big old wooden table*"
          ],
          "why": "اندازه، سن، جنس"
         },
         {
          "id": "G.L19.X04.02",
          "q": "car / red / new / a / beautiful",
          "a": [
           "*a beautiful new red car*"
          ],
          "why": "نظر، سن، رنگ"
         },
         {
          "id": "G.L19.X04.03",
          "q": "shoes / running / black / new",
          "a": [
           "*new black running shoes*"
          ],
          "why": "سن، رنگ، کاربرد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L19.X05",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L19.X05.01",
          "q": "برادرم از من قدبلندتر است.",
          "pit": [
           "G-50"
          ],
          "a": [
           "*My brother is taller than me.*"
          ],
          "why": "`G-50` than، نه from"
         },
         {
          "id": "G.L19.X05.02",
          "q": "این کتاب جالب‌تر است.",
          "pit": [
           "G-51"
          ],
          "a": [
           "*This book is more interesting.*"
          ],
          "why": "`G-51` more تنها کافی است"
         },
         {
          "id": "G.L19.X05.03",
          "q": "او بهترین دانش‌آموز کلاس است.",
          "pit": [
           "G-52"
          ],
          "a": [
           "*He is the best student in the class.*"
          ],
          "why": "`G-52` صفت عالی همیشه the می‌گیرد",
          "accept": [
           "*She is the best student in the class.*"
          ]
         },
         {
          "id": "G.L19.X05.04",
          "q": "امروز از دیروز سردتر است.",
          "a": [
           "*Today is colder than yesterday.*"
          ],
          "why": "`G-50` تک‌هجایی ← er + than",
          "pit": [
           "G-50"
          ]
         },
         {
          "id": "G.L19.X05.05",
          "q": "این تمرین به سختیِ آن یکی نیست.",
          "a": [
           "*This exercise isn't as difficult as that one.*"
          ],
          "why": "ساختار منفی as … as"
         },
         {
          "id": "G.L19.X05.06",
          "q": "یک میز چوبی قدیمی بزرگ. *(ترتیب صفت)*",
          "a": [
           "*a big old wooden table*"
          ],
          "why": "ترتیب OSASCOMP"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L19.X06",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "سه جفت چیز را انتخاب کن و هرکدام را در سه جمله مقایسه کن: یکی با مقایسه‌ای، یکی با عالی، یکی با *as … as*."
         }
        ],
        "items": [],
        "sample": [
         "*Tehran is bigger than Mashhad.* / *Tehran is the biggest city in Iran.* / *Mashhad isn't as big as Tehran.*",
         "*My bike is more expensive than my brother's.* / *It's the most expensive thing I have.* / *It isn't as expensive as a car.*",
         "*Winter is colder than fall.* / *Winter is the coldest season.* / *Fall isn't as cold as winter.*"
        ],
        "sampleWhy": [
         "تک‌هجایی ← er + than، و the biggest برای عالی",
         "سه هجا ← more/the most، و منفی as … as",
         "تک‌هجایی، و the coldest با the"
        ],
        "sampleNote": "هر جفت در سه صورت: مقایسه‌ای، عالی، برابری"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**سه شهر ایران را مقایسه کن.** ده جمله دربارهٔ اندازه، هوا، شلوغی، قیمت و غذا. دست‌کم چهار مقایسه‌ای، دو عالی و یک *as … as* داشته باشد."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.than",
         "en": "than",
         "fa": "از (در مقایسه)",
         "pos": "prep",
         "theme": "TH.function",
         "note": "≠ *then*"
        },
        {
         "id": "V.worse",
         "en": "worse",
         "fa": "بدتر",
         "pos": "adj",
         "theme": "TH.describing",
         "note": "بی‌قاعده"
        },
        {
         "id": "V.the-best",
         "en": "the best",
         "fa": "بهترین",
         "pos": "adj",
         "theme": "TH.describing",
         "note": "بی‌قاعده"
        },
        {
         "ref": "V.crowded",
         "note": "*more crowded*"
        },
        {
         "id": "V.comfortable",
         "en": "comfortable",
         "fa": "راحت",
         "pos": "adj",
         "theme": "TH.home",
         "note": "*more comfortable*"
        },
        {
         "ref": "V.quiet",
         "note": "*quieter*"
        },
        {
         "ref": "V.cheap",
         "note": "*cheaper*"
        },
        {
         "id": "V.similar-to",
         "en": "similar to",
         "fa": "شبیهِ",
         "pos": "phr",
         "theme": "TH.describing",
         "note": "با *to*"
        },
        {
         "id": "V.different-from",
         "en": "different from",
         "fa": "متفاوت از",
         "pos": "phr",
         "theme": "TH.describing",
         "note": "با *from*"
        },
        {
         "id": "V.the-same-as",
         "en": "the same as",
         "fa": "همانندِ",
         "pos": "phr",
         "theme": "TH.describing",
         "note": "با *as*"
        },
        {
         "id": "V.wooden",
         "en": "wooden",
         "fa": "چوبی",
         "pos": "adj",
         "theme": "TH.describing",
         "note": "صفت جنس"
        },
        {
         "id": "V.round",
         "en": "round",
         "fa": "گرد",
         "pos": "adj",
         "theme": "TH.describing",
         "note": "صفت شکل"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-2",
        "en": [
         "I'll send you 10 sentences comparing things.",
         "Check only these: comparative and superlative forms, than vs from, the with superlatives, and adjective order.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "Wait for my sentences."
        ],
        "what": "فقط صفت مقایسه‌ای و عالی، *than* در برابر *from*, *the* پیش از صفت عالی و ترتیب صفت‌ها را بررسی می‌کند.",
        "give": "ده جمله بنویس که دو یا چند چیز را با هم مقایسه کند: شهرها، آدم‌ها، غذاها.",
        "output": "برای هر جمله سه سطر: جملهٔ خودت، شکل درست، و دلیل به فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "مقایسه‌ای و عالی هشت صفت را بسازی.",
        "پنج صفت بی‌قاعده را بگویی.",
        "بگویی چرا *taller from me* غلط است.",
        "`OSASCOMP` را نام ببری و با سه صفت مثال بزنی.",
        "سه چیز را با *as … as* مقایسه کنی."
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
   "id": "G.L20",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا هر جملهٔ تو یک بند داشت. حرف‌زدن با جمله‌های کوتاه و جدا، بچگانه به نظر می‌رسد. این درس دو بند مستقل را به هم وصل می‌کند و به نوشتار و گفتارت **جریان** می‌دهد."
      },
      {
       "p": "**چرا حالا؟** چون حالا آن‌قدر ساختار داری که بتوانی دو جملهٔ کامل را به هم وصل کنی — و این، قدم اولِ روایت‌کردن است. تا اینجا اجزای جمله را ساختی؛ حالا جمله‌ها را کنار هم می‌گذاری."
      },
      {
       "p": "**به کجا وصل است؟** به همهٔ درس‌های قبل، چون هر دو طرفِ اتصال یک جملهٔ کامل است. مبنای [[lesson:G.L25]] است، جایی که به‌جای دو بند مستقل، بند وابسته می‌آید."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دو جمله را به هم وصل کنی، دلیل و نتیجه بیاوری، و ویرگول را درست بگذاری."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی هم حروف ربط دارد و کارشان تقریباً همان است: «و»، «اما»، «یا»، «پس». پس این بخش از نوع **همسان** است و کار آسان."
      },
      {
       "p": "اما دو تفاوت هست، و هر دو دربارهٔ چیزی است که فارسی **اضافه** دارد."
      },
      {
       "p": "**اول: فارسی می‌تواند دو حرف ربط را با هم بیاورد.** «چون خسته بودم، **به همین دلیل** زود خوابیدم.» این در فارسی کاملاً طبیعی است. در انگلیسی فقط یکی مجاز است: یا *because* یا *so*، نه هر دو."
      },
      {
       "p": "**دوم: فارسی قاعدهٔ سختی برای ویرگول ندارد.** انگلیسی دارد، و همین‌جا یاد می‌گیری‌اش."
      }
     ],
     "contrast": [
      "CT.absentFa",
      "CT.absentEn"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I was tired, **so** I went home.*",
        "*I was tired, **but** I finished my homework.*",
        "*I went home **and** slept.*",
        "*I was tired. I went home.*"
       ]
      },
      {
       "p": "سؤال: در جملهٔ سوم چرا ویرگول نیست، در حالی که در دو جملهٔ اول هست؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "هفت حرف ربط همپایه‌ساز",
        "en": "FANBOYS"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حرف",
         "معنی",
         "نمونه"
        ],
        "rows": [
         [
          "**F**or",
          "زیرا (رسمی)",
          "*He stayed home, for he was ill.*"
         ],
         [
          "**A**nd",
          "و",
          "*I read a book, and she watched TV.*"
         ],
         [
          "**N**or",
          "و نه",
          "*He doesn't smoke, nor does he drink.*"
         ],
         [
          "**B**ut",
          "اما",
          "*It was cold, but it was sunny.*"
         ],
         [
          "**O**r",
          "یا",
          "*We can go now, or we can wait.*"
         ],
         [
          "**Y**et",
          "با این حال",
          "*He was tired, yet he kept working.*"
         ],
         [
          "**S**o",
          "بنابراین",
          "*It was late, so we went home.*"
         ]
        ]
       }
      },
      {
       "p": "در سطح A2، چهار تای اول اهمیت واقعی دارند: *and*, *but*, *or*, *so*. سه تای دیگر را بشناس، اما لازم نیست فعالانه به کار ببری."
      },
      {
       "h": {
        "fa": "قاعدهٔ ویرگول",
        "en": "The Comma Rule"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "موقعیت",
         "ویرگول",
         "نمونه"
        ],
        "rows": [
         [
          "دو **بند مستقل** را وصل می‌کند",
          "✓ قبل از حرف ربط",
          "*I was **tired,** so I went home.*"
         ],
         [
          "دو **فعل** با یک فاعل را وصل می‌کند",
          "✗",
          "*I went home **and** slept.*"
         ],
         [
          "دو کلمه یا گروه را وصل می‌کند",
          "✗",
          "*tea **and** coffee*"
         ]
        ]
       }
      },
      {
       "p": "**تست:** آیا بعد از حرف ربط، یک جملهٔ کامل با فاعل و فعل شروع می‌شود؟ اگر بله، ویرگول بگذار."
      },
      {
       "quote": [
        "*I was tired, so **I** went home.* — بعدش فاعل دارد ← ویرگول",
        "*I was tired and went home.* — بعدش فاعل ندارد ← بدون ویرگول"
       ]
      },
      {
       "h": {
        "fa": "دو خطای نشانه‌گذاری",
        "en": "Two Punctuation Errors"
       },
       "lvl": 4
      },
      {
       "p": "**چسباندن دو جمله با ویرگول** — این خطا اسم دارد: *comma splice*."
      },
      {
       "table": {
        "head": [
         "غلط",
         "درست"
        ],
        "rows": [
         [
          "*I was tired, I went home.*",
          "*I was **tired, so** I went home.*"
         ],
         [
          "",
          "*I was **tired.** I went home.*"
         ],
         [
          "",
          "*I was **tired;** I went home.*"
         ]
        ]
       }
      },
      {
       "p": "ویرگول به‌تنهایی نمی‌تواند دو جملهٔ کامل را به هم وصل کند. یا حرف ربط لازم است، یا نقطه."
      },
      {
       "p": "**چسباندن دو جمله بدون هیچ چیز** — *run-on sentence*:"
      },
      {
       "quote": [
        "✗ *I was tired I went home.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*because* یا *so*؟",
     "content": [
      {
       "p": "هر دو دربارهٔ دلیل و نتیجه‌اند، اما جهتشان عکس هم است:"
      },
      {
       "table": {
        "head": [
         "حرف",
         "چه چیزی بعدش می‌آید",
         "نمونه"
        ],
        "rows": [
         [
          "*because*",
          "**دلیل**",
          "*I went home **because I was tired**.*"
         ],
         [
          "*so*",
          "**نتیجه**",
          "*I was tired, **so I went home**.*"
         ]
        ]
       }
      },
      {
       "p": "و مهم‌ترین قاعده: **فقط یکی از این دو در یک جمله.**"
      },
      {
       "table": {
        "head": [
         "غلط",
         "درست"
        ],
        "rows": [
         [
          "*Because I was tired, so I went home.*",
          "*Because I was tired, I went home.*"
         ],
         [
          "",
          "*I was tired, so I went home.*"
         ]
        ]
       }
      },
      {
       "p": "نکتهٔ فنی: *because* در واقع حرف ربط **وابسته‌ساز** است، نه همپایه‌ساز، و بندی که می‌سازد بند وابسته است. به همین دلیل وقتی اول جمله بیاید، طبق قاعدهٔ [[lesson:G.L17]] ویرگول می‌خواهد. این تفاوت را در [[lesson:G.L25]] کامل می‌کنیم."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-53",
         "wrong": "*Because I was tired, so I went home.*",
         "right": "یکی از دو تا",
         "why": "فارسی هر دو را با هم می‌آورد",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "*because* و *so* با هم"
        },
        {
         "id": "G-54",
         "wrong": "*I was tired, I went home.*",
         "right": "*I was **tired, so** I went home.*",
         "why": "ویرگول به‌تنهایی کافی نیست",
         "source": "SRC.transfer",
         "contrast": "CT.absentFa",
         "short": "چسباندن دو جمله با ویرگول"
        },
        {
         "id": "G-55",
         "wrong": "*I went home, and slept.*",
         "right": "*I went home **and** slept.*",
         "why": "ویرگول اضافه، چون فاعل تکرار نشده",
         "source": "SRC.developmental",
         "short": "ویرگول اضافه با فاعل مشترک"
        }
       ]
      },
      {
       "p": "`G-53` بهترین نمونهٔ نوع **در انگلیسی نیست** در این جزوه است: فارسی ابزاری دارد (جفت «چون… به همین دلیل») که انگلیسی آن را زائد می‌داند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`FANBOYS`** — هفت حرف، هفت حرف ربط."
      },
      {
       "p": "و برای ویرگول: **اگر بعد از حرف ربط یک جملهٔ کامل ایستاده، ویرگول قبلش بگذار.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در گفتار، جای ویرگول با یک **مکث کوتاه** و افت جزئی آهنگ صدا نشان داده می‌شود. اگر جملهٔ همپایه را یکنواخت و بدون مکث بگویی، شنونده مرز دو بند را پیدا نمی‌کند."
      },
      {
       "p": "و *and* در گفتار سریع تقریباً همیشه به یک صدای کوتاه کاهش پیدا می‌کند که شبیه «اِن» شنیده می‌شود: *salt 'n' pepper*, *bread 'n' butter*."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L20.X01",
        "type": "B.recognize",
        "title": {
         "fa": "با *and*, *but*, *or* یا *so* وصل کن",
         "en": "Join with And, But, Or or So"
        },
        "items": [
         {
          "id": "G.L20.X01.01",
          "q": "I was hungry. ___ I made a sandwich.",
          "a": [
           "so"
          ],
          "why": "نتیجه"
         },
         {
          "id": "G.L20.X01.02",
          "q": "She studied hard. ___ she didn't pass the exam.",
          "a": [
           "but"
          ],
          "why": "تضاد"
         },
         {
          "id": "G.L20.X01.03",
          "q": "We can go by bus. ___ we can walk.",
          "a": [
           "or"
          ],
          "why": "انتخاب"
         },
         {
          "id": "G.L20.X01.04",
          "q": "He opened the door. ___ went inside.",
          "a": [
           "and"
          ],
          "why": "افزودن، با فاعل مشترک"
         },
         {
          "id": "G.L20.X01.05",
          "q": "It was raining. ___ we stayed at home.",
          "a": [
           "so"
          ],
          "why": "نتیجه"
         },
         {
          "id": "G.L20.X01.06",
          "q": "I like tea. ___ I don't like coffee.",
          "a": [
           "but"
          ],
          "why": "تضاد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L20.X02",
        "type": "B.recognize",
        "title": {
         "fa": "ویرگول لازم است یا نه؟",
         "en": "Comma or No Comma?"
        },
        "items": [
         {
          "id": "G.L20.X02.01",
          "q": "*I was tired so I went home.*",
          "a": [
           "ویرگول لازم است"
          ],
          "why": "بعد از so یک جملهٔ کامل می‌آید"
         },
         {
          "id": "G.L20.X02.02",
          "q": "*I was tired and went home.*",
          "a": [
           "لازم نیست"
          ],
          "why": "فاعل تکرار نشده"
         },
         {
          "id": "G.L20.X02.03",
          "q": "*She likes tea but she doesn't like coffee.*",
          "a": [
           "لازم است"
          ],
          "why": "she بعد از but ← دو بند مستقل"
         },
         {
          "id": "G.L20.X02.04",
          "q": "*He bought bread and milk.*",
          "a": [
           "لازم نیست"
          ],
          "why": "دو اسم، نه دو بند"
         },
         {
          "id": "G.L20.X02.05",
          "q": "*We can wait or we can leave now.*",
          "a": [
           "لازم است"
          ],
          "why": "we بعد از or ← دو بند مستقل"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L20.X03",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L20.X03.01",
          "q": "*Because it was late, so we went home.*",
          "a": [
           "*It was late, so we went home.*"
          ],
          "why": "`G-53` فقط یکی از because و so",
          "accept": [
           "*We went home because it was late.*",
           "*Because it was late, we went home.*"
          ]
         },
         {
          "id": "G.L20.X03.02",
          "q": "*I was hungry, I ate a sandwich.*",
          "a": [
           "*I was hungry, so I ate a sandwich.*"
          ],
          "why": "`G-54` ویرگول به‌تنهایی کافی نیست"
         },
         {
          "id": "G.L20.X03.03",
          "q": "*She was tired she went to bed.*",
          "a": [
           "*She was tired, so she went to bed.*"
          ],
          "why": "دو جمله بدون هیچ اتصال ← حرف ربط لازم"
         },
         {
          "id": "G.L20.X03.04",
          "q": "*I opened the book, and started to read.*",
          "a": [
           "*I opened the book and started to read.*"
          ],
          "why": "`G-55` فاعل مشترک ← بدون ویرگول"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L20.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L20.X04.01",
          "q": "چون خسته بودم، به همین دلیل زود خوابیدم.",
          "pit": [
           "G-53"
          ],
          "a": [
           "*I was tired, so I went to bed early.*"
          ],
          "why": "`G-53` فقط یکی از «چون» و «به همین دلیل» ← *so*",
          "accept": [
           "*I went to bed early because I was tired.*",
           "*Because I was tired, I went to bed early.*"
          ]
         },
         {
          "id": "G.L20.X04.02",
          "q": "گرسنه بودم، پس یک ساندویچ خوردم.",
          "pit": [
           "G-54"
          ],
          "a": [
           "*I was hungry, so I ate a sandwich.*"
          ],
          "why": "`G-54` با so و ویرگول"
         },
         {
          "id": "G.L20.X04.03",
          "q": "در را باز کردم و وارد شدم.",
          "pit": [
           "G-55"
          ],
          "a": [
           "*I opened the door and went inside.*"
          ],
          "why": "`G-55` فاعل مشترک ← بدون ویرگول"
         },
         {
          "id": "G.L20.X04.04",
          "q": "سخت درس خواند اما قبول نشد.",
          "a": [
           "*She studied hard, but she didn't pass.*"
          ],
          "why": "دو بند مستقل ← ویرگول قبل از but",
          "accept": [
           "*He studied hard, but he didn't pass.*"
          ]
         },
         {
          "id": "G.L20.X04.05",
          "q": "می‌توانیم با اتوبوس برویم یا پیاده برویم.",
          "a": [
           "*We can go by bus, or we can walk.*"
          ],
          "why": "دو بند مستقل ← ویرگول قبل از or"
         },
         {
          "id": "G.L20.X04.06",
          "q": "باران می‌آمد، بنابراین در خانه ماندیم.",
          "a": [
           "*It was raining, so we stayed at home.*"
          ],
          "why": "`G-53` نتیجه ← so",
          "pit": [
           "G-53"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L20.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جملهٔ کوتاه بنویس و بعد آن‌ها را دوبه‌دو با حروف ربط مختلف به هم وصل کن، تا چهار جملهٔ همپایه بسازی."
         }
        ],
        "items": [],
        "sample": [
         "*I was tired, so I went to bed early.*",
         "*I wanted to go out, but it was raining.*",
         "*We can watch a film, or we can play a game.*",
         "*She opened the door and looked outside.*"
        ],
        "sampleWhy": [
         "so برای نتیجه ← ویرگول قبلش",
         "but برای تضاد ← دو بند مستقل",
         "or برای انتخاب ← ویرگول",
         "فاعل مشترک ← بدون ویرگول"
        ],
        "sampleNote": "چهار جملهٔ همپایه با حروف ربط مختلف"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**دربارهٔ روز خوب و روز بدت بنویس.** دوازده جمله، که دست‌کم شش تای آن‌ها جملهٔ همپایه باشند و از چهار حرف ربط مختلف استفاده کرده باشی. ویرگول‌ها را با دقت بگذار."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "ref": "V.so",
         "note": "نتیجه"
        },
        {
         "ref": "V.because",
         "note": "دلیل"
        },
        {
         "ref": "V.but",
         "note": "تضاد"
        },
        {
         "id": "V.however",
         "en": "however",
         "fa": "با این حال",
         "pos": "adv",
         "theme": "TH.function",
         "note": "رسمی‌تر از *but*"
        },
        {
         "ref": "V.also",
         "note": "وسط جمله"
        },
        {
         "id": "V.too",
         "en": "too",
         "fa": "هم",
         "pos": "adv",
         "theme": "TH.function",
         "note": "آخر جمله"
        },
        {
         "id": "V.either",
         "en": "either",
         "fa": "هیچ‌کدام",
         "pos": "adv",
         "theme": "TH.function",
         "note": "در جملهٔ منفی"
        },
        {
         "id": "V.instead",
         "en": "instead",
         "fa": "به‌جایش",
         "pos": "adv",
         "theme": "TH.function",
         "note": "—"
        },
        {
         "id": "V.then",
         "en": "then",
         "fa": "سپس",
         "pos": "adv",
         "theme": "TH.time",
         "note": "≠ *than*"
        },
        {
         "id": "V.finally",
         "en": "finally",
         "fa": "سرانجام",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.at-first",
         "en": "at first",
         "fa": "در ابتدا",
         "pos": "phr",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.in-the-end",
         "en": "in the end",
         "fa": "در پایان",
         "pos": "phr",
         "theme": "TH.time",
         "note": "—"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-2",
        "en": [
         "I'll send you a short paragraph of 10 sentences about my week.",
         "Check only these: coordinating conjunctions (and, but, or, so), comma placement before them, comma splices, and the because/so double mistake.",
         "Show my sentence → the correct sentence → why, in Persian, one short line.",
         "Don't correct tenses or vocabulary. Wait for my paragraph."
        ],
        "what": "یک پاراگراف کامل را از نظر حروف ربط همپایه و ویرگول بررسی می‌کند — از جمله خطای جفت‌کردن *because* و *so*.",
        "give": "یک پاراگراف ده‌جمله‌ای دربارهٔ هفته‌ات بنویس و دست‌کم پنج بار از *and*, *but*, *or* یا *so* استفاده کن.",
        "output": "برای هر جملهٔ مشکل‌دار سه سطر: جملهٔ تو، شکل درست، دلیل به فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "`FANBOYS` را نام ببری.",
        "بگویی کجا قبل از *and* ویرگول لازم است و کجا نه.",
        "یک *comma splice* را به سه روش درست کنی.",
        "بگویی چرا *Because … so …* غلط است.",
        "پنج جملهٔ همپایه با حروف ربط مختلف بسازی."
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
   "id": "G.L21",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا برای گذشته یک ابزار داشتی. اما بعضی چیزها در گذشته اتفاق افتاده‌اند و **هنوز به الان مربوط‌اند**: تجربه‌هایی که داری، کارهایی که تازه تمام کرده‌ای، تغییرهایی که هنوز پابرجایند. حال کامل دقیقاً برای این ساخته شده."
      },
      {
       "p": "**چرا حالا؟** چون این ساختار به دو چیز نیاز دارد که تازه به دست آورده‌ای: تسلط بر گذشتهٔ ساده، و آشنایی با فعل کمکی. و چون سخت‌ترین زمان انگلیسی برای فارسی‌زبان‌هاست، بهتر است بعد از تثبیت بقیه بیاید."
      },
      {
       "p": "**به کجا وصل است؟** به [[lessons:G.L15,G.L16]] (گذشته). [[lesson:G.L22]] آن را با گذشتهٔ ساده مقایسه می‌کند و [[lesson:G.L28]] صورت سوم فعل را دوباره به کار می‌گیرد."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی از تجربه‌هایت بگویی، بگویی کاری را انجام داده‌ای یا نه، و از چیزهایی حرف بزنی که تازه تمام شده‌اند."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "اینجا به دشوارترین نقطهٔ کل مجموعه رسیده‌ای، و دلیلش این است که فارسی **ماضی نقلی** دارد، اما کاربردش با انگلیسی کاملاً منطبق نیست."
      },
      {
       "p": "«رفته‌ام» در فارسی وجود دارد و شبیه *I have gone* است. اما در گفتار روزمرهٔ فارسی، بیشتر وقت‌ها به‌جای آن گذشتهٔ ساده به کار می‌رود: «تا حالا پاریس رفتی؟» — که در فارسی کاملاً طبیعی است، ولی معادل انگلیسی‌اش حتماً حال کامل می‌خواهد: *Have you ever been to Paris?*"
      },
      {
       "p": "پس این یک نوع **یک به چند** پیچیده است: یک صورت فارسی که به دو صورت انگلیسی نگاشت می‌شود، و مرزشان دقیقاً همان‌جایی نیست که در فارسی حس می‌کنی."
      },
      {
       "p": "نکتهٔ کلیدی که کل درس را باز می‌کند: **حال کامل، زمان گذشته نیست. زمان حال است.** به همین دلیل هم اسمش *present* perfect است. دربارهٔ **الان** حرف می‌زند، با استفاده از چیزی که در گذشته اتفاق افتاده."
      }
     ],
     "contrast": [
      "CT.oneToMany",
      "CT.order"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **have visited** Isfahan three times.*",
        "*She **has just finished** her homework.*",
        "***Have** you **ever eaten** sushi?*",
        "*He **hasn't arrived** yet.*"
       ]
      },
      {
       "p": "سؤال: در هیچ‌کدام از این جمله‌ها زمان دقیقی ذکر نشده. چرا؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "ساختار",
        "en": "The Pattern"
       },
       "lvl": 4
      },
      {
       "quote": [
        "**Subject + have/has + past participle**"
       ]
      },
      {
       "table": {
        "head": [
         "فاعل",
         "کمکی"
        ],
        "rows": [
         [
          "I / you / we / they",
          "*have*"
         ],
         [
          "he / she / it",
          "*has*"
         ]
        ]
       }
      },
      {
       "table": {
        "head": [
         "حالت",
         "نمونه"
        ],
        "rows": [
         [
          "مثبت",
          "*I have finished. → I've finished.*"
         ],
         [
          "منفی",
          "*I haven't finished. · She hasn't finished.*"
         ],
         [
          "پرسشی",
          "*Have you finished? · Has she finished?*"
         ],
         [
          "پاسخ کوتاه",
          "*Yes, I have. / No, I haven't.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "صورت سوم فعل",
        "en": "Past Participle"
       },
       "lvl": 4
      },
      {
       "p": "فعل‌های باقاعده صورت سومشان با گذشته یکی است: *worked → worked*. فعل‌های بی‌قاعده گاهی سه صورت متفاوت دارند:"
      },
      {
       "table": {
        "head": [
         "مصدر",
         "گذشته",
         "صورت سوم"
        ],
        "rows": [
         [
          "go",
          "went",
          "**gone**"
         ],
         [
          "see",
          "saw",
          "**seen**"
         ],
         [
          "do",
          "did",
          "**done**"
         ],
         [
          "eat",
          "ate",
          "**eaten**"
         ],
         [
          "write",
          "wrote",
          "**written**"
         ],
         [
          "take",
          "took",
          "**taken**"
         ],
         [
          "give",
          "gave",
          "**given**"
         ],
         [
          "be",
          "was/were",
          "**been**"
         ],
         [
          "have",
          "had",
          "**had**"
         ],
         [
          "make",
          "made",
          "**made**"
         ]
        ]
       }
      },
      {
       "p": "فهرست کامل در ضمیمهٔ «افعال بی‌قاعده» در پایان [[file:G05]] است."
      },
      {
       "h": {
        "fa": "چهار کاربرد",
        "en": "Four Uses"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کاربرد",
         "نشانه",
         "نمونه"
        ],
        "rows": [
         [
          "تجربه در طول زندگی",
          "*ever, never*",
          "*I **have never been** to Paris.*"
         ],
         [
          "عمل تازه‌تمام‌شده",
          "*just*",
          "*She **has just left**.*"
         ],
         [
          "عملی که انتظارش را داشتیم",
          "*already, yet*",
          "*I **have already eaten**. · He **hasn't come** yet.*"
         ],
         [
          "نتیجهٔ موجود در حال",
          "—",
          "*I **have lost** my keys.* (یعنی الان ندارمشان)"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "جای نشانه‌ها",
        "en": "Where the Markers Go"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کلمه",
         "جایگاه",
         "نمونه"
        ],
        "rows": [
         [
          "*just*",
          "بین کمکی و صورت سوم",
          "*I have **just** finished.*"
         ],
         [
          "*already*",
          "بین کمکی و صورت سوم",
          "*I have **already** seen it.*"
         ],
         [
          "*never*",
          "بین کمکی و صورت سوم",
          "*I have **never** been there.*"
         ],
         [
          "*ever*",
          "بین فاعل و صورت سوم، در سؤال",
          "*Have you **ever** been there?*"
         ],
         [
          "*yet*",
          "**آخر** جمله، در منفی و سؤال",
          "*He hasn't come **yet**.*"
         ]
        ]
       }
      },
      {
       "p": "توجه کن که چهار تای اول همان **موقعیت میانی** [[lesson:G.L13]] هستند: بین فعل کمکی و فعل اصلی. یک قاعده، کاربرد تازه."
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "h": {
        "fa": "*been* یا *gone*؟",
        "en": "*been* or *gone*?"
       },
       "lvl": 4
      },
      {
       "p": "فارسی برای «رفتن» یک صورت دارد: «رفته». انگلیسی در حال کامل دو صورت دارد، و معنایشان فرق می‌کند:"
      },
      {
       "table": {
        "head": [
         "انگلیسی",
         "معنی",
         "فارسی"
        ],
        "rows": [
         [
          "*She has **gone** to Shiraz.*",
          "رفته و هنوز آنجاست",
          "«رفته شیراز» — هنوز برنگشته"
         ],
         [
          "*She has **been** to Shiraz.*",
          "رفته و برگشته — یک تجربه",
          "«شیراز رفته» — یک بار رفته و دیده"
         ]
        ]
       }
      },
      {
       "p": "**تست:** اگر آن آدم الان برگشته و داری از تجربه‌اش حرف می‌زنی، *been*. برای خودت تقریباً همیشه *been*: *I have **been** to Isfahan twice.* — چون اگر رفته بودی و هنوز آنجا بودی، اینجا نبودی که بگویی!"
      },
      {
       "p": "این هم از نوع **یک به چند** است: یک «رفته»ی فارسی، دو صورت انگلیسی."
      },
      {
       "h": {
        "fa": "*already* یا *yet*؟",
        "en": "*already* or *yet*?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کلمه",
         "در چه جمله‌ای",
         "جایگاه",
         "نمونه"
        ],
        "rows": [
         [
          "*already*",
          "مثبت",
          "میانی",
          "*I've **already** finished.*"
         ],
         [
          "*yet*",
          "منفی و پرسشی",
          "آخر جمله",
          "*I haven't finished **yet**. · Have you finished **yet**?*"
         ]
        ]
       }
      },
      {
       "p": "هر دو در فارسی می‌توانند «هنوز» یا «قبلاً» ترجمه شوند، ولی جایشان قابل تعویض نیست."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L16]] بیست‌وپنج فعل بی‌قاعده دادیم و گفتیم فهرست کامل بعداً می‌آید. **حالا کاملش می‌کنیم** — و یک ستون تازه هم اضافه می‌شود."
      },
      {
       "p": "هر فعل انگلیسی سه صورت اصلی دارد که در کتاب‌های گرامر با شمارهٔ 1، 2 و 3 شناخته می‌شوند:"
      },
      {
       "table": {
        "head": [
         "شماره",
         "نام",
         "کجا به کار می‌رود"
        ],
        "rows": [
         [
          "1",
          "شکل ساده — base form",
          "حال ساده، بعد از افعال وجهی، جملهٔ امری، بعد از *did*"
         ],
         [
          "2",
          "گذشته — past simple",
          "فقط گذشتهٔ ساده"
         ],
         [
          "3",
          "صورت سوم — past participle",
          "حال کامل ([[lesson:G.L21]])، مجهول ([[lesson:G.L28]])"
         ]
        ]
       }
      },
      {
       "p": "فعل‌های باقاعده صورت 2 و 3 یکسان دارند. فعل‌های بی‌قاعده سه الگو دارند:"
      },
      {
       "table": {
        "head": [
         "الگو",
         "نمونه"
        ],
        "rows": [
         [
          "هر سه یکی",
          "*cut – cut – cut, put – put – put*"
         ],
         [
          "دو تای آخر یکی",
          "*buy – bought – bought, make – made – made*"
         ],
         [
          "هر سه متفاوت",
          "*go – went – gone, see – saw – seen*"
         ]
        ]
       }
      },
      {
       "p": "ضمیمهٔ [[file:G05]]، شصت‌وسه فعل پرکاربرد را با هر سه صورت فهرست کرده است."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-56",
         "wrong": "*I have seen him yesterday.*",
         "right": "*I **saw** him yesterday.*",
         "why": "با زمان مشخص گذشته، حال کامل نمی‌آید",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حال کامل با زمان مشخص گذشته — *have seen him yesterday*"
        },
        {
         "id": "G-57",
         "wrong": "*He has went there.*",
         "right": "*He has **gone** there.*",
         "why": "صورت دوم به‌جای سوم",
         "source": "SRC.developmental",
         "short": "صورت دوم به‌جای سوم — *has went*"
        },
        {
         "id": "G-58",
         "wrong": "*I haven't yet finished.*",
         "right": "*I haven't finished **yet**.*",
         "why": "جای *yet* آخر جمله است",
         "source": "SRC.transfer",
         "contrast": "CT.order",
         "short": "جای *yet* — *haven't yet finished*"
        }
       ]
      },
      {
       "p": "`G-56` مهم‌ترین دام این درس است و قاعده‌اش کوتاه و بی‌استثناست: **اگر زمان مشخصی از گذشته در جمله هست، حال کامل ممنوع.** کلمه‌هایی مثل *yesterday, last week, in 2020, two days ago* همگی حال کامل را رد می‌کنند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`JAYNE`** — پنج نشانهٔ حال کامل:"
      },
      {
       "quote": [
        "**J**ust, **A**lready, **Y**et, **N**ever, **E**ver"
       ]
      },
      {
       "p": "و یک جملهٔ کوتاه که کل درس را نگه می‌دارد: **حال کامل، پلی است از گذشته به حالا.** اگر پل قطع شده و اتفاق در گذشته مانده، گذشتهٔ ساده به کار می‌بری."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*have* و *has* در این ساختار بی‌تکیه‌اند و تقریباً همیشه کوتاه می‌شوند: *I've, he's, we've, they've*."
      },
      {
       "p": "اینجا یک تلهٔ شنیداری هست: *he's* هم می‌تواند *he is* باشد و هم *he has*. تشخیصش فقط از روی کلمهٔ بعدی ممکن است:"
      },
      {
       "table": {
        "head": [
         "شنیده",
         "ادامه",
         "یعنی"
        ],
        "rows": [
         [
          "*He's working.*",
          "شکل *-ing*",
          "*he **is***"
         ],
         [
          "*He's worked.*",
          "صورت سوم",
          "*he **has***"
         ]
        ]
       }
      },
      {
       "p": "و *haven't* و *hasn't* مثل همهٔ منفی‌ها تکیه می‌گیرند — همان الگویی که در `can't` و `won't` دیدی."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L21.X01",
        "type": "B.controlled",
        "title": {
         "fa": "صورت سوم را بنویس",
         "en": "Write the Past Participle"
        },
        "items": [
         {
          "id": "G.L21.X01.01",
          "q": "go → ___",
          "a": [
           "gone"
          ],
          "why": "هر سه صورت متفاوت"
         },
         {
          "id": "G.L21.X01.02",
          "q": "see → ___",
          "a": [
           "seen"
          ],
          "why": "see – saw – seen"
         },
         {
          "id": "G.L21.X01.03",
          "q": "write → ___",
          "a": [
           "written"
          ],
          "why": "write – wrote – written"
         },
         {
          "id": "G.L21.X01.04",
          "q": "eat → ___",
          "a": [
           "eaten"
          ],
          "why": "eat – ate – eaten"
         },
         {
          "id": "G.L21.X01.05",
          "q": "take → ___",
          "a": [
           "taken"
          ],
          "why": "take – took – taken"
         },
         {
          "id": "G.L21.X01.06",
          "q": "be → ___",
          "a": [
           "been"
          ],
          "why": "be – was/were – been"
         },
         {
          "id": "G.L21.X01.07",
          "q": "do → ___",
          "a": [
           "done"
          ],
          "why": "do – did – done"
         },
         {
          "id": "G.L21.X01.08",
          "q": "give → ___",
          "a": [
           "given"
          ],
          "why": "give – gave – given"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L21.X02",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L21.X02.01",
          "q": "I ___ (finish) my homework. I can go out now.",
          "a": [
           "have finished"
          ],
          "why": "نتیجه در حال موجود است"
         },
         {
          "id": "G.L21.X02.02",
          "q": "She ___ (never / be) to Tehran.",
          "a": [
           "has never been"
          ],
          "why": "never در جایگاه میانی"
         },
         {
          "id": "G.L21.X02.03",
          "q": "___ you ever ___ (eat) sushi?",
          "a": [
           "Have / eaten"
          ],
          "why": "Have + فاعل + صورت سوم"
         },
         {
          "id": "G.L21.X02.04",
          "q": "He ___ (not / arrive) yet.",
          "a": [
           "hasn't arrived"
          ],
          "why": "yet ← منفی با hasn't"
         },
         {
          "id": "G.L21.X02.05",
          "q": "We ___ (just / see) that film.",
          "a": [
           "have just seen"
          ],
          "why": "just بین کمکی و صورت سوم"
         },
         {
          "id": "G.L21.X02.06",
          "q": "They ___ (already / leave).",
          "a": [
           "have already left"
          ],
          "why": "already در جایگاه میانی"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L21.X03",
        "type": "B.recognize",
        "title": {
         "fa": "*already*, *yet*, *just*, *ever* یا *never*",
         "en": "Already, Yet, Just, Ever or Never"
        },
        "items": [
         {
          "id": "G.L21.X03.01",
          "q": "Have you ___ been to Turkey?",
          "a": [
           "ever"
          ],
          "why": "سؤال دربارهٔ تجربه"
         },
         {
          "id": "G.L21.X03.02",
          "q": "I have ___ finished. I don't need more time.",
          "a": [
           "already"
          ],
          "why": "جملهٔ مثبت، کار انجام شده"
         },
         {
          "id": "G.L21.X03.03",
          "q": "She hasn't called me ___.",
          "a": [
           "yet"
          ],
          "why": "منفی ← آخر جمله"
         },
         {
          "id": "G.L21.X03.04",
          "q": "I have ___ seen snow in my life.",
          "a": [
           "never"
          ],
          "why": "تجربهٔ صفر در طول زندگی"
         },
         {
          "id": "G.L21.X03.05",
          "q": "He has ___ come back — he's still taking off his coat.",
          "a": [
           "just"
          ],
          "why": "عمل تازه‌تمام‌شده"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L21.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L21.X04.01",
          "q": "من او را دیروز دیدم.",
          "pit": [
           "G-56"
          ],
          "a": [
           "*I saw him yesterday.*"
          ],
          "why": "`G-56` yesterday ← گذشتهٔ ساده",
          "accept": [
           "*I saw her yesterday.*"
          ]
         },
         {
          "id": "G.L21.X04.02",
          "q": "من به آنجا رفته‌ام.",
          "pit": [
           "G-57"
          ],
          "a": [
           "*I have been there.*"
          ],
          "why": "`G-57` صورت سوم، نه دوم؛ و برای تجربهٔ خودت *been*، نه *gone*"
         },
         {
          "id": "G.L21.X04.03",
          "q": "هنوز تمامش نکرده‌ام.",
          "pit": [
           "G-58"
          ],
          "a": [
           "*I haven't finished yet.*"
          ],
          "why": "`G-58` yet آخر جمله"
         },
         {
          "id": "G.L21.X04.04",
          "q": "تا حالا سوشی خورده‌ای؟",
          "a": [
           "*Have you ever eaten sushi?*"
          ],
          "why": "`G-57` صورت سوم *eaten*، نه *ate*؛ و *ever* در سؤال تجربه",
          "pit": [
           "G-57"
          ]
         },
         {
          "id": "G.L21.X04.05",
          "q": "او تازه رفته است.",
          "a": [
           "*He has just left.*"
          ],
          "why": "just در جایگاه میانی",
          "accept": [
           "*She has just left.*"
          ]
         },
         {
          "id": "G.L21.X04.06",
          "q": "من هرگز پاریس نرفته‌ام.",
          "a": [
           "*I have never been to Paris.*"
          ],
          "why": "`G-35` been برای رفتن و برگشتن",
          "pit": [
           "G-35"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L21.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله دربارهٔ تجربه‌هایت بنویس: چهار کاری که تا حالا انجام داده‌ای و چهار کاری که هرگز نکرده‌ای."
         }
        ],
        "items": [],
        "sample": [
         "*I have visited Isfahan.*",
         "*I have ridden a horse.*",
         "*I have made a cake.*",
         "*I have won a prize at school.*",
         "*I have never flown in a plane.*",
         "*I have never seen the sea.*",
         "*I have never eaten sushi.*",
         "*I have never been abroad.*"
        ],
        "sampleWhy": [
         "تجربه ← حال کامل",
         "صورت سوم ride ← ridden",
         "make – made – made",
         "win – won – won",
         "never با کمکی مثبت می‌آید",
         "بدون not، چون never خودش منفی است",
         "تجربهٔ صفر در طول زندگی",
         "been، نه gone"
        ],
        "sampleNote": "چهار تجربه و چهار تجربهٔ نداشته"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**فهرست تجربه‌هایت را بنویس.** ده جمله با *I have…* و *I have never…*. در پایان، دو کاری را که دوست داری تجربه کنی با *going to* بنویس."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.ever",
         "en": "ever",
         "fa": "تا به حال",
         "pos": "adv",
         "theme": "TH.function",
         "note": "در سؤال"
        },
        {
         "ref": "V.never",
         "note": "با کمکی مثبت"
        },
        {
         "id": "V.already",
         "en": "already",
         "fa": "قبلاً، تا الان",
         "pos": "adv",
         "theme": "TH.function",
         "note": "در جملهٔ مثبت"
        },
        {
         "ref": "V.yet",
         "note": "آخر جمله، منفی و سؤال"
        },
        {
         "id": "V.just",
         "en": "just",
         "fa": "تازه، همین الان",
         "pos": "adv",
         "theme": "TH.function",
         "note": "میانی"
        },
        {
         "id": "V.so-far",
         "en": "so far",
         "fa": "تا اینجا",
         "pos": "phr",
         "theme": "TH.time",
         "note": "آخر جمله"
        },
        {
         "id": "V.recently",
         "en": "recently",
         "fa": "اخیراً",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.lately",
         "en": "lately",
         "fa": "این اواخر",
         "pos": "adv",
         "theme": "TH.time",
         "note": "—"
        },
        {
         "id": "V.experience",
         "en": "experience",
         "fa": "تجربه",
         "pos": "n",
         "theme": "TH.work",
         "note": "ناشمردنی در معنای کلی"
        },
        {
         "id": "V.abroad",
         "en": "abroad",
         "fa": "خارج از کشور",
         "pos": "adv",
         "theme": "TH.travel",
         "note": "بدون حرف اضافه"
        },
        {
         "ref": "V.lose",
         "fa": "گم کردن",
         "note": "*lost – lost*"
        },
        {
         "ref": "V.break",
         "note": "*broke – broken*"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-2",
        "en": [
         "I'll send you 10 sentences in present perfect.",
         "Check only these: have/has, the past participle form, the position of just, already, yet, ever, never, and using present perfect with a finished past time.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "Wait for my sentences."
        ],
        "what": "فقط حال کامل را بررسی می‌کند: *have/has*، صورت سوم، جای *just / already / yet / ever / never*، و حال کامل با زمان تمام‌شده.",
        "give": "ده جمله دربارهٔ تجربه‌هایت بنویس: کارهایی که تا حالا کرده‌ای یا هرگز نکرده‌ای.",
        "output": "برای هر جمله سه سطر: جملهٔ خودت، شکل درست، و دلیل به فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "صورت سوم ده فعل بی‌قاعده را بگویی.",
        "پنج جمله با *ever* و *never* بسازی.",
        "جای *just*, *already* و *yet* را درست بگذاری.",
        "بگویی چرا *I have seen him yesterday* غلط است.",
        "تفاوت *has been* و *has gone* را توضیح دهی."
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
   "id": "G.L22",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** حالا دو ابزار برای گذشته داری و باید بدانی کِی کدام. این تصمیم، پرتکرارترین تصمیم گرامری در انگلیسی روزمره است و بیشترین خطای سطح B1 از همین‌جا می‌آید."
      },
      {
       "p": "**چرا حالا؟** چون [[lesson:G.L21]] ساختار را داد و این درس **انتخاب** را می‌دهد. جدا کردنشان عمدی است: اول ساختن، بعد انتخاب کردن."
      },
      {
       "p": "**به کجا وصل است؟** به [[lessons:G.L15,G.L16,G.L21]]. آخرین درس مربوط به زمان در کل مجموعه است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بین دو زمان گذشته درست انتخاب کنی و بگویی کاری چه مدت طول کشیده است."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این تصمیم را نمی‌گیرد، و همین مشکل را می‌سازد."
      },
      {
       "p": "جملهٔ «پنج سال است اینجا زندگی می‌کنم» در فارسی با **حال** ساخته می‌شود. در انگلیسی همین جمله حتماً حال کامل می‌خواهد: *I have lived here for five years.* اگر بگویی *I live here for five years*، جمله در انگلیسی غلط است — و شنونده ممکن است فکر کند از آینده حرف می‌زنی."
      },
      {
       "p": "و برعکس: «دیروز رفتم» و «رفته‌ام» در فارسی هر دو ممکن‌اند و مرز روشنی ندارند. در انگلیسی مرز کاملاً روشن است و به یک چیز بستگی دارد: **آیا زمان مشخصی از گذشته در جمله هست یا نه.**"
      }
     ],
     "contrast": [
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **have lived** in Mashhad **for** ten years.* (هنوز آنجا زندگی می‌کنم)",
        "*I **lived** in Mashhad **for** ten years.* (دیگر آنجا نیستم)",
        "*I **have seen** that film.* — *I **saw** that film **last week**.*"
       ]
      },
      {
       "p": "سؤال: در دو جملهٔ اول، فقط زمان فعل فرق کرده. چه تفاوتی در معنا ایجاد شد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "تصمیم اصلی",
        "en": "The Core Decision"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "اگر…",
         "زمان",
         "نمونه"
        ],
        "rows": [
         [
          "زمان مشخصی از گذشته ذکر شده",
          "گذشتهٔ ساده",
          "*I saw him **yesterday**.*"
         ],
         [
          "زمان ذکر نشده یا مهم نیست",
          "حال کامل",
          "*I **have seen** him.*"
         ],
         [
          "اتفاق تمام شده و بسته است",
          "گذشتهٔ ساده",
          "*She **worked** here in 2020.*"
         ],
         [
          "وضعیت هنوز ادامه دارد",
          "حال کامل",
          "*She **has worked** here since 2020.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "نشانه‌های هر کدام",
        "en": "Markers for Each"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "با گذشتهٔ ساده",
         "با حال کامل"
        ],
        "rows": [
         [
          "*yesterday, last week, in 2020, two days ago, when I was a child*",
          "*ever, never, just, already, yet, so far, recently, for, since*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*for* و *since*",
        "en": "Using *for* and *since*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کلمه",
         "بعدش چه می‌آید",
         "نمونه"
        ],
        "rows": [
         [
          "*for*",
          "**طول** مدت",
          "*for two years, for a long time, for ten minutes*"
         ],
         [
          "*since*",
          "**نقطهٔ شروع**",
          "*since 2020, since Monday, since I was a child*"
         ]
        ]
       }
      },
      {
       "quote": [
        "*I have known him **for** five years.* — پنج سال است می‌شناسمش",
        "*I have known him **since** 2021.* — از سال 2021 می‌شناسمش"
       ]
      },
      {
       "p": "هر دو یک واقعیت را می‌گویند، از دو زاویه."
      },
      {
       "h": {
        "fa": "پرسیدن از مدت",
        "en": "Asking How Long"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*How long **have** you **lived** here?* — *I've lived here **for** three years.*"
       ]
      },
      {
       "p": "توجه: پاسخ هم باید حال کامل باشد. *I live here for three years* غلط است."
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "یک ماجرا، دو زمان",
     "content": [
      {
       "p": "در گفتار واقعی، این دو زمان معمولاً با هم به کار می‌روند و تقسیم کار روشنی دارند:"
      },
      {
       "quote": [
        "*I **have been** to Turkey. I **went** there **last summer** and I **stayed** for two weeks.*"
       ]
      },
      {
       "p": "**الگو:** با حال کامل **خبر را باز می‌کنی**، بعد با گذشتهٔ ساده **جزئیات را می‌گویی**. چون به‌محض اینکه سراغ جزئیات بروی، زمان مشخص می‌شود — و زمان مشخص یعنی گذشتهٔ ساده."
      },
      {
       "p": "این الگو را در هر مکالمه‌ای می‌شنوی و اگر یاد بگیری، طبیعی‌بودن انگلیسی‌ات جهش می‌کند."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L15]] گفتیم گذشتهٔ ساده «برای هر اتفاق تمام‌شده» است. **این ساده‌شده بود.**"
      },
      {
       "p": "قاعدهٔ کامل: گذشتهٔ ساده برای اتفاقی است که در یک **بازهٔ بستهٔ زمانی** رخ داده — بازه‌ای که دیگر تمام شده. حال کامل برای اتفاقی است که در یک **بازهٔ باز** رخ داده، بازه‌ای که هنوز ادامه دارد."
      },
      {
       "table": {
        "head": [
         "جمله",
         "بازه",
         "چرا"
        ],
        "rows": [
         [
          "*I saw him **this morning**.*",
          "بسته، اگر الان بعدازظهر است",
          "صبح تمام شده"
         ],
         [
          "*I **have seen** him **this morning**.*",
          "باز، اگر هنوز صبح است",
          "صبح ادامه دارد"
         ],
         [
          "*She **has written** three books.*",
          "باز",
          "هنوز زنده است و می‌تواند بیشتر بنویسد"
         ],
         [
          "*Shakespeare **wrote** many plays.*",
          "بسته",
          "دیگر نمی‌تواند بنویسد"
         ]
        ]
       }
      },
      {
       "p": "دو جملهٔ آخر بهترین نمونهٔ این تفاوت‌اند و نشان می‌دهند که این تصمیم فقط دستوری نیست؛ **معنایی** است."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-59",
         "wrong": "*I live here for five years.*",
         "right": "*I **have lived** here for five years.*",
         "why": "فارسی مدت را با حال می‌گوید",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حال ساده برای مدت ادامه‌دار — *I live here for five years*"
        },
        {
         "id": "G-60",
         "wrong": "*I have known him since five years.*",
         "right": "*…**for** five years.*",
         "why": "*since* نقطه می‌خواهد، نه طول",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*since* با طول زمان — *since five years*"
        },
        {
         "id": "G-61",
         "wrong": "*I have finished it last night.*",
         "right": "*I **finished** it last night.*",
         "why": "زمان مشخص گذشته",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حال کامل با *last night*"
        }
       ]
      },
      {
       "p": "`G-59` بارزترین انتقال منفی این جزوه است و مستقیماً از ساختار فارسی می‌آید. یادت باشد: **هر جمله‌ای که در فارسی با «… است که» شروع می‌شود، در انگلیسی حال کامل می‌خواهد.**"
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**پل یا جزیره.**"
      },
      {
       "p": "حال کامل یک **پل** است: از گذشته می‌آید و به همین لحظه وصل است. گذشتهٔ ساده یک **جزیره** است: در گذشته ایستاده و راهی به الان ندارد."
      },
      {
       "p": "و برای انتخاب: **زمانِ مشخص گفتی؟ جزیره. نگفتی؟ پل.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در گفتار سریع، تفاوت *I've seen* و *I seen* — که صورت غلط ولی رایجی در بعضی گویش‌هاست — تقریباً محو می‌شود. اما تفاوت *I've seen* و *I saw* کاملاً واضح است، چون فعل عوض شده."
      },
      {
       "p": "نکتهٔ عملی برای گوش‌دادن: به دنبال **صورت سوم فعل** بگرد، نه به دنبال *have*. آن *have* را ممکن است نشنوی، اما *seen* و *gone* و *done* را می‌شنوی — و همان‌ها به تو می‌گویند جمله حال کامل است."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L22.X01",
        "type": "B.recognize",
        "title": {
         "fa": "گذشتهٔ ساده یا حال کامل",
         "en": "Past Simple or Present Perfect?"
        },
        "items": [
         {
          "id": "G.L22.X01.01",
          "q": "I ___ (see) that film last week.",
          "a": [
           "saw"
          ],
          "why": "last week ← زمان مشخص"
         },
         {
          "id": "G.L22.X01.02",
          "q": "I ___ (never / see) that film.",
          "a": [
           "have never seen"
          ],
          "why": "بدون زمان مشخص ← حال کامل"
         },
         {
          "id": "G.L22.X01.03",
          "q": "She ___ (live) here since 2019.",
          "a": [
           "has lived"
          ],
          "why": "since ← بازهٔ باز"
         },
         {
          "id": "G.L22.X01.04",
          "q": "She ___ (live) in Yazd from 2010 to 2015.",
          "a": [
           "lived"
          ],
          "why": "from … to ← بازهٔ بسته"
         },
         {
          "id": "G.L22.X01.05",
          "q": "___ you ___ (finish) your homework yet?",
          "a": [
           "Have / finished"
          ],
          "why": "yet ← حال کامل"
         },
         {
          "id": "G.L22.X01.06",
          "q": "What time ___ you ___ (get) up this morning?",
          "a": [
           "did / get"
          ],
          "why": "this morning تمام شده"
         },
         {
          "id": "G.L22.X01.07",
          "q": "He ___ (work) in this company for ten years. He still works here.",
          "a": [
           "has worked"
          ],
          "why": "هنوز آنجا کار می‌کند"
         },
         {
          "id": "G.L22.X01.08",
          "q": "Shakespeare ___ (write) many plays.",
          "a": [
           "wrote"
          ],
          "why": "شکسپیر درگذشته ← بازهٔ بسته"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L22.X02",
        "type": "B.recognize",
        "title": {
         "fa": "*for* یا *since*",
         "en": "For or Since?"
        },
        "items": [
         {
          "id": "G.L22.X02.01",
          "q": "I have known him ___ five years.",
          "a": [
           "for"
          ],
          "why": "طول مدت"
         },
         {
          "id": "G.L22.X02.02",
          "q": "She has been ill ___ Monday.",
          "a": [
           "since"
          ],
          "why": "نقطهٔ شروع"
         },
         {
          "id": "G.L22.X02.03",
          "q": "We have lived here ___ 2018.",
          "a": [
           "since"
          ],
          "why": "سال ← نقطهٔ شروع"
         },
         {
          "id": "G.L22.X02.04",
          "q": "They have been married ___ a long time.",
          "a": [
           "for"
          ],
          "why": "a long time طول است"
         },
         {
          "id": "G.L22.X02.05",
          "q": "I haven't seen him ___ last summer.",
          "a": [
           "since"
          ],
          "why": "last summer نقطه است"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L22.X03",
        "type": "B.controlled",
        "title": {
         "fa": "سؤال بساز",
         "en": "Make Questions"
        },
        "items": [
         {
          "id": "G.L22.X03.01",
          "q": "*I have lived here for three years.* (How long…?)",
          "a": [
           "*How long have you lived here?*"
          ],
          "why": "پرسش از مدت ← حال کامل"
         },
         {
          "id": "G.L22.X03.02",
          "q": "*She has been to Turkey twice.* (How many times…?)",
          "a": [
           "*How many times has she been to Turkey?*"
          ],
          "why": "پرسش از تعداد دفعات"
         },
         {
          "id": "G.L22.X03.03",
          "q": "*He arrived at six.* (What time…?)",
          "a": [
           "*What time did he arrive?*"
          ],
          "why": "زمان مشخص ← گذشتهٔ ساده با did"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L22.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L22.X04.01",
          "q": "پنج سال است اینجا زندگی می‌کنم.",
          "pit": [
           "G-59"
          ],
          "a": [
           "*I have lived here for five years.*"
          ],
          "why": "`G-59` مدت ادامه‌دار ← حال کامل"
         },
         {
          "id": "G.L22.X04.02",
          "q": "پنج سال است او را می‌شناسم.",
          "pit": [
           "G-60"
          ],
          "a": [
           "*I have known him for five years.*"
          ],
          "why": "`G-60` مدت ← for، نه since",
          "accept": [
           "*I have known her for five years.*"
          ]
         },
         {
          "id": "G.L22.X04.03",
          "q": "دیشب تمامش کردم.",
          "pit": [
           "G-61"
          ],
          "a": [
           "*I finished it last night.*"
          ],
          "why": "`G-61` last night ← گذشتهٔ ساده"
         },
         {
          "id": "G.L22.X04.04",
          "q": "تا حالا دو بار ترکیه رفته‌ام.",
          "a": [
           "*I have been to Turkey twice.*"
          ],
          "why": "تجربه بدون زمان مشخص"
         },
         {
          "id": "G.L22.X04.05",
          "q": "چند وقت است انگلیسی می‌خوانی؟",
          "a": [
           "*How long have you studied English?*"
          ],
          "why": "`G-59` How long با حال کامل",
          "pit": [
           "G-59"
          ]
         },
         {
          "id": "G.L22.X04.06",
          "q": "او از دوشنبه مریض بوده است.",
          "a": [
           "*She has been ill since Monday.*"
          ],
          "why": "`G-60` Monday نقطهٔ شروع ← since",
          "pit": [
           "G-60"
          ],
          "accept": [
           "*He has been ill since Monday.*"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L22.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "شش جفت جمله بنویس. در هر جفت، یک جمله با حال کامل خبر بده و بعد با گذشتهٔ ساده جزئیاتش را بگو."
         },
         {
          "p": "نمونه: *I've been to Kish. I went there in 2023 and stayed for a week.*"
         }
        ],
        "items": [],
        "sample": [
         "*I've been to Kish. I went there in 2023 and stayed for a week.*",
         "*I've broken my arm. It happened when I was nine.*",
         "*I've read that book. I read it last summer.*",
         "*I've met a famous player. I saw him at the stadium two years ago.*",
         "*I've lost my phone before. I found it the next day.*",
         "*I've cooked for my family. I made rice and chicken last Friday.*"
        ],
        "sampleWhy": [
         "*been* برای خبر، *went* برای جزئیات",
         "به‌محض آمدن زمان مشخص، زمان فعل عوض می‌شود",
         "read در گذشته همان املا را دارد",
         "two years ago ← گذشتهٔ ساده",
         "once تعداد دفعات، بدون زمان مشخص",
         "last Friday ← گذشتهٔ ساده"
        ],
        "sampleNote": "الگوی ثابت: خبر با حال کامل، جزئیات با گذشتهٔ ساده"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**زندگی‌نامهٔ کوتاه خودت را بنویس.** دوازده جمله. با حال کامل بگو چه چیزهایی تا حالا تجربه کرده‌ای و چقدر است که کارهایی را انجام می‌دهی، و با گذشتهٔ ساده جزئیات مهم را اضافه کن."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.for",
         "en": "for",
         "fa": "به مدت",
         "pos": "prep",
         "theme": "TH.function",
         "note": "با طول زمان"
        },
        {
         "id": "V.since",
         "en": "since",
         "fa": "از",
         "pos": "prep",
         "theme": "TH.function",
         "note": "با نقطهٔ شروع"
        },
        {
         "id": "V.how-long",
         "en": "How long…?",
         "fa": "چه مدت؟",
         "pos": "phr",
         "theme": "TH.time",
         "note": "با حال کامل"
        },
        {
         "ref": "V.twice",
         "note": "*three times*"
        },
        {
         "ref": "V.still",
         "note": "در جملهٔ مثبت"
        },
        {
         "ref": "V.ago",
         "note": "فقط با گذشتهٔ ساده"
        },
        {
         "id": "V.move",
         "en": "move",
         "fa": "نقل مکان کردن",
         "pos": "v",
         "theme": "TH.home",
         "note": "*moved to Tehran*"
        },
        {
         "id": "V.graduate",
         "en": "graduate",
         "fa": "فارغ‌التحصیل شدن",
         "pos": "v",
         "theme": "TH.school",
         "note": "*graduate from*"
        },
        {
         "id": "V.change",
         "en": "change",
         "fa": "تغییر کردن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "—"
        },
        {
         "id": "V.improve",
         "en": "improve",
         "fa": "بهتر شدن",
         "pos": "v",
         "theme": "TH.school",
         "note": "—"
        },
        {
         "id": "V.grow-up",
         "en": "grow up",
         "fa": "بزرگ شدن",
         "pos": "phr",
         "theme": "TH.people",
         "note": "*grew – grown*"
        },
        {
         "id": "V.get-married",
         "en": "get married",
         "fa": "ازدواج کردن",
         "pos": "phr",
         "theme": "TH.people",
         "note": "بدون *with*"
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "نکته"
       ]
      }
     ]
    },
    {
     "block": "ai",
     "content": [
      {
       "prompt": {
        "pattern": "AI-3",
        "en": [
         "I'll send you 8 Persian sentences and my English translation of each.",
         "Focus only on: present perfect vs past simple, and for vs since.",
         "For each: show my English, then the natural English, then explain in Persian in one line why that tense is correct.",
         "Don't translate anything before I try."
        ],
        "what": "ترجمه‌هایت را از نظر انتخاب بین حال کامل و گذشتهٔ ساده، و *for* و *since* بررسی می‌کند.",
        "give": "هشت جملهٔ فارسی بنویس که بعضی‌شان زمان مشخص گذشته دارند و بعضی مدتِ ادامه‌دار («پنج سال است…»)، و ترجمه‌شان کن.",
        "output": "برای هر جمله: ترجمهٔ تو، انگلیسی طبیعی، و یک سطر دلیل به فارسی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "بگویی کدام نشانه‌ها گذشتهٔ ساده می‌خواهند و کدام حال کامل.",
        "تفاوت *for* و *since* را با دو جمله نشان دهی.",
        "یک خبر را با حال کامل بدهی و جزئیاتش را با گذشتهٔ ساده.",
        "بگویی چرا *I live here for five years* غلط است.",
        "تفاوت *She has written three books* و *Shakespeare wrote many plays* را توضیح دهی."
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
   "id": "G04.REV",
   "title": {
    "fa": "مرور سوم",
    "en": "Review 3"
   },
   "content": [
    {
     "p": "هشت درس تمام شد، و حالا زمان را در اختیار داری: می‌توانی دربارهٔ گذشته روایت کنی، صحنه بسازی، از برنامه‌های آینده بگویی، تجربه‌هایت را تعریف کنی و چیزها را با هم مقایسه کنی."
    },
    {
     "p": "روی نردبان [[sec:G01.S05]]، پلهٔ بند ساخته شد: دو بند مستقل کنار هم. [[file:G05]] بند وابسته را درون جمله می‌برد."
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
       "چه چیزی داری"
      ],
      "rows": [
       [
        "گذشته",
        "گذشتهٔ ساده، فعل‌های بی‌قاعده، گذشتهٔ استمراری"
       ],
       [
        "آینده",
        "*will* و *be going to*"
       ],
       [
        "حال کامل",
        "تجربه، مدت، *for* و *since*"
       ],
       [
        "مقایسه",
        "صفت مقایسه‌ای و عالی"
       ],
       [
        "اتصال",
        "جملهٔ همپایه و ویرگول"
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
      "id": "G04.REV.X01",
      "type": "B.error",
      "title": {
       "fa": "خطاها را پیدا کن و درست کن",
       "en": "Find and Fix the Mistakes"
      },
      "items": [
       {
        "id": "G04.REV.X01.01",
        "q": "*I was go to school yesterday.*",
        "a": [
         "*I went to school yesterday.*"
        ],
        "why": "`G-39` be با فعل اصلی"
       },
       {
        "id": "G04.REV.X01.02",
        "q": "*I didn't went to the party.*",
        "a": [
         "*I didn't go to the party.*"
        ],
        "why": "`G-42` گذشته بعد از didn't"
       },
       {
        "id": "G04.REV.X01.03",
        "q": "*Did you saw the film?*",
        "a": [
         "*Did you see the film?*"
        ],
        "why": "`G-43` گذشته بعد از Did"
       },
       {
        "id": "G04.REV.X01.04",
        "q": "*The phone rang, while I was reading.*",
        "a": [
         "*The phone rang while I was reading.*"
        ],
        "why": "`G-46` ویرگول اضافه"
       },
       {
        "id": "G04.REV.X01.05",
        "q": "*I will to call you tomorrow.*",
        "a": [
         "*I will call you tomorrow.*"
        ],
        "why": "`G-47` to بعد از will"
       },
       {
        "id": "G04.REV.X01.06",
        "q": "*My brother is taller from me.*",
        "a": [
         "*My brother is taller than me.*"
        ],
        "why": "`G-50` from به‌جای than"
       },
       {
        "id": "G04.REV.X01.07",
        "q": "*She is best student in our class.*",
        "a": [
         "*She is the best student in our class.*"
        ],
        "why": "`G-52` بدون the"
       },
       {
        "id": "G04.REV.X01.08",
        "q": "*Because I was tired, so I went home.*",
        "a": [
         "*I was tired, so I went home.*"
        ],
        "why": "`G-53` *because* و *so* با هم نمی‌آیند؛ یکی را نگه دار",
        "accept": [
         "*I went home because I was tired.*"
        ]
       },
       {
        "id": "G04.REV.X01.09",
        "q": "*I was hungry, I ate a sandwich.*",
        "a": [
         "*I was hungry, so I ate a sandwich.*"
        ],
        "why": "`G-54` چسباندن با ویرگول"
       },
       {
        "id": "G04.REV.X01.10",
        "q": "*I have seen him yesterday.*",
        "a": [
         "*I saw him yesterday.*"
        ],
        "why": "`G-56` زمان مشخص گذشته"
       },
       {
        "id": "G04.REV.X01.11",
        "q": "*I have went to Isfahan twice.*",
        "a": [
         "*I have been to Isfahan twice.*"
        ],
        "why": "`G-57` صورت سوم — و چون رفته‌ای و برگشته‌ای، *been*"
       },
       {
        "id": "G04.REV.X01.12",
        "q": "*I haven't yet finished my homework.*",
        "a": [
         "*I haven't finished my homework yet.*"
        ],
        "why": "`G-58` جای yet"
       },
       {
        "id": "G04.REV.X01.13",
        "q": "*I live here for five years.*",
        "a": [
         "*I have lived here for five years.*"
        ],
        "why": "`G-59` مدت ادامه‌دار"
       },
       {
        "id": "G04.REV.X01.14",
        "q": "*I have known him since five years.*",
        "a": [
         "*I have known him for five years.*"
        ],
        "why": "`G-60` for، نه since"
       }
      ]
     }
    },
    {
     "band": {
      "id": "G04.REV.X02",
      "type": "B.controlled",
      "title": {
       "fa": "زمان و ساختار درست",
       "en": "The Right Tense and Form"
      },
      "items": [
       {
        "id": "G04.REV.X02.01",
        "q": "I ___ (go) to the cinema last night.",
        "a": [
         "went"
        ],
        "why": "last night ← گذشتهٔ ساده"
       },
       {
        "id": "G04.REV.X02.02",
        "q": "While I ___ (study), my phone rang.",
        "a": [
         "was studying"
        ],
        "why": "صحنهٔ در جریان با while"
       },
       {
        "id": "G04.REV.X02.03",
        "q": "Tomorrow I ___ (visit) my grandmother. We planned it last week.",
        "a": [
         "am going to visit"
        ],
        "why": "برنامهٔ از پیش تعیین‌شده"
       },
       {
        "id": "G04.REV.X02.04",
        "q": "— The phone is ringing. — I ___ (answer) it.",
        "a": [
         "will answer (*I'll answer*)"
        ],
        "why": "تصمیم همین لحظه"
       },
       {
        "id": "G04.REV.X02.05",
        "q": "She ___ (work) in a bank. She likes her job.",
        "a": [
         "works"
        ],
        "why": "وضعیت پایدار، بدون مدت ← حال ساده"
       },
       {
        "id": "G04.REV.X02.06",
        "q": "She ___ (work) here since 2019.",
        "a": [
         "has worked"
        ],
        "why": "since ← بازهٔ باز"
       },
       {
        "id": "G04.REV.X02.07",
        "q": "I ___ (see) that film last week.",
        "a": [
         "saw"
        ],
        "why": "last week ← بازهٔ بسته"
       }
      ],
      "intro": [
       {
        "p": "فعل داخل پرانتز را به صورت درست بنویس. گاهی به بیش از یک کلمه نیاز داری."
       }
      ]
     }
    },
    {
     "band": {
      "id": "G04.REV.X03",
      "type": "B.backtrans",
      "title": {
       "fa": "ترجمهٔ معکوس",
       "en": "Back-translation"
      },
      "items": [
       {
        "id": "G04.REV.X03.01",
        "q": "دیروز به سینما رفتم.",
        "a": [
         "*I went to the cinema yesterday.*"
        ],
        "why": "زمان مشخص گذشته ← ساده"
       },
       {
        "id": "G04.REV.X03.02",
        "q": "داشتم غذا می‌پختم که او آمد.",
        "a": [
         "*I was cooking when he came.*"
        ],
        "why": "`G-45` صحنه + اتفاق کوتاه",
        "pit": [
         "G-45"
        ],
        "accept": [
         "*I was cooking when she came.*"
        ]
       },
       {
        "id": "G04.REV.X03.03",
        "q": "فردا به مشهد می‌روم.",
        "a": [
         "*Tomorrow I'm going to Mashhad.*"
        ],
        "why": "`G-49` برنامه ← going to",
        "pit": [
         "G-49"
        ]
       },
       {
        "id": "G04.REV.X03.04",
        "q": "این کتاب از آن یکی جالب‌تر است.",
        "a": [
         "*This book is more interesting than that one.*"
        ],
        "why": "`G-50` `G-51` سه هجا ← more … than",
        "pit": [
         "G-50",
         "G-51"
        ]
       },
       {
        "id": "G04.REV.X03.05",
        "q": "خسته بودم، پس زود خوابیدم.",
        "a": [
         "*I was tired, so I went to bed early.*"
        ],
        "why": "`G-53` نتیجه ← ویرگول + so",
        "pit": [
         "G-53"
        ]
       },
       {
        "id": "G04.REV.X03.06",
        "q": "پنج سال است اینجا زندگی می‌کنم.",
        "a": [
         "*I have lived here for five years.*"
        ],
        "why": "`G-59` مدت ادامه‌دار ← for",
        "pit": [
         "G-59"
        ]
       }
      ]
     }
    },
    {
     "band": {
      "id": "G04.REV.X04",
      "type": "B.free",
      "title": {
       "fa": "تولید آزاد",
       "en": "Free Production"
      },
      "intro": [
       {
        "p": "یک ماجرای واقعی از زندگی‌ات را در بیست جمله تعریف کن. باید در آن باشد: صحنه‌سازی با گذشتهٔ استمراری، اتفاق‌ها با گذشتهٔ ساده، دست‌کم دو مقایسه، دو قید تکرار، سه جملهٔ همپایه، و یک جمله دربارهٔ آینده."
       }
      ],
      "items": [],
      "sample": [
       "*Two years ago my family moved to a new city.*",
       "*It was summer and the weather was very hot.*",
       "*I was sitting in the car when I saw our new house.*",
       "*It was smaller than our old house, but it was newer.*",
       "*I have lived here for two years now.*",
       "*I have made three good friends.*",
       "*I usually walk to school with them.*",
       "*We often play football after class.*",
       "*I never go out on exam days.*",
       "*Right now I am studying for my English test.*",
       "*My sister is watching TV, so the room is noisy.*",
       "*I can study better in the morning.*",
       "*Next month we are going to visit our old city.*",
       "*I think I will meet my old friends.*"
      ],
      "sampleWhy": [
       "گذشتهٔ ساده برای اتفاق",
       "صحنه با was، اتفاق با ساده",
       "گذشتهٔ استمراری قطع‌شده با when",
       "دو مقایسه در یک جمله",
       "for + مدت",
       "تجربه تا الان",
       "قید تکرار قبل از فعل اصلی",
       "قید تکرار",
       "never خودش منفی است",
       "right now ← استمراری",
       "so دو بند مستقل را وصل می‌کند",
       "can + شکل ساده، و قید مقایسه‌ای",
       "برنامهٔ آینده",
       "پیش‌بینی با will"
      ],
      "sampleNote": "بخشی از یک متن بلندتر"
     }
    },
    {
     "h": {
      "fa": "🤖 مرور با هوش مصنوعی",
      "en": "AI Review"
     },
     "lvl": 3
    },
    {
     "prompt": {
      "pattern": "AI-6",
      "en": [
       "Give me a 20-question quiz, one question at a time, on: past simple, irregular verbs, past continuous, will and going to, comparatives and superlatives, compound sentences, present perfect, present perfect vs past simple..",
       "Wait for my answer before the next question.",
       "After each answer, say only correct or incorrect, plus one short line in Persian.",
       "At the end, tell me which three topics I should review."
      ],
      "what": "یک آزمون مرور از کل همین جزوه می‌گیرد، سؤال به سؤال، تا ببینی کدام موضوع هنوز محکم نشده.",
      "give": "به هر سؤال جواب بده و منتظر سؤال بعدی بمان. اگر جواب را نمی‌دانی، حدس بزن — حدس غلط هم داده است.",
      "output": "بازخورد کوتاه برای هر جواب، و در پایان سه موضوعی که باید مرور کنی."
     }
    },
    {
     "key": true
    }
   ]
  },
  {
   "type": "prose",
   "id": "G04.IDX",
   "derived": true,
   "title": {
    "fa": "نمایهٔ دام‌های فارسی",
    "en": "Persian Pitfall Index"
   },
   "content": [
    {
     "p": "بعد از هر تمرین، کدهایی را که در آن‌ها خطا کردی یادداشت کن. بعد از چند هفته، دو یا سه کد پرتکرار پیدا می‌کنی: آن‌ها الگوی خطای شخصی توست و ارزش تمرین اختصاصی دارند."
    },
    {
     "derived": "pitfallIndex",
     "scope": "G04"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G04.TRK",
   "derived": true,
   "title": {
    "fa": "جدول مرور",
    "en": "Review Tracker"
   },
   "content": [
    {
     "p": "قانون دوم ([[sec:G01.S14]]) بدون این جدول فقط یک توصیهٔ خوب است. هر بار که درسی را مرور کردی، تاریخش را بنویس. مرور اول یک روز بعد، دومی یک هفته بعد، سومی یک ماه بعد."
    },
    {
     "derived": "reviewTracker",
     "scope": "G04"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G04.SMP",
   "title": {
    "fa": "چه چیزی هنوز نگفته‌ایم",
    "en": "What We Simplified"
   },
   "content": [
    {
     "p": "در این جزوه هم چند قاعده را عمداً ناتمام گذاشتیم:"
    },
    {
     "table": {
      "head": [
       "موضوع",
       "آنچه گفتیم",
       "آنچه هنوز نگفته‌ایم"
      ],
      "rows": [
       [
        "گذشتهٔ ساده و بی‌قاعده",
        "صورت دوم و سوم فعل",
        "کار صورت سوم در مجهول: *was built* ([[lesson:G.L28]])"
       ],
       [
        "*will*",
        "پیش‌بینی، تصمیم و قول",
        "*will* در بند *if* نمی‌آید ([[lesson:G.L25]])"
       ],
       [
        "اتصال جمله‌ها",
        "دو بند مستقل با `FANBOYS`، و *when* و *while*",
        "بند وابسته با *although* و *unless* ([[lesson:G.L25]])، و بند موصولی و اسمی ([[lessons:G.L26,G.L27]])"
       ],
       [
        "فعل بعد از فعل",
        "*will*, *can* و *be going to* + صورت ساده",
        "مصدر با *to* و صورت *-ing* ([[lesson:G.L24]])"
       ],
       [
        "مجهول",
        "نداشتیم",
        "*be* + صورت سوم ([[lesson:G.L28]])"
       ]
      ]
     }
    },
    {
     "p": "**آماده‌ای؟** [[file:G05]] با فعل‌هایی شروع می‌شود که توصیه و قانون می‌سازند: *You should see a doctor.*"
    }
   ]
  }
 ],
 "meta": {
  "id": "G04",
  "kind": "handbook",
  "series": "G",
  "version": "2.0.1",
  "intro": []
 }
});
