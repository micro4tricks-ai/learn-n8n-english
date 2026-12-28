const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('الفكرة الرئيسية أولاً', 'The main idea first'),
  goal: B('تتوقع موضوع الفيديو قبل أن تشغّله، وتلتقط فكرته من أول مرة، وتفهم أول كلمات الذكاء الاصطناعي.', 'Guess the topic of a video before you press play, get the main idea the first time, and understand the first AI words.'),
  learn: [
    L(B('ثلاث مرات، ولكل مرة هدف', 'Three times, and each time has a goal'),
      B("1. **الأولى**: بلا توقف وبلا ترجمة. اسأل: What is it about? واكتب جملة واحدة.\n2. **الثانية**: توقّف كلما أردت، واكتب الأسماء والأرقام.\n3. **الثالثة**: مع **English subtitles**، لتتأكد مما فاتك.\n\nلماذا لا نبدأ بالنص المكتوب؟ لأنك ستقرأ ولن تستمع.\n\nفي البداية تكفي **ثلاث دقائق** من الفيديو. ثلاث دقائق ثلاث مرات أنفع لك من فيلم كامل لا تفهمه.", "1. **The first time**: do not stop, and do not translate. Ask: What is it about? Then write one sentence.\n2. **The second time**: stop when you like, and write the names and numbers.\n3. **The third time**: with **English subtitles**, to check what you missed.\n\nWhy not start with the text? You would read, and you would not listen.\n\nAt the beginning, **three minutes** of a video are enough. Three minutes three times help you more than a full film that you do not understand."),
      'I listen once for the main idea, and then again for the details.',
      B('الترجمة العربية أسفل الشاشة تريحك، لكنها توقف تدريب الأذن. اخترها إنجليزية.', 'Subtitles in your own language feel easy, but your ear stops working. Choose English ones.')),
    L(B('قبل أن تشغّل: توقّع', 'Before you press play: guess'),
      B("العنوان والصورة يعطيانك نصف الكلمات. خذ عنوان **How we cut our API costs by 40%**:\n- **We'll probably hear** numbers and dollars.\n- **They might talk about** caching.\n- **I expect to hear**: request, token, limit, plan.\n\nاكتب خمس كلمات تتوقعها، ثم ضع علامة أمام ما سمعته منها. الأذن تلتقط الكلمة التي تنتظرها أسرع.\n\n**might** تعني: ممكن، ولست متأكداً. وبعدها الفعل الأصلي بلا to.", "The title and the picture give you half of the words. Take the title **How we cut our API costs by 40%**:\n- **We'll probably hear** numbers and dollars.\n- **They might talk about** caching.\n- **I expect to hear**: request, token, limit, plan.\n\nWrite five words that you expect, and tick the ones that you hear. Your ear catches a word faster when it is waiting for it.\n\n**might** means that it is possible, but you are not sure. The base verb comes next, with no to."),
      'The title says API costs, so they might talk about tokens and limits.',
      B('✗ They might to talk. بعد might الفعل الأصلي مباشرة: might talk.', '✗ They might to talk. After might we go directly to the base verb: might talk.')),
    L(B('أول كلمات الذكاء الاصطناعي', 'The first AI words'),
      B("- **model**: البرنامج الذي تعلّم من نصوص كثيرة، ويتوقع الكلمة التالية.\n- **prompt**: ما تكتبه له. You **write** a prompt.\n- **output**: ما يعيده. The **output** was too long.\n- **context window**: كم من النص يستطيع أن يرى في المرة الواحدة. نقيسها بالـ tokens.\n- **hallucination**: جواب خاطئ يقوله بثقة. The model **made up** a function.\n- **accuracy**: كم مرة يصيب. The **accuracy** went up to 92%.\n\nالفعل **predict** يتكرر في كل فيديو عن هذا الموضوع: يتوقع.", "- **model**: a program that learned from a lot of text, and guesses the next word.\n- **prompt**: what you write to it. You **write** a prompt.\n- **output**: what it gives back. The **output** was too long.\n- **context window**: how much text it can see at one time. We count it in tokens.\n- **hallucination**: a wrong answer that sounds sure. The model **made up** a function.\n- **accuracy**: how often it is right. The **accuracy** went up to 92%.\n\nThe verb **predict** is in every video about this topic: to say what will come next."),
      'The model predicts the next word, and the prompt tells it what you want.',
      B('كلمة token هنا قطعة من كلمة. وفي الأسبوع 5 كانت مفتاح دخول. الموضوع يحدد المعنى.', 'Here a token is a piece of a word. In week 5 it was a key for logging in. The topic tells you which one.')),
    L(B('بعد حرف الجر: ing', 'After a preposition: ing'),
      B("بعد **of, for, in, at, by, about, without, before, after** يأتي الفعل بـ ing:\n- This video is **about building** an agent.\n- You can learn **by listening**.\n- **Before asking** the model, check the data.\n- Don't copy the code **without reading** it.\n- I'm good **at finding** bugs.\n\nانتبه إلى **to**: هي حرف جر في look forward **to seeing**، وليست كذلك في want **to see**.", "After **of, for, in, at, by, about, without, before, after** the verb takes ing:\n- This video is **about building** an agent.\n- You can learn **by listening**.\n- **Before asking** the model, check the data.\n- Don't copy the code **without reading** it.\n- I'm good **at finding** bugs.\n\nBe careful with **to**: it is a preposition in look forward **to seeing**, but not in want **to see**."),
      'You can learn a lot by listening for ten minutes a day.',
      B('✗ without to read / ✗ for build. القاعدة نفسها: without reading, for building.', '✗ without to read / ✗ for build. The rule is the same: without reading, for building.')),
    L(B('اكتب الفكرة في جملة واحدة', 'Write the idea in one sentence'),
      B("- **The video is about** how models guess the next word.\n- **It explains why** long prompts cost more.\n- **It shows how to** test an answer.\n\nاختبر جملتك: لو قرأها شخص لم يشاهد الفيديو، هل يعرف موضوعه؟\n- ✗ The video is about AI. (واسعة جداً)\n- ✗ He says 40% at minute 3. (تفصيل)\n- ✓ It explains how one team cut its costs with shorter prompts.\n\nبعد how و why في هذه الجمل نعود إلى ترتيب الخبر: how it **works**، وليس how does it work.", "- **The video is about** how models guess the next word.\n- **It explains why** long prompts cost more.\n- **It shows how to** test an answer.\n\nTest your sentence: if somebody did not watch the video, do they know the topic now?\n- ✗ The video is about AI. (too wide)\n- ✗ He says 40% at minute 3. (a detail)\n- ✓ It explains how one team cut its costs with shorter prompts.\n\nIn these sentences, how and why take the normal order: how it **works**, and not how does it work."),
      'It explains how one team cut its costs with shorter prompts.',
      B('✗ It explains how does it work. قل: It explains how it works.', '✗ It explains how does it work. Say: It explains how it works.'))
  ],
  practice: [
    P('عنوان فيديو: "Why your chatbot forgets". اكتب خمس كلمات تتوقع أن تسمعها، وجملة بـ might.', 'A video title: "Why your chatbot forgets". Write five words that you expect to hear, and one sentence with might.',
      'مثل: model, message, context window, token, memory. They might talk about the context window.', 'Like: model, message, context window, token, memory. They might talk about the context window.'),
    P('أصلح: a video about build agents / You learn by to listen. / It might to be slow. / It explains how does it work.', 'Correct these: a video about build agents / You learn by to listen. / It might to be slow. / It explains how does it work.',
      'a video about building agents / You learn by listening. / It might be slow. / It explains how it works.', 'a video about building agents / You learn by listening. / It might be slow. / It explains how it works.'),
    P('أيّها فكرة رئيسية، وأيّها تفصيل؟ The speaker used Python 3.13. / Tests help you change code without fear. / The demo starts at minute 6.', 'Which one is a main idea, and which ones are details? The speaker used Python 3.13. / Tests help you change code without fear. / The demo starts at minute 6.',
      'الفكرة الرئيسية: Tests help you change code without fear. والباقي تفاصيل.', 'The main idea: Tests help you change code without fear. The other two are details.'),
    P('اشرح كل كلمة في جملة قصيرة من عندك: prompt / output / hallucination', 'Explain each word in a short sentence of your own: prompt / output / hallucination',
      'مثل: A prompt is what you write to the model. The output is what it gives back. A hallucination is a wrong answer that sounds sure.', 'Like: A prompt is what you write to the model. The output is what it gives back. A hallucination is a wrong answer that sounds sure.'),
    P('شغّل أول ثلاث دقائق من الفيديو في أول رابط قراءة، بلا توقف. اكتب جملة تبدأ بـ It explains how.', 'Play the first three minutes of the video in the first reading link, and do not stop. Write a sentence that starts with It explains how.',
      'مثل: It explains how a language model builds an answer by guessing the next word again and again.', 'Like: It explains how a language model builds an answer by guessing the next word again and again.'),
    P('شغّل الدقائق نفسها مرة ثانية وتوقّف كلما أردت. اكتب أربع كلمات لم تلتقطها في المرة الأولى.', 'Play the same minutes a second time, and stop when you like. Write four words that you missed the first time.',
      'لا يوجد جواب واحد. الهدف أن تكون القائمة أقصر في المرة الثالثة.', 'There is no single answer. The goal is a shorter list the third time.')
  ],
  code: [
    { u: B('ورقة قبل الفيديو وبعده', 'A page for before and after a video'), p: 'Title: ___\nI expect to hear: ___, ___, ___, ___, ___\nMain idea: It explains ___.\nI still do not understand: ___' }
  ],
  words: [
    W('prompt', 'ما تكتبه للنموذج', 'the text that you write to an AI model', 'A short prompt is often enough.'),
    W('model', 'نموذج ذكاء اصطناعي', 'a program that learned from data', 'This model is small and fast.'),
    W('output', 'ما يعيده البرنامج', 'what a program gives back', 'Check the output before you use it.'),
    W('context window', 'أكبر نص يراه النموذج', 'how much text a model can see at one time', 'The file is bigger than the context window.'),
    W('hallucination', 'جواب مختلق بثقة', 'a wrong answer from a model that sounds sure', 'That link was a hallucination.'),
    W('accuracy', 'دقة الإجابات', 'how often something is right', 'We measure the accuracy every week.'),
    W('subtitles', 'نص مكتوب أسفل الفيديو', 'the words on the screen of a video', 'Turn on the English subtitles.'),
    W('speaker', 'متحدث', 'the person who is talking', 'The speaker is very clear.')
  ],
  drills: [
    SAY('The model predicts the next word from the text before it.'),
    HEAR('اضغط **استمع**. ستسمع بداية فيديو قصيرة. لا تكتب كل شيء: اكتب ملاحظات فيها موضوع الفيديو، وعدد النصائح، ومدة الفيديو بالدقائق.', 'Press **Listen**. You will hear the start of a short video. Do not write everything: write notes with the topic, how many tips there are, and how many minutes the video takes.',
      'Hi everyone. In this video, I will show you how to write better prompts. I have 4 tips for you, and the video takes about 9 minutes.',
      'topic: how to write better prompts\n4 tips\n9 minutes',
      [RU('\\bprompts?\\b', 'موضوع الفيديو', 'the topic of the video'), RU('\\b(4|four)\\b', 'عدد النصائح', 'the number of tips'), RU('\\b(9|nine)\\b', 'عدد الدقائق', 'the number of minutes')],
      ['a video about AI, 4 tips', 'better prompts, 5 tips, 9 minutes'],
      [B('استمع مرة للموضوع فقط، ثم مرة للرقمين.', 'Listen once for the topic only, and then again for the two numbers.'), B('الموضوع يأتي بعد how to write.', 'The topic comes after how to write.')]),
    FIX('This video is about build a small agent.', ['This video is about building a small agent.'], [B('about حرف جر، فيأتي بعده الفعل بـ ing.', 'about is a preposition, so the verb after it takes ing.')]),
    WRITE('قل إن الفيديو يشرح كيف يعمل النموذج. استخدم It explains و how و the model works.', 'Say that the video tells you how the model works. Use It explains, how and the model works.', ['It explains how the model works.'],
      [B('It explains ثم how ثم ترتيب الخبر: الفاعل ثم الفعل.', 'It explains, then how, and then the normal order: subject and verb.')], { spot: [SP('how does', 'بعد It explains how نعود إلى ترتيب الخبر، بلا does.', 'After It explains how we use the normal order, with no does.')] }),
    HEAR('اضغط **استمع**. المتحدث يقول مشكلة وسببها وحلاً لها. اكتب الثلاثة في كلمات قليلة.', 'Press **Listen**. The speaker gives a problem, its reason and a solution. Write the three in a few words.',
      'Sometimes the chatbot forgets your first message. This happens because the context window is full. The solution is to start a new chat with a short summary.',
      'problem: forgets the first message\nreason: context window is full\nsolution: new chat + short summary',
      [RU('\\b(forgets?|forgot|forgetting)\\b', 'المشكلة: ماذا يفعل الـ chatbot؟', 'the problem: what does the chatbot do?'), RU('\\bcontext window\\b|\\bwindow (is )?full\\b', 'السبب: ما الذي امتلأ؟', 'the reason: what is full?'), RU('\\bnew chat\\b|\\bsummary\\b', 'الحل: بماذا تبدأ؟', 'the solution: what do you start with?')],
      ['the chatbot is slow, start a new chat', 'it forgets the first message, solution: a new chat'],
      [B('السبب يأتي بعد because، والحل بعد The solution is.', 'The reason comes after because, and the solution after The solution is.')])
  ],
  read: [
    R('3Blue1Brown — Large Language Models explained briefly', 'https://www.3blue1brown.com/lessons/mini-llm/', 'الفيديو ومعه نص الدرس. استمع أولاً، ثم اقرأ ما فاتك.', 'The video, and the text of the lesson. Listen first, and then read what you missed.'),
    R('YouTube Help — Manage caption settings', 'https://support.google.com/youtube/answer/100078', 'شغّل النص الإنجليزي على الشاشة، وغيّر حجمه.', 'Turn on the English text on the screen, and change its size.'),
    R('BBC Learning English — 6 Minute English', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'حلقات من ست دقائق. اختر واحدة، واكتب فكرتها في جملة.', 'Episodes of six minutes. Choose one, and write its idea in one sentence.')
  ],
  challenge: B('اختر ثلاثة فيديوهات من عناوينها فقط. توقّع لكل واحد خمس كلمات، ثم استمع إلى أول دقيقتين. كم كلمة من الخمس سمعت؟', 'Choose three videos only by their titles. Write five words that you expect for each one, and then listen to the first two minutes. How many of the five did you hear?'),
  quiz: [
    Q(B('في أول مرة تستمع فيها:', 'The first time you listen, you:'), [B('لا أتوقف، وأبحث عن الموضوع', 'do not stop, and look for the topic'), B('أتوقف عند كل كلمة جديدة وأكتب ترجمتها كاملة', 'stop at each new word and write a full translation of it'), B('أقرأ النص أولاً', 'read the text first'), B('أكتب كل الأرقام', 'write all the numbers')], B('الموضوع أولاً. التفاصيل تصبح أسهل عندما تعرف عن ماذا يتكلم.', 'First the topic. Details are easier when you know what it is about.')),
    Q(B('They ___ talk about prices, but I am not sure.', 'They ___ talk about prices, but I am not sure.'), ['might', 'might to', 'are might', 'must to'], B('كلمة might تعني: ممكن. وبعدها الفعل الأصلي بلا to.', 'might means possible. The base verb comes next with no to.')),
    Q(B('النموذج أعطاك اسم مكتبة لا وجود لها. هذا:', 'The model gave you the name of a library that does not exist. This is:'), ['a hallucination', 'a context window of the library', 'an accuracy', 'a subtitle'], B('جواب خاطئ يبدو واثقاً. تحقّق دائماً من المصدر.', 'A wrong answer that sounds sure. Always check the source.')),
    Q(B('Read the docs before ___ the model.', 'Read the docs before ___ the model.'), ['asking', 'to ask', 'ask', 'asked to'], B('كلمة before هنا حرف جر، فيأتي بعدها الفعل بـ ing.', 'before is a preposition here, so the verb takes ing.')),
    Q(B('أيّ جملة تصلح فكرة رئيسية؟', 'Which sentence can be a main idea?'), ['It explains why small prompts are cheaper.', 'It is a video about AI and computers and many other things.', 'It is 9 minutes long.', 'The speaker is from India.'], B('تقول ما يشرحه الفيديو بالضبط، لا تفصيلاً ولا كلمة عامة.', 'It says what the video explains, and not a detail or a wide word.')),
    Q(B('أفضل نص على الشاشة لتدريب الأذن، في المرة الثالثة:', 'The best subtitles for training your ear, the third time:'), [B('إنجليزي', 'English'), B('بلغتي، من أول مرة وحتى آخر الفيديو', 'in my language, from the first minute to the last'), B('بلا صوت', 'with no sound'), B('لغة ثالثة', 'a third language')], B('ترى الكلمة وتسمعها معاً، فتعرف شكل ما فاتك.', 'You see the word and hear it together, so you learn what you missed.')),
    T(B('أكمل بكلمة واحدة: The text that you write to a model is a ___ .', 'Complete with one word: The text that you write to a model is a ___ .'), ['prompt'], B('كلمة prompt: ما تطلبه من النموذج مكتوباً.', 'A prompt is what you ask the model for, in writing.')),
    T(B('أكمل بـ ing: You can learn by ___ (listen).', 'Complete with ing: You can learn by ___ (listen).'), ['listening'], B('بعد by نستخدم ing لنقول كيف نفعل شيئاً ما.', 'After by we use ing to say how we do something.')),
    O(B('رتّب الخطوات:', 'Put the steps in order:'), ['Read the title and guess', 'Listen for the main idea', 'Listen again and take notes', 'Check with English subtitles'], B('التوقع، ثم الفكرة، ثم التفاصيل، ثم التأكد من النص.', 'Guess, then the idea, then the details, and then check with the text.'))
  ]
};
