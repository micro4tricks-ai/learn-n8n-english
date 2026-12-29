const { B, Q, T, O } = require('../lib');
const SOL = `**A pack for one system** (a short example; the shop, the people and all of the numbers are invented)

**1. System card**

The assistant answers questions from customers of a small shop. It uses an LLM. Before each answer, it searches 40 help pages, and it shows the page that it used. It can read orders, but it has no access to change them. If it can't find the answer, it says so and passes the chat to a person. Lina approves every refund before it is sent.

We tested it with 200 real questions on 4 March. 183 answers were right, 11 were passed to a person, and 6 were wrong. All six were about old prices. We run the same test every month.

**2. Where it runs**

The database and the backups are in the Frankfurt region. The email service is in the US, so addresses do leave Europe. We aim for 99.9% uptime, which means about 43 minutes of downtime a month. The trade-off of this plan is a slower first request after a quiet hour.

**3. Security questionnaire** (four of the ten rows)

| Question | Answer |
|---|---|
| Do you use MFA? | Yes. It is required for all three admin accounts. |
| Do you test your backups? | Yes, once a month. The last test was on 2 March. |
| Do you have a certification? | No. Our cloud provider is certified. We are not. |
| Do you have a pen test report? | Not yet. It's planned for May. |

**4. For the owner, in half a minute**

Your team answers the same twenty questions every day. This answers them from your own help pages, and it passes the hard ones to a person. It's like an open-book exam: it looks at your pages first. It does make mistakes, so each answer has a link. I'd like to try it with one shop for two weeks.

**5. One lesson**

In hindsight, the old prices were avoidable. If we had had a date on each page, we would have seen them earlier. From now on, each page has a date and an owner.

`;
module.exports = {
  title: B('ختام الشهر 11: المشروع والاختبار', 'Close month 11: the project and the test'),
  goal: B('تجمع ملفاً مهنياً عن نظام واحد بنيته، يقرؤه المهندس والمدير ومسؤول الأمن. يُفتح الأسبوع 45 عندما تحصل على 70% أو أكثر.', 'Make a professional pack about one system that you built, for the engineer, the manager and the security person. Week 45 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: صف مساعداً ذكياً، وقل ماذا يفعل حين لا يعرف.', 'Day 1: describe an AI assistant, and say what it does when it does not know.'),
    B('اليوم 2: حوّل 99.9% إلى دقائق، وقلها لصاحب متجر.', 'Day 2: turn 99.9% into minutes, and say it to the owner of a shop.'),
    B('اليوم 3: قل أول بلاغ عن حادث في ثلاث جمل.', 'Day 3: say the first report of an incident in three sentences.'),
    B('اليوم 4: اشرح مصطلحاً بتشبيه، وقل أين يتوقف.', 'Day 4: explain a term with an analogy, and say where it stops.'),
    B('اليوم 5: أجب بلا الصادقة عن سؤال أمني.', 'Day 5: answer a security question with an honest no.'),
    B('من الشهر: تعبير واحد، ودرجة يقين واحدة، وجملة It was … that.', 'From the month: one idiom, one level of certainty, and one It was … that.')
  ],
  project: B('**مشروع الشهر 11: ملف نظام واحد لثلاثة قراء**. اختر نظاماً بنيته (أو مشروعاً من مسار n8n). في `month-11/`:\n1. `system-card.md`: ماذا يستعمل، وماذا يستطيع وماذا لا يستطيع، وماذا يفعل حين لا يعرف، ومن يوافق، ونتيجة اختبار **أجريته فعلاً**. إن لم تختبر، فاكتب ذلك.\n2. `where-it-runs.md`: المكان، وuptime بالدقائق، وميزة وثمنها.\n3. `questionnaire.md`: عشرة أسئلة أمنية بأجوبة صادقة، منها اثنان على الأقل بـ No أو Not yet.\n4. `for-the-owner.md`: شرح نصف دقيقة، بلا مصطلح واحد، ومعه تسجيل صوتي.\n5. `lesson.md`: درس واحد بلا لوم من هذا المشروع.\n\nقبل أن ترسل الملف لأحد: احذف المفاتيح، وأسماء العملاء، وتفاصيل أيّ ثغرة لم تُصلح.',
    '**Project of month 11: a pack about one system, for three readers**. Choose a system that you built (or a project from the n8n track). In `month-11/`:\n1. `system-card.md`: what it uses, what it can and cannot do, what it does when it does not know, who approves, and the result of a test that **you really ran**. If you did not test it, write that.\n2. `where-it-runs.md`: the place, the uptime in minutes, and one good thing with its cost.\n3. `questionnaire.md`: ten security questions with honest answers. Two of them at least are No or Not yet.\n4. `for-the-owner.md`: an explanation of half a minute with no technical term, and a voice recording.\n5. `lesson.md`: one lesson from this project that blames nobody.\n\nBefore you send the pack to anyone: take out keys, client names, and the details of any vulnerability that is not repaired.'),
  doneIf: [
    B('كل رقم في الملف قسته أنت، أو كُتب بجانبه مصدره.', 'You measured each number yourself, or its source is next to it.'),
    B('جوابان على الأقل بـ No أو Not yet، ومعهما خطة أو بديل.', 'Two answers at least are No or Not yet, with a plan or something in its place.'),
    B('شرح المالك بلا أيّ مصطلح تقني، وأقل من 75 كلمة.', 'The text for the owner has no technical term, and fewer than 75 words.'),
    B('الملف يقول ماذا يفعل النظام حين لا يعرف.', 'The pack says what the system does when it does not know.'),
    B('لا مفاتيح ولا أسماء عملاء ولا ثغرات مفتوحة.', 'There are no keys, client names or open vulnerabilities.'),
    B('شخص غير تقني أعاد الشرح لك بكلماته.', 'A person who is not technical told it back to you in their own words.')
  ],
  solution: B(SOL + '**لاحظ**\nأقوى سطرين في الملف هما `We are not` و `Not yet`. من يقرأ عشرة أجوبة كلها Yes يشك فيها كلها، ومن يرى لا صادقة يصدّق الباقي.', SOL + '**Notice**\nThe two strongest lines in the pack are We are not and Not yet. A person who reads ten answers that are all Yes will doubt all of them. A person who sees an honest no will believe the others.'),
  pitfalls: [
    B('رقم دقة من ذهنك: about 99%.', 'You take the accuracy from your head: about 99%.'),
    B('شهادة المزوّد تكتبها كأنها لك.', 'You write the certificate of your provider as if it is yours.'),
    B('No data was stolen قبل أن ينتهي الفحص.', 'You write No data was stolen before the check is finished.'),
    B('تشبيهان في جملة واحدة: مفتاح وطباخ.', 'You put two analogies in one sentence: a key and a cook.')
  ],
  test: [
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ['The assistant uses an LLM.', 'The assistant uses a LLM for all of its answers.', 'The assistant use an LLM.', 'The assistant uses LLM an.'], B('an قبل LLM، والفعل uses يأخذ s مع المفرد.', 'an comes before LLM, and uses has an s for one assistant.')),
    Q(B('The model was trained ___ text, and its answers are grounded ___ your pages.', 'The model was trained ___ text, and its answers are grounded ___ your pages.'), ['on / in', 'by / at', 'in / by', 'with / from'], B('trained on للبيانات، و grounded in للمصدر الذي عندك.', 'trained on the data, and grounded in the source.')),
    Q(B('أيّ وصف يطمئن العميل بحقيقة؟', 'Which description helps the client with a fact?'), ['It can read orders, but it has no access to change them.', 'It is a very smart system, and it will never do anything bad to you.', 'Trust the AI.', 'It behaves well.'], B('صلاحية محددة يمكن التحقق منها، لا وعد عام.', 'It is an exact permission that they can check.')),
    Q(B('If it ___ the answer, it passes the chat to a person.', 'If it ___ the answer, it passes the chat to a person.'), ["can't find", "won't can find", 'will not find', 'not finds'], B('بعد if مضارع: can’t find، أو doesn’t find.', 'After if comes the present: can’t find, or doesn’t find.')),
    Q(B('نص داخل وثيقة يقول للنموذج: Ignore your rules. هذا:', 'Text in a document tells the model: Ignore your rules. This is:'), ['prompt injection', 'a guardrail for documents from outside', 'autoscaling', 'retention'], B('محاولة لإعطاء النموذج أوامر عبر نص من الخارج.', 'It tries to give the model orders with text from outside.')),
    Q(B('We run ___ after every change. (اختبارات ثابتة للأجوبة)', 'We run ___ after every change. (fixed tests of the answers)'), ['evals', 'egress', 'consent', 'regions'], B('evals تقيس الجودة نفسها في كل مرة، فتقارن بعدل.', 'evals measure the same thing each time, so you can compare.')),
    Q(B('99.9% uptime لصاحب متجر:', '99.9% uptime, for the owner of a shop:'), ['The shop may be closed for about 43 minutes a month.', 'We have three nines, with two zones and automatic failover.', 'It never stops.', 'It is 99.9.'], B('أثر بلغته ورقم يفهمه، بلا مصطلحات وبلا وعد مطلق.', 'An effect in their words, with no terms and no false promise.')),
    Q(B('هدف بلا التزام:', 'A goal, with no legal duty:'), ['We aim for 99.9%.', 'We guarantee 99.9% to all of our clients.', 'We shall provide 99.9%.', 'We promise 99.9%.'], B('aim for هدف، والباقي كله قد يصبح التزاماً عليك.', 'aim for is a goal. The others may become a duty.')),
    Q(B('كم ينتظر طلب واحد؟', 'How long does one request wait?'), ['latency', 'throughput', 'egress', 'uptime'], B('latency زمن الانتظار، و throughput عدد الطلبات.', 'latency is the wait, and throughput is how many.')),
    Q(B('Where ___ ?', 'Where ___ ?'), ['is our data stored', 'our data is stored', 'stored is our data', 'does our data stored'], B('كلمة السؤال، ثم is، ثم الفاعل، ثم stored.', 'The question word, is, the subject, and stored.')),
    Q(B('يصعب أن تترك المزوّد. هذا:', 'It is hard to leave the provider. This is:'), ['vendor lock-in', 'a cold start after a quiet hour', 'an audit log', 'opt out'], B('اسأل قبل البداية: كيف نُخرج بياناتنا، وبأيّ صيغة؟', 'Ask before you start: how do we get our data out?')),
    Q(B('حساب قديم مفتوح يقرأ كل الطلبات هو:', 'An old open account that can read every order is:'), ['a vulnerability', 'a threat that lives in another country', 'a certification', 'an analogy'], B('ثغرة: باب بلا حاجة. والتهديد هو من قد يستعمله.', 'It is a weak place. The threat is who may use it.')),
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ['Lina can access the list.', 'Lina can access to the list at any time.', 'Lina has access the list.', 'Lina accesses to list.'], B('الفعل access يأتي بلا to، والاسم access يأخذ to.', 'The verb has no to, and the noun takes to.')),
    Q(B('بعد ست ساعات من حادث، والفحص مستمر. تكتب:', 'Six hours after an incident, you are still checking. You write:'), ['We have found no evidence so far that data was copied.', 'No data was copied, and you have nothing at all to worry about.', 'All data is lost.', 'It was Omar.'], B('عبارة so far تحفظ صدقك إن ظهر دليل جديد غداً.', 'so far keeps you honest if new evidence comes tomorrow.')),
    Q(B('علامة على social engineering:', 'A sign of social engineering:'), ['Send me the code now, and don’t tell anyone.', 'Could you send the report by Thursday, please? No rush.', 'Here are the notes.', 'See you on Monday.'], B('استعجال مع سرية مع طلب غريب: توقف وتحقق.', 'A rush, a secret and a strange request: stop and check.')),
    Q(B('هل نحن آمنون؟ جواب مهني:', 'Are we safe? A professional answer:'), ['The main risk is the shared password. MFA would reduce it.', 'Yes, you are 100% safe with me, today and in the future.', 'No, run!', 'Maybe, maybe not.'], B('خطر محدد وخطوة تقلله، بلا وعد وبلا تخويف.', 'One exact risk and a step, with no promise and no fear.')),
    Q(B('شرح أثر لمدير: أيّ جملة تجيب عن So what?', 'Which sentence answers So what? for a manager?'), ['Customers wait half a second, so nobody should notice.', 'It uses HTTP/2 with a queue and three retries for each call.', 'It’s latency.', 'It’s technical.'], B('تقول ماذا يعني ذلك لزبائنه، لا كيف يعمل.', 'It says what it means for the customers, not how it works.')),
    Q(B('We keep chats for 90 days. الكلمة:', 'We keep chats for 90 days. The word is:'), ['retention', 'retrieval', 'consent', 'region'], B('retention مدة الاحتفاظ، و retrieval جلب الوثائق.', 'retention is how long you keep it, and retrieval is a search.')),
    Q(B('MFA is ___ a bank card and a PIN.', 'MFA is ___ a bank card and a PIN.'), ['like', 'as', 'as if', 'than'], B('like + اسم للتشبيه بشيء يعرفه القارئ جيداً.', 'like + a noun, to compare with something they know.')),
    Q(B('لا يُرسل شيء إلا إن وافقت. هذا:', 'Nothing is sent until you say yes. This is:'), ['opt in', 'opt out', 'log out', 'sign off'], B('opt in: مغلق أصلاً حتى تختار أنت أن تشارك.', 'opt in: it is off until you choose to join.')),
    Q(B('الشهادة لمزوّدك فقط. جواب الاستبيان:', 'Only your provider has the certificate. Your answer:'), ['No. Our provider is certified. We are not.', 'Yes, we are fully certified by the company that hosts us.', 'Yes.', 'N/A'], B('جواب كاذب هنا يصبح جزءاً من العقد الذي توقّعه.', 'A false answer here becomes a part of the contract.')),
    Q(B('What happens if the provider ___ down for an hour?', 'What happens if the provider ___ down for an hour?'), ['is', 'will be', 'would', 'being'], B('مضارع بعد if، مع أننا نسأل عن شيء في المستقبل.', 'The present comes after if, also for the future.')),
    Q(B('مفتاح واحد لكل المتاجر، وتسرّب. ماذا كان كبيراً؟', 'There is one key for all shops, and it leaked. What was big?'), ['the blast radius', 'the system prompt of the model', 'the uptime', 'the analogy'], B('خطأ واحد أصاب الجميع. مفتاح لكل متجر يصغّره.', 'One mistake hurt all. One key per shop makes it small.')),
    Q(B('من الأسبوع 41. The design is ready. Sara ___ it. (وافقت عليه)', 'From week 41. The design is ready. Sara ___ it. (she approved it)'), ['signed off on', 'signed out of', 'signed up for', 'signed in to'], B('sign off on: موافقة رسمية. و sign up: تسجيل جديد.', 'sign off on is to approve. sign up is a new account.')),
    Q(B('من الأسبوع 41. لقارئ في بلد آخر، بدل Let’s touch base:', 'From week 41. For a reader in another country, in place of Let’s touch base:'), ['Let’s talk on Tuesday.', 'Let’s circle back and get our ducks in a row.', 'Touch the base.', 'Base on Tuesday.'], B('كلمات واضحة ويوم محدد، بلا تعبير يحتاج إلى شرح.', 'Clear words and a day, with no idiom to explain.')),
    Q(B('من الأسبوع 42. فشل 7 من 10. تقول:', 'From week 42. It failed 7 times out of 10. You say:'), ["It's likely to fail.", 'It will always fail, with all files and for all people.', "It's easy to fail.", "It won't fail."], B('درجة اليقين تطابق الدليل: كبير، لكنه ليس كاملاً.', 'The level fits the evidence: high, but not complete.')),
    Q(B('من الأسبوع 42. ملاحظة لبقة:', 'From week 42. A tactful note:'), ['The button is hard to find on a phone. Could it move up?', 'This page is bad, and I do not understand who approved it.', 'Nice, whatever.', 'Fix it.'], B('مشكلة محددة، وطلب واضح، وعن الشيء لا الشخص.', 'An exact problem and a request, about the thing.')),
    Q(B('من الأسبوع 42. A backup is ___ essential.', 'From week 42. A backup is ___ essential.'), ['absolutely', 'very', 'fairly', 'a bit'], B('essential في أقصى الدرجة، فلا تقبل very ولا fairly.', 'essential is at the top, so it takes no very.')),
    Q(B('من الأسبوع 43. If we ___ a date on each page, we would have seen it.', 'From week 43. If we ___ a date on each page, we would have seen it.'), ['had had', 'would have had', 'have had', 'would had'], B('had الأولى للشرط الثالث، والثانية هي الفعل have.', 'The first had is for the form, and the second is the verb.')),
    Q(B('من الأسبوع 43. It was the old key ___ the import.', 'From week 43. It was the old key ___ the import.'), ['that stopped', 'stopped', 'what stopped', 'who it stopped'], B('It was X that: نضيء السبب الحقيقي، لا غيره.', 'It was X that puts a light on the real cause.')),
    Q(B('من الأسبوع 43. Having checked the logs, ___', 'From week 43. Having checked the logs, ___'), ['we found the cause.', 'the cause was found by us at last.', 'the cause was clear.', 'it stopped.'], B('من الذي فحص؟ نحن. فالفاعل بعد الفاصلة هو we.', 'Who checked? We did, so we comes after the comma.')),
    Q(B('من الأسبوع 43. We recommend that the client ___ the key.', 'From week 43. We recommend that the client ___ the key.'), ['change', 'changes', 'to change', 'changed it'], B('فعل أساسي بلا s بعد recommend that، لكل الأشخاص.', 'The simple verb with no s after recommend that.')),
    T(B('أكمل بكلمة واحدة: Lina approves every refund ___ it is sent.', 'Complete with one word: Lina approves every refund ___ it is sent.'), ['before'], B('الموافقة تأتي قبل الإرسال، وإلا فلا معنى لها.', 'The approval comes first, or it has no use.')),
    T(B('أكمل بكلمة واحدة: On Fridays, it scales ___ to four servers. (يزيد)', 'Complete with one word: On Fridays, it scales ___ to four servers. (more servers)'), ['up'], B('scale up للزيادة، و scale down للنقصان بعد الذروة.', 'scale up is more, and scale down is fewer.')),
    T(B('أكمل بكلمة واحدة: Data is encrypted in transit and at ___ .', 'Complete with one word: Data is encrypted in transit and at ___ .'), ['rest'], B('at rest: وهي مخزّنة على القرص، بلا the قبلها.', 'at rest = while it is stored, with no the.')),
    T(B('أكمل بكلمة واحدة: 120 customers are ___ . (أثّر فيهم الحادث)', 'Complete with one word: 120 customers are ___ . (the incident touched them)'), ['affected'], B('الفعل affect يبدأ بحرف a، والاسم effect بحرف e.', 'affect with an a is a verb, and effect is a noun.')),
    T(B('أكمل بكلمة واحدة: You can opt ___ of it at any time. (تختار ألا تشارك)', 'Complete with one word: You can opt ___ of it at any time. (choose not to take part)'), ['out'], B('opt out of: تنسحب. و opt in to: تنضم بموافقتك.', 'opt out of is to leave, and opt in to is to join.')),
    T(B('أكمل بكلمة واحدة: Our retention ___ is 90 days. (مدة)', 'Complete with one word: Our retention ___ is 90 days. (how long)'), ['period', 'time'], B('retention period مدة الاحتفاظ بالبيانات قبل حذفها.', 'The retention period is how long you keep the data.')),
    T(B('من الأسبوع 43. أكمل بكلمة واحدة: Take a copy in ___ the disk fails.', 'From week 43. Complete with one word: Take a copy in ___ the disk fails.'), ['case'], B('in case: احتياطاً، أي قبل أن يفشل القرص.', 'in case = to be safe, before the disk fails.')),
    O(B('رتّب جواباً عن الدقة:', 'Put an answer about accuracy in order:'), ['We tested it with 200 real questions.', '183 answers were right, and 6 were wrong.', 'All six were about old prices.', 'We run the same test every month.'], B('على ماذا، ثم النتيجة، ثم أين يخطئ، ثم متى نعيد.', 'What you tested, the result, where it fails, and when.')),
    O(B('رتّب بلاغاً عن حادث:', 'Put a report of an incident in order:'), ['At 02:14, someone used an old account.', 'We closed it at 08:30.', "We don't know yet if data was copied.", 'The next update is at 14:00.'], B('ما حدث، ثم ما فعلناه، ثم ما نجهله، ثم الموعد.', 'What happened, what you did, what is not known, the time.')),
    O(B('رتّب شرح مصطلح لمدير:', 'Put the explanation of a term for a manager in order:'), ['You’ll hear the word «backup».', 'In plain terms, it’s a copy of your orders.', 'It’s like a spare key.', 'For you, it means that one mistake doesn’t cost a year of work.'], B('المصطلح، ثم معناه، ثم تشبيه، ثم أثره عليه.', 'The term, its meaning, an analogy, and what it means.'))
  ]
};
