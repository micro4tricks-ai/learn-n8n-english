// Sections of english.html: the 48-week (12-month) journey, the grammar and review quizzes, the worked readings, the
// vocabulary bank, the phrase templates, the grammar rules, the references and the pointers to the library, the other
// journeys and the error messages. They are filled by assets/js/english-app.js from assets/js/english-data.js.
SECTIONS.add({
  page: 'english', id: 'journey', order: 1, type: 'journey', eager: true, open: true,
  title: { ar: 'رحلة الـ 12 شهراً', en: 'The 12-month journey' }, nav: { ar: 'رحلة 12 شهراً', en: '12-month journey' },
  intro: {
    ar: 'كل يوم بالترتيب نفسه: **افهم** القاعدة بأمثلة، و**تمرّن** بيدك، و**احفظ** كلمات اليوم وانطقها، و**اقرأ واستمع** من المصادر، وفي الآخر **اختبار قصير**. يُفتح اليوم التالي عندما تتم مهامك وتجيب إجابة صحيحة عن 60% من الأسئلة. واليوم السادس مراجعة ومشروع واختبار أسبوعي.',
    en: 'Every day follows the same order: **understand** the rule with examples, **practice** by hand, **memorize** the day\'s words and say them out loud, **read and listen** from the sources, and finish with a **short quiz**. The next day opens when you finish your tasks and get 60% of the questions right. Day six is review, a project and a weekly test.'
  },
  rhythm: [{ ar: '⏱ الشهور 1–3: 3 ساعات في اليوم (ساعة التكثيف ⚡ إضافية)', en: '⏱ Months 1–3: 3 hours a day (plus the ⚡ intensive hour)' }, { ar: '⏱ 30 دقيقة: افهم', en: '⏱ 30 min: understand' }, { ar: '⏱ 40 دقيقة: تمرّن', en: '⏱ 40 min: practice' },
    { ar: '⏱ 20 دقيقة: كلمات ونطق', en: '⏱ 20 min: words and pronunciation' }, { ar: '⏱ 20 دقيقة: اقرأ واستمع', en: '⏱ 20 min: read and listen' }, { ar: '⏱ 10 دقائق: الاختبار', en: '⏱ 10 min: the quiz' }],
  note: { ar: 'يُحفظ تقدّمك في المتصفح. وإن أنشأت حساباً بالبريد الإلكتروني، يُحفظ على الإنترنت وتتابع من أي جهاز.', en: 'Your progress is saved in the browser. If you create an account with your email, it\'s saved online and you can continue on any device.' }
});

SECTIONS.add({
  page: 'english', id: 'quiz', order: 2, type: 'quiz', eager: true,
  title: { ar: 'اختبارات', en: 'Quizzes' },
  desc: {
    ar: 'اختر إجابة وستعرف فوراً إن كانت صحيحة أم خاطئة، ولماذا. السؤال الذي تخطئ فيه تجده في تبويب «أسئلة أخطأت فيها»، فارجع إليه بعد يوم.',
    en: 'Pick an answer and you\'ll see right away whether it\'s right or wrong, and why. Questions you get wrong show up in the “The ones I got wrong” tab, so come back to them after a day.'
  }
});

SECTIONS.add({
  page: 'english', id: 'reading', order: 3, type: 'reading', eager: true,
  title: { ar: 'نصوص محلولة', en: 'Worked texts' },
  desc: {
    ar: 'نصوص قصيرة مثل التي ستقابلها في العمل تماماً: رسالة خطأ، وصفحة توثيق، وREADME، وتقرير bug، وبريد من عميل، ورسالة في Slack. اقرأ النص الإنجليزي أولاً وحاول فهمه بنفسك، ثم افتح الكلمات المهمة والترجمة وأجب عن الأسئلة.',
    en: 'Short texts exactly like the ones you\'ll meet at work: an error message, a docs page, a README, a bug report, a client email and a Slack thread. Read the English first and try to understand it on your own, then open the key words and the explanation and answer the questions.'
  }
});

SECTIONS.add({
  page: 'english', id: 'terms', order: 4, type: 'terms', eager: true,
  title: { ar: 'بنك المفردات', en: 'Vocabulary bank' }, nav: { ar: 'المفردات', en: 'Vocabulary' }
});

