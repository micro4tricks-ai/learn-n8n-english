// Week 2 — The English sentence: subject, verb, object.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'A2',
  title: B('الجملة الإنجليزية: الفاعل والفعل والمفعول', 'The English sentence: subject, verb, object'),
  goal: B('تبني جملة إنجليزية سليمة دون أن تترجم حرفياً من العربية: الترتيب، وفعل to be، والأسماء وأدواتها، والسؤال، والنفي.',
          'Build a correct English sentence without translating word for word from Arabic: word order, the verb to be, nouns and articles, questions, and negatives.'),
  days: [
    { title: B('ترتيب الجملة وأقسام الكلام', 'Word order and parts of speech'),
      goal: B('تعرف أقسام الكلام وترتّب أي جملة: فاعل ← فعل ← مفعول.', 'Know the parts of speech and order any sentence: subject → verb → object.'),
      learn: [
        { h: B('أقسام الكلام في سطر', 'The parts of speech in one line'),
          p: B('noun اسم (file)، verb فعل (open)، adjective صفة (large)، adverb ظرف (quickly)، pronoun ضمير (it). عندما تعرف نوع الكلمة، تعرف مكانها في الجملة.',
               'noun (file), verb (open), adjective (large), adverb (quickly), pronoun (it). When you know what kind of word it is, you know where it goes in the sentence.'),
          ex: 'The script   opens   the large file   quickly.\n  subject     verb     object          adverb' },
        'g:ترتيب الجملة: فاعل ← فعل ← مفعول',
        'g:لا تنسَ الفعل to be',
        { h: B('الصفة قبل الاسم', 'The adjective comes before the noun'),
          p: B('بالعربية نقول «ملف كبير»، وبالإنجليزية تأتي الصفة أولاً: a large file. ولا جمع للصفة: new files وليس news files.',
               'In Arabic the adjective follows the noun; in English it comes first: a large file. Adjectives have no plural: new files, not "news files".'),
          ex: '✗ a file large      ✓ a large file\n✗ the users actives  ✓ the active users' }
      ],
      practice: [
        B('اكتب 10 كلمات من كودك وحدد نوع كل واحدة: noun أم verb أم adjective.', 'Write 10 words from your code and label each one: noun, verb or adjective.'),
        B('اكتب 5 جمل بالترتيب: فاعل ← فعل ← مفعول، عن أشياء فعلتها اليوم على الكمبيوتر.', 'Write 5 sentences in subject → verb → object order about things you did on your computer today.'),
        B('صحّح هذه الجمل: `The server slow.` و`I happy with the result.` و`This a bug.`', 'Fix these sentences: `The server slow.`, `I happy with the result.` and `This a bug.`'),
        B('اكتب 5 جمل فيها صفة قبل الاسم عن مشروعك (a small script, a new feature…).', 'Write 5 sentences with an adjective before a noun about your project (a small script, a new feature…).')
      ],
      code: [
        { u: B('قالب الجملة البسيطة', 'The simple sentence template'), p: '[Subject] + [verb] + [object] + [where / when].\nThe script sends an email every morning.\nMy function returns a list.' }
      ],
      words: ['noun', 'verb', 'adjective', 'adverb', 'subject', 'object (grammar)', 'predicate'],
      read: [{ lib: 'British Council LearnEnglish', what: B('افتح قسم Grammar ← A1-A2 واقرأ درس «Word order» وحل التمرين.', 'Open Grammar → A1-A2, read the "Word order" lesson and do the exercise.') }],
      challenge: B('اشرح مشروعك في 5 جمل قصيرة بالترتيب الصحيح، ودون أن تنسى is/are. اقرأها بصوت عالٍ.', 'Describe your project in 5 short sentences in the right order, without forgetting is/are. Read them out loud.'),
      quiz: [
        { q: B('أيّ جملة ترتيبها صحيح؟', 'Which sentence has the right word order?'), o: ['Sends the script an email.', 'The script sends an email.', 'An email the script sends.'], a: 1, why: B('الترتيب: فاعل (The script) ← فعل (sends) ← مفعول (an email).', 'The order is subject (The script) → verb (sends) → object (an email).') },
        { q: B('ما الناقص في: `The API slow today.`؟', 'What is missing in `The API slow today.`?'), o: [B('فعل to be: is', 'the verb to be: is'), B('أداة a', 'the article a'), B('حرف جر', 'a preposition')], a: 0, why: B('slow صفة، والصفة تحتاج إلى فعل قبلها: The API is slow today.', 'slow is an adjective, so it needs a verb before it: The API is slow today.') },
        { q: B('في `a large file`، ما نوع كلمة large؟', 'In `a large file`, what is large?'), o: ['noun', 'adjective', 'adverb'], a: 1, why: B('large صفة تصف الاسم file، وتأتي قبله.', 'large is an adjective describing the noun file, and it comes before it.') }
      ] },

    { title: B('to be وthere is وتوافق الفعل', 'to be, there is, and agreement'),
      goal: B('تستخدم is/are وthere is/there are بشكل صحيح، وتجعل الفعل موافقاً للفاعل.', 'Use is/are and there is/there are correctly, and make the verb agree with the subject.'),
      learn: [
        'g:there is و there are',
        'g:توافق الفاعل مع الفعل',
        'g:جمع الأسماء: s وes وies',
        { h: B('am / is / are', 'am / is / are'),
          p: B('I am، وhe/she/it is، وwe/you/they are. وفي العمل نختصرها كثيراً: I\'m وit\'s وthey\'re.', 'I am; he/she/it is; we/you/they are. At work we often shorten them: I\'m, it\'s, they\'re.'),
          ex: 'I am on the backend team.\nThe tests are green.\nIt\'s ready for review.' }
      ],
      practice: [
        B('اكتب 5 جمل بـ There is و5 بـ There are عن أشياء في مشروعك (ملفات، أخطاء، مستخدمين).', 'Write 5 sentences with There is and 5 with There are about things in your project (files, errors, users).'),
        B('اكتب جمع 10 كلمات من كودك: file, class, query, library, box…', 'Write the plural of 10 words from your code: file, class, query, library, box…'),
        B('صحّح: `There is three errors.` و`The users is active.` و`Each file have a header.`', 'Fix: `There is three errors.`, `The users is active.` and `Each file have a header.`'),
        B('صِف شاشة التطبيق التي أمامك في 6 جمل بـ there is/are.', 'Describe the app screen in front of you in 6 sentences with there is/are.')
      ],
      words: ['singular / plural', 'countable / uncountable', 'article (a / an / the)', 'pronoun', 'preposition', 'conjunction', 'clause'],
      read: [{ t: 'Perfect English Grammar', url: 'https://www.perfect-english-grammar.com/there-is-there-are.html', what: B('ابحث عن «there is / there are» وحل تمريناً واحداً.', 'Search for "there is / there are" and do one exercise.') }],
      challenge: B('اكتب «جولة» في مشروعك لزميل جديد في 8 جمل: There is a folder called…، There are three scripts…', 'Write a tour of your project for a new teammate in 8 sentences: There is a folder called…, There are three scripts…'),
      quiz: [
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['There is two bugs in this file.', 'There are two bugs in this file.', 'There be two bugs in this file.'], a: 1, why: B('two bugs جمع، فنستخدم There are.', 'two bugs is plural, so we use There are.') },
        { q: B('ما جمع query؟', 'What is the plural of query?'), o: ['querys', 'queries', 'queryes'], a: 1, why: B('الكلمة التي تنتهي بحرف ساكن + y تصبح ies: query ← queries.', 'A word ending in consonant + y changes to ies: query → queries.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The tests is passing.', 'The tests are passing.', 'The tests am passing.'], a: 1, why: B('The tests جمع، فالفعل are.', 'The tests is plural, so the verb is are.') }
      ] },

    { title: B('الأسماء وa / an / the', 'Nouns and a / an / the'),
      goal: B('تختار a أم an أم the أم دون أداة، وتعرف الاسم المعدود من غير المعدود.', 'Choose a, an, the or no article, and tell countable from uncountable nouns.'),
      learn: [
        'g:a / an / the',
        'g:Countable و uncountable',
        'g:the مع الأسماء العامة',
        'g:جموع شاذة'
      ],
      practice: [
        B('ضع a أو an قبل: error, API, user, hour, HTML file, update, SQL query.', 'Put a or an before: error, API, user, hour, HTML file, update, SQL query.'),
        B('اكتب 5 جمل عامة دون the (Users like fast apps.) و5 جمل عن شيء معيّن بـ the.', 'Write 5 general sentences without the (Users like fast apps.) and 5 about something specific with the.'),
        B('قسّم هذه الكلمات إلى معدود وغير معدود: data, file, information, bug, software, feedback, email, advice.', 'Sort these into countable and uncountable: data, file, information, bug, software, feedback, email, advice.'),
        B('صحّح: `I need an informations.` و`The software are updated.` و`Give me some advices.`', 'Fix: `I need an informations.`, `The software are updated.` and `Give me some advices.`')
      ],
      words: ['phrase', 'vowel / consonant', 'syllable', 'capital letter', 'spelling', 'period / full stop .', 'comma ,'],
      read: [{ lib: 'Cambridge English Grammar Today', what: B('اقرأ صفحة «Articles» ولاحظ أمثلة the مع الأشياء المعروفة.', 'Read the "Articles" page and notice the examples of the with known things.') }],
      challenge: B('اختر صفحة README لأي مشروع على GitHub، ولوّن كل a وan وthe فيها، واكتب لماذا استُخدمت كل واحدة.', 'Take the README of any GitHub project, highlight every a, an and the, and write why each one is used.'),
      quiz: [
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['a API', 'an API', 'the an API'], a: 1, why: B('API تبدأ بصوت متحرك (ey)، فنقول an API.', 'API starts with a vowel sound (ay), so we say an API.') },
        { q: B('أيّ كلمة غير معدودة؟', 'Which word is uncountable?'), o: ['bug', 'information', 'file'], a: 1, why: B('information غير معدودة: لا توجد informations، ونقول some information.', 'information is uncountable: there is no "informations"; we say some information.') },
        { q: B('اختر الصحيح لجملة عامة:', 'Choose the correct general sentence:'), o: ['The users hate slow apps.', 'Users hate slow apps.', 'A users hate slow apps.'], a: 1, why: B('عندما نتكلم عن الناس عموماً، لا نستخدم the.', 'When we talk about people in general, we don\'t use the.') }
      ] },

    { title: B('السؤال بالإنجليزي', 'Asking questions'),
      goal: B('تسأل سؤالاً سليماً: do/does/is في البداية، وكلمة السؤال قبلها، ودون أن تترك ترتيب الجملة العادي.', 'Ask a correct question: do/does/is first, the question word before them, not the normal sentence order.'),
      learn: [
        'g:Questions بشكل صحيح',
        'g:ترتيب السؤال',
        'g:الإجابات القصيرة',
        { h: B('كلمات السؤال', 'Question words'),
          p: B('What (ما)، Where (أين)، When (متى)، Why (لماذا)، How (كيف)، Which (أيّ)، Who (من)، How many / How much (كم).', 'What, Where, When, Why, How, Which, Who, How many / How much.'),
          ex: 'Where is the config file?\nHow do I run the tests?\nWhich version do you use?' }
      ],
      practice: [
        B('اكتب 8 أسئلة لزميل عن مشروعه، كل واحد بكلمة سؤال مختلفة.', 'Write 8 questions to a teammate about their project, each with a different question word.'),
        B('حوّل هذه الجمل إلى أسئلة: `The build failed.` و`She uses Python.` و`The API is down.`', 'Turn these into questions: `The build failed.`, `She uses Python.` and `The API is down.`'),
        B('أجب عن 5 أسئلة yes/no بإجابات قصيرة: Yes, it is. / No, I don\'t.', 'Answer 5 yes/no questions with short answers: Yes, it is. / No, I don\'t.'),
        B('اكتب سؤالاً واحداً كاملاً تسأله في مجتمع برمجة عن مشكلة حقيقية واجهتك.', 'Write one complete question you would post in a developer community about a real problem you had.')
      ],
      code: [
        { u: B('ترتيب السؤال', 'Question order'), p: '[Question word] + do / does / did / is / are + [subject] + [verb]?\nWhere do you store the logs?\nWhy does the job fail at night?' }
      ],
      words: ['question mark ?', 'How\'s it going?', 'Nice to meet you', 'pardon? / sorry?', 'excuse me', 'I\'m not sure', 'it depends'],
      read: [{ lib: 'Stack Overflow: How to ask a good question', what: B('اقرأ الصفحة كلها ولاحظ الأسئلة التي يقترحون أن تسألها لنفسك قبل أن تنشر.', 'Read the whole page and notice the questions they suggest you ask yourself before posting.') }],
      challenge: B('سجّل صوتك وأنت تسأل 5 أسئلة عن عمل شخص، ثم استمع إليها وتأكد من أنّ do/does في مكانها.', 'Record yourself asking 5 questions about someone\'s work, then listen and check that do/does is in the right place.'),
      quiz: [
        { q: B('أيّ سؤال صحيح؟', 'Which question is correct?'), o: ['Where the logs are?', 'Where are the logs?', 'Where logs are they?'], a: 1, why: B('في السؤال، تأتي is/are قبل الفاعل: Where are the logs?', 'In a question, is/are comes before the subject: Where are the logs?') },
        { q: B('أيّ سؤال صحيح؟', 'Which question is correct?'), o: ['Why the job fails?', 'Why does the job fail?', 'Why does the job fails?'], a: 1, why: B('بعد does يعود الفعل إلى أصله دون s.', 'After does, the verb goes back to its base form without s.') },
        { q: B('إجابة قصيرة صحيحة لـ `Do you use Git?`', 'A correct short answer to `Do you use Git?`'), o: ['Yes, I use.', 'Yes, I do.', 'Yes, I am.'], a: 1, why: B('الإجابة القصيرة تكرر الفعل المساعد: Yes, I do.', 'A short answer repeats the helping verb: Yes, I do.') }
      ] },

    { title: B('النفي والضمائر', 'Negatives and pronouns'),
      goal: B('تنفي جملة صح (مرة واحدة بس)، وتستخدم ضماير الفاعل والمفعول والملكية من غير لخبطة.', 'Make a sentence negative correctly (only once), and use subject, object and possessive pronouns without mixing them up.'),
      learn: [
        'g:النفي في الإنجليزي مرة واحدة',
        'g:ضمائر الفاعل والمفعول',
        'g:ضمائر الملكية: my وmine',
        'g:لا تكرر الضمير'
      ],
      practice: [
        B('انفِ 6 جمل: `It works.` ← `It doesn\'t work.` و`I have access.` و`They fixed it.`…', 'Make 6 sentences negative: `It works.` → `It doesn\'t work.`, `I have access.`, `They fixed it.`…'),
        B('صحّح: `I don\'t have no access.` و`Me and him fixed it.` و`The server it is down.`', 'Fix: `I don\'t have no access.`, `Me and him fixed it.` and `The server it is down.`'),
        B('اكتب 5 جمل فيها my/your/their و5 فيها mine/yours/theirs.', 'Write 5 sentences with my/your/their and 5 with mine/yours/theirs.'),
        B('اكتب رسالة قصيرة لزميل تقول فيها ما الذي لا يعمل عندك، دون أن تستخدم not أكثر من مرة في الجملة.', 'Write a short message to a teammate saying what isn\'t working for you, never using not twice in one sentence.')
      ],
      words: ['no worries', 'actually', 'absolutely', 'by the way', 'take care', 'see you later / soon', 'pleasure (my pleasure)'],
      read: [{ lib: 'BBC Learning English', what: B('ابحث عن «negatives» أو «pronouns» في قسم الجرامر، واقرأ درساً واحداً وحل تمرينه.', 'Search the grammar section for "negatives" or "pronouns", read one lesson and do its exercise.') }],
      challenge: B('اكتب «أشياء لا أفعلها في الكود» في 6 جمل نفي (I don\'t hardcode passwords…)، وضع كل جملة على ورقة بجانب الشاشة.', 'Write "things I don\'t do in my code" in 6 negative sentences (I don\'t hardcode passwords…), and stick them next to your screen.'),
      quiz: [
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I don\'t have no access.', 'I don\'t have any access.', 'I not have access.'], a: 1, why: B('الإنجليزية تنفي مرة واحدة: don\'t + any.', 'English negates only once: don\'t + any.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Me and Sara fixed it.', 'Sara and I fixed it.', 'Sara and me fixed it.'], a: 1, why: B('في موضع الفاعل نستخدم I، ومن الأدب أن يأتي اسم الآخر أولاً.', 'In the subject position we use I, and politely the other person comes first.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['This laptop is my.', 'This laptop is mine.', 'This laptop is me.'], a: 1, why: B('دون اسم بعدها، نستخدم mine.', 'With no noun after it, we use mine.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وخذ الاختبار الأسبوعي. الأسبوع 3 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 3 opens when you score 70% or more.'),
      review: [
        B('ترتيب الجملة: فاعل ← فعل ← مفعول، والصفة قبل الاسم.', 'Word order: subject → verb → object, and the adjective before the noun.'),
        B('لا تنسَ is/are قبل الصفة، واجعل الفعل موافقاً للفاعل.', 'Don\'t forget is/are before an adjective, and make the verb agree with the subject.'),
        B('a قبل الصوت الساكن، وan قبل الصوت المتحرك، ودون the للكلام العام.', 'a before a consonant sound, an before a vowel sound, and no the for general statements.'),
        B('السؤال: كلمة السؤال ← do/does/is ← الفاعل ← الفعل.', 'Questions: question word → do/does/is → subject → verb.'),
        B('النفي مرة واحدة، وI في موضع الفاعل وme في موضع المفعول.', 'Negate only once; I as the subject, me as the object.')
      ],
      project: B('اكتب «About my project» بالإنجليزية في 12 جملة: ما المشروع (is)، وماذا فيه (there is/are)، وماذا يفعل (present simple)، وما الذي لا يعمل بعد (negatives)، و3 أسئلة تريد أن تسألها لشخص أكثر خبرة منك. استخدم 10 كلمات على الأقل من كلمات الأسبوع.',
                 'Write "About my project" in English in 12 sentences: what the project is (is), what is in it (there is/are), what it does (present simple), what doesn\'t work yet (negatives), and 3 questions you want to ask someone more experienced. Use at least 10 of this week\'s words.'),
      test: [
        { q: B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), o: ['The database very big.', 'The database is very big.', 'The database are very big.'], a: 1, why: B('صفة بعد الفاعل المفرد: is.', 'An adjective after a singular subject needs is.') },
        { q: B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), o: ['I wrote a script simple.', 'I wrote a simple script.', 'I wrote simple a script.'], a: 1, why: B('الصفة قبل الاسم، والأداة قبلهما.', 'The adjective comes before the noun, and the article before both.') },
        { q: B('اختر الأداة الصحيحة: `I found ___ error in ___ login page.`', 'Choose the right articles: `I found ___ error in ___ login page.`'), o: ['a / a', 'an / the', 'the / an'], a: 1, why: B('an قبل error (صوت متحرك)، وthe لأن صفحة الدخول معروفة.', 'an before error (vowel sound), and the because the login page is a known one.') },
        { q: B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), o: ['There are an error in line 5.', 'There is an error on line 5.', 'It has an error in line 5 there.'], a: 1, why: B('خطأ واحد: There is an error.', 'One error: There is an error.') },
        { q: B('ما جمع library؟', 'What is the plural of library?'), o: ['librarys', 'libraries', 'libraryes'], a: 1, why: B('حرف ساكن + y ← ies.', 'Consonant + y → ies.') },
        { q: B('أيّ كلمة غير معدودة؟', 'Which word is uncountable?'), o: ['feedback', 'commit', 'request'], a: 0, why: B('feedback غير معدودة: some feedback، وليس a feedback.', 'feedback is uncountable: some feedback, not "a feedback".') },
        { q: B('أيّ سؤال صحيح؟', 'Which question is correct?'), o: ['How I can run the tests?', 'How can I run the tests?', 'How can run I the tests?'], a: 1, why: B('can تأتي قبل الفاعل في السؤال.', 'can comes before the subject in a question.') },
        { q: B('أيّ سؤال صحيح؟', 'Which question is correct?'), o: ['What does this function return?', 'What this function returns?', 'What does this function returns?'], a: 0, why: B('does + الفاعل + الفعل في أصله.', 'does + subject + the base form of the verb.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The script doesn\'t send nothing.', 'The script doesn\'t send anything.', 'The script not sends anything.'], a: 1, why: B('نفي واحد (doesn\'t) ومعه anything.', 'One negative (doesn\'t) with anything.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Can you send it to I?', 'Can you send it to me?', 'Can you send it to mine?'], a: 1, why: B('بعد حرف الجر to نستخدم ضمير المفعول: me.', 'After the preposition to we use the object pronoun: me.') },
        { q: B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), o: ['The server it is down.', 'The server is down.', 'The server he is down.'], a: 1, why: B('لا تكرر الضمير بعد الفاعل.', 'Don\'t repeat a pronoun after the subject.') },
        { q: B('في `The function returns a list.`، ما المفعول؟', 'In `The function returns a list.`, what is the object?'), o: ['The function', 'returns', 'a list'], a: 2, why: B('المفعول هو ما يقع عليه الفعل: a list.', 'The object is what the verb acts on: a list.') }
      ] }
  ]
};
