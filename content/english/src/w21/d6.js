const { B, Q, T, O } = require('../lib');
const SOL = `**1. My CV in three lines (the full page is a separate file)**
Junior Automation Developer. I build workflows for small shops.
- Built a workflow that sends new orders to the store. Errors fell from 60 to 20 a month (practice data).
- Wrote a guide of two pages, so the owner can use it alone.

**2. Message to a recruiter**
Hi Omar, I saw the Junior Automation Developer role on your site. I've built ten n8n workflows, and one has a two-minute demo: example.com/demo. Could we have a short call this week?

**3. Tell me about yourself**
I build automations for small shops. I started when I automated my own reports, and since then, I've built ten workflows. Now I'm looking for a team where I can learn from other developers.

**4. One STAR story of the five**
- S: Last month, my practice shop was losing orders at night.
- T: I had to find out why.
- A: First, I checked the logs. The email field was empty in some orders. Then I added a check, and I flagged those orders.
- R: In the end, no order was lost in 100 tests. I learned to test the empty case first.

**5. A weakness**
I used to skip tests. Now I write the test list before the code.

**6. Technical round, my sentences**
- So, if I understand correctly, I get a list and I return one number. Can the list be empty?
- The simplest way is to check every pair. That would be slow, because it has two loops.
- I'm stuck on one case. Could you give me a hint?
- If I had more time, I would add more tests.

**7. My questions**
- What does a normal day look like in this role?
- How do you review code?
- What are the next steps?

**8. Thank-you email**
Hi Lina, thank you for your time today. I enjoyed hearing about how your team tests its code. After our talk, I'm even more interested in the role. I look forward to hearing from you. Best regards, Sara

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجمع حقيبة المقابلة كاملة، وتجري مقابلة تجريبية واحدة على الأقل، ثم تؤدي الاختبار. يُفتح الأسبوع 22 عندما تحصل على 70% أو أكثر.', 'Put your full interview kit together, do at least one practice interview, and then take the test. Week 22 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: اقرأ سيرتك بصوت عالٍ. هل يبدأ كل سطر بفعل، وهل كل رقم حقيقي؟', 'Day 1: read your CV aloud. Does every line start with a verb, and is every number real?'),
    B('اليوم 2: اكتب من الذاكرة مراحل التوظيف، وثلاث علامات لعرض مزيف.', 'Day 2: write the steps of hiring from memory, and three signs of a fake job.'),
    B('اليوم 3: احكِ قصة STAR واحدة في أقل من دقيقتين، بلا نظر.', 'Day 3: tell one STAR story in under two minutes, without looking.'),
    B('اليوم 4: قل خمس جمل للجولة التقنية: سؤال، وخطة، وتوقف، واختبار، وختام.', 'Day 4: say five sentences for the technical round: a question, a plan, being stuck, a test and an end.'),
    B('اليوم 5: ثلاثة أسئلة تسألها أنت، وجملة look forward to.', 'Day 5: three questions that you ask, and the sentence with look forward to.'),
    B('من الأسبوع 20: صف مشروعك لشخص غير تقني بـ I help … so that …', 'From week 20: describe your project to a non-technical person with I help … so that …')
  ],
  project: B('**حقيبة المقابلة** في ملف واحد اسمه `interview-kit.md`:\n1. سيرتك في صفحة واحدة، ورسالة إلى مسؤول توظيف.\n2. تعريف بنفسك في 60 ثانية: مكتوب، ثم مسجّل.\n3. خمس قصص STAR، سطر لكل جزء: مشكلة تقنية، وخطأ، وعمل مع آخرين، وموعد ضيق، وشيء تعلمته وحدك.\n4. نقطة قوة مع مثال، ونقطة ضعف مع ما تفعله الآن.\n5. جمل الجولة التقنية: قبل الكود، وأثناءه، وعند التوقف، وفي الختام.\n6. خمسة أسئلة تسألها أنت.\n7. رسالة شكر جاهزة، فيها مكان فارغ لشيء من الحديث.\n\nثم **مقابلة تجريبية** من 30 دقيقة مع صديق أو ذكاء اصطناعي، مسجّلة. اكتب بعدها ثلاثة أشياء جيدة، وشيئاً واحداً تصلحه، ثم أعد ذلك الجزء وحده.\n\nلا تضع رقم هويتك ولا عنوانك الكامل في الملف، ولا تنسخ حقيبتك كلها إلى خدمة عامة.', '**Your interview kit**, in one file called `interview-kit.md`:\n1. Your CV on one page, and a message to a recruiter.\n2. An introduction of 60 seconds: written, and then recorded.\n3. Five STAR stories, with a line for each part: a technical problem, a mistake, work with other people, a short deadline, and something that you learned alone.\n4. A strength with an example, and a weakness with what you do now.\n5. Sentences for the technical round: before the code, during it, when you are stuck, and at the end.\n6. Five questions that you ask.\n7. A thank-you email, ready, with an empty place for something from the talk.\n\nThen do a **practice interview** of 30 minutes with a friend or an AI, and record it. Write three good things and one thing to work on, and then do only that part again.\n\nDo not put your ID number or your full address in the file, and do not copy your whole kit into a public service.'),
  doneIf: [
    B('السيرة في صفحة واحدة، وتستطيع أن تشرح كل سطر فيها دقيقتين.', 'The CV is on one page, and you can talk about every line for two minutes.'),
    B('التعريف بنفسك أقل من 75 ثانية في التسجيل.', 'Your introduction is under 75 seconds in the recording.'),
    B('خمس قصص STAR حقيقية، وفي كل منها I ونتيجة.', 'You have five true STAR stories, each with I and a result.'),
    B('لا رقم ولا خبرة غير حقيقية في الحقيبة كلها.', 'There is no invented number or experience in the whole kit.'),
    B('أجريت مقابلة تجريبية من 30 دقيقة، وأعدت أضعف جزء.', 'You did a practice interview of 30 minutes, and did the weakest part again.'),
    B('الأسئلة الخمسة لا يجيب عنها موقع شركة عادي.', 'A normal company site does not answer your five questions.')
  ],
  solution: B(SOL + '**لاحظ**\nهذا مثال متخيَّل. كل رقم فيه مكتوب معه أنه من التدريب، وهذا مقبول تماماً لمن يبدأ. لا تنسخ القصة: من يسألك سؤالاً ثانياً عنها سيعرف.', SOL + '**Notice**\nThis is an imagined example. It says that its numbers come from practice, and that is completely fine for somebody who is starting. Do not copy the story: a second question about it will show that it is not yours.'),
  pitfalls: [
    B('حفظ الإجابات كلمة كلمة. سؤال مختلف قليلاً يوقفك. احفظ النقاط لا الجمل.', 'You learn answers word for word, and a slightly different question stops you. Learn the points, and not the sentences.'),
    B('تكبير الخبرة. الصدق مع مشروع صغير أقوى من كذبة كبيرة تُكشف.', 'You make your experience bigger. An honest small project is stronger than a big lie that people find out.'),
    B('الصمت في الجولة التقنية. قل Let me think for a moment ثم فكّر.', 'You are silent in the technical round. Say Let me think for a moment, and then think.'),
    B('التوقف بعد أول رفض. اطلب رأيهم، وأصلح شيئاً واحداً، وتقدّم من جديد.', 'You stop after the first no. Ask for feedback, work on one thing, and apply again.')
  ],
  test: [
    Q(B('أفضل سطر في السيرة:', 'The best line in a CV is:'), ['Built a form that saves two hours a week.', 'I was responsible for some forms and other things.', 'Forms.', 'I am a very hard worker who loves forms.'], B('يبدأ بفعل، ويقول ماذا بنيت، وما النتيجة بالأرقام.', 'It starts with a verb, and gives the work and the result.')),
    Q(B('الوظيفة الخالية في شركة هي:', 'A job that is open in a company is:'), ['a vacancy', 'a candidate', 'a degree', 'a cover letter'], B('vacancy مكان خالٍ، و candidate هو من يتقدم له.', 'A vacancy is an open place. A candidate applies for it.')),
    Q(B('I would like to ___ the Junior Tester role.', 'I would like to ___ the Junior Tester role.'), ['apply for', 'apply on', 'apply', 'apply at'], B('نقول apply for مع الوظيفة، و apply to مع الشركة.', 'We apply for a job, and we apply to a company.')),
    Q(B('الرسالة القصيرة التي ترافق السيرة:', 'The short letter that goes with a CV is:'), ['a cover letter', 'a reference number', 'an offer letter', 'a job title'], B('تشرح لماذا هذه الوظيفة، ولماذا أنت مناسب لها.', 'It says why this job, and why you fit it.')),
    Q(B('Could you tell me what ___ ?', 'Could you tell me what ___ ?'), ['the next steps are', 'are the next steps', 'the next steps', 'next steps are the'], B('سؤال داخل سؤال، فالفاعل يسبق الفعل كالجملة العادية.', 'It is a question inside a question, so the subject comes first.')),
    Q(B('ثلاثة أشهر من التدريب في شركة:', 'Three months of training in a company:'), ['an internship', 'a permanent job', 'an aptitude test', 'a rejection'], B('والشخص نفسه يسمى intern، وقد يحصل على وظيفة بعدها.', 'The person is an intern, and may get a job after it.')),
    Q(B('وظيفة بلا تاريخ نهاية:', 'A job with no end date is:'), ['permanent', 'freelance', 'part-time', 'entry-level'], B('permanent دائمة، أما contract فلها مدة محددة.', 'permanent has no end. A contract is for a fixed time.')),
    Q(B("I'm afraid I can't ___ it on Tuesday.", "I'm afraid I can't ___ it on Tuesday."), ['make', 'do', 'come', 'have'], B('التعبير الثابت make it معناه: أستطيع الحضور.', 'The fixed phrase make it means to be able to come.')),
    Q(B('أهم شيء في تأكيد موعد بين بلدين:', 'For a call between two countries, the line that confirms the time must have:'), ['the time zone', 'your full CV', 'your salary', 'the weather'], B('الساعة 3 في الرياض ليست الساعة 3 في لندن.', 'Three o’clock in Riyadh is not three o’clock in London.')),
    Q(B('عرض بلا مقابلة، ويطلبون صورة هويتك الآن:', 'A job with no interview, and they want a photo of your ID now. You:'), ['stop, and check on the official site', 'send it quickly before the job goes', 'send the ID of a friend', 'pay the fee first'], B('علامتا خطر معاً؛ والوثائق بعد عرض مكتوب مؤكد.', 'These are two danger signs. Documents come after a written offer that you checked.')),
    Q(B('في STAR، الجملة First, I checked the logs هي:', 'In STAR, First, I checked the logs is:'), ['Action', 'Situation', 'Task', 'Result'], B('هذا شيء فعلته أنت، وهو الجزء الأطول من القصة.', 'It is something that you did: the longest part of the story.')),
    Q(B('Errors fell from ten a week to one. هذه:', 'Errors fell from ten a week to one. This is:'), ['Result', 'Task', 'Situation', 'Action'], B('ما حدث في الآخر، والأفضل أن يكون معه رقم حقيقي.', 'It is what happened in the end, and it has a number.')),
    Q(B('They ___ orders when I joined.', 'They ___ orders when I joined.'), ['were losing', 'have lost', 'are losing', 'lose'], B('كان يحدث باستمرار في الخلفية عندما انضممت أنا.', 'It was going on in the background when I joined.')),
    Q(B('The log showed that somebody ___ the password the night before.', 'The log showed that somebody ___ the password the night before.'), ['had changed', 'has changed', 'changes', 'was change'], B('التغيير سبق حدثاً آخر في الماضي، فنستعمل had هنا.', 'It happened before another past action, so we use had.')),
    Q(B("I'm good at ___ problems into small steps.", "I'm good at ___ problems into small steps."), ['breaking', 'break', 'broke', 'to break'], B('بعد حرف الجر at يأتي الفعل بـ ing دائماً.', 'After the preposition at, the verb takes ing.')),
    Q(B('I ___ to skip tests, but now I write them first.', 'I ___ to skip tests, but now I write them first.'), ['used', 'use', 'am used', 'was use'], B('used to لعادة قديمة انتهت، وبعدها الفعل الأصلي.', 'used to is for an old habit that is over, with the base verb.')),
    Q(B('سؤال: What is your weakness? أسوأ جواب:', 'What is your weakness? The worst answer is:'), ['I have no weakness.', 'I used to skip tests. Now I write a list.', 'My spoken English is slow, so I practise every day.', 'I sometimes ask for help too late. Now I set a limit of one hour.'], B('لا أحد بلا ضعف، وهذا الجواب يقول إنك لا ترى نفسك.', 'Everybody has one. This answer says that you do not see yourself.')),
    Q(B('I ___ the project after my colleague left. (توليته)', 'I ___ the project after my colleague left. (I started to do it)'), ['took over', 'took off', 'took out', 'took after'], B('take over: أن تكمل عملاً كان مع شخص آخر.', 'take over is to go on with work that another person had.')),
    Q(B('أفضل أول جملة بعد سماع سؤال الكود:', 'The best first sentence after a coding question:'), ['So, if I understand correctly, I return one number.', 'Easy! I will finish in a minute.', 'I type for i equals zero.', 'My English is bad, sorry.'], B('تعيد المشكلة بكلماتك، فيصححونك قبل أن تبدأ.', 'You say the problem in your own words, and they can correct you early.')),
    Q(B('What ___ if the list is empty?', 'What ___ if the list is empty?'), ['should I return', 'I should return', 'should I to return', 'I return should'], B('هذا سؤال مباشر، فيأتي الفعل المساعد should قبل I.', 'It is a direct question, so should comes before I.')),
    Q(B('هذا البحث يحتاج قائمة مرتبة، ويقطعها نصفين كل مرة:', 'This search needs a sorted list, and cuts it in half each time:'), ['binary search', 'brute force', 'a sorting algorithm', 'an aptitude test'], B('ولهذا سرعته O of log n، وهي ممتازة مع البيانات الكبيرة.', 'That is why its speed is O of log n, which is very good.')),
    Q(B('أن تجرّب كل احتمال هو:', 'To try every possible answer is:'), ['brute force', 'binary search', 'a hint', 'a target'], B('بطيء مع البيانات الكبيرة، لكنه بداية جيدة للشرح.', 'It is slow for big data, but it is a good place to start.')),
    Q(B('That ___ slow for a big list. (حل لم تكتبه بعد)', 'That ___ slow for a big list. (an answer that you have not written yet)'), ['would be', 'was being', 'would is', 'has been'], B('نتخيل حلاً ونحكم عليه، فنستعمل would be.', 'We imagine the answer and judge it, so we use would be.')),
    Q(B('If I ___ more time, I would add tests.', 'If I ___ more time, I would add tests.'), ['had', 'would have', 'will have', 'having'], B('بعد If نستعمل الماضي في الشكل، ولا نستعمل would.', 'After If we use a past form, and not would.')),
    Q(B('تحتاج دقيقة هدوء في الجولة التقنية:', 'You need a quiet minute in the technical round. You say:'), ['Let me think about this for a moment.', 'Be quiet, please.', '(nothing)', 'I give up.'], B('جملة واحدة تجعل الصمت بعدها طبيعياً ومفهوماً.', 'One sentence makes the silence after it normal.')),
    Q(B('الصورة توقفت في مكالمة الفيديو. تقول:', 'The picture stops in the video call. You say:'), ['Sorry, you froze for a second. Could you repeat the last part?', 'You are broken.', 'What?', 'Your internet is very bad.'], B('تصف ما حدث، ثم تطلب بأدب أن يعيد آخر جزء فقط.', 'You say what happened, and politely ask for the last part only.')),
    Q(B('What is the team like? تسأل عن:', 'What is the team like? This asks:'), [B('وصف الفريق', 'for a description of the team'), B('ما يحبه الفريق من طعام', 'what food the team enjoys'), B('هل أحبوك', 'if they liked you'), B('من يشبه الفريق', 'who looks like the team')], B('السؤال What … like? يطلب وصفاً، ولا يسأل عما يحبونه.', 'What … like? asks for a description, and not about enjoying.')),
    Q(B('I look forward to ___ the team.', 'I look forward to ___ the team.'), ['meeting', 'meet', 'met', 'be meeting'], B('كلمة to هنا حرف جر، وبعد حرف الجر يأتي الفعل بـ ing.', 'Here to is a preposition, and ing comes after it.')),
    Q(B('من الأسبوع 20: من أفضل شرح لغير التقنيين:', 'From week 20: the best explanation for non-technical people:'), ['I help shops to handle orders, so that nobody works at night.', 'I use webhooks with JSON and a queue.', 'It is an API.', 'It is hard to explain to you.'], B('من تساعد، وفي ماذا، وما النتيجة التي يفهمها.', 'It says who, what, and a result that they understand.')),
    Q(B('من الأسبوع 20: 12 rows ___ removed.', 'From week 20: 12 rows ___ removed.'), ['were', 'was', 'did', 'has'], B('الاسم جمع، والجملة مبنية للمجهول في الماضي.', 'The noun is plural, and the sentence is passive in the past.')),
    Q(B('من الأسبوع 19: السعر كان 20 فصار 25. It rose ___ 25.', 'From week 19: the price was 20, and now it is 25. It rose ___ 25.'), ['to', 'by', 'at', 'on'], B('الرقم 25 هو القيمة الجديدة، لا مقدار الزيادة.', '25 is the new number, and not the size of the change.')),
    Q(B('من الأسبوع 17: ___ I was nervous, I spoke clearly.', 'From week 17: ___ I was nervous, I spoke clearly.'), ['Although', 'However', 'But', 'Because of'], B('فكرتان متعارضتان في جملة واحدة، فنبدأ بـ although.', 'Two opposite ideas in one sentence, so we use although.')),
    T(B('أكمل بكلمة واحدة: I was responsible ___ the reports.', 'Complete with one word: I was responsible ___ the reports.'), ['for'], B('نقول responsible for، ثم نذكر الشيء الذي نهتم به.', 'It is responsible for, and then the thing that you look after.')),
    T(B('أكمل بكلمة واحدة: Just to ___ : Sunday at 2, Dubai time.', 'Complete with one word: Just to ___ : Sunday at 2, Dubai time.'), ['confirm'], B('سطر واحد يعيد الموعد كاملاً، فلا يخطئ فيه أحد.', 'One line repeats the time, so that nobody gets it wrong.')),
    T(B('اكتب الماضي من find:', 'Write the past of find:'), ['found'], B('فعل شاذ نحتاجه في كل قصة: find ثم found.', 'It is irregular, and every story needs it: find, found.')),
    T(B('أكمل بكلمة واحدة: I check ___ the user is in the list. (هل)', 'Complete with one word: I check ___ the user is in the list. (yes or no?)'), ['whether', 'if'], B('كلتا الكلمتين صحيحة هنا، وبعدهما ترتيب عادي.', 'Both words are right here, with the normal order after them.')),
    T(B('أكمل بكلمة واحدة: Let me ___ through the code with an example.', 'Complete with one word: Let me ___ through the code with an example.'), ['walk', 'go', 'run'], B('العبارة walk through تعني أن تشرح الكود خطوة بعد خطوة.', 'walk through is to explain the code step by step.')),
    T(B('أكمل بكلمة واحدة: Could you share any ___ for next time? (رأيهم في مقابلتك)', 'Complete with one word: Could you share any ___ for next time? (what they thought of your interview)'), ['feedback', 'advice', 'tips'], B('طلب مهذب بعد الرفض، وقد يعطيك شيئاً تصلحه.', 'It is a polite question after a no, and it may help you.')),
    T(B('من الأسبوع 20. أكمل بكلمة واحدة: It turns ___ that the date was wrong.', 'From week 20. Complete with one word: It turns ___ that the date was wrong.'), ['out'], B('It turns out that: بحثنا، ثم عرفنا السبب.', 'It turns out that: we looked, and then we knew.')),
    O(B('رتّب مراحل التوظيف:', 'Put the steps of hiring in order:'), ['application', 'HR screen', 'technical round', 'offer'], B('تطلب، ثم مكالمة قصيرة، ثم التقنية، ثم العرض.', 'You apply, then a short call, the technical part, and the offer.')),
    O(B('رتّب قصة STAR:', 'Put the STAR story in order:'), ['Last month, the site was slow.', 'I had to find the reason.', 'I tested each query and changed one.', 'Now the page opens in one second.'], B('الموقف، ثم المهمة، ثم العمل، ثم النتيجة.', 'The situation, the task, the action, and the result.')),
    O(B('رتّب رسالة الشكر:', 'Put the thank-you email in order:'), ['Hi Lina,', 'Thank you for your time today.', 'I enjoyed hearing about your tests.', 'I look forward to hearing from you.', 'Best regards, Sara'], B('تحية، ثم شكر، ثم شيء محدد، ثم ختام واسم.', 'A greeting, thanks, one exact thing, an end, and your name.'))
  ]
};
