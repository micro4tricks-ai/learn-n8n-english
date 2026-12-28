const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('احكِ ما تفعله', 'Say what you are doing'),
  goal: B('تصف خطواتك وأنت تعمل أمام الناس، وتقودهم بعيونهم إلى المكان الصحيح، وتصف جدولاً بأسمائه.', 'Describe your steps while you work in front of people, lead their eyes to the right place, and talk about a spreadsheet with the right names.'),
  learn: [
    L(B('المضارع المستمر والبسيط', 'Two present tenses in a demo'),
      B("- **ما أفعله الآن**: مضارع مستمر. I'**m opening** the form. Now I'**m adding** a new order.\n- **ما يفعله النظام دائماً**: مضارع بسيط. The flow **checks** the email, and **saves** the order.\n- **ما سأفعله بعد لحظة**: going to أو I'll. Now I'**m going to** press Send.\n\nمعاً:\nI'm typing a wrong email, because I want to show you something. When I press Send, the form **shows** an error.\n\nقل الجملة، ثم افعل، ثم اصمت ثانية حتى يروا.", "- **What I am doing now**: present continuous. I'**m opening** the form. Now I'**m adding** a new order.\n- **What the system always does**: present simple. The flow **checks** the email, and **saves** the order.\n- **What I am about to do**: going to, or I'll. Now I'**m going to** press Send.\n\nTogether:\nI'm typing a wrong email, because I want to show you something. When I press Send, the form **shows** an error.\n\nSay the sentence, do it, and then be silent for a second so that they can see."),
      "Now I'm going to press Send, and the flow saves the order.",
      B('✗ Now I press here, now I press here. قل لماذا، لا أين فقط.', '✗ Now I press here, now I press here. Say why, and not only where.')),
    L(B('قُد عيونهم', 'Lead their eyes'),
      B("- **Here you can see** the list of orders.\n- **Notice that** the status is now green.\n- **At the top / at the bottom** of the page\n- **On the left / on the right** / **in the middle**\n- **In the top right corner**, there's a small bell.\n- **Let's see what happens when** I leave it empty.\n- **And there it is!** (ظهرت النتيجة)\n\nقل المكان **قبل** الشيء: On the left, you can see the menu. هكذا تصل العين أولاً، ثم يصل المعنى.", "- **Here you can see** the list of orders.\n- **Notice that** the status is now green.\n- **At the top / at the bottom** of the page\n- **On the left / on the right** / **in the middle**\n- **In the top right corner**, there's a small bell.\n- **Let's see what happens when** I leave it empty.\n- **And there it is!** (the result is here)\n\nSay the place **before** the thing: On the left, you can see the menu. The eye arrives first, and then the meaning."),
      'In the top right corner, you can see a small bell.',
      B('✗ in the left. ✓ on the left. لكن: in the corner، و in the middle.', '✗ in the left. ✓ on the left. But: in the corner, in the middle.')),
    L(B('احكِ قصة، لا أزراراً', 'Tell a story, not the buttons'),
      B("ثلاث مراحل:\n1. **المشكلة**: Sara gets an order at 11 at night. Today, nobody sees it until the morning.\n2. **الحل، حياً**: Let's send that order now. … And there it is: the store has the message.\n3. **النتيجة**: The store can start at 7, and not at 10.\n\nاستعمل شخصاً له اسم. القصة تبقى في الذاكرة، وقائمة الأزرار لا تبقى.\n\nواترك ما لا تحتاج إليه القصة. إن سألوا عن الإعدادات: I'll show you the settings after this.", "Three steps:\n1. **The problem**: Sara gets an order at 11 at night. Today, nobody sees it until the morning.\n2. **The solution, live**: Let's send that order now. … And there it is: the store has the message.\n3. **The result**: The store can start at 7, and not at 10.\n\nUse a person with a name. People remember a story, and they forget a list of buttons.\n\nLeave out what the story does not need. If they ask about settings: I'll show you the settings after this."),
      "Let's send that order now, and see what the store gets.",
      B('عرض من 20 زراً في خمس دقائق. اختر مساراً واحداً من البداية إلى النتيجة.', 'Twenty buttons in five minutes. Choose one path, from the start to the result.')),
    L(B('كلمات الجدول', 'The words of a spreadsheet'),
      B("- **a spreadsheet**: ملف جداول، أو البرنامج نفسه.\n- **a workbook**: الملف كله في Excel، وفيه أوراق.\n- **a worksheet** (أو sheet): ورقة واحدة، ونراها كـ tab في الأسفل.\n- **a row** صف، **a column** عمود، **a cell** خلية: cell B2.\n- **a formula**: حساب يبدأ بـ =، مثل =SUM(B2:B9).\n- **freeze panes**: تبقى العناوين ظاهرة عند النزول.\n- **merge cells**: تجعل خليتين واحدة.\n\nنقرأ B2:B9 هكذا: B two to B nine.", "- **a spreadsheet**: a file with tables, or the program itself.\n- **a workbook**: the full file in Excel, with its sheets.\n- **a worksheet** (or sheet): one page, and you see it as a tab at the bottom.\n- **a row** goes across, **a column** goes down, and **a cell** is one box: cell B2.\n- **a formula**: a calculation that starts with =, like =SUM(B2:B9).\n- **freeze panes**: the headings stay when you scroll down.\n- **merge cells**: make two cells into one.\n\nWe read B2:B9 like this: B two to B nine."),
      'The formula in cell B ten adds B two to B nine.',
      B('merge cells جميل في العين، لكنه يفسد sort و filter. تجنبه في البيانات.', 'Merged cells look nice, but they break sort and filter. Do not use them in data.')),
    L(B('افتح العرض وأغلقه', 'Open and close the demo'),
      B("**قبل أن تبدأ**\n- Can everybody see my screen?\n- Is the text big enough?\n- This is test data. No real clients.\n\n**في الوسط**\n- Any questions so far?\n- I'll go a bit faster here, because this part is simple.\n\n**في الآخر**\n- That's the full path: from the order to the message.\n- What would you like to see again?\n\nقبل المشاركة: أغلق الإيميل والرسائل، وأوقف الإشعارات، وكبّر النص.", "**Before you start**\n- Can everybody see my screen?\n- Is the text big enough?\n- This is test data. No real clients.\n\n**In the middle**\n- Any questions so far?\n- I'll go a bit faster here, because this part is simple.\n\n**At the end**\n- That's the full path: from the order to the message.\n- What would you like to see again?\n\nBefore you share: close your email and messages, turn off notifications, and make the text bigger."),
      'Can everybody see my screen, and is the text big enough?',
      B('بيانات عميل حقيقي في عرض عام خطأ لا يُمحى، خاصة إن سُجّلت المكالمة.', 'You cannot take back real client data from a public demo, especially if somebody records the call.'))
  ],
  practice: [
    P('أكمل: Now I (open) the file. / The flow (send) a message every hour. / Next, I (press) Save.', 'Complete: Now I (open) the file. / The flow (send) a message every hour. / Next, I (press) Save.',
      "I'm opening / sends / I'm going to press (أو I'll press)", "I'm opening / sends / I'm going to press (or I'll press)"),
    P('in أم on أم at: ___ the left / ___ the top / ___ the corner / ___ the bottom / ___ the middle', 'in, on or at: ___ the left / ___ the top / ___ the corner / ___ the bottom / ___ the middle',
      'on / at / in / at / in', 'on / at / in / at / in'),
    P('صف نافذة مفتوحة أمامك في خمس جمل، والمكان أولاً.', 'Describe a window that is open in front of you in five sentences, with the place first.',
      'مثل: At the top, there is a search box. On the left, you can see the menu.', 'Like: At the top, there is a search box. On the left, you can see the menu.'),
    P('اكتب قصة عرضك في ثلاث جمل: مشكلة شخص له اسم، والحل، والنتيجة.', 'Write the story of your demo in three sentences: the problem of a person with a name, the solution, the result.',
      'كل جملة بلا اسم زر واحد.', 'There is no name of a button in any of them.'),
    P('سمِّ الشيء: الملف كله في Excel / ورقة واحدة فيه / صندوق واحد / حساب يبدأ بـ =', 'Name it: the full file in Excel / one page in it / one box / a calculation that starts with =',
      'workbook / worksheet / cell / formula', 'workbook / worksheet / cell / formula'),
    P('افتح ملفاً وأضف صفاً، وقل كل خطوة بصوتك قبل أن تفعلها. سجّل دقيقة.', 'Open a file and add a row. Say each step out loud before you do it. Record one minute.',
      'ست جمل على الأقل، ولا توجد فيها here و here و here.', 'Six sentences or more, and not here, here and here.')
  ],
  code: [
    { u: B('خطوة واحدة في عرض', 'One step of a demo'), p: "On the ___ , you can see ___ .\nNow I'm going to ___ , because ___ .\n(do it, and be silent for a second)\nNotice that ___ ." }
  ],
  words: [
    W('demo', 'عرض عملي', 'when you show how something works', 'The demo starts at ten.'),
    W('spreadsheet', 'جدول بيانات', 'a file with rows and columns', 'The prices are in a spreadsheet.'),
    W('workbook', 'مصنف (ملف Excel كامل)', 'an Excel file with all its sheets', 'The workbook has three sheets.'),
    W('worksheet', 'ورقة عمل', 'one page in a workbook', 'Open the second worksheet.'),
    W('cell', 'خلية', 'one box in a table', 'The total is in cell C9.'),
    W('formula', 'صيغة حسابية', 'a calculation in a cell', 'The formula adds the column.'),
    W('freeze panes', 'تثبيت الصفوف أو الأعمدة', 'to keep the headings on the screen', 'Freeze panes, and then scroll down.'),
    W('merge cells', 'دمج الخلايا', 'to make two or more cells into one', 'Do not merge cells in a data table.')
  ],
  drills: [
    SAY('On the left, you can see the list of orders.'),
    HEAR('اضغط **استمع**. مقدّمة العرض تدل على ثلاثة أشياء. اكتب: ما في اليسار، وما لون الحالة، وماذا ستضغط.', 'Press **Listen**. The presenter shows three things. Write what is on the left, the colour of the status, and what she is going to press.',
      'On the left, you can see the orders. Notice that the status is green. Now I am going to press Send, and the store gets a message.',
      'orders, green, Send',
      [RU('\\borders?\\b', 'ما في اليسار', 'what is on the left'), RU('\\bgreen\\b', 'لون الحالة', 'the colour of the status'), RU('\\bsend\\b', 'الزر الذي ستضغطه', 'the button that she is going to press')],
      ['menu, green, Send', 'orders, red'],
      [B('المكان يأتي أولاً، ثم Notice that، ثم Now I am going to.', 'First the place, then Notice that, and then Now I am going to.')]),
    FIX('Now I opening the file.', ["Now I'm opening the file.", 'Now I am opening the file.', "I'm opening the file now."], [B('ينقص فعل be قبل opening.', 'The verb be is missing before opening.')]),
    FIX('In the left, you can see the menu.', ['On the left, you can see the menu.', 'On the left you can see the menu.'], [B('أيّ حرف جر مع left و right؟', 'Which preposition goes with left and right?')]),
    WRITE('أنت على وشك الضغط على Save. قل ذلك بـ going to. ابدأ بـ Now I’m.', 'You are about to press Save. Say it with going to, and start with Now I’m.', ["Now I'm going to press Save.", 'Now I am going to press Save.', "Now I'm going to click Save.", "Now I'm going to click on Save.", "Now I'm going to press the Save button.", "Now I'm going to click the Save button."],
      [B('going to ثم الفعل الأصلي press.', 'going to and then the base verb press.')])
  ],
  read: [
    R('Cambridge Grammar — Present continuous', 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous', 'اقرأ الاستعمال الأول: ما يحدث في لحظة الكلام.', 'Read the first use: things that happen while we speak.'),
    R('Google Docs Help — Freeze or merge rows and columns', 'https://support.google.com/docs/answer/9060449', 'اقرأ خطوات Freeze وجرّبها، وقل كل خطوة بصوتك.', 'Read the steps for Freeze, try them, and say each step out loud.'),
    R('Google Docs Help — Formulas and functions', 'https://support.google.com/docs/answer/46977', 'اقرأ Use a formula فقط، وانقل ثلاثة أفعال أمر.', 'Read only Use a formula, and copy three verbs that tell you what to do.')
  ],
  challenge: B('شاهد عرض منتج قصيراً بالإنجليزية بلا صوت، واحكِ أنت ما يحدث على الشاشة. ثم شغّله بالصوت وقارن: كم مرة قالوا لماذا؟', 'Watch a short product demo in English with no sound, and say what happens on the screen. Then play it with sound and compare: how often do they say why?'),
  quiz: [
    Q(B('ما تفعله الآن أمام الناس: Now I ___ a new order.', 'What you do now in front of people: Now I ___ a new order.'), ["'m adding", 'add always', 'adding', 'added to'], B('شيء يحدث لحظة الكلام، فنستعمل be مع ing.', 'It happens while you speak, so we use be and ing.')),
    Q(B('ما يفعله النظام في كل مرة: The flow ___ a message.', 'What the system does every time: The flow ___ a message.'), ['sends', 'is sending', 'send', 'sending'], B('عادة ثابتة للنظام، فنستعمل المضارع البسيط مع s.', 'It is what the system always does: present simple, with s.')),
    Q(B('___ the top right corner, there is a bell.', '___ the top right corner, there is a bell.'), ['In', 'On', 'At the', 'To'], B('نقول in the corner، لكن on the right و at the top.', 'We say in the corner, but on the right and at the top.')),
    Q(B('أفضل بداية لعرض عملي:', 'The best way to start a demo:'), [B('مشكلة شخص حقيقية في العمل', 'a problem that a person has at work'), B('كل الإعدادات من أول القائمة إلى آخرها', 'all the settings, from the top of the menu to the bottom'), B('تاريخ البرنامج', 'the history of the program'), B('صفحة تسجيل الدخول', 'the login page')], B('المشكلة تجعل الناس يريدون أن يروا الحل بعدها.', 'A problem makes people want to see the solution.')),
    Q(B('العناوين تختفي عندما تنزل في الجدول. تحتاج إلى:', 'The headings go away when you scroll down. You need to:'), ['freeze panes', 'merge cells', 'delete the first row', 'add a formula'], B('التثبيت يُبقي الصف الأول ظاهراً مهما نزلت.', 'It keeps the first row on the screen, however far you go.')),
    Q(B('الملف كله في Excel، وفيه ثلاث أوراق:', 'The full Excel file, with three pages in it, is a:'), ['workbook', 'worksheet', 'cell', 'formula'], B('الـ workbook هو الكتاب، والـ worksheets صفحاته.', 'The workbook is the book, and the worksheets are its pages.')),
    T(B('أكمل بكلمة واحدة: ___ that the status is now green. (انتبهوا)', 'Complete with one word: ___ that the status is now green. (look, it is important)'), ['Notice', 'Note', 'See'], B('العبارة Notice that توجّه العين إلى التغيّر المهم.', 'Notice that leads the eye to the important change.')),
    T(B('أكمل بكلمة واحدة: The total is in ___ B10.', 'Complete with one word: The total is in ___ B10.'), ['cell'], B('كل صندوق في الجدول اسمه cell، وله حرف ورقم.', 'Each box in the table is a cell, with a letter and a number.')),
    O(B('رتّب خطوة من العرض:', 'Put one step of the demo in order:'), ['On the left, you can see the orders.', "Now I'm going to open the first one.", 'Notice that the email is missing.', "Let's see what happens when I press Send."], B('المكان، ثم ما ستفعله، ثم ما يجب أن يروه، ثم التجربة.', 'The place, what you will do, what they should see, and the test.'))
  ]
};
