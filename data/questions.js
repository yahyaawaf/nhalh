/* المعلمة الذكية | Smart Teacher — ملف بيانات (مولَّد). إعداد المحتوى التدريبي: المدربة نهلة العوفي */
window.ST = window.ST || {};
// بنك الأسئلة الأساسي: عدّلي هذا الملف أو استبدليه بملف مُصدَّر لنشر التعديلات للجميع.
ST.questionsBase = [
 {
  "id": "arabic-01",
  "subject": "arabic",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأداة",
  "q": "ما أداة الاستثناء في «حضر الضيوف إلا ضيفًا»؟",
  "options": [
   "حضر",
   "إلا",
   "ضيفًا"
  ],
  "answer": 1,
  "explain": "الأداة هي إلا."
 },
 {
  "id": "arabic-02",
  "subject": "arabic",
  "type": "mcq",
  "diff": "easy",
  "concept": "المستثنى منه",
  "q": "أي كلمة هي المستثنى منه؟",
  "options": [
   "الضيوف",
   "إلا",
   "ضيفًا"
  ],
  "answer": 0,
  "explain": "الضيوف هم المجموعة التي شملها الحكم."
 },
 {
  "id": "arabic-03",
  "subject": "arabic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأداة",
  "q": "أي جملة تحتوي أسلوب استثناء؟",
  "options": [
   "قرأ خالد كتابًا",
   "وصلت الحافلة",
   "نجح الطلاب إلا طالبًا"
  ],
  "answer": 2,
  "explain": "تتضمن الجملة الأخيرة أداة الاستثناء إلا."
 },
 {
  "id": "arabic-04",
  "subject": "arabic",
  "type": "mcq",
  "diff": "medium",
  "concept": "المستثنى",
  "q": "المستثنى في «أكلت الفواكه إلا التفاحَ» هو:",
  "options": [
   "التفاح",
   "الفواكه",
   "أكلت"
  ],
  "answer": 0,
  "explain": "التفاح خرج من حكم الأكل في الجملة."
 },
 {
  "id": "arabic-05",
  "subject": "arabic",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأداة",
  "q": "أي أداة من الأدوات الآتية تُستعمل في الاستثناء؟",
  "options": [
   "إلا",
   "ثم",
   "أو"
  ],
  "answer": 0,
  "explain": "إلا من أشهر أدوات الاستثناء، أما «ثم» و«أو» فحرفا عطف."
 },
 {
  "id": "arabic-06",
  "subject": "arabic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأداة",
  "q": "أي أداة من الأدوات الآتية تُعد من أدوات الاستثناء أيضًا؟",
  "options": [
   "سوى",
   "منذ",
   "عن"
  ],
  "answer": 0,
  "explain": "من أدوات الاستثناء: إلا، غير، سوى، عدا، خلا، حاشا."
 },
 {
  "id": "arabic-07",
  "subject": "arabic",
  "type": "fill",
  "diff": "easy",
  "concept": "الأداة",
  "q": "حضر المعلمون ____ معلمًا واحدًا.",
  "accept": [
   "إلا"
  ],
  "explain": "الأداة المناسبة لإخراج المعلم من حكم الحضور هنا هي «إلا»."
 },
 {
  "id": "arabic-08",
  "subject": "arabic",
  "type": "tf",
  "diff": "easy",
  "concept": "المستثنى منه",
  "q": "المستثنى هو ما يُخرَج من حكم المستثنى منه.",
  "answer": true,
  "explain": "المستثنى يخرج من الحكم الذي شمل المستثنى منه."
 },
 {
  "id": "arabic-09",
  "subject": "arabic",
  "type": "tf",
  "diff": "medium",
  "concept": "المستثنى",
  "q": "في جملة «قرأتُ الكتبَ إلا كتابًا» يشمل حكم القراءة الكتابَ المستثنى.",
  "answer": false,
  "explain": "الكتاب المستثنى خرج من حكم القراءة، فلم يُقرأ."
 },
 {
  "id": "arabic-10",
  "subject": "arabic",
  "type": "match",
  "diff": "medium",
  "concept": "المستثنى منه",
  "q": "صِلي كل جزء في جملة «حضر الضيوف إلا ضيفًا» بدوره:",
  "pairs": [
   [
    "المستثنى منه",
    "الضيوف"
   ],
   [
    "الأداة",
    "إلا"
   ],
   [
    "المستثنى",
    "ضيفًا"
   ],
   [
    "الفعل",
    "حضر"
   ]
  ],
  "explain": "المستثنى منه: الضيوف. الأداة: إلا. المستثنى: ضيفًا. الفعل: حضر."
 },
 {
  "id": "arabic-11",
  "subject": "arabic",
  "type": "order",
  "diff": "medium",
  "concept": "المستثنى منه",
  "q": "رتّبي خطوات تحليل جملة الاستثناء:",
  "items": [
   "أقرأ الجملة كاملة",
   "أبحث عن أداة الاستثناء",
   "أحدد المستثنى منه",
   "أحدد المستثنى"
  ],
  "explain": "نبدأ بالقراءة ثم الأداة ثم المجموعة المشمولة بالحكم ثم المُخرَج منها."
 },
 {
  "id": "arabic-12",
  "subject": "arabic",
  "type": "apply",
  "diff": "medium",
  "concept": "المستثنى منه",
  "q": "أي جملة تُخرج طالبة واحدة من حكم الحضور؟",
  "options": [
   "حضرت الطالبات إلا طالبةً",
   "حضرت الطالبات ثم طالبةً",
   "حضرت الطالبات أو طالبةً"
  ],
  "answer": 0,
  "explain": "«إلا» تخرج الطالبة من حكم الحضور، أما «ثم» و«أو» فحرفا عطف."
 },
 {
  "id": "arabic-13",
  "subject": "arabic",
  "type": "hots",
  "diff": "hard",
  "concept": "المستثنى",
  "q": "ماذا يحدث لمعنى «حضر الضيوف إلا ضيفًا» إذا حذفنا أداة الاستثناء؟",
  "options": [
   "يضيع إخراج الضيف من الحكم فيختل المعنى",
   "لا يتغير المعنى أبدًا",
   "تصبح الجملة سؤالًا"
  ],
  "answer": 0,
  "explain": "الأداة هي التي تبيّن أن الضيف مُخرَج من الحكم؛ بحذفها يختل المعنى."
 },
 {
  "id": "arabic-14",
  "subject": "arabic",
  "type": "hots",
  "diff": "hard",
  "concept": "المستثنى منه",
  "q": "أي عبارة تفسّر الفرق بين «حضر الضيوف» و«حضر الضيوف إلا ضيفًا»؟",
  "options": [
   "الثانية تبيّن أن فردًا واحدًا لم يشمله الحضور",
   "الأولى تحتوي أداة استثناء",
   "لا فرق بينهما"
  ],
  "answer": 0,
  "explain": "الاستثناء يحدد المُخرَج من الحكم، أما الجملة الأولى فتعمّ الجميع."
 },
 {
  "id": "arabic-15",
  "subject": "arabic",
  "type": "mcq",
  "diff": "hard",
  "concept": "المستثنى",
  "q": "حركة المستثنى بعد «إلا» في الكلام التام المثبت غالبًا هي:",
  "options": [
   "النصب",
   "الجر",
   "الجزم"
  ],
  "answer": 0,
  "explain": "يُنصب المستثنى بعد «إلا» في الكلام التام المثبت، كما في: كتابًا، طالبةً."
 },
 {
  "id": "english-01",
  "subject": "english",
  "type": "mcq",
  "diff": "easy",
  "concept": "Wake up",
  "q": "Which activity usually happens in the morning?",
  "options": [
   "Sleep at night",
   "Wake up",
   "Do homework at midnight"
  ],
  "answer": 1,
  "explain": "Wake up is a typical morning activity."
 },
 {
  "id": "english-02",
  "subject": "english",
  "type": "mcq",
  "diff": "easy",
  "concept": "Go to school",
  "q": "I ___ breakfast every day.",
  "options": [
   "have",
   "has",
   "having"
  ],
  "answer": 0,
  "explain": "Use have with I."
 },
 {
  "id": "english-03",
  "subject": "english",
  "type": "mcq",
  "diff": "medium",
  "concept": "Go to school",
  "q": "Choose the correct sentence.",
  "options": [
   "He go home",
   "He going home",
   "He goes home"
  ],
  "answer": 2,
  "explain": "He goes home is present simple."
 },
 {
  "id": "english-04",
  "subject": "english",
  "type": "mcq",
  "diff": "medium",
  "concept": "Do homework",
  "q": "What does 'homework' mean?",
  "options": [
   "واجب منزلي",
   "وقت الإفطار",
   "حقيبة"
  ],
  "answer": 0,
  "explain": "Homework means واجب منزلي."
 },
 {
  "id": "english-05",
  "subject": "english",
  "type": "mcq",
  "diff": "easy",
  "concept": "Go to school",
  "q": "She ___ up at six o'clock.",
  "options": [
   "wake",
   "wakes",
   "waking"
  ],
  "answer": 1,
  "explain": "With she we add -s: wakes."
 },
 {
  "id": "english-06",
  "subject": "english",
  "type": "mcq",
  "diff": "easy",
  "concept": "Wake up",
  "q": "Which routine usually comes first in the day?",
  "options": [
   "Go to bed",
   "Wake up",
   "Do homework"
  ],
  "answer": 1,
  "explain": "We wake up first, then we start the day."
 },
 {
  "id": "english-07",
  "subject": "english",
  "type": "mcq",
  "diff": "medium",
  "concept": "Go to school",
  "q": "They ___ their homework after school.",
  "options": [
   "do",
   "does",
   "doing"
  ],
  "answer": 0,
  "explain": "With they use do."
 },
 {
  "id": "english-08",
  "subject": "english",
  "type": "tf",
  "diff": "easy",
  "concept": "Go to school",
  "q": "The sentence “He has breakfast at seven” is correct.",
  "answer": true,
  "explain": "With he we use has."
 },
 {
  "id": "english-09",
  "subject": "english",
  "type": "tf",
  "diff": "medium",
  "concept": "Go to school",
  "q": "We add -s or -es to the verb after I and you.",
  "answer": false,
  "explain": "We add -s or -es after he, she and it, not after I and you."
 },
 {
  "id": "english-10",
  "subject": "english",
  "type": "fill",
  "diff": "easy",
  "concept": "Go to school",
  "q": "Complete: I ____ to school at eight o'clock.",
  "accept": [
   "go"
  ],
  "explain": "With I we use go."
 },
 {
  "id": "english-11",
  "subject": "english",
  "type": "match",
  "diff": "medium",
  "concept": "Do homework",
  "q": "Match each English word with its Arabic meaning:",
  "pairs": [
   [
    "breakfast",
    "الإفطار"
   ],
   [
    "wake up",
    "يستيقظ"
   ],
   [
    "go to bed",
    "يذهب إلى النوم"
   ],
   [
    "homework",
    "الواجب المنزلي"
   ]
  ],
  "explain": "These are common words in a daily routine."
 },
 {
  "id": "english-12",
  "subject": "english",
  "type": "order",
  "diff": "medium",
  "concept": "Wake up",
  "q": "Put the daily routine in order:",
  "items": [
   "Wake up",
   "Have breakfast",
   "Go to school",
   "Do homework",
   "Go to bed"
  ],
  "explain": "A natural order: wake up, breakfast, school, homework, bed."
 },
 {
  "id": "english-13",
  "subject": "english",
  "type": "image",
  "diff": "easy",
  "concept": "Wake up",
  "q": "Which picture goes with “Good morning”?",
  "options": [
   {
    "g": "sun",
    "t": "Sun"
   },
   {
    "g": "moon",
    "t": "Moon"
   },
   {
    "g": "star",
    "t": "Star"
   }
  ],
  "answer": 0,
  "explain": "We say good morning when the sun is up."
 },
 {
  "id": "english-14",
  "subject": "english",
  "type": "apply",
  "diff": "medium",
  "concept": "Go to school",
  "q": "Choose the correct question: ___ do you wake up?",
  "options": [
   "What time",
   "What color",
   "How many"
  ],
  "answer": 0,
  "explain": "We ask What time to ask about the time."
 },
 {
  "id": "english-15",
  "subject": "english",
  "type": "hots",
  "diff": "hard",
  "concept": "Go to school",
  "q": "Sara writes: “I goes to school at eight.” What is the mistake?",
  "options": [
   "goes should be go",
   "school should be schools",
   "at should be on"
  ],
  "answer": 0,
  "explain": "After I we use the base verb: I go."
 },
 {
  "id": "math-01",
  "subject": "math",
  "type": "mcq",
  "diff": "easy",
  "concept": "الضرب",
  "q": "٩ × ٣ = ؟",
  "options": [
   "٢٧",
   "١٨",
   "٣٦"
  ],
  "answer": 0,
  "explain": "٩ + ٩ + ٩ = ٢٧."
 },
 {
  "id": "math-02",
  "subject": "math",
  "type": "mcq",
  "diff": "easy",
  "concept": "الضرب",
  "q": "٩ × ٦ = ؟",
  "options": [
   "٤٥",
   "٥٤",
   "٦٣"
  ],
  "answer": 1,
  "explain": "٦ مجموعات من ٩ تساوي ٥٤."
 },
 {
  "id": "math-03",
  "subject": "math",
  "type": "mcq",
  "diff": "medium",
  "concept": "الضرب",
  "q": "٩ × ٨ = ؟",
  "options": [
   "٦٤",
   "٦٣",
   "٧٢"
  ],
  "answer": 2,
  "explain": "٨ × ٩ = ٧٢."
 },
 {
  "id": "math-04",
  "subject": "math",
  "type": "mcq",
  "diff": "medium",
  "concept": "المجموعات المتساوية",
  "q": "٧ صناديق، في كل صندوق ٩ أقلام. كم قلمًا؟",
  "options": [
   "٦٣",
   "٥٦",
   "٧٠"
  ],
  "answer": 0,
  "explain": "٧ × ٩ = ٦٣."
 },
 {
  "id": "math-05",
  "subject": "math",
  "type": "mcq",
  "diff": "easy",
  "concept": "الضرب",
  "q": "٩ × ٢ = ؟",
  "options": [
   "١٨",
   "١١",
   "٢٧"
  ],
  "answer": 0,
  "explain": "٩ + ٩ = ١٨."
 },
 {
  "id": "math-06",
  "subject": "math",
  "type": "mcq",
  "diff": "easy",
  "concept": "الضرب",
  "q": "٩ × ٥ = ؟",
  "options": [
   "٤٠",
   "٤٥",
   "٥٠"
  ],
  "answer": 1,
  "explain": "٥ مجموعات من ٩ = ٤٥."
 },
 {
  "id": "math-07",
  "subject": "math",
  "type": "mcq",
  "diff": "medium",
  "concept": "الضرب",
  "q": "٩ × ٩ = ؟",
  "options": [
   "٨١",
   "٧٢",
   "٩٠"
  ],
  "answer": 0,
  "explain": "٩ × ٩ = ٨١."
 },
 {
  "id": "math-08",
  "subject": "math",
  "type": "tf",
  "diff": "easy",
  "concept": "الضرب",
  "q": "٩ × ٤ = ٣٦",
  "answer": true,
  "explain": "٩ + ٩ + ٩ + ٩ = ٣٦."
 },
 {
  "id": "math-09",
  "subject": "math",
  "type": "tf",
  "diff": "medium",
  "concept": "الجمع المتكرر",
  "q": "نواتج جدول الضرب في ٩ تزيد بمقدار ٩ في كل مرة.",
  "answer": true,
  "explain": "٩، ١٨، ٢٧، ٣٦، ... كل ناتج أكبر من السابق بمقدار ٩."
 },
 {
  "id": "math-10",
  "subject": "math",
  "type": "fill",
  "diff": "medium",
  "concept": "الضرب",
  "q": "٩ × ٧ = ____",
  "accept": [
   "٦٣"
  ],
  "explain": "٧ × ٩ = ٦٣."
 },
 {
  "id": "math-11",
  "subject": "math",
  "type": "match",
  "diff": "medium",
  "concept": "الضرب",
  "q": "صِلي كل عملية بناتجها:",
  "pairs": [
   [
    "٩ × ١",
    "٩"
   ],
   [
    "٩ × ٣",
    "٢٧"
   ],
   [
    "٩ × ٥",
    "٤٥"
   ],
   [
    "٩ × ١٠",
    "٩٠"
   ]
  ],
  "explain": "كل ناتج هو مضاعف للعدد ٩."
 },
 {
  "id": "math-12",
  "subject": "math",
  "type": "order",
  "diff": "medium",
  "concept": "الضرب",
  "q": "رتّبي حواصل الضرب من الأصغر إلى الأكبر:",
  "items": [
   "٩ × ٢",
   "٩ × ٥",
   "٩ × ٧",
   "٩ × ٩"
  ],
  "explain": "النواتج: ١٨ ثم ٤٥ ثم ٦٣ ثم ٨١."
 },
 {
  "id": "math-13",
  "subject": "math",
  "type": "image",
  "diff": "medium",
  "concept": "المجموعات المتساوية",
  "q": "أي شكل يمثل ٣ صفوف، في كل صف ٩ نقاط؟",
  "options": [
   {
    "g": "arr:3,9",
    "t": "٣ صفوف × ٩ نقاط"
   },
   {
    "g": "arr:4,9",
    "t": "٤ صفوف × ٩ نقاط"
   },
   {
    "g": "arr:3,6",
    "t": "٣ صفوف × ٦ نقاط"
   }
  ],
  "answer": 0,
  "explain": "٣ مجموعات متساوية، في كل مجموعة ٩ عناصر: ٣ × ٩ = ٢٧."
 },
 {
  "id": "math-14",
  "subject": "math",
  "type": "apply",
  "diff": "medium",
  "concept": "الضرب",
  "q": "في كل علبة ٩ بسكويتات. اشترت سارة ٥ علب. كم بسكويتة اشترت؟",
  "options": [
   "٤٥",
   "٤٠",
   "٥٤"
  ],
  "answer": 0,
  "explain": "٥ × ٩ = ٤٥."
 },
 {
  "id": "math-15",
  "subject": "math",
  "type": "hots",
  "diff": "hard",
  "concept": "الجمع المتكرر",
  "q": "إذا عرفتِ أن ٩ × ٥ = ٤٥، فكيف تجدين ٩ × ٦ دون إعادة الحساب من البداية؟",
  "options": [
   "نضيف ٩ إلى ٤٥ فيكون الناتج ٥٤",
   "نضيف ٥ إلى ٤٥ فيكون الناتج ٥٠",
   "ننقص ٩ من ٤٥ فيكون الناتج ٣٦"
  ],
  "answer": 0,
  "explain": "كل مجموعة إضافية من ٩ تزيد الناتج بمقدار ٩: ٤٥ + ٩ = ٥٤."
 },
 {
  "id": "science-01",
  "subject": "science",
  "type": "mcq",
  "diff": "easy",
  "concept": "التبخر",
  "q": "يتحول الماء السائل إلى بخار في عملية:",
  "options": [
   "التبخر",
   "التكاثف",
   "الهطول"
  ],
  "answer": 0,
  "explain": "التبخر يحول السائل إلى بخار."
 },
 {
  "id": "science-02",
  "subject": "science",
  "type": "mcq",
  "diff": "easy",
  "concept": "التكاثف",
  "q": "تكوّن قطرات من بخار الماء يسمى:",
  "options": [
   "الهطول",
   "التكاثف",
   "الانصهار"
  ],
  "answer": 1,
  "explain": "التكاثف هو تحول البخار إلى سائل."
 },
 {
  "id": "science-03",
  "subject": "science",
  "type": "mcq",
  "diff": "medium",
  "concept": "الهطول والتجمع",
  "q": "أي مثال يمثل الهطول؟",
  "options": [
   "جفاف الملابس",
   "تكوّن الندى",
   "سقوط المطر"
  ],
  "answer": 2,
  "explain": "المطر أحد أشكال الهطول."
 },
 {
  "id": "science-04",
  "subject": "science",
  "type": "mcq",
  "diff": "medium",
  "concept": "الهطول والتجمع",
  "q": "تحدث دورة الماء على شكل:",
  "options": [
   "عملية متكررة",
   "حدث واحد فقط",
   "انقطاع دائم"
  ],
  "answer": 0,
  "explain": "تتكرر العمليات باستمرار."
 },
 {
  "id": "science-05",
  "subject": "science",
  "type": "mcq",
  "diff": "easy",
  "concept": "التبخر",
  "q": "أي مصدر للطاقة يسخّن الماء ويسبب التبخر في الطبيعة؟",
  "options": [
   "الشمس",
   "القمر",
   "النجوم البعيدة"
  ],
  "answer": 0,
  "explain": "حرارة الشمس تسخّن الماء فيتبخر."
 },
 {
  "id": "science-06",
  "subject": "science",
  "type": "mcq",
  "diff": "easy",
  "concept": "التكاثف",
  "q": "عندما يبرد بخار الماء في الجو يتكوّن:",
  "options": [
   "السحاب",
   "الصخور",
   "الرمل"
  ],
  "answer": 0,
  "explain": "يتكاثف البخار إلى قطرات صغيرة تكوّن السحب."
 },
 {
  "id": "science-07",
  "subject": "science",
  "type": "mcq",
  "diff": "medium",
  "concept": "الهطول والتجمع",
  "q": "ما مصير مياه المطر التي تسقط على الأرض؟",
  "options": [
   "تجري وتتجمع في الأنهار والبحار أو تتسرب في التربة",
   "تختفي تمامًا",
   "تعود فورًا إلى الفضاء"
  ],
  "answer": 0,
  "explain": "تتجمع المياه في المسطحات المائية أو تتسرب إلى باطن الأرض."
 },
 {
  "id": "science-08",
  "subject": "science",
  "type": "tf",
  "diff": "medium",
  "concept": "التبخر",
  "q": "تحدث دورة الماء دون الحاجة إلى طاقة الشمس.",
  "answer": false,
  "explain": "تعتمد دورة الماء على طاقة الشمس التي تسبب التبخر."
 },
 {
  "id": "science-09",
  "subject": "science",
  "type": "tf",
  "diff": "easy",
  "concept": "التبخر",
  "q": "يتحول الماء السائل إلى بخار عند تسخينه.",
  "answer": true,
  "explain": "التسخين يحوّل الماء السائل إلى بخار."
 },
 {
  "id": "science-10",
  "subject": "science",
  "type": "fill",
  "diff": "easy",
  "concept": "التبخر",
  "q": "تحوّل الماء السائل إلى بخار يسمى ____.",
  "accept": [
   "التبخر"
  ],
  "explain": "التبخر هو تحول السائل إلى بخار."
 },
 {
  "id": "science-11",
  "subject": "science",
  "type": "match",
  "diff": "medium",
  "concept": "الهطول والتجمع",
  "q": "صِلي كل مرحلة من دورة الماء بوصفها:",
  "pairs": [
   [
    "التبخر",
    "سائل إلى بخار"
   ],
   [
    "التكاثف",
    "بخار إلى قطرات"
   ],
   [
    "الهطول",
    "سقوط المطر أو الثلج"
   ],
   [
    "التجمع",
    "عودة الماء إلى الأنهار والبحار"
   ]
  ],
  "explain": "هذه أربع مراحل متصلة في دورة الماء."
 },
 {
  "id": "science-12",
  "subject": "science",
  "type": "order",
  "diff": "medium",
  "concept": "الهطول والتجمع",
  "q": "رتّبي مراحل دورة الماء ابتداءً بالتبخر:",
  "items": [
   "التبخر",
   "التكاثف وتكوّن السحب",
   "الهطول",
   "التجمع"
  ],
  "explain": "يبدأ التبخر ثم التكاثف ثم الهطول ثم التجمع، وتتكرر الدورة."
 },
 {
  "id": "science-13",
  "subject": "science",
  "type": "image",
  "diff": "easy",
  "concept": "الهطول والتجمع",
  "q": "أي صورة تمثل الهطول؟",
  "options": [
   {
    "g": "rain",
    "t": "سحابة تُمطر"
   },
   {
    "g": "sun",
    "t": "شمس مشرقة"
   },
   {
    "g": "cloud",
    "t": "سحابة فقط"
   }
  ],
  "answer": 0,
  "explain": "المطر شكل من أشكال الهطول."
 },
 {
  "id": "science-14",
  "subject": "science",
  "type": "apply",
  "diff": "medium",
  "concept": "التكاثف",
  "q": "بعد حمام ساخن يظهر بخار على مرآة الحمام الباردة على شكل قطرات. أي مرحلة في دورة الماء تشبه ذلك؟",
  "options": [
   "التكاثف",
   "التبخر",
   "الهطول"
  ],
  "answer": 0,
  "explain": "بخار الماء يبرد عند ملامسته السطح البارد فيتكاثف قطراتٍ."
 },
 {
  "id": "science-15",
  "subject": "science",
  "type": "hots",
  "diff": "hard",
  "concept": "التبخر",
  "q": "لو توقفت الشمس عن تسخين المحيطات، فما الأقرب لما سيحدث لدورة الماء؟",
  "options": [
   "تقل كمية التبخر وتضعف الدورة",
   "تزداد الأمطار دائمًا",
   "لا يتأثر شيء"
  ],
  "answer": 0,
  "explain": "التبخر هو بداية الدورة ويعتمد على طاقة الشمس."
 },
 {
  "id": "physics-01",
  "subject": "physics",
  "type": "mcq",
  "diff": "easy",
  "concept": "السرعة المتوسطة",
  "q": "السرعة المتوسطة = ؟",
  "options": [
   "المسافة + الزمن",
   "المسافة ÷ الزمن",
   "الزمن × المسافة"
  ],
  "answer": 1,
  "explain": "نقسم المسافة الكلية على الزمن الكلي."
 },
 {
  "id": "physics-02",
  "subject": "physics",
  "type": "mcq",
  "diff": "easy",
  "concept": "السرعة المتوسطة",
  "q": "جسم يقطع ٤٠ م في ٨ ث. السرعة؟",
  "options": [
   "٥ م/ث",
   "٨ م/ث",
   "٣٢ م/ث"
  ],
  "answer": 0,
  "explain": "٤٠ ÷ ٨ = ٥ م/ث."
 },
 {
  "id": "physics-03",
  "subject": "physics",
  "type": "mcq",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "إذا قيست المسافة بالمتر والزمن بالثانية، فما وحدة السرعة المناسبة؟",
  "options": [
   "متر فقط",
   "ثانية فقط",
   "متر/ثانية"
  ],
  "answer": 2,
  "explain": "وحدة السرعة تجمع المسافة والزمن."
 },
 {
  "id": "physics-04",
  "subject": "physics",
  "type": "mcq",
  "diff": "medium",
  "concept": "الزمن",
  "q": "لنفس المسافة، إذا زاد الزمن فإن السرعة المتوسطة:",
  "options": [
   "تقل",
   "تزيد دائمًا",
   "لا تتغير"
  ],
  "answer": 0,
  "explain": "القسمة على زمن أكبر تعطي سرعة أقل."
 },
 {
  "id": "physics-05",
  "subject": "physics",
  "type": "mcq",
  "diff": "easy",
  "concept": "السرعة المتوسطة",
  "q": "سيارة قطعت ١٥٠ كم في ٣ ساعات. سرعتها المتوسطة:",
  "options": [
   "٥٠ كم/ساعة",
   "٤٥٠ كم/ساعة",
   "٣ كم/ساعة"
  ],
  "answer": 0,
  "explain": "١٥٠ ÷ ٣ = ٥٠ كم/ساعة."
 },
 {
  "id": "physics-06",
  "subject": "physics",
  "type": "mcq",
  "diff": "easy",
  "concept": "السرعة المتوسطة",
  "q": "إذا قيست المسافة بالكيلومتر والزمن بالساعة، فوحدة السرعة هي:",
  "options": [
   "كم/ساعة",
   "كم × ساعة",
   "ساعة/كم"
  ],
  "answer": 0,
  "explain": "السرعة = المسافة ÷ الزمن، فتكون الوحدة كم/ساعة."
 },
 {
  "id": "physics-07",
  "subject": "physics",
  "type": "mcq",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "قطع عدّاء ١٠٠ م في ٢٠ ث. سرعته المتوسطة:",
  "options": [
   "٥ م/ث",
   "٢٠ م/ث",
   "١٢٠ م/ث"
  ],
  "answer": 0,
  "explain": "١٠٠ ÷ ٢٠ = ٥ م/ث."
 },
 {
  "id": "physics-08",
  "subject": "physics",
  "type": "tf",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "إذا قطع جسمان المسافة نفسها، فالجسم الذي يستغرق زمنًا أقل تكون سرعته المتوسطة أكبر.",
  "answer": true,
  "explain": "المسافة ثابتة فكلما قل الزمن زادت السرعة."
 },
 {
  "id": "physics-09",
  "subject": "physics",
  "type": "tf",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "الجسم الذي سرعته المتوسطة ٠ م/ث لم يقطع مسافة خلال تلك الفترة.",
  "answer": true,
  "explain": "السرعة المتوسطة = المسافة ÷ الزمن؛ إن كانت المسافة صفرًا فالسرعة صفر."
 },
 {
  "id": "physics-10",
  "subject": "physics",
  "type": "fill",
  "diff": "easy",
  "concept": "السرعة المتوسطة",
  "q": "السرعة المتوسطة = المسافة الكلية ÷ ____ الكلي.",
  "accept": [
   "الزمن"
  ],
  "explain": "نقسم المسافة الكلية على الزمن الكلي."
 },
 {
  "id": "physics-11",
  "subject": "physics",
  "type": "match",
  "diff": "medium",
  "concept": "المسافة",
  "q": "صِلي كل كمية بما يناسبها:",
  "pairs": [
   [
    "المسافة",
    "م"
   ],
   [
    "الزمن",
    "ث"
   ],
   [
    "السرعة المتوسطة",
    "م/ث"
   ],
   [
    "العلاقة",
    "السرعة = المسافة ÷ الزمن"
   ]
  ],
  "explain": "المسافة بالمتر، والزمن بالثانية، والسرعة بالمتر لكل ثانية."
 },
 {
  "id": "physics-12",
  "subject": "physics",
  "type": "order",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "رتّبي خطوات حل مسألة السرعة المتوسطة:",
  "items": [
   "أقرأ المعطيات (المسافة والزمن)",
   "أكتب العلاقة: السرعة = المسافة ÷ الزمن",
   "أعوّض القيم وأحسب",
   "أكتب الناتج مع الوحدة"
  ],
  "explain": "منهج حل المسألة: معطيات ثم علاقة ثم تعويض ثم ناتج بوحدته."
 },
 {
  "id": "physics-13",
  "subject": "physics",
  "type": "apply",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "قطع قطار ٣٦٠ كم في ٤ ساعات. سرعته المتوسطة:",
  "options": [
   "٩٠ كم/ساعة",
   "١٤٤٠ كم/ساعة",
   "٣٦٤ كم/ساعة"
  ],
  "answer": 0,
  "explain": "٣٦٠ ÷ ٤ = ٩٠ كم/ساعة."
 },
 {
  "id": "physics-14",
  "subject": "physics",
  "type": "apply",
  "diff": "medium",
  "concept": "السرعة المتوسطة",
  "q": "كم ثانية يلزم لقطع ٩٠٠ م بسرعة ثابتة ٣ م/ث؟",
  "options": [
   "٣٠٠ ث",
   "٢٧٠٠ ث",
   "٣٠ ث"
  ],
  "answer": 0,
  "explain": "الزمن = المسافة ÷ السرعة = ٩٠٠ ÷ ٣ = ٣٠٠ ث."
 },
 {
  "id": "physics-15",
  "subject": "physics",
  "type": "hots",
  "diff": "hard",
  "concept": "السرعة المتوسطة",
  "q": "عدّاء قطع ٤٠٠ م في ٥٠ ث ثم ٤٠٠ م في ٣٠ ث. ما سرعته المتوسطة للمسافة كلها؟",
  "options": [
   "١٠ م/ث",
   "١٠٫٧ م/ث (متوسط السرعتين)",
   "١٣ م/ث"
  ],
  "answer": 0,
  "explain": "السرعة المتوسطة = ٨٠٠ ÷ ٨٠ = ١٠ م/ث، وليست متوسط سرعتين."
 },
 {
  "id": "chemistry-01",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "easy",
  "concept": "العنصر",
  "q": "أي مثال عنصر؟",
  "options": [
   "الذهب",
   "الماء",
   "الهواء"
  ],
  "answer": 0,
  "explain": "الذهب عنصر كيميائي."
 },
 {
  "id": "chemistry-02",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "easy",
  "concept": "المركب",
  "q": "الماء النقي يصنف:",
  "options": [
   "عنصرًا",
   "مخلوطًا",
   "مركبًا"
  ],
  "answer": 2,
  "explain": "الماء مركب من الهيدروجين والأكسجين."
 },
 {
  "id": "chemistry-03",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "medium",
  "concept": "العنصر",
  "q": "يتكون العنصر من:",
  "options": [
   "نوع واحد من الذرات",
   "مادتين مختلطتين",
   "مركبات متعددة"
  ],
  "answer": 0,
  "explain": "العنصر يتكون من نوع واحد من الذرات."
 },
 {
  "id": "chemistry-04",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "medium",
  "concept": "المخلوط",
  "q": "أي وصف للمخلوط صحيح؟",
  "options": [
   "ينشأ دائمًا عن اتحاد كيميائي",
   "مواد مجتمعة دون اتحاد كيميائي لازم",
   "نوع واحد من الذرات"
  ],
  "answer": 1,
  "explain": "المخلوط يجمع مواد دون اشتراط اتحاد كيميائي."
 },
 {
  "id": "chemistry-05",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "easy",
  "concept": "المركب",
  "q": "أي مما يأتي مركب؟",
  "options": [
   "ثاني أكسيد الكربون CO₂",
   "الحديد",
   "الهيليوم"
  ],
  "answer": 0,
  "explain": "CO₂ يتكون من الكربون والأكسجين المرتبطين كيميائيًا."
 },
 {
  "id": "chemistry-06",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "easy",
  "concept": "العنصر",
  "q": "أي مما يأتي عنصر؟",
  "options": [
   "الألومنيوم",
   "ملح الطعام (كلوريد الصوديوم)",
   "ماء البحر"
  ],
  "answer": 0,
  "explain": "الألومنيوم عنصر، والملح مركب، وماء البحر مخلوط."
 },
 {
  "id": "chemistry-07",
  "subject": "chemistry",
  "type": "mcq",
  "diff": "medium",
  "concept": "المخلوط",
  "q": "ماء مالح (ملح مذاب في ماء) يُصنَّف:",
  "options": [
   "مخلوطًا",
   "عنصرًا",
   "مركبًا"
  ],
  "answer": 0,
  "explain": "مادتان اجتمعتا دون اتحاد كيميائي لازم فهما مخلوط."
 },
 {
  "id": "chemistry-08",
  "subject": "chemistry",
  "type": "tf",
  "diff": "medium",
  "concept": "المخلوط",
  "q": "يمكن فصل مكونات المخلوط بطرق فيزيائية مثل الترشيح والتبخير.",
  "answer": true,
  "explain": "مكونات المخلوط تحتفظ بخواصها فيمكن فصلها فيزيائيًا."
 },
 {
  "id": "chemistry-09",
  "subject": "chemistry",
  "type": "tf",
  "diff": "medium",
  "concept": "المركب",
  "q": "المركب هو مخلوط من مادتين لا ترتبطان كيميائيًا.",
  "answer": false,
  "explain": "المركب ترتبط عناصره كيميائيًا بنسب ثابتة."
 },
 {
  "id": "chemistry-10",
  "subject": "chemistry",
  "type": "fill",
  "diff": "medium",
  "concept": "المركب",
  "q": "الصيغة الكيميائية للماء هي ____",
  "accept": [
   "H2O"
  ],
  "explain": "الماء مركب صيغته H₂O."
 },
 {
  "id": "chemistry-11",
  "subject": "chemistry",
  "type": "match",
  "diff": "medium",
  "concept": "المركب",
  "q": "صِلي كل مادة بمكوناتها:",
  "pairs": [
   [
    "الماء",
    "هيدروجين وأكسجين"
   ],
   [
    "ثاني أكسيد الكربون",
    "كربون وأكسجين"
   ],
   [
    "كلوريد الصوديوم",
    "صوديوم وكلور"
   ],
   [
    "الهواء",
    "غازات متعددة مختلطة"
   ]
  ],
  "explain": "الأولى مركبات، والهواء مخلوط من غازات."
 },
 {
  "id": "chemistry-12",
  "subject": "chemistry",
  "type": "order",
  "diff": "medium",
  "concept": "المخلوط",
  "q": "رتّبي خطوات فصل الملح عن الماء المالح بالتبخير:",
  "items": [
   "نسخّن الماء المالح",
   "يتبخر الماء",
   "يتبقى الملح في الوعاء"
  ],
  "explain": "التسخين يبخّر الماء ويتبقى الملح."
 },
 {
  "id": "chemistry-13",
  "subject": "chemistry",
  "type": "image",
  "diff": "medium",
  "concept": "العنصر",
  "q": "أي نموذج جسيمي يمثل عنصرًا (ذرات من نوع واحد)؟",
  "options": [
   {
    "g": "atoms:element",
    "t": "جسيمات متماثلة"
   },
   {
    "g": "atoms:compound",
    "t": "جسيمات مختلفة مرتبطة"
   },
   {
    "g": "atoms:mixture",
    "t": "جسيمات مختلفة منفصلة"
   }
  ],
  "answer": 0,
  "explain": "العنصر يتكون من نوع واحد من الذرات."
 },
 {
  "id": "chemistry-14",
  "subject": "chemistry",
  "type": "apply",
  "diff": "medium",
  "concept": "المخلوط",
  "q": "وضعتِ رملًا وملحًا في وعاء وحرّكتِهما. ما نوع المادة الناتجة؟",
  "options": [
   "مخلوط",
   "مركب",
   "عنصر"
  ],
  "answer": 0,
  "explain": "لم يحدث اتحاد كيميائي، فالمادتان مجرد مخلوط."
 },
 {
  "id": "chemistry-15",
  "subject": "chemistry",
  "type": "hots",
  "diff": "hard",
  "concept": "المركب",
  "q": "تقول سارة: «الماء مخلوط لأنه يتكون من عنصرين». أي تصحيح أدق؟",
  "options": [
   "الماء مركب لأن عنصريه ارتبطا كيميائيًا بنسبة ثابتة",
   "الماء عنصر",
   "الماء مخلوط فعلًا"
  ],
  "answer": 0,
  "explain": "المخلوط لا يتطلب اتحادًا كيميائيًا، أما الماء فمركب."
 },
 {
  "id": "biology-01",
  "subject": "biology",
  "type": "mcq",
  "diff": "easy",
  "concept": "النواة",
  "q": "أين توجد معظم المادة الوراثية في الخلية حقيقية النوى؟",
  "options": [
   "النواة",
   "الغشاء",
   "خارج الخلية"
  ],
  "answer": 0,
  "explain": "توجد معظمها في النواة."
 },
 {
  "id": "biology-02",
  "subject": "biology",
  "type": "mcq",
  "diff": "easy",
  "concept": "الميتوكندريا",
  "q": "أي عضية تشارك في إنتاج الطاقة الكيميائية؟",
  "options": [
   "الغشاء",
   "الميتوكندريا",
   "الجدار فقط"
  ],
  "answer": 1,
  "explain": "الميتوكندريا تشارك في إنتاج الطاقة."
 },
 {
  "id": "biology-03",
  "subject": "biology",
  "type": "mcq",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "وظيفة الغشاء البلازمي الأساسية:",
  "options": [
   "تكوين الصور",
   "حفظ الوقت",
   "تنظيم مرور المواد"
  ],
  "answer": 2,
  "explain": "ينظم حركة المواد."
 },
 {
  "id": "biology-04",
  "subject": "biology",
  "type": "mcq",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "أي عبارة تصف العلاقة بين أجزاء الخلية؟",
  "options": [
   "الأجزاء تؤدي وظائف مترابطة",
   "جميع الأجزاء لها نفس الوظيفة",
   "الخلية لا تحتاج طاقة"
  ],
  "answer": 0,
  "explain": "تتكامل وظائف مكونات الخلية."
 },
 {
  "id": "biology-05",
  "subject": "biology",
  "type": "mcq",
  "diff": "easy",
  "concept": "النواة",
  "q": "أي جزء يُعد مركز التحكم في أنشطة الخلية؟",
  "options": [
   "النواة",
   "الغشاء البلازمي",
   "الميتوكندريا"
  ],
  "answer": 0,
  "explain": "النواة تحتوي المادة الوراثية وتوجّه أنشطة الخلية."
 },
 {
  "id": "biology-06",
  "subject": "biology",
  "type": "mcq",
  "diff": "easy",
  "concept": "الغشاء البلازمي",
  "q": "وحدة البناء والوظيفة في الكائنات الحية هي:",
  "options": [
   "الخلية",
   "العضو",
   "الجهاز"
  ],
  "answer": 0,
  "explain": "الخلية هي الوحدة الأساسية للكائن الحي."
 },
 {
  "id": "biology-07",
  "subject": "biology",
  "type": "mcq",
  "diff": "medium",
  "concept": "الميتوكندريا",
  "q": "أي عضية مسؤولة عن تصنيع البروتينات؟",
  "options": [
   "الريبوسومات",
   "الميتوكندريا",
   "الغشاء البلازمي"
  ],
  "answer": 0,
  "explain": "الريبوسومات تصنّع البروتينات."
 },
 {
  "id": "biology-08",
  "subject": "biology",
  "type": "tf",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "الجدار الخلوي موجود في الخلية النباتية وغير موجود في الخلية الحيوانية.",
  "answer": true,
  "explain": "الخلايا النباتية لها جدار خلوي بينما تفتقر إليه الخلايا الحيوانية."
 },
 {
  "id": "biology-09",
  "subject": "biology",
  "type": "tf",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "الغشاء البلازمي يسمح بدخول كل المواد دون تنظيم.",
  "answer": false,
  "explain": "الغشاء ينظّم دخول المواد وخروجها."
 },
 {
  "id": "biology-10",
  "subject": "biology",
  "type": "fill",
  "diff": "easy",
  "concept": "النواة",
  "q": "توجد معظم المادة الوراثية في خلايا حقيقيات النوى داخل ____.",
  "accept": [
   "النواة"
  ],
  "explain": "المادة الوراثية محفوظة غالبًا في النواة."
 },
 {
  "id": "biology-11",
  "subject": "biology",
  "type": "match",
  "diff": "medium",
  "concept": "الميتوكندريا",
  "q": "صِلي كل جزء بوظيفته:",
  "pairs": [
   [
    "النواة",
    "تحتوي المادة الوراثية"
   ],
   [
    "الميتوكندريا",
    "إنتاج الطاقة"
   ],
   [
    "الغشاء البلازمي",
    "تنظيم مرور المواد"
   ],
   [
    "الريبوسوم",
    "تصنيع البروتين"
   ]
  ],
  "explain": "لكل جزء من الخلية وظيفة تناسب بنيته."
 },
 {
  "id": "biology-12",
  "subject": "biology",
  "type": "order",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "رتّبي مستويات التنظيم من الأصغر إلى الأكبر:",
  "items": [
   "الخلية",
   "النسيج",
   "العضو",
   "الجهاز"
  ],
  "explain": "تتجمع الخلايا لتكوّن نسيجًا ثم عضوًا ثم جهازًا."
 },
 {
  "id": "biology-13",
  "subject": "biology",
  "type": "apply",
  "diff": "medium",
  "concept": "الميتوكندريا",
  "q": "خلية في عضلة القلب تحتاج طاقة كبيرة. أي عضية يُتوقع أن تكون أكثر عددًا فيها؟",
  "options": [
   "الميتوكندريا",
   "الجدار الخلوي",
   "البلاستيدات الخضراء"
  ],
  "answer": 0,
  "explain": "الميتوكندريا تشارك في إنتاج الطاقة، فتكثر في الخلايا كثيرة النشاط."
 },
 {
  "id": "biology-14",
  "subject": "biology",
  "type": "hots",
  "diff": "hard",
  "concept": "الغشاء البلازمي",
  "q": "إذا تعطّل الغشاء البلازمي فلم يعد ينظّم دخول المواد، فالأرجح أن:",
  "options": [
   "تفقد الخلية قدرتها على الحفاظ على بيئتها الداخلية",
   "تزداد الطاقة المنتجة",
   "يتضاعف عدد الأنوية"
  ],
  "answer": 0,
  "explain": "تنظيم مرور المواد ضروري لاتزان الخلية."
 },
 {
  "id": "biology-15",
  "subject": "biology",
  "type": "mcq",
  "diff": "medium",
  "concept": "الغشاء البلازمي",
  "q": "أي ما يأتي يوجد في الخلية النباتية ولا يوجد في الحيوانية؟",
  "options": [
   "البلاستيدات الخضراء",
   "النواة",
   "الغشاء البلازمي"
  ],
  "answer": 0,
  "explain": "البلاستيدات الخضراء (والجدار الخلوي) من مميزات الخلية النباتية."
 },
 {
  "id": "quran-01",
  "subject": "quran",
  "type": "mcq",
  "diff": "easy",
  "concept": "حروف المد",
  "q": "عدد حروف المد المعروفة:",
  "options": [
   "حرف واحد",
   "ثلاثة أحرف",
   "خمسة أحرف"
  ],
  "answer": 1,
  "explain": "الألف والواو والياء بشروطها."
 },
 {
  "id": "quran-02",
  "subject": "quran",
  "type": "mcq",
  "diff": "easy",
  "concept": "المد الطبيعي",
  "q": "المد الطبيعي يقدّر في الأصل بـ:",
  "options": [
   "حركة واحدة",
   "حركتين",
   "ست حركات دائمًا"
  ],
  "answer": 1,
  "explain": "المد الطبيعي حركتان في الأصل."
 },
 {
  "id": "quran-03",
  "subject": "quran",
  "type": "mcq",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "أي كلمة مثال لحرف مد بالياء؟",
  "options": [
   "قيل",
   "قد",
   "هل"
  ],
  "answer": 0,
  "explain": "في «قيل» ياء ساكنة مكسور ما قبلها."
 },
 {
  "id": "quran-04",
  "subject": "quran",
  "type": "mcq",
  "diff": "medium",
  "concept": "مفهوم المد",
  "q": "قبل اعتماد تدريب التلاوة ينبغي:",
  "options": [
   "الاكتفاء بالنص المكتوب وحده",
   "حذف المصدر",
   "مراجعة المعلمة المختصة"
  ],
  "answer": 2,
  "explain": "المراجعة المختصة لازمة لضبط النطق."
 },
 {
  "id": "quran-05",
  "subject": "quran",
  "type": "mcq",
  "diff": "easy",
  "concept": "حروف المد",
  "q": "أي حرف من الحروف الآتية قد يكون حرف مد؟",
  "options": [
   "الألف",
   "الباء",
   "الميم"
  ],
  "answer": 0,
  "explain": "حروف المد: الألف والواو والياء بشروطها."
 },
 {
  "id": "quran-06",
  "subject": "quran",
  "type": "mcq",
  "diff": "easy",
  "concept": "حروف المد",
  "q": "حروف المد هي الألف و...:",
  "options": [
   "الواو والياء",
   "الباء والتاء",
   "الميم والنون"
  ],
  "answer": 0,
  "explain": "حروف المد ثلاثة: الألف والواو والياء."
 },
 {
  "id": "quran-07",
  "subject": "quran",
  "type": "mcq",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "في كلمة «كِتاب» حرف المد هو:",
  "options": [
   "الألف",
   "التاء",
   "الباء"
  ],
  "answer": 0,
  "explain": "الألف ساكنة وما قبلها مفتوح."
 },
 {
  "id": "quran-08",
  "subject": "quran",
  "type": "tf",
  "diff": "easy",
  "concept": "حروف المد",
  "q": "الألف حرف مد إذا كانت ساكنة وما قبلها مفتوح.",
  "answer": true,
  "explain": "هذا هو شرط المد بالألف."
 },
 {
  "id": "quran-09",
  "subject": "quran",
  "type": "tf",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "الواو الساكنة بعد حرف مكسور تُعد حرف مد.",
  "answer": false,
  "explain": "شرط الواو أن يكون ما قبلها مضمومًا."
 },
 {
  "id": "quran-10",
  "subject": "quran",
  "type": "fill",
  "diff": "medium",
  "concept": "المد الطبيعي",
  "q": "مقدار المد الطبيعي في الأصل ____.",
  "accept": [
   "حركتان",
   "حركتين"
  ],
  "explain": "المد الطبيعي يقدّر بحركتين."
 },
 {
  "id": "quran-11",
  "subject": "quran",
  "type": "match",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "صِلي كل حرف بشرطه:",
  "pairs": [
   [
    "الألف",
    "ساكنة وما قبلها مفتوح"
   ],
   [
    "الواو",
    "ساكنة وما قبلها مضموم"
   ],
   [
    "الياء",
    "ساكنة وما قبلها مكسور"
   ],
   [
    "المد الطبيعي",
    "حركتان"
   ]
  ],
  "explain": "لكل حرف مد شرطه، والمد الطبيعي مقداره حركتان."
 },
 {
  "id": "quran-12",
  "subject": "quran",
  "type": "order",
  "diff": "medium",
  "concept": "مفهوم المد",
  "q": "رتّبي خطوات التدريب على مثال المد:",
  "items": [
   "أنظر إلى الكلمة",
   "أحدد حرف المد",
   "أنطق الكلمة مع مدّ الصوت بقدر الحكم",
   "أراجع نطقي مع معلمة التجويد"
  ],
  "explain": "ننتهي بمراجعة النطق مع معلمة مختصة."
 },
 {
  "id": "quran-13",
  "subject": "quran",
  "type": "apply",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "في كلمة «يَقُول» أي وصف صحيح لحرف المد فيها؟",
  "options": [
   "واو ساكنة وما قبلها مضموم",
   "ياء ساكنة وما قبلها مكسور",
   "ألف ساكنة وما قبلها مفتوح"
  ],
  "answer": 0,
  "explain": "القاف مضمومة وبعدها واو ساكنة."
 },
 {
  "id": "quran-14",
  "subject": "quran",
  "type": "mcq",
  "diff": "medium",
  "concept": "حروف المد",
  "q": "أي كلمة تحتوي حرف مد بالواو؟",
  "options": [
   "نُور",
   "نَهْر",
   "نَمِر"
  ],
  "answer": 0,
  "explain": "في «نُور» واو ساكنة وما قبلها مضموم."
 },
 {
  "id": "quran-15",
  "subject": "quran",
  "type": "hots",
  "diff": "hard",
  "concept": "المد الطبيعي",
  "q": "لماذا لا يكفي الاعتماد على النص المكتوب وحده في تعلم أحكام المد؟",
  "options": [
   "لأن النطق الصحيح يؤخذ بالسماع والتلقي من معلمة مختصة",
   "لأن الكتابة غير مهمة",
   "لأن المد لا يحتاج إلى تدريب"
  ],
  "answer": 0,
  "explain": "التلقي والمشافهة أساس ضبط الأداء مع النص المكتوب."
 },
 {
  "id": "islamic-01",
  "subject": "islamic",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأمانة",
  "q": "الأمانة تعني:",
  "options": [
   "حفظ الحقوق",
   "إهمال الممتلكات",
   "إخفاء المفقودات"
  ],
  "answer": 0,
  "explain": "حفظ الحقوق من الأمانة."
 },
 {
  "id": "islamic-02",
  "subject": "islamic",
  "type": "mcq",
  "diff": "easy",
  "concept": "رد الحقوق",
  "q": "وجدت حقيبة لا تخصك. ماذا تفعلين؟",
  "options": [
   "احتفظي بها",
   "سلّميها لمسؤولة المدرسة",
   "افتحي محتوياتها"
  ],
  "answer": 1,
  "explain": "سلمي المفقودات للجهة المسؤولة."
 },
 {
  "id": "islamic-03",
  "subject": "islamic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأمانة في المدرسة",
  "q": "أي سلوك يدل على المسؤولية؟",
  "options": [
   "إتلاف الكتاب",
   "تأخير إعادته عمدًا",
   "المحافظة على الكتاب"
  ],
  "answer": 2,
  "explain": "المحافظة على الممتلكات دليل مسؤولية."
 },
 {
  "id": "islamic-04",
  "subject": "islamic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأمانة",
  "q": "عند استخدام مورد رقمي، الأمانة تشمل:",
  "options": [
   "نسب المصدر",
   "ادعاء ملكية عمل الغير",
   "نسخ دون إذن"
  ],
  "answer": 0,
  "explain": "نسب المصدر واحترام الحقوق."
 },
 {
  "id": "islamic-05",
  "subject": "islamic",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأمانة",
  "q": "أي موقف يدل على الأمانة؟",
  "options": [
   "إعادة مبلغ وجدتِه إلى صاحبته",
   "أخذ ما ليس لك",
   "إخفاء الخطأ"
  ],
  "answer": 0,
  "explain": "إرجاع الحقوق إلى أصحابها من الأمانة."
 },
 {
  "id": "islamic-06",
  "subject": "islamic",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأمانة",
  "q": "إذا ائتمنتكِ زميلتك على سرٍّ فالأمانة أن:",
  "options": [
   "تحفظيه ولا تنشريه",
   "تنشريه بين الزميلات",
   "تذكريه أمام الجميع"
  ],
  "answer": 0,
  "explain": "حفظ السر من الأمانة."
 },
 {
  "id": "islamic-07",
  "subject": "islamic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأمانة في المدرسة",
  "q": "أي موقف يخالف الأمانة؟",
  "options": [
   "الغش في الاختبار",
   "ترتيب المقاعد",
   "إعادة الكتاب المستعار"
  ],
  "answer": 0,
  "explain": "الغش خيانة للأمانة."
 },
 {
  "id": "islamic-08",
  "subject": "islamic",
  "type": "tf",
  "diff": "easy",
  "concept": "الأمانة",
  "q": "الأمانة من الأخلاق الحسنة التي يدعو إليها الإسلام.",
  "answer": true,
  "explain": "الأمانة قيمة أساسية في ديننا."
 },
 {
  "id": "islamic-09",
  "subject": "islamic",
  "type": "tf",
  "diff": "easy",
  "concept": "الأمانة في المدرسة",
  "q": "يجوز استعمال أدوات زميلتك دون إذنها إذا كانت متاحة أمامك.",
  "answer": false,
  "explain": "نستأذن قبل استعمال ممتلكات الآخرين."
 },
 {
  "id": "islamic-10",
  "subject": "islamic",
  "type": "fill",
  "diff": "easy",
  "concept": "رد الحقوق",
  "q": "إذا استعرتِ شيئًا فإنك تعيدينه إلى ____.",
  "accept": [
   "صاحبه",
   "صاحبته",
   "صاحبها",
   "أصحابه",
   "اصحابه"
  ],
  "explain": "رد الشيء المستعار إلى صاحبه من الأمانة."
 },
 {
  "id": "islamic-11",
  "subject": "islamic",
  "type": "match",
  "diff": "medium",
  "concept": "الأمانة في المدرسة",
  "q": "صِلي كل موقف بالتصرف الأمين:",
  "pairs": [
   [
    "وجدتِ مبلغًا من المال",
    "تسلمينه للمسؤولة"
   ],
   [
    "استعرتِ كتابًا",
    "تعيدينه في وقته"
   ],
   [
    "كلفتك المعلمة بحفظ الأدوات",
    "تحافظين عليها"
   ],
   [
    "كتبتِ بحثًا من مصدر",
    "تذكرين المصدر"
   ]
  ],
  "explain": "الأمانة تظهر في الأفعال اليومية الصغيرة."
 },
 {
  "id": "islamic-12",
  "subject": "islamic",
  "type": "order",
  "diff": "medium",
  "concept": "رد الحقوق",
  "q": "رتّبي خطوات التصرف عند العثور على غرض ضائع:",
  "items": [
   "أجد غرضًا ضائعًا",
   "لا آخذه لنفسي",
   "أسلّمه للمعلمة أو لجهة المفقودات",
   "أطمئن أنه وصل إلى صاحبه"
  ],
  "explain": "التسليم للجهة المسؤولة يعيد الحق إلى صاحبه."
 },
 {
  "id": "islamic-13",
  "subject": "islamic",
  "type": "apply",
  "diff": "medium",
  "concept": "الأمانة في المدرسة",
  "q": "طلبت منك معلمتك توزيع الدفاتر على زميلاتك. ما التصرف الأمين؟",
  "options": [
   "أسلّم كل دفتر لصاحبته",
   "أحتفظ بدفتر لنفسي",
   "أمزق دفترًا لا يعجبني"
  ],
  "answer": 0,
  "explain": "المحافظة على ما كُلّفتِ به من الأمانة."
 },
 {
  "id": "islamic-14",
  "subject": "islamic",
  "type": "hots",
  "diff": "hard",
  "concept": "الأمانة",
  "q": "لماذا تُعد الأمانة أساسًا لثقة الناس ببعضهم؟",
  "options": [
   "لأن من يحفظ الحقوق يطمئن إليه الناس",
   "لأن الأمانة تتعلق بالمال فقط",
   "لأن الأمانة تعني الصمت دائمًا"
  ],
  "answer": 0,
  "explain": "عندما يصدق الإنسان في أداء الحقوق تقوى الثقة بين الناس."
 },
 {
  "id": "islamic-15",
  "subject": "islamic",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأمانة في المدرسة",
  "q": "أي سلوك يدل على الأمانة الرقمية؟",
  "options": [
   "ذكر مصدر المعلومة عند استخدامها",
   "نسخ عمل زميلة وتسميته باسمك",
   "اقتباس صورة دون ذكر صاحبها"
  ],
  "answer": 0,
  "explain": "نسبة الأعمال إلى أصحابها من الأمانة."
 },
 {
  "id": "social-01",
  "subject": "social",
  "type": "mcq",
  "diff": "easy",
  "concept": "المشاركة",
  "q": "المشاركة المجتمعية تعني:",
  "options": [
   "التعاون والعمل النافع",
   "تجاهل الآخرين",
   "إتلاف المرافق"
  ],
  "answer": 0,
  "explain": "تهدف المشاركة إلى نفع المجتمع."
 },
 {
  "id": "social-02",
  "subject": "social",
  "type": "mcq",
  "diff": "easy",
  "concept": "المشاركة",
  "q": "أي مبادرة مدرسية مناسبة؟",
  "options": [
   "بعثرة الكتب",
   "تنظيف المكان بإشراف المعلمة",
   "إخفاء الأدوات"
  ],
  "answer": 1,
  "explain": "المبادرة المنظمة تحافظ على المدرسة."
 },
 {
  "id": "social-03",
  "subject": "social",
  "type": "mcq",
  "diff": "medium",
  "concept": "المسؤولية",
  "q": "المسؤولية داخل الصف تعني:",
  "options": [
   "ترك النفايات",
   "إهمال الأدوات",
   "احترام القواعد"
  ],
  "answer": 2,
  "explain": "احترام القواعد من السلوك المسؤول."
 },
 {
  "id": "social-04",
  "subject": "social",
  "type": "mcq",
  "diff": "medium",
  "concept": "المشاركة",
  "q": "كيف نختار مبادرة؟",
  "options": [
   "نحدد حاجة حقيقية",
   "نختار عشوائيًا",
   "نتجاهل التأثير"
  ],
  "answer": 0,
  "explain": "المبادرة تخدم حاجة واضحة."
 },
 {
  "id": "social-05",
  "subject": "social",
  "type": "mcq",
  "diff": "easy",
  "concept": "الانتماء",
  "q": "ما عاصمة المملكة العربية السعودية؟",
  "options": [
   "الرياض",
   "جدة",
   "الدمام"
  ],
  "answer": 0,
  "explain": "الرياض هي العاصمة."
 },
 {
  "id": "social-06",
  "subject": "social",
  "type": "mcq",
  "diff": "easy",
  "concept": "الانتماء",
  "q": "يُحتفل باليوم الوطني للمملكة العربية السعودية في:",
  "options": [
   "٢٣ سبتمبر",
   "١ يناير",
   "١٥ نوفمبر"
  ],
  "answer": 0,
  "explain": "اليوم الوطني السعودي هو ٢٣ سبتمبر."
 },
 {
  "id": "social-07",
  "subject": "social",
  "type": "mcq",
  "diff": "medium",
  "concept": "الانتماء",
  "q": "أي تصرف يعبّر عن الانتماء للوطن؟",
  "options": [
   "المشاركة في مبادرة لنظافة الحي",
   "إتلاف الحدائق",
   "تجاهل الأنظمة"
  ],
  "answer": 0,
  "explain": "العناية بالمكان والمشاركة المجتمعية من الانتماء."
 },
 {
  "id": "social-08",
  "subject": "social",
  "type": "tf",
  "diff": "easy",
  "concept": "المسؤولية",
  "q": "المرافق العامة ملك للجميع ويجب المحافظة عليها.",
  "answer": true,
  "explain": "المرافق العامة يستفيد منها الجميع."
 },
 {
  "id": "social-09",
  "subject": "social",
  "type": "tf",
  "diff": "easy",
  "concept": "المسؤولية",
  "q": "المواطنة المسؤولة تعني الاهتمام بالمصلحة الشخصية فقط.",
  "answer": false,
  "explain": "المواطنة المسؤولة تهتم بمصلحة المجتمع كله."
 },
 {
  "id": "social-10",
  "subject": "social",
  "type": "fill",
  "diff": "medium",
  "concept": "المسؤولية",
  "q": "نحافظ على ____ العامة لأنها لخدمة الجميع.",
  "accept": [
   "الممتلكات",
   "المرافق",
   "الأملاك",
   "الاملاك"
  ],
  "explain": "الممتلكات والمرافق العامة نعتني بها جميعًا."
 },
 {
  "id": "social-11",
  "subject": "social",
  "type": "match",
  "diff": "medium",
  "concept": "الانتماء",
  "q": "صِلي كل مفهوم بمعناه:",
  "pairs": [
   [
    "الانتماء",
    "حب الوطن واحترام أنظمته"
   ],
   [
    "المسؤولية",
    "المحافظة على الممتلكات العامة"
   ],
   [
    "المشاركة",
    "التعاون في مبادرة نافعة"
   ],
   [
    "الاحترام",
    "تقدير الآخرين وحقوقهم"
   ]
  ],
  "explain": "هذه قيم أساسية للمواطنة المسؤولة."
 },
 {
  "id": "social-12",
  "subject": "social",
  "type": "order",
  "diff": "medium",
  "concept": "المشاركة",
  "q": "رتّبي خطوات إعداد مبادرة مدرسية:",
  "items": [
   "أحدد حاجة حقيقية",
   "أضع هدفًا واضحًا",
   "أوزع المهام على المشاركات",
   "أنفذ وأتابع النتائج"
  ],
  "explain": "المبادرة الناجحة تبدأ بحاجة واضحة وتنتهي بمتابعة النتائج."
 },
 {
  "id": "social-13",
  "subject": "social",
  "type": "apply",
  "diff": "medium",
  "concept": "المسؤولية",
  "q": "رأيتِ نفايات في ساحة المدرسة. ما التصرف المسؤول؟",
  "options": [
   "أضعها في سلة النفايات وأنبّه زميلاتي بلطف",
   "أتجاهلها",
   "أرميها أكثر"
  ],
  "answer": 0,
  "explain": "المبادرة الصغيرة تحافظ على نظافة المكان."
 },
 {
  "id": "social-14",
  "subject": "social",
  "type": "hots",
  "diff": "hard",
  "concept": "المشاركة",
  "q": "لماذا قد تحقق مبادرة جماعية (مثل غرس الأشجار) أثرًا أكبر من عمل فردي؟",
  "options": [
   "لأن التعاون يوزع الجهد ويحقق أثرًا أكبر",
   "لأنها لا تحتاج تخطيطًا",
   "لأنها تلغي الأنظمة"
  ],
  "answer": 0,
  "explain": "التعاون يزيد عدد المشاركات ويقسّم العمل."
 },
 {
  "id": "social-15",
  "subject": "social",
  "type": "mcq",
  "diff": "medium",
  "concept": "المسؤولية",
  "q": "من أمثلة الممتلكات العامة:",
  "options": [
   "حديقة الحي",
   "هاتف زميلتك الشخصي",
   "حقيبتك المدرسية"
  ],
  "answer": 0,
  "explain": "الحديقة العامة يستفيد منها جميع أفراد الحي."
 },
 {
  "id": "history-01",
  "subject": "history",
  "type": "mcq",
  "diff": "easy",
  "concept": "المصدر الثانوي",
  "q": "دراسة حديثة تحلل وثائق قديمة تُعد غالبًا:",
  "options": [
   "مصدرًا أوليًا",
   "مصدرًا ثانويًا",
   "وثيقة أصلية"
  ],
  "answer": 1,
  "explain": "الدراسة اللاحقة مصدر ثانوي غالبًا."
 },
 {
  "id": "history-02",
  "subject": "history",
  "type": "mcq",
  "diff": "easy",
  "concept": "التجسيد الفني",
  "q": "عند استخدام صورة مولدة تاريخيًا:",
  "options": [
   "نعاملها كوثيقة",
   "نخترع تاريخها",
   "نذكر أنها تجسيد فني"
  ],
  "answer": 2,
  "explain": "يجب تمييز التصور الفني عن الدليل."
 },
 {
  "id": "history-03",
  "subject": "history",
  "type": "mcq",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "أول خطوة لتحليل وثيقة:",
  "options": [
   "تحديد مصدرها وسياقها",
   "نشرها فقط",
   "اختيار نتيجة مسبقة"
  ],
  "answer": 0,
  "explain": "السياق والمصدر أساس التحليل."
 },
 {
  "id": "history-04",
  "subject": "history",
  "type": "mcq",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "عند تعارض مصدرين:",
  "options": [
   "نحذف أحدهما عشوائيًا",
   "نقارن السياق والأدلة",
   "نختلق مصدرًا ثالثًا"
  ],
  "answer": 1,
  "explain": "المقارنة والتحقق أفضل من التخمين."
 },
 {
  "id": "history-05",
  "subject": "history",
  "type": "mcq",
  "diff": "easy",
  "concept": "المصدر الأولي",
  "q": "أي مما يأتي مثال على مصدر أولي؟",
  "options": [
   "رسالة كُتبت وقت الحدث",
   "كتاب مدرسي حديث",
   "مقال تحليلي معاصر"
  ],
  "answer": 0,
  "explain": "الرسالة المعاصرة للحدث تُعد مصدرًا أوليًا."
 },
 {
  "id": "history-06",
  "subject": "history",
  "type": "mcq",
  "diff": "easy",
  "concept": "المصدر الثانوي",
  "q": "أي مما يأتي مصدر ثانوي؟",
  "options": [
   "كتاب يحلل أحداثًا سابقة",
   "عملة قديمة من الفترة المدروسة",
   "معاهدة وُقّعت وقت الحدث"
  ],
  "answer": 0,
  "explain": "الدراسة اللاحقة التي تحلل المصادر مصدر ثانوي."
 },
 {
  "id": "history-07",
  "subject": "history",
  "type": "mcq",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "أنسب سؤال نبدأ به عند فحص وثيقة تاريخية:",
  "options": [
   "من كتبها ومتى ولماذا؟",
   "ما لون الورق فقط؟",
   "كم صفحة فيها؟"
  ],
  "answer": 0,
  "explain": "المصدر والسياق أساس التحليل."
 },
 {
  "id": "history-08",
  "subject": "history",
  "type": "tf",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "قد يكون المصدر نفسه أوليًا أو ثانويًا بحسب سؤال البحث.",
  "answer": true,
  "explain": "التصنيف يعتمد على علاقة المصدر بالفترة المدروسة وسؤال الباحث."
 },
 {
  "id": "history-09",
  "subject": "history",
  "type": "tf",
  "diff": "easy",
  "concept": "التجسيد الفني",
  "q": "الصورة الفنية المتخيلة لحدث قديم دليل مباشر على شكله الفعلي.",
  "answer": false,
  "explain": "التجسيد الفني تصور وليس وثيقة."
 },
 {
  "id": "history-10",
  "subject": "history",
  "type": "fill",
  "diff": "easy",
  "concept": "المصدر الأولي",
  "q": "الوثيقة المعاصرة للحدث تسمى مصدرًا ____.",
  "accept": [
   "أوليًا",
   "اوليا",
   "أولي",
   "اولي",
   "أولى",
   "اولى"
  ],
  "explain": "المصدر المعاصر للحدث يسمى مصدرًا أوليًا."
 },
 {
  "id": "history-11",
  "subject": "history",
  "type": "match",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "صِلي كل مصطلح بمعناه:",
  "pairs": [
   [
    "مصدر أولي",
    "وثيقة كُتبت وقت الحدث"
   ],
   [
    "مصدر ثانوي",
    "دراسة حديثة تحلل الوثائق"
   ],
   [
    "تجسيد فني",
    "لوحة متخيلة لحدث قديم"
   ],
   [
    "السياق",
    "الزمان والمكان والظروف المحيطة"
   ]
  ],
  "explain": "فهم السياق يحمينا من سوء تفسير المصادر."
 },
 {
  "id": "history-12",
  "subject": "history",
  "type": "order",
  "diff": "medium",
  "concept": "المصدر الأولي",
  "q": "رتّبي خطوات تحليل مصدر تاريخي:",
  "items": [
   "أحدد نوع المصدر",
   "أحدد كاتبه وتاريخه",
   "أقرأ المضمون بانتباه",
   "أقارنه بمصدر آخر",
   "أكتب استنتاجًا مدعومًا بالدليل"
  ],
  "explain": "نبدأ بالتعريف بالمصدر وننتهي بالاستنتاج المبني على الدليل."
 },
 {
  "id": "history-13",
  "subject": "history",
  "type": "apply",
  "diff": "medium",
  "concept": "التجسيد الفني",
  "q": "وجدتِ صورة مولّدة بالذكاء الاصطناعي لقلعة قديمة. كيف تستخدمينها في بحثك؟",
  "options": [
   "أذكر أنها تجسيد فني ولا أعدّها دليلًا",
   "أعدّها وثيقة أصلية",
   "أخفي أنها مولّدة"
  ],
  "answer": 0,
  "explain": "الصورة المولّدة توضيح متخيَّل ولا تثبت هيئة القلعة."
 },
 {
  "id": "history-14",
  "subject": "history",
  "type": "hots",
  "diff": "hard",
  "concept": "المصدر الأولي",
  "q": "كتب مؤرخ روايته بعد مئة عام من الحدث، وكتب شاهد عيان رسالة وقت الحدث. أيهما أقرب لأن يكون مصدرًا أوليًا؟",
  "options": [
   "رسالة شاهد العيان",
   "رواية المؤرخ اللاحقة",
   "كلاهما بالدرجة نفسها"
  ],
  "answer": 0,
  "explain": "المصدر الأولي معاصر للحدث."
 },
 {
  "id": "history-15",
  "subject": "history",
  "type": "hots",
  "diff": "hard",
  "concept": "المصدر الثانوي",
  "q": "لماذا نحتاج إلى أكثر من مصدر قبل الحكم على حدث تاريخي؟",
  "options": [
   "لأن المصادر قد تختلف في الزاوية والدقة فنوازن بينها",
   "لأن مصدرًا واحدًا لا يمكن قراءته",
   "لتكثير عدد الصفحات"
  ],
  "answer": 0,
  "explain": "المقارنة بين المصادر تقلل خطر الانحياز والخطأ."
 },
 {
  "id": "geography-01",
  "subject": "geography",
  "type": "mcq",
  "diff": "easy",
  "concept": "مفتاح الخريطة",
  "q": "ما وظيفة مفتاح الخريطة؟",
  "options": [
   "تفسير الرموز",
   "تغيير الاتجاهات",
   "إلغاء المسافات"
  ],
  "answer": 0,
  "explain": "المفتاح يوضح معنى الرموز."
 },
 {
  "id": "geography-02",
  "subject": "geography",
  "type": "mcq",
  "diff": "easy",
  "concept": "الاتجاهات",
  "q": "الجهة المقابلة للشمال:",
  "options": [
   "الشرق",
   "الغرب",
   "الجنوب"
  ],
  "answer": 2,
  "explain": "الجنوب مقابل الشمال."
 },
 {
  "id": "geography-03",
  "subject": "geography",
  "type": "mcq",
  "diff": "medium",
  "concept": "الموقع النسبي",
  "q": "الموقع النسبي يوصف بواسطة:",
  "options": [
   "الوقت فقط",
   "علاقته بمكان آخر",
   "العمر"
  ],
  "answer": 1,
  "explain": "نقارن المكان بمكان مرجعي."
 },
 {
  "id": "geography-04",
  "subject": "geography",
  "type": "mcq",
  "diff": "medium",
  "concept": "مفتاح الخريطة",
  "q": "قبل تفسير خريطة نتحقق من:",
  "options": [
   "الاتجاه والمفتاح",
   "لون القلم فقط",
   "عنوان المدرسة"
  ],
  "answer": 0,
  "explain": "الاتجاه والمفتاح يساعدان على قراءة الخريطة."
 },
 {
  "id": "geography-05",
  "subject": "geography",
  "type": "mcq",
  "diff": "easy",
  "concept": "الاتجاهات",
  "q": "الجهة التي تشرق منها الشمس غالبًا هي:",
  "options": [
   "الشرق",
   "الغرب",
   "الجنوب"
  ],
  "answer": 0,
  "explain": "تشرق الشمس من جهة الشرق."
 },
 {
  "id": "geography-06",
  "subject": "geography",
  "type": "image",
  "diff": "easy",
  "concept": "الاتجاهات",
  "q": "إذا كان الشمال إلى الأعلى، فأي سهم يشير إلى الجنوب؟",
  "options": [
   {
    "g": "arrow:down",
    "t": "سهم إلى الأسفل"
   },
   {
    "g": "arrow:up",
    "t": "سهم إلى الأعلى"
   },
   {
    "g": "arrow:right",
    "t": "سهم إلى اليمين"
   }
  ],
  "answer": 0,
  "explain": "الجنوب مقابل الشمال، فهو إلى الأسفل."
 },
 {
  "id": "geography-07",
  "subject": "geography",
  "type": "mcq",
  "diff": "medium",
  "concept": "الاتجاهات",
  "q": "أي أداة تساعد على تحديد الاتجاهات؟",
  "options": [
   "البوصلة",
   "المسطرة",
   "المنقلة"
  ],
  "answer": 0,
  "explain": "البوصلة تشير إلى الشمال."
 },
 {
  "id": "geography-08",
  "subject": "geography",
  "type": "tf",
  "diff": "easy",
  "concept": "الاتجاهات",
  "q": "الشمال والجنوب جهتان متقابلتان.",
  "answer": true,
  "explain": "الجنوب مقابل الشمال."
 },
 {
  "id": "geography-09",
  "subject": "geography",
  "type": "tf",
  "diff": "medium",
  "concept": "مفتاح الخريطة",
  "q": "مفتاح الخريطة وُضع للزينة فقط.",
  "answer": false,
  "explain": "المفتاح يفسّر معنى الرموز والألوان."
 },
 {
  "id": "geography-10",
  "subject": "geography",
  "type": "fill",
  "diff": "easy",
  "concept": "الاتجاهات",
  "q": "الجهة المقابلة للغرب هي ____.",
  "accept": [
   "الشرق"
  ],
  "explain": "الشرق مقابل الغرب."
 },
 {
  "id": "geography-11",
  "subject": "geography",
  "type": "match",
  "diff": "medium",
  "concept": "الاتجاهات",
  "q": "صِلي كل اختصار بالجهة التي يدل عليها على الخرائط العربية:",
  "pairs": [
   [
    "ش",
    "الشمال"
   ],
   [
    "ج",
    "الجنوب"
   ],
   [
    "ق",
    "الشرق"
   ],
   [
    "غ",
    "الغرب"
   ]
  ],
  "explain": "الاختصارات الشائعة: ش شمال، ج جنوب، ق شرق، غ غرب."
 },
 {
  "id": "geography-12",
  "subject": "geography",
  "type": "order",
  "diff": "medium",
  "concept": "مفتاح الخريطة",
  "q": "رتّبي خطوات قراءة الخريطة:",
  "items": [
   "أقرأ عنوان الخريطة",
   "أحدد اتجاه الشمال",
   "أقرأ مفتاح الخريطة",
   "أحدد الموقع المطلوب"
  ],
  "explain": "العنوان ثم الاتجاه ثم المفتاح ثم الموقع."
 },
 {
  "id": "geography-13",
  "subject": "geography",
  "type": "image",
  "diff": "medium",
  "concept": "مفتاح الخريطة",
  "q": "أي رمز يمثل نهرًا في مفتاح خريطتنا التعليمية؟",
  "options": [
   {
    "g": "sym:river",
    "t": "خط أزرق متعرج"
   },
   {
    "g": "sym:road",
    "t": "خط رمادي متقطع"
   },
   {
    "g": "sym:school",
    "t": "رمز مبنى"
   }
  ],
  "answer": 0,
  "explain": "في خريطتنا التعليمية يرمز الخط الأزرق المتعرج إلى النهر."
 },
 {
  "id": "geography-14",
  "subject": "geography",
  "type": "apply",
  "diff": "medium",
  "concept": "الموقع النسبي",
  "q": "على خريطة الشمال فيها إلى الأعلى: المستشفى إلى يمين المدرسة. موقع المستشفى بالنسبة إلى المدرسة:",
  "options": [
   "شرقها",
   "غربها",
   "جنوبها"
  ],
  "answer": 0,
  "explain": "اليمين هو الشرق عندما يكون الشمال إلى الأعلى."
 },
 {
  "id": "geography-15",
  "subject": "geography",
  "type": "hots",
  "diff": "hard",
  "concept": "الاتجاهات",
  "q": "لماذا قد نقع في خطأ إذا قرأنا خريطة دون تحديد اتجاه الشمال؟",
  "options": [
   "لأننا لن نعرف الجهات الصحيحة للأماكن",
   "لأن الألوان تتغير",
   "لأن الخريطة تتحرك"
  ],
  "answer": 0,
  "explain": "اتجاه الشمال مرجع لتحديد الجهات الأخرى."
 },
 {
  "id": "digital-01",
  "subject": "digital",
  "type": "mcq",
  "diff": "easy",
  "concept": "الخوارزمية",
  "q": "الخوارزمية هي:",
  "options": [
   "خطوات محددة",
   "صورة فقط",
   "رقم عشوائي"
  ],
  "answer": 0,
  "explain": "الخوارزمية مجموعة خطوات لحل مهمة."
 },
 {
  "id": "digital-02",
  "subject": "digital",
  "type": "mcq",
  "diff": "easy",
  "concept": "التسلسل",
  "q": "بعد إدخال رقمين بغرض الجمع، الخطوة التالية:",
  "options": [
   "إغلاق البرنامج",
   "طباعة رابط",
   "جمع الرقمين"
  ],
  "answer": 2,
  "explain": "المعالجة هنا هي الجمع."
 },
 {
  "id": "digital-03",
  "subject": "digital",
  "type": "mcq",
  "diff": "medium",
  "concept": "تصحيح الخطأ",
  "q": "تصحيح الأخطاء يعني:",
  "options": [
   "تجاهل النتائج",
   "اختبار وتعديل التعليمات",
   "إضافة ألوان فقط"
  ],
  "answer": 1,
  "explain": "نختبر ونراجع التعليمات."
 },
 {
  "id": "digital-04",
  "subject": "digital",
  "type": "mcq",
  "diff": "medium",
  "concept": "تصحيح الخطأ",
  "q": "في موقع تعليمي لا يعمل زره:",
  "options": [
   "نختبر الوظيفة ونصلحها",
   "ننشر دون اختبار",
   "نحذف المحتوى"
  ],
  "answer": 0,
  "explain": "اختبار الوظيفة جزء أساسي."
 },
 {
  "id": "digital-05",
  "subject": "digital",
  "type": "mcq",
  "diff": "easy",
  "concept": "الخوارزمية",
  "q": "أي مثال يمثل خوارزمية؟",
  "options": [
   "وصفة لإعداد الشاي بخطوات مرتبة",
   "صورة جميلة",
   "لون الشاشة"
  ],
  "answer": 0,
  "explain": "الخوارزمية خطوات محددة لإنجاز مهمة."
 },
 {
  "id": "digital-06",
  "subject": "digital",
  "type": "mcq",
  "diff": "medium",
  "concept": "التسلسل",
  "q": "ماذا يحدث إذا تغيّر ترتيب خطوات الخوارزمية؟",
  "options": [
   "قد يتغير الناتج أو يحدث خطأ",
   "لا شيء أبدًا",
   "تتحول إلى صورة"
  ],
  "answer": 0,
  "explain": "الترتيب جزء أساسي من صحة الخوارزمية."
 },
 {
  "id": "digital-07",
  "subject": "digital",
  "type": "mcq",
  "diff": "medium",
  "concept": "الخوارزمية",
  "q": "المدخلات في خوارزمية جمع رقمين هي:",
  "options": [
   "الرقمان",
   "الناتج",
   "الشاشة"
  ],
  "answer": 0,
  "explain": "المدخلات هي البيانات التي نبدأ بها."
 },
 {
  "id": "digital-08",
  "subject": "digital",
  "type": "tf",
  "diff": "easy",
  "concept": "الخوارزمية",
  "q": "يمكن تمثيل الخوارزمية بخطوات مكتوبة أو بمخطط انسيابي.",
  "answer": true,
  "explain": "هناك أكثر من طريقة لتمثيل الخوارزمية."
 },
 {
  "id": "digital-09",
  "subject": "digital",
  "type": "tf",
  "diff": "medium",
  "concept": "التسلسل",
  "q": "الخطأ في ترتيب الخطوات لا يؤثر في ناتج الخوارزمية.",
  "answer": false,
  "explain": "ترتيب الخطوات يؤثر مباشرة في الناتج."
 },
 {
  "id": "digital-10",
  "subject": "digital",
  "type": "fill",
  "diff": "easy",
  "concept": "تصحيح الخطأ",
  "q": "اكتشاف الأخطاء وإصلاحها يسمى تصحيح ____.",
  "accept": [
   "الأخطاء",
   "الاخطاء",
   "خطأ",
   "خطا"
  ],
  "explain": "نسمّي ذلك تصحيح الأخطاء."
 },
 {
  "id": "digital-11",
  "subject": "digital",
  "type": "match",
  "diff": "medium",
  "concept": "التسلسل",
  "q": "صِلي كل مصطلح بمعناه في خوارزمية جمع رقمين:",
  "pairs": [
   [
    "مدخلات",
    "الرقمان المراد جمعهما"
   ],
   [
    "معالجة",
    "جمع الرقمين"
   ],
   [
    "مخرجات",
    "عرض الناتج"
   ],
   [
    "تسلسل",
    "ترتيب الخطوات منطقيًا"
   ]
  ],
  "explain": "مدخلات ثم معالجة ثم مخرجات، بترتيب منطقي."
 },
 {
  "id": "digital-12",
  "subject": "digital",
  "type": "order",
  "diff": "medium",
  "concept": "التسلسل",
  "q": "رتّبي خوارزمية تحضير شطيرة:",
  "items": [
   "أحضر الخبز",
   "أضع الحشو على الخبز",
   "أغطيها بشريحة خبز ثانية",
   "أقدّمها"
  ],
  "explain": "الترتيب المنطقي ضروري لنجاح الخوارزمية."
 },
 {
  "id": "digital-13",
  "subject": "digital",
  "type": "apply",
  "diff": "medium",
  "concept": "التسلسل",
  "q": "كتبتِ الخطوات: (١) اعرض الناتج (٢) اجمع الرقمين (٣) أدخل الرقمين. ما الخطأ؟",
  "options": [
   "ترتيب الخطوات غير منطقي",
   "لا يوجد خطأ",
   "الأرقام قليلة"
  ],
  "answer": 0,
  "explain": "يجب إدخال الرقمين أولًا ثم جمعهما ثم عرض الناتج."
 },
 {
  "id": "digital-14",
  "subject": "digital",
  "type": "apply",
  "diff": "medium",
  "concept": "تصحيح الخطأ",
  "q": "برنامج يجمع ٢ + ٣ ويعرض ٦. ما الإجراء المناسب؟",
  "options": [
   "أراجع التعليمات وأختبر مجددًا",
   "أترك الناتج كما هو",
   "أحذف البرنامج"
  ],
  "answer": 0,
  "explain": "تصحيح الأخطاء يعتمد على المراجعة والاختبار."
 },
 {
  "id": "digital-15",
  "subject": "digital",
  "type": "hots",
  "diff": "hard",
  "concept": "الخوارزمية",
  "q": "لماذا يُفضَّل تقسيم المهمة الكبيرة إلى خطوات صغيرة عند كتابة خوارزمية؟",
  "options": [
   "لأنه يسهّل فهمها واختبارها وإصلاحها",
   "لأنه يجعل البرنامج أبطأ دائمًا",
   "لأنه يمنع التسلسل"
  ],
  "answer": 0,
  "explain": "الخطوات الصغيرة أسهل في الفهم والاختبار."
 },
 {
  "id": "art-01",
  "subject": "art",
  "type": "mcq",
  "diff": "easy",
  "concept": "التوازن",
  "q": "التوازن البصري يعني:",
  "options": [
   "توزيع العناصر بطريقة مستقرة",
   "ملء كل الفراغ",
   "استخدام لون واحد فقط"
  ],
  "answer": 0,
  "explain": "يشير التوازن إلى استقرار التكوين."
 },
 {
  "id": "art-02",
  "subject": "art",
  "type": "mcq",
  "diff": "easy",
  "concept": "التباين",
  "q": "ما التباين؟",
  "options": [
   "تكرار مطابق",
   "منع الألوان",
   "اختلاف يبرز العناصر"
  ],
  "answer": 2,
  "explain": "التباين يميز العناصر."
 },
 {
  "id": "art-03",
  "subject": "art",
  "type": "mcq",
  "diff": "medium",
  "concept": "التكرار",
  "q": "التكرار يؤدي غالبًا إلى:",
  "options": [
   "فقد المعنى دائمًا",
   "إيقاع بصري",
   "إلغاء التكوين"
  ],
  "answer": 1,
  "explain": "يمكن أن يخلق التكرار إيقاعًا وتنظيمًا."
 },
 {
  "id": "art-04",
  "subject": "art",
  "type": "mcq",
  "diff": "medium",
  "concept": "التباين",
  "q": "من الأفضل في تصميم تعليمي:",
  "options": [
   "الوضوح والتباين",
   "نص غير مقروء",
   "صور عشوائية"
  ],
  "answer": 0,
  "explain": "الوضوح يدعم التعلم."
 },
 {
  "id": "art-05",
  "subject": "art",
  "type": "mcq",
  "diff": "easy",
  "concept": "التوازن",
  "q": "التوازن المتماثل (المتناظر) يعني:",
  "options": [
   "توزيع عناصر متشابهة على جانبي محور",
   "وضع كل العناصر في زاوية",
   "استخدام لون واحد"
  ],
  "answer": 0,
  "explain": "التماثل توازن عناصر متشابهة على جانبي المحور."
 },
 {
  "id": "art-06",
  "subject": "art",
  "type": "mcq",
  "diff": "easy",
  "concept": "التباين",
  "q": "من أدوات الفنان لإبراز عنصر مهم:",
  "options": [
   "التباين في اللون أو الحجم",
   "إخفاء العنصر",
   "تصغير كل شيء"
  ],
  "answer": 0,
  "explain": "التباين يلفت النظر إلى العنصر."
 },
 {
  "id": "art-07",
  "subject": "art",
  "type": "mcq",
  "diff": "medium",
  "concept": "التوازن",
  "q": "المساحة الفارغة في التكوين تفيد في:",
  "options": [
   "منح العين راحة وتوجيه النظر",
   "إفساد التكوين دائمًا",
   "إلغاء الألوان"
  ],
  "answer": 0,
  "explain": "المساحات الفارغة تنظم النظر وتساعد على القراءة."
 },
 {
  "id": "art-08",
  "subject": "art",
  "type": "tf",
  "diff": "easy",
  "concept": "التكرار",
  "q": "التكرار المنظم لشكل ما قد يصنع إيقاعًا بصريًا.",
  "answer": true,
  "explain": "التكرار يخلق إيقاعًا."
 },
 {
  "id": "art-09",
  "subject": "art",
  "type": "tf",
  "diff": "medium",
  "concept": "التباين",
  "q": "التباين بين لونين متقاربين جدًا يبرز العنصر بقوة.",
  "answer": false,
  "explain": "كلما اقترب اللونان قلّ التباين."
 },
 {
  "id": "art-10",
  "subject": "art",
  "type": "fill",
  "diff": "easy",
  "concept": "التباين",
  "q": "اختلاف اللون أو الحجم لإبراز عنصر يسمى ____.",
  "accept": [
   "التباين",
   "تباين"
  ],
  "explain": "هذا هو التباين."
 },
 {
  "id": "art-11",
  "subject": "art",
  "type": "match",
  "diff": "medium",
  "concept": "التوازن",
  "q": "صِلي كل مبدأ بأثره:",
  "pairs": [
   [
    "التوازن",
    "إحساس بالاستقرار"
   ],
   [
    "التباين",
    "اختلاف يبرز العنصر"
   ],
   [
    "التكرار",
    "إيقاع بصري"
   ],
   [
    "المساحة الفارغة",
    "راحة للعين"
   ]
  ],
  "explain": "لكل مبدأ بصري أثر على المتلقي."
 },
 {
  "id": "art-12",
  "subject": "art",
  "type": "order",
  "diff": "medium",
  "concept": "التوازن",
  "q": "رتّبي خطوات تصميم ملصق:",
  "items": [
   "أحدد فكرة الملصق وهدفه",
   "أرسم تخطيطًا أوليًا للعناصر",
   "أوزع العناصر وأحقق التوازن",
   "ألوّن وأراجع الوضوح"
  ],
  "explain": "التخطيط قبل التلوين يضمن تكوينًا متوازنًا."
 },
 {
  "id": "art-13",
  "subject": "art",
  "type": "image",
  "diff": "medium",
  "concept": "التباين",
  "q": "أي زوج ألوان يحقق أعلى تباين؟",
  "options": [
   {
    "g": "swatch:#0b2a4a,#ffe28a",
    "t": "أزرق داكن وأصفر فاتح"
   },
   {
    "g": "swatch:#2e7d32,#388e3c",
    "t": "أخضران متقاربان"
   },
   {
    "g": "swatch:#c62828,#b71c1c",
    "t": "أحمران متقاربان"
   }
  ],
  "answer": 0,
  "explain": "الداكن مع الفاتح يعطي تباينًا واضحًا."
 },
 {
  "id": "art-14",
  "subject": "art",
  "type": "apply",
  "diff": "medium",
  "concept": "التباين",
  "q": "ملصق عليه نص فاتح صغير على خلفية فاتحة. كيف نحسّن قراءته؟",
  "options": [
   "نزيد التباين بين النص والخلفية",
   "نصغّر النص أكثر",
   "نضيف زخارف فوق النص"
  ],
  "answer": 0,
  "explain": "التباين والحجم المناسب يحسنان القراءة."
 },
 {
  "id": "art-15",
  "subject": "art",
  "type": "hots",
  "diff": "hard",
  "concept": "التوازن",
  "q": "لماذا قد يعطي التكوين المتماثل إحساسًا بالهدوء؟",
  "options": [
   "لأن توزيع العناصر على جانبي المحور متشابه فيعطي استقرارًا",
   "لأنه بلا ألوان",
   "لأنه يخلو من العناصر"
  ],
  "answer": 0,
  "explain": "التماثل يعطي إحساسًا بالتوازن والاستقرار."
 },
 {
  "id": "pe-01",
  "subject": "pe",
  "type": "mcq",
  "diff": "easy",
  "concept": "الإحماء",
  "q": "هدف الإحماء:",
  "options": [
   "الاستعداد التدريجي",
   "زيادة الخطر",
   "إلغاء الراحة"
  ],
  "answer": 0,
  "explain": "الإحماء يساعد على الاستعداد للنشاط."
 },
 {
  "id": "pe-02",
  "subject": "pe",
  "type": "mcq",
  "diff": "easy",
  "concept": "التهيئة الآمنة",
  "q": "أين نمارس النشاط؟",
  "options": [
   "مكان مزدحم وخطر",
   "دون إشراف",
   "مكان مناسب وتحت إشراف"
  ],
  "answer": 2,
  "explain": "المكان الآمن والإشراف مهمان."
 },
 {
  "id": "pe-03",
  "subject": "pe",
  "type": "mcq",
  "diff": "medium",
  "concept": "التهيئة الآمنة",
  "q": "عند ممارسة لعبة جماعية:",
  "options": [
   "تجاهلي القواعد",
   "اتبعي القواعد وتعاوني",
   "ادفعي الآخرين"
  ],
  "answer": 1,
  "explain": "احترام القواعد والتعاون مهمان."
 },
 {
  "id": "pe-04",
  "subject": "pe",
  "type": "mcq",
  "diff": "medium",
  "concept": "التوقف عند الألم",
  "q": "عند ألم مفاجئ:",
  "options": [
   "توقفي وأخبري المعلمة",
   "استمري",
   "لا تخبري أحدًا"
  ],
  "answer": 0,
  "explain": "سلامة الطالبة أولًا."
 },
 {
  "id": "pe-05",
  "subject": "pe",
  "type": "mcq",
  "diff": "easy",
  "concept": "التهيئة الآمنة",
  "q": "أي لباس مناسب للنشاط البدني؟",
  "options": [
   "ملابس مريحة وحذاء رياضي",
   "حذاء بكعب عالٍ",
   "ملابس ضيقة تقيّد الحركة"
  ],
  "answer": 0,
  "explain": "الملابس المريحة والحذاء المناسب يحميان من الإصابة."
 },
 {
  "id": "pe-06",
  "subject": "pe",
  "type": "mcq",
  "diff": "easy",
  "concept": "التهيئة الآمنة",
  "q": "من أسباب شرب الماء أثناء النشاط:",
  "options": [
   "تعويض السوائل التي يفقدها الجسم بالتعرق",
   "تقليل الحركة",
   "إيقاف التنفس"
  ],
  "answer": 0,
  "explain": "الجسم يفقد سوائل أثناء الحركة فنحتاج إلى تعويضها."
 },
 {
  "id": "pe-07",
  "subject": "pe",
  "type": "mcq",
  "diff": "medium",
  "concept": "الإحماء",
  "q": "أي ترتيب أنسب لحصة النشاط؟",
  "options": [
   "إحماء ثم نشاط ثم تهدئة",
   "نشاط ثم إحماء فقط",
   "تهدئة ثم إحماء"
  ],
  "answer": 0,
  "explain": "نبدأ بإحماء وننتهي بتهدئة."
 },
 {
  "id": "pe-08",
  "subject": "pe",
  "type": "tf",
  "diff": "easy",
  "concept": "التهيئة الآمنة",
  "q": "يجب تجاهل تعليمات المعلمة إذا كنا نعرف اللعبة جيدًا.",
  "answer": false,
  "explain": "تعليمات المعلمة مهمة للسلامة دائمًا."
 },
 {
  "id": "pe-09",
  "subject": "pe",
  "type": "tf",
  "diff": "easy",
  "concept": "الإحماء",
  "q": "التهدئة بعد النشاط تساعد الجسم على العودة تدريجيًا إلى حالته الطبيعية.",
  "answer": true,
  "explain": "التهدئة تخفض الجهد بالتدريج."
 },
 {
  "id": "pe-10",
  "subject": "pe",
  "type": "fill",
  "diff": "easy",
  "concept": "الإحماء",
  "q": "نبدأ الحصة بتمارين ____ لتهيئة الجسم.",
  "accept": [
   "الإحماء",
   "الاحماء",
   "إحماء",
   "احماء"
  ],
  "explain": "الإحماء يهيئ الجسم للجهد."
 },
 {
  "id": "pe-11",
  "subject": "pe",
  "type": "match",
  "diff": "medium",
  "concept": "الإحماء",
  "q": "صِلي كل عادة بفائدتها:",
  "pairs": [
   [
    "الإحماء",
    "تهيئة الجسم قبل الجهد"
   ],
   [
    "التهدئة",
    "عودة تدريجية بعد الجهد"
   ],
   [
    "شرب الماء",
    "تعويض السوائل"
   ],
   [
    "اتباع القواعد",
    "سلامة وتعاون"
   ]
  ],
  "explain": "هذه عادات تحمي الجسم وتحسن التعلم."
 },
 {
  "id": "pe-12",
  "subject": "pe",
  "type": "order",
  "diff": "medium",
  "concept": "التهيئة الآمنة",
  "q": "رتّبي خطوات حصة نشاط آمنة:",
  "items": [
   "أنتبه لتعليمات المعلمة",
   "أرتدي ملابس وحذاء مناسبين",
   "أؤدي الإحماء",
   "أمارس النشاط",
   "أؤدي تمارين التهدئة"
  ],
  "explain": "السلامة تبدأ بالاستماع وتنتهي بتهدئة الجسم."
 },
 {
  "id": "pe-13",
  "subject": "pe",
  "type": "apply",
  "diff": "medium",
  "concept": "التهيئة الآمنة",
  "q": "سقط حبل القفز على الأرض في ممر الحركة. ما التصرف المناسب؟",
  "options": [
   "أرفعه وأضعه في مكانه أو أخبر المعلمة",
   "أتركه لتتعثر زميلتي",
   "أركله بعيدًا"
  ],
  "answer": 0,
  "explain": "إزالة الخطر تحمي الجميع."
 },
 {
  "id": "pe-14",
  "subject": "pe",
  "type": "apply",
  "diff": "easy",
  "concept": "التوقف عند الألم",
  "q": "رأيتِ زميلتك تبكي لأنها تعثرت وسقطت. ما التصرف المناسب؟",
  "options": [
   "أخبر المعلمة فورًا وأساعدها بهدوء",
   "أضحك عليها",
   "أكمل اللعب"
  ],
  "answer": 0,
  "explain": "إبلاغ المعلمة ومساعدة الزميلة يحققان السلامة."
 },
 {
  "id": "pe-15",
  "subject": "pe",
  "type": "hots",
  "diff": "hard",
  "concept": "التهيئة الآمنة",
  "q": "لماذا يختلف النشاط المناسب من طالبة إلى أخرى؟",
  "options": [
   "لأن العمر والحالة الصحية يختلفان فتراعى الاحتياجات الفردية",
   "لأن القواعد تتغير يوميًا",
   "لأن النشاط لا فائدة منه"
  ],
  "answer": 0,
  "explain": "النشاط المناسب يراعي العمر والحالة الصحية."
 },
 {
  "id": "life-01",
  "subject": "life",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأولوية",
  "q": "أول خطوة لتنظيم الوقت:",
  "options": [
   "كتابة المهام",
   "إلغاء الدراسة",
   "العمل دون خطة"
  ],
  "answer": 0,
  "explain": "تحديد المهام أساس التخطيط."
 },
 {
  "id": "life-02",
  "subject": "life",
  "type": "mcq",
  "diff": "easy",
  "concept": "التقدير الزمني",
  "q": "الخطة الواقعية تشمل:",
  "options": [
   "مهام بلا زمن",
   "وقتًا للمهام والراحة",
   "وقتًا غير محدود"
  ],
  "answer": 1,
  "explain": "تخصيص زمن وراحة يجعل الخطة واقعية."
 },
 {
  "id": "life-03",
  "subject": "life",
  "type": "mcq",
  "diff": "medium",
  "concept": "المراجعة",
  "q": "إذا تغيّر الموعد:",
  "options": [
   "نتجاهل الأمر",
   "نلغي الهدف",
   "نراجع الخطة"
  ],
  "answer": 2,
  "explain": "المراجعة تساعد على التكيف."
 },
 {
  "id": "life-04",
  "subject": "life",
  "type": "mcq",
  "diff": "medium",
  "concept": "الأولوية",
  "q": "الأولوية ترتبط بـ:",
  "options": [
   "أهمية المهمة وموعدها",
   "لون الورقة",
   "ترتيب عشوائي"
  ],
  "answer": 0,
  "explain": "تؤثر الأهمية والموعد في ترتيب المهام."
 },
 {
  "id": "life-05",
  "subject": "life",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأولوية",
  "q": "أي مما يأتي أداة مفيدة في تنظيم الوقت؟",
  "options": [
   "جدول أسبوعي",
   "تأجيل كل شيء",
   "ترك المهام للنهاية"
  ],
  "answer": 0,
  "explain": "الجدول يساعد على رؤية المهام وتوزيع الوقت."
 },
 {
  "id": "life-06",
  "subject": "life",
  "type": "mcq",
  "diff": "easy",
  "concept": "الأولوية",
  "q": "المهمة العاجلة هي:",
  "options": [
   "مهمة موعدها قريب",
   "مهمة بلا موعد",
   "مهمة لا نرغب فيها"
  ],
  "answer": 0,
  "explain": "العجلة ترتبط بقرب الموعد."
 },
 {
  "id": "life-07",
  "subject": "life",
  "type": "mcq",
  "diff": "medium",
  "concept": "التقدير الزمني",
  "q": "لمهمة تحتاج إلى ساعة، تكون الخطة الواقعية:",
  "options": [
   "نخصص لها وقتًا كافيًا مع فترة احتياط",
   "نخصص دقيقة واحدة",
   "لا نخصص وقتًا"
  ],
  "answer": 0,
  "explain": "التقدير الواقعي مع احتياط يقلل التوتر."
 },
 {
  "id": "life-08",
  "subject": "life",
  "type": "tf",
  "diff": "easy",
  "concept": "التقدير الزمني",
  "q": "الراحة جزء من خطة الوقت الجيدة.",
  "answer": true,
  "explain": "الخطة المتوازنة تتضمن راحة."
 },
 {
  "id": "life-09",
  "subject": "life",
  "type": "tf",
  "diff": "easy",
  "concept": "الأولوية",
  "q": "كل المهام لها الأولوية نفسها دائمًا.",
  "answer": false,
  "explain": "تختلف المهام في أهميتها وموعدها."
 },
 {
  "id": "life-10",
  "subject": "life",
  "type": "fill",
  "diff": "medium",
  "concept": "المراجعة",
  "q": "نراجع الخطة ونعدّلها عند تغيّر ____.",
  "accept": [
   "الموعد",
   "الظروف",
   "المواعيد",
   "الظروف"
  ],
  "explain": "المراجعة تجعل الخطة مرنة."
 },
 {
  "id": "life-11",
  "subject": "life",
  "type": "match",
  "diff": "hard",
  "concept": "الأولوية",
  "q": "صِلي كل نوع من المهام بالتصرف المناسب:",
  "pairs": [
   [
    "مهمة مهمة وعاجلة",
    "أبدأ بها أولًا"
   ],
   [
    "مهمة مهمة وغير عاجلة",
    "أضع لها موعدًا في خطتي"
   ],
   [
    "مهمة عاجلة وأقل أهمية",
    "أنجزها بعد الأهم أو أستعين بمن يساعد"
   ],
   [
    "مهمة غير مهمة وغير عاجلة",
    "أؤجلها أو أحذفها"
   ]
  ],
  "explain": "هذا التصنيف يساعد على ترتيب الأولويات."
 },
 {
  "id": "life-12",
  "subject": "life",
  "type": "order",
  "diff": "medium",
  "concept": "الأولوية",
  "q": "رتّبي خطوات التخطيط ليوم دراسي:",
  "items": [
   "أكتب كل المهام",
   "أحدد الأولويات",
   "أقدّر الوقت لكل مهمة",
   "أضع الجدول وأتابعه"
  ],
  "explain": "نحصر المهام ثم نرتبها ثم نقدّر الزمن ثم ننفذ."
 },
 {
  "id": "life-13",
  "subject": "life",
  "type": "apply",
  "diff": "medium",
  "concept": "الأولوية",
  "q": "لديك ثلاث مهام: واجب غدًا (ساعة)، مراجعة اختبار بعد أسبوع (ساعتان)، ترتيب غرفتك (نصف ساعة). بأي مهمة تبدئين؟",
  "options": [
   "الواجب",
   "المراجعة",
   "ترتيب الغرفة"
  ],
  "answer": 0,
  "explain": "الواجب موعده الأقرب."
 },
 {
  "id": "life-14",
  "subject": "life",
  "type": "apply",
  "diff": "medium",
  "concept": "المراجعة",
  "q": "تأخرتِ في إنجاز مهمة. أفضل خطوة:",
  "options": [
   "أعدّل الجدول وأحدد وقتًا بديلًا",
   "أتخلى عن كل الخطة",
   "ألوم الوقت"
  ],
  "answer": 0,
  "explain": "المراجعة والتعديل يعيدان الخطة إلى مسارها."
 },
 {
  "id": "life-15",
  "subject": "life",
  "type": "hots",
  "diff": "hard",
  "concept": "التقدير الزمني",
  "q": "كيف يقلل تقدير الوقت بواقعية من الضغط والتوتر؟",
  "options": [
   "لأنه يمنع تكديس المهام في وقت ضيق",
   "لأنه يزيد عدد المهام",
   "لأنه يلغي الراحة"
  ],
  "answer": 0,
  "explain": "الخطة الواقعية تمنع الاستعجال والتراكم."
 },
 {
  "id": "special-01",
  "subject": "special",
  "type": "mcq",
  "diff": "easy",
  "concept": "دائرة",
  "q": "اختاري الدائرة.",
  "options": [
   "○",
   "□",
   "△"
  ],
  "answer": 0,
  "explain": "هذه دائرة."
 },
 {
  "id": "special-02",
  "subject": "special",
  "type": "mcq",
  "diff": "easy",
  "concept": "مربع",
  "q": "اختاري المربع.",
  "options": [
   "△",
   "○",
   "□"
  ],
  "answer": 2,
  "explain": "هذا مربع."
 },
 {
  "id": "special-03",
  "subject": "special",
  "type": "mcq",
  "diff": "medium",
  "concept": "مثلث",
  "q": "كم ضلعًا للمثلث؟",
  "options": [
   "خمسة",
   "ثلاثة",
   "أربعة"
  ],
  "answer": 1,
  "explain": "المثلث له ثلاثة أضلاع."
 },
 {
  "id": "special-04",
  "subject": "special",
  "type": "mcq",
  "diff": "medium",
  "concept": "مربع",
  "q": "أي شكل له أربعة أضلاع متساوية وزوايا قائمة؟",
  "options": [
   "□ مربع",
   "○ دائرة",
   "△ مثلث"
  ],
  "answer": 0,
  "explain": "المربع يحقق الصفتين."
 },
 {
  "id": "special-05",
  "subject": "special",
  "type": "image",
  "diff": "easy",
  "concept": "مثلث",
  "q": "اختاري المثلث.",
  "options": [
   {
    "g": "triangle",
    "t": "مثلث"
   },
   {
    "g": "circle",
    "t": "دائرة"
   },
   {
    "g": "square",
    "t": "مربع"
   }
  ],
  "answer": 0,
  "explain": "أحسنتِ! هذا هو المثلث."
 },
 {
  "id": "special-06",
  "subject": "special",
  "type": "image",
  "diff": "easy",
  "concept": "مربع",
  "q": "اختاري المربع.",
  "options": [
   {
    "g": "circle",
    "t": "دائرة"
   },
   {
    "g": "square",
    "t": "مربع"
   },
   {
    "g": "triangle",
    "t": "مثلث"
   }
  ],
  "answer": 1,
  "explain": "أحسنتِ! هذا هو المربع."
 },
 {
  "id": "special-07",
  "subject": "special",
  "type": "image",
  "diff": "easy",
  "concept": "دائرة",
  "q": "اختاري الدائرة.",
  "options": [
   {
    "g": "square",
    "t": "مربع"
   },
   {
    "g": "triangle",
    "t": "مثلث"
   },
   {
    "g": "circle",
    "t": "دائرة"
   }
  ],
  "answer": 2,
  "explain": "أحسنتِ! هذه هي الدائرة."
 },
 {
  "id": "special-08",
  "subject": "special",
  "type": "mcq",
  "diff": "easy",
  "concept": "مربع",
  "q": "كم ضلعًا للمربع؟",
  "options": [
   "أربعة",
   "ثلاثة",
   "واحد"
  ],
  "answer": 0,
  "explain": "للمربع أربعة أضلاع."
 },
 {
  "id": "special-09",
  "subject": "special",
  "type": "tf",
  "diff": "easy",
  "concept": "دائرة",
  "q": "الدائرة لها أضلاع مستقيمة.",
  "answer": false,
  "explain": "الدائرة مستديرة ولا أضلاع لها."
 },
 {
  "id": "special-10",
  "subject": "special",
  "type": "tf",
  "diff": "easy",
  "concept": "مثلث",
  "q": "المثلث له ثلاثة أضلاع.",
  "answer": true,
  "explain": "المثلث له ثلاثة أضلاع."
 },
 {
  "id": "special-11",
  "subject": "special",
  "type": "match",
  "diff": "easy",
  "concept": "دائرة",
  "q": "صِلي كل رمز باسمه:",
  "pairs": [
   [
    "○",
    "دائرة"
   ],
   [
    "□",
    "مربع"
   ],
   [
    "△",
    "مثلث"
   ]
  ],
  "explain": "أحسنتِ! الرموز: ○ دائرة، □ مربع، △ مثلث."
 },
 {
  "id": "special-12",
  "subject": "special",
  "type": "order",
  "diff": "medium",
  "concept": "مثلث",
  "q": "رتّبي الأشكال من الأقل أضلاعًا إلى الأكثر:",
  "items": [
   "دائرة (بلا أضلاع)",
   "مثلث (٣ أضلاع)",
   "مربع (٤ أضلاع)"
  ],
  "explain": "الدائرة بلا أضلاع ثم المثلث ثم المربع."
 },
 {
  "id": "special-13",
  "subject": "special",
  "type": "mcq",
  "diff": "easy",
  "concept": "دائرة",
  "q": "عجلة السيارة تشبه الشكل:",
  "options": [
   "دائرة",
   "مربع",
   "مثلث"
  ],
  "answer": 0,
  "explain": "العجلة مستديرة كالدائرة."
 },
 {
  "id": "special-14",
  "subject": "special",
  "type": "apply",
  "diff": "easy",
  "concept": "مربع",
  "q": "نافذة الصف على شكل مربع. أي شكل تختارين لرسمها؟",
  "options": [
   "مربع",
   "دائرة",
   "مثلث"
  ],
  "answer": 0,
  "explain": "المربع يشبه النافذة."
 },
 {
  "id": "special-15",
  "subject": "special",
  "type": "image",
  "diff": "medium",
  "concept": "دائرة",
  "q": "أي شكل ليس له أضلاع ولا زوايا؟",
  "options": [
   {
    "g": "circle",
    "t": "دائرة"
   },
   {
    "g": "square",
    "t": "مربع"
   },
   {
    "g": "triangle",
    "t": "مثلث"
   }
  ],
  "answer": 0,
  "explain": "الدائرة مستديرة بلا أضلاع ولا زوايا."
 },
 {
  "id": "admin-01",
  "subject": "admin",
  "type": "mcq",
  "diff": "easy",
  "concept": "الهدف",
  "q": "هدف المشروع يحدد:",
  "options": [
   "النتيجة المطلوبة",
   "نوع الخط فقط",
   "اسم المجلد"
  ],
  "answer": 0,
  "explain": "الهدف يصف ما نريد تحقيقه."
 },
 {
  "id": "admin-02",
  "subject": "admin",
  "type": "mcq",
  "diff": "easy",
  "concept": "الجدول الزمني",
  "q": "توزيع المهام يساعد على:",
  "options": [
   "إلغاء المتابعة",
   "زيادة الغموض",
   "تنظيم المسؤوليات"
  ],
  "answer": 2,
  "explain": "من المهم أن تكون المسؤوليات واضحة."
 },
 {
  "id": "admin-03",
  "subject": "admin",
  "type": "mcq",
  "diff": "medium",
  "concept": "الجدول الزمني",
  "q": "إذا حدث تأخر في مهمة:",
  "options": [
   "نهمل الجدول",
   "نراجع الخطة والأثر",
   "نلغي التقويم"
  ],
  "answer": 1,
  "explain": "تتم مراجعة الخطة وفق التأثير."
 },
 {
  "id": "admin-04",
  "subject": "admin",
  "type": "mcq",
  "diff": "medium",
  "concept": "الهدف",
  "q": "معيار نجاح جيد يكون:",
  "options": [
   "واضحًا وقابلًا للتحقق",
   "غامضًا",
   "متغيرًا بلا سبب"
  ],
  "answer": 0,
  "explain": "المعيار القابل للتحقق يسهل التقييم."
 },
 {
  "id": "admin-05",
  "subject": "admin",
  "type": "mcq",
  "diff": "easy",
  "concept": "الهدف",
  "q": "الهدف الجيد للمشروع يكون:",
  "options": [
   "محددًا وقابلًا للقياس",
   "عامًا وغامضًا",
   "بلا موعد"
  ],
  "answer": 0,
  "explain": "الوضوح وقابلية القياس يسهّلان المتابعة."
 },
 {
  "id": "admin-06",
  "subject": "admin",
  "type": "mcq",
  "diff": "easy",
  "concept": "النطاق",
  "q": "النطاق يحدد:",
  "options": [
   "ما يشمله المشروع وما لا يشمله",
   "لون الغلاف",
   "عدد الأصدقاء"
  ],
  "answer": 0,
  "explain": "النطاق يرسم حدود المشروع."
 },
 {
  "id": "admin-07",
  "subject": "admin",
  "type": "mcq",
  "diff": "medium",
  "concept": "الجدول الزمني",
  "q": "أي مثال يمثل مهمة قابلة للتنفيذ؟",
  "options": [
   "تصميم صفحة العرض الرئيسة خلال يومين",
   "نجاح المشروع",
   "عمل أي شيء"
  ],
  "answer": 0,
  "explain": "المهمة الجيدة محددة ولها زمن."
 },
 {
  "id": "admin-08",
  "subject": "admin",
  "type": "tf",
  "diff": "easy",
  "concept": "الجدول الزمني",
  "q": "تحديد المسؤول عن كل مهمة يقلل الغموض.",
  "answer": true,
  "explain": "وضوح المسؤوليات يحسن التنفيذ."
 },
 {
  "id": "admin-09",
  "subject": "admin",
  "type": "tf",
  "diff": "medium",
  "concept": "الجدول الزمني",
  "q": "لا حاجة إلى جدول زمني في المشاريع الصغيرة.",
  "answer": false,
  "explain": "الجدول الزمني مفيد في كل المشاريع."
 },
 {
  "id": "admin-10",
  "subject": "admin",
  "type": "fill",
  "diff": "easy",
  "concept": "الهدف",
  "q": "النتيجة التي نريد تحقيقها من المشروع تسمى ____ المشروع.",
  "accept": [
   "هدف",
   "الهدف"
  ],
  "explain": "هذا هو هدف المشروع."
 },
 {
  "id": "admin-11",
  "subject": "admin",
  "type": "match",
  "diff": "medium",
  "concept": "الهدف",
  "q": "صِلي كل مفهوم بمعناه:",
  "pairs": [
   [
    "الهدف",
    "النتيجة المراد تحقيقها"
   ],
   [
    "النطاق",
    "حدود ما يشمله المشروع"
   ],
   [
    "الجدول الزمني",
    "ترتيب المهام وأوقاتها"
   ],
   [
    "معيار النجاح",
    "دليل قابل للتحقق على تحقق الهدف"
   ]
  ],
  "explain": "هذه عناصر أساسية لخطة المشروع."
 },
 {
  "id": "admin-12",
  "subject": "admin",
  "type": "order",
  "diff": "medium",
  "concept": "الهدف",
  "q": "رتّبي مراحل المشروع:",
  "items": [
   "أحدد الهدف والنطاق",
   "أقسّم العمل إلى مهام",
   "أوزع المسؤوليات والأوقات",
   "أنفذ وأتابع",
   "أقيّم النتيجة"
  ],
  "explain": "نخطط ثم ننفذ ثم نقيّم."
 },
 {
  "id": "admin-13",
  "subject": "admin",
  "type": "apply",
  "diff": "medium",
  "concept": "الجدول الزمني",
  "q": "في مشروع معرض رقمي للمدرسة، أي مهمة تأتي قبل تصميم العرض؟",
  "options": [
   "جمع الأعمال المشاركة",
   "توزيع الشهادات",
   "إغلاق المشروع"
  ],
  "answer": 0,
  "explain": "لا نصمم العرض قبل جمع محتواه."
 },
 {
  "id": "admin-14",
  "subject": "admin",
  "type": "apply",
  "diff": "medium",
  "concept": "الجدول الزمني",
  "q": "هدفك تنظيم معرض خلال شهر، لكن فريقك فقد عضوًا. أنسب إجراء:",
  "options": [
   "إعادة توزيع المهام وتعديل الجدول",
   "إلغاء الهدف",
   "إخفاء المشكلة"
  ],
  "answer": 0,
  "explain": "المرونة والمراجعة تحافظ على الهدف."
 },
 {
  "id": "admin-15",
  "subject": "admin",
  "type": "hots",
  "diff": "hard",
  "concept": "النطاق",
  "q": "ما فائدة تحديد ما لا يشمله نطاق المشروع؟",
  "options": [
   "تجنب إضافة أعمال غير مخططة تستهلك الوقت والموارد",
   "تقليل الجودة دائمًا",
   "إلغاء المسؤوليات"
  ],
  "answer": 0,
  "explain": "حدود النطاق تمنع التوسع غير المخطط."
 }
];
