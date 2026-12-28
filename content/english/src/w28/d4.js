const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('أعد الصياغة ولا تُضع المعنى', 'Say it another way, and keep the meaning'),
  goal: B('تنقل فكرة غيرك بأسلوبك بأمانة: تغيّر الكلمات والبناء، ولا تغيّر القوة ولا الشروط ولا الأرقام.', 'Give somebody’s idea in your own way, honestly: change the words and the structure, but not the strength, the conditions or the numbers.'),
  learn: [
    L(B('أربع أدوات', 'Four tools'),
      B("الأصل: The team decided to delay the launch because the tests failed.\n\n1. **مرادف** (synonym): postpone بدل delay\n2. **ترتيب آخر**: Because the tests failed, …\n3. **معلوم ↔ مجهول**: The launch **was delayed** …\n4. **فعل ↔ اسم**: decided → **the decision** to …\n\nاستعمل **أداتين على الأقل** معاً:\n✓ Failed tests are the reason why the launch was postponed.\n\n✗ The group decided to delay the start because the tests failed. → تبديل كلمتين فقط، وما زال البناء نفسه: هذا نسخ.", "The text: The team decided to delay the launch because the tests failed.\n\n1. a **synonym**: postpone for delay\n2. **another order**: Because the tests failed, …\n3. **active ↔ passive**: The launch **was delayed** …\n4. **verb ↔ noun**: decided → **the decision** to …\n\nUse **two tools or more** at the same time:\n✓ Failed tests are the reason why the launch was postponed.\n\n✗ The group decided to delay the start because the tests failed. → Only two new words, and the same structure: this is a copy."),
      'The launch was postponed, because the tests failed.',
      B('لا تبدّل المصطلح التقني: webhook تبقى webhook، و API key تبقى API key.', 'Do not change a technical term: a webhook stays a webhook, and an API key stays an API key.')),
    L(B('المرادف ليس توأماً', 'A synonym is not a twin'),
      B("كلمات متقاربة، ومعناها مختلف:\n- **may** ≠ will\n- **often** ≠ always\n- **reduce** ≠ remove\n- **some** ≠ most\n- **suggest** ≠ prove\n- **cheap** (قد تعني رديئاً) ≠ **low-cost** (محايدة)\n- **problem** ≠ **disaster**\n\nالأصل: The update **may** slow down **some** old phones.\n✗ The update slows down old phones. → أقوى من الأصل!\n✓ **Some** older phones **may** be slower after the update.\n\nقبل أن تختار مرادفاً، انظر في القاموس إلى **مثال** لا إلى المعنى وحده.", "These words are near each other, but they do not mean the same:\n- **may** ≠ will\n- **often** ≠ always\n- **reduce** ≠ remove\n- **some** ≠ most\n- **suggest** ≠ prove\n- **cheap** (it can sound bad) ≠ **low-cost** (it takes no side)\n- **problem** ≠ **disaster**\n\nThe text: The update **may** slow down **some** old phones.\n✗ The update slows down old phones. → It is stronger than the text!\n✓ **Some** older phones **may** be slower after the update.\n\nBefore you choose a synonym, look at an **example** in the dictionary, and not only at the meaning."),
      'Some older phones may be slower after the update.',
      B('أخطر ما يضيع في الصياغة ثلاث كلمات صغيرة: may، و some، و only.', 'Three small words are the easiest to lose, and the most dangerous: may, some and only.')),
    L(B('من فعل إلى اسم، بحذر', 'From verb to noun, with care'),
      B("الأسماء تجعل النص رسمياً:\n- decide → **decision**\n- fail → **failure**\n- improve → **improvement**\n- discuss → **discussion**\n- grow → **growth**\n- analyse → **analysis**\n\nفي تقرير: **The decision** to wait came after **a discussion** with the client.\nفي رسالة: We talked to the client and **decided** to wait. ← أوضح\n\nكثرة الأسماء تثقل:\n✗ The implementation of the improvement of the speed of the page …\n✓ We made the page faster.\n\nاسمان متتاليان مع of يكفيان. الثالث علامة خطر.", "Nouns make a text formal:\n- decide → **decision**\n- fail → **failure**\n- improve → **improvement**\n- discuss → **discussion**\n- grow → **growth**\n- analyse → **analysis**\n\nIn a report: **The decision** to wait came after **a discussion** with the client.\nIn a message: We talked to the client and **decided** to wait. ← It is clearer.\n\nToo many nouns make it heavy:\n✗ The implementation of the improvement of the speed of the page …\n✓ We made the page faster.\n\nTwo nouns with of are enough. The third one is a warning."),
      'The decision to wait came after a discussion with the client.',
      B('✗ We made a discuss. ✓ We had a discussion. مع discussion نستعمل have.', '✗ We made a discuss. ✓ We had a discussion. We use have with discussion.')),
    L(B('قارن جملة بجملة', 'Compare sentence by sentence'),
      B("بعد الصياغة، ضع النصين جنباً إلى جنب، وافحص خمسة أشياء:\n1. **الأرقام** والوحدات هي نفسها؟\n2. **القوة**: may / suggests / shows؟\n3. **الشروط**: if / unless / only؟\n4. **من فعل**؟ لم ينتقل الفعل إلى شخص آخر؟\n5. **المصدر** مذكور؟\n\nمثال على انتقال الفاعل:\nالأصل: Lina told Omar that **his** code failed.\n✗ Lina's code failed.\n\nوبعد الفحص، اقرأ نسختك وحدها: هل يفهمها من لم يقرأ الأصل؟", "After you reword it, put the two texts next to each other. Check five things:\n1. Are the **numbers** and units the same?\n2. The **strength**: may / suggests / shows?\n3. The **conditions**: if / unless / only?\n4. **Who did it?** Did the action move to another person?\n5. Is the **source** there?\n\nHere the action moved:\nThe text: Lina told Omar that **his** code failed.\n✗ Lina's code failed.\n\nAfter that, read only your version: can a person who did not read the text understand it?"),
      'Did I keep the numbers and the conditions?',
      B('إن لم تفهم الجملة الأصلية تماماً، فلا تعد صياغتها. اقتبسها، أو اسأل.', 'If you do not fully understand the sentence, do not reword it. Quote it, or ask.')),
    L(B('قلها لقارئ آخر', 'Say it for another reader'),
      B("إعادة الصياغة ليست للأمانة فقط. هي أداة لتغيير القارئ:\n\n**للمطور**: The webhook times out after 5 seconds, so the queue retries it.\n**لصاحب المتجر**: If the store doesn't answer in 5 seconds, we send the order again.\n**للمدير**: No order is lost when the store is slow.\n\nجُمل للكلام:\n- **In other words**, …\n- **What this means is** …\n- **Put simply**, …\n- **Let me put it another way.**\n- **So what you're saying is** … **Right?** ← لتتأكد أنك فهمت غيرك\n\nالأخيرة أقوى أداة في أيّ اجتماع.", "To reword is not only about being honest. It also lets you change the reader:\n\n**For a developer**: The webhook times out after 5 seconds, so the queue retries it.\n**For a shop owner**: If the store doesn't answer in 5 seconds, we send the order again.\n**For a manager**: No order is lost when the store is slow.\n\nPhrases for speaking:\n- **In other words**, …\n- **What this means is** …\n- **Put simply**, …\n- **Let me put it another way.**\n- **So what you're saying is** … **Right?** ← to check that you understand somebody\n\nThe last one is the strongest tool in any meeting."),
      "So what you're saying is that we need more time. Right?",
      B('Put simply لا تعني أن السامع بطيء. لا تقل: Let me make it easy for you.', 'Put simply says nothing bad about the listener. Do not say: Let me make it easy for you.'))
  ],
  practice: [
    P('أيّ أداة؟ The team fixed the bug. → The bug was fixed by the team. / We decided … → The decision …', 'Which tool is it? The team fixed the bug. → The bug was fixed by the team. / We decided … → The decision …',
      'من معلوم إلى مجهول / من فعل إلى اسم', 'active to passive / verb to noun'),
    P('ما الذي تغيّر خطأ؟ الأصل: Some users may lose their settings. الصياغة: Users will lose their settings.', 'What went wrong? The text: Some users may lose their settings. The new version: Users will lose their settings.',
      'ضاعت some، وصارت may أقوى: will.', 'some is lost, and may became stronger: will.'),
    P('أعد الصياغة بأداتين: The server crashed because the disk was full.', 'Say it another way, with two tools: The server crashed because the disk was full.',
      'مثل: A full disk was the reason for the crash.', 'For example: A full disk was the reason for the crash.'),
    P('خفّف الأسماء: We did an analysis of the improvement of the speed.', 'Use fewer nouns: We did an analysis of the improvement of the speed.',
      'مثل: We checked how much faster it is.', 'For example: We checked how much faster it is.'),
    P('قل الجملة لثلاثة قراء: The token expires after 24 hours. (مطور / عميل / مدير)', 'Say it for three readers: The token expires after 24 hours. (a developer / a client / a manager)',
      'مثل: refresh it before 24 hours / please log in again every day / people log in once a day, for safety', 'For example: refresh it before 24 hours / please log in again every day / people log in once a day, for safety'),
    P('خذ فقرة من وثائق تعرفها، وأعد صياغتها والصفحة مغلقة، ثم افحصها بالأسئلة الخمسة.', 'Take a paragraph from docs that you know. Say it another way with the page closed, and then check it with the five questions.',
      'اكتب ما وجدته: رقم ضاع؟ شرط؟ مصدر؟', 'Write what you found: a lost number? a condition? the source?')
  ],
  code: [
    { u: B('فحص الصياغة', 'Check your version'), p: '[ ] the same numbers and units\n[ ] the same strength: may, some, only\n[ ] the same conditions: if, unless\n[ ] the same person does it\n[ ] the source is there' },
    { u: B('ثلاثة قراء', 'Three readers'), p: 'For a developer: ___\nFor a client: ___\nFor a manager: ___' }
  ],
  words: [
    W('reword', 'يعيد الصياغة', 'to say the same with other words', 'Can you reword this sentence?'),
    W('synonym', 'مرادف', 'a word with nearly the same meaning', 'Postpone is a synonym of delay.'),
    W('turn into', 'يحوّل إلى', 'to change one thing to another', 'Turn this list into two sentences.'),
    W('low-cost', 'منخفض التكلفة', 'not expensive', 'It is a low-cost plan.'),
    W('active voice', 'صيغة المعلوم', 'the form that says who did it first', 'Use the active voice in a message.'),
    W('faithful', 'أمين في النقل', 'it keeps what the text really says', 'Your version is short and faithful.'),
    W('put simply', 'بعبارة بسيطة', 'in easy words', 'Put simply, no order is lost.'),
    W('meaning', 'معنى', 'what a word or a text says', 'The meaning did not change.')
  ],
  drills: [
    SAY("So what you're saying is that we need more time. Right?"),
    WRITE('حوّلها إلى المجهول بلا by: The team postponed the launch. (ابدأ بـ The launch)', 'Make it passive, with no by: The team postponed the launch. (start with The launch)', ['The launch was postponed.'], [B('was ثم التصريف الثالث.', 'was, and then the third form.')]),
    FIX('We made a discussion with the client.', ['We had a discussion with the client.'], [B('أيّ فعل يأتي مع discussion؟', 'Which verb goes with discussion?')]),
    WRITE('أعد الصياغة بـ because of: The app was slow because the disk was full. (ابدأ بـ The app was slow)', 'Say it with because of: The app was slow because the disk was full. (start with The app was slow)', ['The app was slow because of a full disk.', 'The app was slow because of the full disk.'], [B('بعد because of يأتي اسم: a full disk.', 'After because of comes a noun: a full disk.')]),
    FREE('أعد صياغة هذه الفكرة بكلماتك، مع المصدر، واحتفظ بالقوة والشرط: Hassan writes: «Short messages may help some clients, but only if the main point comes first.»', 'Give this idea in your own words, with the source, and keep the strength and the condition: Hassan writes: «Short messages may help some clients, but only if the main point comes first.»',
      'According to Hassan, brief texts can be useful for a number of clients. This is true only when they start with the most important idea.',
      [RU('\\bHassan\\b', 'المصدر', 'the source'), RU('\\b(may|might|can|could)\\b', 'القوة: may أو can', 'the strength: may or can'), RU('\\b(some|a number of|certain|not all|part of)\\b', 'some أو ما يشبهها', 'some, or words like it'), RU('\\b(only|as long as|provided that|if|when)\\b', 'الشرط', 'the condition'), RU('short messages may help some clients', 'لا نسخ', 'no copy', { not: 1 }), RU('\\b(always|will help|all clients|every client)\\b', 'لا أقوى من الأصل', 'not stronger than the text', { not: 1 })],
      ['Hassan says short messages always help clients.', 'Hassan writes that short messages may help some clients, but only if the main point comes first.'],
      [B('ابدأ بـ According to Hassan, …', 'Start with According to Hassan, …')])
  ],
  read: [
    R('UNC Writing Center — Plagiarism', 'https://writingcenter.unc.edu/tips-and-tools/plagiarism/', 'هذه المرة اقرأ الجزء عن paraphrasing: متى تكون الصياغة نسخاً؟', 'This time, read the part about paraphrasing: when is a new version still a copy?')
  ],
  challenge: B('خذ جملة واحدة من وثائق أداة، وأعد صياغتها خمس مرات مختلفة تماماً. أعطِ الخمس لذكاء اصطناعي واسأله: Which one changed the meaning? ثم احكم أنت.', 'Take one sentence from the docs of a tool, and say it in five very different ways. Give them to an AI, and ask: Which one changed the meaning? Then decide for yourself.'),
  quiz: [
    Q(B('الأصل: This may help some users. أيّ صياغة أمينة؟', 'The text: This may help some users. Which version is honest?'), ['A number of users could find this useful.', 'This will help all of your users from the first day.', 'Users love this.', 'This does not help users.'], B('could بدل may، و a number of بدل some، بلا زيادة.', 'could for may, and a number of for some, with nothing added.')),
    Q(B('كم أداة تستعمل على الأقل لتكون الصياغة لك؟', 'How many tools do you need, at least, to make it yours?'), [B('أداتين', 'two'), B('لا شيء، فتبديل كلمة واحدة يكفي', 'none, one new word is enough'), B('عشر أدوات في كل جملة', 'ten in each sentence'), B('أداة واحدة: المرادف', 'one: the synonym')], B('تبديل كلمة أو كلمتين مع البناء نفسه نسخ.', 'One or two new words with the same structure is still a copy.')),
    Q(B('reduce the errors ليست مثل:', 'reduce the errors is not the same as:'), ['remove the errors', 'cut the number of errors', 'have fewer errors', 'bring the errors down'], B('reduce تعني أقل، و remove تعني لا شيء منها.', 'reduce means fewer, and remove means none.')),
    Q(B('الاسم من decide:', 'The noun of decide:'), ['decision', 'decidement', 'deciding of', 'decisive'], B('decide فعل، و decision اسم، و decisive صفة.', 'decide is a verb, decision a noun, and decisive an adjective.')),
    Q(B('أيّ جملة أوضح في رسالة؟', 'Which sentence is clearer in a message?'), ['We made the page faster.', 'The implementation of the improvement of the speed was done.', 'Speed improvement implementation.', 'The page had an improvement of speed done by us.'], B('فيها فعل واضح ومن قام به، بلا سلسلة طويلة من الأسماء.', 'It has a clear verb and says who did it, with no line of nouns.')),
    Q(B('تريد أن تتأكد أنك فهمت زميلك. تقول:', 'You want to check that you understand a teammate. You say:'), ["So what you're saying is that we wait. Right?", 'You are not clear at all, so please say everything again.', 'OK. (and you guess)', 'What?'], B('تعيد كلامه بصياغتك، فيصححك في الحال إن أخطأت.', 'You say it in your own way, and they can fix it at once.')),
    T(B('أكمل بكلمة واحدة: We ___ a discussion with the client. (في الماضي)', 'Complete with one word: We ___ a discussion with the client. (in the past)'), ['had', 'held'], B('مع discussion نستعمل have، والماضي منه had.', 'We use have with discussion, and the past is had.')),
    T(B('أكمل بكلمة واحدة: In other ___, no order is lost.', 'Complete with one word: In other ___, no order is lost.'), ['words'], B('In other words تأتي قبل الفكرة نفسها بشكل أبسط.', 'In other words comes before the same idea in a simpler form.')),
    O(B('رتّب خطوات إعادة الصياغة:', 'Put the steps in order:'), ['Read the text until you understand it.', 'Close the page.', 'Write the idea in your own way.', 'Compare the numbers and conditions.', 'Add the source.'], B('افهم، ثم أغلق، ثم اكتب، ثم قارن، ثم اذكر المصدر.', 'Understand, close, write, compare, and name the source.'))
  ]
};
