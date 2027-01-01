// Sections of python.html: the 48-week (12-month) journey, the term bank, the cheat sheets, the automation projects,
// the common errors and the library. Section types: journey/pyterms (and viewlink) (assets/js/code-app.js),
// sheets/lessons/cards (assets/js/sections.js). Sheets, projects and errors live in content/sections/python-ref.js.
SECTIONS.add({
  page: 'python', id: 'journey', order: 1, type: 'journey', open: true,
  title: { ar: 'رحلة الـ 12 شهراً', en: 'The 12-month journey' }, nav: { ar: 'رحلة 12 شهراً', en: '12-month journey' },
  intro: {
    ar: 'كل يوم بالترتيب نفسه: **افهم** الشرح وأمثلته (وشغّل الأمثلة المجاورة ▶ داخل الصفحة نفسها)، و**ابنِ** بيدك على جهازك، و**احفظ** مصطلحات اليوم، و**اقرأ** من المصادر الرسمية، وفي الآخر **اختبار قصير**. يُفتح اليوم التالي عندما تتم مهامك وتجيب عن 60% إجابة صحيحة، واليوم السادس مراجعة ومشروع واختبار أسبوعي يجب أن تجتازه بـ 70%.\n\nكُتبت الرحلة على أساس كتب Python والويب المعروفة (أتمتة العمل اليومي، والـ APIs، والبيانات، والـ DevOps، والذكاء الاصطناعي)، لكن كل الشروح والأمثلة مكتوبة من جديد هنا، والمصادر التي نحيلك إليها كلها مجانية ورسمية. يُحفظ تقدّمك في المتصفح، وإن أنشأت حساباً يُحفظ على الإنترنت.',
    en: 'Every day follows the same order: **understand** the explanation and its examples (run the ones marked ▶ right on the page), **build** it yourself on your computer, **learn** the day’s terms, **read** from the official sources, and finish with a **short quiz**. The next day opens when your tasks are done and 60% of the answers are right; day 6 is a review, a project and a weekly test you pass at 70%.\n\nThe journey is planned around the well-known Python and web books (automating daily work, APIs, data, DevOps and AI), but every explanation and example here is written from scratch, and every source we send you to is free and official. Your progress is saved in the browser, and online when you have an account.'
  },
  rhythm: [{ ar: '⏱ الشهور 1–3: 3 ساعات في اليوم (ساعة التكثيف ⚡ إضافية)', en: '⏱ Months 1–3: 3 hours a day (plus the ⚡ intensive hour)' }, { ar: '⏱ 30 دقيقة: افهم', en: '⏱ 30 min: understand' }, { ar: '⏱ 50 دقيقة: ابنِ', en: '⏱ 50 min: build' }, { ar: '⏱ 15 دقيقة: مصطلحات', en: '⏱ 15 min: terms' },
    { ar: '⏱ 15 دقيقة: اقرأ', en: '⏱ 15 min: read' }, { ar: '⏱ 10 دقائق: الاختبار', en: '⏱ 10 min: quiz' }]
});

SECTIONS.add({
  page: 'python', id: 'terms', order: 2, type: 'pyterms',
  title: { ar: 'بنك المصطلحات', en: 'The term bank' }, nav: { ar: 'المصطلحات', en: 'Terms' },
  desc: { ar: 'كل مصطلح تعلّمته في الرحلة بمعناه ومثاله، مقسّمة حسب الشهور. اضغط على رقم الأسبوع لترجع إلى درسه.', en: 'Every term from the journey with its meaning and an example, grouped by month. Click the week number to go back to its lesson.' }
});

SECTIONS.add({
  page: 'python', id: 'library', order: 6, type: 'viewlink', view: 'library', track: 'python',
  title: { ar: 'المكتبة', en: 'The library' }, nav: { ar: 'المكتبة', en: 'Library' },
  desc: {
    ar: 'مصادر مجانية فقط: توثيق Python الرسمي، وكتب نشرها أصحابها مجاناً على مواقعهم (مثل Automate the Boring Stuff وThink Python وEloquent JavaScript)، ودورات وتمارين وأدوات، بالعربية والإنجليزية. بجوار كل مصدر كُتب ما تقرؤه منه تحديداً. علّم ما أتممته.',
    en: 'Free sources only: the official Python docs, books their authors publish for free on their sites (such as Automate the Boring Stuff, Think Python and Eloquent JavaScript), courses, exercises and tools, in Arabic and English. Each one says exactly what to read. Tick what you finish.'
  }
});
