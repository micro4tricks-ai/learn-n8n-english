// JavaScript week 1, day 4 — the program in a file: VS Code and Node.js, node file.mjs and --watch, reading Node's long error message, the same language with other tools around it, and a script in a page.
// Checked 2027-01-01: nodejs.org lists 26 as the active LTS line (26.15.1) and 24 in maintenance until April 2028. The commands and both error messages ran here on Node 24.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامجك في ملف', 'Your program in a file'),
  goal: B('تكتب برنامجك في ملف وتشغّله بـNode، وتقرأ رسالته الطويلة بلا خوف، وتعرف أي كود للمتصفح وأي كود لجهازك.',
        'Write your program in a file and run it with Node, read its long message without fear, and know which code is for the browser and which is for your computer.'),
  learn: [
    L(B('محرر وNode.js: مرة واحدة ثم تنساها', 'An editor and Node.js: once, and then forget about it'),
      B('ما كتبته في الـ Console ضاع حين أغلقتها. البرنامج الذي يبقى يُكتب في **ملف**. تحتاج إلى شيئين، وكلاهما مجاني:\n\n**1. Visual Studio Code**، محرر يلوّن الكود ويعلّم الخطأ تحت الكلمة قبل أن تشغّل. من `code.visualstudio.com`. بعد التثبيت: `File` ثم `Open Folder`، واختر مجلداً جديداً اسمه `js-week1`.\n\n**2. Node.js**، البرنامج الذي يشغّل جافاسكريبت خارج المتصفح. من `nodejs.org`، واختر النسخة المكتوب بجانبها **LTS**: هذه تُصلح ثغراتها سنوات. وقت كتابة الدرس هي 26، وكل ما في الأشهر الأولى يعمل على 24 أيضاً.\n\nثم افتح الطرفية **داخل المحرر**: قائمة `Terminal` ثم `New Terminal`. الطرفية مكان تكتب فيه أوامر للحاسوب نفسه. واسأل هل Node موجود:\n\n`node --version`\n\nإذا ظهر رقم فأنت جاهز.',
        'What you typed into the Console was lost when you closed it. A program that stays is written in **a file**. You need two things, and both are free:\n\n**1. Visual Studio Code**, an editor that colours the code and marks a mistake under the word before you run it. From `code.visualstudio.com`. After installing: `File`, then `Open Folder`, and choose a new folder called `js-week1`.\n\n**2. Node.js**, the program that runs JavaScript outside the browser. From `nodejs.org`, and choose the version with **LTS** next to it: its security holes are repaired for years. When this lesson was written that was 26, and everything in the first months works on 24, too.\n\nThen open the terminal **inside the editor**: the menu `Terminal`, and then `New Terminal`. The terminal is a place where you type commands for the computer itself. Ask whether Node is there:\n\n`node --version`\n\nWhen a number shows, you are ready.'),
      `PS C:\\Users\\you\\js-week1> node --version
v26.15.1
PS C:\\Users\\you\\js-week1> npm --version
11.9.0`,
      B('‏`node is not recognized` بعد التثبيت؟ الطرفية المفتوحة لا تعرف ما ثُبّت بعدها. أغلق VS Code كله وافتحه من جديد قبل أن تعيد التثبيت.', '`node is not recognized` after installing? A terminal that was already open does not know what was installed afterwards. Close the whole of VS Code and open it again, before you install a second time.'), { show: 1, lang: 'text' }),
    L(B('أول ملف، وكيف يعمل وحده بعد كل حفظ', 'The first file, and how it runs by itself after each save'),
      B('في VS Code أنشئ ملفاً اسمه `order.mjs`، واكتب فيه المثال، واحفظ بـ`Ctrl + S`. ثم في الطرفية:\n\n`node order.mjs`\n\n**لماذا `.mjs` لا `.js`؟** كلاهما جافاسكريبت. الحرف `m` يقول لـNode: «هذا ملف حديث»، وستحتاج إلى ذلك من الأسبوع 15. ابدأ به من اليوم.\n\n**الاسم:** حروف صغيرة، وشرطة بين الكلمات، بلا مسافات: `price-list.mjs`. الملف الذي اسمه `my file.mjs` يحتاج إلى علامتي تنصيص في كل أمر.\n\n**حيلة توفّر عليك ساعات:**\n\n`node --watch order.mjs`\n\nالآن كلما حفظت الملف عمل وحده من جديد. اجعل الكود في اليسار والطرفية في الأسفل، واكتب واحفظ وانظر. للإيقاف: `Ctrl + C`.\n\nومن الطرفية تحتاج اليوم إلى أربعة أوامر فقط:\n\n| الأمر | ما يفعل |\n|---|---|\n| `dir` (أو `ls`) | يعرض ملفات المجلد |\n| `cd js-week1` | يدخل المجلد |\n| `cd ..` | يعود إلى المجلد الذي فوقه |\n| السهم إلى أعلى | يعيد آخر أمر |',
        'In VS Code make a file called `order.mjs`, write the example in it, and save with `Ctrl + S`. Then in the terminal:\n\n`node order.mjs`\n\n**Why `.mjs` and not `.js`?** Both are JavaScript. The letter `m` tells Node “this is a modern file”, and you will need that from week 15 on. Begin with it today.\n\n**The name:** small letters, a dash between words, and no spaces: `price-list.mjs`. A file called `my file.mjs` needs quotes in each command.\n\n**A trick that saves you hours:**\n\n`node --watch order.mjs`\n\nNow the file runs again by itself each time you save it. Put the code on the left and the terminal below, and write, save and look. To stop it: `Ctrl + C`.\n\nFrom the terminal you only need four commands today:\n\n| The command | What it does |\n|---|---|\n| `dir` (or `ls`) | shows the files of the folder |\n| `cd js-week1` | goes into the folder |\n| `cd ..` | goes back to the folder above |\n| the up arrow | brings back the last command |'),
      `// order.mjs
const product = "House blend";
const bags = 2;
const price = 23;
console.log(product + ":", bags, "bags");
console.log("To pay:", bags * price, "SAR");`,
      B('غيّرت الكود، وشغّلت، والنتيجة قديمة؟ انظر إلى اسم الملف في أعلى VS Code: نقطة بجانبه تعني أنه **لم يُحفظ**. فعّل الحفظ التلقائي من `File` ثم `Auto Save`.', 'You changed the code, ran it, and the result is the old one? Look at the name of the file at the top of VS Code: a dot next to it means that it **was not saved**. Turn on saving by itself: `File`, and then `Auto Save`.'), { node: 1 }),
    L(B('رسالة Node طويلة، وتحتاج منها ثلاثة أسطر', 'Node\'s message is long, and you need three lines of it'),
      B('في المتصفح كانت الرسالة سطراً واحداً. في Node تأتي عشرون سطراً، فيخاف المبتدئ. لكن الجواب في **الأسطر الخمسة الأولى**:\n\n```\nC:\\js-week1\\order.mjs:3\nprint("Done");\n^\n\nReferenceError: print is not defined\n    at file:///C:/js-week1/order.mjs:3:1\n    at ModuleJob.run (node:internal/modules/esm/module_job:430:25)\n```\n\n1. **أين:** `order.mjs:3` يعني الملف والسطر الثالث.\n2. **السطر نفسه**، وعلامة `^` تحت المكان.\n3. **ماذا:** النوع والشرح.\n\nوكل سطر فيه `node:internal` هو من داخل Node نفسه. **تخطّه.** ابحث فقط عن الأسطر التي فيها **اسم ملفك**.\n\nوفي طرفية VS Code تستطيع أن تضغط `Ctrl` وتنقر على اسم الملف، فيفتح عند السطر.\n\nورسالة أخرى ستراها كثيراً:\n\n`Error: Cannot find module \'C:\\js-week1\\oder.mjs\'`\n\nليست خطأ في الكود! لم يجد Node **الملف**: اسمه مكتوب خطأ، أو الطرفية في مجلد آخر. اكتب `dir` وانظر.',
        'In the browser the message was one line. In Node twenty lines come, and a beginner is scared. But the answer is in **the first five lines**:\n\n```\nC:\\js-week1\\order.mjs:3\nprint("Done");\n^\n\nReferenceError: print is not defined\n    at file:///C:/js-week1/order.mjs:3:1\n    at ModuleJob.run (node:internal/modules/esm/module_job:430:25)\n```\n\n1. **Where:** `order.mjs:3` means the file, and line three.\n2. **The line itself**, with a `^` under the place.\n3. **What:** the kind and the explanation.\n\nEach line with `node:internal` comes from inside Node itself. **Skip it.** Only look for lines with **the name of your file**.\n\nIn the terminal of VS Code you can hold `Ctrl` and click on the name of the file, and it opens at that line.\n\nThere is another message that you will often see:\n\n`Error: Cannot find module \'C:\\js-week1\\oder.mjs\'`\n\nIt is not a mistake in the code! Node did not find **the file**: its name is typed wrong, or the terminal is in another folder. Type `dir` and look.'),
      `const product = "House blend";
console.log(product);
print("Done");`,
      B('لا تنسخ الرسالة كلها إلى محرك البحث: فيها اسم مجلدك واسمك. انسخ سطر النوع والشرح وحده، مثل `ReferenceError: print is not defined`.', 'Do not copy the whole message into a search engine: it has the name of your folder, and your own name. Copy only the line with the kind and the explanation, such as `ReferenceError: print is not defined`.'), { node: 1, err: 1 }),
    L(B('اللغة واحدة، والأدوات حولها تختلف', 'One language, with other tools around it'),
      B('نسخت كوداً من الإنترنت إلى ملف، وشغّلته بـNode، فظهر:\n\n`ReferenceError: document is not defined`\n\nالكود صحيح. لكنه مكتوب **للمتصفح**. جافاسكريبت نفسها صغيرة: أرقام ونصوص ومتغيرات وقرارات. والباقي يعطيه **المكان** الذي تعمل فيه:\n\n| | المتصفح | Node.js |\n|---|---|---|\n| الصفحة وأزرارها: `document` | نعم | لا |\n| ملفات الجهاز: `node:fs` | لا | نعم |\n| ما كُتب في الأمر: `process.argv` | لا | نعم |\n| الطباعة: `console.log` | نعم | نعم |\n| طلب من الشبكة: `fetch` | نعم | نعم |\n\nولماذا لا يقرأ المتصفح ملفاتك؟ **لحمايتك.** لو استطاع لقرأ أي موقع تفتحه صورك. أما البرنامج الذي تشغّله أنت بـNode فله صلاحياتك كلها. ولهذا لا تشغّل ملفاً لا تعرف مصدره.\n\nحين تقرأ مثالاً في أي مكان اسأل أولاً: **للمتصفح أم لـNode؟** كلمة `document` تعني المتصفح، و`node:` و`process` تعنيان Node.',
        'You copied some code from the internet into a file, ran it with Node, and got:\n\n`ReferenceError: document is not defined`\n\nThe code is right. But it is written **for the browser**. JavaScript itself is small: numbers, texts, variables and decisions. The rest is given by **the place** where it runs:\n\n| | The browser | Node.js |\n|---|---|---|\n| The page and its buttons: `document` | yes | no |\n| The files of the computer: `node:fs` | no | yes |\n| What was typed in the command: `process.argv` | no | yes |\n| Printing: `console.log` | yes | yes |\n| Asking the network: `fetch` | yes | yes |\n\nAnd why does a browser not read your files? **To protect you.** If it could, each site that you open could read your photos. But a program that you run with Node has all your own rights. That is why you do not run a file when you do not know where it comes from.\n\nWhen you read an example anywhere, first ask: **for the browser, or for Node?** The word `document` means the browser, and `node:` and `process` mean Node.'),
      `console.log("document:", typeof document);
console.log("process:", typeof process);
console.log("fetch:", typeof fetch);
console.log("console:", typeof console);`,
      B('‏`typeof` تعطي `"undefined"` لاسم غير موجود بلا خطأ. لذلك يُسأل بها «أين أنا؟». أما ذكر الاسم وحده فيوقف البرنامج.', '`typeof` gives `"undefined"` for a name that does not exist, without an error. That is how you ask “where am I?”. The name alone stops the program.'), { node: 1 }),
    L(B('كود داخل صفحة', 'Code inside a page'),
      B('الصفحة ملف نصي أيضاً، ينتهي بـ`.html`. وتضع فيها جافاسكريبت بالوسم `<script>`. أنشئ ملفاً اسمه `index.html`، واكتب فيه المثال، وانقر عليه مرتين ليفتح في المتصفح.\n\nماذا يحدث؟\n\n1. يقرأ المتصفح الصفحة من أعلى إلى أسفل: عنوان، ثم فقرة.\n2. يصل إلى `<script>` فيشغّل ما فيه.\n3. ‏`document.querySelector("#price")` تجد العنصر الذي اسمه `price`.\n4. ‏`.textContent = ...` تكتب فيه.\n\nلا تحفظ هذه الأسماء اليوم؛ لها الأسبوع 12 كله. المهم الفكرة: **الكود يجد مكاناً في الصفحة، ويكتب فيه.**\n\nلاحظ أن `<script>` في **آخر** الصفحة. لو وضعته في أولها لبحث عن عنصر لم يُقرأ بعد، ولظهر خطأ فيه كلمة `null`. وحين يكبر الكود تنقله إلى ملف وحده:\n\n`<script src="app.js" defer></script>`\n\nوكلمة `defer` تعني: انتظر حتى تُقرأ الصفحة كلها.\n\nوأين ذهبت `console.log`؟ إلى الـ Console، والزائر لا يراها. هي لك أنت.',
        'A page is a text file, too, with a name that ends in `.html`. You put JavaScript into it with the tag `<script>`. Make a file called `index.html`, write the example in it, and double-click it to open it in the browser.\n\nWhat happens?\n\n1. The browser reads the page from top to bottom: a heading, and then a paragraph.\n2. It gets to `<script>` and runs what is inside.\n3. `document.querySelector("#price")` finds the element with the name `price`.\n4. `.textContent = ...` writes into it.\n\nDo not learn these names today; the whole of week 12 is for them. What matters is the idea: **the code finds a place in the page, and writes there.**\n\nNotice that `<script>` is at **the end** of the page. At the beginning it would look for an element that has not been read yet, and you would get an error with the word `null` in it. When the code grows you move it to a file of its own:\n\n`<script src="app.js" defer></script>`\n\nThe word `defer` means: wait until the whole page has been read.\n\nAnd where did `console.log` go? To the Console, and a visitor does not see it. It is for you.'),
      `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Today's price</title>
<h1>House blend</h1>
<p>Price of 2 bags: <b id="price">...</b></p>
<script>
  const bags = 2;
  const price = 23;
  document.querySelector("#price").textContent = bags * price + " SAR";
  console.log("The script ran to the end");
</script>`,
      B('كل من يفتح صفحتك يستطيع أن يقرأ كود `<script>` كاملاً بـ`Ctrl + U`. لا تكتب فيه كلمة مرور، ولا مفتاح خدمة، ولا سعر الشراء من المورّد.', 'Whoever opens your page can read the whole code in `<script>` with `Ctrl + U`. Do not write a password, the key of a service, or the price that you pay your supplier into it.'), { run: 'html' })
  ],
  practice: [
    P('ثبّت VS Code وNode.js، وافتح الطرفية داخل المحرر، واكتب `node --version`.', 'Install VS Code and Node.js, open the terminal inside the editor, and type `node --version`.', 'رقم يبدأ بـ`v`، مثل `v26.15.1`. أي رقم من 24 وما فوق مناسب.', 'A number that begins with `v`, such as `v26.15.1`. Anything from 24 up is fine.'),
    P('أنشئ `order.mjs` من الدرس الثاني وشغّله بـ`node order.mjs`.', 'Make `order.mjs` from the second lesson, and run it with `node order.mjs`.', '`House blend: 2 bags` ثم `To pay: 46 SAR`.', '`House blend: 2 bags`, and then `To pay: 46 SAR`.'),
    P('شغّل `node --watch order.mjs`، ثم غيّر عدد الأكياس إلى 5 واحفظ، بلا أن تلمس الطرفية.', 'Run `node --watch order.mjs`, then change the bags to 5 and save, without touching the terminal.', 'تظهر النتيجة الجديدة وحدها: `To pay: 115 SAR`. أوقفه بـ`Ctrl + C`.', 'The new result shows by itself: `To pay: 115 SAR`. Stop it with `Ctrl + C`.'),
    P('اكتب `node oder.mjs` بخطأ في الاسم، ثم أضف `print(1);` إلى الملف الصحيح وشغّله.', 'Type `node oder.mjs` with a mistake in the name, and then add `print(1);` to the right file and run that.', 'رسالتان مختلفتان: الأولى `Cannot find module`، والثانية `print is not defined` مع رقم السطر.', 'Two different messages: first `Cannot find module`, and then `print is not defined` with the number of the line.'),
    P('في آخر `order.mjs` اكتب `console.log(document.title);` وشغّله بـNode. ثم اكتب السطر نفسه في Console المتصفح.', 'At the end of `order.mjs` write `console.log(document.title);` and run it with Node. Then type the same line into the Console of the browser.', 'في Node: `document is not defined`. وفي المتصفح: عنوان الصفحة المفتوحة.', 'In Node: `document is not defined`. In the browser: the title of the open page.'),
    P('أنشئ `index.html` من الدرس الأخير وافتحه، ثم انقل `<script>` كله إلى ما فوق `<h1>` وحدّث الصفحة.', 'Make `index.html` from the last lesson and open it, and then move the whole `<script>` above the `<h1>` and reload the page.', 'أولاً `46 SAR`. وبعد النقل تبقى النقاط الثلاث، وفي الـ Console خطأ فيه `null`.', 'First `46 SAR`. After moving it the three dots stay, and the Console shows an error with `null`.')
  ],
  drills: [
    M(B('الملف `report.mjs` في المجلد المفتوح. اكتب الأمر الذي يشغّله.', 'The file `report.mjs` is in the open folder. Type the command that runs it.'), ['node report.mjs', 'node ./report.mjs', 'node .\\report.mjs'],
      [B('اسم البرنامج الذي يشغّل، ثم اسم الملف.', 'The name of the program that runs it, and then the name of the file.'), B('يبدأ بـ`node`.', 'It begins with `node`.')], `Orders today: 14`),
    M(B('تكتب الكود وتحفظ كل دقيقة. اكتب الأمر الذي يعيد تشغيل `report.mjs` وحده بعد كل حفظ.', 'You write and save each minute. Type the command that runs `report.mjs` again by itself after each save.'), ['node --watch report.mjs', 'node --watch ./report.mjs', 'node --watch .\\report.mjs'],
      [B('كلمة «راقب» بالإنجليزية، وقبلها شرطتان.', 'The English word for keeping an eye on something, with two dashes in front.'), B('تأتي بين `node` واسم الملف.', 'It goes between `node` and the name of the file.')], `Orders today: 14
Completed running 'report.mjs'. Waiting for file changes before restarting...`),
    M(B('الطرفية في `C:\\Users\\you`، وملفك في المجلد `js-week1` داخله. اكتب الأمر الذي يدخل المجلد.', 'The terminal is in `C:\\Users\\you`, and your file is in the folder `js-week1` inside it. Type the command that goes into the folder.'), ['cd js-week1', 'cd ./js-week1', 'cd .\\js-week1', 'cd C:\\Users\\you\\js-week1'],
      [B('حرفان، من change directory.', 'Two letters, from change directory.'), B('‏`cd` ثم اسم المجلد.', '`cd`, and then the name of the folder.')], `PS C:\\Users\\you\\js-week1>`),
    D(B('هذا الكود من ملف Node، وفيه سطر للمتصفح فقط يوقفه. احذفه، ليطبع الباقي سطرين.', 'This code is from a file for Node, and one line in it is only for the browser and stops it. Take it out, so that the rest prints two lines.'),
      `const bags = 2;
console.log("Bags:", bags);
document.title = "Order";
console.log("Saved");`,
      { out: `Bags: 2
Saved` },
      [B('أي كلمة تخص الصفحة؟', 'Which word belongs to a page?'), B('احذف السطر الذي فيه `document`.', 'Delete the line with `document`.')],
      `const bags = 2;
console.log("Bags:", bags);
console.log("Saved");`),
    D(B('وصلت هذه الرسالة:\n\n`order.mjs:3`\n`console.log(totl);`\n`ReferenceError: totl is not defined`\n\nأصلح السطر الذي تشير إليه، ولا تلمس غيره.', 'This message came:\n\n`order.mjs:3`\n`console.log(totl);`\n`ReferenceError: totl is not defined`\n\nRepair the line that it points to, and do not touch the others.'),
      `const price = 23;
const total = price * 4;
console.log(totl);
console.log("end");`,
      { out: `92
end` },
      [B('الرقم بعد اسم الملف هو رقم السطر.', 'The number after the name of the file is the line.'), B('الاسم في السطر الثاني `total`.', 'In the second line the name is `total`.')],
      `const price = 23;
const total = price * 4;
console.log(total);
console.log("end");`)
  ],
  code: [
    C(B('صفحة فارغة جاهزة لتجاربك، مع ملف كود وحده', 'An empty page for your trials, with the code in a file of its own'), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Try it</title>
<h1>Try it</h1>
<p id="out"></p>
<script src="app.js" defer></script>
<!-- app.js, next to this file:
     document.querySelector("#out").textContent = "It works"; -->`, { show: 1, lang: 'html' })
  ],
  words: [
    W('Node.js', 'برنامج يشغّل جافاسكريبت خارج المتصفح', 'the program that runs JavaScript outside the browser', 'Run the file with Node.js.'),
    W('terminal', 'نافذة تكتب فيها أوامر للحاسوب', 'a window where you type commands for the computer', 'Open the terminal and type `node --version`.'),
    W('editor', 'برنامج تكتب فيه الكود، مثل VS Code', 'the program in which you write code, such as VS Code', 'The editor marks the mistake before you run the file.'),
    W('LTS', 'نسخة تُصلح ثغراتها سنوات، وهي الأنسب للعمل', 'a version that gets repairs for years; the right one for work', 'Install the LTS version of Node.js.'),
    W('script tag', 'الوسم `<script>` الذي يضع الكود في الصفحة', 'the tag `<script>` that puts code into a page', 'The script tag is at the end of the page.'),
    W('file extension', 'ما بعد النقطة في اسم الملف، مثل `.mjs`', 'what comes after the dot in the name of a file, such as `.mjs`', 'The file extension tells Node how to read the file.')
  ],
  read: [
    R('Node.js: Run Node.js scripts from the command line', 'https://nodejs.org/en/learn/command-line/run-nodejs-scripts-from-the-command-line', 'صفحة رسمية قصيرة عن تشغيل ملف، ومنها `--watch`.', 'A short official page on running a file, with `--watch` in it.'),
    R('MDN: What is JavaScript? — Adding JavaScript to your page', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript#how_do_you_add_javascript_to_your_page', 'كيف تضع الكود في الصفحة، ومتى تحتاج إلى `defer`.', 'How to put code into a page, and when you need `defer`.')
  ],
  challenge: B('اصنع نسختين من برنامج واحد: يحسب سعر ثلاثة أكياس قهوة مع أجرة توصيل 15 ريالاً. الأولى `bags.mjs` تطبع في الطرفية، والثانية `bags.html` تكتب في الصفحة. كم سطراً بقي كما هو في الاثنتين؟ علّم الأسطر المختلفة بتعليق. هذا هو الفرق الحقيقي بين المتصفح وNode: الحساب واحد، وطريقة العرض تختلف.',
        'Make two versions of one program: it works out the price of three bags of coffee with 15 riyals for delivery. The first, `bags.mjs`, prints in the terminal, and the second, `bags.html`, writes into the page. How many lines are the same in both? Mark the different ones with a comment. This is the real difference between the browser and Node: the calculation is the same, and the way to show it is not.'),
  quiz: [
    T(B('الملف `menu.mjs` في المجلد المفتوح. ما الأمر الذي يشغّله؟', 'The file `menu.mjs` is in the open folder. Which command runs it?'), ['node menu.mjs', 'node ./menu.mjs', 'node .\\menu.mjs'], B('‏`node` هو البرنامج الذي يشغّل، وبعده اسم الملف كاملاً مع ما بعد النقطة.', '`node` is the program that runs it, followed by the full name of the file, with what comes after the dot.'), {}),
    Q(B('‏`Error: Cannot find module \'C:\\js\\oder.mjs\'`. أين المشكلة؟', '`Error: Cannot find module \'C:\\js\\oder.mjs\'`. Where is the problem?'), [
      B('في اسم الملف أو في المجلد', 'in the name of the file, or in the folder'),
      B('في السطر الأول من الكود', 'in the first line of the code itself'),
      B('في مكتبة يجب أن تُثبَّت', 'in a library that has to be installed'),
      B('في نسخة Node القديمة جداً', 'in a version of Node that is too old')
    ], B('لم يصل Node إلى الكود أصلاً. اكتب `dir` وقارن الاسم حرفاً حرفاً.', 'Node did not get as far as the code. Type `dir`, and compare the name letter by letter.')),
    Q(B('في رسالة خطأ من عشرين سطراً، أي الأسطر تهمك؟', 'In an error message of twenty lines, which ones matter to you?'), [
      B('التي فيها اسم ملفك، وسطر النوع', 'those with your file\'s name, and the kind'),
      B('كلها، من الأول حتى السطر الأخير', 'all of them, from the first to the very last'),
      B('الأخيرة، فيها رقم نسخة Node', 'the last ones, with the version of Node'),
      B('التي فيها `node:internal` وحدها', 'only those that have `node:internal` in them')
    ], B('أسطر `node:internal` من داخل Node. المكان والسبب في الأسطر الأولى.', 'The lines with `node:internal` are from inside Node. The place and the reason are in the first lines.')),
    Q(B('شغّلت كوداً بـNode فظهر `document is not defined`. ما معناها؟', 'You ran some code with Node and got `document is not defined`. What does it mean?'), [
      B('الكود مكتوب للمتصفح', 'the code was written for a browser'),
      B('الملف يحتاج إلى عنوان', 'the file needs a title at the top'),
      B('مكتبة `document` ناقصة', 'the library `document` is missing'),
      B('الكود فيه خطأ في الكتابة', 'there is a typing mistake in the code')
    ], B('‏`document` هي الصفحة، ولا صفحة في Node. شغّله في المتصفح، أو اكتب نسخة أخرى منه.', '`document` is the page, and there is no page in Node. Run it in a browser, or write another version.')),
    Q(B('لماذا لا يستطيع موقع تزوره أن يقرأ ملفات جهازك؟', 'Why can a site that you visit not read the files on your computer?'), [
      B('المتصفح لا يعطي الكود هذه القدرة', 'the browser does not give code that power'),
      B('جافاسكريبت لا تعرف الملفات في أي مكان', 'JavaScript has no idea of files anywhere'),
      B('الملفات على جهازك مشفّرة دائماً', 'the files on your computer are always encrypted'),
      B('الموقع يستطيع، لكن القانون يمنعه', 'the site can, but the law forbids it')
    ], B('المكان هو الذي يعطي القدرات. وNode يعطيها للكود، فلا تشغّل به ملفاً مجهولاً.', 'The place gives the powers. Node does give this one to the code, so do not run an unknown file with it.')),
    T(B('ما الوسم الذي يضع كود جافاسكريبت في صفحة HTML؟ اكتب اسمه.', 'Which tag puts JavaScript code into an HTML page? Write its name.'), ['script', '<script>'], B('‏`<script>` في آخر الصفحة، أو في الأعلى مع `defer` وملف مستقل.', '`<script>` at the end of the page, or at the top with `defer` and a file of its own.'), {}),
    Q(B('وضعت `<script>` فوق `<h1>`، فلم يجد الكود العنوان. لماذا؟', 'You put `<script>` above the `<h1>`, and the code did not find the heading. Why?'), [
      B('الصفحة تُقرأ من أعلى إلى أسفل', 'a page is read from top to bottom'),
      B('الكود لا يعمل إلا في ملف وحده', 'code only works in a file of its own'),
      B('العنوان يحتاج إلى لون أولاً', 'the heading needs a colour first'),
      B('‏`<h1>` لا يقرؤه الكود أبداً', 'code can never read an `<h1>` at all')
    ], B('حين عمل الكود لم يكن العنوان قد قُرئ. ‏`defer` تحل هذا لملف مستقل.', 'When the code ran the heading had not been read yet. `defer` solves this for a separate file.')),
    T(B('أي كلمة تضيفها بعد `node` ليعيد تشغيل الملف وحده بعد كل حفظ؟', 'Which word do you add after `node` so that it runs the file again by itself after each save?'), ['--watch', 'watch'], B('هكذا: `node --watch file.mjs`. اكتب واحفظ وانظر، وأوقفه بـ`Ctrl + C`.', 'Like this: `node --watch file.mjs`. Write, save and look, and stop it with `Ctrl + C`.'), {}),
    O(B('من الفكرة إلى أول نتيجة على الشاشة. رتّب:', 'From the idea to the first result on the screen. Put it in order.'), [
      B('افتح المجلد في VS Code', 'open the folder in VS Code'),
      B('أنشئ `order.mjs` واكتب الكود', 'make `order.mjs` and write the code'),
      B('احفظ الملف', 'save the file'),
      B('شغّل `node order.mjs`', 'run `node order.mjs`'),
      B('اقرأ النتيجة أو رسالة الخطأ', 'read the result, or the error message')
    ], B('الخطوة التي ينساها الجميع هي الحفظ. فعّل `Auto Save` فلا تنساها.', 'The step that everybody forgets is saving. Turn on `Auto Save`, and you do not forget it.'))
  ]
};
