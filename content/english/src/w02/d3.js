const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SP } = require('../lib');
module.exports = {
  title: B('الأسماء و a و an و the', 'Nouns and a, an, the'),
  goal: B('تختار بين a و an و the وبين ألا تضع شيئاً، وتعرف الأسماء التقنية التي لا تُجمع.', 'Choose a, an, the or nothing, and know the tech nouns that have no plural.'),
  learn: [
    L(B('سؤالان يحسمان الاختيار', 'Two questions decide it'),
      B('اسأل بالترتيب:\n1. **هل يعرف القارئ أيّ واحد أقصد؟** نعم ← **the**.\n2. لا يعرف، و**الاسم مفرد يُعدّ؟** نعم ← **a** أو **an**. وإلا فلا تضع شيئاً.\n\n- Open **the** file. (الذي نتحدث عنه)\n- Create **a** file. (أيّ ملف)\n- We save files every day. (ملفات عموماً)', 'Ask in this order:\n1. **Does the reader know which one?** Yes → **the**.\n2. No, and **the noun is singular and you can count it?** Yes → **a** or **an**. If not, write nothing.\n\n- Open **the** file. (the one we talk about)\n- Create **a** file. (any file)\n- We save files every day. (files in general)'),
      'Create a file. Give the file a name.',
      B('الاسم المفرد الذي يُعدّ لا يقف وحده أبداً: "Open file" في زر مقبولة لضيق المكان، وفي جملة خطأ.', 'A singular noun you can count never stands alone in a sentence. "Open file" is fine on a button, where space is small, but not in a sentence.')),
    L(B('لا the مع الكلام العام', 'No the when you speak in general'),
      B('العربية تقول «**ال**أمان مهم»، والإنجليزية تقول **Security** is important، من دون the.\n\n- عام: **Passwords** are private.\n- محدد: **The passwords** in this file are old.', 'When you speak about something in general, do not use the: **Security** is important.\n\n- in general: **Passwords** are private.\n- exact ones: **The passwords** in this file are old.'),
      'Backups are important.\nThe backup from Sunday is missing.',
      B('المتحدث بالعربية يضع the أكثر من اللازم. إذا كان المعنى «كل ما هو من هذا النوع» فاحذفها.', 'If you mean "all things of this kind", remove the. Many learners write it too often.')),
    L(B('أسماء لا تُعدّ', 'Nouns you cannot count'),
      B('كلمات تقنية كثيرة ليس لها جمع في الإنجليزية، ولو كانت تُجمع في لغتك:\n\n`information` `software` `feedback` `advice` `code` `equipment`\n\nفلا **a** ولا **s**. «an information» و «softwares» خطأ. قل **some** information.', 'Many tech words have no plural in English, even if they have one in your language:\n\n`information` `software` `feedback` `advice` `code` `equipment`\n\nSo no **a** and no **s**. "an information" and "softwares" are wrong. Say **some** information.'),
      'I need some information.\nThe software is new.\nThanks for your feedback.',
      B('كلمة data تجدها مع is ومع are في الوثائق الحقيقية، وكلاهما مقبول. اختر واحدة والتزم بها.', 'You will see data with is and with are in real documents. Both are accepted. Choose one and keep to it.')),
    L(B('كيف تعدّ ما لا يُعدّ؟', 'How to count them'),
      B('ضع قبلها شيئاً يُعدّ:\n- **a piece of** information / feedback / advice\n- two **lines of** code\n- three software **tools**\n\nوللسؤال عن الكمية: How **many** files? لما يُعدّ، و How **much** space? لما لا يُعدّ.', 'Put something you can count before them:\n- **a piece of** information / feedback / advice\n- two **lines of** code\n- three software **tools**\n\nTo ask about the amount: How **many** files? for things you count, and How **much** space? for things you do not count.'),
      'I have one piece of feedback.\nHow many users are there?\nHow much time do we have?',
      B('time بمعنى الوقت لا تُعدّ: How much time. لكن How many times معناها «كم مرة».', 'time is not countable in How much time. But How many times asks about how often something happened.')),
    L(B('علامات الترقيم الثلاث الأولى', 'Your first three punctuation marks'),
      B('- كل جملة تبدأ بـ **capital letter** وتنتهي بـ **full stop** `.` أو `?`.\n- **I** و الأسماء والأيام واللغات بحرف كبير دائماً: Sunday, English, Python.\n- **comma** `,` بين أشياء متتالية: files, folders and photos.\n- لا مسافة قبل العلامة، ومسافة واحدة بعدها.', '- Every sentence starts with a **capital letter** and ends with a **full stop** `.` or a `?`.\n- **I**, names, days and languages always take a capital: Sunday, English, Python.\n- Use a **comma** `,` between things in a list: files, folders and photos.\n- No space before the mark, one space after it.'),
      'On Sunday, I check the files, the folders and the photos.',
      B('الفاصلة العربية ، ليست الفاصلة الإنجليزية , — غيّر لغة لوحة المفاتيح قبل الكتابة.', 'Two full sentences need a full stop between them, not only a comma: "The app is slow, I close it" is wrong.'))
  ],
  practice: [
    P('ضع a أو an أو the أو لا شيء: Create ___ folder. Put ___ photos of the team in ___ folder. ___ Backups are important.', 'Put a, an, the or nothing: Create ___ folder. Put ___ photos of the team in ___ folder. ___ backups are important.',
      'a (أيّ مجلد)، the (صور محددة: صور الفريق)، the (المجلد نفسه)، لا شيء (كلام عام).', 'a (any folder), the (exact photos: the ones of the team), the (the same folder), nothing (in general).'),
    P('اكتب 5 جمل عامة من دون the تبدأ بـ: Passwords, Backups, Meetings, Bugs, Users.', 'Write 5 general sentences without the. Start with: Passwords, Backups, Meetings, Bugs, Users.',
      'مثل: Meetings are often long. كل جملة عن النوع كله، لا عن شيء محدد.', 'Like: Meetings are often long. Each sentence is about all of them, not about exact ones.'),
    P('قسّم إلى قائمتين، ما يُعدّ وما لا يُعدّ: file, information, bug, software, advice, message, equipment, user, feedback, tool.', 'Make two lists, countable and uncountable: file, information, bug, software, advice, message, equipment, user, feedback, tool.',
      'يُعدّ: file, bug, message, user, tool. لا يُعدّ: information, software, advice, equipment, feedback.', 'Countable: file, bug, message, user, tool. Uncountable: information, software, advice, equipment, feedback.'),
    P('اكتب سؤال الكمية: files / space / users / time / lines of code / feedback.', 'Write how many or how much: files / space / users / time / lines of code / feedback.',
      'How many files, how much space, how many users, how much time, how many lines of code, how much feedback', 'How many files, how much space, how many users, how much time, how many lines of code, how much feedback'),
    P('صحّح الحروف الكبيرة والعلامات: `on sunday i check the files , the photos and the logs`', 'Correct the capitals and the punctuation: `on sunday i check the files , the photos and the logs`',
      'On Sunday, I check the files, the photos and the logs. فيها ثلاثة حروف كبيرة، ونقطة في الآخر.', 'On Sunday, I check the files, the photos and the logs. There are three capital letters and a full stop.'),
    P('افتح صفحة مساعدة إنجليزية وانقل فقرة قصيرة. ضع دائرة حول كل a و an و the واسأل: لماذا هذه؟', 'Open a help page in English and copy one short paragraph. Circle every a, an and the, and ask: why this one?',
      'لكل دائرة سبب من السؤالين في الدرس الأول. واحدة لم تفهم سببها أمر عادي: اكتبها جانباً.', 'Each circle has a reason from the two questions in lesson 1. If one is not clear, that is normal: write it down.')
  ],
  code: [
    { u: B('شيء جديد ثم معروف', 'New, then known'), p: 'Create a ___. Open the ___.' },
    { u: B('ما لا يُعدّ', 'Uncountable'), p: 'I need some ___.\nI have a piece of ___.' }
  ],
  words: [
    W('vowel', 'صوت أو حرف متحرك', 'a, e, i, o or u', 'The word error starts with a vowel.'),
    W('consonant', 'صوت أو حرف ساكن', 'a letter that is not a vowel, like b or t', 'The word file starts with a consonant.'),
    W('capital letter', 'حرف كبير', 'a big letter, like A or B', 'English names start with a capital letter.'),
    W('spelling', 'التهجئة', 'the right letters of a word in the right order', 'Check the spelling of the file name.'),
    W('full stop', 'النقطة في آخر الجملة', 'the mark . at the end of a sentence; period in American English', 'Put a full stop at the end.'),
    W('comma', 'فاصلة', 'the mark , between words or parts of a sentence', 'Put a comma after On Sunday.'),
    W('uncountable', 'لا يُعدّ', 'with no plural, like information', 'The noun advice is uncountable.'),
    W('countable', 'يُعدّ', 'with a singular and a plural, like file and files', 'The noun bug is countable.')
  ],
  drills: [
    FIX('I need an information about the project.', ['I need some information about the project.', 'I need information about the project.', 'I need a piece of information about the project.'], [B('هل information تُعدّ؟', 'Can you count information?'), B('ضع some مكان an.', 'Put some in place of an.')],
      { spot: [SP('informations', 'لا جمع لكلمة information.', 'The word information has no plural.')] }),
    FIX('The security is important for all companies.', ['Security is important for all companies.', 'Security is important for all the companies.'], [B('أمان محدد أم الأمان عموماً؟', 'Is it one exact security, or security in general?'), B('الكلام العام من دون the.', 'In general, there is no the.')]),
    FIX('How much users are online?', ['How many users are online?'], [B('هل users تُعدّ؟', 'Can you count users?'), B('ما يُعدّ يأخذ many.', 'Things you count take many.')]),
    FIX('on sunday, i send a report to sara.', ['On Sunday, I send a report to Sara.'], [B('الجملة تحتاج إلى أربعة حروف كبيرة.', 'The sentence needs four capital letters.'), B('أول الجملة، واليوم، و I، واسم الشخص.', 'The first word, the day, I, and the name of the person.')],
      { strict: 1, task: B('صحّح الحروف الكبيرة في هذه الجملة. هنا تُحسب الحروف والعلامات.', 'Correct the capital letters in this sentence. Here the letters and the punctuation count.') }),
    SAY('Thanks for your feedback on the software.')
  ],
  read: [
    R('Cambridge Grammar — Nouns: countable and uncountable', 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable', 'اقرأ أول قسمين، وانقل 5 أسماء لا تُعدّ.', 'Read the first two sections and copy 5 uncountable nouns.'),
    R('Cambridge Dictionary — information', 'https://dictionary.cambridge.org/dictionary/english/information', 'ابحث عن الرمز [ U ] بجانب الكلمة: معناه uncountable.', 'Find [ U ] next to the word: it means uncountable.'),
    R('Cambridge Dictionary — software', 'https://dictionary.cambridge.org/dictionary/english/software', 'الرمز نفسه، ثم اقرأ مثالين.', 'Find the same sign, then read two examples.')
  ],
  challenge: B('خذ صفحة «week-01-english.txt» من الأسبوع الماضي، وراجع كل اسم فيها بالسؤالين. كم خطأ وجدت في a و an و the؟', 'Take your page week-01-english.txt from last week. Check every noun with the two questions. How many mistakes with a, an and the did you find?'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['She gave me some good advice.', 'She gave me a good advice.', 'She gave me some good advices.', 'She gave me an advice good.'],
      B('advice لا تُعدّ: لا a ولا s. ولتعدّها قل a piece of advice.', 'advice is uncountable: no a and no s. To count it, say a piece of advice.')),
    Q(B('عندك ملفات كثيرة وتطلب واحداً، أيّ واحد. تقول:', 'There are many files and any one is fine. You say:'), ['Send me a file, please.', 'Send me the file, please.', 'Send me file, please.', 'Send me an file, please.'],
      B('لا يهم أيّ ملف، فالقارئ لا يعرف واحداً بعينه: a. و file يبدأ بصوت ساكن.', 'Any file is fine, so the reader does not know an exact one: a. And file starts with a consonant sound.')),
    Q(B('أيّ جملة تتحدث عن كل كلمات المرور عموماً؟', 'Which sentence is about all passwords in general?'), ['Passwords are private.', 'The passwords are private.', 'The password is private.', 'These passwords are private.'],
      B('الجمع من دون the يعني النوع كله. أما the و these فتشيران إلى كلمات محددة.', 'A plural without the means all of them. With the or these, we talk about exact ones.')),
    Q(B('How ___ space do we have on the server?', 'How ___ space do we have on the server?'), ['much', 'many', 'some', 'a'],
      B('space هنا مساحة لا تُعدّ، فنسأل بـ much. وللملفات نسأل بـ many.', 'Here space is not countable, so we ask with much. For files we ask with many.')),
    Q(B('كيف تقول إن لديك ملاحظتين على التصميم؟', 'How do you say that you have 2 comments on a design, with the word feedback?'), ['I have two pieces of feedback.', 'I have two feedbacks.', 'I have two feedback.', 'I have a two feedback.'],
      B('feedback لا تُعدّ ولا تُجمع، فنعدّ pieces.', 'feedback is not countable and has no plural, so we count the pieces.')),
    Q(B('أيّ جملة مكتوبة بعلامات صحيحة؟', 'Which sentence has the right punctuation?'), ['The app is slow. I close it.', 'The app is slow, I close it.', 'The app is slow . I close it .', 'the app is slow. i close it.'],
      B('جملتان كاملتان تفصل بينهما نقطة لا فاصلة، ولا مسافة قبل النقطة.', 'Two full sentences have a full stop between them, not a comma, and there is no space before the full stop.')),
    T(B('أكمل بكلمة واحدة: Create a folder. Then open ___ folder.', 'Complete with one word: Create a folder. Then open ___ folder.'), ['the', 'this', 'that'],
      B('المجلد صار معروفاً بعد الجملة الأولى، فنستخدم the.', 'After the first sentence we know which folder, so we use the.')),
    T(B('أكمل بكلمة واحدة: two ___ of code (سطران)', 'Complete with one word: two ___ of code (one row each)'), ['lines'],
      B('code لا تُعدّ، فنعدّ الأسطر: two lines of code.', 'code is not countable, so we count the lines: two lines of code.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['I', 'need', 'a piece of', 'information', 'about the server.'],
      B('الفاعل ثم الفعل، ثم a piece of قبل الاسم الذي لا يُعدّ، ثم about وموضوعه.', 'The subject, the verb, a piece of before the uncountable noun, then about and the topic.'))
  ]
};
