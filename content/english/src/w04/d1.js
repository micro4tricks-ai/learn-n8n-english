const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أنواع البيانات والمقارنة', 'Data types and comparing'),
  goal: B('تقرأ سطر كود بصوت عالٍ بالإنجليزية، وتسمّي نوع كل قيمة، وتقارن بين شيئين.', 'Read a line of code aloud in English, name the type of each value, and compare two things.'),
  learn: [
    L(B('أربعة أنواع بأسمائها', 'Four types by name'),
      B('- **string** (نص): `"Sara"`\n- **integer** (عدد صحيح): `30`\n- **float** (عدد فيه كسر): `9.99`\n- **boolean** (صواب أو خطأ): `True`\n\nنقول: `name` **is a** string. / `age` **holds an** integer.', '- **string** (text): `"Sara"`\n- **integer** (a whole number): `30`\n- **float** (a number with a decimal part): `9.99`\n- **boolean** (true or false): `True`\n\nWe say: `name` **is a** string. / `age` **holds an** integer.'),
      'age = 30          # an integer\nprice = 9.99      # a float\nname = "Sara"     # a string\nis_admin = False  # a boolean',
      B('`"30"` بين علامتي تنصيص نص وليس عدداً: it is a string, not an integer.', '`"30"` with quotation marks is text, not a number: it is a string, not an integer.')),
    L(B('كيف تُقرأ الرموز؟', 'How do you read the symbols?'),
      B('- `=` **is set to** (إسناد قيمة)\n- `==` **is equal to**، و `!=` **is not equal to**\n- `>` **is greater than**، و `<` **is less than**\n- `>=` **is greater than or equal to**\n- `+ - * /` **plus, minus, times, divided by**', '- `=` **is set to** (it gives a value)\n- `==` **is equal to**, and `!=` **is not equal to**\n- `>` **is greater than**, and `<` **is less than**\n- `>=` **is greater than or equal to**\n- `+ - * /` **plus, minus, times, divided by**'),
      'total = price * 2   "total is set to price times two"\nage >= 18           "age is greater than or equal to eighteen"\nname != ""          "name is not equal to an empty string"',
      B('`=` و `==` مختلفان: الأول يعطي قيمة، والثاني يسأل هل القيمتان متساويتان.', '`=` and `==` are different: the first gives a value, and the second asks if two values are the same.')),
    L(B('المقارنة: faster than و more reliable than', 'Comparing: faster than, more reliable than'),
      B('- صفة قصيرة: + **er**: fast → fast**er**، big → big**ger**\n- آخرها y: easy → eas**ier**\n- صفة طويلة: **more** + الصفة: **more** useful\n- وبعدها دائماً **than**: Python is easier **than** C.\n- شاذ: good → **better**، bad → **worse**', '- a short adjective: + **er**: fast → fast**er**, big → big**ger**\n- ends in y: easy → eas**ier**\n- a long adjective: **more** + the adjective: **more** useful\n- then always **than**: Python is easier **than** C.\n- irregular: good → **better**, bad → **worse**'),
      'The new page is faster than the old one.\nThis tool is more useful than that one.',
      B('واحدة فقط من الاثنتين: "more faster" خطأ، والصحيح faster.', 'Use only one of the two: "more faster" is wrong. Say faster.')),
    L(B('الأول بين الجميع: the fastest', 'Number one of all: the fastest'),
      B('- صفة قصيرة: **the** + **est**: the fast**est** query\n- صفة طويلة: **the most** + الصفة: the most important file\n- شاذ: **the best**، **the worst**\n\nوللتساوي: **as** fast **as**. وللنفي: **not as** fast **as**.', '- a short adjective: **the** + **est**: the fast**est** query\n- a long adjective: **the most** + the adjective: the most important file\n- irregular: **the best**, **the worst**\n\nFor two equal things: **as** fast **as**. For the negative: **not as** fast **as**.'),
      'This is the slowest page on the site.\nThe tablet is not as fast as the laptop.',
      B('لا تنسَ the: the best way، وليس best way وحدها.', 'Do not forget the: the best way, not only "best way".')),
    L(B('أعداد بالكلام', 'Saying numbers'),
      B('- `9.99` **nine point nine nine**\n- `0.5` **zero point five**\n- `1,000` **one thousand**، و `1,000,000` **one million**\n- `25%` **twenty-five percent**\n- `-3` **minus three**\n\nالنقطة في الأعداد **point**، وفي أسماء الملفات والمواقع **dot**.', '- `9.99` **nine point nine nine**\n- `0.5` **zero point five**\n- `1,000` **one thousand**, and `1,000,000` **one million**\n- `25%` **twenty-five percent**\n- `-3` **minus three**\n\nThe mark in a number is **point**. In file names and websites it is **dot**.'),
      'version 3.12 = "version three point twelve"\nindex.html = "index dot H T M L"',
      B('الفاصلة في الإنجليزية للآلاف، والنقطة للكسر: 1,500 ألف وخمسمئة، و 1.500 واحد ونصف.', 'In English the comma is for thousands and the point is for decimals: 1,500 is one thousand five hundred, and 1.500 is one and a half.'))
  ],
  practice: [
    P('ما نوع كل قيمة؟ `42` / `"42"` / `4.2` / `False` / `""`', 'What is the type of each value? `42` / `"42"` / `4.2` / `False` / `""`',
      'integer / string / float / boolean / string (نص فارغ: an empty string)', 'integer / string / float / boolean / string (an empty string)'),
    P('اقرأ بصوت عالٍ ثم اكتب ما قلته: `x = 5` / `x == 5` / `count > 10` / `price <= 99.5` / `a != b`', 'Read aloud, then write what you said: `x = 5` / `x == 5` / `count > 10` / `price <= 99.5` / `a != b`',
      'x is set to five / x is equal to five / count is greater than ten / price is less than or equal to ninety-nine point five / a is not equal to b', 'x is set to five / x is equal to five / count is greater than ten / price is less than or equal to ninety-nine point five / a is not equal to b'),
    P('اكتب صيغة المقارنة: slow, easy, big, useful, good, bad, expensive, new.', 'Write the comparing form: slow, easy, big, useful, good, bad, expensive, new.',
      'slower, easier, bigger, more useful, better, worse, more expensive, newer', 'slower, easier, bigger, more useful, better, worse, more expensive, newer'),
    P('قارن بين هاتفك وحاسوبك في 6 جمل: 3 بـ than، و2 بـ as … as، وواحدة بـ the most أو est.', 'Compare your phone and your computer in 6 sentences: 3 with than, 2 with as … as, and one with the most or est.',
      'مثل: My laptop is bigger than my phone. و My phone is not as fast as my laptop. تأكد أن than بعد كل مقارنة.', 'Like: My laptop is bigger than my phone. My phone is not as fast as my laptop. Check that than follows every comparison.'),
    P('صحّح: The new app is more fast. / She is better that me. / This is most important step. / It is the easyest way.', 'Correct: The new app is more fast. / She is better that me. / This is most important step. / It is the easyest way.',
      'faster / better than me / the most important step / the easiest way', 'faster / better than me / the most important step / the easiest way'),
    P('سجّل صوتك وأنت تقرأ: 3.14 / 1,250 / 0.75 / 50% / -8 / data.csv', 'Record yourself reading: 3.14 / 1,250 / 0.75 / 50% / -8 / data.csv',
      'three point one four / one thousand two hundred and fifty / zero point seven five / fifty percent / minus eight / data dot C S V', 'three point one four / one thousand two hundred and fifty / zero point seven five / fifty percent / minus eight / data dot C S V')
  ],
  code: [
    { u: B('صف متغيراً', 'Describe a variable'), p: '`___` is a ___. It holds ___.' },
    { u: B('قارن بين شيئين', 'Compare two things'), p: '___ is ___er than ___.\n___ is more ___ than ___.\n___ is not as ___ as ___.' }
  ],
  words: [
    W('string', 'نص في الكود', 'text in code, inside quotation marks', 'The name is a string.'),
    W('integer', 'عدد صحيح', 'a whole number, like 5 or -2', 'The age is an integer.'),
    W('float', 'عدد عشري', 'a number with a decimal part', 'The price is a float.'),
    W('boolean', 'قيمة صواب أو خطأ', 'a value that is true or false', 'is_admin is a boolean.'),
    W('data type', 'نوع البيانات', 'the kind of a value, like text or number', 'What is the data type of this value?'),
    W('operator', 'رمز عملية مثل + و ==', 'a symbol that does something with values, like + or ==', 'Which operator checks if two values are equal?'),
    W('greater than', 'أكبر من', 'bigger than; the symbol is >', 'The count is greater than ten.'),
    W('less than', 'أصغر من', 'smaller than; the symbol is <', 'The price is less than five.')
  ],
  drills: [
    FIX('The new version is more faster than the old one.', ['The new version is faster than the old one.'], [B('هل نحتاج إلى more و er معاً؟', 'Do we need more and er together?')]),
    FIX('This tool is better that the old tool.', ['This tool is better than the old tool.'], [B('ما الكلمة التي تأتي بعد المقارنة؟', 'Which word comes after a comparison?')]),
    WRITE('اقرأ هذا الشرط واكتبه بالكلمات، والعدد بالحروف: `age >= 18`', 'Read this condition and write it in words, the number too: `age >= 18`',
      ['age is greater than or equal to eighteen', 'the age is greater than or equal to eighteen', 'age is greater than or equal to 18', 'the age is greater than or equal to 18'],
      [B('جزآن: أكبر من، أو يساوي.', 'Two parts: greater than, or equal to.')], { spot: [SP('bigger|more than', 'في قراءة الكود نقول greater than.', 'When we read code we say greater than.')] }),
    SAY('The price is a float, not a string.'),
    FREE('قارن بين أداتين أو جهازين تعرفهما في 3 جمل على الأقل: جملة فيها than، وجملة فيها as … as، وجملة فيها the best أو the most أو كلمة آخرها est.', 'Compare two tools or devices that you know in 3 or more sentences: one with than, one with as … as, and one with the best, the most or a word with est.',
      'My laptop is faster than my tablet.\nThe tablet is not as heavy as the laptop.\nFor reading, the tablet is the best.',
      [SENT(3), RU('\\b(\\w+er|more \\w+|less \\w+|worse) than\\b', 'مقارنة صحيحة قبل `than`', 'A correct comparison before `than`'), RU('\\bas \\w+ as\\b', 'فيها `as … as`', 'It has `as … as`'), RU('\\bthe (best|worst|most \\w+|\\w+est)\\b', 'فيها `the best` أو `the most` أو `est`', 'It has `the best`, `the most` or `est`'),
        RU('\\bmore \\w+er\\b', 'لا تجمع بين `more` و `er`', 'Do not use `more` and `er` together', { not: 1 })],
      ['My laptop is more faster than my tablet. It is not as light as the tablet. It is the best.', 'My laptop is fast. My tablet is slow. I like them.', 'My laptop is faster that my tablet. It is as good as my phone. It is the best.'],
      [B('القالب الثاني في قسم الكود يعطيك جملتين.', 'The second pattern in the code section gives you two sentences.')])
  ],
  read: [
    R('Perfect English Grammar — Comparatives', 'https://www.perfect-english-grammar.com/comparatives.html', 'اقرأ القواعد، وحل تمريناً واحداً.', 'Read the rules and do one exercise.'),
    R('Cambridge Grammar — Bigger, biggest, more interesting', 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting', 'اقرأ جدول الصفات الشاذة فقط.', 'Read only the part about irregular adjectives.'),
    R('Python Tutorial — An informal introduction', 'https://docs.python.org/3/tutorial/introduction.html', 'اقرأ أول قسم عن الأعداد، وقل الأمثلة بصوت عالٍ.', 'Read the first section, about numbers, and say the examples aloud.')
  ],
  challenge: B('افتح أي ملف كود، واختر 5 أسطر فيها أعداد أو مقارنات، واقرأها بصوت عالٍ بالإنجليزية من دون توقف.', 'Open any code file, choose 5 lines with numbers or comparisons, and read them aloud in English without stopping.'),
  quiz: [
    Q(B('ما نوع القيمة `"100"`؟', 'What is the type of the value `"100"`?'), ['string', 'integer', 'float', 'boolean'], B('علامتا التنصيص تجعلان القيمة نصاً، ولو كان ما بينهما أرقاماً.', 'The quotation marks make it text, even when there are only digits between them.')),
    Q(B('كيف تُقرأ `count < 5`؟', 'How do you read `count < 5`?'), ['count is less than five', 'count is greater than five', 'count is set to five', 'count is equal to five'], B('الرمز `<` يعني أن الأيسر أصغر: is less than.', 'The symbol `<` says that the left side is smaller: is less than.')),
    Q(B('ما الفرق بين `=` و `==`؟', 'What is the difference between `=` and `==`?'), [B('الأول يعطي قيمة، والثاني يقارن', 'the first gives a value, the second compares'), B('الأول يقارن، والثاني يعطي قيمة', 'the first compares, the second gives a value'), B('لا فرق بينهما، وكلاهما يعطي قيمة', 'there is none, and both of them give a value'), B('الأول للنصوص، والثاني للأعداد فقط', 'the first is for text, the second for numbers')], B('x = 5 تعني is set to، و x == 5 سؤال: هل هما متساويان؟', 'x = 5 means is set to. x == 5 is a question: are the two sides equal?')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['This page is easier than that one.', 'This page is more easier than that one.', 'This page is easyer than that one.', 'This page is easier that that one.'], B('easy آخرها y فتصبح easier، وبعدها than، ومن دون more.', 'easy ends in y, so it becomes easier. than follows it, and there is no more.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['It is the most useful tool.', 'It is most useful tool.', 'It is the usefulest tool.', 'It is the more useful of all tools.'], B('useful صفة طويلة: the most useful، ومعها the دائماً.', 'useful is a long adjective: the most useful, always with the.')),
    Q(B('The tablet is not as fast as the laptop. أيهما أسرع؟', 'The tablet is not as fast as the laptop. Which one is faster?'), [B('الحاسوب المحمول', 'the laptop'), B('الجهاز اللوحي', 'the tablet'), B('سرعتهما متساوية', 'they are the same'), B('الجملة لا تقول ذلك', 'the sentence does not say')], B('not as fast as تعني أن الأول أبطأ من الثاني.', 'not as fast as means that the first one is slower than the second one.')),
    T(B('اكتب صيغة المقارنة من bad بكلمة واحدة.', 'Write the comparing form of bad in one word.'), ['worse'], B('bad صفة شاذة: bad ثم worse ثم the worst. احفظها مع good.', 'bad is irregular: bad, worse, the worst. Learn it together with good.')),
    T(B('أكمل بكلمة واحدة: 2.5 is read "two ___ five".', 'Complete with one word: 2.5 is read "two ___ five".'), ['point'], B('النقطة في الأعداد point، وفي أسماء الملفات والمواقع dot.', 'In numbers we say point. In file names and websites we say dot.')),
    O(B('رتّب قراءة السطر: `total = price * 3`', 'Put the reading of this line in order: `total = price * 3`'), ['total', 'is set to', 'price', 'times', 'three'], B('الاسم، ثم is set to للرمز `=`، ثم العملية من اليسار إلى اليمين.', 'The name, then is set to for `=`, and then the calculation from left to right.'))
  ]
};
