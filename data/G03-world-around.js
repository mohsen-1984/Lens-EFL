/* G03-world-around.js — داده‌های جزوه. ویرایش فقط در همین فایل؛ Markdown از آن ساخته می‌شود. */
window.EFL = window.EFL || {};
(EFL.parts = EFL.parts || []).push({
 "file": "G03",
 "part": 1,
 "of": 1,
 "units": [
  {
   "type": "prose",
   "id": "G03.PREREQ",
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
     "scope": "G03"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G03.CODES",
   "title": {
    "fa": "دربارهٔ کدهای دام",
    "en": "About the Pitfall Codes"
   },
   "content": [
    {
     "derived": "codesNote",
     "scope": "G03"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G03.NEW",
   "title": {
    "fa": "نشان تازه",
    "en": "A New Marker"
   },
   "content": [
    {
     "p": "از این جزوه به بعد، بخش 📈 **قاعدهٔ کامل‌تر** را می‌بینی. آنجا سراغ قاعده‌هایی می‌رویم که در [[file:G02]] عمداً ساده گفته بودیم و حالا وقتش رسیده که کامل شوند. این ساده‌سازی‌ها اشتباه نبودند؛ پله بودند."
    }
   ]
  },
  {
   "type": "lesson",
   "id": "G.L08",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا سه کار می‌توانستی بکنی: خبر بدهی، نفی کنی، بپرسی. این درس کار چهارم را اضافه می‌کند: **بخواهی**. دستور، دستورالعمل، راهنمایی و تعارف — همه با جملهٔ امری ساخته می‌شوند."
      },
      {
       "p": "**چرا حالا؟** دو دلیل. اول اینکه جملهٔ امری ساده‌ترین ساختار کل انگلیسی است و بعد از سه درس نسبتاً سنگین، یک نفس راحت است. دوم و مهم‌تر: حالا که هر چهار نوع جمله را دیده‌ای، وقتش است که تصویر کامل را کنار هم بگذاریم."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L05]] (شکل سادهٔ فعل) و [[lesson:G.L06]] (منفی‌سازی). این درس [[sec:G01.S07]] جزوه مبانی را عملی می‌کند و مبنای [[lesson:G.L29]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دستور و راهنمایی بدهی، دستورالعمل بنویسی، مؤدبانه چیزی بخواهی، و چهار نوع جمله را از هم تشخیص دهی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "جملهٔ امری تنها جایی است که فارسی و انگلیسی به‌طرز خوشایندی شبیه‌اند: **هر دو فاعل را حذف می‌کنند.**"
      },
      {
       "quote": [
        "«بنشین.» — *Sit down.*",
        "«در را ببند.» — *Close the door.*"
       ]
      },
      {
       "p": "پس این یکی از نوع **همسان** است و کار تو آسان می‌شود. اما دقیقاً به همین دلیل یک خطر پنهان دارد: چون در فارسی همه‌جا فاعل حذف می‌شود، ذهنت وسوسه می‌شود این آزادی را به جمله‌های دیگر هم تعمیم دهد. یادت باشد این استثناست، نه قاعده."
      },
      {
       "p": "تفاوت واقعی جای دیگری است: فارسی برای امری، فعل را صرف می‌کند («ببند»، «ببندید») و می‌تواند با آن ادب را نشان دهد. انگلیسی این کار را نمی‌کند و ادب را با کلمه‌های جداگانه می‌سازد."
      },
      {
       "p": "یک چیز دیگر هم در جملهٔ امری فارسی هست: فعل به‌تنهایی یک جملهٔ کامل است — «برو!»، «بیا!»، «بگو!». انگلیسی هم همین را دارد: *Go!*، *Come!*، *Tell me!* — و فاعلِ پنهانِ هر دو «تو»ست. فرقش جای دیگری است: در فارسی **هر** فعل صرف‌شده‌ای می‌تواند به‌تنهایی جمله باشد — «می‌روم» یک جملهٔ کامل است — ولی در انگلیسی فقط جملهٔ امری این امتیاز را دارد. برای همین *Go.* به‌تنهایی فقط «برو» معنا می‌دهد؛ «می‌روم» می‌شود *I go.*"
      },
      {
       "p": "و ادب: فارسی با «ببند» و «ببندید» نشان می‌دهد با چه کسی حرف می‌زنی. انگلیسی فقط یک صورت دارد — *Close the door* هم به دوستت گفته می‌شود و هم به معلمت — پس ادب را با کلمه‌های جدا می‌سازد. همان *you* واحدی که در [[lesson:G.L03]] دیدی."
      }
     ],
     "contrast": [
      "CT.absentFa"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "**Close** the door.",
        "**Don't** open the window.",
        "**Let's** go home.",
        "**Please** sit down."
       ]
      },
      {
       "p": "سؤال: در این چهار جمله، فاعل کجاست؟ و شکل فعل با کدام صورتی که قبلاً دیده‌ای یکی است؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "ساختار امری",
        "en": "The Imperative Pattern"
       },
       "lvl": 4
      },
      {
       "p": "**مثبت:** فقط شکل سادهٔ فعل، بدون فاعل و بدون هیچ کمکی."
      },
      {
       "quote": [
        "*Open your books. · Come here. · Be careful.*"
       ]
      },
      {
       "p": "**منفی:** *Don't* + شکل سادهٔ فعل. اینجا *don't* برای همه یکسان است، چون اصلاً فاعلی در کار نیست."
      },
      {
       "quote": [
        "*Don't open the window. · Don't be late.*"
       ]
      },
      {
       "p": "**پیشنهاد گروهی:** *Let's* + شکل سادهٔ فعل. یعنی «بیا با هم…»."
      },
      {
       "quote": [
        "*Let's go. · Let's not talk about it.*"
       ]
      },
      {
       "h": {
        "fa": "مؤدب‌کردن",
        "en": "Making It Polite"
       },
       "lvl": 4
      },
      {
       "p": "انگلیسی ادب را با فعل نمی‌سازد، با افزودن کلمه:"
      },
      {
       "table": {
        "head": [
         "صورت",
         "لحن"
        ],
        "rows": [
         [
          "*Sit down.*",
          "خنثی تا خشک"
         ],
         [
          "*Please sit down.*",
          "مؤدب"
         ],
         [
          "*Sit down, please.*",
          "مؤدب"
         ],
         [
          "*Could you sit down, please?*",
          "بسیار مؤدب — [[lesson:G.L14]]"
         ]
        ]
       }
      },
      {
       "p": "صورت آخر دیگر جملهٔ امری نیست، جملهٔ پرسشی است. آن را در [[lesson:G.L14]] با *can* و در [[lesson:G.L29]] کامل می‌کنیم. فعلاً بدان که **جملهٔ امری خالی، در انگلیسی می‌تواند تند به نظر برسد** — تندتر از چیزی که در فارسی حس می‌کنی."
      },
      {
       "h": {
        "fa": "چهار نوع جمله بر اساس کارکرد",
        "en": "Four Sentence Types by Function"
       },
       "lvl": 4
      },
      {
       "p": "حالا هر چهار نوع را دیده‌ای:"
      },
      {
       "table": {
        "head": [
         "نوع",
         "فارسی",
         "نمونه",
         "نشانهٔ پایانی"
        ],
        "rows": [
         [
          "Declarative",
          "خبری",
          "*She reads books.*",
          "`.`"
         ],
         [
          "Interrogative",
          "پرسشی",
          "*Does she read books?*",
          "`?`"
         ],
         [
          "Imperative",
          "امری",
          "*Read this book.*",
          "`.` یا `!`"
         ],
         [
          "Exclamative",
          "تعجبی",
          "*What a great book!*",
          "`!`"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "جملهٔ تعجبی",
        "en": "Exclamatives"
       },
       "lvl": 4
      },
      {
       "p": "دو الگوی ساده دارد:"
      },
      {
       "table": {
        "head": [
         "الگو",
         "نمونه"
        ],
        "rows": [
         [
          "*What + a/an + صفت + اسم مفرد*",
          "*What a beautiful day!*"
         ],
         [
          "*How + صفت*",
          "*How beautiful!*"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "امری یا خبری؟",
     "content": [
      {
       "p": "بعضی جمله‌ها با یک کلمه از هم فاصله می‌گیرند و معنایشان کاملاً عوض می‌شود:"
      },
      {
       "table": {
        "head": [
         "جمله",
         "نوع",
         "معنی"
        ],
        "rows": [
         [
          "*You close the door.*",
          "خبری",
          "تو در را می‌بندی"
         ],
         [
          "*Close the door.*",
          "امری",
          "در را ببند"
         ],
         [
          "*Don't you close the door?*",
          "پرسشی",
          "مگر در را نمی‌بندی؟"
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
         "id": "G-21",
         "wrong": "*You sit down.* (به‌قصد امر)",
         "right": "*Sit down.*",
         "why": "افزودن فاعل به جملهٔ امری",
         "source": "SRC.developmental",
         "short": "فاعل در جملهٔ امری — *You sit down*"
        },
        {
         "id": "G-22",
         "wrong": "*Not open the window.*",
         "right": "***Don't** open the window.*",
         "why": "فارسی امری منفی را با پیشوند می‌سازد",
         "source": "SRC.transfer",
         "contrast": "CT.absentFa",
         "short": "امری منفی بدون *don't* — *Not open*"
        }
       ]
      },
      {
       "p": "`G-21` جالب است چون خطای عکسِ چیزی است که انتظار داری. در همهٔ درس‌های قبل، مشکل **حذف** فاعل بود؛ اینجا مشکل **افزودن** آن است. علتش این است که هنگام ترجمهٔ ذهنی از «شما بنشینید»، ضمیر احترام‌آمیز فارسی به انگلیسی منتقل می‌شود — جایی که نه لازم است و نه مؤدبانه‌تر."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**جملهٔ امری، جمله‌ای است که صندلی فاعلش عمداً خالی گذاشته شده — چون مخاطب، خودش روی آن نشسته.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در جملهٔ امری، آهنگ صدا در پایان **پایین** می‌آید — درست مثل سؤال Wh-. اگر بالا برود، جمله شبیه سؤال یا التماس به گوش می‌رسد."
      },
      {
       "p": "و *Don't* در امری منفی معمولاً تکیه می‌گیرد، چون همان کلمه‌ای است که کل معنا را برمی‌گرداند: ***DON'T** touch that.*"
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L08.X01",
        "type": "B.controlled",
        "title": {
         "fa": "امری بساز",
         "en": "Make Imperatives"
        },
        "items": [
         {
          "id": "G.L08.X01.01",
          "q": "(open) ___ your books, please.",
          "a": [
           "Open"
          ],
          "why": "شکل ساده، بدون فاعل"
         },
         {
          "id": "G.L08.X01.02",
          "q": "(not / run) ___ in the corridor.",
          "a": [
           "Don't run"
          ],
          "why": "امری منفی با Don't"
         },
         {
          "id": "G.L08.X01.03",
          "q": "(be) ___ quiet!",
          "a": [
           "Be"
          ],
          "why": "be هم شکل ساده می‌گیرد"
         },
         {
          "id": "G.L08.X01.04",
          "q": "(not / forget) ___ your keys.",
          "a": [
           "Don't forget"
          ],
          "why": "Don't + شکل ساده"
         },
         {
          "id": "G.L08.X01.05",
          "q": "(let's) ___ go to the park.",
          "a": [
           "Let's"
          ],
          "why": "پیشنهاد گروهی"
         },
         {
          "id": "G.L08.X01.06",
          "q": "(turn) ___ left at the corner.",
          "a": [
           "Turn"
          ],
          "why": "امری راهنمایی مسیر"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L08.X02",
        "type": "B.controlled",
        "title": {
         "fa": "نوع جمله را بگو",
         "en": "Name the Sentence Type"
        },
        "intro": [
         {
          "p": "خبری، پرسشی، امری یا تعجبی؟"
         }
        ],
        "items": [
         {
          "id": "G.L08.X02.01",
          "q": "*Where is my bag?*",
          "a": [
           "پرسشی"
          ],
          "why": "کلمهٔ پرسشی و علامت سؤال"
         },
         {
          "id": "G.L08.X02.02",
          "q": "*Don't touch that.*",
          "a": [
           "امری"
          ],
          "why": "بدون فاعل، با Don't"
         },
         {
          "id": "G.L08.X02.03",
          "q": "*She works in a hospital.*",
          "a": [
           "خبری"
          ],
          "why": "فاعل و فعل، خبر می‌دهد"
         },
         {
          "id": "G.L08.X02.04",
          "q": "*What a beautiful garden!*",
          "a": [
           "تعجبی"
          ],
          "why": "الگوی What a…!"
         },
         {
          "id": "G.L08.X02.05",
          "q": "*Are you ready?*",
          "a": [
           "پرسشی"
          ],
          "why": "وارونگی با be"
         },
         {
          "id": "G.L08.X02.06",
          "q": "*Please close the window.*",
          "a": [
           "امری"
          ],
          "why": "please امری را مؤدب می‌کند"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L08.X03",
        "type": "B.controlled",
        "title": {
         "fa": "نشانهٔ پایانی درست را بگذار",
         "en": "Add the Right End Mark"
        },
        "items": [
         {
          "id": "G.L08.X03.01",
          "q": "*How old are you* ___",
          "a": [
           "?"
          ],
          "why": "سؤال Wh-"
         },
         {
          "id": "G.L08.X03.02",
          "q": "*Sit down, please* ___",
          "a": [
           "."
          ],
          "why": "امری مؤدب"
         },
         {
          "id": "G.L08.X03.03",
          "q": "*What a great idea* ___",
          "a": [
           "!"
          ],
          "why": "جملهٔ تعجبی"
         },
         {
          "id": "G.L08.X03.04",
          "q": "*My father is a doctor* ___",
          "a": [
           "."
          ],
          "why": "جملهٔ خبری"
         },
         {
          "id": "G.L08.X03.05",
          "q": "*Don't be late* ___",
          "a": [
           "`.` یا `!`"
          ],
          "why": "امری؛ با تأکید علامت تعجب"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L08.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L08.X04.01",
          "q": "لطفاً بنشینید.",
          "pit": [
           "G-21"
          ],
          "a": [
           "*Please sit down.*"
          ],
          "why": "`G-21` فاعل در امری نمی‌آید"
         },
         {
          "id": "G.L08.X04.02",
          "q": "پنجره را باز نکن.",
          "pit": [
           "G-22"
          ],
          "a": [
           "*Don't open the window.*"
          ],
          "why": "`G-22` منفی با Don't"
         },
         {
          "id": "G.L08.X04.03",
          "q": "بیا برویم خانه. *(let's)*",
          "a": [
           "*Let's go home.*"
          ],
          "why": "پیشنهاد گروهی با Let's"
         },
         {
          "id": "G.L08.X04.04",
          "q": "مواظب باش! *(be)*",
          "a": [
           "*Be careful!*"
          ],
          "why": "be در امری شکل ساده"
         },
         {
          "id": "G.L08.X04.05",
          "q": "چه روز قشنگی! *(تعجبی)*",
          "a": [
           "*What a beautiful day!*"
          ],
          "why": "What + a + صفت + اسم"
         },
         {
          "id": "G.L08.X04.06",
          "q": "کلیدهایت را فراموش نکن.",
          "pit": [
           "G-22"
          ],
          "a": [
           "*Don't forget your keys.*"
          ],
          "why": "`G-22` Not به‌تنهایی کافی نیست"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L08.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "یک دستورالعمل ساده در شش مرحله بنویس: چطور یک فنجان چای درست کنیم. همهٔ جمله‌ها امری باشند."
         }
        ],
        "items": [],
        "sample": [
         "*Boil some water. Put a tea bag in the cup. Add the hot water. Wait three minutes. Take out the tea bag. Add sugar and drink it.*"
        ],
        "sampleWhy": [
         "همهٔ جمله‌ها امری و به ترتیب مرحله‌ها"
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک راهنمای مسیر بنویس.** فرض کن کسی از تو می‌پرسد چطور از خانه‌ات به نزدیک‌ترین مغازه برود. شش تا هشت جملهٔ امری، با ترتیب درست."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.open",
         "en": "open",
         "fa": "باز کردن",
         "pos": "v",
         "theme": "TH.actions",
         "ant": [
          "close"
         ]
        },
        {
         "id": "V.turn",
         "en": "turn",
         "fa": "پیچیدن، چرخاندن",
         "pos": "v",
         "theme": "TH.travel"
        },
        {
         "id": "V.left",
         "en": "left",
         "fa": "چپ",
         "pos": "adv",
         "theme": "TH.travel",
         "ant": [
          "right"
         ]
        },
        {
         "id": "V.straight",
         "en": "straight",
         "fa": "مستقیم",
         "pos": "adv",
         "theme": "TH.travel"
        },
        {
         "id": "V.corner",
         "en": "corner",
         "fa": "گوشه، نبش",
         "pos": "n",
         "theme": "TH.city"
        },
        {
         "id": "V.careful",
         "en": "careful",
         "fa": "مواظب",
         "pos": "adj",
         "theme": "TH.feelings",
         "ant": [
          "careless"
         ]
        },
        {
         "id": "V.quiet",
         "en": "quiet",
         "fa": "ساکت",
         "pos": "adj",
         "theme": "TH.describing",
         "ant": [
          "noisy"
         ]
        },
        {
         "id": "V.wait",
         "en": "wait",
         "fa": "صبر کردن",
         "pos": "v",
         "theme": "TH.actions"
        },
        {
         "id": "V.follow",
         "en": "follow",
         "fa": "دنبال کردن",
         "pos": "v",
         "theme": "TH.actions"
        },
        {
         "id": "V.add",
         "en": "add",
         "fa": "اضافه کردن",
         "pos": "v",
         "theme": "TH.actions"
        },
        {
         "id": "V.keys",
         "en": "keys",
         "fa": "کلیدها",
         "pos": "n",
         "theme": "TH.home"
        },
        {
         "id": "V.corridor",
         "en": "corridor",
         "fa": "راهرو",
         "pos": "n",
         "theme": "TH.home",
         "syn": [
          "hallway"
         ]
        }
       ],
       "cols": [
        "Word",
        "معنی",
        "مترادف / متضاد"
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
         "Let's do a short role-play. You are a tourist in my city and you ask me for directions.",
         "Rules: ask one short question at a time. I will answer with imperative sentences.",
         "Use only the verb be, present simple, and imperatives.",
         "After 5 exchanges, tell me in Persian if my imperative sentences were correct and natural."
        ],
        "what": "یک موقعیت واقعی می‌سازد — راهنمایی‌کردن یک گردشگر — که در آن جملهٔ امری طبیعی‌ترین ابزار است.",
        "give": "به سؤال‌های گردشگر با جمله‌های امری کوتاه جواب بده: *Go straight. Turn left.*",
        "output": "پنج نوبت گفت‌وگو، و در پایان نظر کوتاه به فارسی دربارهٔ درستی و طبیعی‌بودن جمله‌های امری تو."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج جملهٔ امری مثبت بسازی.",
        "سه جملهٔ امری منفی بسازی.",
        "یک پیشنهاد گروهی با *Let's* بدهی.",
        "چهار نوع جمله را نام ببری و برای هرکدام مثال بزنی.",
        "بگویی چرا *You sit down* به‌عنوان امر غلط است."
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
   "id": "G.L09",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا می‌توانی بگویی چه کسی چه‌کار می‌کند. این درس دو چیز اضافه می‌کند که تقریباً هیچ جملهٔ واقعی بدون آن‌ها ساخته نمی‌شود: **کجا** و **کِی**."
      },
      {
       "p": "**چرا حالا؟** چون حرف اضافه به گروه اسمی می‌چسبد و گروه اسمی را در [[lessons:G.L02-G.L04]] ساخته‌ای. و چون این پرخطاترین حوزهٔ کل سطح A1 برای فارسی‌زبان‌هاست، بهتر است یک درس کامل و جداگانه بگیرد."
      },
      {
       "p": "**به کجا وصل است؟** به [[lessons:G.L02,G.L03,G.L05]] تکیه دارد. با [[lesson:G.L10]] جفت می‌شود و در تمام جزوه‌های بعدی مدام به کار می‌آید."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی چیزی کجاست، کاری کِی انجام می‌شود، و از کجا به کجا می‌روی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "اینجا با خالص‌ترین نمونهٔ نوع **یک به چند** روبه‌رویی — و به همین دلیل، سخت‌ترین درس این جزوه."
      },
      {
       "p": "فارسی چند حرف اضافهٔ پرکاربرد دارد که هرکدام دامنهٔ وسیعی را می‌پوشانند — و در محاوره این دامنه حتی وسیع‌تر است. ببین «تو» (همان «در» رسمی) و «سر» چه کارهایی می‌کنند:"
      },
      {
       "table": {
        "head": [
         "فارسی محاوره",
         "انگلیسی"
        ],
        "rows": [
         [
          "«تو ایران»",
          "*in Iran*"
         ],
         [
          "«تو اتوبوس»",
          "*on the bus*"
         ],
         [
          "«تو خیابون»",
          "*on the street*"
         ],
         [
          "«تو عکس»",
          "*in the picture*"
         ],
         [
          "«سر کار»",
          "*at work*"
         ],
         [
          "«سر کلاس»",
          "*in class*"
         ],
         [
          "«رو میز»",
          "*on the table*"
         ]
        ]
       }
      },
      {
       "p": "برای زمان، ماجرا از این هم جالب‌تر است: فارسی اغلب **اصلاً** حرف اضافه نمی‌گذارد — «دوشنبه می‌رم»، «ساعت هفت می‌آم». انگلیسی تقریباً همیشه یکی می‌خواهد: *on Monday*, *at seven*."
      },
      {
       "p": "پس دو کار باید بکنی: حرف اضافهٔ درست را **انتخاب** کنی (نوع **یک به چند**)، و یادت باشد که اصلاً **بگذاری‌اش** (نوع **در فارسی نیست**). مسئلهٔ تو «یادگرفتن حروف اضافه» نیست؛ یادگرفتن یک انتخاب تازه است که در زبان مادری‌ات وجود ندارد. و انتخاب، قاعده می‌خواهد، نه حفظ‌کردن فهرست."
      }
     ],
     "contrast": [
      "CT.absentFa",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "**in** Iran, **in** Mashhad, **in** my room",
        "**on** the table, **on** Monday, **on** the wall",
        "**at** the door, **at** seven o'clock, **at** home"
       ]
      },
      {
       "p": "سؤال: به سه ستون نگاه کن. کدام‌شان بزرگ‌ترین فضا یا بازهٔ زمانی را نشان می‌دهد و کدام کوچک‌ترین؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "قیف",
        "en": "The Funnel: Big to Small"
       },
       "lvl": 4
      },
      {
       "p": "سه حرف اضافهٔ اصلی، هم برای مکان و هم برای زمان، از یک منطق واحد پیروی می‌کنند: **از بزرگ به کوچک**."
      },
      {
       "table": {
        "head": [
         "",
         "مکان",
         "زمان"
        ],
        "rows": [
         [
          "**in** — بزرگ، فضای بسته",
          "*in Iran, in Tehran, in the room*",
          "*in 2026, in May, in the morning*"
         ],
         [
          "**on** — سطح، روز",
          "*on the table, on the wall*",
          "*on Monday, on May 5, on my birthday*"
         ],
         [
          "**at** — نقطهٔ دقیق",
          "*at the door, at the bus stop*",
          "*at seven o'clock, at night, at noon*"
         ]
        ]
       }
      },
      {
       "p": "این یک استعارهٔ واحد است که هر دو حوزه را می‌پوشاند، و به همین دلیل ارزش دارد که به‌جای دو فهرست جداگانه، یک تصویر یاد بگیری."
      },
      {
       "h": {
        "fa": "حروف اضافهٔ مکان دیگر",
        "en": "Other Prepositions of Place"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حرف اضافه",
         "معنی",
         "نمونه"
        ],
        "rows": [
         [
          "*under*",
          "زیر",
          "*under the table*"
         ],
         [
          "*behind*",
          "پشت",
          "*behind the door*"
         ],
         [
          "*in front of*",
          "جلوی",
          "*in front of the school*"
         ],
         [
          "*next to*",
          "کنار",
          "*next to the bank*"
         ],
         [
          "*between*",
          "بین دو چیز",
          "*between the bank and the shop*"
         ],
         [
          "*near*",
          "نزدیک",
          "*near my house*"
         ],
         [
          "*opposite*",
          "روبه‌روی",
          "*opposite the park*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "حرکت",
        "en": "Movement: From Where to Where"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حرف اضافه",
         "نمونه"
        ],
        "rows": [
         [
          "*to*",
          "*I go **to** school.*"
         ],
         [
          "*from*",
          "*I come **from** Iran.*"
         ],
         [
          "*into*",
          "*She goes **into** the room.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "چند استثنای پرکاربرد",
        "en": "A Few Common Exceptions"
       },
       "lvl": 4
      },
      {
       "p": "اینها را باید همان‌طور که هست به خاطر بسپاری:"
      },
      {
       "quote": [
        "*at home, at work, at school, at night*",
        "*in the morning, in the afternoon, in the evening* — ولی *at night*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "h": {
        "fa": "*at* یا *in* برای مکان؟",
        "en": "*at* or *in* for Place?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "انتخاب",
         "منطق",
         "نمونه"
        ],
        "rows": [
         [
          "*at*",
          "نقطه‌ای روی نقشه، یا فعالیتی که آنجا انجام می‌شود",
          "*She is **at** school.* (مشغول درس)"
         ],
         [
          "*in*",
          "فضای سه‌بعدی، داخلِ چیزی",
          "*She is **in** the school.* (داخل ساختمان)"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*under*, *below*, *beneath*, *underneath*",
        "en": "Same Meaning, Different Register"
       },
       "lvl": 4
      },
      {
       "p": "اینجا یک نکتهٔ مهم: این چهار کلمه **تمایز معنایی روشنی ندارند**. تفاوتشان در **سطح کاربرد — register** است، نه در معنا:"
      },
      {
       "table": {
        "head": [
         "کلمه",
         "کاربرد"
        ],
        "rows": [
         [
          "*under*",
          "رایج‌ترین و طبیعی‌ترین در گفتار روزمره"
         ],
         [
          "*below*",
          "بیشتر برای سطح و ارتفاع: *below zero*"
         ],
         [
          "*beneath*",
          "ادبی و رسمی"
         ],
         [
          "*underneath*",
          "تأکید بر «درست زیرِ چیزی»"
         ]
        ]
       }
      },
      {
       "p": "**توصیهٔ عملی:** در سطح A1 و A2 همیشه *under* را به کار ببر. دنبال قاعده‌ای نگرد که وجود ندارد؛ سه کلمهٔ دیگر را فقط بشناس تا وقتی در متن دیدی گیج نشوی."
      },
      {
       "h": {
        "fa": "فعل‌هایی که حرف اضافهٔ ثابت دارند",
        "en": "Verbs with Fixed Prepositions"
       },
       "lvl": 4
      },
      {
       "p": "بعضی فعل‌ها در انگلیسی همیشه با یک حرف اضافهٔ مشخص می‌آیند، و ترجمهٔ فارسی کمکی نمی‌کند:"
      },
      {
       "table": {
        "head": [
         "درست",
         "غلط رایج"
        ],
        "rows": [
         [
          "*listen **to** music*",
          "*listen music*"
         ],
         [
          "*wait **for** the bus*",
          "*wait the bus*"
         ],
         [
          "*look **at** the picture*",
          "*look the picture*"
         ],
         [
          "*arrive **in** Tehran*",
          "*arrive to Tehran*"
         ],
         [
          "*depend **on** you*",
          "*depend to you*"
         ]
        ]
       }
      },
      {
       "p": "و برعکس، بعضی فعل‌ها حرف اضافه **نمی‌گیرند** در حالی که فارسی می‌گیرد:"
      },
      {
       "table": {
        "head": [
         "درست",
         "غلط رایج"
        ],
        "rows": [
         [
          "*discuss the problem*",
          "*discuss about the problem*"
         ],
         [
          "*enter the room*",
          "*enter to the room*"
         ],
         [
          "*marry someone*",
          "*marry with someone*"
         ]
        ]
       }
      },
      {
       "p": "اینها را باید همراه فعل یاد بگیری، نه جدا از آن. در بخش واژگان، از این پس هر فعل با حرف اضافه‌اش می‌آید."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-23",
         "wrong": "*in Monday, at Iran*",
         "right": "***on** Monday, **in** Iran*",
         "why": "نگاشت یک‌به‌چند «در»",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "نگاشت یک‌به‌چند حرف اضافه — *in Monday*"
        },
        {
         "id": "G-24",
         "wrong": "*listen music, discuss about it*",
         "right": "*listen **to** music, discuss it*",
         "why": "حرف اضافهٔ ثابتِ فعل",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حرف اضافهٔ ثابت فعل — *listen music*"
        }
       ]
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**قیف.** از دهانهٔ بزرگ به نوک باریک:"
      },
      {
       "quote": [
        "**in** ← بزرگ‌ترین: کشور، شهر، سال، ماه",
        "**on** ← میانه: سطح، روز",
        "**at** ← نوک: نقطه، ساعت"
       ]
      },
      {
       "quote": [
        "*in Iran → on Main Street → at the door*",
        "*in 2026 → on Monday → at seven*"
       ]
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "حروف اضافه در گفتار طبیعی تقریباً همیشه **بی‌تکیه** و بسیار کوتاه‌اند. کلمهٔ *to* در جملهٔ *I go to school* شبیه یک صدای کوتاه و مبهم شنیده می‌شود، نه «تو»."
      },
      {
       "p": "این پدیده اسم دارد: **کاهش صدادار — vowel reduction**. و نتیجه‌اش این است که در گوش تو، *at* و *a* و *to* و حتی *the* ممکن است تقریباً یکسان به نظر برسند. تنها راه، این است که بدانی از نظر گرامری آنجا چه چیزی باید باشد — و این دقیقاً همان ادعای [[sec:G01.S02]] است."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L09.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*in*, *on* یا *at*",
         "en": "In, On or At?"
        },
        "items": [
         {
          "id": "G.L09.X01.01",
          "q": "I live ___ Iran.",
          "a": [
           "in"
          ],
          "why": "کشور ← بزرگ"
         },
         {
          "id": "G.L09.X01.02",
          "q": "The book is ___ the table.",
          "a": [
           "on"
          ],
          "why": "سطح میز"
         },
         {
          "id": "G.L09.X01.03",
          "q": "We meet ___ seven o'clock.",
          "a": [
           "at"
          ],
          "why": "ساعت دقیق"
         },
         {
          "id": "G.L09.X01.04",
          "q": "My birthday is ___ March.",
          "a": [
           "in"
          ],
          "why": "ماه ← بزرگ"
         },
         {
          "id": "G.L09.X01.05",
          "q": "The class starts ___ Monday.",
          "a": [
           "on"
          ],
          "why": "روز هفته"
         },
         {
          "id": "G.L09.X01.06",
          "q": "She is ___ home now.",
          "a": [
           "at"
          ],
          "why": "at home از استثناهاست"
         },
         {
          "id": "G.L09.X01.07",
          "q": "There is a picture ___ the wall.",
          "a": [
           "on"
          ],
          "why": "سطح دیوار"
         },
         {
          "id": "G.L09.X01.08",
          "q": "The next World Cup is ___ 2030.",
          "a": [
           "in"
          ],
          "why": "سال ← بزرگ"
         },
         {
          "id": "G.L09.X01.09",
          "q": "I study ___ the evening.",
          "a": [
           "in"
          ],
          "why": "بخشی از روز"
         },
         {
          "id": "G.L09.X01.10",
          "q": "I don't sleep well ___ night.",
          "a": [
           "at"
          ],
          "why": "at night استثناست"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L09.X02",
        "type": "B.controlled",
        "title": {
         "fa": "حرف اضافهٔ مکان",
         "en": "Prepositions of Place"
        },
        "items": [
         {
          "id": "G.L09.X02.01",
          "q": "The cat is ___ (زیر) the chair.",
          "a": [
           "under"
          ],
          "why": "زیرِ چیزی"
         },
         {
          "id": "G.L09.X02.02",
          "q": "The bank is ___ (کنار) the post office.",
          "a": [
           "next to"
          ],
          "why": "کنارِ چیزی",
          "accept": [
           "beside"
          ]
         },
         {
          "id": "G.L09.X02.03",
          "q": "There is a tree ___ (جلوی) our house.",
          "a": [
           "in front of"
          ],
          "why": "جلوی چیزی"
         },
         {
          "id": "G.L09.X02.04",
          "q": "The shop is ___ (بین) the school and the park.",
          "a": [
           "between"
          ],
          "why": "بین دو چیز"
         },
         {
          "id": "G.L09.X02.05",
          "q": "My bag is ___ (پشت) the door.",
          "a": [
           "behind"
          ],
          "why": "پشتِ چیزی"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L09.X03",
        "type": "B.controlled",
        "title": {
         "fa": "حرف اضافهٔ فعل: اگر لازم است بگذار، وگرنه خط بزن",
         "en": "Add the Preposition or Cross It Out"
        },
        "items": [
         {
          "id": "G.L09.X03.01",
          "q": "I listen ___ music every night.",
          "a": [
           "to"
          ],
          "why": "listen to ثابت است"
         },
         {
          "id": "G.L09.X03.02",
          "q": "We discuss ___ the problem every week.",
          "a": [
           "بدون حرف اضافه"
          ],
          "why": "discuss about نمی‌گیرد"
         },
         {
          "id": "G.L09.X03.03",
          "q": "She is waiting ___ the bus.",
          "a": [
           "for"
          ],
          "why": "wait for ثابت است"
         },
         {
          "id": "G.L09.X03.04",
          "q": "Please look ___ this picture.",
          "a": [
           "at"
          ],
          "why": "look at ثابت است"
         },
         {
          "id": "G.L09.X03.05",
          "q": "They enter ___ the room quietly.",
          "a": [
           "بدون حرف اضافه"
          ],
          "why": "enter to نمی‌گیرد"
         },
         {
          "id": "G.L09.X03.06",
          "q": "Our train arrives ___ Tehran at six.",
          "a": [
           "in"
          ],
          "why": "arrive in برای شهر"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L09.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L09.X04.01",
          "q": "من در مشهد زندگی می‌کنم.",
          "pit": [
           "G-23"
          ],
          "a": [
           "*I live in Mashhad.*"
          ],
          "why": "`G-23` شهر ← in"
         },
         {
          "id": "G.L09.X04.02",
          "q": "کلاس دوشنبه شروع می‌شود.",
          "pit": [
           "G-23"
          ],
          "a": [
           "*The class starts on Monday.*"
          ],
          "why": "`G-23` روز ← on"
         },
         {
          "id": "G.L09.X04.03",
          "q": "کلاس ساعت هشت است.",
          "pit": [
           "G-23"
          ],
          "a": [
           "*The class is at eight.*"
          ],
          "why": "`G-23` ساعت ← at"
         },
         {
          "id": "G.L09.X04.04",
          "q": "به موسیقی گوش می‌دهم.",
          "pit": [
           "G-24"
          ],
          "a": [
           "*I listen to music.*"
          ],
          "why": "`G-24` listen بدون to نمی‌آید"
         },
         {
          "id": "G.L09.X04.05",
          "q": "کتاب زیر میز است.",
          "a": [
           "*The book is under the table.*"
          ],
          "why": "`G-23` حرف اضافهٔ مکان",
          "pit": [
           "G-23"
          ]
         },
         {
          "id": "G.L09.X04.06",
          "q": "مغازه کنار بانک است.",
          "a": [
           "*The shop is next to the bank.*"
          ],
          "why": "`G-23` حرف اضافهٔ مکان",
          "pit": [
           "G-23"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L09.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "اتاق یا کلاست را در هشت جمله توصیف کن، طوری که کسی بتواند از روی توصیف تو نقشه‌اش را بکشد. از دست‌کم پنج حرف اضافهٔ مختلف استفاده کن."
         }
        ],
        "items": [],
        "sample": [
         "*There is a door in front of you.*",
         "*The teacher's desk is near the door.*",
         "*The board is on the wall behind the desk.*",
         "*There are four windows on the right.*",
         "*My chair is between Ali and Sara.*",
         "*There is a map above the board.*",
         "*The bags are under the desks.*",
         "*The clock is opposite the windows.*"
        ],
        "sampleWhy": [
         "*in front of* ← جلوی",
         "near برای نزدیکی",
         "on برای سطح، behind برای پشت",
         "on the right از عبارت‌های ثابت",
         "between با دو چیز می‌آید",
         "above برای بالاتر",
         "under برای زیر",
         "opposite برای روبه‌رو"
        ],
        "sampleNote": "دست‌کم پنج حرف اضافهٔ مختلف"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**برنامهٔ هفتگی‌ات را بنویس.** هفت جمله، یکی برای هر روز، که در هرکدام هم زمان باشد و هم مکان."
      },
      {
       "p": "نمونه: *On Saturday I have English class at four in the afternoon.*"
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.listen-to",
         "en": "listen to",
         "fa": "گوش دادن به",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "همیشه با *to*"
        },
        {
         "id": "V.wait-for",
         "en": "wait for",
         "fa": "منتظر ماندن",
         "pos": "phr",
         "theme": "TH.actions",
         "note": "همیشه با *for*"
        },
        {
         "id": "V.look-at",
         "en": "look at",
         "fa": "نگاه کردن به",
         "pos": "phr",
         "theme": "TH.actions",
         "note": "همیشه با *at*"
        },
        {
         "id": "V.arrive-in-at",
         "en": "arrive in / at",
         "fa": "رسیدن به",
         "pos": "phr",
         "theme": "TH.travel",
         "note": "*in* برای شهر، *at* برای مکان کوچک"
        },
        {
         "id": "V.depend-on",
         "en": "depend on",
         "fa": "بستگی داشتن به",
         "pos": "phr",
         "theme": "TH.function",
         "note": "همیشه با *on*"
        },
        {
         "id": "V.discuss",
         "en": "discuss",
         "fa": "بحث کردن دربارهٔ",
         "pos": "v",
         "theme": "TH.communication",
         "note": "بدون *about*"
        },
        {
         "id": "V.between",
         "en": "between",
         "fa": "بین",
         "pos": "prep",
         "theme": "TH.function",
         "note": "با دو چیز"
        },
        {
         "id": "V.opposite",
         "en": "opposite",
         "fa": "روبه‌روی",
         "pos": "prep",
         "theme": "TH.city",
         "note": "—"
        },
        {
         "ref": "V.corner",
         "fa": "گوشه",
         "note": "*at the corner*"
        },
        {
         "id": "V.upstairs",
         "en": "upstairs",
         "fa": "طبقهٔ بالا",
         "pos": "adv",
         "theme": "TH.home",
         "note": "↔ downstairs"
        },
        {
         "id": "V.far-from",
         "en": "far from",
         "fa": "دور از",
         "pos": "phr",
         "theme": "TH.city",
         "note": "↔ near"
        },
        {
         "id": "V.in-front-of",
         "en": "in front of",
         "fa": "جلوی",
         "pos": "prep",
         "theme": "TH.city",
         "note": "↔ behind"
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
         "I'll send you 10 sentences with prepositions.",
         "Check only prepositions: in, on, at, to, for, and verb + preposition pairs.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "At the end, group my mistakes into two lists: place and time.",
         "Wait for my sentences."
        ],
        "what": "فقط حروف اضافه را بررسی می‌کند و خطاهایت را به دو گروه مکان و زمان تقسیم می‌کند تا ببینی کدام سخت‌تر است.",
        "give": "ده جمله دربارهٔ روز و هفته‌ات بنویس: کجا هستی و کِی. از *in*, *on* و *at* هم برای مکان استفاده کن و هم برای زمان.",
        "output": "برای هر جمله سه سطر، و در پایان دو فهرست: خطاهای مکان و خطاهای زمان."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "قیف را برای مکان و زمان توضیح دهی.",
        "ده جمله بسازی که در هرکدام *in*, *on* یا *at* درست به کار رفته باشد.",
        "سه فعل با حرف اضافهٔ ثابتش را بگویی.",
        "بگویی چرا *discuss about* غلط است.",
        "مکان پنج چیز در اتاقت را نسبت به هم توصیف کنی."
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
   "id": "G.L10",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** عدد در هر مکالمهٔ واقعی هست: قیمت، سن، ساعت، تعداد، فاصله. و درست به همین دلیل، خطا در آن فوراً دیده می‌شود."
      },
      {
       "p": "**چرا حالا؟** چون این درس دو چیز را به هم گره می‌زند که هر دو را ساخته‌ای: جمعِ اسم از [[lesson:G.L02]] و حروف اضافهٔ زمان از [[lesson:G.L09]]. اینجا آن‌ها را در یک بافت واقعی کنار هم می‌گذاریم."
      },
      {
       "p": "**به کجا وصل است؟** به [[lessons:G.L02,G.L09]]. و در [[lesson:G.L11]] با شمردنی و ناشمردنی و کمیت‌سنج‌ها ادامه پیدا می‌کند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی ساعت بگویی، قیمت بپرسی و بگویی، تعداد و اندازه را بیان کنی، و تاریخ تولدت را بگویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "دو تفاوت مهم، و هر دو دربارهٔ **جمع** است."
      },
      {
       "p": "**فارسی بعد از عدد جمع نمی‌بندد:** «دو کتاب»، «پنج متر». انگلیسی می‌بندد: *two books*, *five meters*. این همان `G-07` است که در [[lesson:G.L02]] دیدی، ولی اینجا با واحدها دوباره فعال می‌شود."
      },
      {
       "p": "**اما در عددهای بزرگ، فارسی کمکت می‌کند.** «دو هزار نفر» بدون جمع است و «هزاران نفر» با جمع — و انگلیسی دقیقاً همین را دارد: *two thousand people* و *thousands of people*. این از نوع **همسان** است. پس اگر *two thousands* نوشتی، از فارسی نیامده؛ ذهنت قاعدهٔ جمع انگلیسی را بیش از حد به کار برده."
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
        "*five **meters*** — but — *a five-meter rope*",
        "*two **thousand*** — but — ***thousands** of people*",
        "*ten **dollars*** — but — *a ten-dollar bill*"
       ]
      },
      {
       "p": "سؤال: در ستون راست چه اتفاقی برای جمع افتاده؟ و چه تفاوتی بین دو ستون هست؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "قاعدهٔ پایه",
        "en": "The Basic Rule"
       },
       "lvl": 4
      },
      {
       "p": "**هر چیزی که دقیقاً «یک» نیست، جمع می‌گیرد:**"
      },
      {
       "quote": [
        "*one book* — *two books* — *zero degrees* — *1.5 hours*"
       ]
      },
      {
       "p": "توجه کن که این از «بیش از یک» دقیق‌تر است. صفر و کسر هم جمع می‌گیرند."
      },
      {
       "h": {
        "fa": "واحدهای اندازه‌گیری",
        "en": "Units of Measurement"
       },
       "lvl": 4
      },
      {
       "p": "جمع می‌شوند: *five meters, ten kilometers, three hours*"
      },
      {
       "h": {
        "fa": "وقتی واحد به صفت تبدیل می‌شود",
        "en": "When the Unit Becomes an Adjective"
       },
       "lvl": 4
      },
      {
       "p": "این مهم‌ترین نکتهٔ درس است. وقتی ترکیبِ عدد و واحد **قبل از یک اسم** بیاید و آن را توصیف کند، دیگر اسم نیست — **صفت** است. و صفت در انگلیسی هرگز جمع نمی‌شود ([[lesson:G.L04]]):"
      },
      {
       "table": {
        "head": [
         "اسم — جمع می‌شود",
         "صفت — مفرد می‌ماند"
        ],
        "rows": [
         [
          "*The rope is five meters long.*",
          "*a five-**meter** rope*"
         ],
         [
          "*The film is two hours long.*",
          "*a two-**hour** film*"
         ],
         [
          "*It costs ten dollars.*",
          "*a ten-**dollar** bill*"
         ],
         [
          "*The boy is six years old.*",
          "*a six-**year**-old boy*"
         ]
        ]
       }
      },
      {
       "p": "پس این یک قاعدهٔ تازه نیست؛ همان قاعدهٔ [[lesson:G.L04]] است در لباس تازه. و به همین دلیل هم خط تیرهٔ چسبان می‌گیرد: خط تیره نشان می‌دهد که این کلمات با هم یک صفت واحد ساخته‌اند."
      },
      {
       "h": {
        "fa": "اعداد بزرگ",
        "en": "Large Numbers"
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
          "با عدد مشخص، جمع نمی‌شوند",
          "*two hundred, five thousand, three million*"
         ],
         [
          "برای مقدار مبهم، جمع می‌شوند و *of* می‌گیرند",
          "*hundreds of books, thousands of people*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "پول",
        "en": "Money"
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
          "واحد پول، جمع می‌شود",
          "*ten dollars, fifty euros*"
         ],
         [
          "به‌صورت صفت، مفرد",
          "*a ten-dollar bill*"
         ],
         [
          "پرسیدن قیمت",
          "*How much is it? · How much are they?*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "ساعت",
        "en": "Telling the Time"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "ساعت",
         "صورت رسمی",
         "صورت رایج"
        ],
        "rows": [
         [
          "7:00",
          "*seven o'clock*",
          "*seven*"
         ],
         [
          "7:15",
          "*a quarter past seven*",
          "*seven fifteen*"
         ],
         [
          "7:30",
          "*half past seven*",
          "*seven thirty*"
         ],
         [
          "7:45",
          "*a quarter to eight*",
          "*seven forty-five*"
         ],
         [
          "7:20",
          "*twenty past seven*",
          "*seven twenty*"
         ]
        ]
       }
      },
      {
       "p": "پرسیدن: *What time is it? · What's the time?*"
      },
      {
       "h": {
        "fa": "عدد ترتیبی",
        "en": "Ordinal Numbers"
       },
       "lvl": 4
      },
      {
       "p": "برای تاریخ و ترتیب: *first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th)…*"
      },
      {
       "quote": [
        "*My birthday is on the **fifth** of May.* یا *…on May 5.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "شمردنی یا نه؟",
     "content": [
      {
       "p": "**تست ساده:** آیا می‌توانی جلویش عدد بگذاری؟"
      },
      {
       "quote": [
        "*two chairs* ✓ → شمردنی",
        "*two waters* ✗ → ناشمردنی"
       ]
      },
      {
       "p": "اسم‌های ناشمردنی رایج: *water, rice, money, time, information, advice*."
      },
      {
       "p": "برای شمردن آن‌ها، از یک ظرف یا واحد کمک می‌گیری:"
      },
      {
       "quote": [
        "*two **glasses of** water, three **kilos of** rice, a **piece of** advice*"
       ]
      },
      {
       "p": "**یک استثنای مهم:** در رستوران واقعاً می‌گویند *two waters* و *three coffees* — چون آنجا منظور «دو **لیوان** آب» است، یعنی اسم ناشمردنی به یک واحد تبدیل شده. قاعدهٔ بالا در سطح A1 درست است، و در [[lesson:G.L11]] کاملش می‌کنیم."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-07",
         "wrong": "*five meter*",
         "right": "*five **meters***",
         "why": "فارسی بعد از عدد جمع نمی‌بندد",
         "revisit": true,
         "source": "SRC.transfer",
         "contrast": "CT.absentFa"
        },
        {
         "id": "G-25",
         "wrong": "*two thousands people*",
         "right": "*two **thousand** people*",
         "why": "با عدد مشخص، *thousand* جمع نمی‌شود — دقیقاً مثل «دو هزار نفر» در فارسی",
         "source": "SRC.developmental",
         "short": "*two thousands people*"
        },
        {
         "id": "G-26",
         "wrong": "*a five-meters rope*",
         "right": "*a five-**meter** rope*",
         "why": "اینجا صفت است، و صفت جمع نمی‌شود — مثل «طناب پنج‌متری»",
         "source": "SRC.developmental",
         "short": "جمع در صفت مرکب — *a five-meters rope*"
        }
       ]
      },
      {
       "p": "`G-25` و `G-26` دقیقاً عکس هم به نظر می‌رسند و همین گیج‌کننده‌شان می‌کند. اما یک منطق واحد پشت هر دو هست: **جمع فقط روی اسم می‌نشیند، و فقط وقتی واقعاً چند تا باشد.**"
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**خط تیره، جمع را می‌بلعد.**"
      },
      {
       "p": "اگر بین عدد و واحد خط تیره گذاشتی، یعنی داری صفت می‌سازی — و صفت هیچ‌وقت *-s* نمی‌گیرد:"
      },
      {
       "quote": [
        "*five meters* → *a five-meter rope*"
       ]
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "خطرناک‌ترین جفت‌های عددی، ده‌گانه‌ها هستند. تفاوتشان فقط در **جای تکیه** است:"
      },
      {
       "table": {
        "head": [
         "کلمه",
         "تکیه"
        ],
        "rows": [
         [
          "thir-**TEEN**",
          "هجای دوم"
         ],
         [
          "**THIR**-ty",
          "هجای اول"
         ],
         [
          "four-**TEEN**",
          "هجای دوم"
         ],
         [
          "**FOUR**-ty",
          "هجای اول"
         ],
         [
          "fif-**TEEN**",
          "هجای دوم"
         ],
         [
          "**FIF**-ty",
          "هجای اول"
         ]
        ]
       }
      },
      {
       "p": "اگر تکیه را جابه‌جا کنی، شنونده عدد دیگری می‌شنود — و در قیمت و ساعت و شمارهٔ تلفن، این یعنی سوءتفاهم واقعی."
      },
      {
       "p": "و در صفت مرکب، تکیه روی **عدد** می‌افتد نه واحد:"
      },
      {
       "quote": [
        "*a **FIVE**-dollar bill, a **TEN**-minute walk*"
       ]
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L10.X01",
        "type": "B.recognize",
        "title": {
         "fa": "درست را انتخاب کن",
         "en": "Choose the Right One"
        },
        "items": [
         {
          "id": "G.L10.X01.01",
          "q": "I need five (meter / meters) of rope.",
          "a": [
           "meters"
          ],
          "why": "واحد اسم است ← جمع"
         },
         {
          "id": "G.L10.X01.02",
          "q": "It's a five-(meter / meters) rope.",
          "a": [
           "meter"
          ],
          "why": "صفت مرکب ← مفرد"
         },
         {
          "id": "G.L10.X01.03",
          "q": "There are two (thousand / thousands) students in our school.",
          "a": [
           "thousand"
          ],
          "why": "با عدد مشخص ← بدون s"
         },
         {
          "id": "G.L10.X01.04",
          "q": "(Thousand / Thousands) of people visit the park every year.",
          "a": [
           "Thousands"
          ],
          "why": "مقدار مبهم ← جمع + of"
         },
         {
          "id": "G.L10.X01.05",
          "q": "I have a ten-(dollar / dollars) bill.",
          "a": [
           "dollar"
          ],
          "why": "صفت مرکب ← مفرد"
         },
         {
          "id": "G.L10.X01.06",
          "q": "The film is two (hour / hours) long.",
          "a": [
           "hours"
          ],
          "why": "واحد اسم است ← جمع"
         },
         {
          "id": "G.L10.X01.07",
          "q": "It's a two-(hour / hours) film.",
          "a": [
           "hour"
          ],
          "why": "صفت مرکب ← مفرد"
         },
         {
          "id": "G.L10.X01.08",
          "q": "My brother is a six-(year / years)-old boy.",
          "a": [
           "year"
          ],
          "why": "صفت مرکب سنی ← مفرد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L10.X02",
        "type": "B.controlled",
        "title": {
         "fa": "ساعت را بنویس",
         "en": "Write the Time"
        },
        "items": [
         {
          "id": "G.L10.X02.01",
          "q": "8:00",
          "a": [
           "*eight o'clock*"
          ],
          "why": "ساعت کامل ← o'clock"
         },
         {
          "id": "G.L10.X02.02",
          "q": "9:30",
          "a": [
           "*half past nine / nine thirty*"
          ],
          "why": "نیم ← half past"
         },
         {
          "id": "G.L10.X02.03",
          "q": "6:15",
          "a": [
           "*a quarter past six / six fifteen*"
          ],
          "why": "ربع گذشته ← quarter past"
         },
         {
          "id": "G.L10.X02.04",
          "q": "10:45",
          "a": [
           "*a quarter to eleven / ten forty-five*"
          ],
          "why": "ربع مانده ← quarter to و ساعت بعدی"
         },
         {
          "id": "G.L10.X02.05",
          "q": "3:20",
          "a": [
           "*twenty past three / three twenty*"
          ],
          "why": "دقیقهٔ گذشته ← past"
         },
         {
          "id": "G.L10.X02.06",
          "q": "12:00",
          "a": [
           "*twelve o'clock / noon / midday*"
          ],
          "why": "ظهر ← midday"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L10.X03",
        "type": "B.recognize",
        "title": {
         "fa": "شمردنی یا ناشمردنی؟",
         "en": "Countable or Uncountable?"
        },
        "intro": [
         {
          "p": "*book, water, money, chair, rice, student, information, apple*"
         },
         {
          "p": "برای هر ناشمردنی، یک راه شمردنش را بنویس."
         }
        ],
        "items": [],
        "sample": [
         "شمردنی: *book, chair, student, apple*",
         "ناشمردنی: *water* ← *a glass of water*",
         "*money* ← *a lot of money*",
         "*rice* ← *a kilo of rice*",
         "*information* ← *a piece of information*"
        ],
        "sampleWhy": [
         "تست: می‌توانی جلویش عدد بگذاری؟",
         "برای شمردن، واحد یا ظرف لازم است",
         "با کمیت‌سنج می‌آید، نه عدد",
         "با واحد وزن",
         "با piece شمرده می‌شود"
        ]
       }
      },
      {
       "band": {
        "id": "G.L10.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L10.X04.01",
          "q": "من پنج متر طناب لازم دارم.",
          "pit": [
           "G-07"
          ],
          "a": [
           "*I need five meters of rope.*"
          ],
          "why": "`G-07` بعد از عدد جمع"
         },
         {
          "id": "G.L10.X04.02",
          "q": "این یک طناب پنج‌متری است.",
          "pit": [
           "G-26"
          ],
          "a": [
           "*It's a five-meter rope.*"
          ],
          "why": "`G-26` خط تیره ← صفت ← مفرد"
         },
         {
          "id": "G.L10.X04.03",
          "q": "دو هزار نفر آنجا هستند.",
          "pit": [
           "G-25"
          ],
          "a": [
           "*Two thousand people are there.*"
          ],
          "why": "`G-25` با عدد مشخص بدون s"
         },
         {
          "id": "G.L10.X04.04",
          "q": "ساعت هفت و نیم است. *(ساعت)*",
          "a": [
           "*It's half past seven.*"
          ],
          "why": "`G-03` بیان ساعت",
          "pit": [
           "G-03"
          ]
         },
         {
          "id": "G.L10.X04.05",
          "q": "این چند است؟ *(قیمت)*",
          "a": [
           "*How much is it?*"
          ],
          "why": "`G-20` پرسش قیمت با how much",
          "pit": [
           "G-20"
          ]
         },
         {
          "id": "G.L10.X04.06",
          "q": "تولدم پنجم خرداد است. *(عدد ترتیبی)*",
          "a": [
           "*My birthday is on the fifth of Khordad.*"
          ],
          "why": "`G-23` عدد ترتیبی با the … of",
          "pit": [
           "G-23"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L10.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "پنج چیز در خانه‌تان را انتخاب کن و برای هرکدام قیمت تقریبی و اندازه‌اش را به انگلیسی بنویس."
         }
        ],
        "items": [],
        "sample": [
         "*Our fridge is about 180 centimeters tall. It costs about 25 million tomans.*",
         "*The TV has a 50-inch screen. It costs about 20 million tomans.*",
         "*My desk is one and a half meters long.*",
         "*The carpet is three meters by four meters.*",
         "*My bike costs about 8 million tomans.*"
        ],
        "sampleWhy": [
         "واحدها جمع می‌شوند وقتی اسم‌اند",
         "a 50-inch screen صفت مرکب است ← مفرد و با خط تیره",
         "one and a half دقیقاً یک نیست ← meters جمع",
         "ابعاد با by بیان می‌شود",
         "million با عدد مشخص جمع نمی‌بندد"
        ]
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک فهرست خرید بنویس، با قیمت.** هشت قلم کالا، هرکدام با تعداد یا مقدار و قیمت. در پایان، جمع کل را در یک جمله بنویس."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.price",
         "en": "price",
         "fa": "قیمت",
         "pos": "n",
         "theme": "TH.money",
         "note": "*How much is it?*"
        },
        {
         "id": "V.cheap",
         "en": "cheap",
         "fa": "ارزان",
         "pos": "adj",
         "theme": "TH.money",
         "note": "↔ expensive"
        },
        {
         "id": "V.cost",
         "en": "cost",
         "fa": "هزینه داشتن",
         "pos": "v",
         "theme": "TH.money",
         "note": "*It costs ten dollars.*"
        },
        {
         "id": "V.pay",
         "en": "pay",
         "fa": "پرداختن",
         "pos": "v",
         "theme": "TH.money",
         "note": "*pay for something*"
        },
        {
         "id": "V.quarter",
         "en": "quarter",
         "fa": "ربع",
         "pos": "n",
         "theme": "TH.time",
         "note": "*a quarter past*"
        },
        {
         "id": "V.half",
         "en": "half",
         "fa": "نیم",
         "pos": "n",
         "theme": "TH.numbers",
         "note": "*half past*"
        },
        {
         "id": "V.o-clock",
         "en": "o'clock",
         "fa": "ساعتِ کامل",
         "pos": "adv",
         "theme": "TH.time",
         "note": "فقط با ساعت کامل"
        },
        {
         "ref": "V.about",
         "note": "= around"
        },
        {
         "id": "V.enough",
         "en": "enough",
         "fa": "کافی",
         "pos": "det",
         "theme": "TH.function",
         "note": "—"
        },
        {
         "id": "V.more-than",
         "en": "more than",
         "fa": "بیشتر از",
         "pos": "phr",
         "theme": "TH.numbers",
         "note": "↔ less than"
        },
        {
         "id": "V.each",
         "en": "each",
         "fa": "هر کدام",
         "pos": "det",
         "theme": "TH.function",
         "note": "*two dollars each*"
        },
        {
         "id": "V.total",
         "en": "total",
         "fa": "جمع کل",
         "pos": "n",
         "theme": "TH.numbers",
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
        "pattern": "AI-1",
        "en": [
         "Let's do a role-play in a small shop. You are the shopkeeper and I am the customer.",
         "Rules: use only the verb be, present simple, and simple questions. Ask me what I want, tell me prices, and answer my questions.",
         "Keep every reply to one or two short sentences.",
         "After 8 exchanges, tell me in Persian if I used numbers, prices, and plurals correctly."
        ],
        "what": "یک خرید کوچک را شبیه‌سازی می‌کند تا عدد، قیمت و جمع‌بستن با واحدها را در گفت‌وگو به کار ببری.",
        "give": "خریدار باش: بپرس چه دارند، قیمت بپرس، و چند چیز بخر. عددها را با حروف یا رقم بنویس.",
        "output": "هشت نوبت گفت‌وگو، و در پایان گزارش کوتاه فارسی دربارهٔ عدد، قیمت و جمع‌ها."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "بگویی چرا *five meters* درست است ولی *a five-meter rope* هم درست است.",
        "پنج ساعت مختلف را به دو صورت بگویی.",
        "تفاوت *two thousand* و *thousands of* را توضیح دهی.",
        "سه اسم ناشمردنی نام ببری و راه شمردنشان را بگویی.",
        "تفاوت *thirteen* و *thirty* را در تلفظ نشان دهی."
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
   "id": "G.L11",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا می‌توانستی بگویی چیزی **چگونه** است، اما نه اینکه چیزی **هست**. و می‌توانستی بشماری، اما فقط چیزهایی را که شمردنی‌اند. این درس هر دو شکاف را پر می‌کند."
      },
      {
       "p": "**چرا حالا؟** چون توصیف مکان در [[lesson:G.L09]] تمام شد و طبیعی‌ترین ادامه‌اش این است: در آن مکان چه چیزی هست و چقدر. و چون تقسیم اسم‌ها به شمردنی و ناشمردنی، پیش‌نیاز چند درس بعدی است."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L02]] (جمع)، [[lesson:G.L09]] (حروف اضافهٔ مکان) و [[lesson:G.L10]] (شمارش). مبحث عدد و مقدار همین‌جا کامل می‌شود."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی در جایی چه چیزی هست، چیزهای ناشمردنی را بیان کنی، و مقدار تقریبی چیزها را بگویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "**اول: فارسی «وجود داشتن» را ساده می‌گوید.** «در اتاق یک میز هست.» جمله از **مکان** شروع می‌شود و فعل «هست» آخر می‌آید. انگلیسی الگوی کاملاً متفاوتی دارد که با یک کلمهٔ بی‌معنا شروع می‌شود: *There is a table in the room.* آن *There* به هیچ مکانی اشاره نمی‌کند؛ درست مثل *It* در [[lesson:G.L01]]، فقط صندلی فاعل را پر می‌کند."
      },
      {
       "example": {
        "faSpoken": "تو اتاق یه میز هست.",
        "fa": "در اتاق یک میز هست.",
        "en": "There is a table in the room."
       }
      },
      {
       "p": "**دوم: فارسی مرز شمردنی و ناشمردنی را سخت نمی‌گیرد.** در محاوره راحت می‌گوییم «دو تا آب بده» یا «یه چای» — یعنی دو بطری آب، یک فنجان چای. انگلیسی هم گاهی همین کار را می‌کند (*two coffees*)، ولی در انگلیسی این تفاوت در اصل **گرامری** است: تصمیم می‌گیرد که اسم جمع می‌بندد یا نه، با *many* می‌آید یا با *much*، و *a* می‌گیرد یا نه."
      },
      {
       "p": "این از نوع **در فارسی نیست** است، و به همین دلیل باید آگاهانه ساخته شود."
      }
     ],
     "contrast": [
      "CT.absentFa",
      "CT.absentEn",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "**There is** a book on the table.",
        "**There are** three books on the table.",
        "I have **some** money, but I don't have **any** time.",
        "How **much** water? — How **many** bottles?"
       ]
      },
      {
       "p": "سه سؤال: چه چیزی *is* را به *are* تبدیل کرد؟ چه چیزی *some* را به *any* تبدیل کرد؟ و چه چیزی *much* را به *many*؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "وجود داشتن",
        "en": "There is / There are"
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
          "مفرد",
          "*There is…*",
          "*There is a chair in the room.*"
         ],
         [
          "جمع",
          "*There are…*",
          "*There are two chairs in the room.*"
         ],
         [
          "ناشمردنی",
          "*There is…*",
          "*There is some water in the glass.*"
         ],
         [
          "منفی",
          "*There isn't / There aren't*",
          "*There isn't an elevator in this building.*"
         ],
         [
          "پرسشی",
          "*Is there…? / Are there…?*",
          "*Are there any shops near here?*"
         ]
        ]
       }
      },
      {
       "p": "نکتهٔ کلیدی: **فعل با چیزی که بعد از آن می‌آید هماهنگ می‌شود، نه با *there*.** خودِ *there* نه مفرد است نه جمع؛ فقط جای فاعل را گرفته."
      },
      {
       "p": "کوتاه‌شده: *There's a book…* بسیار رایج است. اما *There're* در نوشتار معمول نیست."
      },
      {
       "h": {
        "fa": "شمردنی و ناشمردنی",
        "en": "Countable & Uncountable"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "",
         "شمردنی",
         "ناشمردنی"
        ],
        "rows": [
         [
          "جمع می‌بندد؟",
          "بله: *books*",
          "خیر: *water* نه *waters*"
         ],
         [
          "با *a/an* می‌آید؟",
          "بله: *a book*",
          "خیر: *a water* ✗"
         ],
         [
          "با عدد می‌آید؟",
          "بله: *three books*",
          "خیر: با واحد — *three glasses of water*"
         ],
         [
          "کدام پرسش؟",
          "*how many*",
          "*how much*"
         ]
        ]
       }
      },
      {
       "p": "اسم‌های ناشمردنی پرکاربردی که فارسی‌زبان‌ها اغلب جمع می‌بندند:"
      },
      {
       "quote": [
        "*water, rice, bread, money, time, music, homework, furniture, advice, information, news, weather*"
       ]
      },
      {
       "p": "سه تای آخر مهم‌ترین‌اند: *an information* و *two advices* و *a news* هر سه غلط‌اند. درست‌ها: *a piece of information*, *a piece of advice*, *a piece of news*."
      },
      {
       "h": {
        "fa": "*some* و *any*",
        "en": "*some* and *any*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "",
         "*some*",
         "*any*"
        ],
        "rows": [
         [
          "جملهٔ مثبت",
          "✓ *I have some money.*",
          "—"
         ],
         [
          "جملهٔ منفی",
          "—",
          "✓ *I don't have any money.*"
         ],
         [
          "پرسشی",
          "در پیشنهاد و درخواست",
          "✓ *Do you have any money?*"
         ]
        ]
       }
      },
      {
       "p": "هر دو با اسم جمع و اسم ناشمردنی می‌آیند، نه با مفرد شمردنی."
      },
      {
       "p": "استثنای پرکاربرد: در **پیشنهاد** و **درخواست**، در جملهٔ پرسشی هم *some* می‌آید، چون انتظار پاسخ مثبت داری:"
      },
      {
       "quote": [
        "*Would you like **some** tea?* · *Can I have **some** water, please?* ([[lesson:G.L14]])"
       ]
      },
      {
       "h": {
        "fa": "کمیت‌سنج‌ها",
        "en": "Quantifiers"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "مقدار",
         "با شمردنی",
         "با ناشمردنی",
         "با هر دو"
        ],
        "rows": [
         [
          "زیاد",
          "*many books*",
          "*much water*",
          "*a lot of / lots of*"
         ],
         [
          "کم، ولی کافی",
          "*a few books*",
          "*a little water*",
          "—"
         ],
         [
          "کم، و ناکافی",
          "*few books*",
          "*little water*",
          "—"
         ]
        ]
       }
      },
      {
       "p": "نکتهٔ کاربردی: *much* در جملهٔ **مثبت** امروزه غیرطبیعی به نظر می‌رسد. *I have much money* را کسی نمی‌گوید؛ می‌گویند *I have a lot of money*. اما در منفی و پرسشی کاملاً طبیعی است: *I don't have much time.*"
      }
     ]
    },
    {
     "block": "contrast",
     "content": [
      {
       "h": {
        "fa": "*a few* یا *a little*؟",
        "en": "*a few* or *a little*?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "کلمه",
         "با چه چیزی",
         "نمونه"
        ],
        "rows": [
         [
          "*a few*",
          "شمردنی جمع",
          "*a few friends, a few minutes*"
         ],
         [
          "*a little*",
          "ناشمردنی",
          "*a little water, a little time*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*a few* یا *few*؟",
        "en": "*a few* or *few*?"
       },
       "lvl": 4
      },
      {
       "p": "این تفاوت کوچک، معنا را برمی‌گرداند:"
      },
      {
       "table": {
        "head": [
         "صورت",
         "معنی",
         "حس"
        ],
        "rows": [
         [
          "*I have **a few** friends.*",
          "چند تا دوست دارم",
          "مثبت — کافی است"
         ],
         [
          "*I have **few** friends.*",
          "دوست کمی دارم",
          "منفی — کم است"
         ]
        ]
       }
      },
      {
       "p": "همین برای *a little* و *little* هم صادق است. حرف تعریف کوچکِ *a* اینجا نقش «کافی بودن» را بازی می‌کند."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L10]] گفتیم: «اگر می‌توانی جلوی اسم عدد بگذاری، شمردنی است؛ *two waters* غلط است.»"
      },
      {
       "p": "**این ساده‌شده بود.** قاعدهٔ کامل این است: اسم ناشمردنی وقتی به معنای **یک واحد** یا **یک نوع** به کار برود، شمردنی می‌شود."
      },
      {
       "table": {
        "head": [
         "ناشمردنی",
         "شمردنی‌شده",
         "معنی تازه"
        ],
        "rows": [
         [
          "*water*",
          "*two waters*",
          "دو لیوان / دو بطری آب"
         ],
         [
          "*coffee*",
          "*three coffees*",
          "سه فنجان قهوه"
         ],
         [
          "*cheese*",
          "*French cheeses*",
          "انواع پنیر فرانسوی"
         ],
         [
          "*time*",
          "*three times*",
          "سه بار"
         ]
        ]
       }
      },
      {
       "p": "پس در رستوران *Two coffees, please* کاملاً درست است. تست [[lesson:G.L10]] هنوز به کارت می‌آید — فقط بدان که اسم‌ها گاهی از یک ستون به ستون دیگر می‌روند."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-27",
         "wrong": "*In the room is a table.*",
         "right": "***There is** a table in the room.*",
         "why": "انتقال ترتیب فارسی",
         "source": "SRC.transfer",
         "contrast": "CT.absentFa",
         "short": "ترتیب فارسی به‌جای *there is* — *In the room is a table*"
        },
        {
         "id": "G-28",
         "wrong": "*I need some informations.*",
         "right": "*…some **information**.*",
         "why": "این اسم در انگلیسی ناشمردنی است",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "جمع‌بستن اسم ناشمردنی — *informations*"
        },
        {
         "id": "G-29",
         "wrong": "*I don't have some money.*",
         "right": "*I don't have **any** money.*",
         "why": "فارسی برای هر دو «مقداری» می‌گوید",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*some* در جملهٔ منفی — *I don't have some money*"
        }
       ]
      },
      {
       "p": "`G-28` سرسخت است، چون منطقی به نظر می‌رسد: چرا نباید بشود چند «اطلاعات» داشت؟ جواب این است که این تقسیم‌بندی معنایی نیست، **قراردادی** است. هر زبانی خط را جای دیگری کشیده. در فارسی «اثاثیه» جمع می‌بندد و در انگلیسی *furniture* هرگز."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`some` مثبت است، `any` منفی و پرسشی.**"
      },
      {
       "p": "و برای شمردنی: **اگر می‌توانی تکه‌تکه‌اش کنی و بشماری، شمردنی است. اگر فقط می‌توانی کم و زیادش کنی، ناشمردنی.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*There's* در گفتار طبیعی تقریباً یک هجاست و بسیار سریع ادا می‌شود. جملهٔ *There's a book on the table* در گوش تازه‌کار شبیه یک کلمهٔ درهم شروع می‌شود."
      },
      {
       "p": "و *some* در وسط جمله بی‌تکیه است و صدای صدادارش کاهش پیدا می‌کند — همان پدیده‌ای که در [[lesson:G.L09]] دیدی. اما وقتی تأکید داشته باشد («کمی، نه همه‌اش»)، تکیه می‌گیرد و کاملاً واضح شنیده می‌شود."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L11.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*There is* یا *There are*",
         "en": "There Is or There Are?"
        },
        "items": [
         {
          "id": "G.L11.X01.01",
          "q": "___ a book on the desk.",
          "a": [
           "There is"
          ],
          "why": "a book مفرد"
         },
         {
          "id": "G.L11.X01.02",
          "q": "___ three windows in this room.",
          "a": [
           "There are"
          ],
          "why": "three windows جمع"
         },
         {
          "id": "G.L11.X01.03",
          "q": "___ some water in the bottle.",
          "a": [
           "There is"
          ],
          "why": "water ناشمردنی ← مفرد"
         },
         {
          "id": "G.L11.X01.04",
          "q": "___ a lot of people in the street.",
          "a": [
           "There are"
          ],
          "why": "people جمع"
         },
         {
          "id": "G.L11.X01.05",
          "q": "___ any milk in the fridge?",
          "a": [
           "Is there"
          ],
          "why": "وارونگی در سؤال"
         },
         {
          "id": "G.L11.X01.06",
          "q": "___ two banks near our school.",
          "a": [
           "There are"
          ],
          "why": "two banks جمع"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L11.X02",
        "type": "B.recognize",
        "title": {
         "fa": "شمردنی یا ناشمردنی؟",
         "en": "Countable or Uncountable?"
        },
        "intro": [
         {
          "p": "*chair, advice, money, apple, bread, student, information, minute, music, bottle*"
         },
         {
          "p": "برای هر ناشمردنی، یک راه شمردنش را بنویس."
         }
        ],
        "items": [],
        "sample": [
         "شمردنی: *chair, apple, student, minute, bottle*",
         "*advice* ← *a piece of advice*",
         "*money* ← *a lot of money*",
         "*bread* ← *a loaf of bread*",
         "*information* ← *a piece of information*",
         "*music* ← *a piece of music*"
        ],
        "sampleWhy": [
         "تست: می‌توانی جلویش عدد بگذاری؟",
         "با piece شمرده می‌شود",
         "با کمیت‌سنج، نه عدد",
         "با واحد نان",
         "همیشه مفرد",
         "با piece شمرده می‌شود"
        ]
       }
      },
      {
       "band": {
        "id": "G.L11.X03",
        "type": "B.controlled",
        "title": {
         "fa": "*some*, *any*, *much*, *many*, *a few*, *a little*",
         "en": "Some, Any, Much, Many, A Few or A Little"
        },
        "items": [
         {
          "id": "G.L11.X03.01",
          "q": "I have ___ friends in Tabriz.",
          "a": [
           "a few"
          ],
          "why": "friends شمردنی جمع",
          "accept": [
           "some"
          ]
         },
         {
          "id": "G.L11.X03.02",
          "q": "Do you have ___ questions?",
          "a": [
           "any"
          ],
          "why": "جملهٔ پرسشی"
         },
         {
          "id": "G.L11.X03.03",
          "q": "There isn't ___ sugar in my tea.",
          "a": [
           "any"
          ],
          "why": "جملهٔ منفی"
         },
         {
          "id": "G.L11.X03.04",
          "q": "How ___ students are there in your class?",
          "a": [
           "many"
          ],
          "why": "students شمردنی"
         },
         {
          "id": "G.L11.X03.05",
          "q": "How ___ time do you need?",
          "a": [
           "much"
          ],
          "why": "time ناشمردنی"
         },
         {
          "id": "G.L11.X03.06",
          "q": "Would you like ___ coffee?",
          "a": [
           "some"
          ],
          "why": "پیشنهاد ← some در سؤال"
         },
         {
          "id": "G.L11.X03.07",
          "q": "We don't have ___ time.",
          "a": [
           "much"
          ],
          "why": "منفی + ناشمردنی",
          "accept": [
           "any"
          ]
         },
         {
          "id": "G.L11.X03.08",
          "q": "There are ___ books on the shelf, only three.",
          "a": [
           "a few"
          ],
          "why": "شمردنی، مقدار کم ولی کافی"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L11.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L11.X04.01",
          "q": "در اتاق یک میز هست.",
          "pit": [
           "G-27"
          ],
          "a": [
           "*There is a table in the room.*"
          ],
          "why": "`G-27` جمله با There شروع می‌شود"
         },
         {
          "id": "G.L11.X04.02",
          "q": "من به یک سری اطلاعات نیاز دارم.",
          "pit": [
           "G-28"
          ],
          "a": [
           "*I need some information.*"
          ],
          "why": "`G-28` این اسم ناشمردنی است"
         },
         {
          "id": "G.L11.X04.03",
          "q": "من پول ندارم.",
          "pit": [
           "G-29"
          ],
          "a": [
           "*I don't have any money.*"
          ],
          "why": "`G-29` در منفی any می‌آید",
          "accept": [
           "*I have no money.*"
          ]
         },
         {
          "id": "G.L11.X04.04",
          "q": "چند تا دانش‌آموز در کلاست هست؟",
          "a": [
           "*How many students are there in your class?*"
          ],
          "why": "`G-20` `G-27` شمردنی ← how many",
          "pit": [
           "G-20",
           "G-27"
          ]
         },
         {
          "id": "G.L11.X04.05",
          "q": "کمی آب در لیوان هست.",
          "a": [
           "*There is a little water in the glass.*"
          ],
          "why": "`G-27` ناشمردنی ← a little",
          "pit": [
           "G-27"
          ]
         },
         {
          "id": "G.L11.X04.06",
          "q": "آیا نزدیک اینجا مغازه‌ای هست؟",
          "a": [
           "*Are there any shops near here?*"
          ],
          "why": "`G-29` سؤال ← any و وارونگی",
          "pit": [
           "G-29"
          ],
          "accept": [
           "*Is there a shop near here?*"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L11.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "یخچال یا کیف مدرسه‌ات را در هشت جمله توصیف کن. از *there is/are*، دست‌کم دو اسم ناشمردنی و دو کمیت‌سنج مختلف استفاده کن."
         }
        ],
        "items": [],
        "sample": [
         "*There is some milk in the fridge.*",
         "*There are three eggs on the top shelf.*",
         "*There isn't any cheese.*",
         "*There is a little rice in a box.*",
         "*There are a few apples.*",
         "*There isn't much space.*",
         "*There are two bottles of water.*",
         "*There is a lot of bread.*"
        ],
        "sampleWhy": [
         "*milk* ناشمردنی ← *There is* + *some*",
         "eggs شمردنی جمع ← There are",
         "منفی ← any",
         "rice ناشمردنی ← a little",
         "apples شمردنی ← a few",
         "منفی + ناشمردنی ← much",
         "برای شمردن ناشمردنی، واحد لازم است",
         "bread ناشمردنی ← a lot of"
        ],
        "sampleNote": "there is/are، دو اسم ناشمردنی و دو کمیت‌سنج"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**محلهٔ خودت را برای یک مسافر توصیف کن.** ده جمله دربارهٔ اینکه چه چیزهایی آنجا هست و چه چیزهایی نیست. دست‌کم سه جملهٔ منفی داشته باشد."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.furniture",
         "en": "furniture",
         "fa": "اثاثیه",
         "pos": "n",
         "theme": "TH.home",
         "note": "همیشه ناشمردنی"
        },
        {
         "id": "V.advice",
         "en": "advice",
         "fa": "نصیحت، توصیه",
         "pos": "n",
         "theme": "TH.communication",
         "note": "*a piece of advice*"
        },
        {
         "id": "V.information",
         "en": "information",
         "fa": "اطلاعات",
         "pos": "n",
         "theme": "TH.communication",
         "note": "همیشه مفرد"
        },
        {
         "id": "V.news",
         "en": "news",
         "fa": "خبر",
         "pos": "n",
         "theme": "TH.communication",
         "note": "مفرد، با فعل مفرد"
        },
        {
         "id": "V.bottle",
         "en": "bottle",
         "fa": "بطری",
         "pos": "n",
         "theme": "TH.food",
         "note": "*a bottle of water*"
        },
        {
         "id": "V.glass",
         "en": "glass",
         "fa": "لیوان",
         "pos": "n",
         "theme": "TH.food",
         "note": "*a glass of milk*"
        },
        {
         "id": "V.shelf",
         "en": "shelf",
         "fa": "قفسه",
         "pos": "n",
         "theme": "TH.home",
         "note": "جمع: *shelves*"
        },
        {
         "id": "V.fridge",
         "en": "fridge",
         "fa": "یخچال",
         "pos": "n",
         "theme": "TH.home",
         "note": "= refrigerator"
        },
        {
         "id": "V.elevator",
         "en": "elevator",
         "fa": "آسانسور",
         "pos": "n",
         "theme": "TH.home",
         "note": "بریتانیایی: *lift*"
        },
        {
         "ref": "V.enough",
         "note": "*enough time*"
        },
        {
         "id": "V.several",
         "en": "several",
         "fa": "چندین",
         "pos": "det",
         "theme": "TH.function",
         "note": "با شمردنی جمع"
        },
        {
         "id": "V.plenty-of",
         "en": "plenty of",
         "fa": "فراوان",
         "pos": "det",
         "theme": "TH.function",
         "note": "با هر دو"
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
         "I'll send you 10 sentences about my room and my city.",
         "Check only these: there is / there are, countable and uncountable nouns, and the choice between some, any, much, many, a few, a little.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "At the end, list the uncountable nouns I got wrong.",
         "Wait for my sentences."
        ],
        "what": "فقط *there is / there are*، شمردنی و ناشمردنی و کمیت‌سنج‌ها را بررسی می‌کند، و ناشمردنی‌های غلط تو را فهرست می‌کند.",
        "give": "ده جمله دربارهٔ اتاق و شهرت بنویس: چه چیزی هست، چقدر هست.",
        "output": "برای هر جمله سه سطر، و در پایان فهرست اسم‌های ناشمردنی که اشتباه کردی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج جمله با *there is* و *there are* بسازی.",
        "پنج اسم ناشمردنی نام ببری و راه شمردنشان را بگویی.",
        "بگویی چرا *I don't have some money* غلط است.",
        "تفاوت *a few friends* و *few friends* را توضیح دهی.",
        "بگویی چرا *two coffees* در رستوران درست است."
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
   "id": "G.L12",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** با حال ساده می‌توانستی بگویی «هر روز به مدرسه می‌روم». اما نمی‌توانستی بگویی «الان دارم به مدرسه می‌روم». این درس، **همین لحظه** را به زبانت اضافه می‌کند."
      },
      {
       "p": "**چرا حالا؟** چون این اولین ساختاری است که از **دو فعل** ساخته می‌شود، و برای همین باید بعد از تسلط بر تک‌فعل بیاید. اینجاست که *be* بالاخره کار دومش را نشان می‌دهد — همان چیزی که در [[lesson:G.L01]] وعده دادیم."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L01]] (*be*) و [[lesson:G.L05]] (حال ساده). مبنای [[lesson:G.L17]] (گذشتهٔ استمراری) و [[lesson:G.L28]] (مجهول) است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی همین حالا چه اتفاقی می‌افتد، وضعیت موقت را توصیف کنی، و از عادت‌هایت جدایش کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "خبر خوب: **فارسی محاوره هم استمراری دارد.** «دارم می‌خورم» دقیقاً همان کاری را می‌کند که *I am eating* می‌کند. پس مفهومش برایت تازه نیست — همان چیزی که در [[sec:G01.S16]] دیدی."
      },
      {
       "p": "خبر بد: **فارسی می‌تواند از آن صرف‌نظر کند و انگلیسی نمی‌تواند.** جملهٔ «الان کتاب می‌خوانم» در فارسی کاملاً طبیعی است و همان معنای «دارم کتاب می‌خوانم» را می‌دهد. در انگلیسی این دو جمله دو معنای متفاوت دارند:"
      },
      {
       "table": {
        "head": [
         "انگلیسی",
         "معنی"
        ],
        "rows": [
         [
          "*I read books.*",
          "عادت دارم کتاب بخوانم"
         ],
         [
          "*I am reading a book.*",
          "همین حالا مشغول خواندنم"
         ]
        ]
       }
      },
      {
       "p": "پس این از نوع **یک به چند** است: یک صورت فارسی، دو صورت انگلیسی با دو معنای متفاوت. و انتخاب اشتباه، معنا را عوض می‌کند نه فقط دستور را."
      }
     ],
     "contrast": [
      "CT.same",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "*I **play** football every Friday.*",
        "*Look! He **is playing** football.*",
        "*She **works** in a bank.*",
        "*She **is working** at home this week.*"
       ]
      },
      {
       "p": "سؤال: در دو جملهٔ اول چه چیزی فرق کرد؟ و در دو جملهٔ آخر، کدام‌یک وضعیت همیشگی است و کدام موقتی؟"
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
        "**Subject + am/is/are + verb-ing**"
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
          "*I am reading. · She is working.*"
         ],
         [
          "منفی",
          "*I'm not reading. · She isn't working.*"
         ],
         [
          "پرسشی",
          "*Are you reading? · Is she working?*"
         ],
         [
          "پاسخ کوتاه",
          "*Yes, I am. / No, I'm not.*"
         ]
        ]
       }
      },
      {
       "p": "توجه کن که برای منفی و سؤال هیچ *do* یا *does* لازم نیست — چون *be* در جمله هست و خودش کار کمکی را انجام می‌دهد، دقیقاً مثل [[lesson:G.L06]]."
      },
      {
       "h": {
        "fa": "املای *-ing*",
        "en": "Spelling of *-ing*"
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
          "*play → playing*"
         ],
         [
          "*e* پایانی حذف می‌شود",
          "*write → writing · make → making*"
         ],
         [
          "تک‌هجایی با یک صدادار و یک بی‌صدا: بی‌صدا دو برابر",
          "*run → running · sit → sitting*"
         ],
         [
          "*ie* به *y* تبدیل می‌شود",
          "*lie → lying · die → dying*"
         ]
        ]
       }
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
         "حال ساده",
         "حال استمراری"
        ],
        "rows": [
         [
          "عادت و تکرار: *I go to school every day.*",
          "همین لحظه: *I am going to school now.*"
         ],
         [
          "حقیقت کلی: *Water boils at 100 degrees.*",
          "وضعیت موقت: *She is living with her aunt this month.*"
         ],
         [
          "وضعیت پایدار: *He lives in Yazd.*",
          "تغییر در جریان: *The weather is getting warmer.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "نشانه‌های زمانی",
        "en": "Time Markers"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "با حال ساده",
         "با حال استمراری"
        ],
        "rows": [
         [
          "*every day, usually, often, always, never*",
          "*now, right now, at the moment, today, this week*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "افعالی که استمراری نمی‌شوند",
        "en": "Stative Verbs"
       },
       "lvl": 4
      },
      {
       "p": "بعضی فعل‌ها **حالت** را نشان می‌دهند نه **عمل**، و در انگلیسی معمولاً به شکل استمراری نمی‌آیند:"
      },
      {
       "table": {
        "head": [
         "گروه",
         "فعل‌ها"
        ],
        "rows": [
         [
          "احساس و نظر",
          "*like, love, hate, want, need, prefer*"
         ],
         [
          "ذهن",
          "*know, understand, remember, forget, think (= believe)*"
         ],
         [
          "مالکیت",
          "*have (= own), belong*"
         ],
         [
          "حواس",
          "*see, hear, smell, taste*"
         ]
        ]
       }
      },
      {
       "quote": [
        "*I **know** the answer.* ✓ — *I am knowing the answer.* ✗",
        "*She **wants** tea.* ✓ — *She is wanting tea.* ✗"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*always* با استمراری",
     "content": [
      {
       "p": "قاعده گفت *always* با حال ساده می‌آید. اما این جمله را هم می‌شنوی:"
      },
      {
       "quote": [
        "*He **is always losing** his keys.*"
       ]
      },
      {
       "p": "این غلط نیست؛ معنایش عوض شده. حال استمراری با *always* حس **شکایت یا کلافگی** می‌دهد: «همه‌اش کلیدهایش را گم می‌کند!»"
      },
      {
       "table": {
        "head": [
         "صورت",
         "معنی"
        ],
        "rows": [
         [
          "*He always loses his keys.*",
          "یک عادت، بی‌قضاوت"
         ],
         [
          "*He is always losing his keys.*",
          "و این آزارم می‌دهد"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L01]] گفتیم *be* فعل اصلی جمله است و در همان‌جا قول دادیم که کار دومی هم دارد. **حالا وقتش رسید.**"
      },
      {
       "table": {
        "head": [
         "نقش",
         "نمونه",
         "*be* چه‌کار می‌کند"
        ],
        "rows": [
         [
          "فعل اصلی",
          "*She **is** a doctor.*",
          "معنا می‌رساند: «بودن»"
         ],
         [
          "فعل کمکی",
          "*She **is** working.*",
          "معنایی ندارد؛ فقط ساختار می‌سازد"
         ]
        ]
       }
      },
      {
       "p": "در جملهٔ دوم، فعل واقعی *working* است و *be* فقط زمان و فاعل را حمل می‌کند. به همین دلیل *He is works* غلط بود (`G-15`) ولی *He is working* درست است: در اولی دو فعل کامل روی یک صندلی نشسته بودند، در دومی یک فعل کامل و یک کمکی."
      },
      {
       "p": "همین *be* کمکی را در [[lesson:G.L17]] برای گذشتهٔ استمراری و در [[lesson:G.L28]] برای مجهول دوباره می‌بینی."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-30",
         "wrong": "*I am knowing him.*",
         "right": "*I **know** him.*",
         "why": "فعل حالتی، استمراری نمی‌شود",
         "source": "SRC.developmental",
         "short": "فعل حالتی به‌صورت استمراری — *I am knowing*"
        },
        {
         "id": "G-31",
         "wrong": "*Look! He plays football.*",
         "right": "*Look! He **is playing** football.*",
         "why": "فارسی برای هر دو یک صورت دارد",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "حال ساده برای «همین حالا» — *Look! He plays*"
        },
        {
         "id": "G-32",
         "wrong": "*She is work here.*",
         "right": "*She is **working** here.*",
         "why": "فراموشی *-ing* بعد از *be*",
         "source": "SRC.developmental",
         "short": "فراموشی *-ing* بعد از *be* — *She is work*"
        }
       ]
      },
      {
       "p": "`G-31` مهم‌تر از آن است که به نظر می‌رسد، چون خطای **معنایی** است نه صرفاً دستوری. اگر بگویی *I read a book now*، شنونده گیج می‌شود: داری از عادتت می‌گویی یا از همین لحظه؟"
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**عکس یا فیلم؟**"
      },
      {
       "p": "حال ساده یک **عکس** از زندگی توست: چیزی که همیشه یا معمولاً درست است. حال استمراری یک **فیلم** در حال پخش است: چیزی که همین حالا دارد جلوی چشمت اتفاق می‌افتد."
      },
      {
       "p": "اگر می‌توانی بگویی *Look!* قبلش، فیلم است."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "پایانهٔ *-ing* در انگلیسی آمریکایی محاوره‌ای اغلب به «ـین» کاهش پیدا می‌کند: *goin'*, *readin'*. این در نوشتار غلط است، اما در گفتار طبیعی مدام می‌شنوی‌اش."
      },
      {
       "p": "و مثل همیشه، *am/is/are* در این ساختار بی‌تکیه است. جملهٔ *She's working* عملاً دو هجا شنیده می‌شود. اگر منتظر شنیدن یک *is* واضح باشی، ساختار را نمی‌شنوی."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L12.X01",
        "type": "B.controlled",
        "title": {
         "fa": "شکل *-ing* را بساز",
         "en": "Make the -ing Form"
        },
        "items": [
         {
          "id": "G.L12.X01.01",
          "q": "write → ___",
          "a": [
           "writing"
          ],
          "why": "e پایانی حذف"
         },
         {
          "id": "G.L12.X01.02",
          "q": "run → ___",
          "a": [
           "running"
          ],
          "why": "تک‌هجایی ← n دو برابر"
         },
         {
          "id": "G.L12.X01.03",
          "q": "play → ___",
          "a": [
           "playing"
          ],
          "why": "حالت عادی"
         },
         {
          "id": "G.L12.X01.04",
          "q": "make → ___",
          "a": [
           "making"
          ],
          "why": "e پایانی حذف"
         },
         {
          "id": "G.L12.X01.05",
          "q": "sit → ___",
          "a": [
           "sitting"
          ],
          "why": "تک‌هجایی ← t دو برابر"
         },
         {
          "id": "G.L12.X01.06",
          "q": "study → ___",
          "a": [
           "studying"
          ],
          "why": "y می‌ماند"
         },
         {
          "id": "G.L12.X01.07",
          "q": "lie → ___",
          "a": [
           "lying"
          ],
          "why": "ie ← y"
         },
         {
          "id": "G.L12.X01.08",
          "q": "come → ___",
          "a": [
           "coming"
          ],
          "why": "e پایانی حذف"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L12.X02",
        "type": "B.recognize",
        "title": {
         "fa": "حال ساده یا حال استمراری؟",
         "en": "Present Simple or Continuous?"
        },
        "items": [
         {
          "id": "G.L12.X02.01",
          "q": "I ___ (go) to school every day.",
          "a": [
           "go"
          ],
          "why": "عادت ← حال ساده"
         },
         {
          "id": "G.L12.X02.02",
          "q": "Look! It ___ (rain).",
          "a": [
           "is raining"
          ],
          "why": "Look! ← همین حالا"
         },
         {
          "id": "G.L12.X02.03",
          "q": "She ___ (not / work) today. She's ill.",
          "a": [
           "isn't working"
          ],
          "why": "وضعیت موقت"
         },
         {
          "id": "G.L12.X02.04",
          "q": "Water ___ (boil) at 100 degrees.",
          "a": [
           "boils"
          ],
          "why": "حقیقت کلی"
         },
         {
          "id": "G.L12.X02.05",
          "q": "What ___ you ___ (do) at the moment?",
          "a": [
           "are / doing"
          ],
          "why": "at the moment ← استمراری"
         },
         {
          "id": "G.L12.X02.06",
          "q": "My father usually ___ (drink) tea after lunch.",
          "a": [
           "drinks"
          ],
          "why": "usually ← حال ساده"
         },
         {
          "id": "G.L12.X02.07",
          "q": "I ___ (know) the answer.",
          "a": [
           "know"
          ],
          "why": "فعل حالتی"
         },
         {
          "id": "G.L12.X02.08",
          "q": "They ___ (build) a new school in our street this year.",
          "a": [
           "are building"
          ],
          "why": "this year ← تغییر در جریان"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L12.X03",
        "type": "B.controlled",
        "title": {
         "fa": "منفی و پرسشی کن",
         "en": "Make It Negative and a Question"
        },
        "items": [
         {
          "id": "G.L12.X03.01",
          "q": "She is watching TV.",
          "a": [
           "*She isn't watching TV. / Is she watching TV?*"
          ],
          "why": "be کمکی است، پس do لازم نیست"
         },
         {
          "id": "G.L12.X03.02",
          "q": "They are playing in the yard.",
          "a": [
           "*They aren't playing in the yard. / Are they playing in the yard?*"
          ],
          "why": "not بعد از are، و وارونگی"
         },
         {
          "id": "G.L12.X03.03",
          "q": "He is doing his homework.",
          "a": [
           "*He isn't doing his homework. / Is he doing his homework?*"
          ],
          "why": "همان الگو با is"
         },
         {
          "id": "G.L12.X03.04",
          "q": "I am sitting in your seat.",
          "a": [
           "*I'm not sitting in your seat. / Am I sitting in your seat?*"
          ],
          "why": "I'm not، و Am در سؤال"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L12.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L12.X04.01",
          "q": "من او را می‌شناسم.",
          "pit": [
           "G-30"
          ],
          "a": [
           "*I know him.*"
          ],
          "why": "`G-30` فعل حالتی استمراری نمی‌شود",
          "accept": [
           "*I know her.*"
          ]
         },
         {
          "id": "G.L12.X04.02",
          "q": "نگاه کن! او دارد فوتبال بازی می‌کند.",
          "pit": [
           "G-31"
          ],
          "a": [
           "*Look! He is playing football.*"
          ],
          "why": "`G-31` همین لحظه ← استمراری",
          "accept": [
           "*Look! She is playing football.*"
          ]
         },
         {
          "id": "G.L12.X04.03",
          "q": "الان دارم درس می‌خوانم.",
          "pit": [
           "G-32"
          ],
          "a": [
           "*I am studying now.*"
          ],
          "why": "`G-32` -ing بعد از be فراموش نشود"
         },
         {
          "id": "G.L12.X04.04",
          "q": "او هر روز ساعت هفت بیدار می‌شود. *(کدام زمان؟)*",
          "a": [
           "*He gets up at seven every day.*"
          ],
          "why": "`G-31` عادت هرروزه ← حال ساده",
          "pit": [
           "G-31"
          ],
          "accept": [
           "*She gets up at seven every day.*"
          ]
         },
         {
          "id": "G.L12.X04.05",
          "q": "این هفته در خانه کار می‌کند. *(موقتی)*",
          "a": [
           "*She is working at home this week.*"
          ],
          "why": "`G-31` this week ← وضعیت موقت",
          "pit": [
           "G-31"
          ]
         },
         {
          "id": "G.L12.X04.06",
          "q": "آن‌ها الان تلویزیون تماشا نمی‌کنند.",
          "a": [
           "*They aren't watching TV now.*"
          ],
          "why": "`G-32` منفی استمراری با aren't",
          "pit": [
           "G-32"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L12.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله بنویس: چهار تا دربارهٔ کارهایی که هر روز می‌کنی، و چهار تا دربارهٔ چیزهایی که همین حالا در اطرافت در جریان است."
         }
        ],
        "items": [],
        "sample": [
         "*I get up at six every day.*",
         "*I usually walk to school.*",
         "*My mother cooks lunch on Fridays.*",
         "*We watch a film every weekend.*",
         "*I am sitting at my desk now.*",
         "*My brother is playing a game.*",
         "*It is raining outside.*",
         "*My mother is talking on the phone.*"
        ],
        "sampleWhy": [
         "*every day* ← عادت، حال ساده",
         "usually ← حال ساده",
         "on Fridays ← تکرار",
         "every weekend ← تکرار",
         "now ← استمراری",
         "استمراری برای کار در جریان",
         "هوا در همین لحظه",
         "-ing بعد از is فراموش نشود"
        ],
        "sampleNote": "چهار جملهٔ عادت، چهار جملهٔ همین لحظه"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک عکس را توصیف کن.** یک عکس از گوشی‌ات انتخاب کن و در هشت جمله بگو چه کسانی در آن هستند، هرکدام چه‌کار می‌کنند، و کجا هستند. همهٔ جمله‌های مربوط به «در حال انجام» باید استمراری باشند."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.at-the-moment",
         "en": "at the moment",
         "fa": "همین حالا",
         "pos": "phr",
         "theme": "TH.time",
         "note": "با استمراری"
        },
        {
         "id": "V.right-now",
         "en": "right now",
         "fa": "همین الان",
         "pos": "phr",
         "theme": "TH.time",
         "note": "با استمراری"
        },
        {
         "id": "V.these-days",
         "en": "these days",
         "fa": "این روزها",
         "pos": "phr",
         "theme": "TH.time",
         "note": "وضعیت موقت"
        },
        {
         "id": "V.build",
         "en": "build",
         "fa": "ساختن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*building*"
        },
        {
         "id": "V.wear",
         "en": "wear",
         "fa": "پوشیدن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*She is wearing a coat.*"
        },
        {
         "id": "V.carry",
         "en": "carry",
         "fa": "حمل کردن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*carrying*"
        },
        {
         "id": "V.smile",
         "en": "smile",
         "fa": "لبخند زدن",
         "pos": "v",
         "theme": "TH.feelings",
         "note": "—"
        },
        {
         "id": "V.shout",
         "en": "shout",
         "fa": "فریاد زدن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "↔ whisper"
        },
        {
         "id": "V.get",
         "en": "get",
         "fa": "شدن، گرفتن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*It's getting cold.*"
        },
        {
         "id": "V.stay",
         "en": "stay",
         "fa": "ماندن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*stay at home*"
        },
        {
         "id": "V.ill",
         "en": "ill",
         "fa": "بیمار",
         "pos": "adj",
         "theme": "TH.body",
         "note": "= sick · ↔ healthy"
        },
        {
         "id": "V.lunch-break",
         "en": "lunch break",
         "fa": "زنگ ناهار",
         "pos": "n",
         "theme": "TH.school",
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
        "pattern": "AI-1",
        "en": [
         "Let's do a phone call role-play. You call me and ask what I am doing right now, then what I usually do at this time.",
         "Rules: one short question at a time. Use only present simple and present continuous.",
         "After 8 turns, tell me in Persian if I chose the right tense each time.",
         "Don't correct me during the call."
        ],
        "what": "یک تماس تلفنی می‌سازد که در آن مدام باید بین «الان» و «همیشه» انتخاب کنی — یعنی بین حال استمراری و حال ساده.",
        "give": "به سؤال‌ها جواب بده: الان چه می‌کنی، و معمولاً این ساعت چه می‌کنی.",
        "output": "هشت نوبت گفت‌وگو، و در پایان گزارش فارسی دربارهٔ انتخاب زمان در هر جواب."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "شکل *-ing* را برای پنج فعل مختلف درست بسازی.",
        "تفاوت *I read* و *I am reading* را با دو جمله نشان دهی.",
        "پنج فعل حالتی نام ببری.",
        "بگویی چرا *He is works* غلط است ولی *He is working* درست.",
        "یک عکس را در پنج جملهٔ استمراری توصیف کنی."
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
   "id": "G.L13",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** صفت در [[lesson:G.L04]] به تو اجازه داد **اسم** را توصیف کنی. قید اجازه می‌دهد **فعل** را توصیف کنی: نه فقط «او می‌دود»، بلکه «او تند می‌دود» و «او همیشه می‌دود»."
      },
      {
       "p": "**چرا حالا؟** چون حالا هر دو زمان حال را داری و می‌توانی بگویی کاری چند وقت یک‌بار انجام می‌شود. و چون جایگاه قید در انگلیسی قاعده‌مند است، در حالی که در فارسی تقریباً آزاد — یک تفاوت که تا سطح‌های بالا خطا می‌سازد."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L04]] (صفت) و [[lesson:G.L05]] (`SVOMPT`). مبنای [[lesson:G.L19]] است، چون قیدها هم مقایسه‌ای می‌شوند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی کاری **چطور** انجام می‌شود و **هر چند وقت یک‌بار**."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "**اول: فارسی اغلب یک کلمه را هم صفت می‌کند و هم قید.** «او خوب است» و «او خوب می‌نویسد» — کلمهٔ «خوب» در هر دو یکی است. انگلیسی دو صورت جدا دارد: *good* و *well*. این از نوع **یک به چند** است و باعث می‌شود *He speaks English good* را به‌جای *He speaks English well* بسازی. (دقت کن: *He speaks **good** English* درست است، چون آنجا *good* صفتِ *English* است. فقط وقتی کلمه فعل را توصیف می‌کند، قید لازم است.)"
      },
      {
       "p": "**دوم: جای قید در فارسی تقریباً آزاد است.** «همیشه صبح ورزش می‌کنم»، «صبح‌ها همیشه ورزش می‌کنم»، «ورزش را همیشه صبح می‌کنم» — همه طبیعی‌اند. انگلیسی جای مشخصی برای هر نوع قید دارد و جابه‌جایی، جمله را غیرطبیعی می‌کند."
      }
     ],
     "contrast": [
      "CT.absentEn",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "She sings **beautifully**.",
        "She **always** sings in the car.",
        "She is **always** happy.",
        "She sings in the car **every morning**."
       ]
      },
      {
       "p": "سؤال: در جملهٔ دوم *always* قبل از فعل آمده، در جملهٔ سوم بعد از آن. چه چیزی فرق کرده است؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "قید حالت",
        "en": "Adverbs of Manner"
       },
       "lvl": 4
      },
      {
       "p": "از صفت ساخته می‌شوند، با افزودن *-ly*:"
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
          "*quick → quickly · slow → slowly*"
         ],
         [
          "حرف بی‌صدا + *y*",
          "*happy → happily · easy → easily*"
         ],
         [
          "پایان *-le*",
          "*terrible → terribly · simple → simply*"
         ],
         [
          "پایان *-ic*",
          "*automatic → automatically*"
         ]
        ]
       }
      },
      {
       "p": "و چند مورد بی‌قاعده که باید بشناسی:"
      },
      {
       "table": {
        "head": [
         "صفت",
         "قید"
        ],
        "rows": [
         [
          "good",
          "**well**"
         ],
         [
          "fast",
          "fast"
         ],
         [
          "hard",
          "hard"
         ],
         [
          "late",
          "late"
         ],
         [
          "early",
          "early"
         ]
        ]
       }
      },
      {
       "p": "توجه: *hardly* وجود دارد اما معنایش «به‌سختی» نیست، «تقریباً هیچ» است: *I hardly know him* یعنی «تقریباً نمی‌شناسمش»."
      },
      {
       "p": "**جایگاه:** معمولاً بعد از فعل، و اگر مفعول باشد بعد از مفعول:"
      },
      {
       "quote": [
        "*He drives **carefully**.* · *She speaks English **well**.*",
        "✗ *He drives carefully the car.*"
       ]
      },
      {
       "h": {
        "fa": "قید تکرار",
        "en": "Adverbs of Frequency"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "قید",
         "تقریباً چند درصد"
        ],
        "rows": [
         [
          "*always*",
          "100"
         ],
         [
          "*usually*",
          "90"
         ],
         [
          "*often*",
          "70"
         ],
         [
          "*sometimes*",
          "50"
         ],
         [
          "*rarely / seldom*",
          "10"
         ],
         [
          "*never*",
          "0"
         ]
        ]
       }
      },
      {
       "p": "**جایگاه — قاعدهٔ میانی:**"
      },
      {
       "table": {
        "head": [
         "موقعیت",
         "قاعده",
         "نمونه"
        ],
        "rows": [
         [
          "با فعل اصلی",
          "**قبل** از فعل",
          "*I **always** get up at six.*"
         ],
         [
          "با *be*",
          "**بعد** از آن",
          "*She is **always** late.*"
         ],
         [
          "با فعل کمکی",
          "**بین** کمکی و فعل اصلی",
          "*He is **always** working.*"
         ],
         [
          "در منفی",
          "بعد از *don't/doesn't*",
          "*I don't **usually** go out.*"
         ]
        ]
       }
      },
      {
       "p": "اسم فنی این جایگاه، **موقعیت میانی — mid-position** است."
      },
      {
       "p": "نکته: *never* خودش منفی است، پس با *not* نمی‌آید. *I don't never go* غلط است."
      },
      {
       "h": {
        "fa": "عبارت‌های تکرار",
        "en": "Frequency Phrases"
       },
       "lvl": 4
      },
      {
       "p": "اینها قید تک‌کلمه‌ای نیستند و جایشان **آخر جمله** است:"
      },
      {
       "quote": [
        "*every day, once a week, twice a month, three times a year*"
       ]
      },
      {
       "quote": [
        "*I go to the gym **twice a week**.*"
       ]
      },
      {
       "h": {
        "fa": "ترتیب کلی",
        "en": "Back to `SVOMPT`"
       },
       "lvl": 4
      },
      {
       "p": "حالا می‌توانی زنجیرهٔ کامل [[lesson:G.L05]] را ببینی:"
      },
      {
       "quote": [
        "*She reads books **quietly** *(Manner)* **in her room** *(Place)* **every night** *(Time)*.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "صفت یا قید؟",
     "content": [
      {
       "table": {
        "head": [
         "اگر توصیف می‌کند",
         "از کدام استفاده کن",
         "نمونه"
        ],
        "rows": [
         [
          "اسم",
          "صفت",
          "*He is a **careful** driver.*"
         ],
         [
          "فعل",
          "قید",
          "*He drives **carefully**.*"
         ]
        ]
       }
      },
      {
       "p": "**اما یک استثنای مهم:** بعد از فعل‌های حالتی و حسی — *be, look, feel, smell, taste, sound, seem* — **صفت** می‌آید نه قید، چون در واقع فاعل را توصیف می‌کند نه عمل را:"
      },
      {
       "table": {
        "head": [
         "درست",
         "غلط"
        ],
        "rows": [
         [
          "*You look **tired**.*",
          "*You look tiredly.*"
         ],
         [
          "*This soup tastes **good**.*",
          "*This soup tastes well.*"
         ],
         [
          "*She seems **happy**.*",
          "*She seems happily.*"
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
         "id": "G-33",
         "wrong": "*He speaks English good.*",
         "right": "*He speaks English **well**.*",
         "why": "فارسی صفت و قید را جدا نمی‌کند",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "صفت به‌جای قید — *speaks English good*"
        },
        {
         "id": "G-34",
         "wrong": "*I go always to school on foot.*",
         "right": "*I **always go** to school on foot.*",
         "why": "جای قید تکرار",
         "source": "SRC.developmental",
         "short": "جای قید تکرار — *I go always*"
        },
        {
         "id": "G-35",
         "wrong": "*I don't never go there.*",
         "right": "*I **never** go there.*",
         "why": "*never* خودش منفی است",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "منفی مضاعف — *I don't never go*"
        }
       ]
      },
      {
       "p": "`G-34` را با یک تصویر ساده به یاد بسپار: قید تکرار **درست قبل از فعل اصلی** می‌ایستد، مثل کسی که پیش از شروع کار یک تذکر می‌دهد. تنها استثنا *be* است که قید را پشت سر خودش می‌گذارد."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**قبل از فعل اصلی، بعد از `be`.**"
      },
      {
       "p": "این یک خط، هر چهار حالت جدول را پوشش می‌دهد. و اگر فعل کمکی هم باشد، قید بین کمکی و اصلی می‌نشیند — که باز همان «قبل از فعل اصلی» است."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "افزودن *-ly* گاهی یک هجا اضافه می‌کند و گاهی نه، اما **جای تکیه هرگز عوض نمی‌شود**:"
      },
      {
       "quote": [
        "**BEAU**-ti-ful → **BEAU**-ti-ful-ly · **CARE**-ful → **CARE**-ful-ly"
       ]
      },
      {
       "p": "این خبر خوبی است: برخلاف *record* در [[sec:G01.S02]]، اینجا لازم نیست نگران جابه‌جایی تکیه باشی."
      },
      {
       "p": "و در گفتار سریع، *-ly* بعد از *l* تقریباً ادغام می‌شود: *fully*, *really* اغلب کوتاه‌تر از آنچه انتظار داری شنیده می‌شوند."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L13.X01",
        "type": "B.controlled",
        "title": {
         "fa": "قید بساز",
         "en": "Make Adverbs"
        },
        "items": [
         {
          "id": "G.L13.X01.01",
          "q": "quick → ___",
          "a": [
           "quickly"
          ],
          "why": "حالت عادی + ly"
         },
         {
          "id": "G.L13.X01.02",
          "q": "happy → ___",
          "a": [
           "happily"
          ],
          "why": "حرف بی‌صدا + y ← ily"
         },
         {
          "id": "G.L13.X01.03",
          "q": "good → ___",
          "a": [
           "well"
          ],
          "why": "بی‌قاعده"
         },
         {
          "id": "G.L13.X01.04",
          "q": "careful → ___",
          "a": [
           "carefully"
          ],
          "why": "حالت عادی + ly"
         },
         {
          "id": "G.L13.X01.05",
          "q": "easy → ___",
          "a": [
           "easily"
          ],
          "why": "حرف بی‌صدا + y ← ily"
         },
         {
          "id": "G.L13.X01.06",
          "q": "fast → ___",
          "a": [
           "fast"
          ],
          "why": "بی‌قاعده، بدون تغییر"
         },
         {
          "id": "G.L13.X01.07",
          "q": "terrible → ___",
          "a": [
           "terribly"
          ],
          "why": "پایان le ← ly"
         },
         {
          "id": "G.L13.X01.08",
          "q": "late → ___",
          "a": [
           "late"
          ],
          "why": "بی‌قاعده، بدون تغییر"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L13.X02",
        "type": "B.controlled",
        "title": {
         "fa": "قید را در جای درست بگذار",
         "en": "Put the Adverb in Place"
        },
        "items": [
         {
          "id": "G.L13.X02.01",
          "q": "I get up at six. *(always)*",
          "a": [
           "*I always get up at six.*"
          ],
          "why": "قبل از فعل اصلی"
         },
         {
          "id": "G.L13.X02.02",
          "q": "She is late. *(never)*",
          "a": [
           "*She is never late.*"
          ],
          "why": "بعد از be"
         },
         {
          "id": "G.L13.X02.03",
          "q": "They go to the cinema. *(sometimes)*",
          "a": [
           "*They sometimes go to the cinema.*"
          ],
          "why": "قبل از فعل اصلی"
         },
         {
          "id": "G.L13.X02.04",
          "q": "He is working. *(always)*",
          "a": [
           "*He is always working.*"
          ],
          "why": "بین کمکی و فعل اصلی"
         },
         {
          "id": "G.L13.X02.05",
          "q": "We don't watch TV. *(usually)*",
          "a": [
           "*We don't usually watch TV.*"
          ],
          "why": "بعد از don't"
         },
         {
          "id": "G.L13.X02.06",
          "q": "I go to the gym. *(twice a week)*",
          "a": [
           "*I go to the gym twice a week.*"
          ],
          "why": "عبارت تکرار ← آخر جمله"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L13.X03",
        "type": "B.recognize",
        "title": {
         "fa": "صفت یا قید؟",
         "en": "Adjective or Adverb?"
        },
        "items": [
         {
          "id": "G.L13.X03.01",
          "q": "She sings very ___ (beautiful).",
          "a": [
           "beautifully"
          ],
          "why": "فعل sings را توصیف می‌کند"
         },
         {
          "id": "G.L13.X03.02",
          "q": "You look ___ (tired).",
          "a": [
           "tired"
          ],
          "why": "بعد از look صفت می‌آید"
         },
         {
          "id": "G.L13.X03.03",
          "q": "He is a ___ (careful) driver.",
          "a": [
           "careful"
          ],
          "why": "اسم driver را توصیف می‌کند"
         },
         {
          "id": "G.L13.X03.04",
          "q": "He drives ___ (careful).",
          "a": [
           "carefully"
          ],
          "why": "فعل drives را توصیف می‌کند"
         },
         {
          "id": "G.L13.X03.05",
          "q": "This cake tastes ___ (good).",
          "a": [
           "good"
          ],
          "why": "بعد از taste صفت می‌آید"
         },
         {
          "id": "G.L13.X03.06",
          "q": "She speaks English ___ (good).",
          "a": [
           "well"
          ],
          "why": "فعل speaks را توصیف می‌کند"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L13.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L13.X04.01",
          "q": "او انگلیسی را خوب صحبت می‌کند.",
          "pit": [
           "G-33"
          ],
          "a": [
           "*He speaks English well.*"
          ],
          "why": "`G-33` قید، نه صفت",
          "accept": [
           "*She speaks English well.*"
          ]
         },
         {
          "id": "G.L13.X04.02",
          "q": "من همیشه با اتوبوس به مدرسه می‌روم.",
          "pit": [
           "G-34"
          ],
          "a": [
           "*I always go to school by bus.*"
          ],
          "why": "`G-34` قبل از فعل اصلی"
         },
         {
          "id": "G.L13.X04.03",
          "q": "من هرگز آنجا نمی‌روم.",
          "pit": [
           "G-35"
          ],
          "a": [
           "*I never go there.*"
          ],
          "why": "`G-35` never خودش منفی است"
         },
         {
          "id": "G.L13.X04.04",
          "q": "او همیشه دیر می‌کند. *(با be)*",
          "a": [
           "*She is always late.*"
          ],
          "why": "`G-34` بعد از be",
          "pit": [
           "G-34"
          ],
          "accept": [
           "*He is always late.*"
          ]
         },
         {
          "id": "G.L13.X04.05",
          "q": "آن‌ها هفته‌ای دو بار فوتبال بازی می‌کنند.",
          "a": [
           "*They play football twice a week.*"
          ],
          "why": "`G-34` عبارت تکرار در آخر",
          "pit": [
           "G-34"
          ]
         },
         {
          "id": "G.L13.X04.06",
          "q": "خسته به نظر می‌رسی. *(فعل حسی)*",
          "a": [
           "*You look tired.*"
          ],
          "why": "`G-33` فعل حسی ← صفت",
          "pit": [
           "G-33"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L13.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله دربارهٔ عادت‌هایت بنویس: در چهار جمله از قید تکرار استفاده کن و در چهار جملهٔ دیگر از قید حالت."
         }
        ],
        "items": [],
        "sample": [
         "*I always have breakfast before school.*",
         "*I often read before I sleep.*",
         "*I sometimes forget my keys.*",
         "*I never drink coffee at night.*",
         "*I walk to school slowly.*",
         "*My sister sings beautifully.*",
         "*He drives very carefully.*",
         "*She speaks English well.*"
        ],
        "sampleWhy": [
         "*always* قبل از فعل اصلی",
         "قید تکرار قبل از فعل اصلی",
         "همان جایگاه میانی",
         "never خودش منفی است",
         "قید حالت بعد از فعل",
         "قید ساخته‌شده با ly",
         "very قبل از قید",
         "well قید بی‌قاعدهٔ good"
        ],
        "sampleNote": "چهار قید تکرار، چهار قید حالت"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک نظرسنجی کوچک بنویس و انجام بده.** شش سؤال با *How often…?* بساز، از دو نفر بپرس، و نتیجه را در شش جمله با قید تکرار بنویس."
      },
      {
       "p": "نمونه: *My brother never plays computer games, but he often watches films.*"
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.carefully",
         "en": "carefully",
         "fa": "با دقت",
         "pos": "adv",
         "theme": "TH.function",
         "note": "↔ carelessly"
        },
        {
         "id": "V.quietly",
         "en": "quietly",
         "fa": "بی‌سروصدا",
         "pos": "adv",
         "theme": "TH.function",
         "note": "↔ loudly"
        },
        {
         "id": "V.slowly",
         "en": "slowly",
         "fa": "آهسته",
         "pos": "adv",
         "theme": "TH.function",
         "note": "↔ quickly"
        },
        {
         "id": "V.well",
         "en": "well",
         "fa": "خوب (قید)",
         "pos": "adv",
         "theme": "TH.function",
         "note": "قید بی‌قاعدهٔ *good*"
        },
        {
         "id": "V.hardly",
         "en": "hardly",
         "fa": "تقریباً هیچ",
         "pos": "adv",
         "theme": "TH.function",
         "note": "≠ *hard*"
        },
        {
         "id": "V.seldom",
         "en": "seldom",
         "fa": "به‌ندرت",
         "pos": "adv",
         "theme": "TH.function",
         "note": "= rarely"
        },
        {
         "id": "V.once",
         "en": "once",
         "fa": "یک بار",
         "pos": "adv",
         "theme": "TH.time",
         "note": "*once a week*"
        },
        {
         "id": "V.twice",
         "en": "twice",
         "fa": "دو بار",
         "pos": "adv",
         "theme": "TH.time",
         "note": "*twice a month*"
        },
        {
         "id": "V.on-foot",
         "en": "on foot",
         "fa": "پیاده",
         "pos": "phr",
         "theme": "TH.travel",
         "note": "*go on foot*"
        },
        {
         "id": "V.gym",
         "en": "gym",
         "fa": "باشگاه",
         "pos": "n",
         "theme": "TH.free",
         "note": "—"
        },
        {
         "id": "V.seem",
         "en": "seem",
         "fa": "به نظر رسیدن",
         "pos": "v",
         "theme": "TH.describing",
         "note": "با صفت می‌آید"
        },
        {
         "id": "V.taste",
         "en": "taste",
         "fa": "مزه دادن",
         "pos": "v",
         "theme": "TH.food",
         "note": "با صفت می‌آید"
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
         "I'll send you 10 sentences with adverbs.",
         "Check only these: adverb formation with -ly, the position of frequency adverbs, and the choice between adjective and adverb.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "Wait for my sentences."
        ],
        "what": "فقط ساختن قید با *-ly*، جای قید تکرار، و انتخاب بین صفت و قید را بررسی می‌کند.",
        "give": "ده جمله دربارهٔ عادت‌هایت بنویس: چطور و چقدر کاری را انجام می‌دهی.",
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
        "از پنج صفت، قید بسازی.",
        "شش قید تکرار را به ترتیب بسامد بگویی.",
        "قید تکرار را با *be* و با فعل اصلی در جای درست بگذاری.",
        "بگویی چرا *He speaks English good* غلط است.",
        "سه جمله با فعل حسی و صفت بسازی."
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
   "id": "G.L14",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا فقط می‌توانستی بگویی چه چیزی هست یا اتفاق می‌افتد. `can` اولین **فعل وجهی — modal verb** توست و در را به روی چیز تازه‌ای باز می‌کند: توانایی، اجازه، امکان، و مؤدبانه چیزی خواستن."
      },
      {
       "p": "**چرا حالا؟** چون افعال وجهی رفتار دستوری کاملاً متفاوتی دارند و بهتر است اول با ساده‌ترین و پرکاربردترین‌شان آشنا شوی. وقتی الگوی `can` را گرفتی، پنج فعل وجهی دیگر در [[lesson:G.L23]] تقریباً رایگان‌اند."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L05]] و 6 (شکل ساده و فعل کمکی) و [[lesson:G.L08]] (جملهٔ امری و ادب). مبنای [[lesson:G.L23]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی چه کاری بلدی، اجازه بگیری و بدهی، مؤدبانه درخواست کنی، و پیشنهاد کمک بدهی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی «توانستن» را مثل هر فعل دیگری صرف می‌کند: «می‌توانم»، «می‌توانی»، «می‌تواند». و فعل دوم بعد از آن به شکل خاصی می‌آید: «می‌توانم **بروم**»."
      },
      {
       "p": "انگلیسی `can` را اصلاً صرف نمی‌کند. برای همهٔ فاعل‌ها یکسان است و فعل بعدش همیشه **شکل ساده** است، بدون *to* و بدون *-s*. این سادگی، خودش یک دام می‌سازد: چون فراگیر انتظار دارد چیزی تغییر کند، چیزی اضافه می‌کند که نباید."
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
        "*I **can** swim.*",
        "*She **can** swim.*",
        "***Can** you help me?*",
        "*You **can't** park here.*"
       ]
      },
      {
       "p": "سؤال: در دو جملهٔ اول، چه چیزی با تغییر فاعل عوض شد؟ و در جملهٔ سوم، برای ساختن سؤال چه چیزی لازم شد؟"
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
        "**Subject + can + base form**"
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
          "*I can swim. · He can swim.*"
         ],
         [
          "منفی",
          "*I can't swim.* (کامل: *cannot*)"
         ],
         [
          "پرسشی",
          "*Can you swim?*"
         ],
         [
          "پاسخ کوتاه",
          "*Yes, I can. / No, I can't.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "سه «نه»",
        "en": "Three Nos"
       },
       "lvl": 4
      },
      {
       "p": "این سه قاعده دربارهٔ همهٔ افعال وجهی صادق است و ارزش حفظ‌کردن دارد:"
      },
      {
       "table": {
        "head": [
         "قاعده",
         "غلط",
         "درست"
        ],
        "rows": [
         [
          "**نه** *-s* سوم‌شخص",
          "*He cans*",
          "*He **can***"
         ],
         [
          "**نه** *to* بعد از آن",
          "*I can to swim*",
          "*I **can swim***"
         ],
         [
          "**نه** *do/does* در سؤال و منفی",
          "*Do you can swim?*",
          "***Can** you swim?*"
         ]
        ]
       }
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
         "نمونه"
        ],
        "rows": [
         [
          "توانایی",
          "*I can play the guitar.*"
         ],
         [
          "اجازه",
          "*You can use my phone.*"
         ],
         [
          "امکان",
          "*It can be very cold in Tabriz.*"
         ],
         [
          "درخواست و پیشنهاد",
          "*Can you help me? · Can I help you?*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "گذشته و آینده",
        "en": "Past and Future Forms"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "زمان",
         "صورت"
        ],
        "rows": [
         [
          "حال",
          "*can*"
         ],
         [
          "گذشته",
          "*could*"
         ],
         [
          "آینده",
          "*will be able to* ([[lesson:G.L18]])"
         ]
        ]
       }
      },
      {
       "quote": [
        "*I **could** swim when I was six.* — [[lesson:G.L15]] و 16 گذشته را کامل می‌کنند."
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*can* یا *could*؟",
     "content": [
      {
       "p": "`could` فقط گذشتهٔ `can` نیست؛ در زمان حال هم به کار می‌رود و آن‌وقت **مؤدب‌تر** است:"
      },
      {
       "table": {
        "head": [
         "صورت",
         "لحن",
         "موقعیت"
        ],
        "rows": [
         [
          "*Can you help me?*",
          "عادی و دوستانه",
          "با دوست و هم‌کلاسی"
         ],
         [
          "*Could you help me?*",
          "مؤدب‌تر",
          "با معلم، غریبه، موقعیت رسمی"
         ],
         [
          "*Could you help me, please?*",
          "خیلی مؤدب",
          "درخواست بزرگ‌تر"
         ]
        ]
       }
      },
      {
       "p": "این یک نکتهٔ فرهنگی مهم هم هست: در انگلیسی، **جملهٔ طولانی‌تر مؤدب‌تر است**. در فارسی ادب را با فعل و ضمیر می‌سازی («بفرمایید»، «شما»)؛ در انگلیسی با اضافه‌کردن کلمه."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L08]] گفتیم جملهٔ امری خالی می‌تواند تند به نظر برسد و قول دادیم که راه مؤدبانه‌اش را بعداً بگوییم. **حالا کاملش می‌کنیم.**"
      },
      {
       "table": {
        "head": [
         "چه می‌خواهی",
         "صورت",
         "نمونه"
        ],
        "rows": [
         [
          "دستور",
          "امری",
          "*Open the window.*"
         ],
         [
          "درخواست عادی",
          "*Can you…?*",
          "*Can you open the window?*"
         ],
         [
          "درخواست مؤدب",
          "*Could you… please?*",
          "*Could you open the window, please?*"
         ],
         [
          "اجازه گرفتن",
          "*Can I…? / Could I…?*",
          "*Could I open the window?*"
         ],
         [
          "پیشنهاد کمک",
          "*Can I…?*",
          "*Can I help you?*"
         ]
        ]
       }
      },
      {
       "p": "توجه کن که هر چهار صورت آخر **جملهٔ پرسشی** هستند، نه امری. این یکی از تفاوت‌های مهم فرهنگی است: انگلیسی درخواست را به شکل سؤال درمی‌آورد تا به مخاطب حق «نه» گفتن بدهد."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-36",
         "wrong": "*I can to swim.*",
         "right": "*I **can swim**.*",
         "why": "قیاس با مصدر فارسی",
         "source": "SRC.developmental",
         "short": "*to* بعد از فعل وجهی — *I can to swim*"
        },
        {
         "id": "G-37",
         "wrong": "*He cans play football.*",
         "right": "*He **can** play football.*",
         "why": "افعال وجهی صرف نمی‌شوند",
         "source": "SRC.developmental",
         "short": "صرف فعل وجهی — *He cans*"
        },
        {
         "id": "G-38",
         "wrong": "*Do you can help me?*",
         "right": "***Can** you help me?*",
         "why": "افزودن کمکی اضافه",
         "source": "SRC.developmental",
         "short": "*do* اضافه با فعل وجهی — *Do you can…*"
        }
       ]
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**سه «نه» برای افعال وجهی: نه `s`، نه `to`، نه `do`.**"
      },
      {
       "p": "این یادیار در [[lesson:G.L23]] برای *should*, *must*, *might* و بقیه هم دقیقاً کار می‌کند. یک بار حفظش کن، شش فعل را پوشش می‌دهد."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "این مهم‌ترین نکتهٔ تلفظی کل جزوه است، چون معنا را برمی‌گرداند."
      },
      {
       "p": "در انگلیسی آمریکایی، `can` در جملهٔ مثبت **بی‌تکیه** است و صدادارش کاهش پیدا می‌کند؛ اما `can't` **تکیه می‌گیرد** و صدادارش کامل ادا می‌شود:"
      },
      {
       "table": {
        "head": [
         "جمله",
         "چه می‌شنوی"
        ],
        "rows": [
         [
          "*I can **SWIM**.*",
          "تکیه روی فعل؛ `can` تقریباً بلعیده می‌شود"
         ],
         [
          "*I **CAN'T** swim.*",
          "تکیه روی `can't`؛ کاملاً واضح"
         ]
        ]
       }
      },
      {
       "p": "پس تفاوت این دو جمله را نه از روی صدای *t* پایانی، که اغلب شنیده نمی‌شود، بلکه از روی **جای تکیه** تشخیص می‌دهی. اگر تکیه روی خودِ `can` بود، منفی است."
      },
      {
       "p": "و در گفتار خودت: اگر `can` مثبت را با تکیه بگویی، شنونده ممکن است منفی بفهمد."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L14.X01",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L14.X01.01",
          "q": "She ___ (can) play the piano very well.",
          "a": [
           "can"
          ],
          "why": "توانایی"
         },
         {
          "id": "G.L14.X01.02",
          "q": "I ___ (can / not) come to your party.",
          "a": [
           "can't"
          ],
          "why": "ناتوانی"
         },
         {
          "id": "G.L14.X01.03",
          "q": "___ you help me, please?",
          "a": [
           "Can"
          ],
          "why": "درخواست"
         },
         {
          "id": "G.L14.X01.04",
          "q": "He ___ (can) speak three languages.",
          "a": [
           "can"
          ],
          "why": "توانایی، بدون s"
         },
         {
          "id": "G.L14.X01.05",
          "q": "We ___ (can / not) see the board from here.",
          "a": [
           "can't"
          ],
          "why": "ناتوانی"
         },
         {
          "id": "G.L14.X01.06",
          "q": "___ I use your pen?",
          "a": [
           "Can"
          ],
          "why": "اجازه گرفتن"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L14.X02",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L14.X02.01",
          "q": "*He cans swim.*",
          "a": [
           "*He can swim.*"
          ],
          "why": "`G-37` نه s"
         },
         {
          "id": "G.L14.X02.02",
          "q": "*I can to drive.*",
          "a": [
           "*I can drive.*"
          ],
          "why": "`G-36` نه to"
         },
         {
          "id": "G.L14.X02.03",
          "q": "*Do you can help me?*",
          "a": [
           "*Can you help me?*"
          ],
          "why": "`G-38` نه do"
         },
         {
          "id": "G.L14.X02.04",
          "q": "*She can plays the guitar.*",
          "a": [
           "*She can play the guitar.*"
          ],
          "why": "فعل بعدش شکل ساده"
         },
         {
          "id": "G.L14.X02.05",
          "q": "*They can't to come.*",
          "a": [
           "*They can't come.*"
          ],
          "why": "can't + شکل ساده"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L14.X03",
        "type": "B.controlled",
        "title": {
         "fa": "مؤدب‌تر کن",
         "en": "Make It More Polite"
        },
        "items": [
         {
          "id": "G.L14.X03.01",
          "q": "*Open the door.*",
          "a": [
           "*Could you open the door, please?*"
          ],
          "why": "امری ← پرسشی مؤدب"
         },
         {
          "id": "G.L14.X03.02",
          "q": "*Give me your book.*",
          "a": [
           "*Could you give me your book, please?*"
          ],
          "why": "Could و please با هم"
         },
         {
          "id": "G.L14.X03.03",
          "q": "*Help me with this exercise.*",
          "a": [
           "*Can you help me with this exercise?*"
          ],
          "why": "Can برای موقعیت دوستانه",
          "accept": [
           "*Can you help me with this exercise, please?*",
           "*Could you help me with this exercise, please?*"
          ]
         },
         {
          "id": "G.L14.X03.04",
          "q": "*Tell me the answer.*",
          "a": [
           "*Could you tell me the answer, please?*"
          ],
          "why": "Could مؤدب‌تر از Can"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L14.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L14.X04.01",
          "q": "من می‌توانم شنا کنم.",
          "pit": [
           "G-36"
          ],
          "a": [
           "*I can swim.*"
          ],
          "why": "`G-36` بدون to"
         },
         {
          "id": "G.L14.X04.02",
          "q": "او می‌تواند سه زبان صحبت کند.",
          "pit": [
           "G-37"
          ],
          "a": [
           "*He can speak three languages.*"
          ],
          "why": "`G-37` بدون s",
          "accept": [
           "*She can speak three languages.*"
          ]
         },
         {
          "id": "G.L14.X04.03",
          "q": "می‌توانی کمکم کنی؟",
          "pit": [
           "G-38"
          ],
          "a": [
           "*Can you help me?*"
          ],
          "why": "`G-38` بدون do"
         },
         {
          "id": "G.L14.X04.04",
          "q": "من نمی‌توانم بیایم.",
          "a": [
           "*I can't come.*"
          ],
          "why": "`G-36` منفی با can't",
          "pit": [
           "G-36"
          ]
         },
         {
          "id": "G.L14.X04.05",
          "q": "می‌شود از تلفنت استفاده کنم؟ *(اجازه)*",
          "a": [
           "*Can I use your phone?*"
          ],
          "why": "`G-38` اجازه ← Can I",
          "pit": [
           "G-38"
          ]
         },
         {
          "id": "G.L14.X04.06",
          "q": "ممکن است پنجره را باز کنید؟ *(مؤدبانه)*",
          "a": [
           "*Could you open the window, please?*"
          ],
          "why": "درخواست مؤدب ← Could"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L14.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "شش جمله بنویس دربارهٔ کارهایی که می‌توانی انجام دهی و شش جمله دربارهٔ کارهایی که نمی‌توانی."
         }
        ],
        "items": [],
        "sample": [
         "*I can swim.*",
         "*I can ride a bike.*",
         "*I can cook simple food.*",
         "*I can speak a little English.*",
         "*I can use a computer.*",
         "*I can play volleyball.*",
         "*I can't drive a car.*",
         "*I can't play the guitar.*",
         "*I can't swim very fast.*",
         "*I can't speak Arabic.*",
         "*I can't repair a bike.*",
         "*I can't wake up early.*"
        ],
        "sampleWhy": [
         "*can* + شکل ساده",
         "فعل بعد از can شکل ساده است",
         "بدون to",
         "بدون s سوم‌شخص",
         "can برای مهارت",
         "can برای توانایی عملی",
         "منفی ← can't + شکل ساده",
         "همان الگو",
         "very fast قید حالت",
         "منفی ساده",
         "can't و شکل ساده",
         "can't برای عادت دشوار"
        ],
        "sampleNote": "شش توانایی و شش ناتوانی"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**برای یک اردوی تابستانی خودت را معرفی کن.** ده جمله: پنج تا با *I can…* دربارهٔ توانایی‌هایت و پنج تا با *I can't…* دربارهٔ چیزهایی که هنوز بلد نیستی و می‌خواهی آنجا یاد بگیری."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.be-able-to",
         "en": "be able to",
         "fa": "توانستن",
         "pos": "phr",
         "theme": "TH.function",
         "note": "جایگزین *can* در زمان‌های دیگر"
        },
        {
         "id": "V.swim",
         "en": "swim",
         "fa": "شنا کردن",
         "pos": "v",
         "theme": "TH.free",
         "note": "—"
        },
        {
         "ref": "V.drive",
         "note": "—"
        },
        {
         "id": "V.ride",
         "en": "ride",
         "fa": "سوار شدن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*ride a bike*"
        },
        {
         "id": "V.cook",
         "en": "cook",
         "fa": "آشپزی کردن",
         "pos": "v",
         "theme": "TH.food",
         "note": "—"
        },
        {
         "id": "V.repair",
         "en": "repair",
         "fa": "تعمیر کردن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "= fix"
        },
        {
         "id": "V.translate",
         "en": "translate",
         "fa": "ترجمه کردن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "—"
        },
        {
         "id": "V.borrow",
         "en": "borrow",
         "fa": "قرض گرفتن",
         "pos": "v",
         "theme": "TH.money",
         "note": "↔ lend"
        },
        {
         "id": "V.lend",
         "en": "lend",
         "fa": "قرض دادن",
         "pos": "v",
         "theme": "TH.money",
         "note": "*lend something to someone*"
        },
        {
         "id": "V.park",
         "en": "park",
         "fa": "پارک کردن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*You can't park here.*"
        },
        {
         "id": "V.language",
         "en": "language",
         "fa": "زبان",
         "pos": "n",
         "theme": "TH.school",
         "note": "—"
        },
        {
         "id": "V.yet",
         "en": "yet",
         "fa": "هنوز",
         "pos": "adv",
         "theme": "TH.function",
         "note": "در منفی"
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
         "Let's do a role-play. You are a receptionist at a sports club and I want to join.",
         "Rules: use only simple English. I will ask about what I can and can't do there, and you answer.",
         "Keep every reply to one or two short sentences.",
         "After 8 exchanges, tell me in Persian if my can questions and requests were correct and polite enough."
        ],
        "what": "یک گفت‌وگوی ثبت‌نام در باشگاه می‌سازد تا *can* را برای پرسیدن، اجازه‌گرفتن و درخواست به کار ببری.",
        "give": "بپرس چه کارهایی در باشگاه می‌توانی بکنی و چه کارهایی نه، و چند درخواست مؤدبانه هم بکن.",
        "output": "هشت نوبت گفت‌وگو، و در پایان نظر فارسی دربارهٔ درستی و ادب سؤال‌ها و درخواست‌هایت."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "سه «نه» افعال وجهی را بگویی.",
        "پنج جمله با *can* و *can't* بسازی.",
        "یک جملهٔ امری را به سه صورت مؤدبانه بازنویسی کنی.",
        "بگویی چرا *He cans* غلط است.",
        "تفاوت شنیداری *can* و *can't* را توضیح دهی."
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
   "id": "G03.REV",
   "title": {
    "fa": "مرور دوم",
    "en": "Review 2"
   },
   "content": [
    {
     "p": "هفت درس دیگر تمام شد. جمله‌هایت حالا جا و زمان دارند: می‌توانی دستور بدهی، بگویی چیزی کجاست و چه وقت، بشماری، بگویی چه چیزی هست و چقدر، بگویی الان چه می‌کنی و چه کاری از دستت برمی‌آید."
    },
    {
     "p": "روی نردبان [[sec:G01.S05]]، پلهٔ گروه کامل شد. [[file:G04]] اولین بار دو بند را کنار هم می‌گذارد — و همزمان، جمله‌هایت را به گذشته و آینده می‌برد."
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
        "دستور و ادب",
        "جملهٔ امری، *please*, *Let's*"
       ],
       [
        "جایگاه",
        "حروف اضافهٔ مکان و زمان"
       ],
       [
        "شمارش",
        "عدد، پول، ساعت، *there is*، شمردنی و ناشمردنی"
       ],
       [
        "اکنون",
        "حال استمراری در برابر حال ساده"
       ],
       [
        "حالت و توانایی",
        "قید، *can* و *can't*"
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
      "id": "G03.REV.X01",
      "type": "B.error",
      "title": {
       "fa": "خطاها را پیدا کن و درست کن",
       "en": "Find and Fix the Mistakes"
      },
      "items": [
       {
        "id": "G03.REV.X01.01",
        "q": "*You sit down, please.*",
        "a": [
         "***Sit down**, please.*"
        ],
        "why": "`G-21` فاعل در امری"
       },
       {
        "id": "G03.REV.X01.02",
        "q": "*We meet in seven o'clock.*",
        "a": [
         "*We meet **at** seven o'clock.*"
        ],
        "why": "`G-23` ساعت ← at"
       },
       {
        "id": "G03.REV.X01.03",
        "q": "*It's a five-meters rope.*",
        "a": [
         "*It's a five-**meter** rope.*"
        ],
        "why": "`G-26` صفت مرکب مفرد"
       },
       {
        "id": "G03.REV.X01.04",
        "q": "*In the room is a table.*",
        "a": [
         "*There is a table in the room.*"
        ],
        "why": "`G-27` ترتیب فارسی"
       },
       {
        "id": "G03.REV.X01.05",
        "q": "*I need some informations.*",
        "a": [
         "*I need some information.*"
        ],
        "why": "`G-28` اسم ناشمردنی"
       },
       {
        "id": "G03.REV.X01.06",
        "q": "*I am knowing him well.*",
        "a": [
         "*I know him well.*"
        ],
        "why": "`G-30` فعل حالتی"
       },
       {
        "id": "G03.REV.X01.07",
        "q": "*He speaks English good.*",
        "a": [
         "*He speaks English well.*"
        ],
        "why": "`G-33` صفت به‌جای قید"
       },
       {
        "id": "G03.REV.X01.08",
        "q": "*I go always to school by bus.*",
        "a": [
         "*I always go to school by bus.*"
        ],
        "why": "`G-34` جای قید تکرار"
       },
       {
        "id": "G03.REV.X01.09",
        "q": "*He cans swim very well.*",
        "a": [
         "*He can swim very well.*"
        ],
        "why": "`G-37` صرف فعل وجهی"
       },
       {
        "id": "G03.REV.X01.10",
        "q": "*I can to drive a car.*",
        "a": [
         "*I can drive a car.*"
        ],
        "why": "`G-36` to بعد از وجهی"
       }
      ]
     }
    },
    {
     "band": {
      "id": "G03.REV.X02",
      "type": "B.controlled",
      "title": {
       "fa": "زمان و ساختار درست",
       "en": "The Right Tense and Form"
      },
      "items": [
       {
        "id": "G03.REV.X02.01",
        "q": "Look! It ___ (rain).",
        "a": [
         "is raining"
        ],
        "why": "Look! ← همین حالا"
       },
       {
        "id": "G03.REV.X02.02",
        "q": "She usually ___ (walk) to school.",
        "a": [
         "walks"
        ],
        "why": "usually ← عادت، حال ساده با s"
       },
       {
        "id": "G03.REV.X02.03",
        "q": "Listen! Someone ___ (knock) at the door.",
        "a": [
         "is knocking"
        ],
        "why": "Listen! ← همین حالا"
       },
       {
        "id": "G03.REV.X02.04",
        "q": "I ___ (not / understand) this word.",
        "a": [
         "don't understand"
        ],
        "why": "`G-30` فعل حالتی استمراری نمی‌شود",
        "pit": [
         "G-30"
        ]
       },
       {
        "id": "G03.REV.X02.05",
        "q": "___ you ___ (can / swim)?",
        "a": [
         "Can … swim"
        ],
        "why": "سؤال با *can* ← وارونگی، بدون do"
       },
       {
        "id": "G03.REV.X02.06",
        "q": "We ___ (not / watch) TV right now.",
        "a": [
         "aren't watching"
        ],
        "why": "right now ← استمراری منفی"
       },
       {
        "id": "G03.REV.X02.07",
        "q": "There ___ (be) two parks near my house.",
        "a": [
         "are"
        ],
        "why": "دو پارک، جمع ← There are"
       },
       {
        "id": "G03.REV.X02.08",
        "q": "___ your brother ___ (work) on Fridays?",
        "a": [
         "Does … work"
        ],
        "why": "عادت + سوم‌شخص ← Does و فعل بدون s"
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
      "id": "G03.REV.X03",
      "type": "B.backtrans",
      "title": {
       "fa": "ترجمهٔ معکوس",
       "en": "Back-translation"
      },
      "items": [
       {
        "id": "G03.REV.X03.01",
        "q": "آن‌ها روزهای جمعه فوتبال بازی نمی‌کنند.",
        "a": [
         "*They don't play football on Fridays.*"
        ],
        "why": "`G-23` don't و روز هفته با on",
        "pit": [
         "G-23"
        ]
       },
       {
        "id": "G03.REV.X03.02",
        "q": "کتاب زیر میز است.",
        "a": [
         "*The book is under the table.*"
        ],
        "why": "`G-23` حرف اضافهٔ مکان",
        "pit": [
         "G-23"
        ]
       },
       {
        "id": "G03.REV.X03.03",
        "q": "در کلاس ما بیست دانش‌آموز هست.",
        "a": [
         "*There are twenty students in our class.*"
        ],
        "why": "`G-27` جمع ← There are",
        "pit": [
         "G-27"
        ]
       },
       {
        "id": "G03.REV.X03.04",
        "q": "الان دارم درس می‌خوانم.",
        "a": [
         "*I am studying now.*"
        ],
        "why": "`G-31` now ← استمراری",
        "pit": [
         "G-31"
        ]
       },
       {
        "id": "G03.REV.X03.05",
        "q": "او همیشه دیر می‌کند.",
        "a": [
         "*She is always late.*"
        ],
        "why": "`G-34` قید تکرار بعد از be",
        "pit": [
         "G-34"
        ],
        "accept": [
         "*He is always late.*"
        ]
       },
       {
        "id": "G03.REV.X03.06",
        "q": "او انگلیسی را خیلی خوب صحبت می‌کند.",
        "a": [
         "*He speaks English very well.*"
        ],
        "why": "`G-33` قید ← *well*، نه *good*",
        "pit": [
         "G-33"
        ],
        "accept": [
         "*She speaks English very well.*"
        ]
       },
       {
        "id": "G03.REV.X03.07",
        "q": "من هیچ‌وقت آنجا نمی‌روم.",
        "a": [
         "*I never go there.*"
        ],
        "why": "`G-35` *never* خودش منفی است ← بدون *don't*",
        "pit": [
         "G-35"
        ]
       },
       {
        "id": "G03.REV.X03.08",
        "q": "می‌توانی کمکم کنی؟",
        "a": [
         "*Can you help me?*"
        ],
        "why": "`G-38` درخواست با Can",
        "pit": [
         "G-38"
        ]
       }
      ]
     }
    },
    {
     "band": {
      "id": "G03.REV.X04",
      "type": "B.free",
      "title": {
       "fa": "تولید آزاد",
       "en": "Free Production"
      },
      "intro": [
       {
        "p": "اتاق یا محله‌ات را در دوازده جمله توصیف کن. در متن باشد: *there is* یا *there are*، دو حرف اضافهٔ مکان، یک ساعت یا عدد، یک جملهٔ حال استمراری دربارهٔ همین الان، یک قید تکرار، و یک جمله با *can*."
       }
      ],
      "items": [],
      "sample": [
       "*There is a big window in my room.*",
       "*There are two beds and a desk.*",
       "*My desk is next to the window.*",
       "*There are a lot of books on the shelf.*",
       "*There isn't much space, but I like my room.*",
       "*I usually study here after school.*",
       "*I always go to bed at ten.*",
       "*Right now I am sitting at my desk.*",
       "*My brother is playing a game in the next room.*",
       "*I can see the park from my window.*",
       "*I can't play the guitar, but I can sing!*",
       "*Please come and see my room.*"
      ],
      "sampleWhy": [
       "*there is* با مفرد",
       "*there are* با جمع",
       "حرف اضافهٔ مکان",
       "*a lot of* با جمع",
       "ناشمردنی ← *much*",
       "قید تکرار قبل از فعل اصلی",
       "ساعت با *at*",
       "همین الان ← استمراری",
       "استمراری با سوم‌شخص",
       "*can* + صورت ساده",
       "*can't* و *can*",
       "امری مؤدبانه"
      ]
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
       "Give me a 15-question quiz, one question at a time, on: imperatives, prepositions of place and time, numbers and time, there is and there are, countable and uncountable nouns, present continuous vs present simple, adverbs, can.",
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
   "id": "G03.IDX",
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
     "scope": "G03"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G03.TRK",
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
     "scope": "G03"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G03.SMP",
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
        "*can*",
        "توانایی، اجازه، درخواست",
        "بقیهٔ افعال وجهی ([[lesson:G.L23]])"
       ],
       [
        "فعل بعد از فعل",
        "فقط صورت ساده بعد از *can*",
        "مصدر با *to* و صورت *-ing* ([[lesson:G.L24]])"
       ],
       [
        "حروف اضافه",
        "مکان و زمان",
        "*for* و *since* ([[lesson:G.L22]])، و *-ing* بعد از حرف اضافه ([[lesson:G.L24]])"
       ],
       [
        "ادب",
        "*please* و *Could you…?*",
        "عبارت‌های آمادهٔ درخواست، پیشنهاد و عذرخواهی ([[lesson:G.L29]])"
       ]
      ]
     }
    },
    {
     "p": "**آماده‌ای؟** [[file:G04]] جمله‌هایت را به گذشته می‌برد: *I was tired last night.*"
    }
   ]
  }
 ],
 "meta": {
  "id": "G03",
  "kind": "handbook",
  "series": "G",
  "version": "2.0.0",
  "intro": []
 }
});
