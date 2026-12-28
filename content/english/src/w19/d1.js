const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('بناء العرض', 'Build the talk'),
  goal: B('تبني عرضاً من بداية وثلاث نقاط وخاتمة، وتنتقل بين الشرائح بجملة واضحة، وتجعل عنوان كل شريحة رسالة.', 'Build a talk with a start, three points and an end, move between slides with a clear sentence, and make each slide title a message.'),
  learn: [
    L(B('ثلاثة أجزاء', 'Three parts'),
      B("**1. البداية (دقيقة)**\n- من أنت: Hi, I'm Karim, and I work on the shop's automation.\n- الموضوع: Today I'm going to show you how we made reports faster.\n- لماذا يهمهم: It saves your team an hour a day.\n- الخطة: I have three points, and then we'll have time for questions.\n\n**2. الوسط**: ثلاث نقاط على الأكثر. من سمع سبعاً لا يتذكر منها شيئاً.\n\n**3. الخاتمة**\n- الملخص: So, to sum up, …\n- ما تريده منهم: What I need from you is a yes by Thursday.\n- الشكر: Thank you. Any questions?", "**1. The start (one minute)**\n- Who you are: Hi, I'm Karim, and I work on the shop's automation.\n- The topic: Today I'm going to show you how we made reports faster.\n- Why it matters to them: It saves your team an hour a day.\n- The plan: I have three points, and then we'll have time for questions.\n\n**2. The middle**: three points at most. People who hear seven remember none.\n\n**3. The end**\n- The summary: So, to sum up, …\n- What you want from them: What I need from you is a yes by Thursday.\n- Thanks: Thank you. Any questions?"),
      "Today I'm going to show you how we made the reports faster.",
      B("خمس دقائق عنك وعن شركتك في البداية. الناس يسألون أولاً: ما الفائدة لي؟", '✗ Five minutes about you and your company. The first question in their heads is: what is in it for me?')),
    L(B('عنوان الشريحة رسالة', 'A slide title is a message'),
      B("العنوان جملة كاملة فيها **فعل**، لا اسم عام:\n\n| ضعيف | قوي |\n|---|---|\n| Results | Reports now take 10 minutes |\n| Problem | We copy every order by hand |\n| Next steps | We need one test week in May |\n\nاختبار سريع: اقرأ العناوين وحدها بالترتيب. هل تحكي القصة كلها؟\n\nوالشريحة ليست نصاً تقرؤه: فكرة واحدة، وكلمات قليلة. التفاصيل تقولها أنت، أو تضعها في ورقة توزعها.", "The title is a full sentence with a **verb**, and not a general noun:\n\n| Weak | Strong |\n|---|---|\n| Results | Reports now take 10 minutes |\n| Problem | We copy every order by hand |\n| Next steps | We need one test week in May |\n\nA quick test: read only the titles, in order. Do they tell the full story?\n\nA slide is not a text that you read out: one idea, and few words. You say the details, or you put them on paper and give it to people."),
      'Reports now take ten minutes, and not two hours.',
      B('شريحة مليئة بالنص: الناس يقرؤون، ولا يسمعونك. لا يستطيعون الاثنين معاً.', 'A slide full of text: people read, and do not hear you. They cannot do both.')),
    L(B('انتقل بجملة', 'Move with a sentence'),
      B("- **Let's start with** the problem.\n- **Moving on to** the solution.\n- **This brings me to** my second point: the cost.\n- **As you can see on this slide**, we had 40 errors in May.\n- **I'll come back to this** at the end.\n- **That's all I have.** Any questions?\n\nقل الجملة **قبل** أن تغيّر الشريحة. من يغيّر ثم يصمت ليقرأ، يفقد انتباه الناس.\n\nوبعد **to** في Moving on to و This brings me to يأتي اسم، لا فعل.", "- **Let's start with** the problem.\n- **Moving on to** the solution.\n- **This brings me to** my second point: the cost.\n- **As you can see on this slide**, we had 40 errors in May.\n- **I'll come back to this** at the end.\n- **That's all I have.** Any questions?\n\nSay the sentence **before** you change the slide. If you change it and then stop to read, you lose people.\n\nAfter the **to** in Moving on to and This brings me to, we use a noun, and not a verb."),
      'This brings me to my second point: the cost.',
      B("✗ Moving to talk on the cost. ✓ Moving on to the cost.", '✗ Moving to talk on the cost. ✓ Moving on to the cost.')),
    L(B('أول جملة', 'The first sentence'),
      B("لا تبدأ باعتذار:\n- ✗ Sorry for my English.\n- ✗ I didn't have much time to prepare.\n\nابدأ بشيء يجعلهم يستمعون:\n- **سؤال**: How many of you copied a number by hand this week?\n- **رقم**: Last month, we typed 1,200 orders by hand.\n- **قصة قصيرة**: On Sunday, a client called. His order was lost.\n\nاستعمل رقماً حقيقياً من عملك فقط. وإن سألك أحد من أين هو، فيجب أن تعرف.", "Do not start with an apology:\n- ✗ Sorry for my English.\n- ✗ I didn't have much time to prepare.\n\nStart with something that makes them listen:\n- **A question**: How many of you copied a number by hand this week?\n- **A number**: Last month, we typed 1,200 orders by hand.\n- **A short story**: On Sunday, a client called. His order was lost.\n\nUse only a real number from your work. If somebody asks where it comes from, you must know."),
      'How many of you copied a number by hand this week?',
      B('إن نسيت كلمة، توقف وانظر إلى ملاحظاتك. لا أحد يعرف ما كنت تنوي قوله.', 'If you forget a word, stop and look at your notes. Nobody knows what you planned to say.')),
    L(B('ملاحظات، لا نص', 'Notes, not a script'),
      B("من يحفظ النص كله يتوقف تماماً عندما ينسى كلمة. ومن يقرأ يفقد الناس.\n\nالأفضل: لكل شريحة سطر واحد.\n\n```\nSlide 2 — We copy every order by hand\n1,200 orders / 2 people / 40 errors\n→ next: \"So what did we do?\"\n```\n\n- أول جملة وآخر جملة: احفظهما.\n- الباقي: كلمات مهمة وأرقام.\n- تدرّب بصوت عالٍ ثلاث مرات، مع ساعة. الكلام في رأسك أسرع بكثير منه في الواقع.", "If you learn the whole text, one lost word stops you completely. If you read, you lose people.\n\nBetter: one line for each slide.\n\n```\nSlide 2 — We copy every order by hand\n1,200 orders / 2 people / 40 errors\n→ next: \"So what did we do?\"\n```\n\n- The first and the last sentence: learn them.\n- For the middle: keywords and numbers.\n- Practise out loud three times, with a timer. In your head, a talk is much faster than it really is."),
      'I practised the talk three times, and it takes six minutes.',
      B('وقتك خمس دقائق؟ حضّر أربعاً. الأسئلة والتوقف يأخذان الباقي.', 'You have five minutes? Prepare four. Questions and stops take the rest.'))
  ],
  practice: [
    P('حوّل العناوين إلى رسائل: Costs / The new tool / Errors', 'Turn these titles into messages: Costs / The new tool / Errors',
      'مثل: The tool costs $20 a month. / The new tool sends reports by itself. / We had 40 errors in May.', 'Like: The tool costs $20 a month. / The new tool sends reports by itself. / We had 40 errors in May.'),
    P('اكتب بداية من أربع جمل لعرض عن مشروعك: من أنت، والموضوع، والفائدة لهم، والخطة.', 'Write a start of four sentences for a talk about your project: who you are, the topic, the benefit for them, the plan.',
      'أربع جمل، والثالثة تبدأ بـ It saves you أو It helps you، لا بـ I.', 'Four sentences. The third one starts with It saves you or It helps you, and not with I.'),
    P('أكمل: ___ start with the problem. / Moving ___ to the solution. / This ___ me to the cost.', 'Complete: ___ start with the problem. / Moving ___ to the solution. / This ___ me to the cost.',
      "Let's / on / brings", "Let's / on / brings"),
    P('اكتب خاتمة من ثلاث جمل: الملخص، وطلب واحد فيه موعد، والشكر.', 'Write an end of three sentences: the summary, one request with a date, and thanks.',
      "مثل: So, to sum up, the new flow saves an hour a day. What I need from you is a yes by Thursday. Thank you. Any questions?", "Like: So, to sum up, the new flow saves an hour a day. What I need from you is a yes by Thursday. Thank you. Any questions?"),
    P('اكتب ثلاث بدايات للعرض نفسه: سؤال، ورقم، وقصة من جملتين. أيّها أقوى؟', 'Write three first sentences for the same talk: a question, a number, and a story in two sentences. Which one is the strongest?',
      'البداية الجيدة عن الناس الذين أمامك، لا عن الأداة.', 'A good start is about the people in front of you, and not about the tool.'),
    P('قف وقل البداية بصوتك ثلاث مرات، ومعك ساعة. كم ثانية؟', 'Stand up and say the start three times, with a timer. How many seconds is it?',
      'من 30 إلى 60 ثانية. إن كانت أطول، فاحذف جملة.', '30 to 60 seconds. If it is longer, take one sentence out.')
  ],
  code: [
    { u: B('هيكل عرض من خمس دقائق', 'The shape of a five-minute talk'), p: "Start: Hi, I'm ___ . Today I'm going to show you ___ . It saves you ___ .\nPoint 1 (problem): ___\nPoint 2 (solution): ___\nPoint 3 (result, with a number): ___\nEnd: So, to sum up, ___ . What I need from you is ___ by ___ ." }
  ],
  words: [
    W('presentation', 'عرض تقديمي', 'a talk to a group, often with slides', 'My presentation is five minutes long.'),
    W('slide', 'شريحة', 'one page of a presentation', 'One slide, one idea.'),
    W('presenter', 'مُقدِّم العرض', 'the person who gives the talk', 'The presenter asked a question first.'),
    W('opening', 'البداية، الافتتاح', 'the first part of a talk', 'A good opening is short.'),
    W('closing', 'الخاتمة', 'the last part of a talk', 'Repeat the main idea in your closing.'),
    W('transition', 'انتقال', 'the move from one part to the next', 'Prepare a transition for each slide.'),
    W('handout', 'ورقة توزَّع على الحضور', 'paper or a file that you give to people', 'The details are in the handout.'),
    W('summary', 'ملخص', 'the main points in a few words', 'End with a summary.')
  ],
  drills: [
    SAY('This brings me to my second point: the cost.'),
    FIX('Moving to talk on the solution.', ['Moving on to the solution.', "Let's move on to the solution."], [B('العبارة Moving on to، ثم اسم مباشرة.', 'The phrase is Moving on to, and then a noun.')]),
    FIX('Today I going to show you the new report.', ["Today I'm going to show you the new report.", 'Today I am going to show you the new report.'], [B('ينقص فعل be قبل going to.', 'The verb be is missing before going to.')]),
    WRITE('حوّل العنوان Speed إلى رسالة: التقارير الآن تأخذ 10 دقائق. ابدأ بـ Reports now.', 'Turn the title Speed into a message: today a report is ready in 10 minutes. Start with Reports now, and use the verb take.', ['Reports now take 10 minutes', 'Reports now take 10 minutes.', 'Reports now take ten minutes', 'Reports now take ten minutes.', 'Reports now take only 10 minutes', 'Reports now take only 10 minutes.', 'Reports now take only ten minutes.'],
      [B('كلمة Reports جمع، فالفعل take بلا s.', 'Reports is more than one, so take has no s.')]),
    FREE('اكتب بداية عرض من ثلاث جمل على الأقل: من أنت، وماذا ستعرض، وما الفائدة لهم.', 'Write the start of a talk in three sentences or more: who you are, what you are going to show, and what they get.',
      "Hi, I'm Karim, and I build automations. Today I'm going to show you our new order flow. It saves your team an hour a day.",
      [RU("\\b(i'm|i am|my name is)\\b", 'من أنت', 'who you are'), RU("\\b(today|going to|i'll|i will|want to)\\b", 'ماذا ستعرض', 'what you are going to show'), RU('\\b(you|your)\\b', 'كلمة عن الناس: you أو your', 'a word about the people: you or your'), SENT(3), RU('\\bsorry\\b', 'لا تبدأ باعتذار', 'do not start with an apology', { not: 1 })],
      ['Sorry for my English. I want to talk about a tool. It is good.', "Hi, I'm Karim. This is a tool."],
      [B('الجملة الثالثة عن وقتهم أو عملهم: It saves you…', 'The third sentence is about their time or work: It saves you…')])
  ],
  read: [
    R('TED — Talks', 'https://www.ted.com/talks', 'شاهد أول دقيقة فقط من ثلاثة أحاديث. كيف بدأ كل واحد: سؤال، أم رقم، أم قصة؟', 'Watch only the first minute of three talks. How does each one start: a question, a number or a story?'),
    R('Storytelling with Data', 'https://www.storytellingwithdata.com/', 'اقرأ مقالاً قصيراً، وانقل عنواناً واحداً فيه فعل.', 'Read a short article, and copy one title that has a verb.'),
    R('Cambridge Grammar — Going to', 'https://dictionary.cambridge.org/grammar/british-grammar/going-to', 'راجع I am going to show you قبل أن تكتب البداية.', 'Review I am going to show you before you write your start.')
  ],
  challenge: B('خذ عرضاً قديماً لك أو لشركة تعرفها، وأعد كتابة خمسة عناوين كجمل فيها فعل. اقرأ العناوين وحدها على شخص آخر، واسأله: ما القصة؟', 'Take an old presentation, yours or from a company that you know. Write five of its titles again as sentences with a verb. Read only the titles to another person, and ask: what is the story?'),
  quiz: [
    Q(B('أيّ عنوان أقوى لشريحة؟', 'Which slide title is the strongest?'), ['We copy every order by hand', 'Information about orders and other things', 'Orders', 'The problem'], B('جملة فيها فعل، وتقول الرسالة قبل أن تتكلم أنت.', 'It has a verb, and it gives the message before you speak.')),
    Q(B('___ to the next slide: the cost.', '___ to the next slide: the cost.'), ['Moving on', 'Moving', 'Move in', 'Moved on'], B('العبارة كاملة: Moving on to، ثم اسم الموضوع التالي.', 'The full phrase is Moving on to, and then the noun.')),
    Q(B('أفضل بداية:', 'The best start is:'), ['How many of you copied a number by hand this week?', 'Sorry, my English is bad and I had no time.', 'I will tell you the history of our company since 1998.', 'OK. So. Yes.'], B('سؤال عنهم هم يجعلهم يفكرون معك من أول ثانية.', 'A question about them makes them think with you from the first second.')),
    Q(B('كم نقطة رئيسية في عرض قصير؟', 'How many main points in a short talk?'), [B('ثلاث على الأكثر', 'three at most'), B('سبع، حتى يرى الجميع أنك عملت كثيراً', 'seven, so that everybody sees how much you worked'), B('عشر', 'ten'), B('لا نقاط', 'none')], B('الناس يتذكرون القليل، فاختر ما يهمهم هم.', 'People remember little, so choose what matters to them.')),
    Q(B('متى تقول جملة الانتقال؟', 'When do you say the transition?'), [B('قبل أن تغيّر الشريحة', 'before you change the slide'), B('بعد أن تقرأ الشريحة الجديدة كلها في صمت', 'after you read the full new slide in silence'), B('في آخر العرض', 'at the end of the talk'), B('لا نقولها', 'never')], B('هكذا يعرف الناس ما سيأتي بعد قليل، ولا يقع صمت بينهما.', 'People know what comes next, and there is no silence in between.')),
    Q(B('What I need from you is ___ .', 'What I need from you is ___ .'), ['a yes by Thursday', 'thank you for you', 'to sum up', 'any questions'], B('الخاتمة الجيدة فيها طلب واحد واضح، ومعه موعد.', 'The end has one clear request, with a date.')),
    T(B('أكمل بكلمة واحدة: This ___ me to my second point.', 'Complete with one word: This ___ me to my second point.'), ['brings'], B('العبارة ثابتة: This brings me to، ويأتي بعدها اسم.', 'It is a fixed phrase: This brings me to, and then a noun.')),
    T(B('أكمل بكلمة واحدة: The details are in the ___ : the paper that I gave you.', 'Complete with one word: The details are in the ___ : the paper that I gave you.'), ['handout'], B('الورقة التي نعطيها للناس في العرض اسمها handout.', 'The paper that we hand to people is a handout.')),
    O(B('رتّب أجزاء العرض:', 'Put the parts of the talk in order:'), ["Hi, I'm Karim.", 'I have three points.', "Let's start with the problem.", 'So, to sum up, it saves an hour a day.', 'Any questions?'], B('التعريف، ثم الخطة، ثم النقاط، ثم الملخص، ثم الأسئلة.', 'Who you are, the plan, the points, the summary, the questions.'))
  ]
};
