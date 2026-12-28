const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('التعليقات و docstrings: اكتب السبب', 'Comments and docstrings: write the reason'),
  goal: B('تكتب تعليقاً يقول «لماذا» لا «ماذا»، و docstring كاملاً تعرف منه أي دالة من دون قراءة كودها.', 'Write a comment that says "why" and not "what", and a full docstring that explains a function without reading its code.'),
  learn: [
    L(B('الكود يقول ماذا، والتعليق يقول لماذا', 'Code says what, a comment says why'),
      B('التعليق المفيد يخبرك بما **لا تراه** في الكود:\n- **السبب**: `# Wait 2 seconds because the API allows 30 requests per minute.`\n- **التحذير**: `# Don\'t change the order: the report needs it.`\n- **المصدر**: `# See the pricing page for these numbers.`\n\nوالتعليق الذي يكرر السطر احذفه.', 'A useful comment tells you what you **cannot see** in the code:\n- **the reason**: `# Wait 2 seconds because the API allows 30 requests per minute.`\n- **a warning**: `# Don\'t change the order: the report needs it.`\n- **the source**: `# See the pricing page for these numbers.`\n\nIf a comment repeats the line, delete it.'),
      '✗ i = i + 1   # add 1 to i\n✓ i = i + 1   # skip the header row',
      B('تعليق قديم لا يطابق الكود أسوأ من عدم وجوده. إذا غيّرت الكود فغيّر التعليق معه.', 'An old comment that does not match the code is worse than no comment. When you change the code, change the comment too.')),
    L(B('أربع طرق لتقول السبب', 'Four ways to give a reason'),
      B('- **because** + جملة: because the file is big\n- **to** + فعل: **to save** memory. (الهدف)\n- **so that** + جملة: **so that** the user can stop it. (الهدف بجملة كاملة)\n- **otherwise**: Close the file. **Otherwise,** nobody else can open it. (ماذا يحدث إذا لم نفعل)', '- **because** + a sentence: because the file is big\n- **to** + a verb: **to save** memory (the goal)\n- **so that** + a sentence: **so that** the user can stop it (the goal in a full sentence)\n- **otherwise**: Close the file. **Otherwise,** nobody else can open it. (what happens if we do not)'),
      '# Sort first so that the newest order is at the top.\n# Use a copy to keep the original list.',
      B('"for save memory" خطأ. للهدف نقول to save. و for يأتي بعدها اسم: for speed.', '"for save memory" is wrong. For a goal say to save. for goes with a noun: for speed.')),
    L(B('قالب الـ docstring', 'The docstring pattern'),
      B('1. **سطر واحد** بصيغة الأمر، وفي آخره نقطة: Return the total price.\n2. **Args**: كل مدخل ومعناه\n3. **Returns**: ماذا يعود\n4. **Raises**: متى يظهر خطأ\n\nالعنوان الأول يقول ما تفعله الدالة، لا كيف تفعله.', '1. **One line**, written as an instruction, with a full stop: Return the total price.\n2. **Args**: every input and its meaning\n3. **Returns**: what comes back\n4. **Raises**: when there is an error\n\nThe first line says what the function does, not how.'),
      'def total(prices, tax=0.15):\n    """Return the total price with tax.\n\n    Args:\n        prices: A list of numbers.\n        tax: The tax rate, from 0 to 1. Defaults to 0.15.\n\n    Returns:\n        The total as a float.\n\n    Raises:\n        ValueError: If tax is less than 0.\n    """',
      B('This function is a function that returns… كلام زائد. ابدأ بالفعل مباشرة: Return.', '"This function is a function that returns…" has too many words. Start with the verb: Return.')),
    L(B('TODO و FIXME والملاحظات', 'TODO, FIXME and notes'),
      B('- **TODO**: شيء سيُضاف لاحقاً\n- **FIXME**: شيء خاطئ يجب إصلاحه\n- **NOTE**: معلومة مهمة للقارئ\n- **workaround**: حل مؤقت حول مشكلة ليست عندك\n\nالمفيد منها يقول **ماذا** و **متى** أو **لماذا**.', '- **TODO**: something to add later\n- **FIXME**: something wrong that needs a fix\n- **NOTE**: important information for the reader\n- a **workaround**: a way around a problem that you cannot fix\n\nA useful one says **what**, and **when** or **why**.'),
      '✗ # TODO: fix this\n✓ # TODO: Remove this check when all users have version 2.\n✓ # Workaround: the API sends dates with no time zone, so we add UTC.',
      B('لا تكتب كلمات مرور ولا أسماء عملاء في التعليقات. الكود يصل إلى أشخاص لا تعرفهم.', 'Never write passwords or customer names in comments. Code goes to people you do not know.')),
    L(B('explain something to someone', 'explain something to someone'),
      B('أفعال يأتي بعدها الشيء، ثم **to** والشخص:\n- **explain** the code **to** me (وليس explain me the code)\n- **describe** the problem **to** us\n- **say** something **to** someone\n\nلكن **tell** و **show** و **send** و **give** يأتي بعدها الشخص مباشرة: Tell **me** the reason. / Show **me** the code.', 'With some verbs, the thing comes first, and then **to** and the person:\n- **explain** the code **to** me (not "explain me the code")\n- **describe** the problem **to** us\n- **say** something **to** someone\n\nBut with **tell**, **show**, **send** and **give** the person can come first: Tell **me** the reason. / Show **me** the code.'),
      'Can you explain this line to me?\nCan you show me the error?',
      B('"Explain me" من أكثر الأخطاء شيوعاً عند العرب. احفظ الجملة كاملة: Can you explain it to me?', '"Explain me" is one of the most common mistakes of Arabic speakers. Learn the full sentence: Can you explain it to me?'))
  ],
  practice: [
    P('أيّ تعليق تحذف وأيها تبقي؟ `# loop over users` / `# The first row is a title, so start at 1.` / `# set x to 5` / `# Keep this under 1 second: the page waits for it.`', 'Which comments do you delete and which do you keep? `# loop over users` / `# The first row is a title, so start at 1.` / `# set x to 5` / `# Keep this under 1 second: the page waits for it.`',
      'احذف الأول والثالث لأنهما يكرران الكود. أبقِ الثاني والرابع لأنهما يقولان السبب.', 'Delete the first and the third, because they repeat the code. Keep the second and the fourth, because they give a reason.'),
    P('اكتب سبباً لكل سطر: `time.sleep(2)` / `prices = list(prices)` / `if age > 120: raise ValueError`', 'Write a reason for each line: `time.sleep(2)` / `prices = list(prices)` / `if age > 120: raise ValueError`',
      "مثل: # Wait so that we don't exceed the rate limit. / # Use a copy to keep the original list. / # An age over 120 is probably a typo.", "Like: # Wait so that we don't exceed the rate limit. / # Use a copy to keep the original list. / # An age over 120 is probably a typo."),
    P('أكمل بـ to أو so that أو because: Save the file ___ you don\'t lose it. / Use a loop ___ read every row. / Skip it ___ it is empty.', "Complete with to, so that or because: Save the file ___ you don't lose it. / Use a loop ___ read every row. / Skip it ___ it is empty.",
      'so that / to / because', 'so that / to / because'),
    P('اكتب docstring كاملاً لدالة `send_reminder(email, days=3)` ترسل بريداً وتعيد True إذا نجحت.', 'Write a full docstring for `send_reminder(email, days=3)`. It sends an email and returns True if it works.',
      'Send a payment reminder by email. Args: email: The email address of the customer. days: How many days late the invoice is. Defaults to 3. Returns: True if the email was sent. Raises: ValueError: If the email is empty.', 'Send a payment reminder by email. Args: email: The email address of the customer. days: How many days late the invoice is. Defaults to 3. Returns: True if the email was sent. Raises: ValueError: If the email is empty.'),
    P('صحّح: Can you explain me the error? / I use a list for save the names. / Say me the reason. / Describe us the problem.', 'Correct: Can you explain me the error? / I use a list for save the names. / Say me the reason. / Describe us the problem.',
      'Can you explain the error to me? / I use a list to save the names. / Tell me the reason. / Describe the problem to us.', 'Can you explain the error to me? / I use a list to save the names. / Tell me the reason. / Describe the problem to us.'),
    P('افتح ملفاً لك: احذف 3 تعليقات تكرر الكود، واكتب 3 تعليقات فيها because أو so that أو otherwise.', 'Open a file of yours: delete 3 comments that repeat the code, and write 3 comments with because, so that or otherwise.',
      'كل تعليق جديد يجيب عن سؤال لا يستطيع القارئ أن يجيب عنه من الكود وحده.', 'Every new comment answers a question that the reader cannot answer from the code alone.')
  ],
  code: [
    { u: B('تعليق فيه سبب', 'A comment with a reason'), p: '# ___ because ___.\n# ___ so that ___.\n# TODO: ___ when ___.' },
    { u: B('docstring كامل', 'A full docstring'), p: '"""<Verb> ___.\n\nArgs:\n    ___: The ___. Defaults to ___.\n\nReturns:\n    ___\n\nRaises:\n    ___Error: If ___.\n"""' }
  ],
  words: [
    W('docstring', 'نص يشرح الدالة داخلها', 'text inside a function that explains it', 'Every public function needs a docstring.'),
    W('so that', 'لكي', 'with the goal that something can happen', 'Sort the list so that the newest is first.'),
    W('to-do', 'شيء يجب عمله لاحقاً', 'something to do later', 'There are three to-dos in this file.'),
    W('rationale', 'السبب وراء قرار', 'the reasons for a decision', 'The comment explains the rationale.'),
    W('caveat', 'تنبيه يحد من المعنى', 'a warning that something is not always true', 'One caveat: it works only with small files.'),
    W('out of date', 'قديم لم يعد صحيحاً', 'old and no longer correct', 'This comment is out of date.'),
    W('clarify', 'يوضّح', 'to make something easier to understand', 'Can you clarify the second step?'),
    W('original', 'الأصلي', 'the first one, before any change', 'Keep the original file.')
  ],
  drills: [
    FIX('Can you explain me the error?', ['Can you explain the error to me?'], [B('الشيء أولاً، ثم to والشخص.', 'The thing first, and then to and the person.')]),
    FIX('We use a copy for keep the original list.', ['We use a copy to keep the original list.'], [B('قبل فعل يدل على الهدف: for أم to؟', 'Before a verb that gives a goal: for or to?')]),
    WRITE('اكتب أول سطر في docstring لدالة تعيد عدد الطلبات. ابدأ بـ Return واستخدم the number of.', 'Write the first line of a docstring for a function that gives back how many orders there are. Start with Return, and use the number of.', ['Return the number of orders.', 'Return the number of the orders.'],
      [B('أمر قصير، وفي آخره نقطة.', 'A short instruction with a full stop.')], { spot: [SP('returns', 'السطر الأول أمر: Return من دون s.', 'The first line is an instruction: Return, with no s.')] }),
    SAY('Skip the first row because it is the header.'),
    FREE('اكتب docstring لدالة `get_discount(price, percent=10)` فيه سطر أول يبدأ بفعل، ثم Args مع Defaults to، ثم Returns، ثم Raises مع If.', 'Write a docstring for `get_discount(price, percent=10)`: a first line that starts with a verb, Args with Defaults to, Returns, and Raises with If.',
      'Return the price after a discount.\n\nArgs:\n    price: The original price.\n    percent: The discount, from 0 to 100. Defaults to 10.\n\nReturns:\n    The new price as a float.\n\nRaises:\n    ValueError: If percent is more than 100.',
      [RU('^"*\\s*(return|calculate|get|apply)\\b [^\\n]+\\.', 'السطر الأول أمر ينتهي بنقطة: `Return …`', 'The first line is an instruction with a full stop: `Return …`'), RU('\\bargs:', 'فيه `Args:`', 'It has `Args:`'), RU('\\bdefaults to 10\\b', 'فيه `Defaults to 10`', 'It has `Defaults to 10`'), RU('\\breturns:', 'فيه `Returns:`', 'It has `Returns:`'), RU('\\braises:[\\s\\S]*error: if\\b', 'فيه `Raises:` ثم `…Error: If`', 'It has `Raises:` and then `…Error: If`')],
      ['This function returns the price after a discount.\nArgs: price, percent\nReturns: the price', 'Return the price after a discount.\nArgs:\n price: The price.\n percent: The discount.\nReturns:\n The new price.\nRaises:\n ValueError: If percent is more than 100.', 'Return the price after a discount.\nArgs:\n percent: Defaults to 10.\nReturns:\n The new price.'],
      [B('القالب الثاني في قسم الكود.', 'Use the second pattern in the code section.')])
  ],
  read: [
    R('PEP 257 — Docstring conventions', 'https://peps.python.org/pep-0257/', 'اقرأ قسم One-line Docstrings، وجد: لماذا الأمر وليس الوصف؟', 'Read One-line Docstrings and find out: why an instruction and not a description?'),
    R('Google Python Style Guide', 'https://google.github.io/styleguide/pyguide.html', 'ابحث عن Comments and Docstrings، واقرأ مثال Args و Returns و Raises.', 'Find Comments and Docstrings and read the example with Args, Returns and Raises.'),
    R('Cambridge Grammar — So that, in order that', 'https://dictionary.cambridge.org/grammar/british-grammar/so-that-or-in-order-that', 'اقرأ الأمثلة عن الهدف.', 'Read the examples about goals.')
  ],
  challenge: B('أعط دالة لك مع docstring فقط (من دون كودها) لزميل أو مساعد ذكاء اصطناعي، واطلب منه أن يكتب الكود. إذا اختلف عمله عن دالتك، فأصلح الـ docstring.', 'Give only the docstring of a function of yours, without the code, to a colleague or an AI assistant, and ask for the code. If it works differently, fix the docstring.'),
  quiz: [
    Q(B('أيّ تعليق مفيد؟', 'Which comment is useful?'), ['# Round up because the shop sells only full boxes.', '# This line rounds the number up to a full one.', '# Here is the code for the number of the boxes.', '# boxes'], B('يقول السبب الذي لا تراه في الكود. الباقي يكرر السطر أو لا يقول شيئاً.', 'It gives a reason that you cannot see in the code. The others repeat the line or say nothing.')),
    Q(B('Lock the file ___ nobody can change it.', 'Lock the file ___ nobody can change it.'), ['so that', 'to', 'for', 'because of'], B('بعدها جملة كاملة فيها فاعل وفعل، والمعنى هدف: so that.', 'A full sentence with a subject comes after it, and it is a goal: so that.')),
    Q(B('ما أفضل سطر أول في docstring؟', 'Which is the best first line for a docstring?'), ['Return the average of a list.', 'This function is a function for lists.', 'We are returning averages here.', 'average function'], B('أمر قصير يقول ما تعيده الدالة، وفي آخره نقطة.', 'A short instruction that says the result, with a full stop.')),
    Q(B('Close the connection. Otherwise, the server keeps it open. ماذا تقول الجملة الثانية؟', 'Close the connection. Otherwise, the server keeps it open. What does the second sentence say?'), [B('ما يحدث إذا لم نغلقه', 'what happens if we do not close it'), B('ما يحدث بعد أن نغلقه', 'what happens after we close it'), B('كيف نغلقه بطريقة أخرى', 'another way to close it'), B('من الذي أغلقه', 'who closed it')], B('otherwise تعني «وإلا»: النتيجة إذا لم ننفّذ الأمر.', 'otherwise gives the result when we do not follow the instruction.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Can you show me the code?', 'Can you explain me the code?', 'Can you describe me the code?', 'Can you say me the code?'], B('show يأتي بعدها الشخص مباشرة. أما explain و describe و say فتحتاج إلى to.', 'After show the person can come first. explain, describe and say need to.')),
    Q(B('أيّ TODO أفضل؟', 'Which TODO is the best?'), ['# TODO: Delete this file when version 1 is closed.', '# TODO: fix', '# TODO: this is bad, do something here one day', '# TODO!!!'], B('تقول ماذا نفعل ومتى، فيستطيع غيرك أن ينفّذها.', 'It says what to do and when, so another person can do it.')),
    T(B('أكمل بكلمة واحدة: We cache the result ___ save time. (الهدف)', 'Complete with one word: We cache the result ___ save time. (the goal)'), ['to'], B('قبل الفعل الذي يدل على الهدف نستخدم to: to save.', 'Before a verb that gives the goal we use to: to save.')),
    T(B('أكمل بكلمة واحدة: Please explain the problem ___ the client.', 'Complete with one word: Please explain the problem ___ the client.'), ['to'], B('explain ثم الشيء ثم to والشخص: explain it to him.', 'explain, the thing, and then to and the person: explain it to them.')),
    O(B('رتّب أجزاء الـ docstring:', 'Put the parts of a docstring in order:'), ['Return the price with tax.', 'Args:', 'Returns:', 'Raises:'], B('ما تفعله الدالة، ثم المدخلات، ثم الناتج، ثم الأخطاء.', 'What the function does, the inputs, the output and then the errors.'))
  ]
};