SECTIONS.add({
  page: 'english', id: 'phrases', order: 5, type: 'phrases', eager: true,
  title: { ar: 'جمل جاهزة', en: 'Ready-made sentences' }, nav: { ar: 'جمل جاهزة', en: 'Sentences' },
  desc: {
    ar: 'قوالب جاهزة تنسخها وتكمّلها لكل موقف في العمل: تشرح كوداً، أو تسأل، أو تبلّغ عن bug، أو تكتب لعميل، أو تتحدث في اجتماع أو مقابلة.',
    en: 'Ready-made templates to copy and complete for every work situation: explaining code, asking for help, reporting a bug, writing to a client, or speaking in a meeting or an interview.'
  }
});

SECTIONS.add({
  page: 'english', id: 'grammar', order: 6, type: 'grammar', eager: true,
  title: { ar: 'قواعد المبرمج', en: 'Grammar for developers' }, nav: { ar: 'قواعد المبرمج', en: 'Grammar' },
  desc: {
    ar: 'قواعد الإنجليزية التي يحتاجها المبرمج، مقسّمة حسب الموضوع: أقسام الكلام، والأزمنة، وتركيب الجملة، والأفعال ذات القواعد الخاصة، وعلامات الترقيم، والأخطاء الشائعة عند المتحدثين بالعربية، والكتابة الواضحة. لكل قاعدة شرح ومثال خاطئ ومثال صحيح، وفي الآخر اختبار قواعد.',
    en: 'The English grammar a programmer needs, by topic: parts of speech, tenses, sentence structure, verbs with special rules, punctuation, common mistakes by Arabic speakers, and clear writing. Each rule has an explanation, a wrong example and a right one, with a grammar quiz at the end.'
  }
});

SECTIONS.add({
  page: 'english', id: 'library', order: 7, type: 'viewlink', eager: true, view: 'library', track: 'english',
  title: { ar: 'المكتبة', en: 'Library' },
  desc: {
    ar: 'قرابة 300 مصدر: قواميس بالنطق، وكتابة تقنية، وقواعد، وبودكاست وقنوات، ومدونات هندسية للقراءة، وكلمات، ومحادثة، واختبارات مستوى، ومقابلات وعمل. بجوار كل مصدر كُتب فيمَ تستخدمه تحديداً. صفِّ بالقسم أو المستوى، وعلّم ما أتممته.',
    en: 'About 300 resources: dictionaries with pronunciation, technical writing, grammar, podcasts and channels, engineering blogs to read, vocabulary, speaking, level tests, and interviews and jobs. Each one says exactly what to use it for. Filter by section or level, and mark what you finish.'
  }
});

// plan.js writes this one (the links to the other journeys and the English cheat sheets)
SECTIONS.add({
  page: 'english', id: 'tracks', order: 8, type: 'journeys', eager: true, track: 'english',
  title: { ar: 'رحلات أخرى', en: 'Other journeys' }
});

SECTIONS.add({
  page: 'english', id: 'errors', order: 9, type: 'viewlink', eager: true, view: 'errors', track: 'english',
  title: { ar: 'رسائل الأخطاء وأكواد HTTP', en: 'Error messages and HTTP codes' }, nav: { ar: 'رسائل الأخطاء', en: 'Error messages' },
  desc: {
    ar: 'أشهر رسائل الأخطاء في Python وJavaScript وGit والـ Terminal، وأكواد HTTP التي ترجع من أي API. لكل رسالة: معناها، وسببها الشائع، والكلمة الإنجليزية المهمة فيها، وأحياناً الحل. اختر المجموعة من التبويبات.',
    en: 'The most common error messages in Python, JavaScript, Git and the terminal, plus the HTTP codes any API sends back. For each message: what it means, the usual cause, the key English word in it, and sometimes the fix. Pick a group from the tabs.'
  }
});

SECTIONS.add({
  page: 'english', id: 'refs', order: 10, type: 'refs', eager: true,
  title: { ar: 'المراجع', en: 'References' },
  desc: {
    ar: 'المصادر التي بُني عليها محتوى الصفحة: القواعد، والمصطلحات، والكتابة التقنية، ورسائل الأخطاء، وأكواد HTTP، وGit، ومستويات اللغة. كل الروابط لمواقعها الأصلية وتُفتح في تبويب جديد.',
    en: 'The sources this page\'s content is built on: grammar, vocabulary, technical writing, error messages, HTTP codes, Git and language levels. Every link goes to the original site and opens in a new tab.'
  }
});
