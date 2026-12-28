const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('أقسام المواصفة', 'The parts of a spec'),
  goal: B('تفتح وثيقة من مئة صفحة وتصل إلى ما تريد في دقائق، وتعرف هل هي حديثة أم حلّت محلها وثيقة أخرى.', 'Open a document of a hundred pages, find what you need in minutes, and know if it is still the right one.'),
  learn: [
    L(B('خريطة الوثيقة', 'A map of the document'),
      B("معظم وثائق RFC لها الأقسام نفسها:\n\n| القسم | ماذا فيه |\n|---|---|\n| **Abstract** | ملخص في فقرة |\n| **Introduction** | المشكلة، ولمن الوثيقة |\n| **Terminology** | معاني الكلمات فيها |\n| الأقسام الوسطى | القواعد نفسها |\n| **Security Considerations** | المخاطر وكيف تتجنبها |\n| **References** | الوثائق الأخرى |\n| **Appendix** | أمثلة وإضافات في الآخر |\n\nلا تقرأها من الأول إلى الآخر. استعملها كخريطة.", "Most RFCs have the same parts:\n\n| Part | What is in it |\n|---|---|\n| **Abstract** | a summary in one paragraph |\n| **Introduction** | the problem, and who it is for |\n| **Terminology** | what the words mean here |\n| the middle sections | the rules themselves |\n| **Security Considerations** | the dangers, and how to keep safe |\n| **References** | the other documents |\n| **Appendix** | examples and more, at the end |\n\nDo not read it from the first page to the last. Use it like a map."),
      'Read the abstract first, and then the terminology.',
      B('القفز فوق Terminology يوقعك في الخطأ: كلمة مثل client قد يكون لها معنى خاص هناك.', 'If you jump over Terminology, you will get lost: a word like client can have a special meaning there.')),
    L(B('خمس خطوات للقراءة', 'Five steps to read it'),
      B("عندك سؤال واحد: كم أنتظر قبل أن أعيد المحاولة؟\n1. اقرأ **Abstract**. هل هذه هي الوثيقة الصحيحة؟\n2. مرّ على **Table of Contents** (الفهرس).\n3. ابحث بـ Ctrl+F عن كلمتك: retry، ثم wait.\n4. اقرأ القسم كله، لا الجملة وحدها.\n5. اتبع الإشارات: **see Section 4.2**.\n\nوتقول لزميلك:\n- It's in **section 4.2**, in the second paragraph.\n- The answer is **under** «Error handling».\n- Section 6 **refers to** another document.", "You have one question: how long do I wait before I try again?\n1. Read the **Abstract**. Is this the right document?\n2. Look through the **Table of Contents**.\n3. Use Ctrl+F for your word: retry, and then wait.\n4. Read the full section, and not only the sentence.\n5. Follow the links: **see Section 4.2**.\n\nThen you tell a teammate:\n- It's in **section 4.2**, in the second paragraph.\n- The answer is **under** «Error handling».\n- Section 6 **refers to** another document."),
      "It's in section 4.2, in the second paragraph.",
      B('✗ in the section 4.2 ✓ in section 4.2. لا the قبل قسم له رقم.', '✗ in the section 4.2 ✓ in section 4.2. There is no the before a section with a number.')),
    L(B('ما يُلزم وما يشرح', 'What is a rule, and what only explains'),
      B("في المواصفة نوعان من النص:\n- **normative**: فيه القواعد. عليك أن تتبعه.\n- **informative**: يشرح فقط: أمثلة، وملاحظات، وكثير من الملاحق.\n\nإن تعارض مثال مع قاعدة، فالقاعدة هي التي تُتبع.\n\nوالمراجع نوعان أيضاً:\n- **Normative References**: وثائق تحتاجها لتنفّذ هذه.\n- **Informative References**: قراءة إضافية.\n\nوتقول:\n- That part is only **informative**, so it isn't a rule.\n- The example **doesn't match** the text. Which one is right?", "There are two kinds of text in a spec:\n- **normative**: it has the rules. You have to follow it.\n- **informative**: it only explains: examples, notes and many appendixes.\n\nIf an example does not match a rule, follow the rule.\n\nThere are two kinds of references too:\n- **Normative References**: you need them to build this one.\n- **Informative References**: more to read.\n\nYou can say:\n- That part is only **informative**, so it isn't a rule.\n- The example **doesn't match** the text. Which one is right?"),
      "That part is only informative, so it isn't a rule.",
      B('نسخ المثال وترك القاعدة خطأ شائع: المثال قد يحذف التفاصيل ليبقى قصيراً.', 'Many people copy the example and do not read the rule. An example often leaves out details to stay short.')),
    L(B('هل هي حديثة؟', 'Is it still the right one?'),
      B("وثيقة RFC لا تتغير بعد نشرها. إن تغيّر شيء، نُشرت وثيقة جديدة برقم جديد. لذلك انظر أعلى الصفحة:\n- **Obsoletes: 1234** = هذه حلّت محل 1234.\n- **Obsoleted by: 5678** = توقف! هناك أحدث منها.\n- **Updates / Updated by** = تغيّر جزء فقط، فاقرأ الاثنتين.\n\nمثال حقيقي: RFC 2616 كانت وثيقة HTTP/1.1. اليوم تقرأ RFC 9110 و RFC 9112.\n\nو **errata** هي أخطاء وُجدت بعد النشر. لها رابط في صفحة كل وثيقة.", "An RFC does not change after it comes out. If something changes, there is a new document with a new number. So look at the top of the page:\n- **Obsoletes: 1234** = this one takes the place of 1234.\n- **Obsoleted by: 5678** = stop! There is a newer one.\n- **Updates / Updated by** = only a part changed, so read both.\n\nA real example: RFC 2616 was the document for HTTP/1.1. Today you read RFC 9110 and RFC 9112.\n\n**Errata** are mistakes that people found after it came out. The page of each document has a link to them."),
      'This one is obsolete. Is there a newer document?',
      B('Obsoletes و Obsoleted by عكس بعضهما. الأولى تعني أنك في الجديدة، والثانية أنك في القديمة.', 'Obsoletes and Obsoleted by are opposites. With the first one, you are in the new document. With the second, you are in the old one.')),
    L(B('أنواع أخرى غير RFC', 'Specs that are not RFCs'),
      B("ليست كل المواصفات من IETF. ستقابل:\n- **W3C** و **WHATWG**: للويب، مثل HTML.\n- **OpenAPI**: ملف يصف API، تقرؤه الأدوات أيضاً.\n- وثائق شركة لخدمتها، مثل خدمة دفع.\n\nوكلمات عن حالة الوثيقة:\n- **draft**: مسودة، وقد تتغير.\n- **proposal**: اقتراح لم يُقبل بعد.\n- **standard**: معيار متفق عليه.\n- **living standard**: يتغير باستمرار، فاكتب تاريخ قراءتك.\n\nقبل أن تبني على وثيقة، اسأل: Is this **final**, or is it still a **draft**?", "Not every spec comes from the IETF. You will meet:\n- **W3C** and **WHATWG**: for the web, like HTML.\n- **OpenAPI**: a file that describes an API, and tools can read it too.\n- the docs of a company for its own service, like a payment service.\n\nWords for the state of a document:\n- **draft**: it is not finished, and it can change.\n- **proposal**: an idea that is not accepted yet.\n- **standard**: people have agreed on it.\n- **living standard**: it changes all the time, so write down the date when you read it.\n\nBefore you build on a document, ask: Is this **final**, or is it still a **draft**?"),
      'Is this final, or is it still a draft?',
      B('كثير من وثائق IETF على الويب هي Internet-Draft، أي مسودة لا RFC. انظر إلى السطر الأول.', 'Many IETF pages on the web are an Internet-Draft, and not an RFC. Look at the first line.'))
  ],
  practice: [
    P('في أيّ قسم تبحث؟ معنى كلمة / مثال كامل / ملخص الوثيقة / المخاطر', 'Which part do you open? the meaning of a word / a full example / a summary / the dangers',
      'Terminology / Appendix غالباً / Abstract / Security Considerations', 'Terminology / often an Appendix / Abstract / Security Considerations'),
    P('أنت في وثيقة مكتوب أعلاها Obsoleted by: 9110. ماذا تفعل؟', 'You are in a document, and the top says Obsoleted by: 9110. What do you do?',
      'أفتح RFC 9110 وأقرأ منها، لأن هذه قديمة.', 'Open RFC 9110 and read that one, because this one is old.'),
    P('صحّح: It’s in the section 3. / Section 5 refers for another document. / The example don’t match.', 'Correct: It’s in the section 3. / Section 5 refers for another document. / The example don’t match.',
      'in section 3 / refers to / doesn’t match', 'in section 3 / refers to / doesn’t match'),
    P('افتح صفحة RFC 9110. اكتب عنوانها، ورقم وثيقة واحدة حلّت محلها، ورقم قسم الأمان.', 'Open the page of RFC 9110. Write its title, the number of one document that it obsoletes, and the number of the security section.',
      'HTTP Semantics / واحدة من القائمة بعد Obsoletes، مثل 7231 / القسم 17', 'HTTP Semantics / one from the list after Obsoletes, like 7231 / section 17'),
    P('في الوثيقة نفسها، ابحث عن Retry-After. في أيّ قسم هي؟', 'In the same document, look for Retry-After. Which section is it in?',
      'القسم 10.2.3. احسب كم دقيقة أخذ منك البحث.', 'Section 10.2.3. How many minutes did it take you to find it?'),
    P('قل لزميل بصوت عالٍ أين وجد السؤال السابق جوابه، في جملتين.', 'Tell a teammate aloud where the answer to the last question is, in two sentences.',
      'مثل: It’s in section 10.2.3. It’s called Retry-After.', 'For example: It’s in section 10.2.3. It’s called Retry-After.')
  ],
  code: [
    { u: B('بطاقة وثيقة قبل قراءتها', 'A card for a document, before you read it'), p: 'Title: ___\nNumber and date: ___\nFinal or draft: ___\nObsoleted by: ___ (nothing? good)\nMy question: ___\nThe answer is in section: ___' },
    { u: B('أين الجواب؟', 'Where is the answer?'), p: "It's in section ___ of ___, under «___». That part is normative, so we have to follow it." }
  ],
  words: [
    W('abstract', 'ملخص في أول الوثيقة', 'a short summary at the top of a document', 'The abstract is one paragraph.'),
    W('terminology', 'مصطلحات الوثيقة', 'the special words in a subject, and their meanings', 'Read the terminology section first.'),
    W('appendix', 'ملحق في آخر الوثيقة', 'an extra part at the end of a document', 'There is a full example in the appendix.'),
    W('normative', 'مُلزم (نص المواصفة)', 'it has rules that you have to follow', 'This section is normative.'),
    W('informative', 'للشرح فقط', 'it only explains, and gives no rules', 'The examples are informative.'),
    W('obsolete', 'قديم حلّ محله غيره', 'old, because there is a newer one', 'That document is obsolete.'),
    W('refer to', 'يشير إلى', 'to point to another place or thing', 'Section 6 refers to another document.'),
    W('living standard', 'معيار يتغير باستمرار', 'a spec that changes all the time', 'HTML is a living standard.')
  ],
  drills: [
    SAY("It's in section four, in the second paragraph."),
    FIX('The answer is in the section 4.2.', ['The answer is in section 4.2.', "The answer's in section 4.2."], [B('احذف كلمة قبل القسم المرقّم.', 'Take out one word before the section with a number.')]),
    FIX('Section 6 refers for another document.', ['Section 6 refers to another document.'], [B('انظر إلى الكلمة بعد refers.', 'Look at the word after refers.')]),
    FIX('This document was obsolete by a newer one.', ['This document was made obsolete by a newer one.', 'This document was obsoleted by a newer one.'], [B('المبني للمجهول يحتاج التصريف الثالث: made obsolete أو obsoleted.', 'The passive needs a third form: made obsolete, or obsoleted.')]),
    FREE('أخبر زميلاً أين وجدت جواباً في وثيقة: القسم، وما يقوله، وهل الوثيقة حديثة. من ثلاث إلى خمس جمل.', 'Tell a teammate where you found an answer in a document: the section, what it says, and if the document is still the right one. Write three to five sentences.',
      "The answer is in section 4.2. It says that the client should wait ten seconds before it tries again. I checked the top of the page. The document isn't obsolete.",
      [RU('\\bin section \\d', 'in section ورقم', 'in section and a number'), RU('\\b(says|explains|tells)\\b', 'ماذا يقول القسم', 'what the section says'), RU('\\b(obsolete|newer|latest|draft|final|up to date)\\b', 'هل الوثيقة حديثة', 'is the document still the right one'), RU('\\bthe section \\d', 'لا the قبل رقم القسم', 'no the before a section number', { not: 1 }), SENT(3)],
      ['I found the answer. It is good. The document is final.', 'It is in the section 4. It says wait. The document is final.'],
      [B('ابدأ بـ The answer is in section …', 'Start with The answer is in section …')])
  ],
  read: [
    R('RFC 9110 — HTTP Semantics', 'https://www.rfc-editor.org/rfc/rfc9110.html', 'لا تقرأها كلها. انظر إلى أعلاها، ثم الفهرس، ثم القسم 10.2.3.', 'Do not read all of it. Look at the top, then the table of contents, and then section 10.2.3.')
  ],
  challenge: B('اختر سؤالاً حقيقياً من عملك، مثل: ماذا يعني الرمز 429؟ ابحث عنه في المواصفة لا في مدونة. احسب الوقت، ثم اكتب الجواب ورقم القسم. جرّب سؤالاً ثانياً غداً. هل صرت أسرع؟', 'Take a real question from your work, like: what does code 429 mean? Look for it in the spec, and not in a blog. Time yourself, and write the answer with the section number. Try a second question tomorrow. Are you faster?'),
  quiz: [
    Q(B('تفتح وثيقة لأول مرة، وتريد أن تعرف هل هي ما تبحث عنه. تقرأ:', 'You open a document for the first time. Is it the right one? You read:'), ['the abstract', 'the references', 'the appendix', 'the last section'], B('Abstract ملخص في فقرة واحدة، ويكفي لتقرر.', 'The abstract is a summary in one paragraph, and that is enough to decide.')),
    Q(B('مثال في الملحق يخالف قاعدة في القسم 3. تتبع:', 'An example in the appendix does not match a rule in section 3. You follow:'), [B('القاعدة في القسم 3', 'the rule in section 3'), B('المثال لأنه أوضح', 'the example, because it is clearer'), B('الاثنين معاً', 'both of them'), B('ما كُتب آخراً في الصفحة', 'the one that comes last')], B('القاعدة normative، والمثال غالباً informative يشرح فقط.', 'The rule is normative. An example is often informative: it only explains.')),
    Q(B('Obsoleted by: 9110 أعلى الصفحة. معناها:', 'Obsoleted by: 9110, at the top. It means:'), [B('هذه قديمة، و 9110 هي الأحدث', 'this one is old, and 9110 is newer'), B('هذه أحدث من 9110', 'this one is newer than 9110'), B('الوثيقتان متساويتان', 'the two are the same'), B('يجب أن تقرأ 9110 صفحة', 'you have to read 9110 pages')], B('by تعني أن الأخرى حلّت محلها، فانتقل إليها.', 'by says that the other one took its place, so go there.')),
    Q(B('The details are ___ 5.1.', 'The details are ___ 5.1.'), ['in section', 'in the section', 'on section', 'at the section'], B('in بلا the قبل قسم له رقم، مثل in chapter 2.', 'We use in, with no the, before a number, as in chapter 2.')),
    Q(B('تجد الأخطاء المكتشفة بعد النشر في:', 'Mistakes that people found after it came out are in the:'), ['errata', 'abstract', 'terminology', 'introduction'], B('errata قائمة أخطاء، ورابطها في صفحة الوثيقة.', 'The errata are a list of mistakes, with a link on the page.')),
    Q(B('الوثيقة مكتوب عليها draft. ماذا يعني هذا لك؟', 'The document says draft. What does it mean for you?'), [B('قد تتغير قبل أن تصير نهائية', 'it can change before it is final'), B('لا يمكن قراءتها', 'you cannot read it'), B('أُلغيت', 'it was stopped'), B('هي أقوى من النهائية', 'it is stronger than a final one')], B('المسودة غير منتهية، فلا تبن عليها شيئاً دائماً بلا انتباه.', 'A draft is not finished, so be careful if you build on it.')),
    T(B('أكمل بكلمة واحدة: Section 2 refers ___ RFC 9112.', 'Complete with one word: Section 2 refers ___ RFC 9112.'), ['to'], B('refer to دائماً، ثم الشيء الذي يشير إليه.', 'It is always refer to, and then the thing.')),
    T(B('أكمل بكلمة واحدة: Look at the table of ___ first. (الفهرس)', 'Complete with one word: Look at the table of ___ first. (the list of the parts)'), ['contents'], B('table of contents بحرف s في آخرها دائماً.', 'It is table of contents, and it always has an s.')),
    O(B('رتّب البحث عن جواب:', 'Put the search for an answer in order:'), ['Check that the document is not obsolete.', 'Look through the table of contents.', 'Search the section for your word.', 'Read the full section.', 'Write down the section number.'], B('تأكد من الوثيقة، ثم اقترب من القسم، ثم اقرأ، ثم سجّل.', 'Check the document, get near the section, read it, and then write it down.'))
  ]
};
