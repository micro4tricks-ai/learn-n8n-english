const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اشرح شاشة: أزرار وصور وتواريخ', 'Explain a screen: buttons, pictures and dates'),
  goal: B('تكتب خطوات على شاشة بالأفعال الصحيحة، وتصف الصورة لمن لا يراها، وتكتب تاريخاً لا يُفهم خطأ.', 'Write steps on a screen with the right verbs, describe a picture for people who cannot see it, and write a date that nobody misreads.'),
  learn: [
    L(B('فعل لكل عنصر', 'A verb for each element'),
      B('- **click** a button / a link، وعلى الهاتف **tap**\n- **select** an option **from** a list\n- **enter** أو **type** a name **in** the field\n- **select** أو **clear** a checkbox (ضع العلامة أو أزلها)\n- **turn on** / **turn off** a setting\n- **scroll down** to the bottom\n- **drag** the file **into** the window\n- **hover over** the icon: مرّر المؤشر فوقها من دون ضغط', '- **click** a button or a link; on a phone, **tap** it\n- **select** an option **from** a list\n- **enter** or **type** a name **in** the field\n- **select** or **clear** a checkbox (put the mark, or take it away)\n- **turn on** / **turn off** a setting\n- **scroll down** to the bottom\n- **drag** the file **into** the window\n- **hover over** the icon: hold the mouse over it, with no click'),
      'Enter your email in the Email field, select your country from the list, and click Next.',
      B('click **on** the button مفهومة، لكن الأدلة تكتب click the button من دون on.', 'People say click **on** the button, but guides write click the button, with no on.')),
    L(B('أين العنصر؟', 'Where is it?'),
      B('المكان أولاً ثم الفعل:\n- **In the top right corner**, click your photo.\n- **On the left side**, select Settings.\n- **At the bottom of the page**, click Save.\n- **Under** Notifications, turn off Email.\n\nوللقوائم المتتالية: Go to **Settings > Account > Password**.\n\nالقاعدة: **in** a window / a menu / a corner، و **on** a page / a screen / a tab، و **at** the top / the bottom.', 'First the place, then the action:\n- **In the top right corner**, click your photo.\n- **On the left side**, select Settings.\n- **At the bottom of the page**, click Save.\n- **Under** Notifications, turn off Email.\n\nFor menus inside menus: Go to **Settings > Account > Password**.\n\nThe rule: **in** a window, a menu or a corner; **on** a page, a screen or a tab; **at** the top or the bottom.'),
      'On the Orders page, click New order in the top right corner.',
      B('لا تصف باللون وحده: "the green button". بعض الناس لا يميزون الألوان. اكتب اسم الزر.', 'Do not use only a color: "the green button". Some people cannot see the difference between colors. Write the name of the button.')),
    L(B('alt text: صورة بالكلمات', 'Alt text: a picture in words'),
      B('**alt text** نص يقرؤه برنامج قراءة الشاشة لمن لا يرى، ويظهر إذا لم تُحمّل الصورة.\n- صف **المعلومة** لا الشكل:\n  ✗ screenshot\n  ✓ The orders page with a search box and three results\n- جملة قصيرة، من دون image of\n- صورة للزينة فقط: alt فارغ\n\nفي Markdown: `![The orders page with three results](orders.png)`', '**Alt text** is read aloud by a screen reader for people who cannot see, and it is there when the picture does not load.\n- Describe the **information**, not the look:\n  ✗ screenshot\n  ✓ The orders page with a search box and three results\n- one short sentence, with no "image of"\n- a picture that is only decoration: empty alt\n\nIn Markdown: `![The orders page with three results](orders.png)`'),
      '![The login page with an error under the email field](login-error.png)',
      B('**caption** شيء آخر: جملة تحت الصورة يراها الجميع، تقول أين ينظرون: The red arrow shows the error.', 'A **caption** is different: a sentence under the picture for everybody. It says where to look: The red arrow shows the error.')),
    L(B('لقطة شاشة مفيدة', 'A useful screenshot'),
      B('- **قص** الصورة: الجزء المهم فقط.\n- **أخفِ** الأسماء والبريد والمفاتيح. ضع مربعاً فوقها، ولا تكتفِ بالتشويش.\n- **الخطوة مكتوبة أيضاً**: النص يُبحث فيه ويُنسخ، والصورة لا.\n- **الأوامر والأخطاء نص دائماً**، لا صورة.\n- الصورة تصبح قديمة عندما تتغير الشاشة، فاستخدم القليل.', '- **Cut** the picture: only the important part.\n- **Hide** names, emails and keys. Cover them with a box, and do not only blur them.\n- **Write the step too**: people can search and copy text, but not a picture.\n- **Commands and errors are always text**, not a picture.\n- A picture gets old when the screen changes, so use only a few.'),
      'The screenshot shows the Settings page after you turn on dark mode.',
      B('راجع أطراف الصورة أيضاً: العنوان والإشعارات وأسماء الملفات قد تكشف بيانات عميل.', 'Look at the edges too: the address bar, notifications and file names can show the data of a client.')),
    L(B('التاريخ والوقت بلا التباس', 'Dates and times with one meaning'),
      B('**03/04/2027** يعني 4 مارس في أمريكا، و3 أبريل في بريطانيا. لذلك:\n- في النص: **4 March 2027** أو **March 4, 2027**\n- في الملفات والأكواد: **2027-03-04** (سنة، شهر، يوم)\n- الوقت مع المنطقة: 3 p.m. **Riyadh time** / 12:00 **UTC**\n\nوالأرقام: **1,500** (الفاصلة للآلاف)، و **1.5** (النقطة للكسور).', '**03/04/2027** is March 4 in America and 3 April in Britain. So write:\n- in a text: **4 March 2027** or **March 4, 2027**\n- in files and code: **2027-03-04** (year, month, day)\n- a time with its zone: 3 p.m. **Riyadh time** / 12:00 **UTC**\n\nNumbers: **1,500** (a comma for thousands) and **1.5** (a point for parts).'),
      'The new version comes out on 4 March 2027 at 12:00 UTC.',
      B('"next Friday" تصبح خطأ بعد أسبوع. في التوثيق اكتب التاريخ الكامل.', '"next Friday" is wrong a week later. In documentation, write the full date.'))
  ],
  practice: [
    P('اختر الفعل: ___ your name in the field. / ___ a country from the list. / ___ the Save button. / ___ down to the end. / ___ the file into the window.', 'Choose the verb: ___ your name in the field. / ___ a country from the list. / ___ the Save button. / ___ down to the end. / ___ the file into the window.',
      'Enter (أو Type) / Select / Click / Scroll / Drag', 'Enter (or Type) / Select / Click / Scroll / Drag'),
    P('اكتب 4 خطوات لتغيير صورتك في تطبيق تستخدمه، وفي كل خطوة المكان ثم الفعل.', 'Write 4 steps for changing your photo in an app that you use, with the place and then the action.',
      'مثل: 1. In the top right corner, tap your photo. 2. On the Profile page, tap Edit. 3. Select a new photo. 4. At the bottom, tap Save.', 'Like: 1. In the top right corner, tap your photo. 2. On the Profile page, tap Edit. 3. Select a new photo. 4. At the bottom, tap Save.'),
    P('اكتب alt text لثلاث صور: شاشة خطأ في تسجيل الدخول، ورسم فيه مبيعات ترتفع، وخط ملون للزينة.', 'Write alt text for three pictures: a login error, a chart with sales that go up, and a colored line that is only decoration.',
      'مثل: The login page with the message "Wrong password" / Sales went up from 200 to 500 between January and June / (فارغ)', 'Like: The login page with the message "Wrong password" / Sales went up from 200 to 500 between January and June / (empty)'),
    P('أصلح: The meeting is on 05/06/2027 at 3. (المقصود 5 يونيو، الثالثة عصراً بتوقيت الرياض)', 'Make this clear: The meeting is on 05/06/2027 at 3. (it is in June, in the afternoon, Riyadh time)',
      'The meeting is on 5 June 2027 at 3 p.m. Riyadh time.', 'The meeting is on 5 June 2027 at 3 p.m. Riyadh time.'),
    P('خذ لقطة شاشة لصفحة من عملك، واكتب قائمة بكل ما يجب إخفاؤه قبل نشرها.', 'Take a screenshot of a page from your work, and list everything that you must hide before you publish it.',
      'مثل: the name of the client, the email in the corner, the order number, the address bar.', 'Like: the name of the client, the email in the corner, the order number, the address bar.'),
    P('اشرح لشخص عبر الهاتف، بصوتك فقط، كيف يغيّر لغة هاتفه. لا تقل here أو there.', 'Explain to somebody on the phone, only with your voice, how to change the language of their phone. Do not say here or there.',
      'مثل: Open Settings. Scroll down and tap General. Then tap Language. Select English from the list.', 'Like: Open Settings. Scroll down and tap General. Then tap Language. Select English from the list.')
  ],
  code: [
    { u: B('خطوات على شاشة', 'Steps on a screen'), p: '1. Go to ___ > ___.\n2. In the ___ corner, click ___.\n3. Enter ___ in the ___ field.\n4. At the bottom of the page, click ___.' },
    { u: B('صورة مع وصف', 'A picture with a description'), p: '![The ___ page with ___](___.png)\nThe ___ shows ___.' }
  ],
  words: [
    W('screenshot', 'لقطة شاشة', 'a picture of your screen', 'Add a screenshot of the error page.'),
    W('alt text', 'نص بديل للصورة', 'words that describe a picture for people who cannot see it', 'Every picture needs alt text.'),
    W('caption', 'تعليق تحت الصورة', 'a sentence under a picture', 'The caption explains the red arrow.'),
    W('element', 'عنصر في الصفحة', 'one part of a page, like a button', 'Every element has a name.'),
    W('checkbox', 'مربع اختيار', 'a small box that you mark or clear', 'Select the checkbox to accept.'),
    W('drop-down', 'قائمة منسدلة', 'a list that opens when you click it', 'Choose a color from the drop-down list.'),
    W('hover', 'يمرّر المؤشر فوق الشيء', 'to hold the mouse over something', 'Hover over the icon to see its name.'),
    W('scroll', 'يمرّر الصفحة', 'to move up or down a page', 'Scroll down to the end of the page.')
  ],
  drills: [
    FIX('Select your country of the list.', ['Select your country from the list.'], [B('تختار من قائمة. ما الكلمة؟', 'You take it out of a list. Which word?')]),
    FIX('In the bottom of the page, click Save.', ['At the bottom of the page, click Save.'], [B('ما الكلمة التي تأتي مع the bottom؟', 'Which small word goes with the bottom?')]),
    WRITE('اكتب خطوة: في الزاوية العليا اليمنى، اضغط Settings. ابدأ بـ In the top right corner.', 'Write the step for a Settings button in the corner of the screen. Start with In the top right corner, and use click.', ['In the top right corner, click Settings.', 'In the top right corner, click the Settings button.'],
      [B('المكان، ثم فاصلة، ثم فعل الأمر.', 'The place, a comma, and then the command verb.')]),
    SAY('Enter your email in the field and click Next.'),
    FREE('اكتب 4 خطوات مرقمة على شاشة: خطوة فيها Go to مع علامة > ، وخطوة فيها Enter … in، وخطوة فيها Select … from، وخطوة فيها click.', 'Write 4 numbered steps on a screen: one with Go to and the mark >, one with Enter … in, one with Select … from, and one with click.',
      '1. Go to Settings > Account.\n2. Enter your name in the Name field.\n3. Select your country from the list.\n4. At the bottom of the page, click Save.',
      [RU('1\\. ?\\w[\\s\\S]*\\n *2\\. ?\\w[\\s\\S]*\\n *3\\. ?\\w[\\s\\S]*\\n *4\\. ?\\w', 'أربع خطوات مرقمة', 'four numbered steps'), RU('\\bgo to \\w[^\\n]* > \\w', '`Go to … > …`', '`Go to … > …`'), RU('\\b(enter|type) [^\\n]*\\bin\\b', '`Enter … in`', '`Enter … in`'), RU('\\bselect [^\\n]*\\bfrom\\b', '`Select … from`', '`Select … from`'), RU('\\bclick \\w', '`click` ثم اسم الزر', '`click` and the name of the button')],
      ['1. Go to Settings > Account.\n2. Enter your name in the field.\n3. Select your country of the list.\n4. Click Save.', '1. Open Settings.\n2. Enter your name in the field.\n3. Select your country from the list.\n4. Click Save.'],
      [B('القالب الأول في قسم الكود قريب جداً من الجواب.', 'The first pattern in the code section is very close to the answer.')])
  ],
  read: [
    R('W3C — An alt decision tree', 'https://www.w3.org/WAI/tutorials/images/decision-tree/', 'اختر صورة من مشروعك، وأجب عن الأسئلة بالترتيب.', 'Choose a picture from your project, and answer the questions in order.'),
    R('Google style guide — UI elements', 'https://developers.google.com/style/ui-elements', 'ابحث عن click و select و clear. أيّ فعل لأيّ عنصر؟', 'Look for click, select and clear. Which verb goes with which element?'),
    R('Microsoft style guide — Describing interactions with UI', 'https://learn.microsoft.com/en-us/style-guide/procedures-instructions/describing-interactions-with-ui', 'اقرأ الجدول فقط، وقارنه بالدرس الأول.', 'Read only the table, and compare it with the first lesson.')
  ],
  challenge: B('شغّل قارئ الشاشة في هاتفك دقيقة واحدة، وافتح صفحة فيها صور. ماذا سمعت عن كل صورة؟ اكتب alt text أفضل لواحدة. (تعلّم أولاً كيف توقفه.)', 'Turn on the screen reader of your phone for one minute and open a page with pictures. What did it say about each one? Write better alt text for one of them. (First learn how to turn it off.)'),
  quiz: [
    Q(B('___ your password in the field.', '___ your password in the field.'), ['Enter', 'Click', 'Drag', 'Scroll'], B('نكتب نصاً في حقل، والفعل المناسب Enter أو Type.', 'You put text in a field, and the verb is Enter or Type.')),
    Q(B('كيف تقول «أزل العلامة من المربع»؟', 'How do you tell a reader to take the mark away?'), ['Clear the checkbox.', 'Delete the checkbox.', 'Close the checkbox.', 'Scroll the checkbox.'], B('clear تزيل العلامة، والمربع نفسه يبقى في مكانه.', 'clear takes the mark away, and the box itself stays there.')),
    Q(B('أفضل alt text لصورة رسم بياني:', 'The best alt text for a chart is:'), ['Sales went up from 200 to 500 in six months', 'chart.png', 'image of a nice blue chart', 'A picture'], B('تعطي المعلومة التي يراها المبصر في الرسم.', 'It gives the information that other people see in the chart.')),
    Q(B('لماذا لا نكتفي بـ Click the red button؟', 'Why is "Click the red button" not enough?'), [B('بعض القراء لا يميزون الألوان', 'some readers cannot see the difference between colors'), B('الأزرار الحمراء ممنوعة في المواقع', 'red buttons are not allowed on websites'), B('الجملة طويلة', 'the sentence is too long'), B('red كلمة غير رسمية', 'red is not a formal word')], B('اكتب اسم الزر، فيجده الجميع مهما كان اللون.', 'Write the name of the button, and everybody finds it.')),
    Q(B('أيّ تاريخ له معنى واحد في كل بلد؟', 'Which date has only one meaning in every country?'), ['2027-04-03', '03/04/2027', '3/4/27', '04/03/2027'], B('السنة أولاً ثم الشهر ثم اليوم، وهو شكل ISO 8601.', 'The year, the month and then the day: this is the ISO 8601 form.')),
    Q(B('رسالة خطأ تريد أن تشاركها في التوثيق. كيف؟', 'You want to share an error message in the docs. How?'), [B('نص في code block', 'as text in a code block'), B('صورة كبيرة وواضحة للشاشة كلها', 'as a large, clear picture of the full screen'), B('مقطع صوتي', 'as an audio file'), B('وصف من ذاكرتك', 'as a description from memory')], B('النص يمكن نسخه والبحث عنه، أما الصورة فلا يمكن ذلك.', 'People can copy text and search for it, but not a picture.')),
    T(B('أكمل بكلمة واحدة: Select a size ___ the list.', 'Complete with one word: Select a size ___ the list.'), ['from'], B('نختار شيئاً من بين أشياء في قائمة: select … from.', 'We take something out of a list: select … from the list.')),
    T(B('أكمل بكلمة واحدة: ___ the top of the page, click Help.', 'Complete with one word: ___ the top of the page, click Help.'), ['At'], B('مع the top و the bottom نستخدم at دائماً.', 'With the top and the bottom we always use at.')),
    O(B('رتّب الخطوات:', 'Put the steps in order:'), ['Go to Settings > Account.', 'Enter a new name in the Name field.', 'At the bottom, click Save.', 'You should see "Saved".'], B('المكان، ثم الإدخال، ثم الحفظ، ثم النتيجة.', 'The place, the text, the button, and then the result.'))
  ]
};
