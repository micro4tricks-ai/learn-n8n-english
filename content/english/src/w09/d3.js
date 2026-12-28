const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('وصف الـ Pull Request', 'The pull request description'),
  goal: B('تكتب وصفاً يجعل زميلك يراجع عملك بسرعة، وتفهم اختصارات المراجعة وتجيب عنها.', 'Write a description that helps a colleague review your work quickly, and understand and answer the short words of a review.'),
  learn: [
    L(B('ما الـ pull request؟', 'What is a pull request?'),
      B('عملك جاهز على فرعك. الـ **pull request (PR)** يقول للفريق: هذه تغييراتي، **راجعوها** ثم **ادمجوها** في main.\n\nالأفعال:\n- **open** a PR: تفتحه\n- **review** a PR: يراجعه زميل\n- **request changes** / **approve**: يطلب تعديلاً أو يوافق\n- **merge**: يدخل العمل في main\n- **close**: يُغلق من دون دمج', 'Your work is ready on your branch. A **pull request (PR)** tells the team: these are my changes, please **review** them and then **merge** them into main.\n\nThe verbs:\n- **open** a PR\n- **review** a PR: a colleague reads it\n- **request changes** / **approve**: ask for a change, or say yes\n- **merge**: the work goes into main\n- **close**: it ends with no merge'),
      "I've opened a PR for the search box. Could you review it today?",
      B('في GitLab اسمه merge request (MR). المعنى واحد.', 'In GitLab it is called a merge request (MR). It is the same thing.')),
    L(B('قالب من أربعة أجزاء', 'A pattern with four parts'),
      B('1. **What**: ماذا يفعل، في جملة: This PR **adds** a search box to the orders page.\n2. **Why**: السبب: Users **couldn\'t find** old orders.\n3. **How to test**: خطوات مرقمة والنتيجة المتوقعة\n4. **Notes**: خطر، أو شيء لم تفعله: This PR **doesn\'t change** the mobile app.\n\nإذا تغيّر شيء يراه المستخدم فأضف صورة قبل التغيير وبعده.', '1. **What**: what it does, in one sentence: This PR **adds** a search box to the orders page.\n2. **Why**: the reason: Users **couldn\'t find** old orders.\n3. **How to test**: numbered steps and the expected result\n4. **Notes**: a risk, or something that you did not do: This PR **doesn\'t change** the mobile app.\n\nIf users will see a change, add a picture from before and after.'),
      'What: This PR adds a search box to the orders page.\nWhy: Users could not find old orders.',
      B('في الوصف نقول This PR adds بالمضارع مع s. أما عنوان الـ PR فبصيغة الأمر: Add a search box.', 'In the description we say This PR adds, in the present with s. The title takes the command form: Add a search box.')),
    L(B('خطوات يجربها أي شخص', 'Steps that anybody can try'),
      B('كل خطوة فعل أمر، وبعدها ما **يجب أن** يراه:\n1. Open the orders page.\n2. Type "1024" in the search box.\n3. You **should see** only order 1024.\n4. Type "zzz". You **should see** "No orders found".\n\nجرّب حالة ناجحة، وحالة فاشلة.', 'Every step is a command, and then comes what the person **should** see:\n1. Open the orders page.\n2. Type "1024" in the search box.\n3. You **should see** only order 1024.\n4. Type "zzz". You **should see** "No orders found".\n\nTest one case that works and one that does not.'),
      '1. Open the login page.\n2. Leave the email empty and click Sign in.\n3. You should see "Please enter your email".',
      B('"Test the search" ليست خطوة. ماذا أكتب؟ وماذا أتوقع؟', '"Test the search" is not a step. What do I type? What do I expect?')),
    L(B('اختصارات المراجعة', 'The short words of a review'),
      B('- **LGTM**: looks good to me، موافق\n- **PTAL**: please take a look، انظر من فضلك\n- **WIP**: work in progress، لم ينته بعد\n- **nit**: ملاحظة صغيرة اختيارية: nit: this name could be shorter\n- **blocking**: يجب إصلاحه قبل الدمج\n- **ready for review**: جاهز للمراجعة\n- **Good catch**: ملاحظة ممتازة، شكراً', '- **LGTM**: looks good to me\n- **PTAL**: please take a look\n- **WIP**: work in progress, not finished yet\n- **nit**: a small thing, and you can say no: nit: this name could be shorter\n- **blocking**: it must be fixed before the merge\n- **ready for review**: you can read it now\n- **Good catch**: thank you, you found something important'),
      'PTAL when you have time. It is a small PR: 40 lines.',
      B('LGTM من دون قراءة أخطر من عدم المراجعة. إذا لم تفهم جزءاً فاسأل عنه.', 'LGTM without reading is worse than no review. If you do not understand a part, ask about it.')),
    L(B('اربط، وقلّل، وأجب', 'Link it, keep it small, answer'),
      B('- **اربط** المهمة: Closes #42. تُغلق المهمة 42 وحدها عند الدمج في الفرع الرئيسي\n- **قلّل**: PR واحد لفكرة واحدة. مئة سطر تُقرأ، وألف سطر يُوافق عليها بلا قراءة\n- **أجب عن كل ملاحظة**:\n  - Good catch! I\'ve fixed it.\n  - I kept it because the API needs this name.\n  - I\'d like to do this in another PR. Is that OK?', '- **Link** the task: Closes #42. Issue 42 is closed automatically when the PR is merged into the main branch\n- **Keep it small**: one PR for one idea. People read a hundred lines. With a thousand, they only say yes\n- **Answer every comment**:\n  - Good catch! I\'ve fixed it.\n  - I kept it because the API needs this name.\n  - I\'d like to do this in another PR. Is that OK?'),
      "Closes #42\nThanks for the review. I've fixed both comments.",
      B('Closes #42 تعمل في وصف الـ PR، وليس في عنوانه فقط. اكتبها في سطر وحدها.', 'Write Closes #42 in the description of the PR, and not only in its title. Give it its own line.'))
  ],
  practice: [
    P('اكتب What و Why في جملتين لهذا العمل: زر «انسخ الرابط» في صفحة المنتج، لأن العملاء كانوا ينسخونه بصعوبة من الهاتف.', 'Write What and Why in two sentences for this work: a Copy link button on the product page, because copying the link on a phone was hard for clients.',
      'مثل: What: This PR adds a Copy link button to the product page. Why: Clients found it hard to copy the link on a phone.', 'Like: What: This PR adds a Copy link button to the product page. Why: Clients found it hard to copy the link on a phone.'),
    P('اكتب How to test لزر النسخ: 3 خطوات أو أكثر، وفيها should see مرة واحدة على الأقل.', 'Write How to test for the copy button: 3 steps or more, with should see at least once.',
      'مثل: 1. Open any product. 2. Click Copy link. You should see "Copied". 3. Paste the link in a new tab. You should see the same product.', 'Like: 1. Open any product. 2. Click Copy link. You should see "Copied". 3. Paste the link in a new tab. You should see the same product.'),
    P('ماذا يعني كل واحد؟ LGTM / WIP / PTAL / nit / blocking', 'What does each one mean? LGTM / WIP / PTAL / nit / blocking',
      'موافق / لم ينته / انظر من فضلك / ملاحظة صغيرة اختيارية / يجب إصلاحه قبل الدمج', 'I agree / not finished / please look / a small thing that you can refuse / fix it before the merge'),
    P('أجب عن الملاحظات: "This name is not clear." / "Why did you remove this line?" / "nit: two empty lines here"', 'Answer these comments: "This name is not clear." / "Why did you remove this line?" / "nit: two empty lines here"',
      "مثل: You're right. I've renamed it to total_price. / Because it was never used. / Fixed, thanks!", "Like: You're right. I've renamed it to total_price. / Because it was never used. / Fixed, thanks!"),
    P('افتح PR مدموجاً في مشروع مشهور على GitHub. هل فيه What و Why و How to test؟ ماذا ينقصه؟', 'Open a merged PR in a well-known project on GitHub. Does it have What, Why and How to test? What is missing?',
      'جملة لكل جزء موجود، وجملة عمّا ينقص، مثل: It explains the reason, but it has no test steps.', 'One sentence for each part that is there, and one for what is missing, like: It explains the reason, but it has no test steps.'),
    P('اطلب المراجعة بصوتك في مكالمة: ماذا فعلت، وكم حجمه، ومتى تحتاج إلى المراجعة.', 'Ask for a review on a call: what you did, how big it is and when you need it.',
      "مثل: Hi Sara. I've opened a PR that adds a search box. It's small, about 40 lines. Could you review it before Thursday?", "Like: Hi Sara. I've opened a PR that adds a search box. It's small, about 40 lines. Could you review it before Thursday?")
  ],
  code: [
    { u: B('وصف PR', 'A PR description'), p: '## What\nThis PR ___s ___.\n## Why\n___\n## How to test\n1. ___\n2. ___\n3. You should see ___.\n## Notes\nThis PR doesn\'t change ___.\n\nCloses #___' },
    { u: B('الرد على ملاحظة', 'Answer a comment'), p: "Good catch! I've ___.\nI kept ___ because ___.\nI'd like to ___ in another PR. Is that OK?" }
  ],
  words: [
    W('merge', 'يدمج', 'to put one branch into another', 'Merge the branch after the review.'),
    W('reviewer', 'من يراجع العمل', 'the person who checks your work', 'The reviewer asked two questions.'),
    W('approve', 'يوافق على', 'to say yes to something', 'Two people approved the PR.'),
    W('LGTM', 'يبدو جيداً لي، موافق', 'looks good to me', 'LGTM, thanks for the quick fix.'),
    W('WIP', 'عمل لم ينته بعد', 'work in progress', 'This is WIP. Please wait.'),
    W('checklist', 'قائمة تحقق', 'a list of things to check', 'Follow the checklist before you merge.'),
    W('risk', 'خطر', 'the chance that something bad happens', 'The risk is small.'),
    W('main', 'الفرع الرئيسي', 'the most important branch of a project', 'Never push directly to main.')
  ],
  drills: [
    FIX('This PR add a search box.', ['This PR adds a search box.'], [B('This PR مفرد. ماذا يحتاج الفعل؟', 'This PR is one thing. What does the verb need?')]),
    FIX('You should to see a green message.', ['You should see a green message.'], [B('ماذا يأتي بعد should؟', 'What comes after should?')]),
    WRITE("أجب عن ملاحظة: أصلحت الخطأ. ابدأ بـ Good catch! ثم I've fixed it.", "Answer a comment: thank the reviewer with Good catch! and say that it is corrected with I've fixed.", ["Good catch! I've fixed it.", 'Good catch! I have fixed it.', "Good catch! I've fixed it now."],
      [B('جملتان قصيرتان: الشكر، ثم ما فعلته.', 'Two short sentences: the thanks, and then what you did.')]),
    SAY('Could you review my pull request before Thursday?'),
    FREE('اكتب وصف PR: سطر يبدأ بـ What: This PR، وسطر Why:، ثم How to test: مع خطوتين مرقمتين أو أكثر فيهما should see.', 'Write a PR description: a line that starts with What: This PR, a line with Why:, and then How to test: with two or more numbered steps and should see.',
      'What: This PR adds a search box to the orders page.\nWhy: Users could not find old orders.\nHow to test:\n1. Open the orders page.\n2. Type 1024. You should see only order 1024.',
      [RU('what:? *\\n?this pr (\\w+s|doesn\'t \\w+)\\b', '`What: This PR` وبعدها فعل فيه s', '`What: This PR` and a verb with s'), RU('why:? *\\n?\\S+ \\S+', '`Why:` وبعدها السبب', '`Why:` and the reason'), RU('how to test', '`How to test:`', '`How to test:`'), RU('1\\. ?\\w[\\s\\S]*\\n *2\\. ?\\w', 'خطوتان مرقمتان: `1.` ثم `2.`', 'two numbered steps: `1.` and `2.`'), RU('\\bshould see\\b', '`should see` للنتيجة المتوقعة', '`should see` for the expected result')],
      ['What: This PR add a search box.\nWhy: Users could not find old orders.\nHow to test:\n1. Open the page.\n2. Type 1024. You should see one order.', 'What: This PR adds a search box.\nWhy: Users could not find old orders.\nHow to test: open the page and look.'],
      [B('القالب الأول في قسم الكود هو الوصف كله.', 'The first pattern in the code section is the full description.')])
  ],
  read: [
    R('GitHub Docs — About pull requests', 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests', 'اقرأ أول قسمين، وابحث عن draft pull request.', 'Read the first two parts, and look for draft pull request.'),
    R('Google — Writing good CL descriptions', 'https://google.github.io/eng-practices/review/developer/cl-descriptions.html', 'اقرأ الأمثلة الجيدة والسيئة. (CL عند Google مثل PR.)', 'Read the good and bad examples. (At Google, a CL is like a PR.)'),
    R('GitHub Docs — Helping others review your changes', 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/getting-started/helping-others-review-your-changes', 'اختر نصيحتين ستعمل بهما، واكتبهما بكلماتك.', 'Choose two pieces of advice that you will follow, and write them in your own words.')
  ],
  challenge: B('اكتب قالب PR لمشروعك في ملف `pull_request_template.md`: العناوين الأربعة، وتحت كل عنوان سؤال قصير يساعد من يملؤه.', 'Write a PR template for your project in `pull_request_template.md`: the four titles, with a short question under each one that helps the writer.'),
  quiz: [
    Q(B('أيّ جملة مناسبة تحت Why؟', 'Which sentence belongs under Why?'), ["Users couldn't find old orders.", 'This PR adds a search box.', 'Open the orders page and type 1024.', 'I changed three files and 40 lines.'], B('Why للمشكلة التي دفعتك إلى التغيير، لا لما فعلته.', 'Why is for the problem behind the change, and not for what you did.')),
    Q(B('زميلك كتب: nit: this name could be shorter. ماذا تفهم؟', 'A colleague writes: nit: this name could be shorter. What do you understand?'), [B('ملاحظة صغيرة، ولي أن أرفضها', 'it is a small point, and I can say no'), B('لن يُدمج العمل قبل تغيير الاسم', 'there is no merge until I change the name'), B('الاسم يكسر البرنامج', 'the name breaks the program'), B('زميلي غاضب مني', 'my colleague is angry')], B('nit للتفاصيل الاختيارية. ما يمنع الدمج يُكتب عادةً blocking.', 'nit is for small, optional points. Something that stops the merge is usually called blocking.')),
    Q(B('الـ PR ما زال WIP. ماذا يفعل المراجع؟', 'The PR is still WIP. What does the reviewer do?'), [B('ينتظر حتى يصبح جاهزاً', 'waits until it is ready'), B('يدمجه الآن في الفرع الرئيسي', 'merges it into main now'), B('يحذف الفرع', 'deletes the branch'), B('يكتب LGTM', 'writes LGTM')], B('work in progress: العمل لم ينته، وقد يتغير بعد ساعة.', 'work in progress: it is not finished, and it can change in an hour.')),
    Q(B('Closes #15 في وصف الـ PR تعني:', 'Closes #15 in a PR description means:'), [B('المهمة 15 تُغلق عند الدمج', 'issue 15 is closed after the merge'), B('الـ PR رقم 15 يُحذف فوراً', 'PR number 15 is deleted now'), B('بقي 15 يوماً', '15 days are left'), B('15 ملفاً تغيّر', '15 files changed')], B('GitHub يربط الاثنين، ويغلق المهمة وحده عند الدمج.', 'GitHub links the two, and closes the issue by itself after the merge.')),
    Q(B('أيّ خطوة اختبار أوضح؟', 'Which test step is the clearest?'), ['Leave the name empty and click Save. You should see an error.', 'Test the form well and tell me if there is any problem with it.', 'Try the form.', 'It works on my computer.'], B('هذه الخطوة تقول ماذا أفعل بالضبط وماذا يجب أن أرى.', 'It says exactly what to do and what you should see.')),
    Q(B('المراجع وجد خطأ مهماً. أفضل رد:', 'The reviewer found an important bug. The best answer is:'), ["Good catch! I've fixed it.", 'It is not my fault.', 'LGTM.', 'OK whatever.'], B('شكر قصير، ثم ما فعلته. لا دفاع ولا اعتذار طويل.', 'A short thank you, and then what you did. No excuses are needed.')),
    T(B('أكمل بكلمة واحدة: This PR ___ the old page. (remove)', 'Complete with one word: This PR ___ the old page. (remove)'), ['removes'], B('This PR فاعل مفرد في المضارع، فنضيف s إلى الفعل.', 'This PR is a singular subject in the present, so the verb takes s.')),
    T(B('اكتب الاختصار: looks good to me', 'Write the short form: looks good to me'), ['LGTM'], B('نأخذ أول حرف من كل كلمة: L ثم G ثم T ثم M.', 'The first letter of each word gives LGTM.')),
    O(B('رتّب وصف الـ PR:', 'Put the PR description in order:'), ['This PR adds a search box.', "Users couldn't find old orders.", 'Open the page and type 1024.', 'You should see one order.'], B('ماذا، ثم لماذا، ثم الخطوة، ثم النتيجة المتوقعة.', 'What, why, the step, and then the expected result.'))
  ]
};
