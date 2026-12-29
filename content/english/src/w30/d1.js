const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('صوت واحد في كل صفحة', 'One voice on every page'),
  goal: B('تكتب بصوت ثابت: تخاطب القارئ بـ you، وفي المضارع، وتغيّر النبرة حسب الموقف.', 'Write with one voice: talk to the reader as you, in the present, and change the tone to fit the moment.'),
  learn: [
    L(B('لماذا دليل أسلوب؟', 'Why a style guide?'),
      B("**style guide** = قواعد يتفق عليها كل من يكتب، فتبدو الصفحات كأن شخصاً واحداً كتبها.\n\nلا تكتب قواعدك من الصفر. اختر دليلاً مجانياً معروفاً:\n- **Google developer documentation style guide**\n- **Microsoft Writing Style Guide**\n\nثم أضف صفحة واحدة لمشروعك فيها ما يخصك فقط:\n- **We follow** the Google style guide.\n- **We write** workflow, **not** flow or scenario.\n- **We use** American spelling.\n- **If a rule makes the text harder to read, break it.**\n\nالدليل يوفّر النقاش: لا أحد يضيع ساعة على كتابة email أو e-mail.", "A **style guide** is a set of rules that all the writers agree on, so that the pages sound like one person wrote them.\n\nDo not write your own rules from zero. Choose a free guide that people know:\n- the **Google developer documentation style guide**\n- the **Microsoft Writing Style Guide**\n\nThen add one page for your project, with only your own rules:\n- **We follow** the Google style guide.\n- **We write** workflow, **not** flow or scenario.\n- **We use** American spelling.\n- **If a rule makes the text harder to read, break it.**\n\nA guide saves you from long discussions: nobody loses an hour on email or e-mail."),
      'We follow the Google style guide.',
      B('دليل من أربعين صفحة لا يقرؤه أحد. صفحة واحدة مع رابط إلى دليل كبير تكفي.', 'Nobody reads a guide of forty pages. One page with a link to a big guide is enough.')),
    L(B('خاطب القارئ: you', 'Talk to the reader: you'),
      B("التوثيق حديث مع شخص واحد:\n- ✗ **The user** is able to export the list.\n- ✓ **You can** export the list.\n\nوالخطوات أوامر مباشرة، بلا you:\n- ✗ You should click Save.\n- ✓ **Click** Save.\n\nو we؟\n- **We recommend** a queue. ← الفريق ينصح: مقبول\n- ✗ In this step, **we will** open the settings. ← من نحن؟\n- ✓ In this step, **you** open the settings.\n\nوأنت تتكلم عن شخص ثالث لا تعرفه؟ استعمل **they**: When **a teammate** opens the link, **they** see the form.", "Docs are a talk with one person:\n- ✗ **The user** is able to export the list.\n- ✓ **You can** export the list.\n\nSteps are orders, with no you:\n- ✗ You should click Save.\n- ✓ **Click** Save.\n\nWhat about we?\n- **We recommend** a queue. ← The team gives advice: this is fine\n- ✗ In this step, **we will** open the settings. ← Who is we?\n- ✓ In this step, **you** open the settings.\n\nWhen you talk about another person that you do not know, use **they**: When **a teammate** opens the link, **they** see the form."),
      'You can export the list as a file.',
      B('مرة you ومرة the user في الصفحة نفسها يربك القارئ: هل تتكلم عني أم عن عميلي؟', 'If a page says you in one line and the user in the next, readers ask: is it me, or my client?')),
    L(B('اكتب في المضارع', 'Write in the present'),
      B("البرنامج يفعل الشيء نفسه كل يوم، فاكتب بالمضارع:\n- ✗ When you click Send, the app **will send** the form.\n- ✓ When you click Send, the app **sends** the form.\n- ✗ The API **will return** a list.\n- ✓ The API **returns** a list.\n\nمتى نستعمل will؟ فقط لما سيحدث حقاً لاحقاً:\n- Version 1 **will stop working** on 1 June.\n- We **will email** you before the change.\n\nوالمعلوم أوضح من المجهول، إلا إذا كان الفاعل لا يهم:\n- ✓ **The app deletes** old files every night.\n- ✓ Your password **is stored** safely. ← لا يهم من يخزنها", "A program does the same thing every day, so write in the present:\n- ✗ When you click Send, the app **will send** the form.\n- ✓ When you click Send, the app **sends** the form.\n- ✗ The API **will return** a list.\n- ✓ The API **returns** a list.\n\nWhen do we use will? Only for what really happens later:\n- Version 1 **will stop working** on 1 June.\n- We **will email** you before the change.\n\nActive is clearer than passive, but not if it does not matter who does it:\n- ✓ **The app deletes** old files every night.\n- ✓ Your password **is stored** safely. ← It does not matter who does it"),
      'When you click Send, the app sends the form.',
      B('✗ The API will returns a list. إما returns أو will return، لا الاثنان معاً.', '✗ The API will returns a list. It is returns or will return, and not the two together.')),
    L(B('الصوت ثابت والنبرة تتغير', 'The voice stays, and the tone changes'),
      B("- **voice** = شخصيتك في الكتابة، ولا تتغير: ودود وواضح ومحترم.\n- **tone** = كيف يبدو كلامك في هذا الموقف.\n\n| الموقف | النبرة | مثال |\n|---|---|---|\n| ترحيب | دافئة | **Welcome! Let's send your first alert.** |\n| خطأ | هادئة ومفيدة | **We couldn't save the form. Try again in a minute.** |\n| حذف | جادة ومباشرة | **This deletes 40 orders. You can't undo it.** |\n| نجاح | قصيرة | **Saved.** |\n\nاسأل: ما شعور القارئ الآن؟ من فقد عمله لا يريد نكتة ولا علامة تعجب.", "- your **voice** is who you are when you write, and it does not change: friendly, clear and respectful.\n- your **tone** is how you sound in this moment.\n\n| The moment | The tone | For example |\n|---|---|---|\n| a welcome | warm | **Welcome! Let's send your first alert.** |\n| an error | calm and useful | **We couldn't save the form. Try again in a minute.** |\n| a delete | serious and direct | **This deletes 40 orders. You can't undo it.** |\n| a success | short | **Saved.** |\n\nAsk: how does the reader feel now? People who just lost their work do not want a joke, or a sign like this: !"),
      "This deletes 40 orders. You can't undo it.",
      B('✗ Oops! Something went wrong 😅 لا تقول ماذا حدث ولا ماذا أفعل.', '✗ Oops! Something went wrong 😅 It does not say what happened, or what to do.')),
    L(B('اكتب كما تتكلم مع زميل', 'Write as you talk to a teammate'),
      B("نبرة أدلة اليوم ودودة وبسيطة. قارن:\n\n✗ Prior to commencing the installation, it is necessary to ensure that the prerequisites have been fulfilled.\n✓ **Before you start, check that you have** a key and n8n 2 or later.\n\nثلاث أدوات:\n1. **contractions** مقبولة: don't، you're، it's\n2. كلمة قصيرة بدل طويلة: use لا utilize، start لا commence، help لا facilitate\n3. جملة لكل فكرة، وأقل من 25 كلمة تقريباً\n\nاختبار: اقرأها بصوتك. هل ستقولها لزميل بجانبك؟\n\nولكن ودود لا تعني ثرثاراً: احذف Hi there, friend! من وسط الخطوات.", "Today's guides are friendly and simple. Compare:\n\n✗ Prior to commencing the installation, it is necessary to ensure that the prerequisites have been fulfilled.\n✓ **Before you start, check that you have** a key and n8n 2 or later.\n\nThree tools:\n1. **contractions** are fine: don't, you're, it's\n2. a short word for a long one: use for utilize, start for commence, help for facilitate\n3. one sentence for each idea, with fewer than about 25 words\n\nA test: read it aloud. Would you say it to the person next to you?\n\nBut friendly does not mean that you talk a lot: take Hi there, friend! out of the steps."),
      'Before you start, check that you have a key.',
      B('بعض النصوص القانونية والعقود لا تقبل don’t. اتبع هناك أسلوب الجهة نفسها.', 'Some legal texts and contracts do not use don’t. There, follow the style of that company.'))
  ],
  practice: [
    P('حوّل: The user should click Export. / The API will return an error. / In this step, we will create a key.', 'Change these: The user should click Export. / The API will return an error. / In this step, we will create a key.',
      'Click Export. / The API returns an error. / In this step, you create a key.', 'Click Export. / The API returns an error. / In this step, you create a key.'),
    P('أيّ نبرة؟ «Payment failed. We did not take any money. Try another card.»', 'Which tone is this? «Payment failed. We did not take any money. Try another card.»',
      'هادئة ومفيدة: ماذا حدث، وما الذي لم يحدث، وماذا أفعل.', 'Calm and useful: what happened, what did not happen, and what to do.'),
    P('اكتب رسالة خطأ أفضل من: Oops! Error 😅', 'Write a better error message than: Oops! Error 😅',
      "مثل: We couldn't send your message. Check your connection, and try again.", "For example: We couldn't send your message. Check your connection, and try again."),
    P('بسّط: You must utilize the token prior to commencing the export.', 'Make it simple: You must utilize the token prior to commencing the export.',
      'مثل: Use the token before you start the export.', 'For example: Use the token before you start the export.'),
    P('افتح README في أحد مشاريعك، وعدّ: كم مرة the user، وكم مرة will؟ صحّحها.', 'Open the README of one of your projects, and count: how many times do you see the user, and will? Correct them.',
      'لا the user حين تقصد القارئ، ولا will إلا للمستقبل.', 'No the user when you mean the reader, and will only for the future.'),
    P('اكتب ثلاثة أسطر تصف صوت مشروعك: We are … , but not …', 'Write three lines about the voice of your project: We are … , but not …',
      'مثل: We are friendly, but not childish. We are clear, but not cold.', 'For example: We are friendly, but not childish. We are clear, but not cold.')
  ],
  code: [
    { u: B('دليل أسلوب من صفحة', 'A one-page style guide'), p: '# Style guide for ___\n\nWe follow the ___ style guide. These are our own rules:\n- We talk to the reader as you.\n- We write in the present.\n- We write ___ , not ___ .\n- We use ___ spelling.\n\nOur voice: ___ , ___ and ___ .' },
    { u: B('نبرة لكل موقف', 'A tone for each moment'), p: 'Welcome: ___\nError: We couldn\'t ___ . ___ , and try again.\nDelete: This deletes ___ . You can\'t undo it.\nSuccess: ___ .' }
  ],
  words: [
    W('style guide', 'دليل الأسلوب', 'the rules for how a team writes', 'Our style guide is one page.'),
    W('voice', 'صوت الكاتب وشخصيته', 'the way that a writer always sounds', 'Our voice is friendly and clear.'),
    W('tone', 'نبرة', 'how a text sounds in one moment', 'The tone of an error message is calm.'),
    W('second person', 'صيغة المخاطَب', 'the form with you', 'Write the docs in the second person.'),
    W('present tense', 'الزمن المضارع', 'the form for now and for every day', 'Use the present tense in docs.'),
    W('consistent', 'موحّد ومتسق', 'the same in all places', 'The names must be consistent.'),
    W('calm', 'هادئ', 'quiet, and not angry or afraid', 'Keep a calm tone.'),
    W('serious', 'جادّ', 'not funny, because it matters', 'A warning needs a serious tone.')
  ],
  drills: [
    SAY('When you click Send, the app sends the form.'),
    FIX('The API will returns a list of orders.', ['The API returns a list of orders.', 'The API will return a list of orders.'], [B('إما will والفعل الأصلي، أو s.', 'It is will with the base verb, or the s.')]),
    FIX('When a teammate open the link, they see the form.', ['When a teammate opens the link, they see the form.'], [B('a teammate مفرد.', 'a teammate is one person.')]),
    WRITE('خاطب القارئ مباشرة: The user can export the list. (ابدأ بـ You)', 'Talk to the reader: The user can export the list. (start with You)', ['You can export the list.'], [B('You can ثم الفعل.', 'You can, and then the verb.')]),
    FREE('اكتب رسالة خطأ لنموذج لم يُحفظ، في جملتين على الأقل: ماذا حدث مع couldn’t، ثم ماذا يفعل القارئ مع try أو check.', 'Write an error message for a form that was not saved, in at least two sentences: what happened, with couldn’t, and what the reader can do, with try or check.',
      "We couldn't save your form. Check your connection, and try again. Your answers are still here.",
      [RU("\\b(couldn't|could not|can't|cannot)\\b", 'ماذا حدث', 'what happened'), RU('\\b(try|check)\\b', 'ماذا يفعل القارئ', 'what the reader can do'), RU('\\b(oops|whoops|uh-oh|sorry about that)\\b', 'بلا Oops', 'no Oops', { not: 1 }), RU('\\b(you did|your fault|invalid|illegal)\\b', 'لا لوم للقارئ', 'no blame', { not: 1 }), RU('!', 'بلا علامة تعجب', 'no !', { not: 1 }), SENT(2)],
      ["Oops! We couldn't save it. Try again.", 'The form failed. That is bad.'],
      [B("ابدأ بـ We couldn't …", "Start with We couldn't …")])
  ],
  read: [
    R('Google developer documentation style guide — Highlights', 'https://developers.google.com/style/highlights', 'صفحة واحدة فيها أهم القواعد كلها. احفظها في ملاحظاتك.', 'One page with all the most important rules. Keep it in your notes.'),
    R('Microsoft Writing Style Guide — Top 10 tips', 'https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice', 'عشر نصائح قصيرة، ومع كل واحدة مثال قبل وبعد.', 'Ten short tips, with examples of before and after.')
  ],
  challenge: B('اجمع ثلاث رسائل خطأ من تطبيقات تستعملها هذا الأسبوع. لكل واحدة: هل قالت ماذا حدث، وماذا تفعل؟ أعد كتابة أسوأها.', 'Collect three error messages from apps that you use this week. For each one: did it say what happened, and what to do? Write the worst one again.'),
  quiz: [
    Q(B('أيّ جملة تناسب التوثيق؟', 'Which sentence is right for docs?'), ['You can change the name later.', 'The user will be able to change the name later on.', 'We will change the name.', 'One can change the name.'], B('تخاطب القارئ بـ you، والجملة قصيرة وفي المضارع.', 'It talks to the reader as you, and it is short and in the present.')),
    Q(B('When the form is empty, the API ___ an error.', 'When the form is empty, the API ___ an error.'), ['returns', 'will returns', 'returning', 'return'], B('هذا ما يحدث كل مرة، فنستعمل المضارع مع s.', 'It happens every time, so we use the present with an s.')),
    Q(B('أين تصحّ will في التوثيق؟', 'Where is will right in docs?'), ['Version 1 will stop working on 1 June.', 'The button will open the settings page for you.', 'The API will return JSON.', 'You will click Save.'], B('هذا حدث حقيقي في المستقبل، والباقي يحدث كل يوم.', 'This really happens in the future. The others happen every day.')),
    Q(B('voice و tone. أيّهما يتغير حسب الموقف؟', 'Voice and tone: which one changes with the moment?'), ['tone', 'voice', 'both, all the time', 'neither'], B('الصوت شخصيتك الثابتة، والنبرة تتبع شعور القارئ.', 'Your voice stays, and the tone follows how the reader feels.')),
    Q(B('المستخدم على وشك حذف كل ملفاته. تكتب:', 'A person is about to delete all their files. You write:'), ["This deletes all 12 files. You can't undo it.", 'Wow, spring cleaning time! Ready to say goodbye?', 'Are you sure?', 'Files!'], B('نبرة جادة تقول ماذا سيحدث وكم ملفاً بالضبط.', 'The tone is serious. It says what will happen, and to how many files.')),
    Q(B('الكلمة الأبسط لـ utilize:', 'The simple word for utilize:'), ['use', 'commence', 'facilitate', 'ensure'], B('كلمة use تقول المعنى نفسه بثلاثة أحرف فقط.', 'use says the same with only three letters.')),
    T(B('أكمل بكلمة واحدة: Our names must be ___ on every page. (موحّدة)', 'Complete with one word: Our names must be ___ on every page. (the same in all places)'), ['consistent'], B('consistent تعني أن الشيء نفسه يُكتب بالشكل نفسه دائماً.', 'consistent means that you write the same thing in the same way.')),
    T(B('أكمل بكلمة واحدة: When a client opens the link, ___ see the form. (شخص لا نعرفه)', 'Complete with one word: When a client opens the link, ___ see the form. (a person that we do not know)'), ['they'], B('نستعمل they لشخص واحد عندما لا نعرف من يكون.', 'We use they for one person when we do not know who it is.')),
    O(B('رتّب رسالة خطأ جيدة:', 'Put a good error message in order:'), ["We couldn't send your file.", 'It is bigger than 10 MB.', 'Choose a smaller file, and try again.'], B('ماذا حدث، ثم لماذا، ثم ماذا يفعل القارئ الآن.', 'What happened, why, and what the reader can do now.'))
  ]
};
