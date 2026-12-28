const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('علامات الترقيم والرموز بأسمائها', 'Punctuation and symbols by name'),
  goal: B('تضع الفاصلة والنقطتين والشرطة في مكانها، وتقرأ أي أمر بصوتك رمزاً رمزاً.', 'Put commas, colons and hyphens in the right place, and read any command aloud, symbol by symbol.'),
  learn: [
    L(B('الفاصلة: ثلاثة أماكن', 'The comma: three places'),
      B('1. **في قائمة من ثلاثة أو أكثر**: Python, Node, and Docker\n   الفاصلة قبل and اسمها Oxford comma. دليل Google يستخدمها، لأنها تمنع الالتباس.\n2. **بعد كلمة افتتاحية**: First, open the file. / However, it is slow.\n3. **بعد جملة الشرط إذا جاءت أولاً**: If it fails, try again.\n   وإذا جاءت آخراً فلا فاصلة: Try again if it fails.', '1. **in a list of three or more**: Python, Node, and Docker\n   The comma before and is called the Oxford comma. The Google guide uses it, because it stops a wrong meaning.\n2. **after an opening word**: First, open the file. / However, it is slow.\n3. **after the if part when it comes first**: If it fails, try again.\n   When it comes last, there is no comma: Try again if it fails.'),
      'You need Node, Docker, and a free account.\nWhen the test ends, close the window.',
      B('لا تفصل بين الفاعل والفعل بفاصلة: ✗ The script, deletes old files.', 'Do not put a comma between the subject and the verb: ✗ The script, deletes old files.')),
    L(B('النقطتان والفاصلة المنقوطة', 'The colon and the semicolon'),
      B('- **النقطتان (:)** تعني «وهي كالآتي»، وقبلها جملة كاملة:\n  You need three things**:** Node, Docker, and an account.\n- **الفاصلة المنقوطة (;)** تصل جملتين كاملتين بينهما صلة:\n  The job failed**;** we ran it again.\n\nإذا ترددت فاستخدم نقطة. الجملتان القصيرتان صحيحتان دائماً.\n\nولا توجد مسافة قبل هذه العلامات: `things:` وليس `things :`', '- **A colon (:)** says "here they are". A full sentence comes before it:\n  You need three things**:** Node, Docker, and an account.\n- **A semicolon (;)** joins two full sentences with one idea:\n  The job failed**;** we ran it again.\n\nIf you are not sure, use a full stop. Two short sentences are always correct.\n\nThere is no space before these marks: `things:` and not `things :`'),
      '✓ The file has two parts: a header and a body.\n✗ The file has: a header and a body.',
      B('لا تضع النقطتين بعد فعل مثل has أو are مباشرة. أكمل الجملة أولاً.', 'Do not put a colon directly after a verb like has or are. Finish the sentence first.')),
    L(B('الشرطة في الصفات المركبة', 'The hyphen'),
      B('كلمتان تصفان الاسم **الذي بعدهما** تتصلان بشرطة:\n- a **well-known** library\n- a **read-only** file\n- a **five-minute** job (بلا s!)\n- a **step-by-step** guide\n\nوإذا جاءتا بعد الاسم فلا شرطة غالباً: The library is well known.\n\nولا شرطة بعد ظرف آخره ly: a **newly created** file.', 'When two words describe the noun **after** them, a hyphen joins them:\n- a **well-known** library\n- a **read-only** file\n- a **five-minute** job (with no s!)\n- a **step-by-step** guide\n\nAfter the noun there is usually no hyphen: The library is well known.\n\nThere is no hyphen after an adverb with ly: a **newly created** file.'),
      'This is a ten-minute video.\nThe video is ten minutes long.',
      B('a five-minutes job خطأ. الكلمة هنا صفة، والصفة في الإنجليزية لا تُجمع.', '"a five-minutes job" is wrong. Here the word is an adjective, and English adjectives have no plural.')),
    L(B('أسماء الأقواس والرموز', 'The names of brackets and symbols'),
      B('- `( )` **parentheses**، وفي بريطانيا round brackets\n- `[ ]` **square brackets**\n- `{ }` **curly braces**\n- `< >` **angle brackets**\n- `*` **asterisk** (في الكلام: star)\n- `#` **hash**، وفي أمريكا pound sign\n- `&` **ampersand** (and)\n- `/` **slash**، و `\\` **backslash**\n- `|` **pipe**، و `~` **tilde**، و `@` **at**\n- `_` **underscore**، و `-` **dash** أو hyphen', '- `( )` **parentheses**, or round brackets in Britain\n- `[ ]` **square brackets**\n- `{ }` **curly braces**\n- `< >` **angle brackets**\n- `*` **asterisk** (when you speak: star)\n- `#` **hash**, or pound sign in America\n- `&` **ampersand** (and)\n- `/` **slash**, and `\\` **backslash**\n- `|` **pipe**, `~` **tilde**, `@` **at**\n- `_` **underscore**, `-` **dash** or hyphen'),
      '"docker run -it" = docker run, dash i t\n"/api/orders" = slash API slash orders',
      B('الشرطة العادية / تميل إلى الأمام، و \\ إلى الخلف. مسارات Windows وحدها تستخدم الثانية.', 'The slash / leans forward, and \\ leans back. Only Windows paths use the second one.')),
    L(B('علامات التنصيص والـ apostrophe', 'Quotation marks and the apostrophe'),
      B('- **علامات التنصيص** لنص يظهر كما هو: You should see "Saved".\n- **الأزرار** بخط عريض بلا علامات: Click **Save**.\n- **الأوامر والملفات** بـ inline code: Run `npm test`.\n\n**الـ apostrophe**:\n- ملكية: the user**\'s** name (واحد)، the users**\'** names (كثير)\n- اختصار: it**\'s** = it is\n- **its** بلا علامة = ملكه: The app and **its** settings', '- **Quotation marks** are for text that appears exactly like this: You should see "Saved".\n- **Buttons** are bold, with no marks: Click **Save**.\n- **Commands and files** are inline code: Run `npm test`.\n\n**The apostrophe**:\n- for an owner: the user**\'s** name (one), the users**\'** names (many)\n- for a short form: it**\'s** = it is\n- **its** with no mark shows an owner: The app and **its** settings'),
      "It's a small app. Its code is open.",
      B('الاختبار: ضع it is مكانها. إذا بقيت الجملة صحيحة فاكتب it\'s، وإلا فاكتب its.', "The test: put it is there. If the sentence is still correct, write it's. If not, write its."))
  ],
  practice: [
    P('ضع الفواصل: First open the file. / You need Node Docker and Git. / If it fails try again. / However it is slow.', 'Add the commas: First open the file. / You need Node Docker and Git. / If it fails try again. / However it is slow.',
      'First, open the file. / You need Node, Docker, and Git. / If it fails, try again. / However, it is slow.', 'First, open the file. / You need Node, Docker, and Git. / If it fails, try again. / However, it is slow.'),
    P("its أم it's؟ ___ ready. / The server and ___ logs. / ___ a five-minute job. / Every project has ___ own README.", "its or it's? ___ ready. / The server and ___ logs. / ___ a five-minute job. / Every project has ___ own README.",
      "It's / its / It's / its", "It's / its / It's / its"),
    P('حوّل إلى صفة قبل الاسم: a job that takes ten minutes / a guide that goes step by step / a file that you can only read', 'Change these to an adjective before the noun: a job that takes ten minutes / a guide that goes step by step / a file that you can only read',
      'a ten-minute job / a step-by-step guide / a read-only file', 'a ten-minute job / a step-by-step guide / a read-only file'),
    P('اقرأ بصوتك رمزاً رمزاً: `/users/{id}` / `list[0]` / `#help` / `my_file.txt` / `C:\\data`', 'Read these aloud, symbol by symbol: `/users/{id}` / `list[0]` / `#help` / `my_file.txt` / `C:\\data`',
      'slash users slash, ID in curly braces / list, square brackets, zero / hash help / my underscore file dot T X T / C colon backslash data', 'slash users slash, ID in curly braces / list, square brackets, zero / hash help / my underscore file dot T X T / C colon backslash data'),
    P('أصلح علامات هذه الجملة: The app has : two parts , a website and an API', 'Correct the punctuation: The app has : two parts , a website and an API',
      'The app has two parts: a website and an API.', 'The app has two parts: a website and an API.'),
    P('خذ فقرة كتبتها في الأسبوع الماضي، وابحث عن ثلاثة أشياء: فاصلة ناقصة، ومسافة قبل علامة، و its أو it\'s.', "Take a paragraph that you wrote last week and look for three things: a missing comma, a space before a mark, and its or it's.",
      'الفقرة نفسها بعد التصحيح، وتحتها سطر عن كل تغيير.', 'The same paragraph after the corrections, with one line about each change.')
  ],
  code: [
    { u: B('جمل بعلامات صحيحة', 'Sentences with correct marks'), p: 'You need ___ things: ___, ___, and ___.\nIf ___, ___.\nFirst, ___. Then ___.\nIt\'s a ___-minute ___.' }
  ],
  words: [
    W('colon', 'نقطتان (:)', 'the mark : before a list or an example', 'Put a colon before the list.'),
    W('semicolon', 'فاصلة منقوطة (;)', 'the mark ; between two full sentences', 'Some languages need a semicolon at the end of a line.'),
    W('hyphen', 'شرطة قصيرة (-)', 'the short line that joins two words', 'Read-only has a hyphen.'),
    W('quotation marks', 'علامتا تنصيص', 'the marks " " around exact words', 'Put the text in quotation marks.'),
    W('parentheses', 'قوسان ( )', 'the marks ( )', 'The arguments go in parentheses.'),
    W('square brackets', 'قوسان مربعان [ ]', 'the marks [ ]', 'A list is written in square brackets.'),
    W('asterisk', 'نجمة (*)', 'the mark *', 'The asterisk means every file.'),
    W('backslash', 'شرطة مائلة إلى الخلف (\\)', 'the mark \\', 'Windows paths use a backslash.')
  ],
  drills: [
    FIX('The app saves it\'s settings in a file.', ['The app saves its settings in a file.'], [B('هل تستطيع أن تقول it is settings؟', 'Can you say "it is settings"?')], { strict: 1 }),
    FIX('If the build fails run the tests again.', ['If the build fails, run the tests again.'], [B('جملة if جاءت أولاً. ماذا ينقص بعدها؟', 'The if part comes first. What is missing after it?')], { strict: 1 }),
    WRITE('اكتب: تحتاج إلى ثلاثة أشياء: Node و Docker و Git. ابدأ بـ You need three things واستخدم النقطتين.', 'Write that three things are necessary: Node, Docker and Git. Start with You need three things, and use a colon.', ['You need three things: Node, Docker, and Git.', 'You need three things: Node, Docker and Git.'],
      [B('جملة كاملة، ثم نقطتان، ثم القائمة بفواصل.', 'A full sentence, a colon, and then the list with commas.')], { strict: 1 }),
    SAY("It's a five-minute job."),
    FREE('اكتب 3 جمل أو أكثر لقسم Requirements: جملة فيها نقطتان قبل قائمة من ثلاثة أشياء، وجملة تبدأ بـ If فيها فاصلة، وصفة بشرطة مثل ten-minute.', 'Write 3 sentences or more for a Requirements part: one with a colon before a list of three things, one that starts with If and has a comma, and one adjective with a hyphen, like ten-minute.',
      "You need three things: Node, Docker, and a free account. If you don't have Docker, install it first. It's a ten-minute job.",
      [SENT(3), RU('\\w: \\S[^.:]*, [^.:]*,? and \\S', 'نقطتان، ثم قائمة من ثلاثة أشياء بفواصل', 'a colon, and then a list of three things with commas'), RU('\\bIf [^,.]+, \\w', 'جملة `If` وبعدها فاصلة', 'an `If` sentence with a comma', { cs: 1 }), RU('\\b[a-z]+-[a-z]+(-[a-z]+)? [a-z]+', 'صفة بشرطة قبل اسم، مثل `ten-minute job`', 'an adjective with a hyphen before a noun, like `ten-minute job`'), RU('\\w \\s*[:,;](\\s|$)', 'بلا مسافة قبل العلامة', 'no space before a mark', { not: 1 })],
      ["You need three things : Node, Docker, and Git. If you don't have Docker, install it first. It's a ten-minute job.", "You need three things: Node, Docker, and Git. If you don't have Docker install it first. It's a ten-minute job.", "You need three things: Node, Docker, and Git. If you don't have Docker, install it first. It takes ten minutes."],
      [B('ابدأ من الجمل في قسم الكود.', 'Start from the sentences in the code section.')])
  ],
  read: [
    R('Google style guide — Commas', 'https://developers.google.com/style/commas', 'اقرأ أول قاعدتين مع أمثلتهما.', 'Read the first two rules with their examples.'),
    R('Google style guide — Hyphens', 'https://developers.google.com/style/hyphens', 'اقرأ الأمثلة فقط، واكتب ثلاث صفات بشرطة ستستخدمها.', 'Read only the examples, and write three adjectives with a hyphen that you will use.'),
    R('Cambridge Grammar — Punctuation', 'https://dictionary.cambridge.org/grammar/british-grammar/punctuation', 'مرجع لكل العلامات بأسمائها. انظر إلى الجدول.', 'A reference for all the marks and their names. Look at the table.')
  ],
  challenge: B('اختر أمراً طويلاً فيه رموز كثيرة، وأمله على صديق بصوتك فقط. هل كتبه كما هو؟', 'Choose a long command with many symbols and say it to a friend, only with your voice. Did they write it correctly?'),
  quiz: [
    Q(B('أيّ جملة علاماتها صحيحة؟', 'Which sentence has the correct marks?'), ['You need two things: a phone and a key.', 'You need: a phone and a key.', 'You need two things : a phone and a key.', 'You need two things; a phone and a key.'], B('جملة كاملة قبل النقطتين، ومن دون مسافة قبلهما.', 'There is a full sentence before the colon and no space.')),
    Q(B('This is a ___ video.', 'This is a ___ video.'), ['ten-minute', 'ten-minutes', 'ten minutes', 'tens-minute'], B('هذه صفة قبل الاسم، فتأتي بشرطة ومن دون s الجمع.', 'It is an adjective before the noun: with a hyphen and no plural s.')),
    Q(B('The project and ___ license.', 'The project and ___ license.'), ['its', "it's", "its'", 'it is'], B('الرخصة ملك المشروع، ولا يصح it is هنا: its.', 'The license is of the project, and it is does not work here: its.')),
    Q(B('ما اسم { } بالإنجليزية؟', 'What do we call { }?'), ['curly braces', 'square brackets', 'parentheses', 'angle brackets'], B('curly تعني متموج، وهذا شكل القوسين فعلاً.', 'curly means with curves, and that is how they look.')),
    Q(B('أين تحتاج إلى فاصلة؟', 'Which sentence needs a comma?'), ['When it ends close the window.', 'Close the window when it ends.', 'The window closes at the end.', 'It ends and the window closes.'], B('جملة When جاءت أولاً، فنضع فاصلة بعد ends.', 'The When part comes first, so a comma goes after ends.')),
    Q(B('كيف تكتب زراً اسمه Save في دليل؟', 'How do you write a button called Save in a guide?'), ['Click **Save**.', 'Click "the Save".', 'Click `save()`.', 'Click SAVE!!!'], B('أسماء الأزرار بخط عريض، وكما تظهر على الشاشة.', 'Button names are bold and look the same as on the screen.')),
    T(B('اكتب اسم الرمز `_` بالإنجليزية.', 'Write the name of the symbol `_`.'), ['underscore'], B('كلمة under تعني تحت، و score خط: خط تحت الكلمة.', 'under is below, and a score is a line: a line below.')),
    T(B("أكمل بـ its أو it's: ___ not ready yet.", "Complete with its or it's: ___ not ready yet."), ["It's"], B("نستطيع أن نقول It is not ready، فالصحيح It's.", "We can say It is not ready yet, so the answer is It's.")),
    O(B('رتّب الجملة بعلاماتها:', 'Put the sentence with its marks in order:'), ['If', 'the test fails,', 'read', 'the first', 'error.'], B('جملة الشرط أولاً ومعها الفاصلة، ثم الأمر.', 'The if part comes first with its comma, and then the command.'))
  ]
};
