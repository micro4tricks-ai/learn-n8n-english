const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('ردّ على من يراجعك', 'Answer your reviewer'),
  goal: B('ترد على كل ملاحظة: تصلح وتقول أين، أو تشرح قرارك، أو تطلب توضيحاً، أو تؤجل بأدب، وتغلق النقاش من دون غضب.', 'Answer every comment: fix it and say where, explain your decision, ask for more detail, or put it off politely, and close the discussion with no anger.'),
  learn: [
    L(B('أصلحته: قل ماذا وأين', 'I fixed it: say what and where'),
      B("- **Good catch!** Fixed in 3f2a91c.\n- **Done.** I also added a test for the empty case.\n- **You're right.** I've renamed it to orderCount.\n- **Thanks, I missed that.**\n\nرقم الـ commit أو الرابط يوفّر على المراجع البحث.\n\n**Good catch** تعني: اكتشاف جيد. تقال عندما يجد أحد خطأ لم تره.", "- **Good catch!** Fixed in 3f2a91c.\n- **Done.** I also added a test for the empty case.\n- **You're right.** I've renamed it to orderCount.\n- **Thanks, I missed that.**\n\nThe number of the commit, or a link, saves the reviewer from looking for it.\n\nWe say **Good catch** when somebody finds a bug that you did not see."),
      'Good catch! Fixed in 3f2a91c, and I added a test for the empty case.',
      B('أصلح أولاً ثم اكتب Done. كلمة Done بلا تغيير تفقدك الثقة.', 'Fix it first, and then write Done. If you write Done with no change, people stop trusting you.')),
    L(B('لا توافق؟ اشرح واترك باباً', "You don't agree? Explain, and leave the door open"),
      B("- **I kept it because** the API needs this format. **Happy to change it if** you prefer.\n- **I tried that, but** it was slower: 40 ms against 12 ms.\n- **I see your point.** The reason for this check is the old mobile app.\n\nثلاثة أجزاء: ما فعلته، والسبب، وباب مفتوح.\n\n**Happy to** + فعل = I'm happy to. قصيرة وودودة.\n\nوإذا سأل المراجع عن سبب، فضعه أيضاً **في تعليق داخل الكود**. القارئ القادم سيسأل السؤال نفسه.", "- **I kept it because** the API needs this format. **Happy to change it if** you prefer.\n- **I tried that, but** it was slower: 40 ms against 12 ms.\n- **I see your point.** The reason for this check is the old mobile app.\n\nThree parts: what you did, the reason, and an open door.\n\n**Happy to** + verb = I'm happy to. It is short and friendly.\n\nIf the reviewer asked for a reason, put it **in a comment in the code** too. The next reader will have the same question."),
      'I kept it because the API needs this format. Happy to change it if you prefer.',
      B("✗ It works on my machine. ليست سبباً. ما الذي يختلف عند الآخر؟", '✗ It works on my machine. This is not a reason. What is different on the other computer?')),
    L(B('لم تفهم الملاحظة؟', "You didn't understand the comment?"),
      B("- **Could you clarify what you mean by** \"too clever\"?\n- **Do you mean** the name, **or** the whole function?\n- **Do you have an example?**\n- **Just to check**: you'd like me to split this into two files, right?\n\nأفضل من التخمين: تخمين خاطئ يعني جولة مراجعة أخرى.\n\nخمسة ردود على الملاحظة نفسها؟ تحدّثا خمس دقائق، ثم اكتب النتيجة:\n> We talked about this: we'll keep it, and I'll add a comment.", "- **Could you clarify what you mean by** \"too clever\"?\n- **Do you mean** the name, **or** the whole function?\n- **Do you have an example?**\n- **Just to check**: you'd like me to split this into two files, right?\n\nThis is better than guessing: a wrong guess means one more round of review.\n\nFive replies on one comment? Talk for five minutes, and then write the result:\n> We talked about this: we'll keep it, and I'll add a comment."),
      'Could you clarify what you mean by "too clever"? Do you have an example?',
      B('ما يُتفق عليه في مكالمة ولا يُكتب في الطلب يضيع على كل من يقرؤه لاحقاً.', 'If you agree on something in a call and do not write it in the pull request, later readers will never know.')),
    L(B('ليس الآن: طلب آخر', 'Not now: another pull request'),
      B("الملاحظة صحيحة، لكنها خارج هذا الطلب:\n- **Good idea, but it's outside this PR.** I've opened an issue: #214.\n- **Let's do this in a follow-up PR.**\n- **I'd rather not** change the format here, **so that** the diff stays small.\n\n**I'd rather (not)** + فعل أصلي = أفضّل (ألا).\n\nالتأجيل مقبول بشرط: **رابط** لمهمة مكتوبة. later بلا رابط تعني never.", "The comment is right, but it is not part of this pull request:\n- **Good idea, but it's outside this PR.** I've opened an issue: #214.\n- **Let's do this in a follow-up PR.**\n- **I'd rather not** change the format here, **so that** the diff stays small.\n\n**I'd rather (not)** + base verb = I prefer (not) to do it.\n\nIt is fine to put it off if there is **a link** to a written task. later with no link means never."),
      "Good idea, but it's outside this PR. I've opened an issue for it: #214.",
      B("✗ I'd rather to wait. الصحيح: I'd rather wait، بلا to.", "✗ I'd rather to wait. The correct form: I'd rather wait, with no to.")),
    L(B('ليست عنك', "It's not about you"),
      B("20 ملاحظة على كودك لا تعني أنك مبرمج سيئ. تعني أن أحداً قرأه بعناية.\n\nقبل أن ترد على ملاحظة أزعجتك:\n1. اقرأها **كأن صديقاً كتبها**.\n2. ابحث عن الجزء الصحيح فيها.\n3. اكتب الرد، وانتظر عشر دقائق قبل الإرسال.\n\n- ✗ **Obviously**, this is needed.\n- ✗ Fine, I'll change it. **Whatever.**\n- ✓ **I didn't think of that case.** Let me look at it.\n\nوإذا كانت الملاحظة جارحة فعلاً، فتحدّث مع الشخص على انفراد أو مع مديرك.", "20 comments on your code do not mean that you are a bad developer. They mean that somebody read it with care.\n\nBefore you answer a comment that made you angry:\n1. Read it **as if a friend wrote it**.\n2. Look for the part that is right.\n3. Write the answer, and wait ten minutes before you send it.\n\n- ✗ **Obviously**, this is needed.\n- ✗ Fine, I'll change it. **Whatever.**\n- ✓ **I didn't think of that case.** Let me look at it.\n\nIf a comment is really hurtful, talk to the person in private, or to your manager."),
      "I didn't think of that case. Let me look at it.",
      B('obviously و just و simply تقول للقارئ: أنت لم تفهم شيئاً سهلاً. احذفها.', 'obviously, just and simply tell the reader: you did not understand something easy. Take them out.'))
  ],
  practice: [
    P('رد على الملاحظة بعد أن أصلحتها: "This crashes when the list is empty."', 'Answer this comment after you fixed it: "This crashes when the list is empty."',
      "مثل: Good catch! Fixed in 8c1d2e0. I've also added a test with an empty list.", "Like: Good catch! Fixed in 8c1d2e0. I've also added a test with an empty list."),
    P('لا توافق على: "Use a set here." لأن الترتيب مهم. اكتب الرد من ثلاثة أجزاء.', 'You do not agree with: "Use a set here." The order matters. Write an answer in three parts.',
      'مثل: I kept the list because the order matters on this page. A set does not keep it in every language. Happy to add a comment about this in the code.', 'Like: I kept the list because the order matters on this page. A set does not keep it in every language. Happy to add a comment about this in the code.'),
    P('لم تفهم: "This feels heavy." اسأل سؤالين محددين.', 'You do not understand: "This feels heavy." Ask two exact questions.',
      'مثل: Could you clarify what you mean by heavy? Do you mean the speed, or the number of files?', 'Like: Could you clarify what you mean by heavy? Do you mean the speed, or the number of files?'),
    P('ملاحظة جيدة لكنها تحتاج إلى يومين والإصدار غداً. اكتب الرد.', 'The comment is good, but it needs two days, and the release is tomorrow. Write the answer.',
      "مثل: I agree, and it needs about two days. I'd rather not do it before tomorrow's release. I've opened an issue for it: #231.", "Like: I agree, and it needs about two days. I'd rather not do it before tomorrow's release. I've opened an issue for it: #231."),
    P('اجعلها هادئة: Obviously it works. / I already told you why. / Fine, whatever.', 'Make these calm: Obviously it works. / I already told you why. / Fine, whatever.',
      "مثل: It works in my tests. Which case did you try? / I wrote the reason in the comment above. Is something still unclear? / OK, I've changed it.", "Like: It works in my tests. Which case did you try? / I wrote the reason in the comment above. Is something still unclear? / OK, I've changed it."),
    P("أصلح: I'd rather to keep it. / Happy change it. / Could you clarify me this?", "Correct these: I'd rather to keep it. / Happy change it. / Could you clarify me this?",
      "I'd rather keep it. / Happy to change it. / Could you clarify this?", "I'd rather keep it. / Happy to change it. / Could you clarify this?")
  ],
  code: [
    { u: B('أبقيته لسبب', 'I kept it for a reason'), p: 'I kept it because ___.\n___ (a number, a link or an example)\nHappy to change it if ___.' },
    { u: B('خارج هذا الطلب', 'Not in this pull request'), p: "Good idea, but it's outside this PR.\nI've opened an issue for it: #___." }
  ],
  words: [
    W('good catch', 'اكتشاف جيد', 'what you say when somebody finds a bug', 'Good catch, thanks!'),
    W('request changes', 'يطلب تعديلات قبل الدمج', 'to say that the code needs fixes before the merge', 'Two reviewers requested changes.'),
    W('simplify', 'يبسّط', 'to make something easier', 'Can we simplify this condition?'),
    W('extract', 'ينقل جزءاً إلى دالة مستقلة', 'to move code into its own function', "Let's extract this into a function."),
    W('maintainable', 'سهل الصيانة', 'easy to change and keep working', 'Small files are more maintainable.'),
    W('generic', 'عام، يصلح لأنواع كثيرة', 'made for many types, not one', 'This name is too generic.'),
    W('declare', 'يعرّف متغيراً', 'to make a variable and give it a name', 'Declare it at the top.'),
    W('range', 'نطاق من قيمة إلى أخرى', 'all the values between two limits', 'The price is out of range.')
  ],
  drills: [
    FIX("I'd rather to keep it like this.", ["I'd rather keep it like this.", 'I would rather keep it like this.'], [B("بعد I'd rather يأتي الفعل الأصلي بلا to.", "After I'd rather we use the base verb with no to.")]),
    FIX('I keeped it because the API need this format.', ['I kept it because the API needs this format.', 'I kept it because the API needed this format.'], [B('keep فعل شاذ. و the API مفرد.', 'keep is irregular. And the API is singular.')]),
    WRITE('قل إن الفكرة جيدة لكنها خارج هذا الطلب. ابدأ بـ Good idea, but واستخدم outside this PR.', "Say that you like the idea, but it does not belong here. Start with Good idea, but, and use outside this PR.", ["Good idea, but it's outside this PR.", 'Good idea, but it is outside this PR.', "Good idea, but that's outside this PR."],
      [B("بعد but: it's ثم outside this PR.", "After but: it's, and then outside this PR.")]),
    SAY('Could you clarify what you mean by that?'),
    FREE('دافع عن قرارك بأدب في 3 جمل أو أكثر: I kept it because، ودليل فيه رقم، و Happy to change it if. لا تكتب obviously ولا whatever.', 'Explain your decision politely in 3 sentences or more: I kept it because, a fact with a number, and Happy to change it if. Do not write obviously or whatever.',
      'I kept it because the new way was slower in my test. It took 40 ms against 12 ms with 1,000 rows. Happy to change it if you see a better way.',
      [SENT(3), RU('\\bi kept (it|this|the \\w+) because \\w+', '`I kept it because`', '`I kept it because`'), RU('\\d', 'دليل فيه رقم', 'a fact with a number'), RU('\\bhappy to (change|update|move|rename|fix|split) (it|this) if \\w+', '`Happy to change it if`', '`Happy to change it if`'), RU('\\b(obviously|whatever)\\b', 'بلا `obviously` ولا `whatever`', 'no `obviously` or `whatever`', { not: 1 })],
      ['Obviously, I kept it because it is faster. It took 12 ms. Happy to change it if you want.', 'I kept it because it is better. It is faster. Happy to change it if you want.'],
      [B('القالب الأول في قسم الكود هو الرد كله.', 'The first pattern in the code section is the full answer.')])
  ],
  read: [
    R('Google — How to handle reviewer comments', 'https://google.github.io/eng-practices/review/developer/handling-comments.html', 'قصير جداً. اقرأه كله، واكتب أهم جملة عندك.', 'It is very short. Read all of it, and write the most important sentence for you.'),
    R('GitHub Docs — Commenting on a pull request', 'https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/commenting-on-a-pull-request', 'اقرأ قسم Resolving conversations.', 'Read the part Resolving conversations.'),
    R('Cambridge Grammar — Would rather, would sooner', 'https://dictionary.cambridge.org/grammar/british-grammar/would-rather-would-sooner', 'اقرأ قسم Same subject، ثم typical errors.', 'Read the part Same subject, and then typical errors.')
  ],
  challenge: B('اطلب من شخص أن يراجع كوداً أو نصاً لك وأن يكتب خمس ملاحظات. رد على كل واحدة بالإنجليزية بإحدى الطرق الأربع.', 'Ask a person to review some code or a text of yours and to write five comments. Answer each one in English in one of the four ways.'),
  quiz: [
    Q(B('أصلحت الخطأ الذي وجده المراجع. أفضل رد:', 'You fixed the bug that the reviewer found. The best answer is:'), ['Good catch! Fixed in 7be01d4.', 'I knew about it, but I had no time to fix it yesterday.', 'OK.', 'It was not me.'], B('يشكر، ويقول إنه أُصلح، ويعطي مكان الإصلاح.', 'It thanks the reviewer and says where the fix is.')),
    Q(B("I'd rather ___ the old name.", "I'd rather ___ the old name."), ['keep', 'to keep', 'keeping', 'kept to'], B("بعد I'd rather يأتي الفعل الأصلي بلا to.", "After I'd rather we use the base verb with no to.")),
    Q(B('Happy to change it. الجملة الكاملة هي:', 'Happy to change it. The full sentence is:'), ["I'm happy to change it.", 'You are happy to change it.', 'It is a happy change for us.', 'Happiness changes it.'], B('نحذف I\'m في الردود القصيرة، والمعنى: يسعدني ذلك.', "We leave out I'm in short replies. It means: I will change it with pleasure.")),
    Q(B('الملاحظة صحيحة لكنها عمل كبير خارج الطلب:', 'The comment is right, but it is a big job outside this pull request:'), [B('أفتح مهمة وأضع رابطها في الرد', 'I open an issue and put the link in my answer'), B('أكتب later وأغلق النقاش حتى ينسى الجميع الأمر', 'I write later and close it, and everybody forgets'), B('أتجاهلها', 'I do not answer'), B('أضيف كل العمل هنا', 'I add all the work here')], B('الرابط يضمن أن الفكرة لن تضيع، ويبقى الطلب صغيراً.', 'The link makes sure that nobody forgets, and the pull request stays small.')),
    Q(B('أيّ كلمة تجعل الرد متعالياً؟', 'Which word makes an answer sound rude?'), ['obviously', 'because', 'example', 'fixed'], B('تقول ضمناً إن المراجع لم يفهم شيئاً سهلاً.', 'It suggests that the reviewer did not understand something easy.')),
    Q(B('دار النقاش ست مرات على ملاحظة واحدة. الأفضل:', 'There are six replies on one comment. The best way:'), [B('مكالمة قصيرة ثم كتابة النتيجة', 'a short call, and then write the result'), B('رد سابع أطول من كل الردود السابقة معاً', 'a seventh reply, longer than all the others together'), B('إغلاق الطلب', 'close the pull request'), B('دمجه بسرعة', 'merge it quickly')], B('الكلام يحل سوء الفهم بسرعة، والكتابة تحفظ القرار.', 'Talking solves it quickly, and writing keeps the decision.')),
    T(B('أكمل بكلمة واحدة: Could you ___ what you mean by "heavy"?', 'Complete with one word: Could you ___ what you mean by "heavy"?'), ['clarify', 'explain'], B('clarify: توضّح، وبعدها الشيء مباشرة لا me.', 'To clarify is to make something clear.')),
    T(B('اكتب ماضي keep.', 'Write the past of keep.'), ['kept'], B('فعل شاذ: keep ثم kept ثم kept، مثل sleep و slept.', 'It is irregular: keep, kept, kept, like sleep and slept.')),
    O(B('رتّب الرد على ملاحظة لا توافق عليها:', 'Put the answer to a comment that you do not agree with in order:'), ['Thanks for the review.', 'I kept the list because the order matters here.', "I've added a comment that explains it.", 'Happy to talk if it is still unclear.'], B('شكر، ثم القرار والسبب، ثم ما أضفته، ثم باب مفتوح.', 'Thanks, the decision with its reason, what you added, and then an open door.'))
  ]
};
