const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, HEAR } = require('../lib');
module.exports = {
  title: B('لخّص ما تسمعه', 'Sum up what you hear'),
  goal: B('تلتقط أهم ما في اجتماع أو عرض بالإنجليزية، وترسل ملخصه في اليوم نفسه: القرارات، ومن يفعل ماذا، والأسئلة.', 'Catch what matters in a meeting or a talk in English, and send a summary on the same day: the decisions, who does what, and the questions.'),
  learn: [
    L(B('اسمع الإشارات', 'Listen for the signs'),
      B("المتحدث يخبرك متى تكتب:\n- **The main point is** …\n- **What I want you to remember is** …\n- **The bottom line is** … = الخلاصة النهائية\n- **To sum up** … / **In short** …\n- **There are three things** … → اكتب 1، 2، 3!\n- **The key thing here is** …\n\nوإشارات بأن القادم أقل أهمية:\n- **By the way** …\n- **Just as an example** …\n- **That's another story.**\n\nعند أول مجموعة: اكتب. عند الثانية: ارفع رأسك وارتح.", "The speaker tells you when to write:\n- **The main point is** …\n- **What I want you to remember is** …\n- **The bottom line is** … = in the end, what matters\n- **To sum up** … / **In short** …\n- **There are three things** … → write 1, 2, 3!\n- **The key thing here is** …\n\nThese signs say that the next part matters less:\n- **By the way** …\n- **Just as an example** …\n- **That's another story.**\n\nWith the first group, write. With the second, look up and take a rest."),
      'The bottom line is that we need one more week.',
      B('لا تحاول أن تكتب كل كلمة. من يكتب كل شيء لا يسمع شيئاً.', 'Do not try to write every word. A person who writes everything hears nothing.')),
    L(B('ثلاثة أشياء من كل اجتماع', 'Three things from every meeting'),
      B("ارسم ثلاث خانات قبل أن يبدأ الاجتماع:\n1. **Decisions**: ما قررناه\n2. **Action items**: من يفعل ماذا ومتى\n3. **Open questions**: ما لم نحسمه\n\nوكيف تعرف القرار حين تسمعه؟\n- **Let's go with** the second option. → قرار\n- **OK, so we'll** start on Monday. → قرار\n- **I'll take that.** → مهمة لمن قالها\n- **Can you** send it by Friday? → مهمة\n- **Let's come back to that.** → سؤال مفتوح\n- **Maybe we could** … → فكرة فقط، ليست قراراً!", "Draw three boxes before the meeting starts:\n1. **Decisions**: what we decided\n2. **Action items**: who does what, and by when\n3. **Open questions**: what is not decided yet\n\nHow do you hear a decision?\n- **Let's go with** the second option. → a decision\n- **OK, so we'll** start on Monday. → a decision\n- **I'll take that.** → a job for the person who says it\n- **Can you** send it by Friday? → a job\n- **Let's come back to that.** → an open question\n- **Maybe we could** … → only an idea, and not a decision!"),
      "Let's go with the second option.",
      B('Maybe we could وليست قراراً. كتابتها كقرار تسبب سوء فهم كبيراً.', 'Maybe we could is not a decision. If you write it as one, people will be angry later.')),
    L(B('اسأل قبل أن تنتهي', 'Ask before it ends'),
      B("آخر دقيقتين هما أثمن وقت. تأكد بصوت عالٍ:\n- **Just to check I got this right:** we start on Monday, and Lina writes the text?\n- **Sorry, I missed that.** What was the date?\n- **Who's going to** do that part?\n- **By when** do you need it?\n- **So the decision is** … **Is that right?**\n\nهذا ليس ضعفاً. زملاؤك أيضاً لم يسمعوا الموعد، وأنت توفّر على الجميع إيميلات كثيرة.\n\nوعرض رائع في آخر الاجتماع: **I'll send a quick summary.**", "The last two minutes are worth the most. Check aloud:\n- **Just to check I got this right:** we start on Monday, and Lina writes the text?\n- **Sorry, I missed that.** What was the date?\n- **Who's going to** do that part?\n- **By when** do you need it?\n- **So the decision is** … **Is that right?**\n\nThis does not make you look weak. Others did not hear the date too, and you save everyone a lot of emails.\n\nA great offer at the end is: **I'll send a quick summary.**"),
      'Just to check I got this right: we start on Monday?',
      B('✗ I lost that. ✓ I missed that. إن فاتك كلام، فالفعل هو miss.', '✗ I lost that. ✓ I missed that. When you did not hear something, the verb is miss.')),
    L(B('ملخص في اليوم نفسه', 'A summary on the same day'),
      B("**Subject: Summary of today's call: order alerts**\n\nHi all,\n**Here's a quick summary of today's call.**\n\n**Decisions**\n- We use chat alerts, and not email.\n\n**Action items**\n- Lina: write the text of the alert, **by Tuesday**\n- Omar: test it with 20 orders, **by Thursday**\n\n**Open questions**\n- Who answers at night?\n\n**Please correct me if I missed anything.**\n\nكل مهمة: اسم، وفعل، وموعد. مهمة بلا اسم لن يفعلها أحد.", "**Subject: Summary of today's call: order alerts**\n\nHi all,\n**Here's a quick summary of today's call.**\n\n**Decisions**\n- We use chat alerts, and not email.\n\n**Action items**\n- Lina: write the text of the alert, **by Tuesday**\n- Omar: test it with 20 orders, **by Thursday**\n\n**Open questions**\n- Who answers at night?\n\n**Please correct me if I missed anything.**\n\nEach job has a name, a verb and a date. Nobody will do a job that has no name."),
      'Please correct me if I missed anything.',
      B('✗ We will test it soon. ✓ Omar: test it by Thursday. لا we ولا soon في المهام.', '✗ We will test it soon. ✓ Omar: test it by Thursday. No we and no soon in a list of jobs.')),
    L(B('الفيديو والتسجيل', 'Videos and recordings'),
      B("لفيديو تقني من عشرين دقيقة:\n1. **اقرأ الوصف** وقائمة الفصول أولاً.\n2. اسمع **بلا توقف** مرة، واكتب خمس كلمات فقط.\n3. اسمع مرة ثانية، وتوقف بعد كل جزء، واكتب جملة.\n4. اكتب **الوقت** بجانب النقطة المهمة: `07:40 the queue settings`\n5. لخّص في ثلاث جمل.\n\nوالنص المكتوب آلياً (**transcript**) نافع، ولكنه يخطئ في الأسماء والأرقام. ارجع إلى الصوت.\n\nوقبل أن تسجل اجتماعاً، استأذن: **Is it OK if I record this?** في بلاد كثيرة الإذن واجب بالقانون.", "For a technical video of twenty minutes:\n1. First **read the description** and the list of chapters.\n2. Listen one time **with no stop**, and write only five words.\n3. Listen again, stop after each part, and write one sentence.\n4. Write the **time** next to an important point: `07:40 the queue settings`\n5. Sum it up in three sentences.\n\nA **transcript** that a machine wrote can help, but it gets names and numbers wrong. Go back to the sound.\n\nBefore you record a meeting, ask: **Is it OK if I record this?** In many countries, the law says that you have to."),
      'Is it OK if I record this?',
      B('أداة تلخّص الاجتماع آلياً قد تنسب مهمة إلى الشخص الخطأ. راجع الأسماء والمواعيد قبل الإرسال.', 'A tool that sums up meetings can give a job to the wrong person. Check the names and dates before you send it.'))
  ],
  practice: [
    P('قرار، أم مهمة، أم سؤال، أم فكرة؟ «Maybe we could use maps.» / «I’ll take that.» / «Let’s go with chat.» / «Let’s come back to that.»', 'A decision, a job, a question or an idea? «Maybe we could use maps.» / «I’ll take that.» / «Let’s go with chat.» / «Let’s come back to that.»',
      'فكرة / مهمة / قرار / سؤال مفتوح', 'an idea / a job / a decision / an open question'),
    P('أصلح المهام: We will look at the form soon. / Somebody calls the client.', 'Make these jobs clear: We will look at the form soon. / Somebody calls the client.',
      'مثل: Sara: check the form by Monday. / Omar: call the client by Tuesday.', 'For example: Sara: check the form by Monday. / Omar: call the client by Tuesday.'),
    P('لم تسمع الموعد. ماذا تقول؟', 'You did not hear the date. What do you say?',
      'Sorry, I missed that. What was the date?', 'Sorry, I missed that. What was the date?'),
    P('اسمع عشر دقائق من بودكاست أو فيديو، واكتب كل إشارة تسمعها، مثل The main point is.', 'Listen to ten minutes of a podcast or a video, and write every sign that you hear, like The main point is.',
      'إشارتان على الأقل، وما جاء بعد كل واحدة.', 'At least two signs, and what came after each one.'),
    P('اسمع الجزء نفسه مرة ثانية، ولخّصه في ثلاث جمل مع الوقت لأهم نقطة.', 'Listen to the same part again, and sum it up in three sentences, with the time of the most important point.',
      'ثلاث جمل ووقت واحد مثل 07:40.', 'Three sentences, and one time, like 07:40.'),
    P('بعد اجتماعك القادم، أو بعد مشاهدة اجتماع مسجل، اكتب الملخص بأقسامه الثلاثة.', 'After your next meeting, or a recorded one, write a summary with the three parts.',
      'كل مهمة لها اسم وفعل وموعد.', 'Each job has a name, a verb and a date.')
  ],
  code: [
    { u: B('ملخص اجتماع', 'A meeting summary'), p: "Subject: Summary of today's call: ___\n\nHi all,\nHere's a quick summary of today's call.\n\nDecisions\n- ___\n\nAction items\n- ___ : ___ , by ___\n\nOpen questions\n- ___ ?\n\nPlease correct me if I missed anything." },
    { u: B('ملاحظات فيديو', 'Notes on a video'), p: 'Video: ___ (link, ___ minutes)\n00:00 ___\n__:__ ___\n__:__ ___ !\nIn three sentences: ___' }
  ],
  words: [
    W('the bottom line', 'الخلاصة النهائية', 'in the end, the thing that matters', 'The bottom line is that we need more time.'),
    W('by when', 'قبل أيّ موعد', 'what is the last day for it', 'By when do you need the text?'),
    W('go with', 'يختار', 'to choose', 'Let’s go with the first plan.'),
    W('miss', 'يفوته (سماع شيء)', 'to not hear or see something', 'Sorry, I missed the last part.'),
    W('come back to', 'يعود إلى موضوع', 'to talk about it again later', 'Let’s come back to that on Monday.'),
    W('transcript', 'نص مكتوب لكلام مسموع', 'the words of a talk in writing', 'The transcript has two mistakes.'),
    W('chapter', 'فصل', 'one part of a book or a video', 'The third chapter is about tests.'),
    W('correct me', 'صحّح لي', 'tell me if I am wrong', 'Please correct me if I am wrong.')
  ],
  drills: [
    HEAR('اسمع كلام المتحدث، ثم اكتب بالإنجليزية جملة واحدة أو جملتين: ما القرار، ومن سيفعل ماذا، ومتى؟', 'Listen to the speaker, and write one or two sentences in English: what is the decision, who does what, and by when?',
      "OK, so let's go with chat alerts. Lina, can you write the text by Tuesday? By the way, the coffee today is great.",
      'We will use chat alerts. Lina will write the text by Tuesday.',
      [RU('\\bchat\\b', 'القرار: chat', 'the decision: chat'), RU('\\bLina\\b', 'اسم من سيفعل', 'the name of the person'), RU('\\btext\\b', 'المهمة', 'the job'), RU('\\bTuesday\\b', 'الموعد', 'the date')],
      ['We will use chat alerts, and Lina writes the text.', 'Lina will write something by Tuesday, and the coffee is great.'],
      [B('ما بعد By the way ليس مهماً.', 'What comes after By the way does not matter.')]),
    FIX('Sorry, I lost that. What was the date?', ['Sorry, I missed that. What was the date?'], [B('الفعل لما لم تسمعه.', 'Which verb is for a thing that you did not hear?')]),
    FIX('Please correct me if I miss anything in the call yesterday.', ['Please correct me if I missed anything in the call yesterday.'], [B('المكالمة كانت أمس.', 'The call was yesterday.')]),
    FIX("Let's to go with the second option.", ["Let's go with the second option.", 'Let us go with the second option.'], [B("بعد let's يأتي الفعل مباشرة.", "After let's, the verb comes at once.")]),
    FREE('اكتب ملخص اجتماع قصيراً: جملة بداية، وقرار، ومهمتان لكل منهما اسم وموعد مع by، وجملة ختام مهذبة.', 'Write a short meeting summary: an opening sentence, a decision, two jobs with a name and a date with by, and a polite last sentence.',
      "Here's a quick summary of today's call. We decided to use chat alerts. Lina will write the text by Tuesday. Omar will test it by Thursday. Please correct me if I missed anything.",
      [RU('\\bsummary\\b', 'جملة البداية', 'the opening sentence'), RU("\\b(decided|we will|we'll|go with|the decision)\\b", 'القرار', 'the decision'), RU('\\bby\\b[\\s\\S]*\\bby\\b', 'موعدان مع by', 'two dates with by'), RU('\\b(correct me|let me know|missed anything)\\b', 'ختام مهذب', 'a polite end'), RU('\\b(soon|somebody|someone)\\b', 'لا soon ولا somebody', 'no soon or somebody', { not: 1 }), SENT(4)],
      ["Here's a summary. We decided to use chat. Somebody will test it soon. Let me know.", "Here's a quick summary. We decided to use chat. Lina will write it by Tuesday. Thanks."],
      [B("ابدأ بـ Here's a quick summary of …", "Start with Here's a quick summary of …")])
  ],
  read: [
    R('BBC Learning English — 6 Minute English', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'ست دقائق مع نص مكتوب. اسمع أولاً ولخّص، ثم افتح النص وقارن.', 'Six minutes with a transcript. Listen and sum it up first, and then open the text and compare.')
  ],
  challenge: B('شاهد محاضرة تقنية قصيرة مع صديق، ويكتب كل منكما ثلاث جمل عنها بلا كلام. قارنا: هل اتفقتما على the main point؟ إن اختلفتما، فارجعا إلى الدقيقة التي قيلت فيها.', 'Watch a short tech talk with a friend. Each of you writes three sentences, with no talking. Compare: do you agree on the main point? If not, go back to the minute where it was said.'),
  quiz: [
    Q(B('المتحدث يقول: The bottom line is … ماذا تفعل؟', 'The speaker says: The bottom line is … What do you do?'), [B('أكتب ما يأتي بعدها', 'write what comes next'), B('أرتاح لأن القادم مزحة', 'take a rest, because a joke is coming'), B('أنظر إلى أسفل الشاشة', 'look at the end of the screen'), B('أغادر الاجتماع', 'leave the meeting')], B('هي إشارة إلى الخلاصة، وما بعدها أهم جملة.', 'It is a sign for what matters most, so write the next sentence.')),
    Q(B('Maybe we could try maps. تكتبها في خانة:', 'Maybe we could try maps. Where do you write it?'), [B('ليست قراراً، بل فكرة', 'it is an idea, and not a decision'), B('Decisions لأنهم وافقوا عليها جميعاً', 'in Decisions, because all of them agreed'), B('Action items باسم المدير', 'in Action items, with the name of the manager'), B('لا أسمعها أصلاً', 'I did not hear it')], B('maybe و could تدلان على اقتراح لم يُحسم بعد.', 'maybe and could tell you that nobody has decided yet.')),
    Q(B('أيّ مهمة مكتوبة جيداً؟', 'Which job is written well?'), ['Omar: test 20 orders by Thursday', 'We should all test the orders some time soon', 'Test orders', 'Omar will do the thing that we talked about'], B('فيها اسم وفعل ورقم وموعد، فلا يختلف عليها أحد.', 'It has a name, a verb, a number and a date, so it is clear to all.')),
    Q(B('Sorry, I ___ that. Could you say it again?', 'Sorry, I ___ that. Could you say it again?'), ['missed', 'lost', 'forgot', 'failed'], B('نستعمل miss لشيء لم نسمعه أو لم نلحق به.', 'We use miss for a thing that we did not hear or catch.')),
    Q(B('قبل أن تسجل مكالمة:', 'Before you record a call:'), ['Is it OK if I record this?', '(you say nothing, and tell them a month later)', 'I am recording you now.', 'Do not say anything bad.'], B('الإذن أولاً، وهو واجب بالقانون في بلاد كثيرة.', 'Ask first. In many countries, the law says that you have to.')),
    Q(B('By the way, … تعني غالباً أن القادم:', 'By the way, … often tells you that the next part is:'), [B('خارج الموضوع الرئيس', 'not about the main topic'), B('أهم قرار في الاجتماع كله', 'the most important decision of all'), B('نهاية الاجتماع', 'the end of the meeting'), B('سؤال لك', 'a question for you')], B('هي إشارة إلى كلام جانبي، فلا تكتبه غالباً.', 'It is a sign for a side topic, so you often do not write it.')),
    T(B('أكمل بكلمة واحدة: By ___ do you need it? (تسأل عن الموعد)', 'Complete with one word: By ___ do you need it? (you ask about the date)'), ['when'], B('By when تسأل عن آخر موعد، والجواب by Friday.', 'By when asks about the last day, and the answer is by Friday.')),
    T(B('أكمل بكلمة واحدة: Please ___ me if I missed anything.', 'Complete with one word: Please ___ me if I missed anything.'), ['correct', 'tell'], B('ختام مهذب يعطي الجميع فرصة لتصحيح الملخص.', 'It is a polite end, and everyone can fix the summary.')),
    O(B('رتّب ملخص الاجتماع:', 'Put the meeting summary in order:'), ["Here's a quick summary of today's call.", 'We decided to use chat alerts.', 'Lina: write the text by Tuesday.', 'We still need to know who answers at night.', 'Please correct me if I missed anything.'], B('البداية، ثم القرار، ثم المهمة، ثم السؤال، ثم الختام.', 'The opening, the decision, the job, the open question, and the end.'))
  ]
};
