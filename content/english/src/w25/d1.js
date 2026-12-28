const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('كلمات الإلزام: MUST و SHOULD و MAY', 'Words of obligation: MUST, SHOULD and MAY'),
  goal: B('تعرف من كلمة واحدة هل الشيء واجب، أم موصى به، أم اختياري، وتستعمل الكلمات نفسها في قواعد فريقك.', 'Know from one word if something is needed, advised, or up to you, and use the same words in the rules of your team.'),
  learn: [
    L(B('ثلاث درجات', 'Three levels'),
      B("المواصفة (**specification** أو **spec**) وثيقة تقول كيف يجب أن يعمل شيء، حتى تتفاهم برامج كتبها أناس مختلفون.\n\nوفيها كلمات لها معنى ثابت، حددته وثيقة قصيرة اسمها RFC 2119:\n\n| الكلمة | المعنى |\n|---|---|\n| **MUST** | واجب، بلا استثناء |\n| **SHOULD** | افعله، إلا لسبب قوي تعرف نتيجته |\n| **MAY** | اختياري، لك أن تتركه |\n\nومع النفي:\n- **MUST NOT**: ممنوع تماماً\n- **SHOULD NOT**: تجنّبه، إلا لسبب قوي", "A **specification** (or **spec**) is a document that says how something has to work, so that programs by different people can understand each other.\n\nSome words in it have a fixed meaning. A short document called RFC 2119 gives it:\n\n| Word | Meaning |\n|---|---|\n| **MUST** | you have to, with no exception |\n| **SHOULD** | do it, unless you have a strong reason and know the result |\n| **MAY** | it is up to you |\n\nWith not:\n- **MUST NOT**: never do it\n- **SHOULD NOT**: do not do it, unless you have a strong reason"),
      'The server MUST reply within five seconds.',
      B('SHOULD ليست «اختياري». إن تركتها فاكتب السبب.', 'SHOULD does not mean «if you like». If you do not do it, write down why.')),
    L(B('كلمات أخرى بالمعنى نفسه', 'Other words with the same meaning'),
      B("الوثيقة نفسها تعطي مرادفات:\n- **REQUIRED** و **SHALL** = MUST\n- **SHALL NOT** = MUST NOT\n- **RECOMMENDED** = SHOULD\n- **NOT RECOMMENDED** = SHOULD NOT\n- **OPTIONAL** = MAY\n\nأمثلة:\n- The `id` field is **REQUIRED**.\n- A timeout of 30 seconds is **RECOMMENDED**.\n- The `note` field is **OPTIONAL**.\n\nو **shall** هنا ليست سؤالاً مثل Shall we start؟ بل أمر رسمي.", "The same document gives words with the same meaning:\n- **REQUIRED** and **SHALL** = MUST\n- **SHALL NOT** = MUST NOT\n- **RECOMMENDED** = SHOULD\n- **NOT RECOMMENDED** = SHOULD NOT\n- **OPTIONAL** = MAY\n\nExamples:\n- The `id` field is **REQUIRED**.\n- A timeout of 30 seconds is **RECOMMENDED**.\n- The `note` field is **OPTIONAL**.\n\nHere **shall** is not a question, as in Shall we start? It is a formal order."),
      'The id field is required, and the note field is optional.',
      B('may not في الكلام العادي قد تعني «ربما لا» أو «ممنوع». لذلك تكتب المواصفات MUST NOT للمنع.', 'In normal English, may not can mean «maybe not» or «you cannot». That is why specs write MUST NOT.')),
    L(B('هل الحروف كبيرة؟', 'Are the letters capitals?'),
      B("وثيقة ثانية، RFC 8174، أوضحت شيئاً مهماً: المعنى الخاص للكلمات المكتوبة **بحروف كبيرة** فقط.\n\n- You **MUST** send the key. → واجب في المواصفة.\n- You **must** be tired. → كلام عادي.\n- You **should** read section 3 first. → نصيحة للقارئ.\n\nقبل أن تقرأ، ابحث في أول الوثيقة عن فقرة تذكر RFC 2119 أو **BCP 14**. وجودها يعني أن هذه الكلمات لها المعنى الثابت.\n\nوبعض المواصفات لا تستعملها، فتقول **must** بحروف صغيرة وتشرح معناها بنفسها.", "A second document, RFC 8174, made one important thing clear: the special meaning is only for words in **capitals**.\n\n- You **MUST** send the key. → The spec needs it.\n- You **must** be tired. → This is normal English.\n- You **should** read section 3 first. → This is advice for the reader.\n\nBefore you read, look near the start of the document for a paragraph that names RFC 2119 or **BCP 14**. It tells you that these words have the fixed meaning.\n\nSome specs do not use it. They write **must** in small letters and explain the meaning themselves."),
      'These words have a special meaning only in capitals.',
      B('لا تبحث عن MUST وحدها. ابحث أيضاً عن SHALL و REQUIRED، وإلا فاتتك واجبات.', 'Do not search only for MUST. Search for SHALL and REQUIRED too, or you will miss some rules.')),
    L(B('من عليه الواجب؟', 'Who has to do it?'),
      B("في كل جملة إلزام، اسأل: **من** يفعل **ماذا**؟\n- **The client** MUST send a key. → أنت، إن كتبت الطرف الذي يطلب.\n- **The server** MUST answer with 401. → الطرف الذي يرد.\n- **Both sides** SHOULD log the error.\n\nوالمجهول يخفي الفاعل:\n- The key **MUST be sent** in the header. → من يرسله؟ ارجع إلى الجملة السابقة.\n\nاصنع جدولاً من ثلاثة أعمدة:\n**Who | What | Level**", "In every sentence with a rule, ask: **who** does **what**?\n- **The client** MUST send a key. → You, if you write the side that asks.\n- **The server** MUST answer with 401. → The side that answers.\n- **Both sides** SHOULD log the error.\n\nThe passive hides the person:\n- The key **MUST be sent** in the header. → Who sends it? Go back to the sentence before.\n\nMake a table with three columns:\n**Who | What | Level**"),
      'Who has to send the key, the client or the server?',
      B('نصف أخطاء القراءة هنا: تنفّذ واجباً ليس عليك، وتترك واجبك.', 'This is a common reading mistake: you do the job of the other side, and forget your own.')),
    L(B('اكتبها أنت', 'Write them yourself'),
      B("هذه الكلمات نافعة في وثائق فريقك أيضاً:\n- Every workflow **MUST** have an owner.\n- Names **SHOULD** start with the name of the client.\n- You **MAY** add a note.\n- Keys **MUST NOT** be saved in the code.\n\nثلاث نصائح:\n1. اكتب في الأول ما تعنيه الكلمات.\n2. استعمل **MUST** قليلاً. إن كان كل شيء واجباً، فلا شيء مهم.\n3. مع كل **SHOULD**، اذكر متى يجوز تركها: … **unless** the client asks for another name.", "These words also help in the documents of your team:\n- Every workflow **MUST** have an owner.\n- Names **SHOULD** start with the name of the client.\n- You **MAY** add a note.\n- Keys **MUST NOT** be saved in the code.\n\nThree tips:\n1. Say at the top what the words mean.\n2. Use **MUST** only a little. If everything is a must, nothing is important.\n3. With each **SHOULD**, say when it is fine not to do it: … **unless** the client asks for another name."),
      'Every workflow must have an owner.',
      B('لا تكتبها بحروف كبيرة في إيميل لشخص: You MUST reply تبدو صراخاً.', 'Do not write them in capitals in an email to a person: You MUST reply looks like shouting.'))
  ],
  practice: [
    P('اكتب الدرجة: MUST NOT / OPTIONAL / RECOMMENDED / SHALL', 'Write the level: MUST NOT / OPTIONAL / RECOMMENDED / SHALL',
      'ممنوع / اختياري / موصى به بقوة / واجب', 'never / up to you / do it unless you have a strong reason / you have to'),
    P('حوّل إلى جملة عادية: Clients SHOULD wait 10 seconds before they retry.', 'Say it in normal English: Clients SHOULD wait 10 seconds before they retry.',
      'مثل: Wait ten seconds, unless you have a good reason not to.', 'For example: Wait ten seconds, unless you have a good reason not to.'),
    P('من عليه الواجب؟ The server MUST accept both formats, and the client MAY send either one.', 'Who has to do something? The server MUST accept both formats, and the client MAY send either one.',
      'الخادم: عليه أن يقبل الشكلين. العميل: يختار واحداً منهما.', 'The server has to accept both. The client can choose one of them.'),
    P('اختر الكلمة: Passwords ___ be sent by email. / You ___ add a photo if you like.', 'Choose the word: Passwords ___ be sent by email. / You ___ add a photo if you like.',
      'MUST NOT / MAY', 'MUST NOT / MAY'),
    P('افتح RFC 2119، واقرأه كاملاً. إنه قصير جداً.', 'Open RFC 2119, and read all of it. It is very short.',
      'عدد الكلمات المشروحة في قائمته، ومرادف واحد لكل من MUST و SHOULD و MAY.', 'How many words it explains, and one other word for MUST, SHOULD and MAY.'),
    P('اكتب خمس قواعد لمشروعك: اثنتان MUST، وواحدة MUST NOT، وواحدة SHOULD، وواحدة MAY.', 'Write five rules for your project: two with MUST, one with MUST NOT, one with SHOULD and one with MAY.',
      'لكل قاعدة فاعل واضح، ومع SHOULD حالة يجوز فيها تركها.', 'Each rule says who does it, and the one with SHOULD has a case when you can leave it.')
  ],
  code: [
    { u: B('أول ملف القواعد', 'The top of a file of rules'), p: 'In this document, MUST means that there is no exception.\nSHOULD means: do it, unless you have a strong reason. Write the reason down.\nMAY means that it is up to you.' },
    { u: B('جدول القراءة', 'A table for reading'), p: '| Who | What | Level | Section |\n|---|---|---|---|\n| client | sends a key | MUST | 3.1 |\n| ___ | ___ | ___ | ___ |' }
  ],
  words: [
    W('spec', 'مواصفة تقنية', 'a document that says how something has to work', 'Read the spec before you write the code.'),
    W('obligation', 'إلزام أو واجب', 'something that you have to do', 'MUST is a word of obligation.'),
    W('up to you', 'الأمر متروك لك', 'you can choose', 'The colour is up to you.'),
    W('leave out', 'يترك أو لا يذكر', 'to not add something', 'You can leave out the note.'),
    W('recommended', 'موصى به', 'a good idea, in the opinion of the writer', 'A timeout is recommended.'),
    W('advised', 'منصوح به', 'it is a good idea to do it', 'You are advised to test it first.'),
    W('capitals', 'حروف كبيرة', 'letters like A, B and C', 'Write the word in capitals.'),
    W('either', 'أيّ واحد من اثنين', 'one or the other of two', 'You can use either format.')
  ],
  drills: [
    SAY('The server must reply within five seconds.'),
    FIX('The key must to be sent in the header.', ['The key must be sent in the header.'], [B('بعد must يأتي الفعل الأصلي بلا to.', 'After must comes the base verb, with no to.')]),
    FIX('The client should waits before it tries again.', ['The client should wait before it tries again.'], [B('انظر إلى الفعل بعد should.', 'Look at the verb after should.')]),
    FIX('You must not to save passwords in the code.', ['You must not save passwords in the code.', "You mustn't save passwords in the code."], [B('احذف كلمة واحدة.', 'Take out one word.')]),
    FREE('اكتب ثلاث قواعد لفريقك: واحدة فيها must، وواحدة فيها should مع unless، وواحدة فيها may.', 'Write three rules for your team: one with must, one with should and unless, and one with may.',
      'Every workflow must have an owner. Names should start with the client name, unless the client asks for another one. You may add a short note.',
      [RU('\\bmust\\b', 'must', 'must'), RU('\\bshould\\b[^.]*\\bunless\\b', 'should مع unless', 'should with unless'), RU('\\bmay\\b', 'may', 'may'), RU('\\b(must|should|may)( not)? to\\b', 'لا to بعدها', 'no to after them', { not: 1 }), SENT(3)],
      ['Every workflow must have an owner. Names should be short. You may add a note.', 'You must to test. You should test first, unless it is small. You may ask.'],
      [B('ابدأ كل قاعدة بمن عليه أن يفعلها.', 'Start each rule with who has to do it.')])
  ],
  read: [
    R('RFC 2119 — Key words for use in RFCs', 'https://www.rfc-editor.org/info/rfc2119/', 'صفحة الوثيقة، ومنها تفتح النص. ابدأ به لأنه قصير جداً.', 'The page of the document, and you can open the text from it. Start here, because it is very short.'),
    R('RFC 8174 — Uppercase and lowercase', 'https://www.rfc-editor.org/info/rfc8174/', 'لماذا للحروف الكبيرة معنى خاص؟ اقرأ المقدمة فقط.', 'Why do capitals have a special meaning? Read only the introduction.')
  ],
  challenge: B('افتح وثائق أداة تستعملها، وابحث فيها عن must و should و may. اكتب خمس جمل وجدتها في جدول: من، وماذا، والدرجة. هل وجدت should لم تكن تنفّذها؟', 'Open the docs of a tool that you use, and search for must, should and may. Put five sentences in a table: who, what and the level. Did you find a should that you were not doing?'),
  quiz: [
    Q(B('The client MUST send a key. ما معناها؟', 'The client MUST send a key. What does it mean?'), [B('إرسال المفتاح واجب دائماً', 'it always has to send the key'), B('إرساله فكرة جيدة فقط', 'it is only a good idea'), B('يرسله إن أراد', 'it sends the key if it wants'), B('الخادم هو الذي يرسله', 'the server sends it')], B('MUST واجب بلا استثناء، والفاعل هو العميل لا الخادم.', 'MUST has no exception, and the client is the one who does it.')),
    Q(B('SHOULD تعني:', 'SHOULD means:'), [B('افعله، إلا لسبب قوي تعرف نتيجته', 'do it, unless you have a strong reason and know the result'), B('لا فرق بين فعله وتركه', 'it makes no difference if you do it or not'), B('ممنوع في كل الحالات', 'never do it, in any case'), B('سيحدث في المستقبل', 'it will happen in the future')], B('هي أقوى من النصيحة وأضعف من الواجب، والسبب يُكتب.', 'It is stronger than advice and weaker than a must. Write down your reason.')),
    Q(B('أيّ كلمة تساوي MUST؟', 'Which word is the same as MUST?'), ['SHALL', 'MAY', 'RECOMMENDED', 'OPTIONAL'], B('SHALL و REQUIRED لهما معنى MUST نفسه في RFC 2119.', 'SHALL and REQUIRED have the same meaning as MUST in RFC 2119.')),
    Q(B('The note field is OPTIONAL. ماذا تفعل إن لم يكن عندك ملاحظة؟', 'The note field is OPTIONAL. What do you do if you have no note?'), [B('أتركه', 'leave it out'), B('أكتب فيه أيّ شيء', 'write anything in it'), B('أتوقف عن الإرسال', 'stop, and send nothing'), B('أطلب إذناً من الخادم', 'ask the server first')], B('OPTIONAL مثل MAY: لك أن ترسله ولك أن تتركه.', 'OPTIONAL is like MAY: you can send it or leave it out.')),
    Q(B('«You must be tired» بحروف صغيرة، في مقدمة مواصفة تتبع RFC 8174:', '«You must be tired», in small letters, in a spec that follows RFC 8174:'), [B('كلام عادي وليس قاعدة', 'is normal English, and not a rule'), B('واجب على كل البرامج', 'is a rule for every program'), B('خطأ إملائي في الوثيقة', 'is a spelling mistake'), B('ممنوع في المواصفات', 'cannot be in a spec')], B('المعنى الخاص للحروف الكبيرة فقط حسب RFC 8174.', 'Only words in capitals have the special meaning, as RFC 8174 says.')),
    Q(B('The key MUST be sent in the header. ما الذي لا تقوله الجملة؟', 'The key MUST be sent in the header. What does the sentence not say?'), [B('من يرسله', 'who sends it'), B('أين يوضع', 'where it goes'), B('هل هو واجب', 'if you have to do it'), B('ما الذي يُرسل', 'what is sent')], B('الجملة مبنية للمجهول، فارجع إلى ما قبلها لتعرف الفاعل.', 'It is passive, so go back to find out who does it.')),
    T(B('أكمل بكلمة واحدة: Keys must ___ be saved in the code. (ممنوع)', 'Complete with one word: Keys must ___ be saved in the code. (never do it)'), ['not', 'never'], B('must not للمنع، ثم الفعل الأصلي be بلا to.', 'must not says that you cannot do it, and then comes be.')),
    T(B('أكمل بكلمة واحدة: Wait ten seconds, ___ the user presses Stop. (إلا إذا)', 'Complete with one word: Wait ten seconds, ___ the user presses Stop. (if not)'), ['unless'], B('unless تعني if not، وتأتي كثيراً مع قواعد SHOULD.', 'unless means if not, and it often comes with SHOULD.')),
    O(B('رتّب من الأقوى إلى الأضعف:', 'Put them in order, from the strongest to the weakest:'), ['You MUST use a key.', 'You SHOULD use a long key.', 'You MAY change the key every month.'], B('واجب، ثم موصى به بقوة، ثم اختياري تماماً.', 'First what you have to do, then what you should do, and then what is up to you.'))
  ]
};
