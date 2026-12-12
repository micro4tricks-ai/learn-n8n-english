// Sections of n8n.html: the 48-week (12-month) journey, the worked examples, the term bank and the pointers to the
// cheat sheets, the library, the other journeys and the error messages. The journey, examples and term sections are
// filled by assets/js/n8n-app.js from assets/js/n8n-data.js.
SECTIONS.add({
  page: 'n8n', id: 'journey', order: 1, type: 'journey', eager: true, open: true,
  title: { ar: 'رحلة الـ 12 شهر', en: 'The 12-month journey' }, nav: { ar: 'رحلة 12 شهر', en: '12-month journey' },
  intro: {
    ar: 'كل يوم على نفس الترتيب: **افهم** الشرح وأمثلته، و**ابني** بإيدك، و**احفظ** مصطلحات اليوم، و**اقرا** من المصادر، وفي الآخر **اختبار قصير**. اليوم اللي بعده بيفتح لما تخلّص مهامك وتجاوب صح على 60% من الأسئلة. واليوم السادس مراجعة ومشروع واختبار أسبوعي.',
    en: 'Every day follows the same order: **understand** the explanation and its examples, **build** by hand, **memorize** the day\'s terms, **read** from the sources, and finish with a **short quiz**. The next day opens when you finish your tasks and get 60% of the questions right. Day six is review, a project and a weekly test.'
  },
  rhythm: [{ ar: '⏱ الشهور 1–3: 3 ساعات في اليوم (ساعة التكثيف ⚡ زيادة)', en: '⏱ Months 1–3: 3 hours a day (plus the ⚡ intensive hour)' }, { ar: '⏱ 30 دقيقة: افهم', en: '⏱ 30 min: understand' }, { ar: '⏱ 50 دقيقة: ابني', en: '⏱ 50 min: build' },
    { ar: '⏱ 15 دقيقة: مصطلحات', en: '⏱ 15 min: terms' }, { ar: '⏱ 15 دقيقة: اقرا', en: '⏱ 15 min: read' }, { ar: '⏱ 10 دقايق: الاختبار', en: '⏱ 10 min: the quiz' }],
  note: { ar: 'تقدّمك بيتحفظ في المتصفح. ولو عملت حساب بالإيميل، بيتحفظ أونلاين وتكمّل من أي جهاز.', en: 'Your progress is saved in the browser. If you create an account with your email, it\'s saved online and you can continue on any device.' }
});

SECTIONS.add({
  page: 'n8n', id: 'examples', order: 2, type: 'examples', eager: true,
  title: { ar: 'أمثلة محلولة', en: 'Worked examples' },
  desc: {
    ar: 'Workflows حقيقية من شغل السوق، ولكل واحد: بيحل مشكلة إيه، والنودات بالترتيب، والخطوات، والكود أو الـ Expressions المهمة. افتح أي مثال وابنيه من الصفر من غير ما تبص على الحل، وبعدين قارن.',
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
    ar: 'قرابة 300 مصدر مجاني: توثيق n8n الرسمي لكل node، وكتب وكورسات JavaScript وPython وSQL، وAPIs للتجربة، والسيرفرات والأمان، والذكاء الاصطناعي، والعمل الحر، بالعربي والإنجليزي. جنب كل مصدر مكتوب تقرا منه إيه بالظبط، عشان متضيعش وقت في فصول مش محتاجها. فلتر بالقسم أو المستوى أو اللغة، وعلّم اللي خلّصته. كل الروابط لمواقع رسمية أو كتب أصحابها نشروها مجانًا.',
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
  title: { ar: 'رسائل أخطاء هتقابلها', en: 'Error messages you\'ll meet' }, nav: { ar: 'الأخطاء', en: 'Errors' },
  desc: {
    ar: 'أشهر الأخطاء في n8n واللغات، معناها، سببها الغالب، وطريقة الحل. اقرا الرسالة الإنجليزي كاملة قبل ما تدور على حل.',
    en: 'The most common errors in n8n and the languages: what they mean, their usual cause, and the fix. Read the full English message before searching for a solution.'
  }
});
