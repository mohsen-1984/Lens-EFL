/* registry.js — فهرست مرکزی مجموعه.
 * سه نوع رکورد دارد:
 *   bible       — کتاب مقدس پروژه (Series Bible): تنها مرجع مشترک هر دو سری
 *   conventions — قواعد اختصاصی هر سری
 *   catalog     — سری ← جزوه ← درس؛ عنوان، سطح و برچسب‌های هر درس فقط اینجا تعریف می‌شود
 * build.html فایل‌ها را به همین ترتیب بار می‌کند.
 */
window.EFL = window.EFL || {};
EFL.files = EFL.files || {};
EFL.registry = {
 "release": "1.1.0",
 "version": "2.7.3",
 "updated": "2026-12-07",
 "bible": [
  {
   "id": "C00",
   "kind": "core",
   "path": "C00-core.js",
   "out": "C00-core.md",
   "title": {
    "fa": "قواعد بالادستی مجموعه",
    "en": "Series Core Rules"
   }
  },
  {
   "id": "C00S",
   "kind": "schema",
   "path": "C00-schema.js",
   "out": "C00-schema.md",
   "title": {
    "fa": "طرح‌واره داده",
    "en": "Data Schema"
   }
  },
  {
   "id": "C00A",
   "kind": "assets",
   "path": "C00-assets.js",
   "out": "C00-assets.md",
   "title": {
    "fa": "نشان‌ها و تصویرها",
    "en": "Marks & Images"
   }
  }
 ],
 "conventions": [
  {
   "id": "G00",
   "series": "G",
   "kind": "conventions",
   "path": "G00-conventions.js",
   "out": "G00-conventions.md"
  },
  {
   "id": "P00",
   "series": "P",
   "kind": "conventions",
   "path": "P00-conventions.js",
   "out": "P00-conventions.md"
  }
 ],
 "catalog": [
  {
   "series": "G",
   "title": {
    "fa": "سری گرامر",
    "en": "Grammar Series"
   },
   "handbooks": [
    {
     "id": "G01",
     "n": 1,
     "kind": "foundations",
     "title": {
      "fa": "مبانی و نقشهٔ راه",
      "en": "Foundations & Learning Path"
     },
     "level": "—",
     "lucide": "map",
     "base": "G01-foundations",
     "out": "G01-foundations.md",
     "paths": [
      "G01-foundations.js"
     ],
     "lessons": [],
     "pair": "P01"
    },
    {
     "id": "G02",
     "n": 2,
     "kind": "lessons",
     "title": {
      "fa": "موتور جمله",
      "en": "The Sentence Engine"
     },
     "level": "A1",
     "lucide": "cog",
     "base": "G02-sentence-engine",
     "out": "G02-sentence-engine.md",
     "paths": [
      "G02-sentence-engine.js"
     ],
     "lessons": [
      {
       "id": "G.L01",
       "n": 1,
       "title": {
        "fa": "فعل «بودن»",
        "en": "The Verb *be*"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "subject",
        "complement"
       ],
       "topics": [
        {
         "id": "TP.be",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "من پونزده سالمه.",
        "en": "I'm fifteen."
       },
       "contrast": "فارسی آن را به پسوندی سبک تبدیل می‌کند («سرده»)؛ انگلیسی کلمهٔ کامل می‌خواهد"
      },
      {
       "id": "G.L02",
       "n": 2,
       "title": {
        "fa": "اسم، جمع و حرف تعریف",
        "en": "Nouns, Plurals & Articles"
       },
       "rung": "phrase",
       "pos": [
        "noun",
        "determiner"
       ],
       "roles": [],
       "topics": [
        {
         "id": "TP.nouns",
         "stage": "intro"
        },
        {
         "id": "TP.articles",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "او معلمه.",
        "en": "He is a teacher."
       },
       "contrast": "فارسی کلمه‌ای برای *the* ندارد و بعد از عدد جمع نمی‌بندد"
      },
      {
       "id": "G.L03",
       "n": 3,
       "title": {
        "fa": "ضمیر، مالکیت و اشاره",
        "en": "Pronouns & Possessives"
       },
       "rung": "phrase",
       "pos": [
        "pronoun",
        "determiner"
       ],
       "roles": [
        "subject",
        "object"
       ],
       "topics": [
        {
         "id": "TP.pronouns",
         "stage": "intro"
        },
        {
         "id": "TP.possession",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "این ماشین مال خواهرمه.",
        "en": "This car is my sister's."
       },
       "contrast": "یک «او» برای *he* و *she*؛ صاحب بعد از چیز می‌آید"
      },
      {
       "id": "G.L04",
       "n": 4,
       "title": {
        "fa": "صفت",
        "en": "Adjectives"
       },
       "rung": "phrase",
       "pos": [
        "adjective"
       ],
       "roles": [
        "modifier",
        "complement"
       ],
       "topics": [
        {
         "id": "TP.adjectives",
         "stage": "intro"
        },
        {
         "id": "TP.possession",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "ما یه خونهٔ بزرگ قدیمی داریم.",
        "en": "We have a big old house."
       },
       "contrast": "فارسی صفت را بعد از اسم می‌آورد"
      },
      {
       "id": "G.L05",
       "n": 5,
       "title": {
        "fa": "حال ساده و ترتیب SVO",
        "en": "Present Simple & Word Order"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "subject",
        "verb",
        "object"
       ],
       "topics": [
        {
         "id": "TP.present",
         "stage": "intro"
        },
        {
         "id": "TP.verbforms",
         "stage": "intro"
        },
        {
         "id": "TP.pronouns",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "او تو یه بیمارستان کار می‌کنه.",
        "en": "She works in a hospital."
       },
       "contrast": "فارسی SOV است و «را» دارد"
      },
      {
       "id": "G.L06",
       "n": 6,
       "title": {
        "fa": "منفی و سؤال بله/خیر",
        "en": "Negation & Yes/No Questions"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "subject",
        "verb"
       ],
       "topics": [
        {
         "id": "TP.questions",
         "stage": "intro"
        },
        {
         "id": "TP.be",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "اونا فوتبال بازی نمی‌کنن.",
        "en": "They don't play football."
       },
       "contrast": "فارسی با پیشوند و آهنگ صدا منفی و سؤال می‌سازد"
      },
      {
       "id": "G.L07",
       "n": 7,
       "title": {
        "fa": "سؤال‌های اطلاعاتی",
        "en": "Wh- Questions"
       },
       "rung": "clause",
       "pos": [
        "pronoun",
        "adverb"
       ],
       "roles": [
        "subject",
        "verb"
       ],
       "topics": [
        {
         "id": "TP.questions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "کجا زندگی می‌کنی؟",
        "en": "Where do you live?"
       },
       "contrast": "فارسی جای فاعل و فعل را عوض نمی‌کند"
      }
     ],
     "ladder": {
      "focus": "واژه و گروه",
      "builds": "جملهٔ ساده: خبری، منفی، پرسشی"
     },
     "pair": "P02"
    },
    {
     "id": "G03",
     "n": 3,
     "kind": "lessons",
     "title": {
      "fa": "جهان اطراف و اکنون",
      "en": "The World Around You"
     },
     "level": "A1 تا A1+",
     "lucide": "globe",
     "base": "G03-world-around",
     "out": "G03-world-around.md",
     "paths": [
      "G03-world-around.js"
     ],
     "lessons": [
      {
       "id": "G.L08",
       "n": 8,
       "title": {
        "fa": "جملهٔ امری و انواع جمله",
        "en": "Imperatives & Sentence Types"
       },
       "rung": "sentence",
       "pos": [
        "verb",
        "interjection"
       ],
       "roles": [
        "verb",
        "object"
       ],
       "topics": [
        {
         "id": "TP.verbforms",
         "stage": "extend"
        },
        {
         "id": "TP.pronouns",
         "stage": "extend"
        },
        {
         "id": "TP.functions",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "لطفاً در رو ببند.",
        "en": "Please close the door."
       },
       "contrast": "فارسی امری را صرف می‌کند؛ انگلیسی ادب را با کلمه می‌سازد"
      },
      {
       "id": "G.L09",
       "n": 9,
       "title": {
        "fa": "حروف اضافهٔ مکان و زمان",
        "en": "Prepositions of Place & Time"
       },
       "rung": "phrase",
       "pos": [
        "preposition"
       ],
       "roles": [
        "modifier"
       ],
       "topics": [
        {
         "id": "TP.prepositions",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "کلاس دوشنبه ساعت هشته.",
        "en": "The class is on Monday at eight."
       },
       "contrast": "یک «تو» برای چند حرف اضافه؛ زمان در فارسی اغلب بی‌حرف اضافه است"
      },
      {
       "id": "G.L10",
       "n": 10,
       "title": {
        "fa": "عدد، پول، اندازه و ساعت",
        "en": "Numbers, Money & Time"
       },
       "rung": "phrase",
       "pos": [
        "determiner",
        "noun"
       ],
       "roles": [
        "modifier"
       ],
       "topics": [
        {
         "id": "TP.quantity",
         "stage": "intro"
        },
        {
         "id": "TP.nouns",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "این کتاب ده دلاره.",
        "en": "This book is ten dollars."
       },
       "contrast": "جمع بعد از عدد و واحد"
      },
      {
       "id": "G.L11",
       "n": 11,
       "title": {
        "fa": "وجود، شمارش و مقدار",
        "en": "There is / There are, Countability & Quantity"
       },
       "rung": "clause",
       "pos": [
        "noun",
        "determiner"
       ],
       "roles": [
        "subject"
       ],
       "topics": [
        {
         "id": "TP.quantity",
         "stage": "extend"
        },
        {
         "id": "TP.nouns",
         "stage": "extend"
        },
        {
         "id": "TP.articles",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "تو اتاقم یه میز هست.",
        "en": "There is a desk in my room."
       },
       "contrast": "فارسی برای «هست» فاعلِ بی‌معنا نمی‌گذارد"
      },
      {
       "id": "G.L12",
       "n": 12,
       "title": {
        "fa": "حال استمراری در برابر حال ساده",
        "en": "Present Continuous vs Present Simple"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.present",
         "stage": "extend"
        },
        {
         "id": "TP.verbforms",
         "stage": "extend"
        },
        {
         "id": "TP.be",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "الان دارم درس می‌خونم.",
        "en": "I'm studying now."
       },
       "contrast": "«می‌خوانم» فارسی هم عادت است هم «الان»"
      },
      {
       "id": "G.L13",
       "n": 13,
       "title": {
        "fa": "قید",
        "en": "Adverbs of Manner & Frequency"
       },
       "rung": "phrase",
       "pos": [
        "adverb"
       ],
       "roles": [
        "modifier"
       ],
       "topics": [
        {
         "id": "TP.adverbs",
         "stage": "intro"
        },
        {
         "id": "TP.adjectives",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "اون همیشه دیر می‌کنه.",
        "en": "She is always late."
       },
       "contrast": "یک «خوب» برای *good* و *well*"
      },
      {
       "id": "G.L14",
       "n": 14,
       "title": {
        "fa": "توانایی، اجازه و درخواست",
        "en": "can & can't"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.modals",
         "stage": "intro"
        },
        {
         "id": "TP.questions",
         "stage": "extend"
        },
        {
         "id": "TP.functions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "می‌تونم از تلفنت استفاده کنم؟",
        "en": "Can I use your phone?"
       },
       "contrast": "فارسی «توانستن» را صرف می‌کند؛ *can* صرف نمی‌شود"
      }
     ],
     "ladder": {
      "focus": "گروه",
      "builds": "جملهٔ ساده با گروه‌های غنی‌تر: مکان، زمان، مقدار، حالت"
     },
     "pair": "P03"
    },
    {
     "id": "G04",
     "n": 4,
     "kind": "lessons",
     "title": {
      "fa": "زمان و روایت",
      "en": "Time and Story"
     },
     "level": "A2",
     "lucide": "clock",
     "base": "G04-time-and-story",
     "out": "G04-time-and-story.md",
     "paths": [
      "G04-time-and-story.js"
     ],
     "lessons": [
      {
       "id": "G.L15",
       "n": 15,
       "title": {
        "fa": "گذشتهٔ ساده: was/were و -ed",
        "en": "Past Simple: *be* and Regular Verbs"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.past",
         "stage": "intro"
        },
        {
         "id": "TP.verbforms",
         "stage": "extend"
        },
        {
         "id": "TP.be",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "دیشب خسته بودم.",
        "en": "I was tired last night."
       },
       "contrast": "گذشته در انگلیسی برای همهٔ فاعل‌ها یکسان است"
      },
      {
       "id": "G.L16",
       "n": 16,
       "title": {
        "fa": "افعال بی‌قاعده و did",
        "en": "Irregular Verbs & *did*"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.past",
         "stage": "extend"
        },
        {
         "id": "TP.questions",
         "stage": "extend"
        },
        {
         "id": "TP.verbforms",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "دیروز رفتم سینما.",
        "en": "I went to the cinema yesterday."
       },
       "contrast": "بعد از *did* فعل به صورت ساده برمی‌گردد"
      },
      {
       "id": "G.L17",
       "n": 17,
       "title": {
        "fa": "گذشتهٔ استمراری",
        "en": "Past Continuous with *when* and *while*"
       },
       "rung": "clause",
       "pos": [
        "verb",
        "conjunction"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.past",
         "stage": "extend"
        },
        {
         "id": "TP.clauses",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "داشتم غذا می‌پختم که اومد.",
        "en": "I was cooking when he came."
       },
       "contrast": "«داشتم می‌…» همسان است؛ *when*, *while* و ویرگول نه"
      },
      {
       "id": "G.L18",
       "n": 18,
       "title": {
        "fa": "آینده: will و be going to",
        "en": "The Future: *will* vs *be going to*"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.future",
         "stage": "intro"
        }
       ],
       "check": {
        "fa": "فردا می‌رم مشهد.",
        "en": "I'm going to Mashhad tomorrow."
       },
       "contrast": "فارسی برای آینده از حال استفاده می‌کند"
      },
      {
       "id": "G.L19",
       "n": 19,
       "title": {
        "fa": "مقایسه‌ای و عالی",
        "en": "Comparatives & Superlatives"
       },
       "rung": "phrase",
       "pos": [
        "adjective",
        "adverb"
       ],
       "roles": [
        "modifier",
        "complement"
       ],
       "topics": [
        {
         "id": "TP.adjectives",
         "stage": "extend"
        },
        {
         "id": "TP.articles",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "این کتاب از اون یکی جالب‌تره.",
        "en": "This book is more interesting than that one."
       },
       "contrast": "«از» فارسی ← *than*، نه *from*"
      },
      {
       "id": "G.L20",
       "n": 20,
       "title": {
        "fa": "جملهٔ همپایه و FANBOYS",
        "en": "Compound Sentences & FANBOYS"
       },
       "rung": "sentence",
       "pos": [
        "conjunction"
       ],
       "roles": [],
       "topics": [
        {
         "id": "TP.clauses",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "خسته بودم، پس زود خوابیدم.",
        "en": "I was tired, so I went to bed early."
       },
       "contrast": "فارسی حرف ربط را جفت می‌کند"
      },
      {
       "id": "G.L21",
       "n": 21,
       "title": {
        "fa": "حال کامل",
        "en": "The Present Perfect"
       },
       "rung": "clause",
       "pos": [
        "verb",
        "adverb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.perfect",
         "stage": "intro"
        },
        {
         "id": "TP.verbforms",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "تا حالا سوشی خوردی؟",
        "en": "Have you ever eaten sushi?"
       },
       "contrast": "فارسی محاوره برای تجربه هم گذشتهٔ ساده می‌گوید"
      },
      {
       "id": "G.L22",
       "n": 22,
       "title": {
        "fa": "حال کامل در برابر گذشتهٔ ساده",
        "en": "Present Perfect vs Past Simple"
       },
       "rung": "clause",
       "pos": [
        "verb",
        "preposition"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.perfect",
         "stage": "extend"
        },
        {
         "id": "TP.prepositions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "پنج ساله اینجا زندگی می‌کنم.",
        "en": "I have lived here for five years."
       },
       "contrast": "فارسی مدت ادامه‌دار را با حال می‌گوید"
      }
     ],
     "ladder": {
      "focus": "بند",
      "builds": "جملهٔ همپایه: دو بند مستقل کنار هم"
     },
     "pair": "P04"
    },
    {
     "id": "G05",
     "n": 5,
     "kind": "lessons",
     "title": {
      "fa": "جمله‌های بلندتر",
      "en": "Longer Sentences"
     },
     "level": "A2 تا A2+",
     "lucide": "layers",
     "base": "G05-longer-sentences",
     "out": "G05-longer-sentences.md",
     "paths": [
      "G05-longer-sentences.js"
     ],
     "lessons": [
      {
       "id": "G.L23",
       "n": 23,
       "title": {
        "fa": "افعال وجهی",
        "en": "Modal Verbs: *should*, *must*, *have to*, *might*"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "verb"
       ],
       "topics": [
        {
         "id": "TP.modals",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "لازم نیست بیای.",
        "en": "You don't have to come."
       },
       "contrast": "یک «باید» فارسی، سه فعل انگلیسی"
      },
      {
       "id": "G.L24",
       "n": 24,
       "title": {
        "fa": "مصدر در برابر -ing",
        "en": "Infinitive vs *-ing*"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "object"
       ],
       "topics": [
        {
         "id": "TP.verbforms",
         "stage": "extend"
        },
        {
         "id": "TP.prepositions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "از کتاب خوندن لذت می‌برم.",
        "en": "I enjoy reading books."
       },
       "contrast": "فارسی همیشه التزامی می‌آورد؛ انگلیسی به فعل اول بستگی دارد"
      },
      {
       "id": "G.L25",
       "n": 25,
       "title": {
        "fa": "جملهٔ پیرو و شرطی",
        "en": "Complex Sentences & Conditionals"
       },
       "rung": "sentence",
       "pos": [
        "conjunction"
       ],
       "roles": [],
       "topics": [
        {
         "id": "TP.clauses",
         "stage": "extend"
        },
        {
         "id": "TP.future",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "اگه بارون بیاد، خونه می‌مونم.",
        "en": "If it rains, I'll stay home."
       },
       "contrast": "فارسی حرف ربط را جفت می‌کند؛ در شرطی کمک می‌کند"
      },
      {
       "id": "G.L26",
       "n": 26,
       "title": {
        "fa": "بند موصولی",
        "en": "Relative Clauses"
       },
       "rung": "sentence",
       "pos": [
        "pronoun"
       ],
       "roles": [
        "modifier"
       ],
       "topics": [
        {
         "id": "TP.clauses",
         "stage": "extend"
        },
        {
         "id": "TP.pronouns",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "مردی که باهاش حرف زدم معلمه.",
        "en": "The man I talked to is a teacher."
       },
       "contrast": "فارسی بعد از «که» ضمیر را تکرار می‌کند"
      },
      {
       "id": "G.L27",
       "n": 27,
       "title": {
        "fa": "بند اسمی",
        "en": "Noun Clauses"
       },
       "rung": "sentence",
       "pos": [
        "conjunction"
       ],
       "roles": [
        "object"
       ],
       "topics": [
        {
         "id": "TP.clauses",
         "stage": "extend"
        },
        {
         "id": "TP.questions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "نمی‌دونم کجا زندگی می‌کنه.",
        "en": "I don't know where he lives."
       },
       "contrast": "همسان؛ فقط وارونگی سؤال را نیاور"
      },
      {
       "id": "G.L28",
       "n": 28,
       "title": {
        "fa": "مجهول",
        "en": "The Passive"
       },
       "rung": "clause",
       "pos": [
        "verb"
       ],
       "roles": [
        "subject",
        "object"
       ],
       "topics": [
        {
         "id": "TP.passive",
         "stage": "intro"
        },
        {
         "id": "TP.verbforms",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "این خونه سال 1900 ساخته شد.",
        "en": "This house was built in 1900."
       },
       "contrast": "فارسی بیشتر از سوم‌شخص جمع استفاده می‌کند («ساختند»)"
      },
      {
       "id": "G.L29",
       "n": 29,
       "title": {
        "fa": "too / enough و زبان کارکردی",
        "en": "*too* / *enough* & Functional Language"
       },
       "rung": "sentence",
       "pos": [
        "adverb",
        "determiner"
       ],
       "roles": [],
       "topics": [
        {
         "id": "TP.adverbs",
         "stage": "extend"
        },
        {
         "id": "TP.functions",
         "stage": "extend"
        }
       ],
       "check": {
        "fa": "این جعبه برام زیادی سنگینه.",
        "en": "This box is too heavy for me."
       },
       "contrast": "«خیلی» فارسی دو کار می‌کند؛ عبارت‌های ادب ترجمه‌پذیر نیستند"
      }
     ],
     "ladder": {
      "focus": "بند و جمله",
      "builds": "جملهٔ پیرو: بند وابسته درون جمله"
     },
     "pair": "P05"
    }
   ]
  },
  {
   "series": "P",
   "title": {
    "fa": "سری تلفظ",
    "en": "Pronunciation Series"
   },
   "handbooks": [
    {
     "id": "P01",
     "n": 1,
     "kind": "foundations",
     "title": {
      "fa": "مبانی صدا و نقشهٔ راه",
      "en": "Sound Foundations & Learning Path"
     },
     "level": "A1",
     "lucide": "map",
     "pair": "G01",
     "base": "P01-foundations",
     "out": "P01-foundations.md",
     "paths": [
      "P01-foundations.js"
     ],
     "lessons": []
    },
    {
     "id": "P02",
     "n": 2,
     "kind": "lessons",
     "title": {
      "fa": "صداهای انگلیسی",
      "en": "The Sounds of English"
     },
     "level": "A1",
     "lucide": "audio-lines",
     "pair": "G02",
     "base": "P02-sounds",
     "out": "P02-sounds.md",
     "paths": [
      "P02-sounds.js"
     ],
     "lessons": [
      {
       "id": "P.L01",
       "n": 1,
       "title": {
        "fa": "صدا و هجا",
        "en": "Sound & Syllable"
       },
       "rung": "syllable",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L02",
       "n": 2,
       "title": {
        "fa": "دو همخوان در آغاز",
        "en": "Initial Clusters"
       },
       "rung": "syllable",
       "pitfalls": [
        "P-01"
       ],
       "codes": []
      },
      {
       "id": "P.L03",
       "n": 3,
       "title": {
        "fa": "پایان کلمه و *-s*",
        "en": "Final Consonants & *-s*"
       },
       "rung": "syllable",
       "pitfalls": [
        "P-02",
        "P-07"
       ],
       "codes": []
      },
      {
       "id": "P.L04",
       "n": 4,
       "title": {
        "fa": "W و V",
        "en": "W & V: Two Directions"
       },
       "rung": "sound",
       "pitfalls": [
        "P-04"
       ],
       "codes": []
      },
      {
       "id": "P.L05",
       "n": 5,
       "title": {
        "fa": "دو صدای TH",
        "en": "The Two TH Sounds"
       },
       "rung": "sound",
       "pitfalls": [
        "P-03"
       ],
       "codes": []
      },
      {
       "id": "P.L06",
       "n": 6,
       "title": {
        "fa": "کوتاه و بلند",
        "en": "Short & Long Vowels"
       },
       "rung": "sound",
       "pitfalls": [
        "P-05"
       ],
       "codes": []
      },
      {
       "id": "P.L07",
       "n": 7,
       "title": {
        "fa": "واکه‌های *cat*, *bet*, *cup*",
        "en": "Three Vowels Persian Merges"
       },
       "rung": "sound",
       "pitfalls": [
        "P-06"
       ],
       "codes": [
        "RED"
       ]
      },
      {
       "id": "P.L08",
       "n": 8,
       "title": {
        "fa": "واکه‌های مرکب",
        "en": "Gliding Vowels"
       },
       "rung": "sound",
       "pitfalls": [
        "P-09"
       ],
       "codes": []
      },
      {
       "id": "P.L09",
       "n": 9,
       "title": {
        "fa": "R و L آمریکایی",
        "en": "The American R & L"
       },
       "rung": "sound",
       "pitfalls": [
        "P-08",
        "P-10"
       ],
       "codes": []
      }
     ],
     "status": "ready"
    },
    {
     "id": "P03",
     "n": 3,
     "kind": "lessons",
     "title": {
      "fa": "کلمه: املا، هجا و تکیه",
      "en": "The Word: Spelling, Syllable & Stress"
     },
     "level": "A1–A2",
     "lucide": "spell-check",
     "pair": "G03",
     "base": "P03-word",
     "out": "P03-word.md",
     "paths": [
      "P03-word.js"
     ],
     "lessons": [
      {
       "id": "P.L10",
       "n": 10,
       "title": {
        "fa": "وقتی حرف و صدا نمی‌خوانند",
        "en": "When Letters Lie"
       },
       "rung": "word",
       "pitfalls": [
        "P-07"
       ],
       "codes": [
        "SYN",
        "YOD",
        "DIS"
       ]
      },
      {
       "id": "P.L11",
       "n": 11,
       "title": {
        "fa": "تکیه چیست",
        "en": "What Stress Is"
       },
       "rung": "word",
       "pitfalls": [
        "P-15"
       ],
       "codes": []
      },
      {
       "id": "P.L12",
       "n": 12,
       "title": {
        "fa": "تکیهٔ کلمه‌های دوهجایی",
        "en": "Two-Syllable Words"
       },
       "rung": "word",
       "pitfalls": [
        "P-15"
       ],
       "codes": []
      },
      {
       "id": "P.L13",
       "n": 13,
       "title": {
        "fa": "کاهش واکه",
        "en": "Vowel Reduction"
       },
       "rung": "word",
       "pitfalls": [
        "P-11"
       ],
       "codes": [
        "RED"
       ]
      },
      {
       "id": "P.L14",
       "n": 14,
       "title": {
        "fa": "پسوند و جای تکیه",
        "en": "Suffixes & Stress"
       },
       "rung": "word",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L15",
       "n": 15,
       "title": {
        "fa": "کلمهٔ مرکب، نام، سرواژه",
        "en": "Compounds, Names, Acronyms"
       },
       "rung": "word",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L16",
       "n": 16,
       "title": {
        "fa": "اعداد",
        "en": "Numbers"
       },
       "rung": "word",
       "pitfalls": [],
       "codes": [
        "FLP"
       ]
      }
     ],
     "status": "ready"
    },
    {
     "id": "P04",
     "n": 4,
     "kind": "lessons",
     "title": {
      "fa": "جمله: ریتم و آهنگ",
      "en": "The Sentence: Rhythm & Intonation"
     },
     "level": "A2",
     "lucide": "audio-waveform",
     "pair": "G04",
     "base": "P04-sentence",
     "out": "P04-sentence.md",
     "paths": [
      "P04-sentence.js"
     ],
     "lessons": [
      {
       "id": "P.L17",
       "n": 17,
       "title": {
        "fa": "کلمهٔ معنادار و دستوری",
        "en": "Content vs Function Words"
       },
       "rung": "sentence",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L18",
       "n": 18,
       "title": {
        "fa": "صورت ضعیف",
        "en": "Weak Forms"
       },
       "rung": "sentence",
       "pitfalls": [
        "P-11"
       ],
       "codes": [
        "WKF",
        "RED"
       ]
      },
      {
       "id": "P.L19",
       "n": 19,
       "title": {
        "fa": "منفی تکیه می‌گیرد",
        "en": "The Negative Takes the Stress"
       },
       "rung": "sentence",
       "pitfalls": [],
       "codes": [
        "WKF"
       ]
      },
      {
       "id": "P.L20",
       "n": 20,
       "title": {
        "fa": "ریتم",
        "en": "Rhythm"
       },
       "rung": "sentence",
       "pitfalls": [
        "P-12"
       ],
       "codes": []
      },
      {
       "id": "P.L21",
       "n": 21,
       "title": {
        "fa": "گروه آهنگ و نشانه‌گذاری",
        "en": "Thought Groups"
       },
       "rung": "group",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L22",
       "n": 22,
       "title": {
        "fa": "آهنگ جمله",
        "en": "Intonation"
       },
       "rung": "group",
       "pitfalls": [],
       "codes": []
      },
      {
       "id": "P.L23",
       "n": 23,
       "title": {
        "fa": "تکیهٔ تقابلی",
        "en": "Contrastive Stress"
       },
       "rung": "sentence",
       "pitfalls": [],
       "codes": []
      }
     ],
     "status": "ready"
    },
    {
     "id": "P05",
     "n": 5,
     "kind": "lessons",
     "title": {
      "fa": "گفتار پیوسته و راه پیش رو",
      "en": "Connected Speech & the Road Ahead"
     },
     "level": "A2+ → B1",
     "lucide": "messages-square",
     "pair": "G05",
     "base": "P05-connected-speech",
     "out": "P05-connected-speech.md",
     "paths": [
      "P05-connected-speech.js"
     ],
     "lessons": [
      {
       "id": "P.L24",
       "n": 24,
       "title": {
        "fa": "اتصال",
        "en": "Linking"
       },
       "rung": "connected",
       "pitfalls": [],
       "codes": [
        "LNK"
       ]
      },
      {
       "id": "P.L25",
       "n": 25,
       "title": {
        "fa": "رفتارهای T و همخوان هجایی",
        "en": "The T's & Syllabic Consonants"
       },
       "rung": "connected",
       "pitfalls": [
        "P-13"
       ],
       "codes": [
        "FLP",
        "UNR",
        "GLT",
        "SYL"
       ]
      },
      {
       "id": "P.L26",
       "n": 26,
       "title": {
        "fa": "همگون‌شدن و ادغام",
        "en": "Assimilation & Coalescence"
       },
       "rung": "connected",
       "pitfalls": [],
       "codes": [
        "ASM",
        "COA"
       ]
      },
      {
       "id": "P.L27",
       "n": 27,
       "title": {
        "fa": "کوتاه‌شدگی‌ها",
        "en": "Reductions"
       },
       "rung": "connected",
       "pitfalls": [],
       "codes": [
        "ING",
        "AUX"
       ]
      },
      {
       "id": "P.L28",
       "n": 28,
       "title": {
        "fa": "همه با هم",
        "en": "Putting It Together"
       },
       "rung": "connected",
       "pitfalls": [
        "P-14"
       ],
       "codes": []
      },
      {
       "id": "P.L29",
       "n": 29,
       "title": {
        "fa": "جمع‌بندی و راه پیش رو",
        "en": "Review & the Road Ahead"
       },
       "rung": "connected",
       "pitfalls": [],
       "codes": []
      }
     ],
     "status": "ready"
    }
   ]
  }
 ],
 "baseline": {
  "path": "ids-baseline.js"
 },
 "references": [
  {
   "id": "CMU",
   "kind": "reference",
   "path": "cmudict-subset.js",
   "title": {
    "fa": "زیرمجموعهٔ CMUdict",
    "en": "CMUdict Subset"
   },
   "source": "https://github.com/cmusphinx/cmudict",
   "license": "BSD-2-Clause-style (Carnegie Mellon University)"
  }
 ]
};
