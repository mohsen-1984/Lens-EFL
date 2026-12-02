/* G05-longer-sentences.js — داده‌های جزوه. ویرایش فقط در همین فایل؛ Markdown از آن ساخته می‌شود. */
window.EFL = window.EFL || {};
(EFL.parts = EFL.parts || []).push({
 "file": "G05",
 "part": 1,
 "of": 1,
 "units": [
  {
   "type": "prose",
   "id": "G05.PREREQ",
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
     "scope": "G05"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G05.CODES",
   "title": {
    "fa": "دربارهٔ کدهای دام",
    "en": "About the Pitfall Codes"
   },
   "content": [
    {
     "derived": "codesNote",
     "scope": "G05"
    }
   ]
  },
  {
   "type": "lesson",
   "id": "G.L23",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا می‌توانستی بگویی چه چیزی **هست**. افعال وجهی به تو اجازه می‌دهند بگویی چه چیزی **باید** باشد، **شاید** باشد، یا **بهتر است** باشد. یعنی نظر و قضاوت به جمله‌هایت اضافه می‌کنند."
      },
      {
       "p": "**چرا حالا؟** چون الگوی دستوری‌شان را از [[lesson:G.L14]] بلدی. با `can` یک بار این الگو را ساختی؛ حالا پنج فعل دیگر تقریباً رایگان‌اند."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L14]] (`can`) و [[lesson:G.L18]] (`will`). مبنای [[lesson:G.L29]] است، جایی که زبان کارکردی می‌آید."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی توصیه کنی، از الزام و ممنوعیت بگویی، و احتمال را بیان کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این مفاهیم را با کلمه‌های جداگانه می‌سازد که خودشان صرف نمی‌شوند: «باید»، «شاید»، «بهتر است». و فعل بعدشان به صورت التزامی می‌آید: «باید **بروم**»."
      },
      {
       "p": "این خیلی نزدیک به انگلیسی است، و خبر خوبی است. اما دو تفاوت مهم وجود دارد:"
      },
      {
       "p": "**اول: فارسی یک «باید» دارد، انگلیسی سه تا.** «باید بروم» می‌تواند *I must go*, *I have to go* یا *I should go* باشد و هر سه معنای متفاوتی دارند."
      },
      {
       "p": "**دوم: منفیِ «باید» در فارسی یکی است، در انگلیسی دو تا** — و معنایشان تقریباً عکس هم است. این خطرناک‌ترین نکتهٔ این درس است."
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
        "*You **should** see a doctor.*",
        "*I **must** finish this today.*",
        "*I **have to** wear a uniform at school.*",
        "*It **might** rain tomorrow.*"
       ]
      },
      {
       "p": "سؤال: کدام‌یک توصیه است، کدام الزام از بیرون، و کدام احتمال؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "الگوی مشترک",
        "en": "The Shared Pattern"
       },
       "lvl": 4
      },
      {
       "p": "همان **سه «نه»** [[lesson:G.L14]]، برای همه‌شان:"
      },
      {
       "quote": [
        "نه *-s* سوم‌شخص، نه *to* بعد از فعل وجهی، نه *do/does* در سؤال و منفی"
       ]
      },
      {
       "quote": [
        "*She **should** go.* ✓ — *She shoulds go* ✗ — *She should to go* ✗"
       ]
      },
      {
       "p": "استثنا: *have to* فعل وجهی واقعی نیست؛ فعل معمولی است. پس **صرف می‌شود** و **با *do* منفی و پرسشی می‌شود**:"
      },
      {
       "quote": [
        "*He **has to** go. · He **doesn't have to** go. · **Does** he **have to** go?*"
       ]
      },
      {
       "h": {
        "fa": "شش فعل، شش کاربرد",
        "en": "Six Verbs, Six Uses"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "فعل",
         "معنی",
         "نمونه"
        ],
        "rows": [
         [
          "*should*",
          "توصیه، نظر",
          "*You **should** study more.*"
         ],
         [
          "*must*",
          "الزام قوی، از درون گوینده",
          "*I **must** call my mother.*"
         ],
         [
          "*have to*",
          "الزام از بیرون، قاعده و قانون",
          "*We **have to** wear a uniform.*"
         ],
         [
          "*might*",
          "احتمال کم تا متوسط",
          "*It **might** rain.*"
         ],
         [
          "*may*",
          "احتمال، و اجازهٔ رسمی",
          "*You **may** leave now.*"
         ],
         [
          "*could*",
          "امکان، و درخواست مؤدب",
          "*It **could** be true.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "منفی‌ها و یک هشدار",
        "en": "Negatives and a Warning"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "صورت",
         "معنی"
        ],
        "rows": [
         [
          "*shouldn't*",
          "بهتر است نکنی — توصیه"
         ],
         [
          "***mustn't***",
          "**ممنوع است** — نباید انجام دهی"
         ],
         [
          "***don't have to***",
          "**لازم نیست** — می‌توانی انجام ندهی"
         ],
         [
          "*might not*",
          "شاید انجام نشود"
         ]
        ]
       }
      },
      {
       "p": "دو صورت وسط را با هم مقایسه کن:"
      },
      {
       "quote": [
        "*You **mustn't** park here.* — پارک‌کردن ممنوع است",
        "*You **don't have to** park here.* — می‌توانی جای دیگری پارک کنی"
       ]
      },
      {
       "p": "در فارسی هر دو می‌توانند «نباید اینجا پارک کنی» و «لازم نیست اینجا پارک کنی» شوند، و همین باعث خلط می‌شود."
      },
      {
       "h": {
        "fa": "گذشته",
        "en": "Past Forms"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "حال",
         "گذشته"
        ],
        "rows": [
         [
          "*must / have to*",
          "*had to*"
         ],
         [
          "*can*",
          "*could*"
         ],
         [
          "*should*",
          "*should have + صورت سوم*"
         ]
        ]
       }
      },
      {
       "quote": [
        "*I **had to** work yesterday.* — *must* گذشته ندارد و جایش *had to* می‌آید."
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*must* یا *have to*؟",
     "content": [
      {
       "table": {
        "head": [
         "فعل",
         "منبع الزام",
         "نمونه"
        ],
        "rows": [
         [
          "*must*",
          "خودِ گوینده",
          "*I **must** stop eating so much sugar.*"
         ],
         [
          "*have to*",
          "قانون، قاعده، شرایط بیرونی",
          "*I **have to** wear a helmet on my bike.*"
         ]
        ]
       }
      },
      {
       "p": "در انگلیسی روزمرهٔ آمریکایی، *have to* بسیار رایج‌تر است. اگر تردید داری، *have to* را انتخاب کن؛ تقریباً همیشه طبیعی است."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L14]] گفتیم `can` «سه «نه»» دارد و قول دادیم بقیهٔ افعال وجهی بعداً بیایند. **حالا تصویر کامل است:**"
      },
      {
       "table": {
        "head": [
         "فعل",
         "توانایی",
         "اجازه",
         "الزام",
         "توصیه",
         "احتمال"
        ],
        "rows": [
         [
          "*can*",
          "✓",
          "✓",
          "",
          "",
          "✓"
         ],
         [
          "*could*",
          "✓ (گذشته)",
          "✓ (مؤدب)",
          "",
          "",
          "✓"
         ],
         [
          "*may*",
          "",
          "✓ (رسمی)",
          "",
          "",
          "✓"
         ],
         [
          "*might*",
          "",
          "",
          "",
          "",
          "✓"
         ],
         [
          "*should*",
          "",
          "",
          "",
          "✓",
          ""
         ],
         [
          "*must*",
          "",
          "",
          "✓",
          "",
          ""
         ],
         [
          "*will*",
          "",
          "",
          "",
          "",
          "✓"
         ]
        ]
       }
      },
      {
       "p": "یک فعل وجهی می‌تواند چند کار انجام دهد، و همین چندکاره‌بودن است که این‌ها را قدرتمند می‌کند. جملهٔ *You can go* بسته به لحن، هم اجازه است و هم امکان."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-62",
         "wrong": "*I must to go.*",
         "right": "*I **must go**.*",
         "why": "*to* بعد از فعل وجهی",
         "source": "SRC.developmental",
         "short": "*to* بعد از فعل وجهی — *must to go*"
        },
        {
         "id": "G-63",
         "wrong": "*You mustn't come if you're busy.*",
         "right": "*You **don't have to** come…*",
         "why": "خلط ممنوعیت با نبودِ الزام",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "خلط *mustn't* و *don't have to*"
        },
        {
         "id": "G-64",
         "wrong": "*He musts finish it.*",
         "right": "*He **must** finish it.*",
         "why": "افعال وجهی صرف نمی‌شوند",
         "source": "SRC.developmental",
         "short": "صرف فعل وجهی — *He musts*"
        }
       ]
      },
      {
       "p": "`G-63` تنها دامی در کل مجموعه است که می‌تواند باعث سوءتفاهم جدی شود. اگر به کسی بگویی *You mustn't come to my party*، یعنی «حق نداری بیایی». اگر منظورت «مجبور نیستی بیایی» بوده، جمله را خراب کرده‌ای."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`mustn't` = ممنوع · `don't have to` = اختیاری.**"
      },
      {
       "p": "و برای انتخاب بین سه «باید»: **`should` نظر من است، `have to` قانون است، `must` تصمیم خودم است.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*have to* در گفتار طبیعی شبیه «هَفتو» شنیده می‌شود، با صدای «ف» نه «و» — و *has to* شبیه «هَستو». این یکی از نادر جاهایی است که یک حرف در گفتار عوض می‌شود."
      },
      {
       "p": "و در *should*, *would* و *could* حرف *l* **اصلاً تلفظ نمی‌شود**. اگر *l* را بگویی، بلافاصله شنیده می‌شود."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L23.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*should*, *must*, *have to* یا *might*",
         "en": "Should, Must, Have To or Might"
        },
        "items": [
         {
          "id": "G.L23.X01.01",
          "q": "You look tired. You ___ go to bed early.",
          "a": [
           "should"
          ],
          "why": "توصیه"
         },
         {
          "id": "G.L23.X01.02",
          "q": "In our school we ___ wear a uniform.",
          "a": [
           "have to"
          ],
          "why": "قاعدهٔ مدرسه ← الزام بیرونی"
         },
         {
          "id": "G.L23.X01.03",
          "q": "Take an umbrella. It ___ rain later.",
          "a": [
           "might"
          ],
          "why": "احتمال"
         },
         {
          "id": "G.L23.X01.04",
          "q": "I ___ finish this report today — the deadline is tonight.",
          "a": [
           "must"
          ],
          "why": "الزام قوی، مهلت امشب است",
          "accept": [
           "have to"
          ]
         },
         {
          "id": "G.L23.X01.05",
          "q": "You ___ smoke here. It's forbidden.",
          "a": [
           "mustn't"
          ],
          "why": "ممنوعیت"
         },
         {
          "id": "G.L23.X01.06",
          "q": "It's Friday, so I ___ get up early.",
          "a": [
           "don't have to"
          ],
          "why": "شنبه است ← لازم نیست"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L23.X02",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L23.X02.01",
          "q": "*I must to go now.*",
          "a": [
           "*I must go now.*"
          ],
          "why": "`G-62` بدون to"
         },
         {
          "id": "G.L23.X02.02",
          "q": "*He shoulds study more.*",
          "a": [
           "*He should study more.*"
          ],
          "why": "`G-64` بدون s"
         },
         {
          "id": "G.L23.X02.03",
          "q": "*Do you must work tomorrow?*",
          "a": [
           "*Do you have to work tomorrow?*"
          ],
          "why": "have to فعل معمولی است ← با Do"
         },
         {
          "id": "G.L23.X02.04",
          "q": "*She musts be tired.*",
          "a": [
           "*She must be tired.*"
          ],
          "why": "`G-64` *must* صرف نمی‌شود",
          "pit": [
           "G-64"
          ]
         },
         {
          "id": "G.L23.X02.05",
          "q": "*You don't must park here.* *(معنی: ممنوع است)*",
          "a": [
           "*You mustn't park here.*"
          ],
          "why": "ممنوعیت ← mustn't، نه don't must"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L23.X03",
        "type": "B.recognize",
        "title": {
         "fa": "*mustn't* یا *don't have to*",
         "en": "Mustn't or Don't Have To?"
        },
        "items": [
         {
          "id": "G.L23.X03.01",
          "q": "You ___ touch that — it's dangerous.",
          "a": [
           "mustn't"
          ],
          "why": "خطرناک ← ممنوع"
         },
         {
          "id": "G.L23.X03.02",
          "q": "It's Friday. You ___ get up early.",
          "a": [
           "don't have to"
          ],
          "why": "یکشنبه ← اختیاری"
         },
         {
          "id": "G.L23.X03.03",
          "q": "Students ___ use phones during the exam.",
          "a": [
           "mustn't"
          ],
          "why": "در امتحان ← ممنوع"
         },
         {
          "id": "G.L23.X03.04",
          "q": "We ___ pay — the museum is free today.",
          "a": [
           "don't have to"
          ],
          "why": "ورودی رایگان ← لازم نیست"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L23.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L23.X04.01",
          "q": "باید الان بروم.",
          "pit": [
           "G-62"
          ],
          "a": [
           "*I must go now.*"
          ],
          "why": "`G-62` بدون to"
         },
         {
          "id": "G.L23.X04.02",
          "q": "لازم نیست بیایی.",
          "pit": [
           "G-63"
          ],
          "a": [
           "*You don't have to come.*"
          ],
          "why": "`G-63` «لازم نیست» ← don't have to"
         },
         {
          "id": "G.L23.X04.03",
          "q": "او باید تمامش کند.",
          "pit": [
           "G-64"
          ],
          "a": [
           "*He must finish it.*"
          ],
          "why": "`G-64` بدون s",
          "accept": [
           "*She must finish it.*"
          ]
         },
         {
          "id": "G.L23.X04.04",
          "q": "بهتر است به دکتر بروی. *(توصیه)*",
          "a": [
           "*You should go to the doctor.*"
          ],
          "why": "`G-62` توصیه ← *should*، و بعدش بدون *to*",
          "pit": [
           "G-62"
          ]
         },
         {
          "id": "G.L23.X04.05",
          "q": "شاید فردا باران بیاید. *(احتمال)*",
          "a": [
           "*It might rain tomorrow.*"
          ],
          "why": "`G-62` احتمال ← *might*، و بعدش بدون *to*",
          "pit": [
           "G-62"
          ]
         },
         {
          "id": "G.L23.X04.06",
          "q": "ما باید در مدرسه لباس فرم بپوشیم. *(قانون)*",
          "a": [
           "*We have to wear a uniform at school.*"
          ],
          "why": "قانون مدرسه ← have to"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L23.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت قاعدهٔ مدرسه یا خانه‌تان را بنویس: چهار تا با *have to* و *mustn't*، و چهار توصیه با *should*."
         }
        ],
        "items": [],
        "sample": [
         "*We have to arrive before eight.*",
         "*We have to wear a uniform.*",
         "*We mustn't use phones in class.*",
         "*We mustn't run in the corridor.*",
         "*You should ask the teacher about new words.*",
         "*You should do your homework every day.*",
         "*You should sleep early before an exam.*",
         "*You should keep your desk tidy.*"
        ],
        "sampleWhy": [
         "قاعدهٔ مدرسه ← *have to*",
         "have to برای الزام بیرونی",
         "ممنوعیت ← mustn't",
         "ممنوعیت ← mustn't",
         "توصیه ← should + شکل ساده",
         "توصیه، نه الزام",
         "should بدون to",
         "should برای عادت خوب"
        ],
        "sampleNote": "چهار قاعده و چهار توصیه"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک راهنمای کوتاه برای مسافری که به ایران می‌آید بنویس.** ده جمله: پنج توصیه با *should*، سه قاعده با *have to* یا *mustn't*، و دو احتمال با *might*."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.should",
         "en": "should",
         "fa": "بهتر است",
         "pos": "v",
         "theme": "TH.function",
         "note": "توصیه"
        },
        {
         "id": "V.must",
         "en": "must",
         "fa": "باید",
         "pos": "v",
         "theme": "TH.function",
         "note": "الزام درونی"
        },
        {
         "id": "V.have-to",
         "en": "have to",
         "fa": "مجبور بودن",
         "pos": "phr",
         "theme": "TH.function",
         "note": "الزام بیرونی"
        },
        {
         "id": "V.might",
         "en": "might",
         "fa": "ممکن است",
         "pos": "v",
         "theme": "TH.function",
         "note": "احتمال"
        },
        {
         "id": "V.allowed",
         "en": "allowed",
         "fa": "مجاز",
         "pos": "adj",
         "theme": "TH.function",
         "note": "*You're not allowed to…*"
        },
        {
         "id": "V.forbidden",
         "en": "forbidden",
         "fa": "ممنوع",
         "pos": "adj",
         "theme": "TH.function",
         "note": "—"
        },
        {
         "id": "V.rule",
         "en": "rule",
         "fa": "قاعده، قانون",
         "pos": "n",
         "theme": "TH.school",
         "note": "*follow the rules*"
        },
        {
         "id": "V.deadline",
         "en": "deadline",
         "fa": "مهلت",
         "pos": "n",
         "theme": "TH.work",
         "note": "—"
        },
        {
         "ref": "V.advice",
         "fa": "توصیه",
         "note": "ناشمردنی"
        },
        {
         "id": "V.suggest",
         "en": "suggest",
         "fa": "پیشنهاد دادن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "—"
        },
        {
         "id": "V.perhaps",
         "en": "perhaps",
         "fa": "شاید",
         "pos": "adv",
         "theme": "TH.function",
         "note": "= maybe"
        },
        {
         "ref": "V.probably",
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
         "Let's do a role-play. You are a student in a new school and you ask me about the rules.",
         "Rules: ask one short question at a time. I will answer with must, mustn't, have to, don't have to, and should.",
         "Use only present simple and modal verbs in your questions.",
         "After 8 turns, tell me in Persian if I used mustn't and don't have to correctly."
        ],
        "what": "یک گفت‌وگو دربارهٔ قوانین مدرسه می‌سازد تا *must*, *mustn't*, *have to*, *don't have to* و *should* را در موقعیت واقعی به کار ببری.",
        "give": "به سؤال‌های دانش‌آموز تازه دربارهٔ قوانین مدرسه‌ات جواب بده.",
        "output": "هشت نوبت گفت‌وگو، و در پایان نظر فارسی دربارهٔ *mustn't* و *don't have to*."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "سه «نه» را برای پنج فعل وجهی به کار ببری.",
        "تفاوت *mustn't* و *don't have to* را با دو جمله نشان دهی.",
        "تفاوت *must* و *have to* را توضیح دهی.",
        "بگویی چرا *have to* با *do* منفی می‌شود ولی *must* نه.",
        "پنج توصیه با *should* بدهی."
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
   "id": "G.L24",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** بارها لازم می‌شود دو فعل را پشت سر هم بیاوری: «دوست دارم بخوانم»، «تصمیم گرفتم بروم»، «از شنا لذت می‌برم». تا اینجا فقط یک حالت را می‌شناختی — شکل ساده بعد از فعل وجهی. این درس بقیهٔ حالت‌ها را می‌دهد."
      },
      {
       "p": "**چرا حالا؟** چون تا فعل‌های کافی نداشته باشی، فعل‌درفعل معنا ندارد. و چون این آخرین قطعه‌ای است که پیش از ورود به بندهای تودرتو لازم داری."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L01]] (مفهوم مصدر)، [[lesson:G.L12]] (شکل *-ing*) و [[lesson:G.L23]] (شکل ساده بعد از وجهی). مبنای [[lesson:G.L27]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دو فعل را پشت سر هم بیاوری، از علاقه‌ها و تصمیم‌هایت بگویی، و هدف کاری را بیان کنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این را ساده حل می‌کند: فعل دوم به صورت **التزامی** می‌آید و تمام. «دوست دارم **بخوانم**»، «تصمیم گرفتم **بروم**»، «از **شنا کردن** لذت می‌برم»."
      },
      {
       "p": "انگلیسی سه راه دارد و انتخاب بین آن‌ها به **فعل اول** بستگی دارد، نه به معنا. یعنی چیزی که باید با فعل‌ها یاد بگیری، نه از روی قاعده حدس بزنی."
      },
      {
       "p": "خبر خوب این است که یک قاعدهٔ بی‌استثنا هم وجود دارد که نیمی از مشکل را حل می‌کند: **بعد از هر حرف اضافه، همیشه *-ing***."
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
        "*I want **to go** home.*",
        "*I enjoy **reading** books.*",
        "*I'm good at **swimming**.*",
        "*I went home **to sleep**.*"
       ]
      },
      {
       "p": "سؤال: در جملهٔ سوم چرا *-ing* آمد و نه *to*؟ به کلمهٔ قبلش نگاه کن."
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "سه الگو",
        "en": "Three Patterns"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "بعد از",
         "شکل فعل دوم",
         "نمونه"
        ],
        "rows": [
         [
          "بعضی فعل‌ها",
          "مصدر با *to*",
          "*I want **to go**.*"
         ],
         [
          "بعضی فعل‌های دیگر",
          "*-ing*",
          "*I enjoy **reading**.*"
         ],
         [
          "هر حرف اضافه",
          "*-ing*",
          "*good at **swimming***"
         ],
         [
          "فعل وجهی",
          "شکل ساده",
          "*I can **go**.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "فعل‌هایی که *to* می‌گیرند",
        "en": "Verbs Taking *to*"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*want, would like, need, decide, hope, plan, learn, try, promise, agree, forget, offer, seem*"
       ]
      },
      {
       "quote": [
        "*She **decided to study** medicine. · I **hope to see** you soon.*"
       ]
      },
      {
       "h": {
        "fa": "فعل‌هایی که *-ing* می‌گیرند",
        "en": "Verbs Taking *-ing*"
       },
       "lvl": 4
      },
      {
       "quote": [
        "*enjoy, finish, avoid, practice, suggest, mind, keep, imagine, miss*"
       ]
      },
      {
       "quote": [
        "*He **finished doing** his homework. · Do you **mind waiting**?*"
       ]
      },
      {
       "h": {
        "fa": "بعد از حرف اضافه، همیشه *-ing*",
        "en": "Always *-ing* after a Preposition"
       },
       "lvl": 4
      },
      {
       "p": "این قاعده استثنا ندارد و ارزش حفظ‌کردن دارد:"
      },
      {
       "table": {
        "head": [
         "عبارت",
         "نمونه"
        ],
        "rows": [
         [
          "*good at*",
          "*I'm good **at cooking**.*"
         ],
         [
          "*interested in*",
          "*She's interested **in learning** Arabic.*"
         ],
         [
          "*afraid of*",
          "*He's afraid **of flying**.*"
         ],
         [
          "*before / after*",
          "*before **going** to bed*"
         ],
         [
          "*instead of*",
          "*instead **of waiting***"
         ],
         [
          "*thank you for*",
          "*Thank you **for helping** me.*"
         ]
        ]
       }
      },
      {
       "p": "دقت کن که *to* گاهی حرف اضافه است، نه نشانهٔ مصدر — و آن‌وقت *-ing* می‌خواهد:"
      },
      {
       "quote": [
        "*I'm looking forward **to seeing** you.* · *I'm used **to getting** up early.*"
       ]
      },
      {
       "h": {
        "fa": "مصدر برای هدف",
        "en": "Infinitive of Purpose"
       },
       "lvl": 4
      },
      {
       "p": "وقتی می‌خواهی بگویی کاری **برای چه** انجام شد، مصدر با *to* می‌آید:"
      },
      {
       "quote": [
        "*I went to the shop **to buy** bread.* — رفتم مغازه که نان بخرم"
       ]
      },
      {
       "p": "این معادل «برای اینکه» یا «که» در فارسی است. صورت رسمی‌ترش *in order to* است."
      },
      {
       "h": {
        "fa": "هر دو ممکن، بدون تفاوت معنایی",
        "en": "Either Form, Same Meaning"
       },
       "lvl": 4
      },
      {
       "p": "بعضی فعل‌ها هر دو صورت را می‌پذیرند و معنا تقریباً یکی است:"
      },
      {
       "quote": [
        "*start, begin, continue, like, love, hate, prefer*"
       ]
      },
      {
       "quote": [
        "*I like **to read** = I like **reading***"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "وقتی معنا عوض می‌شود",
     "content": [
      {
       "p": "سه فعل هستند که با *to* و با *-ing* معنای متفاوتی می‌دهند:"
      },
      {
       "table": {
        "head": [
         "فعل",
         "با *to*",
         "با *-ing*"
        ],
        "rows": [
         [
          "*stop*",
          "*He stopped **to smoke**.* — ایستاد تا سیگار بکشد",
          "*He stopped **smoking**.* — سیگار را ترک کرد"
         ],
         [
          "*remember*",
          "*Remember **to call** her.* — یادت باشد زنگ بزنی",
          "*I remember **calling** her.* — یادم هست که زنگ زدم"
         ],
         [
          "*forget*",
          "*I forgot **to call**.* — یادم رفت زنگ بزنم",
          "*I'll never forget **meeting** her.* — دیدارش را فراموش نمی‌کنم"
         ]
        ]
       }
      },
      {
       "p": "الگویش منطقی است: **مصدر رو به جلو نگاه می‌کند، *-ing* رو به عقب.** با *to*، کار هنوز انجام نشده؛ با *-ing*، انجام شده."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L14]] و 23 گفتیم «بعد از فعل وجهی، شکل ساده». **این فقط یک‌سوم ماجرا بود.** حالا تصویر کامل فعل بعد از فعل:"
      },
      {
       "table": {
        "head": [
         "فعل اول",
         "شکل فعل دوم",
         "نمونه"
        ],
        "rows": [
         [
          "فعل وجهی — *can, should, must, will, might*",
          "شکل ساده",
          "*I should **go**.*"
         ],
         [
          "*let* و *make*",
          "شکل ساده",
          "*She let me **go**. · He made me **wait**.*"
         ],
         [
          "بیشتر فعل‌های دیگر",
          "*to* + شکل ساده",
          "*I want **to go**.*"
         ],
         [
          "گروه *enjoy*",
          "*-ing*",
          "*I enjoy **going**.*"
         ],
         [
          "بعد از حرف اضافه",
          "*-ing*",
          "*tired of **going***"
         ]
        ]
       }
      },
      {
       "p": "و یادت باشد از [[lesson:G.L01]]: **مصدر — infinitive** یعنی *to go*، و **شکل ساده — base form** یعنی *go*. تفاوتشان فقط همان *to* است، اما انتخاب درست بین آن‌ها به همین یک کلمه بستگی دارد."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-65",
         "wrong": "*I enjoy to read.*",
         "right": "*I enjoy **reading**.*",
         "why": "این فعل *-ing* می‌گیرد",
         "source": "SRC.developmental",
         "short": "مصدر به‌جای *-ing* — *enjoy to read*"
        },
        {
         "id": "G-66",
         "wrong": "*I'm good at swim.*",
         "right": "*I'm good at **swimming**.*",
         "why": "بعد از حرف اضافه همیشه *-ing*",
         "source": "SRC.developmental",
         "short": "شکل ساده بعد از حرف اضافه — *good at swim*"
        },
        {
         "id": "G-67",
         "wrong": "*I want go home.*",
         "right": "*I want **to go** home.*",
         "why": "فراموشی *to*",
         "source": "SRC.transfer",
         "contrast": "CT.absentFa",
         "short": "حذف *to* — *want go*"
        }
       ]
      },
      {
       "p": "`G-67` مستقیماً از فارسی می‌آید: «می‌خواهم بروم» هیچ کلمهٔ واسطی ندارد، پس ذهن هم چیزی نمی‌گذارد. اما *want* در انگلیسی همیشه *to* می‌خواهد."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**بعد از حرف اضافه، همیشه `-ing`.**"
      },
      {
       "p": "این تنها قاعدهٔ بی‌استثنای درس است و اگر فقط همین را یاد بگیری، نیمی از خطاها حذف می‌شود. برای بقیه، فعل را همراه با ساختارش حفظ کن: نه *enjoy*، بلکه *enjoy doing*."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*to* در مصدر تقریباً هیچ‌وقت واضح تلفظ نمی‌شود. در *want to* آن‌قدر کوتاه می‌شود که کل عبارت شبیه «وانا» شنیده می‌شود و گاهی *wanna* نوشته می‌شود."
      },
      {
       "p": "مثل *gonna* در [[lesson:G.L18]]، این صورت را **در نوشتار به کار نبر**، اما بشناسش. اگر منتظر شنیدن یک *to* واضح باشی، ساختار را نمی‌شنوی و فکر می‌کنی گوینده آن را حذف کرده است."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L24.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*to* + فعل یا *-ing*",
         "en": "To + Verb or -ing?"
        },
        "items": [
         {
          "id": "G.L24.X01.01",
          "q": "I want ___ (go) home.",
          "a": [
           "to go"
          ],
          "why": "want همیشه to می‌گیرد"
         },
         {
          "id": "G.L24.X01.02",
          "q": "She enjoys ___ (swim) in the sea.",
          "a": [
           "swimming"
          ],
          "why": "enjoy ← -ing"
         },
         {
          "id": "G.L24.X01.03",
          "q": "He decided ___ (study) medicine.",
          "a": [
           "to study"
          ],
          "why": "decide ← to"
         },
         {
          "id": "G.L24.X01.04",
          "q": "Do you mind ___ (wait) a few minutes?",
          "a": [
           "waiting"
          ],
          "why": "mind ← -ing"
         },
         {
          "id": "G.L24.X01.05",
          "q": "I'm interested in ___ (learn) Spanish.",
          "a": [
           "learning"
          ],
          "why": "بعد از حرف اضافهٔ in"
         },
         {
          "id": "G.L24.X01.06",
          "q": "They finished ___ (eat) at nine.",
          "a": [
           "eating"
          ],
          "why": "finish ← -ing"
         },
         {
          "id": "G.L24.X01.07",
          "q": "We hope ___ (see) you soon.",
          "a": [
           "to see"
          ],
          "why": "hope ← to"
         },
         {
          "id": "G.L24.X01.08",
          "q": "He's afraid of ___ (fly).",
          "a": [
           "flying"
          ],
          "why": "بعد از حرف اضافهٔ of"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L24.X02",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L24.X02.01",
          "q": "Thank you for ___ (help) me.",
          "a": [
           "helping"
          ],
          "why": "بعد از for"
         },
         {
          "id": "G.L24.X02.02",
          "q": "Before ___ (go) to bed, I read a book.",
          "a": [
           "going"
          ],
          "why": "بعد از before"
         },
         {
          "id": "G.L24.X02.03",
          "q": "I went to the shop ___ (buy) some milk.",
          "a": [
           "to buy"
          ],
          "why": "مصدر هدف: «که بخرم»"
         },
         {
          "id": "G.L24.X02.04",
          "q": "She's good at ___ (draw).",
          "a": [
           "drawing"
          ],
          "why": "بعد از at"
         },
         {
          "id": "G.L24.X02.05",
          "q": "I'm looking forward to ___ (meet) you.",
          "a": [
           "meeting"
          ],
          "why": "to اینجا حرف اضافه است ← -ing"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L24.X03",
        "type": "B.controlled",
        "title": {
         "fa": "معنا را توضیح بده",
         "en": "Explain the Meaning"
        },
        "items": [
         {
          "id": "G.L24.X03.01",
          "q": "*He stopped to smoke.* / *He stopped smoking.*",
          "a": [
           "اولی: ایستاد تا سیگار بکشد. دومی: سیگار کشیدن را ترک کرد."
          ]
         },
         {
          "id": "G.L24.X03.02",
          "q": "*Remember to lock the door.* / *I remember locking the door.*",
          "a": [
           "اولی: یادت باشد در را قفل کنی (هنوز نکرده‌ای). دومی: یادم هست که قفلش کردم (کرده‌ای)."
          ]
         }
        ],
        "keyWhyRaw": [
         "مصدر رو به جلو نگاه می‌کند: کار هنوز انجام نشده",
         "-ing رو به عقب: کار انجام شده"
        ]
       }
      },
      {
       "band": {
        "id": "G.L24.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L24.X04.01",
          "q": "از کتاب خواندن لذت می‌برم.",
          "pit": [
           "G-65"
          ],
          "a": [
           "*I enjoy reading books.*"
          ],
          "why": "`G-65` enjoy ← -ing"
         },
         {
          "id": "G.L24.X04.02",
          "q": "من در شنا خوب هستم.",
          "pit": [
           "G-66"
          ],
          "a": [
           "*I'm good at swimming.*"
          ],
          "why": "`G-66` بعد از حرف اضافه همیشه -ing"
         },
         {
          "id": "G.L24.X04.03",
          "q": "می‌خواهم به خانه بروم.",
          "pit": [
           "G-67"
          ],
          "a": [
           "*I want to go home.*"
          ],
          "why": "`G-67` want بدون to نمی‌آید"
         },
         {
          "id": "G.L24.X04.04",
          "q": "تصمیم گرفت پزشکی بخواند.",
          "a": [
           "*She decided to study medicine.*"
          ],
          "why": "`G-67` decide ← to",
          "pit": [
           "G-67"
          ],
          "accept": [
           "*He decided to study medicine.*"
          ]
         },
         {
          "id": "G.L24.X04.05",
          "q": "رفتم مغازه که نان بخرم. *(هدف)*",
          "a": [
           "*I went to the shop to buy bread.*"
          ],
          "why": "مصدر هدف"
         },
         {
          "id": "G.L24.X04.06",
          "q": "قبل از خوابیدن مسواک می‌زنم.",
          "a": [
           "*I brush my teeth before going to bed.*"
          ],
          "why": "`G-66` بعد از before ← -ing",
          "pit": [
           "G-66"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L24.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله دربارهٔ علاقه‌ها و برنامه‌هایت بنویس: چهار تا با فعل‌های *to*‑دار و چهار تا با فعل‌های *-ing*‑دار."
         }
        ],
        "items": [],
        "sample": [
         "*I want to learn Spanish.*",
         "*I hope to travel next summer.*",
         "*I've decided to study harder.*",
         "*I plan to join a football team.*",
         "*I enjoy listening to music.*",
         "*I'm good at drawing.*",
         "*I'm interested in learning about space.*",
         "*I don't mind waiting for my friends.*"
        ],
        "sampleWhy": [
         "*want* ← *to*",
         "hope ← to",
         "decide ← to",
         "plan ← to",
         "enjoy ← -ing",
         "بعد از at ← -ing",
         "بعد از in ← -ing",
         "mind ← -ing"
        ],
        "sampleNote": "چهار فعل to‑دار و چهار مورد -ing‑دار"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**دربارهٔ خودت بنویس: چه کاری را دوست داری، در چه چیزی خوبی، از چه چیزی می‌ترسی، و چه تصمیمی گرفته‌ای.** ده جمله، با دست‌کم سه حرف اضافه + *-ing* و سه فعل + *to*."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "ref": "V.decide",
         "form": "*decide to do*"
        },
        {
         "ref": "V.enjoy",
         "form": "*enjoy doing*"
        },
        {
         "id": "V.avoid",
         "en": "avoid",
         "fa": "اجتناب کردن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "*avoid doing*"
        },
        {
         "id": "V.practice",
         "en": "practice",
         "fa": "تمرین کردن",
         "pos": "v",
         "theme": "TH.school",
         "form": "*practice doing*"
        },
        {
         "id": "V.mind",
         "en": "mind",
         "fa": "ناراحت شدن از",
         "pos": "v",
         "theme": "TH.feelings",
         "form": "*mind doing*"
        },
        {
         "ref": "V.promise",
         "form": "*promise to do*"
        },
        {
         "id": "V.offer",
         "en": "offer",
         "fa": "پیشنهاد دادن",
         "pos": "v",
         "theme": "TH.communication",
         "form": "*offer to do*"
        },
        {
         "id": "V.be-good-at",
         "en": "be good at",
         "fa": "خوب بودن در",
         "pos": "phr",
         "theme": "TH.school",
         "form": "*good at doing*"
        },
        {
         "id": "V.be-interested-in",
         "en": "be interested in",
         "fa": "علاقه‌مند بودن به",
         "pos": "phr",
         "theme": "TH.feelings",
         "form": "*interested in doing*"
        },
        {
         "id": "V.be-afraid-of",
         "en": "be afraid of",
         "fa": "ترسیدن از",
         "pos": "phr",
         "theme": "TH.feelings",
         "form": "*afraid of doing*"
        },
        {
         "id": "V.look-forward-to",
         "en": "look forward to",
         "fa": "مشتاق بودن",
         "pos": "phr",
         "theme": "TH.feelings",
         "form": "*look forward to doing*"
        },
        {
         "id": "V.instead-of",
         "en": "instead of",
         "fa": "به‌جای",
         "pos": "prep",
         "theme": "TH.function",
         "form": "*instead of doing*"
        }
       ],
       "cols": [
        "Word",
        "ساختار",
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
        "pattern": "AI-2",
        "en": [
         "I'll send you 10 sentences with two verbs together.",
         "Check only these: infinitive with to, -ing form, base form after modals, and -ing after prepositions.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "At the end, list the verbs I used wrongly so I can learn them with their pattern.",
         "Wait for my sentences."
        ],
        "what": "فقط ترکیب دو فعل را بررسی می‌کند: مصدر با *to*، صورت *-ing*، صورت ساده بعد از فعل وجهی، و *-ing* بعد از حرف اضافه.",
        "give": "ده جمله با دو فعل کنار هم بنویس: *I want to…*، *I enjoy…*، *I'm good at…*.",
        "output": "برای هر جمله سه سطر، و در پایان فهرست فعل‌هایی که الگویشان را باید حفظ کنی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج فعل نام ببری که *to* می‌گیرند و پنج فعل که *-ing*.",
        "قاعدهٔ بعد از حرف اضافه را بگویی و سه مثال بزنی.",
        "یک جمله با مصدر هدف بسازی.",
        "تفاوت *stop to smoke* و *stop smoking* را توضیح دهی.",
        "بگویی چرا *I want go* غلط است."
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
   "id": "G.L25",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** در [[lesson:G.L20]] دو بند **برابر** را به هم وصل کردی. اما بیشتر جمله‌های واقعی برابر نیستند: یکی اصلی است و دیگری وابسته به آن — دلیل، زمان، شرط، تضاد. این درس آن رابطه را می‌سازد."
      },
      {
       "p": "**چرا حالا؟** چون بند وابسته به هر چیزی که تا اینجا ساخته‌ای نیاز دارد: زمان‌ها، حروف ربط، و قاعدهٔ ویرگول. و چون شرطی، پیچیده‌ترین ترکیب زمانی سطح A2 است."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L17]] (ویرگول بند آغازین) و [[lesson:G.L20]] (`FANBOYS`). مبنای [[lessons:G.L26,G.L27]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دلیل، زمان، شرط و تضاد را در یک جمله بیاوری و دربارهٔ نتیجهٔ کارها حرف بزنی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی بند وابسته را با «که»، «اگر»، «چون»، «وقتی» و «اگرچه» می‌سازد — و از این نظر شبیه انگلیسی است."
      },
      {
       "p": "یک تفاوت مهم، و یک جا که فارسی کمکت می‌کند:"
      },
      {
       "p": "**اول: فارسی حرف ربط را جفت می‌کند.** «**اگرچه** خسته بود، **اما** کار کرد.» یا «**چون** دیر شد، **به همین دلیل** رفتیم.» در انگلیسی فقط یکی مجاز است. این همان `G-53` [[lesson:G.L20]] است، حالا با *although*."
      },
      {
       "p": "**دوم: در شرطی، فارسی اینجا کمکت می‌کند.** فارسی بعد از «اگر» صورت [[term:T.subjunctive]] می‌آورد، نه آینده: «اگر باران **بیاید**، خانه **می‌مانم**». انگلیسی هم دقیقاً همین را می‌خواهد: بعد از *if* حال ساده، نه *will* — *If it **rains**, I'll stay home.* پس اگر *If it will rain* نوشتی، از فارسی نیامده؛ ذهنت فکر کرده «آینده است، پس *will*». این یک خطای رشدی است، و راهش این است که به فارسی‌ات اعتماد کنی."
      }
     ],
     "contrast": [
      "CT.same",
      "CT.absentEn",
      "CT.oneToMany"
     ]
    },
    {
     "block": "notice",
     "content": [
      {
       "quote": [
        "***If** it rains, I **will stay** home.*",
        "***If** you heat water, it **boils**.*",
        "***Although** he was tired, he kept working.*",
        "*I went home **because** I was tired.*"
       ]
      },
      {
       "p": "سؤال: در جملهٔ اول، بند *if* چه زمانی دارد و بند دوم چه زمانی؟ چرا هر دو یکی نیستند؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "حروف ربط وابسته‌ساز",
        "en": "Subordinating Conjunctions"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "گروه",
         "حروف",
         "نمونه"
        ],
        "rows": [
         [
          "زمان",
          "*when, while, before, after, until, as soon as*",
          "*I'll call you **when** I arrive.*"
         ],
         [
          "دلیل",
          "*because, since, as*",
          "*I stayed home **because** I was ill.*"
         ],
         [
          "شرط",
          "*if, unless*",
          "***If** you study, you'll pass.*"
         ],
         [
          "تضاد",
          "*although, though, even though*",
          "***Although** it was cold, we went out.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "قاعدهٔ ویرگول",
        "en": "The Comma Rule"
       },
       "lvl": 4
      },
      {
       "p": "همان قاعدهٔ [[lesson:G.L17]]، حالا برای همهٔ این حروف:"
      },
      {
       "table": {
        "head": [
         "ترتیب",
         "ویرگول"
        ],
        "rows": [
         [
          "بند وابسته **اول**",
          "✓ *Because I was **tired,** I went home.*"
         ],
         [
          "بند وابسته **آخر**",
          "✗ *I went home **because** I was tired.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "شرطی نوع صفر",
        "en": "Zero Conditional"
       },
       "lvl": 4
      },
      {
       "p": "برای حقیقت‌های همیشگی و قوانین طبیعت:"
      },
      {
       "quote": [
        "**If + حال ساده , حال ساده**"
       ]
      },
      {
       "quote": [
        "*If you heat water to 100 degrees, it **boils**.*",
        "*If I drink coffee at night, I **can't** sleep.*"
       ]
      },
      {
       "p": "اینجا *if* را می‌توان با *when* عوض کرد بدون آنکه معنا تغییر کند."
      },
      {
       "h": {
        "fa": "شرطی نوع اول",
        "en": "First Conditional"
       },
       "lvl": 4
      },
      {
       "p": "برای شرط‌های واقعی و ممکن در آینده:"
      },
      {
       "quote": [
        "**If + حال ساده , will + شکل ساده**"
       ]
      },
      {
       "quote": [
        "*If it **rains**, I **will stay** home.*",
        "*If you **study** hard, you **will pass** the exam.*"
       ]
      },
      {
       "p": "**قاعدهٔ کلیدی: در بند *if* هرگز *will* نمی‌آید.** حتی وقتی دربارهٔ آینده حرف می‌زنی، بند شرط زمان حال می‌گیرد."
      },
      {
       "p": "جای بندها قابل تعویض است:"
      },
      {
       "quote": [
        "*I will stay home **if it rains**.* — بدون ویرگول"
       ]
      },
      {
       "h": {
        "fa": "جایگزین‌های *will* در بند نتیجه",
        "en": "Alternatives to *will*"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "صورت",
         "نمونه"
        ],
        "rows": [
         [
          "*might*",
          "*If it rains, I **might** stay home.*"
         ],
         [
          "امری",
          "*If you see him, **tell** him to call me.*"
         ],
         [
          "*can*",
          "*If you finish early, you **can** go.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*unless*",
        "en": "Using *unless*"
       },
       "lvl": 4
      },
      {
       "p": "*unless* یعنی «اگر… نه». پس بند بعدش **مثبت** می‌ماند:"
      },
      {
       "quote": [
        "*I won't go **unless** you come.* = *I won't go **if you don't** come.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "چهار راه گفتن دلیل و تضاد",
     "content": [
      {
       "table": {
        "head": [
         "کلمه",
         "بعدش چه می‌آید",
         "نمونه"
        ],
        "rows": [
         [
          "*because*",
          "بند کامل",
          "*…**because it was cold**.*"
         ],
         [
          "*because of*",
          "اسم یا گروه اسمی",
          "*…**because of the cold**.*"
         ],
         [
          "*although*",
          "بند کامل",
          "***Although it was cold**, …*"
         ],
         [
          "*despite / in spite of*",
          "اسم یا گروه اسمی",
          "***Despite the cold**, …*"
         ]
        ]
       }
      },
      {
       "p": "**قاعدهٔ عملی:** اگر بعدش فاعل و فعل می‌آید، *because* یا *although*. اگر فقط اسم می‌آید، *because of* یا *despite*."
      }
     ]
    },
    {
     "block": "fuller",
     "content": [
      {
       "p": "در [[lesson:G.L20]] گفتیم `FANBOYS` جمله‌ها را به هم وصل می‌کند و اشاره کردیم که *because* در آن فهرست نیست. **حالا دلیلش روشن می‌شود.**"
      },
      {
       "p": "انگلیسی دو جور اتصال دارد:"
      },
      {
       "table": {
        "head": [
         "نوع",
         "حروف",
         "رابطهٔ دو بند",
         "ویرگول"
        ],
        "rows": [
         [
          "**همپایه** — coordinating",
          "`FANBOYS`",
          "برابر",
          "قبل از حرف ربط"
         ],
         [
          "**وابسته‌ساز** — subordinating",
          "*because, if, when, although…*",
          "یکی وابسته به دیگری",
          "فقط اگر بند وابسته اول بیاید"
         ]
        ]
       }
      },
      {
       "p": "تست ساده: بند وابسته **به‌تنهایی جمله نیست**. اگر بگویی *Because I was tired.* و تمام، جمله ناتمام است و شنونده منتظر بقیه می‌ماند. اما *I was tired.* کامل است."
      },
      {
       "p": "پس جملهٔ همپایه از دو جملهٔ کامل ساخته می‌شود، و جملهٔ پیرو از یک جملهٔ کامل و یک نیمه‌جمله."
      },
      {
       "quote": [
        "برای حروف ربط وابسته‌ساز پرکاربرد، یادیار `AAAWWUBBIS` هم وجود دارد (*After, Although, As, When, While, Until, Because, Before, If, Since*). ده حرف برای حفظ‌کردن زیاد است؛ قاعدهٔ ویرگول را یاد بگیر، حروف خودشان با تمرین می‌آیند."
       ]
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-68",
         "wrong": "*If it will rain, I will stay home.*",
         "right": "*If it **rains**, …*",
         "why": "بعد از *if* حال ساده می‌آید، نه *will* — همان‌طور که فارسی می‌گوید «اگر باران **بیاید**»",
         "source": "SRC.developmental",
         "short": "*will* در بند *if*"
        },
        {
         "id": "G-69",
         "wrong": "*Although he was tired, but he worked.*",
         "right": "*Although he was tired, he worked.*",
         "why": "فارسی «اگرچه… اما» را جفت می‌کند",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "جفت‌کردن حرف ربط — *although … but*"
        },
        {
         "id": "G-70",
         "wrong": "*Because of it was cold, we stayed in.*",
         "right": "***Because** it was cold, …*",
         "why": "*because of* اسم می‌خواهد نه بند",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*because of* با بند — *because of it was cold*"
        }
       ]
      },
      {
       "p": "`G-69` دقیقاً همان الگوی `G-53` است با حروف دیگر، و همین تکرار نشان می‌دهد که با یک **عادت ساختاری** روبه‌رویی نه یک خطای موردی: ذهن فارسی‌زبان انتظار دارد رابطه از هر دو طرف علامت‌گذاری شود."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`will` هرگز وارد بند `if` نمی‌شود.**"
      },
      {
       "p": "و برای جفت‌شدن حروف ربط: **در انگلیسی، یک رابطه یک علامت می‌خواهد، نه دو تا.** اگر *because* گذاشتی، *so* را بردار. اگر *although* گذاشتی، *but* را بردار."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در جملهٔ پیرو، مرز دو بند با یک **مکث کوتاه** و افت آهنگ نشان داده می‌شود — همان کاری که ویرگول در نوشتار می‌کند."
      },
      {
       "p": "و در شرطی، *if* بی‌تکیه است اما بند نتیجه معمولاً تکیهٔ اصلی جمله را حمل می‌کند:"
      },
      {
       "quote": [
        "*If it rains, I'll **STAY** home.*"
       ]
      },
      {
       "p": "اگر همه‌چیز را یکنواخت بگویی، شنونده نمی‌فهمد کجا شرط تمام شد و نتیجه شروع."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L25.X01",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L25.X01.01",
          "q": "If it ___ (rain) tomorrow, we ___ (stay) at home.",
          "a": [
           "rains / will stay"
          ],
          "why": "شرطی نوع اول: بند if حال، نتیجه will"
         },
         {
          "id": "G.L25.X01.02",
          "q": "If you ___ (heat) ice, it ___ (melt).",
          "a": [
           "heat / melts"
          ],
          "why": "شرطی نوع صفر: هر دو حال ساده"
         },
         {
          "id": "G.L25.X01.03",
          "q": "I ___ (call) you when I ___ (arrive).",
          "a": [
           "will call / arrive"
          ],
          "why": "بعد از when هم will نمی‌آید"
         },
         {
          "id": "G.L25.X01.04",
          "q": "If you ___ (not / hurry), you ___ (miss) the bus.",
          "a": [
           "don't hurry / will miss"
          ],
          "why": "منفی در بند if ← don't"
         },
         {
          "id": "G.L25.X01.05",
          "q": "Although he ___ (be) tired, he finished the work.",
          "a": [
           "was"
          ],
          "why": "بند تضاد در گذشته"
         },
         {
          "id": "G.L25.X01.06",
          "q": "I won't go unless you ___ (come).",
          "a": [
           "come"
          ],
          "why": "بعد از unless بند مثبت می‌ماند"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L25.X02",
        "type": "B.recognize",
        "title": {
         "fa": "ویرگول لازم است یا نه؟",
         "en": "Comma or No Comma?"
        },
        "items": [
         {
          "id": "G.L25.X02.01",
          "q": "*If it rains we will stay home.*",
          "a": [
           "لازم است"
          ],
          "why": "بند if اول آمده"
         },
         {
          "id": "G.L25.X02.02",
          "q": "*We will stay home if it rains.*",
          "a": [
           "لازم نیست"
          ],
          "why": "بند if آخر آمده"
         },
         {
          "id": "G.L25.X02.03",
          "q": "*Because I was tired I went to bed.*",
          "a": [
           "لازم است"
          ],
          "why": "بند because اول آمده"
         },
         {
          "id": "G.L25.X02.04",
          "q": "*I went to bed because I was tired.*",
          "a": [
           "لازم نیست"
          ],
          "why": "بند because آخر آمده"
         },
         {
          "id": "G.L25.X02.05",
          "q": "*Although it was late she called me.*",
          "a": [
           "لازم است"
          ],
          "why": "بند although اول آمده"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L25.X03",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L25.X03.01",
          "q": "*If it will rain, I will stay home.*",
          "a": [
           "*If it rains, I will stay home.*"
          ],
          "why": "`G-68` will وارد بند if نمی‌شود"
         },
         {
          "id": "G.L25.X03.02",
          "q": "*Although he was tired, but he worked.*",
          "a": [
           "*Although he was tired, he worked.*"
          ],
          "why": "`G-69` although و but با هم نمی‌آیند"
         },
         {
          "id": "G.L25.X03.03",
          "q": "*Because of it was cold, we stayed in.*",
          "a": [
           "*Because it was cold, we stayed in.*"
          ],
          "why": "`G-70` قبل از بند، because می‌آید نه because of"
         },
         {
          "id": "G.L25.X03.04",
          "q": "*If you will study, you will pass.*",
          "a": [
           "*If you study, you will pass.*"
          ],
          "why": "بند if حال ساده می‌گیرد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L25.X04",
        "type": "B.controlled",
        "title": {
         "fa": "با کلمهٔ داخل پرانتز وصل کن",
         "en": "Join with the Word in Brackets"
        },
        "items": [
         {
          "id": "G.L25.X04.01",
          "q": "*It was cold. We went out.* (although)",
          "a": [
           "*Although it was cold, we went out.*"
          ],
          "why": "بند وابسته اول ← ویرگول"
         },
         {
          "id": "G.L25.X04.02",
          "q": "*I was tired. I went to bed.* (because)",
          "a": [
           "*I went to bed because I was tired.*"
          ],
          "why": "بند وابسته آخر ← بدون ویرگول",
          "accept": [
           "*Because I was tired, I went to bed.*"
          ]
         },
         {
          "id": "G.L25.X04.03",
          "q": "*You study hard. You will pass.* (if)",
          "a": [
           "*If you study hard, you will pass.*"
          ],
          "why": "شرطی نوع اول"
         },
         {
          "id": "G.L25.X04.04",
          "q": "*I arrive. I will call you.* (when)",
          "a": [
           "*When I arrive, I will call you.*"
          ],
          "why": "when با حال ساده، نتیجه با will"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L25.X05",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L25.X05.01",
          "q": "اگر باران بیاید، خانه می‌مانم.",
          "pit": [
           "G-68"
          ],
          "a": [
           "*If it rains, I will stay home.*"
          ],
          "why": "`G-68` بند if حال ساده"
         },
         {
          "id": "G.L25.X05.02",
          "q": "اگرچه خسته بود، اما کار کرد.",
          "pit": [
           "G-69"
          ],
          "a": [
           "*Although he was tired, he worked.*"
          ],
          "why": "`G-69` بدون but",
          "accept": [
           "*Although she was tired, she worked.*"
          ]
         },
         {
          "id": "G.L25.X05.03",
          "q": "به‌خاطر سرما بیرون نرفتیم.",
          "pit": [
           "G-70"
          ],
          "a": [
           "*We didn't go out because of the cold.*"
          ],
          "why": "`G-70` because of + اسم",
          "accept": [
           "*We didn't go out because it was cold.*"
          ]
         },
         {
          "id": "G.L25.X05.04",
          "q": "وقتی برسم به تو زنگ می‌زنم.",
          "a": [
           "*When I arrive, I'll call you.*"
          ],
          "why": "`G-68` بعد از *when* هم *will* نمی‌آید؛ بند اول ← ویرگول",
          "pit": [
           "G-68"
          ],
          "accept": [
           "*I'll call you when I arrive.*"
          ]
         },
         {
          "id": "G.L25.X05.05",
          "q": "اگر عجله نکنی، اتوبوس را از دست می‌دهی.",
          "a": [
           "*If you don't hurry, you'll miss the bus.*"
          ],
          "why": "`G-68` منفی در بند if",
          "pit": [
           "G-68"
          ]
         },
         {
          "id": "G.L25.X05.06",
          "q": "اگر آب را گرم کنی، می‌جوشد.",
          "a": [
           "*If you heat water, it boils.*"
          ],
          "why": "شرطی نوع صفر"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L25.X06",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "شش جملهٔ شرطی دربارهٔ آیندهٔ خودت بنویس و چهار جمله با *although* یا *because* دربارهٔ تصمیم‌هایی که گرفته‌ای."
         }
        ],
        "items": [],
        "sample": [
         "*If I pass my exams, I will study computer science.*",
         "*If I have enough money, I will buy a new bike.*",
         "*If the weather is good, we will go to the park.*",
         "*If I don't sleep early, I will be tired tomorrow.*",
         "*If my friend comes, we will study together.*",
         "*Unless I hurry, I will miss the bus.*",
         "*I chose English because I want to travel.*",
         "*Although the class is difficult, I enjoy it.*",
         "*I stopped playing games because I had exams.*",
         "*Although I was tired, I finished my homework.*"
        ],
        "sampleWhy": [
         "شرطی نوع اول: حال ساده در بند *if*",
         "بند if حال ساده، نتیجه will",
         "بند if اول ← ویرگول",
         "منفی در بند if",
         "هر شش شرطی نوع اول‌اند",
         "بعد از unless بند مثبت",
         "دلیل ← because، بدون so",
         "تضاد ← although، بدون but",
         "بند وابسته آخر ← بدون ویرگول",
         "بند وابسته اول ← ویرگول"
        ],
        "sampleNote": "شش شرطی و چهار جمله با although یا because"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**برنامهٔ آخر هفته‌ات را با شرط بنویس.** ده جمله: «اگر هوا خوب باشد…»، «اگر وقت داشته باشم…»، «اگرچه خسته‌ام…». دست‌کم چهار شرطی نوع اول و دو جمله با *although* داشته باشد، و ویرگول‌ها را با دقت بگذار."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.if",
         "en": "if",
         "fa": "اگر",
         "pos": "conj",
         "theme": "TH.function",
         "note": "بدون *will* بعدش"
        },
        {
         "id": "V.unless",
         "en": "unless",
         "fa": "مگر اینکه",
         "pos": "conj",
         "theme": "TH.function",
         "note": "بند مثبت"
        },
        {
         "id": "V.although",
         "en": "although",
         "fa": "اگرچه",
         "pos": "conj",
         "theme": "TH.function",
         "note": "بدون *but*"
        },
        {
         "id": "V.even-though",
         "en": "even though",
         "fa": "با اینکه",
         "pos": "conj",
         "theme": "TH.function",
         "note": "تأکیدی‌تر"
        },
        {
         "id": "V.because-of",
         "en": "because of",
         "fa": "به‌خاطر",
         "pos": "prep",
         "theme": "TH.function",
         "note": "+ اسم"
        },
        {
         "id": "V.despite",
         "en": "despite",
         "fa": "با وجود",
         "pos": "prep",
         "theme": "TH.function",
         "note": "+ اسم"
        },
        {
         "id": "V.as-soon-as",
         "en": "as soon as",
         "fa": "به‌محض اینکه",
         "pos": "conj",
         "theme": "TH.function",
         "note": "+ حال ساده"
        },
        {
         "id": "V.until",
         "en": "until",
         "fa": "تا وقتی که",
         "pos": "conj",
         "theme": "TH.function",
         "note": "+ حال ساده"
        },
        {
         "id": "V.hurry",
         "en": "hurry",
         "fa": "عجله کردن",
         "pos": "v",
         "theme": "TH.actions",
         "note": "*hurry up*"
        },
        {
         "id": "V.miss",
         "en": "miss",
         "fa": "از دست دادن",
         "pos": "v",
         "theme": "TH.travel",
         "note": "*miss the bus*"
        },
        {
         "id": "V.melt",
         "en": "melt",
         "fa": "آب شدن",
         "pos": "v",
         "theme": "TH.nature",
         "note": "↔ freeze"
        },
        {
         "id": "V.pass",
         "en": "pass",
         "fa": "قبول شدن",
         "pos": "v",
         "theme": "TH.school",
         "note": "↔ fail"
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
         "I'll send you 10 complex sentences with if, when, because, and although.",
         "Check only these: will in the if-clause, doubled conjunctions like \"although … but\", because vs because of, and comma placement.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "Wait for my sentences."
        ],
        "what": "جمله‌های مرکب را از نظر *will* در بند *if*، جفت‌کردن حرف ربط، *because* و *because of*، و ویرگول بررسی می‌کند.",
        "give": "ده جمله با *if*, *when*, *because* و *although* بنویس.",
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
        "چهار گروه حروف ربط وابسته‌ساز را نام ببری.",
        "قاعدهٔ ویرگول را در دو ترتیب مختلف نشان دهی.",
        "پنج شرطی نوع اول بسازی.",
        "بگویی چرا *If it will rain* غلط است.",
        "بگویی چرا *Although … but …* غلط است."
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
   "id": "G.L26",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا برای توصیف اسم فقط صفت داشتی: *a tall man*. اما بیشتر توصیف‌های واقعی به یک جملهٔ کامل نیاز دارند: «مردی **که کنار ما زندگی می‌کند**». بند موصولی این را ممکن می‌کند."
      },
      {
       "p": "**چرا حالا؟** چون این اولین باری است که یک بند **داخل** یک گروه اسمی می‌نشیند. برای این کار باید هم گروه اسمی را خوب بشناسی ([[lessons:G.L02-G.L04]]) و هم بند را ([[lesson:G.L25]])."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L04]] (توصیف اسم) و [[lesson:G.L25]] (بند وابسته). مبنای [[lesson:G.L27]] است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی آدم‌ها و چیزها را با یک جملهٔ کامل توصیف کنی و بگویی دقیقاً کدام یکی را می‌گویی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این ساختار را دارد و با «که» می‌سازد: «مردی **که** آنجا ایستاده»، «کتابی **که** خواندم»."
      },
      {
       "p": "اما یک تفاوت بسیار مشخص هست، و اگر آن را ندانی، یکی از قابل‌تشخیص‌ترین خطاهای فارسی‌زبان‌ها را مرتکب می‌شوی."
      },
      {
       "p": "در فارسی، بعد از «که» اغلب ضمیر را تکرار می‌کنی — به‌خصوص وقتی آن کلمه مفعول است یا با حرف اضافه می‌آید: «کتابی که خوندم**ش**»، «مردی که **باهاش** حرف زدم». در انگلیسی این ممنوع است. کلمهٔ *who* یا *which* **خودش** همان ضمیر است و جای خودش را پر کرده؛ اگر ضمیر دیگری هم بیاوری، یک چیز دو بار گفته می‌شود: ✗ *the book which I read **it*** · ✗ *the man who I talked to **him***."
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
        "*The man **who lives** next door is a doctor.*",
        "*The book **which I read** was interesting.*",
        "*The book **I read** was interesting.*"
       ]
      },
      {
       "p": "سؤال: در جملهٔ سوم چه چیزی حذف شده؟ و چرا در جملهٔ اول نمی‌شد همان را حذف کرد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "سه ضمیر موصولی اصلی",
        "en": "The Three Main Relative Pronouns"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "ضمیر",
         "برای",
         "نمونه"
        ],
        "rows": [
         [
          "*who*",
          "انسان",
          "*the woman **who** works here*"
         ],
         [
          "*which*",
          "غیرانسان",
          "*the car **which** is parked outside*"
         ],
         [
          "*that*",
          "هر دو، غیررسمی‌تر",
          "*the man **that** lives here, the book **that** I read*"
         ]
        ]
       }
      },
      {
       "p": "و دو تای دیگر:"
      },
      {
       "table": {
        "head": [
         "ضمیر",
         "برای",
         "نمونه"
        ],
        "rows": [
         [
          "*whose*",
          "مالکیت",
          "*the boy **whose** father is a doctor*"
         ],
         [
          "*where*",
          "مکان",
          "*the city **where** I was born*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "ساختار",
        "en": "The Pattern"
       },
       "lvl": 4
      },
      {
       "p": "بند موصولی **بلافاصله بعد از اسمی** می‌آید که توصیفش می‌کند:"
      },
      {
       "quote": [
        "*The man **who lives next door** is a doctor.*"
       ]
      },
      {
       "p": "توجه کن که بند وسط جمله می‌نشیند و فاعل و فعل اصلی را از هم جدا می‌کند. این برای فارسی‌زبان‌ها طبیعی است، چون در فارسی هم همین‌طور است."
      },
      {
       "h": {
        "fa": "فاعلی یا مفعولی؟",
        "en": "Subject or Object?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "نوع",
         "ضمیر جای چه چیزی نشسته",
         "نمونه",
         "حذف‌شدنی؟"
        ],
        "rows": [
         [
          "فاعلی",
          "فاعلِ بند",
          "*the man **who** lives here*",
          "✗ نه"
         ],
         [
          "مفعولی",
          "مفعولِ بند",
          "*the book **which** I read*",
          "✓ بله"
         ]
        ]
       }
      },
      {
       "quote": [
        "*The book **I read** was good.* — بدون *which*، کاملاً درست",
        "*The man **lives here** is a doctor.* ✗ — بدون *who*، جمله می‌شکند"
       ]
      },
      {
       "p": "**تست:** بعد از ضمیر موصولی، آیا بلافاصله فعل می‌آید یا فاعل؟ اگر فعل آمد، فاعلی است و حذف نمی‌شود. اگر فاعل آمد، مفعولی است و می‌توانی حذفش کنی."
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "با ویرگول یا بدون ویرگول؟",
     "content": [
      {
       "p": "این تفاوت معنا را عوض می‌کند و ارزش دانستن دارد:"
      },
      {
       "table": {
        "head": [
         "نوع",
         "ویرگول",
         "معنی"
        ],
        "rows": [
         [
          "**تعیین‌کننده** — defining",
          "✗",
          "می‌گوید **کدام** یکی"
         ],
         [
          "**توضیحی** — non-defining",
          "✓",
          "اطلاعات اضافه می‌دهد"
         ]
        ]
       }
      },
      {
       "quote": [
        "*My brother **who lives in Tehran** is a doctor.* — چند برادر دارم؛ آنکه در تهران است دکتر است.",
        "*My **brother, who lives in Tehran,** is a doctor.* — یک برادر دارم؛ ضمناً در تهران زندگی می‌کند."
       ]
      },
      {
       "p": "در نوع توضیحی، *that* به کار نمی‌رود و ضمیر هم حذف نمی‌شود."
      },
      {
       "p": "در سطح A2 بیشتر با نوع اول کار داری. فقط بدان که آن دو ویرگول بی‌دلیل نیستند."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-71",
         "wrong": "*The man who I talked to him is my teacher.*",
         "right": "*The man who I talked to is my teacher.*",
         "why": "فارسی در بند موصولی ضمیر تکراری می‌آورد: «مردی که **باهاش** حرف زدم»",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "ضمیر تکراری در بند موصولی — *who I talked to him*"
        },
        {
         "id": "G-72",
         "wrong": "*The book which I read it was good.*",
         "right": "*The book **which I read** was good.*",
         "why": "تکرار مفعول",
         "source": "SRC.transfer",
         "contrast": "CT.absentEn",
         "short": "تکرار مفعول در بند موصولی — *which I read it*"
        },
        {
         "id": "G-73",
         "wrong": "*The man which lives here…*",
         "right": "*The man **who** lives here…*",
         "why": "*which* برای انسان به کار نمی‌رود",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*which* برای انسان"
        }
       ]
      },
      {
       "p": "`G-71` و `G-72` یک خطای واحدند با دو چهره، و مستقیم از فارسی می‌آیند. قاعدهٔ ساده‌اش را به خاطر بسپار: **ضمیر موصولی جای یک ضمیر را گرفته، پس آن ضمیر دیگر نباید بیاید.**"
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**«که» جای ضمیر را می‌گیرد، نه اینکه کنارش بنشیند.**"
      },
      {
       "p": "وقتی *who* یا *which* گذاشتی، یک صندلی پر شده. اگر *he* یا *it* هم بیاوری، دو نفر روی یک صندلی نشسته‌اند — همان مشکلی که در [[lesson:G.L01]] با «دو صندلی» دیدی."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "تفاوت دو نوع بند موصولی در گفتار با **مکث** نشان داده می‌شود، دقیقاً همان‌جایی که در نوشتار ویرگول می‌گذاری:"
      },
      {
       "quote": [
        "*My brother who lives in Tehran…* — یکنواخت، بدون مکث",
        "*My brother — who lives in Tehran — …* — با دو مکث کوتاه"
       ]
      },
      {
       "p": "و *that* در بند موصولی همیشه بی‌تکیه است و بسیار کوتاه ادا می‌شود، برخلاف *that* اشاره‌ای که تکیه می‌گیرد: *I want **THAT** book.*"
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L26.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*who*, *which*, *whose* یا *where*",
         "en": "Who, Which, Whose or Where"
        },
        "items": [
         {
          "id": "G.L26.X01.01",
          "q": "The man ___ lives next door is a teacher.",
          "a": [
           "who"
          ],
          "why": "انسان",
          "accept": [
           "that"
          ]
         },
         {
          "id": "G.L26.X01.02",
          "q": "The book ___ I bought yesterday is very good.",
          "a": [
           "which"
          ],
          "why": "غیرانسان",
          "accept": [
           "that"
          ]
         },
         {
          "id": "G.L26.X01.03",
          "q": "That's the girl ___ father is a doctor.",
          "a": [
           "whose"
          ],
          "why": "مالکیت"
         },
         {
          "id": "G.L26.X01.04",
          "q": "This is the city ___ I was born.",
          "a": [
           "where"
          ],
          "why": "مکان"
         },
         {
          "id": "G.L26.X01.05",
          "q": "The film ___ we saw last night was boring.",
          "a": [
           "which"
          ],
          "why": "غیرانسان",
          "accept": [
           "that"
          ]
         },
         {
          "id": "G.L26.X01.06",
          "q": "Do you know the woman ___ works in that shop?",
          "a": [
           "who"
          ],
          "why": "انسان",
          "accept": [
           "that"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L26.X02",
        "type": "B.controlled",
        "title": {
         "fa": "با بند موصولی ترکیب کن",
         "en": "Combine with a Relative Clause"
        },
        "items": [
         {
          "id": "G.L26.X02.01",
          "q": "*I know a man. He speaks five languages.*",
          "a": [
           "*I know a man who speaks five languages.*"
          ],
          "why": "who جای he نشسته ← ضمیر تکرار نمی‌شود"
         },
         {
          "id": "G.L26.X02.02",
          "q": "*This is the book. I told you about it.*",
          "a": [
           "*This is the book (which) I told you about.*"
          ],
          "why": "مفعولی ← which حذف‌شدنی است"
         },
         {
          "id": "G.L26.X02.03",
          "q": "*That's the house. I grew up there.*",
          "a": [
           "*That's the house where I grew up.*"
          ],
          "why": "مکان ← where، و there حذف می‌شود"
         },
         {
          "id": "G.L26.X02.04",
          "q": "*She has a friend. Her mother is a pilot.*",
          "a": [
           "*She has a friend whose mother is a pilot.*"
          ],
          "why": "مالکیت ← whose جای her را می‌گیرد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L26.X03",
        "type": "B.recognize",
        "title": {
         "fa": "کدام ضمیر را می‌توان حذف کرد؟",
         "en": "Which Pronoun Can Go?"
        },
        "items": [
         {
          "id": "G.L26.X03.01",
          "q": "*The man who lives here is my uncle.*",
          "a": [
           "حذف‌نشدنی"
          ],
          "why": "*who* فاعلِ بند است؛ بدون آن جمله می‌شکند"
         },
         {
          "id": "G.L26.X03.02",
          "q": "*The book which I read was interesting.*",
          "a": [
           "حذف‌شدنی"
          ],
          "why": "*which* مفعولِ بند است"
         },
         {
          "id": "G.L26.X03.03",
          "q": "*The woman who called you is my sister.*",
          "a": [
           "حذف‌نشدنی"
          ],
          "why": "*who* فاعلِ بند است؛ بدون آن جمله می‌شکند"
         },
         {
          "id": "G.L26.X03.04",
          "q": "*The film that we watched was long.*",
          "a": [
           "حذف‌شدنی"
          ],
          "why": "*that* مفعولِ بند است"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L26.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L26.X04.01",
          "q": "مردی که باهاش حرف زدم معلم است.",
          "pit": [
           "G-71"
          ],
          "a": [
           "*The man who I talked to is a teacher.*"
          ],
          "why": "`G-71` «باهاش» در انگلیسی تکرار نمی‌شود: *to*، نه *to him*",
          "accept": [
           "*The man I talked to is a teacher.*"
          ]
         },
         {
          "id": "G.L26.X04.02",
          "q": "کتابی که خواندم جالب بود.",
          "pit": [
           "G-72"
          ],
          "a": [
           "*The book (which) I read was interesting.*"
          ],
          "why": "`G-72` it بعد از بند نمی‌آید"
         },
         {
          "id": "G.L26.X04.03",
          "q": "زنی که آنجا کار می‌کند خواهر من است.",
          "pit": [
           "G-73"
          ],
          "a": [
           "*The woman who works there is my sister.*"
          ],
          "why": "`G-73` انسان ← who، نه which",
          "accept": [
           "*The woman that works there is my sister.*"
          ]
         },
         {
          "id": "G.L26.X04.04",
          "q": "این شهری است که در آن به دنیا آمدم.",
          "a": [
           "*This is the city where I was born.*"
          ],
          "why": "مکان ← where"
         },
         {
          "id": "G.L26.X04.05",
          "q": "پسری که پدرش دکتر است هم‌کلاسی من است.",
          "a": [
           "*The boy whose father is a doctor is my classmate.*"
          ],
          "why": "مالکیت ← whose"
         },
         {
          "id": "G.L26.X04.06",
          "q": "فیلمی که دیشب دیدیم خسته‌کننده بود.",
          "a": [
           "*The film (which) we saw last night was boring.*"
          ],
          "why": "`G-72` مفعولی ← حذف‌شدنی",
          "pit": [
           "G-72"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L26.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "شش نفر از آشنایانت را با بند موصولی توصیف کن، بدون آنکه اسمشان را بگویی. مثلاً: *the person who always helps me with my homework*."
         }
        ],
        "items": [],
        "sample": [
         "*the person who always helps me with my homework*",
         "*the man who sells bread near our house*",
         "*the woman who taught me English in grade six*",
         "*the friend whose family moved to Tabriz*",
         "*the cousin who lives in Shiraz*",
         "*the neighbor whose dog barks all night*"
        ],
        "sampleWhy": [
         "who فاعل بند است ← حذف نمی‌شود",
         "بند موصولی بلافاصله بعد از اسم می‌آید",
         "بند می‌تواند خودش زمان گذشته داشته باشد",
         "whose جای صفت ملکی نشسته",
         "بدون تکرار ضمیر — دام `G-71`",
         "whose برای مالکیت غیرانسان هم به کار می‌رود"
        ],
        "sampleNote": "شش توصیف با بند موصولی"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک بازی حدس بزن بساز.** ده تعریف با بند موصولی بنویس و از کسی بخواه حدس بزند. نمونه: *It's a place where you buy medicine.* · *It's a person who teaches children.*"
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.who",
         "en": "who",
         "fa": "که (انسان)",
         "pos": "pron",
         "theme": "TH.function",
         "note": "فاعل یا مفعول"
        },
        {
         "id": "V.which",
         "en": "which",
         "fa": "که (غیرانسان)",
         "pos": "pron",
         "theme": "TH.function",
         "note": "—"
        },
        {
         "id": "V.whose",
         "en": "whose",
         "fa": "که …ـِ او",
         "pos": "pron",
         "theme": "TH.function",
         "note": "مالکیت"
        },
        {
         "id": "V.where",
         "en": "where",
         "fa": "جایی که",
         "pos": "adv",
         "theme": "TH.function",
         "note": "مکان"
        },
        {
         "id": "V.next-door",
         "en": "next door",
         "fa": "خانهٔ بغلی",
         "pos": "adv",
         "theme": "TH.home",
         "note": "—"
        },
        {
         "id": "V.pilot",
         "en": "pilot",
         "fa": "خلبان",
         "pos": "n",
         "theme": "TH.work",
         "note": "—"
        },
        {
         "id": "V.uncle",
         "en": "uncle",
         "fa": "عمو، دایی",
         "pos": "n",
         "theme": "TH.people",
         "note": "↔ aunt"
        },
        {
         "id": "V.classmate",
         "en": "classmate",
         "fa": "هم‌کلاسی",
         "pos": "n",
         "theme": "TH.school",
         "note": "—"
        },
        {
         "id": "V.medicine",
         "en": "medicine",
         "fa": "دارو",
         "pos": "n",
         "theme": "TH.body",
         "note": "ناشمردنی"
        },
        {
         "ref": "V.grow-up"
        },
        {
         "id": "V.belong-to",
         "en": "belong to",
         "fa": "متعلق بودن به",
         "pos": "phr",
         "theme": "TH.actions",
         "note": "—"
        },
        {
         "id": "V.own",
         "en": "own",
         "fa": "صاحب بودن",
         "pos": "v",
         "theme": "TH.money",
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
         "Let's play a guessing game. I describe a person, place, or thing using a relative clause, and you guess what it is.",
         "Rules: guess in one short sentence, then it's my turn again.",
         "When you guess, use only short questions in present simple, like \"Is it a cat?\"",
         "After 8 rounds, tell me in Persian if I used who, which, whose, and where correctly, and whether I repeated any pronouns."
        ],
        "what": "یک بازی حدس‌زدن می‌سازد که در آن مجبوری چیزها را با بند موصولی توصیف کنی — بدون اینکه ضمیر را تکرار کنی.",
        "give": "یک آدم، جا یا چیز را با یک بند موصولی توصیف کن: *It's a place where…*، *It's a person who…*.",
        "output": "هشت دور بازی، و در پایان گزارش فارسی دربارهٔ *who / which / whose / where* و ضمیرهای تکراری."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "پنج ضمیر موصولی را با کاربردشان نام ببری.",
        "دو جملهٔ ساده را با بند موصولی ترکیب کنی.",
        "بگویی کدام ضمیر موصولی حذف‌شدنی است و چرا.",
        "بگویی چرا *the man who he lives here* غلط است.",
        "شش چیز را با بند موصولی تعریف کنی."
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
   "id": "G.L27",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** تا اینجا مفعول جمله‌هایت همیشه یک اسم بود: *I know **the answer**.* اما بیشتر چیزهایی که می‌دانی، فکر می‌کنی یا نمی‌دانی، یک اسم ساده نیستند؛ یک **جمله**‌اند: «نمی‌دانم **کجا زندگی می‌کند**»."
      },
      {
       "p": "**چرا حالا؟** چون این آخرین لایهٔ نردبان است. در [[lesson:G.L26]] بند داخل گروه اسمی نشست؛ اینجا بند **جای خودِ اسم** می‌نشیند. اگر لایه‌های قبلی را نداشتی، این ساختار قابل دیدن نبود."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L07]] (سؤال Wh-)، [[lesson:G.L25]] و 26. آخرین درس ساختاری این مجموعه است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی نظرت را بگویی، بگویی چه چیزی را می‌دانی یا نمی‌دانی، و سؤالی را در دل جملهٔ خودت بیاوری."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی این را کاملاً دارد و با «که» می‌سازد: «فکر می‌کنم **که** او می‌آید»، «نمی‌دانم **کجا** زندگی می‌کند»."
      },
      {
       "p": "و اینجا فارسی به تو کمک می‌کند، چون در فارسی هم ترتیب داخل این بند **مثل جملهٔ خبری** است، نه پرسشی: «نمی‌دانم کجا زندگی می‌کند» — فارسی برای سؤال اصلاً وارونگی ندارد، پس بند داخلی هم همان ترتیب جملهٔ خبری را نگه می‌دارد."
      },
      {
       "p": "اما ذهن فارسی‌زبان یک مشکل دیگر دارد: چون در [[lesson:G.L07]] یاد گرفتی که بعد از کلمهٔ پرسشی باید وارونگی کنی، آن قاعده را به اینجا هم می‌آوری. و اینجا دقیقاً همان قاعده **نباید** اجرا شود."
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
        "***Where does he live?*** — سؤال مستقیم",
        "*I don't know **where he lives**.* — بند اسمی",
        "*I think **(that) she is right**.*",
        "*I'm not sure **if he will come**.*"
       ]
      },
      {
       "p": "سؤال: بین جملهٔ اول و دوم، ترتیب کلمات چه فرقی کرد؟ و علامت سؤال کجا رفت؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "بند اسمی چیست",
        "en": "What a Noun Clause Is"
       },
       "lvl": 4
      },
      {
       "p": "بندی است که **جای یک اسم** در جمله می‌نشیند — معمولاً جای مفعول:"
      },
      {
       "table": {
        "head": [
         "جمله",
         "مفعول"
        ],
        "rows": [
         [
          "*I know **the answer**.*",
          "یک اسم"
         ],
         [
          "*I know **that he is right**.*",
          "یک بند"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "سه نوع",
        "en": "Three Types"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "با",
         "کاربرد",
         "نمونه"
        ],
        "rows": [
         [
          "*that*",
          "برای خبر و نظر",
          "*I think **that** it's a good idea.*"
         ],
         [
          "کلمهٔ پرسشی",
          "برای سؤال Wh-",
          "*I don't know **where** he lives.*"
         ],
         [
          "*if / whether*",
          "برای سؤال بله/خیر",
          "*I'm not sure **if** he will come.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "قاعدهٔ طلایی",
        "en": "The Golden Rule: No Inversion"
       },
       "lvl": 4
      },
      {
       "p": "وقتی سؤال داخل جملهٔ دیگری می‌رود، **دیگر سؤال نیست** و ترتیبش خبری می‌شود:"
      },
      {
       "table": {
        "head": [
         "سؤال مستقیم",
         "بند اسمی"
        ],
        "rows": [
         [
          "*Where **does he live**?*",
          "*I don't know where **he lives**.*"
         ],
         [
          "*What **is** her name?*",
          "*I don't know what **her name is**.*"
         ],
         [
          "***Did** he call?*",
          "*I don't know **if he called**.*"
         ],
         [
          "***Are** you tired?*",
          "*She asked **if I was tired**.*"
         ]
        ]
       }
      },
      {
       "p": "سه چیز تغییر می‌کند: **وارونگی برداشته می‌شود**، **کمکی *do/does/did* حذف می‌شود**، و **علامت سؤال به نقطه تبدیل می‌شود**."
      },
      {
       "h": {
        "fa": "*that* اختیاری است",
        "en": "*that* Is Optional"
       },
       "lvl": 4
      },
      {
       "p": "بعد از فعل‌های پرکاربرد، *that* اغلب حذف می‌شود:"
      },
      {
       "quote": [
        "*I think **(that)** she is right.* · *I hope **(that)** you can come.*"
       ]
      },
      {
       "p": "فعل‌های رایج: *think, know, believe, hope, say, feel, be sure*"
      },
      {
       "h": {
        "fa": "*if* یا *whether*",
        "en": "*if* or *whether*?"
       },
       "lvl": 4
      },
      {
       "p": "هر دو برای سؤال بله/خیر به کار می‌روند. *whether* رسمی‌تر است و وقتی *or not* داری، معمولاً همان می‌آید:"
      },
      {
       "quote": [
        "*I don't know **whether** he will come **or not**.*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "سؤال مستقیم یا غیرمستقیم؟",
     "content": [
      {
       "p": "سؤال غیرمستقیم مؤدب‌تر است و در موقعیت رسمی به کار می‌رود:"
      },
      {
       "table": {
        "head": [
         "مستقیم",
         "غیرمستقیم"
        ],
        "rows": [
         [
          "*Where is the station?*",
          "*Could you tell me **where the station is**?*"
         ],
         [
          "*What time does it start?*",
          "*Do you know **what time it starts**?*"
         ],
         [
          "*Is he coming?*",
          "*Do you know **if he is coming**?*"
         ]
        ]
       }
      },
      {
       "p": "توجه: در ستون راست، **کل جمله سؤال است** و علامت سؤال می‌گیرد — اما بند داخلی ترتیب خبری دارد. این دو با هم تناقض ندارند؛ سؤال بودن مربوط به بند بیرونی است."
      },
      {
       "p": "این ادامهٔ همان نکتهٔ [[lesson:G.L14]] است: در انگلیسی، **جملهٔ طولانی‌تر مؤدب‌تر است**."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-74",
         "wrong": "*I don't know where does he live.*",
         "right": "*…where **he lives**.*",
         "why": "وارونگی در بند اسمی",
         "source": "SRC.developmental",
         "short": "وارونگی در بند اسمی — *where does he live*"
        },
        {
         "id": "G-75",
         "wrong": "*Do you know what time is it?*",
         "right": "*…what time **it is**?*",
         "why": "همان خطا در سؤال غیرمستقیم",
         "source": "SRC.developmental",
         "short": "وارونگی در سؤال غیرمستقیم — *what time is it*"
        },
        {
         "id": "G-76",
         "wrong": "*I don't know that he will come.*",
         "right": "*I don't know **if** he will come.*",
         "why": "*that* برای سؤال بله/خیر به کار نمی‌رود",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*that* به‌جای *if* — *I don't know that he will come*"
        }
       ]
      },
      {
       "p": "`G-74` و `G-75` رایج‌ترین خطای این سطح‌اند و علتشان **بیش‌تعمیم** قاعدهٔ [[lesson:G.L07]] است. یادت باشد: وارونگی فقط برای **سؤال واقعی** است، یعنی جمله‌ای که خودش با علامت سؤال تمام می‌شود."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**سؤالی که داخل جمله می‌رود، سؤال بودنش را جا می‌گذارد.**"
      },
      {
       "p": "وارونگی و *do* و علامت سؤال، سه چیزی هستند که پشت در می‌مانند. فقط کلمهٔ پرسشی داخل می‌آید."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در سؤال مستقیم Wh-، آهنگ صدا در پایان پایین می‌آید ([[lesson:G.L07]]). در سؤال غیرمستقیم اما، چون کل جمله یک سؤال بله/خیر است، آهنگ در پایان **بالا** می‌رود:"
      },
      {
       "quote": [
        "*Where does he live?* ↘",
        "*Do you know where he lives?* ↗"
       ]
      },
      {
       "p": "و *that* در بند اسمی، وقتی گفته می‌شود، آن‌قدر بی‌تکیه است که تقریباً شنیده نمی‌شود — که یکی از دلایل رایج‌بودن حذفش است."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L27.X01",
        "type": "B.controlled",
        "title": {
         "fa": "به بند اسمی تبدیل کن",
         "en": "Turn It into a Noun Clause"
        },
        "items": [
         {
          "id": "G.L27.X01.01",
          "q": "*Where does he live?* → I don't know ___",
          "a": [
           "*…where he lives.*"
          ],
          "why": "وارونگی و does برداشته شد"
         },
         {
          "id": "G.L27.X01.02",
          "q": "*What is her name?* → I can't remember ___",
          "a": [
           "*…what her name is.*"
          ],
          "why": "is بعد از فاعل می‌آید"
         },
         {
          "id": "G.L27.X01.03",
          "q": "*Did he call?* → I'm not sure ___",
          "a": [
           "*…if he called.*"
          ],
          "why": "سؤال بله/خیر ← if"
         },
         {
          "id": "G.L27.X01.04",
          "q": "*Is she coming?* → Do you know ___",
          "a": [
           "*…if she is coming?*"
          ],
          "why": "سؤال بله/خیر ← if، ترتیب خبری"
         },
         {
          "id": "G.L27.X01.05",
          "q": "*What time does the class start?* → Could you tell me ___",
          "a": [
           "*…what time the class starts?*"
          ],
          "why": "does حذف و starts با s"
         },
         {
          "id": "G.L27.X01.06",
          "q": "*Why was he late?* → I don't understand ___",
          "a": [
           "*…why he was late.*"
          ],
          "why": "ترتیب خبری بعد از why"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L27.X02",
        "type": "B.error",
        "title": {
         "fa": "خطاها را درست کن",
         "en": "Correct the Mistakes"
        },
        "items": [
         {
          "id": "G.L27.X02.01",
          "q": "*I don't know where does he live.*",
          "a": [
           "*I don't know where he lives.*"
          ],
          "why": "`G-74` بدون does"
         },
         {
          "id": "G.L27.X02.02",
          "q": "*Do you know what time is it?*",
          "a": [
           "*Do you know what time it is?*"
          ],
          "why": "`G-75` it is، نه is it"
         },
         {
          "id": "G.L27.X02.03",
          "q": "*She asked me where do I work.*",
          "a": [
           "*She asked me where I work.*"
          ],
          "why": "do حذف می‌شود",
          "accept": [
           "*She asked me where I worked.*"
          ]
         },
         {
          "id": "G.L27.X02.04",
          "q": "*I don't know that he will come.*",
          "a": [
           "*I don't know if he will come.*"
          ],
          "why": "`G-76` سؤال بله/خیر ← if، نه that"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L27.X03",
        "type": "B.recognize",
        "title": {
         "fa": "کامل کن با *that*, *if* یا کلمهٔ پرسشی",
         "en": "Complete with That, If or a Question Word"
        },
        "items": [
         {
          "id": "G.L27.X03.01",
          "q": "I think ___ she is right.",
          "a": [
           "that"
          ],
          "why": "بعد از think ← that"
         },
         {
          "id": "G.L27.X03.02",
          "q": "I don't know ___ he will come or not.",
          "a": [
           "if / whether"
          ],
          "why": "با or not ← whether طبیعی‌تر"
         },
         {
          "id": "G.L27.X03.03",
          "q": "Can you tell me ___ the museum is?",
          "a": [
           "where"
          ],
          "why": "پرسش از مکان"
         },
         {
          "id": "G.L27.X03.04",
          "q": "I'm not sure ___ this is the right way.",
          "a": [
           "if"
          ],
          "why": "تردید ← if"
         },
         {
          "id": "G.L27.X03.05",
          "q": "She said ___ she was tired.",
          "a": [
           "that"
          ],
          "why": "نقل خبر ← that"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L27.X04",
        "type": "B.controlled",
        "title": {
         "fa": "مؤدبانه کن",
         "en": "Make It Polite"
        },
        "items": [
         {
          "id": "G.L27.X04.01",
          "q": "*Where is the bank?*",
          "a": [
           "*Could you tell me where the bank is?*"
          ],
          "why": "جملهٔ بیرونی سؤال است، بند داخلی خبری"
         },
         {
          "id": "G.L27.X04.02",
          "q": "*What time does the shop close?*",
          "a": [
           "*Do you know what time the shop closes?*"
          ],
          "why": "closes با s، بدون does"
         },
         {
          "id": "G.L27.X04.03",
          "q": "*Is this seat free?*",
          "a": [
           "*Do you know if this seat is free?*"
          ],
          "why": "سؤال بله/خیر ← if"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L27.X05",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L27.X05.01",
          "q": "نمی‌دانم کجا زندگی می‌کند.",
          "pit": [
           "G-74"
          ],
          "a": [
           "*I don't know where he lives.*"
          ],
          "why": "`G-74` بدون وارونگی",
          "accept": [
           "*I don't know where she lives.*"
          ]
         },
         {
          "id": "G.L27.X05.02",
          "q": "می‌دانی ساعت چند است؟",
          "pit": [
           "G-75"
          ],
          "a": [
           "*Do you know what time it is?*"
          ],
          "why": "`G-75` ترتیب خبری در بند"
         },
         {
          "id": "G.L27.X05.03",
          "q": "نمی‌دانم آیا می‌آید یا نه.",
          "pit": [
           "G-76"
          ],
          "a": [
           "*I don't know if he is coming or not.*"
          ],
          "why": "`G-76` if برای سؤال بله/خیر",
          "accept": [
           "*I don't know if she is coming or not.*",
           "*I don't know whether he is coming or not.*"
          ]
         },
         {
          "id": "G.L27.X05.04",
          "q": "فکر می‌کنم حق با اوست.",
          "a": [
           "*I think (that) she is right.*"
          ],
          "why": "that اختیاری است",
          "accept": [
           "*I think (that) he is right.*"
          ]
         },
         {
          "id": "G.L27.X05.05",
          "q": "مطمئن نیستم که این راه درست باشد.",
          "a": [
           "*I'm not sure if this is the right way.*"
          ],
          "why": "`G-76` be sure با if می‌آید",
          "pit": [
           "G-76"
          ],
          "accept": [
           "*I'm not sure whether this is the right way.*"
          ]
         },
         {
          "id": "G.L27.X05.06",
          "q": "می‌شود بگویید ایستگاه کجاست؟",
          "a": [
           "*Could you tell me where the station is?*"
          ],
          "why": "`G-75` سؤال غیرمستقیم مؤدب",
          "pit": [
           "G-75"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L27.X06",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "هشت جمله بنویس دربارهٔ چیزهایی که می‌دانی، نمی‌دانی، یا فکر می‌کنی — همه با بند اسمی."
         }
        ],
        "items": [],
        "sample": [
         "*I know that English is a world language.*",
         "*I know where my school is.*",
         "*I don't know why the class was cancelled.*",
         "*I don't know how much this book costs.*",
         "*I don't know if my friend will come.*",
         "*I think that reading is useful.*",
         "*I think we will have an exam next week.*",
         "*I'm not sure whether I can finish on time.*"
        ],
        "sampleWhy": [
         "بند جای مفعول نشسته",
         "بدون وارونگی",
         "was، نه was it",
         "بدون does",
         "سؤال بله/خیر ← if",
         "that اختیاری است",
         "that حذف شده",
         "whether رسمی‌تر از if"
        ],
        "sampleNote": "هشت جمله با بند اسمی"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**ده سؤال مؤدبانه برای یک غریبه در شهری ناآشنا بنویس.** همه به صورت سؤال غیرمستقیم، با *Could you tell me…* یا *Do you know…*."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.believe",
         "en": "believe",
         "fa": "باور داشتن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "*believe that…*"
        },
        {
         "id": "V.be-sure",
         "en": "be sure",
         "fa": "مطمئن بودن",
         "pos": "phr",
         "theme": "TH.feelings",
         "note": "*sure that / if*"
        },
        {
         "id": "V.wonder",
         "en": "wonder",
         "fa": "کنجکاو بودن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "*I wonder if…*"
        },
        {
         "ref": "V.explain",
         "note": "—"
        },
        {
         "id": "V.whether",
         "en": "whether",
         "fa": "آیا",
         "pos": "conj",
         "theme": "TH.function",
         "note": "رسمی‌تر از *if*"
        },
        {
         "id": "V.suppose",
         "en": "suppose",
         "fa": "گمان کردن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "—"
        },
        {
         "id": "V.realize",
         "en": "realize",
         "fa": "متوجه شدن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "—"
        },
        {
         "ref": "V.notice",
         "note": "—"
        },
        {
         "id": "V.agree",
         "en": "agree",
         "fa": "موافق بودن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "بدون *be*"
        },
        {
         "id": "V.doubt",
         "en": "doubt",
         "fa": "شک داشتن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "—"
        },
        {
         "id": "V.seat",
         "en": "seat",
         "fa": "صندلی",
         "pos": "n",
         "theme": "TH.travel",
         "note": "*Is this seat free?*"
        },
        {
         "id": "V.station",
         "en": "station",
         "fa": "ایستگاه",
         "pos": "n",
         "theme": "TH.travel",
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
         "I'll send you 10 sentences with noun clauses and indirect questions.",
         "Check only these: word order inside the clause, unnecessary do/does/did, and the choice between that, if, and question words.",
         "For each one: my sentence → the correct sentence → why, in Persian, one short line.",
         "Wait for my sentences."
        ],
        "what": "فقط بند اسمی و سؤال غیرمستقیم را بررسی می‌کند: ترتیب کلمه‌ها، *do/does/did* اضافه، و انتخاب بین *that*, *if* و کلمهٔ پرسشی.",
        "give": "ده جمله بنویس که با *I think…*، *I don't know…* یا *Can you tell me…* شروع شوند.",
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
        "پنج سؤال مستقیم را به بند اسمی تبدیل کنی.",
        "بگویی سه چیز چه هستند که هنگام این تبدیل حذف می‌شوند.",
        "تفاوت *that* و *if* را با دو جمله نشان دهی.",
        "بگویی چرا *I don't know where does he live* غلط است.",
        "سه سؤال را مؤدبانه بازنویسی کنی."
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
   "id": "G.L28",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** گاهی مهم نیست **چه کسی** کاری را انجام داده، یا اصلاً نمی‌دانی. «این خانه در سال 1900 ساخته شد» — چه کسی ساخت؟ مهم نیست. مجهول به تو اجازه می‌دهد روی خودِ اتفاق تمرکز کنی."
      },
      {
       "p": "**چرا حالا؟** چون مجهول از دو چیز ساخته می‌شود که هر دو را داری: فعل *be* و صورت سوم فعل از [[lesson:G.L21]]. بدون آن‌ها این درس ممکن نبود."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L12]] (*be* کمکی) و [[lesson:G.L21]] (صورت سوم). در سطح A2 دامنه‌اش محدود است و در B1 گسترش پیدا می‌کند."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی دربارهٔ فرایندها و واقعیت‌ها بنویسی، بدون آنکه لازم باشد بگویی چه کسی کار را انجام داده."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "فارسی مجهول دارد و با «شدن» می‌سازد: «ساخته **شد**»، «نوشته **شده است**». پس مفهوم آشناست."
      },
      {
       "p": "اما یک تفاوت کاربردی مهم هست: **فارسی معمولاً به‌جای مجهول، از فعل سوم‌شخص جمع نامعین استفاده می‌کند.** «این خانه را در سال 1900 ساختند» — فاعل مبهم است ولی جمله معلوم است. انگلیسی این راه را کم به کار می‌برد و سراغ مجهول می‌رود."
      },
      {
       "p": "نتیجهٔ عملی: در متن انگلیسی — به‌ویژه علمی، خبری و رسمی — مجهول بسیار بیشتر از فارسی دیده می‌شود، و اگر با آن راحت نباشی، بخشی از متن‌ها را نمی‌فهمی."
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
        "*They **built** this house in 1900.* — معلوم",
        "*This house **was built** in 1900.* — مجهول",
        "*English **is spoken** in many countries.*",
        "*The letter **was written** by my sister.*"
       ]
      },
      {
       "p": "سؤال: در تبدیل جملهٔ اول به دوم، چه چیزی به ابتدای جمله رفت و چه چیزی حذف شد؟"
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
        "**be + past participle**"
       ]
      },
      {
       "p": "فعل *be* زمان جمله را حمل می‌کند و صورت سوم، معنا را:"
      },
      {
       "table": {
        "head": [
         "زمان",
         "معلوم",
         "مجهول"
        ],
        "rows": [
         [
          "حال ساده",
          "*They make cars here.*",
          "*Cars **are made** here.*"
         ],
         [
          "گذشتهٔ ساده",
          "*They built it in 1900.*",
          "*It **was built** in 1900.*"
         ],
         [
          "آینده",
          "*They will finish it.*",
          "*It **will be finished**.*"
         ],
         [
          "با فعل وجهی",
          "*You must clean it.*",
          "*It **must be cleaned**.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "تبدیل معلوم به مجهول",
        "en": "Turning Active into Passive"
       },
       "lvl": 4
      },
      {
       "p": "سه قدم:"
      },
      {
       "table": {
        "head": [
         "قدم",
         "نمونه"
        ],
        "rows": [
         [
          "1. مفعول به جای فاعل می‌رود",
          "*the house* → ابتدای جمله"
         ],
         [
          "2. فعل به *be* + صورت سوم تبدیل می‌شود",
          "*built* → *was built*"
         ],
         [
          "3. فاعل اصلی حذف می‌شود یا با *by* می‌آید",
          "*(by them)* — معمولاً حذف"
         ]
        ]
       }
      },
      {
       "quote": [
        "*They **built** the house.* → *The house **was built**.*"
       ]
      },
      {
       "h": {
        "fa": "کِی مجهول به کار می‌رود",
        "en": "When the Passive Is Used"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "موقعیت",
         "نمونه"
        ],
        "rows": [
         [
          "فاعل معلوم نیست",
          "*My bike **was stolen**.*"
         ],
         [
          "فاعل مهم نیست",
          "*This bridge **was built** in 1950.*"
         ],
         [
          "فاعل واضح است",
          "*He **was arrested**.* (معلوم است که پلیس)"
         ],
         [
          "متن علمی و رسمی",
          "*The water **is heated** to 100 degrees.*"
         ]
        ]
       }
      },
      {
       "h": {
        "fa": "*by* کِی می‌آید",
        "en": "When *by* Appears"
       },
       "lvl": 4
      },
      {
       "p": "فقط وقتی فاعل **اطلاعات مهمی** اضافه می‌کند:"
      },
      {
       "quote": [
        "*This book **was written by** Sadegh Hedayat.* ✓ — نویسنده مهم است",
        "*The house was built **by workers**.* ✗ — بدیهی است، حذفش کن"
       ]
      },
      {
       "p": "در حدود هشتاد درصد جمله‌های مجهول واقعی، هیچ *by* وجود ندارد."
      },
      {
       "h": {
        "fa": "منفی و پرسشی",
        "en": "Negatives and Questions"
       },
       "lvl": 4
      },
      {
       "p": "مثل همیشه، *be* کار را انجام می‌دهد:"
      },
      {
       "quote": [
        "*It **wasn't** finished. · **Was** it finished? · **When was** it built?*"
       ]
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "مجهول یا معلوم؟",
     "content": [
      {
       "table": {
        "head": [
         "اگر…",
         "انتخاب"
        ],
        "rows": [
         [
          "می‌دانی چه کسی و مهم است",
          "معلوم"
         ],
         [
          "نمی‌دانی یا مهم نیست",
          "مجهول"
         ],
         [
          "می‌خواهی روی نتیجه تمرکز کنی",
          "مجهول"
         ],
         [
          "داری ماجرا تعریف می‌کنی",
          "معلوم"
         ]
        ]
       }
      },
      {
       "p": "**هشدار سبکی:** مجهول را زیاد به کار نبر. در نوشتار روزمره، جملهٔ معلوم روشن‌تر و کوتاه‌تر است. مجهول ابزار است، نه نشانهٔ سطح بالا."
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-77",
         "wrong": "*The house was build in 1900.*",
         "right": "*…was **built***",
         "why": "صورت دوم به‌جای سوم",
         "source": "SRC.developmental",
         "short": "صورت گذشته در مجهول — *was build*"
        },
        {
         "id": "G-78",
         "wrong": "*This house built in 1900.*",
         "right": "*…**was** built…*",
         "why": "فراموشی *be*",
         "source": "SRC.developmental",
         "short": "حذف *be* در مجهول — *This house built*"
        },
        {
         "id": "G-79",
         "wrong": "*The book was written by a writer.*",
         "right": "*The book was written.*",
         "why": "*by* بی‌فایده",
         "source": "SRC.developmental",
         "short": "*by* بی‌فایده در مجهول"
        }
       ]
      },
      {
       "p": "`G-78` مستقیماً از فارسی می‌آید، چون در فارسی «ساخته شد» یک کلمه به نظر می‌رسد و ذهن فعل کمکی جدا را لازم نمی‌بیند."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`be` + صورت سوم.**"
      },
      {
       "p": "سه حرف و یک شماره. هر زمانی که بخواهی، فقط *be* را در آن زمان بگذار: *is made*, *was made*, *will be made*, *must be made*."
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "در گفتار، *was* و *is* در ساختار مجهول بی‌تکیه‌اند و تقریباً محو می‌شوند. جملهٔ *It was built in 1900* عملاً با یک صدای کوتاه بین *it* و *built* شنیده می‌شود."
      },
      {
       "p": "پس مثل [[lesson:G.L22]]، به دنبال **صورت سوم فعل** بگرد، نه به دنبال *be*. اگر شنیدی *built*, *written*, *made* و قبلش فاعلی بود که نمی‌توانست آن کار را انجام دهد، جمله مجهول است."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L28.X01",
        "type": "B.controlled",
        "title": {
         "fa": "مجهول کن",
         "en": "Make It Passive"
        },
        "items": [
         {
          "id": "G.L28.X01.01",
          "q": "*They built this school in 1980.*",
          "a": [
           "*This school was built in 1980.*"
          ],
          "why": "مفعول به جای فاعل، فاعل حذف"
         },
         {
          "id": "G.L28.X01.02",
          "q": "*Someone stole my bike.*",
          "a": [
           "*My bike was stolen.*"
          ],
          "why": "someone حذف می‌شود"
         },
         {
          "id": "G.L28.X01.03",
          "q": "*They speak English in Canada.*",
          "a": [
           "*English is spoken in Canada.*"
          ],
          "why": "حال ساده ← is + صورت سوم"
         },
         {
          "id": "G.L28.X01.04",
          "q": "*They will finish the road next year.*",
          "a": [
           "*The road will be finished next year.*"
          ],
          "why": "آینده ← will be + صورت سوم"
         },
         {
          "id": "G.L28.X01.05",
          "q": "*You must clean the room.*",
          "a": [
           "*The room must be cleaned.*"
          ],
          "why": "وجهی ← must be + صورت سوم"
         },
         {
          "id": "G.L28.X01.06",
          "q": "*Sadegh Hedayat wrote this book.*",
          "a": [
           "*This book was written by Sadegh Hedayat.*"
          ],
          "why": "by چون نویسنده اطلاعات مهمی است"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L28.X02",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L28.X02.01",
          "q": "This bridge ___ (build) in 1960.",
          "a": [
           "was built"
          ],
          "why": "1960 ← گذشته"
         },
         {
          "id": "G.L28.X02.02",
          "q": "English ___ (speak) in many countries.",
          "a": [
           "is spoken"
          ],
          "why": "حقیقت کلی ← حال ساده"
         },
         {
          "id": "G.L28.X02.03",
          "q": "The letters ___ (send) yesterday.",
          "a": [
           "were sent"
          ],
          "why": "letters جمع ← were"
         },
         {
          "id": "G.L28.X02.04",
          "q": "The work ___ (must / finish) tomorrow.",
          "a": [
           "must be finished"
          ],
          "why": "بعد از must ← be + صورت سوم"
         },
         {
          "id": "G.L28.X02.05",
          "q": "My car ___ (repair) last week.",
          "a": [
           "was repaired"
          ],
          "why": "last week ← گذشته؛ car مفرد ← was"
         },
         {
          "id": "G.L28.X02.06",
          "q": "These cars ___ (make) in Japan.",
          "a": [
           "are made"
          ],
          "why": "cars جمع ← are"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L28.X03",
        "type": "B.recognize",
        "title": {
         "fa": "*by* لازم است یا نه؟",
         "en": "By or No By?"
        },
        "items": [
         {
          "id": "G.L28.X03.01",
          "q": "*The house was built ___ workers.*",
          "a": [
           "لازم نیست"
          ],
          "why": "workers بدیهی است"
         },
         {
          "id": "G.L28.X03.02",
          "q": "*This picture was painted ___ Picasso.*",
          "a": [
           "لازم است"
          ],
          "why": "نام نقاش اطلاعات مهمی است"
         },
         {
          "id": "G.L28.X03.03",
          "q": "*My bike was stolen ___ someone.*",
          "a": [
           "لازم نیست"
          ],
          "why": "someone چیزی اضافه نمی‌کند"
         },
         {
          "id": "G.L28.X03.04",
          "q": "*The song was written ___ my brother.*",
          "a": [
           "لازم است"
          ],
          "why": "نام آهنگساز مهم است"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L28.X04",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L28.X04.01",
          "q": "این خانه در سال 1900 ساخته شد.",
          "pit": [
           "G-77"
          ],
          "a": [
           "*This house was built in 1900.*"
          ],
          "why": "`G-77` صورت سوم built"
         },
         {
          "id": "G.L28.X04.02",
          "q": "این کتاب سال گذشته نوشته شد.",
          "pit": [
           "G-78"
          ],
          "a": [
           "*This book was written last year.*"
          ],
          "why": "`G-78` was فراموش نشود"
         },
         {
          "id": "G.L28.X04.03",
          "q": "دوچرخه‌ام دزدیده شد.",
          "pit": [
           "G-79"
          ],
          "a": [
           "*My bike was stolen.*"
          ],
          "why": "`G-79` بدون by بی‌فایده"
         },
         {
          "id": "G.L28.X04.04",
          "q": "در کانادا انگلیسی صحبت می‌شود.",
          "a": [
           "*English is spoken in Canada.*"
          ],
          "why": "`G-78` حال ساده مجهول",
          "pit": [
           "G-78"
          ]
         },
         {
          "id": "G.L28.X04.05",
          "q": "این اتاق باید تمیز شود.",
          "a": [
           "*This room must be cleaned.*"
          ],
          "why": "`G-77` وجهی + be + صورت سوم",
          "pit": [
           "G-77"
          ]
         },
         {
          "id": "G.L28.X04.06",
          "q": "این کتاب را صادق هدایت نوشته است. *(با by)*",
          "a": [
           "*This book was written by Sadegh Hedayat.*"
          ],
          "why": "`G-79` by با اطلاعات مهم",
          "pit": [
           "G-79"
          ]
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L28.X05",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "شش جمله دربارهٔ شهرت یا کشورت با مجهول بنویس: چه چیزی کجا ساخته می‌شود، چه زبانی صحبت می‌شود، چه غذایی درست می‌شود."
         }
        ],
        "items": [],
        "sample": [
         "*Saffron is grown in Khorasan.*",
         "*Carpets are made in Kashan.*",
         "*Persian is spoken in Iran, Afghanistan, and Tajikistan.*",
         "*Ghormeh sabzi is cooked with herbs and meat.*",
         "*Naqsh-e Jahan Square was built in the 17th century.*",
         "*Pistachios are exported to many countries.*"
        ],
        "sampleWhy": [
         "حال سادهٔ مجهول ← *is* + صورت سوم",
         "are + صورت سوم برای جمع",
         "حقیقت کلی ← حال ساده مجهول",
         "فاعل مهم نیست ← بدون by",
         "was + صورت سوم برای گذشته",
         "فاعل نامعلوم ← مجهول طبیعی است"
        ],
        "sampleNote": "شش جملهٔ مجهول دربارهٔ کشور یا شهر"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**یک متن کوتاه دربارهٔ یک بنای تاریخی بنویس.** هشت جمله: کِی ساخته شد، از چه چیزی ساخته شده، چطور استفاده می‌شود، و چه زمانی بازدید می‌شود. دست‌کم پنج جملهٔ مجهول داشته باشد."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "ref": "V.build",
         "form": "built"
        },
        {
         "id": "V.write",
         "en": "write",
         "fa": "نوشتن",
         "pos": "v",
         "theme": "TH.school",
         "form": "written"
        },
        {
         "id": "V.make",
         "en": "make",
         "fa": "ساختن، درست کردن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "made"
        },
        {
         "ref": "V.speak",
         "form": "spoken"
        },
        {
         "id": "V.steal",
         "en": "steal",
         "fa": "دزدیدن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "stolen"
        },
        {
         "ref": "V.send"
        },
        {
         "ref": "V.repair",
         "form": "repaired"
        },
        {
         "id": "V.invent",
         "en": "invent",
         "fa": "اختراع کردن",
         "pos": "v",
         "theme": "TH.work",
         "form": "invented"
        },
        {
         "id": "V.discover",
         "en": "discover",
         "fa": "کشف کردن",
         "pos": "v",
         "theme": "TH.work",
         "form": "discovered"
        },
        {
         "id": "V.produce",
         "en": "produce",
         "fa": "تولید کردن",
         "pos": "v",
         "theme": "TH.work",
         "form": "produced"
        },
        {
         "id": "V.destroy",
         "en": "destroy",
         "fa": "ویران کردن",
         "pos": "v",
         "theme": "TH.actions",
         "form": "destroyed"
        },
        {
         "id": "V.paint",
         "en": "paint",
         "fa": "نقاشی کردن، رنگ زدن",
         "pos": "v",
         "theme": "TH.free",
         "form": "painted"
        }
       ],
       "cols": [
        "Word",
        "صورت سوم",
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
        "pattern": "AI-3",
        "en": [
         "I'll send you 6 Persian sentences with \"شد\" and \"می‌شود\" and my English translation of each.",
         "Focus only on: the passive structure (be + past participle), the correct past participle form, and whether by is needed.",
         "For each: show my English, then the natural English, then explain the difference in Persian in one line.",
         "Don't translate before I try."
        ],
        "what": "ترجمهٔ جمله‌های مجهول را بررسی می‌کند: ساختار *be* + صورت سوم، صورت سوم درست، و اینکه *by* لازم است یا نه.",
        "give": "شش جملهٔ فارسی با «شد» و «می‌شود» بنویس، خودت ترجمه کن، و هر دو را بفرست.",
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
        "پنج جملهٔ معلوم را مجهول کنی.",
        "مجهول را در چهار زمان مختلف بسازی.",
        "بگویی کِی *by* لازم است و کِی نه.",
        "بگویی چرا *The house was build* غلط است.",
        "سه موقعیت نام ببری که مجهول در آن‌ها طبیعی است."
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
   "id": "G.L29",
   "blocks": [
    {
     "block": "why",
     "content": [
      {
       "p": "**این درس چه چیزی را حل می‌کند؟** دو چیز که هیچ‌کدام ساختار تازه‌ای نیستند، ولی بدون آن‌ها انگلیسی‌ات کتابی به نظر می‌رسد: توانایی گفتن «زیادی» و «به‌اندازهٔ کافی»، و عبارت‌های آماده‌ای که هر روز لازم می‌شوند."
      },
      {
       "p": "**چرا حالا؟** چون آخرین درس است و باید از **ساختار** به **کاربرد** برگردیم. تا اینجا یاد گرفتی جمله چطور ساخته می‌شود؛ اینجا یاد می‌گیری در موقعیت واقعی چه بگویی."
      },
      {
       "p": "**به کجا وصل است؟** به [[lesson:G.L04]] و 13 (صفت و قید)، [[lesson:G.L14]] و 23 (درخواست و ادب). آخرین درس این مجموعه است."
      }
     ]
    },
    {
     "block": "cando",
     "content": [
      {
       "p": "پس از این درس می‌توانی بگویی چیزی زیادی یا کافی است، مؤدبانه درخواست و پیشنهاد کنی، عذرخواهی کنی و پاسخ بدهی."
      }
     ]
    },
    {
     "block": "window",
     "content": [
      {
       "p": "**اول: «خیلی» فارسی دو کار می‌کند.** «این خیلی گرونه» هم می‌تواند خبر باشد و هم شکایت. انگلیسی برای این دو، دو کلمهٔ جدا دارد، و *too* همیشه بار **منفی** دارد. خبر خوب: فارسی محاوره برای «بیش از حد» کلمهٔ «زیادی» را هم دارد — «زیادی گرونه» — که دقیقاً همان *too* است:"
      },
      {
       "quote": [
        "*It's **very** expensive.* — گران است (خبر)",
        "*It's **too** expensive.* — آن‌قدر گران که نمی‌توانم بخرم (مشکل)"
       ]
      },
      {
       "p": "**دوم: عبارت‌های ادب در دو زبان کاملاً متفاوت‌اند.** ترجمهٔ تحت‌اللفظی تعارف‌های فارسی به انگلیسی، نتیجهٔ عجیبی می‌دهد. این‌ها را باید به‌صورت **عبارت آماده** یاد بگیری، نه با ساختن از روی قاعده."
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
        "*This bag is **too heavy**. I can't carry it.*",
        "*This bag isn't **light enough**.*",
        "*I'm not **strong enough** to carry it.*",
        "*There isn't **enough time**.*"
       ]
      },
      {
       "p": "سؤال: *too* کجای صفت می‌آید و *enough* کجا؟ و در جملهٔ آخر چه فرقی کرد؟"
      }
     ]
    },
    {
     "block": "rule",
     "content": [
      {
       "h": {
        "fa": "*too*",
        "en": "Using *too*"
       },
       "lvl": 4
      },
      {
       "p": "**قبل** از صفت یا قید می‌آید و یعنی «بیش از حدِ لازم» — همیشه با بار منفی:"
      },
      {
       "quote": [
        "*It's **too** cold to go out.*",
        "*He drives **too** fast.*",
        "*This is **too** expensive for me.*"
       ]
      },
      {
       "h": {
        "fa": "*enough*",
        "en": "Using *enough*"
       },
       "lvl": 4
      },
      {
       "p": "جایش بستگی دارد به اینکه چه چیزی را توصیف می‌کند:"
      },
      {
       "table": {
        "head": [
         "با",
         "جایگاه",
         "نمونه"
        ],
        "rows": [
         [
          "صفت یا قید",
          "**بعد** از آن",
          "*It isn't warm **enough**.*"
         ],
         [
          "اسم",
          "**قبل** از آن",
          "*There isn't **enough** time.*"
         ]
        ]
       }
      },
      {
       "p": "این تفاوت جایگاه، مهم‌ترین نکتهٔ فنی درس است: *enough big* غلط است، *big enough* درست."
      },
      {
       "h": {
        "fa": "ساختن جملهٔ کامل",
        "en": "Completing the Sentence"
       },
       "lvl": 4
      },
      {
       "p": "هر دو با *to* + فعل ادامه پیدا می‌کنند:"
      },
      {
       "quote": [
        "*It's **too cold to** go out.*",
        "*I'm not **old enough to** drive.*",
        "*She isn't **tall enough to** reach the shelf.*"
       ]
      },
      {
       "p": "و با *for* + شخص:"
      },
      {
       "quote": [
        "*This book is **too difficult for** me.*",
        "*It isn't warm **enough for** swimming.*"
       ]
      },
      {
       "h": {
        "fa": "زبان کارکردی",
        "en": "Functional Language"
       },
       "lvl": 4
      },
      {
       "p": "عبارت‌های آماده برای موقعیت‌های روزمره. این‌ها را نساز؛ حفظ کن."
      },
      {
       "p": "**درخواست**"
      },
      {
       "table": {
        "head": [
         "عبارت",
         "سطح ادب"
        ],
        "rows": [
         [
          "*Can you…?*",
          "عادی"
         ],
         [
          "*Could you…?*",
          "مؤدب"
         ],
         [
          "*Would you mind **-ing**…?*",
          "خیلی مؤدب"
         ]
        ]
       }
      },
      {
       "p": "**پیشنهاد و دعوت**"
      },
      {
       "quote": [
        "*Would you like some tea?* · *How about going to the park?* · *Why don't we start now?* · *Let's go.*"
       ]
      },
      {
       "p": "**پذیرفتن و رد کردن**"
      },
      {
       "quote": [
        "*Yes, please. · That would be great. · Thanks, I'd love to.*",
        "*No, thanks. · I'd love to, but I'm busy. · Sorry, I can't.*"
       ]
      },
      {
       "p": "**عذرخواهی و پاسخ**"
      },
      {
       "quote": [
        "*I'm sorry. · I'm really sorry about that. · Excuse me.*",
        "*That's OK. · No problem. · Don't worry about it.*"
       ]
      },
      {
       "p": "**تشکر و پاسخ**"
      },
      {
       "quote": [
        "*Thank you. · Thanks a lot. · I really appreciate it.*",
        "*You're welcome. · No problem. · Any time.*"
       ]
      },
      {
       "p": "**وقتی نمی‌فهمی**"
      },
      {
       "quote": [
        "*Sorry, I didn't catch that. · Could you say that again, please? · What does … mean? · How do you spell that?*"
       ]
      },
      {
       "p": "این آخری را جدی بگیر. **بلد بودنِ «نفهمیدم» مهم‌تر از بلد بودنِ خیلی چیزهای دیگر است**، چون به تو اجازه می‌دهد مکالمه را ادامه دهی به‌جای اینکه ساکت شوی."
      },
      {
       "h": {
        "fa": "*Excuse me* یا *Sorry*؟",
        "en": "*Excuse me* or *Sorry*?"
       },
       "lvl": 4
      },
      {
       "table": {
        "head": [
         "عبارت",
         "کِی"
        ],
        "rows": [
         [
          "*Excuse me*",
          "**قبل** از مزاحمت — برای جلب توجه یا رد شدن"
         ],
         [
          "*Sorry*",
          "**بعد** از اشتباه — وقتی کاری کرده‌ای"
         ]
        ]
       }
      }
     ]
    },
    {
     "block": "contrast",
     "subtitle": "*too* یا *very*؟",
     "content": [
      {
       "table": {
        "head": [
         "کلمه",
         "بار معنایی",
         "نمونه"
        ],
        "rows": [
         [
          "*very*",
          "خنثی — فقط شدت",
          "*She is **very** young.*"
         ],
         [
          "*too*",
          "منفی — مشکل‌ساز",
          "*She is **too** young to drive.*"
         ]
        ]
       }
      },
      {
       "p": "**تست:** آیا بعدش می‌توانی بگویی «پس نمی‌شود…»؟ اگر بله، *too*."
      },
      {
       "p": "و توجه کن *too* در انتهای جمله معنای کاملاً دیگری دارد: «هم»."
      },
      {
       "quote": [
        "*I'm tired **too**.* — من هم خسته‌ام"
       ]
      }
     ]
    },
    {
     "block": "pitfall",
     "content": [
      {
       "pitfalls": [
        {
         "id": "G-80",
         "wrong": "*This film is too good!*",
         "right": "*This film is **very** good!*",
         "why": "*too* بار منفی دارد",
         "source": "SRC.transfer",
         "contrast": "CT.oneToMany",
         "short": "*too* به معنای «خیلی» — *too good*"
        },
        {
         "id": "G-81",
         "wrong": "*It isn't enough warm.*",
         "right": "*It isn't **warm enough**.*",
         "why": "جای *enough* بعد از صفت است",
         "source": "SRC.transfer",
         "contrast": "CT.order",
         "short": "جای *enough* — *enough warm*"
        },
        {
         "id": "G-82",
         "wrong": "*Would you mind to help me?*",
         "right": "*Would you mind **helping** me?*",
         "why": "بعد از *mind* همیشه *-ing*",
         "source": "SRC.developmental",
         "short": "مصدر بعد از *mind* — *mind to help*"
        }
       ]
      },
      {
       "p": "`G-80` جالب است چون خطای معنایی است نه دستوری: جمله‌ات درست ساخته شده ولی معنایش عکس منظورت است. اگر بگویی *This film is too good*، شنونده منتظر است بشنود «…که باورش سخت است» یا «…که وقت ندارم ببینمش»."
      },
      {
       "p": "`G-82` بازگشتی به [[lesson:G.L24]] است: *mind* در فهرست فعل‌های *-ing*‑دار بود."
      }
     ]
    },
    {
     "block": "mnemonic",
     "content": [
      {
       "p": "**`too` قبل از صفت، `enough` بعد از صفت — ولی `enough` قبل از اسم.**"
      },
      {
       "p": "و برای معنا: **`very` توصیف است، `too` شکایت.**"
      }
     ]
    },
    {
     "block": "sound",
     "content": [
      {
       "p": "*too* و *to* هم‌آوا هستند، اما در جمله فرقشان از روی **تکیه** معلوم می‌شود: *too* تکیه می‌گیرد و *to* نمی‌گیرد."
      },
      {
       "quote": [
        "*It's **TOO** cold to go out.* — اولی برجسته، دومی محو"
       ]
      },
      {
       "p": "و در عبارت‌های کارکردی، **آهنگ صدا مهم‌تر از کلمه است**. جملهٔ *Could you help me?* با آهنگ صاف و بی‌حرکت، بی‌ادبانه به گوش می‌رسد، حتی با وجود *could*. ادب در انگلیسی نصفش کلمه است و نصفش آهنگ."
      }
     ]
    },
    {
     "block": "practice",
     "content": [
      {
       "band": {
        "id": "G.L29.X01",
        "type": "B.recognize",
        "title": {
         "fa": "*too* یا *enough*",
         "en": "Too or Enough?"
        },
        "items": [
         {
          "id": "G.L29.X01.01",
          "q": "This coffee is ___ hot. I can't drink it.",
          "a": [
           "too"
          ],
          "why": "بار منفی: نمی‌توانم بنوشم"
         },
         {
          "id": "G.L29.X01.02",
          "q": "He isn't old ___ to drive.",
          "a": [
           "enough"
          ],
          "why": "بعد از صفت old"
         },
         {
          "id": "G.L29.X01.03",
          "q": "There isn't ___ time to finish.",
          "a": [
           "enough"
          ],
          "why": "قبل از اسم time"
         },
         {
          "id": "G.L29.X01.04",
          "q": "The box is ___ heavy for me.",
          "a": [
           "too"
          ],
          "why": "too + صفت + for me"
         },
         {
          "id": "G.L29.X01.05",
          "q": "She speaks ___ quickly. I can't understand her.",
          "a": [
           "too"
          ],
          "why": "too + قید"
         },
         {
          "id": "G.L29.X01.06",
          "q": "Is the water warm ___?",
          "a": [
           "enough"
          ],
          "why": "بعد از صفت warm"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L29.X02",
        "type": "B.recognize",
        "title": {
         "fa": "*too* یا *very*",
         "en": "Too or Very?"
        },
        "items": [
         {
          "id": "G.L29.X02.01",
          "q": "This film is ___ interesting. I loved it.",
          "a": [
           "very"
          ],
          "why": "توصیف مثبت"
         },
         {
          "id": "G.L29.X02.02",
          "q": "This bag is ___ heavy. I can't carry it.",
          "a": [
           "too"
          ],
          "why": "مشکل‌ساز: نمی‌توانم حملش کنم"
         },
         {
          "id": "G.L29.X02.03",
          "q": "She is ___ kind. Everyone likes her.",
          "a": [
           "very"
          ],
          "why": "شدت، بدون مشکل"
         },
         {
          "id": "G.L29.X02.04",
          "q": "It's ___ late to call him now.",
          "a": [
           "too"
          ],
          "why": "مشکل‌ساز: نمی‌شود زنگ زد"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L29.X03",
        "type": "B.controlled",
        "title": {
         "fa": "کامل کن",
         "en": "Complete"
        },
        "items": [
         {
          "id": "G.L29.X03.01",
          "q": "It's too cold ___ (go) out.",
          "a": [
           "to go"
          ],
          "why": "too + صفت + to + فعل"
         },
         {
          "id": "G.L29.X03.02",
          "q": "I'm not tall enough ___ (reach) the shelf.",
          "a": [
           "to reach"
          ],
          "why": "enough + to + فعل"
         },
         {
          "id": "G.L29.X03.03",
          "q": "Would you mind ___ (open) the window?",
          "a": [
           "opening"
          ],
          "why": "mind ← -ing"
         },
         {
          "id": "G.L29.X03.04",
          "q": "How about ___ (go) to the cinema?",
          "a": [
           "going"
          ],
          "why": "How about ← -ing"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L29.X04",
        "type": "B.recognize",
        "title": {
         "fa": "چه می‌گویی؟",
         "en": "What Do You Say?"
        },
        "items": [
         {
          "id": "G.L29.X04.01",
          "q": "می‌خواهی از کنار کسی رد شوی.",
          "a": [
           "*Excuse me.*"
          ]
         },
         {
          "id": "G.L29.X04.02",
          "q": "لیوان کسی را انداختی.",
          "a": [
           "*I'm really sorry about that.*"
          ]
         },
         {
          "id": "G.L29.X04.03",
          "q": "حرف طرف را نفهمیدی.",
          "a": [
           "*Sorry, I didn't catch that. Could you say that again?*"
          ]
         },
         {
          "id": "G.L29.X04.04",
          "q": "کسی به تو کمک کرده و می‌خواهی تشکر کنی.",
          "a": [
           "*Thank you. I really appreciate it.*"
          ]
         },
         {
          "id": "G.L29.X04.05",
          "q": "کسی دعوتت کرده ولی نمی‌توانی بروی.",
          "a": [
           "*I'd love to, but I'm busy.*"
          ]
         }
        ],
        "keyWhyRaw": [
         "نمونه‌پاسخ — Excuse me قبل از مزاحمت",
         "Sorry بعد از اشتباه",
         "دو عبارت برای نفهمیدن و درخواست تکرار",
         "تشکر با تأکید",
         "رد مؤدبانه: اول علاقه، بعد دلیل"
        ]
       }
      },
      {
       "band": {
        "id": "G.L29.X05",
        "type": "B.backtrans",
        "title": {
         "fa": "ترجمهٔ معکوس",
         "en": "Back-translation"
        },
        "items": [
         {
          "id": "G.L29.X05.01",
          "q": "این فیلم خیلی خوب بود!",
          "pit": [
           "G-80"
          ],
          "a": [
           "*This film was very good!*"
          ],
          "why": "`G-80` تحسین ← very، نه too"
         },
         {
          "id": "G.L29.X05.02",
          "q": "هوا به‌اندازهٔ کافی گرم نیست.",
          "pit": [
           "G-81"
          ],
          "a": [
           "*It isn't warm enough.*"
          ],
          "why": "`G-81` enough بعد از صفت"
         },
         {
          "id": "G.L29.X05.03",
          "q": "می‌شود لطفاً کمکم کنید؟",
          "pit": [
           "G-82"
          ],
          "a": [
           "*Would you mind helping me?* یا *Could you help me, please?*"
          ],
          "why": "`G-82` بعد از mind ← -ing"
         },
         {
          "id": "G.L29.X05.04",
          "q": "این جعبه برای من خیلی سنگین است.",
          "a": [
           "*This box is too heavy for me.*"
          ],
          "why": "`G-80` too + صفت + for",
          "pit": [
           "G-80"
          ]
         },
         {
          "id": "G.L29.X05.05",
          "q": "وقت کافی نداریم.",
          "a": [
           "*We don't have enough time.*"
          ],
          "why": "`G-81` enough قبل از اسم",
          "pit": [
           "G-81"
          ]
         },
         {
          "id": "G.L29.X05.06",
          "q": "ببخشید، متوجه نشدم.",
          "a": [
           "*Sorry, I didn't catch that.*"
          ],
          "why": "عبارت آمادهٔ نفهمیدن"
         }
        ]
       }
      },
      {
       "band": {
        "id": "G.L29.X06",
        "type": "B.free",
        "title": {
         "fa": "آزاد",
         "en": "Free"
        },
        "intro": [
         {
          "p": "یک گفت‌وگوی کوتاه بنویس بین دو نفر که یکی دیگری را به جایی دعوت می‌کند. دوازده خط، با دست‌کم یک درخواست، یک عذرخواهی، یک تشکر و یک رد مؤدبانه."
         }
        ],
        "items": [],
        "sample": [
         "*— Hi! We're going to the cinema on Friday. Would you like to come?*",
         "*— That sounds great. What time?*",
         "*— At six. Could you meet us at the bus stop?*",
         "*— Sure, no problem.*",
         "*— Oh, sorry — I said Friday, but it's Saturday.*",
         "*— That's OK, don't worry about it.*",
         "*— Can you tell Sara too?*",
         "*— Sorry, I can't. I don't have her number.*",
         "*— No problem, I'll send it to you.*",
         "*— Thanks a lot. I really appreciate it.*",
         "*— You're welcome. See you on Saturday!*",
         "*— See you!*"
        ],
        "sampleWhy": [
         "دعوت ← Would you like to…?",
         "پذیرش دعوت",
         "درخواست ← Could you",
         "پذیرش کوتاه",
         "عذرخواهی بعد از اشتباه",
         "پاسخ به عذرخواهی",
         "درخواست دوم",
         "رد مؤدبانهٔ درخواست: عذرخواهی، بعد دلیل",
         "پیشنهاد کمک با will",
         "تشکر با تأکید",
         "پاسخ به تشکر",
         "پایان دوستانه"
        ],
        "sampleNote": "دوازده خط با هر چهار کارکرد خواسته‌شده"
       }
      }
     ]
    },
    {
     "block": "output",
     "content": [
      {
       "p": "**پانزده عبارت کارکردی را که بیشتر از همه لازمت می‌شود انتخاب کن و روی یک کارت بنویس.** برای هرکدام یک موقعیت واقعی بنویس که در آن به کارت می‌آید. این کارت را همراه داشته باش."
      }
     ]
    },
    {
     "block": "wordbank",
     "content": [
      {
       "words": [
        {
         "id": "V.too.excess",
         "en": "too",
         "fa": "زیادی",
         "pos": "adv",
         "theme": "TH.function",
         "note": "بار منفی"
        },
        {
         "ref": "V.enough",
         "note": "بعد از صفت، قبل از اسم"
        },
        {
         "id": "V.excuse-me",
         "en": "Excuse me",
         "fa": "ببخشید",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "قبل از مزاحمت"
        },
        {
         "id": "V.sorry",
         "en": "Sorry",
         "fa": "متأسفم",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "بعد از اشتباه"
        },
        {
         "id": "V.would-you-mind",
         "en": "Would you mind",
         "fa": "زحمتی نیست…؟",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "+ *-ing*"
        },
        {
         "id": "V.how-about",
         "en": "How about",
         "fa": "نظرت چیست…؟",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "+ *-ing*"
        },
        {
         "id": "V.why-don-t-we",
         "en": "Why don't we",
         "fa": "چرا … نکنیم؟",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "+ شکل ساده"
        },
        {
         "id": "V.i-d-love-to",
         "en": "I'd love to",
         "fa": "خیلی دوست دارم",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "پذیرش"
        },
        {
         "id": "V.no-problem",
         "en": "No problem",
         "fa": "مشکلی نیست",
         "pos": "phr",
         "theme": "TH.communication",
         "note": "پاسخ به تشکر یا عذرخواهی"
        },
        {
         "id": "V.appreciate",
         "en": "appreciate",
         "fa": "قدردانی کردن",
         "pos": "v",
         "theme": "TH.communication",
         "note": "*I appreciate it.*"
        },
        {
         "ref": "V.catch",
         "fa": "گرفتن، شنیدن",
         "note": "*I didn't catch that.*"
        },
        {
         "id": "V.spell",
         "en": "spell",
         "fa": "هجی کردن",
         "pos": "v",
         "theme": "TH.school",
         "note": "*How do you spell it?*"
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
         "Let's do a final role-play. Give me five short everyday situations, one at a time: asking for help, refusing an invitation, apologizing, asking someone to repeat, and thanking someone.",
         "Rules: describe the situation in one line, wait for my reply, then give a natural English version of what I could have said.",
         "Use only A2 level English.",
         "At the end, tell me in Persian which functional phrases I should practice more."
        ],
        "what": "پنج موقعیت روزمره می‌سازد — کمک‌خواستن، ردکردن دعوت، عذرخواهی، تکرار خواستن، تشکر — تا عبارت‌های آماده را در جای خودشان به کار ببری.",
        "give": "به هر موقعیت با یک یا دو جملهٔ کوتاه جواب بده، همان‌طور که در واقعیت می‌گویی.",
        "output": "پنج موقعیت، هر کدام با یک صورت طبیعی انگلیسی، و در پایان عبارت‌هایی که باید بیشتر تمرین کنی."
       }
      }
     ]
    },
    {
     "block": "selfcheck",
     "content": [
      {
       "ol": [
        "جای *too* و *enough* را درست بگذاری.",
        "تفاوت *too* و *very* را با دو جمله نشان دهی.",
        "پنج عبارت درخواست و پیشنهاد بگویی.",
        "تفاوت *Excuse me* و *Sorry* را توضیح دهی.",
        "سه راه بگویی که «نفهمیدم»."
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
   "id": "G05.REV",
   "title": {
    "fa": "مرور نهایی",
    "en": "Final Review"
   },
   "content": [
    {
     "p": "بیست‌ونه درس تمام شد. آخرین پله ساخته شد: حالا جمله‌هایت می‌توانند بند درون بند داشته باشند — شرط، دلیل، توصیف، و نقل یک سؤال."
    },
    {
     "p": "این مرور، همهٔ مسیر را یک بار دیگر از جلوی چشمت رد می‌کند. هر جا گیر کردی، کد دام می‌گوید به کدام درس برگردی."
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
        "وجهی",
        "*should*, *must*, *have to*, *might*"
       ],
       [
        "فعل بعد از فعل",
        "مصدر و *-ing*"
       ],
       [
        "جملهٔ پیرو",
        "شرطی نوع صفر و اول، حروف ربط وابسته‌ساز"
       ],
       [
        "بند موصولی و اسمی",
        "*who*, *which*, *that*، سؤال غیرمستقیم"
       ],
       [
        "مجهول و کارکرد",
        "مجهول، *too* و *enough*، عبارت‌های روزمره"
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
      "id": "G05.REV.X01",
      "type": "B.error",
      "title": {
       "fa": "خطاها را پیدا کن و درست کن",
       "en": "Find and Fix the Mistakes"
      },
      "items": [
       {
        "id": "G05.REV.X01.01",
        "q": "*I must to go now.*",
        "a": [
         "*I must go now.*"
        ],
        "why": "`G-62` to بعد از وجهی"
       },
       {
        "id": "G05.REV.X01.02",
        "q": "*You mustn't come if you are busy.* *(معنی: لازم نیست)*",
        "a": [
         "*You don't have to come if you are busy.*"
        ],
        "why": "`G-63` نبودِ الزام"
       },
       {
        "id": "G05.REV.X01.03",
        "q": "*I enjoy to read books.*",
        "a": [
         "*I enjoy reading books.*"
        ],
        "why": "`G-65` enjoy ← -ing"
       },
       {
        "id": "G05.REV.X01.04",
        "q": "*I'm good at swim.*",
        "a": [
         "*I'm good at swimming.*"
        ],
        "why": "`G-66` بعد از حرف اضافه"
       },
       {
        "id": "G05.REV.X01.05",
        "q": "*If it will rain, I will stay home.*",
        "a": [
         "*If it rains, I will stay home.*"
        ],
        "why": "`G-68` will در بند if"
       },
       {
        "id": "G05.REV.X01.06",
        "q": "*Although he was tired, but he worked.*",
        "a": [
         "*Although he was tired, he worked.*"
        ],
        "why": "`G-69` although و but"
       },
       {
        "id": "G05.REV.X01.07",
        "q": "*The man who I talked to him is my uncle.*",
        "a": [
         "*The man who I talked to is my uncle.*"
        ],
        "why": "`G-71` ضمیر تکراری"
       },
       {
        "id": "G05.REV.X01.08",
        "q": "*The book which I read it was good.*",
        "a": [
         "*The book which I read was good.*"
        ],
        "why": "`G-72` مفعول تکراری"
       },
       {
        "id": "G05.REV.X01.09",
        "q": "*I don't know where does he live.*",
        "a": [
         "*I don't know where he lives.*"
        ],
        "why": "`G-74` وارونگی در بند اسمی"
       },
       {
        "id": "G05.REV.X01.10",
        "q": "*This house built in 1900.*",
        "a": [
         "*This house was built in 1900.*"
        ],
        "why": "`G-78` فراموشی be"
       },
       {
        "id": "G05.REV.X01.11",
        "q": "*It isn't enough warm today.*",
        "a": [
         "*It isn't warm enough today.*"
        ],
        "why": "`G-81` جای enough"
       }
      ]
     }
    },
    {
     "band": {
      "id": "G05.REV.X02",
      "type": "B.controlled",
      "title": {
       "fa": "زمان و ساختار درست",
       "en": "The Right Tense and Form"
      },
      "items": [
       {
        "id": "G05.REV.X02.01",
        "q": "He decided ___ (study) medicine.",
        "a": [
         "to study"
        ],
        "why": "decide ← to"
       },
       {
        "id": "G05.REV.X02.02",
        "q": "If you ___ (study), you ___ (pass).",
        "a": [
         "study / will pass"
        ],
        "why": "شرطی نوع اول"
       },
       {
        "id": "G05.REV.X02.03",
        "q": "The woman ___ works here is my aunt.",
        "a": [
         "who"
        ],
        "why": "انسان ← who",
        "accept": [
         "that"
        ]
       },
       {
        "id": "G05.REV.X02.04",
        "q": "I don't know what time the class ___ (start).",
        "a": [
         "starts"
        ],
        "why": "بند اسمی ← ترتیب خبری"
       },
       {
        "id": "G05.REV.X02.05",
        "q": "This bridge ___ (build) in 1950.",
        "a": [
         "was built"
        ],
        "why": "مجهول گذشته"
       },
       {
        "id": "G05.REV.X02.06",
        "q": "Do you mind ___ (wait) a moment?",
        "a": [
         "waiting"
        ],
        "why": "mind ← -ing"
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
      "id": "G05.REV.X03",
      "type": "B.backtrans",
      "title": {
       "fa": "ترجمهٔ معکوس",
       "en": "Back-translation"
      },
      "items": [
       {
        "id": "G05.REV.X03.01",
        "q": "بهتر است به دکتر بروی.",
        "a": [
         "*You should go to the doctor.*"
        ],
        "why": "`G-62` توصیه ← *should*، و بعدش بدون *to*",
        "pit": [
         "G-62"
        ]
       },
       {
        "id": "G05.REV.X03.02",
        "q": "لازم نیست بیایی.",
        "a": [
         "*You don't have to come.*"
        ],
        "why": "`G-63` نبودِ الزام ← don't have to",
        "pit": [
         "G-63"
        ]
       },
       {
        "id": "G05.REV.X03.03",
        "q": "از کتاب خواندن لذت می‌برم.",
        "a": [
         "*I enjoy reading books.*"
        ],
        "why": "`G-65` enjoy ← -ing",
        "pit": [
         "G-65"
        ]
       },
       {
        "id": "G05.REV.X03.04",
        "q": "اگر باران بیاید، خانه می‌مانم.",
        "a": [
         "*If it rains, I will stay home.*"
        ],
        "why": "`G-68` شرطی نوع اول",
        "pit": [
         "G-68"
        ]
       },
       {
        "id": "G05.REV.X03.05",
        "q": "مردی که کنار ما زندگی می‌کند معلم است.",
        "a": [
         "*The man who lives next door is a teacher.*"
        ],
        "why": "`G-73` انسان ← *who*، نه *which*",
        "pit": [
         "G-73"
        ]
       },
       {
        "id": "G05.REV.X03.06",
        "q": "نمی‌دانم کجا زندگی می‌کند.",
        "a": [
         "*I don't know where he lives.*"
        ],
        "why": "`G-74` بند اسمی بدون وارونگی",
        "pit": [
         "G-74"
        ]
       },
       {
        "id": "G05.REV.X03.07",
        "q": "این خانه در سال 1900 ساخته شد.",
        "a": [
         "*This house was built in 1900.*"
        ],
        "why": "`G-77` مجهول گذشته",
        "pit": [
         "G-77"
        ]
       },
       {
        "id": "G05.REV.X03.08",
        "q": "این جعبه برای من خیلی سنگین است.",
        "a": [
         "*This box is too heavy for me.*"
        ],
        "why": "`G-80` too + صفت + for",
        "pit": [
         "G-80"
        ]
       }
      ]
     }
    },
    {
     "band": {
      "id": "G05.REV.X04",
      "type": "B.free",
      "title": {
       "fa": "تولید آزاد",
       "en": "Free Production"
      },
      "intro": [
       {
        "p": "یک متن سی‌جمله‌ای دربارهٔ خودت بنویس با این چهار بخش:"
       },
       {
        "p": "**گذشته** — کجا بزرگ شدی، چه اتفاق مهمی افتاد. با گذشتهٔ ساده و گذشتهٔ استمراری.\n**تا اینجا** — چه تجربه‌هایی داشته‌ای، چقدر است که کارهایی را انجام می‌دهی. با حال کامل.\n**حالا** — زندگی روزمره‌ات، عادت‌ها، آنچه همین روزها در جریان است. با حال ساده و حال استمراری.\n**آینده** — برنامه‌ها، شرط‌ها، امیدها. با *will*, *going to* و شرطی نوع اول."
       },
       {
        "p": "در متن باید دست‌کم باشد: سه بند موصولی، دو بند اسمی، دو جملهٔ همپایه، دو جملهٔ پیرو، سه فعل وجهی متفاوت، و یک جملهٔ مجهول."
       },
       {
        "p": "این متن، نمونه‌کار پایانی توست. نگهش دار."
       }
      ],
      "items": [],
      "sample": [
       "**گذشته:** *I grew up in a small town near Mashhad. When I was eight, we moved to the city. It was raining on the day we arrived.*",
       "**تا اینجا:** *I have lived here for seven years. I have made many friends. I have never gone back to my old town.*",
       "**حالا:** *I usually get up at six and go to school by bus. I am studying for my English exam this week. I have a sister who is ten. She is watching TV right now.*",
       "**آینده:** *Next year I am going to start high school. I think I will study computer science. If I work hard, I will get a good result.*"
      ],
      "sampleWhy": [
       "گذشتهٔ ساده برای اتفاق، گذشتهٔ استمراری برای صحنه",
       "حال کامل با for و never",
       "حال ساده برای عادت، استمراری برای همین هفته، و یک بند موصولی",
       "going to برای برنامه، will برای پیش‌بینی، و شرطی نوع اول"
      ],
      "sampleNote": "نمای فشرده‌ای از یک متن سی‌جمله‌ای"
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
       "Give me a 20-question quiz, one question at a time, on: modal verbs, infinitive vs -ing, conditionals type 0 and 1, subordinating conjunctions, relative clauses, noun clauses and indirect questions, the passive, too and enough.",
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
   "id": "G05.BACK",
   "title": {
    "fa": "نگاه به عقب",
    "en": "Looking Back at the Map"
   },
   "content": [
    {
     "p": "در [[file:G01]] یک نقشه به تو دادیم و گفتیم قرار است چه چیزی بسازی. آن نقشه سه بخش کلیدی داشت: **نردبان زبان** ([[sec:G01.S05]])، **نه نوع کلمه و پنج نقش دستوری** ([[sec:G01.S06]])، و **انواع جمله** ([[sec:G01.S07]]). آن موقع این‌ها فهرست‌هایی بودند از چیزهایی که هنوز نداشتی. حالا وقتش رسیده که برگردی و ببینی هرکدام کجا ساخته شد."
    },
    {
     "p": "این بخش مرور درس نیست و چیزی برای حفظ‌کردن ندارد. یک **گزارش** است: قرار بود چه بیاموزی، و چه فراگرفتی. ارزشش در این است که تصویر پراکندهٔ بیست‌ونه درس را دوباره به یک شکل واحد برگرداند — همان کاری که در ابتدای مسیر برایش قول داده بودیم. اگر جایی در جدول‌ها دیدی که چیزی «ناتمام» علامت خورده، نگران نباش؛ آن‌ها عمداً برای B1 کنار گذاشته شده‌اند و در بخش بعد به آن‌ها می‌رسیم."
    },
    {
     "h": {
      "fa": "نردبان زبان ([[sec:G01.S05]])",
      "en": "The Ladder"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "لایه",
       "کجا ساخته شد",
       "وضعیت"
      ],
      "rows": [
       [
        "**Word** واژه",
        "[[lessons:G.L01-G.L05]], صورت‌های فعل در 12، 15، 16، 21",
        "کامل برای این سطح"
       ],
       [
        "**Phrase** گروه",
        "گروه اسمی در 2، 3، 4، 11, گروه فعلی در 12، 14، 24, گروه حرف‌اضافه‌ای در 9",
        "کامل"
       ],
       [
        "**Clause** بند",
        "بند مستقل در 5 تا 8, بند وابسته در 17، 25, موصولی در 26, اسمی در 27",
        "کامل در دامنهٔ A2"
       ],
       [
        "**Sentence** جمله",
        "ساده در 5, همپایه در 20, پیرو در 25",
        "کامل"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "نه نوع کلمه ([[sec:G01.S06]])",
      "en": "The Nine Parts of Speech"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "نوع",
       "کجا آموختی",
       "چه چیزی کامل شد"
      ],
      "rows": [
       [
        "Noun اسم",
        "2، 10، 11",
        "مفرد و جمع، شمردنی و ناشمردنی، اسم‌های بی‌قاعده"
       ],
       [
        "Verb فعل",
        "1، 5، 12، 14 تا 18، 21 تا 24، 28",
        "*be*، حال، گذشته، آینده، حال کامل، وجهی، مجهول، مصدر و *-ing*"
       ],
       [
        "Adjective صفت",
        "4، 19",
        "جایگاه، ترتیب `OSASCOMP`، مقایسه‌ای و عالی"
       ],
       [
        "Adverb قید",
        "13، 19",
        "حالت، تکرار، جایگاه میانی، مقایسه"
       ],
       [
        "Pronoun ضمیر",
        "3، 26",
        "چهار ستون ضمیر، موصولی"
       ],
       [
        "Determiner تعیین‌کننده",
        "2، 3، 11، 19",
        "*a/an/the*، اشاره، کمیت‌سنج‌ها"
       ],
       [
        "Preposition حرف اضافه",
        "9، 24",
        "مکان و زمان، حرف اضافهٔ ثابت فعل، *-ing* بعد از آن"
       ],
       [
        "Conjunction حرف ربط",
        "17، 20، 25",
        "همپایه‌ساز و وابسته‌ساز، با قاعدهٔ ویرگول"
       ],
       [
        "Interjection صوت",
        "29",
        "در زبان کارکردی"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "پنج نقش دستوری ([[sec:G01.S06]])",
      "en": "The Five Roles"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "نقش",
       "کجا",
       "آنچه یاد گرفتی"
      ],
      "rows": [
       [
        "Subject فاعل",
        "1، 5، 8، 11",
        "اجباری‌بودن، فاعل بی‌معنا (*it*, *there*)، حذفش فقط در امری"
       ],
       [
        "Verb فعل",
        "همهٔ درس‌های فعل",
        "یک صندلی، یک فعل اصلی؛ کمکی‌ها کنارش"
       ],
       [
        "Object مفعول",
        "5، 27",
        "ترتیب `SVO`؛ و اینکه یک **بند** هم می‌تواند مفعول باشد"
       ],
       [
        "Complement مسند",
        "1، 4",
        "بعد از *be* و فعل‌های حسی، صفت می‌آید نه قید"
       ],
       [
        "Modifier وابسته",
        "4، 13، 19، 26",
        "از یک صفت تا یک بند کامل"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "انواع جمله ([[sec:G01.S07]])",
      "en": "Types of Sentence"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "بر اساس کارکرد",
       "کجا",
       "",
       "بر اساس ساختار",
       "کجا"
      ],
      "rows": [
       [
        "Declarative خبری",
        "1، 5",
        "",
        "Simple ساده",
        "5"
       ],
       [
        "Interrogative پرسشی",
        "6، 7، 27",
        "",
        "Compound همپایه",
        "20"
       ],
       [
        "Imperative امری",
        "8",
        "",
        "Complex پیرو",
        "25، 26، 27"
       ],
       [
        "Exclamative تعجبی",
        "8",
        "",
        "",
        ""
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "و چه چیزی پیش روی توست",
      "en": "What Lies Ahead"
     },
     "lvl": 3
    },
    {
     "p": "نقشهٔ [[file:G01]] تمام شد، اما زبان تمام نشده. این‌ها چیزهایی هستند که عمداً کنار گذاشتیم:"
    },
    {
     "ul": [
      "**زمان‌های کامل استمراری** — *have been doing*, *had been doing*",
      "**گذشتهٔ کامل** — *had done*، برای «قبل‌تر از گذشته»",
      "**شرطی نوع دوم و سوم** — برای موقعیت‌های خیالی و پشیمانی",
      "**نقل قول غیرمستقیم** — *He said that he was tired*",
      "**افعال وجهی در گذشته** — *should have done*, *must have been*",
      "**مجهول در همهٔ زمان‌ها** و ساختارهای شخصی",
      "**افعال عبارتی — phrasal verbs** — *give up, look after, put off*",
      "**هم‌آیندها — collocations** — اینکه کدام کلمه‌ها با هم می‌آیند"
     ]
    },
    {
     "p": "هیچ‌کدام از این‌ها ساختار تازه‌ای از صفر نیستند. همه‌شان لایه‌ای روی چیزی هستند که همین حالا داری."
    }
   ]
  },
  {
   "type": "prose",
   "id": "G05.NEXT",
   "title": {
    "fa": "از اینجا به بعد",
    "en": "Where to Go from Here"
   },
   "content": [
    {
     "p": "یک چیز را صریح بگوییم، چون تعیین‌کننده است: **روش یادگیری از این نقطه به بعد عوض می‌شود.**"
    },
    {
     "p": "تا اینجا مشکل تو **ندانستن قاعده** بود، و جزوه دقیقاً همان را حل می‌کرد. سی دقیقه خواندن، چیزی به تو می‌داد که کشف تصادفی‌اش صد ساعت طول می‌کشید. اما از سطح B1 به بعد، قاعده دیگر گلوگاه نیست. مشکل، **کمبود تماس با زبان** است — و هیچ جزوه‌ای این را حل نمی‌کند."
    },
    {
     "p": "برگرد به تصویر مخزن در [[sec:G01.S01]]. تا اینجا نقشهٔ لوله‌کشی را ساختیم. حالا باید مخزن را پر کنی."
    },
    {
     "h": {
      "fa": "چه باید بکنی",
      "en": "What to Do Next"
     },
     "lvl": 3
    },
    {
     "p": "**درون‌داد گسترده، هر روز.** بیست تا سی دقیقه در روز، متن یا صوتی که حدود نود درصدش را می‌فهمی. نه صد درصد — آن‌وقت چیزی یاد نمی‌گیری. نه پنجاه درصد — آن‌وقت فقط خسته می‌شوی. کتاب‌های سطح‌بندی‌شده، پادکست زبان‌آموز، ویدئوی کوتاه با زیرنویس انگلیسی."
    },
    {
     "p": "**تولید منظم.** هفته‌ای دو متن کوتاه بنویس و از یک دستیار هوش مصنوعی بخواه فقط خطاهای الگودار را بگیرد، نه همه‌چیز را. همان الگوی `AI-2` که در این مجموعه تمرین کردی."
    },
    {
     "p": "**واژگان به‌جای گرامر.** در B1، بیشترین بازده از یادگیری واژه و **هم‌آیند — collocation** می‌آید. نه فقط *decision*، بلکه *make a decision*. نه فقط *mistake*، بلکه *make a mistake*."
    },
    {
     "p": "**نمایهٔ دام‌های خودت.** جدول بعدی را نگه دار. آن دو یا سه کدی که مدام تکرار شده‌اند، الگوی خطای شخصی توست و در B1 هم با تو خواهند آمد، مگر آنکه هدفمند رویشان کار کنی."
    },
    {
     "h": {
      "fa": "آنچه از این مجموعه با تو می‌ماند",
      "en": "What Stays with You"
     },
     "lvl": 3
    },
    {
     "p": "**عینک تقابلی.** حالا می‌دانی که خطاهایت تصادفی نیستند و چهار نوع دارند. این عادت ذهنی — پرسیدن «این تفاوت از کدام نوع است؟» — در هر سطحی به کارت می‌آید."
    },
    {
     "p": "**نردبان.** هر ساختار تازه‌ای که ببینی، جایی روی این نردبان دارد. وقتی در B1 با گذشتهٔ کامل روبه‌رو شوی، می‌دانی که یک لایه روی فعل است، نه چیزی از سیارهٔ دیگر."
    },
    {
     "p": "**این نکته که قاعده‌ها لایه دارند.** ده بار در این مجموعه با نشان 📈 برگشتیم و قاعده‌ای را کامل کردیم. تفاوت کسی که در B1 گیر می‌کند با کسی که رد می‌شود، اغلب همین است: یکی فکر می‌کند قاعده را «بلد است»، دیگری می‌داند که هر قاعده‌ای لایهٔ بعدی دارد."
    }
   ]
  },
  {
   "type": "prose",
   "id": "G05.VFM",
   "title": {
    "fa": "نقشهٔ پنج صورت فعل",
    "en": "The Five Verb Forms Map"
   },
   "content": [
    {
     "p": "در [[sec:G01.S17]] با سه صورتِ آشنای فعل شروع کردیم — *go – went – gone* — و گفتیم دو صورت دیگر هم هست. حالا هر پنج صورت را در درس‌هایشان ساخته‌ای. این نقشه همه را یک‌جا نشان می‌دهد: هر صورت، و همهٔ جاهایی که می‌نشیند."
    },
    {
     "derived": "verbForms",
     "mode": "five"
    },
    {
     "p": "به ستون آخر نگاه کن: بیشتر زمان‌ها و ساختارهای انگلیسی از ترکیب یک کلمهٔ کمکی با یکی از همین پنج صورت ساخته می‌شوند — *do* + صورت ساده، *be* + صورت *-ing*, *have* + صورت سوم، *be* + صورت سوم برای مجهول. اگر بدانی هر کلمهٔ کمکی کدام صورت را می‌خواهد، نیمی از گرامر انگلیسی را در دست داری."
    }
   ]
  },
  {
   "type": "appendix",
   "id": "G05.APX.A",
   "title": {
    "fa": "ضمیمهٔ الف: افعال بی‌قاعده",
    "en": "Appendix A: Irregular Verbs"
   },
   "content": [
    {
     "p": "شصت‌وسه فعل پرکاربرد، با هر سه صورت. ستون سوم همان است که در حال کامل ([[lesson:G.L21]]) و مجهول ([[lesson:G.L28]]) به کار می‌بری."
    },
    {
     "h": {
      "fa": "هر سه صورت یکسان",
      "en": "All Three Forms the Same"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "1",
       "2",
       "3",
       "معنی"
      ],
      "rows": [
       [
        "cut",
        "cut",
        "cut",
        "بریدن"
       ],
       [
        "put",
        "put",
        "put",
        "گذاشتن"
       ],
       [
        "let",
        "let",
        "let",
        "اجازه دادن"
       ],
       [
        "hit",
        "hit",
        "hit",
        "زدن"
       ],
       [
        "cost",
        "cost",
        "cost",
        "هزینه داشتن"
       ],
       [
        "set",
        "set",
        "set",
        "تنظیم کردن"
       ],
       [
        "read",
        "read",
        "read",
        "خواندن (تلفظ 2 و 3 متفاوت)"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "دو صورت آخر یکسان",
      "en": "Last Two Forms the Same"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "1",
       "2",
       "3",
       "معنی"
      ],
      "rows": [
       [
        "buy",
        "bought",
        "bought",
        "خریدن"
       ],
       [
        "bring",
        "brought",
        "brought",
        "آوردن"
       ],
       [
        "think",
        "thought",
        "thought",
        "فکر کردن"
       ],
       [
        "catch",
        "caught",
        "caught",
        "گرفتن"
       ],
       [
        "teach",
        "taught",
        "taught",
        "یاد دادن"
       ],
       [
        "find",
        "found",
        "found",
        "پیدا کردن"
       ],
       [
        "have",
        "had",
        "had",
        "داشتن"
       ],
       [
        "hear",
        "heard",
        "heard",
        "شنیدن"
       ],
       [
        "hold",
        "held",
        "held",
        "نگه داشتن"
       ],
       [
        "keep",
        "kept",
        "kept",
        "نگه داشتن"
       ],
       [
        "leave",
        "left",
        "left",
        "ترک کردن"
       ],
       [
        "lose",
        "lost",
        "lost",
        "گم کردن، باختن"
       ],
       [
        "make",
        "made",
        "made",
        "ساختن"
       ],
       [
        "meet",
        "met",
        "met",
        "ملاقات کردن"
       ],
       [
        "pay",
        "paid",
        "paid",
        "پرداختن"
       ],
       [
        "say",
        "said",
        "said",
        "گفتن"
       ],
       [
        "sell",
        "sold",
        "sold",
        "فروختن"
       ],
       [
        "send",
        "sent",
        "sent",
        "فرستادن"
       ],
       [
        "sleep",
        "slept",
        "slept",
        "خوابیدن"
       ],
       [
        "spend",
        "spent",
        "spent",
        "خرج کردن"
       ],
       [
        "stand",
        "stood",
        "stood",
        "ایستادن"
       ],
       [
        "tell",
        "told",
        "told",
        "گفتن به"
       ],
       [
        "understand",
        "understood",
        "understood",
        "فهمیدن"
       ],
       [
        "win",
        "won",
        "won",
        "بردن"
       ],
       [
        "build",
        "built",
        "built",
        "ساختن"
       ],
       [
        "feel",
        "felt",
        "felt",
        "حس کردن"
       ]
      ]
     }
    },
    {
     "h": {
      "fa": "هر سه صورت متفاوت",
      "en": "All Three Forms Different"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "1",
       "2",
       "3",
       "معنی"
      ],
      "rows": [
       [
        "be",
        "was / were",
        "been",
        "بودن"
       ],
       [
        "begin",
        "began",
        "begun",
        "شروع کردن"
       ],
       [
        "break",
        "broke",
        "broken",
        "شکستن"
       ],
       [
        "choose",
        "chose",
        "chosen",
        "انتخاب کردن"
       ],
       [
        "do",
        "did",
        "done",
        "انجام دادن"
       ],
       [
        "drink",
        "drank",
        "drunk",
        "نوشیدن"
       ],
       [
        "drive",
        "drove",
        "driven",
        "رانندگی کردن"
       ],
       [
        "eat",
        "ate",
        "eaten",
        "خوردن"
       ],
       [
        "fall",
        "fell",
        "fallen",
        "افتادن"
       ],
       [
        "fly",
        "flew",
        "flown",
        "پرواز کردن"
       ],
       [
        "forget",
        "forgot",
        "forgotten",
        "فراموش کردن"
       ],
       [
        "get",
        "got",
        "gotten",
        "گرفتن، شدن"
       ],
       [
        "give",
        "gave",
        "given",
        "دادن"
       ],
       [
        "go",
        "went",
        "gone",
        "رفتن"
       ],
       [
        "grow",
        "grew",
        "grown",
        "رشد کردن"
       ],
       [
        "know",
        "knew",
        "known",
        "دانستن"
       ],
       [
        "ride",
        "rode",
        "ridden",
        "سوار شدن"
       ],
       [
        "ring",
        "rang",
        "rung",
        "زنگ زدن"
       ],
       [
        "see",
        "saw",
        "seen",
        "دیدن"
       ],
       [
        "show",
        "showed",
        "shown",
        "نشان دادن"
       ],
       [
        "sing",
        "sang",
        "sung",
        "آواز خواندن"
       ],
       [
        "speak",
        "spoke",
        "spoken",
        "صحبت کردن"
       ],
       [
        "steal",
        "stole",
        "stolen",
        "دزدیدن"
       ],
       [
        "swim",
        "swam",
        "swum",
        "شنا کردن"
       ],
       [
        "take",
        "took",
        "taken",
        "گرفتن، بردن"
       ],
       [
        "throw",
        "threw",
        "thrown",
        "پرتاب کردن"
       ],
       [
        "wear",
        "wore",
        "worn",
        "پوشیدن"
       ],
       [
        "write",
        "wrote",
        "written",
        "نوشتن"
       ]
      ]
     }
    },
    {
     "p": "*get* در انگلیسی آمریکایی صورت سوم جداگانه دارد: *gotten*. صورت بریتانیایی *got* است."
    },
    {
     "h": {
      "fa": "صورت اول و سوم یکسان",
      "en": "First and Third Forms the Same"
     },
     "lvl": 3
    },
    {
     "table": {
      "head": [
       "1",
       "2",
       "3",
       "معنی"
      ],
      "rows": [
       [
        "come",
        "came",
        "come",
        "آمدن"
       ],
       [
        "run",
        "ran",
        "run",
        "دویدن"
       ]
      ]
     }
    }
   ]
  },
  {
   "type": "appendix",
   "id": "G05.APX.B",
   "title": {
    "fa": "ضمیمهٔ ب: نمایهٔ تجمعی دام‌ها",
    "en": "Appendix B: Cumulative Pitfall Index"
   },
   "content": [
    {
     "p": "هر دام این مجموعه، این بار نه بر اساس درس، که بر اساس **نوع تفاوت** ([[sec:G01.S04]]). این گروه‌بندی چیزی را نشان می‌دهد که فهرست درس‌به‌درس پنهان می‌کند: خطاهای تو چند الگوی محدود دارند، نه ده‌ها الگوی مستقل. و هر گروه راهبرد خودش را دارد."
    },
    {
     "derived": "pitfallAppendix"
    }
   ],
   "derived": true
  },
  {
   "type": "appendix",
   "id": "G05.APX.C",
   "derived": true,
   "title": {
    "fa": "ضمیمهٔ پ: واژگان موضوعی",
    "en": "Appendix C: Thematic Vocabulary"
   },
   "content": [
    {
     "p": "همهٔ واژه‌های بخش 📒 درس‌ها، این بار نه به ترتیب درس، که بر اساس **موضوع**. برای مرور یک موضوع — مثلاً پیش از نوشتن دربارهٔ خانه یا مدرسه — همین‌جا را نگاه کن. ستون آخر می‌گوید هر واژه در کدام درس‌ها آمده."
    },
    {
     "derived": "vocabThemes"
    }
   ]
  },
  {
   "type": "appendix",
   "id": "G05.APX.D",
   "derived": true,
   "title": {
    "fa": "ضمیمهٔ ت: کتابخانهٔ پرامپت",
    "en": "Appendix D: Prompt Library"
   },
   "content": [
    {
     "p": "همهٔ پرامپت‌های درس‌ها، بر اساس الگو. وقتی می‌خواهی موضوعی را دوباره با دستیار تمرین کنی، لازم نیست درسش را پیدا کنی: پرامپت را از اینجا کپی کن. یادت باشد که اول [[sec:G01.S13]] — پرامپت مادر — را فرستاده باشی."
    },
    {
     "derived": "promptLibrary"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G05.IDX",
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
     "scope": "G05"
    }
   ]
  },
  {
   "type": "prose",
   "id": "G05.TRK",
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
     "scope": "G05"
    },
    {
     "p": "**تمام شد.** بیست‌ونه درس در چهار جزوهٔ آموزشی، و یک زبان که حالا می‌توانی در آن زندگی کنی — نه به‌کاملی، ولی به‌اندازه‌ای که بتوانی از همین‌جا به بعدش را خودت پیش ببری."
    },
    {
     "p": "موفق باشی."
    }
   ]
  }
 ],
 "meta": {
  "id": "G05",
  "kind": "handbook",
  "series": "G",
  "version": "2.0.1",
  "intro": []
 }
});
