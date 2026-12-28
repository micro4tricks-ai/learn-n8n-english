const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اكتب أقل، ليفهم أكثر', 'Write less, say more'),
  goal: B('تحذف الكلام الزائد من أي فقرة، وتجعل كل جملة فكرة واحدة، وتستخدم e.g. و i.e. بلا خلط.', 'Cut the extra words from any paragraph, keep one idea in each sentence, and use e.g. and i.e. correctly.'),
  learn: [
    L(B('عبارات طويلة لها كلمة واحدة', 'Long phrases that have one word'),
      B('- in order to ← **to**\n- due to the fact that ← **because**\n- at this point in time ← **now**\n- is able to ← **can**\n- in the event that ← **if**\n- a large number of ← **many**\n- make a decision ← **decide**\n- it is important to note that ← (احذفها)', '- in order to → **to**\n- due to the fact that → **because**\n- at this point in time → **now**\n- is able to → **can**\n- in the event that → **if**\n- a large number of → **many**\n- make a decision → **decide**\n- it is important to note that → (delete it)'),
      '✗ In order to be able to start the app, you need to run this command.\n✓ To start the app, run this command.',
      B('الجملة الطويلة لا تبدو أذكى. القارئ على هاتفه، وعنده مشكلة، ويريد الحل.', 'A long sentence does not look smarter. The reader is on a phone, has a problem and wants the answer.')),
    L(B('كلمات تُحذف بلا خسارة', 'Words that you can delete'),
      B('- **very, really, quite, actually, basically**: احذفها، أو اختر كلمة أقوى: very big ← huge\n- **simply, just, easily**: قد تحرج من لم يجدها سهلة: ✗ Simply run the script.\n- **المكرر**: end result ← result، free gift ← gift، past history ← history', '- **very, really, quite, actually, basically**: delete them, or choose a stronger word: very big → huge\n- **simply, just, easily**: they hurt a reader who does not find it easy: ✗ Simply run the script.\n- **the same idea twice**: end result → result, free gift → gift, past history → history'),
      '✗ Basically, the app is really very fast.\n✓ The app loads in one second.',
      B('أفضل بديل عن very رقم: very fast ← loads in one second.', 'The best answer to very is a number: very fast → loads in one second.')),
    L(B('فكرة واحدة في كل جملة', 'One idea in each sentence'),
      B('- إذا زادت الجملة على **25 كلمة تقريباً** فانظر إلى كلمات and و which و because: غالباً هناك مكان القص.\n- ضع **النتيجة أولاً** ثم السبب.\n- **فقرة = موضوع واحد**، وأول جملة فيها تقول ما الموضوع.\n- ثلاثة أشياء أو أكثر؟ اجعلها **قائمة**.', '- If a sentence has more than **about 25 words**, look at the words and, which and because: you can usually cut there.\n- Put the **result first**, and then the reason.\n- **A paragraph = one topic**, and its first sentence says what the topic is.\n- Three things or more? Make a **list**.'),
      '✗ The script reads the file and then checks each row and if a row is wrong it writes it to a log.\n✓ The script reads the file and checks each row. It writes wrong rows to a log.',
      B('القصير لا يعني الناقص. احذف الكلمات، ولا تحذف الخطوة أو الرقم أو التحذير.', 'Short does not mean incomplete. Delete words, but never a step, a number or a warning.')),
    L(B('e.g. و i.e. والاختصارات', 'e.g., i.e. and short forms'),
      B('- **e.g.** = for example، بعض الأمثلة من كثير: Use a cloud service, **e.g.,** Dropbox.\n- **i.e.** = that is، أي بالضبط: Use the main branch, **i.e.,** the one called main.\n- **etc.** = وهكذا. لا تستخدمها مع e.g.\n- **N/A** = not applicable، لا ينطبق\n\nدليل Google ينصح بكتابة **for example** و **that is** كاملتين.\n\nوالاختصار التقني يُشرح أول مرة: a **pull request (PR)**.', '- **e.g.** = for example, some of many: Use a cloud service, **e.g.,** Dropbox.\n- **i.e.** = that is, exactly this: Use the main branch, **i.e.,** the one called main.\n- **etc.** = and so on. Do not use it with e.g.\n- **N/A** = not applicable\n\nThe Google guide says: write **for example** and **that is** in full.\n\nExplain a technical short form the first time: a **pull request (PR)**.'),
      'Some file types, for example PNG and JPG, are accepted.',
      B('طريقة للتذكر: e.g. = example given، و i.e. = in essence. وإذا ترددت فاكتب for example.', 'To remember: e.g. = example given, and i.e. = in essence. If you are not sure, write for example.')),
    L(B('راجع في ثلاث مرات', 'Check your text three times'),
      B('1. **المعنى**: هل ينقص شيء؟ هل الترتيب صحيح؟\n2. **الجمل**: هل أستطيع حذف كلمة؟\n3. **الحروف**: s مع المفرد، و be في المجهول، و a/an/the، والفواصل\n\nواقرأ النص **بصوتك**. حيث تتوقف لتتنفس، تحتاج الجملة إلى قص.\n\nوالمدقق الآلي يساعدك، لكنك أنت من يقرر.', '1. **the meaning**: is anything missing? Is the order right?\n2. **the sentences**: can I delete a word?\n3. **the letters**: s with one person, be in the passive, a/an/the, commas\n\nRead your text **aloud**. Where you stop to breathe, the sentence needs a cut.\n\nA spelling tool helps, but you decide.'),
      'Read it once for the meaning, once for the sentences and once for the letters.',
      B('لا تراجع فور الانتهاء من الكتابة. بعد ساعة ترى الأخطاء التي لم ترها.', 'Do not check your text in the same minute. After an hour you see the mistakes that you missed.'))
  ],
  practice: [
    P('اختصر: "In order to install the app, it is necessary to run the following command." / "Due to the fact that the file is large, it takes time."', 'Make these shorter: "In order to install the app, it is necessary to run the following command." / "Due to the fact that the file is large, it takes time."',
      'To install the app, run this command. / It takes time because the file is large.', 'To install the app, run this command. / It takes time because the file is large.'),
    P('ضع رقماً أو حقيقة مكان الكلام العام: "It is really very fast." / "It works with a large number of files."', 'Use a number or a fact: "It is really very fast." / "It works with a large number of files."',
      'مثل: It opens in two seconds. / It works with up to 500 files.', 'Like: It opens in two seconds. / It works with up to 500 files.'),
    P('e.g. أم i.e.؟ Use a modern browser, ___ Firefox. / Send it to the owner, ___ the person who made the file.', 'e.g. or i.e.? Use a modern browser, ___ Firefox. / Send it to the owner, ___ the person who made the file.',
      'e.g., (Firefox مثال واحد من كثير) / i.e., (شرح بالضبط من هو)', 'e.g., (Firefox is one of many) / i.e., (it says exactly who)'),
    P('اقسم إلى جملتين أو ثلاث: "The app checks the invoices every morning and if an invoice is late it sends a message to the client and it also writes a line in the log."', 'Make two or three sentences: "The app checks the invoices every morning and if an invoice is late it sends a message to the client and it also writes a line in the log."',
      'The app checks the invoices every morning. If an invoice is late, it sends a message to the client. It also writes a line in the log.', 'The app checks the invoices every morning. If an invoice is late, it sends a message to the client. It also writes a line in the log.'),
    P('خذ فقرة كتبتها في الأسبوع 8، وعدّ كلماتها، ثم احذف خُمسها على الأقل من دون أن تفقد معلومة.', 'Take a paragraph from your week 8 project and count the words. Delete one word in five or more, and lose no information.',
      'العدد قبل التعديل وبعده، مثل: 60 words before, 45 words after.', 'The number before and after, like: 60 words before, 45 words after.'),
    P('اقرأ الفقرة نفسها بصوتك وسجّلها. أين توقفت لتتنفس؟ اقصص الجملة هناك.', 'Read the same paragraph aloud and record it. Where did you stop to breathe? Cut the sentence there.',
      'جملتان قصيرتان مكان كل جملة قطعتها أنفاسك.', 'Two short sentences in the place of each one where you had to breathe.')
  ],
  code: [
    { u: B('قائمة المراجعة', 'A checklist for your text'), p: '[ ] The first sentence says what this is.\n[ ] One idea in each sentence.\n[ ] No very, really, simply, just.\n[ ] Every command was tested.\n[ ] Every short form is explained once.' }
  ],
  words: [
    W('concise', 'موجز بلا زيادة', 'short and clear, with no extra words', 'Write a concise description.'),
    W('wordy', 'كثير الكلام', 'with too many words', 'This paragraph is wordy.'),
    W('redundant', 'مكرر لا حاجة إليه', 'not necessary because it is already there', 'Delete the redundant sentence.'),
    W('plain language', 'لغة بسيطة مباشرة', 'words that everybody understands', 'Explain it in plain language.'),
    W('proofread', 'يدقّق النص', 'to read a text and correct small mistakes', 'Proofread your README before you publish it.'),
    W('acronym', 'اختصار من أوائل الحروف', 'a word made from first letters', 'API is an acronym.'),
    W('e.g.', 'مثلاً', 'for example', 'Use a short name, e.g., notes.'),
    W('i.e.', 'أي بالضبط', 'that is; in other words', 'The owner, i.e., the person who pays, gets the email.')
  ],
  drills: [
    FIX('In order to start the app, run npm start.', ['To start the app, run npm start.'], [B('ثلاث كلمات في الأول تكفي عنها واحدة.', 'One word can replace the first three.')], { task: B('الجملة صحيحة لكنها طويلة. اختصر بدايتها إلى كلمة واحدة.', 'The sentence is correct but too long. Make the start shorter: one word is enough.') }),
    FIX('The build failed due to the fact that a file is missing.', ['The build failed because a file is missing.'], [B('خمس كلمات معناها because.', 'Five of the words mean because.')], { task: B('الجملة صحيحة لكنها طويلة. ضع كلمة واحدة مكان خمس كلمات.', 'The sentence is correct but too long. Put one word in the place of five.') }),
    WRITE('اختصر إلى جملة تبدأ بـ The app can: The app is able to send emails.', 'Make this shorter, and start with The app can: The app is able to send emails.', ['The app can send emails.'],
      [B('is able to معناها can.', 'is able to means can.')]),
    SAY('Read the text aloud before you publish it.'),
    FREE('أعد كتابة هذه الفقرة في 3 جمل قصيرة أو أكثر: "Basically, in order to use the tool, you simply need to open the page and then you add a file and it is able to convert it really fast." لا تستخدم basically أو in order to أو simply أو really أو is able to.', 'Write this paragraph again in 3 short sentences or more: "Basically, in order to use the tool, you simply need to open the page and then you add a file and it is able to convert it really fast." Do not use basically, in order to, simply, really or is able to.',
      'Open the page. Add a file. The tool converts it in five seconds.',
      [SENT(3), RU('\\bopen the page\\b', '`open the page`', '`open the page`'), RU('\\bfile\\b', 'كلمة `file`', 'the word `file`'), RU('\\bconverts?\\b', '`convert` أو `converts`', '`convert` or `converts`'), RU('\\b(basically|in order to|simply|really|very|is able to)\\b', 'بلا الكلمات الزائدة', 'none of the extra words', { not: 1 })],
      ['Basically, open the page. Add a file. The tool converts it.', 'Open the page and add a file and the tool converts it.', 'Open the page. Add a file. The tool is able to convert it.'],
      [B('ثلاثة أفعال، ثلاث جمل: open ثم add ثم convert.', 'Three verbs, three sentences: open, add and convert.')])
  ],
  read: [
    R('Google Technical Writing — Short sentences', 'https://developers.google.com/tech-writing/one/short-sentences', 'اقرأ الدرس، وحلّ أول تمرين فيه.', 'Read the lesson and do the first exercise.'),
    R('Google Technical Writing — Clear sentences', 'https://developers.google.com/tech-writing/one/clear-sentences', 'اقرأ الجزء عن الأفعال القوية، واكتب ثلاثة أفعال منها.', 'Read the part about strong verbs, and write three of them.'),
    R('Google style guide — Abbreviations', 'https://developers.google.com/style/abbreviations', 'ابحث عن e.g. و i.e. ماذا يقترح الدليل مكانهما؟', 'Look for e.g. and i.e. What does the guide want in their place?')
  ],
  challenge: B('اكتب وصفاً لمشروعك في 50 كلمة، ثم في 25، ثم في 10. أيّ معلومة بقيت في الثلاثة؟ ابدأ بها دائماً.', 'Describe your project in 50 words, then in 25, and then in 10. Which information is in all three? Always start with it.'),
  quiz: [
    Q(B('أقصر جملة بالمعنى نفسه: He made a decision to stop.', 'Which shorter sentence says the same? He made a decision to stop.'), ['He decided to stop.', 'He is deciding stop.', 'He stopped a decision.', 'He can stop.'], B('make a decision ثلاث كلمات معناها فعل واحد: decide.', 'make a decision is three words for one verb: decide.')),
    Q(B('أيّ كلمة نحذفها من: Simply open the file?', 'Which word do we delete in: Simply open the file?'), ['Simply', 'open', 'the', 'file'], B('لا تضيف معلومة، وقد تزعج من وجد الخطوة صعبة.', 'It adds no information, and it can hurt a reader who finds the step hard.')),
    Q(B('Use an image format, ___ PNG or JPG. (أمثلة)', 'Use an image format, ___ PNG or JPG. (examples)'), ['e.g.,', 'i.e.,', 'N/A', 'vs.'], B('PNG و JPG مثالان من صيغ كثيرة، فنستخدم e.g.', 'PNG and JPG are two of many formats, so we use e.g.')),
    Q(B('أيّ عبارة فيها تكرار؟', 'Which phrase says the same thing twice?'), ['the end result', 'the first result', 'a good result', 'the test result'], B('كل نتيجة تأتي في النهاية، فتكفي كلمة result.', 'Every result comes at the end, so result is enough.')),
    Q(B('أفضل بديل لـ: The page is very fast.', 'The best way to write: The page is very fast.'), ['The page opens in one second.', 'The page is really very fast.', 'The page is quite fast, actually.', 'The page is extremely, amazingly fast.'], B('الرقم حقيقة يستطيع القارئ أن يجربها بنفسه.', 'A number is a fact, and the reader can test it.')),
    Q(B('متى تشرح اختصاراً مثل SLA؟', 'When do you explain a short form like SLA?'), [B('أول مرة يظهر في النص', 'the first time it is in the text'), B('في كل مرة تكتبه من أول النص إلى آخره', 'every time, from the start to the end'), B('في آخر سطر فقط', 'only in the last line'), B('لا نشرحه أبداً', 'we never explain it')], B('مرة واحدة تكفي: a service level agreement (SLA).', 'Once is enough: a service level agreement (SLA).')),
    T(B('كلمة واحدة مكان: at this point in time', 'One word for: at this point in time'), ['now', 'currently'], B('خمس كلمات معناها «الآن»، فتكفي كلمة واحدة: now.', 'Five words that mean this moment, so we write now.')),
    T(B('كلمة واحدة مكان: in the event that', 'One word for: in the event that'), ['if'], B('عبارة رسمية طويلة معناها «إذا»، فنكتب if.', 'It is a long, formal phrase for a condition: if.')),
    O(B('رتّب المراجعة:', 'Put the checks in order:'), ['Write the text.', 'Check the meaning and the order.', 'Cut the extra words.', 'Correct the letters and commas.', 'Publish it.'], B('من الكبير إلى الصغير: المعنى، ثم الجمل، ثم الحروف.', 'From big to small: the meaning, the sentences, and then the letters.'))
  ]
};
