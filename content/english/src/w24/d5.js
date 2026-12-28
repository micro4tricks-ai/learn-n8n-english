const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('أين وصلت؟ قياس صادق وخطة', 'Where are you now? An honest check and a plan'),
  goal: B('تقارن نفسك اليوم بأول أسبوع، وتعرف ما تستطيعه وما لا تستطيعه بعد، وتضع خطة واقعية للأشهر الستة القادمة، وتتكلم عن يومك بسهولة.', 'Compare yourself today with week 1, know what you can do and what you cannot do yet, make a real plan for the next six months, and talk easily about your day.'),
  learn: [
    L(B('قارن بالدليل لا بالشعور', 'Compare with proof, and not with a feeling'),
      B("افتح ملفاتك القديمة، وضعها بجانب الجديدة:\n- أول تسجيل لصوتك، وتسجيل اليوم **للنص نفسه**.\n- أول README كتبته، وآخر واحد.\n- فيديو فهمت نصفه في الشهر الأول: كم تفهم الآن؟\n\nلغة المقارنة:\n- I **used to** translate every word. Now I **don't**.\n- I can **now** follow a talk **without** subtitles.\n- I'm **much better at** writing **than** speaking.\n- I **still** find phone calls hard.\n\n**still** = ما زال. و **not … yet** = ليس بعد: I **can't** follow fast films **yet**.\n\nyet تقول إنك ستصل.", "Open your old files, and put them next to the new ones:\n- Your first voice recording, and one from today with **the same text**.\n- The first README that you wrote, and the last one.\n- A video that you half understood in month 1: how much do you understand now?\n\nHow to compare:\n- I **used to** translate every word. Now I **don't**.\n- I can **now** follow a talk **without** subtitles.\n- I'm **much better at** writing **than** speaking.\n- I **still** find phone calls hard.\n\n**still** = it goes on. **not … yet** = not until now: I **can't** follow fast films **yet**.\n\nyet says that you will."),
      "I can't follow fast films yet, but I can follow a talk.",
      B('الشعور يخدع. من يتقدم يرى أخطاءه أكثر، فيظن أنه يتأخر.', 'Feelings are wrong here. When you get better, you see more of your mistakes, and think that you are getting worse.')),
    L(B('ماذا تعني المستويات؟', 'What do the levels mean?'),
      B("**CEFR** مقياس أوروبي من ستة مستويات: A1, A2, B1, B2, C1, C2.\n- **A1–A2**: جمل بسيطة عن الحياة اليومية.\n- **B1**: تتدبر أمرك في السفر والعمل المعتاد.\n- **B2**: تناقش موضوعاً تعرفه بوضوح ودون جهد كبير.\n- **C1–C2**: لغة مرنة ودقيقة في كل المواضيع.\n\nهذا المسار **لا يمنحك مستوى ولا شهادة**. الأرقام تختلف بين المهارات: قد تقرأ B2 وتتكلم B1.\n\nلتعرف: اختبار مجاني مثل EF SET يعطيك تقديراً. وإن طلبت جهة شهادة، فاسألها عن الاختبار الذي تقبله قبل أن تدفع.", "**CEFR** is a European scale with six levels: A1, A2, B1, B2, C1, C2.\n- **A1–A2**: simple sentences about daily life.\n- **B1**: you manage in travel and normal work.\n- **B2**: you discuss a topic that you know, clearly and with little trouble.\n- **C1–C2**: free and exact language on all topics.\n\nThis track **does not give you a level or a certificate**. Skills are different too: you may read at B2, and speak at B1.\n\nTo find out, a free test such as EF SET gives you an idea. If somebody asks you for a certificate, ask which test they accept before you pay."),
      'I read at a higher level than I speak.',
      B('لا تكتب C1 في سيرتك لأنك أنهيت مساراً. اكتب ما قاسه اختبار، أو صف ما تستطيعه.', 'Do not write C1 in your CV because you finished a course. Write what a test measured, or say what you can do.')),
    L(B('تكلم عن يومك', 'Talk about your day'),
      B("الإنجليزية ليست للعمل فقط. جمل تحتاجها كل يوم:\n- I **do the laundry** on Fridays. (غسل الملابس)\n- I **do the dishes**. / I **make** dinner. / I **make** the bed.\n- I need to **buy groceries**. (طعام البيت)\n- The **forecast** says it'll rain.\n- My phone is **running out of** battery.\n- I **take** my kids **to** school.\n- I **get up** at six, and I **go to bed** at eleven.\n\n**do** أم **make**؟\n- **do** للأعمال: do homework, do the shopping, do exercise\n- **make** لما تصنعه: make tea, make a list, make a mistake, make a decision", "English is not only for work. Sentences for every day:\n- I **do the laundry** on Fridays. (I wash my clothes)\n- I **do the dishes**. / I **make** dinner. / I **make** the bed.\n- I need to **buy groceries**. (food for the home)\n- The **forecast** says it'll rain.\n- My phone is **running out of** battery.\n- I **take** my kids **to** school.\n- I **get up** at six, and I **go to bed** at eleven.\n\n**do** or **make**?\n- **do** for work: do homework, do the shopping, do exercise\n- **make** for what you create: make tea, make a list, make a mistake, make a decision"),
      'I made a list, and then I did the shopping.',
      B('✗ I did a mistake. ✓ I made a mistake. ✗ I make my homework. ✓ I do my homework.', '✗ I did a mistake. ✓ I made a mistake. ✗ I make my homework. ✓ I do my homework.')),
    L(B('خطة للأشهر الستة القادمة', 'A plan for the next six months'),
      B("هدف جيد يقول ماذا ومتى وكيف تعرف:\n\n✗ I want to improve my English.\n✓ **By the end of** March, **I'll** record a five-minute demo **without** reading.\n\nثم عادة صغيرة لكل مهارة:\n- **Listening**: 15 minutes, on the way to work\n- **Speaking**: two recordings a week\n- **Reading**: one article, every morning\n- **Writing**: three sentences about my day\n\n**اربطها بشيء تفعله أصلاً**: After my coffee, I read one article.\n\nفاتك يوم؟ **Don't miss two in a row.** (لا تفوّت يومين متتاليين)", "A good goal says what, when, and how you will know:\n\n✗ I want to improve my English.\n✓ **By the end of** March, **I'll** record a five-minute demo **without** reading.\n\nThen a small habit for each skill:\n- **Listening**: 15 minutes, on the way to work\n- **Speaking**: two recordings a week\n- **Reading**: one article, every morning\n- **Writing**: three sentences about my day\n\n**Join it to something that you already do**: After my coffee, I read one article.\n\nYou missed a day? **Don't miss two in a row.**"),
      "By the end of March, I'll record a demo without reading.",
      B('عشر دقائق كل يوم أقوى من ثلاث ساعات يوم الجمعة.', 'Ten minutes every day are stronger than three hours on Friday.')),
    L(B('بالمستقبل: will be doing و will have done', 'The future: will be doing and will have done'),
      B("- **will + فعل**: قرار أو توقع. I**'ll test** it tomorrow.\n- **will be + ing**: في وسط الحدث وقتها. At nine, I**'ll be driving**.\n- **will have + تصريف ثالث**: سيكون قد انتهى قبل ذلك الوقت. **By** June, I**'ll have finished** 30 weeks.\n\n**by** + وقت هي علامة will have:\n- **By** the end of the year, I**'ll have built** six projects.\n\nوفي العمل:\n- I**'ll be working** from home tomorrow.\n- We**'ll have moved** all the data by Friday.", "- **will + verb**: a decision or what you expect. I**'ll test** it tomorrow.\n- **will be + ing**: in the middle of it at that time. At nine, I**'ll be driving**.\n- **will have + third form**: it will be finished before that time. **By** June, I**'ll have finished** 30 weeks.\n\n**by** and a time is the sign for will have:\n- **By** the end of the year, I**'ll have built** six projects.\n\nAt work:\n- I**'ll be working** from home tomorrow.\n- We**'ll have moved** all the data by Friday."),
      "By June, I'll have finished thirty weeks.",
      B('✗ By June, I finish 30 weeks. ✓ By June, I’ll have finished 30 weeks.', '✗ By June, I finish 30 weeks. ✓ By June, I’ll have finished 30 weeks.'))
  ],
  practice: [
    P('سجّل اليوم نص أول تسجيل عندك، واسمع الاثنين. اكتب ثلاثة فروق.', 'Record the text of your first recording again, and listen to both. Write three differences.',
      'مثل: fewer pauses, clearer endings, still fast at the end', 'Like: fewer pauses, clearer endings, still fast at the end'),
    P('اكتب خمس جمل: used to مرتين، و still مرة، و yet مرتين.', 'Write five sentences: used to twice, still once, and yet twice.',
      'مثل: I used to be afraid of calls. I still speak slowly. I can’t follow films yet.', 'Like: I used to be afraid of calls. I still speak slowly. I can’t follow films yet.'),
    P('do أم make؟ ___ the laundry / ___ a mistake / ___ exercise / ___ a decision / ___ the shopping', 'do or make? ___ the laundry / ___ a mistake / ___ exercise / ___ a decision / ___ the shopping',
      'do / make / do / make / do', 'do / make / do / make / do'),
    P('أصلح الهدف: I want to improve my English.', 'Make this goal better: I want to improve my English.',
      'فيه: ماذا، ومتى (By …)، وكيف تعرف.', 'It has what, when (By …), and how you will know.'),
    P('أكمل: At 10 tomorrow, I (fly) to Dubai. / By Friday, we (move) all the data.', 'Complete: At 10 tomorrow, I (fly) to Dubai. / By Friday, we (move) all the data.',
      "I'll be flying / we'll have moved", "I'll be flying / we'll have moved"),
    P('احكِ يومك أمس في عشر جمل، بصوتك، عن البيت لا عن العمل.', 'Tell the story of your day yesterday in ten sentences, aloud: about home, and not about work.',
      'فيها do و make و get up و go to bed.', 'It has do, make, get up and go to bed.')
  ],
  code: [
    { u: B('أين وصلت', 'Where I am now'), p: 'I used to ___ . Now I ___ .\nI can now ___ without ___ .\nI still find ___ hard.\nI can\'t ___ yet.\nProof: ___ (file or recording)' },
    { u: B('خطتي', 'My plan'), p: "By the end of ___ , I'll ___ .\nI'll know because ___ .\nAfter ___ (something I already do), I ___ for ___ minutes.\nIf I miss a day, I ___ ." }
  ],
  words: [
    W('habit', 'عادة', 'something that you do often', 'Reading is a good habit.'),
    W('chores', 'أعمال البيت', 'small jobs in the home', 'We share the chores.'),
    W('get up', 'ينهض من السرير', 'to leave your bed', 'I get up at six.'),
    W('in a row', 'على التوالي', 'one after the other', 'I studied ten days in a row.'),
    W('groceries', 'مشتريات الطعام للبيت', 'food that you buy for the home', 'I need to buy groceries.'),
    W('laundry', 'غسيل الملابس', 'clothes that you wash', 'I do the laundry on Fridays.'),
    W('without', 'بدون', 'not with', 'I can watch it without subtitles.'),
    W('level', 'مستوى', 'how good you are at something', 'My reading level is higher.')
  ],
  drills: [
    SAY("By June, I'll have finished thirty weeks."),
    HEAR('اضغط **استمع**. شخص يحكي عن يومه. اكتب: متى يستيقظ، وماذا يفعل بعد القهوة، وماذا يفعل مساءً.', 'Press **Listen**. A person talks about their day. Write when they get up, what they do after coffee, and what they do in the evening.',
      'I get up at half past five. After my coffee, I read one article. In the evening, I do the dishes and call my mother.',
      '5:30, reads an article, does the dishes and calls their mother',
      [RU('\\b5[:. ]?30\\b|half past (5|five)|five[ -]thirty', 'وقت الاستيقاظ', 'when they get up'), RU('\\b(reads?|reading|article)\\b', 'بعد القهوة', 'after coffee'), RU('\\b(dishes|calls?|calling|mother|mom|mum)\\b', 'في المساء', 'in the evening')],
      ['4:30, reads, dishes', '5:30, runs, dishes'],
      [B('half past five: بعد الخامسة بنصف ساعة.', 'half past five is thirty minutes after five.')]),
    FIX('I did a mistake in the report.', ['I made a mistake in the report.'], [B('do أم make مع mistake؟', 'Is it do or make with mistake?')]),
    FIX('By Friday, we will move all the data already.', ["By Friday, we'll have moved all the data.", 'By Friday, we will have moved all the data.', 'By Friday, we will have already moved all the data.', "By Friday, we'll have already moved all the data."], [B('سيكون قد انتهى قبل الجمعة: will have + تصريف ثالث.', 'It will be finished before Friday: will have and the third form.')]),
    FREE('اكتب أين أنت الآن وخطتك: شيء كنت تفعله، وشيء تستطيعه الآن، وشيء لا تستطيعه بعد (yet)، وهدف له موعد (By …).', 'Write where you are now, and your plan: something that you used to do, something that you can do now, something that you cannot do yet, and a goal with a date (By …).',
      "I used to translate every word. Now I can follow a talk without subtitles. I can't follow fast films yet. By the end of March, I'll record a five-minute demo without reading.",
      [RU('\\bused to\\b', 'used to', 'used to'), RU('\\bI can\\b|\\bcan now\\b|\\bnow I\\b', 'ما تستطيعه الآن', 'what you can do now'), RU('\\byet\\b', 'yet', 'yet'), RU('\\bby (the end of |next )?\\w+', 'موعد: By …', 'a date: By …'), RU("\\b(I'll|I will|we'll|we will)\\b", 'هدف: I will', 'a goal: I will'), SENT(4)],
      ['I want to improve my English. I will study hard.', "I used to be bad. Now I'm good."],
      [B('جملة لكل جزء، من قالب «أين وصلت».', 'One sentence for each part. Use the model Where I am now.')])
  ],
  read: [
    R('EF SET', 'https://www.efset.org/', 'اختبار مجاني للقراءة والاستماع، ومنه نسخ أطول تقيس مهارات أكثر. اقرأ عنه، وأدّه إن أردت: قد يطلب حساباً لحفظ النتيجة.', 'A free test of reading and listening, with longer ones for more skills. Read about it, and take it if you like: it may ask for an account to save your result.'),
    R('BBC Learning English — Choose your level', 'https://www.bbc.co.uk/learningenglish/', 'اختر المستوى الذي يناسبك في الاستماع، لا الذي تتمناه.', 'Choose the level that fits your listening, and not the one that you wish for.')
  ],
  challenge: B('اكتب رسالة إلى نفسك تفتحها بعد ستة أشهر، من 150 كلمة: ما الذي تستطيعه اليوم، وما الذي يخيفك، وثلاثة أشياء ستكون قد أنهيتها (will have). ضع موعداً في تقويمك لتفتحها.', 'Write a letter to yourself of 150 words, and open it in six months: what you can do today, what you are afraid of, and three things that you will have finished. Put a date in your calendar to open it.'),
  quiz: [
    Q(B("I can't follow fast films ___ .", "I can't follow fast films ___ ."), ['yet', 'still', 'already', 'anymore'], B('مع النفي وتوقع أن يحدث لاحقاً نضع yet في الآخر.', 'With a negative, when we expect it later, we put yet at the end.')),
    Q(B('I ___ find phone calls hard. (ولم يتوقف هذا)', 'I ___ find phone calls hard. (this has not stopped)'), ['still', 'yet', 'anymore', 'ever'], B('still معناها ما زال، ومكانها قبل الفعل الرئيسي.', 'still means that it goes on, and it comes before the main verb.')),
    Q(B('Everyone ___ mistakes.', 'Everyone ___ mistakes.'), ['makes', 'does', 'do', 'is doing'], B('mistake مع make دائماً، و homework مع do.', 'It is always make a mistake, and do homework.')),
    Q(B('أنهيت هذا المسار. ماذا تكتب عن مستواك في السيرة؟', 'You finished this track. What do you write about your level in a CV?'), [B('ما قاسه اختبار معروف، أو ما تستطيع فعله', 'what a known test measured, or what you can do'), B('C2 لأنك أنهيته', 'C2, because you finished it'), B('expert in English', 'expert in English'), B('مستوى أعلى قليلاً مما عندك', 'a level a bit higher than yours')], B('المسار يدرّبك، ولا يمنح شهادة، وسيظهر الفرق في المقابلة.', 'The track trains you, but gives no certificate. The interview will show it.')),
    Q(B('أفضل هدف:', 'The best goal is:'), ["By the end of March, I'll record a five-minute demo.", 'I want to be good at English.', 'I will study a lot.', 'English is my dream.'], B('فيه شيء محدد وموعد، فتعرف هل وصلت أم لا.', 'It has an exact thing and a date, so you know when you are there.')),
    Q(B('At nine tomorrow, I ___ , so call me at ten.', 'At nine tomorrow, I ___ , so call me at ten.'), ["'ll be driving", "'ll have drive", 'drive', 'drove'], B('سأكون في وسط القيادة وقتها: will be مع ing.', 'I will be in the middle of it then: will be with ing.')),
    T(B("أكمل بكلمة واحدة: By June, I'll have ___ the course. (finish)", "Complete with one word: By June, I'll have ___ the course. (finish)"), ['finished', 'completed'], B('بعد will have يأتي التصريف الثالث للفعل دائماً.', 'After will have we always use the third form.')),
    T(B('أكمل بكلمة واحدة: We ran ___ of milk. (نفد)', 'Complete with one word: We ran ___ of milk. (there is no more)'), ['out'], B('run out of ثم الشيء الذي لم يبق منه شيء.', 'It is run out of, and then the thing that is finished.')),
    O(B('رتّب الخطة:', 'Put the plan in order:'), ['See where you are now.', 'Choose one goal with a date.', 'Add a small daily habit.', 'Check again after a month.'], B('قياس، ثم هدف، ثم عادة، ثم قياس مرة أخرى.', 'A check, a goal, a habit, and then a check again.'))
  ]
};
