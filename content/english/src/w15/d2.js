const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اقترح تصميماً أفضل', 'Suggest a better design'),
  goal: B('تقترح بديلاً بأكثر من طريقة مهذبة، وتستخدم كلمات البرمجة الكائنية الأساسية في جملة صحيحة، وتترك القرار للكاتب عندما يكون الأمر رأياً.', 'Suggest another way in several polite forms, use the basic words of object-oriented code in correct sentences, and let the author decide when it is only your opinion.'),
  learn: [
    L(B('ست طرق للاقتراح', 'Six ways to suggest'),
      B("- **Could we** split this function?\n- **What about** moving it to a new file? (+ ing)\n- **Have you considered** using a map? (+ ing)\n- **Consider** adding a test. (+ ing)\n- **It might be** cleaner **to** return early. (to + فعل)\n- **I'd suggest** renaming it. (+ ing)\n\nأربع منها يأتي بعدها **ing**: What about، Have you considered، Consider، I'd suggest.", "- **Could we** split this function?\n- **What about** moving it to a new file? (+ ing)\n- **Have you considered** using a map? (+ ing)\n- **Consider** adding a test. (+ ing)\n- **It might be** cleaner **to** return early. (to + verb)\n- **I'd suggest** renaming it. (+ ing)\n\nFour of them take **ing**: What about, Have you considered, Consider, I'd suggest."),
      'Have you considered using a map here? The lookup would be faster.',
      B('✗ Consider to add a test. الصحيح: Consider adding a test.', '✗ Consider to add a test. The correct form: Consider adding a test.')),
    L(B('رأي أم قاعدة؟ قل أيّهما', 'Opinion or rule? Say which'),
      B("- **رأي**: **I'd prefer** shorter names, **but it's up to you.**\n- **قاعدة في الفريق**: **Our style guide says** that we use camelCase.\n- **حقيقة**: **The docs say** that this method is deprecated.\n\nit's up to you: القرار لك. تقولها بصدق فقط: لا تعد إلى الموضوع بعدها.\n\nلو كان عندك دليل فضع رابطه. الرابط ينهي نقاشاً طويلاً.", "- **an opinion**: **I'd prefer** shorter names, **but it's up to you.**\n- **a team rule**: **Our style guide says** that we use camelCase.\n- **a fact**: **The docs say** that this method is deprecated.\n\nit's up to you means that you decide. Say it only if you mean it, and do not come back to the topic.\n\nIf you have a source, add the link. A link can end a long discussion."),
      "I'd prefer a shorter name, but it's up to you.",
      B('لا تلبس رأيك ثوب القاعدة: Everybody knows that… ليست دليلاً.', 'Do not make an opinion look like a rule: Everybody knows that… is not a source.')),
    L(B('كلمات البرمجة الكائنية', 'Object-oriented words'),
      B("- **interface**: وعد بما يستطيع الشيء فعله، بلا تفاصيل.\n- **abstract class**: أساس لا تنشئ منه شيئاً مباشرة.\n- **inheritance**: صنف يأخذ من صنف: Dog **inherits from** Animal.\n- **override**: تعيد كتابة دالة ورثتها.\n- **overload**: الاسم نفسه مع مدخلات مختلفة.\n\n- This class **implements** the Payment interface.\n- This method **overrides** the one in the base class.", "- **interface**: a promise about what a thing can do, with no details.\n- **abstract class**: a base that you never create directly.\n- **inheritance**: a class takes from another class: Dog **inherits from** Animal.\n- **override**: write a method again that you got from the base class.\n- **overload**: the same name with different inputs.\n\n- This class **implements** the Payment interface.\n- This method **overrides** the one in the base class."),
      'This method overrides the one in the base class, so the old check never runs.',
      B('override و overload متشابهتان في الشكل فقط. override يستبدل، و overload يضيف نسخة بمدخلات أخرى.', 'override and overload only look the same. override replaces a method, and overload adds a version with other inputs.')),
    L(B('ماذا نخفي؟ وماذا نبسّط؟', 'What do we hide? What do we make simple?'),
      B("- **encapsulation**: التفاصيل داخل الصنف، ولا يغيّرها أحد من الخارج مباشرة.\n- **abstraction**: يستعمل القارئ شيئاً بسيطاً ولا يرى ما تحته: sendEmail() تخفي عشر خطوات.\n\nفي المراجعة:\n- The balance is public, **so any code can change it**. Could we make it private?\n- This page **knows too much about** the database. Could we hide the query behind a function?", "- **encapsulation**: the details stay inside the class, and other code cannot change them directly.\n- **abstraction**: the reader uses something simple and does not see what is under it: sendEmail() hides ten steps.\n\nIn a review:\n- The balance is public, **so any code can change it**. Could we make it private?\n- This page **knows too much about** the database. Could we hide the query behind a function?"),
      'The balance is public, so any code can change it. Could we make it private?',
      B('لا تكتب bad encapsulation وحدها. قل ما قد يحدث: any code can change it.', 'Do not write only bad encapsulation. Say what can happen: any code can change it.')),
    L(B('أنماط التصميم في جملة', 'Design patterns in one sentence'),
      B("**design pattern**: حل معروف لمشكلة تتكرر:\n- **factory**: ينشئ الكائنات بدلاً منك.\n- **singleton**: نسخة واحدة فقط في البرنامج كله.\n- **adapter**: يصل بين واجهتين مختلفتين.\n- **observer**: يخبر الآخرين عندما يتغير شيء.\n\n- **This looks like a good place for** an adapter.\n- **Do we really need** a factory here? There is only one type.\n\nالسؤال الثاني أهم: أبسط حل يعمل هو الأفضل غالباً.", "**design pattern**: a known answer to a problem that comes back again and again:\n- **factory**: creates objects for you.\n- **singleton**: only one instance in the full program.\n- **adapter**: connects two different interfaces.\n- **observer**: tells the others when something changes.\n\n- **This looks like a good place for** an adapter.\n- **Do we really need** a factory here? There is only one type.\n\nThe second question matters more: the simplest thing that works is often the best."),
      'Do we really need a factory here? There is only one type of payment.',
      B('اسم النمط ليس سبباً. اشرح المشكلة التي يحلها هنا.', 'The name of a pattern is not a reason. Explain which problem it solves here.'))
  ],
  practice: [
    P('أكمل بالشكل الصحيح: Consider ___ (add) a test. / What about ___ (use) a set? / It might be easier ___ (read) it once. / Could we ___ (move) this?', 'Complete with the correct form: Consider ___ (add) a test. / What about ___ (use) a set? / It might be easier ___ (read) it once. / Could we ___ (move) this?',
      'adding / using / to read / move', 'adding / using / to read / move'),
    P('رأي أم قاعدة أم حقيقة؟ The docs say this will be removed. / I like short functions. / We agreed to write tests for every fix.', 'Opinion, rule or fact? The docs say this will be removed. / I like short functions. / We agreed to write tests for every fix.',
      'حقيقة / رأي / قاعدة في الفريق', 'fact / opinion / team rule'),
    P('override أم overload؟ دالتا print، واحدة لرقم وأخرى لنص / صنف Circle يكتب دالة area من جديد', 'override or overload? two print methods, one for a number and one for a text / the class Circle writes the area method again',
      'overload / override', 'overload / override'),
    P('اقترح الشيء نفسه (تقسيم دالة طويلة) بثلاث طرق مختلفة.', 'Suggest the same thing (splitting a long function) in three different ways.',
      "مثل: Could we split this function? / Have you considered splitting it? / It might be easier to test if we split it.", "Like: Could we split this function? / Have you considered splitting it? / It might be easier to test if we split it."),
    P('اكتب ملاحظة: كل الصفحات تتصل بخدمة الدفع مباشرة، والخدمة ستتغير الشهر القادم.', 'Write a comment: every page talks directly to the payment service, and the service will change next month.',
      'مثل: Six pages call the payment service directly. When it changes next month, we will need to edit all of them. Could we put the calls behind one function?', 'Like: Six pages call the payment service directly. When it changes next month, we will need to edit all of them. Could we put the calls behind one function?'),
    P('زميلك أضاف ثلاثة أصناف لمهمة تكفيها دالة واحدة. اكتب ملاحظة محترمة.', 'A colleague added three classes for something that one function can do. Write a respectful comment.',
      'مثل: Question: do we expect more types here? With only one type, a single function might be easier to follow.', 'Like: Question: do we expect more types here? With only one type, a single function might be easier to follow.')
  ],
  code: [
    { u: B('اقتراح والقرار لك', 'A suggestion, and you decide'), p: "Optional: have you considered ___ing ___?\nIt might ___.\nIt's up to you." },
    { u: B('خطر في التصميم', 'A design risk'), p: '___ is public, so any code can ___.\nCould we ___?' }
  ],
  words: [
    W('interface', 'واجهة: وعد بما يستطيع الكائن فعله', 'a promise about what an object can do', 'Both classes use the same interface.'),
    W('abstract class', 'صنف أساس لا يُنشأ منه كائن', 'a base class that you cannot create directly', 'Shape is an abstract class.'),
    W('inheritance', 'الوراثة', 'when a class takes code from another class', 'We use inheritance only once.'),
    W('override', 'يعيد كتابة دالة موروثة', 'to replace a method from the base class', 'We override the save method.'),
    W('overload', 'الاسم نفسه بمدخلات مختلفة', 'to give one name several kinds of input', 'You can overload this method.'),
    W('encapsulation', 'إخفاء التفاصيل داخل الصنف', 'keeping the details inside a class', 'Private fields help encapsulation.'),
    W('abstraction', 'التجريد: إظهار البسيط وإخفاء المعقد', 'showing something simple and hiding the hard parts', 'This function is a good abstraction.'),
    W('design pattern', 'نمط تصميم', 'a known answer to a common design problem', 'Which design pattern is this?')
  ],
  drills: [
    FIX('Consider to use a map here.', ['Consider using a map here.'], [B('بعد Consider يأتي الفعل بـ ing.', 'After Consider the verb takes ing.')]),
    FIX('Have you consider to split this function?', ['Have you considered splitting this function?'], [B('بعد Have التصريف الثالث، ثم فعل بـ ing.', 'After Have use the third form, and then a verb with ing.')]),
    WRITE("قل إنك تفضّل اسماً أقصر، والقرار للكاتب. ابدأ بـ I'd prefer واستخدم a shorter name و up to you.", "Say that you like a shorter name more, but the author decides. Start with I'd prefer, and use a shorter name and up to you.", ["I'd prefer a shorter name, but it's up to you.", "I would prefer a shorter name, but it's up to you.", "I'd prefer a shorter name, but it is up to you."],
      [B("صل الجملتين بـ but: but it's up to you.", "Join the two parts with but: but it's up to you.")]),
    SAY('It might be easier to test if we split it.'),
    FREE("اكتب اقتراحاً في 3 جمل أو أكثر: Have you considered مع ing، وفائدة بـ might أو would، و it's up to you. لا تكتب must ولا wrong.", "Write a suggestion in 3 sentences or more: Have you considered with ing, a benefit with might or would, and it's up to you. Do not write must or wrong.",
      "Optional: have you considered using a set here? The search might be much faster with a big list. It's up to you.",
      [SENT(3), RU('\\bhave you considered \\w+ing\\b', '`Have you considered` ثم ing', '`Have you considered` and ing'), RU('\\b(might|would)\\b', 'فائدة بـ `might` أو `would`', 'a benefit with `might` or `would`'), RU("\\bit('s| is) up to you\\b", "`it's up to you`", "`it's up to you`"), RU('\\b(must|wrong)\\b', 'بلا `must` ولا `wrong`', 'no `must` or `wrong`', { not: 1 })],
      ["Have you considered to use a set? It might be faster. It's up to you.", "This is wrong. Have you considered using a set? It might be faster. It's up to you."],
      [B('القالب الأول في قسم الكود هو الاقتراح كله.', 'The first pattern in the code section is the full suggestion.')])
  ],
  read: [
    R('Refactoring.Guru — The catalog of design patterns', 'https://refactoring.guru/design-patterns/catalog', 'اقرأ الجملة الواحدة تحت Adapter و Observer و Singleton.', 'Read about Adapter, Observer and Singleton: only the short description of each.'),
    R('Python docs — Glossary', 'https://docs.python.org/3/glossary.html', 'ابحث عن abstract base class و method، واقرأ التعريف.', 'Look up abstract base class and method, and read the definitions.'),
    R('Cambridge Grammar — Suggestions', 'https://dictionary.cambridge.org/grammar/british-grammar/suggestions', 'قارن الاقتراح القوي والمحايد. أيّها يناسب المراجعة؟', 'Compare the strong and the neutral suggestions. Which ones fit a review?')
  ],
  challenge: B('خذ دالة طويلة كتبتها أنت قديماً، وراجعها كأنها لغيرك: ثلاث ملاحظات بثلاث طرق مختلفة للاقتراح.', 'Take a long function that you wrote some time ago. Review it as if another person wrote it: three comments, with three different ways to suggest.'),
  quiz: [
    Q(B('Have you considered ___ a cache?', 'Have you considered ___ a cache?'), ['using', 'to use', 'use', 'used'], B('بعد considered يأتي الفعل بـ ing دائماً.', 'After considered the verb always takes ing.')),
    Q(B('It might be simpler ___ one query.', 'It might be simpler ___ one query.'), ['to run', 'running it', 'run', 'ran'], B('بعد الصفة simpler يأتي to ثم الفعل الأصلي.', 'After the adjective simpler we use to and the base verb.')),
    Q(B("It's up to you. المعنى:", "It's up to you. It means:"), [B('القرار لك', 'you decide'), B('يجب أن ترفع الملف إلى الخادم اليوم', 'you have to upload the file today'), B('الأمر صعب عليك', 'it is too hard for you'), B('سأقرر أنا', 'I will decide')], B('تترك القرار للكاتب، لأنه رأي وليس قاعدة.', 'You let the author decide, because it is an opinion and not a rule.')),
    Q(B('صنف Admin يعيد كتابة دالة login التي ورثها من User. هذا:', 'The class Admin writes the login method again, which it got from User. This is:'), ['override', 'overload', 'encapsulation', 'a singleton'], B('يستبدل الدالة الموروثة بنسخة أخرى: override.', 'It replaces the method from the base class: override.')),
    Q(B('كل كود في البرنامج يستطيع تغيير رصيد الحساب مباشرة. المشكلة في:', 'Any code in the program can change the balance directly. The problem is with:'), ['encapsulation', 'overloading', 'naming', 'the factory'], B('التفاصيل مكشوفة خارج الصنف، ويجب أن تُخفى داخله.', 'The details are open to everybody, and they should stay inside the class.')),
    Q(B('أيّ جملة تقدم دليلاً لا رأياً؟', 'Which sentence gives a source, and not an opinion?'), ['The docs say this method will be removed in version 5.', 'Everybody knows that this method is really old and bad.', "I don't like this method.", 'This feels wrong.'], B('يمكن لأيّ شخص أن يفتح التوثيق ويتأكد بنفسه.', 'Anybody can open the docs and check it.')),
    T(B('أكمل بكلمة واحدة: Dog inherits ___ Animal.', 'Complete with one word: Dog inherits ___ Animal.'), ['from'], B('الفعل inherit يأتي معه دائماً from: يرث من شيء.', 'The verb inherit goes with from.')),
    T(B('أكمل بـ ing: What about ___ (move) this check to the top?', 'Complete with ing: What about ___ (move) this check to the top?'), ['moving'], B('about حرف جر، فالفعل بعده بـ ing: moving.', 'about is a preposition, so the verb takes ing: moving.')),
    O(B('رتّب الاقتراح:', 'Put the suggestion in order:'), ['Optional:', 'have you considered splitting this function?', 'It might be easier to test.', "It's up to you."], B('الأهمية، ثم الاقتراح، ثم الفائدة، ثم القرار له.', 'The label, the suggestion, the benefit, and then the author decides.'))
  ]
};
