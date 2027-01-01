// JavaScript week 1, day 1 — what a program is, where JavaScript runs, the Console, console.log, statements and comments, and the first error message.
// Checked 2027-01-01: the examples ran in the page's own frame and in Node 24; Chrome asks for "allow pasting" before the first paste into its Console.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول سطر', 'Your first line'),
  goal: B('تعرف أين تعمل جافاسكريبت، وتكتب أول أسطرك في المتصفح بلا تثبيت أي شيء، وتطبع نصاً وحساباً، وتقرأ أول رسالة خطأ بهدوء.',
        'Know where JavaScript runs, write your first lines in the browser without installing anything, print text and a calculation, and read your first error message calmly.'),
  learn: [
    L(B('لغة واحدة في ثلاثة أماكن', 'One language in three places'),
      B('البرنامج قائمة أوامر ينفّذها الحاسوب بالترتيب. وجافاسكريبت (JavaScript، وتُختصر **JS**) لغة تُكتب بها هذه الأوامر.\n\nستستخدمها في ثلاثة أماكن:\n\n| المكان | ماذا تصنع فيه | مثال |\n|---|---|---|\n| **المتصفح** | صفحات تتحرك وتحسب وتتحقق | زر يحسب سعر الطلب |\n| **Node.js** على جهازك أو على خادم | برامج تقرأ ملفات وتتصل بخدمات | تقرير يصل كل صباح |\n| **n8n** | كود داخل مسار أتمتة | تنظيف بيانات العملاء |\n\nما تتعلمه هنا يعمل في الثلاثة. وهذه ميزة لا تملكها لغة أخرى: المتصفح لا يفهم مباشرة إلا جافاسكريبت.\n\nاسمها يشبه Java، لكنهما لغتان مختلفتان تماماً. إذا بحثت عن مشكلة فاكتب `JavaScript` أو `JS`، لا `Java`.\n\nاضغط زر التشغيل تحت المثال. لا يلزمك أن تفهم كل سطر اليوم.',
        'A program is a list of instructions that the computer follows in order. JavaScript (**JS** for short) is a language for writing those instructions.\n\nYou will use it in three places:\n\n| Place | What you make there | Example |\n|---|---|---|\n| **The browser** | pages that move, calculate and check | a button that works out the price of an order |\n| **Node.js** on your computer or a server | programs that read files and talk to services | a report that arrives each morning |\n| **n8n** | code inside an automation | cleaning the data of customers |\n\nWhat you learn here works in all three. No other language has this advantage: JavaScript is the only one that a browser understands directly.\n\nIts name looks like Java, but they are two completely different languages. When you search for a problem, write `JavaScript` or `JS`, and not `Java`.\n\nPress the run button under the example. You do not need to understand each line today.'),
      `const cups = 3;
const price = 14;
console.log("Coffee:", cups, "cups");
console.log("To pay:", cups * price, "SAR");`,
      B('لا تحفظ الأسطر. غيّر الرقم 3 إلى 5 بزر التعديل وشغّل مرة أخرى. من يغيّر ويشغّل يتعلم أسرع ممن يقرأ فقط.', 'Do not learn the lines by heart. Change the 3 to 5 with the edit button, and run it again. Whoever changes and runs learns faster than whoever only reads.'), { run: 'js' }),
    L(B('الـ Console: اكتب سطراً وخذ الجواب', 'The Console: type a line and get the answer'),
      B('في كل متصفح مكان تجرّب فيه جافاسكريبت، **بلا تثبيت أي شيء**:\n\n1. افتح صفحة فارغة في Chrome أو Edge (اكتب `about:blank` في شريط العنوان).\n2. اضغط **F12**. على Mac: `Cmd + Option + J`.\n3. اختر اللسان **Console**.\n4. اكتب `7 * 6` واضغط Enter. يظهر `42`.\n\nهذه الأدوات اسمها **DevTools**، وهي مع المبرمج كل يوم.\n\nثلاث حركات توفّر الوقت:\n\n- السهم إلى أعلى يعيد آخر سطر كتبته.\n- ‏`Shift + Enter` ينزل سطراً بلا تشغيل.\n- ‏`Ctrl + L` يمسح الشاشة.\n\nوفي الـ Console يظهر ناتج السطر وحده، حتى لو لم تطلب طباعته.',
        'Each browser has a place where you can try JavaScript, **without installing anything**:\n\n1. Open an empty page in Chrome or Edge (type `about:blank` in the address bar).\n2. Press **F12**. On a Mac: `Cmd + Option + J`.\n3. Choose the tab **Console**.\n4. Type `7 * 6` and press Enter. `42` appears.\n\nThese tools are called **DevTools**, and a programmer uses them every day.\n\nThree moves that save time:\n\n- The up arrow brings back the last line that you typed.\n- `Shift + Enter` goes to a new line without running.\n- `Ctrl + L` clears the screen.\n\nIn the Console the result of a line shows by itself, even if you did not ask to print it.'),
      `> 7 * 6
42
> "coffee".length
6
> new Date().getFullYear()
2027
> 100 - 15
85`,
      B('لا تلصق في الـ Console كوداً أرسله لك أحد ولا تفهمه. الكود هناك يعمل باسمك داخل الصفحة المفتوحة، ويستطيع أن يسرق حسابك. لذلك يطلب Chrome عند أول لصق أن تكتب `allow pasting`.', 'Do not paste code into the Console that somebody sent you and that you do not understand. Code there runs in your name inside the open page, and can steal your account. That is why Chrome asks you to type `allow pasting` at the first paste.'), { show: 1, lang: 'text' }),
    L(B('‏`console.log`: اطلب أن ترى', '`console.log`: ask to see it'),
      B('في الـ Console يظهر الناتج وحده. لكن البرنامج الحقيقي مكتوب في ملف، وفي الملف **لا يظهر شيء إلا إذا طلبته**. والطلب هو `console.log(...)`.\n\n- **النص** بين علامتي تنصيص: `console.log("Open")`.\n- **الرقم** بلا علامات: `console.log(25)`.\n- **الحساب** بلا علامات أيضاً: `console.log(25 * 2)` تحسب ثم تطبع.\n- **أكثر من قيمة** بينها فواصل، فتظهر وبينها مسافة.\n\nقارن السطرين الأخيرين في المثال. الفرق كله في علامتي التنصيص.\n\nعلامة التنصيص المفردة والمزدوجة سواء: `\'Open\'` مثل `"Open"`. المهم أن تبدأ وتنتهي بالعلامة نفسها.',
        'In the Console the result shows by itself. But a real program is written in a file, and in a file **nothing shows unless you ask for it**. You ask with `console.log(...)`.\n\n- **Text** goes in quotes: `console.log("Open")`.\n- **A number** has no quotes: `console.log(25)`.\n- **A calculation** has no quotes either: `console.log(25 * 2)` works it out, and then prints.\n- **More than one value** with commas in between: they appear with a space between them.\n\nCompare the last two lines of the example. The quotes are the whole difference.\n\nSingle and double quotes are the same: `\'Open\'` is like `"Open"`. What matters is that you begin and end with the same one.'),
      `console.log("Open");
console.log(25);
console.log("Ethiopia", 250, "g");
console.log("25 * 2");
console.log(25 * 2);`,
      B('لو كتبت `25 * 2;` في ملف بلا `console.log` فسيُحسب ولن تراه. أكثر سؤال في اليوم الأول هو «لماذا لا يظهر شيء؟»، وهذا جوابه.', 'If you write `25 * 2;` in a file without `console.log`, it is worked out and you do not see it. The most common question of the first day is “why does nothing show?”, and this is the answer.'), { run: 'js' }),
    L(B('الأوامر والفواصل والتعليقات', 'Statements, semicolons and comments'),
      B('كل أمر كامل اسمه **statement**، ونضع في آخره `;`. تُنفَّذ الأوامر **من أعلى إلى أسفل**، واحداً بعد الآخر. فترتيب الأسطر هو ترتيب ما يحدث.\n\n**الفاصلة المنقوطة:** تستطيع جافاسكريبت أن تضعها وحدها غالباً إذا نسيتها، لكنها تخطئ أحياناً. اكتبها دائماً ولا تفكر فيها.\n\n**التعليق** كلام للناس لا يقرؤه الحاسوب:\n\n- ‏`// هكذا` حتى نهاية السطر.\n- ‏`/* هكذا */` لأكثر من سطر.\n\nماذا تكتب في التعليق؟ **لماذا**، لا «ماذا». الكود يقول ماذا يفعل، ولا يستطيع أن يقول لماذا:\n\n| تعليق لا يفيد | تعليق يفيد |\n|---|---|\n| `// multiply by 0.15` | `// VAT in Saudi Arabia, since July 2020` |\n\nوللتعليق عمل ثانٍ: ضع `//` أمام سطر فيتوقف السطر عن العمل، ثم احذفها فيعود.',
        'Each complete instruction is called a **statement**, and we put a `;` at its end. Statements run **from top to bottom**, one after the other. So the order of the lines is the order of what happens.\n\n**The semicolon:** JavaScript can mostly put it in by itself if you forget it, but sometimes it gets this wrong. Always write it, and do not think about it.\n\n**A comment** is for people, and the computer does not read it:\n\n- `// like this` up to the end of the line.\n- `/* like this */` for more than one line.\n\nWhat do you write in a comment? **Why**, and not “what”. The code says what it does, and can not say why:\n\n| A comment that does not help | One that helps |\n|---|---|\n| `// multiply by 0.15` | `// VAT in Saudi Arabia, since July 2020` |\n\nA comment has a second job: put `//` in front of a line and the line stops working. Take it away and the line is back.'),
      `// Prices on the board are without VAT.
const latte = 20;
/* VAT in Saudi Arabia is 15%,
   since July 2020. */
console.log("Latte:", latte);
// console.log("old price: 18");
console.log("VAT:", latte * 0.15);`,
      B('التعليق القديم يكذب. من يغيّر الكود وينسى التعليق فوقه يترك لغيره كلاماً خاطئاً. إن غيّرت سطراً فاقرأ ما فوقه.', 'An old comment lies. Whoever changes the code and forgets the comment above it leaves something wrong for others. When you change a line, read what is above it.'), { run: 'js' }),
    L(B('أول رسالة خطأ', 'Your first error message'),
      B('سترى رسائل خطأ كل يوم. المحترف يراها أيضاً، والفرق أنه **يقرؤها**.\n\nفي الرسالة ثلاثة أشياء: **نوع** الخطأ، و**ما حدث**، و**رقم السطر**:\n\n`ReferenceError: Console is not defined (line 2)`\n\n- ‏`ReferenceError`: استعملت اسماً لا وجود له.\n- ‏`Console is not defined`: الاسم هو `Console`.\n- ‏`line 2`: في السطر الثاني.\n\nالحل: الاسم الصحيح `console` بحرف صغير. في جافاسكريبت الحرف الكبير والصغير **شيئان مختلفان**.\n\nوالنوع الثاني الذي ستقابله اليوم هو `SyntaxError`: الكود نفسه ناقص، مثل قوس لم يُغلق أو علامة تنصيص ناقصة. **وعندها لا يعمل أي سطر**، ولا حتى السطر الأول الصحيح، لأن الحاسوب يقرأ الملف كله قبل أن يبدأ.\n\nفي المثال يعمل السطر الأول، ثم يتوقف البرنامج عند الثاني، فلا يعمل الثالث.',
        'You will see error messages every day. So does a professional, and the difference is that a professional **reads them**.\n\nThere are three things in a message: the **kind** of error, **what happened**, and the **number of the line**:\n\n`ReferenceError: Console is not defined (line 2)`\n\n- `ReferenceError`: you used a name that does not exist.\n- `Console is not defined`: the name is `Console`.\n- `line 2`: it is in the second line.\n\nThe repair: the right name is `console`, with a small letter. In JavaScript a capital and a small letter are **two different things**.\n\nThe second kind that you will meet today is a `SyntaxError`: the code itself is incomplete, such as a bracket that is not closed or a missing quote. **Then no line runs at all**, not even a first line that is right, because the computer reads the whole file before it begins.\n\nIn the example the first line works, then the program stops at the second, and so the third does not run.'),
      `console.log("Shop opens at 8");
Console.log("Shop closes at 11");
console.log("Good night");`,
      B('لا تغيّر خمسة أشياء معاً حين يظهر خطأ. أصلح السطر الذي في الرسالة وشغّل. من يغيّر خمسة لا يعرف أيها أصلح المشكلة، وربما صنع خطأ جديداً.', 'Do not change five things at once when an error appears. Repair the line in the message, and run. Whoever changes five does not know which of them helped, and may have made a new mistake.'), { run: 'js', err: 1 })
  ],
  practice: [
    P('افتح `about:blank` في المتصفح، ثم الـ Console، واكتب `7 * 6`.', 'Open `about:blank` in the browser, then the Console, and type `7 * 6`.', 'يظهر `42` في السطر التالي وحده، بلا `console.log`.', '`42` shows on the next line by itself, without `console.log`.'),
    P('في الـ Console نفسها اكتب `"coffee".length` ثم اسمك بدل `coffee`.', 'In the same Console type `"coffee".length`, and then your name in place of `coffee`.', 'الأول `6`، والثاني عدد حروف اسمك.', 'The first is `6`, and the second is the number of letters in your name.'),
    P('اضغط السهم إلى أعلى مرتين، وغيّر الرقم في السطر القديم، واضغط Enter.', 'Press the up arrow twice, change the number in the old line, and press Enter.', 'يعود السطر الذي كتبته، ويظهر ناتج الرقم الجديد.', 'The line that you typed comes back, and the result of the new number shows.'),
    P('في المثال الأول من الدرس غيّر عدد الأكواب إلى 5 والسعر إلى 18 وشغّل.', 'In the first example of the lesson change the cups to 5 and the price to 18, and run it.', 'السطر الثاني: `To pay: 90 SAR`.', 'The second line: `To pay: 90 SAR`.'),
    P('في الـ Console اكتب `Console.log(1)` بحرف كبير، واقرأ الرسالة بصوت عالٍ.', 'In the Console type `Console.log(1)` with a capital letter, and read the message aloud.', '`Uncaught ReferenceError: Console is not defined`. كلمة `Uncaught` تعني أن أحداً لم يعالج الخطأ.', '`Uncaught ReferenceError: Console is not defined`. The word `Uncaught` means that nobody dealt with the error.'),
    P('في مثال الأخطاء احذف القوس الأخير من السطر الأول وشغّل، ثم أعده.', 'In the example with the error take away the last bracket of the first line and run it, and then put it back.', 'الآن `SyntaxError`، ولا يظهر أي سطر، ولا حتى الأول.', 'Now it is a `SyntaxError`, and no line shows, not even the first.')
  ],
  drills: [
    D(B('اطبع السطرين بالضبط كما هما: النص أولاً، ثم ناتج `12 * 4` محسوباً.\n\n`Cups today:`\n`48`', 'Print these two lines exactly: first the text, and then the result of `12 * 4`, worked out.\n\n`Cups today:`\n`48`'),
      `// two lines: the text, then the number`,
      { out: `Cups today:
48` },
      [B('سطران من `console.log`، واحد لكل سطر.', 'Two lines with `console.log`, one for each line.'), B('النص بين علامتي تنصيص، والحساب بلا علامات.', 'The text in quotes, and the calculation without.')],
      `console.log("Cups today:");
console.log(12 * 4);`),
    D(B('يجب أن يطبع هذا الكود `Total: 75`. لكنه يطبع الحساب نفسه. أصلحه بلا أن تكتب 75 بيدك.', 'This code should print `Total: 75`, and it prints the calculation itself. Repair it, without typing 75 yourself.'),
      `console.log("Total:", "25 * 3");`,
      { out: `Total: 75` },
      [B('قارن `"25 * 2"` و`25 * 2` في الدرس الثالث.', 'Compare `"25 * 2"` and `25 * 2` in the third lesson.'), B('احذف علامتي التنصيص حول الحساب فقط.', 'Take away the quotes around the calculation only.')],
      `console.log("Total:", 25 * 3);`),
    D(B('الأسطر في ترتيب خاطئ. رتّبها ليظهر الفتح، ثم الطلب، ثم الإغلاق.', 'The lines are in the wrong order. Put them right: first opening, then the order, and then closing.'),
      `console.log("3. Closed");
console.log("1. Open");
console.log("2. One latte");`,
      { out: `1. Open
2. One latte
3. Closed` },
      [B('تُنفَّذ الأسطر من أعلى إلى أسفل.', 'Lines run from top to bottom.'), B('انقل السطر الأول إلى آخر الكود.', 'Move the first line to the end of the code.')],
      `console.log("1. Open");
console.log("2. One latte");
console.log("3. Closed");`),
    D(B('السعر القديم يظهر للعملاء. أوقف سطره بتعليق، بلا أن تحذفه، ليظهر السعر الجديد وحده.', 'Customers see the old price. Switch its line off with a comment, without deleting it, so that only the new price shows.'),
      `console.log("Latte 18 SAR");
console.log("Latte 20 SAR");`,
      { out: `Latte 20 SAR` },
      [B('التعليق يبدأ بـ`//`.', 'A comment begins with `//`.'), B('ضع `//` في أول السطر الذي فيه 18.', 'Put `//` at the beginning of the line with 18.')],
      `// console.log("Latte 18 SAR");
console.log("Latte 20 SAR");`),
    D(B('في الكود ثلاثة أخطاء كتابة. أصلحها ليظهر:\n\n`Welcome`\n`2 cups`\n`Enjoy`', 'There are three typing mistakes in the code. Repair them, so that this shows:\n\n`Welcome`\n`2 cups`\n`Enjoy`'),
      `console.log("Welcome);
console.Log(2, "cups");
console.log("Enjoy";`,
      { out: `Welcome
2 cups
Enjoy` },
      [B('واحد في كل سطر: علامة تنصيص، وحرف كبير، وقوس.', 'One in each line: a quote, a capital letter, and a bracket.'), B('السطر الثاني: `console.log` بحرف `l` صغير.', 'The second line: `console.log` with a small `l`.')],
      `console.log("Welcome");
console.log(2, "cups");
console.log("Enjoy");`)
  ],
  code: [
    C(B('قالب أول برنامج لك: انسخه وغيّر الأرقام', 'A template for your first program: copy it and change the numbers'), `// Price of one order. Prices are without VAT.
const cups = 2;
const price = 20;
console.log("Order:", cups, "x", price);
console.log("Before VAT:", cups * price, "SAR");
console.log("VAT 15%:", cups * price * 0.15, "SAR");`, { run: 'js' })
  ],
  words: [
    W('statement', 'أمر واحد كامل في الكود، وفي آخره `;`', 'one complete instruction in the code, with a `;` at its end', 'Each statement runs after the one above it.'),
    W('console', 'المكان الذي يُطبع فيه ما يقوله البرنامج، وفي المتصفح تكتب فيه أيضاً', 'the place where a program prints; in the browser you can type there, too', 'Look at the console: there is an error.'),
    W('DevTools', 'أدوات المطوّر داخل المتصفح، وتُفتح بالمفتاح F12', 'the tools for developers inside the browser, opened with F12', 'Open DevTools and choose the Console tab.'),
    W('comment', 'كلام للناس داخل الكود لا ينفّذه الحاسوب', 'a note for people inside the code; the computer skips it', 'Write a comment that says why, not what.'),
    W('semicolon', 'العلامة `;` في آخر الأمر', 'the sign `;` at the end of a statement', 'Put a semicolon at the end of the line.'),
    W('runtime', 'البرنامج الذي يشغّل جافاسكريبت: المتصفح أو Node.js', 'the program that runs JavaScript: a browser or Node.js', 'The browser and Node.js are two runtimes for one language.')
  ],
  read: [
    R('MDN: What is JavaScript?', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript', 'من أفضل موقع مرجعي للغة: ما جافاسكريبت، وماذا تفعل في الصفحة.', 'From the best reference site for the language: what JavaScript is, and what it does in a page.'),
    R('Chrome DevTools: Console overview', 'https://developer.chrome.com/docs/devtools/console', 'نظرة رسمية على الـ Console: أين هي، وماذا تفعل فيها.', 'The official look at the Console: where it is, and what you can do there.')
  ],
  challenge: B('اكتب من الذاكرة، بلا نظر إلى الدرس، برنامجاً من ستة أسطر يطبع لافتة متجرك: اسمه، وساعات العمل، وثلاثة أصناف بأسعارها، وسعر الأصناف الثلاثة معاً محسوباً لا مكتوباً بيدك. ثم اكسره عن قصد بثلاث طرق: احذف قوساً، واحذف علامة تنصيص، واكتب حرفاً كبيراً في مكان صغير. اقرأ كل رسالة قبل أن تصلح، واكتب في تعليق ماذا تعلّمت من كل واحدة.',
        'Write from memory, without looking at the lesson, a program of six lines that prints the sign of your shop: its name, the hours, three items with their prices, and the price of the three together, worked out and not typed by you. Then break it on purpose in three ways: take away a bracket, take away a quote, and write a capital where a small letter belongs. Read each message before you repair it, and write in a comment what you learned from each.'),
  quiz: [
    Q(B('كتبت `9 * 5;` في ملف وشغّلته، ولم يظهر شيء. ما السبب؟', 'You wrote `9 * 5;` in a file and ran it, and nothing shows. Why?'), [
      B('حُسب، ولم تطلب طباعته', 'it was worked out, and you did not ask to print it'),
      B('الضرب في الملفات يحتاج إلى مكتبة خاصة به', 'multiplying in files needs a library of its own'),
      B('الرقم يجب أن يكون بين علامتي تنصيص', 'a number must be written between two quotes'),
      B('الملف لا يعمل إلا إذا فتحته في المتصفح', 'a file only runs when you open it in a browser')
    ], B('في الـ Console يظهر الناتج وحده، وفي الملف تطلبه بـ`console.log(9 * 5)`.', 'In the Console the result shows by itself, and in a file you ask for it with `console.log(9 * 5)`.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("3 + 4");\n```', 'What does this code print?\n\n```js\nconsole.log("3 + 4");\n```'), ['3 + 4'], B('ما بين علامتي التنصيص نص، فيُطبع كما هو ولا يُحسب.', 'What is between the quotes is text, so it is printed as it is and not worked out.'), { sp: 0 }),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("Cups:", 2 + 3);\n```', 'What does this code print?\n\n```js\nconsole.log("Cups:", 2 + 3);\n```'), ['Cups: 5'], B('الفاصلة تضع مسافة بين القيمتين، والحساب بلا علامات تنصيص يُحسب أولاً.', 'The comma puts a space between the two values, and the calculation has no quotes, so it is worked out first.'), {}),
    Q(B('الرسالة: `ReferenceError: pirce is not defined`. ماذا تفعل؟', 'The message is `ReferenceError: pirce is not defined`. What do you do?'), [
      B('تصحّح الاسم: الحروف مقلوبة', 'correct the name: two letters are swapped'),
      B('تثبّت مكتبة اسمها `pirce`', 'install a library with the name `pirce`'),
      B('تضع `;` في آخر كل سطر', 'put a `;` at the end of each line'),
      B('تعيد تشغيل المتصفح كله', 'close the browser and open it again')
    ], B('‏`is not defined` تعني أن الاسم غير موجود. وأكثر أسبابها خطأ في الكتابة.', '`is not defined` means that the name does not exist. The most common reason is a typing mistake.')),
    Q(B('في ملف من خمسين سطراً، نسيت قوساً في السطر الأربعين. كم سطراً يعمل؟', 'In a file of fifty lines you forgot a bracket in line forty. How many lines run?'), [
      B('لا شيء، فالملف يُقرأ كله أولاً', 'none, as the whole file is read first'),
      B('تسعة وثلاثون، ثم يتوقف عنده', 'thirty-nine, and then it stops there'),
      B('تسعة وأربعون، ويتخطى ذلك السطر', 'forty-nine, and that line is skipped'),
      B('كلها، مع تحذير أصفر في آخرها', 'all of them, with a yellow warning at the end')
    ], B('هذا `SyntaxError`، ويُكتشف قبل أن يبدأ أي سطر. أما `ReferenceError` فيظهر حين يصل التنفيذ إليه.', 'This is a `SyntaxError`, found before any line begins. A `ReferenceError` shows when the program gets there.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\n// console.log("A");\nconsole.log("B");\n```', 'What does this code print?\n\n```js\n// console.log("A");\nconsole.log("B");\n```'), ['B'], B('السطر الأول تعليق، فلا يُنفَّذ. احذف `//` فيعود إلى العمل.', 'The first line is a comment, so it does not run. Take away the `//` and it works again.'), {}),
    Q(B('أي تعليق يفيد من يقرأ الكود بعد سنة؟', 'Which comment helps whoever reads the code after a year?'), [
      B('‏`// Swift charges by the started kilo`', '`// Swift charges by the started kilo`'),
      B('‏`// multiply the kilos by the price`', '`// multiply the kilos by the price`'),
      B('‏`// this is a very important line`', '`// this is a very important line`'),
      B('‏`// print the result on the screen`', '`// print the result on the screen`')
    ], B('هو الوحيد الذي يقول لماذا كُتب الكود هكذا. والباقي يكرر ما يراه القارئ في السطر.', 'It is the only one that says why the code is written this way. The others repeat what the reader sees in the line.')),
    Q(B('شخص لا تعرفه أرسل لك سطراً وقال: الصقه في الـ Console لتربح قسيمة. ماذا قد يفعل السطر؟', 'Somebody you do not know sends you a line and says: paste it into the Console to win a voucher. What can the line do?'), [
      B('يتصرف في حسابك المفتوح باسمك', 'act in your open account, in your name'),
      B('لا شيء، فالـ Console للقراءة فقط', 'nothing, as the Console is only for reading'),
      B('يغيّر ألوان الصفحة إلى أن تحدّثها', 'change the colours until you reload the page'),
      B('يعمل فقط إن كنت مبرمجاً مسجلاً', 'run only if you are a registered developer')
    ], B('الكود يعمل داخل الصفحة بصلاحياتك أنت. لا تلصق ما لا تفهمه، مهما كانت القصة.', 'The code runs inside the page with your own rights. Do not paste what you do not understand, whatever the story.')),
    O(B('ظهرت رسالة خطأ. رتّب ما تفعله:', 'An error message appears. Put what you do in order.'), [
      B('تقرأ نوع الخطأ واسم الشيء', 'read the kind of error and the name in it'),
      B('تذهب إلى رقم السطر', 'go to the number of the line'),
      B('تغيّر شيئاً واحداً', 'change one thing'),
      B('تشغّل مرة أخرى وتنظر', 'run again and look')
    ], B('تغيير واحد في كل مرة. هكذا تعرف ما الذي أصلح المشكلة فعلاً.', 'One change at a time. This is how you know what really repaired it.'))
  ]
};
