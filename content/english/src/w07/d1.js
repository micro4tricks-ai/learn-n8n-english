const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('have + التصريف الثالث: النتيجة الآن', 'have + the third form: the result now'),
  goal: B('تقول إن عملاً انتهى ونتيجته موجودة الآن: I\'ve fixed it، وتحفظ 20 تصريفاً تحتاجها كل يوم.', "Say that something is finished and the result is here now: I've fixed it. Learn 20 forms that you need every day."),
  learn: [
    L(B('الشكل: have أو has + التصريف الثالث', 'The form: have or has + the third form'),
      B('- I / you / we / they **have** finish**ed**\n- he / she / it **has** finish**ed**\n- بالكلام: I**\'ve**، we**\'ve**، she**\'s**، it**\'s**\n- النفي: I **haven\'t** finished. / It **hasn\'t** started.\n- السؤال: **Have** you finished? / **Has** it started?', '- I / you / we / they **have** finish**ed**\n- he / she / it **has** finish**ed**\n- when you speak: I**\'ve**, we**\'ve**, she**\'s**, it**\'s**\n- negative: I **haven\'t** finished. / It **hasn\'t** started.\n- question: **Have** you finished? / **Has** it started?'),
      "I've updated the page.\nThe test has failed.\nHave you saved the file?",
      B('اختصار has هو \'s مثل is تماماً: It\'s failed = It has failed، و It\'s failing = It is failing. الفعل بعدها يخبرك.', "The short form 's can be has or is: It's failed = It has failed, and It's failing = It is failing. The next verb tells you which one.")),
    L(B('لماذا لا نقول الماضي فقط؟', 'Why not only the past?'),
      B('الماضي البسيط يحكي **قصة انتهت**. وهذا الزمن يخبر عن **الحال الآن**:\n- I **lost** my key yesterday. (قصة، وربما وجدته)\n- I**\'ve lost** my key. (ليس معي الآن)\n\nلذلك هو زمن **الأخبار والتقارير**: We\'ve released version 2. = الإصدار 2 متاح الآن.', 'The past simple tells **a story that is over**. This tense is about **now**:\n- I **lost** my key yesterday. (a story; maybe I found it)\n- I**\'ve lost** my key. (I don\'t have it now)\n\nThat is why we use it for **news and reports**: We\'ve released version 2. = you can use version 2 now.'),
      "I've fixed the menu. = it works now\nThe server has stopped. = it is not running now",
      B('إذا كان سؤال زميلك «ما الحال الآن؟» فابدأ جوابك بـ I\'ve أو We\'ve.', "When a colleague wants to know the state now, start your answer with I've or We've.")),
    L(B('التصريف الثالث: المنتظم والشاذ', 'The third form: regular and irregular'),
      B('المنتظم مثل الماضي: work**ed**، updat**ed**، test**ed**.\n\nوالشاذ ثلاث مجموعات:\n- **الثلاثة متشابهة**: put, set, cut, read (تُنطق red)\n- **الثاني = الثالث**: made, sent, built, found, left, lost, got, had, said\n- **الثلاثة مختلفة**: do did **done** / go went **gone** / write wrote **written** / break broke **broken** / see saw **seen** / take took **taken** / choose chose **chosen** / give gave **given**', 'Regular verbs are the same as the past: work**ed**, updat**ed**, test**ed**.\n\nIrregular verbs come in three groups:\n- **all three are the same**: put, set, cut, read (say "red")\n- **the second = the third**: made, sent, built, found, left, lost, got, had, said\n- **all three are different**: do did **done** / go went **gone** / write wrote **written** / break broke **broken** / see saw **seen** / take took **taken** / choose chose **chosen** / give gave **given**'),
      "I've written the tests.   (not: I've wrote)\nWe've chosen a name.     (not: We've chose)",
      B('run شاذ خاص: run, ran, run. الثالث يعود إلى الأول: I\'ve run the tests.', "run is special: run, ran, run. The third form goes back to the first: I've run the tests.")),
    L(B('been أم gone؟', 'been or gone?'),
      B('- She **has gone** to the office. ذهبت، وهي هناك الآن\n- She **has been** to the office. ذهبت وعادت\n\nوبعد been يأتي **to** مع المكان: Have you ever **been to** Dubai?', '- She **has gone** to the office. She went, and she is there now\n- She **has been** to the office. She went and came back\n\nAfter been we say **to** and the place: Have you ever **been to** Dubai?'),
      'Omar has gone home. (you cannot see him here)\nI have been to that website. (I know it)',
      B('إذا سأل أحد عن زميل غادر، فقل: He has left، أو He has gone home، وليس He has been home.', 'If somebody asks about a colleague who is not here, say: They have left, or They have gone home, not "They have been home".')),
    L(B('كيف تُسمع؟', 'How does it sound?'),
      B('have هنا ضعيفة جداً، وتكاد تختفي:\n- I**\'ve** done it: «آيڤ دَن إت»\n- What **have** you done: «وَتڤ يو دَن»\n\nوالتصريف الثالث هو القوي، فركّز عليه عندما تسمع: **done, sent, broken**.', 'Here have is very weak, and it almost disappears:\n- I**\'ve** done it\n- What **have** you done sounds like "what\'ve you done"\n\nThe third form is the strong word. Listen for it: **done, sent, broken**.'),
      "I've SENT it.\nWe haven't FOUND the bug.",
      B('ڤ في I\'ve صوت v لا f. ضع أسنانك العليا على شفتك السفلى وأخرج الصوت.', "The sound in I've is v, not f. Put your top teeth on your lower lip and use your voice."))
  ],
  practice: [
    P('اكتب التصريف الثالث: do, write, send, break, find, take, build, choose, run, put, see, give.', 'Write the third form: do, write, send, break, find, take, build, choose, run, put, see, give.',
      'done, written, sent, broken, found, taken, built, chosen, run, put, seen, given', 'done, written, sent, broken, found, taken, built, chosen, run, put, seen, given'),
    P('اكتب 8 جمل بـ I\'ve عما أنجزته هذا الأسبوع، من دون ذكر متى.', "Write 8 sentences with I've about what you finished this week, without saying when.",
      "مثل: I've learned ten verbs. و I've written a small program. لا yesterday ولا last week في الجملة.", "Like: I've learned ten verbs. I've written a small program. There is no yesterday and no last week in them."),
    P('ما الحال الآن؟ I\'ve lost my phone. / The page has loaded. / She has gone home. / We\'ve run out of paper.', "What is the state now? I've lost my phone. / The page has loaded. / She has gone home. / We've run out of paper.",
      "I don't have my phone. / You can see the page. / She is at home. / There is no paper.", "I don't have my phone. / You can see the page. / She is at home. / There is no paper."),
    P('حوّل إلى نفي ثم سؤال: They have sent the file. / It has worked. / You have seen the message.', 'Make each one negative, then a question: They have sent the file. / It has worked. / You have seen the message.',
      "They haven't sent the file. Have they sent the file? / It hasn't worked. Has it worked? / You haven't seen the message. Have you seen the message?", "They haven't sent the file. Have they sent the file? / It hasn't worked. Has it worked? / You haven't seen the message. Have you seen the message?"),
    P('صحّح: I have wrote the report. / She have finished. / The app has broke. / I have do it.', 'Correct: I have wrote the report. / She have finished. / The app has broke. / I have do it.',
      'I have written the report. / She has finished. / The app has broken. / I have done it.', 'I have written the report. / She has finished. / The app has broken. / I have done it.'),
    P("قل 10 جمل بصوتك تبدأ بـ I've أو We've، والنبرة على التصريف الثالث. سجّلها واسمع: هل تسمع v؟", "Say 10 sentences that start with I've or We've, with the stress on the third form. Record them and listen: can you hear the v?",
      "في كل جملة الكلمة الأقوى هي الفعل: I've FIXED it. We've SENT it.", "In each sentence the strongest word is the verb: I've FIXED it. We've SENT it.")
  ],
  code: [
    { u: B('خبر عن حال العمل', 'News about the work'), p: "I've ___ (third form) ___.\nWe haven't ___ ___.\nHave you ___ ___?" }
  ],
  words: [
    W('past participle', 'التصريف الثالث للفعل', 'the third form of a verb, like done or written', 'The past participle of write is written.'),
    W('release', 'إصدار، يصدر نسخة', 'a new version for users; to make it available', "We've released version 2."),
    W('deploy', 'ينشر التطبيق على الخادم', 'to put an app on a server so that people can use it', "We've deployed the new page."),
    W('hotfix', 'إصلاح عاجل', 'a quick fix for a serious bug', "I've deployed a hotfix."),
    W('build', 'عملية تجهيز التطبيق', 'the process that turns code into an app', 'The build has failed.'),
    W('pipeline', 'خطوات آلية من الكود إلى النشر', 'automatic steps from the code to the server', 'The pipeline has passed.'),
    W('restore', 'يعيد الشيء إلى حاله', 'to bring something back as it was', "We've restored the backup."),
    W('run out of', 'ينفد منه الشيء', 'to have no more of something', 'The server has run out of memory.')
  ],
  drills: [
    FIX('I have wrote the tests.', ['I have written the tests.', "I've written the tests."], [B('wrote هو الماضي. ما التصريف الثالث؟', 'wrote is the past. What is the third form?')]),
    FIX('The build have failed.', ['The build has failed.'], [B('build شيء واحد: have أم has؟', 'build is one thing: have or has?')]),
    WRITE('أخبر فريقك أنك أصلحت الخطأ، وهو سليم الآن. استخدم fix و the bug، ولا تذكر متى.', 'Tell your team that the bug is gone because of your work. Use fix and the bug, and do not say when.', ["I've fixed the bug.", 'I have fixed the bug.', "We've fixed the bug.", 'We have fixed the bug.'],
      [B('خبر ونتيجة الآن: have + التصريف الثالث.', 'It is news with a result now: have + the third form.')], { spot: [SP('^i fixed', 'صحيح للقصة. لكن المطلوب خبر عن الآن: I\'ve …', "That is right for a story. For news about now, use I've …")] }),
    SAY("We've sent the invoice to the client."),
    FREE("اكتب 3 أخبار على الأقل لفريقك عن مشروع: كل جملة فيها have أو has مع التصريف الثالث، وواحدة منها منفية بـ haven't أو hasn't. لا تذكر yesterday ولا أي وقت انتهى.", "Write 3 or more pieces of news for your team about a project. Every sentence has have or has and a third form, and one is negative with haven't or hasn't. Do not write yesterday or any other finished time.",
      "We've released the new sign-in page.\nI've written the tests for it.\nWe haven't updated the help page.",
      [SENT(3), RU("\\b(i've|we've|they've|have|has|he's|she's|it's) (\\w+ed|done|written|sent|built|made|found|set|put|run|chosen|taken|given|broken|seen|got|had|begun|gone|left|lost|read)\\b", '`have` أو `has` مع تصريف ثالث صحيح', '`have` or `has` with a correct third form'), RU("\\b(haven't|hasn't|have not|has not) (\\w+ed|done|written|sent|built|made|found|set|put|run|chosen|taken|given|broken|seen|got|had|begun|gone|left|lost|read)\\b", 'جملة منفية: `haven\'t` مع التصريف الثالث', "A negative sentence: `haven't` and the third form"), RU("\\b(have|has|haven't|hasn't|i've|we've|they've) (wrote|did|broke|took|chose|saw|went|gave|began|do|write|send|make)\\b", 'لا ماضٍ بسيط ولا فعل أصلي بعد have', 'No past form and no base verb after have', { not: 1 }), RU('\\b(yesterday|ago|last (week|night|month|year)|in 20\\d\\d)\\b', 'لا وقت انتهى مع هذا الزمن', 'No finished time with this tense', { not: 1 })],
      ["We've released the page yesterday. I've written the tests. We haven't updated the help page.", "I've wrote the tests. We've released the page. We haven't updated the help page.", 'We released the page. I wrote the tests. We did not update the help page.'],
      [B('ثلاث جمل من القالب في قسم الكود.', 'Use the three lines of the pattern in the code section.')])
  ],
  read: [
    R('Perfect English Grammar — Present perfect', 'https://www.perfect-english-grammar.com/present-perfect.html', 'اقرأ الشكل والاستخدام، وحل تمرين الشكل.', 'Read the form and the use, and do the exercise about the form.'),
    R('Cambridge Grammar — Present perfect simple', 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-i-have-worked', 'اقرأ الأمثلة في أول قسمين.', 'Read the examples in the first two sections.'),
    R('Cambridge Grammar — Table of irregular verbs', 'https://dictionary.cambridge.org/grammar/british-grammar/table-of-irregular-verbs', 'راجع الأفعال العشرين في هذا اليوم: العمود الثالث.', 'Check the 20 verbs from this day: look at the third column.')
  ],
  challenge: B('اصنع 20 بطاقة: في وجهها الفعل، وفي ظهرها الماضي والتصريف الثالث وجملة قصيرة عن عملك. راجعها كل يوم حتى نهاية الأسبوع.', 'Make 20 cards: the verb on the front, and on the back the past, the third form and a short sentence about your work. Review them every day until the end of the week.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["She's sent the report.", "She's send the report.", 'She have sent the report.', 'She has send the report.'], B('مع she نقول has (أو \'s) ثم التصريف الثالث sent.', "has (or 's) and then the third form, sent.")),
    Q(B("I've deleted the old files. ما الحال الآن؟", "I've deleted the old files. What is the state now?"), [B('الملفات غير موجودة', 'the files are gone'), B('الملفات ما زالت موجودة', 'the files are still there'), B('سأحذف الملفات غداً', 'I will delete them tomorrow'), B('أحذفها الآن', 'I am deleting them now')], B('هذا الزمن يخبر عن نتيجة موجودة الآن: لا ملفات قديمة.', 'This tense is about a result now: there are no old files.')),
    Q(B('ما التصريف الثالث من choose؟', 'What is the third form of choose?'), ['chosen', 'chose', 'choosed', 'choosen'], B('choose ثم chose ثم chosen: الثلاثة مختلفة.', 'choose, chose, chosen: all three are different.')),
    Q(B("It's crashed. ما الكلمة الكاملة مكان 's؟", "It's crashed. Which full word does 's stand for?"), ['has', 'is', 'was', 'does'], B('crashed تصريف ثالث، والمعنى أنه تعطل: It has crashed.', 'crashed is a third form, and the meaning is It has crashed.')),
    Q(B('Mona ليست في المكتب، وهي الآن في المطار. تقول:', 'Mona is not in the office. She is at the airport now. You say:'), ['She has gone to the airport.', 'She has been to the airport.', 'She goes to the airport.', 'She have gone to the airport.'], B('ذهبت ولم تعد بعد، فهي هناك الآن: has gone.', 'She went and she is still there: has gone.')),
    Q(B('اختر السؤال الصحيح:', 'Choose the correct question:'), ['Have you read the message?', 'Have you readed the message?', 'Did you have read the message?', 'Have read you the message?'], B('Have قبل الفاعل، ثم read وتصريفه الثالث يُكتب مثل الأول.', 'Have comes before the subject, and the third form of read has the same spelling.')),
    T(B('اكتب التصريف الثالث من break: The link is dead. Somebody has ___ it.', 'Write the third form of break: The link is dead. Somebody has ___ it.'), ['broken'], B('break ثم broke ثم broken. بعد has نأخذ الثالث.', 'break, broke, broken. After has we take the third one.')),
    T(B('أكمل بكلمة واحدة: ___ the build finished?', 'Complete with one word: ___ the build finished?'), ['has'], B('build مفرد، والسؤال يبدأ بـ Has قبل الفاعل.', 'build is singular, and the question starts with Has before the subject.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['We', "haven't", 'found', 'the cause.'], B('الفاعل، ثم haven\'t، ثم التصريف الثالث، ثم المفعول.', "The subject, haven't, the third form, and then the object."))
  ]
};
