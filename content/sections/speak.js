// Sections of speak.html. Types pronounce / shadow / dictation live in assets/js/speak.js; situations are lessons.
// Sentences are original, written for this site: the English a developer says at work.
var SPEAK_SENTENCES = [
  // beginner
  { id: 'b1', lvl: 'b', en: 'I pushed the fix to the main branch.', ar: 'رفعت الإصلاح على الفرع الرئيسي.' },
  { id: 'b2', lvl: 'b', en: 'The build failed again this morning.', ar: 'فشل الـ build مرة أخرى هذا الصباح.' },
  { id: 'b3', lvl: 'b', en: 'Can you share your screen, please?', ar: 'هل يمكنك مشاركة الشاشة من فضلك؟' },
  { id: 'b4', lvl: 'b', en: 'I will send you the link after the meeting.', ar: 'سأرسل لك الرابط بعد الاجتماع.' },
  { id: 'b5', lvl: 'b', en: 'The workflow runs every hour.', ar: 'الـ workflow يعمل كل ساعة.' },
  { id: 'b6', lvl: 'b', en: 'Please check the error message first.', ar: 'انظر إلى رسالة الخطأ أولاً من فضلك.' },
  { id: 'b7', lvl: 'b', en: 'I am working on the login page today.', ar: 'أنا أعمل على صفحة الدخول اليوم.' },
  { id: 'b8', lvl: 'b', en: 'The data comes from a webhook.', ar: 'البيانات قادمة من webhook.' },
  { id: 'b9', lvl: 'b', en: 'Let me restart the server and try again.', ar: 'دعني أعيد تشغيل الخادم (restart) وأجرّب مرة أخرى.' },
  { id: 'b10', lvl: 'b', en: 'Thank you for the quick review.', ar: 'شكرًا على المراجعة السريعة.' },
  { id: 'b11', lvl: 'b', en: 'The file is too big to upload.', ar: 'الملف كبير جداً على الرفع.' },
  { id: 'b12', lvl: 'b', en: 'I have a question about the API key.', ar: 'عندي سؤال عن مفتاح الـ API.' },
  // intermediate
  { id: 'i1', lvl: 'i', en: 'Yesterday I finished the invoice workflow, and today I am testing it.', ar: 'أمس أنهيت workflow الفواتير، واليوم أجرّبه.' },
  { id: 'i2', lvl: 'i', en: 'I am blocked because I do not have access to the database.', ar: 'أنا متوقف لأنه ليست لدي صلاحية على قاعدة البيانات.' },
  { id: 'i3', lvl: 'i', en: 'Could you take a look at my pull request when you have time?', ar: 'هل يمكنك النظر في الـ pull request الخاص بي عندما يكون لديك وقت؟' },
  { id: 'i4', lvl: 'i', en: 'The request times out after thirty seconds.', ar: 'تنتهي مهلة الطلب بعد ثلاثين ثانية.' },
  { id: 'i5', lvl: 'i', en: 'We should add a retry, because the service fails sometimes.', ar: 'يجب أن نضيف retry، لأن الخدمة تتعطل أحيانًا.' },
  { id: 'i6', lvl: 'i', en: 'I could not reproduce the bug on my machine.', ar: 'لم أستطع تكرار الـ bug على جهازي.' },
  { id: 'i7', lvl: 'i', en: 'It works locally, but it breaks in production.', ar: 'يعمل على جهازي، لكنه يتعطل على الإنتاج.' },
  { id: 'i8', lvl: 'i', en: 'I think the problem is in the date format.', ar: 'أعتقد أن المشكلة في شكل التاريخ.' },
  { id: 'i9', lvl: 'i', en: 'This should take about two days, including testing.', ar: 'سيستغرق هذا نحو يومين، مع الاختبار.' },
  { id: 'i10', lvl: 'i', en: 'Let me walk you through the main steps.', ar: 'دعني أمرّ معك على الخطوات الأساسية.' },
  { id: 'i11', lvl: 'i', en: 'The client wants a daily report by email.', ar: 'العميل يريد تقريراً يومياً على الإيميل.' },
  { id: 'i12', lvl: 'i', en: 'I have updated the documentation with the new steps.', ar: 'حدّثت التوثيق بالخطوات الجديدة.' },
  // advanced
  { id: 'a1', lvl: 'a', en: 'If we cache the response, we can cut the number of API calls by half.', ar: 'لو خزّنّا الرد، يمكننا تقليل عدد طلبات الـ API إلى النصف.' },
  { id: 'a2', lvl: 'a', en: 'I would suggest splitting this workflow into smaller sub-workflows.', ar: 'أقترح أن نقسّم هذا الـ workflow إلى sub-workflows أصغر.' },
  { id: 'a3', lvl: 'a', en: 'The root cause was a missing index on the orders table.', ar: 'السبب الأساسي كان index ناقصاً على جدول الطلبات.' },
  { id: 'a4', lvl: 'a', en: 'I see your point, but I am worried about the extra cost.', ar: 'أفهم وجهة نظرك، لكنني قلق من التكلفة الزائدة.' },
  { id: 'a5', lvl: 'a', en: 'We need to handle the case where the customer has no email address.', ar: 'يجب أن نتعامل مع الحالة التي ليس للعميل فيها إيميل.' },
  { id: 'a6', lvl: 'a', en: 'Before we deploy, let\'s make sure the credentials are not hardcoded.', ar: 'قبل أن ننشر، لنتأكد أن الـ credentials غير مكتوبة في الكود.' },
  { id: 'a7', lvl: 'a', en: 'The agent calls the right tool, but it sometimes ignores the instructions.', ar: 'الوكيل يستدعي الأداة الصحيحة، لكنه أحيانًا يتجاهل التعليمات.' },
  { id: 'a8', lvl: 'a', en: 'In my last project, I automated the whole onboarding process for new clients.', ar: 'في آخر مشروع، نفّذت أتمتة لكل خطوات استقبال العملاء الجدد.' },
  { id: 'a9', lvl: 'a', en: 'Could you clarify what you mean by real time in this context?', ar: 'هل يمكنك توضيح ما تقصده بـ real time هنا؟' },
  { id: 'a10', lvl: 'a', en: 'We are on track for the release, apart from one minor issue.', ar: 'نحن ملتزمون بموعد الإصدار، ما عدا مشكلة صغيرة واحدة.' }
];

