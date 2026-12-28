const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('الرموز والأسماء التقنية', 'Symbols and technical names'),
  goal: B('تقرأ أمراً ورابطاً وعنوان بريد بصوت عالٍ، وتنطق أسماء مثل queue و cache و suite، وتتهجى اسماً في مكالمة.', 'Read a command, a link and an email address out loud, say names like queue, cache and suite, and spell a name in a call.'),
  learn: [
    L(B('اقرأ الرموز', 'Read the symbols'),
      B("| الرمز | اسمه |\n|---|---|\n| @ | at |\n| . | dot (point في الأرقام) |\n| / | slash |\n| \\ | backslash |\n| - | dash أو hyphen |\n| _ | underscore |\n| # | hash (pound في أمريكا أحياناً) |\n| ~ | tilde (TIL-də) |\n| & | ampersand أو and |\n| * | asterisk أو star |\n| ! | exclamation mark |\n\nالشَرطة / تميل إلى الأمام: **slash**. والتي تميل إلى الخلف: **backslash**. في الروابط كلها slash.", "| Symbol | Name |\n|---|---|\n| @ | at |\n| . | dot (point in numbers) |\n| / | slash |\n| \\ | backslash |\n| - | dash or hyphen |\n| _ | underscore |\n| # | hash (sometimes pound in America) |\n| ~ | tilde (TIL-də) |\n| & | ampersand or and |\n| * | asterisk or star |\n| ! | exclamation mark |\n\nThe one that leans forward, /, is a **slash**. The one that leans back is a **backslash**. In web addresses they are all slashes."),
      'The address is info at example dot com.',
      B('✗ info point com. في العناوين نقول dot، وفي الأعداد point: 2.5 هي two point five.', '✗ info point com. In addresses we say dot, and in numbers point: 2.5 is two point five.')),
    L(B('الأقواس وعلامات الكود', 'Brackets and code marks'),
      B("| الرمز | اسمه |\n|---|---|\n| ( ) | parentheses، أو brackets في بريطانيا |\n| [ ] | square brackets |\n| { } | curly braces أو curly brackets |\n| < > | angle brackets |\n| ' ' | single quotes |\n| \" \" | double quotes |\n| : | colon |\n| ; | semicolon |\n| \\| | pipe |\n| = | equals |\n\nو **open** للأول و **close** للأخير: open parenthesis, x, close parenthesis.\n\nالمفرد **parenthesis** (pa-REN-the-sis)، والجمع **parentheses** وآخرها seez.", "| Symbol | Name |\n|---|---|\n| ( ) | parentheses, or brackets in Britain |\n| [ ] | square brackets |\n| { } | curly braces or curly brackets |\n| < > | angle brackets |\n| ' ' | single quotes |\n| \" \" | double quotes |\n| : | colon |\n| ; | semicolon |\n| \\| | pipe |\n| = | equals |\n\nWe say **open** for the first and **close** for the last: open parenthesis, x, close parenthesis.\n\nOne is a **parenthesis** (pa-REN-the-sis), and two are **parentheses**, which ends in seez."),
      'You forgot to close the curly braces on line ten.',
      B('brackets وحدها قد تعني ( ) في بريطانيا و [ ] في أمريكا. حدّد النوع: square أو curly.', 'brackets alone can mean ( ) in Britain and [ ] in America. Say which: square or curly.')),
    L(B('أسماء يخطئ فيها الجميع', 'Names that everybody gets wrong'),
      B("- **queue**: مثل الحرف Q\n- **cache**: مثل cash\n- **suite**: مثل sweet. a test **suite**\n- **sudo**: SOO-doo، وبعضهم يقول SOO-doh\n- **GUI**: GOO-ee\n- **SQL**: S-Q-L أو sequel، وكلاهما شائع\n- **Linux**: LIN-ux\n- **nginx**: engine x\n- **n8n**: n-eight-n\n- **daemon**: DEE-mon\n- **height**: على وزن right، لا eight\n- **width**: وفي آخرها th\n\nإن اختلف اثنان في اسم، فلا تصحح لأحد في اجتماع. استعمل ما يستعمله فريقك.", "- **queue**: like the letter Q\n- **cache**: like cash\n- **suite**: like sweet. a test **suite**\n- **sudo**: SOO-doo, and some people say SOO-doh\n- **GUI**: GOO-ee\n- **SQL**: S-Q-L or sequel, and both are common\n- **Linux**: LIN-ux\n- **nginx**: engine x\n- **n8n**: n-eight-n\n- **daemon**: DEE-mon\n- **height**: sounds like right, and not like eight\n- **width**: with a th at the end\n\nIf two people say a name in different ways, do not correct anybody in a meeting. Use the one that your team uses."),
      'The test suite is in the queue, and the cache is empty.',
      B('✗ kay-TCHAY أو ka-SHAY لكلمة cache. مقطع واحد: cash.', '✗ ka-SHAY for cache. It has one syllable: cash.')),
    L(B('حروف لا تُنطق', 'Silent letters'),
      B("- **b**: de**b**t، dou**b**t. لكننا ننطقها في debug\n- **p**: recei**p**t\n- **k**: **k**now، **k**nowledge\n- **w**: **w**rite، **w**rong، ans**w**er\n- **l**: cou**l**d، shou**l**d، wou**l**d، ha**l**f، ta**l**k\n- **h**: **h**our، **h**onest\n- **t**: lis**t**en، of**t**en عند كثيرين\n- **s**: i**s**land\n- **gh**: hi**gh**، ri**gh**t، throu**gh**\n\n**technical debt** نسمعها: det.", "- **b**: de**b**t, dou**b**t. But in debug we do say it\n- **p**: recei**p**t\n- **k**: **k**now, **k**nowledge\n- **w**: **w**rite, **w**rong, ans**w**er\n- **l**: cou**l**d, shou**l**d, wou**l**d, ha**l**f, ta**l**k\n- **h**: **h**our, **h**onest\n- **t**: lis**t**en, and of**t**en for many people\n- **s**: i**s**land\n- **gh**: hi**gh**, ri**gh**t, throu**gh**\n\nIn **technical debt** we hear det."),
      'I know the right answer: the receipt is half an hour late.',
      B('✗ sho-uld بنطق l. الكلمة على وزن good: shood.', '✗ should with the l. It sounds like good: shood.')),
    L(B('تهجَّ اسماً في مكالمة', 'Spell a name in a call'),
      B("في الهاتف تتشابه B و P و D و T و E و V. قل مع كل حرف كلمة:\n- **B as in Berlin**, **P as in Paris**\n- **M for March**, **N for November**\n\n**That's K-A-R-I-M, karim, dot, S-A-L-E-H, at example dot com. All lowercase, no spaces.**\n\nحروف نخلط بينها:\n- **E** = ee، **I** = eye، **A** = ey\n- **G** = jee، **J** = jay\n- **double L** بدل L-L\n\nثم اطلب التأكيد: **Could you read that back to me?**", "On the phone, B, P, D, T, E and V sound the same. Say a word with each letter:\n- **B as in Berlin**, **P as in Paris**\n- **M for March**, **N for November**\n\n**That's K-A-R-I-M, karim, dot, S-A-L-E-H, at example dot com. All lowercase, no spaces.**\n\nLetters that we mix up:\n- **E** = ee, **I** = eye, **A** = ey\n- **G** = jee, **J** = jay\n- **double L**, and not L-L\n\nThen ask the other person to check: **Could you read that back to me?**"),
      "That's P as in Paris, all lowercase, no spaces.",
      B('لا تتهجَّ كلمة مرور أو رمزاً سرياً في مكالمة. أرسل رابطاً آمناً، أو دع الشخص يضبطها بنفسه.', 'Never spell a password or a secret code in a call. Send a safe link, or let the person set it.'))
  ],
  practice: [
    P('اقرأ بصوت عالٍ: https://example.com/docs/getting-started', 'Read out loud: https://example.com/docs/getting-started',
      'example dot com, slash docs, slash getting dash started', 'example dot com, slash docs, slash getting dash started'),
    P('اقرأ بصوت عالٍ: git commit -m "fix: total" ثم cat log.txt | grep error', 'Read out loud: git commit -m "fix: total" and then cat log.txt | grep error',
      'git commit dash m, open quotes, fix colon total, close quotes. / cat log dot t-x-t, pipe, grep error.', 'git commit dash m, open quotes, fix colon total, close quotes. / cat log dot t-x-t, pipe, grep error.'),
    P('أيّ حرف لا يُنطق؟ debt / receipt / answer / should / listen / hour', 'Which letter is silent? debt / receipt / answer / should / listen / hour',
      'b / p / w / l / t / h', 'b / p / w / l / t / h'),
    P('طابق النطق بالكلمة: GOO-ee / cash / sweet / Q / DEE-mon', 'Write the word for each sound: GOO-ee / cash / sweet / Q / DEE-mon',
      'GUI / cache / suite / queue / daemon', 'GUI / cache / suite / queue / daemon'),
    P('تهجَّ اسمك الكامل بصوتك، ومع كل حرف صعب كلمة. أرسله لصديق ليكتبه.', 'Spell your full name in your own voice, with a word for each difficult letter. Send it to a friend, who writes it.',
      'مثل: S as in Sunday, A, L, E, H as in hotel.', 'Like: S as in Sunday, A, L, E, H as in hotel.'),
    P('اقرأ سطراً من كود كتبته بصوت عالٍ، رمزاً رمزاً، كأن زميلك يكتبه وراءك.', 'Read one line of your own code out loud, symbol by symbol, as if a colleague is typing it.',
      'مثل: const total equals items dot length, semicolon.', 'Like: const total equals items dot length, semicolon.')
  ],
  code: [
    { u: B('إملاء عنوان بريد', 'Give an email address'), p: "That's ___ dot ___, at ___ dot ___.\n___ as in ___.\nAll lowercase, no spaces.\nCould you read that back to me?" }
  ],
  words: [
    W('queue', 'طابور انتظار', 'a line of things that wait', 'There are ten jobs in the queue.'),
    W('width', 'عرض', 'how wide something is', 'Set the width to 300 pixels.'),
    W('height', 'ارتفاع', 'how tall something is', 'The height is too small.'),
    W('sudo', 'تنفيذ بصلاحية المدير', 'a command that runs another one as an administrator', 'Do not use sudo for this.'),
    W('slash', 'شرطة مائلة /', 'the symbol /', 'Type a slash after the name.'),
    W('daemon', 'برنامج يعمل في الخلفية', 'a program that runs in the background', 'The daemon starts with the system.'),
    W('silent', 'صامت، لا يُنطق', 'with no sound', 'The b in debt is silent.'),
    W('OCR', 'قراءة النص من الصور', 'reading text from a picture', 'OCR reads the text from the scan.')
  ],
  drills: [
    HEAR('اضغط **استمع**. ستسمع رابطاً يُقرأ بصوت عالٍ. اكتبه كما يُكتب في المتصفح.', 'Press **Listen**. You will hear a web address. Type it as you type it in a browser.',
      'Please open example dot com, slash help, slash first dash steps.',
      'example.com/help/first-steps',
      [RU('\\bexample(\\.| dot )com\\b', 'اسم الموقع وفيه نقطة', 'the name of the site, with a dot'), RU('(/|slash )help\\b', 'أول جزء بعد الشرطة المائلة', 'the first part after a slash'), RU('(/|slash )first(-| dash )steps\\b', 'الجزء الثاني، وبين كلمتيه رمز', 'the second part, with a symbol between its two words')],
      ['example.com/help/first_steps', 'example/help/first-steps'],
      [B('dot نقطة، و slash هي /، و dash هي -.', 'dot is a full stop, slash is /, and dash is -.')]),
    SAY('The test suite is in the queue, and the cache is empty.'),
    WRITE('اطلب منه أن يقرأ لك ما كتبه. استخدم Could you و read that back و to me.', 'Ask the person to read what they wrote. Use Could you, read that back and to me.', ['Could you read that back to me?', 'Could you read that back to me, please?', 'Could you please read that back to me?'],
      [B('Could you ثم read that back ثم to me.', 'Could you, then read that back, and then to me.')]),
    FIX('My email is info at example point com.', ['My email is info at example dot com.'], [B('في الأعداد point، وفي العناوين كلمة أخرى.', 'point is for numbers. Addresses use another word.')]),
    HEAR('اضغط **استمع**. اكتب القيمتين والرمز الناقص في السطر 12.', 'Press **Listen**. Write the two values, and the symbol that is missing on line 12.',
      'The width is 800, and the height is 450. On line 12, you forgot the semicolon.',
      'width 800, height 450, line 12: ;',
      [RU('\\b800\\b|\\beight hundred\\b', 'العرض', 'the width'), RU('\\b450\\b|\\bfour hundred( and)? fifty\\b', 'الارتفاع', 'the height'), RU(';|\\bsemicolon\\b', 'الرمز الناقص، أو اسمه', 'the missing symbol, or its name')],
      ['800, 415, :', '800 and 450, colon'],
      [B('semi تعني نصف. وهو الرمز في آخر كثير من أسطر JavaScript.', 'semi means half. It is the symbol at the end of many lines in JavaScript.')])
  ],
  read: [
    R('nginx', 'https://nginx.org/en/', 'في أول الصفحة يكتبون كيف يُنطق الاسم. ابحث عن engine x.', 'The first lines of the page say how to say the name. Look for engine x.'),
    R('Cambridge Dictionary — Pronunciation help', 'https://dictionary.cambridge.org/help/phonetics.html', 'صفحة الرموز الصوتية: اسمع خمسة منها.', 'The page of sound symbols: hear five of them.'),
    R('YouGlish', 'https://youglish.com/', 'ابحث عن cache و suite و queue، واسمعها في جمل حقيقية.', 'Look for cache, suite and queue, and hear them in real sentences.')
  ],
  challenge: B('أملِ على صديق بالهاتف رابطاً طويلاً وعنوان بريد وسطر أمر، بلا أن ترسل شيئاً مكتوباً. قارن ما كتبه بالأصل.', 'On the phone, read a long link, an email address and one command to a friend, and send nothing in writing. Compare what they typed with the real ones.'),
  quiz: [
    Q(B('كيف تقرأ: help@example.com ؟', 'How do you read help@example.com?'), ['help at example dot com', 'help at example point com', 'help and example dash com', 'help hash example dot com'], B('الرمز @ اسمه at، والنقطة في العناوين dot.', 'The symbol @ is at, and the point in addresses is a dot.')),
    Q(B('كلمة suite تُنطق مثل:', 'suite sounds like:'), ['sweet', 'suit', 'sue-ite', 'site'], B('test suite مجموعة اختبارات، وتُنطق مثل الشيء الحلو.', 'A test suite is a group of tests, and it sounds like sweet.')),
    Q(B('ما اسم { } ؟', 'What do we call { }?'), ['curly braces', 'square brackets', 'parentheses', 'angle brackets with a line'], B('كلمة curly تعني مجعّدة، وشكل القوس يشبه ذلك.', 'curly means not straight, and that is how they look.')),
    Q(B('أيّ حرف لا يُنطق في receipt؟', 'Which letter is silent in receipt?'), ['p', 'c', 't', 'r'], B('نسمعها ri-SEET، والحرف p مكتوب ولا يُنطق.', 'We hear ri-SEET, and nobody says the p.')),
    Q(B('كلمة height على وزن:', 'height sounds like:'), ['right', 'eight', 'weight', 'heat'], B('تُكتب مثل weight، لكن نطقها مختلف: hite.', 'It is written like weight, but we say hite.')),
    Q(B('في مكالمة، لم يفهم أهو B أم P. تقول:', 'In a call, they cannot tell if it is B or P. You say:'), ['P as in Paris', 'P, P, P, P, I said it many times', 'P like B', 'the other one'], B('كلمة معروفة تبدأ بالحرف تنهي الشك من أول مرة.', 'A word that everybody knows ends the doubt at once.')),
    T(B('اكتب اسم الرمز _', 'Write the name of the symbol _'), ['underscore'], B('هو خط أسفل السطر، وكلمة under معناها تحت.', 'It is a line at the bottom: under tells you where it is.')),
    T(B('تُنطق مثل cash، ونحفظ فيها نسخة لنسرع. اكتبها.', 'It sounds like cash, and it keeps a copy so that things are faster. Write it.'), ['cache'], B('مقطع واحد يُنطق cash، وفي آخرها حرفا he لا نسمعهما.', 'It has one syllable, and we do not hear the end of the spelling.')),
    O(B('رتّب قراءة الرابط example.com/docs/api:', 'Put the reading of example.com/docs/api in order:'), ['example', 'dot com', 'slash docs', 'slash api'], B('نقرأ من اليسار إلى اليمين، ونسمّي كل رمز نمر به.', 'We read from left to right, and we name each symbol.'))
  ]
};
