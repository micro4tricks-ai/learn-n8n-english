const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('من الفيديو إلى الملخص', 'From a video to a summary'),
  goal: B('تكتب ملخصاً في خمس جمل، وتفرّق بين ما أثبته المتحدث وما قاله فقط، وتفهم كلمات الأمان، وتكتب الاختصارات كما يجب.', 'Write a summary in five sentences, separate what the speaker showed from what they only said, understand security words, and write abbreviations correctly.'),
  learn: [
    L(B('ملخص في خمس جمل', 'A summary in five sentences'),
      B("1. **الموضوع**: This video explains how webhooks work.\n2. **الترتيب**: First, the speaker compares them with polling. Then she builds one.\n3. **أهم نقطة**: The key point is that the server calls you.\n4. **ما لم أفهمه**: I didn't fully understand the part about signatures.\n5. **ما سأفعله**: I'm going to try it with a test form.\n\nنستخدم **المضارع** عندما نلخص فيديو أو مقالاً، حتى لو كان قديماً: the speaker **explains**.\n\nإذا كان الملخص أطول من ملاحظاتك، فأنت تنسخ ولا تلخص.", "1. **The topic**: This video explains how webhooks work.\n2. **The order**: First, the speaker compares them with polling. Then she builds one.\n3. **The key point**: The key point is that the server calls you.\n4. **What I didn't get**: I didn't fully understand the part about signatures.\n5. **What I'll do**: I'm going to try it with a test form.\n\nWe use the **present** when we sum up a video or an article, even an old one: the speaker **explains**.\n\nIf the summary is longer than your notes, you are copying and not summing up."),
      'This video explains how webhooks work. The key point is that the server calls you.',
      B('الجملة الرابعة ليست عيباً. من يعرف ما لم يفهمه يعرف ما سيدرسه غداً.', 'The fourth sentence is not a weakness. If you know what you did not get, you know what to study tomorrow.')),
    L(B('قال أم أثبت؟', 'Did they say it, or show it?'),
      B("الفعل الذي تختاره يقول كم تثق بالكلام:\n- **shows**: رأينا ذلك في الفيديو. She **shows** that it takes 2 seconds.\n- **explains**: يشرح كيف أو لماذا.\n- **says**: قاله، بلا أكثر من ذلك.\n- **claims**: قاله، ولم نرَ دليلاً. He **claims** that it is ten times faster.\n- **recommends**: ينصح. She **recommends using** a small model.\n\nقبل أن تنقل رقماً اسأل: **When was it recorded? How did they measure it? Are they selling it?**", "The verb that you choose says how much you trust it:\n- **shows**: we saw it in the video. She **shows** that it takes 2 seconds.\n- **explains**: tells how or why.\n- **says**: said it, and nothing more.\n- **claims**: said it, and we saw no proof. He **claims** that it is ten times faster.\n- **recommends**: gives advice. She **recommends using** a small model.\n\nBefore you repeat a number, ask: **When was it recorded? How did they measure it? Are they selling it?**"),
      'He claims that it is ten times faster, but he does not show a test.',
      B('✗ She recommends to use. بعد recommend يأتي ing أو that: recommends using.', '✗ She recommends to use. After recommend we use ing or that: recommends using.')),
    L(B('كلمات الأمان في الفيديوهات', 'Security words in videos'),
      B("- **phishing**: رسالة تتظاهر بأنها من بنكك لتأخذ كلمة مرورك.\n- **scam**: احتيال لأخذ مالك.\n- **suspicious**: مريب. A **suspicious** link.\n- **two-factor authentication (2FA)**: خطوة ثانية بعد كلمة المرور، مثل رمز في تطبيق.\n- **verify**: يتأكد. **Verify** the address first.\n- **password manager**: برنامج يحفظ كلمات مرور قوية ومختلفة.\n\nعلامات تسمعها في كل شرح: **It asks you to act now. / The address looks strange. / It asks for your password.**", "- **phishing**: a message that looks like it is from your bank, but wants your password.\n- **scam**: a trick to take your money.\n- **suspicious**: something here is not right. A **suspicious** link.\n- **two-factor authentication (2FA)**: a second step after the password, like a code in an app.\n- **verify**: to check that it is true. **Verify** the address first.\n- **password manager**: a program that keeps strong and different passwords.\n\nThe signs that you will hear in every talk: **It asks you to act now. / The address looks strange. / It asks for your password.**"),
      'The message looks suspicious, because it asks for your password.',
      B('phishing تُنطق مثل fishing تماماً، والفكرة نفسها: طُعم ينتظر من يمسك به.', 'phishing sounds exactly like fishing, and the idea is the same: somebody waits for you to bite.')),
    L(B('webhook بكلمات بسيطة', 'A webhook in simple words'),
      B("ثلاث جمل تكفي لتشرحه لأيّ شخص:\n- **With polling**, you call the shop every ten minutes: Anything new?\n- **With a webhook**, the shop calls you when something happens.\n- **So** the news comes at once, and you do not ask again and again.\n\nشرح الشيء بالمقارنة من أقوى الطرق: **X is like …**, **Unlike X, …**, **Instead of asking, …**\n\n**instead of** بعدها ing لأن of حرف جر.", "Three sentences are enough for anybody:\n- **With polling**, you call the shop every ten minutes: Anything new?\n- **With a webhook**, the shop calls you when something happens.\n- **So** the news comes at once, and you do not ask again and again.\n\nIt is a strong way to explain a thing: compare it. **X is like …**, **Unlike X, …**, **Instead of asking, …**\n\nAfter **instead of** the verb takes ing, because of is a preposition."),
      'Instead of asking every ten minutes, you wait for the shop to call you.',
      B('المقارنة تشرح الفكرة ولا تثبتها. بعدها اذكر الشيء نفسه بكلماته الدقيقة.', 'A comparison explains an idea, but it does not prove it. After it, say the exact words too.')),
    L(B('الاختصارات: APIs لا API\'s', "Abbreviations: APIs, not API's"),
      B("**الجمع**: أضف s فقط، بلا علامة:\n- three **APIs**، many **URLs**، two **PRs**\n- **the API's limit**: هنا العلامة للملكية، أي حد الـ API.\n\n**a أم an؟** حسب **الصوت** لا الحرف:\n- **an** API (ey)، **an** LLM (el)، **an** SQL query إن قلت es-queue-el، **an** hour\n- **a** URL (yoo)، **a** user، **a** JSON file\n\nأول مرة تذكر اختصاراً، اكتبه كاملاً: large language model (LLM).", "**More than one**: only add s, with no other mark:\n- three **APIs**, many **URLs**, two **PRs**\n- **the API's limit**: here the mark shows who owns it: the limit of the API.\n\n**a or an?** Listen to the **sound**, and not the letter:\n- **an** API (ey), **an** LLM (el), **an** SQL query if you say es-queue-el, **an** hour\n- **a** URL (yoo), **a** user, **a** JSON file\n\nThe first time that you use an abbreviation, write it in full: large language model (LLM)."),
      'We use an API with three URLs and an LLM.',
      B("✗ We have two API's. الجمع بلا علامة: two APIs.", "✗ We have two API's. More than one has no mark: two APIs."))
  ],
  practice: [
    P('a أم an؟ ___ API / ___ URL / ___ LLM / ___ user / ___ hour / ___ JSON file', 'a or an? ___ API / ___ URL / ___ LLM / ___ user / ___ hour / ___ JSON file',
      'an / a / an / a / an / a', 'an / a / an / a / an / a'),
    P("أصلح: two API's / She recommends to use tests. / Instead of to ask, wait. / an user / This video is explain caching.", "Correct these: two API's / She recommends to use tests. / Instead of to ask, wait. / an user / This video is explain caching.",
      'two APIs / She recommends using tests. / Instead of asking, wait. / a user / This video explains caching.', 'two APIs / She recommends using tests. / Instead of asking, wait. / a user / This video explains caching.'),
    P('says أم shows أم claims؟ قال إن أداته أسرع عشر مرات بلا اختبار. / شغّلت الاختبار أمامنا وظهر 2 seconds.', 'says, shows or claims? He told us that his tool is ten times faster, with no test. / She ran the test in front of us, and it took 2 seconds.',
      'He claims that it is ten times faster. / She shows that it takes 2 seconds.', 'He claims that it is ten times faster. / She shows that it takes 2 seconds.'),
    P('رسالة: "Your account will close in 1 hour. Click here and enter your password." اكتب علامتين مريبتين.', 'A message says: "Your account will close in 1 hour. Click here and enter your password." Write two suspicious signs.',
      'مثل: It asks me to act now. It asks for my password.', 'Like: It asks me to act now. It asks for my password.'),
    P('اشرح webhook أو cache أو backup لشخص غير مبرمج بمقارنة من الحياة، في ثلاث جمل.', 'Explain a webhook, a cache or a backup to somebody who is not a developer. Use a comparison from daily life, in three sentences.',
      'مثل: A cache is like a small table next to you. You keep the things that you use often on it. Instead of going to the kitchen each time, you take them from the table.', 'Like: A cache is like a small table next to you. You keep the things that you use often on it. Instead of going to the kitchen each time, you take them from the table.'),
    P('لخّص فيديو اليوم الأول في خمس جمل بالترتيب الذي في الدرس.', 'Sum up the video from day 1 in five sentences, in the order of the lesson.',
      'مثل: This video explains how a language model works. First, … Then … The key point is that it predicts the next word. I didn’t fully understand … I’m going to …', 'Like: This video explains how a language model works. First, … Then … The key point is that it predicts the next word. I didn’t fully understand … I’m going to …')
  ],
  code: [
    { u: B('ملخص فيديو', 'A video summary'), p: "This video explains ___.\nFirst, the speaker ___. Then ___.\nThe key point is that ___.\nI didn't fully understand ___.\nI'm going to ___." },
    { u: B('اشرح بمقارنة', 'Explain with a comparison'), p: '___ is like ___.\nInstead of ___ing, you ___.' }
  ],
  words: [
    W('webhook', 'رابط يستدعيه برنامج آخر عند حدوث شيء', 'an address that another program calls when something happens', 'The shop sends orders to our webhook.'),
    W('two-factor authentication (2FA)', 'تحقق بخطوتين', 'a second step after your password', 'Turn on two-factor authentication today.'),
    W('phishing', 'تصيّد بيانات الدخول', 'a false message that wants your password', 'This email is phishing.'),
    W('scam', 'احتيال', 'a trick to take your money', 'The offer was a scam.'),
    W('suspicious', 'مريب', 'when something does not look right', 'I got a suspicious link.'),
    W('verify', 'يتحقق', 'to check that something is true', 'Verify the address before you click.'),
    W('password manager', 'برنامج يحفظ كلمات المرور', 'a program that keeps your passwords', 'A password manager makes strong passwords.'),
    W('episode', 'حلقة', 'one part of a podcast or a show', 'The new episode is about databases.')
  ],
  drills: [
    FIX("Our app uses two API's.", ['Our app uses two APIs.'], [B('للجمع نضيف s فقط، بلا علامة.', 'For more than one, only add s, with no mark.')], { strict: 1 }),
    HEAR('اضغط **استمع**. اكتب: من أين تبدو الرسالة؟ وما علامتان مريبتان؟ وماذا تفعل بدل الضغط على الرابط؟', 'Press **Listen**. Write: who does the message look like it is from, which two signs are suspicious, and what should you do and not click?',
      'The email looks like it comes from your bank. But it asks for your password, and the address is strange. So do not click the link. Open the bank app yourself.',
      'looks like: bank\nsigns: asks for password, strange address\ndo: open the bank app',
      [RU('\\bbank\\b', 'من أين تبدو الرسالة', 'who it looks like it is from'), RU('\\bpassword\\b', 'العلامة الأولى: ماذا تطلب؟', 'the first sign: what does it ask for?'), RU('\\baddress\\b', 'العلامة الثانية: ما الشيء الغريب؟', 'the second sign: what is strange?'), RU('\\bapp\\b', 'ماذا تفتح بنفسك؟', 'what do you open yourself?')],
      ['bank, password, click the link', 'strange address and password'],
      [B('العلامتان تأتيان بعد But، والنصيحة بعد So.', 'The two signs come after But, and the advice after So.')]),
    WRITE('قل إنها تنصح باستعمال نموذج صغير. استخدم She recommends و using و a small model.', 'Say that her advice is a small model. Use She recommends, using and a small model.', ['She recommends using a small model.'],
      [B('بعد recommends يأتي الفعل بـ ing.', 'After recommends the verb takes ing.')], { spot: [SP('recommends to', 'بعد recommends لا نستخدم to.', 'We do not use to after recommends.')] }),
    SAY('Instead of asking every minute, we wait for the shop to call us.'),
    FREE("لخّص فيديو في 5 جمل أو أكثر: This video explains، ثم First، ثم The key point is، ثم I didn't fully understand، ثم I'm going to.", "Sum up a video in 5 sentences or more: This video explains, then First, then The key point is, then I didn't fully understand, and then I'm going to.",
      "This video explains how webhooks work. First, the speaker compares them with polling. The key point is that the shop calls you. I didn't fully understand the part about signatures. I'm going to try it with a test form.",
      [SENT(5), RU('\\bthis (video|episode) (explains|shows)\\b', '`This video explains`', '`This video explains`'), RU('\\bfirst,? \\w+', 'الترتيب بـ `First`', 'the order with `First`'), RU('\\bthe key point is\\b', '`The key point is`', '`The key point is`'), RU("\\bi (didn't|did not) (fully )?understand\\b", 'ما لم تفهمه', 'what you did not understand'), RU("\\bi('m| am) going to \\w+", 'خطوتك التالية بـ `I\'m going to`', "your next step with `I'm going to`")],
      ['This video explains webhooks. First, she talks. The key point is speed. I understood everything. I like it.', 'This video is about webhooks. It is good. It is long. I like it. Thank you.'],
      [B('القالب الأول في قسم الكود فيه الجمل الخمس.', 'The first pattern in the code section has the five sentences.')])
  ],
  read: [
    R('CISA — Recognize and report phishing', 'https://www.cisa.gov/audiences/individuals-and-families/recognize-and-report-phishing', 'اقرأ العلامات، واجمع أفعال النصيحة.', 'Read the signs, and collect the verbs that give advice.'),
    R('NCSC (UK) — Setting up 2-Step Verification', 'https://www.ncsc.gov.uk/guidance/setting-2-step-verification-2sv', 'اقرأ What is و Why should I use. لاحظ أنهم يسمونها 2SV.', 'Read What is and Why should I use. Notice that they call it 2SV.'),
    R('Cambridge Grammar — A/an and the', 'https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the', 'اقرأ متى نستخدم a ومتى نستخدم an.', 'Read when we use a and when we use an.')
  ],
  challenge: B('لخّص الفيديو نفسه مرتين: مرة في خمس جمل لنفسك، ومرة في جملتين لزميل ليس عنده وقت. ماذا حذفت؟', 'Sum up the same video twice: once in five sentences for yourself, and once in two sentences for a colleague who has no time. What did you take out?'),
  quiz: [
    Q(B('This video ___ how caching works.', 'This video ___ how caching works.'), ['explains', 'is explain', 'explaining', 'explain to'], B('في الملخص نستخدم المضارع البسيط مع s للمفرد.', 'In a summary we use the present simple, with s for one video.')),
    Q(B('قال المتحدث رقماً كبيراً بلا أيّ اختبار. الفعل الأنسب:', 'The speaker gave a big number with no test. The best verb is:'), ['claims', 'shows us clearly', 'measures', 'verifies'], B('الفعل claims يقول: هذا كلامه، ولم نرَ دليلاً عليه.', 'claims says that it is only their word, and we saw no proof.')),
    Q(B('She recommends ___ the logs first.', 'She recommends ___ the logs first.'), ['checking', 'to check', 'check to', 'checked'], B('بعد recommend يأتي الفعل بـ ing مباشرة: checking.', 'After recommend the verb takes ing: checking.')),
    Q(B('أيّها صحيح؟', 'Which one is correct?'), ['an API and a URL', 'a API and an URL', 'an API and an URL', 'a API and a URL'], B('كلمة API تبدأ بصوت علة، و URL تبدأ بصوت yoo.', 'API starts with a vowel sound, and URL starts with a yoo sound.')),
    Q(B('رسالة من «البنك» تطلب كلمة مرورك خلال ساعة:', 'A message from "the bank" wants your password within an hour:'), [B('أفتح تطبيق البنك بنفسي', 'I open the bank app myself'), B('أضغط الرابط بسرعة قبل أن تنتهي الساعة', 'I click the link fast, before the hour is over'), B('أرسل كلمة المرور', 'I send the password'), B('أعيد إرسالها لأصدقائي', 'I send it to my friends')], B('الاستعجال وطلب كلمة المرور علامتان على التصيّد.', 'Hurry and a request for a password are two signs of phishing.')),
    Q(B('مع webhook:', 'With a webhook:'), [B('المتجر يستدعينا عندما يحدث شيء', 'the shop calls us when something happens'), B('نسأل المتجر كل دقيقة، ليلاً ونهاراً، عن الجديد', 'we ask the shop every minute, day and night, for news'), B('لا نعرف شيئاً', 'we never know anything'), B('نكتب الطلبات باليد', 'we type the orders by hand')], B('الخبر يأتي فوراً، ولا أحد يسأل بلا فائدة.', 'The news comes at once, and we do not ask again and again.')),
    T(B('أكمل بـ ing: Instead of ___ (ask) every minute, we wait.', 'Complete with ing: Instead of ___ (ask) every minute, we wait.'), ['asking'], B('كلمة of حرف جر، فيأتي بعدها الفعل بـ ing.', 'of is a preposition, so the verb after it takes ing.')),
    T(B('اكتب جمع URL.', 'Write URL for more than one.'), ['URLs'], B('نضيف s صغيرة فقط، بلا علامة قبلها: URLs.', 'We only add a small s, with no mark before it: URLs.')),
    O(B('رتّب الملخص:', 'Put the summary in order:'), ['This video explains webhooks.', 'First, she shows a simple form.', 'The key point is speed.', "I'm going to try it today."], B('الموضوع، ثم الترتيب، ثم أهم نقطة، ثم خطوتك.', 'The topic, the order, the key point, and then your next step.'))
  ]
};
