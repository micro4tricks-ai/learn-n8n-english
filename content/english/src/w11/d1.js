const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('العنوان والخطوات: اجعل الخطأ يتكرر عند غيرك', 'The title and the steps: make the bug happen again'),
  goal: B('تكتب تقرير خطأ من أربعة أجزاء يستطيع زميلك أن يعيد به المشكلة على جهازه في دقيقة.', 'Write a bug report with four parts, so that a colleague can see the same problem on their computer in a minute.'),
  learn: [
    L(B('الأجزاء الأربعة', 'The four parts'),
      B('1. **Title**: ماذا يحدث، وأين، ومتى\n2. **Steps to reproduce**: خطوات مرقمة تعيد الخطأ\n3. **Expected behavior**: ما كان يجب أن يحدث\n4. **Actual behavior**: ما حدث فعلاً\n\nreproduce تعني «يعيد إنتاج الخطأ». أول سؤال من أي مطوّر: **Can you reproduce it?**', '1. **Title**: what happens, where and when\n2. **Steps to reproduce**: numbered steps that make the bug happen again\n3. **Expected behavior**: what should happen\n4. **Actual behavior**: what really happens\n\nTo reproduce a bug is to make it happen again. The first question of every developer is: **Can you reproduce it?**'),
      'Title: Save button does nothing when the name is empty\nExpected: The form shows a message.\nActual: Nothing happens.',
      B('behavior في أمريكا، و behaviour في بريطانيا. اختر واحدة في مشروعك.', 'behavior is American and behaviour is British. Choose one for your project.')),
    L(B('العنوان: ماذا + أين + متى', 'The title: what + where + when'),
      B('- ✗ Login broken\n- ✗ Please help!!!\n- ✓ Login **fails with error 500** **when** the email has a plus sign\n- ✓ Total **is wrong on the invoice page when** there is a discount\n\nالمضارع البسيط، لأن الخطأ يحدث كل مرة. ومن دون كلمة bug: المكان كله عن الأخطاء.', '- ✗ Login broken\n- ✗ Please help!!!\n- ✓ Login **fails with error 500** **when** the email has a plus sign\n- ✓ Total **is wrong on the invoice page when** there is a discount\n\nUse the present simple, because it happens every time. You do not need the word bug: the full list is about bugs.'),
      'Search returns no results when the word has a capital letter',
      B('ضع في العنوان نص الرسالة إذا وُجدت، فيجدها من عنده المشكلة نفسها.', 'If there is a message, put its text in the title. People with the same problem can find it.')),
    L(B('خطوات من نقطة معروفة', 'Steps from a known start'),
      B('- ابدأ من **حالة معروفة**: Log in as a new user.\n- **فعل واحد** في كل خطوة.\n- **قيم حقيقية**: Type "Sara Ali" وليس Type a name.\n- توقف عند **الخطوة التي يظهر فيها الخطأ**.\n- ثم قل كم مرة: **It happens every time.** / It happened **3 out of 5** times.', '- Start from a **known state**: Log in as a new user.\n- **One action** in each step.\n- **Real values**: Type "Sara Ali", and not Type a name.\n- Stop at **the step where the bug appears**.\n- Then say how often: **It happens every time.** / It happened **3 out of 5** times.'),
      '1. Log in as a new user.\n2. Open the Orders page.\n3. Type "sara" in the search box.\n4. Press Enter.\nIt happens every time.',
      B('لا تكتب محاولاتك: "then I tried…". القارئ يحتاج إلى أقصر طريق إلى الخطأ.', 'Do not write everything that you tried. The reader needs the shortest way to the bug.')),
    L(B('المتوقع والفعلي', 'Expected and actual'),
      B('- **Expected**: بـ should: The page **should show** three orders.\n- **Actual**: بالمضارع أو الماضي: The page **shows** "No orders found".\n\nالجملتان عن **الشيء نفسه**، فيرى القارئ الفرق فوراً:\n- Expected: The total **should be 90**.\n- Actual: The total **is 100**.', '- **Expected**: use should: The page **should show** three orders.\n- **Actual**: use the present or the past: The page **shows** "No orders found".\n\nBoth sentences are about **the same thing**, so the reader sees the difference at once:\n- Expected: The total **should be 90**.\n- Actual: The total **is 100**.'),
      'Expected: The sheet should get one new row.\nActual: The sheet gets two new rows.',
      B('"It doesn\'t work" ليست actual. ماذا رأيت على الشاشة بالضبط؟', '"It doesn\'t work" is not an actual result. What exactly did you see on the screen?')),
    L(B('أفعال لوحة المفاتيح والفأرة', 'Verbs for the keyboard and the mouse'),
      B('- **press** Enter / **press** Ctrl+S\n- **press and hold** Shift\n- **double-click** the file: ضغطتان\n- **right-click** the icon: الزر الأيمن\n- **refresh** the page: يعيد تحميلها\n- **log in** / **log out**\n- **keyboard shortcut**: اختصار مثل Ctrl+C', '- **press** Enter / **press** Ctrl+S\n- **press and hold** Shift\n- **double-click** the file: two quick clicks\n- **right-click** the icon: the other button of the mouse\n- **refresh** the page: load it again\n- **log in** / **log out**\n- **keyboard shortcut**: keys like Ctrl+C'),
      'Double-click the file, and then press Ctrl+S.',
      B('press للمفاتيح، و click للفأرة، و tap للهاتف.', 'press is for keys, click is for a mouse, and tap is for a phone.'))
  ],
  practice: [
    P('أصلح العناوين: "Problem with search" / "Site not working!!" / "Bug in the date"', 'Make better titles: "Problem with search" / "Site not working!!" / "Bug in the date"',
      'مثل: Search returns no results when the word has a space / Home page shows error 500 after login / Date is one day early on the invoice page', 'Like: Search returns no results when the word has a space / Home page shows error 500 after login / Date is one day early on the invoice page'),
    P('اكتب خطوات لهذا الخطأ: عندما تترك الاسم فارغاً في صفحة التسجيل وتضغط Save، تصبح الصفحة بيضاء.', 'Write the steps for this bug: you leave the name empty on the sign-up page and click Save, and the page turns white.',
      'مثل: 1. Open the sign-up page. 2. Leave the Name field empty. 3. Click Save. The page turns white. It happens every time.', 'Like: 1. Open the sign-up page. 2. Leave the Name field empty. 3. Click Save. The page turns white. It happens every time.'),
    P('اكتب Expected و Actual للخطأ نفسه.', 'Write Expected and Actual for the same bug.',
      'مثل: Expected: The form should show "Please enter your name". Actual: The page turns white and shows nothing.', 'Like: Expected: The form should show "Please enter your name". Actual: The page turns white and shows nothing.'),
    P('press أم click أم tap؟ ___ Enter / ___ the link / ___ the icon on your phone / ___ Ctrl+Z', 'press, click or tap? ___ Enter / ___ the link / ___ the icon on your phone / ___ Ctrl+Z',
      'Press / Click / Tap / Press', 'Press / Click / Tap / Press'),
    P('ابحث عن خطأ حقيقي صغير في موقع أو تطبيق تستخدمه، واكتب أقصر خطوات تعيده. جرّبها مرتين.', 'Find a small, real bug in a site or an app that you use. Write the shortest steps that make it happen again, and try them twice.',
      'من 3 إلى 5 خطوات، وجملة عن عدد المرات، مثل: It happened both times.', 'Three to five steps, and a sentence about how often, like: It happened both times.'),
    P('أبلغ زميلك بالخطأ بصوتك في مكالمة: ماذا، وأين، ومتى، وكم مرة.', 'Tell a colleague about the bug on a call: what, where, when and how often.',
      "مثل: Hi, I've found a bug on the sign-up page. When the name is empty and I click Save, the page turns white. It happens every time.", "Like: Hi, I've found a bug on the sign-up page. When the name is empty and I click Save, the page turns white. It happens every time.")
  ],
  code: [
    { u: B('تقرير خطأ', 'A bug report'), p: 'Title: ___ (what) on ___ (where) when ___\n\nSteps to reproduce:\n1. ___\n2. ___\n3. ___\n\nExpected: ___ should ___.\nActual: ___.\nIt happens ___.' }
  ],
  words: [
    W('bug report', 'تقرير عن خطأ', 'a text that describes a bug', 'Write one bug report for each problem.'),
    W('steps to reproduce', 'خطوات تعيد الخطأ', 'steps that make the bug happen again', 'The steps to reproduce are clear.'),
    W('expected behavior', 'السلوك المتوقع', 'what the program should do', 'The expected behavior is a short message.'),
    W('actual behavior', 'السلوك الفعلي', 'what the program really does', 'The actual behavior is a white page.'),
    W('press', 'يضغط مفتاحاً', 'to push a key', 'Press Enter to send the form.'),
    W('double-click', 'يضغط ضغطتين سريعتين', 'to click two times quickly', 'Double-click the file to open it.'),
    W('shortcut', 'اختصار', 'keys that do something quickly', 'The shortcut for copy is Ctrl+C.'),
    W('consistently', 'في كل مرة', 'every time, in the same way', 'The test consistently fails on Windows.')
  ],
  drills: [
    FIX('Expected: The page should shows three orders.', ['Expected: The page should show three orders.'], [B('ما شكل الفعل بعد should؟', 'Which form of the verb comes after should?')]),
    FIX('Click Enter to send the form.', ['Press Enter to send the form.'], [B('Enter مفتاح، وليس زراً على الشاشة.', 'Enter is a key, and not a button on the screen.')]),
    WRITE('اكتب عنواناً: البحث يفشل عندما تكون الكلمة فيها مسافة. ابدأ بـ Search fails when.', 'Write a title: a word with a space breaks the search. Start with Search fails when, and use has a space.', ['Search fails when the word has a space', 'Search fails when a word has a space', 'Search fails when the word has a space.', 'Search fails when a word has a space.'],
      [B('بعد when: the word has…', 'After when: the word has…')]),
    SAY('Leave the name empty and press Enter.'),
    FREE('اكتب تقريراً كاملاً: Title فيه when، ثم Steps to reproduce مع 3 خطوات مرقمة أو أكثر، ثم Expected بـ should، ثم Actual.', 'Write a full report: a Title with when, Steps to reproduce with 3 or more numbered steps, Expected with should, and Actual.',
      'Title: Page turns white when the name is empty\nSteps to reproduce:\n1. Open the sign-up page.\n2. Leave the name empty.\n3. Click Save.\nExpected: The form should show a message.\nActual: The page turns white.',
      [RU('title: ?[^\\n]*\\bwhen\\b', '`Title:` فيه `when`', '`Title:` with `when`'), RU('steps to reproduce:?', '`Steps to reproduce`', '`Steps to reproduce`'), RU('1\\. ?\\w[\\s\\S]*\\n *2\\. ?\\w[\\s\\S]*\\n *3\\. ?\\w', 'ثلاث خطوات مرقمة أو أكثر', 'three or more numbered steps'), RU('expected( behaviou?r)?: ?[^\\n]*\\bshould \\w+', '`Expected:` مع `should`', '`Expected:` with `should`'), RU('actual( behaviou?r)?: ?\\S+ \\S+', '`Actual:` وما حدث فعلاً', '`Actual:` and what really happened'), RU("actual[^\\n]*\\b(doesn't|does not|not) work(ing)?\\b", "قل ماذا رأيت، لا `doesn't work`", "say what you saw, and not `doesn't work`", { not: 1 })],
      ["Title: Save is broken\nSteps to reproduce:\n1. Open the page.\n2. Leave the name empty.\n3. Click Save.\nExpected: The form should show a message.\nActual: The page turns white.", "Title: Page fails when the name is empty\nSteps to reproduce:\n1. Open the page.\n2. Leave the name empty.\n3. Click Save.\nExpected: The form should show a message.\nActual: It doesn't work."],
      [B('انسخ القالب من قسم الكود واملأه.', 'Copy the pattern from the code section and fill it in.')])
  ],
  read: [
    R('How to Report Bugs Effectively', 'https://www.chiark.greenend.org.uk/~sgtatham/bugs.html', 'مقال مشهور كتبه مبرمج. اقرأ المقدمة وقسم Show me how to show myself.', 'A well-known article by a programmer. Read the introduction and the part Show me how to show myself.'),
    R('Mozilla — Writing a good bug', 'https://support.mozilla.org/en-US/kb/contributors-guide-writing-good-bug', 'اقرأ الأجزاء المطلوبة في التقرير، وقارنها بأجزاء اليوم.', "Read which parts a report needs, and compare them with today's four parts."),
    R('GitHub Docs — Creating an issue', 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue', 'اقرأ أول طريقة فقط: فتح issue من الموقع.', 'Read only the first way: creating an issue on the website.')
  ],
  challenge: B('أعطِ تقريرك لشخص لم يرَ الخطأ. إذا رأى المشكلة نفسها في أقل من دقيقتين، فالخطوات جيدة.', 'Give your report to somebody who has not seen the bug. If they see the same problem in less than two minutes, the steps are good.'),
  quiz: [
    Q(B('أفضل عنوان:', 'The best title is:'), ['Photo upload fails when the file is a PNG', 'Upload problem, please help me quickly', 'Bug number 2', 'It is broken again!'], B('يقول ماذا يفشل ومتى، فيفهمه القارئ قبل أن يفتحه.', 'It says what fails and when, so readers understand it before they open it.')),
    Q(B('أيّ خطوة أدق؟', 'Which step is more exact?'), ['Type "5,000" in the Price field.', 'Type something in the form.', 'Then I tried a few different numbers there.', 'Use the form as usual.'], B('قيمة حقيقية وحقل معروف: يستطيع أي شخص تكرارها.', 'A real value and a known field: anybody can do the same.')),
    Q(B('Expected: The price should be 90. أين الـ Actual المناسب؟', 'Expected: The price should be 90. Which Actual goes with it?'), ['The price is 100.', 'The page is slow.', 'It does not work well.', 'The price should be 100.'], B('عن الشيء نفسه (السعر)، وبالمضارع لما يحدث.', 'It is about the same thing, the price, and says what happens.')),
    Q(B('Can you reproduce it? ماذا يسأل المطوّر؟', 'Can you reproduce it? What does the developer ask?'), [B('هل تستطيع أن تجعل الخطأ يحدث مرة أخرى؟', 'can you make the bug happen again?'), B('هل تستطيع أن تصلح الخطأ بنفسك هذا اليوم؟', 'can you fix the bug yourself today?'), B('هل تستطيع نسخ الموقع؟', 'can you copy the website?'), B('هل عندك صورة؟', 'do you have a picture?')], B('الخطأ الذي يتكرر يمكن فحصه، والذي لا يتكرر يصعب إصلاحه.', 'A bug that happens again can be studied. One that does not is hard to fix.')),
    Q(B('___ Ctrl+Z to go back.', '___ Ctrl+Z to go back.'), ['Press', 'Click', 'Tap', 'Drag'], B('مفاتيح لوحة المفاتيح يأتي معها press دائماً.', 'Keys on a keyboard always go with press.')),
    Q(B('من أين تبدأ الخطوات؟', 'Where do the steps start?'), [B('من حالة يعرفها الجميع، مثل صفحة الدخول', 'from a state that everybody knows, like the login page'), B('من الخطوة التي ظهر فيها الخطأ مباشرة', 'directly from the step where the bug appears'), B('من أول يوم في المشروع', 'from the first day of the project'), B('من المنتصف', 'from the middle')], B('إذا بدأ القارئ من مكان آخر فقد لا يرى الخطأ.', 'If the reader starts from a different place, they may not see the bug.')),
    T(B('أكمل بكلمة واحدة: The page ___ show a message. (المتوقع)', 'Complete with one word: The page ___ show a message. (the expected behavior)'), ['should'], B('المتوقع نكتبه بـ should ثم الفعل كما هو.', 'We write the expected behavior with should and the plain verb.')),
    T(B('أكمل بكلمة واحدة: It happened 3 ___ of 5 times.', 'Complete with one word: It happened 3 ___ of 5 times.'), ['out'], B('out of تعني من أصل: ثلاث مرات من خمس محاولات.', 'out of gives the number of times from all your tries.')),
    O(B('رتّب تقرير الخطأ:', 'Put the bug report in order:'), ['Total is wrong when there is a discount', '1. Add a 10% discount to an order of 100.', '2. Open the invoice.', 'Expected: The total should be 90.', 'Actual: The total is 100.'], B('العنوان، ثم الخطوات، ثم المتوقع، ثم الفعلي.', 'The title, the steps, the expected behavior, and then the actual one.'))
  ]
};
