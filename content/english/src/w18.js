// Week 18 — Pronunciation and intonation.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'B1 → B2',
  title: B('النطق والتنغيم', 'Pronunciation and intonation'),
  goal: B('تنطق مصطلحات العمل بشكل صحيح ويفهمك الآخرون من المرة الأولى: الضغط على المقطع الصحيح، والأصوات التي تختلط على العرب، والرموز التقنية، ونغمة الجملة، والكلام المتصل.',
          'Pronounce work terms correctly and be understood the first time: stressing the right syllable, the sounds Arabic speakers mix up, technical symbols, sentence intonation, and connected speech.'),
  days: [
    { title: B('الضغط على المقطع', 'Word stress'),
      goal: B('تضع الضغط على المقطع الصحيح في كلمات العمل، وتعرف أن الضغط يغيّر المعنى أحياناً.', 'Put the stress on the right syllable in work words, and know that stress sometimes changes the meaning.'),
      learn: [
        { h: B('الضغط يُحدث فرقاً', 'Stress matters'),
          p: B('إذا كان الضغط خاطئاً، فقد لا تُفهم الكلمة حتى لو كانت الأصوات صحيحة. dePLOY وليس DEploy، deVELoper، ALgorithm، aNALysis، DAta أو DAYta.', 'With the wrong stress, a word may not be understood even if the sounds are right. dePLOY, not DEploy; deVELoper; ALgorithm; aNALysis; DAta or DAYta.'),
          ex: 'deVELoper   ALgorithm   configuRAtion\nauthentiCAtion   inFRAstructure   enVIronment' },
        { h: B('اسم أم فعل', 'Noun or verb'),
          p: B('في كلمات ينتقل الضغط: REcord (اسم) / reCORD (فعل)، PROgress / proGRESS، OBject / obJECT، PERmit / perMIT، INcrease / inCREASE.', 'In some words the stress moves: REcord (noun) / reCORD (verb), PROgress / proGRESS, OBject / obJECT, PERmit / perMIT, INcrease / inCREASE.'),
          ex: 'We need to reCORD the call. The REcord is in the database.' },
        { h: B('استمع في القاموس', 'Check in the dictionary'),
          p: B('في Cambridge وOxford توجد علامة ˈ قبل المقطع المضغوط: /dɪˈplɔɪ/. واضغط على صوت US وقلّده 3 مرات.', 'Cambridge and Oxford put ˈ before the stressed syllable: /dɪˈplɔɪ/. Click the US audio and copy it three times.'),
          ex: '/ˈæl.ɡə.rɪ.ðəm/  →  AL-go-ri-thm' }
      ],
      practice: [
        B('اكتب 15 كلمة من كلمات العمل وضع خطاً تحت المقطع المضغوط، وتأكد من القاموس.', 'Write 15 work words, underline the stressed syllable, and check in a dictionary.'),
        B('قل 5 أزواج اسم/فعل بصوت عالٍ وسجّلها.', 'Say 5 noun/verb pairs out loud and record them.'),
        B('اكتب 7 جمل بكلمات اليوم.', 'Write 7 sentences with today\'s words.'),
        B('استمع إلى كلمة developer في YouGlish من 5 متحدثين وقلّدهم.', 'Hear "developer" from 5 speakers on YouGlish and copy them.')
      ],
      words: ['synonym / antonym', 'prefix / suffix', 'idiom', 'slang / jargon', 'formal / informal', 'active voice', 'passive voice'],
      read: [{ lib: 'Cambridge Dictionary', what: B('ابحث عن 10 كلمات من كلمات العمل واستمع إلى النطق الأمريكي وانظر إلى علامة الضغط.', 'Look up 10 work words, listen to the US pronunciation and find the stress mark.') }],
      challenge: B('سجّل نفسك وأنت تقول 20 مصطلحاً تقنياً، وقارن بالقاموس، وصحّح 5 كنت تنطقها خطأً.', 'Record yourself saying 20 technical terms, compare with the dictionary, and fix 5 you were saying wrong.'),
      quiz: [
        { q: B('الضغط في developer على:', 'The stress in developer is on:'), o: ['DE-', '-VEL-', '-ER'], a: 1, why: B('deVELoper.', 'deVELoper.') },
        { q: B('record كفعل تُنطق:', 'record as a verb is pronounced:'), o: ['REcord', 'reCORD', 'RECORD'], a: 1, why: B('الفعل الضغط على الآخر.', 'The verb stresses the second syllable.') },
        { q: B('علامة ˈ في القاموس معناها:', 'The ˈ mark in a dictionary means:'), o: [B('المقطع الذي بعدها مضغوط', 'the next syllable is stressed'), B('حرف ساكن صامت', 'a silent letter'), B('نهاية الكلمة', 'the end of the word')], a: 0, why: B('primary stress.', 'primary stress.') }
      ] },

    { title: B('الأصوات التي تختلط', 'Sounds that get mixed up'),
      goal: B('تفرّق بين p/b وv/f وth، وبين الكلمات المتشابهة في الشكل أو الصوت.', 'Tell p/b, v/f and th apart, and distinguish words that look or sound alike.'),
      learn: [
        'g:p و b / v و f',
        { h: B('th', 'The th sounds'),
          p: B('th لها صوتان: /θ/ مهموس مثل «ث» (think، thread، method)، و/ð/ مجهور مثل «ذ» (the، this، that). لا تنطقها s أو z أو t.', 'th has two sounds: voiceless /θ/ (think, thread, method) and voiced /ð/ (the, this, that). Don\'t say it as s, z or t.'),
          ex: 'three threads   /θriː θredz/\nthis method      /ðɪs ˈmeθ.əd/' },
        { h: B('كلمات تختلط في النطق', 'Words that sound alike'),
          p: B('quite /kwaɪt/ (جداً) و quiet /ˈkwaɪ.ət/ (هادئ)، breath /breθ/ (اسم) و breathe /briːð/ (فعل)، lead /liːd/ (يقود) و led /led/ (ماضٍ).', 'quite /kwaɪt/ and quiet /ˈkwaɪ.ət/, breath /breθ/ (noun) and breathe /briːð/ (verb), lead /liːd/ (to guide) and led /led/ (past).'),
          ex: 'The office is quiet, and the build was quite fast.' }
      ],
      practice: [
        B('قل 10 أزواج p/b وv/f بصوت عالٍ (pug/bug، vile/file، very/ferry).', 'Say 10 p/b and v/f pairs out loud (pug/bug, vile/file, very/ferry).'),
        B('قل 10 كلمات بـ th وسجّلها: thread، method، authentication، the، this…', 'Say 10 th words and record them: thread, method, authentication, the, this…'),
        B('اكتب جملة لكل زوج من كلمات اليوم توضّح الفرق.', 'Write a sentence for each pair in today\'s words that shows the difference.'),
        B('اطلب من شخص أن يستمع إليك وأنت تقول «bug» و«pug» عشوائياً ويخبرك أيّهما قلت.', 'Ask someone to listen as you say "bug" and "pug" in random order and tell you which you said.')
      ],
      words: ['through / threw', 'quite / quiet', 'breath / breathe', 'lead / led', 'raw / roar', 'bear / bare', 'dearth / death'],
      read: [{ lib: 'Rachel\'s English (YouTube)', what: B('شاهد فيديو عن صوت «th» وقلّد التمارين.', 'Watch a video about the "th" sound and copy the exercises.') }],
      challenge: B('اقرأ فقرة تقنية فيها p وb وv وf وth بكثرة وسجّلها، ثم استمع إليها بعد يوم وعلّم الأصوات الخاطئة.', 'Read a technical paragraph full of p, b, v, f and th and record it; listen the next day and mark the wrong sounds.'),
      quiz: [
        { q: B('bug تبدأ بـ:', 'bug starts with:'), o: ['/b/', '/p/', '/f/'], a: 0, why: B('/b/ مجهور، الأحبال الصوتية تهتز.', '/b/ is voiced; the vocal cords vibrate.') },
        { q: B('th في method تُنطق مثل:', 'th in method sounds like:'), o: [B('ث', 'the sound in "think"'), B('س', 's'), B('ت', 't')], a: 0, why: B('/θ/.', '/θ/.') },
        { q: B('«The room is ___» (هادئ):', '"The room is ___" (not noisy):'), o: ['quite', 'quiet', 'quit'], a: 1, why: B('quiet = هادئ.', 'quiet = not noisy.') }
      ] },

    { title: B('الرموز والمصطلحات الصعبة', 'Symbols and tricky terms'),
      goal: B('تنطق الرموز والمصطلحات التي كثيراً ما تُنطق خطأً: queue، suite، sudo، cache، GUI، SQL.', 'Pronounce symbols and commonly mispronounced terms: queue, suite, sudo, cache, GUI, SQL.'),
      learn: [
        { h: B('مصطلحات تُنطق خطأً', 'Often-mispronounced terms'),
          p: B('queue = /kjuː/ مثل حرف Q. suite = /swiːt/ مثل sweet. cache = /kæʃ/ مثل cash. sudo = /ˈsuː.duː/. GUI = /ˈɡuː.i/. SQL = S-Q-L أو sequel. Linux = /ˈlɪn.əks/. char = /tʃɑːr/ أو /kɛər/.', 'queue = /kjuː/ like the letter Q. suite = /swiːt/ like sweet. cache = /kæʃ/ like cash. sudo = /ˈsuː.duː/. GUI = /ˈɡuː.i/. SQL = S-Q-L or "sequel". Linux = /ˈlɪn.əks/.'),
          ex: 'The job is in the queue.\nClear the cache.\nRun the test suite.' },
        { h: B('اقرأ الرموز', 'Reading symbols'),
          p: B('@ at، # hash، / slash، \\ backslash، . dot، _ underscore، - dash/hyphen، ~ tilde، | pipe، & ampersand، ! bang/exclamation.', '@ at, # hash, / slash, \\ backslash, . dot, _ underscore, - dash/hyphen, ~ tilde, | pipe, & ampersand, ! bang/exclamation.'),
          ex: 'my_app.config.js  → my underscore app dot config dot J-S\nhttps://api.site.com/v2 → H-T-T-P-S colon slash slash api dot site dot com slash v two' },
        { h: B('الصوت والنص', 'Speech and text'),
          p: B('text-to-speech يحوّل النص إلى صوت، وspeech recognition يحوّل الصوت إلى نص، وOCR يقرأ الكلام من الصور.', 'text-to-speech turns text into voice, speech recognition turns voice into text, and OCR reads text from images.'),
          ex: 'We use speech recognition to create a transcript of each call.' }
      ],
      practice: [
        B('قل 10 مصطلحات من القائمة بصوت عالٍ واستمع إليها من YouGlish.', 'Say 10 terms from the list out loud and hear them on YouGlish.'),
        B('اقرأ بصوت عالٍ 3 URLs و3 مسارات ملفات وعنواني بريد.', 'Read out loud 3 URLs, 3 file paths and 2 email addresses.'),
        B('اكتب 7 جمل بكلمات اليوم.', 'Write 7 sentences with today\'s words.'),
        B('جرّب أداة text-to-speech على جملة إنجليزية وقارن نطقها بنطقك.', 'Try a text-to-speech tool on an English sentence and compare it with your pronunciation.')
      ],
      words: ['queue', 'width / height', 'sudo', 'spam / eggs', 'OCR', 'text-to-speech', 'speech recognition'],
      read: [{ lib: 'Forvo', what: B('ابحث عن 5 مصطلحات تقنية واستمع إلى نطقها من متحدثين أصليين.', 'Look up 5 technical terms and hear native speakers pronounce them.') }],
      challenge: B('اقرأ بصوت عالٍ إعدادات مشروعك (URLs، مسارات، أسماء متغيّرات) كأنك تمليها على زميل بالهاتف.', 'Read your project settings out loud (URLs, paths, variable names) as if dictating them to a teammate on the phone.'),
      quiz: [
        { q: B('queue تُنطق مثل:', 'queue is pronounced like:'), o: [B('حرف Q', 'the letter Q'), B('كيو-يو', '"kyoo-yoo"'), B('كوي', '"kwee"')], a: 0, why: B('/kjuː/.', '/kjuː/.') },
        { q: B('cache تُنطق مثل:', 'cache is pronounced like:'), o: ['cash', 'catch', 'cake'], a: 0, why: B('/kæʃ/.', '/kæʃ/.') },
        { q: B('_ اسمها:', '_ is called:'), o: ['underscore', 'dash', 'hyphen'], a: 0, why: B('underscore.', 'underscore.') }
      ] },

    { title: B('نغمة الجملة', 'Sentence stress and intonation'),
      goal: B('تضغط على الكلمات المهمة في الجملة، وتستخدم النغمة الصاعدة والهابطة بشكل صحيح.', 'Stress the important words in a sentence and use rising and falling intonation correctly.'),
      learn: [
        { h: B('الكلمات المهمة يُضغط عليها', 'Content words get the stress'),
          p: B('الأسماء والأفعال والصفات والأرقام يُضغط عليها، والكلمات الصغيرة (a، the، to، of) تُقال بسرعة وخفة. The BUILD FAILED on the STAGING SERVER.', 'Nouns, verbs, adjectives and numbers are stressed; small words (a, the, to, of) are quick and light. The BUILD FAILED on the STAGING SERVER.'),
          ex: 'I DIDN\'T say he BROKE it. (the meaning changes with the stressed word)\nWe need it by FRIDAY, not Monday.' },
        { h: B('النغمة', 'Intonation'),
          p: B('في سؤال yes/no تصعد النغمة ↗: Is it ready? ↗. وسؤال wh- والجمل العادية تهبط ↘: Where\'s the log? ↘. وفي القوائم: كل بند صاعد والأخير هابط.', 'Yes/no questions rise ↗: Is it ready? ↗. Wh- questions and statements fall ↘: Where\'s the log? ↘. Lists: every item rises, the last one falls.'),
          ex: 'We need Python ↗, Docker ↗, and Postgres ↘.' },
        { h: B('كيف تُنطق مصطلحات القواعد', 'Saying grammar terms'),
          p: B('CONditional، reLAtive CLAUSE، compArative، suPERlative، agreement، TRANscript، MIcrophone.', 'conDItional, RElative clause, comPArative, suPERlative, aGREEment, TRANscript, MIcrophone.'),
          ex: 'This sentence has a RElative clause.' }
      ],
      practice: [
        B('خذ 5 جمل من stand-up الخاص بك وضع خطاً تحت الكلمات المضغوطة وقلها.', 'Take 5 sentences from your stand-up, underline the stressed words and say them.'),
        B('قل 5 أسئلة yes/no و5 wh- بالنغمة الصحيحة وسجّلها.', 'Say 5 yes/no and 5 wh- questions with the right intonation and record them.'),
        B('قل قائمة من 4 أدوات بالنغمة الصحيحة.', 'Say a list of 4 tools with the right intonation.'),
        B('قل «I didn\'t say he broke it» 4 مرات بضغط مختلف واكتب المعنى كل مرة.', 'Say "I didn\'t say he broke it" 4 times with different stress and write the meaning each time.')
      ],
      words: ['microphone input', 'transcript', 'comparative / superlative', 'relative clause', 'conditional', 'subject-verb agreement', 'run-on sentence'],
      read: [{ lib: 'BBC Learning English (YouTube)', what: B('ابحث عن فيديو عن «intonation» أو «sentence stress» وقلّد الأمثلة.', 'Find a video about "intonation" or "sentence stress" and copy the examples.') }],
      challenge: B('سجّل نفسك وأنت تقرأ transcript لدقيقة من فيديو تقني بنغمة المتحدث نفسها، وقارن بين الاثنين.', 'Record yourself reading a one-minute transcript of a tech video with the speaker\'s intonation, and compare the two.'),
      quiz: [
        { q: B('في «The build failed on staging»، الكلمات المضغوطة:', 'In "The build failed on staging", the stressed words are:'), o: ['build, failed, staging', 'the, on', 'The, on, build'], a: 0, why: B('الكلمات التي تحمل المعنى.', 'The content words.') },
        { q: B('«Is it ready?» النغمة:', 'The intonation of "Is it ready?":'), o: [B('صاعدة ↗', 'rising ↗'), B('هابطة ↘', 'falling ↘'), B('ثابتة', 'flat')], a: 0, why: B('سؤال yes/no.', 'A yes/no question.') },
        { q: B('«Where is the log?» النغمة:', 'The intonation of "Where is the log?":'), o: [B('هابطة ↘', 'falling ↘'), B('صاعدة ↗', 'rising ↗'), B('صاعدة جداً', 'very high')], a: 0, why: B('سؤال wh-.', 'A wh- question.') }
      ] },

    { title: B('الكلام المتصل والراحة', 'Connected speech and wellbeing'),
      goal: B('تفهم الكلام المتصل وتستخدمه (gonna، wanna، lemme)، وتتحدث عن التعب والراحة في العمل.', 'Understand and use connected speech (gonna, wanna, lemme), and talk about tiredness and rest at work.'),
      learn: [
        { h: B('الكلام المتصل', 'Connected speech'),
          p: B('في الكلام السريع: going to ← gonna، want to ← wanna، let me ← lemme، did you ← didja، what are you ← whatcha. افهمها عندما تسمعها، واكتبها كاملة في العمل.', 'In fast speech: going to → gonna, want to → wanna, let me → lemme, did you → didja, what are you → whatcha. Understand them when you hear them; write them in full at work.'),
          ex: '"Lemme check the logs." = Let me check the logs.\n"Whatcha working on?" = What are you working on?' },
        'g:feel good و feel well',
        { h: B('التعب والراحة', 'Tiredness and rest'),
          p: B('I\'m exhausted. / I need a short break. / I\'m a bit stressed about the release. / I have a headache, I\'ll log off early. / Let\'s take five.', 'I\'m exhausted. / I need a short break. / I\'m a bit stressed about the release. / I have a headache, I\'ll log off early. / Let\'s take five.'),
          ex: 'I\'ve been coding for 4 hours; I\'m going to stretch and take a break.' }
      ],
      practice: [
        B('استمع إلى فيديو غير رسمي والتقط 5 أمثلة على الكلام المتصل واكتبها كاملة.', 'Listen to an informal video, catch 5 examples of connected speech and write them in full.'),
        B('قل 5 جمل بـ gonna/wanna/lemme بسرعة طبيعية.', 'Say 5 sentences with gonna/wanna/lemme at natural speed.'),
        B('اكتب رسالة لمديرك بأنك متعب وتحتاج إلى المغادرة مبكراً، بأدب.', 'Write a polite message to your manager saying you\'re unwell and need to finish early.'),
        B('اكتب 4 جمل بـ feel good / feel well / feel better.', 'Write 4 sentences with feel good / feel well / feel better.')
      ],
      words: ['sentence fragment', 'stretch', 'take a break', 'headache', 'tired / exhausted', 'stress / stressed', 'exercise / work out'],
      read: [{ lib: 'ELSA Speak', what: B('جرّب تمرين نطق مجانياً واحداً على أصوات صعبة عليك.', 'Try one free pronunciation exercise on sounds that are hard for you.') }],
      challenge: B('سجّل «فويس نوت» مدتها دقيقة لزميل متخيَّل عن يومك (فيها gonna وwanna بشكل طبيعي)، ثم اكتبها بالإنجليزية الرسمية.', 'Record a one-minute voice note to an imagined teammate about your day (using gonna and wanna naturally), then write it in formal English.'),
      quiz: [
        { q: B('gonna معناها:', 'gonna means:'), o: ['going to', 'got a', 'go now'], a: 0, why: B('في الكلام السريع.', 'In fast speech.') },
        { q: B('في بريد العمل تكتب:', 'In a work email you write:'), o: ['I\'m gonna send it.', 'I\'m going to send it.', 'Im gona send it.'], a: 1, why: B('اكتب كامل في الكتابة.', 'Write it in full.') },
        { q: B('اختر الصحيح إذا كنت مريضاً:', 'If you are ill:'), o: ['I don\'t feel good at coding.', 'I don\'t feel well today.', 'I don\'t feel goodly.'], a: 1, why: B('well = صحة.', 'well = health.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 19 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 19 opens when you score 70% or more.'),
      review: [
        B('الضغط على المقطع: deVELoper، ALgorithm، REcord/reCORD.', 'Word stress: deVELoper, ALgorithm, REcord/reCORD.'),
        B('p/b، v/f، وth بصوتين، والكلمات المتشابهة.', 'p/b, v/f, the two th sounds, and look-alike words.'),
        B('queue، suite، cache، sudo، وقراءة الرموز والـ URLs.', 'queue, suite, cache, sudo, and reading symbols and URLs.'),
        B('الكلمات المهمة يُضغط عليها، والنغمة صاعدة لـ yes/no وهابطة لـ wh-.', 'Content words are stressed; intonation rises for yes/no and falls for wh-.'),
        B('gonna / wanna / lemme في الاستماع، وكاملة في الكتابة.', 'gonna / wanna / lemme when listening, in full when writing.')
      ],
      project: B('أجرِ «pronunciation check» لنفسك: سجّل قراءة 3 دقائق لنص تقني (README أو توثيق) فيه 30 مصطلحاً، وأنشئ قائمة بالكلمات التي كانت خاطئة وصحّحها من القاموس، وسجّل مرة أخرى بعد 3 أيام وقارن بين التسجيلين. وسجّل أيضاً stand-up بالنغمة الصحيحة.',
                 'Do a pronunciation check on yourself: record a 3-minute reading of a technical text (a README or docs) containing 30 terms, list the words you got wrong and correct them with a dictionary, record again after 3 days and compare. Also record a stand-up with the right intonation.'),
      test: [
        { q: B('الضغط في algorithm على:', 'The stress in algorithm is on:'), o: ['AL-', '-GO-', '-RI-'], a: 0, why: B('ALgorithm.', 'ALgorithm.') },
        { q: B('progress كفعل:', 'progress as a verb:'), o: ['PROgress', 'proGRESS', 'PROGRESS'], a: 1, why: B('الفعل على التاني.', 'The verb stresses the second syllable.') },
        { q: B('في «file» أول صوت:', 'The first sound in "file":'), o: ['/f/', '/v/', '/p/'], a: 0, why: B('f مهموس.', 'f is voiceless.') },
        { q: B('th في «this» تُنطق مثل:', 'th in "this" sounds like:'), o: [B('ذ', 'the sound in "that"'), B('ز', 'z'), B('د', 'd')], a: 0, why: B('/ð/ مجهور.', 'voiced /ð/.') },
        { q: B('breathe (فعل) تُنطق:', 'breathe (verb) is pronounced:'), o: ['/briːð/', '/breθ/', '/brɪθ/'], a: 0, why: B('الفعل بـ ee وذ.', 'The verb has a long ee and a voiced th.') },
        { q: B('suite تُنطق مثل:', 'suite is pronounced like:'), o: ['sweet', 'suit', 'site'], a: 0, why: B('/swiːt/.', '/swiːt/.') },
        { q: B('~ اسمها:', '~ is called:'), o: ['tilde', 'dash', 'pipe'], a: 0, why: B('tilde.', 'tilde.') },
        { q: B('في «We need it by FRIDAY»، التركيز على:', 'In "We need it by FRIDAY", the focus is on:'), o: [B('الموعد', 'the day'), B('we', 'we'), B('it', 'it')], a: 0, why: B('الكلمة المضغوطة = المهمة.', 'The stressed word is the important one.') },
        { q: B('قايمة «Python, Docker, and Postgres» النغمة:', 'The intonation of "Python, Docker, and Postgres":'), o: [B('صاعدة ثم هابطة في النهاية', 'rising, then falling on the last item'), B('هابطة كلها', 'falling throughout'), B('صاعدة كلها', 'rising throughout')], a: 0, why: B('القائمة تنتهي بهبوط.', 'A list ends with a fall.') },
        { q: B('«Lemme check» معناها:', '"Lemme check" means:'), o: ['Let me check.', 'Lemon check.', 'Leave me check.'], a: 0, why: B('let me.', 'let me.') },
        { q: B('speech recognition تقوم بـ:', 'speech recognition:'), o: [B('تحوّل الصوت إلى نص', 'turns speech into text'), B('تحوّل النص إلى صوت', 'turns text into speech'), B('تترجم', 'translates')], a: 0, why: B('عكس text-to-speech.', 'The opposite of text-to-speech.') },
        { q: B('«Let\'s take five» معناها:', '"Let\'s take five" means:'), o: [B('نرتاح 5 دقائق', 'let\'s have a five-minute break'), B('نأخذ 5 مهام', 'let\'s take 5 tasks'), B('نغادر الساعة 5', 'let\'s leave at 5')], a: 0, why: B('استراحة قصيرة.', 'A short break.') }
      ] }
  ]
};
