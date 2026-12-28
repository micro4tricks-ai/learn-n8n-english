const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('لغة الحذر العلمي', 'The language of careful claims'),
  goal: B('تفرّق بين «أثبتنا» و«يبدو أن»، وتكتب أنت جملاً بقوة تساوي دليلك تماماً.', 'Tell «we proved» from «it seems that», and write sentences that are exactly as strong as your evidence.'),
  learn: [
    L(B('سلّم القوة', 'The ladder of strength'),
      B("الفعل يخبرك بقوة الدليل:\n\n| القوة | الأفعال |\n|---|---|\n| قوي | **shows**، و **demonstrates**، و **confirms** |\n| متوسط | **suggests**، و **indicates**، و **points to** |\n| ضعيف | **may**، و **might**، و **could**، و **appears to** |\n\nالنتيجة نفسها بثلاث قوى:\n- The test **shows** that it is faster.\n- The test **suggests** that it is faster.\n- It **may** be faster.\n\nهذا الأسلوب اسمه **hedging**. ليس خوفاً، بل دقة: أقول ما أعرفه، لا أكثر.", "The verb tells you how strong the evidence is:\n\n| Strength | Verbs |\n|---|---|\n| strong | **shows**, **demonstrates**, **confirms** |\n| medium | **suggests**, **indicates**, **points to** |\n| weak | **may**, **might**, **could**, **appears to** |\n\nThe same result with three strengths:\n- The test **shows** that it is faster.\n- The test **suggests** that it is faster.\n- It **may** be faster.\n\nThis is called **hedging**. It is not fear. It is being exact: I say what I know, and no more."),
      'The test suggests that it is faster.',
      B('proves نادرة جداً في البحث. اختبار واحد لا يثبت شيئاً لكل الناس وكل الأوقات.', 'proves is very rare in research. One test does not prove a thing for all people and all times.')),
    L(B('كلمات تُفهم خطأ', 'Words that people get wrong'),
      B("- **significant** في البحث = من الصعب أن يكون مصادفة. ليست «كبير»!\n  A **significant** but small difference = فرق حقيقي وصغير\n- **state of the art** = أفضل نتيجة منشورة في اختبار معيّن\n- **outperform** = نتيجته أعلى في هذا الاختبار\n- **on average** = في المتوسط، وليس لكل شخص\n- **up to** 50% faster = 50% في أفضل حالة، وغالباً أقل\n- **novel** = جديد (صفة)، لا رواية\n- **robust** = يبقى جيداً في ظروف مختلفة\n\nعندما ترى **up to**، اسأل: And on average?", "- **significant** in research = it is hard to believe that it was only luck. It does not mean «big»!\n  A **significant** but small difference = real, and small\n- **state of the art** = the best published result in one test\n- **outperform** = to have a higher result in this test\n- **on average** = not for every person\n- **up to** 50% faster = 50% in the best case, and often less\n- **novel** = new (here it is not a book)\n- **robust** = it stays good when things change\n\nWhen you see **up to**, ask: And on average?"),
      'It is up to fifty percent faster, but how fast is it on average?',
      B('إن كتبت significant في تقرير لعميل، سيفهم «كبير». اكتب الرقم بدلاً منها.', 'If you write significant in a report for a client, they will think «big». Write the number.')),
    L(B('معاً لا تعني بسبب', 'Together does not mean because'),
      B("شيئان يحدثان معاً ليس دائماً أحدهما سبب الآخر:\n- **is linked to** / **is associated with** = يظهر معه\n- **correlates with** = يتحرك معه\n- **causes** / **leads to** / **results in** = يسبّبه\n\nمثال: بيع المثلجات وحوادث الغرق يزيدان معاً. السبب هو الصيف، لا المثلجات.\n\nفي عملك:\n- Orders went up after the new page. → بعدها، نعم. بسببها؟ ربما كان هناك عيد.\n\nقل: Orders went up **after** the new page. We **can't say yet that** the page is the reason, **because** it was also a holiday.\n\nالعبارة المشهورة: **Correlation is not causation.**", "When two things happen together, one is not always the reason for the other:\n- **is linked to** / **is associated with** = we see them together\n- **correlates with** = they move together\n- **causes** / **leads to** / **results in** = one makes the other happen\n\nFor example, more ice cream is sold when more people have accidents in the sea. The reason is summer, and not ice cream.\n\nAt work:\n- Orders went up after the new page. → After it, yes. Because of it? Maybe it was a holiday.\n\nSay: Orders went up **after** the new page. We **can't say yet that** the page is the reason, **because** it was also a holiday.\n\nThe famous line is: **Correlation is not causation.**"),
      "We can't say yet that the page is the reason.",
      B('after و because ليستا سواء. اكتب after إلى أن تختبر.', 'after and because are not the same. Write after, until you test it.')),
    L(B('اكتب ادعاءك بدقة', 'Write your own claim'),
      B("أربعة أجزاء: ماذا، وكم، وأين اختبرته، والحد:\n\n✗ The new prompt is much better.\n✓ The new prompt gave the right answer in **55 of 60** tests, **up from 48**. We **have not tested** voice notes yet.\n\nقوالب:\n- **In our test of** 60 messages, …\n- **up from** 48 / **down from** 9 seconds\n- **We have not tested** …\n- **This may change when** …\n- **Based on** two weeks of data, …\n\nالعميل يثق بمن يذكر الحد أكثر ممن يقول perfect.", "It has four parts: what, how much, where you tested it, and the limit:\n\n✗ The new prompt is much better.\n✓ The new prompt gave the right answer in **55 of 60** tests, **up from 48**. We **have not tested** voice notes yet.\n\nTemplates:\n- **In our test of** 60 messages, …\n- **up from** 48 / **down from** 9 seconds\n- **We have not tested** …\n- **This may change when** …\n- **Based on** two weeks of data, …\n\nA client trusts a person who names the limit more than one who says perfect."),
      'It was right in fifty-five of sixty tests, up from forty-eight.',
      B('✗ Based in two weeks ✓ Based on two weeks. بعد Based تأتي on.', '✗ Based in two weeks ✓ Based on two weeks. After Based comes on.')),
    L(B('لا تبالغ في الحذر', 'Do not be too careful'),
      B("حذر زائد يجعل الجملة بلا معنى:\n✗ It might perhaps possibly be a little faster in some cases.\n✓ It was faster in 8 of 10 tests.\n\nالقاعدة: **كلمة حذر واحدة** في الجملة.\n- It **may** be faster.\n- It is **probably** faster.\n- ✗ It **may probably** be faster.\n\nومتى تكون قوياً؟ عندما رأيت ذلك بنفسك:\n- The file is empty. I checked it. ✓\n- ✗ The file might seem to be empty.\n\nالخطر الحقيقي قوله بقوة أيضاً: **This deletes all the data.** لا تقل may إن كنت متأكداً.", "If you are too careful, the sentence says nothing:\n✗ It might perhaps possibly be a little faster in some cases.\n✓ It was faster in 8 of 10 tests.\n\nThe rule: **one careful word** in a sentence.\n- It **may** be faster.\n- It is **probably** faster.\n- ✗ It **may probably** be faster.\n\nWhen can you be strong? When you saw it yourself:\n- The file is empty. I checked it. ✓\n- ✗ The file might seem to be empty.\n\nSay a real danger in a strong way too: **This deletes all the data.** Do not say may if you are sure."),
      'It was faster in eight of ten tests.',
      B('الرقم أفضل من كلمة الحذر. إن كان عندك رقم، فاكتبه واحذف might.', 'A number is better than a careful word. If you have a number, write it, and take out might.'))
  ],
  practice: [
    P('رتّب من الأقوى: The data suggests it works. / It may work. / The data shows that it works.', 'Put them in order, the strongest first: The data suggests it works. / It may work. / The data shows that it works.',
      'shows، ثم suggests، ثم may', 'shows, then suggests, then may'),
    P('ما المعنى الدقيق؟ «up to 70% off» / «a significant difference» / «state of the art in one test»', 'What does it exactly mean? «up to 70% off» / «a significant difference» / «state of the art in one test»',
      '70% على بعض الأشياء فقط / فرق يصعب أن يكون مصادفة / الأفضل في ذلك الاختبار وحده', '70% on some things only / a difference that is hard to call luck / the best in that one test'),
    P('أصلح: Sales went up because of our new logo. (تغيّر الشعار في أسبوع العيد)', 'Make it honest: Sales went up because of our new logo. (the logo changed in a holiday week)',
      'مثل: Sales went up after we changed the logo. It was also a holiday, so we can’t say yet that the logo is the reason.', 'For example: Sales went up after we changed the logo. It was also a holiday, so we can’t say yet that the logo is the reason.'),
    P('أصلح: Our tool is perfect and never fails. (جُرّب على 100 طلب، ونجح 98)', 'Make it exact: Our tool is perfect and never fails. (tested on 100 orders, 98 worked)',
      'مثل: In our test of 100 orders, it worked for 98.', 'For example: In our test of 100 orders, it worked for 98.'),
    P('احذف الحذر الزائد: It might maybe possibly be a problem with the key.', 'Take out what is too careful: It might maybe possibly be a problem with the key.',
      'It may be a problem with the key.', 'It may be a problem with the key.'),
    P('افتح آخر رسالة أو تقرير لك. اختر أقوى جملة، واسأل: هل دليلي بهذه القوة؟ أعد كتابتها.', 'Open your last message or report. Take the strongest sentence, and ask: is my evidence that strong? Write it again.',
      'الجملة الجديدة فيها رقم، أو كلمة حذر واحدة فقط.', 'The new sentence has a number, or only one careful word.')
  ],
  code: [
    { u: B('ادعاء دقيق', 'An exact claim'), p: 'In our test of ___ , it ___ in ___ of ___ cases, up from ___ .\nWe have not tested ___ yet.\nThis may change when ___ .' },
    { u: B('بعد وليس بسبب', 'After, and not because'), p: "___ went up after ___ . We can't say yet that ___ is the reason, because ___ . To find out, we will ___ ." }
  ],
  words: [
    W('suggest', 'يشير إلى أن', 'to show that something may be true', 'The data suggests that it works.'),
    W('indicate', 'يدل على', 'to be a sign of something', 'The numbers indicate a problem.'),
    W('significant', 'ذو دلالة (في البحث)', 'hard to explain by luck', 'The difference was small, but significant.'),
    W('outperform', 'يتفوق على', 'to have a better result than', 'The small model outperformed the big one.'),
    W('be linked to', 'مرتبط بـ', 'we see the two things together', 'Slow pages are linked to lost sales.'),
    W('lead to', 'يؤدي إلى', 'to make something happen', 'Long forms lead to mistakes.'),
    W('based on', 'بناءً على', 'using this as the reason or the data', 'Based on two weeks of data, it works.'),
    W('up from', 'صعوداً من', 'higher now than this old number', 'It is 55, up from 48.')
  ],
  drills: [
    SAY('The data suggests that short messages work better.'),
    FIX('Based in our test, it is faster.', ['Based on our test, it is faster.', "Based on our test, it's faster."], [B('انظر إلى الكلمة بعد Based.', 'Look at the word after Based.')]),
    FIX('The results suggests that it works.', ['The results suggest that it works.'], [B('results جمع.', 'There is more than one result.')]),
    FIX('It may probably be a problem with the key.', ['It may be a problem with the key.', 'It is probably a problem with the key.', "It's probably a problem with the key."], [B('كلمة حذر واحدة تكفي.', 'One careful word is enough.')]),
    FREE('اكتب نتيجة اختبار في ثلاث جمل على الأقل: ماذا اختبرت وكم مرة، والنتيجة بالأرقام، وما لم تختبره.', 'Write the result of a test in at least three sentences: what you tested and how many times, the result in numbers, and what you did not test.',
      'We tested the new prompt on 60 messages. It gave the right answer in 55 of them, up from 48. We have not tested voice notes yet.',
      [RU('\\btest(ed)?\\b', 'ماذا اختبرت', 'what you tested'), RU('\\d+[^.]*\\b(of|out of|from|to|%)', 'النتيجة بالأرقام', 'the result in numbers'), RU("\\b(have not|haven't|has not|hasn't|did not|didn't) (tested|test|tried|try|checked|check)\\b", 'ما لم تختبره', 'what you did not test'), RU('\\b(perfect|always works|never fails|proves?|much better)\\b', 'بلا مبالغة', 'no big words', { not: 1 }), SENT(3)],
      ['We tested it 60 times. It is perfect. We did not test voice notes.', 'We tested the prompt. It is good. We have not tested images.'],
      [B('ابدأ بـ We tested … on …', 'Start with We tested … on …')])
  ],
  read: [
    R('Cambridge Grammar — Hedges', 'https://dictionary.cambridge.org/grammar/british-grammar/hedges-just', 'كلمات الحذر بأمثلة. اقرأ القسم الأخير عن الكتابة الأكاديمية.', 'Careful words, with examples. Read the last part, about academic writing.')
  ],
  challenge: B('خذ ثلاثة إعلانات لأدوات تقنية، وأعد كتابة أقوى جملة في كل واحد كما يكتبها باحث صادق. ماذا بقي من الإعلان؟', 'Take three ads for tech tools. Write the strongest sentence of each one again, as an honest researcher would. What is left of the ad?'),
  quiz: [
    Q(B('أيّ جملة تقول إن الدليل متوسط القوة؟', 'Which sentence says that the evidence is of medium strength?'), ['The data suggests that it helps.', 'The data proves that it always helps.', 'It helps.', 'Nobody knows if it helps.'], B('suggests في وسط السلّم، بين shows و may.', 'suggests is in the middle of the ladder, between shows and may.')),
    Q(B('A significant difference في ورقة بحثية:', 'A significant difference, in a research paper:'), [B('فرق يصعب أن يكون مصادفة', 'one that is hard to call luck'), B('فرق كبير جداً دائماً', 'one that is always very big'), B('فرق مهم للشركات', 'one that is important for companies'), B('فرق سلبي', 'a bad one')], B('قد يكون الفرق صغيراً جداً، ولكنه حقيقي على الأغلب.', 'The difference can be very small, but it is probably real.')),
    Q(B('Up to 3 times faster. أيّ سؤال تسأله؟', 'Up to 3 times faster. What do you ask?'), ['And on average?', 'Why is it only three, and not four times?', 'Is three a number?', 'Who is faster than me?'], B('up to أفضل حالة، والمتوسط هو ما ستراه غالباً.', 'up to is the best case. The average is what you will often see.')),
    Q(B('Errors went down after the update. ماذا نستطيع أن نقول؟', 'Errors went down after the update. What can we say?'), [B('حدث ذلك بعده، والسبب يحتاج اختباراً', 'it happened after it, and we need to test why'), B('التحديث هو السبب بالتأكيد، ولا نحتاج أن نختبر', 'the update is surely the reason, with no need to test'), B('التحديث سيئ', 'the update was bad'), B('الأخطاء انتهت', 'there are no more errors')], B('بعده لا تعني بسببه، وقد يكون هناك سبب آخر.', 'After it is not because of it. There may be another reason.')),
    Q(B('Long forms lead ___ mistakes.', 'Long forms lead ___ mistakes.'), ['to', 'for', 'in', 'on'], B('lead to تعني تؤدي إلى، ثم تأتي بعدها النتيجة.', 'It is lead to, and then what happens.')),
    Q(B('أيّ جملة دقيقة وواضحة؟', 'Which sentence is exact and clear?'), ['It was faster in 8 of 10 tests.', 'It might perhaps possibly be a little bit faster.', 'It is the fastest tool in the world.', 'It may probably be fast.'], B('الرقم أوضح من ثلاث كلمات حذر، وأصدق من المبالغة.', 'The number is clearer than careful words, and more honest than big ones.')),
    T(B('أكمل بكلمة واحدة: ___ on two weeks of data, it works.', 'Complete with one word: ___ on two weeks of data, it works.'), ['based'], B('Based on تقول من أين جاءت النتيجة قبل أن تذكرها.', 'Based on says where the result comes from.')),
    T(B('أكمل بكلمة واحدة: It was right 55 times, ___ from 48. (ارتفع)', 'Complete with one word: It was right 55 times, ___ from 48. (it is higher now)'), ['up'], B('نقول up from عند الارتفاع، و down from عند الانخفاض.', 'We use up from when it is higher, and down from when it is lower.')),
    O(B('رتّب من الأضعف إلى الأقوى:', 'Put them in order, from the weakest to the strongest:'), ['It might help.', 'The data suggests that it helps.', 'The data shows that it helps.'], B('كلمة might ضعيفة، و suggests متوسطة، و shows قوية.', 'might is weak, suggests is medium, and shows is strong.'))
  ]
};
