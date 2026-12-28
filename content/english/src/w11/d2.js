const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('البيئة والسجلات: أين حدث وماذا كتب النظام؟', 'Environment and logs: where it happened and what the system wrote'),
  goal: B('تكتب قسم Environment كاملاً، وتصف البطء والتجمّد، وتلصق من السجل ما يفيد فقط بلا أسرار.', 'Write a full Environment part, describe a slow or frozen app, and paste only the useful lines of a log, with no secrets.'),
  learn: [
    L(B('قسم Environment', 'The Environment part'),
      B('الخطأ قد يحدث عندك ولا يحدث عند غيرك، فقل أين:\n- **OS**: Windows 11 / Android 16\n- **Browser**: Firefox 146\n- **App version**: 2.4.1\n- **Runtime**: Node.js 22.11\n- **أي إعداد غير عادي**: dark mode is on / the language is Arabic\n\nOS = **operating system** (نظام التشغيل).', 'A bug can happen on your computer and not on another one, so say where:\n- **OS**: Windows 11 / Android 16\n- **Browser**: Firefox 146\n- **App version**: 2.4.1\n- **Runtime**: Node.js 22.11\n- **any special setting**: dark mode is on / the language is Arabic\n\nOS = **operating system**.'),
      'Environment: Windows 11, Firefox 146, app version 2.4.1',
      B('"the latest version" ليست رقماً. افتح صفحة About وانسخ الرقم.', '"The latest version" is not a number. Open the About page and copy the number.')),
    L(B('حدث هنا، ولم يحدث هناك', 'It happens here, but not there'),
      B('أكثر جملة تساعد المطوّر:\n- It **happens on** Safari, **but not on** Chrome.\n- It **only** happens **when** the cache is empty.\n- It **still** happens **after** I restart the app.\n- It **worked in** version 2.3. It **stopped working** after the update.\n\non مع نظام أو متصفح أو جهاز، و in مع إصدار.', 'The sentences that help a developer most:\n- It **happens on** Safari, **but not on** Chrome.\n- It **only** happens **when** the cache is empty.\n- It **still** happens **after** I restart the app.\n- It **worked in** version 2.3. It **stopped working** after the update.\n\nUse on with a system, a browser or a device, and in with a version.'),
      'It happens on my phone, but not on my laptop.',
      B('جرّب شيئاً واحداً في كل مرة. إذا غيّرت المتصفح والحساب معاً، فلن تعرف أيهما السبب.', 'Change one thing at a time. If you change the browser and the account together, you do not know which one is the reason.')),
    L(B('صف البطء والتجمّد', 'Describe a slow or frozen app'),
      B('- The page **freezes** for ten seconds. تتجمد\n- The app **crashes** when I open a large file. ينغلق فجأة\n- The app is **unresponsive**. لا يستجيب\n- It **keeps loading** and never finishes.\n- **Memory** use **goes up** until the app crashes.\n- It gets **slower and slower**.\n- It takes **40 seconds** to open.', '- The page **freezes** for ten seconds. Nothing moves\n- The app **crashes** when I open a large file. It closes by itself\n- The app is **unresponsive**. It does not answer your clicks\n- It **keeps loading** and never finishes.\n- **Memory** use **goes up** until the app crashes.\n- It gets **slower and slower**.\n- It takes **40 seconds** to open.'),
      'The page freezes for ten seconds and then shows an error.',
      B('freeze شاذ: froze ثم frozen. The app froze yesterday.', 'freeze is irregular: froze, frozen. The app froze yesterday.')),
    L(B('ماذا تلصق من السجل؟', 'What do you paste from the log?'),
      B('**log** (السجل): ما يكتبه البرنامج أثناء عمله.\n- الصق **الأسطر المهمة** فقط (relevant): الخطأ وثلاثة أسطر قبله\n- كـ **نص** في code block، لا صورة\n- مع **الوقت**: The error appeared at 14:05:12.\n- **احذف الأسرار** قبل اللصق، وضع مكانها `[REDACTED]`', 'A **log** is what a program writes while it runs.\n- Paste only the **relevant** lines: the error, and three lines before it\n- as **text** in a code block, and not a picture\n- with the **time**: The error appeared at 14:05:12.\n- **Take out secrets** before you paste, and write `[REDACTED]` in their place'),
      '14:05:11 INFO  Loading 3,000 orders\n14:05:12 ERROR Out of memory\nAuthorization: [REDACTED]',
      B('ابحث في النص عن key و token و password و @ قبل أن تنشره. ما نُشر لا يُستعاد.', 'Before you publish, search the text for key, token, password and @. You cannot take it back later.')),
    L(B('هل جربت إعادة التشغيل؟', 'Have you tried a restart?'),
      B('أسئلة سيسألها الفريق، فأجب عنها قبل أن تُسأل:\n- Have you tried **restarting** the app? → I\'ve **restarted** it twice.\n- Have you **cleared** the cache?\n- Does it happen in a **private window**?\n\n**workaround**: حل مؤقت حتى يُصلح الخطأ:\n- **As a workaround**, export the list in two parts.', 'Your team will ask these questions, so answer them first:\n- Have you tried **restarting** the app? → I\'ve **restarted** it twice.\n- Have you **cleared** the cache?\n- Does it happen in a **private window**?\n\nA **workaround** helps until the bug is fixed:\n- **As a workaround**, export the list in two parts.'),
      "I've restarted the app and cleared the cache, but it still freezes.",
      B('try + ing: جرّب هذا الحل (try restarting). و try to: حاول، وربما لا تستطيع (I tried to open it).', 'try + ing: test this idea (try restarting). try to: you want to, but maybe you cannot (I tried to open it).'))
  ],
  practice: [
    P('اكتب قسم Environment لجهازك الآن: النظام، والمتصفح وإصداره، واللغة. افتح صفحة About لتجد الأرقام.', 'Write the Environment part for the computer or phone that you have now: the OS, the browser with its version, and the language. Open the About page for the numbers.',
      'مثل: OS: Windows 11 / Browser: Firefox 146 / Language: Arabic', 'Like: OS: Windows 11 / Browser: Firefox 146 / Language: Arabic'),
    P('أكمل بـ on أو in أو when أو after: It happens ___ Android. / It worked ___ version 1.8. / It only happens ___ I log out. / It stopped working ___ the update.', 'Complete with on, in, when or after: It happens ___ Android. / It worked ___ version 1.8. / It only happens ___ I log out. / It stopped working ___ the update.',
      'on / in / when / after', 'on / in / when / after'),
    P('قل بالإنجليزية بدقة: التطبيق ينغلق فجأة / الصفحة لا تتحرك 20 ثانية / يصبح أبطأ كل دقيقة', 'Say these exactly: an app that closes by itself / a page where nothing moves for 20 seconds / an app that is slower every minute',
      'The app crashes. / The page freezes for 20 seconds. / The app gets slower and slower.', 'The app crashes. / The page freezes for 20 seconds. / The app gets slower and slower.'),
    P('ماذا تحذف قبل النشر؟ `10:02 POST /pay user=sara@example.com token=abc123 status=500`', 'What do you take out before you publish? `10:02 POST /pay user=sara@example.com token=abc123 status=500`',
      '`10:02 POST /pay user=[REDACTED] token=[REDACTED] status=500` (البريد والـ token)', '`10:02 POST /pay user=[REDACTED] token=[REDACTED] status=500` (the email and the token)'),
    P('افتح صفحة في متصفحك، ثم اضغط F12 واختر Console. اقرأ أي سطر أحمر أو أصفر بصوتك. ما نوعه: error أم warning؟', 'Open a page in your browser, press F12 and choose Console. Read a red or yellow line aloud. Is it an error or a warning?',
      'مثل: It is a warning. It says that an image is too large. (أو: The console is empty.)', 'Like: It is a warning. It says that an image is too large. (or: The console is empty.)'),
    P('مثّل المكالمة بصوتك: زميلك يسأل Have you tried…? ثلاث مرات، وأنت تجيب بـ I\'ve… but it still…', "Play a call aloud: a colleague asks Have you tried…? three times, and you answer with I've… but it still…",
      "مثل: Have you tried restarting it? — Yes, I've restarted it twice, but it still freezes.", "Like: Have you tried restarting it? — Yes, I've restarted it twice, but it still freezes.")
  ],
  code: [
    { u: 'Environment', p: 'OS: ___\nBrowser: ___ (version ___)\nApp version: ___\nIt happens on ___, but not on ___.\nIt only happens when ___.' },
    { u: B('ما جربته', 'What you tried'), p: "I've restarted ___ and cleared ___, but it still ___.\nAs a workaround, ___." }
  ],
  words: [
    W('environment', 'البيئة: النظام والإصدارات', 'the system and versions where a program runs', 'Write the environment in every report.'),
    W('operating system', 'نظام التشغيل', 'the main program of a computer, like Windows', 'Which operating system do you use?'),
    W('memory', 'ذاكرة', 'where a computer keeps data while it works', 'The app uses 2 GB of memory.'),
    W('thread', 'خيط تنفيذ؛ سلسلة رسائل', 'one line of work in a program; messages on one topic', 'The main thread is blocked.'),
    W('freeze', 'يتجمد ولا يستجيب', 'to stop moving and not answer', 'The page freezes when I scroll.'),
    W('restart', 'يعيد التشغيل', 'to stop and start again', 'Restart the server after the change.'),
    W('workaround', 'حل مؤقت', 'a way around a bug until it is fixed', 'The workaround is to use Chrome.'),
    W('relevant', 'له علاقة بالموضوع', 'important for this problem', 'Paste only the relevant lines.')
  ],
  drills: [
    FIX('It only happens when I will log out.', ['It only happens when I log out.'], [B('بعد when نستخدم المضارع، بلا will.', 'After when we use the present, with no will.')]),
    FIX('Have you tried restart the app?', ['Have you tried restarting the app?', 'Have you tried to restart the app?'], [B('جرّب هذا الحل: try ثم أيّ شكل؟', 'You suggest an idea: which form comes after try?')]),
    WRITE('قل إن المشكلة تحدث فقط عندما تكون الذاكرة المؤقتة فارغة. ابدأ بـ It only happens واستخدم the cache is empty.', 'Say that an empty cache is the only case with this problem. Start with It only happens, and use the cache is empty.', ['It only happens when the cache is empty.'],
      [B('بعد It only happens تأتي when.', 'when comes after It only happens.')]),
    SAY('The page freezes for ten seconds and then crashes.'),
    FREE("اكتب قسم Environment ثم جملتين: OS: ثم Browser: ثم App version: مع رقم، ثم It happens … but not، ثم I've restarted … but it still.", "Write an Environment part and two sentences: OS:, Browser:, App version: with a number, then It happens … but not, and then I've restarted … but it still.",
      "OS: Windows 11\nBrowser: Firefox 146\nApp version: 2.4.1\nIt happens on Firefox, but not on Chrome. I've restarted the app, but it still freezes.",
      [RU('\\bos: ?\\w+', '`OS:` واسم النظام', '`OS:` and the system'), RU('\\bbrowser: ?\\w+', '`Browser:` واسمه', '`Browser:` and its name'), RU('\\bapp version: ?v?\\d', '`App version:` ورقم', '`App version:` and a number'), RU('\\bit (only )?happens\\b[^.\\n]*\\bbut not\\b', '`It happens … but not …`', '`It happens … but not …`'), RU("\\b(i've|i have) restarted\\b[^.\\n]*\\bbut it still \\w+s\\b", "`I've restarted … but it still` وفعل فيه s", "`I've restarted … but it still` and a verb with s")],
      ["OS: Windows 11\nBrowser: Firefox\nApp version: the latest\nIt happens on Firefox, but not on Chrome. I've restarted the app, but it still freezes.", "OS: Windows 11\nBrowser: Firefox 146\nApp version: 2.4.1\nIt happens on Firefox, but not on Chrome. I restarted, but it still freeze."],
      [B('املأ القالبين في قسم الكود.', 'Fill in both patterns from the code section.')])
  ],
  read: [
    R('GitHub Docs — Issue and PR templates', 'https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates', 'اقرأ أول قسمين. لماذا تستخدم المشاريع قوالب؟', 'Read the first two parts. Why do projects use templates?'),
    R('OWASP — Logging Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html', 'ابحث عن Data to exclude: ما الذي لا يُكتب في السجل؟', 'Look for Data to exclude: what must not be in a log?'),
    R('Stack Overflow — Minimal, reproducible example', 'https://stackoverflow.com/help/minimal-reproducible-example', 'اقرأ النقاط الثلاث الأولى، واكتب كل واحدة بكلماتك.', 'Read the first three points, and write each one in your own words.')
  ],
  challenge: B('اكتب قالب issue لمشروعك فيه الأجزاء كلها: العنوان، والخطوات، والمتوقع، والفعلي، والبيئة، والسجل. ضع تحت كل عنوان مثالاً من سطر واحد.', 'Write an issue template for your project with all the parts: title, steps, expected, actual, environment and logs. Put a one-line example under each title.'),
  quiz: [
    Q(B('أيّ معلومة مكانها Environment؟', 'Which information goes under Environment?'), ['Android 16, app version 3.2', 'The page should show my name.', 'Open the page and click Pay.', 'Please fix it before the weekend.'], B('النظام والإصدار: أين كان البرنامج يعمل عندما حدث الخطأ.', 'The system and the version: where the program was running.')),
    Q(B('التطبيق مفتوح، ولا يستجيب لأي ضغطة. نقول:', 'The app is open, but nothing happens when you click. We say:'), ['The app is unresponsive.', 'The app is redacted.', 'The app is relevant.', 'The app is up to date.'], B('respond يستجيب، و unresponsive لا يستجيب لشيء.', 'To respond is to answer, and an unresponsive app does not answer.')),
    Q(B('أيّ أسطر من السجل تلصقها؟', 'Which lines of the log do you paste?'), [B('الخطأ وبضعة أسطر قبله', 'the error and a few lines before it'), B('السجل كله من أول الشهر إلى اليوم', 'the full log from the start of the month'), B('آخر سطر فيه كلمة INFO', 'the last line with the word INFO'), B('لا شيء أبداً', 'nothing at all')], B('ما قبل الخطأ مباشرة يشرح غالباً لماذا حدث.', 'The lines just before an error often explain why it happened.')),
    Q(B('سطر في السجل فيه token لعميل. ماذا تفعل؟', 'A line in the log has the token of a client. What do you do?'), [B('أضع [REDACTED] مكانه قبل النشر', 'I put [REDACTED] in its place before I publish'), B('أنشره، فالمطوّر يحتاج إلى كل التفاصيل', 'I publish it, because the developer needs every detail'), B('أكتبه بخط صغير', 'I write it in small letters'), B('أرسله في صورة', 'I send it as a picture')], B('الـ token مثل كلمة المرور: من يراه يدخل بحساب العميل.', 'A token is like a password: a person who sees it can use the account.')),
    Q(B("I've cleared the cache, but it ___ happens.", "I've cleared the cache, but it ___ happens."), ['still', 'yet', 'already', 'ago'], B('المشكلة لم تتغير بعد المحاولة: still قبل الفعل.', 'Nothing changed after the try: still comes before the verb.')),
    Q(B('Use the old page as a workaround. المعنى:', 'Use the old page as a workaround. It means:'), [B('استخدمها مؤقتاً حتى يُصلح الخطأ', 'use it for now, until the bug is fixed'), B('الصفحة القديمة أفضل من الجديدة دائماً', 'the old page is always better than the new one'), B('احذف الصفحة القديمة', 'delete the old page'), B('أصلح الصفحة بنفسك', 'fix the page yourself')], B('الـ workaround لا يصلح السبب، لكنه يساعدك أن تكمل عملك.', 'A workaround does not fix the cause, but you can go on with your work.')),
    T(B('أكمل بكلمة واحدة: It worked ___ version 2.0. (مع الإصدار)', 'Complete with one word: It worked ___ version 2.0.'), ['in', 'with'], B('مع version نستخدم in: It worked in version 2.0.', 'With a version we use in: It worked in version 2.0.')),
    T(B('اكتب الماضي من freeze.', 'Write the past of freeze.'), ['froze'], B('هذا فعل شاذ، وأشكاله: freeze ثم froze ثم frozen.', 'It is an irregular verb: freeze, froze, frozen.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ["I've restarted", 'the app,', 'but', 'it still', 'crashes.'], B('ما جربته أولاً، ثم but، ثم أن المشكلة ما زالت.', 'What you tried, but, and then that the problem is still there.'))
  ]
};
