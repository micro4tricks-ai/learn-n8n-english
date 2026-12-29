const { B, Q, T, O } = require('../lib');
const SOL = `**My team dictionary** (four of the forty rows; the sentences are invented)

| Expression | Plain meaning | My sentence | In a document | Safe for all readers? |
|---|---|---|---|---|
| roll out (roll it out) | give to more and more people | We rolled it out to one shop first. | release | no: write release |
| rule out (rule it out) | show that it is not the cause | We ruled out the network. | exclude | mostly yes |
| on the same page | we understand it the same way | Let me sum up, so that we're on the same page. | we agree | no |
| drop the ball | forget my job | I dropped the ball on the report. | fail to do | no: it is from sport |

**The same update, two times**

For my team, in the chat:
We kicked off on Monday, and Sara signed off on the design. We ran into a date problem, but it turns out it's only one shop. I'm ironing out the last bit, and we'll roll it out on Thursday. Omar, could you loop in billing?

For a reader in another country, in an email:
We started on Monday, and Sara approved the design. We found a problem with dates, and it affects only one shop. I'm fixing the last part now. We will release it on Thursday. Omar, could you include the billing team?

**Idioms that I do not use, and why**
1. boil the ocean: I always have to explain it.
2. no-brainer: the other person may find the decision hard.
3. move the needle: a number says it better.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تبني قاموس فريقك من أربعين تعبيراً، وتكتب التحديث نفسه مرتين: لفريقك، ولقارئ بعيد. يُفتح الأسبوع 42 عندما تحصل على 70% أو أكثر.', 'Build your team dictionary with forty expressions, and write the same update two times: for your team, and for a reader far away. Week 42 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل roll out وtear down وsign off on مع it.', 'Day 1: say roll out, tear down and sign off on with it.'),
    B('اليوم 2: احكِ بحثاً عن سبب بثلاثة أفعال.', 'Day 2: tell the story of a search with three verbs.'),
    B('اليوم 3: اسأل عن معنى تعبير لا تعرفه.', 'Day 3: ask about an idiom that you do not know.'),
    B('اليوم 4: صف أداة لغير التقني بلا كلمة تقنية واحدة.', 'Day 4: describe a tool to a person who is not technical, with no technical word.'),
    B('اليوم 5: سمِّ خمسة أماكن تترك فيها التعبير.', 'Day 5: name five places where you leave the idiom out.'),
    B('من الأسبوع 40: قل خبراً سيئاً في أول سطر.', 'From week 40: say bad news in the first line.')
  ],
  project: B('**مشروع الأسبوع: قاموس فريقي**. اكتب في `week-41/`:\n1. `dictionary.md`: جدول من 40 تعبيراً من هذا الأسبوع. الأعمدة: التعبير (ومعه it إن كان فعلاً)، والمعنى الواضح، وجملة **أنت كتبتها** عن عملك، وبديله في وثيقة، وهل يصلح لكل القراء.\n2. `two-versions.md`: تحديث واحد عن مشروع حقيقي، مرتين: لفريقك في الدردشة (4 تعابير على الأكثر)، ولقارئ من بلد آخر (بلا أيّ تعبير). المعلومات نفسها في الاثنتين.\n3. `not-for-me.md`: ثلاثة تعابير قررت ألا تستعملها، ولماذا.\n4. **صوت**: قل النسختين بصوت عالٍ وسجّلهما.\n\nلا تنسخ جملاً من القاموس. الجملة التي تكتبها أنت هي التي ستتذكرها.', '**Week project: my team dictionary**. Write in `week-41/`:\n1. `dictionary.md`: a table with 40 expressions from this week. The columns: the expression (with it, if it is a verb), the plain meaning, a sentence that **you wrote** about your work, what you write in a document, and if it is safe for all readers.\n2. `two-versions.md`: one update about a real project, two times: for your team in the chat (4 idioms at most), and for a reader in another country (with no idiom). The information is the same in both.\n3. `not-for-me.md`: three idioms that you decided not to use, and why.\n4. **Voice**: say both versions aloud, and record them.\n\nDo not copy sentences from a dictionary. You will remember the sentence that you wrote yourself.'),
  doneIf: [
    B('40 سطراً، وفي كل سطر جملة كتبتها أنت.', 'There are 40 rows, and each one has a sentence that you wrote.'),
    B('الضمير it في مكانه الصحيح مع كل فعل.', 'The pronoun it is in the right place with each verb.'),
    B('النسختان فيهما التواريخ والأسماء والأرقام نفسها.', 'Both versions have the same dates, names and numbers.'),
    B('النسخة الثانية يفهمها من يترجم كل كلمة وحدها.', 'A person who translates each word alone can understand the second version.'),
    B('لا أكثر من تعبير واحد في الجملة.', 'There is no more than one idiom in a sentence.'),
    B('ثلاثة أسباب حقيقية لما لن تستعمله.', 'There are three real reasons for the ones that you will not use.')
  ],
  solution: B(SOL + '**لاحظ**\nالنسخة الأولى فيها ستة أفعال مركبة وتعبير واحد، وهذا كثير قليلاً حتى للدردشة: جرّب أن تحذف اثنين. والثانية ليست أطول بكثير، ومع ذلك لا يحتاج قارئها إلى قاموس.', SOL + '**Notice**\nThe first version has six phrasal verbs and is a little full, even for a chat: try to take out two. The second one is not much longer, and its reader does not need a dictionary.'),
  pitfalls: [
    B('حفظ التعبير بلا جملة. ستنساه في يومين.', 'You learn the idiom with no sentence. You will forget it in two days.'),
    B('تغيير كلمة في تعبير ثابت: on the same paper.', 'You change a word in a fixed idiom: on the same paper.'),
    B('خمسة تعابير في رسالة واحدة كي تبدو طليقاً.', 'You put five idioms in one message to sound fluent.'),
    B('ترجمة تعبير عربي كلمة بكلمة.', 'You translate an idiom from your language word by word.')
  ],
  test: [
    Q(B('The update is ready. Let’s ___ .', 'The update is ready. Let’s ___ .'), ['roll it out', 'roll out it', 'it roll out', 'roll out of it'], B('roll out ينفصل، والضمير القصير في الوسط فقط.', 'roll out separates, and a short pronoun is in the middle.')),
    Q(B('We found an error. Could you ___ ?', 'We found an error. Could you ___ ?'), ['look into it', 'look it into', 'it look into', 'look in it to'], B('look into لا ينفصل، فالضمير يأتي بعد الكلمتين.', 'look into does not separate, so it comes after both.')),
    Q(B('Sara signed off on the design. ماذا فعلت؟', 'Sara signed off on the design. What did she do?'), [B('وافقت عليه رسمياً', 'she approved it'), B('خرجت من البرنامج وأغلقت الجهاز', 'she logged out and closed her computer'), B('رسمته', 'she drew it'), B('رفضته', 'she refused it')], B('بعدها يبدأ العمل، فاحفظ موافقتها مكتوبة.', 'The work can start now. Keep her yes in writing.')),
    Q(B('الاسم الصحيح:', 'The right noun:'), ['We need your sign-off.', 'We need your sign off on by tomorrow.', 'We need you sign-off.', 'We need signing you.'], B('الاسم بشرطة أو كلمة واحدة، والفعل كلمتان.', 'The noun has a hyphen or is one word. The verb is two.')),
    Q(B('We’re phasing out the old form. ما معناها؟', 'We’re phasing out the old form. What does it mean?'), [B('نوقفه على مراحل', 'we stop it step by step'), B('نطبعه مرة أخرى بألوان جديدة', 'we print it again in new colours'), B('نحذفه الآن كله', 'we delete it all now'), B('نترجمه', 'we translate it')], B('phase مرحلة. وللقارئ البعيد اكتب stop أو discontinue.', 'A phase is a stage. In a document, write discontinue.')),
    Q(B('زميل يقول: Tear down the server. أول ما تفعله:', 'A colleague says: Tear down the server. First you:'), [B('أتأكد: حذف كامل أم إيقاف؟', 'ask: delete it, or only switch it off?'), B('أحذفه فوراً كي أبدو سريعاً ومتعاوناً', 'delete it at once, to look fast'), B('أضحك', 'laugh'), B('أعيد تشغيله', 'restart it')], B('الإزالة لا رجوع فيها، والسؤال يأخذ عشر ثوانٍ.', 'You cannot go back after it, and to ask takes ten seconds.')),
    Q(B('All errors came from one shop, so we ___ the network.', 'All errors came from one shop, so we ___ the network.'), ['ruled out', 'rolled out', 'fleshed out', 'phased out'], B('rule out بدليل، والدليل هنا في أول الجملة.', 'rule out needs a reason, and it is in the first half.')),
    Q(B('It ___ that the date was wrong.', 'It ___ that the date was wrong.'), ['turns out', 'boils down', 'ends up', 'comes to'], B('it turns out that: تبيّن، وغالباً عكس ما ظننا.', 'it turns out that: we found out, often a surprise.')),
    Q(B('We ended up ___ the full step.', 'We ended up ___ the full step.'), ['rewriting', 'to rewrite', 'rewrite', 'to rewriting'], B('end up + ing، مثل enjoy و finish و put off.', 'end up + ing, the same as enjoy, finish and put off.')),
    Q(B('It boils down to trust. ما معناها؟', 'It boils down to trust. What does it mean?'), [B('الثقة هي جوهر الموضوع', 'trust is the main point'), B('الثقة تتبخر مع الوقت في كل مشروع', 'trust goes away with time in each project'), B('الثقة غير مهمة', 'trust is not important'), B('الماء يغلي', 'the water is hot')], B('حين تتبخر التفاصيل يبقى هذا الشيء الواحد.', 'When you take away the details, this one thing stays.')),
    Q(B('I’ll ___ you on the price.', 'I’ll ___ you on the price.'), ['get back to', 'get you back', 'back to', 'go back'], B('get back to you أرد لاحقاً، و get you back أنتقم.', 'get back to you is to answer, and get you back is bad.')),
    Q(B('I need to figure out ___ .', 'I need to figure out ___ .'), ['why it stops', 'why does it stop', 'why stops it', 'why is it stop'], B('بعد figure out ترتيب جملة عادية، بلا does.', 'After figure out, use the order of a normal sentence.')),
    Q(B('We’re ___ the same page.', 'We’re ___ the same page.'), ['on', 'in', 'at', 'into'], B('on the same page: متفقون في الفهم. كلماته ثابتة.', 'on the same page: we agree. The words are fixed.')),
    Q(B('I’m looping in Omar. ماذا يحدث؟', 'I’m looping in Omar. What happens?'), [B('أضيف عمر إلى الحديث', 'I add Omar to the conversation'), B('أحذف عمر من قائمة الأشخاص في الرسالة', 'I take Omar out of the list of people'), B('أتصل بعمر سراً', 'I call Omar in secret'), B('عمر يدور', 'Omar turns around')], B('واكتب له السؤال نفسه، لا «اقرأ ما تحت» فقط.', 'And write the question for him, not only «see below».')),
    Q(B('Let’s park that. ما الجملة التي يجب أن تتبعها؟', 'Let’s park that. Which sentence should follow?'), ['Omar, could you bring it on Thursday?', 'It was a very interesting topic, and I liked it a lot.', 'Forget it.', 'Next!'], B('إن غاب الاسم واليوم، فقد لا يعود الموضوع أبداً.', 'With no name and no day, the topic may never come back.')),
    Q(B('سمعت «boil the ocean» ولا تعرفها. تقول:', 'You hear «boil the ocean» and do not know it. You say:'), ["Sorry, what do you mean by that?", 'Yes, I agree, and I will start to boil it tomorrow.', 'What means this?', '(nod)'], B('سؤال عادي ومحترم. وغيرك غالباً لا يعرفها أيضاً.', 'It is a normal question, and others may not know it too.')),
    Q(B('الأداة تعمل من أول لحظة بلا إعداد:', 'The tool works from the first moment, with no setup:'), ['It works out of the box.', 'It thinks outside the box each time that you use it.', 'It’s in a box.', 'It’s on the shelf.'], B('out of the box للأدوات، و outside the box للتفكير.', 'out of the box is for tools, and outside is for thinking.')),
    Q(B('We bought ___ tool.', 'We bought ___ tool.'), ['an off-the-shelf', 'an off the shelf', 'a shelf-off', 'an off-shelf-the'], B('التعبير هنا قبل الاسم، فنضع شرطات بين كلماته.', 'Before a noun, put hyphens between the three words.')),
    Q(B('لأصلح كلمة، حدّثت ثلاثة برامج. هذا:', 'To fix one word, I updated three programs. This is:'), ['yak shaving', 'a sweet spot', 'low-hanging fruit', 'the big picture'], B('كل خطوة احتاجت أخرى قبلها، والكلمة ما زالت تنتظر.', 'Each step needed another, and the word is still waiting.')),
    Q(B('الاجتماع يغرق في تفصيل. جملة مهذبة:', 'The meeting is lost in a detail. A polite sentence:'), ['Can we take it offline?', 'Stop it now, because nobody here wants to hear about this.', 'Boring!', 'Go offline.'], B('take it offline: نكمله وحدنا بعد الاجتماع.', 'take it offline: a few people go on after the meeting.')),
    Q(B('أيّ جملة تناسب عميلة غير تقنية؟', 'Which sentence is right for a client who is not technical?'), ['If the email stops, no order gets lost.', 'Under the hood, it uses a queue with three retries.', 'It’s a webhook.', 'It’s RESTful.'], B('قل النتيجة للعميل، واترك ما في الداخل للمطور.', 'The result is for the client, and the inside for you.')),
    Q(B('عن خطأ زميلك، أيّ جملة أفضل؟', 'About a mistake of a colleague, which sentence is best?'), ["I noticed that the tests weren't run.", 'You always cut corners, and now we all have a problem.', 'You dropped the ball.', 'Nice work… not.'], B('ما حدث، بلا تهمة. وتعابير الخطأ لنفسك فقط.', 'What happened, with no attack. Keep the idioms for you.')),
    Q(B('No deposit is a deal-breaker for me. ماذا يعني؟', 'No deposit is a deal-breaker for me. What does it mean?'), [B('بلا دفعة مقدمة، لا اتفاق', 'with no deposit, there is no deal'), B('الدفعة المقدمة غير مهمة لي أبداً', 'a deposit is not important to me at all'), B('أكسر العقود', 'I break contracts'), B('أريد خصماً', 'I want a discount')], B('هذا شرط واحد، لكنه يكفي كي ينتهي التفاوض كله.', 'One thing is enough to end the full negotiation.')),
    Q(B('The date is up in the air. سؤالك التالي:', 'The date is up in the air. Your next question:'), ['Who decides, and by when?', 'Is it on a plane, or is it on the ground right now?', 'Why me?', 'What’s a date?'], B('كل شيء لم يُقرر يحتاج إلى صاحب قرار وإلى موعد.', 'Something open needs a person who decides, and a day.')),
    Q(B('تكتب تعليمات ستُترجم. أيّها؟', 'You write an instruction that will be translated. Which one?'), ['Stop the server, and start it again.', 'Kill the server, and then spin it back up when you can.', 'Bounce the box.', 'Give it a kick.'], B('فعل بسيط واحد لكل خطوة، ومعناه الحرفي هو المقصود.', 'One simple verb for each step, with its plain meaning.')),
    Q(B('We regret to inform you that … ما الذي يناسب بعدها؟', 'We regret to inform you that … What fits after it?'), ['the service will close on 1 May.', 'we totally dropped the ball on this one, our bad!', 'it’s a no-brainer.', 'lol.'], B('البداية الرسمية تحتاج إلى نهاية رسمية. لا تمزج نبرتين.', 'A formal start needs a formal end. Do not mix tones.')),
    Q(B('أفضل طريقة لتعلم تعبير:', 'The best way to learn an idiom:'), [B('أكتبه في جملة عن عملي', 'write it in a sentence about my work'), B('أحفظ قائمة من خمسمئة تعبير في أسبوع واحد', 'learn a list of five hundred in one week'), B('أترجمه حرفياً', 'translate it word by word'), B('أقوله في كل جملة', 'say it in each sentence')], B('الجملة التي عن حياتك تبقى، أما القائمة فتُنسى.', 'A sentence about your life stays, and a list does not.')),
    Q(B('من الأسبوع 40: أول سطر في رد الدعم:', 'From week 40: the first line of a support reply:'), ['I can see that two orders are missing.', 'We are ironing out some small things under the hood.', 'It turns out you’re wrong.', 'Let’s circle back.'], B('مشكلته بأرقامه. وفي وقت التوتر، لا تعابير.', 'Their problem with their numbers. Under stress, no idioms.')),
    Q(B('من الأسبوع 40: I should have ___ it.', 'From week 40: I should have ___ it.'), ['tested', 'test', 'testing', 'to test'], B('should have + تصريف ثالث: كان واجباً ولم أفعله.', 'should have + the third form: it did not happen.')),
    Q(B('من الأسبوع 39: The price will ___ from $80 to $95.', 'From week 39: The price will ___ from $80 to $95.'), ['go up', 'raise', 'be raise', 'go it up'], B('go up لا يأخذ مفعولاً، أما raise فيحتاج إلى مفعول.', 'go up has no object, and raise needs one.')),
    Q(B('من الأسبوع 38: كلمة في العقد بدل sign off on:', 'From week 38: a word for a contract in place of sign off on:'), ['accept', 'loop in', 'kick off', 'park'], B('accept أو approve، ومعها شروط القبول بأرقام.', 'accept or approve, with criteria that have numbers.')),
    Q(B('من الأسبوع 29: في وثيقة تصميم، تكتب:', 'From week 29: in a design document, you write:'), ['We considered two options.', 'We went down a rabbit hole with two options for a week.', 'Options = no-brainer.', 'We played it by ear.'], B('الوثيقة يقرؤها غريب بعد سنة، فاكتب له بوضوح.', 'A stranger may read it a year later, so be plain.')),
    T(B('أكمل بكلمة واحدة: We ___ down the test server yesterday. (tear)', 'Complete with one word: We ___ down the test server yesterday. (tear)'), ['tore'], B('التصريف: tear, tore, torn. ولا نقول teared أبداً.', 'tear, tore, torn, and there is no teared here.')),
    T(B('أكمل بكلمة واحدة: It’s a good idea. Could you flesh it ___ ?', 'Complete with one word: It’s a good idea. Could you flesh it ___ ?'), ['out'], B('flesh out تعني أضف تفاصيل، والضمير في الوسط.', 'flesh out is to add details, with it in the middle.')),
    T(B('أكمل بكلمة واحدة: Please keep me in the ___ . (أخبرني بكل جديد)', 'Complete with one word: Please keep me in the ___ . (tell me all the news)'), ['loop'], B('in the loop تعني أن يصلك كل جديد عن الموضوع.', 'in the loop: you get all the news about it.')),
    T(B('أكمل بكلمة واحدة: ___ the hood, it’s a small database.', 'Complete with one word: ___ the hood, it’s a small database.'), ['under'], B('under the hood تعني في الداخل، تحت غطاء المحرك.', 'under the hood is inside, where the engine is.')),
    T(B('أكمل بكلمة واحدة: Don’t ___ corners on testing.', 'Complete with one word: Don’t ___ corners on testing.'), ['cut'], B('cut corners تعني توفير جهد على حساب الجودة.', 'cut corners is to save effort and lose quality.')),
    T(B('أكمل بكلمة واحدة: Lina ___ her company in 2019. (أسّست)', 'Complete with one word: Lina ___ her company in 2019. (she started it)'), ['founded', 'started'], B('found شركة: founded. أما ماضي find فهو found فقط.', 'You found a company, so founded. The past of find is found.')),
    T(B('من الأسبوع 40. أكمل بكلمة واحدة: I’m looking forward to ___ with you. (work)', 'From week 40. Complete with one word: I’m looking forward to ___ with you. (work)'), ['working'], B('to هنا حرف جر، فالفعل بعدها يأخذ ing دائماً.', 'to is a preposition here, so the verb takes ing.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Omar knows the costs,', 'so please loop', 'him', 'in.'], B('الضمير القصير يأتي بين الفعل والكلمة الصغيرة.', 'The short pronoun is between the verb and the small word.')),
    O(B('رتّب قصة البحث:', 'Put the story of the search in order:'), ['I drilled down into the errors.', 'All of them came from one shop.', 'So I ruled out the network.', 'It turns out that the date was wrong.'], B('التفاصيل أولاً، ثم الدليل، ثم الاستبعاد، ثم السبب.', 'The details, a fact, what it is not, and the cause.')),
    O(B('رتّب حياة المشروع:', 'Put the life of a project in order:'), ['We kicked off on Monday.', 'Sara signed off on the design.', 'We rolled it out to one shop.', 'We tore down the test server.'], B('البداية، ثم الموافقة، ثم الإطلاق، ثم التنظيف.', 'The start, a yes, the launch, and the cleaning up.'))
  ]
};
