const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اشرح خوارزمية خطوة خطوة', 'Explain an algorithm step by step'),
  goal: B('تشرح ما يفعله أي برنامج: الفكرة في جملة، ثم الخطوات بالترتيب، ثم مثال بأرقام.', 'Explain what any program does: the idea in one sentence, the steps in order, and an example with numbers.'),
  learn: [
    L(B('الفكرة أولاً', 'The idea first'),
      B('**Algorithm** خطوات محددة تحل مشكلة. ابدأ بجملة واحدة عن **النتيجة**، قبل أي خطوة:\n- **In short,** it finds duplicate customers.\n- **The idea is to** sort the list first.\n- **The goal is to** find the cheapest price.\n\nبعد The idea is و The goal is يأتي **to** والفعل الأصلي.', 'An **algorithm** is a set of exact steps that solves a problem. Start with one sentence about the **result**, before any step:\n- **In short,** it finds duplicate customers.\n- **The idea is to** sort the list first.\n- **The goal is to** find the cheapest price.\n\nAfter The idea is and The goal is comes **to** and the base verb.'),
      'In short, it removes duplicate phone numbers from the list.\nThe idea is to keep every number that we see for the first time.',
      B('كثيرون يبدأون بـ First, I create a variable، والسامع لا يعرف إلى أين. النتيجة أولاً.', 'Many people start with "First, I create a variable", and the listener does not know where it is going. Say the result first.')),
    L(B('كلمات الترتيب', 'Words for the order'),
      B('- **First,** … **Next,** … **Then** … **After that,** … **Finally,** …\n- **before** / **after** + فعل بـ ing: **After** sort**ing** the list, …\n- **once** = بعد أن: **Once** the list is empty, stop.\n- **at the same time**: في الوقت نفسه\n\nبعد First و Next و Finally فاصلة.', '- **First,** … **Next,** … **Then** … **After that,** … **Finally,** …\n- **before** / **after** + a verb with ing: **After** sort**ing** the list, …\n- **once** = when it is finished: **Once** the list is empty, stop.\n- **at the same time**\n\nPut a comma after First, Next and Finally.'),
      'First, sort the prices.\nNext, take the first one.\nFinally, return it.',
      B('"After sort the list" خطأ. بعد after و before فعل بـ ing: After sorting.', '"After sort the list" is wrong. After and before take ing: After sorting.')),
    L(B('المقارنة بين العناصر', 'Comparing items'),
      B('جمل تتكرر في كل خوارزمية:\n- **compare** each number **with** the next one\n- if it is **bigger than** the maximum, **update** the maximum\n- **swap** the two items: بدّل مكانيهما\n- **keep** the first one, and **ignore** the others\n- **the same as**: مثل: It is the same as the last one.\n- **sort** the list **from** small **to** large / **in order**', 'Sentences that you need for every algorithm:\n- **compare** each number **with** the next one\n- if it is **bigger than** the maximum, **update** the maximum\n- **swap** the two items: each takes the place of the other\n- **keep** the first one, and **ignore** the others\n- **the same as**: It is the same as the last one.\n- **sort** the list **from** small **to** large / **in order**'),
      'Compare each price with the lowest price.\nIf it is lower, update the lowest price.',
      B('the same as وليس the same like. و different from وليس different than في الكتابة الرسمية.', 'Say the same as, not "the same like". In careful writing, say different from.')),
    L(B('التحويل بين الأنواع', 'Changing the type'),
      B('- `int("42")` convert the string **to an integer**\n- `str(3.5)` convert the number **to a string**\n- `round(3.14159, 2)` **round** the number **to** two decimal places\n- `f"Hello {name}"` put the name **into** the text\n\nوإذا لم يصلح النص: It **raises** a ValueError.', '- `int("42")` convert the string **to an integer**\n- `str(3.5)` convert the number **to a string**\n- `round(3.14159, 2)` **round** the number **to** two decimal places\n- `f"Hello {name}"` put the name **into** the text\n\nIf the text is not a number: It **raises** a ValueError.'),
      'age = int("42")\nprint(f"Next year: {age + 1}")   # Next year: 43\nprint(round(3.14159, 2))         # 3.14',
      B('ما يكتبه المستخدم نص دائماً. "2" + "2" تعطي "22" وليس 4، فحوّله أولاً.', 'What a user types is always text. "2" + "2" gives "22" and not 4, so convert it first.')),
    L(B('interested أم interesting؟', 'interested or interesting?'),
      B('- **ed** لشعور **الشخص**: I\'m interest**ed** in AI. / She is confus**ed**.\n- **ing** لصفة **الشيء** الذي يسبب الشعور: AI is interest**ing**. / The code is confus**ing**.\n\nأزواج مفيدة: bored/boring، tired/tiring، surprised/surprising، excited/exciting.', '- **ed** is for how a **person** feels: I\'m interest**ed** in AI. / She is confus**ed**.\n- **ing** is for the **thing** that gives the feeling: AI is interest**ing**. / The code is confus**ing**.\n\nUseful pairs: bored/boring, tired/tiring, surprised/surprising, excited/exciting.'),
      "I'm confused by this function.\nThis function is confusing.",
      B('"I\'m boring" تعني أنك أنت شخص ممل! لتقول إنك تشعر بالملل: I\'m bored.', '"I\'m boring" says that you are not an interesting person! For your feeling, say: I\'m bored.'))
  ],
  practice: [
    P('اكتب جملة الفكرة (In short أو The idea is to) لثلاثة برامج: آلة حاسبة، ومصحح إملاء، وتطبيق خرائط.', 'Write the idea in one sentence (In short, or The idea is to) for three programs: a calculator, a spelling checker and a map app.',
      'مثل: In short, it finds the shortest way between two places. لا خطوات في هذه الجملة، بل النتيجة فقط.', 'Like: In short, it finds the shortest way between two places. This sentence has only the result and no steps.'),
    P('اشرح كيف تجد أكبر رقم في قائمة، في 5 خطوات.', 'Explain in 5 steps how to find the biggest number in a list.',
      'First, take the first number as the maximum. / Next, go through the other numbers. / Compare each number with the maximum. / If it is bigger, update the maximum. / Finally, return the maximum.', 'First, take the first number as the maximum. / Next, go through the other numbers. / Compare each number with the maximum. / If it is bigger, update the maximum. / Finally, return the maximum.'),
    P('نفّذ خطواتك على `[4, 9, 2, 7]` على ورقة، واكتب قيمة maximum بعد كل عنصر.', 'Follow your steps on paper with `[4, 9, 2, 7]`, and write the maximum after each item.',
      '4 ثم 9 ثم 9 ثم 9. إذا وصلت إلى رقم آخر ففي الخطوات نقص.', '4, 9, 9, 9. If you get something else, a step is missing.'),
    P('ed أم ing؟ The error message is (confused / confusing). / I am (interested / interesting) in security. / It was a (tired / tiring) day. / We were (surprised / surprising) by the result.', 'ed or ing? The error message is (confused / confusing). / I am (interested / interesting) in security. / It was a (tired / tiring) day. / We were (surprised / surprising) by the result.',
      'confusing / interested / tiring / surprised', 'confusing / interested / tiring / surprised'),
    P('صحّح: After sort the list, take the first item. / It is the same like the old one. / The goal is find duplicates. / Compare each name by the next.', 'Correct: After sort the list, take the first item. / It is the same like the old one. / The goal is find duplicates. / Compare each name by the next.',
      'After sorting the list / the same as the old one / The goal is to find duplicates / Compare each name with the next one', 'After sorting the list / the same as the old one / The goal is to find duplicates / Compare each name with the next one'),
    P('اشرح بصوتك في دقيقة كيف تعمل دالة كتبتها: الفكرة، ثم الخطوات، ثم مثال: For example, if the input is …, the output is …', 'Explain aloud in one minute how a function of yours works: the idea, the steps and an example: For example, if the input is …, the output is …',
      'أول جملة في التسجيل هي النتيجة، وآخر جملة هي المثال.', 'The first sentence of the recording is the result, and the last one is the example.')
  ],
  code: [
    { u: B('اشرح خوارزمية', 'Explain an algorithm'), p: 'In short, it ___.\nFirst, ___.\nNext, ___.\nIf ___, ___. Otherwise, ___.\nFinally, ___.\nFor example, if the input is ___, the output is ___.' }
  ],
  words: [
    W('algorithm', 'خوارزمية', 'exact steps that solve a problem', 'This algorithm sorts the list.'),
    W('step by step', 'خطوة خطوة', 'one step after another', 'Explain it to me step by step.'),
    W('in short', 'باختصار', 'in a few words', 'In short, it sorts the names.'),
    W('compare', 'يقارن', 'to look at how two things are the same or different', 'Compare the two files.'),
    W('swap', 'يبدّل مكاني شيئين', 'to put each of two things in the place of the other', 'Swap the first and the last item.'),
    W('ignore', 'يتجاهل', 'to do nothing about something', 'Ignore the empty lines.'),
    W('the same as', 'مثل، مطابق لـ', 'not different from', 'This file is the same as that one.'),
    W('format', 'شكل البيانات أو الكتابة', 'the way something is written or arranged', 'The date format is wrong.')
  ],
  drills: [
    FIX('After sort the list, take the first item.', ['After sorting the list, take the first item.'], [B('ما شكل الفعل بعد after؟', 'Which form of the verb comes after "after"?')]),
    FIX('I am very interesting in this job.', ['I am very interested in this job.', "I'm very interested in this job."], [B('هل هذا شعورك أم صفة الوظيفة؟', 'Is it your feeling, or does it describe the job?')]),
    WRITE('اكتب خطوة: قارن كل سعر بالسعر التالي. ابدأ بـ Compare each price واستخدم the next one.', 'Write this step: look at every price and the price after it. Start with Compare each price, and use the next one.', ['Compare each price with the next one.', 'Compare each price to the next one.'],
      [B('compare … with …', 'compare … with …')]),
    SAY('First, sort the list from small to large.'),
    FREE('اشرح كيف تجد أرخص سعر في قائمة، في 4 جمل على الأقل: ابدأ بـ In short أو The idea is to، ثم First، وفيها Compare … with، وأنهها بـ Finally.', 'Explain how to find the cheapest price in a list in 4 or more sentences. Start with In short or The idea is to, use First and Compare … with, and end with Finally.',
      'In short, it finds the lowest price in a list.\nFirst, take the first price as the lowest one.\nThen compare each price with the lowest price, and update it if the new one is lower.\nFinally, return the lowest price.',
      [RU('^(in short,|the idea is to|the goal is to)', 'أول جملة هي الفكرة: `In short,` أو `The idea is to`', 'The first sentence is the idea: `In short,` or `The idea is to`'), SENT(4), RU('\\bfirst,', '`First` وبعدها فاصلة', '`First` with a comma after it'), RU('\\bcompare\\b[^.]*\\b(with|to)\\b', 'فيها `compare … with`', 'It has `compare … with`'), RU('\\bfinally,', '`Finally` وبعدها فاصلة', '`Finally` with a comma after it'), RU('\\b(low|cheap|small)(er|est)\\b|\\bminimum\\b', 'فيها كلمة عن الأقل: `lowest` أو `lower` أو `cheapest`', 'It has a word for the smallest price: `lowest`, `lower` or `cheapest`')],
      ['First, take the first price. Compare each price with it. Update the lowest price. Finally, return it.', 'In short, it finds the lowest price. First, look at the list. Then find the lowest price. Finally, return it.', 'In short, it finds the lowest price. First take the first price. Compare each price with it. At the end return it.'],
      [B('القالب في قسم الكود، والفكرة أولاً.', 'Use the pattern in the code section, with the idea first.')])
  ],
  read: [
    R('Python Tutorial — More control flow tools', 'https://docs.python.org/3/tutorial/controlflow.html', 'جد مثال الأعداد الأولية (prime numbers) تحت else، واشرحه بصوتك خطوة خطوة.', 'Find the example with prime numbers under else, and explain it aloud step by step.'),
    R('Python Tutor', 'https://pythontutor.com/', 'الصق كوداً من 5 أسطر، وشاهده يعمل سطراً سطراً، وقل ما يحدث بعد كل سطر.', 'Paste 5 lines of code, watch it run line by line, and say what happens after each one.'),
    R('Cambridge Grammar — Expressing purpose', 'https://dictionary.cambridge.org/grammar/british-grammar/purpose', 'اقرأ أول قسم: to مع الفعل للهدف.', 'Read the first section: to and a verb for a goal.')
  ],
  challenge: B('اشرح لشخص لا يبرمج كيف تجد اسماً في دليل مرتب من 1000 صفحة بأقل عدد من الخطوات. لا تستخدم أي كلمة تقنية.', 'Explain to a person who does not code how to find a name in an ordered book of 1,000 pages with as few steps as possible. Do not use any technical words.'),
  quiz: [
    Q(B('ما أفضل بداية لشرح برنامج؟', 'What is the best way to start explaining a program?'), ['In short, it finds late invoices.', 'First, I make a variable called i.', 'It has 200 lines and four files.', 'The code is long, but I like it.'], B('النتيجة أولاً، فيفهم السامع سبب كل خطوة بعدها.', 'Say the result first. Then the listener understands the reason for every step.')),
    Q(B('Before ___ the file, make a copy.', 'Before ___ the file, make a copy.'), ['changing', 'change', 'to change', 'changed'], B('بعد before و after يأتي الفعل بـ ing إذا لم يكن بعدها فاعل.', 'before and after take a verb with ing when there is no subject after them.')),
    Q(B('Once the list is empty, stop. متى نتوقف؟', 'Once the list is empty, stop. When do we stop?'), [B('عندما تفرغ القائمة', 'when the list becomes empty'), B('مرة واحدة كل يوم', 'one time every day'), B('قبل أن تفرغ القائمة', 'before the list is empty'), B('لا نتوقف أبداً', 'we never stop')], B('once في أول الجملة تعني «ما إن يحدث كذا»، لا «مرة واحدة».', 'At the start of a sentence like this, once means as soon as, not one time.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['This lesson is interesting.', 'This lesson is interested.', 'I am interesting in this lesson.', 'This lesson interests is.'], B('الدرس يسبب الاهتمام فهو interesting، وأنا أشعر به فأنا interested.', 'The lesson gives the feeling, so it is interesting. A person feels it: interested.')),
    Q(B('`"5" + "5"` في بايثون تعطي:', 'In Python, `"5" + "5"` gives:'), ['"55"', '10', '"10"', 'TypeError'], B('نصان يُوصلان معاً ولا يُجمعان كعددين. للجمع حوّلهما بـ int أولاً.', 'Two strings are joined, not added like numbers. To add them, convert them with int first.')),
    Q(B('Swap a and b. القيم الآن a = 1 و b = 2. ماذا بعد التبديل؟', 'Swap a and b. Now a = 1 and b = 2. What comes after the swap?'), ['a = 2, b = 1', 'a = 1, b = 2', 'a = 3, b = 0', 'a = 1, b = 1'], B('الكلمة swap تعني أن كل قيمة تأخذ مكان القيمة الأخرى.', 'swap means that each value takes the place of the other one.')),
    T(B('أكمل بكلمة واحدة: This file is the same ___ the old one.', 'Complete with one word: This file is the same ___ the old one.'), ['as'], B('العبارة the same as، وليس the same like.', 'The phrase is the same as, never "the same like".')),
    T(B('أكمل بكلمة واحدة: The goal is ___ find the fastest way.', 'Complete with one word: The goal is ___ find the fastest way.'), ['to'], B('بعد The goal is يأتي to ثم الفعل الأصلي.', 'After The goal is comes to and then the base verb.')),
    O(B('رتّب شرح حذف المكرر:', 'Put the explanation in order:'), ['In short, it removes duplicate names.', 'First, make an empty list.', 'Next, go through every name and add it if it is new.', 'Finally, return the new list.'], B('الفكرة، ثم التجهيز، ثم المرور على العناصر، ثم النتيجة.', 'The idea, the preparation, the loop, and then the result.'))
  ]
};
