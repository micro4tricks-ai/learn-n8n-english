const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: ['This is completely wrong and very messy, so please redo all of it.', 'Why did you write this thing?', 'You never check empty lists. Please learn this.'],
    d1q1: [B('ملاحظة صغيرة ممكن تتعمل أو تتساب', 'a small optional note you may ignore'), B('مدح للكود المكتوب كويس', 'praise for code that is well written'), B('سؤال مش محتاج رد', 'a question that needs no answer')],
    d1q2: [B('نفس الاسم بباراميترز مختلفة', 'same name, different parameters'), B('تخبي التفاصيل جوه الكلاس', 'hide the details inside a class'), B('تمسح الكلاس القديم', 'delete the old class')],
    d2q0: ['Use a map here, it is better.', 'You must change this to a map.', 'Why did you not use a map? Obviously.'],
    d2q1: ['We could of cached it.', 'We could have cache it.', 'We could had cached it.'],
    d2q2: [B('تمسح object من الذاكرة', 'delete an object from memory'), B('تعرّف متغيّر من غير قيمة', 'declare a variable with no value'), B('تنسخ الـ class لملف تاني', 'copy a class into another file')],
    d3q0: [B('البحث في قاموس بالمفتاح', 'looking up a key in a dictionary'), B('جملة return في آخر الدالة', 'a return statement at the end'), B('loop واحدة على القايمة', 'a single loop over the list')],
    d3q1: ['last in, first out', 'in random order', 'smallest item first'],
    d3q2: ['a list', 'a linked list', 'a string'],
    d4q0: [B('خطأ في الاتصال بالنت', 'an error in the network connection'), B('باسورد غلط بحرف واحد', 'a password with one wrong letter'), B('رقم كبير أكبر من النوع', 'a number too large for its type')],
    d4q1: ['If we added a test, we would catch it yesterday.', 'If we had add a test, we would caught it.', 'If we would have added a test, we caught it.'],
    d4q2: [B('عملية بتاكل الذاكرة لحد ما تقع', 'a process eating memory until it dies'), B('رقم أكبر من اللي النوع يشيله', 'a number too big for its type'), B('ملف اتمسح والبرنامج بيدوّر عليه', 'a deleted file that the program still needs')],
    d5q0: ['OK.', 'Whatever. It works on my machine anyway.', 'That is your opinion, not mine.'],
    d5q1: ['No. I wrote it, so it stays.', 'You don\'t understand how this code works, so please read it again more carefully.', 'Fine, I will change it, but you are totally wrong and this is a waste of my time.'],
    d5q2: ['For farther details, see the docs.', 'For more farther details, see the docs.', 'For furthermore details, see the docs.'],

    t0: ['Bad code, please do it again.', 'Rewrite everything.', 'I do not like the way you wrote this part.'],
    t1: [B('bug خطير لازم يتصلح', 'a serious bug that must be fixed'), B('رفض نهائي للـ PR كله وقفله', 'a final rejection of the whole PR'), B('شكر على الشغل', 'a thank-you for the work')],
    t2: ['You always forget to write tests.', 'You are careless with errors.', 'You did not think about this at all.'],
    t3: [B('نفس اسم المتغير لقيمتين', 'reusing a variable name for two values'), B('كلاس بيورث method ويعيد كتابتها', 'a subclass rewriting a parent method'), B('دالة طويلة جدًا وبتعمل حاجات كتير أكتر من اللازم', 'a function that is far too long and does too much')],
    t4: ['We should of used a set.', 'We should have use a set.', 'We should had used a set.'],
    t5: ['linear time', 'quadratic time', 'logarithmic time'],
    t6: ['queue', 'set', 'heap'],
    t7: ['If we would have reviewed it, we had found the bug already.', 'If we had review it, we found the bug.', 'If we would review it, we find the bug.'],
    t8: [B('وانت بتكتب في المحرر', 'while you type in the editor'), B('وقت الترجمة قبل التشغيل', 'at compile time, before it runs'), B('وقت مراجعة الـ PR', 'during the review of the PR')],
    t9: ['What??', 'Your comment makes no sense to me, so I will just ignore it.', 'Explain it better.'],
    t10: [B('نلغي الفكرة خالص', 'drop the idea completely'), B('نعملها دلوقتي في نفس الـ PR', 'do it now in the same PR'), B('نرجّع الـ PR اللي فات', 'undo the previous PR')],
    t11: [B('تشفير البيانات قبل الإرسال', 'encrypting data before sending it'), B('ضغط الملفات عشان تصغر', 'compressing files to make them smaller'), B('كتابة method بنفس الاسم تاني', 'writing a method with the same name again')]
  },
  test: [
    { q: B('تعليق الريفيو الكامل فيه إيه؟', 'What does a complete review comment contain?'), o: [B('اللي لاحظته وليه مهم واقتراح', 'what you noticed, why it matters and a suggestion'), B('رأيك في الكاتب وخبرته ومستواه', 'your opinion of the author and his experience'), B('أمر بإعادة كتابة كل حاجة', 'an order to rewrite everything'), B('رقم السطر بس', 'only the line number')], a: 0, why: B('ملاحظة + سبب + اقتراح.', 'Observation, reason, suggestion.') },
    { q: B('إعادة صياغة مؤدبة لـ «Why did you do this?»', 'A polite rewording of "Why did you do this?"'), o: ['Why did you do this again?', 'You should never do this.', 'What\'s the reason for the extra copy here?', 'Who told you to write it this strange way?'], a: 2, why: B('بتسأل عن السبب في الكود من غير لوم للشخص.', 'It asks about the reason in the code without blaming the person.') },
    { q: B('`Dog` كلاس بيورث من `Animal`. الـ `Animal` هو:', 'The class `Dog` inherits from `Animal`. `Animal` is the:'), o: ['subclass', 'superclass', 'interface name', 'instance'], a: 1, why: B('الأب اسمه superclass والابن subclass.', 'The parent is the superclass and the child is the subclass.') },
    { q: B('عايز الكلاس يبقى منه نسخة واحدة بس في البرنامج. النمط:', 'You want only one instance of a class in the whole program. The pattern is:'), o: ['factory', 'adapter', 'observer', 'singleton'], a: 3, why: B('singleton = instance واحد بس.', 'A singleton has exactly one instance.') },
    { q: B('محتاج كذا حاجة تعرف لما قيمة تتغير. النمط المناسب:', 'Several parts must be told when a value changes. The suitable pattern is:'), o: ['observer', 'singleton', 'factory', 'adapter'], a: 0, why: B('observer بيبلّغ المهتمين لما حاجة تتغير.', 'An observer notifies others when something changes.') },
    { q: B('مكتبتين الـ interface بتاعهم مختلف وعايز توصّلهم. تستخدم:', 'Two libraries have different interfaces and you need to connect them. You use a(n):'), o: ['strategy', 'singleton', 'adapter', 'observer'], a: 2, why: B('adapter بيوصّل interface بالتاني.', 'An adapter connects two interfaces.') },
    { q: B('عايز دايمًا تجيب أصغر عنصر بسرعة. أنسب هيكل:', 'You always need to get the smallest item quickly. The best structure:'), o: ['a stack', 'a heap', 'a queue', 'a hash map'], a: 1, why: B('الـ heap مناسب لأصغر أو أكبر عنصر.', 'A heap is good for the smallest or largest item.') },
    { q: B('ملف 5 جيجا والبرنامج بيقع من الذاكرة. تعليق ريفيو مناسب:', 'A 5 GB file makes the program run out of memory. A suitable review comment:'), o: ['Could we call read() twice to be safe?', 'Could we copy the list before processing it?', 'Could we load all the files at the start?', 'Could we read the file line by line instead?'], a: 3, why: B('القراءة سطر بسطر بتستهلك ذاكرة أقل بكتير.', 'Reading line by line uses far less memory.') },
    { q: B('خيطين بيعدّلوا نفس المتغير والنتيجة بتختلف كل مرة. دي:', 'Two threads change the same variable and the result differs each run. This is a:'), o: ['race condition', 'syntax error', 'off-by-one error', 'compile error'], a: 0, why: B('race condition: النتيجة معتمدة على مين يسبق.', 'In a race condition the result depends on which thread gets there first.') },
    { q: B('`user` قيمته None وانت بتنادي `user.name`. في Python هيحصل:', '`user` is None and you read `user.name`. In Python you get:'), o: ['SyntaxError at compile time', 'AttributeError at runtime', 'a stack overflow', 'an empty string'], a: 1, why: B('None مالوش attribute اسمه name، والخطأ بيظهر وقت التشغيل.', 'None has no attribute "name", and the error appears at runtime.') },
    { q: B('`suggestion:` قبل التعليق معناها:', '`suggestion:` before a comment means:'), o: [B('لازم تتنفذ قبل الـ merge', 'you must do it before merging'), B('الكود فيه bug خطير', 'the code has a serious bug'), B('اختياري، إنت تقرر', 'it is optional; you decide'), B('الـ PR مرفوض', 'the PR is rejected')], a: 2, why: B('suggestion = اختياري، عكس blocking.', '"Suggestion" means optional, unlike "blocking".') },
    { q: B('«Happy to change it if you feel strongly.» معناها:', '"Happy to change it if you feel strongly." means:'), o: [B('مش هغيّرها مهما قلت', 'I will not change it whatever you say'), B('أنا زعلان من التعليق', 'I am upset by the comment'), B('غيّرتها خلاص من غير نقاش', 'I have already changed it without talking'), B('مستعد أغيّرها لو شايف إنها مهمة', 'I will change it if it matters to you')], a: 3, why: B('رد بيوضّح رأيك ويسيب الباب مفتوح.', 'It keeps your view but stays open to change.') },
    { q: B('O(log n) معناها إن الوقت:', 'O(log n) means the time is:'), o: ['logarithmic', 'quadratic', 'linear', 'exponential'], a: 0, why: B('O(log n) = logarithmic وبيزيد ببطء جدًا.', 'O(log n) is logarithmic and grows very slowly.') }
  ]
};
