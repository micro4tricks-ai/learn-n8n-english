const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الطلب والرد: صفحة endpoint', 'Request and response: an endpoint page'),
  goal: B('تقرأ وصف endpoint وتقول: ماذا أرسل، وماذا يعود، ومتى يفشل، وتجرّب ذلك بطلب حقيقي.', 'Read the page of an endpoint and say what to send, what comes back and when it fails. Try it with a real request.'),
  learn: [
    L(B('أجزاء صفحة endpoint', 'The parts of an endpoint page'),
      B('- **method**: ماذا تريد: GET يقرأ، و POST ينشئ، و PUT/PATCH يعدّل، و DELETE يحذف\n- **path**: العنوان: `/users/{id}`. ما بين القوسين **تضع مكانه** قيمتك\n- **request body**: ما ترسله\n- **responses**: ما يعود، ومعه **status code**', '- **method**: what you want: GET reads, POST creates, PUT/PATCH changes, DELETE removes\n- **path**: the address: `/users/{id}`. You **replace** the part in braces with your value\n- **request body**: what you send\n- **responses**: what comes back, with a **status code**'),
      'GET /users/{id}\nReturns a single user.\n\n200 OK         The user object.\n404 Not Found  No user with this ID.',
      B('لا تكتب القوسين في الطلب: `/users/5` وليس `/users/{5}`.', 'Do not type the braces in your request: `/users/5`, not `/users/{5}`.')),
    L(B('أرقام الرد', 'The numbers of the response'),
      B('اقرأ أول رقم:\n- **2xx** نجح: 200 OK، و 201 Created\n- **3xx** العنوان في مكان آخر\n- **4xx** الخطأ في **طلبك**: 400 Bad Request، و 401، و 403، و 404 Not Found، و 429\n- **5xx** الخطأ في **الخادم**: 500 Internal Server Error\n\nتُقرأ رقماً رقماً: four-oh-four، أو two hundred للرقم 200.', 'Read the first digit:\n- **2xx** it worked: 200 OK, 201 Created\n- **3xx** the address is in another place\n- **4xx** the problem is in **your request**: 400 Bad Request, 401, 403, 404 Not Found, 429\n- **5xx** the problem is in the **server**: 500 Internal Server Error\n\nHow to say them: four-oh-four for 404, and two hundred for 200.'),
      'I got a 404, so I checked the ID.\nThe API returned a 500. It is not my request.',
      B('مع 4xx أصلح طلبك، ولا تعد إرساله كما هو. ومع 5xx انتظر ثم حاول.', 'With a 4xx, fix your request and do not send the same one again. With a 5xx, wait and try again.')),
    L(B('أربع جمل تصف أي endpoint', 'Four sentences for any endpoint'),
      B('1. This endpoint **returns / creates / updates / deletes** ___.\n2. **You must send** ___ in the request body.\n3. **On success,** it returns ___ .\n4. **If** ___, it returns ___.\n\nكلها في المضارع البسيط لأنها قاعدة ثابتة.', '1. This endpoint **returns / creates / updates / deletes** ___.\n2. **You must send** ___ in the request body.\n3. **On success,** it returns ___ .\n4. **If** ___, it returns ___.\n\nThey are all in the present simple, because it is always true.'),
      'This endpoint creates a new order.\nYou must send the product ID in the request body.\nOn success, it returns 201 and the new order.\nIf the product does not exist, it returns 404.',
      B('الفعل return يأخذ مفعولاً مباشرة: returns a list، وليس returns to a list ولا returns with a list.', 'return takes its object directly: returns a list, not "returns to a list" or "returns with a list".')),
    L(B('request و response و respond', 'request, response, respond'),
      B('- اسم: a **request**، a **response**\n- فعل: **send / make** a request، **get / receive** a response\n- والفعل من response هو **respond**: The server **responds** with a 200.\n- **reply** و **answer** للأشخاص أكثر من الخوادم', '- nouns: a **request**, a **response**\n- verbs: **send / make** a request, **get / receive** a response\n- the verb for response is **respond**: The server **responds** with a 200.\n- **reply** and **answer** are more for people than for servers'),
      'I sent a request to the API.\nI got a response in two seconds.',
      B('"The server responsed" خطأ. الفعل respond، والماضي responded.', '"The server responsed" is wrong. The verb is respond, and the past is responded.')),
    L(B('الأرقام والوحدات', 'Numbers and units'),
      B('- مسافة بين الرقم والوحدة: `5 MB`، و `30 s`، و `100 ms`\n- لا s على الاختصار: `5 MB` وليس `5 MBs`\n- وبالكلام نقول الجمع: five megabyte**s**، thirty second**s**\n- لكن قبل اسم آخر مفرد: a five-**megabyte** file، a 30-**second** timeout', '- a space between the number and the unit: `5 MB`, `30 s`, `100 ms`\n- no s on the short form: `5 MB`, not `5 MBs`\n- when you speak, use the plural: five megabyte**s**, thirty second**s**\n- before another noun, use the singular: a five-**megabyte** file, a 30-**second** timeout'),
      'The maximum file size is 5 MB.\nThe request has a 30-second timeout.',
      B('"a 30-seconds timeout" خطأ: الوحدة قبل الاسم مفردة.', '"a 30-seconds timeout" is wrong: before a noun the unit is singular.'))
  ],
  practice: [
    P('افتح في المتصفح `https://jsonplaceholder.typicode.com/users/1` (خدمة تجريبية مجانية) وصف الرد في 4 جمل.', 'Open `https://jsonplaceholder.typicode.com/users/1` in your browser (a free test service) and describe the response in 4 sentences.',
      'مثل: The response contains one user. The value of id is an integer. The address is a nested object. The name of the city is Gwenborough.', 'Like: The response contains one user. The value of id is an integer. The address is a nested object. The name of the city is Gwenborough.'),
    P('افتح `https://jsonplaceholder.typicode.com/posts/9999`. ماذا ترى؟ وما رقم الرد (من أدوات المطور، تبويب Network)؟ اكتب السبب في جملة.', 'Open `https://jsonplaceholder.typicode.com/posts/9999`. What do you see, and what is the status code (developer tools, Network tab)? Write the reason in one sentence.',
      'ترى `{}` والرقم 404. The API returns 404 because there is no post with this ID.', 'You see `{}` and the code is 404. The API returns 404 because there is no post with this ID.'),
    P('من المخطئ: طلبي أم الخادم؟ 400 / 500 / 404 / 503 / 401', 'Whose problem is it, my request or the server? 400 / 500 / 404 / 503 / 401',
      'my request / the server / my request / the server / my request', 'my request / the server / my request / the server / my request'),
    P('اكتب معنى 6 أرقام بجملة لكل واحد: 200, 201, 400, 401, 404, 500.', 'Write the meaning of 6 codes, one sentence for each: 200, 201, 400, 401, 404, 500.',
      'مثل: 201 means that the server created something new. و 500 means that there is a problem on the server.', 'Like: 201 means that the server created something new. 500 means that there is a problem on the server.'),
    P('صحّح: The server responsed quickly. / It returns with a list. / The limit is 5MBs. / a 10-seconds video', 'Correct: The server responsed quickly. / It returns with a list. / The limit is 5MBs. / a 10-seconds video',
      'The server responded quickly. / It returns a list. / The limit is 5 MB. / a 10-second video', 'The server responded quickly. / It returns a list. / The limit is 5 MB. / a 10-second video'),
    P('اشرح endpoint واحداً بصوتك في 60 ثانية: ماذا يفعل، وماذا ترسل، وماذا يعود، ومتى يفشل.', 'Explain one endpoint aloud in 60 seconds: what it does, what you send, what comes back and when it fails.',
      'في التسجيل الجمل الأربع بالترتيب، والرقم 404 تقوله four-oh-four.', 'The recording has the four sentences in order, and you say four-oh-four for 404.')
  ],
  code: [
    { u: B('صف endpoint', 'Describe an endpoint'), p: 'This endpoint ___s ___.\nYou must send ___ in the request body.\nOn success, it returns ___.\nIf ___, it returns ___.' },
    { u: B('أبلغ عن رد غريب', 'Report a strange response'), p: 'I sent a ___ request to ___.\nI expected ___, but I got a ___.' }
  ],
  words: [
    W('endpoint', 'عنوان في API له وظيفة', 'an address in an API that does one job', 'This endpoint returns all users.'),
    W('response', 'رد', 'what the server sends back', 'The response contains a list.'),
    W('respond', 'يرد', 'to send an answer', 'The server responds in 100 ms.'),
    W('server', 'خادم', 'the computer that gets requests and answers them', 'The server is not responding.'),
    W('client', 'البرنامج الذي يرسل الطلب', 'the program that sends the request', 'The browser is the client.'),
    W('status code', 'رقم حالة الرد', 'the three-digit number in a response', 'The status code is 201.'),
    W('request body', 'محتوى الطلب', 'the data that you send in a request', 'Put the email in the request body.'),
    W('maximum', 'الحد الأقصى', 'the biggest number that is allowed', 'The maximum file size is 5 MB.')
  ],
  drills: [
    FIX('The endpoint returns with a list of orders.', ['The endpoint returns a list of orders.'], [B('هل نحتاج إلى كلمة بين returns وما يعود؟', 'Do you need a word between returns and the thing that comes back?')]),
    FIX('The server responsed with a 500.', ['The server responded with a 500.', 'The server responds with a 500.'], [B('ما الفعل من الاسم response؟', 'What is the verb for the noun response?')]),
    WRITE('اكتب: عند النجاح يعيد 201. ابدأ بـ On success واستخدم it returns.', 'Write what comes back when it works: the code 201. Start with On success, and use it returns.', ['On success, it returns 201.', 'On success, it returns a 201.', 'On success it returns 201.', 'On success, it returns 201 Created.'],
      [B('الفعل للمفرد it: ينتهي بـ s.', 'The verb goes with it, so it ends in s.')]),
    SAY('Replace the ID with your own user ID.'),
    FREE('صف endpoint ينشئ مستخدماً (`POST /users`) في 4 جمل على الأقل: ماذا يفعل، وماذا يجب أن ترسل، و On success، وجملة فيها If ورقم من 4xx.', 'Describe an endpoint that creates a user (`POST /users`) in 4 or more sentences: what it does, what you must send, On success, and a sentence with If and a 4xx code.',
      'This endpoint creates a new user.\nYou must send the name and the email in the request body.\nOn success, it returns 201 and the new user.\nIf the email is missing, it returns 400.',
      [SENT(4), RU('\\bcreates (a|an|one) (new )?(user|account)\\b', 'فيها `creates a user` أو `creates a new user`', 'It has `creates a user` or `creates a new user`'), RU('\\bmust (send|include|provide|contain)\\b', '`must` ثم `send` أو `include`', '`must` and then `send` or `include`'), RU('\\bon success,? (it|the (endpoint|api|server)) returns\\b[^\\n]*\\b20[01]\\b', '`On success, it returns` ثم رقم من 2xx', '`On success, it returns` and a 2xx code'), RU('\\bif\\b[^\\n]*\\breturns\\b[^\\n]*\\b4\\d\\d\\b', '`If` ثم `returns` ورقم من 4xx', '`If`, then `returns` and a 4xx code'), RU('\\bif\\b[^\\n.]*\\bwill\\b', 'قاعدة ثابتة، فلا `will`', 'It is always true, so there is no `will`', { not: 1 })],
      ['This endpoint create a new user. You must send the name. On success, it returns 201. If the email is missing, it returns 400.', 'This endpoint creates a new user. You must send the name. On success, it returns 201. If there is a problem, you see an error.', 'This endpoint creates a new user. You must send the email. On success, it returns 201. If the email is missing, it will return 400.'],
      [B('القالب الأول في قسم الكود هو الجمل الأربع.', 'The first pattern in the code section has the four sentences.')])
  ],
  read: [
    R('MDN — HTTP response status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status', 'اقرأ المقدمة والأرقام الستة التي في هذا اليوم فقط.', 'Read the introduction and only the six codes from this day.'),
    R('JSONPlaceholder — Guide', 'https://jsonplaceholder.typicode.com/guide/', 'دليل قصير. جد أمثلة القراءة والإنشاء والحذف، وسمّ الـ method في كل واحد.', 'A short guide. Find the examples that read, create and delete, and name the method in each.'),
    R('GitHub Docs — Getting started with the REST API', 'https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api', 'اعمل scan وابحث عن method و path و headers.', 'Scan the page for method, path and headers.')
  ],
  challenge: B('اكتب «ورقة سريعة» بالإنجليزية لثلاثة endpoints من JSONPlaceholder: سطران لكل واحد. جرّب كل واحد في المتصفح قبل أن تكتب.', 'Write a "cheat sheet" in English for three JSONPlaceholder endpoints, two lines each. Try each one in your browser before you write.'),
  quiz: [
    Q(B('رجع لك 404. ماذا تراجع أولاً؟', 'You get a 404. What do you check first?'), [B('العنوان والـ ID في طلبي', 'the path and the ID in my request'), B('كلمة المرور الخاصة بي', 'my own password'), B('سرعة الإنترنت عندي', 'the speed of my internet'), B('هل الخادم متوقف؟', 'if the server is down')], B('404 Not Found: لا شيء في هذا العنوان، فالخطأ غالباً في المسار أو الرقم.', '404 Not Found: there is nothing at this address, so the path or the ID is probably wrong.')),
    Q(B('POST /orders ماذا يفعل غالباً؟', 'What does POST /orders usually do?'), [B('ينشئ طلباً جديداً', 'it creates a new order'), B('يقرأ كل الطلبات', 'it reads all orders'), B('يحذف كل الطلبات', 'it deletes all orders'), B('يفتح صفحة الطلبات', 'it opens the orders page')], B('POST لإنشاء شيء جديد، و GET للقراءة، و DELETE للحذف.', 'POST creates something new, GET reads, and DELETE removes.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['The API returns a user object.', 'The API returns to a user object.', 'The API return a user object.', 'The API is returns a user object.'], B('returns بـ s للمفرد، ومفعوله بعده مباشرة.', 'returns has an s for one subject, and its object comes directly after it.')),
    Q(B('رجع لك 500. ما المعنى؟', 'You get a 500. What does it mean?'), [B('مشكلة في الخادم', 'there is a problem on the server'), B('الـ ID غير موجود', 'the ID does not exist'), B('لم تسجّل الدخول', 'you are not signed in'), B('نجح الطلب', 'the request worked')], B('الأرقام التي تبدأ بـ 5 مشكلتها عند الخادم وليست في طلبك.', 'Codes that start with 5 are problems on the server, not in your request.')),
    Q(B('التوثيق يقول `/users/{id}` ورقم المستخدم 7. ماذا تكتب؟', 'The docs say `/users/{id}` and the user ID is 7. What do you type?'), ['/users/7', '/users/{7}', '/users/id=7', '/users/{id}7'], B('القوسان علامة على مكان القيمة، فتضع 7 مكانهما كلهما.', 'The braces show where the value goes. You replace all of it with 7.')),
    Q(B('أيّ كتابة صحيحة؟', 'Which one is correct?'), ['a 30-second timeout', 'a 30-seconds timeout', 'a 30 secondes timeout', 'a second-30 timeout'], B('إذا جاءت الوحدة قبل اسم آخر فهي مفردة: 30-second.', 'Before another noun the unit is singular: 30-second.')),
    T(B('أكمل بكلمة واحدة: ___ success, it returns 200.', 'Complete with one word: ___ success, it returns 200.'), ['on'], B('عبارة ثابتة في التوثيق: On success، أي عندما ينجح الطلب.', 'It is a fixed phrase in docs: On success, when the request works.')),
    T(B('ما الرقم الذي معناه Not Found؟', 'Which status code means Not Found?'), ['404'], B('أشهر أرقام الويب: 404، وتُقرأ four-oh-four.', 'It is the most famous code on the web: 404, "four-oh-four".')),
    O(B('رتّب ما يحدث:', 'Put these in order:'), ['The client sends a request.', 'The server reads the request.', 'The server sends a response.', 'The client shows the data.'], B('العميل يطلب، والخادم يقرأ ويرد، ثم يعرض العميل النتيجة.', 'The client asks, the server reads and answers, and the client shows the result.'))
  ]
};
