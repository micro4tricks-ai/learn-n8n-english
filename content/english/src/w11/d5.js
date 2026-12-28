const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('ابحث بالأنماط: regex بالكلام', 'Search with patterns: regex in words'),
  goal: B('تقرأ نمط regex بسيطاً كجملة إنجليزية، وتقول لماذا لا يطابق، وتضيّق البحث حتى تصل إلى سبب الخطأ.', 'Read a simple regex as an English sentence, say why it does not match, and make your search smaller until you find the cause of a bug.'),
  learn: [
    L(B('ما الـ regex؟', 'What is a regex?'),
      B('**regular expression** (regex): وصف لشكل النص، وليس النص نفسه. تبحث به عن «ثلاثة أرقام ثم شرطة» في آلاف الأسطر.\n\nالكلمات:\n- **pattern** النمط: ما تكتبه\n- **match** يطابق؛ مطابقة: The pattern **matches** this line. / I found three **matches**.\n- **search for** يبحث عن: I searched **for** "error".', 'A **regular expression** (regex) describes the form of a text, and not the text itself. With one line you can look for "three digits and then a dash" in thousands of lines.\n\nThe words:\n- **pattern**: what you write\n- **match**: The pattern **matches** this line. / I found three **matches**.\n- **search for**: I searched **for** "error".'),
      'The pattern \\d+ matches any number, like 7 or 2027.',
      B('search the log = ابحث داخل السجل. و search **for** the log = ابحث عن السجل نفسه، أين هو؟', 'search the log = look inside it. search **for** the log = where is it?')),
    L(B('اقرأ النمط قطعة قطعة', 'Read the pattern piece by piece'),
      B('- `^` **starts with** يبدأ بـ، و `$` **ends with** ينتهي بـ\n- `\\d` **a digit** رقم، و `\\w` **a letter, a digit or an underscore**\n- `[A-Z]` **one capital letter**\n- `.` **any character** أي حرف\n- `+` **one or more** واحد أو أكثر\n- `*` **zero or more** صفر أو أكثر\n- `?` **optional** اختياري\n- `{3}` **exactly three** ثلاثة بالضبط\n- `|` **or** أو', '- `^` **starts with**, and `$` **ends with**\n- `\\d` **a digit**, and `\\w` **a letter, a digit or an underscore**\n- `[A-Z]` **one capital letter**\n- `.` **any character**\n- `+` **one or more**\n- `*` **zero or more**\n- `?` **optional**\n- `{3}` **exactly three**\n- `|` **or**'),
      '^\\d{3}-\\d{4}$\n= It starts with three digits, then a dash, then four digits, and it ends there.',
      B('النقطة . تعني أي حرف. وللنقطة نفسها اكتب `\\.` : نقول escape the dot.', 'The point . means any character. For a real point, write `\\.` : we say escape the dot.')),
    L(B('لماذا لا يطابق؟', 'Why does it not match?'),
      B('- **It doesn\'t match** emails with a plus sign. لا يطابق\n- **It matches too much**: `<.*>` يأخذ `<a><b>` كله. نقول إنه **greedy** (طمّاع)\n- **The search is case-sensitive**, so "Error" is not found. يفرّق بين الكبير والصغير\n- Make it **case-insensitive**. لا يفرّق\n- **It only finds the first match.**', '- **It doesn\'t match** emails with a plus sign.\n- **It matches too much**: `<.*>` takes all of `<a><b>`. We say that it is **greedy**\n- **The search is case-sensitive**, so "Error" is not found when you type error\n- Make it **case-insensitive**: capital and small letters are the same\n- **It only finds the first match.**'),
      "The pattern doesn't match names with Arabic letters.",
      B('جرّب النمط على نص يجب أن يطابقه، وعلى نص يجب ألا يطابقه. النجاح في الأول وحده لا يكفي.', 'Test a pattern on text that it must match and on text that it must not match. The first test alone is not enough.')),
    L(B('ضيّق البحث: narrow it down', 'Narrow it down'),
      B('طريقة تجد بها السبب في كثير من الأخطاء:\n1. **Cut the problem in half**: I tested the first 500 rows. They **are fine**.\n2. **Change one thing** each time.\n3. **Rule out** what is not the cause: It\'s not the network, **so** I can rule that out.\n4. **I narrowed it down to** row 731.\n\nنقول: I think it\'s… / It might be… / It can\'t be…', 'A way to find the cause of many bugs:\n1. **Cut the problem in half**: I tested the first 500 rows. They **are fine**.\n2. **Change one thing** each time.\n3. **Rule out** what is not the cause: It\'s not the network, **so** I can rule that out.\n4. **I narrowed it down to** row 731.\n\nWe say: I think it\'s… / It might be… / It can\'t be…'),
      "I've narrowed it down to one row. The date in row 731 is empty.",
      B("It can't be the network تعني «مستحيل أن تكون الشبكة». وعكسها It must be، وليس It can be.", "It can't be the network = I am sure that it is not. The opposite is It must be, and not It can be.")),
    L(B('كم أنت متأكد؟', 'How sure are you?'),
      B('من الأقل إلى الأكثر:\n- It **might** be the cache. ربما (30%)\n- It**\'s probably** the date format. غالباً (70%)\n- It **must** be the new version. لا بد (95%، عندك دليل)\n- It **is** the new version. **I\'ve tested it.** (100%)\n\nوالعكس: It **can\'t** be the server: other pages work.', 'From less sure to more sure:\n- It **might** be the cache. (30%)\n- It**\'s probably** the date format. (70%)\n- It **must** be the new version. (95%, and you have a reason)\n- It **is** the new version. **I\'ve tested it.** (100%)\n\nAnd the other side: It **can\'t** be the server: other pages work.'),
      "It might be the cache. I'll clear it and try again.",
      B('must هنا ليست للإجبار، بل للاستنتاج: لا بد أن يكون كذلك.', 'Here must is not a rule. It says: I have a good reason to think so.'))
  ],
  practice: [
    P('اقرأ كل نمط كجملة: `^ERROR` / `\\d{4}` / `cat|dog` / `colou?r` / `\\.csv$`', 'Read each pattern as a sentence: `^ERROR` / `\\d{4}` / `cat|dog` / `colou?r` / `\\.csv$`',
      'It starts with ERROR. / four digits / cat or dog / color or colour: the u is optional / It ends with .csv.', 'It starts with ERROR. / four digits / cat or dog / color or colour: the u is optional / It ends with .csv.'),
    P('افتح regex101.com، واكتب النمط `\\d+` والنص `Order 12 has 3 items`. كم مطابقة؟ وما هي؟', 'Open regex101.com. Type the pattern `\\d+` and the text `Order 12 has 3 items`. How many matches are there, and what are they?',
      'مطابقتان: 12 و 3.', 'Two matches: 12 and 3.'),
    P('النمط `^\\d{3}-\\d{4}$`: أيّها يطابق؟ 555-1234 / 5555-1234 / 555-12345 / abc-1234', 'The pattern is `^\\d{3}-\\d{4}$`. Which ones match? 555-1234 / 5555-1234 / 555-12345 / abc-1234',
      '555-1234 وحدها. الثانية فيها أربعة أرقام في الأول، والثالثة خمسة في الآخر، والرابعة حروف.', 'Only 555-1234. The second starts with four digits, the third ends with five, and the last one has letters.'),
    P('اكتب جملة فيها might، وجملة فيها must، وجملة فيها can\'t عن: الموقع لا يفتح على هاتفك، ويفتح على حاسوبك.', "Write a sentence with might, one with must and one with can't: a site does not open on your phone, but it opens on your computer.",
      "مثل: It can't be the site, because it opens on my computer. It might be the browser. It must be something on my phone.", "Like: It can't be the site, because it opens on my computer. It might be the browser. It must be something on my phone."),
    P('ملف فيه 1,000 صف، وصف واحد يوقف الاستيراد. اكتب في 4 جمل كيف تصل إليه بالتقسيم.', 'A file has 1,000 rows, and one row stops the import. Explain in 4 sentences how you find it by cutting the file in half.',
      "مثل: I import the first 500 rows. If they are fine, the problem is in the second half. I cut that half again. After about ten tries I find the row.", 'Like: I import the first 500 rows. If they are fine, the problem is in the second half. I cut that half again. After about ten tries I find the row.'),
    P('اشرح النمط `^[A-Z]\\w+$` لزميل بصوتك، وأعطه مثالاً يطابق ومثالاً لا يطابق.', 'Explain the pattern `^[A-Z]\\w+$` to a colleague aloud, with one example that matches and one that does not.',
      'مثل: It starts with one capital letter. Then it has one or more letters, digits or underscores, and it ends there. Sara matches, and sara does not.', 'Like: It starts with one capital letter. Then it has one or more letters, digits or underscores, and it ends there. Sara matches, and sara does not.')
  ],
  code: [
    { u: B('شرح نمط', 'Explain a pattern'), p: 'The pattern starts with ___.\nThen it has ___.\nIt ends with ___.\nIt matches ___, but it doesn\'t match ___.' },
    { u: B('أين وصلت في البحث', 'How far you are'), p: "It can't be ___, because ___.\nIt might be ___.\nI've narrowed it down to ___." }
  ],
  words: [
    W('regular expression', 'تعبير نمطي للبحث في النص', 'a short description of the form of a text', 'Use a regular expression to find the dates.'),
    W('pattern', 'نمط', 'the form that you look for', 'The pattern has three digits.'),
    W('match', 'يطابق؛ مطابقة', 'to fit a pattern; a result of a search', 'The search found six matches.'),
    W('digit', 'رقم من 0 إلى 9', 'a number from 0 to 9', 'The code has six digits.'),
    W('case-sensitive', 'يفرّق بين الحروف الكبيرة والصغيرة', 'when A and a are not the same', 'Passwords are case-sensitive.'),
    W('wildcard', 'رمز يعني أي شيء', 'a symbol that means anything', 'The wildcard * matches every file.'),
    W('narrow down', 'يضيّق الاحتمالات', 'to make a list of possible causes smaller', 'We narrowed it down to two files.'),
    W('guess', 'تخمين؛ يخمّن', 'an idea that you have not checked', 'My guess is the cache.')
  ],
  drills: [
    FIX('The pattern not match emails with a plus sign.', ["The pattern doesn't match emails with a plus sign.", 'The pattern does not match emails with a plus sign.'], [B('النفي في المضارع البسيط مع المفرد.', 'Make the negative of the present simple, for one thing.')]),
    FIX('It cannot be the server is down, because other pages work.', ["It can't be the server, because other pages work.", 'It cannot be the server, because other pages work.'], [B("بعد It can't be يأتي اسم وحده.", "After It can't be we need only a noun.")]),
    WRITE('قل إنك لست متأكداً، وربما تكون الذاكرة المؤقتة السبب. ابدأ بـ It might واستخدم the cache.', 'You are not sure, but the cache is a possible cause. Say it with It might and the cache.', ['It might be the cache.'],
      [B('might ثم be كما هي ثم الاسم.', 'might, then be with no change, and then the noun.')]),
    SAY('The code starts with two letters and ends with four digits.'),
    FREE('اشرح النمط `^[A-Z]{2}\\d{4}$` في 3 جمل أو أكثر: It starts with، ثم It ends with، ثم مثال بـ matches ومثال بـ doesn\'t match.', "Explain the pattern `^[A-Z]{2}\\d{4}$` in 3 sentences or more: It starts with, It ends with, and then one example with matches and one with doesn't match.",
      "It starts with two capital letters. It ends with four digits. It matches AB1234, but it doesn't match ab1234.",
      [SENT(3), RU('\\bstarts with (exactly )?two capital letters\\b', '`starts with two capital letters`', '`starts with two capital letters`'), RU('\\bends with (exactly )?four digits\\b', '`ends with four digits`', '`ends with four digits`'), RU('\\bmatches "?[A-Z]{2}\\d{4}\\b', 'مثال صحيح بعد `matches`: حرفان كبيران ثم أربعة أرقام', 'a correct example after `matches`: two capital letters and four digits', { cs: 1 }), RU("\\b(doesn't|does not) match \\S+", "`doesn't match` ومثال", "`doesn't match` and an example")],
      ["It starts with two letters. It ends with four digits. It matches AB1234, but it doesn't match ab1234.", "It starts with two capital letters. It ends with four digits. It matches ab1234, but it doesn't match AB12."],
      [B('القالب الأول في قسم الكود: starts، ثم ends، ثم matches.', 'The first pattern in the code section: starts, ends, matches.')])
  ],
  read: [
    R('regex101', 'https://regex101.com/', 'اكتب نمطاً من درس اليوم واقرأ قسم Explanation: الموقع يشرح كل رمز بجملة.', "Type a pattern from today's lesson and read the Explanation part: the site explains every symbol in a sentence."),
    R('Python — Regular Expression HOWTO', 'https://docs.python.org/3/howto/regex.html', 'اقرأ حتى Repeating Things فقط.', 'Read only as far as Repeating Things.'),
    R('MDN — Regular expressions', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions', 'مرجع. ابحث فيه عن معنى `+` و `?` بالإنجليزية.', 'A reference. Look for the meaning of `+` and `?` in English.')
  ],
  challenge: B('اكتب نمطاً يجد التواريخ بشكل 2027-03-04 في نص، وجرّبه على خمسة أمثلة صحيحة وخمسة خاطئة. اشرحه في جملتين.', 'Write a pattern that finds dates like 2027-03-04 in a text, and test it on five correct and five wrong examples. Explain it in two sentences.'),
  quiz: [
    Q(B('كيف تقرأ `\\.pdf$`؟', 'How do you read `\\.pdf$`?'), ['It ends with .pdf.', 'It starts with .pdf.', 'It has many PDF files.', 'It has no PDF.'], B('علامة $ تعني نهاية النص، و \\. هي النقطة نفسها.', '$ is the end of the text, and \\. is a real point.')),
    Q(B('`\\d{4}` تعني:', '`\\d{4}` means:'), ['exactly four digits', 'the digit 4', 'four or more letters', 'a word with d'], B('\\d رقم واحد، و {4} تكرره أربع مرات بالضبط.', '\\d is one digit, and {4} says exactly four of them.')),
    Q(B('بحثت عن error ولم تجد Error. السبب:', 'You searched for error, and did not find Error. The reason is:'), ['The search is case-sensitive.', 'The search is greedy.', 'The log is redacted.', 'The pattern is optional.'], B('البحث يفرّق بين الحرف الكبير E والصغير e.', 'The search sees a capital E and a small e as different letters.')),
    Q(B('The first 500 rows are fine. ما الخطوة التالية؟', 'The first 500 rows are fine. What is the next step?'), [B('أبحث في النصف الثاني', 'look in the second half'), B('أبحث في النصف الأول مرة ثانية', 'look in the first half again'), B('أحذف الملف', 'delete the file'), B('أكتب تقريراً فارغاً', 'write an empty report')], B('استبعدنا النصف الأول، فالمشكلة في النصف الآخر.', 'We can rule out the first half, so the problem is in the other one.')),
    Q(B('Other pages work, so it ___ be the server.', 'Other pages work, so it ___ be the server.'), ["can't", 'must', 'should', 'might'], B('الخادم يعمل لأن الصفحات الأخرى تعمل، فهذا مستحيل.', 'The server works, because it shows the other pages. So this is not possible.')),
    Q(B('أيّ جملة تقول إنك متأكد أكثر؟', 'Which sentence shows that you are more sure?'), ['It must be the update.', 'It might be the update.', "Maybe it's the update.", 'It could be the update.'], B('must للاستنتاج القوي بدليل، والباقي احتمالات فقط.', 'must says that you have a good reason. The others are only ideas.')),
    T(B('أكمل بكلمة واحدة: I searched ___ the word "timeout".', 'Complete with one word: I searched ___ the word "timeout".'), ['for'], B('search for تعني تبحث عن شيء معيّن تريده.', 'search for means that you want to find this thing.')),
    T(B('أكمل بكلمة واحدة: The u in colou?r is ___. (قد يوجد وقد لا يوجد)', 'Complete with one word: The u in colou?r is ___. (it can be there or not)'), ['optional'], B('علامة ? بعد الحرف تجعله اختيارياً: optional.', 'The ? after a letter says that you can leave it out.')),
    O(B('رتّب البحث عن السبب:', 'Put the search for the cause in order:'), ['Reproduce the bug.', 'Cut the problem in half.', 'Rule out the half that works.', 'Narrow it down to one row.', 'Fix the cause.'], B('تعيد الخطأ أولاً، ثم تضيّق البحث، ثم تصلح.', 'First make it happen again, then make the search smaller, and then fix it.'))
  ]
};