SECTIONS.add({
  page: 'speak', id: 'pronounce', order: 1, type: 'pronounce', sentences: SPEAK_SENTENCES,
  title: { ar: 'تدريب على الوضوح', en: 'Clarity practice' },
  nav: { ar: 'الوضوح', en: 'Clarity' },
  desc: {
    ar: 'استمع إلى الجملة، ثم اضغط 🎙 وقلها. يحوّل المتصفح كلامك إلى نص ويقارنه بالجملة: تظهر الكلمة المفهومة بالأخضر وغيرها بالأحمر. هذا يقيس **وضوح كلامك** (هل يُفهم)، وليس نطقك أو لكنتك. يعمل في Chrome وEdge وSafari (لا يعمل في Firefox)، ويُرسل الصوت إلى خدمة التعرف على الكلام التابعة لشركة المتصفح.',
    en: 'Listen to the sentence, then press 🎙 and say it. The browser turns your speech into text and compares it with the sentence: each word it understood turns green, the rest red. It measures the **clarity** of your speech (whether it is understood), not your pronunciation or accent. It works in Chrome, Edge and Safari (not Firefox), and the audio goes to the browser maker’s speech service.'
  }
});
// Sounds that Arabic speakers often mix up. Ids start with «mp-»: best scores are stored by sentence id.
SECTIONS.add({
  page: 'speak', id: 'sounds', order: 1.5, type: 'pronounce',
  tabs: [['all', 'الكل', 'All'], ['pb', 'p / b', 'p / b'], ['vf', 'v / f', 'v / f'], ['vow', 'الحركات القصيرة والطويلة', 'Short and long vowels'], ['cl', 'تجمّع السواكن', 'Consonant clusters']],
  sentences: [
    { id: 'mp-pb1', lvl: 'pb', en: 'Please push the public branch.', ar: 'من فضلك ارفع الفرع العام.' },
    { id: 'mp-pb2', lvl: 'pb', en: 'Put the password in the big box.', ar: 'ضع كلمة السر في المربع الكبير.' },
    { id: 'mp-pb3', lvl: 'pb', en: 'Bob paid for the backup plan.', ar: 'دفع بوب ثمن خطة النسخ الاحتياطي.' },
    { id: 'mp-pb4', lvl: 'pb', en: 'The pipeline broke before the big pull request.', ar: 'تعطّل خط النشر قبل طلب الدمج الكبير.' },
    { id: 'mp-vf1', lvl: 'vf', en: 'Save the file before five.', ar: 'احفظ الملف قبل الخامسة.' },
    { id: 'mp-vf2', lvl: 'vf', en: 'The first version is very fast.', ar: 'الإصدار الأول سريع جداً.' },
    { id: 'mp-vf3', lvl: 'vf', en: 'Verify every value in the filter.', ar: 'تحقق من كل قيمة في المرشّح.' },
    { id: 'mp-vf4', lvl: 'vf', en: 'We have a few developers on leave.', ar: 'لدينا بعض المطوّرين في إجازة.' },
    { id: 'mp-vow1', lvl: 'vow', en: 'Ship the sheet to the whole team.', ar: 'أرسل الورقة إلى الفريق كله.' },
    { id: 'mp-vow2', lvl: 'vow', en: 'Please leave the live server alone.', ar: 'من فضلك لا تلمس الخادم العامل.' },
    { id: 'mp-vow3', lvl: 'vow', en: 'Fill in this field if you feel unsure.', ar: 'املأ هذا الحقل إن كنت غير متأكد.' },
    { id: 'mp-vow4', lvl: 'vow', en: 'The full log is in the pool folder.', ar: 'السجل الكامل في مجلد المجموعة.' },
    { id: 'mp-cl1', lvl: 'cl', en: 'The script stops after three strings.', ar: 'يتوقف السكربت بعد ثلاث سلاسل نصية.' },
    { id: 'mp-cl2', lvl: 'cl', en: 'Please split the request into small steps.', ar: 'من فضلك قسّم الطلب إلى خطوات صغيرة.' },
    { id: 'mp-cl3', lvl: 'cl', en: 'The next sprint starts on Friday.', ar: 'تبدأ الدورة القادمة يوم الجمعة.' },
    { id: 'mp-cl4', lvl: 'cl', en: 'We asked the client to test the scripts.', ar: 'طلبنا من العميل تجربة السكربتات.' }
  ],
  title: { ar: 'أصوات صعبة على العرب', en: 'Sounds that are hard for Arabic speakers' },
  nav: { ar: 'الأصوات', en: 'Sounds' },
  desc: {
    ar: 'أربعة مواضع يكثر فيها الخلط: `p` و`b`، و`v` و`f`، والحركات القصيرة والطويلة (`ship` و`sheet`)، وتجمّع السواكن دون إضافة حركة بينها (`script` لا `sekript`). استمع ببطء، ثم قل الجملة. قد يخمّن المتصفح الكلمة الصحيحة من السياق، فسجّل صوتك أيضاً في قسم Shadowing وقارنه بأذنك.',
    en: 'Four places where mix-ups are common: `p` and `b`, `v` and `f`, short and long vowels (`ship` and `sheet`), and consonant clusters with no vowel slipped in (`script`, not `sekript`). Listen slowly, then say the sentence. The browser may guess the right word from context, so also record yourself under Shadowing and compare by ear.'
  }
});
SECTIONS.add({
  page: 'speak', id: 'shadow', order: 2, type: 'shadow', sentences: SPEAK_SENTENCES,
  title: { ar: 'Shadowing: استمع وقلّد', en: 'Shadowing: listen and copy' },
  nav: { ar: 'Shadowing', en: 'Shadowing' },
  desc: {
    ar: 'أسرع طريقة لتحسين النطق والإيقاع: استمع إلى الجملة، وقلها خلف الصوت مباشرة بالسرعة والنغمة نفسيهما، وسجّل نفسك وقارن. ابدأ بسرعة أبطأ ثم زدها. يبقى التسجيل على جهازك ولا يُرفع.',
    en: 'The quickest way to improve pronunciation and rhythm: listen to the sentence, say it right behind the voice with the same speed and tune, then record yourself and compare. Start slower and speed up. Your recording stays on your device and is not uploaded.'
  }
});
SECTIONS.add({
  page: 'speak', id: 'dictation', order: 3, type: 'dictation', sentences: SPEAK_SENTENCES,
  title: { ar: 'إملاء: استمع واكتب', en: 'Dictation: listen and type' },
  nav: { ar: 'الإملاء', en: 'Dictation' },
  desc: {
    ar: 'استمع إلى الجملة (يمكنك إعادتها وإبطاؤها) واكتبها كما سمعتها تماماً. بعد «تأكد» سترى الكلمات الصحيحة والخاطئة والناقصة. تمرين ممتاز للاستماع والإملاء معاً.',
    en: 'Listen to the sentence (replay and slow it down as you like) and type it exactly as you heard it. After «Check» you see the right, wrong and missing words. A great exercise for listening and spelling together.'
  }
});
SECTIONS.add({
  page: 'speak', id: 'situations', order: 4, type: 'lessons', kind: 'sc',
  title: { ar: 'مواقف عمل حقيقية', en: 'Real work situations' },
  nav: { ar: 'مواقف العمل', en: 'Work situations' },
  desc: {
    ar: 'عشرة مواقف ستقابلها في أي عمل مع فريق أو عميل أجنبي. في كل موقف: الجمل الجاهزة ومعناها، ومثال حوار كامل، وتمرين تؤديه بصوتك أو بالكتابة. اقرأ المثال بصوت عالٍ، ثم أدِّ التمرين دون النظر.',
    en: 'Ten situations you will meet working with a foreign team or client. Each one has ready phrases with their meaning, a full sample dialogue, and an exercise to do out loud or in writing. Read the sample aloud, then do the exercise without looking.'
  },
  items: [
    { id: 'standup', min: 15, t: { ar: 'الـ Daily standup', en: 'The daily standup' },
      body: {
        ar: 'ثلاثة أسئلة ثابتة، وكل شخص يجيب في دقيقة: ماذا فعلت أمس، ماذا ستفعل اليوم، وهل يوجد ما يعطلك؟\n\n- `Yesterday I worked on…` — أمس عملت على…\n- `Today I am going to…` — اليوم سأفعل…\n- `I am blocked by…` / `No blockers.` — متوقف بسبب… / لا يوجد ما يعطلني.\n- `I need help with…` — أحتاج إلى مساعدة في…\n\nاستخدم الماضي البسيط لأمس، و`going to` لليوم، واجعلها قصيرة: الـ standup ليس مكاناً لحل المشاكل. إذا كانت المشكلة كبيرة فقل `Let\'s take it offline.` (نتحدث فيها بعد الاجتماع).',
        en: 'Three fixed questions, a minute each: what you did yesterday, what you will do today, and whether anything is blocking you.\n\n- `Yesterday I worked on…`\n- `Today I am going to…`\n- `I am blocked by…` / `No blockers.`\n- `I need help with…`\n\nUse the past simple for yesterday and `going to` for today, and keep it short: the standup is not the place to solve problems. For a big one, say `Let\'s take it offline.` (we will talk after the meeting).'
      },
      example: 'Yesterday I finished the Telegram alerts and fixed the date bug.\nToday I am going to connect the workflow to the client\'s Google Sheet.\nI am blocked by the sheet permissions. I asked Sara for access this morning.',
      try: { ar: 'سجّل الـ standup الخاص بك اليوم بصوتك (3 جمل) في قسم الـ Shadowing أو على هاتفك، واستمع إليه.', en: 'Record your own standup for today (3 sentences) in the Shadowing section or on your phone, and listen to it.' } },
    { id: 'help', min: 10, t: { ar: 'تطلب المساعدة بشكل صحيح', en: 'Asking for help the right way' },
      body: {
        ar: 'السؤال الجيد يقول: ماذا تريد أن تفعل، وماذا جرّبت، وماذا حدث بدلاً من المتوقع. هكذا لن يسألك من يساعدك 5 أسئلة.\n\n- `I am trying to…` — أحاول أن أفعل…\n- `I have tried… but…` — جرّبت… لكن…\n- `I expected… but I got…` — كنت أتوقع… لكن ظهر لي…\n- `Do you have a minute?` / `When you have a moment,…` — هل لديك دقيقة؟\n- `Any idea what I am missing?` — هل لديك فكرة عما أنساه؟',
        en: 'A good question says what you want to do, what you tried, and what happened instead of what you expected. Then the person helping does not need to ask five questions first.\n\n- `I am trying to…`\n- `I have tried… but…`\n- `I expected… but I got…`\n- `Do you have a minute?` / `When you have a moment,…`\n- `Any idea what I am missing?`'
      },
      example: 'Hi Omar, do you have a minute? I am trying to send the form data to our CRM.\nI have tried the HTTP Request node with a bearer token, but I get a 401 error.\nI expected a new lead in the CRM, but nothing is created. Any idea what I am missing?',
      try: { ar: 'اكتب رسالة Slack تطلب فيها مساعدة في مشكلة حقيقية واجهتك هذا الأسبوع، بالترتيب نفسه.', en: 'Write a Slack message asking for help with a real problem you met this week, in the same order.' } },
    { id: 'bug', min: 15, t: { ar: 'تكتب bug report', en: 'Writing a bug report' },
      body: {
        ar: 'البلاغ الجيد فيه عنوان واضح، وخطوات تكرار المشكلة، والمتوقع، وما حدث فعلاً، والبيئة.\n\n- `Steps to reproduce:` — خطوات التكرار\n- `Expected behavior:` / `Actual behavior:` — المتوقع / الفعلي\n- `It happens every time / sometimes / only when…` — تحدث دائماً / أحيانًا / فقط عندما…\n- `This started after…` — بدأ هذا بعد…\n\nاكتب الخطوات أوامر قصيرة بالمضارع: `Open…`، `Click…`، `Submit…`.',
        en: 'A good report has a clear title, steps to reproduce, the expected result, what actually happened, and the environment.\n\n- `Steps to reproduce:`\n- `Expected behavior:` / `Actual behavior:`\n- `It happens every time / sometimes / only when…`\n- `This started after…`\n\nWrite the steps as short commands in the present: `Open…`, `Click…`, `Submit…`.'
      },
      example: 'Title: Order form sends duplicate Telegram alerts\n\nSteps to reproduce:\n1. Open the order form.\n2. Submit an order with a phone number that has spaces.\n\nExpected behavior: one alert.\nActual behavior: two identical alerts.\nEnvironment: n8n 1.x, self-hosted, Docker. It started after Monday\'s update.',
      try: { ar: 'اختر أي bug واجهته (أو اخترع واحداً) واكتب له bug report كاملاً بهذا الشكل.', en: 'Pick any bug you met (or invent one) and write a full bug report in this shape.' } },
    { id: 'review', min: 15, t: { ar: 'تعليقات مراجعة الكود', en: 'Code review comments' },
      body: {
        ar: 'في المراجعة علّق على الكود لا على الشخص، واسأل بدلاً من أن تأمر، وقل السبب.\n\n- `Nit:` — ملاحظة صغيرة غير ملزمة\n- `What do you think about…?` — ما رأيك في…؟\n- `Could we…?` / `Should we…?` — هل يمكن…؟ / هل نفعل…؟\n- `I am not sure I follow. Could you explain…?` — لست متأكداً أنني أفهم، هل يمكنك توضيح…؟\n- `LGTM` = Looks good to me — جيد وأوافق\n- `Good catch!` — لقطة جيدة!\n\nوعندما يعلّق عليك أحد: `Good point, fixed.` أو `I kept it because…`.',
        en: 'In a review, comment on the code, not the person; ask rather than order; and say why.\n\n- `Nit:` — a small, optional note\n- `What do you think about…?`\n- `Could we…?` / `Should we…?`\n- `I am not sure I follow. Could you explain…?`\n- `LGTM` = Looks good to me\n- `Good catch!`\n\nWhen someone comments on yours: `Good point, fixed.` or `I kept it because…`.'
      },
      example: 'Nit: this variable name is a bit vague. What do you think about `unpaidInvoices`?\nCould we move the API key to credentials? Right now it is visible in the workflow JSON.\nNice work on the error branch, LGTM after that.',
      try: { ar: 'افتح أي كود كتبته قبل أسبوعين واكتب عليه 3 تعليقات مراجعة بهذا الأسلوب.', en: 'Open any code you wrote two weeks ago and write three review comments on it in this style.' } },
    { id: 'estimate', min: 10, t: { ar: 'تقدير الوقت والتأخير', en: 'Estimates and delays' },
      body: {
        ar: 'قل رقماً بمدى، وقل على ماذا يعتمد، وإذا كنت ستتأخر فقل مبكراً ومعك خطة.\n\n- `It should take about… / between… and…` — سيستغرق نحو… / ما بين… و…\n- `It depends on…` — يعتمد على…\n- `I am running a bit behind on…` — متأخر قليلاً في…\n- `I need one more day to…` — أحتاج إلى يوم آخر لكي…\n- `To stay on schedule, we could…` — لكي نلحق الموعد، يمكننا…',
        en: 'Give a range, say what it depends on, and when you will be late, say so early with a plan.\n\n- `It should take about… / between… and…`\n- `It depends on…`\n- `I am running a bit behind on…`\n- `I need one more day to…`\n- `To stay on schedule, we could…`'
      },
      example: 'The integration should take between three and four days. It depends on how clean the client\'s data is.\nUpdate: I am running a bit behind, because the API limits us to 100 requests a minute. I need one more day. To stay on schedule, we could ship the daily report first and add the weekly one next week.',
      try: { ar: 'اكتب رسالة لعميل تخبره فيها أن العمل سيتأخر يوماً، مع السبب والخطة.', en: 'Write a message telling a client the work will be one day late, with the reason and the plan.' } },
    { id: 'client', min: 15, t: { ar: 'مكالمة مع عميل', en: 'A call with a client' },
      body: {
        ar: 'في أول مكالمة: افهم المشكلة قبل أن تقترح حلاً، ولخّص ما فهمته، واتفق على الخطوة القادمة.\n\n- `Could you tell me a bit about how you do this today?` — هل يمكنك أن تخبرني كيف تفعلون هذا الآن؟\n- `What is the most painful part?` — ما أكثر شيء يتعبكم؟\n- `So, if I understand correctly,…` — إذن، إذا كنت أفهم بشكل صحيح…\n- `Just to confirm,…` — فقط لكي أتأكد…\n- `As a next step, I will send you…` — كخطوة قادمة، سأرسل لك…',
        en: 'On a first call: understand the problem before you propose a fix, sum up what you understood, and agree on the next step.\n\n- `Could you tell me a bit about how you do this today?`\n- `What is the most painful part?`\n- `So, if I understand correctly,…`\n- `Just to confirm,…`\n- `As a next step, I will send you…`'
      },
      example: 'Client: We copy every new order from email into a spreadsheet by hand.\nYou: So, if I understand correctly, you get about fifty orders a day and each one takes a few minutes?\nClient: Exactly, and we make mistakes.\nYou: Just to confirm, the orders always come from the same shop email? … Great. As a next step, I will send you a short proposal with a demo by Thursday.',
      try: { ar: 'نفّذ Shadowing لدور «You» في هذا الحوار بصوتك، ثم قله دون أن تنظر.', en: 'Shadow the «You» lines of this dialogue out loud, then say them without looking.' } },
    { id: 'email', min: 15, t: { ar: 'إيميل تحديث للعميل', en: 'A status email to a client' },
      body: {
        ar: 'إيميل التحديث: سطر أول بالخلاصة، ثم ما انتهى، وما سيأتي، وما تحتاجه منهم.\n\n- `Here is a quick update on…` — هذا تحديث سريع عن…\n- `Done this week:` / `Next:` — ما انتهى هذا الأسبوع / القادم\n- `I need your input on…` — أحتاج إلى رأيك في…\n- `Please let me know if…` — أخبرني إذا…\n- `Best regards,` — مع التحية',
        en: 'A status email: a first line with the summary, then what is done, what is next, and what you need from them.\n\n- `Here is a quick update on…`\n- `Done this week:` / `Next:`\n- `I need your input on…`\n- `Please let me know if…`\n- `Best regards,`'
      },
      example: 'Subject: Order automation, week 2 update\n\nHi Laila,\nHere is a quick update: the order workflow is live and has handled 312 orders with no errors.\nDone this week: the daily summary email and the Telegram alert for big orders.\nNext: the monthly report.\nI need your input on one thing: should cancelled orders appear in the report?\nBest regards,\nMahmoud',
      try: { ar: 'اكتب إيميل تحديث لمشروع تعمل عليه (أو مشروع الأسبوع في الرحلة) بالشكل نفسه.', en: 'Write a status email for a project you are on (or this week’s journey project) in the same shape.' } },
    { id: 'interview', min: 20, t: { ar: 'مقابلة عمل: عرّف نفسك', en: 'A job interview: tell me about yourself' },
      body: {
        ar: 'أجب في دقيقتين بالترتيب: الآن، وقبل ذلك، ولماذا هذه الوظيفة. وجهّز قصة مشروع بطريقة STAR: الموقف، المهمة، ما فعلته، والنتيجة بالأرقام.\n\n- `I am a… with… years of experience in…` — أنا… ولدي خبرة… سنوات في…\n- `Most recently, I…` — آخر ما فعلته…\n- `One project I am proud of is…` — مشروع أفخر به هو…\n- `As a result,…` — والنتيجة…\n- `I am interested in this role because…` — أنا مهتم بهذه الوظيفة لأن…',
        en: 'Answer in two minutes in this order: now, before, and why this job. Prepare one project story with STAR: situation, task, action and a result with numbers.\n\n- `I am a… with… years of experience in…`\n- `Most recently, I…`\n- `One project I am proud of is…`\n- `As a result,…`\n- `I am interested in this role because…`'
      },
      example: 'I am an automation developer with two years of experience in n8n and JavaScript.\nMost recently, I built workflows for a clinic that handle bookings and reminders.\nOne project I am proud of is their reminder system: patients get a WhatsApp message a day before. As a result, missed appointments dropped by about forty percent.\nI am interested in this role because you build automation for many small businesses, and that is exactly what I enjoy.',
      try: { ar: 'اكتب إجابتك الخاصة على «Tell me about yourself» وسجّلها بصوتك مرتين. المرة الثانية دون ورقة.', en: 'Write your own answer to «Tell me about yourself» and record it twice. The second time without notes.' } },
    { id: 'disagree', min: 10, t: { ar: 'تختلف بأدب', en: 'Disagreeing politely' },
      body: {
        ar: 'ابدأ بأن تفهم وجهة النظر الأخرى، ثم اذكر قلقك مع السبب، واقترح بديلاً.\n\n- `I see your point, but…` — أفهم قصدك، لكن…\n- `I am a bit worried that…` — أنا قلق قليلاً من أن…\n- `Have we considered…?` — هل فكّرنا في…؟\n- `What if we…?` — ما رأيك لو…؟\n- `Could we try it for a week and see?` — هل نجرّبها أسبوعاً ونرى؟',
        en: 'Start by showing you understand the other view, then give your concern with a reason, and offer an alternative.\n\n- `I see your point, but…`\n- `I am a bit worried that…`\n- `Have we considered…?`\n- `What if we…?`\n- `Could we try it for a week and see?`'
      },
      example: 'I see your point, using the AI node for every message would be flexible. But I am a bit worried about the cost and the speed.\nWhat if we handle the simple questions with a Switch node first, and send only the hard ones to the AI? Could we try it for a week and compare?',
      try: { ar: 'فكّر في قرار تقني لا توافق عليه، واكتب 3 جمل تعترض بها بهذا الأسلوب.', en: 'Think of a technical decision you disagree with and write three sentences objecting in this style.' } },
    { id: 'demo', min: 15, t: { ar: 'تعرض عملك (Demo)', en: 'Presenting your work (a demo)' },
      body: {
        ar: 'اعرض المشكلة أولاً، ثم الحل خطوة بخطوة وهو يعمل، والنتيجة، وفي الآخر افتح باب الأسئلة.\n\n- `Today I will show you…` — اليوم سأعرض عليكم…\n- `The problem was…` — كانت المشكلة…\n- `Let me show you how it works.` — دعوني أريكم كيف يعمل.\n- `As you can see,…` — كما ترون…\n- `Any questions so far?` — هل توجد أسئلة حتى الآن؟',
        en: 'Show the problem first, then the solution step by step while it runs, then the result, and finally invite questions.\n\n- `Today I will show you…`\n- `The problem was…`\n- `Let me show you how it works.`\n- `As you can see,…`\n- `Any questions so far?`'
      },
      example: 'Today I will show you the new support assistant. The problem was that the team answered the same ten questions every day.\nLet me show you how it works. I will ask about an order… As you can see, it looked up the order and replied in a few seconds.\nIn the first week it answered sixty percent of the questions by itself. Any questions so far?',
      try: { ar: 'نفّذ Demo مدته دقيقتان لمشروع أسبوع أنهيته في الرحلة، وسجّله فيديو أو صوتاً.', en: 'Give a two-minute demo of a journey project you finished, and record it as video or audio.' } }
  ]
});
