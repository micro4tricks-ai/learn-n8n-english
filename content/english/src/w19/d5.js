const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('الأسئلة بعد العرض، وكلمات الجداول', 'Questions after the talk, and words for spreadsheets'),
  goal: B('تجيب عن الأسئلة بهدوء: تعيد السؤال، وتقول «لا أعرف» باحتراف، وتتكلم عن بياناتك في جدول.', 'Answer questions calmly: say the question again, say that you do not know in a professional way, and talk about your data in a spreadsheet.'),
  learn: [
    L(B('أربع خطوات للإجابة', 'Four steps for an answer'),
      B("1. **استمع حتى النهاية**، ولا تقاطع.\n2. **أعد السؤال بكلماتك**: So you're asking whether it works offline.\n3. **أجب بجملة أولاً**، ثم التفاصيل: Yes, it does. The app saves the data first.\n4. **تأكد**: Does that answer your question?\n\nلماذا نعيد السؤال؟ يسمعه كل من في القاعة، وتتأكد أنك فهمته، وتكسب ثواني للتفكير.\n\n✓ **Good question** مرة واحدة جميلة. مع كل سؤال تصبح بلا معنى.", "1. **Listen to the end**, and do not interrupt.\n2. **Say the question again in your words**: So you're asking whether it works offline.\n3. **Answer in one sentence first**, and then give details: Yes, it does. The app saves the data first.\n4. **Check**: Does that answer your question?\n\nWhy say the question again? Everybody in the room hears it, you check that you understood, and you win a few seconds to think.\n\n**Good question** is nice once. If you say it every time, it means nothing."),
      "So you're asking whether it works offline.",
      B('إجابة من ثلاث دقائق تأخذ وقت بقية الأسئلة. 30 ثانية تكفي غالباً.', 'An answer of three minutes takes the time of all the others. 30 seconds is often enough.')),
    L(B('أسئلة داخل جملة', 'A question inside a sentence'),
      B("بعد So you're asking يعود ترتيب الخبر، بلا do وبلا قلب:\n\n| السؤال | داخل الجملة |\n|---|---|\n| Does it work offline? | You're asking **whether it works** offline. |\n| How much is it? | You want to know **how much it is**. |\n| When will it be ready? | You're asking **when it will be** ready. |\n\n- سؤال yes / no: نضع **whether** أو **if**.\n- سؤال wh: نُبقي كلمة السؤال نفسها.\n\nوللطلب بأدب: Could you tell me **where the file is**?", "After So you're asking, the normal word order comes back, with no do and no change of places:\n\n| The question | Inside a sentence |\n|---|---|\n| Does it work offline? | You're asking **whether it works** offline. |\n| How much is it? | You want to know **how much it is**. |\n| When will it be ready? | You're asking **when it will be** ready. |\n\n- For a yes / no question, use **whether** or **if**.\n- For a wh question, keep the same question word.\n\nTo ask politely: Could you tell me **where the file is**?"),
      "You want to know how much it is per month.",
      B("✗ You're asking when will it be ready. ✓ when it will be ready.", "✗ You're asking when will it be ready. ✓ when it will be ready.")),
    L(B('لا أعرف، وسأعرف', 'I do not know, and I will find out'),
      B("لا تخترع جواباً. قل:\n- I **don't have** that number **with me**, but I'll send it today.\n- I'm **not sure**. Let me **check and get back to you** by tomorrow.\n- That's outside my area. Sara knows more about it.\n\nسؤال خارج الموضوع:\n- That's a bigger topic. **Can we talk about it after** the session?\n\nسؤال صعب أو نقد:\n- **That's a fair point.** We tested it with only ten users.\n\nثم افعل ما وعدت به: اكتب السؤال واسم صاحبه أمامك.", "Do not invent an answer. Say:\n- I **don't have** that number **with me**, but I'll send it today.\n- I'm **not sure**. Let me **check and get back to you** by tomorrow.\n- That's outside my area. Sara knows more about it.\n\nA question about something else:\n- That's a bigger topic. **Can we talk about it after** the session?\n\nA hard question, or criticism:\n- **That's a fair point.** We tested it with only ten users.\n\nThen do what you promised: write the question and the person's name."),
      "I'm not sure. Let me check and get back to you by tomorrow.",
      B('✗ I think maybe it is 40%، وأنت لا تعرف. رقم مخترع يضيّع الثقة في كل ما سبقه.', '✗ I think maybe it is 40%, when you do not know. One invented number hurts everything that you said before.')),
    L(B('كلمات الجداول', 'Words for spreadsheets'),
      B("- **raw data**: البيانات كما وصلت، قبل أيّ عمل.\n- **filter** the rows: اعرض بعضها فقط. Filter by city.\n- **sort**: رتّب. Sort by date, **newest first**.\n  و **ascending** من الأصغر، و **descending** من الأكبر.\n- **a pivot table**: جدول يلخص آلاف الصفوف: المجموع لكل مدينة.\n- **a lookup** (VLOOKUP, XLOOKUP): يجد قيمة في جدول آخر.\n- **a drop-down list**: قائمة تختار منها، فلا يكتب أحد اسماً خاطئاً.\n\nالحروف: filter **by** city، و sort **by** date، و look **up** a price.", "- **raw data**: the data as it came, before any work.\n- **filter** the rows: show only some of them. Filter by city.\n- **sort**: put in order. Sort by date, **newest first**. **ascending** goes from the smallest, and **descending** from the biggest.\n- **a pivot table**: a table that sums up thousands of rows: the total for each city.\n- **a lookup** (VLOOKUP, XLOOKUP): it finds a value in another table.\n- **a drop-down list**: a list to choose from, so nobody types a wrong name.\n\nThe small words: filter **by** city, sort **by** date, look **up** a price."),
      'Filter the rows by city, and then sort them by date.',
      B('filter لا يحذف الصفوف، بل يخفيها. قلها لمن يخاف على بياناته.', 'A filter does not delete rows. It hides them. Say this to people who worry about their data.')),
    L(B('أجب من بياناتك', 'Answer from your data'),
      B("سألك أحد سؤالاً، والجواب في الجدول:\n- **Let me show you.** I'll filter by May.\n- **According to** our data, 15% of orders were late.\n- This number **includes** returns. / It **doesn't include** April.\n- The full table is in the **handout**.\n\nقبل أن تفتح جدولاً أمام الناس: هل فيه أسماء عملاء أو أرقام هواتف؟ جهّز نسخة بلا بيانات شخصية.\n\nوكلمة **between**: The difference **between** May **and** June is 20.", "Somebody asks, and the answer is in the table:\n- **Let me show you.** I'll filter by May.\n- **According to** our data, 15% of orders were late.\n- This number **includes** returns. / It **doesn't include** April.\n- The full table is in the **handout**.\n\nBefore you open a table in front of people: are there client names or phone numbers in it? Prepare a copy with no personal data.\n\nThe word **between**: The difference **between** May **and** June is 20."),
      'According to our data, 15 percent of orders were late.',
      B('✗ According to me. ✓ In my opinion. كلمة according to لمصدر آخر.', '✗ According to me. ✓ In my opinion. We use according to for another source.'))
  ],
  practice: [
    P("ابدأ بـ You're asking: Is it safe? / Where is the data? / Can we stop at any time?", "Start with You're asking: Is it safe? / Where is the data? / Can we stop at any time?",
      "You're asking whether it is safe. / You're asking where the data is. / You're asking whether you can stop at any time.", "You're asking whether it is safe. / You're asking where the data is. / You're asking whether you can stop at any time."),
    P('سألوك عن رقم لا تعرفه. اكتب جواباً من جملتين فيه موعد.', 'They ask for a number that you do not know. Write an answer of two sentences, with a time.',
      "مثل: I don't have that number with me. I'll check and get back to you by tomorrow.", "Like: I don't have that number with me. I'll check and get back to you by tomorrow."),
    P('أكمل: filter ___ city / sort ___ price / look ___ a name / the difference ___ May ___ June', 'Complete: filter ___ city / sort ___ price / look ___ a name / the difference ___ May ___ June',
      'by / by / up / between / and', 'by / by / up / between / and'),
    P('ascending أم descending: 1, 2, 3 / 90, 40, 10 / newest first في عمود التاريخ', 'ascending or descending: 1, 2, 3 / 90, 40, 10 / newest first in a date column',
      'ascending / descending / descending', 'ascending / descending / descending'),
    P('اكتب ثلاثة أسئلة صعبة قد يسألها الناس عن مشروعك، وجواباً من جملة لكل واحد.', 'Write three hard questions that people may ask about your project, and an answer in one sentence for each.',
      'كل جواب يبدأ بـ Yes أو No أو رقم، ثم التفاصيل.', 'Each answer starts with Yes, No or a number, and then the details.'),
    P('افتح جدولاً عندك، وقل بصوتك ما تفعله: I am filtering by … / Now I am sorting by …', 'Open a table that you have, and say what you do: I am filtering by … / Now I am sorting by …',
      'أربع جمل بالمضارع المستمر. استعمل نسخة، لا الملف الأصلي.', 'Four sentences in the present continuous. Use a copy, and not the original file.')
  ],
  code: [
    { u: B('الرد على سؤال', 'Answer a question'), p: "So you're asking whether / how / when ___ .\nYes / No / It's ___ . (one sentence)\nThe reason is ___ .\nDoes that answer your question?" },
    { u: B('عندما لا تعرف', 'When you do not know'), p: "I don't have that with me. I'll check and get back to you by ___ ." }
  ],
  words: [
    W('rephrase', 'يعيد الصياغة', 'to say the same thing in other words', 'Rephrase the question before you answer.'),
    W('raw data', 'بيانات خام', 'data with no changes yet', 'Keep the raw data in its own sheet.'),
    W('pivot table', 'جدول محوري', 'a table that sums up many rows', 'The pivot table shows sales by city.'),
    W('filter', 'يصفّي، مُرشِّح', 'to show only some rows', 'Filter the list by status.'),
    W('sort', 'يرتّب', 'to put in order', 'Sort the names from A to Z.'),
    W('drop-down list', 'قائمة منسدلة', 'a list that opens so that you can choose', 'Choose the city from the drop-down list.'),
    W('tracker', 'جدول متابعة', 'a list or sheet that follows the state of the work', 'I update the tracker every morning.'),
    W('according to', 'وفقاً لـ', 'as this person or source says', 'According to the report, errors fell.')
  ],
  drills: [
    SAY("So you're asking whether it works offline."),
    FIX("You're asking when will it be ready.", ["You're asking when it will be ready.", 'You are asking when it will be ready.', "You're asking when it'll be ready."], [B('داخل الجملة: الفاعل قبل الفعل المساعد.', 'Inside a sentence, the subject comes before will.')]),
    FIX('Could you tell me where is the file?', ['Could you tell me where the file is?'], [B('ينتقل is إلى آخر الجملة.', 'is moves to the end.')]),
    WRITE("أعد السؤال: Does it work offline? ابدأ بـ You're asking whether.", "Say this question again: Does it work offline? Start with You're asking whether.", ["You're asking whether it works offline.", 'You are asking whether it works offline.', "You're asking whether it works offline or not.", "You're asking whether or not it works offline."],
      [B('does تختفي، و work تأخذ s.', 'does goes away, and work takes an s.')]),
    FREE('سألك عميل في عرض: كم سيكلفنا هذا بعد سنتين؟ وأنت لا تعرف. أجب في جملتين أو أكثر، مع موعد.', 'In a talk, a client asks: How much will this cost us in two years? You do not know. Answer in two sentences or more, with a time.',
      "I don't have that number with me. I'll check and get back to you by tomorrow.",
      [RU("\\b(not sure|don't have|do not have|don't know|do not know)\\b", 'قل بصدق إنك لا تعرف', 'say honestly that you do not know'), RU("\\b(check|find out|get back|send)\\b", 'ماذا ستفعل', 'what you are going to do'), RU('\\b(today|tomorrow|tonight|by|within|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b', 'متى', 'when'), SENT(2), RU('\\$\\s*\\d', 'لا تخترع سعراً', 'do not invent a price', { not: 1 })],
      ['Maybe $500, I think. I will check tomorrow. I am not sure.', "I don't know."],
      [B('ثلاثة أجزاء: لا أعرف، وسأفعل كذا، وفي موعد كذا.', 'Three parts: I do not know, I am going to do this, by this time.')])
  ],
  read: [
    R('Cambridge Grammar — Whether', 'https://dictionary.cambridge.org/grammar/british-grammar/questions-indirect', 'اقرأ قسم Whether in indirect questions والأخطاء الشائعة.', 'Read Whether in indirect questions, and the typical errors.'),
    R('Google Docs Help — Sort and filter your data', 'https://support.google.com/docs/answer/3540681', 'اقرأ خطوات sort وخطوات filter، وجرّبها على نسخة.', 'Read the steps for sort and for filter, and try them on a copy.'),
    R('Google Docs Help — Pivot tables', 'https://support.google.com/docs/answer/1272900', 'اقرأ المقدمة والمثال فقط. ما الذي يلخصه الجدول؟', 'Read only the introduction and the example. What does the table sum up?')
  ],
  challenge: B('اطلب من صديق، أو من نموذج ذكاء اصطناعي، أن يسألك خمسة أسئلة صعبة عن مشروعك بالإنجليزية. أجب بصوتك، وأعد كل سؤال أولاً، وعُدّ الثواني. لا تكتب للنموذج أسماء عملاء ولا أسراراً.', 'Ask a friend, or an AI model, to give you five hard questions about your project in English. Answer out loud, say each question again first, and count the seconds. Do not type client names or secrets into the model.'),
  quiz: [
    Q(B('أول ما تفعله بعد سماع السؤال:', 'The first thing to do after you hear a question:'), [B('أعيده بكلماتي', 'say it again in my words'), B('أبدأ بتفاصيل كثيرة حتى أبدو خبيراً', 'start with many details, so that I sound clever'), B('أعتذر عن العرض', 'say sorry for the talk'), B('أنتقل إلى سؤال آخر', 'go to another question')], B('يسمعه الجميع، وتتأكد أنك فهمته، وتكسب وقتاً للتفكير.', 'Everybody hears it, you check it, and you win time to think.')),
    Q(B("So you're asking ___ .", "So you're asking ___ ."), ['how much it costs', 'how much does it cost', 'how much costs it', 'how it does cost much'], B('داخل الجملة يعود ترتيب الخبر، وتختفي does.', 'Inside a sentence we use the normal order, and does goes away.')),
    Q(B('سؤال لا تعرف جوابه. الأفضل:', 'You do not know the answer. The best thing to say:'), ["I'm not sure. I'll check and get back to you tomorrow.", 'It is about 40%, I think, maybe more or less.', 'Nobody knows.', 'Next question.'], B('صدق، ثم فعل، ثم موعد. رقم مخترع يضيّع الثقة.', 'Honest, an action, and a time. An invented number loses trust.')),
    Q(B('تريد أن ترى طلبات مدينة واحدة فقط:', 'You want to see the orders of one city only:'), ['filter by city', 'sort by city from A to Z', 'delete the other cities', 'filter up city'], B('الـ filter يخفي بقية الصفوف، ولا يحذف منها شيئاً.', 'A filter hides the other rows, and deletes nothing.')),
    Q(B('جدول يلخص 5,000 صف: المجموع لكل شهر.', 'A table that sums up 5,000 rows: the total for each month.'), ['a pivot table', 'a drop-down list', 'raw data', 'a handout'], B('يجمع الصفوف في مجموعات، ويحسب رقماً لكل مجموعة.', 'It puts the rows into groups, and counts one number for each.')),
    Q(B('الأسعار: 90، 50، 10. الترتيب:', 'Prices: 90, 50, 10. The order is:'), ['descending', 'ascending', 'random', 'increasing'], B('من الأكبر إلى الأصغر، كمن ينزل على درجات سلّم.', 'From the biggest to the smallest, like going down.')),
    T(B('أكمل بكلمة واحدة: ___ to our data, 15% of orders were late.', 'Complete with one word: ___ to our data, 15% of orders were late.'), ['According'], B('العبارة According to تذكر مصدر المعلومة، لا رأيك.', 'According to names the source, and not your opinion.')),
    T(B('أكمل بكلمة واحدة: Does that ___ your question?', 'Complete with one word: Does that ___ your question?'), ['answer'], B('نتأكد في آخر الإجابة أن السائل حصل على ما يريد.', 'At the end, we check that the person got what they wanted.')),
    O(B('رتّب الإجابة:', 'Put the answer in order:'), ["So you're asking whether it works offline.", 'Yes, it does.', 'The app saves the data first.', 'Does that answer your question?'], B('السؤال بكلماتك، ثم الجواب القصير، ثم السبب، ثم التأكد.', 'The question in your words, the short answer, the reason, the check.'))
  ]
};
