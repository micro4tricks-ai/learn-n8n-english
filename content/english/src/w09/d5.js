const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('تكلّم عن الاختبارات', 'Talk about tests'),
  goal: B('تسمّي اختباراً بجملة، وتقرأ نتيجة فاشلة، وتقول بصدق ما اختبرته وما لم تختبره.', 'Name a test with a sentence, read a failed result, and say honestly what you tested and what you did not.'),
  learn: [
    L(B('اسم الاختبار جملة', 'The name of a test is a sentence'),
      B('الاسم يقول: **الحالة** ثم **النتيجة المتوقعة**:\n- `test_returns_404_for_unknown_user`\n- `test_total_is_zero_when_cart_is_empty`\n- `test_rejects_password_shorter_than_12`\n\nاقرأه كجملة: It returns 404 **for** an unknown user. / The total is zero **when** the cart is empty.\n\nعندما يفشل الاختبار، يكون اسمه هو أول ما يراه زميلك.', 'The name gives the **case** and the **expected result**:\n- `test_returns_404_for_unknown_user`\n- `test_total_is_zero_when_cart_is_empty`\n- `test_rejects_password_shorter_than_12`\n\nRead it as a sentence: It returns 404 **for** an unknown user. / The total is zero **when** the cart is empty.\n\nWhen the test fails, its name is the first thing that your colleague sees.'),
      'test_sends_email_when_invoice_is_late\n= It sends an email when the invoice is late.',
      B('test_1 و test_user لا تقول شيئاً. ماذا عن المستخدم؟ وماذا نتوقع؟', 'test_1 and test_user say nothing. What about the user? What do we expect?')),
    L(B('اقرأ النتيجة', 'Read the result'),
      B('`1 failed, 4 passed in 0.12s`\n`E  assert 500 == 404`\n\n- **passed** نجح، **failed** فشل، **skipped** لم يُشغّل\n- **assert** يعني «أؤكد أن»: توقعنا المساواة\n- هنا الدالة أعادت **500**، والاختبار توقّع **404**\n\nبالكلام: The test **expected** 404, **but got** 500.', '`1 failed, 4 passed in 0.12s`\n`E  assert 500 == 404`\n\n- **passed**: OK. **failed**: not OK. **skipped**: it did not run\n- **assert** says "this must be true": the two sides must be the same\n- here the function returned **500**, and the test expected **404**\n\nWhen you speak: The test **expected** 404, **but got** 500.'),
      'The test expected 10, but got 9.\nAll 32 tests pass.',
      B('assert بمعنى «أؤكد»، ولا علاقة لها بكلمة insert.', 'assert means to say that something is true. It is not the same word as insert.')),
    L(B('أنواع الاختبار وكلماته', 'Types of tests and their words'),
      B('- **unit test**: يختبر جزءاً صغيراً وحده، مثل دالة\n- **integration test**: يختبر أجزاء تعمل معاً\n- **mock**: بديل مزيف لخدمة حقيقية. We **mocked** the payment service.\n- **coverage**: نسبة الكود التي شغّلتها الاختبارات\n- **flaky**: ينجح مرة ويفشل مرة من دون تغيير في الكود\n- **test suite**: كل الاختبارات معاً', '- **unit test**: it tests one small part alone, like a function\n- **integration test**: it tests parts that work together\n- **mock**: something that plays the role of a real service. We **mocked** the payment service.\n- **coverage**: how much of the code the tests run\n- **flaky**: it passes once and fails once, with no change in the code\n- **test suite**: all the tests together'),
      'Test coverage went from 60% to 75%.\nThis test is flaky. It fails about once a week.',
      B('coverage عالية لا تعني أن الكود صحيح. تعني أن السطور عملت، لا أن النتيجة فُحصت.', 'High coverage does not mean that the code is correct. It means that the lines ran, not that somebody checked the result.')),
    L(B('كن صادقاً', 'Be honest'),
      B('- **ما اختبرته**: I **tested** it on Chrome and on my phone.\n- **كيف**: I tested it **by hand** / I **added** three unit tests.\n- **ما لم تختبره**: I **haven\'t tested** it on Safari yet.\n- **ما لا تعرفه**: I\'m **not sure** how it works with 10,000 orders.\n\nهذه الجملة الثالثة هي أهم ما في الوصف: تقول للمراجع أين ينظر.', '- **what you tested**: I **tested** it on Chrome and on my phone.\n- **how**: I tested it **by hand** / I **added** three unit tests.\n- **what you did not test**: I **haven\'t tested** it on Safari yet.\n- **what you do not know**: I\'m **not sure** how it works with 10,000 orders.\n\nThe third sentence is the most important one: it tells the reviewer where to look.'),
      "I've added two unit tests. I haven't tested it on Safari yet.",
      B('It works on my machine ليست نتيجة اختبار. قل أين جربت، وبأي خطوات.', 'It works on my machine is not a test result. Say where you tried it, and with which steps.')),
    L(B('to أم ing بعد الفعل؟', 'to or ing after a verb?'),
      B('**بعدها to**: want، need، plan، decide، forget، try، agree\n- We **decided to add** a test.\n\n**بعدها ing**: finish، stop، avoid، keep، suggest، consider\n- I\'ve **finished writing** the tests.\n- The test **keeps failing**.\n- I **suggest adding** one more case.\n\n**وبعد حرف الجر ing دائماً**: before **merging**، by **running**', '**with to**: want, need, plan, decide, forget, try, agree\n- We **decided to add** a test.\n\n**with ing**: finish, stop, avoid, keep, suggest, consider\n- I\'ve **finished writing** the tests.\n- The test **keeps failing**.\n- I **suggest adding** one more case.\n\n**after a preposition, always ing**: before **merging**, by **running**'),
      'Run the tests before merging.\nPlease avoid changing this file.',
      B('stop to do و stop doing مختلفتان: I stopped **working** (توقفت عن العمل)، I stopped **to eat** (توقفت لكي آكل).', 'stop doing and stop to do are different: I stopped **working** (no more work), I stopped **to eat** (I stopped because I wanted to eat).'))
  ],
  practice: [
    P('سمّ اختباراً لكل حالة: سلة فارغة مجموعها صفر / بريد بلا @ مرفوض / مستخدم غير موجود يعيد 404', 'Name a test for each case: an empty cart has a total of zero / an email with no @ is rejected / an unknown user returns 404',
      'test_total_is_zero_when_cart_is_empty / test_rejects_email_without_at_sign / test_returns_404_for_unknown_user', 'test_total_is_zero_when_cart_is_empty / test_rejects_email_without_at_sign / test_returns_404_for_unknown_user'),
    P('اشرح بجملة: `2 failed, 18 passed` / `assert 90 == 100` / `assert "sara" == "Sara"`', 'Explain in one sentence: `2 failed, 18 passed` / `assert 90 == 100` / `assert "sara" == "Sara"`',
      'مثل: Two of the 20 tests failed. / The test expected 100, but got 90. / The test expected a capital S, but got a small s.', 'Like: Two of the 20 tests failed. / The test expected 100, but got 90. / The test expected a capital S, but got a small s.'),
    P('إذا كانت بايثون عندك، فاكتب في ملف `t.py` السطر `assert 2 + 2 == 5, "expected 5"` وشغّله. ماذا ترى في آخر سطر؟', 'If you have Python, write the line `assert 2 + 2 == 5, "expected 5"` in a file called `t.py` and run it. What is the last line?',
      'AssertionError: expected 5', 'AssertionError: expected 5'),
    P('to أم ing؟ We need (test) it. / I finished (write) the docs. / Avoid (use) this function. / They decided (wait).', 'to or ing? We need (test) it. / I finished (write) the docs. / Avoid (use) this function. / They decided (wait).',
      'to test / writing / using / to wait', 'to test / writing / using / to wait'),
    P('اكتب 3 جمل صادقة عن آخر شيء عملته: ما اختبرته، وكيف، وما لم تختبره بعد.', 'Write 3 honest sentences about the last thing that you made: what you tested, how, and what you have not tested yet.',
      "مثل: I tested the form on Chrome. I tried an empty name and a very long name. I haven't tested it on a phone yet.", "Like: I tested the form on Chrome. I tried an empty name and a very long name. I haven't tested it on a phone yet."),
    P('اشرح flaky لشخص لا يعمل في البرمجة، بمثال من الحياة، بصوتك.', 'Explain flaky aloud to somebody who does not work with code. Use an example from life.',
      "مثل: My old lamp is flaky. Sometimes it works and sometimes it doesn't, and I didn't change anything.", "Like: My old lamp is flaky. Sometimes it works and sometimes it doesn't, and I didn't change anything.")
  ],
  code: [
    { u: B('اسم اختبار', 'The name of a test'), p: 'test_returns____ (result)_for____ (case)\ntest_rejects____\ntest_sends____ (thing)_when____ (case)' },
    { u: B('قسم الاختبار في PR', 'The test part of a PR'), p: "I've added ___ unit tests for ___.\nI tested it by hand on ___.\nI haven't tested ___ yet." }
  ],
  words: [
    W('unit test', 'اختبار جزء صغير وحده', 'a test for one small part of the code', 'Write a unit test for this function.'),
    W('test case', 'حالة اختبار', 'one situation that you test', 'Add a test case for an empty list.'),
    W('expected result', 'النتيجة المتوقعة', 'what should happen', 'The expected result is an error message.'),
    W('mock', 'بديل مزيف لخدمة حقيقية', 'to use something in the place of a real service', 'We mock the bank in our tests.'),
    W('coverage', 'نسبة الكود المختبر', 'how much of the code the tests run', 'Our coverage is 75%.'),
    W('flaky', 'ينجح مرة ويفشل مرة', 'sometimes works and sometimes fails', 'This test is flaky.'),
    W('suite', 'مجموعة الاختبارات كلها', 'all the tests together', 'The suite takes two minutes.'),
    W('assertion', 'تأكيد يفحصه الاختبار', 'a line that says what must be true', 'The second assertion failed.')
  ],
  drills: [
    FIX("I've finished to write the tests.", ["I've finished writing the tests.", 'I have finished writing the tests.'], [B('ما شكل الفعل بعد finish؟', 'Which form of the verb comes after finish?')]),
    FIX('Run the tests before merge the branch.', ['Run the tests before merging the branch.', 'Run the tests before you merge the branch.'], [B('بعد before من دون فاعل: ing.', 'After before with no subject, use ing.')]),
    WRITE('قل إن الاختبار توقّع 404 لكنه حصل على 500. ابدأ بـ The test expected واستخدم but got.', 'Say that the test wanted 404 and the result was 500. Start with The test expected, and use but got.', ['The test expected 404, but got 500.', 'The test expected 404 but got 500.', 'The test expected 404, but it got 500.'],
      [B('المتوقع أولاً، ثم but got، ثم ما حدث.', 'What we wanted first, then but got, and then what happened.')]),
    SAY("I haven't tested it on a phone yet."),
    FREE("اكتب قسم الاختبار في PR، في 3 جمل أو أكثر: ما أضفته (I've added … tests)، وأين جربته (I tested it on)، وما لم تختبره (haven't tested … yet).", "Write the test part of a PR, in 3 sentences or more: what you added (I've added … tests), where you tried it (I tested it on), and what you did not test (haven't tested … yet).",
      "I've added three unit tests for the search box. I tested it on Chrome and Firefox. I haven't tested it on a phone yet.",
      [SENT(3), RU("\\b(i've|i have) added [^.!?]*\\btests?\\b", "`I've added … tests`", "`I've added … tests`"), RU('\\bi tested (it|the \\w+( \\w+)?|this) (by hand )?on\\b', '`I tested it on`', '`I tested it on`'), RU("\\b(haven't|have not) tested\\b[^.!?]*\\byet\\b", "`haven't tested … yet`", "`haven't tested … yet`")],
      ["I've added three unit tests. I tested it on Chrome. It works on my machine.", "I add three unit tests. I tested it on Chrome. I haven't tested it on a phone yet."],
      [B('القالب الثاني في قسم الكود هو هذا القسم كاملاً.', 'The second pattern in the code section is this full part.')])
  ],
  read: [
    R('pytest — Get started', 'https://docs.pytest.org/en/stable/getting-started.html', 'اقرأ أول مثال ونتيجته. أين المتوقع وأين ما حدث؟', 'Read the first example and its result. Where is the expected value, and where is the real one?'),
    R('Cambridge Grammar — Verb + to or -ing', 'https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing', 'اقرأ القائمتين فقط: أفعال مع to وأفعال مع ing.', 'Read only the two lists: verbs with to and verbs with ing.'),
    R('GitHub Docs — Linking a pull request to an issue', 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue', 'ابحث عن الكلمات التي تغلق المهمة: close و fix و resolve.', 'Look for the words that close an issue: close, fix and resolve.')
  ],
  challenge: B('اختر دالة أو صفحة تعرفها، واكتب 6 أسماء اختبارات لها: ثلاث حالات عادية، وثلاث حالات غريبة (فارغ، وطويل جداً، وحروف عربية).', 'Choose a function or a page that you know. Write 6 test names for it: three normal cases and three strange ones (empty, very long, Arabic letters).'),
  quiz: [
    Q(B('أفضل اسم اختبار:', 'The best name for a test is:'), ['test_returns_empty_list_when_no_orders', 'test_orders_function_number_two_final', 'test_2', 'orders'], B('فيه الحالة والنتيجة المتوقعة، ويُقرأ كجملة.', 'It has the case and the expected result, and it reads like a sentence.')),
    Q(B('`assert 7 == 8` فشل. الدالة أعادت 7. ماذا نقول؟', '`assert 7 == 8` failed. The function returned 7. What do we say?'), ['The test expected 8, but got 7.', 'The test expected 7, but got 8.', 'The test expected 15.', 'The test got 7 and 8.'], B('ما أعادته الدالة هو got، والقيمة الأخرى هي expected.', 'What the function returned is got, and the other value is expected.')),
    Q(B('اختبار نجح أمس وفشل اليوم ثم نجح، ولم يتغير الكود. هو:', 'A test passed yesterday, failed today and then passed again. The code did not change. The test is:'), ['flaky', 'skipped', 'mocked', 'covered'], B('flaky تعني لا يُعتمد عليه: نتيجته تتغير وحدها.', 'flaky means that you cannot depend on it: the result changes by itself.')),
    Q(B('لماذا نستخدم mock لخدمة الدفع؟', 'Why do we mock the payment service?'), [B('كي لا ندفع مالاً حقيقياً في الاختبار', 'so that a test does not use real money'), B('كي يدفع العميل مبلغاً أكبر في كل مرة', 'so that the client pays more each time'), B('كي نخفي خطأ', 'so that we hide a bug'), B('كي يصبح الموقع أجمل', 'so that the site looks better')], B('البديل المزيف سريع ومجاني، ونتحكم في جوابه.', 'It is fast and free, and we choose what it answers.')),
    Q(B('The build keeps ___.', 'The build keeps ___.'), ['failing', 'to fail', 'fail', 'failed'], B('keep يأتي بعده ing: يستمر في الفشل مرة بعد مرة.', 'keep takes ing: it fails again and again.')),
    Q(B('أيّ جملة تفيد المراجع أكثر؟', 'Which sentence helps the reviewer most?'), ["I haven't tested it with Arabic names yet.", 'It works on my machine, so it is fine.', 'I tested everything.', 'No tests were needed, I think.'], B('تقول بالضبط أين قد توجد مشكلة، فينظر المراجع هناك.', 'It says exactly where a problem can be, so the reviewer looks there.')),
    T(B('أكمل بالشكل الصحيح: We decided ___ (add) two tests.', 'Complete with the right form: We decided ___ (add) two tests.'), ['to add'], B('الفعل decide يأتي بعده to والفعل: decided to add.', 'The verb decide takes to and the verb: decided to add.')),
    T(B('أكمل بالشكل الصحيح: I suggest ___ (write) a test first.', 'Complete with the right form: I suggest ___ (write) a test first.'), ['writing'], B('الفعل suggest يأتي بعده ing: suggest writing.', 'The verb suggest takes ing: suggest writing.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['The test', 'expected 404,', 'but', 'got', '500.'], B('المتوقع أولاً، ثم but got، ثم ما حدث فعلاً.', 'The expected value, but got, and then what really happened.'))
  ]
};
