const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('القوائم والقواميس: ماذا فيها؟', 'Lists and dictionaries: what is inside?'),
  goal: B('تصف قائمة أو رد JSON بالإنجليزية: ماذا فيه، وكم عنصراً، وأين.', 'Describe a list or a JSON response in English: what is in it, how many items, and where.'),
  learn: [
    L(B('there is و there are', 'there is, there are'),
      B('لتقول إن شيئاً موجود:\n- مفرد: **There is** an error in line 5.\n- جمع: **There are** three files in the folder.\n- نفي: **There isn\'t** a key. / **There aren\'t** any users.\n- سؤال: **Is there** a limit? / **Are there** any empty rows?', 'To say that something exists:\n- one: **There is** an error in line 5.\n- many: **There are** three files in the folder.\n- negative: **There isn\'t** a key. / **There aren\'t** any users.\n- question: **Is there** a limit? / **Are there** any empty rows?'),
      'There are five users in the list.\nThere is a space in the name.',
      B('لا تترجم «يوجد» بـ have أو it: "In the list have five users" خطأ.', 'Do not use have or it for this: "In the list have five users" is wrong.')),
    L(B('كم؟ much و many', 'How many? How much?'),
      B('- لما يُعدّ: **how many** files، **a few** files، **many** users\n- لما لا يُعدّ: **how much** data، **a little** time، **much** memory\n- ومع الاثنين: **a lot of**، **some**، **any** (في النفي والسؤال)\n\nكلمات لا تُجمع: **data, information, code, software, memory, time**', '- things you can count: **how many** files, **a few** files, **many** users\n- things you cannot count: **how much** data, **a little** time, **much** memory\n- with both: **a lot of**, **some**, **any** (in negatives and questions)\n\nWords with no plural: **information, code, software, memory, time**. In technical writing, **data** also works like them.'),
      'How many rows are there?\nHow much memory does it use?',
      B('لا تقل codes ولا informations ولا softwares. قل: two pieces of information.', 'Do not say codes, informations or softwares. Say: two pieces of information.')),
    L(B('حروف الجر مع القوائم', 'Small words with lists'),
      B('- add an item **to** the list\n- remove it **from** the list\n- the item **at** index 0\n- the value **of** the key "name"\n- a list **of** strings\n- an error **in** the list', '- add an item **to** the list\n- remove it **from** the list\n- the item **at** index 0\n- the value **of** the key "name"\n- a list **of** strings\n- an error **in** the list'),
      'users[0]    the first user (at index zero)\nusers[-1]   the last user\nlen(users)  the number of users',
      B('العد في الكود يبدأ من صفر: العنصر الثالث the third item موجود at index 2.', 'Counting in code starts at zero: the third item is at index 2.')),
    L(B('key و value', 'Keys and values'),
      B('القاموس (**dictionary**) أزواج: لكل مفتاح (**key**) قيمة (**value**).\n\nنقول: The key **"port"** has the value 8080. / **The value of** "port" is 8080.\n\nوإذا كان قاموس داخل قاموس: **nested**. `user["address"]["city"]` تُقرأ: the city in the address of the user.', 'A **dictionary** is a set of pairs: every **key** has a **value**.\n\nWe say: The key **"port"** has the value 8080. / **The value of** "port" is 8080.\n\nA dictionary inside a dictionary is **nested**. `user["address"]["city"]` is read: the city in the address of the user.'),
      '{ "name": "Sara", "age": 30 }\nThere are two keys: name and age.\nThe value of "name" is a string.',
      B('في بايثون اسمه dictionary، وفي JSON وجافاسكربت اسمه object. الوصف نفسه.', 'Python calls it a dictionary. JSON and JavaScript call it an object. You describe it in the same way.')),
    L(B('صف رداً كاملاً', 'Describe a whole response'),
      B('من الخارج إلى الداخل:\n1. The response **contains** a list of ___.\n2. **There are** ___ items in the list.\n3. **Each** item **has** ___ keys: ___, ___ and ___.\n4. The value of ___ is a ___.\n\n**each** و **every** بعدهما مفرد: each item **has**.', 'Go from the outside to the inside:\n1. The response **contains** a list of ___.\n2. **There are** ___ items in the list.\n3. **Each** item **has** ___ keys: ___, ___ and ___.\n4. The value of ___ is a ___.\n\n**each** and **every** take a singular: each item **has**.'),
      'The response contains a list of orders.\nThere are two orders in the list.\nEach order has three keys: id, total and paid.',
      B('"Each items have" فيها خطآن: مفرد بعد each، ومعه has.', '"Each items have" has two mistakes: use a singular after each, and has with it.'))
  ],
  practice: [
    P('صف مكتبك أو غرفتك بـ 6 جمل: 3 بـ There is و3 بـ There are.', 'Describe your desk or room in 6 sentences: 3 with There is and 3 with There are.',
      'مثل: There is a lamp on the desk. و There are two chairs in the room. بعد are اسم فيه s.', 'Like: There is a lamp on the desk. There are two chairs in the room. The word after are has an s.'),
    P('much أم many؟ ___ data / ___ files / ___ time / ___ errors / ___ memory / ___ requests', 'much or many? ___ data / ___ files / ___ time / ___ errors / ___ memory / ___ requests',
      'much data / many files / much time / many errors / much memory / many requests', 'much data / many files / much time / many errors / much memory / many requests'),
    P('أكمل: add it ___ the list / remove it ___ the list / the item ___ index 3 / a list ___ numbers / the value ___ the key', 'Complete: add it ___ the list / remove it ___ the list / the item ___ index 3 / a list ___ numbers / the value ___ the key',
      'to / from / at / of / of', 'to / from / at / of / of'),
    P('صف هذا الرد في 4 جمل: `{ "users": [ { "name": "Ali", "active": true }, { "name": "Mona", "active": false } ] }`', 'Describe this response in 4 sentences: `{ "users": [ { "name": "Ali", "active": true }, { "name": "Mona", "active": false } ] }`',
      'The response contains a list of users. There are two users in the list. Each user has two keys: name and active. The value of active is a boolean.', 'The response contains a list of users. There are two users in the list. Each user has two keys: name and active. The value of active is a boolean.'),
    P('صحّح: There is three errors. / Each users has an ID. / How much files do you need? / I have a lot of informations.', 'Correct: There is three errors. / Each users has an ID. / How much files do you need? / I have a lot of informations.',
      'There are three errors. / Each user has an ID. / How many files do you need? / I have a lot of information.', 'There are three errors. / Each user has an ID. / How many files do you need? / I have a lot of information.'),
    P('اقرأ بصوت عالٍ: `items[0]` / `items[-1]` / `len(items)` / `config["port"]` / `user["address"]["city"]`', 'Read aloud: `items[0]` / `items[-1]` / `len(items)` / `config["port"]` / `user["address"]["city"]`',
      'the first item / the last item / the number of items / the value of "port" in config / the city in the address of the user', 'the first item / the last item / the number of items / the value of "port" in config / the city in the address of the user')
  ],
  code: [
    { u: B('صف رداً أو ملف بيانات', 'Describe a response or a data file'), p: 'The response contains a list of ___.\nThere are ___ items in the list.\nEach item has ___ keys: ___ and ___.\nThe value of "___" is a ___.' },
    { u: B('اسأل عن البيانات', 'Ask about data'), p: 'How many ___ are there?\nIs there a ___ in the ___?' }
  ],
  words: [
    W('list', 'قائمة مرتبة من القيم', 'values in order, one after another', 'Add the name to the list.'),
    W('dictionary', 'قاموس: مفاتيح وقيم', 'a collection of keys and their values', 'The dictionary has three keys.'),
    W('array', 'مصفوفة', 'the name for a list in many programming languages', 'The array contains ten numbers.'),
    W('index', 'رقم موضع العنصر', 'the number of the place of an item', 'The first item is at index 0.'),
    W('key-value pair', 'مفتاح وقيمته', 'a key together with its value', 'Each line is a key-value pair.'),
    W('empty', 'فارغ', 'with nothing inside', 'The list is empty.'),
    W('remove', 'يزيل، يحذف من', 'to take something away', 'Remove the last item from the list.'),
    W('nested', 'متداخل، واحد داخل آخر', 'one inside another', 'This is a nested list.')
  ],
  drills: [
    FIX('There is three files in the folder.', ['There are three files in the folder.'], [B('files مفرد أم جمع؟', 'Is files singular or plural?')]),
    FIX('Each items has a price.', ['Each item has a price.'], [B('ماذا يأتي بعد each: مفرد أم جمع؟', 'What comes after each: one or many?')], { spot: [SP('items have', 'أبقِ Each، واجعل الاسم بعدها مفرداً.', 'Keep Each, and make the noun after it singular.')] }),
    WRITE('اسأل عن عدد المستخدمين الموجودين. ابدأ بـ How واستخدم users و there.', 'Ask for the number of users that exist. Start with How, and use users and there.', ['How many users are there?', 'How many users are there in the list?'],
      [B('المستخدمون يُعدّون، فهل نقول much أم many؟', 'You can count users. Is it much or many?')], { spot: [SP('how much', 'much لما لا يُعدّ. users تُعدّ.', 'much is for things you cannot count. You can count users.'), SP('users there are', 'في السؤال تأتي are قبل there.', 'In a question, are comes before there.')] }),
    SAY('Remove the last item from the list.'),
    FREE('صف هذا الرد في 3 جمل على الأقل: `{"orders": [{"id": 1, "total": 50}, {"id": 2, "total": 75}]}`. استخدم contains، و There are، و Each order has.', 'Describe this response in 3 or more sentences: `{"orders": [{"id": 1, "total": 50}, {"id": 2, "total": 75}]}`. Use contains, There are and Each order has.',
      'The response contains a list of orders.\nThere are two orders in the list.\nEach order has two keys: id and total.',
      [SENT(3), RU('\\bcontains\\b', 'فيها `contains`', 'It has `contains`'), RU('\\bthere are (two|2) (orders|items|objects|elements|entries)\\b', '`There are` ثم العدد الصحيح', '`There are` and the correct number'), RU('\\beach (order|item|object|one) has\\b', '`Each order has` بمفرد و has', '`Each order has`, with a singular and has'), RU('\\bid\\b[\\s\\S]*\\btotal\\b', 'ذكرت المفتاحين `id` و `total`', 'It names the keys `id` and `total`')],
      ['The response contains a list of orders. There is two orders. Each order has id and total.', 'The response contains orders. There are two orders in the list. Each orders have an id and a total.', 'The response contains a list. There are three orders. Each order has an id and a total.'],
      [B('القالب الأول في قسم الكود، ثم عُدّ الطلبات.', 'Use the first pattern in the code section, and count the orders.')])
  ],
  read: [
    R('Cambridge Grammar — There is, there are', 'https://dictionary.cambridge.org/grammar/british-grammar/there-is-there-s-and-there-are', 'اقرأ الأمثلة المثبتة ثم المنفية.', 'Read the positive examples and then the negative ones.'),
    R('Cambridge Grammar — Much, many, a lot of', 'https://dictionary.cambridge.org/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers', 'اقرأ أول قسم فقط.', 'Read only the first section.'),
    R('Python Tutorial — Data structures', 'https://docs.python.org/3/tutorial/datastructures.html', 'اقرأ وصف append و remove و pop، ولاحظ الأفعال وحروف الجر.', 'Read what append, remove and pop do, and notice the verbs and the small words after them.')
  ],
  challenge: B('خذ رد JSON حقيقياً من تمرين في مسار n8n، وصفه في 6 جمل من الخارج إلى الداخل. لا تنشر بيانات خاصة.', 'Take a real JSON response from an exercise in the n8n track and describe it in 6 sentences, from the outside to the inside. Do not share private data.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['There are two errors in the log.', 'There is two errors in the log.', 'It has two errors exist in the log.', 'In the log have two errors.'], B('errors جمع، فنقول There are. ولا نستخدم have لمعنى «يوجد».', 'errors is plural, so we say There are. We do not use have to say that something exists.')),
    Q(B('`names[2]` هو:', '`names[2]` is:'), ['the third name', 'the second name', 'the first two names', 'the name before the last'], B('العد يبدأ من صفر: 0 الأول، و1 الثاني، و2 الثالث.', 'Counting starts at zero: 0 is the first, 1 the second and 2 the third.')),
    Q(B('اختر السؤال الصحيح:', 'Choose the correct question:'), ['How much memory does it use?', 'How many memory does it use?', 'How much memories do it use?', 'How many memory it uses?'], B('memory هنا لا تُعدّ، فنقول how much، ثم ترتيب السؤال بـ does.', 'memory cannot be counted here, so we say how much, and then does for the question.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Remove the user from the list.', 'Remove the user of the list.', 'Remove the user to the list.', 'Remove the user at the list.'], B('add … to للإضافة، و remove … from للإزالة.', 'We add something to a list, and we remove something from a list.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Every row has a date.', 'Every rows have a date.', 'Every row have a date.', 'Every rows has a date.'], B('كلمة every مثل each: بعدها اسم مفرد وفعل للمفرد.', 'every works like each: a singular noun and a verb for one thing.')),
    Q(B('في `{"port": 8080}`، ما الذي نسميه key؟', 'In `{"port": 8080}`, which part is the key?'), ['"port"', '8080', '{ }', ':'], B('المفتاح هو الاسم قبل النقطتين، والقيمة value بعدهما.', 'The key is the name before the colon, and the value comes after it.')),
    T(B('أكمل بكلمة واحدة: Add the new name ___ the list.', 'Complete with one word: Add the new name ___ the list.'), ['to'], B('الفعل add يأتي معه to: تضيف شيئاً إلى القائمة.', 'The verb add goes with to: you add something to a list.')),
    T(B('أكمل بكلمة واحدة: ___ there any empty rows?', 'Complete with one word: ___ there any empty rows?'), ['are'], B('rows جمع، والسؤال يقدّم are على there: Are there …?', 'rows is plural, and a question puts are before there: Are there …?')),
    O(B('رتّب وصف الرد من الخارج إلى الداخل:', 'Order this description from the outside to the inside:'), ['The response contains a list of users.', 'There are ten users in the list.', 'Each user has a name and an email.', 'The value of "email" is a string.'], B('الرد كله، ثم العدد، ثم العنصر الواحد، ثم قيمة داخله.', 'The whole response, the number of items, one item, and then a value inside it.'))
  ]
};
