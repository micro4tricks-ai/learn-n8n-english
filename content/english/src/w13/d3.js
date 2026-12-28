const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أفعال من كلمتين: log in، back up، run into', 'Two-word verbs: log in, back up, run into'),
  goal: B('تستخدم أفعال الحسابات والخوادم من كلمتين، وتفرّق بين log in و login، وتضع الضمير في مكانه.', 'Use two-word verbs for accounts and servers, tell log in from login, and put the pronoun in the right place.'),
  learn: [
    L(B('فعل بكلمتين، واسم بكلمة', 'Two words for the verb, one word for the noun'),
      B("| الفعل | الاسم أو الصفة |\n|---|---|\n| **log in** to the site | the **login** page |\n| **sign up** for a plan | the **signup** form |\n| **back up** the data | a **backup** |\n| **set up** the tool | the **setup** |\n\nالاختبار: ضعها في الماضي. تستطيع أن تقول I **logged in**، فهي فعل من كلمتين. ولا أحد يقول loginned.", "| The verb | The noun or adjective |\n|---|---|\n| **log in** to the site | the **login** page |\n| **sign up** for a plan | the **signup** form |\n| **back up** the data | a **backup** |\n| **set up** the tool | the **setup** |\n\nThe test: put it in the past. You can say I **logged in**, so the verb has two words. Nobody says loginned."),
      'I logged in and downloaded the backup.',
      B('الزر الذي ينفذ الفعل: Log in. واسم الصفحة: Login page.', 'The button does the action, so it is Log in. The name of the page is Login page.')),
    L(B('أفعال الحساب والخادم', 'Verbs for accounts and servers'),
      B("- **log in / log out**: دخول وخروج.\n- **sign up (for)**: تفتح حساباً جديداً.\n- **back up**: تحفظ نسخة.\n- **shut down**: تغلق الجهاز أو الخادم بهدوء.\n- **spin up**: تشغّل خادماً جديداً.\n\n- We **spun up** a new server for the test.\n- Don't **shut down** the computer during the update.\n\nالماضي: signed up، backed up، **shut** down، **spun** up.", "- **log in / log out**: enter and leave an account.\n- **sign up (for)**: open a new account.\n- **back up**: keep a copy.\n- **shut down**: turn off a computer or a server in the right way.\n- **spin up**: start a new server.\n\n- We **spun up** a new server for the test.\n- Don't **shut down** the computer during the update.\n\nThe past: signed up, backed up, **shut** down, **spun** up."),
      'Sign up for a free account, and then log in.',
      B('sign up لأول مرة فقط. أما كل مرة بعدها فهي log in أو sign in.', 'You sign up only once. Every time after that, you log in or sign in.')),
    L(B('أفعال البحث عن الحل', 'Verbs for solving problems'),
      B("- **run into** a problem: تقابل مشكلة لم تتوقعها.\n- **look into** it: تبحث في السبب.\n- **figure out** why: تفهم بعد تفكير.\n\nالقصة: I **ran into** a strange error. I'm **looking into** it now. — An hour later: I **figured out** why it fails.\n\nI'm looking into it جواب ممتاز عندما لا تعرف بعد.", "- **run into** a problem: meet a problem that you did not expect.\n- **look into** it: look for the reason.\n- **figure out** why: understand it after some thinking.\n\nThe story: I **ran into** a strange error. I'm **looking into** it now. — An hour later: I **figured out** why it fails.\n\nI'm looking into it is a great answer when you do not know yet."),
      "I ran into an error during the setup. I'm looking into it.",
      B('look at تنظر، و look for تبحث عن شيء ضائع، و look into تبحث في سبب.', 'look at is with your eyes, look for is to try to find a thing, and look into is to look for a reason.')),
    L(B('أين يذهب الضمير؟', 'Where does the pronoun go?'),
      B("**أفعال تنفصل**: back up، shut down، set up، figure out، turn off:\n- back up **the file** ✓\n- back **the file** up ✓\n- back **it** up ✓\n- ✗ back up it\n\nمع الضمير (it، them): **في الوسط فقط**.\n\n**أفعال لا تنفصل**: look into، run into:\n- look into **it** ✓\n- ✗ look it into", "**Verbs that can split**: back up, shut down, set up, figure out, turn off:\n- back up **the file** ✓\n- back **the file** up ✓\n- back **it** up ✓\n- ✗ back up it\n\nWith a pronoun (it, them), it goes **only in the middle**.\n\n**Verbs that never split**: look into, run into:\n- look into **it** ✓\n- ✗ look it into"),
      'The server is old. Shut it down, and back it up first.',
      B('إذا كان الجزء الثاني into فالفعل لا ينفصل. قاعدة سريعة تكفي لأفعال اليوم.', 'If the second part is into, the verb never splits. This quick rule is enough for the verbs of today.')),
    L(B('فعل بسيط أم فعل من كلمتين؟', 'A two-word verb or one formal verb?'),
      B("| في الشات | في وثيقة رسمية |\n|---|---|\n| find out | discover |\n| set up | configure / install |\n| look into | investigate |\n| shut down | stop |\n| sign up | register |\n\nكلاهما صحيح. الأول أقرب إلى الكلام، والثاني أسهل على من ليست الإنجليزية لغته الأولى، لأن القاموس يعطيه معنى واحداً.", "| In a chat | In a formal document |\n|---|---|\n| find out | discover |\n| set up | configure / install |\n| look into | investigate |\n| shut down | stop |\n| sign up | register |\n\nBoth are correct. The first is closer to speech. The second is easier for people whose first language is not English, because the dictionary gives them one clear meaning."),
      'We are investigating the problem.',
      B('لا تترجم كل جزء وحده: run into لا تعني الجري، و figure out لا تعني رسم شكل.', 'Do not translate each part alone: run into is not about running, and figure out is not about drawing.'))
  ],
  practice: [
    P('كلمة أم كلمتان؟ Please ___ (login / log in) first. / The ___ (login / log in) page is slow. / We need a ___ (backup / back up). / ___ (Backup / Back up) your files.', 'One word or two? Please ___ (login / log in) first. / The ___ (login / log in) page is slow. / We need a ___ (backup / back up). / ___ (Backup / Back up) your files.',
      'log in / login / backup / Back up', 'log in / login / backup / Back up'),
    P('ضع it: shut down the server ← ___ / look into the error ← ___ / set up the tool ← ___ / run into the problem ← ___', 'Use it: shut down the server → ___ / look into the error → ___ / set up the tool → ___ / run into the problem → ___',
      'shut it down / look into it / set it up / run into it', 'shut it down / look into it / set it up / run into it'),
    P('احكِ قصة مشكلة في 3 جمل بـ ran into و looking into و figured out.', 'Tell the story of a problem in 3 sentences with ran into, looking into and figured out.',
      'مثل: I ran into a problem with the payment form. I spent an hour looking into it. Then I figured out that the key was old.', 'Like: I ran into a problem with the payment form. I spent an hour looking into it. Then I figured out that the key was old.'),
    P('اكتبها رسمية: We looked into the issue and found out that the disk was full.', 'Make it formal: We looked into the issue and found out that the disk was full.',
      'We investigated the issue and discovered that the disk was full.', 'We investigated the issue and discovered that the disk was full.'),
    P('افتح ثلاثة مواقع وانظر إلى الأزرار: هل كُتب Log in أم Login أم Sign in؟ أيّها أدق نحوياً؟', 'Open three websites and look at the buttons: do they say Log in, Login or Sign in? Which are correct for an action?',
      'Log in و Sign in فعلان، فهما الأدق على زر. وستجد Login كثيراً مع ذلك.', 'Log in and Sign in are verbs, so they fit a button. You will still see Login very often.'),
    P('اكتب خمس تعليمات لمستخدم جديد بخمسة أفعال من كلمتين.', 'Write five instructions for a new user with five two-word verbs.',
      'مثل: Sign up for an account. Log in with your email. Set up your profile. Back up your data every week. Log out when you finish.', 'Like: Sign up for an account. Log in with your email. Set up your profile. Back up your data every week. Log out when you finish.')
  ],
  code: [
    { u: B('أبحث في المشكلة', 'I am working on a problem'), p: "I ran into ___ when I ___.\nI'm looking into it.\nI'll ___ by ___." },
    { u: B('تعليمات حساب', 'Account steps'), p: 'Sign up for ___.\nLog in with ___.\nSet up ___.' }
  ],
  words: [
    W('log in', 'يسجّل الدخول', 'to enter your account', "I can't log in."),
    W('sign up', 'يفتح حساباً جديداً', 'to make a new account', 'Sign up with your email.'),
    W('back up', 'يحفظ نسخة احتياطية', 'to keep a copy of your data', 'Back up the database first.'),
    W('shut down', 'يوقف، يغلق', 'to turn off a machine', 'We shut down the old server.'),
    W('spin up', 'يشغّل خادماً جديداً', 'to start a new server quickly', 'Let me spin up a test server.'),
    W('run into', 'يواجه مشكلة لم يتوقعها', 'to meet a problem that you did not expect', 'We ran into a small issue.'),
    W('look into', 'يبحث في السبب', 'to try to find the reason', "I'll look into it."),
    W('figure out', 'يفهم بعد تفكير', 'to understand after thinking', "I can't figure out why it fails.")
  ],
  drills: [
    FIX('Please login first, and then back up it.', ['Please log in first, and then back it up.'], [B('login اسم. وماذا عن مكان الضمير it؟', 'login is a noun. And where does it go?')]),
    FIX("I'm looking it into now.", ["I'm looking into it now.", 'I am looking into it now.'], [B('look into لا ينفصل أبداً.', 'look into never splits.')]),
    WRITE('الخادم قديم. اطلب إيقافه بالضمير: استخدم Please و shut down و it.', 'The server is old. Ask somebody to stop it. Use Please, shut down and it.', ['Please shut it down.', 'Shut it down, please.'],
      [B('الضمير في الوسط: shut ثم it ثم down.', 'The pronoun goes in the middle: shut, it, down.')]),
    SAY('I ran into an error, and I am looking into it.'),
    FREE('احكِ مشكلة في 3 جمل أو أكثر: ran into، و looking into أو looked into، و figured out أو figure out.', 'Tell the story of a problem in 3 sentences or more: ran into, looking into or looked into, and figured out or figure out.',
      'I ran into an error when I logged in. I looked into it for an hour. Then I figured out that my password was old.',
      [SENT(3), RU('\\bran into \\w+', '`ran into`', '`ran into`'), RU('\\blook(ing|ed) into \\w+', '`looking into` أو `looked into`', '`looking into` or `looked into`'), RU('\\bfigured? (it |this )?out\\b', '`figured out`', '`figured out`'), RU('\\b(figured? out it|look(ing|ed) (it|this|them) into|back up it|shut down it)\\b', 'الضمير في مكانه', 'the pronoun is in the right place', { not: 1 })],
      ['I ran into an error. I looked it into for an hour. Then I figured out why.', 'I ran into an error. I looked into it. Then I figured out it.'],
      [B('القصة ثلاث خطوات: واجهت، ثم بحثت، ثم فهمت.', 'The story has three steps: you met it, you looked for the reason, and you understood.')])
  ],
  read: [
    R('Cambridge Grammar — Phrasal verbs and multi-word verbs', 'https://dictionary.cambridge.org/grammar/british-grammar/verbs-multi-word-verbs', 'اقرأ قسم Phrasal verbs and objects: أين يذهب it؟', 'Read the part Phrasal verbs and objects: where does it go?'),
    R('Perfect English Grammar — Phrasal verbs', 'https://www.perfect-english-grammar.com/phrasal-verbs.html', 'اختر خمسة أفعال جديدة تصلح لعملك.', 'Choose five new verbs that you can use at work.'),
    R('Google developer style guide — Word list', 'https://developers.google.com/style/word-list', 'ابحث في الصفحة عن login و backup و setup.', 'Search the page for login, backup and setup.')
  ],
  challenge: B('اقرأ صفحة Getting started لأداة تستخدمها، واجمع كل فعل من كلمتين فيها. أيّها ينفصل؟', 'Read the Getting started page of a tool that you use. Collect every two-word verb on it. Which ones can split?'),
  quiz: [
    Q(B('Click here to ___ .', 'Click here to ___ .'), ['log in', 'login', 'loging', 'a login'], B('بعد to نحتاج إلى فعل، والفعل كلمتان: log in.', 'After to we need a verb, and the verb is two words: log in.')),
    Q(B('We keep a ___ of the database.', 'We keep a ___ of the database.'), ['backup', 'back up', 'backed up', 'backs up'], B('بعد a نحتاج إلى اسم، والاسم كلمة واحدة: backup.', 'After a we need a noun, and the noun is one word: backup.')),
    Q(B('The tool is ready. I ___ this morning.', 'The tool is ready. I ___ this morning.'), ['set it up', 'set up it', 'setup it', 'it set up'], B('set up ينفصل، والضمير لا يأتي إلا في الوسط.', 'set up can split, and a pronoun goes only in the middle.')),
    Q(B('لا تعرف سبب الخطأ بعد، لكنك بدأت البحث:', 'You do not know the reason yet, but you have started:'), ["I'm looking into it.", "I'm looking it into.", 'I looked for it out.', 'I figured it out.'], B('look into يبحث في السبب، ولا ينفصل أبداً.', 'look into means to look for the reason, and it never splits.')),
    Q(B('We ran into a problem. المعنى:', 'We ran into a problem. It means:'), [B('واجهنا مشكلة لم نتوقعها', 'we met a problem that we did not expect'), B('جرينا بسرعة لنبتعد عن مشكلة كبيرة', 'we ran fast to get away from a big problem'), B('حللنا المشكلة', 'we solved the problem'), B('شغّلنا البرنامج', 'we ran the program')], B('لا علاقة لها بالجري، بل بمقابلة شيء غير متوقع.', 'It has nothing to do with running. We met it by surprise.')),
    Q(B('أول مرة تستخدم فيها الموقع وليس لك حساب:', 'It is your first time on a site, and you have no account:'), ['Sign up', 'Log in', 'Log out', 'Shut down'], B('sign up يفتح حساباً جديداً، وبعدها كل مرة log in.', 'sign up opens a new account. After that you log in every time.')),
    T(B('اكتب الماضي من shut down.', 'Write the past of shut down.'), ['shut down'], B('shut لا يتغير: shut, shut, shut. ويبقى down بعده.', 'shut does not change: shut, shut, shut. down stays after it.')),
    T(B("أكمل بكلمة واحدة: I can't figure ___ why it is slow.", "Complete with one word: I can't figure ___ why it is slow."), ['out'], B('الفعل figure out معناه: يفهم السبب بعد تفكير وتجربة.', 'figure out means to understand the reason after thinking.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Please', 'back', 'it', 'up', 'before the update.'], B('الضمير يأتي بين الجزأين: back ثم it ثم up.', 'The pronoun goes between the two parts: back, it, up.'))
  ]
};
