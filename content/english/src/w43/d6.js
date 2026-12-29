const { B, Q, T, O } = require('../lib');
const SOL = `**Before** (from an old report; the project is invented)

Due to the fact that there was a problem with the import, which failed on Monday, we did an analysis of each and every file. After checking the logs, the error was found. If we would have tested it, this didn't happen. It is VERY important that the client changes the key, and to test it, and a backup should be made if the server fails.

**After**

The import failed on Monday, so we analysed every file. Having checked the logs, we found the cause: it was the old key that stopped the import. In hindsight, this was avoidable. If we had tested the key on Sunday, we would have seen the error before the client did. We recommend that the client change the key, test the import, and make a backup in case the server fails.

**My change log**

| Before | After | The rule |
|---|---|---|
| Due to the fact that | so | concision |
| did an analysis of | analysed | the hidden verb |
| After checking the logs, the error was found | Having checked the logs, we found | dangling modifier |
| the import, which failed | The import failed … it was the old key that | cleft sentence |
| If we would have tested | If we had tested | third conditional |
| the client changes | that the client change | subjunctive |
| changes, and to test, and a backup should | change, test, and make | parallelism |
| if the server fails | in case the server fails | in case |

**Numbers:** 66 words before, 70 after. The new one is not shorter, because it has the cause, which was missing before.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تحرر نصاً قديماً لك كمحرر محترف، وتكتب القاعدة وراء كل تغيير. يُفتح الأسبوع 44 عندما تحصل على 70% أو أكثر.', 'Edit an old text of yours as an editor does, and write the rule for each change. Week 44 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل درساً من خطأ بجملة If we had … would have.', 'Day 1: say a lesson from a mistake with If we had … would have.'),
    B('اليوم 2: صحح سبباً خاطئاً بـ It was … that.', 'Day 2: correct a wrong cause with It was … that.'),
    B('اليوم 3: اشرح ماذا تغيّر الفاصلتان في which.', 'Day 3: explain what the two commas change with which.'),
    B('اليوم 4: ضع only في ثلاثة أماكن، وقل المعنى.', 'Day 4: put only in three places, and say the meaning.'),
    B('اليوم 5: قل توصية بـ recommend that the client.', 'Day 5: say a recommendation with recommend that the client.'),
    B('من الأسبوع 42: قل جملة واحدة بثلاث درجات يقين.', 'From week 42: say one sentence with three levels of certainty.')
  ],
  project: B('**مشروع الأسبوع: تحرير محترف**. اختر نصاً إنجليزياً قديماً لك من 200 كلمة أو أكثر (تقرير، أو عرض، أو README). في `week-43/`:\n1. `before.md`: النص كما هو. احذف منه أيّ اسم عميل أو سر.\n2. `after.md`: النص بعد التحرير. فيه شرط ثالث واحد إن كان هناك درس، ونقطة ضوء واحدة (It was … that أو What … is)، وتوصية بـ recommend that.\n3. `changes.md`: جدول من عشرة تغييرات على الأقل: قبل، وبعد، واسم القاعدة.\n4. اكتب عدد الكلمات قبل وبعد. إن لم يقصر النص، فاكتب لماذا.\n\nثم أعط `after.md` لشخص، واسأله: ما أهم جملة؟ وماذا سيفعل القارئ؟',
    '**Project of the week: edit like an editor**. Choose an old English text of yours with 200 words or more (a report, a proposal or a README). In `week-43/`:\n1. `before.md`: the text as it is. Take out client names and secrets.\n2. `after.md`: the text after you edit it. It has one third conditional if there is a lesson, one light (It was … that or What … is), and a recommendation with recommend that.\n3. `changes.md`: a table with at least ten changes: before, after, and the name of the rule.\n4. Write the number of words before and after. If it is not shorter, write why.\n\nThen give `after.md` to a person, and ask: which sentence matters most? And what will the reader do?'),
  doneIf: [
    B('عشرة تغييرات، ولكل منها اسم قاعدة.', 'There are ten changes, and each one has the name of a rule.'),
    B('لا توجد would بعد if في أيّ مكان.', 'There is no would after if anywhere.'),
    B('بعد كل فاصلة أولى، الفاعل هو من قام بالفعل.', 'After each first comma, the subject is the one who did it.'),
    B('كل قائمة لها شكل نحوي واحد.', 'Each list has one form.'),
    B('نقطة ضوء واحدة في الفقرة، وبلا very ولا حروف كبيرة.', 'There is one light in a paragraph, with no very and no capitals.'),
    B('القارئ عرف الجملة الأهم وما المطلوب منه.', 'The reader found the main sentence, and what to do.')
  ],
  solution: B(SOL + '**لاحظ**\nفي الجملة الأولى القديمة كانت الفاصلة مع which صحيحة نحوياً، لكنها أخفت أهم خبر في وسط الجملة: الاستيراد فشل. النسخة الجديدة تبدأ به. التحرير ليس حذفاً فقط، بل ترتيب ما يهم.', SOL + '**Notice**\nIn the old first sentence, the comma with which was right, but it hid the main news in the middle: the import failed. The new version starts with it. Editing is not only taking out. It also puts what matters first.'),
  pitfalls: [
    B('would في نصفي الشرط: If we would have known.', 'You put would in both halves: If we would have known.'),
    B('تبدأ بـ Having، ثم يأتي فاعل لم يفعل شيئاً.', 'You start with Having, and then comes a subject that did nothing.'),
    B('تبرز خمس نقاط في فقرة، فلا يبرز شيء.', 'You put a light on five points in a paragraph, and nothing is bright.'),
    B('تكتب albeit و insofar as كي تبدو متقدماً.', 'You write albeit and insofar as only to look advanced.')
  ],
  test: [
    Q(B('If we ___ the key, we would have seen the error.', 'If we ___ the key, we would have seen the error.'), ['had tested', 'would have tested', 'have tested', 'would test'], B('had + تصريف ثالث في نصف if، و would في النصف الآخر.', 'had + past participle with if, and would in the other half.')),
    Q(B('If we had moved in March, the site ___ faster today.', 'If we had moved in March, the site ___ faster today.'), ['would be', 'would have been', 'will be', 'had been'], B('today تدل على نتيجة في الحاضر، فهو شرط مختلط.', 'today shows a result now, so it is a mixed conditional.')),
    Q(B('الكتابة الصحيحة:', 'The right spelling:'), ['We would have found it.', 'We would of found it.', 'We would have find it.', 'We would had found it.'], B('would have + تصريف ثالث. الصوت فقط يشبه of.', 'would have + past participle. Only the sound is like of.')),
    Q(B('Had we known, we would have waited. هل كنا نعلم؟', 'Had we known, we would have waited. Did we know?'), [B('لا', 'no'), B('نعم، وقررنا أن ننتظر حتى يوم الإثنين', 'yes, and we decided to wait until Monday'), B('ربما', 'maybe'), B('سنعلم غداً', 'we will know tomorrow')], B('هي If we had known بلا if، وتقول عكس ما حدث.', 'It is If we had known with no if: the opposite of the facts.')),
    Q(B('في آخر بريد رسمي:', 'At the end of a formal email:'), ['Should you need anything, please write to me.', 'If should you need anything at all, please to write to me.', 'Should you needs, write.', 'You should need me.'], B('Should تحل محل If هنا، والفعل بعد you بسيط.', 'Should is in place of If, and the verb is simple.')),
    Q(B('أيّ درس بلا لوم؟', 'Which lesson blames nobody?'), ['If we had had a test, it would have stopped there.', 'If Omar had listened to me, we would be at home by now.', 'Omar did it again.', 'Someone was asleep.'], B('الشرط عن نظام ناقص، لا عن شخص بعينه في الفريق.', 'It is about what the system did not have, not a person.')),
    Q(B('Take a copy ___ the disk fails. (الآن، احتياطاً)', 'Take a copy ___ the disk fails. (now, to be safe)'), ['in case', 'if', 'unless', 'when'], B('in case تعني أن تفعل الشيء قبل أن تقع المشكلة.', 'in case: you do it before the problem happens.')),
    Q(B('Don’t restart it ___ I ask you to.', 'Don’t restart it ___ I ask you to.'), ['unless', 'in case', 'if not', 'because'], B('unless: إلا إذا طلبت منك. وبعدها مضارع بلا not.', 'unless: only if I ask you. A present with no not.')),
    Q(B('الجملة التي تصحح السبب:', 'The sentence that corrects the cause:'), ['It was the key that failed, and not the server.', 'The server did not fail, so you are wrong about it.', 'Key!!!', 'It was failed the key.'], B('It was X that تضيء السبب الصحيح بلا اتهام للقارئ.', 'It was X that shows the right cause, with no attack.')),
    Q(B('___ is more time.', '___ is more time.'), ['What we need', 'What we need it', 'What do we need', 'That we need'], B('What we need كلها فاعل واحد، وبعدها is مباشرة.', 'What we need is one subject, and is comes right after.')),
    Q(B('Under no circumstances ___ the password.', 'Under no circumstances ___ the password.'), ['should you share', 'you should share', 'you share', 'share you'], B('النفي في أول الجملة يطلب ترتيب السؤال بعده.', 'A negative start asks for the order of a question.')),
    Q(B('We ___ support Arabic! (رداً على من يشك)', 'We ___ support Arabic! (to a person who doubts it)'), ['do', 'does', 'are', 'doing'], B('do للتأكيد مع we، والفعل support بعدها بسيط.', 'do insists, and the verb support stays simple.')),
    Q(B('كم نقطة ضوء في الفقرة؟', 'How many lights in a paragraph?'), [B('واحدة', 'one'), B('واحدة في كل جملة كي لا ينام القارئ', 'one in each sentence, so that nobody sleeps'), B('خمس', 'five'), B('كلها بخط عريض', 'all of it in bold')], B('إن أبرزت كل شيء، فلن يرى القارئ شيئاً بارزاً.', 'If you show everything, the reader sees nothing special.')),
    Q(B('The files that were old were deleted. ماذا حُذف؟', 'The files that were old were deleted. What was deleted?'), [B('القديمة فقط', 'only the old ones'), B('كل الملفات، لأنها كلها كانت قديمة', 'all the files, because all of them were old'), B('الجديدة', 'the new ones'), B('لا شيء', 'nothing')], B('بلا فاصلة: الوصف يحدد أيّ الملفات نقصد بالضبط.', 'With no comma, the clause says which files we mean.')),
    Q(B('Our office, ___ is in Jeddah, is closed on Friday.', 'Our office, ___ is in Jeddah, is closed on Friday.'), ['which', 'that', 'who', 'what'], B('بين فاصلتين نستعمل which للأشياء، لا that أبداً.', 'Between commas, use which for things, and never that.')),
    Q(B('الاختصار الصحيح لـ «the orders that were created today»:', 'The right short form of «the orders that were created today»:'), ['the orders created today', 'the orders creating today', 'the orders were created today that', 'the orders that created today'], B('نحذف that were معاً، ويبقى التصريف الثالث.', 'Take out that were together, and keep the participle.')),
    Q(B('Having checked the logs, ___', 'Having checked the logs, ___'), ['we found the cause.', 'the cause was found in a very short time.', 'the logs were checked.', 'it was clear.'], B('الفاعل بعد الفاصلة هو من فحص السجلات: نحن.', 'The subject after the comma is who checked: we.')),
    Q(B('أين الفعل المعلّق بلا صاحب؟', 'Which one has a dangling modifier?'), ['After testing it, the error was gone.', 'After we tested it for two hours, the error was finally gone.', 'We tested it, and it worked.', 'It works now.'], B('الخطأ لم يختبر شيئاً! نحتاج إلى we في الجملة.', 'The error did not test anything! We need we there.')),
    Q(B('The app sends data to the sheet, and it stops. ما المشكلة؟', 'The app sends data to the sheet, and it stops. What is the problem?'), [B('لا نعرف ما الذي توقف', 'we do not know what stops'), B('الجملة قصيرة جداً ولا تكفي لتقرير', 'the sentence is too short for a report'), B('data خطأ', 'data is wrong'), B('لا مشكلة', 'there is none')], B('it قد تعود على app أو sheet أو data. كرر الاسم.', 'it may be the app, the sheet or the data. Repeat it.')),
    Q(B('السعر للصفحتين فقط. أدق جملة في عقد:', 'The price is for two pages and no more. The most exact in a contract:'), ['The price covers only two pages.', 'Only the price covers two pages, and there is nothing else.', 'The only price covers two pages.', 'The price covers two only pages.'], B('only قبل ما تقصده مباشرة، وهو هنا two pages.', 'only is right before what you mean: two pages.')),
    Q(B('The tool checks dates, sends alerts and ___ errors.', 'The tool checks dates, sends alerts and ___ errors.'), ['logs', 'logging', 'it logs', 'to log'], B('ثلاثة أفعال بالشكل نفسه: checks, sends, logs.', 'Three verbs with one form: checks, sends and logs.')),
    Q(B('أيّ موعد لا يُفهم بشكلين؟', 'Which date has only one meaning?'), ['3 April 2027, 17:00 Riyadh time', '03/04/2027, at the end of the day, as we agreed on the phone', 'next Friday', 'bi-weekly'], B('الشهر بالحروف والتوقيت مذكور، فلا يبقى تخمين.', 'The month is in letters, with a time zone: no guess.')),
    Q(B('أقصر جملة بالمعنى نفسه: We made a decision to wait.', 'The shortest with the same meaning: We made a decision to wait.'), ['We decided to wait.', 'We made the decision that we would wait for some time.', 'We decision to wait.', 'Wait decided.'], B('الفعل decide كان مدفوناً داخل الاسم decision.', 'The verb decide was hidden in the noun decision.')),
    Q(B('أيّ عبارة بلا تكرار؟', 'Which phrase does not say it two times?'), ['the result', 'the end result of our past history', 'repeat it again', 'return back'], B('repeat فيها again، و return فيها back، و result نهاية.', 'repeat has again in it, and return has back in it.')),
    Q(B('We recommend that she ___ on Monday.', 'We recommend that she ___ on Monday.'), ['start', 'starts', 'to start', 'starting'], B('بعد recommend that الفعل بلا s، ولو كان الفاعل she.', 'After recommend that, there is no s, even with she.')),
    Q(B('We will help insofar as the contract allows. ما معناها؟', 'We will help insofar as the contract allows. What does it mean?'), [B('بقدر ما يسمح العقد', 'as much as the contract lets us'), B('سنساعد حتى لو منعنا العقد من ذلك', 'we will help even if the contract says no'), B('لن نساعد', 'we will not help'), B('العقد بعيد', 'the contract is far')], B('عبارة رسمية تضع حداً للمساعدة. انتبه لها في العقود.', 'It is formal, and puts a limit on the help. Look for it.')),
    Q(B('ما آخر خطوة في التحرير؟', 'What is the last step of editing?'), [B('الإملاء والفواصل', 'spelling and commas'), B('أن أقرر ماذا أريد أن يفعل القارئ', 'to decide what the reader should do'), B('اختيار الموضوع', 'to choose the topic'), B('تقسيم الجمل', 'to cut the sentences')], B('من الأكبر إلى الأصغر، فلا تصلح ما ستحذفه لاحقاً.', 'Go from big to small, and do not repair what will go.')),
    Q(B('من الأسبوع 42. جرّبته مرة ولست متأكداً:', 'From week 42. You tried it one time, and you are not sure:'), ['It might be the key.', 'It is the key, and I am completely sure about that.', 'I think maybe it might possibly be.', 'It must be the key!'], B('كلمة شك واحدة تطابق الدليل الذي عندك الآن.', 'One word of doubt fits the evidence that you have.')),
    Q(B('من الأسبوع 42. بديل Per my last email:', 'From week 42. In place of Per my last email:'), ["Here's the link again.", 'As I have already told you in my last email, look there.', 'Read it.', 'Again?!'], B('أعد المعلومة نفسها، بلا إشارة إلى خطأ القارئ.', 'Give the information again, with no finger at anyone.')),
    Q(B('من الأسبوع 41. We ___ the network. (تبيّن أنها ليست السبب)', 'From week 41. We ___ the network. (we showed that it is not the cause)'), ['ruled out', 'rolled out', 'signed off', 'kicked off'], B('rule out: استبعد السبب بدليل. و roll out: أطلق.', 'rule out: it is not the cause. roll out: give to users.')),
    Q(B('من الأسبوع 38. The Developer ___ deliver the files by 4 May. (التزام في عقد)', 'From week 38. The Developer ___ deliver the files by 4 May. (a duty in a contract)'), ['shall', 'may', 'might', 'could'], B('shall في العقد التزام، و may إذن أو اختيار.', 'In a contract, shall is a duty, and may is a choice.')),
    Q(B('من الأسبوع 40. رد على عميل غاضب. أول جملة:', 'From week 40. An answer to an angry client. The first sentence:'), ['I can see why this is frustrating.', 'Please calm down, because nothing serious has happened.', 'It was not me.', 'Read our rules.'], B('تعترف بشعوره أولاً، ثم تقول ماذا ستفعل ومتى.', 'First you see the feeling, and then you say what is next.')),
    T(B('أكمل بكلمة واحدة: In ___ , this was avoidable. (حين ننظر إلى الوراء)', 'Complete with one word: In ___ , this was avoidable. (when we look back)'), ['hindsight', 'retrospect'], B('In hindsight بلا the: الحكمة بعد وقوع الحدث.', 'In hindsight, with no the: we understand it after.')),
    T(B('أكمل بكلمة واحدة: Were it not ___ the backup, we would have lost everything.', 'Complete with one word: Were it not ___ the backup, we would have lost everything.'), ['for'], B('Were it not for: لولا. وأسهل منها If it weren’t for.', 'Were it not for = if it weren’t for.')),
    T(B('أكمل بكلمة واحدة: Not only ___ it save time, but it also stops mistakes.', 'Complete with one word: Not only ___ it save time, but it also stops mistakes.'), ['does', 'will', 'can'], B('ترتيب السؤال بعد Not only: does it save، بلا s.', 'After Not only, the order of a question: does it save.')),
    T(B('أكمل بكلمة واحدة: The script checks each date, ___ stopping wrong orders. (وبذلك، رسمية)', 'Complete with one word: The script checks each date, ___ stopping wrong orders. (in this way, formal)'), ['thereby', 'thus'], B('thereby + ing في آخر الجملة تعطي نتيجة الفعل الأول.', 'thereby + -ing at the end gives the result.')),
    T(B('أكمل بكلمة واحدة: either by email ___ by phone', 'Complete with one word: either by email ___ by phone'), ['or'], B('either … or، وما بعد كل منهما له الشكل نفسه.', 'either … or, with the same form after each one.')),
    T(B('أكمل بكلمة واحدة: Two files fail ___ the key is old. (بدل due to the fact that)', 'Complete with one word: Two files fail ___ the key is old. (in place of due to the fact that)'), ['because', 'since', 'as'], B('كلمة واحدة تؤدي عمل خمس كلمات كاملة من الحشو.', 'One word does the job of five words of padding.')),
    T(B('أكمل بكلمة واحدة: It is essential that the key ___ changed today.', 'Complete with one word: It is essential that the key ___ changed today.'), ['be'], B('be بعد essential that، لا is. وتسمع أيضاً should be.', 'Use be after essential that. You also hear should be.')),
    O(B('رتّب من المستقبل الممكن إلى الماضي الذي فات:', 'Put them in order, from a possible future to a past that is gone:'), ['If we test it, we will find it.', 'If we tested it, we would find it.', 'If we had tested it, we would have found it.'], B('مضارع ممكن، ثم خيال الآن، ثم ماضٍ لم يحدث.', 'Possible, not real now, and a past that did not happen.')),
    O(B('رتّب فقرة تقرير بعد خطأ:', 'Put the paragraph of a report after a mistake in order:'), ['The import failed on Monday.', 'Having checked the logs, we found an old key.', 'If we had tested the key, we would have seen it earlier.', 'We recommend that the client change it every year.'], B('ما حدث، ثم السبب، ثم الدرس، ثم التوصية للعميل.', 'What happened, the cause, the lesson, and the advice.')),
    O(B('رتّب خطوات التحرير من الأكبر إلى الأصغر:', 'Put the steps of editing in order, from big to small:'), ['Meaning', 'Sentences', 'Words', 'Spelling'], B('لا تصلح إملاء كلمة قد تحذفها في الخطوة السابقة.', 'Do not repair the spelling of a word that may go.'))
  ]
};
