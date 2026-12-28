const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('قراءة المشكلات', 'Reading issues'),
  goal: B('تفتح نقاشاً فيه ثمانون تعليقاً، وتعرف في خمس دقائق: ما المشكلة، وما حالتها، وهل هناك حل.', 'Open a discussion with eighty comments, and know in five minutes what the problem is, where it stands, and if there is a way out.'),
  learn: [
    L(B('الملصقات تلخّص', 'Labels tell you the state'),
      B("على GitHub، تحمل كل مشكلة (**issue**) ملصقات (**labels**):\n\n| Label | المعنى |\n|---|---|\n| `bug` | خلل |\n| `enhancement` | طلب ميزة أو تحسين |\n| `question` | سؤال |\n| `good first issue` | مناسبة لمن يشارك لأول مرة |\n| `help wanted` | نرحب بمن يحلها |\n| `duplicate` | مكررة |\n| `wontfix` | لن نعمل عليها |\n\nوكثير من المشاريع تضيف ملصقاتها:\n- `needs repro` = نحتاج خطوات لإظهار الخلل\n- `stale` = لم يكتب فيها أحد منذ وقت طويل", "On GitHub, each **issue** has **labels**:\n\n| Label | Meaning |\n|---|---|\n| `bug` | something does not work |\n| `enhancement` | somebody wants a new or better thing |\n| `question` | a question |\n| `good first issue` | good for people who are new here |\n| `help wanted` | please come and help |\n| `duplicate` | we have this one already |\n| `wontfix` | we will not work on it |\n\nMany projects add their own:\n- `needs repro` = we need the steps to see the bug\n- `stale` = nobody wrote here for a long time"),
      'It has the label good first issue, so I can try it.',
      B('wontfix لا تعني أن كلامك خطأ. تعني أن المشروع اختار ألا يعمل عليها.', 'wontfix does not mean that you are wrong. It means that the project chose not to work on it.')),
    L(B('ابدأ من الآخر', 'Start from the end'),
      B("ثمانون تعليقاً؟ لا تقرأها كلها. الترتيب:\n1. العنوان، والحالة: **Open** أم **Closed**؟\n2. التعليق الأول: ما الخلل؟\n3. **آخر خمسة** تعليقات: أين وصلوا؟\n4. تعليقات **maintainer** (من يديرون المشروع). ابحث عن شارة بجانب الاسم.\n5. التعليق الذي عليه أكثر 👍. غالباً فيه حل مؤقت.\n\nوإن كانت مغلقة، انظر **لماذا**:\n- Fixed **in** #482 → أُصلحت\n- Closed as **not planned** → لن تُصلح\n- Closed as **duplicate** of #120 → اذهب إلى 120", "Eighty comments? Do not read them all. Read in this order:\n1. The title and the state: is it **Open** or **Closed**?\n2. The first comment: what is the bug?\n3. The **last five** comments: where are they now?\n4. Comments from a **maintainer** (the people who run the project). Look for a badge next to the name.\n5. The comment with the most 👍. It often has a workaround.\n\nIf it is closed, look at **why**:\n- Fixed **in** #482 → it was fixed\n- Closed as **not planned** → they will not fix it\n- Closed as **duplicate** of #120 → go to 120"),
      'Read the first comment, and then the last five.',
      B('Closed ليست دائماً Fixed. اقرأ السبب قبل أن تقول للعميل: أصلحوها.', 'Closed does not always mean Fixed. Read the reason before you tell a client that it is fixed.')),
    L(B('كلام أصحاب المشروع', 'What maintainers say'),
      B("جمل تتكرر، ومعناها الحقيقي:\n- **Can you share a minimal reproduction?** → أرسل أصغر مثال يُظهر الخلل.\n- **I can't reproduce this.** → لا يحدث عندي.\n- **This is working as intended.** → ليس خللاً، بل هكذا أردناه.\n- **PRs welcome!** → لن نفعلها الآن، ولكن افعلها أنت.\n- **Happy to review a PR.** → الشيء نفسه.\n- **We'll consider it.** → ربما، بلا وعد.\n- **This is on our radar.** → نعرف بها، بلا موعد.\n- **Fixed in 2.4.1.** → رقّ إلى هذا الإصدار.\n- **Closing as stale.** → أُغلقت لأن لا أحد كتب.", "The same sentences come again and again. This is what they mean:\n- **Can you share a minimal reproduction?** → Send the smallest example that shows the bug.\n- **I can't reproduce this.** → It does not happen for me.\n- **This is working as intended.** → It is not a bug. We want it like this.\n- **PRs welcome!** → We will not do it now, but you can.\n- **Happy to review a PR.** → The same.\n- **We'll consider it.** → Maybe, but it is not a promise.\n- **This is on our radar.** → We know about it, but there is no date.\n- **Fixed in 2.4.1.** → Upgrade to this version.\n- **Closing as stale.** → We close it, because nobody wrote."),
      'This is working as intended, so it is not a bug.',
      B('We’ll consider it ليست وعداً. لا تبنِ عليها خطة عميل.', 'We’ll consider it is not a promise. Do not build a client’s plan on it.')),
    L(B('هل مشكلتي هي نفسها؟', 'Is it the same as mine?'),
      B("قبل أن تأخذ حلاً، قارن أربعة أشياء:\n1. **رسالة الخطأ**: هي نفسها حرفاً بحرف؟\n2. **الإصدار**: hers is 2.3, and mine is 2.5.\n3. **النظام**: Windows؟ Docker؟\n4. **متى يحدث**: دائماً، أم أحياناً؟\n\nلغة المقارنة:\n- I get **the same** error, **but on** version 2.5.\n- **It looks similar, but** mine only happens at night.\n- **In my case**, a restart does not help.\n- This is **not related to** my problem.\n\nوابحث برسالة الخطأ **بين علامتي تنصيص**، واحذف منها ما يخصك مثل أسماء الملفات.", "Before you use somebody's answer, compare four things:\n1. **The error message**: is it the same, letter by letter?\n2. **The version**: hers is 2.3, and mine is 2.5.\n3. **The system**: Windows? Docker?\n4. **When it happens**: always, or only sometimes?\n\nThe language of comparing:\n- I get **the same** error, **but on** version 2.5.\n- **It looks similar, but** mine only happens at night.\n- **In my case**, a restart does not help.\n- This is **not related to** my problem.\n\nSearch for the error message **in quotes**, and take out what is only yours, like file names."),
      'In my case, a restart does not help.',
      B('لا تشغّل أمراً من تعليق عشوائي قبل أن تفهم ماذا يفعل، وخاصة إن كان فيه delete أو كلمة مرور.', 'Do not run a command from a comment before you understand what it does. Be extra careful with delete, and with passwords.')),
    L(B('لخّصها لزميل', 'Sum it up for a teammate'),
      B("بعد القراءة، اكتب أربعة أسطر:\n- **Problem:** the export stops with more than 1,000 orders.\n- **State:** open since May. A maintainer confirmed it.\n- **Workaround:** export month by month.\n- **For us:** it affects two clients. I suggest we use the workaround and watch the issue.\n\nكلمات نافعة:\n- **confirmed** = أكّدها صاحب المشروع\n- **reported by many people** = كثيرون\n- **no date yet** = بلا موعد\n- **The fix is merged, but not released yet.** = جاهز في الكود، ولكن لا يوجد إصدار فيه بعد", "After you read it, write four lines:\n- **Problem:** the export stops with more than 1,000 orders.\n- **State:** open since May. A maintainer confirmed it.\n- **Workaround:** export month by month.\n- **For us:** it affects two clients. I suggest we use the workaround and watch the issue.\n\nUseful words:\n- **confirmed** = somebody from the project says that it is real\n- **reported by many people**\n- **no date yet**\n- **The fix is merged, but not released yet.** = it is in the code, but there is no version with it"),
      'The fix is merged, but it is not released yet.',
      B('merged غير released. الإصلاح في الكود لا يصل إليك إلا مع إصدار جديد.', 'merged is not released. A fix in the code reaches you only with a new version.'))
  ],
  practice: [
    P('ما الملصق المناسب؟ «Please add Arabic dates» / «The button does nothing» / «Same as #88» / «How do I log in?»', 'Which label fits? «Please add Arabic dates» / «The button does nothing» / «Same as #88» / «How do I log in?»',
      'enhancement / bug / duplicate / question', 'enhancement / bug / duplicate / question'),
    P('ما المعنى الحقيقي؟ PRs welcome! / We’ll consider it. / Working as intended.', 'What does it really mean? PRs welcome! / We’ll consider it. / Working as intended.',
      'افعلها أنت إن أردت / ربما، بلا وعد / ليس خللاً عندنا', 'You can do it / Maybe, with no promise / For us, it is not a bug'),
    P('هل أستطيع أن أستعمل الإصلاح اليوم؟ «Merged in #482. It will be in the next release.»', 'Can I use the fix today? «Merged in #482. It will be in the next release.»',
      'لا، ليس بعد: دخل الكود، ولكن ننتظر الإصدار القادم.', 'No, not yet: it is in the code, but we wait for the next release.'),
    P('اكتبها باختصار لصاحب متجر: This is a confirmed bug. No date yet. Workaround: export month by month.', 'Say it to a shop owner: This is a confirmed bug. No date yet. Workaround: export month by month.',
      'مثل: It’s a known problem, and there’s no date for a fix yet. For now, please export one month at a time.', 'For example: It’s a known problem, and there’s no date for a fix yet. For now, please export one month at a time.'),
    P('افتح مشروعاً تستعمله على GitHub، ورتّب المشكلات حسب عدد التعليقات. اختر واحدة، واقرأها في خمس دقائق.', 'Open a project that you use on GitHub, and sort the issues by the number of comments. Choose one, and read it in five minutes.',
      'تستطيع أن تقول: ما الخلل، وما الحالة، وهل هناك حل مؤقت.', 'You can say what the bug is, where it stands, and if there is a workaround.'),
    P('لخّص المشكلة نفسها في أربعة أسطر: Problem، و State، و Workaround، و For us.', 'Write the same issue in four lines: Problem, State, Workaround, and For us.',
      'أقل من 60 كلمة، ومعها الرابط.', 'Under 60 words, with the link.')
  ],
  code: [
    { u: B('ملخص مشكلة', 'A summary of an issue'), p: 'Issue: #___ , ___ (link)\nProblem: ___\nState: ___ since ___ . Confirmed: yes / no\nWorkaround: ___\nFor us: ___' },
    { u: B('بحث عن مشكلة', 'A search for an issue'), p: '"the exact error message" is:issue\n"the exact error message" is:issue is:open\nis:issue is:open label:"good first issue"' }
  ],
  words: [
    W('label', 'ملصق', 'a small word that tells you what kind of thing it is', 'The issue has the label bug.'),
    W('good first issue', 'مشكلة مناسبة للمبتدئ', 'a small job for a person who is new', 'I am looking for a good first issue.'),
    W('as intended', 'كما أُريد له', 'as the author wanted it', 'It is working as intended.'),
    W('minimal', 'أصغر ما يمكن', 'as small as it can be', 'Please send a minimal example.'),
    W('confirmed', 'مؤكَّد', 'somebody checked it, and it is true', 'This is a confirmed bug.'),
    W('related to', 'له علاقة بـ', 'about the same thing', 'It is not related to my problem.'),
    W('in my case', 'في حالتي', 'for me', 'In my case, it only happens at night.'),
    W('no date yet', 'بلا موعد حتى الآن', 'nobody knows when it will happen', 'There is no date yet for the fix.')
  ],
  drills: [
    SAY("The fix is merged, but it isn't released yet."),
    FIX('It is working as intend.', ['It is working as intended.', "It's working as intended."], [B('نحتاج التصريف الثالث بعد as.', 'We need the third form after as.')]),
    FIX('This is not related with my problem.', ['This is not related to my problem.', "This isn't related to my problem."], [B('انظر إلى الكلمة بعد related.', 'Look at the word after related.')]),
    FIX('I get the same error like you.', ['I get the same error as you.'], [B('the same … ثم كلمة قصيرة أخرى.', 'the same … and then another short word.')]),
    FREE('لخّص مشكلة لزميل في أربع جمل على الأقل: الخلل، والحالة، والحل المؤقت، وماذا نفعل نحن.', 'Sum up an issue for a teammate in at least four sentences: the bug, the state, the workaround, and what we do.',
      'The export stops with more than 1,000 orders. The issue has been open since May, and a maintainer confirmed it. The workaround is to export month by month. I suggest that we use the workaround and watch the issue.',
      [RU('\\b(stops|fails|breaks|crashes|error|does not work|doesn\'t work)\\b', 'الخلل', 'the bug'), RU('\\b(open|closed|confirmed|merged|released)\\b', 'الحالة', 'the state'), RU('\\bworkaround\\b', 'workaround', 'workaround'), RU('\\b(I suggest|we should|we can|let\'s|I would)\\b', 'ماذا نفعل', 'what we do'), SENT(4)],
      ['The export stops. It is bad. The workaround is small files. We can wait.', 'There is an issue. It is open. I read it. We should wait for them.'],
      [B('جملة واحدة لكل جزء، بالترتيب.', 'One sentence for each part, in order.')])
  ],
  read: [
    R('GitHub Docs — Managing labels', 'https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels', 'اقرأ جدول About default labels: تسعة ملصقات ومعانيها.', 'Read the table in About default labels: the labels and what they mean.'),
    R('Stack Overflow — Minimal, reproducible example', 'https://stackoverflow.com/help/minimal-reproducible-example', 'ماذا يقصدون حين يطلبون minimal reproduction؟', 'What do they mean when they ask for a minimal reproduction?')
  ],
  challenge: B('اختر ثلاث مشكلات طويلة في مشروع واحد، وأعط كل واحدة أربع دقائق فقط. لخّص كل واحدة في سطرين. ثم ارجع إلى واحدة واقرأها كلها: هل فاتك شيء مهم؟', 'Choose three long issues in one project, and give each one only four minutes. Write two lines for each. Then go back to one and read all of it: did you miss something important?'),
  quiz: [
    Q(B('maintainer يقول: PRs welcome! معناها:', 'A maintainer says: PRs welcome! It means:'), [B('لن نفعلها الآن، ولكن يمكنك أنت', 'we will not do it now, but you can'), B('سنصلحها هذا الأسبوع بالتأكيد', 'we will surely fix it this week'), B('أهلاً بك في شركتنا', 'welcome to our company'), B('المشكلة مغلقة', 'the issue is closed')], B('هي دعوة لك لتكتب الإصلاح، وليست وعداً منهم.', 'It asks you to write the fix. It is not a promise from them.')),
    Q(B('Closed as not planned. هل أُصلح الخلل؟', 'Closed as not planned. Is the bug fixed?'), [B('لا، قرروا ألا يعملوا عليه', 'no, they chose not to work on it'), B('نعم، في آخر إصدار', 'yes, in the last version'), B('نعم، في الإصدار القادم', 'yes, in the next version'), B('لا، وسيبدؤون غداً', 'no, and they will start tomorrow')], B('Closed لا تعني Fixed، فاقرأ سبب الإغلاق دائماً.', 'Closed is not Fixed, so always read the reason.')),
    Q(B('Can you share a minimal reproduction? ماذا ترسل؟', 'Can you share a minimal reproduction? What do you send?'), [B('أصغر مثال يظهر فيه الخلل', 'the smallest example that shows the bug'), B('المشروع كله مضغوطاً مع كل ملفاته', 'the full project, with all its files'), B('صورة لشاشتك', 'a photo of your screen'), B('رسالة شكر', 'a thank-you note')], B('minimal أصغر ما يمكن، و reproduction إظهار الخلل ثانية.', 'minimal is as small as possible, and reproduction makes the bug happen again.')),
    Q(B('80 تعليقاً وخمس دقائق. تقرأ:', 'There are 80 comments, and you have five minutes. You read:'), [B('الأول، وآخر خمسة، وكلام maintainer', 'the first, the last five, and the maintainers'), B('أول أربعين تعليقاً بالترتيب ثم أتوقف', 'the first forty in order, and then stop'), B('الأطول فقط', 'only the longest one'), B('العنوان فقط', 'only the title')], B('البداية فيها الخلل، والنهاية فيها الحالة والحل غالباً.', 'The start has the bug. The end often has the state and the answer.')),
    Q(B('I get the same error ___ you.', 'I get the same error ___ you.'), ['as', 'like', 'than', 'with'], B('the same … as دائماً، وليس the same like.', 'It is always the same … as, and not the same like.')),
    Q(B('The fix is merged, but not released. ماذا تقول للعميل؟', 'The fix is merged, but not released. What do you tell the client?'), ['The fix is ready, and it comes with the next version.', 'It is fixed. Please try it now on your side.', 'There is no fix, and there will not be one.', 'We merged your account.'], B('الإصلاح في الكود، ولكن لا يصل إليه إلا مع إصدار.', 'It is in the code, but the client gets it only with a new version.')),
    T(B('أكمل بكلمة واحدة: It is not a bug. It is working as ___ .', 'Complete with one word: It is not a bug. It is working as ___ .'), ['intended', 'designed', 'expected'], B('as intended تعني أنه يعمل كما أراده من كتبه.', 'as intended means that the author wanted it like this.')),
    T(B('أكمل بكلمة واحدة: In my ___, a restart does not help.', 'Complete with one word: In my ___, a restart does not help.'), ['case'], B('In my case تقول إن الأمر عندي مختلف عنكم.', 'In my case says how it is for you.')),
    O(B('رتّب ملخص المشكلة:', 'Put the summary of an issue in order:'), ['The export stops with big files.', 'It is a confirmed bug, open since May.', 'The workaround is smaller files.', 'I suggest we do that for now.'], B('الخلل، ثم الحالة، ثم الحل المؤقت، ثم اقتراحك.', 'The bug, the state, the workaround, and then what you suggest.'))
  ]
};
