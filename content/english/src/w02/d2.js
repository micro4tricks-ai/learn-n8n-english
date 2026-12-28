const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('to be و there is وتوافق الفعل', 'to be, there is and agreement'),
  goal: B('تقول إن شيئاً موجود أو غير موجود، وتجعل الفعل يوافق الفاعل الحقيقي.', 'Say that something exists or does not, and make the verb agree with the real subject.'),
  learn: [
    L(B('am و is و are وصيغها المختصرة', 'am, is, are and their short forms'),
      B('- I **am** → I\'m\n- he / she / it **is** → he\'s, she\'s, it\'s\n- you / we / they **are** → you\'re, we\'re, they\'re\n\nالمختصرة للكلام والرسائل، والكاملة للوثائق الرسمية.', '- I **am** → I\'m\n- he / she / it **is** → he\'s, she\'s, it\'s\n- you / we / they **are** → you\'re, we\'re, they\'re\n\nUse the short forms in speech and chat, and the long forms in formal documents.'),
      "I'm ready.\nIt's a small bug.\nThey're in a meeting.",
      B('it\'s = it is، أما its من دون فاصلة علوية فتعني «الخاص به»: The app and its files.', 'it\'s = it is. But its, without the apostrophe, shows that something belongs to it: The app and its files.')),
    L(B('هناك شيء: there is و there are', 'Something exists: there is and there are'),
      B('لتقول إن شيئاً موجود:\n- **There is** + شيء واحد: There is a problem.\n- **There are** + أكثر من شيء: There are two files.\n- النفي: There is**n\'t** a … / There are**n\'t** any …\n- السؤال: **Is there** a …? / **Are there** any …?', 'To say that something exists:\n- **There is** + one thing: There is a problem.\n- **There are** + more than one: There are two files.\n- the negative: There is**n\'t** a … / There are**n\'t** any …\n- the question: **Is there** a …? / **Are there** any …?'),
      "There is an error on line 5.\nThere aren't any users online.\nIs there a backup?",
      B('لا تقل "It has a problem in the server" ولا "Exists a problem". قل: There is a problem with the server.', 'Do not say "Exists a problem" or "Have a problem here". Say: There is a problem here.')),
    L(B('الجمع: s و es و ies، وكلمات تُحفظ', 'Plurals: s, es, ies, and some to learn'),
      B('- أكثر الأسماء: files, users\n- بعد s و x و ch و sh: class**es**, box**es**, branch**es**\n- ساكن ثم y: query → quer**ies**. لكن key → keys\n- تُحفظ: person → **people**، child → **children**', '- most nouns: files, users\n- after s, x, ch and sh: class**es**, box**es**, branch**es**\n- a consonant and y: query → quer**ies**. But key → keys\n- learn these: person → **people**, child → **children**'),
      'one query, two queries\none person, five people',
      B('people جمع من دون s: Five people **are** online. ولا نقول peoples بهذا المعنى.', 'people is plural without an s: Five people **are** online. Do not write peoples here.')),
    L(B('الفعل يتبع الفاعل الحقيقي', 'The verb follows the real subject'),
      B('قد يأتي بين الفاعل والفعل اسم آخر يخدعك:\n\nThe **list** of users **is** empty.\n\nما الفارغ؟ القائمة لا المستخدمون. القائمة واحدة، فالفعل is. احذف ما بعد of ثم اختر.', 'Another noun can come between the subject and the verb:\n\nThe **list** of users **is** empty.\n\nWhat is empty? The list, not the users. There is one list, so we use is. Hide the part after of, then choose.'),
      'The list of files is long.\nThe names of the file are wrong.',
      B('everyone و everything و nobody مفردة: Everyone **is** here.', 'everyone, everything and nobody are singular: Everyone **is** here.')),
    L(B('الصيغ الخفيفة: لماذا لا تفهم الكلام السريع؟', 'Weak forms: why fast speech is hard'),
      B('في الكلام الطبيعي تضعف الكلمات الصغيرة:\n- **to** تُسمع «تَ» قصيرة\n- **and** تُسمع «ن»\n- **there are** تُسمع كأنها كلمة واحدة: «ذَرَ»\n\nتعلّم أن **تسمعها**، ولا يلزمك أن تقولها هكذا. استخدم زر «استمع ببطء» ثم السرعة العادية.', 'In natural speech the small words become weak:\n- **to** sounds like a short "tuh"\n- **and** is often only "n"\n- **there are** sounds like one word: "therer"\n\nLearn to **hear** them. You do not have to say them like that. Listen slowly first, then at normal speed.'),
      'There are two files and a folder.',
      B('إذا بحثت بأذنك عن and كاملة فلن تجدها. ابحث عن الكلمتين القويتين حولها.', 'If you wait to hear a full and, you will miss it. Listen for the two strong words around it.'))
  ],
  practice: [
    P('صف سطح المكتب في حاسوبك بـ 8 جمل: There is و There are.', 'Describe the desktop of your computer in 8 sentences with There is and There are.',
      'مثل: There are three folders. و There is an old photo. راجع: بعد are جمع دائماً.', 'Like: There are three folders. There is an old photo. Check: after are there is always a plural.'),
    P('اكتب الجمع: box, key, query, class, person, branch, reply, child.', 'Write the plural: box, key, query, class, person, branch, reply, child.',
      'boxes, keys, queries, classes, people, branches, replies, children', 'boxes, keys, queries, classes, people, branches, replies, children'),
    P('اختر is أو are: The list of errors ___ long. / Everyone ___ ready. / The files in this folder ___ old. / People ___ busy.', 'Choose is or are: The list of errors ___ long. / Everyone ___ ready. / The files in this folder ___ old. / People ___ busy.',
      'is, is, are, are', 'is, is, are, are'),
    P('اكتب 4 أسئلة بـ Is there a …? و Are there any …? عن تطبيق تستخدمه، ثم ابحث عن الجواب فيه.', 'Write 4 questions with Is there a …? and Are there any …? about an app you use, then find the answers in it.',
      'أجوبة قصيرة: Yes, there is. / No, there aren\'t.', "Short answers: Yes, there is. / No, there aren't."),
    P('اختر it\'s أو its: ___ ready. / The app saves ___ data here. / ___ not my file. / The folder and ___ files.', "Choose it's or its: ___ ready. / The app saves ___ data here. / ___ not my file. / The folder and ___ files.",
      "It's, its, It's, its. القاعدة: إذا أمكن أن تقول it is فاكتب الفاصلة العلوية.", "It's, its, It's, its. The rule: if you can say it is, write the apostrophe."),
    P('استمع إلى جملة الإملاء في التمرين الرابع بالسرعة العادية 5 مرات، وركّز على and وحدها.', 'Listen to the dictation in drill 4 five times at normal speed. Listen only for the word and.',
      'تسمعها قصيرة وسريعة، وقد تختلف قليلاً بحسب الصوت في متصفحك.', 'It is short and quick. It can be a little different with the voice in your browser.')
  ],
  code: [
    { u: B('شيء موجود', 'Something exists'), p: 'There is a ___ in the ___.\nThere are ___ ___s in the ___.' },
    { u: B('سؤال عن وجود شيء', 'Ask if something exists'), p: 'Is there a ___?\nAre there any ___s?' }
  ],
  words: [
    W('singular', 'مفرد', 'one person or thing', 'File is singular.'),
    W('plural', 'جمع', 'more than one person or thing', 'Files is the plural of file.'),
    W('agreement', 'توافق الفعل مع الفاعل', 'when the verb fits the subject', 'She works shows the right agreement.'),
    W('apostrophe', "الفاصلة العلوية '", "the mark ' in a word like it's", "There is an apostrophe in don't."),
    W('exist', 'يوجد', 'to be real or to be there', 'This page does not exist.'),
    W('backup', 'نسخة احتياطية', 'a second copy of your files that you keep safe', 'Is there a backup of this file?'),
    W('weak form', 'نطق خفيف لكلمة صغيرة', 'the light, quick way to say a small word', 'In fast speech, and has a weak form.'),
    W('linking sound', 'وصل آخر كلمة بأول الكلمة التالية', 'a sound that joins two words in speech', 'There is a linking sound in turn it on.')
  ],
  drills: [
    FIX('There is two files in the folder.', ['There are two files in the folder.'], [B('كم ملفاً؟', 'How many files are there?'), B('أكثر من واحد: There are.', 'More than one: There are.')]),
    FIX('The list of users are empty.', ['The list of users is empty.'], [B('ما الشيء الفارغ؟', 'What is empty?'), B('احذف of users وأعد قراءة الجملة.', 'Hide of users and read the sentence again.')],
      { spot: [SP('lists', 'اترك list مفرداً وغيّر الفعل فقط.', 'Keep list singular and change only the verb.')] }),
    WRITE('اسأل: هل توجد نسخة احتياطية؟ استخدم a backup.', 'Ask if a backup exists. Start with Is, and use the words a backup.', ['Is there a backup?'], [B('في السؤال تنتقل is إلى الأول.', 'In the question, is moves to the front.')],
      { spot: [SP('^there', 'ضع is قبل there.', 'Put is before there.'), SP('^[^?]*$', 'السؤال ينتهي بعلامة ?', 'A question ends with a ?')] }),
    SAY('There are three folders and a long list.'),
    FREE('صف مجلداً في 4 جمل على الأقل: ما فيه، وما ليس فيه. استخدم There is و There are، وجملة منفية بـ isn\'t أو aren\'t.', "Describe a folder in 4 or more sentences: what is in it and what is not. Use There is, There are, and one negative with isn't or aren't.",
      "There is a report in the folder.\nThere are five photos.\nThere aren't any videos.\nThe photos are old.",
      [RU('\\bthere is (a|an|one)\\b', 'فيها `There is a` أو `There is an`', 'It has `There is a` or `There is an`'), RU('\\bthere are (?!a\\b|an\\b)\\w+', 'فيها `There are` وبعدها عدد أو جمع', 'It has `There are` and then a number or a plural'), RU("(isn't|aren't|is not|are not)\\b", 'فيها جملة منفية', 'It has a negative sentence'), SENT(4), RU('there is (two|three|four|five|six|many|some \\w+s)\\b', 'لا `There is` قبل جمع', 'No `There is` before a plural', { not: 1 })],
      ['There is a report. There are photos.', "There is two files. There are photos. There isn't a video. The photos are old.", "There is a report. There are photos. The photos are old. The report is new."],
      [B('ابدأ بشيء واحد، ثم بأشياء كثيرة، ثم بما ليس موجوداً.', 'Start with one thing, then many things, then something that is not there.')])
  ],
  read: [
    R('Perfect English Grammar — There is and there are', 'https://www.perfect-english-grammar.com/there-is-there-are.html', 'اقرأ الشرح وحل أول تمرين.', 'Read the explanation and do the first exercise.'),
    R('Cambridge Grammar — There is, there\'s and there are', 'https://dictionary.cambridge.org/grammar/british-grammar/there-is-there-s-and-there-are', 'اقرأ الأمثلة ولاحظ ما يأتي بعد are.', 'Read the examples and look at what comes after are.'),
    R("Cambridge Grammar — It's or its?", 'https://dictionary.cambridge.org/grammar/british-grammar/it-s-or-its', 'صفحة قصيرة: اقرأها كلها.', 'It is a short page: read all of it.')
  ],
  challenge: B('صف غرفتك أو مكتبك لصديق في دقيقة واحدة بـ There is و There are فقط، وسجّل صوتك.', 'Describe your room or office to a friend for one minute with There is and There are. Record yourself.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['There are five people online.', 'There is five people online.', 'There are five peoples online.', 'There are five person online.'],
      B('people جمع person ولا تأخذ s، والجمع يأخذ There are.', 'people is the plural of person and takes no s. A plural takes There are.')),
    Q(B('The names of the file ___ wrong.', 'The names of the file ___ wrong.'), ['are', 'is', 'am', 'has'],
      B('الخاطئ هو الأسماء لا الملف، والأسماء جمع، فنختار are.', 'What is wrong? The names, not the file. Names is plural, so we choose are.')),
    Q(B('ما جمع query؟', 'What is the plural of query?'), ['queries', 'querys', 'queryes', 'query'],
      B('قبل y حرف ساكن (r)، فتتحول y إلى ies. أما key فقبل y فيها حرف متحرك فتصير keys.', 'There is a consonant (r) before y, so y becomes ies. In key there is a vowel before y, so it is keys.')),
    Q(B('كيف تقول إنه لا توجد أخطاء؟', 'How do you say that no errors exist?'), ["There aren't any errors.", "There isn't any errors.", 'There not are errors.', 'Not exist errors.'],
      B('errors جمع، والنفي مع الجمع: There aren\'t any.', "errors is plural, and the plural negative is There aren't any.")),
    Q(B('أيّ جملة كُتبت فيها its صحيحة؟', 'In which sentence is its correct?'), ['The app and its settings', 'Its a small problem.', 'I think its ready.', 'Its not my laptop.'],
      B('الإعدادات تخص التطبيق، فنكتب its. في الجمل الأخرى المعنى it is فنكتب it\'s.', "The settings belong to the app: its. In the other sentences the meaning is it is, so we write it's.")),
    Q(B('سألك زميل: Is there a meeting today? ولا يوجد اجتماع. تجيب:', 'A colleague asks: Is there a meeting today? There is no meeting. You answer:'), ["No, there isn't.", "No, it isn't.", "No, there aren't.", "No, there doesn't."],
      B('السؤال بـ Is there فالجواب القصير بالكلمتين نفسيهما: there isn\'t.', "The question has Is there, so the short answer uses the same words: there isn't.")),
    T(B('أكمل بكلمة واحدة: Everyone ___ ready.', 'Complete with one word: Everyone ___ ready.'), ['is'],
      B('everyone معناها كل الناس، لكنها تُعامل في الإنجليزية معاملة المفرد.', 'everyone means all the people, but in English it takes a singular verb.')),
    T(B('اكتب جمع child بكلمة واحدة.', 'Write the plural of child in one word.'), ['children'],
      B('children جمع يُحفظ ولا يأخذ s، مثل people.', 'children is a plural to learn by heart. It takes no s, like people.')),
    O(B('رتّب السؤال:', 'Put the question in order:'), ['Are', 'there', 'any', 'new messages', 'in the inbox?'],
      B('في السؤال يأتي Are قبل there، ثم any والجمع، ثم المكان.', 'In a question Are comes before there. Then come any, the plural and the place.'))
  ]
};
