const { B, Q, T, O } = require('../lib');
const SOL = `**1. Commits**
\`Add a filter for unpaid orders\`
\`Fix the total when a discount is zero\`
\`Update the usage steps in the README\`

**2. Pull request**
**Title:** Add a filter for unpaid orders
**What:** The orders page now has a filter that shows only unpaid orders.
**Why:** Users had to look through the full list every morning.
**How to test:** Open Orders, choose Unpaid, and check that the paid orders are hidden.
**Not included:** The export button still exports every order.

**3. README**
Orders is a small web app that shows the orders of one shop.
1. Install Node.js 24 or later.
2. Run \`npm install\`.
3. Run \`npm start\`. You should see "Listening on port 3000".

**4. Bug report**
**Title:** The total is wrong when the discount is zero
**Steps:** 1. Open an order. 2. Type 0 in the Discount field. 3. Click Save.
**Expected:** The total should stay the same.
**Actual:** The total becomes zero.
**Environment:** Windows 11, Firefox 146, app version 1.3.0
**Impact:** It affects every order with no discount.

**5. Email to the client**
**Subject:** Update: the unpaid orders filter is ready

Hi Noor,

I'm writing to tell you that the unpaid orders filter is live. You can now see only the orders that are not paid.

I apologize for the delay. We found a bug in the totals on Tuesday, and we wanted to fix it first. From now on, I'll send you a short update every Monday.

Could you try the filter and let me know by Thursday if anything is missing?

Best regards,
Karim

**6. Voicemail**
Hi, this is Karim from the web team. I'm calling about the new filter. Could you call me back before three? My number is 555 0142. Again, that's 555 0142.

`;
module.exports = {
  title: B('مراجعة الشهر الثالث والاختبار', 'Month 3 review and test'),
  goal: B('تكتب كل ما يكتبه مطور في أسبوع عمل حقيقي، من أول commit إلى إيميل العميل، ثم تؤدي الاختبار. يُفتح الأسبوع 13 عندما تحصل على 70% أو أكثر.', 'Write everything that a developer writes in a real work week, from the first commit to the email to the client. Then take the test. Week 13 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: خمسة سطور موضوع لخمسة إيميلات أرسلتها فعلاً، ثم تحية وخاتمة لكل واحد.', 'Day 1: five subject lines for five emails that you really sent, with a greeting and a closing for each.'),
    B('اليوم 2: تذكير من ثلاثة أسطر، وثلاث جمل بـ look forward to + ing.', 'Day 2: a reminder in three lines, and three sentences with look forward to + ing.'),
    B("اليوم 3: طلب بخمس درجات، ورفض بـ I'm afraid مع حل، واعتذار من أربعة أسطر.", "Day 3: one request at five levels, a no with I'm afraid and another way, and an apology in four lines."),
    B("اليوم 4: أول رسالة من ذاكرتك، وثلاث جمل بـ I'd like you to.", "Day 4: a first message from memory, and three sentences with I'd like you to."),
    B('اليوم 5: سجّل رسالة صوتية، وقل خمس جمل للصوت السيئ من دون أن تنظر.', 'Day 5: record a voicemail, and say five sentences for bad sound without looking.'),
    B('الأسابيع 9 إلى 11: افتح مشاريعها الثلاثة، وأصلح في كل ملف ثلاث جمل تعرف الآن أنها أضعف مما يجب.', 'Weeks 9 to 11: open the three projects, and correct three sentences in each file that you can now write better.')
  ],
  project: B('مشروع الشهر: **أسبوع عمل مكتوب**. اختر تغييراً صغيراً في مشروع لك، أو تخيّل واحداً، واكتب عنه ملفاً `week-12-work-week.md` فيه:\n\n1. **ثلاث رسائل commit** بفعل أمر (الأسبوع 9).\n2. **Pull Request**: ماذا، ولماذا، وكيف نختبر، وما لم يدخل (الأسبوع 9).\n3. **README** قصير: جملة تعريف وخطوات تشغيل تعمل (الأسبوع 10).\n4. **تقرير خطأ** كامل عن مشكلة واحدة (الأسبوع 11).\n5. **إيميل لعميل**: يعلن التغيير بلغة العميل، ويعتذر عن تأخير صغير، ويطلب شيئاً واحداً بموعد (الأسبوع 12).\n6. **رسالة صوتية** عن الموضوع نفسه: اكتبها ثم سجّلها في أقل من 30 ثانية.\n\nالأجزاء الستة عن **التغيير نفسه**، فلا يجوز أن يناقض أحدها الآخر.\n\nثم أعطِ الإيميل وحده لشخص غير تقني واسأله: ماذا تغيّر؟ وماذا يُطلب منك؟', 'The month project: **a work week in writing**. Choose a small change in a project of yours, or imagine one. Write a file, `week-12-work-week.md`, with:\n\n1. **Three commit messages** with a command verb (week 9).\n2. **A pull request**: what, why, how to test, and what is not included (week 9).\n3. **A short README**: one sentence that says what it is, and steps that work (week 10).\n4. **A full bug report** about one problem (week 11).\n5. **An email to a client**: it announces the change in the words of the client, says sorry for a small delay, and asks for one thing with a day (week 12).\n6. **A voicemail** about the same topic: write it, and then record it in under 30 seconds.\n\nAll six parts are about **the same change**, so no part can say something different from another.\n\nThen give only the email to a person who is not technical. Ask: what changed? What should you do?'),
  doneIf: [
    B('شخص غير تقني قرأ الإيميل وقال لك ماذا تغيّر وما المطلوب منه.', 'A person who is not technical read the email and told you what changed and what to do.'),
    B('سطر الموضوع يُفهم من دون فتح الرسالة.', 'The subject line is clear, and nobody needs to open the email to understand it.'),
    B('في الاعتذار: الخطأ، وما حدث، والإصلاح، والمنع، وليس فيه if you felt.', 'The apology has the mistake, what happened, the fix and how to prevent it, and no if you felt.'),
    B('في الإيميل طلب واحد فقط، ومعه by ويوم.', 'The email has only one request, with by and a day.'),
    B('الأجزاء الستة تتفق: الأسماء والأرقام والإصدار نفسها في كل مكان.', 'The six parts agree: the names, the numbers and the version are the same everywhere.'),
    B('استمعت إلى تسجيلك وكتبت الرقم منه من أول مرة.', 'You listened to your recording and wrote the number down on the first try.')
  ],
  solution: B(SOL + '**لاحظ**\nالعميل لا يقرأ في الإيميل كلمة commit ولا pull request. الخبر نفسه، لكن لكل قارئ كلماته.', SOL + '**Notice**\nThe client does not see the words commit or pull request in the email. The news is the same, but each reader gets different words.'),
  pitfalls: [
    B('إيميل فيه أربعة طلبات. سيُجاب عن الأول، وتُنسى الثلاثة. طلب واحد، أو قائمة مرقمة.', 'An email with four requests. You will get an answer to the first one. Write one request, or a list with numbers.'),
    B('اعتذار يبدأ بالأعذار. ابدأ بالخطأ نفسه، ثم اشرح في سطر واحد.', 'An apology that starts with excuses. Start with the mistake, and then explain it in one line.'),
    B('ترجمة حرفية من العربية: تحيات طويلة وسؤال عن الصحة قبل الموضوع. سطر لطيف واحد يكفي.', 'A long friendly start before the topic, as in many Arabic emails. One warm line is enough in English.'),
    B('إرسال الإيميل فور كتابته وأنت غاضب. احفظه مسودة، واقرأه بعد ساعة.', 'You are angry, and you send the email at once. Save it as a draft, and read it again after an hour.')
  ],
  test: [
    Q(B('أيّ سطر موضوع أوضح؟', 'Which subject line is the clearest?'), ['Reminder: send the logo by Tuesday', 'Logo stuff and some other small things', 'Hello again', 'Please read'], B('نوع الرسالة، والمطلوب، والموعد في سطر قصير.', 'It gives the kind of email, the request and the day in one short line.')),
    Q(B("I'm writing ___ confirm our meeting.", "I'm writing ___ confirm our meeting."), ['to', 'about', 'for', 'at'], B('بعدها فعل (confirm)، والغرض قبل الفعل بـ to.', 'A verb comes next, and we show the purpose with to.')),
    Q(B('اسمها Mona Adel، ولا تعرفها. التحية:', 'Her name is Mona Adel, and you do not know her. The greeting is:'), ['Dear Ms Adel,', 'Dear Ms Mona,', 'Hey you,', 'Dear Mona Ms Adel the manager,'], B('بعد Ms اسم العائلة، والفاصلة في آخر التحية.', 'Ms goes with the family name, and a comma ends the greeting.')),
    Q(B('من يرى العناوين في Bcc؟', 'Who can see the addresses in Bcc?'), [B('المرسل فقط', 'only the sender'), B('كل من وصلته الرسالة أو أُعيدت إليه', 'everybody who gets the email or a copy of it'), B('من هم في Cc', 'the people in Cc'), B('لا أحد، ولا المرسل', 'nobody, and not the sender')], B('نسخة مخفية: بقية المستلمين لا يرون هذه العناوين.', 'It is a hidden copy: the other recipients do not see these addresses.')),
    Q(B('I look forward to ___ your feedback.', 'I look forward to ___ your feedback.'), ['getting', 'get', 'got', 'be getting'], B('to هنا حرف جر، فيأتي بعدها الفعل بـ ing.', 'Here to is a preposition, so the verb takes ing.')),
    Q(B('Thanks for ___ this so fast.', 'Thanks for ___ this so fast.'), ['fixing', 'fix', 'to fix', 'fixed'], B('بعد for يأتي اسم، أو فعل بـ ing كما هنا.', 'After for we use a noun, or a verb with ing as here.')),
    Q(B("I'll let you know ___ Sunday. (الأحد آخر موعد)", "I'll let you know ___ Sunday. (Sunday is the last day)"), ['by', 'until', 'since', 'during'], B('by للموعد الأخير، و until لشيء مستمر حتى الموعد.', 'by is for the last possible day. until is for something that goes on.')),
    Q(B('لم يرد العميل منذ أسبوع. تكتب:', 'The client has not replied for a week. You write:'), ['I wanted to check if you saw my last email.', 'You never answer my emails, and this is a big problem for us.', 'Hello???', 'I will wait for you for ever.'], B('تسأل بهدوء وتترك له عذراً، من دون أي لوم.', 'It asks in a calm way and does not blame the reader.')),
    Q(B('خمسة عشر شخصاً في الرسالة، وجوابك يهمهم جميعاً:', '15 people are in the email, and all of them need your answer:'), ['Reply all', 'Reply', 'Forward', 'Bcc'], B('الجواب يفيد الجميع، فأرسله إلى الجميع مرة واحدة.', 'Everybody needs the answer, so send it to all of them once.')),
    Q(B('قبل أن تعيد إرسال سلسلة طويلة لشخص جديد:', 'Before you forward a long thread to a new person:'), [B('أقرأها كلها وأحذف ما لا يخصه', 'I read all of it and take out what is not for them'), B('أرسلها كما هي في الحال، فهو سيختار المهم منها بنفسه', 'I send it as it is, because they can choose the important parts'), B('أغيّر كلام الآخرين', 'I change what other people wrote'), B('أكتب FYI فقط', 'I write only FYI')], B('قد يكون في أسفلها سعر أو بيانات لا يجوز أن يراها.', 'A price or private data may be at the bottom of the thread.')),
    Q(B('Would you mind ___ me a copy?', 'Would you mind ___ me a copy?'), ['sending', 'to send', 'send', 'sent'], B('بعد mind يأتي الفعل بـ ing في هذا الطلب المهذب.', 'In this polite request the verb after mind takes ing.')),
    Q(B('Could you tell me where ___?', 'Could you tell me where ___?'), ['the config file is', 'is the config file', 'does the config file', 'the config file does is'], B('السؤال داخل جملة، فيعود الترتيب: فاعل ثم فعل.', 'The question is inside a sentence, so the subject comes before the verb.')),
    Q(B('Do you know ___ the server is up?', 'Do you know ___ the server is up?'), ['if', 'that is', 'does', 'what'], B('السؤال جوابه نعم أو لا، فنصل بين الجزأين بـ if.', 'The answer is yes or no, so if joins the two parts.')),
    Q(B("I'm afraid we can't come. المعنى:", "I'm afraid we can't come. It means:"), [B('للأسف لن نستطيع الحضور', 'we are sorry, but we will not come'), B('نحن خائفون من الحضور إلى هذا المكان', 'we feel fear about coming to this place'), B('سنأتي متأخرين', 'we will be late'), B('ربما نأتي', 'maybe we will come')], B('عبارة تخفف الخبر السيئ، والجواب هنا لا واضحة.', 'The phrase makes bad news softer, and the answer is a clear no.')),
    Q(B('أفضل طريقة لتقول إن الفكرة قد تسبب مشكلة:', 'The best way to say that an idea may cause a problem:'), ['I see your point, but it may slow down the page.', "You're wrong, and I will tell you why in this long email.", 'Bad idea.', 'No way!'], B('تحترم الشخص وفكرته، وتعطي سبباً يمكن فحصه.', 'It respects the person and gives a reason that we can check.')),
    Q(B('I suggest ___ until the test ends.', 'I suggest ___ until the test ends.'), ['waiting', 'to wait', 'you to wait', 'waited'], B('suggest بعدها ing، ولا يأتي بعدها شخص مع to.', 'suggest takes ing. It does not take a person with to.')),
    Q(B('أيّ اعتذار مهني؟', 'Which apology is professional?'), ['I apologize for sending the wrong file.', 'Sorry if you were confused by the file.', 'It was a very busy week, and everybody was tired, so this happened.', 'Oops!!!'], B('يسمّي الخطأ نفسه بوضوح، بلا لوم وبلا أعذار.', 'It names the mistake clearly, with no blame and no excuses.')),
    Q(B('الشكل الرسمي من: Can I get a copy?', 'The formal way to say: Can I get a copy?'), ['I would like to receive a copy.', 'Gimme a copy, please, when you can!', 'I want a copy now.', 'Copy?'], B('would like و receive أكثر رسمية من can و get.', 'would like and receive are more formal than can and get.')),
    Q(B("We'd like you ___ the new page.", "We'd like you ___ the new page."), ['to try', 'try', 'trying', 'that you try'], B('الترتيب: الشخص ثم to ثم الفعل: like you to try.', 'The person, then to, and then the verb: like you to try.')),
    Q(B('أيّ خبر يفهمه عميل غير تقني؟', 'Which news can a client understand if they are not technical?'), ['You can now pay by card.', 'We merged the payment branch into main yesterday.', 'The API gateway was refactored.', 'PR 214 is closed.'], B('تقول له ما يستطيع أن يفعله الآن، بكلماته هو.', 'It says what the client can do now, in everyday words.')),
    Q(B('إيميل مستعجل من "المدير" يطلب تحويل مال، والعنوان غريب:', 'An urgent email from "the manager" asks you to send money, and the address looks strange:'), [B('أتصل بالمدير على رقم أعرفه', 'I call the manager on a number that I know'), B('أحوّل المال بسرعة لأن الأمر من المدير نفسه', 'I send the money quickly, because the manager asked for it'), B('أرد وأطلب التأكيد في الإيميل نفسه', 'I reply and ask in the same email'), B('أعيد إرساله للفريق', 'I forward it to the team')], B('الرد يذهب إلى المحتال نفسه. التأكد يكون بطريق آخر تعرفه.', 'A reply goes to the same attacker. Check in another way that you know.')),
    Q(B('Hello, ___ Omar from the support team.', 'Hello, ___ Omar from the support team.'), ['this is', 'here I am', 'me is', 'he is'], B('على الهاتف نعرّف بأنفسنا بعبارة this is ثم الاسم.', 'On the phone we say this is, and then the name.')),
    Q(B("Hold on, I'll put you through. ماذا سيحدث؟", "Hold on, I'll put you through. What will happen?"), [B('سيحوّلك إلى شخص آخر', 'they will connect you to another person'), B('سيغلق الخط ولن تتحدث مع أحد اليوم', 'they will end the call, and you will not speak to anybody'), B('سيكتب رسالتك', 'they will write your message'), B('سيتصل بك غداً', 'they will phone you tomorrow')], B('put through تعني تحويل المكالمة، و hold on انتظر.', 'put through means to connect a call, and hold on means wait.')),
    Q(B('The line was bad, but I ___ understand the main point.', 'The line was bad, but I ___ understand the main point.'), ['was able to', 'can', 'will able to', 'could to'], B('مرة واحدة نجحت في الماضي، فنقول was able to.', 'It worked one time in the past, so we say was able to.')),
    Q(B('سمعت fifteen أو fifty ولست متأكداً:', 'You heard fifteen or fifty, and you are not sure:'), ['Do you mean one five or five zero?', 'OK, fifty, thank you very much, goodbye.', 'Speak better, please.', 'Fifteen fifty?'], B('تعطي الاحتمالين رقماً رقماً، فلا يبقى شك.', 'It gives both numbers digit by digit, so there is no doubt.')),
    Q(B('من الأسبوع 9: أيّ سطر commit أفضل؟', 'From week 9: which commit line is the best?'), ['Add a filter for unpaid orders', 'Added some filter things to the orders page.', 'filter', 'I am adding a filter'], B('فعل أمر، ثم ما أُضيف بالتحديد، وبلا نقطة.', 'It has a command verb, the exact thing, and no full stop.')),
    Q(B('من الأسبوع 9: قسم How to test في الـ PR يحتوي على:', 'From week 9: the How to test part of a PR has:'), [B('خطوات يجربها المراجع', 'steps that the reviewer can try'), B('أسماء كل من عمل على المشروع هذا العام', 'the names of everybody on the project this year'), B('رأيك في الكود', 'your opinion of the code'), B('تاريخ الشركة', 'the history of the company')], B('المراجع يفتح الصفحة، وينفذ الخطوات، ويرى النتيجة.', 'The reviewer opens the page, follows the steps and sees the result.')),
    Q(B('من الأسبوع 10: أول جملة في README تقول:', 'From week 10: the first sentence of a README says:'), [B('ما المشروع ولمن', 'what the project is and who it is for'), B('كم ساعة عملت عليه ومن ساعدك فيه', 'how many hours you worked on it and who helped you'), B('رقم الترخيص', 'the number of the license'), B('كل الأوامر', 'all the commands')], B('القارئ يقرر في ثوانٍ: هل هذا ما أبحث عنه؟', 'The reader decides in seconds: is this what I am looking for?')),
    Q(B('من الأسبوع 10: كيف تقول هذا بكلمات أقل: due to the fact that', 'From week 10: say this in fewer words: due to the fact that'), ['because', 'although', 'in order that', 'so that'], B('كلمة واحدة تقول المعنى نفسه، والقارئ يصل أسرع.', 'One word has the same meaning, and the reader gets there faster.')),
    Q(B('من الأسبوع 11: While I ___ the file, the app crashed.', 'From week 11: While I ___ the file, the app crashed.'), ['was uploading', 'uploaded had', 'have uploaded', 'am uploading'], B('الشيء المستمر في الماضي مع while: was + ing.', 'while goes with an action in progress in the past: was + ing.')),
    Q(B('من الأسبوع 11: Expected: ...', 'From week 11: Expected: ...'), ['The total should stay the same.', 'The total is wrong again today.', 'I expect a better app.', 'The total stayed wrong.'], B('المتوقع بـ should، وعن الشيء نفسه الذي في Actual.', 'We write the expected behavior with should, about the same thing as Actual.')),
    Q(B('من الأسبوع 11: The site was down because somebody ___ the config.', 'From week 11: The site was down because somebody ___ the config.'), ['had changed', 'has change', 'was changed', 'changes'], B('التغيير كان قبل العطل، فنعود خطوة إلى الخلف بـ had.', 'The change came before the problem, so we go one step back with had.')),
    T(B('أكمل بكلمة واحدة: Please find ___ the May invoice.', 'Complete with one word: Please find ___ the May invoice.'), ['attached'], B('عبارة ثابتة: الملف موجود مع هذه الرسالة.', 'This is a fixed phrase: the file is with this email.')),
    T(B('أكمل بكلمة واحدة: Just a quick ___ about the form.', 'Complete with one word: Just a quick ___ about the form.'), ['reminder'], B('reminder تذكير، وهي بداية آمنة لإيميل المتابعة.', 'A reminder helps a person remember, and it is a safe way to start.')),
    T(B('أكمل بكلمة واحدة: From now ___, we will check every file.', 'Complete with one word: From now ___, we will check every file.'), ['on'], B('from now on تعني من الآن فصاعداً، وتأتي في جملة المنع.', 'from now on means starting today, and we use it to prevent a mistake.')),
    T(B("أكمل بكلمة واحدة: Sorry, I didn't ___ that. Could you say it again?", "Complete with one word: Sorry, I didn't ___ that. Could you say it again?"), ['catch', 'hear', 'get'], B("didn't catch that تعني لم ألتقط ما قلته.", "didn't catch that means that I did not hear or understand it.")),
    T(B('أكمل بكلمة واحدة: Could you ask her to call me ___?', 'Complete with one word: Could you ask her to call me ___?'), ['back', 'later', 'today', 'tomorrow'], B('call back: تتصل بمن اتصل بها. والضمير في الوسط.', 'To call back is to phone a person who phoned you. me goes in the middle.')),
    T(B("أكمل بكلمة واحدة: I haven't been ___ to log in.", "Complete with one word: I haven't been ___ to log in."), ['able'], B('بعد have been لا تصلح can، فنستخدم able to.', 'can does not work after have been, so we use able to.')),
    T(B('من الأسبوع 11، أكمل بكلمة واحدة: The root ___ was a missing index.', 'From week 11, complete with one word: The root ___ was a missing index.'), ['cause'], B('root cause هو السبب الأصلي وراء المشكلة.', 'The root cause is the real reason behind a problem.')),
    O(B('رتّب الإيميل:', 'Put the email in order:'), ['Dear Noor,', "I'm writing to tell you that the filter is ready.", 'Could you try it by Thursday?', 'Best regards,', 'Karim'], B('تحية، ثم الخبر، ثم طلب واحد بموعد، ثم الخاتمة.', 'The greeting, the news, one request with a day, and then the closing.')),
    O(B('رتّب الاعتذار المهني:', 'Put the professional apology in order:'), ['We apologize for the delay.', 'The server was down for two hours.', 'Your report is attached now.', 'From now on, we will send it one day earlier.'], B('الاعتراف، ثم ما حدث، ثم الإصلاح، ثم المنع.', 'Admit it, say what happened, give the fix, and then prevent it.')),
    O(B('رتّب المكالمة:', 'Put the call in order:'), ['Hello, this is Lina from the design team.', 'Could I speak to Omar, please?', "I'm calling about the logo.", 'Just to confirm: you will send it today.', 'Thanks for your time. Goodbye.'], B('تعريف، ثم من تريد، ثم السبب، ثم التثبيت، ثم الوداع.', 'Who you are, who you want, the reason, the agreement, and then goodbye.'))
  ]
};
