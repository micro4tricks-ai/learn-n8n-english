const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('شارك في نقاش مشكلة', 'Taking part in an issue'),
  goal: B('تكتب تعليقاً يقرّب الحل: معلومة جديدة، أو حلاً مؤقتاً، أو عرضاً للمساعدة، وتتابع بأدب.', 'Write a comment that brings the fix nearer: new information, a workaround or an offer to help. Then follow up politely.'),
  learn: [
    L(B('لا تكتب +1', 'Do not write +1'),
      B("كل تعليق يرسل إشعاراً إلى عشرات الناس. لذلك:\n\n✗ +1\n✗ Same here!\n✗ Any news??\n\nعندك المشكلة نفسها فقط؟ اضغط 👍 على التعليق الأول. هذا هو **upvote**، ولا يزعج أحداً، والمشروع يرتّب بها الأهم.\n\nاكتب فقط إن كان عندك **جديد**:\n- إصدار أو نظام مختلف\n- خطوات أقصر\n- حل مؤقت\n- عرض للمساعدة\n\nثم اضغط **Subscribe** ليصلك ما يحدث.", "Every comment sends a message to many people. So:\n\n✗ +1\n✗ Same here!\n✗ Any news??\n\nDo you only have the same problem? Press 👍 on the first comment. That is an **upvote**. It disturbs nobody, and the project can use it to see what matters most.\n\nWrite only if you have something **new**:\n- another version or system\n- shorter steps\n- a workaround\n- an offer to help\n\nThen press **Subscribe** to hear what happens."),
      'I have something new to add to this issue.',
      B('عشرون تعليقاً من نوع Same here تدفن التعليق الوحيد الذي فيه الحل.', 'Twenty comments like Same here hide the one comment that has the answer.')),
    L(B('أضف معلومة جديدة', 'Add new information'),
      B("تعليق نافع في أربعة أسطر:\n\n«**I can reproduce this on** version 2.5, on Windows 11.\n**It only happens when** the file has more than 1,000 rows.\n**It does not happen on** 2.4.\n**I hope this helps.** I can test a fix if you need it.»\n\nأنفع سطر هو الثالث: متى **لا** يحدث. هو يضيّق البحث كثيراً.\n\nقوالب أخرى:\n- **I found a shorter way to** show the bug: …\n- **The last version that works is** 2.4.\n- **I noticed that** …\n- **Here is the log, with the keys removed.**", "A helpful comment in four lines:\n\n«**I can reproduce this on** version 2.5, on Windows 11.\n**It only happens when** the file has more than 1,000 rows.\n**It does not happen on** 2.4.\n**I hope this helps.** I can test a fix if you need it.»\n\nThe third line helps the most: when it does **not** happen. It makes the search much smaller.\n\nOther templates:\n- **I found a shorter way to** show the bug: …\n- **The last version that works is** 2.4.\n- **I noticed that** …\n- **Here is the log, with the keys removed.**"),
      'It only happens when the file has more than a thousand rows.',
      B('قبل أن تلصق سجلاً (log)، احذف المفاتيح والأسماء والأرقام. الصفحة عامة ويقرؤها الجميع.', 'Before you paste a log, take out keys, names and numbers. The page is public, and everyone can read it.')),
    L(B('شارك حلاً مؤقتاً', 'Share a workaround'),
      B("وجدت طريقة لتعمل إلى أن يأتي الإصلاح؟ شاركها بحدودها:\n\n«**Workaround until this is fixed:** export one month at a time.\n1. Open Settings.\n2. Choose one month.\n3. Press Export.\n\n**Note that** this takes longer, and it does not include deleted orders.\n**Tested on** 2.5 only.»\n\nثلاثة أجزاء لازمة:\n- الخطوات\n- **الثمن**: Note that …\n- أين جرّبته\n\nوإن لم تكن متأكداً: **This works for me, but I'm not sure why.** الصدق هنا أنفع من الثقة.", "Did you find a way to work until the fix comes? Share it, and say where it stops:\n\n«**Workaround until this is fixed:** export one month at a time.\n1. Open Settings.\n2. Choose one month.\n3. Press Export.\n\n**Note that** this takes longer, and it does not include deleted orders.\n**Tested on** 2.5 only.»\n\nIt needs three parts:\n- the steps\n- the **price**: Note that …\n- where you tested it\n\nIf you are not sure: **This works for me, but I'm not sure why.** Here it is better to be honest than to sound sure."),
      "This works for me, but I'm not sure why.",
      B('حل مؤقت يطفئ فحصاً أمنياً قد يؤذي من ينسخه. إن شاركته، فاكتب الخطر في أول سطر.', 'A workaround that turns off a security check can hurt the people who copy it. If you share it, write the danger in the first line.')),
    L(B('تابع بأدب', 'Follow up politely'),
      B("مرّ أسبوعان بلا رد؟ اكتب مرة واحدة، ومعها شيء مفيد:\n- **Is there anything else I can** provide to help?\n- **Would a PR for this be welcome?**\n- **I still see this on** 2.6. Is it still planned?\n- **I understand that you are busy.** Thank you for your work on this.\n\n✗ Any update? (كل يومين)\n✗ This is urgent for my company!\n✗ @ خمسة أشخاص معاً\n\nمعظم أصحاب المشاريع متطوعون، ولا يدينون لك بموعد. وإن كان الأمر عاجلاً لعملك، فاستعمل حلاً مؤقتاً، أو أصلحه بنفسك.", "Two weeks and no answer? Write one time, and bring something helpful:\n- **Is there anything else I can** provide to help?\n- **Would a PR for this be welcome?**\n- **I still see this on** 2.6. Is it still planned?\n- **I understand that you are busy.** Thank you for your work on this.\n\n✗ Any update? (every two days)\n✗ This is urgent for my company!\n✗ five people with @ at the same time\n\nMost maintainers do this in their free time, and they do not owe you a date. If your work cannot wait, use a workaround, or fix it yourself."),
      'Is there anything else I can provide to help?',
      B('urgent for my company لا تُسرّع أحداً، بل تُبعد المتطوعين. اعرض مساعدة بدل الضغط.', 'urgent for my company makes nobody faster, and it sends volunteers away. Offer help, and do not push.')),
    L(B('عندما يقولون لا', 'When they say no'),
      B("طلبك أُغلق؟ هذا عادي. أجب بلطف وامضِ:\n- **Thanks for explaining. That makes sense.**\n- **I see your point.** I'll use a workaround.\n- **Fair enough.** Would you accept a small change to the docs?\n\nوإن ظننت أنهم أساؤوا الفهم، فمرة واحدة:\n- **Maybe I didn't explain it well.** The problem is not X, but Y.\n- **Would you be open to** an option that is off by default?\n\nوإن أخطأت أنت:\n- **You're right, it was a mistake in my setup. Sorry for the noise!**\n\nثم أغلقها بنفسك واكتب ما كان الحل. سيشكرك من يأتي بعدك.", "Did they close your request? That is normal. Answer kindly, and move on:\n- **Thanks for explaining. That makes sense.**\n- **I see your point.** I'll use a workaround.\n- **Fair enough.** Would you accept a small change to the docs?\n\nIf you think that they did not understand, try one time:\n- **Maybe I didn't explain it well.** The problem is not X, but Y.\n- **Would you be open to** an option that is off by default?\n\nIf the mistake was yours:\n- **You're right, it was a mistake in my setup. Sorry for the noise!**\n\nThen close it yourself, and write what the answer was. The next person will thank you."),
      'Thanks for explaining. That makes sense.',
      B('✗ إغلاقها بكلمة Solved فقط. ✓ Solved: my key was too old. من يبحث بعد سنة يحتاج السبب.', '✗ You close it with only Solved. ✓ Solved: my key was too old. Somebody who searches a year later needs the reason.'))
  ],
  practice: [
    P('تعليق أم 👍 فقط؟ (أ) عندي الخطأ نفسه والإصدار نفسه (ب) لا يحدث في الإصدار 2.4 (ج) أنتظر الحل', 'A comment, or only 👍? (a) I have the same error and the same version (b) It does not happen on 2.4 (c) I am waiting for the fix',
      '(أ) 👍 / (ب) تعليق / (ج) 👍 و Subscribe', '(a) 👍 / (b) a comment / (c) 👍 and Subscribe'),
    P('أصلح التعليق: Any update??? This is urgent for my company!!!', 'Make this comment better: Any update??? This is urgent for my company!!!',
      'مثل: I still see this on 2.6. Is there anything else I can provide to help?', 'For example: I still see this on 2.6. Is there anything else I can provide to help?'),
    P('أكمل: It only happens ___ the file is big. / Sorry for the ___ ! / Would a PR be ___ ?', 'Complete: It only happens ___ the file is big. / Sorry for the ___ ! / Would a PR be ___ ?',
      'when / noise / welcome', 'when / noise / welcome'),
    P('ما الناقص؟ «Workaround: turn off the check. It works!»', 'What is missing? «Workaround: turn off the check. It works!»',
      'الخطر أو الثمن (Note that …)، والخطوات، وأين جُرّب.', 'The danger or the price (Note that …), the steps, and where it was tested.'),
    P('اكتب رداً على: Thanks, but this is working as intended. Closing.', 'Write an answer to: Thanks, but this is working as intended. Closing.',
      'مثل: Thanks for explaining. Would you accept a small note in the docs about it?', 'For example: Thanks for explaining. Would you accept a small note in the docs about it?'),
    P('ابحث عن مشكلة مفتوحة تستطيع أن تجرّبها على جهازك. اكتب تعليقاً مفيداً في ملفك. لا تنشره إلا إن كان فيه جديد فعلاً.', 'Find an open issue that you can try on your computer. Write a helpful comment in your file. Post it only if it really has something new.',
      'فيه: الإصدار، ومتى يحدث، ومتى لا يحدث، وبلا بيانات خاصة.', 'It has the version, when it happens, when it does not, and no private data.')
  ],
  code: [
    { u: B('معلومة جديدة', 'New information'), p: 'I can reproduce this on version ___ , on ___ .\nIt only happens when ___ .\nIt does not happen on ___ .\nI hope this helps. I can test a fix if you need it.' },
    { u: B('حل مؤقت', 'A workaround'), p: 'Workaround until this is fixed: ___\n1. ___\n2. ___\n\nNote that ___ .\nTested on ___ only.' }
  ],
  words: [
    W('upvote', 'يصوّت لصالح', 'to press the sign that says I like this or I need this', 'Please upvote the first comment.'),
    W('volunteer', 'متطوع', 'a person who works for no money', 'Most of them are volunteers.'),
    W('something new', 'شيء جديد', 'a thing that nobody said before', 'Write only if you have something new.'),
    W('note that', 'انتبه إلى أن', 'pay attention to this', 'Note that this takes longer.'),
    W('sorry for the noise', 'آسف على الإزعاج', 'you say it when your message was not needed', 'It was my mistake. Sorry for the noise!'),
    W('fair enough', 'معك حق، مقبول', 'I accept what you say', 'Fair enough. I will use another way.'),
    W('that makes sense', 'هذا منطقي', 'I understand it, and I agree', 'Thanks. That makes sense.'),
    W('public', 'عام يراه الجميع', 'everyone can see it', 'This page is public.')
  ],
  drills: [
    SAY('It only happens when the file has more than a thousand rows.'),
    FIX('I can to reproduce this on version 2.5.', ['I can reproduce this on version 2.5.'], [B('بعد can يأتي الفعل مباشرة.', 'After can, the verb comes at once.')]),
    FIX('Would a PR for this is welcome?', ['Would a PR for this be welcome?'], [B('بعد would يأتي الفعل الأصلي.', 'After would comes the base verb.')]),
    FIX('Thanks for explain. That makes sense.', ['Thanks for explaining. That makes sense.', 'Thank you for explaining. That makes sense.'], [B('بعد for نستعمل ing.', 'After for, we use ing.')]),
    FREE('اكتب تعليقاً مفيداً على مشكلة: على أيّ إصدار تراها، ومتى تحدث، ومتى لا تحدث، وعرض للمساعدة.', 'Write a helpful comment on an issue: the version where you see it, when it happens, when it does not happen, and an offer to help.',
      'I can reproduce this on version 2.5, on Windows 11. It only happens when the file has more than 1,000 rows. It does not happen on 2.4. I can test a fix if you need it.',
      [RU('\\b(on|version) v?\\d', 'الإصدار', 'the version'), RU('\\b(happens?|see it|see this) (only )?(when|if|with|after)\\b|\\bonly happens\\b', 'متى يحدث', 'when it happens'), RU("\\b(does not|doesn't|did not|didn't) (happen|see|fail)|\\bworks (fine )?(on|with|in)\\b", 'متى لا يحدث', 'when it does not happen'), RU('\\b(I can|happy to|I could|glad to)\\b[^.]*\\b(test|help|try|send|write|open)\\b', 'عرض للمساعدة', 'an offer to help'), RU('\\b(any update|urgent|asap)\\b|\\+1', 'بلا ضغط ولا +1', 'no pushing, and no +1', { not: 1 }), SENT(3)],
      ['+1. Same here on version 2.5. It does not work. I can help test.', 'I see this on 2.5. It is urgent for us. It happens when I export. I can help you test.'],
      [B('ابدأ بـ I can reproduce this on …', 'Start with I can reproduce this on …')])
  ],
  read: [
    R('Open Source Guides — How to contribute', 'https://opensource.guide/how-to-contribute/', 'اقرأ قسم How to submit a contribution: كيف تكتب وماذا تتوقع.', 'Read How to submit a contribution: how to write, and what to expect.')
  ],
  challenge: B('ابحث عن مشكلة مفتوحة عمرها أكثر من شهر، وجرّبها على آخر إصدار. هل ما زالت تحدث؟ هذه معلومة يحتاجها كل مشروع. اكتب التعليق، وراجعه مرتين، ثم قرر هل تنشره.', 'Find an open issue that is more than a month old, and try it on the newest version. Does it still happen? Every project needs to know that. Write the comment, check it twice, and then decide if you want to post it.'),
  quiz: [
    Q(B('عندك الخطأ نفسه في الإصدار نفسه، ولا جديد عندك. تفعل:', 'You have the same error on the same version, and nothing new. You:'), [B('أضغط 👍 على التعليق الأول', 'press 👍 on the first comment'), B('أكتب Same here ليعرفوا أننا كثيرون', 'write Same here, so they know we are many'), B('أفتح مشكلة جديدة', 'open a new issue'), B('أرسل إيميلاً إلى الكاتب', 'send the author an email')], B('👍 تُحسب ولا ترسل إشعاراً إلى عشرات الناس.', '👍 counts, and it does not send a message to many people.')),
    Q(B('أيّ سطر يضيّق البحث أكثر؟', 'Which line makes the search smaller?'), ['It does not happen on 2.4.', 'It is a very bad bug for everybody here.', 'I use this tool every day at work.', 'Please fix it soon.'], B('بين 2.4 و 2.5 تغيّر شيء، فصار البحث أصغر بكثير.', 'Something changed between 2.4 and 2.5, so there is less to look at.')),
    Q(B('قبل أن تلصق سجلاً في صفحة عامة:', 'Before you paste a log on a public page:'), [B('أحذف المفاتيح والبيانات الخاصة', 'take out the keys and private data'), B('أترجمه كله إلى العربية', 'put all of it into Arabic'), B('أضيف كلمة المرور ليجرّبوا', 'add the password, so they can try'), B('أحوّله إلى صورة ملونة', 'make it a picture with colours')], B('الصفحة يقرؤها الجميع، والمفتاح المنشور يُستغل بسرعة.', 'Everyone can read the page, and people use a leaked key fast.')),
    Q(B('مرّ أسبوعان بلا رد. ماذا تكتب؟', 'Two weeks, and no answer. What do you write?'), ['Is there anything else I can provide to help?', 'Hello??? Is anybody there? I am still waiting for you!', 'My company needs this today.', 'Any update?'], B('تعرض شيئاً نافعاً بدل أن تضغط على متطوعين.', 'It offers something helpful, and does not push volunteers.')),
    Q(B('اكتشفت أن الخطأ كان عندك. تقول:', 'You find out that the mistake was yours. You say:'), ['It was my setup. Sorry for the noise!', 'Your tool is still too hard for normal people.', '(close it with no word)', 'Solved.'], B('تعترف بلطف، ثم تكتب ما كان الحل لمن يأتي بعدك.', 'You say it kindly, and then write the answer for the next person.')),
    Q(B('Would you be open to ___ an option for this?', 'Would you be open to ___ an option for this?'), ['adding', 'add', 'added', 'to add'], B('to هنا حرف جر، فيأتي الفعل بعده بنهاية ing.', 'Here to is a preposition, so the verb takes ing.')),
    T(B('أكمل بكلمة واحدة: Thanks for ___ . That makes sense. (explain)', 'Complete with one word: Thanks for ___ . That makes sense. (explain)'), ['explaining'], B('بعد for يأتي الفعل بنهاية ing: explaining.', 'After for, the verb takes ing: explaining.')),
    T(B('أكمل بكلمة واحدة: Would a PR for this be ___ ?', 'Complete with one word: Would a PR for this be ___ ?'), ['welcome', 'helpful', 'useful', 'ok', 'okay'], B('سؤال مهذب قبل أن تعمل ساعات على شيء قد يُرفض.', 'You ask politely before you work for hours on something they may not want.')),
    O(B('رتّب التعليق المفيد:', 'Put the helpful comment in order:'), ['I can reproduce this on version 2.5.', 'It only happens with big files.', 'It does not happen on 2.4.', 'I can test a fix if you need it.'], B('أين تراها، ثم متى تحدث، ثم متى لا تحدث، ثم العرض.', 'Where you see it, when it happens, when it does not, and your offer.'))
  ]
};
