const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('ملاحظات تنفعك بعد شهر', 'Notes that still help after a month'),
  goal: B('تدوّن بالإنجليزية بطريقة تساعدك على التذكّر: أسئلة في الهامش، وفكرة واحدة في كل ملاحظة، وبكلماتك أنت.', 'Take notes in English in a way that helps you remember: questions at the side, one idea in each note, and your own words.'),
  learn: [
    L(B('طريقة كورنيل', 'The Cornell way'),
      B("قسّم الصفحة ثلاثة أجزاء:\n- **الجزء الكبير**: ملاحظاتك وأنت تقرأ أو تسمع\n- **عمود ضيق**: أسئلة وكلمات مفتاحية (**cues**)، تكتبها بعد ذلك\n- **سطران في الأسفل**: الخلاصة\n\nمثال:\n| Cue | Notes |\n|---|---|\n| Why a queue? | Orders wait in line, and none is lost when the store is offline. |\n| When not? | Small shops with ten orders a day. |\n\nSummary: A queue helps when many orders come at once.\n\nالقوة في المراجعة: غطِّ الملاحظات، وأجب عن الأسئلة من الذاكرة.", "Divide the page into three parts:\n- the **big part**: your notes while you read or listen\n- a **small column**: questions and key words (**cues**), which you write after that\n- **two lines at the end**: the summary\n\nFor example:\n| Cue | Notes |\n|---|---|\n| Why a queue? | Orders wait in line, and none is lost when the store is offline. |\n| When not? | Small shops with ten orders a day. |\n\nSummary: A queue helps when many orders come at once.\n\nIts power is in the review: cover the notes, and answer the questions from memory."),
      'Cover your notes, and answer the questions from memory.',
      B('إعادة قراءة الملاحظات تبدو مريحة، ولكن محاولة التذكّر هي التي تثبّت.', 'It feels good to read your notes again, but trying to remember is what helps you keep them.')),
    L(B('فكرة واحدة في كل ملاحظة', 'One idea in each note'),
      B("**atomic note** = ملاحظة صغيرة فيها فكرة واحدة:\n1. **العنوان جملة كاملة** تقول الفكرة، لا موضوعاً.\n2. من جملتين إلى خمس جمل بكلماتك.\n3. المصدر والتاريخ.\n4. رابط إلى ملاحظة أخرى.\n\n✗ العنوان: Queues\n✓ العنوان: **A queue keeps orders safe when the store is offline**\n\nبعد ستة أشهر، ستقرأ العناوين وحدها وتفهم.\n\nفكرتان في ملاحظة واحدة؟ اجعلها اثنتين (**split it in two**).", "An **atomic note** is a small note with one idea:\n1. **The title is a full sentence** that says the idea, and not a topic.\n2. Two to five sentences, in your own words.\n3. The source and the date.\n4. A link to another note.\n\n✗ Title: Queues\n✓ Title: **A queue keeps orders safe when the store is offline**\n\nAfter six months, you can read only the titles and understand.\n\nAre there two ideas in one note? **Split it in two.**"),
      'A queue keeps orders safe when the store is offline.',
      B('لا تصنع مئة ملاحظة من كتاب واحد. خمس تستعملها أنفع من مئة لا تفتحها.', 'Do not make a hundred notes from one book. Five that you use are better than a hundred that you never open.')),
    L(B('بكلماتك، وبالإنجليزية', 'In your own words, in English'),
      B("لماذا بكلماتك؟ لأنك لا تستطيع أن تعيد صياغة ما لم تفهمه.\n\nالمصدر: «Idempotent operations can be applied multiple times without changing the result beyond the initial application.»\n✗ نسخ الجملة\n✓ ملاحظتي: **If I run it twice, nothing more happens. Like the button on a lift.**\n\nوإن احتجت العربية للكلمة الصعبة، فضعها بين قوسين. ولكن الجملة نفسها بالإنجليزية.\n\nنصيحة: مثال من **عملك أنت** أفضل من مثال الكتاب:\n**In my project**, the ID check does this.", "Why in your own words? You cannot say in another way what you did not understand.\n\nThe source: «Idempotent operations can be applied multiple times without changing the result beyond the initial application.»\n✗ copy the sentence\n✓ my note: **If I run it twice, nothing more happens. Like the button on a lift.**\n\nIf you need your own language for a hard word, put it in brackets. But the sentence itself is in English.\n\nA tip: an example from **your own work** is better than the one in the book:\n**In my project**, the ID check does this."),
      'If I run it twice, nothing more happens.',
      B('ملاحظات من نسخ ولصق تجعلك تظن أنك تعلمت. اختبر نفسك: أغلقها واشرحها.', 'Notes from copy and paste make you think that you learned. Test yourself: close them and explain.')),
    L(B('رموز للسرعة', 'Signs to write faster'),
      B("عندما تسمع، لا وقت للجمل الكاملة:\n\n| الرمز | المعنى |\n|---|---|\n| `→` | leads to |\n| `w/` و `w/o` | with و without |\n| `b/c` | because |\n| `~` | about |\n| `?` | لست متأكداً، اسأل |\n| `!` | مهم |\n| `=` | means |\n| `vs` | مقابل |\n| `L:` | Lina قالت |\n\nمثال: `queue → no lost orders, b/c they wait. ~100/day. cost?`\n\nوخلال ساعة، حوّلها إلى جمل:\n**A queue means no lost orders, because they wait. We have about 100 a day. I need to ask about the cost.**", "When you listen, there is no time for full sentences:\n\n| Sign | Meaning |\n|---|---|\n| `→` | leads to |\n| `w/` and `w/o` | with and without |\n| `b/c` | because |\n| `~` | about |\n| `?` | I'm not sure, ask |\n| `!` | important |\n| `=` | means |\n| `vs` | against |\n| `L:` | Lina said |\n\nFor example: `queue → no lost orders, b/c they wait. ~100/day. cost?`\n\nWithin an hour, turn it into sentences:\n**A queue means no lost orders, because they wait. We have about 100 a day. I need to ask about the cost.**"),
      'I need to ask about the cost.',
      B('بعد أسبوع لن تفهم رموزك. الساعة الأولى هي وقت التنظيف.', 'After a week, you will not understand your own signs. Clean them up in the first hour.')),
    L(B('راجع في مواعيد', 'Review at the right times'),
      B("ننسى كثيراً في الأيام الأولى. لذلك راجع على فترات تكبر:\n- **the same day**: نظّف الملاحظات\n- **the next day**: أجب عن الأسئلة (دقيقتان)\n- **a week later**: مرة أخرى\n- **a month later**: مرة أخيرة\n\nهذا هو **spaced repetition**، وصفحة المراجعة في هذا الموقع تعمل به.\n\nجمل للمراجعة:\n- **What was the main idea?**\n- **Can I explain it without looking?**\n- **Where can I use it?**\n\nلا تتذكر؟ جيد، الآن اقرأها. المحاولة نفسها نافعة.", "We forget a lot in the first days. So review with more and more time between:\n- **the same day**: clean up your notes\n- **the next day**: answer the questions (two minutes)\n- **a week later**: again\n- **a month later**: one last time\n\nThis is called **spaced repetition**, and the review page of this site works in this way.\n\nQuestions for a review:\n- **What was the main idea?**\n- **Can I explain it without looking?**\n- **Where can I use it?**\n\nYou do not remember? Good, now read it. It helps you that you tried."),
      'Can I explain it without looking?',
      B('مراجعة ساعة واحدة ليلة الاختبار أضعف من خمس دقائق في أربعة أيام مختلفة.', 'One hour on the night before a test is weaker than five minutes on four different days.'))
  ],
  practice: [
    P('أيّ عنوان يصلح لملاحظة؟ «Backups» / «A backup is only good if you tested it» / «Notes 3»', 'Which title is good for a note? «Backups» / «A backup is only good if you tested it» / «Notes 3»',
      'الثاني: جملة كاملة تقول الفكرة.', 'The second: a full sentence that says the idea.'),
    P('حوّل إلى جمل: `new form → fewer errors, b/c shorter. ~20% . test w/ 5 users!`', 'Turn it into sentences: `new form → fewer errors, b/c shorter. ~20% . test w/ 5 users!`',
      'مثل: The new form leads to fewer errors, because it is shorter. It is about 20%. It is important to test it with five users.', 'For example: The new form leads to fewer errors, because it is shorter. It is about 20%. It is important to test it with five users.'),
    P('اكتب سؤالين للعمود الضيق عن هذه الملاحظة: A token has a short life, so a stolen one is less dangerous.', 'Write two questions for the small column about this note: A token has a short life, so a stolen one is less dangerous.',
      'مثل: Why do tokens have a short life? / What happens if one is stolen?', 'For example: Why do tokens have a short life? / What happens if one is stolen?'),
    P('صحّح: Can I explain it without look? / I need ask about the cost. / Split it on two.', 'Correct: Can I explain it without look? / I need ask about the cost. / Split it on two.',
      'without looking / need to ask / split it in two', 'without looking / need to ask / split it in two'),
    P('اقرأ صفحة وثائق واحدة، واكتب عنها ورقة كورنيل كاملة.', 'Read one page of docs, and write a full Cornell page about it.',
      'ملاحظات، وثلاثة أسئلة على الأقل، وخلاصة من سطرين.', 'Notes, at least three questions, and a summary of two lines.'),
    P('غداً: غطِّ الملاحظات وأجب عن الأسئلة بصوتك.', 'Tomorrow: cover the notes, and answer the questions aloud.',
      'اكتب كم سؤالاً أجبت عنه بلا نظر.', 'Write how many questions you could answer without looking.')
  ],
  code: [
    { u: B('ورقة كورنيل', 'A Cornell page'), p: '# ___ (topic, date, source)\n\n| Cue | Notes |\n|---|---|\n| ___ ? | ___ |\n| ___ ? | ___ |\n\nSummary: ___' },
    { u: B('ملاحظة بفكرة واحدة', 'A note with one idea'), p: '# ___ (a full sentence)\n\n___ (2 to 5 sentences, my words)\n\nIn my project: ___\nSource: ___ , ___\nLinked to: ___' }
  ],
  words: [
    W('cue', 'كلمة أو سؤال يذكّرك', 'a word or question that helps you remember', 'Write a cue next to each note.'),
    W('atomic note', 'ملاحظة بفكرة واحدة', 'a small note with only one idea', 'An atomic note has a full sentence as its title.'),
    W('in your own words', 'بكلماتك أنت', 'not copied from the text', 'Explain it in your own words.'),
    W('remember', 'يتذكر', 'to keep something in your mind', 'I remember the main idea.'),
    W('forget', 'ينسى', 'to lose something from your mind', 'We forget a lot in the first days.'),
    W('review', 'يراجع', 'to look at something again to learn it', 'Review your notes the next day.'),
    W('without looking', 'بلا نظر', 'and you do not look at it', 'Can you say it without looking?'),
    W('key word', 'كلمة مفتاحية', 'one important word in a text', 'Write three key words.')
  ],
  drills: [
    SAY('Cover your notes, and answer the questions from memory.'),
    FIX('Can you explain it without look at your notes?', ['Can you explain it without looking at your notes?'], [B('بعد without نستعمل ing.', 'After without, we use ing.')]),
    FIX('I need ask about the cost.', ['I need to ask about the cost.'], [B('كلمة ناقصة بين need والفعل.', 'A word is missing between need and the verb.')]),
    FIX('Say it with your own word.', ['Say it in your own words.'], [B('العبارة ثابتة: in … words.', 'The phrase is fixed: in … words.')]),
    FREE('اكتب ملاحظة بفكرة واحدة عن شيء تعلمته هذا الشهر: جملة تقول الفكرة، ثم السبب مع because، ثم مثال مع In my project أو For example.', 'Write a note with one idea about something that you learned this month: a sentence with the idea, the reason with because, and an example with In my project or For example.',
      'A queue keeps orders safe when the store is offline. This works because the orders wait in line. In my project, about a hundred orders a day go through it.',
      [RU('\\bbecause\\b', 'because', 'because'), RU('\\b(in my (project|work|case)|for example|for instance)\\b', 'مثال', 'an example'), SENT(3)],
      ['Queues. They are good. I like them because they are fast.', 'A queue is good. In my project I use it. It helps us a lot.'],
      [B('الجملة الأولى تصلح عنواناً.', 'The first sentence can be the title.')])
  ],
  read: [
    R('Cornell University — The Cornell note taking system', 'https://lsc.cornell.edu/how-to-study/taking-notes/cornell-note-taking-system/', 'الطريقة من الجامعة التي بدأت فيها، مع شرح بالفيديو.', 'The system from the university where it started, with videos.')
  ],
  challenge: B('اختر درساً من هذا الموقع قرأته قبل شهر. اكتب من الذاكرة كل ما بقي منه في خمس جمل، ثم افتحه وقارن. ما الذي ضاع؟ اكتب له سؤالاً للمراجعة.', 'Choose a lesson from this site that you read a month ago. From memory, write all that you still know in five sentences. Then open it and compare. What did you lose? Write a review question for it.'),
  quiz: [
    Q(B('ماذا تكتب في العمود الضيق في طريقة كورنيل؟', 'What goes in the small column of a Cornell page?'), [B('أسئلة وكلمات مفتاحية', 'questions and key words'), B('الملاحظات كاملة مرة ثانية', 'all the notes for a second time'), B('أسماء الحاضرين', 'the names of the people there'), B('رسوم للزينة', 'nice pictures')], B('الأسئلة تجعلك تختبر نفسك وتتذكر عندما تغطي الملاحظات.', 'With the questions, you can cover the notes and test yourself.')),
    Q(B('أيّ عنوان أفضل لملاحظة؟', 'Which title is best for a note?'), ['Short names are hard to search', 'Names', 'Important things to remember about names, part 2', 'Note 14'], B('جملة تقول الفكرة، فتكفي قراءتها بعد شهور.', 'It says the idea, so the title is enough after some months.')),
    Q(B('b/c في ملاحظات سريعة تعني:', 'b/c in fast notes means:'), ['because', 'before class', 'back to code', 'be careful'], B('b/c اختصار because للملاحظات فقط، لا للإيميلات.', 'b/c is because, only for your notes and not for emails.')),
    Q(B('أيّ مراجعة أقوى؟', 'Which review is stronger?'), [B('أغطي وأجيب من الذاكرة', 'cover the notes, and answer from memory'), B('أقرأ الملاحظات خمس مرات متتالية', 'read the notes five times, one after the other'), B('ألوّن كل السطور', 'colour all the lines'), B('أنسخها بخط أجمل', 'copy them in nicer letters')], B('محاولة التذكّر تثبّت المعلومة أكثر من إعادة القراءة.', 'Trying to remember helps more than reading again.')),
    Q(B('Try to say it without ___ at the page.', 'Try to say it without ___ at the page.'), ['looking', 'look', 'to look', 'looked'], B('without حرف جر، فيأتي الفعل بعده بنهاية ing.', 'without is a preposition, so the verb takes ing.')),
    Q(B('متى تنظّف ملاحظات اجتماع سريعة؟', 'When do you clean up fast notes from a meeting?'), [B('خلال ساعة', 'within an hour'), B('بعد شهر من الاجتماع', 'a month after the meeting'), B('قبل الاجتماع القادم', 'before the next meeting'), B('لا أنظفها', 'never')], B('ما زلت تتذكر ما تعنيه الرموز، وغداً ستنسى نصفها.', 'You still know what your signs mean. Tomorrow you will lose half.')),
    T(B('أكمل بكلمة واحدة: Say it in your ___ words.', 'Complete with one word: Say it in your ___ words.'), ['own'], B('in your own words تعني بلا أيّ نسخ من النص الأصلي.', 'in your own words means not copied from the text.')),
    T(B('أكمل بكلمة واحدة: Two ideas? ___ the note in two. (اقسم)', 'Complete with one word: Two ideas? ___ the note in two. (make two parts)'), ['split', 'divide', 'cut', 'break'], B('split in two تعني اجعلها جزأين، وكل فكرة وحدها.', 'split in two means to make two parts, with one idea in each.')),
    O(B('رتّب مواعيد المراجعة:', 'Put the review times in order:'), ['Clean up the notes on the same day.', 'Answer the questions the next day.', 'Answer them again a week later.', 'Try one last time after a month.'], B('الفترة تكبر كل مرة، وهذا هو التكرار المتباعد.', 'The time between gets longer: this is spaced repetition.'))
  ]
};
