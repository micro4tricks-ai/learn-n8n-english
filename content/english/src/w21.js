// Week 21 — Technical interviews.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'B2',
  title: B('المقابلات التقنية', 'Technical interviews'),
  goal: B('تجهّز CV وcover letter بالإنجليزية، وتجتاز مقابلة: تعريف نفسك، وأسئلة السلوك بطريقة STAR، والجزء التقني وأنت تفكر بصوت عالٍ، وتطرح أسئلتك في النهاية.',
          'Prepare an English CV and cover letter, and get through an interview: introducing yourself, behavioural questions with STAR, the technical round while thinking aloud, and your own questions at the end.'),
  days: [
    { title: B('الـ CV', 'The CV'),
      goal: B('تكتب CV تقنياً بإنجليزية قوية: أفعال إنجاز، وأرقام، وسطر واحد لكل إنجاز.', 'Write a technical CV in strong English: achievement verbs, numbers, one line per achievement.'),
      learn: [
        { h: B('سطر الإنجاز', 'The achievement line'),
          p: B('فعل ماضٍ قوي + ما فعلته + النتيجة بالأرقام. دون I ودون «Responsible for». Built، Automated، Reduced، Led، Migrated، Improved.', 'A strong past verb + what you did + the result in numbers. No "I", no "Responsible for". Built, Automated, Reduced, Led, Migrated, Improved.'),
          ex: '✗ Responsible for reports.\n✓ Automated weekly sales reports with n8n, saving 5 hours a week.\n✓ Reduced API errors by 60% by adding retries and alerts.' },
        { h: B('أقسام الـ CV', 'CV sections'),
          p: B('Name + job title + links، Summary (سطرين)، Skills، Experience (الأحدث أولاً)، Projects، Education. صفحة واحدة إذا كانت خبرتك أقل من 5 سنوات.', 'Name + job title + links, Summary (two lines), Skills, Experience (newest first), Projects, Education. One page if you have under 5 years of experience.'),
          ex: 'Automation Developer | n8n · Python · SQL\nSummary: Developer who builds reliable automations for small businesses.' },
        'g:Present perfect أم past simple'
      ],
      practice: [
        B('اكتب 6 سطور إنجاز لعملك أو مشاريعك بالقالب وبالأرقام.', 'Write 6 achievement lines for your work or projects with the template and numbers.'),
        B('اكتب Summary من سطرين بالإنجليزية.', 'Write a two-line summary in English.'),
        B('حوّل 4 سطور «Responsible for…» إلى سطور إنجاز.', 'Turn 4 "Responsible for…" lines into achievement lines.'),
        B('اكتب cover letter من 3 فقرات لوظيفة حقيقية تراها.', 'Write a three-paragraph cover letter for a real job ad you have seen.')
      ],
      words: ['resume / CV', 'cover letter', 'job title', 'position / role', 'vacancy / opening', 'apply / applicant', 'candidate'],
      read: [{ t: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org/resume/', what: B('اقرأ قسم «Resume» وطبّق 3 نصائح على الـ CV الخاص بك.', 'Read the "Resume" section and apply 3 tips to your CV.') }],
      challenge: B('اكتب CV كاملاً بالإنجليزية من صفحة واحدة، واطلب من شخص أن يقرأه 30 ثانية ويخبرك بما يتذكره.', 'Write a complete one-page English CV and ask someone to read it for 30 seconds and tell you what they remember.'),
      quiz: [
        { q: B('أفضل سطر CV:', 'The best CV line:'), o: ['Responsible for the database.', 'Migrated the database to Postgres, cutting query time by 40%.', 'I did database stuff.'], a: 1, why: B('فعل + عمل + نتيجة بالأرقام.', 'Verb + work + a result in numbers.') },
        { q: B('cover letter هو:', 'A cover letter is:'), o: [B('رسالة تشرح لماذا أنت مناسب للوظيفة', 'a letter explaining why you fit the job'), B('غلاف الـ CV', 'the CV cover page'), B('عقد', 'a contract')], a: 0, why: B('يُرسل مع الـ CV.', 'It goes with the CV.') },
        { q: B('في الـ CV، تُرتَّب الخبرة:', 'In a CV, experience is ordered:'), o: [B('الأحدث أولاً', 'newest first'), B('الأقدم أولاً', 'oldest first'), B('عشوائي', 'randomly')], a: 0, why: B('reverse chronological.', 'reverse chronological.') }
      ] },

    { title: B('مراحل التوظيف', 'The hiring process'),
      goal: B('تفهم مراحل التوظيف ومصطلحاتها، وتكتب رسائل إلى recruiter.', 'Understand the stages of hiring and their language, and write messages to recruiters.'),
      learn: [
        { h: B('المراحل', 'The stages'),
          p: B('Application ← HR screen (مكالمة قصيرة) ← technical round (كود أو تصميم) ← take-home task (مهمة في المنزل) ← final round ← offer.', 'Application → HR screen (a short call) → technical round (coding or design) → take-home task → final round → offer.'),
          ex: 'I\'ve passed the HR screen, and the technical round is next Tuesday.' },
        { h: B('رسالة لـ recruiter', 'A message to a recruiter'),
          p: B('قصيرة ومحددة: الوظيفة، ولماذا أنت مناسب في جملة، ورابط الـ CV. Hi Omar, I saw the Junior Automation Developer opening. I\'ve built 10+ n8n workflows for small businesses. Could we have a short call?', 'Short and specific: the role, why you fit in one sentence, and your CV link. Hi Omar, I saw the Junior Automation Developer opening. I\'ve built 10+ n8n workflows for small businesses. Could we have a short call?'),
          ex: 'Thank you for the update. I\'m available on Monday or Wednesday afternoon.' },
        { h: B('أنواع العمل', 'Types of work'),
          p: B('full-time، part-time، freelance، internship، entry-level (بداية)، contract (مدة محددة)، remote.', 'full-time, part-time, freelance, internship, entry-level, contract (fixed term), remote.'),
          ex: 'I\'m looking for an entry-level, full-time role, but I\'m open to a paid internship.' }
      ],
      practice: [
        B('اكتب رسالة LinkedIn إلى recruiter عن وظيفة حقيقية.', 'Write a LinkedIn message to a recruiter about a real opening.'),
        B('اكتب رداً على دعوة مقابلة فيه موعدان متاحان.', 'Write a reply to an interview invitation with two available times.'),
        B('اكتب 5 جمل عن نوع العمل الذي تبحث عنه.', 'Write 5 sentences about the kind of work you are looking for.'),
        B('اقرأ 3 إعلانات وظائف واكتب Qualifications كل واحدة في 3 سطور.', 'Read 3 job ads and write each one\'s qualifications in 3 lines.')
      ],
      words: ['recruiter / HR', 'fresher / entry-level', 'internship', 'full-time / part-time', 'freelance', 'qualifications', 'degree'],
      read: [{ lib: 'LinkedIn Jobs', what: B('ابحث عن وظيفة تناسب مهاراتك واقرأ الإعلان كله، وعلّم على الكلمات الجديدة.', 'Search for a job with your skills, read the whole ad and mark the new words.') }],
      challenge: B('تقدّم فعلاً إلى وظيفة واحدة بالإنجليزية (CV + cover letter أو رسالة).', 'Actually apply for one job in English (a CV + cover letter or a message).'),
      quiz: [
        { q: B('HR screen هو:', 'An HR screen is:'), o: [B('مكالمة أولى قصيرة مع الـ HR', 'a short first call with HR'), B('شاشة كمبيوتر', 'a computer screen'), B('اختبار كود', 'a coding test')], a: 0, why: B('أول مرحلة غالباً.', 'Usually the first stage.') },
        { q: B('entry-level تعني:', 'entry-level means:'), o: [B('وظيفة للمبتدئين', 'a job for beginners'), B('وظيفة مدير', 'a manager role'), B('باب الدخول', 'an entrance')], a: 0, why: B('خبرة قليلة.', 'Little experience needed.') },
        { q: B('take-home task هي:', 'A take-home task is:'), o: [B('مهمة تنفّذها في المنزل وتسلّمها', 'a task you do at home and submit'), B('طعام سفري', 'takeaway food'), B('إجازة', 'a holiday')], a: 0, why: B('جزء من المقابلة التقنية.', 'Part of the technical process.') }
      ] },

    { title: B('أسئلة السلوك بطريقة STAR', 'Behavioural questions with STAR'),
      goal: B('ترد على «Tell me about a time…» بقصة STAR قصيرة ومرتبة.', 'Answer "Tell me about a time…" with a short, well-ordered STAR story.'),
      learn: [
        { h: B('STAR', 'STAR'),
          p: B('Situation (الموقف، جملة)، Task (المطلوب منك)، Action (ماذا فعلت أنت، أطول جزء)، Result (النتيجة بالأرقام + ماذا تعلمت). بالماضي البسيط، وبـ I لا we.', 'Situation (one sentence), Task (what you had to do), Action (what YOU did — the longest part), Result (the outcome in numbers + what you learned). Past simple, and "I", not "we".'),
          ex: 'S: Our daily report failed silently for a week.\nT: I had to find the cause and stop it happening again.\nA: I read the logs, found an expired token, and added an error workflow with Telegram alerts.\nR: We haven\'t missed a report since, and I now add alerts to every workflow.' },
        { h: B('تعريف نفسك', '"Tell me about yourself"'),
          p: B('60–90 ثانية: الحاضر (ماذا تفعل)، الماضي (كيف وصلت)، المستقبل (لماذا هذه الوظيفة). ليست قصة حياتك.', '60–90 seconds: present (what you do), past (how you got here), future (why this role). Not your life story.'),
          ex: 'I\'m an automation developer. I started with Python scripts for my family\'s shop, then moved to n8n. I\'d like to join a team where I can automate at a larger scale.' },
        { h: B('نقاط القوة والضعف', 'Strengths and weaknesses'),
          p: B('القوة بمثال: I\'m good at breaking big problems down — for example… والضعف حقيقي ومعه خطة: I used to take on too much; now I estimate tasks and say no earlier.', 'A strength with an example: I\'m good at breaking big problems down — for example… A real weakness with a plan: I used to take on too much; now I estimate tasks and say no earlier.'),
          ex: 'My English writing was weak, so I\'ve been writing all my commits and docs in English for six months.' }
      ],
      practice: [
        B('اكتب 3 قصص STAR: مشكلة صعبة، وخلاف مع زميل، وشيء فشل.', 'Write 3 STAR stories: a hard problem, a disagreement with a colleague, and something that failed.'),
        B('اكتب وسجّل «Tell me about yourself» في 90 ثانية.', 'Write and record "Tell me about yourself" in 90 seconds.'),
        B('اكتب نقطة قوة ونقطة ضعف بأمثلة.', 'Write a strength and a weakness with examples.'),
        B('اكتب 7 جمل بكلمات اليوم عن خبرتك.', 'Write 7 sentences about your experience with today\'s words.')
      ],
      words: ['background', 'responsible for', 'achieve', 'improve', 'challenge', 'strength / weakness', 'collaborate'],
      read: [{ t: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org/behavioral-interview/', what: B('اقرأ قسم «Behavioral interviews» والأسئلة الشائعة.', 'Read the "Behavioral interviews" section and the common questions.') }],
      challenge: B('اطلب من شخص أن يسألك 3 أسئلة سلوك عشوائية، ورد بـ STAR دون ورقة، وسجّل.', 'Have someone ask you 3 random behavioural questions; answer with STAR without notes, and record it.'),
      quiz: [
        { q: B('أطول جزء في STAR:', 'The longest part of STAR:'), o: ['Situation', 'Action', 'Result'], a: 1, why: B('ماذا فعلت أنت.', 'What you did.') },
        { q: B('في قصة STAR، الأفضل أن تقول:', 'In a STAR story, it is better to say:'), o: ['We did everything.', 'I found the cause and added alerts.', 'The team maybe did it.'], a: 1, why: B('دورك أنت.', 'Your own role.') },
        { q: B('«Tell me about yourself» مدته المناسبة:', 'A good length for "Tell me about yourself":'), o: [B('من دقيقة إلى دقيقة ونصف', '60–90 seconds'), B('10 دقائق', '10 minutes'), B('جملة واحدة', 'one sentence')], a: 0, why: B('مختصر ومرتب.', 'Short and structured.') }
      ] },

    { title: B('الجزء التقني', 'The technical round'),
      goal: B('تفكر بصوت عالٍ بالإنجليزية وأنت تحل: تفهم السؤال، وتقول الفكرة، وتكتب، وتختبر، وتتحدث عن الـ complexity.', 'Think aloud in English while solving: understand the question, state the idea, code, test, and discuss complexity.'),
      learn: [
        { h: B('فكّر بصوت عالٍ', 'Think out loud'),
          p: B('1) Let me make sure I understand… (تعيد السؤال). 2) Can I assume…? (افتراضات). 3) My first idea is… (الفكرة). 4) Let me code it. 5) Let me test it with… 6) The time complexity is…', '1) Let me make sure I understand… (restate). 2) Can I assume…? (assumptions). 3) My first idea is… (approach). 4) Let me code it. 5) Let me test it with… 6) The time complexity is…'),
          ex: 'So the input is a sorted list and a target. Can I assume there are no duplicates?\nMy first idea is binary search, which is O(log n).' },
        { h: B('إذا تعثرت', 'If you get stuck'),
          p: B('I\'m stuck on… Could I get a hint? / Let me try a simpler case first. / A brute-force solution would be…, then I\'ll optimise. السكوت أسوأ من «لا أعرف».', 'I\'m stuck on… Could I get a hint? / Let me try a simpler case first. / A brute-force solution would be…, then I\'ll optimise. Silence is worse than saying you\'re stuck.'),
          ex: 'A brute-force solution is O(n²). I think a set can make it O(n).' },
        { h: B('مصطلحات تقنية شائعة', 'Common technical terms'),
          p: B('binary search، sorting algorithm، tree / binary tree، graph، matrix، vector، DBMS / RDBMS.', 'binary search, sorting algorithm, tree / binary tree, graph, matrix, vector, DBMS / RDBMS.'),
          ex: 'I\'d store the rows in a relational database and index the email column.' }
      ],
      practice: [
        B('حل مسألة سهلة (two sum) وسجّل نفسك وأنت تفكر بصوت عالٍ بالـ 6 خطوات.', 'Solve an easy problem (two sum) and record yourself thinking aloud through the 6 steps.'),
        B('اكتب 5 افتراضات يمكن أن تسأل عنها في مسألة.', 'Write 5 assumptions you might ask about in a problem.'),
        B('اشرح binary search في 4 جمل.', 'Explain binary search in 4 sentences.'),
        B('اكتب 3 جمل لحالة التعثر وقلها.', 'Write 3 "if I\'m stuck" sentences and say them.')
      ],
      words: ['tree / binary tree', 'graph (data structure)', 'binary search', 'sorting algorithm', 'matrix', 'vector', 'DBMS / RDBMS'],
      read: [{ lib: 'Exercism', what: B('حل تمريناً واحداً وأنت تكتب تعليقاً بالإنجليزية بتفكيرك قبل الكود.', 'Solve one exercise, writing an English comment with your thinking before the code.') }],
      challenge: B('أجرِ mock interview تقنياً (25 دقيقة) مع صديق أو وحدك بمؤقّت، وسجّل الصوت، واكتب 3 أشياء لتحسينها.', 'Do a 25-minute mock technical interview with a friend or alone with a timer, record the audio, and write 3 things to improve.'),
      quiz: [
        { q: B('أول خطوة في مسألة المقابلة:', 'The first step in an interview problem:'), o: [B('تتأكد أنك فاهم السؤال', 'make sure you understand the question'), B('تكتب الكود مباشرة', 'start coding at once'), B('تسكت', 'stay silent')], a: 0, why: B('restate + assumptions.', 'restate + assumptions.') },
        { q: B('إذا تعثرت:', 'If you get stuck:'), o: ['Stay silent for 5 minutes.', 'Say what you\'re stuck on and try a simpler case.', 'Give up.'], a: 1, why: B('اجعل تفكيرك مسموعاً.', 'Keep your thinking audible.') },
        { q: B('binary search تعمل على:', 'Binary search works on:'), o: [B('قائمة مرتبة', 'a sorted list'), B('أي قائمة', 'any list'), B('نص', 'a string only')], a: 0, why: B('تقسم إلى النصف كل مرة.', 'It halves the search space each time.') }
      ] },

    { title: B('يوم المقابلة', 'Interview day'),
      goal: B('تبدأ المقابلة بـ small talk، وترد على أسئلة الخبرة، وتطرح أسئلتك، وترسل شكراً بعدها.', 'Start with small talk, answer experience questions, ask your own questions, and send a thank-you afterwards.'),
      learn: [
        { h: B('أسئلتك في النهاية', 'Your questions at the end'),
          p: B('What does a typical day look like? / How do you measure success in this role? / What\'s the biggest challenge for the team right now? / What are the next steps? ولا تسأل عن الراتب في أول مقابلة.', 'What does a typical day look like? / How do you measure success in this role? / What\'s the biggest challenge for the team right now? / What are the next steps? Don\'t ask about salary in the first interview.'),
          ex: 'How does the team review code? / How is on-call organised?' },
        { h: B('بريد الشكر', 'The thank-you email'),
          p: B('في اليوم نفسه: شكر، وشيء معيّن أعجبك في الحديث، وجملة بأنك متحمس. 4 سطور.', 'The same day: thanks, one specific thing you liked in the conversation, and a sentence saying you\'re excited. Four lines.'),
          ex: 'Thank you for your time today. I enjoyed hearing about how you use n8n for customer onboarding. I\'m excited about the role and look forward to the next steps.' },
        'g:look forward to + ing'
      ],
      practice: [
        B('اكتب 6 أسئلة ستطرحها في آخر مقابلة.', 'Write 6 questions to ask at the end of an interview.'),
        B('اكتب بريد شكر بعد مقابلة (حقيقية أو متخيَّلة).', 'Write a thank-you email after an interview (real or imagined).'),
        B('اكتب 4 جمل small talk لأول دقيقة في المقابلة.', 'Write 4 small-talk sentences for the first minute of an interview.'),
        B('اكتب «competencies» الخاصة بك: 5 soft skills بمثال لكل واحدة.', 'Write your competencies: 5 soft skills with an example each.')
      ],
      words: ['work experience', 'achievement', 'competencies / soft skills', 'aptitude test', 'technical round / HR round', 'group discussion', 'interviewer'],
      read: [{ lib: 'Microsoft Learn: Career paths', what: B('اختر career path قريباً منك واقرأ المهارات المطلوبة.', 'Pick a career path close to yours and read the required skills.') }],
      challenge: B('أجرِ mock interview كاملة 30 دقيقة (تعريف + STAR + تقني + أسئلتك) وسجّلها، واكتب بريد الشكر.', 'Do a full 30-minute mock interview (introduction + STAR + technical + your questions), record it, and write the thank-you email.'),
      quiz: [
        { q: B('سؤال جيد في آخر المقابلة:', 'A good question at the end of an interview:'), o: ['How much vacation do I get?', 'What does success look like in this role after six months?', 'No questions.'], a: 1, why: B('يُظهر اهتمامك بالعمل.', 'It shows interest in the work.') },
        { q: B('بريد الشكر يُرسل:', 'The thank-you email is sent:'), o: [B('في اليوم نفسه', 'the same day'), B('بعد شهر', 'a month later'), B('لا يُرسل', 'never')], a: 0, why: B('وأنت ما زلت في ذاكرتهم.', 'While you\'re still fresh in their minds.') },
        { q: B('soft skills مثل:', 'Soft skills include:'), o: [B('التواصل والعمل في فريق', 'communication and teamwork'), B('Python', 'Python'), B('SQL', 'SQL')], a: 0, why: B('مهارات شخصية.', 'Personal skills.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. يُفتح الأسبوع 22 عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 22 opens when you score 70% or more.'),
      review: [
        B('CV: فعل قوي + عمل + نتيجة بالأرقام.', 'CV: strong verb + work + a result in numbers.'),
        B('مراحل التوظيف، ورسالة recruiter.', 'The hiring stages, and the recruiter message.'),
        B('STAR، وTell me about yourself، والقوة والضعف.', 'STAR, Tell me about yourself, and strengths and weaknesses.'),
        B('التفكير بصوت عالٍ بالـ 6 خطوات، وماذا تفعل إذا تعثرت.', 'Thinking aloud in 6 steps, and what to say when stuck.'),
        B('أسئلتك في النهاية، وبريد الشكر.', 'Your questions at the end, and the thank-you email.')
      ],
      project: B('جهّز «interview kit» كاملاً بالإنجليزية: CV من صفحة، وcover letter لوظيفة حقيقية، و«Tell me about yourself» مكتوباً ومسجّلاً، و5 قصص STAR، و5 أسئلة تطرحها، وبريد شكر. وأجرِ mock interview مسجّلة 30 دقيقة واكتب تقييمك لنفسك.',
                 'Build a complete English interview kit: a one-page CV, a cover letter for a real job, "Tell me about yourself" written and recorded, 5 STAR stories, 5 questions to ask, and a thank-you email. Do a recorded 30-minute mock interview and write your own evaluation.'),
      test: [
        { q: B('أفضل سطر CV:', 'The best CV line:'), o: ['I was responsible for testing.', 'Added 120 unit tests, raising coverage from 40% to 85%.', 'Testing things.'], a: 1, why: B('فعل ونتيجة بأرقام.', 'A verb and a result with numbers.') },
        { q: B('لا تكتب في الـ CV:', 'In a CV, avoid:'), o: [B('I في أول كل سطر', '"I" at the start of every line'), B('أرقام', 'numbers'), B('أفعال ماضي', 'past verbs')], a: 0, why: B('الأسلوب المختصر.', 'The concise style.') },
        { q: B('internship هي:', 'An internship is:'), o: [B('تدريب في شركة', 'a training period at a company'), B('وظيفة مدير', 'a manager job'), B('امتحان', 'an exam')], a: 0, why: B('غالباً للطلاب والمبتدئين.', 'Usually for students and beginners.') },
        { q: B('ترتيب STAR:', 'The STAR order:'), o: ['Situation, Task, Action, Result', 'Start, Test, Answer, Repeat', 'Story, Time, Action, Reason'], a: 0, why: B('S-T-A-R.', 'S-T-A-R.') },
        { q: B('نقطة ضعف جيدة في المقابلة:', 'A good weakness answer:'), o: ['I have no weaknesses.', 'I used to underestimate tasks; now I break them down and add a buffer.', 'I\'m lazy.'], a: 1, why: B('حقيقية ومعها تحسين.', 'Real, with improvement.') },
        { q: B('أول جملة في المسألة التقنية:', 'The first sentence in a technical problem:'), o: ['Let me make sure I understand the input and output.', 'Here is the code.', 'I don\'t know.'], a: 0, why: B('تتأكد من السؤال.', 'Check the question.') },
        { q: B('«Can I assume the list is sorted?» هذا:', '"Can I assume the list is sorted?" is:'), o: [B('سؤال عن افتراض', 'a question about an assumption'), B('خطأ', 'a mistake'), B('إجابة', 'an answer')], a: 0, why: B('من المهم أن تطرحه.', 'Worth asking.') },
        { q: B('brute-force solution هو:', 'A brute-force solution is:'), o: [B('حل بسيط يجرّب كل شيء', 'a simple solution that tries everything'), B('حل مثالي', 'the perfect solution'), B('خطأ', 'an error')], a: 0, why: B('تحسّنه لاحقاً.', 'Then you optimise.') },
        { q: B('في أول مقابلة لا تسأل عن:', 'In a first interview, don\'t ask about:'), o: [B('الراتب', 'salary'), B('طريقة عمل الفريق', 'how the team works'), B('الخطوات القادمة', 'next steps')], a: 0, why: B('يُناقَش في مرحلة الـ offer.', 'It is discussed at the offer stage.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I look forward to hear from you.', 'I look forward to hearing from you.', 'I looking forward to hear you.'], a: 1, why: B('to + ing.', 'to + -ing.') },
        { q: B('achievement هو:', 'An achievement is:'), o: [B('إنجاز', 'something you accomplished'), B('مهمة يومية', 'a daily task'), B('شهادة', 'a certificate')], a: 0, why: B('نتيجة ملموسة.', 'A tangible result.') },
        { q: B('«Tell me about yourself» ترتيبه:', 'The order for "Tell me about yourself":'), o: [B('الحاضر ← الماضي ← المستقبل', 'present → past → future'), B('الطفولة ← الجامعة', 'childhood → university'), B('الهوايات فقط', 'hobbies only')], a: 0, why: B('يركّز على العمل.', 'Focused on work.') }
      ] }
  ]
};
