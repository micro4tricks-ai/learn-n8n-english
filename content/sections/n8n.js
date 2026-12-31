// Sections of n8n.html: the 48-week (12-month) journey, the worked examples, the term bank and the pointers to the
// cheat sheets, the library, the other journeys and the error messages. The journey, examples and term sections are
// filled by assets/js/n8n-app.js from assets/js/n8n-data.js.
SECTIONS.add({
  page: 'n8n', id: 'journey', order: 1, type: 'journey', eager: true, open: true,
  title: { ar: 'رحلة الـ 12 شهراً', en: 'The 12-month journey' }, nav: { ar: 'رحلة 12 شهراً', en: '12-month journey' },
  intro: {
    ar: 'كل يوم بالترتيب نفسه: **افهم** الشرح وأمثلته، و**ابنِ** بيدك، و**احفظ** مصطلحات اليوم، و**اقرأ** من المصادر، وفي الآخر **اختبار قصير**. يُفتح اليوم التالي عندما تتم مهامك وتجيب إجابة صحيحة عن 60% من الأسئلة. واليوم السادس مراجعة ومشروع واختبار أسبوعي.',
    en: 'Every day follows the same order: **understand** the explanation and its examples, **build** by hand, **memorize** the day\'s terms, **read** from the sources, and finish with a **short quiz**. The next day opens when you finish your tasks and get 60% of the questions right. Day six is review, a project and a weekly test.'
  },
  rhythm: [{ ar: '⏱ الشهور 1–3: 3 ساعات في اليوم (ساعة التكثيف ⚡ إضافية)', en: '⏱ Months 1–3: 3 hours a day (plus the ⚡ intensive hour)' }, { ar: '⏱ 30 دقيقة: افهم', en: '⏱ 30 min: understand' }, { ar: '⏱ 50 دقيقة: ابنِ', en: '⏱ 50 min: build' },
    { ar: '⏱ 15 دقيقة: مصطلحات', en: '⏱ 15 min: terms' }, { ar: '⏱ 15 دقيقة: اقرأ', en: '⏱ 15 min: read' }, { ar: '⏱ 10 دقائق: الاختبار', en: '⏱ 10 min: the quiz' }],
  note: { ar: 'يُحفظ تقدّمك في المتصفح. وإن أنشأت حساباً بالبريد الإلكتروني، يُحفظ على الإنترنت وتتابع من أي جهاز.', en: 'Your progress is saved in the browser. If you create an account with your email, it\'s saved online and you can continue on any device.' }
});

SECTIONS.add({
  page: 'n8n', id: 'examples', order: 2, type: 'examples', eager: true,
  title: { ar: 'أمثلة محلولة', en: 'Worked examples' },
  desc: {
    ar: 'Workflows حقيقية من سوق العمل، ولكل منها: المشكلة التي يحلها، والعقد بالترتيب، والخطوات، والكود أو الـ Expressions المهمة. افتح أي مثال وابنِه من الصفر دون النظر إلى الحل، ثم قارن.',
    en: 'Real workflows from real client work. Each one shows the problem it solves, the nodes in order, the steps, and the key code or expressions. Open any example and build it from scratch without looking at the solution, then compare.'
  }
});

SECTIONS.add({
  page: 'n8n', id: 'terms', order: 3, type: 'terms', eager: true,
  title: { ar: 'بنك المصطلحات', en: 'Glossary' }, nav: { ar: 'المصطلحات', en: 'Glossary' }
});

// plan.js writes this one (the link to the cheat sheets)
SECTIONS.add({
  page: 'n8n', id: 'ref', order: 4, type: 'sheetsref', eager: true, track: 'n8n',
  title: { ar: 'مرجع سريع', en: 'Quick reference' }
});

SECTIONS.add({
  page: 'n8n', id: 'library', order: 5, type: 'viewlink', eager: true, view: 'library', track: 'n8n',
  title: { ar: 'المكتبة', en: 'Library' },
  desc: {
    ar: 'قرابة 300 مصدر مجاني: توثيق n8n الرسمي لكل node، وكتب ودورات JavaScript وPython وSQL، وAPIs للتجربة، والخوادم والأمان، والذكاء الاصطناعي، والعمل الحر، بالعربية والإنجليزية. بجوار كل مصدر كُتب ما تقرؤه منه تحديداً، كي لا تضيّع وقتك في فصول لا تحتاج إليها. صفِّ بالقسم أو المستوى أو اللغة، وعلّم ما أتممته. كل الروابط لمواقع رسمية أو كتب نشرها أصحابها مجاناً.',
    en: 'About 300 free resources: the official n8n docs for every node, books and courses on JavaScript, Python and SQL, practice APIs, servers and security, AI, and freelancing — in Arabic and English. Each one tells you exactly what to read, so you don\'t waste time on chapters you don\'t need yet. Filter by section, level or language, and mark what you finish. Every link goes to an official site or a book its authors published for free.'
  }
});

// plan.js writes this one (the links to the other journeys)
SECTIONS.add({
  page: 'n8n', id: 'tracks', order: 6, type: 'journeys', eager: true, track: 'n8n',
  title: { ar: 'رحلات أخرى', en: 'Other journeys' }
});

SECTIONS.add({
  page: 'n8n', id: 'errors', order: 7, type: 'viewlink', eager: true, view: 'errors', track: 'n8n',
  title: { ar: 'رسائل أخطاء ستقابلها', en: 'Error messages you\'ll meet' }, nav: { ar: 'الأخطاء', en: 'Errors' },
  desc: {
    ar: 'أشهر الأخطاء في n8n واللغات، ومعناها، وسببها الغالب، وطريقة الحل. اقرأ الرسالة الإنجليزية كاملة قبل أن تبحث عن حل.',
    en: 'The most common errors in n8n and the languages: what they mean, their usual cause, and the fix. Read the full English message before searching for a solution.'
  }
});
