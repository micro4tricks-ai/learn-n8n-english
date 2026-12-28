const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('السرعة واللهجات', 'Speed and accents'),
  goal: B('تضبط السرعة ثم ترفعها، وتسمع الكلمات الصغيرة التي تختفي، وتتعامل مع لهجات مختلفة، وتكمل عندما تضيع منك كلمة.', 'Set the speed and then raise it, hear the small words that almost disappear, work with different accents, and keep going when you miss a word.'),
  learn: [
    L(B('اضبط السرعة ثم ارفعها', 'Set the speed, and then raise it'),
      B("في أغلب المشغّلات زر **Playback speed**:\n1. ابدأ بـ **0.75x** إن كان المتحدث سريعاً جداً.\n2. أعد المقطع نفسه بـ **1x**.\n3. وعندما تفهم أكثر من 80% منه، جرّب **1.25x** مرة واحدة. بعدها تبدو 1x بطيئة.\n\nلا تبقَ على 0.75x: زملاؤك لا يملكون هذا الزر.\n\nنقول: **slow it down**، **speed it up**، **go back ten seconds**، **skip the intro**.\n\nونقرأ 0.75x: zero point seven five، أو three quarters speed.", "Most players have a **Playback speed** button:\n1. Start with **0.75x** if the speaker is very fast.\n2. Play the same part again at **1x**.\n3. When you understand more than 80% of it, try **1.25x** once. After that, 1x sounds slow.\n\nDo not stay at 0.75x: your colleagues do not have this button.\n\nWe say: **slow it down**, **speed it up**, **go back ten seconds**, **skip the intro**.\n\nWe read 0.75x as zero point seven five, or three quarters speed."),
      'Slow it down first, and then play the same part at normal speed.',
      B('الرقم 80% هنا علامة سهلة تساعدك على القرار، وليس قياساً علمياً.', 'The 80% here is an easy sign that helps you to decide, and not a scientific number.')),
    L(B('الكلمات الصغيرة تختفي', 'The small words almost disappear'),
      B("في الكلام العادي تُنطق الكلمات المهمة بقوة، وتصبح الصغيرة قصيرة جداً:\n- **What do you** want? تُسمع مثل whaddya.\n- **a cup of** tea: حرف f يكاد يختفي.\n- **I'm going to** test it: قد تسمع gonna.\n- **Turn‿it‿off**: ثلاث كلمات كأنها واحدة.\n\nلا تبحث عن كل كلمة. ابحث عن الاسم والفعل والرقم، والكلمات الصغيرة تعرفها من القواعد.\n\nوفي الكتابة تبقى كما هي: going to، وليس gonna.", "In normal speech the important words are strong, and the small ones become very short:\n- **What do you** want? sounds like whaddya.\n- **a cup of** tea: the f almost disappears.\n- **I'm going to** test it: you may hear gonna.\n- **Turn‿it‿off**: three words that sound like one.\n\nDo not look for every word. Look for the noun, the verb and the number, and grammar gives you the small ones.\n\nIn writing nothing changes: going to, and not gonna."),
      "I'm going to turn it off and test it again.",
      B('إن لم تسمع to أو of فهذا لا يعني أن المتحدث أخطأ. أنت سمعتها قصيرة فقط.', 'If you do not hear to or of, the speaker did not make a mistake. It was only very short.')),
    L(B("can أم can't؟", "can or can't?"),
      B("خطأ واحد في السمع يقلب المعنى:\n- We can **FIX** it today. (الضغط على fix، و can قصيرة: k'n)\n- We **CAN'T** fix it today. (الضغط على can't)\n\nأي أن **الضغط** يخبرك، لا حرف t. فحرف t في الأمريكية يكاد لا يُسمع.\n\nوإن لم تتأكد فاسأل بلا حرج:\n- Sorry, **can or cannot**?\n- **So it's possible today, right?**\n\nوعندما تتكلم أنت عن شيء مهم قل **cannot** كاملة.", "One hearing mistake changes everything:\n- We can **FIX** it today. (fix is strong, and can is short: k'n)\n- We **CAN'T** fix it today. (can't is strong)\n\nSo the **strong word** tells you, and not the letter t. In American English you almost do not hear that t.\n\nIf you are not sure, just ask:\n- Sorry, **can or cannot**?\n- **So it's possible today, right?**\n\nWhen you say something important yourself, use the full word **cannot**."),
      "We can't fix it today, but we can test it tomorrow.",
      B('هذا السؤال القصير أرخص من يوم عمل كامل على فهم خاطئ.', 'This short question is cheaper than a full day of work on a wrong idea.')),
    L(B('كلمة واحدة، وأكثر من نطق', 'One word, more than one sound'),
      B("- **data**: day-ta أو da-ta\n- **router**: في أمريكا row-ter غالباً، وفي بريطانيا roo-ter\n- **schedule**: في أمريكا sked-jool، وفي بريطانيا shed-yool غالباً\n- **Z**: في أمريكا zee، وفي بريطانيا zed\n- **water**: تسمع t في لهجات، وصوتاً أقرب إلى d في الأمريكية\n\nلا توجد لهجة صحيحة وأخرى خاطئة، والهدف أن تُفهم. اختر واحدة لنطقك، ودرّب أذنك على كثير منها: فريقك قد يكون من خمسة بلدان.", "- **data**: day-ta or da-ta\n- **router**: mostly row-ter in America, and roo-ter in Britain\n- **schedule**: sked-jool in America, and often shed-yool in Britain\n- **Z**: zee in America, and zed in Britain\n- **water**: some accents have a clear t, and the American one sounds more like a d\n\nThere is no right or wrong accent. The goal is to be understood. Choose one for your own voice, and train your ear with many: your team may come from five countries."),
      'My schedule is full on Monday, but the data will be ready.',
      B("✗ I don't understand your accent. قل: Sorry, could you say that again a bit more slowly?", "✗ I don't understand your accent. Say: Sorry, could you say that again a bit more slowly?")),
    L(B('ضاعت كلمة؟ أكمل. ثم كرّر الظل', 'You missed a word? Keep going. Then shadow'),
      B("**أثناء الاستماع**: كلمة لم تفهمها قد تتكرر، وقد يشرحها المتحدث. اكتب علامة ? وأكمل. من يتوقف عندها يفقد الجملة التالية أيضاً.\n\n**بعده، shadowing** (من الأسبوع 2) لخمس جمل:\n1. شغّل جملة وأوقف.\n2. كرّرها بالسرعة والنغمة نفسيهما.\n3. تكلّم مع المتحدث في الوقت نفسه.\n\nوكلمات n8n أصعب، ستسمعها في الفيديوهات المتقدمة:\n- **polling**: يسأل كل فترة: هل من جديد؟\n- **mapping**: ربط حقل بحقل.\n- **idempotent**: لو تكرر التنفيذ بقيت النتيجة نفسها.\n- **sub-workflow**: workflow يستدعيه workflow آخر.", "**While you listen**: a word that you missed may come back, or the speaker may explain it. Write a ? and keep going. If you stop there, you lose the next sentence too.\n\n**After it, shadowing** (from week 2) with five sentences:\n1. Play one sentence, and stop.\n2. Repeat it with the same speed and music.\n3. Speak together with the speaker.\n\nAnd some harder n8n words from advanced videos:\n- **polling**: it asks again and again: is there something new?\n- **mapping**: joining one field to another.\n- **idempotent**: if it runs twice, the result is the same.\n- **sub-workflow**: a workflow that another workflow calls."),
      'If I miss a word, I write a question mark and keep going.',
      B('idempotent تُنطق غالباً eye-dem-PO-tent. ابحث عنها في YouGlish، واسمع أكثر من شخص.', 'Many people say idempotent as eye-dem-PO-tent. Look it up on YouGlish, and hear more than one person.'))
  ],
  practice: [
    P('شغّل المقطع نفسه لدقيقة واحدة ثلاث مرات: 0.75x ثم 1x ثم 1.25x. اكتب كم فهمت من كل مرة تقريباً.', 'Play the same minute three times: 0.75x, 1x and 1.25x. Write about how much you understood each time.',
      'لا يوجد جواب واحد. قارن 1x بعد 1.25x: هل صارت أسهل؟', 'There is no single answer. Play it at 1x again after 1.25x: is it easier now?'),
    P('اكتب هذا الكلام كما يُكتب في العمل: "Whaddya wanna do? I’m gonna turn it off."', 'Write this as people write it at work: "Whaddya wanna do? I’m gonna turn it off."',
      'What do you want to do? I am going to turn it off.', 'What do you want to do? I am going to turn it off.'),
    P("سجّل صوتك: We can fix it. / We can't fix it. ثم اسمعه غداً: هل تعرف أيّهما قلت؟", "Record your voice: We can fix it. / We can't fix it. Listen tomorrow: can you tell which one you said?",
      "الأولى: FIX قوية. والثانية: CAN'T قوية.", "In the first one FIX is strong. In the second one CAN'T is strong."),
    P('افتح YouGlish، وابحث عن schedule، ثم اختر US ثم UK. اسمع ثلاثة أشخاص من كل واحدة، واكتب الفرق.', 'Open YouGlish and look for schedule. Choose US, and then UK. Hear three people from each one, and write the difference.',
      'في أمريكا تبدأ بصوت sk، وفي بريطانيا كثيراً ما تبدأ بصوت sh.', 'In America it starts with sk, and in Britain it often starts with sh.'),
    P('اختر خمس جمل من فيديو، وكرّرها بطريقة الظل ثلاث مرات. سجّل المرة الأولى والثالثة.', 'Choose five sentences from a video, and shadow them three times. Record the first time and the third time.',
      'قارن بينهما: هل توقفت في الأماكن نفسها التي توقف فيها المتحدث؟', 'Compare them: did you stop in the same places as the speaker?'),
    P('زميلك قال رقماً بسرعة ولم تفهمه. اطلب الإعادة بثلاث طرق مهذبة.', 'A colleague said a number very fast, and you missed it. Ask for it again in three polite ways.',
      "مثل: Sorry, could you say that again a bit more slowly? / Did you say fifteen or fifty? / Sorry, I missed the number.", "Like: Sorry, could you say that again a bit more slowly? / Did you say fifteen or fifty? / Sorry, I missed the number.")
  ],
  code: [
    { u: B('اطلب الإعادة', 'Ask to hear it again'), p: 'Sorry, could you say that again a bit more slowly?\nDid you say ___ or ___?\nSo we can ___, right?' }
  ],
  words: [
    W('playback', 'تشغيل الصوت أو الفيديو', 'when a sound or video plays', 'Change the playback speed.'),
    W('fluent', 'يتكلم بطلاقة', 'able to speak easily', 'She is fluent in three languages.'),
    W('temperature', 'مقدار العشوائية في النموذج', 'how random the answers of a model are', 'Use a low temperature for facts.'),
    W('bias', 'انحياز', 'when a result is unfair to one side', 'The training data has a bias.'),
    W('polling', 'سؤال متكرر عن الجديد', 'asking again and again if there is something new', 'Polling every minute is enough.'),
    W('mapping', 'ربط الحقول', 'joining a field to another field', 'The mapping of the name is wrong.'),
    W('idempotent', 'نتيجته واحدة لو تكرر', 'with the same result if it runs twice', 'Make this step idempotent.'),
    W('sub-workflow', 'workflow يستدعيه آخر', 'a workflow that another one calls', 'Put these steps in a sub-workflow.')
  ],
  drills: [
    SAY("What do you want to do about it?"),
    HEAR("اضغط **استمع**. ما الذي يستطيعون فعله اليوم، وما الذي لا يستطيعون؟ اكتب سطرين: today: … و not today: …", "Press **Listen**. What can they do today, and what can't they do? Write two lines: today: … and not today: …",
      "We can fix the login today. We can't change the reports before Thursday, and we can't send the emails today.",
      'today: fix the login\nnot today: reports (before Thursday), emails',
      [RU('\\blogin\\b', 'ما يستطيعون فعله اليوم', 'what they can do today'), RU('\\breports?\\b', 'أول شيء لا يستطيعونه', "the first thing that they can't do"), RU('\\bemails?\\b', 'ثاني شيء لا يستطيعونه', "the second thing that they can't do"), RU('^today:[^\\n]*\\b(reports?|emails?)\\b', 'السطر الأول فيه الممكن فقط', 'the first line has only what is possible', { not: 1 })],
      ['today: reports\nnot today: login, emails', 'today: login'],
      [B("انتبه إلى الكلمة القوية: fix أم can't؟", "Listen for the strong word: is it fix or can't?")]),
    WRITE('اطلب الإعادة ببطء. استخدم Could you و say that again و more slowly.', 'Ask the person to repeat, and not so fast. Use Could you, say that again and more slowly.', ['Could you say that again more slowly?', 'Could you say that again more slowly, please?', 'Could you please say that again more slowly?', 'Could you say that again a bit more slowly?', 'Sorry, could you say that again more slowly?'],
      [B('Could you ثم say that again ثم more slowly.', 'Could you, then say that again, and then more slowly.')]),
    FIX("I gonna test it again tomorrow.", ["I'm going to test it again tomorrow.", 'I am going to test it again tomorrow.'], [B('في الكتابة نكتب الشكل الكامل، ومعه am.', 'In writing we use the full form, and it needs am.')]),
    HEAR('اضغط **استمع** ثم **استمع ببطء**. اكتب: كل كم دقيقة يسأل البرنامج، ولماذا هذا بطيء، والحل.', 'Press **Listen**, and then **Listen slowly**. Write: how often the program asks, why this is a problem, and the solution.',
      "Right now, we're polling the shop every 10 minutes, so new orders come in late. I'd like to use a webhook, because the shop can call us at once.",
      'polling every 10 min → orders late\nsolution: webhook',
      [RU('\\b(10|ten)\\b', 'كل كم دقيقة؟', 'how often?'), RU('\\b(late|slow|delay(ed)?)\\b', 'المشكلة: كيف تصل الطلبات؟', 'the problem: how do the orders come in?'), RU('\\bweb ?hooks?\\b', 'الحل: ماذا يريد أن يستعمل؟', 'the solution: what do they want to use?')],
      ['polling every 2 minutes, webhook', 'orders are late, every 10 minutes'],
      [B('الحل يأتي بعد I’d like to use.', "The solution comes after I'd like to use.")])
  ],
  read: [
    R('YouTube Help — Speed up or slow down videos', 'https://support.google.com/youtube/answer/7509567', 'اقرأ الخطوات، وجرّب السرعات على مقطع واحد.', 'Read the steps, and try the speeds on one short part.'),
    R('YouGlish', 'https://youglish.com/', 'ابحث عن data و router و idempotent، واسمع كل كلمة من ثلاثة أشخاص.', 'Look for data, router and idempotent, and hear each word from three people.'),
    R('Changelog — podcast', 'https://changelog.com/podcast', 'بودكاست للمبرمجين. استمع إلى أول خمس دقائق من حلقة، بلا توقف.', 'A podcast for developers. Listen to the first five minutes of one episode, and do not stop.')
  ],
  challenge: B('استمع إلى ثلاثة متحدثين من ثلاثة بلدان يتكلمون عن الموضوع نفسه، خمس دقائق لكل واحد. من كان أسهل؟ واكتب صوتاً واحداً ينطقه كل منهم بطريقته.', 'Listen to three speakers from three countries about the same topic, five minutes each. Who was the easiest? Write one sound that each of them says in a different way.'),
  quiz: [
    Q(B('المتحدث سريع جداً. ماذا تفعل أولاً؟', 'The speaker is very fast. What do you do first?'), [B('أبطئ المقطع، ثم أعيده بالسرعة العادية', 'I slow it down, and then play it at normal speed'), B('أبقى على السرعة البطيئة في كل فيديو طوال السنة', 'I stay at the slow speed for every video, all year'), B('أقرأ ترجمة عربية', 'I read a translation'), B('أترك الإنجليزية', 'I give up English')], B('البطء خطوة قصيرة، والهدف هو السرعة العادية.', 'The slow speed is a short step, and normal speed is the goal.')),
    Q(B('We can FIX it today. الكلمة القوية هي fix. المعنى:', 'We can FIX it today. The strong word is fix. This means:'), [B('الإصلاح ممكن', 'it is possible'), B('الإصلاح غير ممكن قبل يوم غد', 'it is not possible before tomorrow'), B('الإصلاح تم', 'it is done'), B('لا أحد يعرف', 'nobody knows')], B("لو كان النفي مقصوداً لكانت can't هي الكلمة القوية.", "In the negative, can't would be the strong word.")),
    Q(B('سمعت gonna. كيف تكتبها في إيميل؟', 'You hear gonna. How do you write it in an email?'), ['going to', 'gone to the', 'gonna', 'go on a'], B('gonna شكل منطوق، وفي الكتابة المهنية نكتبها كاملة.', 'gonna is a spoken form. In writing at work we use the full one.')),
    Q(B('لم تفهم كلمة في منتصف الفيديو، في المرة الأولى:', 'The first time you listen, you miss a word in the middle:'), [B('أكتب ? وأكمل', 'I write ? and keep going'), B('أوقف الفيديو وأفتح القاموس وأقرأ كل المعاني', 'I stop and read all the meanings in a dictionary'), B('أبدأ من جديد', 'I start again'), B('أغلقه', 'I close it')], B('قد تتكرر الكلمة أو يشرحها المتحدث بعد لحظات.', 'The word may come back, or the speaker may explain it soon.')),
    Q(B('برنامج يسأل الخادم كل دقيقة: هل من جديد؟ هذا:', 'A program asks the server every minute if there is something new. This is:'), ['polling', 'fluent', 'mapping the fields', 'bias'], B('كلمة polling: نسأل مرة بعد مرة بدل أن ننتظر إشارة.', 'polling: we ask again and again, and do not wait for a signal.')),
    Q(B('خطوة idempotent نُفذت مرتين بالخطأ. النتيجة:', 'An idempotent step ran twice by mistake. The result is:'), [B('كأنها نُفذت مرة واحدة', 'the same as if it ran once'), B('طلبان وفاتورتان ورسالتان للعميل', 'two orders, two invoices and two emails'), B('خطأ دائماً', 'always an error'), B('لا شيء محفوظ', 'nothing is saved')], B('التكرار لا يغيّر النتيجة، ولهذا نحب هذه الخطوات.', 'Running it again changes nothing, and that is why we like such steps.')),
    T(B('أكمل بكلمة واحدة: Could you say that again a bit more ___ ?', 'Complete with one word: Could you say that again a bit more ___ ?'), ['slowly'], B('نصف الفعل say، فنستخدم الظرف slowly لا slow.', 'It describes the verb say, so we use slowly and not slow.')),
    T(B('أكمل بكلمة واحدة: The video is too fast. ___ it down.', 'Complete with one word: The video is too fast. ___ it down.'), ['slow'], B('الفعل slow down ينفصل: slow it down، أي اجعله أبطأ.', 'slow down can split: slow it down means make it slower.')),
    O(B('رتّب تدريب الظل:', 'Put the shadowing steps in order:'), ['Play one sentence', 'Stop the video', 'Repeat it with the same speed', 'Speak together with the speaker'], B('اسمع، ثم أوقف، ثم كرّر، ثم تكلم معه في الوقت نفسه.', 'Listen, stop, repeat, and then speak at the same time.'))
  ]
};
