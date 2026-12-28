const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('تفكيك الجمل الطويلة', 'Taking long sentences apart'),
  goal: B('تفهم جملة من أربعين كلمة بلا أن تضيع: تجد الفعل الرئيس، وتفصل الشروط، ثم تحوّلها إلى خطوات.', 'Understand a sentence of forty words without getting lost: find the main verb, move the conditions to one side, and turn it into steps.'),
  learn: [
    L(B('من يفعل ماذا؟', 'Who does what?'),
      B("في كل جملة طويلة جملة قصيرة مختبئة. ابحث عنها:\n\nA server **that receives an order with no email**, **which can happen when the user is a guest**, MUST save the order.\n\n1. ضع إصبعك على الفعل القوي: **MUST save**.\n2. من يفعله؟ **A server**.\n3. ماذا؟ **the order**.\n\nالهيكل: **A server MUST save the order.**\n\nوالباقي إجابات عن: أيّ خادم؟ ومتى يحدث؟\n\nالجملة القصيرة هي **main clause**، وما حولها إضافات.", "In every long sentence, there is a short one. Look for it:\n\nA server **that receives an order with no email**, **which can happen when the user is a guest**, MUST save the order.\n\n1. Put your finger on the strong verb: **MUST save**.\n2. Who does it? **A server**.\n3. What? **the order**.\n\nThe short sentence is: **A server MUST save the order.**\n\nThe rest tells you: which server? When does it happen?\n\nThe short sentence is the **main clause**, and the rest is added to it."),
      'Find the main verb, and then ask who does it.',
      B('أقرب اسم إلى الفعل ليس دائماً الفاعل. هنا أقرب اسم هو guest، والفاعل هو server.', 'The noun next to the verb is not always the one who does it. Here guest is the nearest noun, but the server does it.')),
    L(B('احذف مؤقتاً', 'Take things out for a moment'),
      B("ثلاثة أشياء تستطيع أن تضعها جانباً أولاً:\n- ما بين فاصلتين: …, **for example a phone**, …\n- ما بين قوسين: … **(see Section 4)** …\n- ما بعد **which** بعد فاصلة\n\nلكن انتبه إلى **that** بلا فاصلة: هي تحدد أيّ واحد، ولا تُحذف.\n- Messages **that have no id** MUST be dropped. → ليست كل الرسائل! فقط التي بلا id.\n- Messages, **which are short texts**, MUST be saved. → كل الرسائل، والباقي معلومة زائدة.\n\nالفاصلة هنا تغيّر المعنى.", "There are three things that you can move to one side first:\n- words between two commas: …, **for example a phone**, …\n- words in brackets: … **(see Section 4)** …\n- the part after **which**, when there is a comma before it\n\nBut be careful with **that**, with no comma: it tells you which ones, so it has to stay.\n- Messages **that have no id** MUST be dropped. → Not all messages! Only the ones with no id.\n- Messages, **which are short texts**, MUST be saved. → All messages. The rest is only more information.\n\nHere a comma changes the meaning."),
      'Only messages that have no ID are dropped.',
      B('إن حذفت that have no id صار المعنى: احذف كل الرسائل! أعد كل جزء بعد أن تجد الهيكل.', 'If you take out that have no id, the meaning is: drop all messages! Put each part back after you find the short sentence.')),
    L(B('كلمات الشرط', 'Words for conditions'),
      B("المواصفات مليئة بالشروط:\n- **if**: إذا\n- **unless** = if … not: إلا إذا\n- **only if**: فقط إذا\n- **provided that** = only if، بأسلوب رسمي\n- **in which case**: وفي هذه الحالة\n- **otherwise**: وإلا\n- **regardless of**: مهما كان\n\nأمثلة:\n- You may retry, **provided that** you wait ten seconds.\n- The file may be empty, **in which case** the tool stops.\n- Send the reply in English. **Otherwise**, add a translation.\n- Save every order, **regardless of** its size.", "Specs are full of conditions:\n- **if**\n- **unless** = if … not\n- **only if**\n- **provided that** = only if, in formal English\n- **in which case** = and if that happens\n- **otherwise** = if not\n- **regardless of** = it does not matter what\n\nExamples:\n- You may retry, **provided that** you wait ten seconds.\n- The file may be empty, **in which case** the tool stops.\n- Send the reply in English. **Otherwise**, add a translation.\n- Save every order, **regardless of** its size."),
      'You may retry, provided that you wait ten seconds.',
      B('✗ unless you don’t have a key. unless فيها النفي، فلا تضف not بعدها.', '✗ unless you don’t have a key. There is already a not in unless, so do not add one.')),
    L(B('حوّلها إلى خطوات', 'Turn it into steps'),
      B("أفضل دليل على الفهم أن تكتبها خطوات:\n\nIf the key is missing, the server MUST answer with 401, unless the page is public, in which case it MUST answer with 200.\n\n```\nis the page public?\n  yes -> 200\n  no  -> is there a key?\n           no  -> 401\n           yes -> (the sentence does not say)\n```\n\nلاحظ شيئين:\n1. **unless** صارت السؤال **الأول**، لأنها تلغي ما قبلها.\n2. ظهرت حالة لا تذكرها الجملة. هذه هي الأسئلة التي تستحق أن تُسأل.", "The best way to show that you understand it is to write it as steps:\n\nIf the key is missing, the server MUST answer with 401, unless the page is public, in which case it MUST answer with 200.\n\n```\nis the page public?\n  yes -> 200\n  no  -> is there a key?\n           no  -> 401\n           yes -> (the sentence does not say)\n```\n\nSee two things:\n1. **unless** is now the **first** question, because it stops the part before it.\n2. There is a case that the sentence does not talk about. Those are the good questions to ask."),
      'If the page is public, answer with 200.',
      B('إن لم تستطع كتابتها خطوات، فلم تفهمها بعد. ارجع إلى الفعل الرئيس.', 'If you cannot write it as steps, you do not understand it yet. Go back to the main verb.')),
    L(B('اقطعها لقارئك', 'Cut it for your reader'),
      B("لا تكتب أنت جملاً كهذه. حوّل الطويلة إلى قصيرة:\n\n✗ The tool sends a message to the store, which has to answer in a minute, unless it is closed, in which case the message waits until the morning.\n\n✓ The tool sends a message to the store. The store has a minute to answer. If it is closed, the message waits until the morning.\n\nالطريقة:\n- فكرة واحدة في كل جملة\n- أكثر من شرطين؟ قائمة أو جدول\n- الشرط أولاً، ثم ما يحدث: **If** it is closed, …\n\nوقبل أن تنشر، اسأل: هل بقي المعنى نفسه؟", "Do not write sentences like that yourself. Make a long one short:\n\n✗ The tool sends a message to the store, which has to answer in a minute, unless it is closed, in which case the message waits until the morning.\n\n✓ The tool sends a message to the store. The store has a minute to answer. If it is closed, the message waits until the morning.\n\nHow to do it:\n- one idea in each sentence\n- more than two conditions? Use a list or a table\n- first the condition, and then what happens: **If** it is closed, …\n\nBefore you share it, ask: is the meaning still the same?"),
      'If it is closed, the message waits until the morning.',
      B('عند التقصير لا تُضع شرطاً. حذف unless واحدة يغيّر القاعدة كلها.', 'Do not lose a condition when you make it shorter. Without one unless, the rule is not the same.'))
  ],
  practice: [
    P('استخرج الهيكل: A client that has no key, for example a new user, MUST ask for one before it sends an order.', 'Find the short sentence: A client that has no key, for example a new user, MUST ask for one before it sends an order.',
      'A client MUST ask for a key. (العميل الذي بلا مفتاح)', 'A client MUST ask for a key. (a client with no key)'),
    P('هل المقصود كل الرسائل؟ Messages that are older than a day MUST be deleted. / Messages, which are small, MUST be saved.', 'Does it mean all messages? Messages that are older than a day MUST be deleted. / Messages, which are small, MUST be saved.',
      'لا، القديمة فقط / نعم، كلها', 'No, only the old ones / Yes, all of them'),
    P('أكمل: You may use the name, ___ it is free. / Send it by six. ___, wait for Monday. (otherwise / provided that)', 'Complete: You may use the name, ___ it is free. / Send it by six. ___, wait for Monday. (otherwise / provided that)',
      'provided that / Otherwise', 'provided that / Otherwise'),
    P('حوّل إلى خطوات: Save the order, unless it has no phone number, in which case ask the user for it.', 'Turn it into steps: Save the order, unless it has no phone number, in which case ask the user for it.',
      '1. هل فيه رقم هاتف؟ 2. لا: اطلبه من المستخدم. 3. نعم: احفظ الطلب.', '1. Is there a phone number? 2. No: ask the user for it. 3. Yes: save the order.'),
    P('اقطع إلى ثلاث جمل: The report, which Omar writes, is sent on Friday, unless it is a holiday, in which case it is sent on Thursday.', 'Cut it into three sentences: The report, which Omar writes, is sent on Friday, unless it is a holiday, in which case it is sent on Thursday.',
      'Omar writes the report. We send it on Friday. If Friday is a holiday, we send it on Thursday.', 'Omar writes the report. We send it on Friday. If Friday is a holiday, we send it on Thursday.'),
    P('افتح القسم 10.2.3 من RFC 9110، واختر أطول جملة، واكتبها خطوات بكلماتك.', 'Open section 10.2.3 of RFC 9110, choose the longest sentence, and write it as steps in your own words.',
      'خطواتك تذكر من يفعل، ومتى، وماذا يفعل.', 'Your steps say who does it, when, and what they do.')
  ],
  code: [
    { u: B('ورقة لجملة صعبة', 'A sheet for a hard sentence'), p: 'The sentence: ___\nMain verb: ___\nWho: ___\nWhat: ___\nConditions: if ___ / unless ___\nIt does not say: ___' },
    { u: B('من جملة إلى خطوات', 'From a sentence to steps'), p: '1. Is ___ ? If yes, ___ . Stop here.\n2. Is ___ ? If no, ___ .\n3. Otherwise, ___ .' }
  ],
  words: [
    W('main clause', 'الجملة الرئيسة', 'the part of a sentence that can stand alone', 'Find the main clause first.'),
    W('take apart', 'يفكك', 'to divide a thing into its parts', 'Let’s take this sentence apart.'),
    W('provided that', 'بشرط أن', 'only if', 'You can go, provided that you call me.'),
    W('in which case', 'وفي هذه الحالة', 'and if that happens', 'It may rain, in which case we stay at home.'),
    W('put back', 'يعيد إلى مكانه', 'to return a thing to its place', 'Put the conditions back at the end.'),
    W('regardless of', 'بغض النظر عن', 'it does not matter what', 'We answer everyone, regardless of the time.'),
    W('brackets', 'أقواس', 'the signs ( and )', 'The words in brackets are extra.'),
    W('get lost', 'يضيع أو يتوه', 'to not know where you are', 'I got lost in the long sentence.')
  ],
  drills: [
    SAY('You may retry, provided that you wait ten seconds.'),
    FIX("Send the order, unless you don't have a key.", ['Send the order, unless you have no key.', 'Send the order, if you have a key.', 'Send the order if you have a key.', 'Send the order, provided that you have a key.'], [B('لا تجمع unless مع don’t. قلها بـ if وحدها.', 'Do not use unless with don’t. You can say it with if.')]),
    FIX('We save every order, regardless its size.', ['We save every order, regardless of its size.', 'We save every order regardless of its size.'], [B('كلمة ناقصة بعد regardless.', 'A word is missing after regardless.')]),
    FIX('The file may be empty, in what case the tool stops.', ['The file may be empty, in which case the tool stops.'], [B('لوصل الجملتين بفاصلة نحتاج which.', 'To join the two with a comma, use which.')]),
    FREE('اكتب هذه القاعدة في جمل قصيرة: The guest gets a code, which works for a day, unless the room is full, in which case we call the guest.', 'Write this rule in short sentences: The guest gets a code, which works for a day, unless the room is full, in which case we call the guest.',
      'The guest gets a code. The code works for a day. If the room is full, we call the guest.',
      [RU('\\bcode\\b', 'الرمز', 'the code'), RU('\\b(a|one) day\\b|\\b24 hours\\b', 'مدة الرمز', 'how long the code works'), RU('\\bif\\b[^.]*\\bfull\\b', 'الشرط مع if', 'the condition with if'), RU('\\bcall', 'ماذا نفعل عندها', 'what we do then'), RU('\\b(in which case|unless)\\b', 'بلا in which case ولا unless', 'no in which case or unless', { not: 1 }), SENT(3)],
      ['The guest gets a code. It works for a day. We call the guest.', 'The guest gets a code for a day. It is good. We call them, unless the room is full.'],
      [B('جملة لكل فكرة، ثم الشرط بـ If.', 'One sentence for each idea, and then the condition with If.')])
  ],
  read: [
    R('Google — Short sentences', 'https://developers.google.com/tech-writing/one/short-sentences', 'كيف تقطع جملة طويلة، مع تمارين لها حلول.', 'How to cut a long sentence, with exercises and answers.'),
    R('Cambridge Grammar — Unless, provided, as long as', 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-other-expressions-unless-should-as-long-as', 'كل كلمات الشرط بأمثلة. اقرأ unless أولاً.', 'All the words for conditions, with examples. Read unless first.')
  ],
  challenge: B('ابحث في عقد أو وثيقة شروط أو مواصفة عن جملة من أكثر من أربعين كلمة. ارسمها خطوات، ثم اكتبها في ثلاث جمل قصيرة. أعط القصيرة لصديق: هل فهم القاعدة نفسها؟', 'Find a sentence of more than forty words in a contract, a page of terms, or a spec. Draw it as steps, and then write it in three short sentences. Give them to a friend: do they understand the same rule?'),
  quiz: [
    Q(B('A server that gets no reply, for example after an update, MUST try again. من الذي عليه أن يفعل؟', 'A server that gets no reply, for example after an update, MUST try again. Who has to act?'), ['the server', 'the update', 'the reply', 'the user'], B('ضع الإضافة جانباً: A server MUST try again.', 'Move the added part to one side: A server MUST try again.')),
    Q(B('Files that are empty MUST be deleted. أيّ ملفات؟', 'Files that are empty MUST be deleted. Which files?'), [B('الفارغة فقط', 'only the empty ones'), B('كل الملفات', 'all the files'), B('كلها إلا الفارغة', 'all but the empty ones'), B('لا شيء منها', 'none of them')], B('that بلا فاصلة تحدد أيّ ملفات نقصد، فلا تُحذف.', 'that, with no comma, tells you which files, so it has to stay.')),
    Q(B('provided that أقرب إلى:', 'provided that is nearest to:'), ['only if', 'even if', 'because', 'although'], B('هي شرط بأسلوب رسمي: يحدث الأول فقط إذا حدث الثاني.', 'It is a formal condition: the first happens only if the second is true.')),
    Q(B('Pay by Friday. ___, the order is closed.', 'Pay by Friday. ___, the order is closed.'), ['Otherwise', 'Unless', 'Provided that', 'In which case'], B('Otherwise في أول جملة جديدة تعني: إن لم تفعل.', 'Otherwise starts a new sentence, and means if you do not.')),
    Q(B('Answer with 401, unless the page is public. الصفحة عامة. ماذا يحدث؟', 'Answer with 401, unless the page is public. The page is public. What happens?'), [B('لا نرد بـ 401', 'we do not answer with 401'), B('نرد بـ 401', 'we answer with 401'), B('نحذف الصفحة', 'we delete the page'), B('نرد مرتين', 'we answer twice')], B('unless تلغي ما قبلها عندما يتحقق ما بعدها.', 'unless stops the first part when the second part is true.')),
    Q(B('We help everyone, regardless ___ their level.', 'We help everyone, regardless ___ their level.'), ['of', 'to', 'for', 'with'], B('regardless of دائماً، ثم الشيء الذي لا يهم.', 'It is always regardless of, and then the thing that does not matter.')),
    T(B('أكمل بكلمة واحدة: It may be closed, in ___ case we come back later.', 'Complete with one word: It may be closed, in ___ case we come back later.'), ['which'], B('in which case عبارة ثابتة تصل الجملتين بعد فاصلة.', 'in which case joins the two parts after a comma.')),
    T(B('أكمل بكلمة واحدة: Do not call me, ___ it is important. (إلا إذا)', 'Complete with one word: Do not call me, ___ it is important. (if it is not)'), ['unless'], B('unless فيها معنى النفي، فلا نضيف not بعدها أبداً.', 'There is already a not in unless, so do not add one.')),
    O(B('رتّب خطوات فهم جملة طويلة:', 'Put the steps for a long sentence in order:'), ['Find the main verb.', 'Ask who does it.', 'Put the conditions back.', 'Write it as steps.', 'Ask about the cases that are missing.'], B('الهيكل أولاً، ثم الشروط، ثم الخطوات، ثم الأسئلة.', 'First the short sentence, then the conditions, the steps, and the questions.'))
  ]
};
