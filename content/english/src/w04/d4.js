const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الأصناف والكائنات: عرّف الشيء بجملة', 'Classes and objects: define a thing in one sentence'),
  goal: B('تشرح class و object و method بكلمات بسيطة، وتعرّف أي شيء بـ that أو who.', 'Explain class, object and method in simple words, and define anything with that or who.'),
  learn: [
    L(B('خمس كلمات بمثال واحد', 'Five words with one example'),
      B('تخيّل تطبيقاً فيه مستخدمون:\n- **class**: القالب الذي يصف كل مستخدم: `User`\n- **object** أو **instance**: مستخدم واحد صُنع منه: Sara\n- **attribute**: معلومة عنه: `name`\n- **method**: شيء يستطيع أن يفعله: `login()`\n- **inherit from**: يأخذ من قالب آخر: `Admin` inherits from `User`', 'Think of an app with users:\n- **class**: the plan for every user: `User`\n- **object** or **instance**: one user made from it: Sara\n- **attribute**: data about the user: `name`\n- **method**: something the user can do: `login()`\n- **inherit from**: to take everything from another class: `Admin` inherits from `User`'),
      'The User class has two attributes: name and email.\nIt has one method: login.\nSara is an instance of the User class.',
      B('class القالب و object الشيء نفسه. "Sara is a class" خطأ.', 'The class is the plan and the object is the thing. "Sara is a class" is wrong.')),
    L(B('that و who: عرّف في جملة واحدة', 'that and who: define in one sentence'),
      B('القالب: الشيء + **that/who** + ما يفعله.\n- للأشياء **that** (أو which): A function **that** checks an email.\n- للأشخاص **who** (أو that): A person **who** writes code.\n\nبهذا تشرح أي كلمة لا تعرف اسمها: It\'s the thing that …', 'The pattern: the thing + **that/who** + what it does.\n- for things **that** (or which): A function **that** checks an email.\n- for people **who** (or that): A person **who** writes code.\n\nWith this you can explain a word that you do not know: It\'s the thing that …'),
      'A method is a function that belongs to a class.\nAn admin is a user who can delete files.',
      B('لا تكرر الفاعل: "a function that it checks" خطأ. الكلمة that هي الفاعل.', 'Do not repeat the subject: "a function that it checks" is wrong. The word that is already the subject.')),
    L(B('can و can\'t: ماذا يستطيع؟', 'can and can\'t: what is possible?'),
      B('**can** + الفعل الأصلي، وشكلها واحد مع الجميع:\n- An admin **can delete** users.\n- A guest **can\'t change** the settings.\n- **Can** a user **have** two emails?\n\nالنطق: can ضعيفة وقصيرة «كَن»، و can\'t قوية وطويلة. النبرة هي التي تفرّق بينهما.', '**can** + the base verb, with the same form for everyone:\n- An admin **can delete** users.\n- A guest **can\'t change** the settings.\n- **Can** a user **have** two emails?\n\nThe sound: can is short and weak, and can\'t is strong. The stress tells you which one it is.'),
      "Editors can write posts, but they can't delete them.",
      B('لا s ولا to بعد can: "She can to edit" و "He cans" خطأ.', 'There is no s and no to with can: "She can to edit" and "He cans" are wrong.')),
    L(B('one of the + جمع', 'one of the + plural'),
      B('- **one of the** + جمع + فعل مفرد: One of the test**s** **is** slow.\n- **each** / **every** + مفرد: Each user **has** an ID.\n- **all** + جمع: All users **have** an ID.\n- **both** للاثنين: Both methods **are** public.', '- **one of the** + plural + a singular verb: One of the test**s** **is** slow.\n- **each** / **every** + singular: Each user **has** an ID.\n- **all** + plural: All users **have** an ID.\n- **both** for two: Both methods **are** public.'),
      'One of the servers is down.\nAll the servers are up.',
      B('"One of the server is down": الواحد من مجموعة، فاسم المجموعة جمع.', '"One of the server is down" is wrong. It is one from a group, so the noun is plural.')),
    L(B('its و it\'s و whose', "its, it's and whose"),
      B('- **its** ملكية لشيء: The class and **its** methods.\n- **it\'s** = it is: **It\'s** a class.\n- **\'s** ملكية لشخص: Sara**\'s** account، والجمع: the user**s\'** accounts.\n- **their** ملكية للجمع: The users and **their** orders.', '- **its** something belongs to a thing: The class and **its** methods.\n- **it\'s** = it is: **It\'s** a class.\n- **\'s** something belongs to a person: Sara**\'s** account. For many: the user**s\'** accounts.\n- **their** for many: The users and **their** orders.'),
      "It's a small class. Its name is User.",
      B('جرّب أن تقول it is مكانها. إذا صح المعنى فهي it\'s، وإلا فهي its.', "Try it is in its place. If the meaning is right, write it's. If not, write its."))
  ],
  practice: [
    P('صل كل كلمة بمعناها: class, object, attribute, method — شيء يفعله، معلومة داخله، القالب، شيء صُنع من القالب.', 'Match each word with its meaning: class, object, attribute, method — something it can do, data inside it, the plan, a thing made from the plan.',
      'class: القالب. object: شيء صُنع من القالب. attribute: معلومة داخله. method: شيء يفعله.', 'class: the plan. object: a thing made from the plan. attribute: data inside it. method: something it can do.'),
    P('عرّف 6 أشياء بـ that أو who: a browser, a developer, a password, a server, a tester, a loop.', 'Define 6 things with that or who: a browser, a developer, a password, a server, a tester, a loop.',
      'مثل: A browser is a program that opens websites. و A tester is a person who looks for bugs.', 'Like: A browser is a program that opens websites. A tester is a person who looks for bugs.'),
    P('صف صنف `Order` في 5 جمل: ماذا يحتوي، وماذا يستطيع. اخترع الصفات والدوال.', 'Describe a class called `Order` in 5 sentences: what it has and what it can do. Invent the attributes and methods.',
      'مثل: The Order class has three attributes: id, total and paid. It has two methods. The pay method changes paid to true. Each order belongs to one user. An order can have many items.', 'Like: The Order class has three attributes: id, total and paid. It has two methods. The pay method changes paid to true. Each order belongs to one user. An order can have many items.'),
    P('صحّح: One of the user is new. / Each users have a role. / She can to edit. / The class and it\'s methods.', "Correct: One of the user is new. / Each users have a role. / She can to edit. / The class and it's methods.",
      'One of the users is new. / Each user has a role. / She can edit. / The class and its methods.', 'One of the users is new. / Each user has a role. / She can edit. / The class and its methods.'),
    P('اكتب صلاحيات 3 أنواع من المستخدمين (guest, editor, admin): جملتان لكل نوع بـ can و can\'t.', "Write what 3 kinds of users can do (guest, editor, admin): two sentences for each, with can and can't.",
      "مثل: A guest can read posts. A guest can't write comments. لا s ولا to بعد can.", "Like: A guest can read posts. A guest can't write comments. No s and no to after can."),
    P('سجّل هذه الأزواج وأعد سماعها: I can open it. / I can\'t open it. هل يُسمع الفرق؟', "Record these two and listen again: I can open it. / I can't open it. Can you hear the difference?",
      'في الأولى النبرة على open، وفي الثانية على can\'t نفسها.', "In the first one the stress is on open. In the second one can't is also strong.")
  ],
  code: [
    { u: B('عرّف أي شيء', 'Define anything'), p: 'A ___ is a ___ that ___.\nA ___ is a person who ___.' },
    { u: B('صف صنفاً', 'Describe a class'), p: 'The ___ class has ___ attributes: ___ and ___.\nIt has a method that ___.\n___ inherits from ___.' },
    { u: B('أفعال تأتي مع هذه الكلمات', 'The verbs that go with these words'), p: 'create an instance\ncall a method\npass an argument\nraise an exception\nrun a test\nmake a request' }
  ],
  words: [
    W('class', 'صنف، قالب للكائنات', 'a plan for making objects', 'The User class has two attributes.'),
    W('object', 'كائن', 'a thing in code with data and actions', 'Each user is an object.'),
    W('instance', 'نسخة من صنف', 'one object made from a class', 'Create an instance of the User class.'),
    W('attribute', 'صفة، معلومة داخل كائن', 'data inside an object', 'Email is an attribute of the user.'),
    W('method', 'دالة داخل صنف', 'a function that belongs to a class', 'The login method checks the password.'),
    W('inherit', 'يرث', 'to take the attributes and methods of another class', 'Admin inherits from User.'),
    W('belong to', 'ينتمي إلى', 'to be part of, or owned by', 'Each order belongs to one user.'),
    W('both', 'كلاهما', 'the two together', 'Both files are empty.')
  ],
  drills: [
    FIX('One of the test is slow.', ['One of the tests is slow.'], [B('واحد من مجموعة: كيف نكتب اسم المجموعة؟', 'It is one from a group. How do you write the name of the group?')], { spot: [SP('are slow', 'الفاعل One، فالفعل مفرد: is.', 'The subject is One, so the verb is singular: is.')] }),
    FIX('It is a function that it checks the password.', ['It is a function that checks the password.', "It's a function that checks the password."], [B('كم فاعلاً للفعل checks؟', 'How many subjects does checks have?')]),
    WRITE('عرّف admin: مستخدم يستطيع أن يحذف الملفات. ابدأ بـ An admin is واستخدم who و can.', 'Define admin: a user with permission to delete files. Start with An admin is, and use who and can.', ['An admin is a user who can delete files.', 'An admin is a user who can delete the files.', 'An admin is a person who can delete files.', 'An admin is someone who can delete files.'],
      [B('القالب: … is a user who can …', 'The pattern: … is a user who can …')], { spot: [SP('can to', 'بعد can الفعل وحده، من دون to.', 'After can comes the verb alone, with no to.'), SP('which', 'للأشخاص نقول who.', 'For people we say who.')] }),
    SAY("A guest can't change the settings."),
    FREE('صف صنفاً اسمه `Product` في 3 جمل على الأقل: صفاته بعد has، ودالة بعد method that، وجملة فيها can أو belongs to.', 'Describe a class called `Product` in 3 or more sentences: its attributes with has, a method with method that, and a sentence with can or belongs to.',
      'The Product class has two attributes: name and price.\nIt has a method that changes the price.\nEach product belongs to one shop.',
      [SENT(3), RU('\\bproduct( class)? has\\b[^.]*\\battributes?\\b', '`The Product class has` ثم `attributes`', '`The Product class has` and then `attributes`'), RU('\\bmethods? (that|which) (?!it\\b|they\\b)\\w+', '`method that` ثم فعل مباشرة، من دون it', '`method that` and then a verb, with no it'), RU("\\b(can|can't|cannot|belongs to)\\b", 'فيها `can` أو `belongs to`', 'It has `can` or `belongs to`'), RU('\\bcan to\\b', 'لا `to` بعد `can`', 'No `to` after `can`', { not: 1 })],
      ['The Product class have two attributes. It has a method that changes the price. A user can buy it.', 'The Product class has two attributes: name and price. It has a method that it changes the price. A user can buy it.', 'The Product class has two attributes. It has a method that changes the price. A user can to buy it.'],
      [B('القالب الثاني في قسم الكود، ثم أضف جملة بـ can.', 'Use the second pattern in the code section, and add a sentence with can.')])
  ],
  read: [
    R('Perfect English Grammar — Relative clauses', 'https://www.perfect-english-grammar.com/relative-clauses.html', 'اقرأ أول قسم: الضمير فاعل الجملة.', 'Read the first part, where the pronoun is the subject.'),
    R('Python Tutorial — Classes', 'https://docs.python.org/3/tutorial/classes.html', 'ابحث في الصفحة عن A First Look at Classes، واقرأ أول فقرتين بعده.', 'Find A First Look at Classes on the page and read the first two paragraphs after it.'),
    R('MDN Glossary — Object', 'https://developer.mozilla.org/en-US/docs/Glossary/Object', 'اقرأ التعريف، وابحث فيه عن that أو which.', 'Read the definition and look for that or which.')
  ],
  challenge: B('العب «خمّن الكلمة»: عرّف 5 كلمات تقنية بـ that من دون أن تذكرها، واطلب من شخص أو مساعد ذكاء اصطناعي أن يخمنها.', 'Play "guess the word": define 5 technical words with that, without saying them, and ask a person or an AI assistant to guess.'),
  quiz: [
    Q(B('Sara is an instance of the User class. هذا يعني:', 'Sara is an instance of the User class. This means:'), [B('هي مستخدم واحد صُنع من القالب', 'she is one user made from the plan'), B('هي القالب الذي يصف المستخدمين', 'she is the plan for all of the users'), B('هي دالة داخل القالب', 'she is a function inside the plan'), B('هي معلومة عن المستخدم', 'she is data about the user')], B('instance كائن واحد مصنوع من class، و class هو القالب.', 'An instance is one object made from a class, and the class is the plan.')),
    Q(B('اختر التعريف الصحيح لغوياً:', 'Choose the definition with correct grammar:'), ['A parser is a program that reads text.', 'A parser is a program that it reads text.', 'A parser is a program who reads text.', 'A parser is a program reads the text.'], B('للأشياء that، وهي الفاعل نفسها فلا نضيف it.', 'We use that for things, and it is the subject, so we do not add it.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['A user can have two emails.', 'A user can has two emails.', 'A user cans have two emails.', 'A user can to have two emails.'], B('كلمة can ثابتة مع الجميع، وبعدها الفعل الأصلي have.', 'can never changes, and the base verb have comes after it.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['One of the files is missing.', 'One of the file is missing.', 'One of the files are missing.', 'One of file is missing.'], B('اسم المجموعة جمع (files)، والفاعل One مفرد (is).', 'The group is plural (files), and the subject One is singular (is).')),
    Q(B('The page is slow because of ___ size.', 'The page is slow because of ___ size.'), ['its', "it's", 'it', 'their'], B('حجم الصفحة ملكية: its. ولو وضعت it is لما صح المعنى.', 'The size belongs to the page: its. With it is, the sentence has no meaning.')),
    Q(B('Admin inherits from User. ماذا يعني ذلك؟', 'Admin inherits from User. What does this mean?'), [B('في Admin كل ما في User', 'Admin has everything that User has'), B('في User كل ما في Admin', 'User has everything that Admin has'), B('Admin مستخدم واحد فقط', 'Admin is only one single user'), B('Admin حذف الصنف User', 'Admin removed the class User')], B('من يرث يأخذ الصفات والدوال، ويمكن أن يضيف إليها.', 'The class that inherits takes the attributes and methods, and it can add more.')),
    T(B('أكمل بكلمة واحدة: A tester is a person ___ looks for bugs.', 'Complete with one word: A tester is a person ___ looks for bugs.'), ['who', 'that'], B('للأشخاص who، ويصح that أيضاً. أما which فللأشياء فقط.', 'For people we use who, and that is also correct. which is only for things.')),
    T(B('أكمل بكلمة واحدة: All the users ___ a role. استخدم have أو has.', 'Complete with one word: All the users ___ a role. Use have or has.'), ['have'], B('all بعدها جمع فنقول have، أما each فبعدها has.', 'all goes with a plural, so we say have. With each we say has.')),
    O(B('رتّب التعريف:', 'Put the definition in order:'), ['A method', 'is a function', 'that', 'belongs to', 'a class.'], B('اسم الشيء أولاً، ثم نوعه، ثم that، ثم ما يميزه عن غيره.', 'The thing, its kind, that, and what makes it special.'))
  ]
};
