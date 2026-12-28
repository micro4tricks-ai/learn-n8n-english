const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('شكل الملاحظة الجيدة', 'The shape of a good comment'),
  goal: B('تكتب ملاحظة مراجعة من ثلاثة أجزاء، وتقول كم هي مهمة، وتتكلم عن الكود لا عن صاحبه.', 'Write a review comment in three parts, say how important it is, and talk about the code and not about its author.'),
  learn: [
    L(B('لاحظت، ولأن، وأقترح', 'I noticed, because, I suggest'),
      B("1. **ما لاحظته**: This function reads the full file **every time**.\n2. **لماذا يهم**: With a big file, the page **may** take seconds to open.\n3. **ماذا تقترح**: **Could we** read it once and keep the result?\n\n- ✗ This is wrong.\n- ✗ Why?\n- ✗ Fix this.\n\nمن يقرأ ملاحظتك بعد أسبوع يجب أن يعرف ماذا يفعل من دون أن يسألك.", "1. **what you noticed**: This function reads the full file **every time**.\n2. **why it matters**: With a big file, the page **may** take seconds to open.\n3. **what you suggest**: **Could we** read it once and keep the result?\n\n- ✗ This is wrong.\n- ✗ Why?\n- ✗ Fix this.\n\nA person who reads your comment next week should know what to do, and should not need to ask you."),
      'This function reads the full file every time. With a big file, the page may be slow. Could we read it once?',
      B('ملاحظة بلا سبب تبدو رأياً. السبب هو ما يقنع.', 'A comment with no reason looks like an opinion. The reason is what convinces people.')),
    L(B('عن الكود، لا عن الشخص', 'About the code, not the person'),
      B("- ✗ **You** wrote this wrong.\n- ✓ **This function** fails when the list is empty.\n- ✗ **You** always forget the tests.\n- ✓ **There are no tests** for the empty case.\n- ✗ **Why did you** do it this way?\n- ✓ **What's the reason for** using a loop here?\n\nالفاعل هو الكود: This function، The query، This name. أو we: **Could we** rename it?", "- ✗ **You** wrote this wrong.\n- ✓ **This function** fails when the list is empty.\n- ✗ **You** always forget the tests.\n- ✓ **There are no tests** for the empty case.\n- ✗ **Why did you** do it this way?\n- ✓ **What's the reason for** using a loop here?\n\nThe subject is the code: This function, The query, This name. Or use we: **Could we** rename it?"),
      "There are no tests for the empty case. Could we add one?",
      B('you مقبولة في المدح: You made this much easier to read.', 'you is fine when you say something good: You made this much easier to read.')),
    L(B('كم هي مهمة؟ ضع كلمة في أولها', 'How important is it? Put a word at the start'),
      B("- **Nit:** تفصيل صغير جداً، ولا يمنع الدمج.\n- **Optional:** اقتراح، والقرار لك.\n- **Question:** أريد أن أفهم.\n- **Blocking:** يجب أن يُصلح قبل الدمج.\n\n- **Nit:** there's a typo in this comment.\n- **Blocking:** the password is written in the code.\n\nبلا هذه الكلمة قد يظن الكاتب أن كل ملاحظاتك تمنع الدمج. ويشرح دليل Google للمراجعة الفكرة نفسها.", "- **Nit:** a very small thing that does not stop the merge.\n- **Optional:** an idea, and you decide.\n- **Question:** I want to understand.\n- **Blocking:** this needs a fix before the merge.\n\n- **Nit:** there's a typo in this comment.\n- **Blocking:** the password is written in the code.\n\nWith no label, the author may think that every comment stops the merge. The review guide from Google explains the same idea."),
      "Nit: there's a typo in the name of this variable.",
      B('عشرون ملاحظة Nit في طلب واحد كثيرة. اكتب ثلاثاً، واترك التنسيق لأداة آلية.', 'Twenty nits in one pull request are too many. Write three, and let a tool fix the format.')),
    L(B('كلمات لوصف ما تراه', 'Words for what you see'),
      B("- **hard-coded**: القيمة مكتوبة داخل الكود: The price is hard-coded.\n- **a magic number**: رقم بلا تفسير: What does 86400 mean here?\n- **dead code**: كود لا يصل إليه أحد.\n- **a side effect**: الدالة تغيّر شيئاً لا يتوقعه القارئ.\n- **readability**: سهولة القراءة.\n\n- **This looks like** dead code. Can we remove it?\n- **It's hard to tell** what this number means.", "- **hard-coded**: the value is written in the code: The price is hard-coded.\n- **a magic number**: a number with no explanation: What does 86400 mean here?\n- **dead code**: code that never runs.\n- **a side effect**: the function changes something that the reader does not expect.\n- **readability**: how easy it is to read.\n\n- **This looks like** dead code. Can we remove it?\n- **It's hard to tell** what this number means."),
      'What does 86400 mean here? A name like SECONDS_PER_DAY would help.',
      B("It looks like و It seems تتركان باباً لاحتمال أنك لم ترَ كل شيء.", 'It looks like and It seems leave room: maybe you did not see everything.')),
    L(B('قل ما أعجبك أيضاً', 'Say what is good, too'),
      B("المراجعة ليست قائمة أخطاء فقط:\n- **Nice!** This is much easier to read.\n- **I like how** you split this function.\n- **I didn't know** about this method. Thanks!\n- **Great test names.**\n\nوفي النهاية ملخص:\n> **Overall** this looks good. I left two questions and one blocking comment about the password.\n\nكن محدداً: Nice! وحدها لطيفة، ومع سبب تعلّم.", "A review is not only a list of problems:\n- **Nice!** This is much easier to read.\n- **I like how** you split this function.\n- **I didn't know** about this method. Thanks!\n- **Great test names.**\n\nAt the end, write a summary:\n> **Overall** this looks good. I left two questions and one blocking comment about the password.\n\nBe exact: Nice! alone is friendly, and with a reason it teaches something."),
      'Overall this looks good. I left one blocking comment and two nits.',
      B('المدح الكاذب قبل النقد واضح للجميع. امدح ما أعجبك حقاً فقط.', 'Everybody can see false praise before criticism. Say only what you really like.'))
  ],
  practice: [
    P('حوّلها إلى ملاحظة من ثلاثة أجزاء: "This name is bad." (المتغير اسمه x)', 'Turn this into a comment with three parts: "This name is bad." (the variable is called x)',
      "مثل: The name x doesn't say what it holds. It's hard to follow in the loop below. Could we call it orderCount?", "Like: The name x doesn't say what it holds. It's hard to follow in the loop below. Could we call it orderCount?"),
    P('اجعلها عن الكود: You forgot the error case. / Why did you copy this? / Your function is too long.', 'Make these about the code: You forgot the error case. / Why did you copy this? / Your function is too long.',
      "مثل: The error case isn't handled here. / This looks the same as the code in orders.js. Could we share it? / This function does three things. Could we split it?", "Like: The error case isn't handled here. / This looks the same as the code in orders.js. Could we share it? / This function does three things. Could we split it?"),
    P('Nit أم Blocking أم Question أم Optional؟ مفتاح API داخل الكود / مسافة زائدة / لا تفهم سبب شرط / اسم أوضح ممكن', 'Nit, Blocking, Question or Optional? an API key in the code / an extra space / you do not understand a condition / a clearer name is possible',
      'Blocking / Nit / Question / Optional', 'Blocking / Nit / Question / Optional'),
    P('ما الكلمة؟ رقم 3600 بلا تفسير / دالة لا يستدعيها أحد / عنوان بريد مكتوب في الكود / دالة اسمها getUser وتحذف سجلاً', 'What is the word? the number 3600 with no explanation / a function that nobody uses / an email address written in the code / a function called getUser that also deletes a record',
      'magic number / dead code / hard-coded / side effect', 'magic number / dead code / hard-coded / side effect'),
    P('راجع هذا الكود واكتب ملاحظتين: `function f(a) { return a * 0.15 }`', 'Review this code and write two comments: `function f(a) { return a * 0.15 }`',
      "مثل: Optional: the name f doesn't say what the function does. How about calculateVat? / 0.15 is a magic number. Could we give it a name like VAT_RATE?", "Like: Optional: the name f doesn't say what the function does. How about calculateVat? / 0.15 is a magic number. Could we give it a name like VAT_RATE?"),
    P('اكتب ملخص مراجعة من جملتين لطلب فيه خطأ واحد خطير وتفصيلان صغيران.', 'Write the summary of a review in two sentences: there is one serious problem and two small things.',
      'مثل: Overall this is easy to follow, and I like the tests. I left one blocking comment about the empty list, and two nits.', 'Like: Overall this is easy to follow, and I like the tests. I left one blocking comment about the empty list, and two nits.')
  ],
  code: [
    { u: B('ملاحظة كاملة', 'A full comment'), p: '___: ___ (what you noticed).\n___ (why it matters).\nCould we ___?' },
    { u: B('ملخص المراجعة', 'The review summary'), p: 'Overall ___. I like how ___.\nI left ___ blocking comment(s) and ___ nit(s).' }
  ],
  words: [
    W('nitpick', 'ملاحظة على تفصيل صغير جداً', 'a comment about a very small thing', 'This is only a nitpick.'),
    W('blocking', 'يمنع الدمج', 'so important that it stops the merge', 'I have one blocking comment.'),
    W('readability', 'سهولة القراءة', 'how easy a text or code is to read', 'Short functions help readability.'),
    W('hard-coded', 'مكتوب مباشرة داخل الكود', 'written in the code and not in the settings', 'The address is hard-coded.'),
    W('magic number', 'رقم بلا تفسير', 'a number in code with no explanation', 'What is this magic number?'),
    W('dead code', 'كود لا يُنفَّذ أبداً', 'code that never runs', 'We removed 200 lines of dead code.'),
    W('side effect', 'أثر جانبي', 'a change that the reader does not expect', 'This function has a side effect.'),
    W('naming', 'التسمية', 'how we choose names in code', 'Good naming saves comments.')
  ],
  drills: [
    FIX('You wrote this function wrong when list is empty.', ['This function fails when the list is empty.', "This function doesn't work when the list is empty.", 'This function breaks when the list is empty.', 'The function fails when the list is empty.'], [B('ابدأ بالكود: This function، ثم فعل fails.', 'Start with the code: This function, and then the verb fails.')]),
    FIX('There is no tests for this case.', ['There are no tests for this case.', "There aren't any tests for this case."], [B('tests جمع.', 'tests is plural.')]),
    WRITE('اسأل بلطف عن سبب استعمال حلقة هنا. ابدأ بـ What\'s the reason for واستخدم a loop here.', "Ask in a friendly way why the author chose a loop. Start with What's the reason for, and use using a loop here.", ["What's the reason for using a loop here?", 'What is the reason for using a loop here?'],
      [B('بعد for يأتي الفعل بـ ing.', 'After for the verb takes ing.')]),
    SAY('Overall this looks good. I left two small comments.'),
    FREE('اكتب ملاحظة مراجعة في 3 جمل أو أكثر: تبدأ بـ Nit أو Optional أو Blocking ثم نقطتين، وفيها سبب بـ may أو might أو because، واقتراح بـ Could we. لا تبدأ أيّ جملة بـ You.', 'Write a review comment in 3 sentences or more: start with Nit, Optional or Blocking and a colon, give a reason with may, might or because, and make a suggestion with Could we. Do not start any sentence with You.',
      'Blocking: this function reads the full file every time. With a big file, the page may take seconds to open. Could we read it once and keep the result?',
      [SENT(3), RU('^(nit|optional|blocking|question):', 'كلمة الأهمية ثم نقطتان', 'a label and a colon'), RU('\\b(may|might|because)\\b', 'سبب بـ `may` أو `might` أو `because`', 'a reason with `may`, `might` or `because`'), RU('\\bcould we\\b[^.!?]*\\?', 'اقتراح بـ `Could we … ?`', 'a suggestion with `Could we … ?`'), RU('(^|[.!?:] )you\\b', 'لا جملة تبدأ بـ `You`', 'no sentence starts with `You`', { not: 1 })],
      ['Blocking: You forgot the empty list. The page may crash. Could we check it first?', 'Nit: this name is not clear. Change it now. It is bad because nobody understands it.'],
      [B('القالب الأول في قسم الكود هو الملاحظة كلها.', 'The first pattern in the code section is the full comment.')])
  ],
  read: [
    R('Google — How to write code review comments', 'https://google.github.io/eng-practices/review/reviewer/comments.html', 'قصير وواضح. اقرأ Courtesy و Label comment severity.', 'Short and clear. Read Courtesy and Label comment severity.'),
    R('Conventional Comments', 'https://conventionalcomments.org/', 'اقرأ قائمة Labels. أيّها ستستخدم؟', 'Read the list of labels. Which ones will you use?'),
    R('Google — What to look for in a code review', 'https://google.github.io/eng-practices/review/reviewer/looking-for.html', 'اعمل scan للعناوين: ما أول ما ينظرون إليه؟', 'Scan the headings: what do they look at first?')
  ],
  challenge: B('افتح Pull Request مغلقاً في مشروع مشهور. اختر ملاحظة جيدة وأخرى ضعيفة، وأعد كتابة الضعيفة من ثلاثة أجزاء. لا تنشر شيئاً هناك.', 'Open a closed pull request in a well-known project. Choose a good comment and a weak one, and write the weak one again in three parts. Do not post anything there.'),
  quiz: [
    Q(B('أيّ ملاحظة أفضل؟', 'Which comment is the best?'), ['This may fail for an empty list. Could we check it first?', 'You always forget the simple cases, and we talked about it.', 'Wrong.', 'Why???'], B('فيها ما لاحظته، والخطر، واقتراح، وكلها عن الكود.', 'It has what you noticed, the risk and a suggestion, all about the code.')),
    Q(B('Nit: extra space here. المعنى:', 'Nit: extra space here. It means:'), [B('شيء صغير لا يمنع الدمج', 'a small thing that does not stop the merge'), B('خطأ خطير يجب إصلاحه الآن وإلا رُفض الطلب', 'a serious error that must be fixed now'), B('لا أفهم هذا السطر', 'I do not understand this line'), B('السطر ممتاز', 'the line is great')], B('كلمة Nit تطمئن الكاتب: يمكنك أن تدمج بلا إصلاحها.', 'The word Nit tells the author that the merge can go on.')),
    Q(B('كلمة مرور داخل الكود. التصنيف:', 'There is a password in the code. The label is:'), ['Blocking', 'Nit', 'Optional', 'Praise'], B('سر في المستودع خطر حقيقي، فلا دمج قبل إزالته.', 'A secret in the repository is a real danger, so it stops the merge.')),
    Q(B('الكود لا يصل إلى هذا الجزء أبداً. هذا:', 'The program never gets to this part. It is:'), ['dead code', 'a side effect', 'hard-coded', 'naming'], B('الكود الميت dead code يمكن حذفه، فلا شيء يستخدمه.', 'dead code can go away, because nothing uses it.')),
    Q(B('أيّ سؤال لا يضع الكاتب في موقف الدفاع؟', 'Which question does not put the author on the defensive?'), ["What's the reason for this check?", 'Why did you write it in such a strange way?', 'Did you even test it?', 'Who told you to do that?'], B('يسأل عن السبب، وقد يكون هناك سبب جيد لا تعرفه.', 'It asks for the reason, and there may be a good one that you do not know.')),
    Q(B('if (days > 14) بلا أيّ شرح. تقول إن 14:', 'if (days > 14) with no explanation. You say that 14 is:'), ['a magic number', 'a side effect', 'a nitpick', 'dead code'], B('رقم لا يعرف القارئ من أين جاء، فأعطه اسماً.', 'The reader does not know where it comes from. Give it a name.')),
    T(B('أكمل بكلمة واحدة: ___ this looks good. I left two comments.', 'Complete with one word: ___ this looks good. I left two comments.'), ['Overall'], B('Overall تعني بشكل عام، وتبدأ بها ملخص المراجعة.', 'Overall means in general, and it starts the summary of a review.')),
    T(B('أكمل بـ is أو are: There ___ no tests for this function.', 'Complete with is or are: There ___ no tests for this function.'), ['are'], B('tests جمع، فنقول There are حتى مع كلمة no.', 'tests is plural, so we say There are, even with no.')),
    O(B('رتّب الملاحظة:', 'Put the comment in order:'), ['Blocking:', 'this query has no limit.', 'With a big table, the page may never open.', 'Could we load 50 rows at a time?'], B('الأهمية، ثم الملاحظة، ثم السبب، ثم الاقتراح.', 'The label, what you noticed, the reason, and then the suggestion.'))
  ]
};
