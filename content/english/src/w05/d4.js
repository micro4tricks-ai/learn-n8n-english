const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('جداول الخيارات والصفحات والحدود', 'Tables of options, pages and limits'),
  goal: B('تقرأ جدول parameters من دون تردد، وتعرف ما المطلوب وما الاختياري، وتشرح حدود الخدمة بالأرقام.', 'Read a table of parameters with confidence, know what is required and what is optional, and explain the limits of a service in numbers.'),
  learn: [
    L(B('سطر واحد من الجدول', 'One row of the table'),
      B('كل سطر خيار واحد:\n- **الاسم**: `limit`\n- **النوع**: integer أو string أو boolean\n- **required** أو **optional**\n- **default**: القيمة إذا لم ترسل شيئاً. **Defaults to 20** = إذا لم ترسله فهو 20\n- **one of** `asc`, `desc`: اختر واحدة من هذه القيم فقط', 'Every row is one option:\n- the **name**: `limit`\n- the **type**: integer, string or boolean\n- **required** or **optional**\n- the **default**: the value when you send nothing. **Defaults to 20** = if you don\'t send it, it is 20\n- **one of** `asc`, `desc`: choose only one of these values'),
      'limit   integer   optional   The number of results per page. Defaults to 20. Maximum: 100.\nsort    string    optional   One of: asc, desc. Default: asc.\nq       string    required   The text to search for.',
      B('Defaults to 20 ليست الحد الأقصى. ابحث عن Maximum أو up to.', 'Defaults to 20 is not the maximum. Look for Maximum or up to.')),
    L(B('parameter و argument', 'parameter and argument'),
      B('- **parameter**: الاسم في تعريف الدالة أو الجدول: `limit`\n- **argument**: القيمة التي ترسلها أنت: `50`\n\nنقول: Set the `limit` parameter **to** 50. / **Pass** 50 **as** the limit.\n\nوفي العنوان: `?` تبدأ الخيارات، و `&` تفصل بينها، وهذا اسمه **query string**.', '- **parameter**: the name in the function or in the table: `limit`\n- **argument**: the value that you send: `50`\n\nWe say: Set the `limit` parameter **to** 50. / **Pass** 50 **as** the limit.\n\nIn a URL, `?` starts the options and `&` comes between them. This is the **query string**.'),
      '/search?q=python&limit=50\n"Search for python, with a limit of fifty"',
      B('Set limit 50 ناقصة. قل: Set limit to 50.', '"Set limit 50" is not complete. Say: Set limit to 50.')),
    L(B('كم على الأكثر؟ وكم على الأقل؟', 'How many at most? How many at least?'),
      B('- **up to** 100 / **at most** 100 / **no more than** 100: 100 أو أقل\n- **at least** 8: 8 أو أكثر\n- **more than** 5: 6 وما فوق، من دون 5\n- **less than** 10 / **under** 10: 9 وما تحت\n- **between** 1 **and** 100', '- **up to** 100 / **at most** 100 / **no more than** 100: 100 or less\n- **at least** 8: 8 or more\n- **more than** 5: from 6; 5 is not in it\n- **less than** 10 / **under** 10: 9 or less\n- **between** 1 **and** 100'),
      'You can upload up to 10 files.\nThe password must have at least 8 characters.',
      B('at least 8 تشمل 8 نفسها، و more than 8 لا تشملها. فرق صغير يسبب أخطاء حقيقية.', 'at least 8 includes 8, and more than 8 does not. This small difference makes real bugs.')),
    L(B('صفحة بعد صفحة', 'Page after page'),
      B('إذا كانت النتائج كثيرة، تعيدها الخدمة على صفحات. هذا اسمه **pagination**.\n- **per page**: عدد النتائج في الصفحة\n- **the next page** / **the previous page**\n- `has_more: true` أو رابط `next`: توجد صفحات أخرى\n\nكلمة **per** تعني «لكل»: 60 requests **per** hour، و 20 results **per** page.', 'When there are many results, the service sends them in pages. This is **pagination**.\n- **per page**: the number of results on one page\n- **the next page** / **the previous page**\n- `has_more: true` or a `next` link: there are more pages\n\n**per** means "for each": 60 requests **per** hour, 20 results **per** page.'),
      'There are 45 results and 20 per page, so there are three pages.\nRepeat until there is no next page.',
      B('أول رد ليس كل البيانات. إذا رأيت 20 أو 30 أو 100 نتيجة بالضبط، فابحث عن الصفحة التالية.', 'The first response is not all the data. If you see exactly 20, 30 or 100 results, look for the next page.')),
    L(B('حدود السرعة', 'Rate limits'),
      B('- **rate limit**: كم طلباً يُسمح لك في مدة: 60 requests per hour\n- إذا **تجاوزت** الحد (you **exceed** the limit): الرقم **429 Too Many Requests**\n- **Retry-After: 30**: انتظر 30 ثانية ثم حاول\n- the limit **resets** every hour: يعود العدد من البداية كل ساعة', '- **rate limit**: how many requests you can send in some time: 60 requests per hour\n- if you **exceed** the limit, you get **429 Too Many Requests**\n- **Retry-After: 30**: wait 30 seconds and try again\n- the limit **resets** every hour: the count starts again'),
      'You can make up to 60 requests per hour without a token.\nI exceeded the rate limit, so I have to wait.',
      B('إعادة المحاولة فوراً تزيد المشكلة، وقد توقف الخدمة حسابك. اقرأ Retry-After وانتظر.', 'If you try again immediately, it gets worse, and the service can block you. Read Retry-After and wait.'))
  ],
  practice: [
    P('من الجدول في الدرس الأول أجب: أيّ خيار يجب أن ترسله؟ كم نتيجة تعود إذا لم ترسل limit؟ هل يصلح limit=200؟ وما القيمتان الممكنتان لـ sort؟', 'Use the table in the first lesson: which option must you send, how many results come back without limit, is limit=200 OK, and what are the two values for sort?',
      'q / 20 / لا، الحد الأقصى 100 / asc و desc', 'q / 20 / no, the maximum is 100 / asc and desc'),
    P('اكتب بكلماتك: `/orders?status=paid&page=3&limit=50`', 'Write in your own words: `/orders?status=paid&page=3&limit=50`',
      'Get the third page of paid orders, with 50 orders per page.', 'Get the third page of paid orders, with 50 orders per page.'),
    P('اكتب الأعداد المسموحة: up to 5 files / at least 3 characters / more than 10 / under 18 / between 1 and 4', 'Write the numbers that are OK: up to 5 files / at least 3 characters / more than 10 / under 18 / between 1 and 4',
      '5 أو أقل / 3 أو أكثر / 11 أو أكثر / 17 أو أقل / 1, 2, 3, 4', '5 or less / 3 or more / 11 or more / 17 or less / 1, 2, 3, 4'),
    P('افتح `https://jsonplaceholder.typicode.com/posts?_limit=2&_page=2`. كم نتيجة ترى؟ وما أول id؟ اشرح السبب في جملتين.', 'Open `https://jsonplaceholder.typicode.com/posts?_limit=2&_page=2`. How many results do you see, and what is the first id? Explain why in two sentences.',
      'نتيجتان، وأول id هو 3. There are 2 posts per page. The first page has posts 1 and 2, so the second page starts with post 3.', 'Two results, and the first id is 3. There are 2 posts per page. The first page has posts 1 and 2, so the second page starts with post 3.'),
    P('افتح صفحة حدود السرعة في توثيق GitHub (في قسم القراءة)، وجد الحد من دون مفتاح، والحد مع مفتاح شخصي. اكتب جملتين بـ up to و per.', 'Open the rate limit page in the GitHub docs (see the reading section). Find the limit without a token and with a personal token. Write two sentences with up to and per.',
      'You can make up to 60 requests per hour without a token. You can make up to 5,000 requests per hour with a personal token. (راجع الأرقام في الصفحة، فقد تتغيّر)', 'You can make up to 60 requests per hour without a token. You can make up to 5,000 requests per hour with a personal token. (Check the numbers on the page. They can change.)'),
    P('اكتب جدول parameters لدالة `send_email`: 4 أسطر، فيها required مرتين، و optional مرتين مع Defaults to.', 'Write a table of parameters for a function `send_email`: 4 rows, with required twice, and optional twice with Defaults to.',
      'مثل: to, string, required, The email address. و priority, string, optional, One of: low, normal, high. Defaults to normal.', 'Like: to, string, required, The email address. And priority, string, optional, One of: low, normal, high. Defaults to normal.')
  ],
  code: [
    { u: B('سطر في جدول خيارات', 'A row in a table of options'), p: '`___`  ___  optional  The ___. Defaults to ___. Maximum: ___.' },
    { u: B('اشرح حدود خدمة', 'Explain the limits of a service'), p: 'You can make up to ___ requests per ___.\nIf you exceed the limit, the API returns 429.\nThe limit resets every ___.' }
  ],
  words: [
    W('parameter', 'مُعامل: اسم الخيار', 'the name of a value that a function or an API takes', 'The limit parameter is optional.'),
    W('argument', 'القيمة التي ترسلها', 'the value that you send to a function', 'Pass the file name as an argument.'),
    W('defaults to', 'قيمته إذا لم تحدد', 'has this value if you send nothing', 'The port defaults to 3000.'),
    W('query string', 'خيارات في آخر العنوان', 'the part of a URL after the question mark', 'The query string starts with a question mark.'),
    W('pagination', 'تقسيم النتائج على صفحات', 'sending results in pages', 'This endpoint uses pagination.'),
    W('rate limit', 'حد عدد الطلبات', 'how many requests you can send in some time', 'The rate limit is 60 requests per hour.'),
    W('exceed', 'يتجاوز', 'to go over a limit', 'The file exceeds the maximum size.'),
    W('at least', 'على الأقل', 'this number or more', 'Use at least eight characters.')
  ],
  drills: [
    FIX('Set the limit parameter at 50.', ['Set the limit parameter to 50.'], [B('الفعل set يأتي معه: set … ___ قيمة.', 'The verb set goes with one small word: set … ___ a value.')]),
    FIX('You can make 60 requests in per hour.', ['You can make 60 requests per hour.'], [B('كلمة زائدة قبل per.', 'There is one word too many before per.')]),
    WRITE('اكتب: يمكنك أن ترفع 10 ملفات أو أقل. ابدأ بـ You can upload واستخدم up to.', 'Say that 10 files or fewer are OK. Start with You can upload, and use up to.', ['You can upload up to 10 files.', 'You can upload up to ten files.'],
      [B('العدد بعد up to مباشرة.', 'The number comes directly after up to.')]),
    SAY('The password must have at least eight characters.', { accept: ['The password must have at least eight characters.', 'The password must have at least 8 characters.'] }),
    FREE('اشرح حدود خدمة مخترعة في 3 جمل على الأقل: عدد الطلبات بـ up to و per، وماذا يحدث إذا تجاوزت الحد (exceed والرقم 429)، ومتى يعود العدد (resets) أو كم تنتظر (wait).', 'Explain the limits of an invented service in 3 or more sentences: the number of requests with up to and per, what happens if you exceed the limit (with 429), and when it resets or how long to wait.',
      'You can make up to 100 requests per minute.\nIf you exceed the limit, the API returns 429.\nThe limit resets every minute.',
      [SENT(3), RU('\\bup to [\\d,]+ (requests|calls|messages|emails|files)\\b[^.]*\\bper (second|minute|hour|day|month)\\b', '`up to` ثم عدد، ثم `per` ومدة', '`up to`, a number, and then `per` and a time'), RU('\\bif you exceed\\b', 'فيها `If you exceed`', 'It has `If you exceed`'), RU('\\b429\\b', 'فيها الرقم 429', 'It has the code 429'), RU('\\b(resets|wait)\\b', 'فيها `resets` أو `wait`', 'It has `resets` or `wait`')],
      ['You can make up to 100 requests in minute. If you exceed the limit, the API returns 429. The limit resets every minute.', 'You can make up to 100 requests per minute. If you exceed the limit, you get an error. The limit resets every minute.', 'You can make 100 requests per minute. If you exceed the limit, the API returns 429. Wait one minute.'],
      [B('القالب الثاني في قسم الكود.', 'Use the second pattern in the code section.')])
  ],
  read: [
    R('GitHub Docs — Rate limits for the REST API', 'https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api', 'اعمل scan وابحث عن الأعداد التي بعدها per hour.', 'Scan the page for numbers with per hour after them.'),
    R('GitHub Docs — Using pagination in the REST API', 'https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api', 'اقرأ أول قسمين، وجد معنى next و last.', 'Read the first two sections and find what next and last mean.'),
    R('Python — Built-in functions', 'https://docs.python.org/3/library/functions.html', 'جد sorted و round، واقرأ وصف كل خيار فيهما.', 'Find sorted and round, and read what each option does.')
  ],
  challenge: B('اختر خدمة تستخدمها ولها API، وجد حدودها في التوثيق خلال 5 دقائق. اكتبها في 3 جمل مع رابط الصفحة وتاريخ اليوم.', 'Choose a service with an API and find its limits in the docs in 5 minutes. Write them in 3 sentences, with a link to the page and the date of today.'),
  quiz: [
    Q(B('`limit: integer, optional. Defaults to 30. Maximum: 100.` ولم ترسل limit. كم نتيجة في الصفحة؟', '`limit: integer, optional. Defaults to 30. Maximum: 100.` You do not send limit. How many results are on a page?'), ['30', '100', '0', '1'], B('defaults to هي القيمة إذا لم ترسل شيئاً. والرقم 100 أقصى ما يمكنك طلبه.', 'defaults to is the value when you send nothing. 100 is the most that you can ask for.')),
    Q(B('The name must have at least 3 characters. أيّ اسم لا يُقبل؟', 'The name must have at least 3 characters. Which name is wrong?'), ['Al', 'Ali', 'Mona', 'Youssef'], B('at least 3 تعني 3 أو أكثر، و Al حرفان فقط.', 'at least 3 means 3 or more, and Al has only two characters.')),
    Q(B('في العنوان `/search?q=n8n&page=2` ما وظيفة `&`؟', 'In the URL `/search?q=n8n&page=2`, what does `&` do?'), [B('يفصل بين خيارين', 'it comes between two options'), B('يبدأ الخيارات', 'it starts the options'), B('يجمع عددين', 'it adds two numbers'), B('ينهي العنوان', 'it ends the URL')], B('علامة ? تبدأ الخيارات، و & تأتي بين كل خيار والذي بعده.', 'The ? starts the options, and an & comes between one option and the next.')),
    Q(B('لديك 95 نتيجة، و 30 results per page. كم صفحة؟', 'There are 95 results and 30 results per page. How many pages are there?'), ['4', '3', '5', '30'], B('ثلاث صفحات فيها 90 نتيجة، وصفحة رابعة فيها 5.', 'Three pages have 90 results, and the fourth page has the last 5.')),
    Q(B('رجع لك 429 مع `Retry-After: 60`. ماذا تفعل؟', 'You get a 429 with `Retry-After: 60`. What do you do?'), [B('أنتظر دقيقة ثم أحاول', 'I wait one minute and try again'), B('أحاول 60 مرة فوراً', 'I try 60 times immediately'), B('أنشئ حساباً جديداً', 'I create a new account'), B('أغيّر كلمة المرور', 'I change my password')], B('تجاوزت حد الطلبات، والخدمة تطلب أن تنتظر 60 ثانية.', 'You exceeded the rate limit, and the service asks you to wait 60 seconds.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Set the page parameter to 2.', 'Set the page parameter 2.', 'Set the page parameter with 2.', 'Set to the page parameter 2.'], B('الترتيب: set ثم اسم الخيار ثم to ثم القيمة: Set page to 2.', 'We set something to a value: Set page to 2.')),
    T(B('أكمل بكلمة واحدة: 100 requests ___ minute (في كل دقيقة)', 'Complete with one word: 100 requests ___ minute (in every minute)'), ['per', 'a', 'every', 'each'], B('per تعني «لكل»، وهي الكلمة المعتادة في التوثيق.', 'per means "for each", and it is the usual word in docs.')),
    T(B('أكمل بكلمة واحدة: You can send up ___ five files.', 'Complete with one word: You can send up ___ five files.'), ['to'], B('العبارة هي up to وبعدها العدد، ومعناها خمسة أو أقل.', 'The phrase is up to and then the number: five or fewer.')),
    O(B('رتّب خطوات قراءة كل الصفحات:', 'Order the steps for reading all the pages:'), ['Ask for the first page.', 'Save the results.', 'Check if there is a next page.', 'Repeat until there is no next page.'], B('اطلب، ثم احفظ، ثم اسأل هل بقي شيء، ثم كرّر.', 'Ask, save, check if there is more, and repeat.'))
  ]
};
