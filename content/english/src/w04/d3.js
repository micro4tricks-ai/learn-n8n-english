const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الشروط والتكرار بالكلمات', 'Conditions and loops in words'),
  goal: B('تشرح شرطاً أو حلقة تكرار في ثلاث جمل، وتكتب خطوات برنامج بالإنجليزية قبل كتابته.', 'Explain a condition or a loop in three sentences, and write the steps of a program in English before you code it.'),
  learn: [
    L(B('قاعدة ثابتة: If + حاضر، حاضر', 'A rule that is always true: If + present, present'),
      B('لشيء يحدث **دائماً** بالطريقة نفسها، الجزآن في المضارع البسيط:\n\n**If** the file **is** empty, the script **stops**.\n\n- **when** مكان if إذا كان الأمر مؤكد الحدوث: When you click Save, the page closes.\n- **otherwise** (وإلا): If the user is new, send an email. Otherwise, do nothing.\n- **unless** = if not: The job runs unless it is Friday.', 'For something that **always** happens in the same way, both parts are in the present simple:\n\n**If** the file **is** empty, the script **stops**.\n\n- use **when** in place of if when you know it will happen: When you click Save, the page closes.\n- **otherwise**: If the user is new, send an email. Otherwise, do nothing.\n- **unless** = if not: The job runs unless it is Friday.'),
      'If the password is wrong, the page shows an error.\nIf the total is zero, skip the order. Otherwise, send the invoice.',
      B('في الأسبوع الماضي قلت: If it fails, I\'ll call you، وهذا عن مرة واحدة قادمة. أما القاعدة الدائمة فلا will فيها.', "Last week you said: If it fails, I'll call you. That is about one time in the future. A rule that is always true has no will.")),
    L(B('التكرار: for each و while و until', 'Loops: for each, while, until'),
      B('- `for user in users` **for each user in the list**\n- `while x < 10` **while x is less than ten**\n- **until** عكسها: repeat **until** x reaches ten\n\nأفعال تصف الحلقة: The loop **goes through** every row. It **runs** ten **times**.', '- `for user in users` **for each user in the list**\n- `while x < 10` **while x is less than ten**\n- **until** is the opposite: repeat **until** x reaches ten\n\nVerbs for a loop: The loop **goes through** every row. It **runs** ten **times**.'),
      'for row in rows:\n    print(row)\n"For each row in the list, print the row."',
      B('while تقول متى يستمر العمل، و until تقول متى يتوقف. لا تبدل بينهما.', 'while says when the work goes on, and until says when it stops. Do not mix them.')),
    L(B('break و continue بالكلام', 'break and continue in words'),
      B('- `break` **stop the loop**\n- `continue` **skip this item and go to the next one**\n- `return` **give back a value and leave the function**\n- حلقة لا تنتهي: an **infinite loop**\n\nاشرح أي حلقة في ثلاث جمل: على ماذا تمر؟ ماذا تفعل كل مرة؟ متى تتوقف؟', '- `break` **stop the loop**\n- `continue` **skip this item and go to the next one**\n- `return` **give back a value and leave the function**\n- a loop with no end: an **infinite loop**\n\nExplain any loop in three sentences: what does it go through, what does it do each time, and when does it stop?'),
      'The loop goes through every user.\nIf the email is empty, it skips the user.\nWhen it finds Sara, it stops.',
      B('continue لا تعني «أكمل هذا العنصر»، بل اتركه وانتقل إلى التالي.', 'continue does not mean "finish this item". It means leave it and go to the next one.')),
    L(B('too و enough', 'too and enough'),
      B('- **too** + صفة: أكثر من المناسب، وفيها مشكلة: The file is **too big**.\n- صفة + **enough**: بالقدر المناسب: The server is **fast enough**.\n- **enough** + اسم: We have **enough time**.\n- **too many** لما يُعدّ، و **too much** لما لا يُعدّ', '- **too** + adjective: more than is good, so it is a problem: The file is **too big**.\n- adjective + **enough**: as much as we need: The server is **fast enough**.\n- **enough** + noun: We have **enough time**.\n- **too many** for things you count, **too much** for things you cannot'),
      'The password is too short.\nThe password is not long enough.\nToo many requests.',
      B('too ليست very: "It is too good" لا تعني جيد جداً. قل: It is very good.', 'too is not very: do not say "It is too good" for something you like. Say: It is very good.')),
    L(B('اكتب البرنامج بالإنجليزية أولاً', 'Write the program in English first'),
      B('**Pseudocode** خطوات البرنامج بكلمات عادية. كل سطر أمر يبدأ بفعل: **Get, Set, Check, Add, Send, Skip, Show, Stop**.\n\nوهو أيضاً أوضح طريقة تصف بها طلبك لمساعد ذكاء اصطناعي أو لزميل.', '**Pseudocode** is the steps of a program in normal words. Every line is an instruction and starts with a verb: **Get, Set, Check, Add, Send, Skip, Show, Stop**.\n\nIt is also the clearest way to tell an AI assistant or a colleague what you want.'),
      'Get all orders.\nFor each order:\n    If the order is paid, skip it.\n    Otherwise, send a reminder.\nShow the number of reminders.',
      B('السطر الغامض يعطي كوداً غامضاً. "Check the user" ناقصة: افحص ماذا؟ وماذا بعد ذلك؟', 'An unclear line gives unclear code. "Check the user" is not enough: check what, and then what?'))
  ],
  practice: [
    P('أكمل 5 قواعد عن برنامج تستخدمه: If ___, the app ___.', 'Complete 5 rules about an app that you use: If ___, the app ___.',
      'مثل: If the battery is low, the phone shows a message. الجزآن في المضارع، ومن دون will.', 'Like: If the battery is low, the phone shows a message. Both parts are in the present, with no will.'),
    P('حوّل إلى كلمات: `for file in files:` / `while count < 5:` / `if name == "":` / `break` / `continue`', 'Turn into words: `for file in files:` / `while count < 5:` / `if name == "":` / `break` / `continue`',
      'for each file in the list / while count is less than five / if the name is empty / stop the loop / skip this item and go to the next one', 'for each file in the list / while count is less than five / if the name is empty / stop the loop / skip this item and go to the next one'),
    P('while أم until؟ Wait ___ the page loads. / ___ the test is running, do not close the window. / Try again ___ it works.', 'while or until? Wait ___ the page loads. / ___ the test is running, do not close the window. / Try again ___ it works.',
      'until / While / until', 'until / While / until'),
    P('أعد كل جملة بالكلمة الأخرى: The image is too big. (not small enough) / The code is not short enough. (too)', 'Say each one with the other word: The image is too big. (not … enough) / The code is not short enough. (too)',
      'The image is not small enough. / The code is too long.', 'The image is not small enough. / The code is too long.'),
    P('اشرح هذه الحلقة في 3 جمل: `for n in numbers:` ثم `if n < 0: continue` ثم `total = total + n`', 'Explain this loop in 3 sentences: `for n in numbers:`, then `if n < 0: continue`, then `total = total + n`',
      'The loop goes through every number in the list. If the number is less than zero, it skips it. Otherwise, it adds the number to the total.', 'The loop goes through every number in the list. If the number is less than zero, it skips it. Otherwise, it adds the number to the total.'),
    P('اكتب pseudocode من 6 أسطر على الأقل للعبة «خمّن الرقم».', 'Write pseudocode of 6 or more lines for a "guess the number" game.',
      'مثل: Choose a number from 1 to 100. / Ask the player for a guess. / If the guess is too high, show "too high". / If the guess is too low, show "too low". / Repeat until the guess is correct. / Show the number of guesses.', 'Like: Choose a number from 1 to 100. / Ask the player for a guess. / If the guess is too high, show "too high". / If the guess is too low, show "too low". / Repeat until the guess is correct. / Show the number of guesses.')
  ],
  code: [
    { u: B('اشرح حلقة', 'Explain a loop'), p: 'The loop goes through every ___.\nIf ___, it skips it.\nIt stops when ___.' },
    { u: B('خطوات برنامج', 'The steps of a program'), p: 'Get ___.\nFor each ___:\n    If ___, ___.\n    Otherwise, ___.\nShow ___.' }
  ],
  words: [
    W('loop', 'حلقة تكرار', 'code that runs again and again', 'The loop runs ten times.'),
    W('condition', 'شرط', 'something that must be true before the code runs', 'The condition is false, so nothing happens.'),
    W('go through', 'يمر على', 'to look at every item, one by one', 'The loop goes through all the rows.'),
    W('skip', 'يتخطى', 'to leave something out and go on', 'Skip the empty rows.'),
    W('otherwise', 'وإلا', 'if not', 'If it works, save it. Otherwise, try again.'),
    W('until', 'حتى يحدث كذا', 'up to the time when something happens', 'Wait until the page loads.'),
    W('infinite loop', 'حلقة لا تنتهي', 'a loop that never stops', 'The page is frozen because of an infinite loop.'),
    W('pseudocode', 'خطوات البرنامج بكلمات عادية', 'the steps of a program in normal words', 'Write the pseudocode first.')
  ],
  drills: [
    FIX('If the list is empty, the script stop.', ['If the list is empty, the script stops.', 'The script stops if the list is empty.'], [B('ما فاعل stop؟ مفرد أم جمع؟', 'What is the subject of stop? One or many?')]),
    FIX('The server is not enough fast.', ['The server is not fast enough.', "The server isn't fast enough."], [B('أين توضع enough مع الصفة؟', 'Where does enough go with an adjective?')]),
    WRITE('اكتب بالكلمات أمر `continue`: تخطَّ هذا العنصر وانتقل إلى التالي. استخدم Skip و item و and go to و next one.', 'Write `continue` in words. Use Skip, item, and go to, and next one.', ['Skip this item and go to the next one.', 'Skip the item and go to the next one.'],
      [B('أمران يربطهما and.', 'Two instructions with and between them.')]),
    SAY('Repeat until the answer is correct.'),
    FREE('اكتب pseudocode من 4 أسطر على الأقل لبرنامج يرسل تذكيراً لكل طلب لم يُدفع. استخدم For each، و If، و Otherwise أو skip، وأنهه بـ Show أو Stop.', 'Write pseudocode of 4 or more lines for a program that sends a reminder for every order that is not paid. Use For each, If, and Otherwise or skip, and end with Show or Stop.',
      'Get all orders.\nFor each order in the list:\nIf the order is paid, skip it.\nOtherwise, send a reminder.\nShow the number of reminders.',
      [RU('\\bfor each (order|invoice|item|customer|one)\\b', '`For each` ثم مفرد مثل `order`', '`For each` and a singular, like `order`'), RU('\\bif (the |an? |this |it )[^\\n.]*\\b(paid|unpaid)\\b', 'شرط بـ `If` عن الدفع `paid`', 'A condition with `If` about `paid`'), RU('\\b(otherwise|skip)\\b', 'فيها `Otherwise` أو `skip`', 'It has `Otherwise` or `skip`'), RU('\\bsend\\b[^\\n]*\\b(reminder|email|message)\\b', 'فيها أمر الإرسال: `send a reminder`', 'It has the instruction to send: `send a reminder`'), RU('\\b(show|stop)\\b[^\\n]*$', 'السطر الأخير يبدأ بـ `Show` أو `Stop`', 'The last line starts with `Show` or `Stop`')],
      ['For each orders send a reminder. If the order is paid, skip it. Stop.', 'Send a reminder to everyone. Show the number.', 'For each order in the list: if the order is paid, skip it. Otherwise, send a reminder.'],
      [B('القالب الثاني في قسم الكود هو هيكل الجواب.', 'The second pattern in the code section is the structure of the answer.')])
  ],
  read: [
    R('Perfect English Grammar — Zero conditional', 'https://www.perfect-english-grammar.com/zero-conditional.html', 'اقرأ الشرح، وحل تمريناً واحداً.', 'Read the explanation and do one exercise.'),
    R('Cambridge Grammar — Enough', 'https://dictionary.cambridge.org/grammar/british-grammar/enough', 'اقرأ مكان enough مع الصفة ومع الاسم.', 'Read about the place of enough with an adjective and with a noun.'),
    R('Python Tutorial — More control flow tools', 'https://docs.python.org/3/tutorial/controlflow.html', 'اقرأ أول قسمين عن if و for، ولاحظ الجمل التي تشرح الكود.', 'Read the first two sections, about if and for, and notice the sentences that explain the code.')
  ],
  challenge: B('اختر عملاً تكرره كل أسبوع، واكتبه pseudocode من 8 أسطر. ثم اقرأه لشخص، واسأله: هل تستطيع أن تنفذه من دون أسئلة؟', 'Choose something that you do every week and write it as 8 lines of pseudocode. Read it to a person and ask: can you do it without any questions?'),
  quiz: [
    Q(B('أيّ جملة قاعدة ثابتة صحيحة؟', 'Which sentence is a correct rule that is always true?'), ['If the disk is full, the backup fails.', 'If the disk is full, the backup fail.', 'If the disk will be full, the backup fails.', 'If the disk full, the backup is fails.'], B('المضارع البسيط في الجزأين، و backup مفرد فنقول fails.', 'The present simple is in both parts, and backup is one thing, so it is fails.')),
    Q(B('الأمر `continue` داخل حلقة يعني:', '`continue` inside a loop means:'), [B('اترك هذا العنصر وانتقل إلى التالي', 'leave this item and go to the next'), B('أوقف الحلقة كلها فوراً', 'stop the whole loop immediately'), B('ابدأ الحلقة من أول عنصر', 'start again from the first item'), B('انتظر ثم أكمل العنصر نفسه', 'wait and then finish the same item')], B('continue تتخطى الباقي من هذا العنصر. أما إيقاف الحلقة فهو break.', 'continue skips the rest for this item. To stop the loop we use break.')),
    Q(B('The job runs unless it is Friday. متى لا يعمل؟', 'The job runs unless it is Friday. When does it not run?'), [B('يوم الجمعة فقط', 'only on Friday'), B('كل الأيام ما عدا الجمعة', 'every day but Friday'), B('لا يعمل أبداً', 'it never runs'), B('كل الأيام', 'on every day')], B('unless تعني if not: يعمل إذا لم يكن اليوم الجمعة.', 'unless means if not: it runs if it is not Friday.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['The image is too big to upload.', 'The image is enough big to upload.', 'The image is too much big to upload.', 'The image is big too to upload.'], B('too قبل الصفة مباشرة، ومعناها أكبر من المناسب.', 'too comes just before the adjective, and it means bigger than is good.')),
    Q(B('Wait ___ the download is finished.', 'Wait ___ the download is finished.'), ['until', 'while', 'unless', 'otherwise'], B('ننتظر، ونتوقف عن الانتظار عندما ينتهي التنزيل: until.', 'We wait, and we stop waiting when the download ends: until.')),
    Q(B('أيّ سطر pseudocode أوضح؟', 'Which line of pseudocode is the clearest?'), ['If the email is empty, skip the user.', 'Check the user and do what is needed.', 'Make sure that the emails are fine.', 'Look at the email of the user first.'], B('فيه الشرط والعمل معاً، فيستطيع أي شخص أن ينفذه من دون سؤال.', 'It has the condition and the action, so anybody can do it without asking.')),
    T(B('أكمل بكلمة واحدة: If it works, save it. ___, try again.', 'Complete with one word: If it works, save it. ___, try again.'), ['otherwise'], B('Otherwise تعني «وإلا»، وتبدأ جملة جديدة وبعدها فاصلة.', 'Otherwise means if not. Here it starts a new sentence, with a comma after it.')),
    T(B('أكمل بكلمة واحدة: The connection is not fast ___.', 'Complete with one word: The connection is not fast ___.'), ['enough'], B('مع الصفة تأتي enough بعدها: fast enough.', 'With an adjective, enough comes after it: fast enough.')),
    O(B('رتّب خطوات البرنامج:', 'Put the steps of the program in order:'), ['Get all users.', 'For each user in the list:', 'If the email is empty, skip the user.', 'Otherwise, send the newsletter.', 'Show the number of emails.'], B('نجلب البيانات، ثم نمر عليها، ثم الشرط، ثم وإلا، ثم النتيجة.', 'Get the data, go through it, check the condition, say what happens otherwise, and show the result.'))
  ]
};
