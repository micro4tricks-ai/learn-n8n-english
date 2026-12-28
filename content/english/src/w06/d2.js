const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('النصوص في الكود: صف التغيير', 'Text in code: describe the change'),
  goal: B('تصف ما يحدث لنص في الكود بجملة، وتكتب رسائل واضحة ومهذبة لمن يستخدم برنامجك.', 'Say in one sentence what happens to a piece of text in code, and write clear and polite messages for the people who use your program.'),
  learn: [
    L(B('العمليات بالكلام', 'Operations in words'),
      B('- `name.strip()` **remove** the spaces **from** both ends\n- `text.lower()` **convert** the text **to** lowercase\n- `text.replace("-", " ")` **replace** every dash **with** a space\n- `line.split(",")` **split** the line **at** every comma\n- `", ".join(names)` **join** the names **with** a comma\n- `len(text)` **count** the characters', '- `name.strip()` **remove** the spaces **from** both ends\n- `text.lower()` **convert** the text **to** lowercase\n- `text.replace("-", " ")` **replace** every dash **with** a space\n- `line.split(",")` **split** the line **at** every comma\n- `", ".join(names)` **join** the names **with** a comma\n- `len(text)` **count** the characters'),
      '"  Sara ".strip()        → "Sara"\n"a,b,c".split(",")       → ["a", "b", "c"]\n" - ".join(["a", "b"])   → "a - b"',
      B('لكل فعل كلمته: convert **to**، replace **with**، split **at** أو **into**. احفظ الفعل مع كلمته.', 'Every verb has its own small word: convert **to**, replace **with**, split **at** or **into**. Learn them together.')),
    L(B('كيف يحدث؟ الظرف بـ ly', 'How does it happen? Words with ly'),
      B('الصفة تصف **اسماً**: a **quick** test. والظرف يصف **فعلاً**: it runs quick**ly**.\n- الأكثر: صفة + **ly**: careful → carefully، correct → correctly\n- آخرها y: easy → eas**ily**\n- آخرها ic: automatic → automatic**ally**\n- شواذ: good → **well**، fast → **fast**، hard → **hard**', 'An adjective describes a **noun**: a **quick** test. An adverb describes a **verb**: it runs quick**ly**.\n- most: adjective + **ly**: careful → carefully, correct → correctly\n- ends in y: easy → eas**ily**\n- ends in ic: automatic → automatic**ally**\n- irregular: good → **well**, fast → **fast**, hard → **hard**'),
      'The backup starts automatically.\nThe script works well.\nIt failed silently, with no message.',
      B('"It works good" خطأ شائع جداً. قل: It works well.', '"It works good" is a very common mistake. Say: It works well.')),
    L(B('رسائل يراها المستخدم', 'Messages that users see'),
      B('- **نجاح**: Saved. / Your message was sent.\n- **انتظار**: Loading… / Please wait.\n- **فارغ**: You have no orders yet.\n- **خطأ**: ماذا حدث، ثم ماذا يفعل: We couldn\'t save your changes. Please try again.\n- **تأكيد**: Delete this file? You can\'t undo this.', '- **success**: Saved. / Your message was sent.\n- **waiting**: Loading… / Please wait.\n- **empty**: You have no orders yet.\n- **error**: what happened, and then what to do: We couldn\'t save your changes. Please try again.\n- **a question first**: Delete this file? You can\'t undo this.'),
      '✗ Error 0x3F: operation failed\n✓ We couldn\'t open the file. Check your internet connection and try again.',
      B('لا تلم المستخدم: "You entered a wrong phone" أقسى من "Please enter a phone number with 10 digits".', 'Do not blame the user: "You entered a wrong phone" is harder than "Please enter a phone number with 10 digits".')),
    L(B('نصوص الأزرار والحقول', 'Text on buttons and in fields'),
      B('- الزر **فعل** يقول ما سيحدث: **Save changes**، **Delete account**، وليس OK أو Submit\n- **label**: اسم الحقل فوقه: Email\n- **placeholder text**: مثال رمادي داخله: name@example.com\n- **hint**: مساعدة قصيرة: At least 8 characters\n\nوالكلمات في كل الصفحات واحدة: إذا كان الزر Save فلا تكتب بعده Your data is stored.', '- a button is a **verb** that says what will happen: **Save changes**, **Delete account**, not OK or Submit\n- a **label** is the name over a field: Email\n- **placeholder text** is a grey example inside it: name@example.com\n- a **hint** is short help: At least 8 characters\n\nUse the same words everywhere: if the button says Save, do not say "Your data is stored" after it.'),
      'Label: Phone number\nPlaceholder: 05x xxx xxxx\nHint: We use it only for delivery.\nButton: Save changes',
      B('النص الرمادي يختفي عندما يكتب المستخدم، فلا تضع فيه تعليمات مهمة.', 'Placeholder text disappears when the user types, so do not put important instructions in it.')),
    L(B('علامات داخل النص', 'Special characters inside text'),
      B('- **quotation marks** `" "`، و **apostrophe** `\'`\n- **backslash** `\\`، و **slash** `/`\n- `\\n` سطر جديد: a **new line**\n- **escape** a character: تضع قبله `\\` ليُعامل كنص عادي\n- **whitespace**: المسافات والأسطر الفارغة وعلامة Tab', '- **quotation marks** `" "`, and an **apostrophe** `\'`\n- a **backslash** `\\`, and a **slash** `/`\n- `\\n` is a **new line**\n- to **escape** a character: put `\\` before it, so that it becomes normal text\n- **whitespace**: spaces, empty lines and tabs'),
      'message = \'It\\\'s ready\'      # escape the apostrophe\nmessage = "It\'s ready"       # or use the other quotation marks',
      B('الاختصارات الإنجليزية مثل don\'t و it\'s فيها apostrophe، وهي سبب شائع لخطأ SyntaxError.', "English short forms like don't and it's have an apostrophe. They are a common reason for a SyntaxError."))
  ],
  practice: [
    P('صف كل سطر بجملة: `email.lower()` / `phone.replace(" ", "")` / `"a;b".split(";")` / `" ".join(words)` / `len(password)`', 'Describe each line with a sentence: `email.lower()` / `phone.replace(" ", "")` / `"a;b".split(";")` / `" ".join(words)` / `len(password)`',
      'Convert the email to lowercase. / Remove all spaces from the phone number. / Split the text at the semicolon. / Join the words with a space. / Count the characters in the password.', 'Convert the email to lowercase. / Remove all spaces from the phone number. / Split the text at the semicolon. / Join the words with a space. / Count the characters in the password.'),
    P('اكتب الظرف: quick, easy, automatic, correct, good, careful, fast, silent.', 'Write the adverb: quick, easy, automatic, correct, good, careful, fast, silent.',
      'quickly, easily, automatically, correctly, well, carefully, fast, silently', 'quickly, easily, automatically, correctly, well, carefully, fast, silently'),
    P('صفة أم ظرف؟ Check the file (careful / carefully). / It was a (quick / quickly) test. / The app runs (good / well). / The update is (automatic / automatically).', 'Adjective or adverb? Check the file (careful / carefully). / It was a (quick / quickly) test. / The app runs (good / well). / The update is (automatic / automatically).',
      'carefully / quick / well / automatic (بعد is صفة)', 'carefully / quick / well / automatic (after is we use an adjective)'),
    P('اكتب 6 رسائل لتطبيق حجز مواعيد: نجاح، وانتظار، وقائمة فارغة، وخطأ شبكة، وحقل ناقص، وسؤال قبل الحذف.', 'Write 6 messages for a booking app: success, waiting, an empty list, a network error, a missing field, and a question before deleting.',
      "مثل: Your booking is confirmed. / Loading… / You have no bookings yet. / We couldn't connect. Check your internet and try again. / Please enter your name. / Cancel this booking? You can't undo this.", "Like: Your booking is confirmed. / Loading… / You have no bookings yet. / We couldn't connect. Check your internet and try again. / Please enter your name. / Cancel this booking? You can't undo this."),
    P('حسّن هذه الرسائل: "ERROR!!!" / "Invalid input" / "You did it wrong" / زر مكتوب عليه "OK" تحت سؤال "Delete account?"', 'Make these messages better: "ERROR!!!" / "Invalid input" / "You did it wrong" / a button "OK" under the question "Delete account?"',
      "We couldn't save the file. Please try again. / Please enter a date like 2027-03-05. / Please check the phone number. / الزر: Delete account", "We couldn't save the file. Please try again. / Please enter a date like 2027-03-05. / Please check the phone number. / The button: Delete account"),
    P('في مشغل بايثون في الموقع اطبع هذه الجملة كما هي: It\'s a "test". ثم اشرح في جملة كيف فعلتها.', 'In the Python runner on this site, print this sentence exactly: It\'s a "test". Then explain in one sentence how you did it.',
      '`print(\'It\\\'s a "test".\')` والشرح: I escaped the apostrophe with a backslash.', '`print(\'It\\\'s a "test".\')` and the explanation: I escaped the apostrophe with a backslash.')
  ],
  code: [
    { u: B('صف عملية على نص', 'Describe a text operation'), p: 'Remove ___ from ___.\nConvert ___ to ___.\nReplace ___ with ___.\nSplit ___ at ___.\nJoin ___ with ___.' },
    { u: B('رسالة خطأ للمستخدم', 'An error message for users'), p: "We couldn't ___.\nPlease ___ and try again." }
  ],
  words: [
    W('convert', 'يحوّل', 'to change something into another form', 'Convert the text to lowercase.'),
    W('split', 'يقسّم', 'to cut into parts', 'Split the line at every comma.'),
    W('join', 'يصل، يجمع', 'to put parts together', 'Join the words with a space.'),
    W('lowercase', 'حروف صغيرة', 'small letters like a, b, c', 'Write the file name in lowercase.'),
    W('uppercase', 'حروف كبيرة', 'capital letters like A, B, C', 'The code is in uppercase.'),
    W('whitespace', 'مسافات وأسطر فارغة', 'spaces, tabs and new lines', 'Remove the extra whitespace.'),
    W('escape', 'يضع علامة قبل الحرف ليُعامل كنص', 'to mark a special character as normal text', 'Escape the quotation marks with a backslash.'),
    W('automatically', 'تلقائياً', 'by itself, without a person', 'The page saves automatically.')
  ],
  drills: [
    FIX('The new script works good.', ['The new script works well.'], [B('good تصف اسماً. كيف نصف الفعل works؟', 'good describes a noun. How do we describe the verb works?')]),
    FIX('Check the numbers careful before you send the invoice.', ['Check the numbers carefully before you send the invoice.'], [B('كلمة واحدة تحتاج إلى نهاية.', 'One word needs an ending.')]),
    WRITE('صف `text.replace(",", ".")`: ضع نقطة مكان كل فاصلة. ابدأ بـ Replace واستخدم every comma و a point.', 'Describe `text.replace(",", ".")`. Start with Replace, and use every comma and a point.', ['Replace every comma with a point.'],
      [B('replace … with …', 'replace … with …')], { spot: [SP('comma (to|by)', 'مع replace نستخدم with.', 'With replace we use with.')] }),
    SAY('The page saves your changes automatically.'),
    FREE("اكتب رسالة خطأ لمستخدم لم يُحفظ ملفه بسبب الاتصال: ماذا حدث (We couldn't)، وماذا يفعل (Check و try again). جملتان على الأقل، من دون لوم.", "Write an error message for a user: the file was not saved because of the connection. Say what happened (We couldn't) and what to do (Check, try again). Two or more sentences, and do not blame the user.",
      "We couldn't save your file.\nCheck your internet connection and try again.",
      [SENT(2), RU("\\bwe (couldn't|could not|can't|cannot) (save|upload|store)\\b", "`We couldn't` ثم `save`", "`We couldn't` and then `save`"), RU('\\bcheck (your|the) (internet|connection|network|wi-fi|wifi)\\b', '`Check your internet connection`', '`Check your internet connection`'), RU('\\btry again\\b', 'فيها `try again`', 'It has `try again`'), RU("\\b(error|failed|invalid|you (did|made|entered|forgot|didn't))\\b|!!", 'من دون error أو failed ومن دون لوم', 'No error, no failed, and no blaming the user', { not: 1 })],
      ['ERROR: save failed. Check your internet connection and try again.', "We couldn't save your file. Sorry.", "You didn't save the file. Check your internet connection and try again."],
      [B('القالب الثاني في قسم الكود.', 'Use the second pattern in the code section.')])
  ],
  read: [
    R('Python — Text sequence type (str)', 'https://docs.python.org/3/library/stdtypes.html', 'ابحث في الصفحة عن str.strip و str.split، واقرأ أول جملة من كل واحدة.', 'Find str.strip and str.split on the page, and read the first sentence of each.'),
    R('Cambridge Grammar — Word formation', 'https://dictionary.cambridge.org/grammar/british-grammar/word-formation', 'اعمل scan وابحث عن النهاية ly.', 'Scan the page for the ending ly.'),
    R('W3C — Using character escapes', 'https://www.w3.org/International/questions/qa-escapes', 'اقرأ أول فقرتين فقط: ما معنى escape؟', 'Read only the first two paragraphs: what does escape mean?')
  ],
  challenge: B('افتح تطبيقاً تستخدمه بالإنجليزية، واجمع 10 رسائل منه (نجاح، وخطأ، وفارغ). حسّن أسوأ ثلاث.', 'Open an app that you use in English and collect 10 messages from it (success, error, empty). Make the worst three better.'),
  quiz: [
    Q(B('`"Sara,Ali".split(",")` ماذا يفعل؟', 'What does `"Sara,Ali".split(",")` do?'), ['It splits the text at the comma.', 'It joins the names with a comma.', 'It removes the first name.', 'It counts the commas.'], B('split يقسّم النص عند العلامة التي بين القوسين، ويعيد قائمة.', 'split cuts the text at the character in the brackets and returns a list.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['The test finished quickly.', 'The test finished quick.', 'The quickly test finished.', 'The test finished with quick.'], B('نصف الفعل finished، فنحتاج إلى الظرف quickly.', 'We describe the verb finished, so we need the adverb quickly.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['Convert the date to text.', 'Convert the date with text.', 'Convert the date at text.', 'Convert to text the date in.'], B('مع الفعل convert نستخدم to: من شكل إلى شكل آخر.', 'With convert we use to: from one form to another.')),
    Q(B('أيّ رسالة خطأ أفضل للمستخدم؟', 'Which error message is the best for a user?'), ["We couldn't send your message. Please try again.", 'Error 500: internal exception in module send.', 'Wrong! You did something bad with the message.', 'Oops!!! Something bad happened somewhere!!!'], B('تقول ماذا حدث وماذا تفعل، من دون لوم ومن دون كلام تقني.', 'It says what happened and what to do, with no blame and no technical words.')),
    Q(B('سؤال «Delete your account?» أيّ نص أوضح للزر؟', 'The question is "Delete your account?" Which button text is the clearest?'), ['Delete account', 'OK', 'Yes, go', 'Submit'], B('الزر يقول ما سيحدث بالضبط، فلا يخطئ من لم يقرأ السؤال.', 'The button says exactly what will happen, also for people who did not read the question.')),
    Q(B('ما معنى escape the quotation mark؟', 'What does "escape the quotation mark" mean?'), [B('تضع قبلها علامة لتصير نصاً عادياً', 'you mark it, so that it is normal text'), B('تحذفها من النص كله نهائياً', 'you delete it from all of the text'), B('تجعلها أكبر من باقي الحروف', 'you make it bigger than the letters'), B('تكتبها في آخر السطر فقط', 'you write it only at the end of a line')], B('مثل `\\"`: الشرطة المائلة تخبر اللغة أن العلامة جزء من النص.', 'Like `\\"`: the backslash tells the language that the mark is part of the text.')),
    T(B('اكتب الظرف من automatic.', 'Write the adverb of automatic.'), ['automatically'], B('الصفات التي آخرها ic تأخذ ally: automatically.', 'Adjectives that end in ic take ally: automatically.')),
    T(B('أكمل بكلمة واحدة: Join the names ___ a comma.', 'Complete with one word: Join the names ___ a comma.'), ['with', 'using'], B('نصل الأجزاء بعضها ببعض بشيء بينها: join … with.', 'We put the parts together with something: join … with.')),
    O(B('رتّب تنظيف اسم مستخدم:', 'Order the steps for cleaning a user name:'), ['Get the name from the form.', 'Remove the spaces from both ends.', 'Convert it to lowercase.', 'Save it.'], B('تأخذ النص، ثم تنظفه، ثم توحّد شكله، ثم تحفظه.', 'Take the text, clean it, put it in one form, and save it.'))
  ]
};
