const { B, Q, T, O } = require('../lib');
const SOL = `**My tone guide** (a short example; the people and projects are invented)

**1. My ladder of certainty**

| Level | My sentence | My evidence |
|---|---|---|
| will | The import will fail with files over 20 MB. | 10 tests out of 10 |
| is likely to | It's likely to be slow on Mondays. | 3 Mondays out of 4 |
| might | It might be the network. I haven't checked the log. | no test yet |
| must | This key must be changed today. | I saw it in public |

**2. Words with a shadow**

| I do not write | I write | Why |
|---|---|---|
| cheap server | low-cost server | cheap may mean bad |
| stubborn client | the client was firm about the date | stubborn judges the person |
| very slow | takes 12 seconds to open | a number is clearer |

**3. Phrases that I took out**

| Before | After |
|---|---|
| Per my last email, the file is there. | Here's the link again. |
| Fine. | That works for me. |

**4. My readers** (what I saw, and not where they are from)

- Lina, client: writes two lines, signs with her first name, says no directly. I write short, and I put the question first.
- Mr. Haddad, client: starts with Dear, says «that might be difficult». I give two options, and I make a no easy.

**5. One hard message, before and after**

Before: As I already said, the totals are wrong!!! This is a disaster.

After: Lines 4 and 9 show the wrong totals. It appears that the format changed on Monday, so this is easy to miss. Could you fix them before we send the report tomorrow? Thanks for checking it so quickly last time.

**6. My list before I send**

1. Is each «sure» word true?
2. Is there one number in place of «very»?
3. Do they know what to change, and by when?
4. Am I angry? Then I wait for one hour.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تكتب دليل نبرتك الشخصي الذي ترجع إليه قبل كل رسالة صعبة. يُفتح الأسبوع 43 عندما تحصل على 70% أو أكثر.', 'Write your own tone guide, and open it before each hard message. Week 43 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل جملة واحدة بخمس درجات من اليقين.', 'Day 1: say one sentence with five levels of certainty.'),
    B('اليوم 2: ضع رقماً مكان very slow و a lot و soon.', 'Day 2: put a number in place of very slow, a lot and soon.'),
    B('اليوم 3: قل ملاحظة صعبة بلا جرح وبلا غموض.', 'Day 3: give a hard note that is not blunt and not vague.'),
    B('اليوم 4: سمِّ ثلاث عبارات قد تُقرأ بحدة، وبدائلها.', 'Day 4: name three phrases that may sound sharp, and what to write.'),
    B('اليوم 5: قل طلباً واحداً بثلاثة مستويات رسمية.', 'Day 5: say one request in three levels of register.'),
    B('من الأسبوع 41: قل roll out وlook into مع it.', 'From week 41: say roll out and look into with it.')
  ],
  project: B('**مشروع الأسبوع: دليل نبرتي**. اكتب ملف `week-42/tone-guide.md` في ستة أقسام:\n1. سلّم اليقين: أربع درجات على الأقل، لكل منها جملة من عملك ودليلها.\n2. عشر كلمات لها ظل سيئ أو غامضة، وبديل كل منها، والسبب.\n3. خمس عبارات قد تُقرأ بحدة، وبدائلها.\n4. ثلاثة قرّاء تعرفهم: كيف يكتبون، وكيف يقولون لا، وماذا ستغيّر أنت. **ما رأيته منهم، لا ما تظنه عن بلدهم**. اكتب حرفاً بدل الاسم إن كان الملف سيراه غيرك.\n5. رسالة صعبة واحدة: قبل وبعد.\n6. قائمة من أربعة أسئلة قبل الإرسال.\n\nثم سجّل بصوتك الرسالة الصعبة بعد تعديلها، واستمع: هل يبدو صوتك هادئاً وواضحاً؟',
    '**Project of the week: my tone guide**. Write the file `week-42/tone-guide.md` in six parts:\n1. The ladder of certainty: at least four levels, each with a sentence from your work and its evidence.\n2. Ten words that are vague or have a bad shadow, what you write in their place, and why.\n3. Five phrases that may sound sharp, and what you write in their place.\n4. Three readers that you know: how they write, how they say no, and what you will change. **What you saw them do, and not what you think about their country**. Write a letter in place of the name if other people will see the file.\n5. One hard message: before and after.\n6. A list of four questions before you send.\n\nThen record the hard message in its new form, and listen: do you sound calm and clear?'),
  doneIf: [
    B('لكل درجة يقين دليل مكتوب بجانبها.', 'Each level of certainty has its evidence next to it.'),
    B('عشر كلمات مع بدائلها وأسبابها.', 'There are ten words with what you write in their place, and why.'),
    B('وصف القراء عن أفعالهم، ولا ذكر فيه لبلد أحد.', 'The part about readers is about what they do, and names no country.'),
    B('الرسالة بعد التعديل فيها المشكلة والطلب والموعد.', 'The new message has the problem, the request and the time.'),
    B('ليس فيها very ولا علامتا تعجب ولا already.', 'It has no very, no two exclamation marks, and no already.'),
    B('قائمتك قصيرة تُقرأ في أقل من دقيقة.', 'Your list is short, and takes less than a minute to read.')
  ],
  solution: B(SOL + '**لاحظ**\nالرسالة بعد التعديل أقوى من الأولى، مع أنها أهدأ: فيها رقما السطرين، وسبب محتمل يحفظ وجه الزميل، وموعد. والرسالة الأولى فيها غضب فقط، فلا يعرف القارئ ماذا يصلح.', SOL + '**Notice**\nThe new message is stronger than the first one, and it is calmer too: it has both line numbers, a possible reason that lets the colleague save face, and a time. The first one has only anger, so the reader does not know what to fix.'),
  pitfalls: [
    B('ثلاث كلمات شك في جملة واحدة: I think maybe it might.', 'You put three words of doubt in one sentence: I think maybe it might.'),
    B('التحفظ في الخطر: The key might maybe be public.', 'You are soft about a danger: The key might maybe be public.'),
    B('الحكم على زميل من بلده قبل أن تقرأ رسائله.', 'You judge a colleague by the country before you read the messages.'),
    B('تفسير OK القصيرة بأنها غضب، من دون دليل.', 'You think that a short OK is anger, with no evidence.')
  ],
  test: [
    Q(B('فشل 10 مرات من 10. تقول:', 'It failed 10 times out of 10. You say:'), ['It will fail.', 'It might possibly fail at some point in the future.', "It's unlikely to fail.", 'Maybe.'], B('الدليل كامل، فلا سبب للتحفظ هنا على الإطلاق.', 'The evidence is complete, so there is no reason to be soft.')),
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ["It's likely to rain.", 'It will likely to rain.', "It's likely rain.", 'It likely to rain.'], B('is likely to + فعل، أو will likely + فعل. لا تخلط.', 'is likely to + a verb, or will likely + a verb.')),
    Q(B('It’s ___ forget the password. (سهل)', 'It’s ___ forget the password. (not hard)'), ['easy to', 'likely to', 'probably', 'easily'], B('likely للاحتمال، و easy to لما يسهل فعله أو حدوثه.', 'likely is about chance, and easy to is about not hard.')),
    Q(B('أيّ ادعاء يبقى صحيحاً لو خالفه مثال واحد؟', 'Which claim stays true if one example is different?'), ['Users tend not to read long emails.', 'Users never read any of the emails that we send to them.', 'No user reads.', 'All users hate email.'], B('tend not to عن الغالب، و never يهدمها مثال واحد.', 'tend not to is about most cases. One example breaks never.')),
    Q(B('نظّف: I think maybe it might possibly be the date.', 'Clean it: I think maybe it might possibly be the date.'), ['It might be the date.', 'I think that it might maybe be the date, or possibly not.', 'Maybe might.', 'It possibly maybe is.'], B('كلمة شك واحدة لكل فكرة، ثم خطوتك التالية.', 'One word of doubt for one idea, and then your next step.')),
    Q(B('أين تكون حازماً بلا might؟', 'Where are you firm, with no might?'), [B('في خطر أمني رأيته', 'about a security danger that you saw'), B('في توقع مبيعات السنة القادمة كلها', 'about the sales for all of next year'), B('في نيّات الناس', 'about what people think'), B('في سبب لم تفحصه', 'about a cause that you did not check')], B('الحقائق والأمان والحدود والتوصيات تُقال بوضوح.', 'Say facts, safety, limits and recommendations clearly.')),
    Q(B('We have a tentative date. ماذا يعني؟', 'We have a tentative date. What does it mean?'), [B('موعد قد يتغير', 'the date may change'), B('موعد وقّعنا عليه ولا يمكن تغييره', 'we signed it, and it cannot change'), B('موعد فات', 'the date is in the past'), B('لا موعد', 'there is no date')], B('مبدئي. أضف متى ستؤكده: I’ll confirm by Friday.', 'It is not final. Say when you will confirm it.')),
    Q(B('This is ___ impossible.', 'This is ___ impossible.'), ['completely', 'very', 'a bit', 'fairly'], B('impossible في أقصى الدرجة، فلا تأخذ very ولا fairly.', 'impossible is at the top, so it takes no very.')),
    Q(B('It’s ___ slower than before. (قليلاً)', 'It’s ___ slower than before. (a little)'), ['slightly', 'very', 'extremely', 'absolutely'], B('قبل المقارنة: slightly أو a bit أو much، لا very.', 'Before a comparative: slightly, a bit or much, not very.')),
    Q(B('قرّاؤك من عدة بلدان، والتصميم مقبول فقط. تكتب:', 'Your readers are from many countries, and the design is only OK. You write:'), ['It’s good enough for a first version.', 'It’s quite good, if you know what I really mean by that.', 'It’s quite quite good.', 'Hmm, quite.'], B('quite تُفهم بأكثر من معنى، فاختر كلمات واضحة.', 'People read quite in different ways, so use clear words.')),
    Q(B('أيّ جملة دقيقة؟', 'Which sentence is precise?'), ['Three of our 40 users wrote to us.', 'A lot of people are extremely unhappy about this at the moment.', 'Some users complain.', 'It happens often.'], B('الرقم من المجموع يعطي حجم المشكلة الحقيقي.', 'A number out of a total shows the real size.')),
    Q(B('أيّ جملة فيها مبالغة تضرك؟', 'Which sentence is an overstatement that hurts you?'), ['This wrong colour is a disaster!', 'Two of the 50 orders that came in on Monday were late.', 'It takes 12 seconds.', 'The test failed.'], B('إن كان اللون كارثة، فماذا ستسمي ضياع البيانات؟', 'If a colour is a disaster, what is lost data?')),
    Q(B('كيف تجعل الطلب أقوى بلا صراخ؟', 'How do you make a request stronger, with no shouting?'), [B('أذكر ماذا سيحدث إن تأخر', 'say what happens if it is late'), B('أضيف extremely وثلاث علامات تعجب', 'add extremely and three exclamation marks'), B('أكرره كل ساعة', 'send it each hour'), B('أحذف please', 'take out please')], B('الأثر والموعد يقنعان، والصفات القوية لا تقنع.', 'The effect and the time work. Loud adjectives do not.')),
    Q(B('كيف تصف أسلوب زميل من بلد آخر؟', 'How do you describe the style of a colleague from another country?'), [B('بما رأيته يفعل', 'by what you saw them do'), B('بما يقوله الناس عادة عن أهل بلده', 'by what people say about that country'), B('بلهجته', 'by the accent'), B('بفيلم شاهدته', 'by a film that you saw')], B('الحكم الجاهز يخطئ، والرسائل أمامك تخبرك.', 'A stereotype is often wrong. The messages tell you.')),
    Q(B('أيّ ملاحظة blunt؟', 'Which note is blunt?'), ['This page is bad.', 'The title is long. Could we cut it to six words?', 'I noticed two totals that differ.', 'Could the button move up?'], B('حكم بلا سبب وبلا طلب: يجرح ولا يفيد أحداً.', 'A judgement with no reason and no request helps nobody.')),
    Q(B('ما العيب في «It’s nice, whatever you think»؟', 'What is wrong with «It’s nice, whatever you think»?'), [B('لا يعرف القارئ ماذا يغيّر', 'the reader does not know what to change'), B('هي صريحة أكثر مما يحتمل أيّ زميل جديد', 'it is too direct for a new colleague'), B('nice كلمة سيئة', 'nice is a bad word'), B('هي طويلة جداً', 'it is too long')], B('لطف بلا معلومة. اللباقة تحتاج إلى الاثنين معاً.', 'It is kind, with no information. You need both.')),
    Q(B('أيّ جملة تحفظ وجه زميلك؟', 'Which sentence lets your colleague save face?'), ['The format changed, so this is easy to miss.', 'You missed it again, and everyone in the team saw that.', 'How could you miss it?', 'I never miss it.'], B('تعطي سبباً ممكناً، وتبقي الخطأ عن العمل نفسه.', 'It gives a possible reason, and it is about the work.')),
    Q(B('The button is hard ___ .', 'The button is hard ___ .'), ['to find', 'to be found it', 'finding', 'for find'], B('hard to + فعل بسيط، بلا مفعول بعده في هذا التركيب.', 'hard to + a simple verb, with no object after it.')),
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ["I don't agree.", "I'm not agree.", 'I amn’t agreeing.', 'I no agree.'], B('agree فعل، فالنفي بـ don’t. و disagree كلمة واحدة.', 'agree is a verb, so the not comes with do.')),
    Q(B('سؤال يكشف إن كان الزميل قد فهم:', 'A question that shows if your colleague understood:'), ['What will you start with?', 'It is all quite clear to you now, isn’t it?', 'OK?', 'Clear?'], B('لا يكفي فيه «نعم»، فيخبرك الجواب بما فهمه.', 'Yes is not enough here, so the answer shows it.')),
    Q(B('جاءك «Let me think about it» مرتين. تكتب:', 'You got «Let me think about it» two times. You write:'), ['Would another date work better, or should we leave it out?', 'You said that last week too, so what is it, yes or no?', 'Great, so yes!', 'Think faster, please.'], B('خياران، والرفض أحدهما، فيسهل قول الحقيقة.', 'There are two options, and one is no. The truth is easy.')),
    Q(B('We were ___ about the price. (ثبتنا باحترام)', 'We were ___ about the price. (we kept our view, with respect)'), ['firm', 'stubborn', 'picky', 'arrogant'], B('firm محايدة أو إيجابية، والباقي فيه حكم سلبي.', 'firm is neutral or good. The others judge.')),
    Q(B('بديل As I already said:', 'In place of As I already said:'), ['To recap: …', 'As I have now said three times: …', 'Read again.', 'Hello?'], B('المعلومة نفسها، بلا إشارة إلى أن القارئ أخطأ.', 'The same information, and no finger at the reader.')),
    Q(B('لماذا تتجنب السخرية في النص؟', 'Why do you stay away from sarcasm in text?'), [B('تختفي النبرة ويبقى الكلام', 'the voice is gone, and only the words stay'), B('لأنها ممنوعة بالقانون في كل الشركات', 'because the law says no in all companies'), B('لأنها طويلة', 'because it is long'), B('لأنها رسمية', 'because it is formal')], B('قد يصدقك القارئ حرفياً، أو يشعر بأنك تهزأ به.', 'The reader may believe the words, or feel hurt.')),
    Q(B('عميلة تكتب دائماً OK فقط، وكتبتها اليوم. ماذا تفهم؟', 'A client always writes only OK, and did it today. What do you understand?'), [B('أنها موافقة، كعادتها', 'she agrees, as usual'), B('أنها غاضبة جداً وستلغي العقد قريباً', 'she is very angry, and will end the contract'), B('أنها لم تقرأ', 'she did not read it'), B('أن البريد تعطل', 'the email is broken')], B('قارن بالعادة أولاً. الذي يتغير هو ما يستحق السؤال.', 'Compare with the usual first. Ask when it changes.')),
    Q(B('رسالة حادة وصلتك. أول ما تكتبه في الرد:', 'You got a sharp message. The first thing in your answer:'), ['Thanks, I found the folder.', "I don't like the way that you talk to me in your emails.", 'Calm down.', 'Sorry sorry sorry.'], B('خذ المعلومة ورد عليها، واترك الحدة عند صاحبها.', 'Take the information, answer it, and leave the anger.')),
    Q(B('أيّ رسالة تخلط بين المستويات؟', 'Which message mixes two registers?'), ['Dear Sir, hey! Gonna send it?', 'Dear Ms. Haddad, could you send the contract by Thursday, please?', 'Hi Lina, can you send it?', 'Hi, could you check it?'], B('Dear Sir رسمية، و hey و gonna من الدردشة.', 'Dear Sir is formal, but hey and gonna are from a chat.')),
    Q(B('عميل كتب Hi Omar ووقّع Tom. تبدأ ردك:', 'A client wrote Hi Omar, and signed Tom. You start:'), ['Hi Tom,', 'Dear Sir or Madam, to whom it may concern,', 'Hey bro,', 'Tom!!!'], B('اعكس تحيته كالمرآة: Hi والاسم الأول الذي وقّع به.', 'Mirror it: Hi, and the first name that they used.')),
    Q(B('أين علامة تعجب واحدة في مكانها؟', 'Where is one exclamation mark right?'), ['Thanks for your help!', 'Unfortunately, the site has been down for two hours!', 'Your invoice is late!', 'Send it now!'], B('للشكر والفرح، لا للأخبار السيئة ولا للطلبات.', 'It is for thanks and good news, and not for orders.')),
    Q(B('مزحة آمنة في اجتماع مع ناس لا تعرفهم:', 'A safe joke in a meeting with people that you do not know:'), [B('عن قهوتك أنت', 'about your own coffee'), B('عن طريقة نطق أحد الحاضرين للكلمات', 'about how one of them says the words'), B('عن بلد العميل', 'about the client’s country'), B('عن خطأ زميل', 'about the mistake of a colleague')], B('عن نفسك أو عن موقف مشترك، لا عن شخص آخر أبداً.', 'About you or something shared, and not another person.')),
    Q(B('من الأسبوع 41. The plan is ready. Let’s ___ .', 'From week 41. The plan is ready. Let’s ___ .'), ['roll it out', 'roll out it', 'rolling it out', 'it roll out'], B('الضمير القصير يقع بين الفعل و out دائماً.', 'A short pronoun always goes between roll and out.')),
    Q(B('من الأسبوع 40. فات الموعد. أول سطر:', 'From week 40. You are late. The first line:'), ['The report will be two days late.', 'I hope that you are having a wonderful and sunny week so far.', 'About the report…', 'Guess what?'], B('الخبر السيئ في أول سطر، ثم السبب، ثم الخطة.', 'Bad news is in the first line, then the reason and the plan.')),
    T(B('أكمل بكلمة واحدة: Big files ___ to time out. (غالباً)', 'Complete with one word: Big files ___ to time out. (it often happens)'), ['tend'], B('tend to + فعل، بلا are قبلها وبلا s مع الجمع.', 'tend to + a verb, with no are before it.')),
    T(B('أكمل بكلمة واحدة: This key ___ be changed today. (لا بد، خطر)', 'Complete with one word: This key ___ be changed today. (there is no choice: danger)'), ['must'], B('must be changed: حازمة، وبلا to بعد must.', 'must be changed is firm, and there is no to after must.')),
    T(B('أكمل بكلمة واحدة: Could you fix it before we ___ the report? (send)', 'Complete with one word: Could you fix it before we ___ the report? (send)'), ['send'], B('بعد before مضارع بسيط، ولو كان المعنى مستقبلاً.', 'After before, use the present, even for the future.')),
    T(B('أكمل بكلمة واحدة: Is there anything you’d ___ ? (تغيّر)', 'Complete with one word: Is there anything you’d ___ ? (make different)'), ['change'], B('you’d = you would، وبعدها فعل بسيط بلا to.', 'you’d = you would, and then a simple verb with no to.')),
    T(B('أكمل بكلمة واحدة: Short emails can come across ___ cold.', 'Complete with one word: Short emails can come across ___ cold.'), ['as'], B('come across as + صفة. لا تستعمل like هنا.', 'come across as + an adjective. Do not use like here.')),
    T(B('أكمل بكلمة واحدة: I would be grateful if you ___ send it.', 'Complete with one word: I would be grateful if you ___ send it.'), ['could', 'would'], B('طلب رسمي: would في الأول، ثم could بعد if.', 'It is a formal request: would first, and could after if.')),
    T(B('أكمل بكلمة واحدة: Thanks for ___ . Here’s the full answer. (wait)', 'Complete with one word: Thanks for ___ . Here’s the full answer. (wait)'), ['waiting'], B('for + فعل بـ -ing. وهي أدفأ من Sorry for the delay.', 'for + -ing. It is warmer than Sorry for the delay.')),
    O(B('رتّب تقريراً من الأكيد إلى التوصية:', 'Put a report in order, from the fact to the recommendation:'), ['The import failed 7 times out of 10.', 'It appears that big files time out.', "The email service might be slow too, but I haven't checked it.", 'I recommend a limit of 10 MB.'], B('حقيقة، ثم دليل، ثم احتمال لم يُفحص، ثم توصية.', 'A fact, evidence, something possible, and a recommendation.')),
    O(B('رتّب ملاحظة صعبة بلباقة:', 'Put a hard note in a tactful order:'), ['The colours work well together.', 'I noticed that lines 4 and 9 show the wrong totals.', 'The format changed on Monday, so this is easy to miss.', 'Could you fix them before we send it tomorrow?'], B('جيد محدد، ثم المشكلة، ثم مخرج كريم، ثم الطلب.', 'Something good, the problem, a kind reason, and the request.')),
    O(B('رتّب رسالة دافئة وواضحة:', 'Put a warm and clear message in order:'), ['Hi Lina,', 'How did the launch go on Tuesday?', 'I have one question: is the total 420 or 450?', 'No rush, Thursday is fine.'], B('تحية، ثم دفء محدد، ثم الطلب، ثم موعد مريح.', 'Hello, exact warmth, the request, and an easy date.'))
  ]
};
