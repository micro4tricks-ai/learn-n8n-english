// English week 1 — the A2 starting week for developers: short error messages, buttons and instructions,
// words in your code, your workday in the present simple, and asking for help.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o, a, why });
module.exports = {
  level: 'A2',
  title: B('أول خطوة: أخطاء قصيرة وأفعال الكمبيوتر وجمل بسيطة', 'First steps: short errors, computer verbs and simple sentences'),
  goal: B('أسبوع البداية: تفهم رسايل الخطأ القصيرة والأزرار والتعليمات، وتسمّي الحاجات في كودك، وتتكلم عن يومك في الشغل، وتطلب مساعدة بأدب.',
          'The starting week: understand short error messages, buttons and instructions, name things in your code, talk about your workday, and ask for help politely.'),
  days: [
    { title: B('رسايل الخطأ القصيرة', 'Short error messages'),
      goal: B('تقرا رسالة خطأ قصيرة وتفهم المشكلة في إيه.', 'Read a short error message and understand what the problem is.'),
      learn: [
        L(B('النوع الأول وبعدين الرسالة', 'The type first, then the message'),
          B('رسايل كتير بتبدأ بنوع المشكلة وبعده نقطتين: **Error:** أو **Warning:**. الـ error يعني حاجة وقفت، والـ warning تنبيه والبرنامج غالبًا مكمّل.', 'Many messages start with the kind of problem and a colon: **Error:** or **Warning:**. An error means something stopped. A warning tells you to be careful, and the program often continues.'),
          'Error: File not found\nWarning: Your password is weak'),
        L(B('تلات أشكال بتتكرر', 'Three patterns you will see a lot'),
          B('**… not found** يعني الحاجة مش موجودة. **Invalid …** يعني القيمة غلط. **Missing …** يعني حاجة ناقصة.', '**… not found** means the thing is not there. **Invalid …** means the value is wrong. **Missing …** means something that you need is not there.'),
          'User not found\nInvalid email\nMissing password'),
        L(B('is وare في الرسايل', 'is and are in messages'),
          B('الرسالة الكاملة فيها فعل to be: **is** للمفرد و**are** للجمع. وللنفي **is not (isn\'t)**.', 'A full message has the verb to be: **is** for one thing and **are** for more than one. The negative is **is not (isn\'t)**.'),
          'The file is empty.\nTwo fields are empty.\nThe password is not correct.'),
        L(B('لما تكون مش مسموح لك', 'When you are not allowed'),
          B('**Access denied** أو **Permission denied** يعني مش مسموح لك تفتح الحاجة دي أو تغيّرها. اسأل صاحب الملف أو المدير عن الصلاحية.', '**Access denied** or **Permission denied** means you are not allowed to open or change this thing. Ask the owner or your manager for permission.'),
          'Permission denied: report.csv')
      ],
      practice: [
        B('اكتب 5 رسايل خطأ شفتها قبل كده، وتحت كل واحدة معناها بالعربي.', 'Write 5 error messages you have seen, with the Arabic meaning under each one.'),
        B('حط خط تحت نوع المشكلة (Error أو Warning) في كل رسالة.', 'Underline the kind of problem (Error or Warning) in each message.'),
        B('اكتب 5 جمل بـ is أو are عن مشكلة: The file is… ، The fields are…', 'Write 5 sentences with is or are about a problem: The file is…, The fields are…'),
        B('اكتب رسالة قصيرة لكل حالة: ملف مش موجود، إيميل غلط، باسورد ناقص.', 'Write a short message for each case: a file that is not there, a wrong email, a password that is not typed.'),
        B('اقرا رسايلك بصوت عالي 3 مرات.', 'Read your messages aloud 3 times.'),
        B('اعمل قايمة كلمات شخصية بكلمات اليوم وجملة لكل كلمة.', 'Make your own word list with today\'s words and one sentence for each.')
      ],
      code: [
        { u: B('رسايل قصيرة', 'Short messages'), p: 'Error: File not found\nError: Invalid email\nError: Missing password' },
        { u: B('اشرح المشكلة في جملتين', 'Explain the problem in two sentences'), p: 'I see an error.\nThe error says: "___".' }
      ],
      words: [
        W('error', 'خطأ', 'something that is wrong', 'I see an error on the screen.'),
        W('warning', 'تحذير', 'a message that tells you to be careful', 'This warning is about your password.'),
        W('crash', 'البرنامج يقع فجأة', 'to stop working suddenly', 'The app can crash on old phones.'),
        W('missing', 'ناقص', 'not there when you need it', 'The file is missing.'),
        W('invalid', 'مش صالح', 'wrong and not accepted', 'This email is invalid.'),
        W('not found', 'مش موجود', 'the thing you asked for is not there', 'Page not found.'),
        W('denied', 'مرفوض', 'not allowed', 'Access is denied.')
      ],
      read: [{ t: 'Python Tutorial — Errors and Exceptions', url: 'https://docs.python.org/3/tutorial/errors.html', what: B('اقرا أول جزء بس (Syntax Errors) وشوف شكل الرسالة.', 'Read only the first part (Syntax Errors) and look at the shape of the message.') }],
      challenge: B('خد 3 رسايل خطأ من جهازك واشرح كل واحدة لصاحبك في جملتين.', 'Take 3 error messages from your computer and explain each one to a friend in two sentences.'),
      quiz: [
        Q(B('«File not found» معناها:', '"File not found" means:'),
          [B('الملف فاضي من جوه', 'The file has nothing inside'), B('الملف مش موجود', 'The file is not there'), B('الملف كبير جدًا', 'The file is much too big'), B('الملف اتحفظ خلاص', 'The file is saved now')], 1,
          B('not found = البرنامج دوّر عليه وملقاهوش.', 'not found = the program looked for it and could not find it.')),
        Q(B('«Invalid email» معناها:', '"Invalid email" means:'),
          [B('الإيميل لسه موصلش', 'The email did not arrive yet'), B('الإيميل مكتوب غلط', 'The email is not correct'), B('الإيميل مهم ومستعجل', 'The email is important and urgent'), B('الإيميل اتبعت مرتين', 'The email was sent two times')], 1,
          B('invalid = القيمة غلط ومش مقبولة.', 'invalid = the value is wrong and is not accepted.')),
        Q(B('اختار الجملة الصح:', 'Choose the correct sentence:'),
          ['The fields is empty.', 'The fields are empty.', 'The fields empty.', 'The fields are emptys.'], 1,
          B('fields جمع فبناخد are، والصفة مبتتجمعش.', 'fields is plural, so we use are. An adjective has no plural.'))
      ] },

    { title: B('الأزرار والتعليمات القصيرة', 'Buttons, menus and short instructions'),
      goal: B('تفهم الأزرار والقوايم والتعليمات القصيرة في البرامج.', 'Understand buttons, menus and short instructions in software.'),
      learn: [
        L(B('التعليمات بتبدأ بالفعل', 'Instructions start with the verb'),
          B('التعليمة مفيهاش you: بتبدأ بالفعل على طول. **Click Save.** ، **Open the file.** ، **Enter your name.**', 'An instruction has no "you". It starts with the verb: **Click Save.**, **Open the file.**, **Enter your name.**'),
          '1. Open Settings.\n2. Click Account.\n3. Enter your new password.\n4. Click Save.'),
        L(B('النفي: Don\'t', 'The negative: Don\'t'),
          B('عشان تقول متعملش حاجة: **Don\'t** + الفعل من غير أي إضافة. **Don\'t close this window.**', 'To tell someone not to do something, use **Don\'t** + the base verb: **Don\'t close this window.**'),
          "Don't close the window.\nDon't delete this folder."),
        L(B('أزرار بتشوفها كل يوم', 'Buttons you see every day'),
          B('**Save** احفظ، **Cancel** إلغاء، **Delete** امسح، **Undo** تراجع، **Settings** الإعدادات، **Sign in** سجّل دخول.', '**Save** keeps your work, **Cancel** stops the action, **Delete** removes something, **Undo** goes back one step, **Settings** changes how the app works, **Sign in** opens your account.'),
          '[ Cancel ]  [ Save ]\nEdit → Undo'),
        L(B('optional وrequired', 'optional and required'),
          B('جنب خانة في فورم: **required** يعني لازم تملاها، و**optional** يعني براحتك.', 'Next to a box in a form, **required** means you must fill it in. **Optional** means you can leave it empty.'),
          'Name (required)\nPhone (optional)')
      ],
      practice: [
        B('افتح برنامج بتستخدمه واكتب 10 أزرار أو قوايم بالإنجليزي ومعناها.', 'Open a program you use and write 10 buttons or menu items in English with their meanings.'),
        B('اكتب 6 خطوات لتغيير الباسورد، وكل خطوة تبدأ بفعل.', 'Write 6 steps to change a password. Start each step with a verb.'),
        B('اكتب 4 تعليمات تبدأ بـ Don\'t.', 'Write 4 instructions that start with Don\'t.'),
        B('غيّر لغة برنامج للإنجليزي واستخدمه 10 دقايق.', 'Change the language of one program to English and use it for 10 minutes.'),
        B('اقرا الخطوات بصوت عالي وخلّي حد ينفذها.', 'Read your steps aloud and ask someone to follow them.'),
        B('ارسم فورم صغير وعلّم كل خانة required أو optional.', 'Draw a small form and mark each box required or optional.')
      ],
      code: [
        { u: B('خطوات قصيرة', 'Short steps'), p: '1. Open ___.\n2. Click ___.\n3. Enter ___.\n4. Click Save.' },
        { u: B('تحذير قصير', 'A short warning'), p: "Don't ___ this ___." }
      ],
      words: [
        W('click', 'تدوس بالماوس', 'to press a button on the mouse', 'Click the blue button.'),
        W('download', 'تنزّل ملف', 'to copy a file from the internet to your computer', 'Download the report.'),
        W('settings', 'الإعدادات', 'the place where you change how an app works', 'Open the settings.'),
        W('version', 'إصدار', 'one form of a program, with a number', 'I have version 2 of the app.'),
        W('optional', 'اختياري', 'you can choose to use it or not', 'The phone number is optional.'),
        W('required', 'مطلوب', 'you must give it', 'An email address is required.'),
        W('undo', 'تراجع عن آخر خطوة', 'to go back one step', 'Click Undo to get the text back.')
      ],
      read: [{ t: 'Cambridge Grammar — Imperative clauses', url: 'https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet', what: B('اقرا أول قسم وأمثلته.', 'Read the first section and its examples.') }],
      challenge: B('اكتب دليل من 8 خطوات لصاحبك: إزاي يشغّل برنامج بسيط.', 'Write an 8-step guide for a friend: how to start a simple program.'),
      quiz: [
        Q(B('عايز تقول «متقفلش الشباك ده»:', 'To tell someone not to close a window:'),
          ['No close this window.', "Don't close this window.", 'Not closing this window.', "Don't to close this window."], 1,
          B('Don\'t + الفعل من غير to.', "Don't + the base verb, without to.")),
        Q(B('خانة مكتوب جنبها «required»:', 'A box marked "required":'),
          [B('تقدر تسيبها فاضية', 'You can leave it empty'), B('لازم تملاها', 'You must fill it in'), B('اتملت لوحدها خلاص', 'It is filled in for you'), B('مينفعش تكتب فيها', 'You cannot type in it')], 1,
          B('required = مطلوب، عكسها optional.', 'required = you must give it. The opposite is optional.')),
        Q(B('مسحت سطر بالغلط. تدوس:', 'You deleted a line by mistake. You click:'),
          ['Save', 'Undo', 'Delete', 'Sign in'], 1,
          B('Undo بيرجّعك خطوة.', 'Undo takes you back one step.'))
      ] },

    { title: B('كلمات في كودك', 'Words in your code'),
      goal: B('تسمّي الحاجات في كودك بالإنجليزي وتقول هي بتعمل إيه.', 'Name the things in your code in English and say what they do.'),
      learn: [
        L(B('a وan وthe', 'a, an and the'),
          B('**a / an** لحاجة واحدة أول مرة (an قبل صوت متحرك: an error)، و**the** لحاجة معروفة.', 'Use **a / an** for one thing the first time you talk about it (an before a vowel sound: an error). Use **the** when we know which one.'),
          'I write a function. The function sends an email.'),
        L(B('This is… و These are…', 'This is… and These are…'),
          B('عشان تعرّف حاجة: **This is** للمفرد و**These are** للجمع.', 'To show something, use **This is** for one thing and **These are** for more than one.'),
          'This is a variable.\nThese are comments.'),
        L(B('أسامي الدوال بتبدأ بفعل', 'Function names start with a verb'),
          B('الدالة بتعمل حاجة، فاسمها فعل وبعده اسم: **getName** ، **sendEmail** ، **save_file**.', 'A function does something, so its name is a verb and then a noun: **getName**, **sendEmail**, **save_file**.'),
          'get_user()\nsend_email()\nsave_file()'),
        L(B('الـ comment جملة قصيرة', 'A comment is a short sentence'),
          B('اكتب الـ comment بجملة بسيطة واضحة: ليه السطر ده موجود.', 'Write a comment as a short, clear sentence: why this line is here.'),
          '# Wait here because the server is slow.')
      ],
      practice: [
        B('اختار ملف كود واكتب 8 حاجات فيه: This is a variable…', 'Choose a code file and write about 8 things in it: This is a variable…'),
        B('اكتب 8 جمل عن الكود فيها a أو an أو the.', 'Write 8 sentences about code with a, an or the.'),
        B('اكتب 8 أسامي دوال: فعل + اسم.', 'Write 8 function names: verb + noun.'),
        B('اكتب 4 comments قصيرة بالإنجليزي لكود بتاعك.', 'Write 4 short English comments for your own code.'),
        B('اقرا 5 أسطر من كودك وقول الأسامي بصوت عالي.', 'Read 5 lines of your code and say the names aloud.'),
        B('اكتب 5 جمل بـ These are…', 'Write 5 sentences with These are…')
      ],
      code: [
        { u: B('عرّف حاجة في الكود', 'Say what something is'), p: 'This is a ___. It ___ the ___.' },
        { u: B('comment بسيط', 'A simple comment'), p: '# This function ___ the ___.' }
      ],
      words: [
        W('variable', 'متغيّر', 'a name that keeps a value', 'This variable keeps the price.'),
        W('function', 'دالة', 'a block of code that does one job', 'The function adds two numbers.'),
        W('comment', 'تعليق في الكود', 'a note for people inside the code', 'I write a comment above the function.'),
        W('value', 'قيمة', 'what a variable keeps', 'The value is 10.'),
        W('name', 'اسم', 'the word we use for a thing', 'Choose a clear name.'),
        W('line', 'سطر', 'one row of code or text', 'The error is on line 5.'),
        W('folder', 'فولدر / مجلد', 'a place that keeps files', 'Put the file in this folder.')
      ],
      read: [{ t: 'Automate the Boring Stuff — Chapter 1', url: 'https://automatetheboringstuff.com/3e/chapter1.html', what: B('اقرا صفحة واحدة عن variables بالإنجليزي.', 'Read one page about variables in English.') }],
      challenge: B('اشرح ملف كود صغير في 6 جمل قصيرة وسجّل صوتك.', 'Explain a small code file in 6 short sentences and record yourself.'),
      quiz: [
        Q(B('أنهي اسم مناسب لدالة بتبعت إيميل؟', 'Which is a good name for a function that sends an email?'),
          ['email_variable', 'send_email', 'emails_list', 'sending_of'], 1,
          B('الدالة اسمها بيبدأ بفعل: send.', 'A function name starts with a verb: send.')),
        Q(B('اختار الصح:', 'Choose the correct sentence:'),
          ['This is a error.', 'This is an error.', 'This is error.', 'This are an error.'], 1,
          B('error بتبدأ بصوت متحرك فبناخد an.', 'error starts with a vowel sound, so we use an.')),
        Q(B('الـ variable هي:', 'A variable is:'),
          [B('ملف بيتنزل من الإنترنت', 'a file you get from the internet'), B('اسم بيحفظ قيمة', 'a name that keeps a value'), B('رسالة بتحذّرك من خطر', 'a message that warns you'), B('زرار بيرجّعك خطوة', 'a button that goes back a step')], 1,
          B('variable = اسم مربوط بقيمة.', 'A variable is a name joined to a value.'))
      ] },

    { title: B('يومك في الشغل: المضارع البسيط', 'Your workday: the present simple'),
      goal: B('تحكي بتعمل إيه في يومك العادي بجمل قصيرة.', 'Say what you do on a normal day in short sentences.'),
      learn: [
        L(B('I work · He works', 'I work · He works'),
          B('العادة بنقولها بالمضارع البسيط. مع **he / she / it** بنزوّد **s** على الفعل.', 'We use the present simple for habits. With **he / she / it** the verb takes **s**.'),
          'I write code.\nShe tests the app.\nThe server sends the report.'),
        L(B('النفي: don\'t وdoesn\'t', 'The negative: don\'t and doesn\'t'),
          B('**don\'t** مع I / you / we / they، و**doesn\'t** مع he / she / it، والفعل بعدهم من غير s.', 'Use **don\'t** with I / you / we / they and **doesn\'t** with he / she / it. The verb after them has no s.'),
          "I don't work on Friday.\nThe button doesn't work."),
        L(B('السؤال: Do وDoes', 'Questions: Do and Does'),
          B('السؤال: **Do / Does** في الأول وبعدين الفاعل وبعدين الفعل.', 'A question starts with **Do / Does**, then the subject, then the verb.'),
          'Do you use Python?\nDoes the app work on your phone?'),
        L(B('كلمات الوقت', 'Time words'),
          B('**today, usually, every day, in the morning**. و**usually** بتيجي قبل الفعل: I usually start at 9.', '**today, usually, every day, in the morning**. **usually** comes before the verb: I usually start at 9.'),
          'I usually read messages in the morning.')
      ],
      practice: [
        B('اكتب 8 جمل عن يومك بتبدأ بـ I.', 'Write 8 sentences about your day that start with I.'),
        B('اكتب نفس الجمل عن زميل (he أو she) وزوّد s.', 'Write the same sentences about a colleague (he or she) and add s.'),
        B('اكتب 4 جمل بـ don\'t و4 بـ doesn\'t.', "Write 4 sentences with don't and 4 with doesn't."),
        B('اكتب 6 أسئلة بـ Do وDoes وجاوب عليها.', 'Write 6 questions with Do and Does and answer them.'),
        B('اتكلم دقيقة عن يومك وسجّل صوتك.', 'Talk about your day for one minute and record yourself.'),
        B('اسمع التسجيل وعلّم كل s نسيتها.', 'Listen to the recording and mark every s you forgot.')
      ],
      code: [
        { u: B('يومي في 4 جمل', 'My day in 4 sentences'), p: 'I usually start at ___.\nI ___ every day.\nMy team ___.\nI finish at ___.' },
        { u: B('سؤال لزميل', 'A question for a colleague'), p: 'Do you usually ___?' }
      ],
      words: [
        W('bug', 'غلطة في البرنامج', 'a mistake in a program', 'I fix a bug every week.'),
        W('team', 'فريق', 'the people you work with', 'My team has five people.'),
        W('task', 'مهمة', 'one piece of work to do', 'This task is small.'),
        W('test', 'تختبر', 'to check that something works', 'We test the app before Thursday.'),
        W('today', 'النهارده', 'this day', 'Today I work at home.'),
        W('usually', 'في العادة', 'on most days', 'I usually start at nine.'),
        W('finish', 'تخلّص', 'to come to the end of something', 'I finish work at five.')
      ],
      read: [{ t: 'Perfect English Grammar — Present simple', url: 'https://www.perfect-english-grammar.com/present-simple.html', what: B('اقرا الشرح وحل أول تمرين مرتبط بيه.', 'Read the explanation and do the first linked exercise.') }],
      challenge: B('احكي لصاحبك يومك في 8 جمل، واسأله 3 أسئلة عن يومه.', 'Tell a friend about your day in 8 sentences, and ask them 3 questions about theirs.'),
      quiz: [
        Q(B('اختار الصح:', 'Choose the correct sentence:'),
          ['She test the app every day.', 'She tests the app every day.', 'She testing the app every day.', 'She is test the app every day.'], 1,
          B('مع she بنزوّد s في المضارع البسيط.', 'With she, the present simple verb takes s.')),
        Q(B('نفي «The button works»:', 'The negative of "The button works" is:'),
          ["The button don't work.", "The button doesn't work.", "The button doesn't works.", 'The button not works.'], 1,
          B('doesn\'t + الفعل من غير s.', "doesn't + the verb without s.")),
        Q(B('السؤال الصح:', 'The correct question is:'),
          ['You use Python?', 'Do you use Python?', 'Are you use Python?', 'Does you use Python?'], 1,
          B('السؤال بيبدأ بـ Do مع you.', 'A question with you starts with Do.'))
      ] },

    { title: B('تطلب مساعدة', 'Asking for help'),
      goal: B('تطلب مساعدة بأدب وتقول مشكلتك في جملتين.', 'Ask for help politely and say your problem in two sentences.'),
      learn: [
        L(B('Can you…? وCould you…?', 'Can you…? and Could you…?'),
          B('**Can you help me?** مع زمايلك. **Could you help me, please?** أأدب. وبعد الاتنين الفعل من غير to.', '**Can you help me?** is fine with colleagues. **Could you help me, please?** is more polite. After both, use the base verb without to.'),
          'Can you check this?\nCould you send me the file, please?'),
        L(B('قول المشكلة', 'Say the problem'),
          B('جملتين كفاية: **I have a problem with…** وبعدين **I see this error: …**', 'Two sentences are enough: **I have a problem with…** and then **I see this error: …**'),
          'I have a problem with the login page.\nI see this error: "Invalid password".'),
        L(B('لو مفهمتش', 'When you do not understand'),
          B('**Sorry, I don\'t understand.** / **Can you say that again, please?** / **What does … mean?**', "**Sorry, I don't understand.** / **Can you say that again, please?** / **What does … mean?**"),
          'What does "deadline" mean?'),
        L(B('اشكر', 'Say thank you'),
          B('**Thanks for your help.** و**That works now, thank you.**', '**Thanks for your help.** and **That works now, thank you.**'),
          'That works now. Thank you!')
      ],
      practice: [
        B('اكتب 6 طلبات بـ Can you و6 بـ Could you.', 'Write 6 requests with Can you and 6 with Could you.'),
        B('اكتب رسالة من 3 جمل لزميل عن مشكلة حقيقية.', 'Write a 3-sentence message to a colleague about a real problem.'),
        B('احفظ 3 جمل لما متفهمش وقولهم بصوت عالي.', 'Learn 3 sentences for when you do not understand and say them aloud.'),
        B('اسأل «What does … mean?» عن 5 كلمات ودوّر على الإجابة في القاموس.', 'Ask "What does … mean?" about 5 words and find the answers in a dictionary.'),
        B('اكتب رد شكر قصير بعد ما المشكلة تتحل.', 'Write a short thank-you reply after the problem is solved.'),
        B('مثّل مع صاحبك: واحد يطلب مساعدة والتاني يرد.', 'Role-play with a friend: one asks for help and the other answers.')
      ],
      code: [
        { u: B('طلب مساعدة', 'Asking for help'), p: 'Hi ___,\nI have a problem with ___.\nI see this error: "___".\nCould you help me, please?' },
        { u: B('شكر', 'Thank you'), p: 'Thanks for your help. ___ works now.' }
      ],
      words: [
        W('request', 'طلب', 'something you ask for', 'I have a small request.'),
        W('set up', 'تجهّز وتظبط', 'to make something ready to use', 'Can you help me set up the project?'),
        W('deadline', 'آخر ميعاد للتسليم', 'the last day to finish something', 'The deadline is Sunday.'),
        W('help', 'تساعد', 'to make a job easier for someone', 'Can you help me?'),
        W('problem', 'مشكلة', 'something that is difficult or wrong', 'I have a problem with my password.'),
        W('question', 'سؤال', 'something you ask to get information', 'I have a question about this task.'),
        W('answer', 'إجابة / رد', 'what you say after a question', 'Thanks for your answer.')
      ],
      read: [{ t: 'Cambridge Grammar — Requests', url: 'https://dictionary.cambridge.org/grammar/british-grammar/requests', what: B('اقرا أمثلة can وcould بس.', 'Read only the examples with can and could.') }],
      challenge: B('ابعت سؤال حقيقي بالإنجليزي لزميل أو في مجموعة تعلّم.', 'Send one real question in English to a colleague or a study group.'),
      quiz: [
        Q(B('أأدب طلب:', 'The most polite request is:'),
          ['Send me the file.', 'Could you send me the file, please?', 'You send me the file now.', 'I want that you send me the file.'], 1,
          B('Could you + please أأدب من الأمر.', 'Could you + please is more polite than an order.')),
        Q(B('اختار الصح:', 'Choose the correct sentence:'),
          ['Can you to help me?', 'Can you help me?', 'Can you helping me?', 'Do you can help me?'], 1,
          B('بعد can الفعل من غير to.', 'After can, use the verb without to.')),
        Q(B('مفهمتش الكلام وعايزه يتعاد:', 'You did not understand and want to hear it again:'),
          ['Repeat you the talk.', 'Can you say that again, please?', 'Can you tell again me that?', 'I am not understand, say.'], 1,
          B('دي الجملة المهذبة المعتادة.', 'This is the usual polite sentence.'))
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الخمس أيام، وسلّم مشروع الأسبوع، وخد الاختبار. الأسبوع 2 بيفتح لما تجيب 70% أو أكتر.', 'Review the five days, hand in the weekly project and take the test. Week 2 opens when you score 70% or more.'),
      review: [
        B('راجع اليوم 1: رسايل الخطأ القصيرة.', 'Review day 1: short error messages.'),
        B('راجع اليوم 2: الأزرار والتعليمات.', 'Review day 2: buttons and instructions.'),
        B('راجع اليوم 3: كلمات في كودك وa / an / the.', 'Review day 3: words in your code, and a / an / the.'),
        B('راجع اليوم 4: المضارع البسيط.', 'Review day 4: the present simple.'),
        B('راجع اليوم 5: تطلب مساعدة بأدب.', 'Review day 5: asking for help politely.')
      ],
      project: B('اعمل صفحة واحدة بالإنجليزي: 5 رسايل خطأ ومعناها، و5 خطوات لبرنامج بتستخدمه، و5 جمل عن يومك، ورسالة قصيرة تطلب فيها مساعدة. اقراها بصوت عالي.', 'Make one page in English: 5 error messages and their meanings, 5 steps for a program you use, 5 sentences about your day, and a short message asking for help. Read it aloud.'),
      test: [
        Q(B('«Warning: Low battery» معناها:', '"Warning: Low battery" means:'),
          [B('البطارية بايظة خالص', 'The battery is broken'), B('خلي بالك، البطارية قليلة', 'Be careful: there is little power left'), B('البطارية اتشحنت كلها', 'The battery is full now'), B('الجهاز مفيهوش بطارية', 'The device has no battery')], 1,
          B('warning = تنبيه، وlow = قليل.', 'warning = be careful; low = only a little is left.')),
        Q(B('«Missing password» معناها:', '"Missing password" means:'),
          [B('الباسورد طويل زيادة عن اللازم', 'The password is much too long'), B('الباسورد مش مكتوب', 'You did not type the password'), B('الباسورد قديم ولازم يتغيّر', 'The password is old and must change'), B('الباسورد صح ومقبول', 'The password is correct and accepted')], 1,
          B('missing = حاجة لازمة ومش موجودة.', 'missing = something you need is not there.')),
        Q(B('«Permission denied» معناها:', '"Permission denied" means:'),
          [B('الملف مش موجود على الجهاز', 'The file is not on the computer'), B('مش مسموح لك تعمل ده', 'You are not allowed to do this'), B('لازم تحفظ الملف الأول', 'You must save the file first'), B('البرنامج محتاج إصدار جديد', 'The program needs a new version')], 1,
          B('denied = مرفوض.', 'denied = not allowed.')),
        Q(B('أنهي تعليمة مكتوبة صح؟', 'Which instruction is correct?'),
          ['You to click Save.', 'Click Save.', 'Clicking Save you.', 'Save you click.'], 1,
          B('التعليمة بتبدأ بالفعل ومن غير فاعل.', 'An instruction starts with the verb and has no subject.')),
        Q(B('خانة «optional» يعني:', 'An "optional" box means:'),
          [B('لازم تملاها قبل ما تحفظ', 'you must fill it before saving'), B('مينفعش تتغيّر بعد كده', 'you cannot change it later'), B('تقدر تسيبها فاضية', 'you can leave it empty'), B('بتتملي بأرقام بس', 'you can only type numbers')], 2,
          B('optional = اختياري.', 'optional = you can choose.')),
        Q(B('اختار الصح:', 'Choose the correct sentence:'),
          ['This are a function.', 'This is a function.', 'This is an function.', 'This a is function.'], 1,
          B('مفرد: This is، وfunction بتبدأ بحرف ساكن فبناخد a.', 'One thing: This is. function starts with a consonant sound, so we use a.')),
        Q(B('اختار الصح عن زميلك:', 'Choose the correct sentence about your colleague:'),
          ['He work with my team.', 'He works with my team.', 'He working with my team.', 'He is work with my team.'], 1,
          B('مع he الفعل بياخد s.', 'With he, the verb takes s.')),
        Q(B('سؤال صح عن زميلة:', 'A correct question about a colleague:'),
          ['Do she test the app?', 'Does she test the app?', 'Does she tests the app?', 'Is she test the app?'], 1,
          B('مع she: Does، والفعل من غير s.', 'With she: Does, and the verb has no s.')),
        Q(B('رسالة طلب مساعدة كويسة:', 'A good message to ask for help:'),
          [B('«الحقوني!!! دلوقتي حالًا!!! الموضوع ضروري جدًا»', '"Help!!! Now!!! It is very, very urgent, please!!!"'), 'I see "Invalid email". Could you help me, please?', 'It is not working again. You must fix it for me today.', 'Hello. I have a question. Hello? Are you there? Hello?'], 1,
          B('فيها الخطأ بالظبط وطلب مهذب.', 'It gives the exact error and asks politely.')),
        Q(B('«The deadline is Thursday» معناها:', '"The deadline is Thursday" means:'),
          [B('الشغل لازم يخلص بحلول الخميس', 'The work must be finished by Thursday'), B('الشغل هيبدأ من أول يوم الخميس', 'The work will start on Thursday morning'), B('الخميس أجازة من الشغل للفريق كله', 'Thursday is a day off for the whole team'), B('اجتماع الفريق اتلغى يوم الخميس', 'The team meeting on Thursday is cancelled')], 0,
          B('deadline = آخر ميعاد.', 'deadline = the last time to finish.'))
      ] }
  ]
};
