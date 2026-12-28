const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('احكِ قصتك بطريقة STAR', 'Tell your story with STAR'),
  goal: B('تجيب عن Tell me about a time بقصة قصيرة مرتبة من أربعة أجزاء، وتعرّف بنفسك في دقيقة، وتتكلم عن نقطة ضعف بصدق.', 'Answer Tell me about a time with a short story in four parts, introduce yourself in a minute, and talk about a weakness honestly.'),
  learn: [
    L(B('الأجزاء الأربعة', 'The four parts'),
      B("- **S**ituation: أين ومتى، في جملة. Last year, I helped a small clinic.\n- **T**ask: ماذا كان عليك. They were losing bookings, and I had to find out why.\n- **A**ction: ماذا فعلت **أنت**. وهو أطول جزء. First, I checked the logs. Then I …\n- **R**esult: ماذا حدث، وماذا تعلمت. Lost bookings fell from ten a week to one.\n\nالمدة: من دقيقة إلى دقيقتين.\n\nالأسئلة التي تطلب قصة تبدأ بـ:\n- Tell me about a time when …\n- Give me an example of …\n- Describe a situation where …", "- **S**ituation: where and when, in a sentence. Last year, I helped a small clinic.\n- **T**ask: what you had to do. They were losing bookings, and I had to find out why.\n- **A**ction: what **you** did. This is the longest part. First, I checked the logs. Then I …\n- **R**esult: what happened, and what you learned. Lost bookings fell from ten a week to one.\n\nIt takes one to two minutes.\n\nQuestions that ask for a story start with:\n- Tell me about a time when …\n- Give me an example of …\n- Describe a situation where …"),
      'They were losing bookings, and I had to find out why.',
      B('أكثر الناس يقفون طويلاً عند Situation، ويصلون إلى Action متعبين. جملتان تكفيان.', 'Most people stay too long in the situation, and arrive tired at the action. Two sentences are enough.')),
    L(B('أزمنة القصة', 'The tenses of a story'),
      B("- **ما كان يحدث في الخلفية**: past continuous. They **were losing** bookings.\n- **ما حدث**: past simple. I **checked** the logs and **found** the error.\n- **ما حدث قبل ذلك**: past perfect. Somebody **had changed** the time zone.\n- **النتيجة الباقية**: present perfect. It **has worked** well since then.\n\nقصة كاملة:\nThe form **was failing** at night. I **checked** the logs. Somebody **had changed** the server time. I **corrected** it, and it **has worked** since then.\n\nإن شككت، فاستعمل الماضي البسيط. قصة بسيطة وصحيحة تكفي.", "- **What was going on in the background**: past continuous. They **were losing** bookings.\n- **What happened**: past simple. I **checked** the logs and **found** the error.\n- **What happened before that**: past perfect. Somebody **had changed** the time zone.\n- **A result that is still true**: present perfect. It **has worked** well since then.\n\nA full story:\nThe form **was failing** at night. I **checked** the logs. Somebody **had changed** the server time. I **corrected** it, and it **has worked** since then.\n\nNot sure? Use the past simple. A simple and correct story is enough."),
      'Somebody had changed the server time, so I corrected it.',
      B('had + التصريف الثالث لما سبق فقط. لا تضعه في كل جملة.', 'Use had and the third form only for what came before. Do not put it in every sentence.')),
    L(B('أنا، لا نحن', 'I, and not we'),
      B("المقابلة عنك أنت. إن قلت we طول الوقت، سألوك: What did **you** do?\n\n- **We** had a problem with the server. (الموقف: مقبول)\n- **I** wrote a script that found the slow query. (عملك)\n- **My colleague** tested it. (صدق عن غيرك)\n\nأفعال تُظهر دورك:\n- I **was responsible for** the database.\n- I **suggested** that we test it at night.\n- I **worked with** two developers.\n- I **took over** the project in June.\n\nالصدق عن عمل الآخرين يجعلك تبدو أقوى، لا أضعف.", "The interview is about you. If you say we all the time, they ask: What did **you** do?\n\n- **We** had a problem with the server. (the situation: fine)\n- **I** wrote a script that found the slow query. (your work)\n- **My colleague** tested it. (honest about others)\n\nVerbs that show your part:\n- I **was responsible for** the database.\n- I **suggested** that we test it at night.\n- I **worked with** two developers.\n- I **took over** the project in June.\n\nWhen you are honest about the work of others, you look stronger, and not weaker."),
      'I wrote the script, and my colleague tested it.',
      B('في السيرة لا نكتب responsible for، وفي الكلام هي طبيعية تماماً.', 'We do not write responsible for in a CV. When you speak, it is completely natural.')),
    L(B('عرّف بنفسك', 'Tell me about yourself'),
      B("دقيقة واحدة، بثلاثة أزمنة:\n1. **الآن**: I build automations for small shops.\n2. **قبل**: I started two years ago, when I automated my own reports. Since then, I've built ten workflows.\n3. **بعد ذلك**: Now I'm looking for a team where I can learn from other developers. That's why this role interests me.\n\nليس مطلوباً: أين وُلدت، وكل المدارس، وكل الوظائف.\n\nاحفظ أول جملة وآخر جملة، وتكلم في الوسط بحرية. ثم توقف. الصمت الآن دورهم.", "One minute, in three times:\n1. **Now**: I build automations for small shops.\n2. **Before**: I started two years ago, when I automated my own reports. Since then, I've built ten workflows.\n3. **Next**: Now I'm looking for a team where I can learn from other developers. That's why this role interests me.\n\nThey do not need: where you were born, every school, every job.\n\nLearn the first and the last sentence, and speak freely in the middle. Then stop. The silence is their turn."),
      "I started two years ago, and since then, I've built ten workflows.",
      B('✗ My name is…, I am 30 years old, I am married. ابدأ بعملك.', '✗ My name is…, I am 30 years old, I am married. Start with your work.')),
    L(B('القوة والضعف', 'Strengths and weaknesses'),
      B("**قوة + مثال**:\nI'm **good at** breaking a big problem into small steps. For example, …\nبعد good at يأتي اسم أو فعل بـ ing.\n\n**ضعف حقيقي + ما تفعله**:\nI **used to** say yes to everything. **Now I** estimate the time first, and say no earlier.\n\n- **used to** + فعل: عادة قديمة انتهت.\n\n✗ I work too hard. ✗ I am a perfectionist. سمعوها ألف مرة، ولا يصدقها أحد.\n✗ نقطة ضعف هي أساس الوظيفة: I don't like code.\n\nنقطة ضعف صادقة لمتعلم: My spoken English is still slower than my writing, so I practise every day.", "**A strength and an example**:\nI'm **good at** breaking a big problem into small steps. For example, …\nAfter good at we use a noun or a verb in ing.\n\n**A real weakness and what you do about it**:\nI **used to** say yes to everything. **Now I** estimate the time first, and say no earlier.\n\n- **used to** + a verb: an old habit that is over.\n\n✗ I work too hard. ✗ I am a perfectionist. They have heard it a thousand times, and nobody believes it.\n✗ A weakness that is the heart of the job: I don't like code.\n\nAn honest one for a learner: My spoken English is still slower than my writing, so I practise every day."),
      'I used to say yes to everything, but now I estimate the time first.',
      B("✗ I'm good in solving problems. ✓ I'm good at solving problems.", "✗ I'm good in solving problems. ✓ I'm good at solving problems."))
  ],
  practice: [
    P('أيّ جزء من STAR: I had to finish it by Friday. / Errors fell by half. / I rewrote the form. / In May, our shop moved to a new system.', 'Which part of STAR is it: I had to finish it by Friday. / Errors fell by half. / I rewrote the form. / In May, our shop moved to a new system.',
      'Task / Result / Action / Situation', 'Task / Result / Action / Situation'),
    P('اكتب قصة STAR عن خطأ أصلحته في هذه الرحلة. جملة، ثم جملة، ثم ثلاث، ثم اثنتان.', 'Write a STAR story about a mistake that you corrected in this journey: one sentence, one, three, and then two.',
      'أطول جزء هو Action، وكله بـ I. وآخر جملة فيها ما تعلمته.', 'The longest part is the action, all with I. The last sentence says what you learned.'),
    P('was/were + ing أم الماضي أم had: The site (fail) when I (arrive). Somebody (delete) a file the night before.', 'was/were + ing, the past, or had: The site (fail) when I (arrive). Somebody (delete) a file the night before.',
      'was failing / arrived / had deleted', 'was failing / arrived / had deleted'),
    P('عرّف بنفسك في 60 ثانية وسجّلها. ثلاث فقرات: الآن، وقبل، وبعد ذلك.', 'Introduce yourself in 60 seconds, and record it. Three parts: now, before, next.',
      'أقل من 75 ثانية، وليس فيها عمرك ولا أسماء مدارسك.', 'Under 75 seconds, with no age and no names of schools.'),
    P('اكتب نقطة قوة مع مثال، ونقطة ضعف مع ما تفعله الآن.', 'Write a strength with an example, and a weakness with what you do now.',
      'مثل: I’m good at explaining things. For example, … / I used to skip tests. Now I write them first.', 'Like: I’m good at explaining things. For example, … / I used to skip tests. Now I write them first.'),
    P('حوّل we إلى I حيث كان العمل عملك فقط: We had a slow page. We found the query. We tested it with Mona.', 'Change we to I only where the work was yours: We had a slow page. We found the query. We tested it with Mona.',
      'We had a slow page. I found the query. Mona and I tested it.', 'We had a slow page. I found the query. Mona and I tested it.')
  ],
  code: [
    { u: B('قصة STAR', 'A STAR story'), p: 'S: In ___ , ___ .\nT: I had to ___ .\nA: First, I ___ . Then I ___ . After that, I ___ .\nR: In the end, ___ . I learned that ___ .' }
  ],
  words: [
    W('background', 'خلفية', 'your past work and studies', 'My background is in sales.'),
    W('responsible for', 'مسؤول عن', 'it is your job to look after it', 'I was responsible for the reports.'),
    W('achieve', 'يحقق', 'to reach a goal after work', 'We achieved our goal in June.'),
    W('challenge', 'تحدٍّ', 'something hard that tests you', 'The biggest challenge was time.'),
    W('strength', 'نقطة قوة', 'something that you do well', 'My strength is testing.'),
    W('weakness', 'نقطة ضعف', 'something that you do not do well yet', 'Be honest about one weakness.'),
    W('collaborate', 'يتعاون', 'to work together', 'I collaborated with two designers.'),
    W('take over', 'يتولى بعد غيره', 'to start to do the work of another person', 'I took over the project in June.')
  ],
  drills: [
    SAY('I used to say yes to everything.'),
    FIX("I'm good in solving problems.", ["I'm good at solving problems.", 'I am good at solving problems.'], [B('أيّ حرف جر مع good في المهارات؟', 'Which preposition goes with good for a skill?')]),
    FIX('Somebody has changed the time before I arrived.', ['Somebody had changed the time before I arrived.'], [B('شيء سبق شيئاً آخر في الماضي.', 'One thing happened before another one in the past.')]),
    WRITE('قل إن عليك أن تعرف السبب (في الماضي). ابدأ بـ I had to واستعمل find out why.', 'In your story, you needed to learn the reason. Start with I had to, and use find out.', ['I had to find out why.', 'I had to find out the reason.', 'I had to find out why it happened.', 'I had to find out what happened.'],
      [B('had to ثم الفعل الأصلي.', 'had to and then the base verb.')]),
    FREE('احكِ قصة STAR قصيرة في أربع جمل أو أكثر عن مشكلة حللتها. يجب أن يظهر ما فعلته أنت، والنتيجة.', 'Tell a short STAR story in four sentences or more, about a problem that you solved. It must show what you did, and the result.',
      'Last year, a clinic was losing bookings. I had to find out why. First, I checked the logs, and then I corrected the form. In the end, lost bookings fell from ten a week to one.',
      [RU('\\b(last|in (january|february|march|april|may|june|july|august|september|october|november|december|20\\d\\d)|when|ago|once|yesterday)\\b', 'متى حدث ذلك', 'when it happened'), RU('\\bI (had to|needed to|wanted to|was responsible|was asked)\\b', 'مهمتك: I had to', 'your task: I had to'), RU('\\b(first|then|after that|next)\\b', 'خطوات بترتيب', 'steps in order'), RU('\\b(in the end|as a result|finally|so now|since then|learned|learnt|fell|dropped|saved|faster|works)\\b', 'النتيجة أو ما تعلمته', 'the result, or what you learned'), SENT(4)],
      ['We had a problem and we solved it. It was good.', 'Last year, I had to repair a form. I did it.'],
      [B('اسأل نفسك: متى؟ ماذا كان عليّ؟ ماذا فعلت؟ ماذا حدث؟', 'Ask yourself: When? What did I have to do? What did I do? What happened?')])
  ],
  read: [
    R('National Careers Service — The STAR method', 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method', 'اقرأ What STAR stands for والمثال.', 'Read What STAR stands for, and the example.'),
    R('Tech Interview Handbook — Behavioral interviews', 'https://www.techinterviewhandbook.org/behavioral-interview/', 'اقرأ How to prepare، وانقل ثلاثة أسئلة.', 'Read How to prepare, and copy three questions.'),
    R('Cambridge Grammar — Used to and be used to', 'https://dictionary.cambridge.org/grammar/british-grammar/be-used-to', 'عبارتان متشابهتان بمعنيين مختلفين. اقرأ الأمثلة.', 'Two phrases that look the same, with different meanings. Read the examples.')
  ],
  challenge: B('جهّز خمس قصص STAR: مشكلة تقنية، وخطأ ارتكبته، وعمل مع آخرين، وموعد ضيق، وشيء تعلمته وحدك. سطر واحد لكل جزء. هذه الخمس تجيب عن أغلب أسئلة القصص.', 'Prepare five STAR stories: a technical problem, a mistake that you made, work with other people, a short deadline, and something that you learned alone. Write one line for each part. These five answer most story questions.'),
  quiz: [
    Q(B('أطول جزء في قصة STAR:', 'The longest part of a STAR story is:'), ['Action', 'Situation, with every detail of the place', 'Task', 'Title'], B('هم يريدون أن يعرفوا ماذا فعلت أنت، وكيف فكرت.', 'They want to know what you did, and how you think.')),
    Q(B('The server ___ when I arrived. (كان في وسط العطل)', 'The server ___ when I arrived. (the problem was going on)'), ['was failing', 'has failed', 'fails', 'is failing'], B('شيء كان مستمراً في الخلفية عندما حدث شيء آخر.', 'It was going on in the background when another thing happened.')),
    Q(B('I found that somebody ___ the file the day before.', 'I found that somebody ___ the file the day before.'), ['had deleted', 'has deleted', 'deletes', 'was delete'], B('الحذف سبق وصولي، وكلاهما ماضٍ، فنستعمل had.', 'It happened before I found it, and both are past: had.')),
    Q(B('سألوك: What did you do? وأنت كنت تقول we. السبب:', 'You said we all the time, and they ask: What did you do? Why?'), [B('لم يظهر دورك أنت', 'your own part was not clear'), B('لأن we خطأ في القواعد', 'because we is a grammar mistake'), B('لا يحبون الفرق', 'they do not like teams'), B('القصة قصيرة', 'the story is short')], B('المقابلة عنك، فقل I لما فعلته، واذكر زملاءك بصدق.', 'The interview is about you: say I for your work, and be honest about others.')),
    Q(B('أفضل جواب عن نقطة ضعف:', 'The best answer about a weakness:'), ['I used to skip tests. Now I write them first.', 'I work too hard, and I am too perfect.', 'I have no weakness.', 'I do not like computers.'], B('ضعف حقيقي، ومعه خطوة واضحة تفعلها الآن لتصلحه.', 'It is a real weakness, with a step that you take now.')),
    Q(B("I'm good ___ explaining things.", "I'm good ___ explaining things."), ['at', 'in', 'on', 'for'], B('مع المهارات نقول good at، ثم الفعل بـ ing.', 'For skills we say good at, and then the verb in ing.')),
    T(B('أكمل بكلمة واحدة: I ___ to work at night. (عادة قديمة انتهت)', 'Complete with one word: I ___ to work at night. (an old habit that is over)'), ['used'], B('used to مع الفعل الأصلي: كان يحدث، ولم يعد.', 'used to and the base verb: it was true, and now it is not.')),
    T(B('ما الكلمة التي يبدأ بها حرف R في STAR؟', 'What does the R in STAR stand for?'), ['Result', 'Results'], B('النتيجة: ماذا حدث في الآخر، وماذا تعلمت.', 'The result: what happened in the end, and what you learned.')),
    O(B('رتّب القصة:', 'Put the story in order:'), ['Last year, a clinic was losing bookings.', 'I had to find out why.', 'I checked the logs and corrected the form.', 'Lost bookings fell to one a week.'], B('الموقف، ثم المهمة، ثم ما فعلته، ثم النتيجة.', 'The situation, the task, what you did, and the result.'))
  ]
};
