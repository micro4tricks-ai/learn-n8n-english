const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('ملفات البيانات: صفها قبل أن ترسلها', 'Data files: describe them before you send them'),
  goal: B('تصف ملف CSV أو JSON برسالة قصيرة، فيفتحه غيرك من دون أن يسألك عن شيء.', 'Describe a CSV or JSON file in a short message, so that another person opens it without any questions.'),
  learn: [
    L(B('صف ملف CSV', 'Describe a CSV file'),
      B('**CSV** ملف نصي، كل سطر فيه صف، وبين القيم فاصلة:\n- **header row**: الصف الأول، وفيه أسماء الأعمدة\n- **row**: صف، و **column**: عمود\n- **delimiter**: العلامة بين القيم: a comma أو a semicolon أو a tab\n- **encoding**: طريقة حفظ الحروف: UTF-8 يحفظ العربية سليمة\n\n**Each row is one** customer: أهم جملة في الوصف.', '**CSV** is a text file. Every line is a row, with a comma between the values:\n- **header row**: the first row, with the names of the columns\n- a **row** goes from left to right, and a **column** goes from top to bottom\n- **delimiter**: the character between the values: a comma, a semicolon or a tab\n- **encoding**: how the letters are saved: UTF-8 keeps Arabic letters correct\n\n**Each row is one** customer: this is the most important sentence.'),
      'name;email;city\nAli;ali@example.com;Riyadh\n\nThe file has three columns and a header row.\nThe delimiter is a semicolon.',
      B('إذا ظهرت العربية رموزاً غريبة في Excel فالسبب غالباً الـ encoding، وليس الملف نفسه.', 'If Arabic letters look strange in Excel, the reason is usually the encoding, not the file.')),
    L(B('صف حقلاً', 'Describe a field'),
      B('- The `id` column **contains** the order number.\n- `date` **is in** the format YYYY-MM-DD.\n- `total` **is in** Saudi riyals.\n- `phone` **can be empty**. / An empty cell **means** "unknown".\n- `email` **must be unique**: لا يتكرر\n- `status` **is one of**: new, paid, cancelled.', '- The `id` column **contains** the order number.\n- `date` **is in** the format YYYY-MM-DD.\n- `total` **is in** Saudi riyals.\n- `phone` **can be empty**. / An empty cell **means** "unknown".\n- `email` **must be unique**: no two are the same\n- `status` **is one of**: new, paid, cancelled.'),
      'Dates are in the format YYYY-MM-DD.\nAll prices are in dollars, without tax.',
      B('العملة والضريبة والمنطقة الزمنية ثلاثة أشياء ينساها الجميع، وكلها تغيّر معنى الأرقام.', 'Everyone forgets three things: the currency, the tax and the time zone. All of them change what the numbers mean.')),
    L(B('CSV أم JSON؟', 'CSV or JSON?'),
      B('- **CSV**: جدول بسيط، يفتحه Excel، وكل صف بالأعمدة نفسها\n- **JSON**: بيانات متداخلة، مثل طلب فيه عدة منتجات\n\nوثلاثة أفعال:\n- **parse**: تقرأ النص وتحوّله إلى بيانات\n- **export … to**: تخرج البيانات إلى ملف\n- **import … from**: تدخل البيانات من ملف', '- **CSV**: a simple table that opens in Excel; every row has the same columns\n- **JSON**: nested data, like one order with many products\n\nThree verbs:\n- **parse**: read text and turn it into data\n- **export … to**: send data out to a file\n- **import … from**: bring data in from a file'),
      'We export the orders to a CSV file every night.\nThe script parses the JSON and saves each order.',
      B('كل قيمة في CSV نص. الرقم 007 يصير 7 إذا فتحته في Excel، فانتبه للأرقام التي تبدأ بصفر.', 'Every value in a CSV is text. In Excel, 007 becomes 7, so be careful with numbers that start with zero.')),
    L(B('أفعال وصفات مع كلمتها الثابتة', 'Verbs and adjectives with their fixed word'),
      B('- depend **on**: It depends **on** the size.\n- consist **of**: The file consists **of** two parts.\n- belong **to**، listen **to**، reply **to**\n- wait **for**، look **for**، ask **for**\n- responsible **for**، good **at**، interested **in**\n\nوأفعال **بلا** حرف: discuss the plan، contact the client، answer the question، enter the room.', '- depend **on**: It depends **on** the size.\n- consist **of**: The file consists **of** two parts.\n- belong **to**, listen **to**, reply **to**\n- wait **for**, look **for**, ask **for**\n- responsible **for**, good **at**, interested **in**\n\nSome verbs have **no** small word: discuss the plan, contact the client, answer the question, enter the room.'),
      'The price depends on the number of users.\nLet\'s discuss the format of the file.',
      B('"depends of" و "discuss about" و "contact with him" ترجمة حرفية وكلها خطأ.', '"depends of", "discuss about" and "contact with him" are translations from other languages, and they are all wrong.')),
    L(B('الحروف الكبيرة وأسماء الأدوات', 'Capital letters and names of tools'),
      B('حرف كبير دائماً:\n- أول الجملة، وكلمة **I**\n- أيام الأسبوع والشهور: **M**onday، **M**arch\n- اللغات والبلاد: **A**rabic، **E**gypt\n- أسماء المنتجات **كما يكتبها أصحابها**: JavaScript، GitHub، PostgreSQL، macOS، npm، n8n\n\nولا حرف كبير للكلمات العادية: server، database، email.', 'Always a capital:\n- the start of a sentence, and the word **I**\n- days and months: **M**onday, **M**arch\n- languages and countries: **A**rabic, **E**gypt\n- names of products **as their owners write them**: JavaScript, GitHub, PostgreSQL, macOS, npm, n8n\n\nNo capital for normal words: server, database, email.'),
      '✗ i use javascript and github on monday.\n✓ I use JavaScript and GitHub on Monday.',
      B('كتابة Javascript أو Github في سيرتك الذاتية يلاحظها من يوظف مبرمجين.', 'People who hire developers notice Javascript or Github in a CV.'))
  ],
  practice: [
    P('صف هذا الملف في 5 جمل: `id,date,total,status` ثم `1,2027-01-05,50.00,paid` ثم `2,2027-01-06,75.50,new`', 'Describe this file in 5 sentences: `id,date,total,status`, then `1,2027-01-05,50.00,paid`, then `2,2027-01-06,75.50,new`',
      'The file has a header row and four columns. The delimiter is a comma. Each row is one order. Dates are in the format YYYY-MM-DD. The status is one of: new, paid.', 'The file has a header row and four columns. The delimiter is a comma. Each row is one order. Dates are in the format YYYY-MM-DD. The status is one of: new, paid.'),
    P('افتح ملف Excel أو CSV عندك، واكتب سطراً عن كل عمود: الاسم، وماذا يحتوي، وهل يمكن أن يكون فارغاً.', 'Open an Excel or CSV file of yours and write one line for every column: its name, what it contains, and if it can be empty.',
      'مثل: city: The city of the customer. It can be empty. لا تنسخ بيانات أشخاص حقيقيين.', 'Like: city: The city of the customer. It can be empty. Do not copy the data of real people.'),
    P('CSV أم JSON؟ واذكر السبب بـ because: قائمة أسعار / طلب فيه منتجات كثيرة / أسماء موظفين لبرنامج Excel / إعدادات برنامج فيها أقسام.', 'CSV or JSON? Give the reason with because: a price list / an order with many products / names of employees for Excel / settings of a program with sections.',
      'CSV / JSON / CSV / JSON. مثل: JSON, because the data is nested.', 'CSV / JSON / CSV / JSON. Like: JSON, because the data is nested.'),
    P('أكمل: It depends ___ the version. / The report consists ___ three parts. / I\'m good ___ SQL. / Who is responsible ___ this file? / We are waiting ___ the data.', "Complete: It depends ___ the version. / The report consists ___ three parts. / I'm good ___ SQL. / Who is responsible ___ this file? / We are waiting ___ the data.",
      'on / of / at / for / for', 'on / of / at / for / for'),
    P('أصلح الحروف الكبيرة: "i work with python and postgresql in cairo. on sunday we use github and N8N."', 'Fix the capital letters: "i work with python and postgresql in cairo. on sunday we use github and N8N."',
      'I work with Python and PostgreSQL in Cairo. On Sunday we use GitHub and n8n.', 'I work with Python and PostgreSQL in Cairo. On Sunday we use GitHub and n8n.'),
    P('اشرح بصوتك لعميل غير تقني الفرق بين CSV و JSON في 40 ثانية، من دون كلمة nested.', 'Explain aloud to a client with no technical knowledge how CSV and JSON are different, in 40 seconds and without the word nested.',
      'مثل: CSV is like a simple table. JSON is better when one thing has many small things inside it.', 'Like: CSV is like a simple table. JSON is better when one thing has many small things inside it.')
  ],
  code: [
    { u: B('رسالة مع ملف بيانات', 'A message with a data file'), p: 'Here is ___.csv.\nIt has ___ columns and a header row.\nEach row is one ___.\nDates are in the format ___, and prices are in ___.\nAn empty ___ means ___.' }
  ],
  words: [
    W('CSV', 'ملف جدول نصي بين قيمه فاصلة', 'a text file with a table and commas between the values', 'Send me the list as a CSV file.'),
    W('header row', 'صف أسماء الأعمدة', 'the first row, with the names of the columns', 'The header row has five names.'),
    W('delimiter', 'العلامة بين القيم', 'the character between two values', 'The delimiter is a semicolon.'),
    W('encoding', 'طريقة حفظ الحروف', 'the way letters are saved in a file', 'The encoding is UTF-8.'),
    W('parse', 'يقرأ نصاً ويحوّله إلى بيانات', 'to read text and turn it into data', 'The script parses the file.'),
    W('unique', 'لا يتكرر', 'with no other one the same', 'Every ID must be unique.'),
    W('depend on', 'يعتمد على', 'to change because of something else', 'The price depends on the size.'),
    W('consist of', 'يتكون من', 'to be made of some parts', 'The file consists of two tables.')
  ],
  drills: [
    FIX('The time depends of the file size.', ['The time depends on the file size.'], [B('depend … أيّ كلمة ثابتة معه؟', 'Which fixed word goes with depend?')]),
    FIX("Let's discuss about the format of the file.", ["Let's discuss the format of the file."], [B('discuss من الأفعال التي لا تحتاج إلى كلمة بعدها.', 'discuss is one of the verbs with no small word after it.')]),
    FIX('i sent the file to github on Monday.', ['I sent the file to GitHub on Monday.'], [B('كلمتان تحتاجان إلى حروف كبيرة، والاسم الثاني فيه حرفان كبيران.', 'Two words need capitals, and one of them has two capitals.')],
      { strict: 1, task: B('صحّح الحروف الكبيرة في هذه الجملة.', 'Correct the capital letters in this sentence.') }),
    SAY('Each row is one order, and the first row is the header.'),
    FREE('سترسل لزميل ملف `orders.csv` (أو ملفاً تخترعه). اكتب وصفه في 4 جمل على الأقل: columns مع header row، و Each row is one، وشكل التاريخ أو العملة بـ in، ومعنى الخلية الفارغة بـ empty.', 'You are sending a colleague the file `orders.csv` (or one that you invent). Describe it in 4 or more sentences: the columns and the header row, Each row is one, the format of the dates or the currency with in, and what an empty cell means.',
      'Here is orders.csv. It has five columns and a header row.\nEach row is one order.\nDates are in the format YYYY-MM-DD, and prices are in dollars.\nAn empty phone means that the customer did not give a number.',
      [SENT(4), RU('\\b\\w+ columns\\b', 'عدد الأعمدة: `… columns`', 'The number of columns: `… columns`'), RU('\\bheader( row)?\\b', 'فيها `header row`', 'It has `header row`'), RU('\\b(each|every) (row|line) is (one|an?) \\w+', '`Each row is one` ثم اسم', '`Each row is one` and a noun'), RU('\\b(are|is) in (the format|\\w+)', 'الشكل أو العملة: `are in …`', 'The format or the currency: `are in …`'), RU('\\bempty\\b[^.]*\\b(means|is|are|can)\\b|\\bcan be empty\\b', 'معنى الفارغ: `An empty … means`', 'The meaning of empty: `An empty … means`')],
      ['Here is the file. It has the orders. The dates are normal. Thank you.', 'Here is orders.csv. It has five columns and a header row. Each rows is one order. Dates are in the format YYYY-MM-DD. An empty phone means no phone.', 'It has five columns and a header row. Each row is one order. Prices are in dollars. Thank you.'],
      [B('القالب في قسم الكود جملة بجملة.', 'Follow the pattern in the code section, sentence by sentence.')])
  ],
  read: [
    R('Python — csv module', 'https://docs.python.org/3/library/csv.html', 'اقرأ المقدمة، وابحث عن delimiter و header.', 'Read the introduction, and look for delimiter and header.'),
    R('Python — json module', 'https://docs.python.org/3/library/json.html', 'جد الفرق بين dumps و loads من الأمثلة الأولى.', 'Use the first examples to find how dumps and loads are different.'),
    R('MDN — Working with JSON', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON', 'اقرأ قسم JSON structure، وصف المثال في 4 جمل.', 'Read the section JSON structure and describe the example in 4 sentences.')
  ],
  challenge: B('أرسل لشخص ملفاً صغيراً ببيانات مخترعة مع وصفك فقط، واطلب منه أن يجيب عن 3 أسئلة من الملف. إذا سألك عن معنى عمود، فأكمل الوصف.', 'Send a person a small file with invented data and only your description, and ask 3 questions about the data. If they ask what a column means, add it to the description.'),
  quiz: [
    Q(B('ما الـ delimiter في السطر `Ali;Riyadh;30`؟', 'What is the delimiter in the line `Ali;Riyadh;30`?'), ['a semicolon', 'a comma', 'a space', 'a full stop'], B('العلامة ; اسمها semicolon، وهي هنا بين كل قيمتين.', 'The character ; is a semicolon, and here it comes between the values.')),
    Q(B('أيّ جملة تقول ما الذي يمثله الصف؟', 'Which sentence says what a row is?'), ['Each row is one payment.', 'The row is in the file.', 'There are rows and columns.', 'The rows are very long.'], B('أول سؤال عند أي ملف: ماذا يعني صف واحد؟ دفعة، أم عميل، أم طلب؟', 'This is the first question about any file: what is one row? A payment, a customer or an order?')),
    Q(B('Every ID must be unique. أيّ قائمة خاطئة؟', 'Every ID must be unique. Which list is wrong?'), ['4, 7, 4, 9', '4, 7, 8, 9', '1, 2, 3, 4', '9, 8, 7, 6'], B('unique تعني من دون تكرار، والرقم 4 ظهر مرتين.', 'unique means no two are the same, and 4 is there two times.')),
    Q(B('طلب واحد فيه خمسة منتجات وعنوان. أيّ شكل أنسب؟', 'One order has five products and an address. Which format is better?'), ['JSON', 'CSV', B('ملف نصي بلا ترتيب', 'a text file with no order'), B('صورة للطلب', 'a photo of the order')], B('البيانات متداخلة: قائمة منتجات داخل الطلب، و JSON مناسب لذلك.', 'The data is nested: a list of products inside an order. JSON is good for that.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Please contact the client today.', 'Please contact with the client today.', 'Please contact to the client today.', 'Please contact on the client today.'], B('contact يأخذ مفعوله مباشرة من دون أي حرف.', 'contact takes its object directly, with no small word.')),
    Q(B('أيّ كتابة صحيحة؟', 'Which one is written correctly?'), ['JavaScript', 'Javascript', 'javaScript', 'Java Script'], B('الاسم كما يكتبه أصحابه: كلمة واحدة فيها J و S كبيرتان.', 'It is written as one word, with a capital J and a capital S.')),
    T(B('أكمل بكلمة واحدة: The report consists ___ two pages.', 'Complete with one word: The report consists ___ two pages.'), ['of'], B('الفعل consist يأتي معه of دائماً: يتكون من.', 'The verb consist always goes with of.')),
    T(B('أكمل بكلمة واحدة: All prices are ___ dollars.', 'Complete with one word: All prices are ___ dollars.'), ['in'], B('للعملة واللغة والشكل نقول in: in dollars و in English.', 'We use in for a currency, a language or a format: in dollars, in English.')),
    O(B('رتّب رسالة عن ملف بيانات:', 'Put the message about a data file in order:'), ['Here is customers.csv.', 'It has four columns and a header row.', 'Each row is one customer.', 'An empty city means that we do not know it.'], B('ما الملف، ثم شكله، ثم معنى الصف، ثم الحالات الخاصة.', 'What the file is, its form, what a row means, and the special cases.'))
  ]
};
