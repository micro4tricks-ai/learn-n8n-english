const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('الجولة التقنية: فكّر بصوت عالٍ', 'The technical round: think aloud'),
  goal: B('تسأل قبل أن تكتب الكود، وتشرح تفكيرك بالإنجليزية وأنت تعمل، وتعرف ماذا تقول عندما تتوقف، وتختبر حلك بصوت مسموع.', 'Ask before you write code, explain your thinking in English while you work, know what to say when you are stuck, and test your answer aloud.'),
  learn: [
    L(B('اسأل قبل أن تبدأ', 'Ask before you start'),
      B("السؤال: Find the two numbers that add up to a target.\n\nأعد المشكلة بكلماتك:\n**So, if I understand correctly**, I get a list and a target, and I return two numbers.\n\nثم اسأل:\n- **Can the list be empty?**\n- **Is the list sorted?**\n- **Can there be** negative numbers?\n- **What should I return if** there is no answer?\n- **How big** can the list be?\n\nسؤالان أو ثلاثة تكفي. من يبدأ الكود فوراً قد يحل مشكلة أخرى.", "The question: Find the two numbers that add up to a target.\n\nSay the problem in your own words:\n**So, if I understand correctly**, I get a list and a target, and I return two numbers.\n\nThen ask:\n- **Can the list be empty?**\n- **Is the list sorted?**\n- **Can there be** negative numbers?\n- **What should I return if** there is no answer?\n- **How big** can the list be?\n\nTwo or three questions are enough. If you start the code at once, you may solve a different problem."),
      'So, if I understand correctly, I return two numbers.',
      B('✗ What I should return? ✓ What should I return?', '✗ What I should return? ✓ What should I return?')),
    L(B('قل خطتك، ثم قارن', 'Say your plan, and then compare'),
      B("ابدأ بالحل البسيط ولو كان بطيئاً:\n- **The simplest way is to** check every pair.\n- **That would be slow** for a big list, **because** it has two loops.\n- **A better way is to** use a map. **That way**, we read the list only once.\n- It's faster, **but it uses more memory**.\n- **Shall I go ahead with** this one?\n\n**would** هنا لحل لم تكتبه بعد: That **would be** slow.\n\nقول السرعة: O of n للـ `O(n)`، و O of n squared للـ `O(n²)`، و O of log n للـ `O(log n)`.", "Start with the simple answer, even if it is slow:\n- **The simplest way is to** check every pair.\n- **That would be slow** for a big list, **because** it has two loops.\n- **A better way is to** use a map. **That way**, we read the list only once.\n- It's faster, **but it uses more memory**.\n- **Shall I go ahead with** this one?\n\nWe use **would** for an answer that you have not written yet: That **would be** slow.\n\nHow to say the speed: `O(n)` is O of n, `O(n²)` is O of n squared, and `O(log n)` is O of log n."),
      'The simplest way is to check every pair, but that would be slow.',
      B('لا تسكت خمس دقائق ثم تعرض الحل. هم يقيّمون تفكيرك، لا الكود وحده.', 'Do not stay silent for five minutes, and then show the answer. They look at your thinking, and not only at the code.')),
    L(B('تكلم وأنت تكتب', 'Talk while you type'),
      B("قل **لماذا**، لا كل حرف:\n- **First, I'll** create an empty map.\n- **Now I'm going through** the list.\n- **For each** number, I **check whether** the other one is in the map.\n- **If it is**, I return both. **Otherwise**, I save this number.\n- **Let me** give this a better name.\n\n✗ I type i equals zero, semicolon…\n✓ I start from the first item.\n\n**whether** تعني هل: I check **whether** the user exists.\n\nتحتاج هدوءاً لحظة؟ قل: **Let me think about this for a moment.** ثم اصمت نصف دقيقة. هذا مقبول تماماً.", "Say **why**, and not every letter:\n- **First, I'll** create an empty map.\n- **Now I'm going through** the list.\n- **For each** number, I **check whether** the other one is in the map.\n- **If it is**, I return both. **Otherwise**, I save this number.\n- **Let me** give this a better name.\n\n✗ I type i equals zero, semicolon…\n✓ I start from the first item.\n\n**whether** is like if, for two possible answers: I check **whether** the user exists.\n\nNeed a quiet moment? Say: **Let me think about this for a moment.** Then be silent for half a minute. That is completely fine."),
      'For each number, I check whether the other one is in the map.',
      B('✗ I check is it in the map. ✓ I check whether it is in the map.', '✗ I check is it in the map. ✓ I check whether it is in the map.')),
    L(B('عندما تتوقف', 'When you are stuck'),
      B("1. قل أين أنت: **I'm stuck on** the case where the list has the same number twice.\n2. قل ما جربته: **I've tried** …, but …\n3. جرّب مثالاً صغيراً: **Let me try it with** three numbers.\n4. اطلب إشارة: **Could you give me a hint?**\n5. بعد الإشارة: **Ah, I see. So I need to** save the position too.\n\nلا تعرف الشيء أصلاً؟\n- **I haven't used** graphs **before, but I'd guess that** …\n- **I don't know that one. How does it work?**\n\nالادعاء يُكشف في السؤال التالي. والصدق ثم المحاولة يعطيانك نقاطاً.", "1. Say where you are: **I'm stuck on** the case where the list has the same number twice.\n2. Say what you tried: **I've tried** …, but …\n3. Take a small example: **Let me try it with** three numbers.\n4. Ask for a hint: **Could you give me a hint?**\n5. After the hint: **Ah, I see. So I need to** save the position too.\n\nYou do not know the thing at all?\n- **I haven't used** graphs **before, but I'd guess that** …\n- **I don't know that one. How does it work?**\n\nIf you pretend, the next question shows it. If you are honest, and then you try, it helps you."),
      "I'm stuck on one case. Could you give me a hint?",
      B('✗ Sorry, my English is bad. لا تعتذر عن لغتك. قل: Could you say that again, please?', '✗ Sorry, my English is bad. Do not say sorry for your language. Say: Could you say that again, please?')),
    L(B('اختبر، ثم اختم', 'Test it, and then finish'),
      B("لا تقل I'm done فوراً:\n- **Let me walk through it with** an example: the list is 2, 7, 11 and the target is 9.\n- **First**, 2 is not in the map, **so** we save it. **Then** …\n- **What about** an empty list? It returns nothing, **which is what we want**.\n- **I missed** one case. **Let me fix that.**\n\nثم اختم بما كنت ستحسّنه:\n**If I had more time, I would** add tests **and** check the input.\n\n- **If I had** (ماضٍ في الشكل) + **I would** + فعل: شيء متخيَّل الآن.", "Do not say I'm done at once:\n- **Let me walk through it with** an example: the list is 2, 7, 11 and the target is 9.\n- **First**, 2 is not in the map, **so** we save it. **Then** …\n- **What about** an empty list? It returns nothing, **which is what we want**.\n- **I missed** one case. **Let me fix that.**\n\nThen finish with what you would do better:\n**If I had more time, I would** add tests **and** check the input.\n\n- **If I had** (a past form) + **I would** + a verb: something that we only imagine now."),
      'If I had more time, I would add tests.',
      B('✗ If I would have more time, I will add tests. ✓ If I had more time, I would add tests.', '✗ If I would have more time, I will add tests. ✓ If I had more time, I would add tests.'))
  ],
  practice: [
    P('السؤال: Return the longest word in a text. اكتب ثلاثة أسئلة قبل أن تبدأ.', 'The question: Return the longest word in a text. Write three questions before you start.',
      'مثل: Can the text be empty? / What should I return if two words have the same length? / Do I count punctuation?', 'Like: Can the text be empty? / What should I return if two words have the same length? / Do I count punctuation?'),
    P('اقرأ بصوت عالٍ: `O(1)` / `O(n)` / `O(n²)` / `O(log n)`', 'Read aloud: `O(1)` / `O(n)` / `O(n²)` / `O(log n)`',
      'O of one / O of n / O of n squared / O of log n', 'O of one / O of n / O of n squared / O of log n'),
    P('افتح تمريناً حللته في مسار JavaScript أو Python، وأعد حله وأنت تشرح بالإنجليزية. سجّل صوتك.', 'Open an exercise that you solved in the JavaScript or Python track. Solve it again, and explain it in English. Record your voice.',
      'في التسجيل: خطة قبل الكود، و because مرة على الأقل، واختبار في الآخر.', 'In the recording: a plan before the code, because at least once, and a test at the end.'),
    P('أنت متوقف. اكتب ثلاث جمل: أين أنت، وماذا جربت، وماذا تريد.', 'You are stuck. Write three sentences: where you are, what you tried, and what you want.',
      "مثل: I'm stuck on the last step. I've tried two loops, but it's slow. Could you give me a hint?", "Like: I'm stuck on the last step. I've tried two loops, but it's slow. Could you give me a hint?"),
    P('أكمل: If I ___ (have) more time, I ___ (write) more tests.', 'Complete: If I ___ (have) more time, I ___ (write) more tests.',
      'had / would write', 'had / would write'),
    P('قارن بين حلين في جملتين: قائمة تبحث فيها كل مرة، و map.', 'Compare two answers in two sentences: a list that you search every time, and a map.',
      'مثل: The list is simple, but it would be slow. The map is faster, but it uses more memory.', 'Like: The list is simple, but it would be slow. The map is faster, but it uses more memory.')
  ],
  code: [
    { u: B('من السؤال إلى الحل', 'From the question to the answer'), p: 'So, if I understand correctly, ___ .\nCan ___ be empty? What should I return if ___ ?\nThe simplest way is to ___ . That would be ___ because ___ .\nA better way is to ___ . Shall I go ahead?\nLet me walk through it with an example: ___ .\nIf I had more time, I would ___ .' }
  ],
  words: [
    W('stuck', 'متوقف لا يعرف كيف يكمل', 'not able to go on', 'I am stuck on the last step.'),
    W('hint', 'إشارة تساعد على الحل', 'a small piece of help', 'Could you give me a hint?'),
    W('whether', 'ما إذا كان', 'if, when there are two possible answers', 'Check whether the list is empty.'),
    W('target', 'الهدف أو القيمة المطلوبة', 'the value or the goal that you want', 'The two numbers add up to the target.'),
    W('binary search', 'بحث ثنائي', 'a search that cuts a sorted list in half each time', 'Binary search needs a sorted list.'),
    W('sorting algorithm', 'خوارزمية ترتيب', 'steps that put a list in order', 'Which sorting algorithm did you use?'),
    W('walk through', 'يشرح خطوة بخطوة', 'to explain something step by step', 'Let me walk through the code.'),
    W('brute force', 'تجربة كل الاحتمالات', 'to try every possible answer', 'Brute force works, but it is slow.')
  ],
  drills: [
    SAY('Let me think about this for a moment.'),
    HEAR('اضغط **استمع**. المحاور يعطيك السؤال. اكتب ماذا تُرجع، ومتى تُرجع صفراً.', 'Press **Listen**. The interviewer gives you a question. Write what you return, and when you return zero.',
      'You get a list of numbers. Please return the biggest number. If the list is empty, return zero.',
      'the biggest number; zero if the list is empty',
      [RU('\\b(biggest|largest|highest|max|maximum|greatest)\\b', 'ما الذي تُرجعه', 'what you return'), RU('\\b(zero|0)\\b', 'القيمة في الحالة الخاصة', 'the value in the special case'), RU('\\bempty\\b|\\bno (numbers|items)\\b', 'متى تحدث الحالة الخاصة', 'when the special case happens')],
      ['the smallest number, zero if empty', 'the biggest number'],
      [B('الجملة الأخيرة فيها If: وهي الحالة الخاصة.', 'The last sentence has If: that is the special case.')]),
    FIX('If I would have more time, I would add tests.', ['If I had more time, I would add tests.', "If I had more time, I'd add tests."], [B('بعد If لا نضع would.', 'We do not put would after If.')]),
    FIX('I check is the user in the list.', ['I check whether the user is in the list.', 'I check if the user is in the list.'], [B('سؤال داخل جملة: أضف كلمة، وأعد الترتيب العادي.', 'It is a question inside a sentence: add a word, and use the normal order.')]),
    FREE('اشرح خطتك لهذا السؤال قبل الكود: Find out if a word is in a very long list. اذكر حلاً بسيطاً، وعيبه مع because، وحلاً أفضل.', 'Explain your plan for this question, before any code: Find out if a word is in a very long list. Give a simple way, its problem with because, and a better way.',
      'The simplest way is to check every word in the list. That would be slow for a long list, because we read all of it. A better way is to use a set, so each check is fast.',
      [RU('\\b(simple|simplest|easiest|first) (way|idea|solution|answer|plan)\\b', 'حل بسيط: The simplest way', 'a simple way: The simplest way'), RU('\\b(slow|slower|memory|long time)\\b', 'عيب هذا الحل', 'the problem with it'), RU('\\bbecause\\b', 'السبب: because', 'the reason: because'), RU('\\b(better|faster|quicker)\\b', 'حل أفضل', 'a better way'), RU('\\b(set|map|object|dictionary|hash|sort|sorted|binary search|index)\\b', 'ما الذي ستستعمله', 'what you will use'), SENT(3)],
      ['I will use a loop.', 'The simplest way is a loop. It is good. I will write it now.'],
      [B('جملة لكل جزء: The simplest way is to … / That would be … because … / A better way is to …', 'One sentence for each part: The simplest way is to … / That would be … because … / A better way is to …')])
  ],
  read: [
    R('Tech Interview Handbook — Coding interview cheatsheet', 'https://www.techinterviewhandbook.org/coding-interview-cheatsheet/', 'اقرأ ما تفعله أثناء المقابلة، وانقل ثلاث نصائح.', 'Read what to do during the interview, and copy three tips.'),
    R('VisuAlgo', 'https://visualgo.net/en', 'رسوم متحركة للخوارزميات. شغّل Sorting، واشرح ما تراه بالإنجليزية.', 'Moving pictures of algorithms. Run Sorting, and explain in English what you see.'),
    R('Big-O Cheat Sheet', 'https://www.bigocheatsheet.com/', 'جدول السرعات. اقرأ خمسة منها بصوت عالٍ.', 'A table of speeds. Read five of them aloud.')
  ],
  challenge: B('اطلب من صديق أو من ذكاء اصطناعي أن يسألك سؤالاً سهلاً في الكود بالإنجليزية. لك 20 دقيقة: أسئلة، ثم خطة، ثم كود مع شرح، ثم اختبار. سجّل، ثم استمع: كم مرة صمتّ أكثر من نصف دقيقة دون أن تقول شيئاً؟', 'Ask a friend or an AI to give you an easy coding question in English. You have 20 minutes: questions, a plan, code with an explanation, and a test. Record it and listen: how many times were you silent for more than half a minute without a word before it?'),
  quiz: [
    Q(B('أول شيء بعد أن تسمع السؤال التقني:', 'The first thing to do after you hear a technical question is to:'), ['say it in your own words and ask', 'start the code at once', 'say that it is easy', 'stay silent until you finish'], B('تتأكد أنك تحل المشكلة نفسها، قبل أن تضيع الوقت.', 'You make sure that you solve the same problem, before you lose time.')),
    Q(B('I check ___ the user exists.', 'I check ___ the user exists.'), ['whether', 'is', 'that if', 'does'], B('whether تعني ما إذا كان، وبعدها ترتيب الجملة العادي.', 'whether is for two possible answers, with the normal word order after it.')),
    Q(B('If I had more time, I ___ more tests.', 'If I had more time, I ___ more tests.'), ['would write', 'will write', 'wrote', 'would wrote'], B('موقف متخيَّل: If مع الماضي، ثم would مع الفعل الأصلي.', 'It is imagined: If with a past form, and then would with the base verb.')),
    Q(B('كيف تقول `O(n²)`؟', 'How do you say `O(n²)`?'), ['O of n squared', 'O n two', 'zero of n and two', 'O of two n'], B('squared تعني مضروباً في نفسه، ونقول of بعد الحرف O.', 'squared means multiplied by itself, and we say of after the letter O.')),
    Q(B('توقفت عن الحل. الأفضل:', 'You are stuck. The best thing to say is:'), ["I'm stuck on this case. I've tried a loop. Could I have a hint?", 'Sorry, my English is bad.', 'This question is not fair.', 'Finished!'], B('تقول أين أنت، وما جربت، وما تحتاجه؛ فيستطيعون مساعدتك.', 'You say where you are, what you tried and what you need, so they can help.')),
    Q(B('It is faster, but it uses more memory. هذه:', 'It is faster, but it uses more memory. This is:'), ['a trade-off', 'a hint', 'a syntax error', 'a base case'], B('تكسب شيئاً وتخسر آخر، وعليك أن تختار ما يهم أكثر.', 'You win one thing and lose another, and you choose which matters more.')),
    T(B('أكمل بكلمة واحدة: If it is in the map, I return it. ___ , I save it. (تعني: وإلا)', 'Complete with one word: If it is in the map, I return it. ___ , I save it. (it means: if not)'), ['otherwise', 'else'], B('Otherwise تعني إن لم يكن كذلك، مثل else في الكود.', 'Otherwise means if not, like else in code.')),
    T(B('أكمل بكلمة واحدة: Could you give me a ___ ? (مساعدة صغيرة)', 'Complete with one word: Could you give me a ___ ? (a small piece of help)'), ['hint', 'clue'], B('إشارة صغيرة تساعدك على المتابعة، لا الحل كله.', 'It is a small piece of help to go on, and not the whole answer.')),
    O(B('رتّب الجولة:', 'Put the round in order:'), ['Can the list be empty?', 'The simplest way is to check every pair.', 'Now I am going through the list.', 'Let me test it with an example.'], B('سؤال أولاً، ثم خطة، ثم كود مع شرحه، ثم اختبار.', 'A question, a plan, code with an explanation, and then a test.'))
  ]
};
