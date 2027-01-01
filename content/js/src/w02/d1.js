// JavaScript week 2, day 1 — inside a text: places numbered from zero, length, cutting a piece, a text that never changes, quotes inside quotes, and why an emoji counts as two.
// Checked 2027-01-01 on Node 24 and in Edge; the lengths of the Arabic words and the emoji were measured.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('داخل النص', 'Inside a text'),
  goal: B('تقرأ أي حرف من مكانه، وتقطع جزءاً من رمز طلب، وتعرف لماذا لا يتغير النص حين تأمره، وكيف تكتب علامة تنصيص داخل نص، ولماذا يُعد الرمز التعبيري حرفين.',
        'Read any letter by its place, cut a part out of an order code, find out why a text does not change when you tell it to, how to write a quote inside a text, and why an emoji counts as two.'),
  learn: [
    L(B('النص صف من الحروف، مرقّم من صفر', 'A text is a row of letters, numbered from zero'),
      B('رقم الطلب في متجر المخا: `RYD-0207-B`. فيه المدينة، ثم الرقم، ثم نوع التوصيل. لتقرأ منه جزءاً تحتاج إلى أماكن الحروف.\n\nلكل حرف رقم، والعد يبدأ من **صفر**:\n\n| R | Y | D | - | 0 | 2 | 0 | 7 | - | B |\n|---|---|---|---|---|---|---|---|---|---|\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n\n- `code[0]` هو الحرف الأول.\n- `code.length` عدد الحروف كلها: 10. المسافات والشرطات تُعد أيضاً.\n- آخر حرف في المكان `length - 1`، لأننا بدأنا من صفر. وأسهل منه: `code.at(-1)`، أي الأول من النهاية.\n\nوماذا لو طلبت مكاناً لا وجود له؟ `code[50]` تعطي `undefined`، بلا رسالة خطأ. وهذه هي المشكلة: يمضي البرنامج ومعه قيمة فارغة.',
        'An order number at Mokha Coffee: `RYD-0207-B`. It holds the city, then the number, and then the kind of delivery. To read a part of it you need the places of the letters.\n\nEach letter has a number, and counting begins at **zero**:\n\n| R | Y | D | - | 0 | 2 | 0 | 7 | - | B |\n|---|---|---|---|---|---|---|---|---|---|\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n\n- `code[0]` is the first letter.\n- `code.length` is how many there are: 10. Spaces and dashes count, too.\n- The last letter is at `length - 1`, because we began at zero. An easier way is `code.at(-1)`, the first from the end.\n\nAnd what if you ask for a place that does not exist? `code[50]` gives `undefined`, with no error message. That is the trouble: the program goes on with an empty value.'),
      `const code = "RYD-0207-B";
console.log(code[0]);
console.log(code.length);
console.log(code[code.length - 1]);
console.log(code.at(-1));
console.log(code[50]);`,
      B('‏`code[code.length]` تعطي `undefined` دائماً، وهي من أشهر الأخطاء في البرمجة كلها. عشرة حروف أماكنها من 0 إلى 9، ولا مكان رقمه 10.', '`code[code.length]` is always `undefined`, and it is one of the best-known mistakes in all of programming. Ten letters have the places 0 to 9, and there is no place 10.'), { run: 'js' }),
    L(B('اقطع جزءاً: `slice`', 'Cut out a piece: `slice`'),
      B('تكتب `code.slice(من, إلى)`، وتقرأها هكذا: **من هذا المكان، وقف قبل ذاك**.\n\n- `code.slice(0, 3)` تعطي `RYD`. الأماكن 0 و1 و2. المكان 3 **لا يدخل**.\n- `code.slice(4)` من المكان 4 إلى الآخر: `0207-B`.\n- `code.slice(-1)` آخر حرف، و`code.slice(-4)` آخر أربعة.\n- `code.slice(0, -2)` كل شيء إلا آخر حرفين.\n\nلماذا لا يدخل المكان الأخير؟ لأن الطرح يعطيك الطول مباشرة: من 4 إلى 8 أربعة حروف.\n\nوفائدة يومية: لا تعرض رقم جوال العميل كاملاً في شاشة يراها الجميع. آخر أربعة أرقام تكفي سارة لتتأكد.\n\nالأماكن الثابتة تعمل فقط حين يكون الشكل ثابتاً. إذا صار رمز المدينة أربعة حروف، فكل ما بعده يتحرك. غداً تقطع عند **العلامة** لا عند الرقم.',
        'You write `code.slice(from, to)`, and read it like this: **from this place, stop before that one**.\n\n- `code.slice(0, 3)` gives `RYD`. The places 0, 1 and 2. Place 3 is **not in it**.\n- `code.slice(4)` goes from place 4 to the end: `0207-B`.\n- `code.slice(-1)` is the last letter, and `code.slice(-4)` the last four.\n- `code.slice(0, -2)` is all but the last two letters.\n\nWhy is the last place left out? Because then subtracting gives you the length at once: from 4 to 8 is four letters.\n\nOne use for every day: do not show the full phone number of a customer on a screen that everybody sees. The last four digits are enough for Sara to check.\n\nFixed places only work while the form is fixed. When the code of a city gets four letters, all that comes after it moves. Tomorrow you will cut at **the sign**, and not at a number.'),
      `const code = "RYD-0207-B";
console.log(code.slice(0, 3));
console.log(code.slice(4, 8));
console.log(code.slice(-1));
console.log(code.slice(0, -2));
const phone = "0501234567";
console.log("Phone ending in " + phone.slice(-4));
console.log(Number(code.slice(4, 8)) + 1);`,
      B('‏`slice` تعطي نصاً دائماً، فالقطعة `0207` ليست الرقم 207. حوّلها بـ`Number` قبل الحساب. ورقم الجوال بالعكس: اتركه نصاً، وإلا ضاع الصفر الأول.', '`slice` always gives text, so the piece `0207` is not the number 207. Convert it with `Number` before you calculate. A phone number is the other way round: leave it as text, or its first zero is lost.'), { run: 'js' }),
    L(B('النص لا يتغير أبداً', 'A text never changes'),
      B('شغّل المثال وانظر إلى السطر الثاني. كتبنا `name.toUpperCase()` وبقي الاسم صغيراً!\n\nالأمر عمل، لكنه **لم يغيّر** النص. صنع نصاً جديداً وأعطاك إياه، وأنت لم تأخذه. النص في جافاسكريبت ثابت، ولا أمر يغيّره في مكانه. وهذه قاعدة لكل ما ستتعلمه غداً: `trim` و`replaceAll` و`toLowerCase` كلها تعطي نصاً **جديداً**.\n\nفماذا تفعل؟ خذ الناتج في اسم:\n\n`const loud = name.toUpperCase();`\n\nوتغيير حرف واحد؟ `name[0] = "S"` لا تعمل. وفي ملف `.mjs` توقف البرنامج بخطأ `TypeError`، وفي الصفحة هنا لا يحدث شيء، بصمت. ابنِ نصاً جديداً من قطعتين:\n\n`name[0].toUpperCase() + name.slice(1)`\n\nاقرأها: الحرف الأول كبيراً، ثم الباقي كما هو. ستكتبها كثيراً.',
        'Run the example and look at the second line. We wrote `name.toUpperCase()`, and the name is still small!\n\nThe command worked, but it **did not change** the text. It made a new text and gave it to you, and you did not take it. A text in JavaScript is fixed, and no command changes it where it is. This is a rule for all that you learn tomorrow: `trim`, `replaceAll` and `toLowerCase` all give a **new** text.\n\nSo what do you do? Take the result into a name:\n\n`const loud = name.toUpperCase();`\n\nAnd to change one letter? `name[0] = "S"` does not work. In an `.mjs` file it stops the program with a `TypeError`, and in the page here nothing happens, in silence. Build a new text from two pieces:\n\n`name[0].toUpperCase() + name.slice(1)`\n\nRead it: the first letter as a capital, and then the rest as it is. You will write this often.'),
      `const name = "sara";
name.toUpperCase();
console.log(name);
const loud = name.toUpperCase();
console.log(loud);
const nice = name[0].toUpperCase() + name.slice(1);
console.log(nice);
console.log(name);`,
      B('برنامج «ينظّف» البريد بسطر `email.trim();` وحده لا ينظّف شيئاً، ولا يشتكي. ابحث عن السطر الذي يبدأ باسم وينتهي بأمر، ولا يوجد `=` في أوله.', 'A program that “cleans” an email with the line `email.trim();` alone cleans nothing, and does not complain. Look for a line that begins with a name and ends with a command, with no `=` at its front.'), { run: 'js' }),
    L(B('علامات داخل النص: `\\"` و`\\n`', 'Signs inside a text: `\\"` and `\\n`'),
      B('رسالة فيها علامة تنصيص: `"She said "yes""`. أين ينتهي النص؟ بعد `said ` مباشرة، والباقي خطأ `SyntaxError`.\n\nعندك ثلاث طرق، بهذا الترتيب:\n\n1. استعمل علامة أخرى من الخارج: `\'She said "yes"\'`.\n2. استعمل العلامة المائلة من الخارج.\n3. ضع `\\` قبل العلامة: `"She said \\"yes\\""`. الشرطة تقول: ما بعدي حرف عادي.\n\nوالشرطة نفسها تصنع علامات لا تُكتب:\n\n| تكتب | تحصل على |\n|---|---|\n| `\\n` | سطر جديد |\n| `\\t` | مسافة جدول |\n| `\\\\` | شرطة واحدة |\n\nالأخيرة تهمك على Windows. المسار `"C:\\new"` فيه `\\n`، فيصير سطراً جديداً في وسط المسار! اكتب `"C:\\\\new"`، أو `"C:/new"` فهي تعمل في Node أيضاً.',
        'A message with a quote in it: `"She said "yes""`. Where does the text end? Right after `said `, and the rest is a `SyntaxError`.\n\nThere are three ways, in this order:\n\n1. Use the other quote on the outside: `\'She said "yes"\'`.\n2. Use backticks on the outside.\n3. Put a `\\` before the sign: `"She said \\"yes\\""`. The backslash says: what comes after me is a plain letter.\n\nThe same backslash makes signs that you can not type:\n\n| You write | You get |\n|---|---|\n| `\\n` | a new line |\n| `\\t` | a tab |\n| `\\\\` | one backslash |\n\nThe last one matters on Windows. The path `"C:\\new"` has a `\\n` in it, and so it gets a new line in the middle of the path! Write `"C:\\\\new"`, or `"C:/new"`, which works in Node, too.'),
      `console.log('She said "yes"');
console.log("She said \\"yes\\"");
console.log("Line one\\nLine two");
console.log("House\\t92");
console.log("C:\\new");
console.log("C:\\\\new");
console.log("a\\nb".length);`,
      B('‏`\\n` حرف واحد لا حرفان، مهما بدا في الكود. لهذا طول `"a\\nb"` هو 3.', '`\\n` is one letter and not two, whatever it looks like in the code. That is why the length of `"a\\nb"` is 3.'), { run: 'js' }),
    L(B('كم حرفاً في 👍؟', 'How many letters are in 👍?'),
      B('نموذج المتجر يسمح بستين حرفاً لبطاقة الهدية. كتبت مها قلباً وأسماء بالتشكيل، فقال النموذج: طويلة! وهي لم تكتب إلا أربعين.\n\n`length` لا تعد ما تراه العين. تعد **وحدات** يحفظ بها الحاسوب النص:\n\n| النص | تراه | `length` |\n|---|---|---|\n| `محمد` | 4 | 4 |\n| `مُحمّد` | 4 | 6 |\n| `👍` | 1 | 2 |\n| `👨‍👩‍👧` | 1 | 8 |\n\nكل حركة وكل شدة وحدة مستقلة. والرموز التعبيرية وحدتان أو أكثر، والعائلة ثلاثة أشخاص بينهم لاصق لا يُرى.\n\nولا تقطع نصاً كتبه إنسان بـ`slice` ثم تعرضه: قد تقطع الرمز من وسطه فتظهر `�`.\n\nمتى تهتم؟ حين تعد للناس. لذلك أداة جاهزة تعرف ما يراه الإنسان حرفاً واحداً: `Intl.Segmenter`. انسخها من المثال حين تحتاج إليها، ولا تحفظها. أما رموز الطلبات والأرقام فـ`length` فيها صحيحة دائماً.',
        'The form of the shop allows sixty letters on a gift card. Maha wrote a heart and names with Arabic vowel marks, and the form said: too long! Only forty had been typed.\n\n`length` does not count what the eye sees. It counts **units** in which a computer keeps text:\n\n| The text | You see | `length` |\n|---|---|---|\n| a plain name, `Sara` | 4 | 4 |\n| a name of 4 letters with 2 vowel marks | 4 | 6 |\n| `👍` | 1 | 2 |\n| `👨‍👩‍👧` | 1 | 8 |\n\nEach vowel mark is a unit of its own. An emoji is two units or more, and the family is three people with a glue between them that nobody sees.\n\nAnd do not cut a text that a person wrote with `slice`, and then show it: you may cut an emoji in the middle, and a `�` appears.\n\nWhen does it matter? When you count for people. For that there is a ready tool that knows what a person sees as one letter: `Intl.Segmenter`. Copy it from the example when you need it, and do not learn it by heart. For order codes and digits `length` is always right.'),
      `console.log("Sara".length);
console.log("👍".length);
console.log("👨‍👩‍👧".length);
console.log("ok 👍".slice(0, 4));
const seen = new Intl.Segmenter("ar", { granularity: "grapheme" });
console.log([...seen.segment("👨‍👩‍👧")].length);
console.log([...seen.segment("ok 👍")].length);`,
      B('قاعدة البيانات لها حد أيضاً، وقد تعد بطريقة ثالثة. اختبر كل خانة حرة برمز تعبيري واسم مشكّل قبل أن تسلّم الموقع، فأول عميل سيفعلها.', 'A database has a limit, too, and may count in a third way. Test each free box with an emoji and a name with vowel marks before you hand over the site, because the first customer will.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اطبع الحرف الثالث من `code`.', 'In the first example print the third letter of `code`.', '`D`. الثالث في المكان 2.', '`D`. The third one is at place 2.'),
    P('في المثال الثاني غيّر الرمز إلى `JED-1034-P` وشغّل.', 'In the second example change the code to `JED-1034-P` and run it.', '`JED` ثم `1034` ثم `P` ثم `JED-1034`، والسطر الأخير `1035`.', '`JED`, `1034`, `P` and `JED-1034`, and the last line is `1035`.'),
    P('والآن غيّره إلى `RUHX-0207-B`، أربعة حروف للمدينة.', 'Now change it to `RUHX-0207-B`, with four letters for the city.', '‏`RUH` و`-020`، والسطر الأخير `-19`. لا خطأ ظهر، والأرقام كلها خطأ.', '`RUH` and `-020`, and the last line is `-19`. No error showed, and all the numbers are wrong.'),
    P('اكتب اسمك بالإنجليزية بحروف صغيرة، واطبعه بحرف أول كبير.', 'Write your name in small letters and print it with a capital at the front.', 'اسمك، وحرفه الأول وحده كبير.', 'Your name, with only the first letter as a capital.'),
    P('اطبع في سطر واحد من الكود رسالة من ثلاثة أسطر باستعمال `\\n`.', 'With one line of code print a message of three lines, using `\\n`.', 'ثلاثة أسطر تحت المثال، من `console.log` واحدة.', 'Three lines below the example, from one `console.log`.'),
    P('قس طول اسمك بالعربية، ثم بالتشكيل، ثم مع رمز تعبيري.', 'Measure the length of your name, and then the same with an emoji after it.', 'ثلاثة أرقام مختلفة لاسم واحد. كل حركة تزيد واحداً، والرمز اثنين أو أكثر.', 'Two different numbers. The emoji adds two or more, and the space before it adds one.')
  ],
  drills: [
    D(B('من `code` خذ المدينة `city` والرقم `number`. الرقم من نوع number.', 'From `code` take `city` and `number`. The second one is of the type number.'),
      `const code = 'DMM-0415-P';
const city = code.slice(0, 2);
const number = code.slice(4, 8);`,
      { test: `expect(city, 'DMM', 'city')
expect(number, 415, 'number')` },
      [B('المكان الثاني في `slice` لا يدخل.', 'The second place in `slice` is not in the piece.'), B('‏`slice(0, 3)`، و`Number(code.slice(4, 8))`.', '`slice(0, 3)`, and `Number(code.slice(4, 8))`.')],
      `const code = 'DMM-0415-P';
const city = code.slice(0, 3);
const number = Number(code.slice(4, 8));`),
    D(B('أنشئ `hidden`: ست نجوم ثم آخر أربعة أرقام من `phone`.', 'Make `hidden`: six stars, and then the last four digits of `phone`.'),
      `const phone = '0559876543';
const hidden = phone;`,
      { test: `expect(hidden, '******6543', 'hidden')` },
      [B('قطعة من النهاية: رقم سالب.', 'A piece from the end: a negative number.'), B('‏`\'******\' + phone.slice(-4)`', '`\'******\' + phone.slice(-4)`')],
      `const phone = '0559876543';
const hidden = '******' + phone.slice(-4);`),
    D(B('الكود يجب أن يطبع `FAHAD`، لكنه يطبع الاسم صغيراً. أصلحه.', 'The code should print `FAHAD`, but the name stays small. Repair it.'),
      `let name = "fahad";
name.toUpperCase();
console.log(name);`,
      { out: `FAHAD` },
      [B('أين ذهب النص الجديد؟', 'Where did the new text go?'), B('‏`name = name.toUpperCase();`', '`name = name.toUpperCase();`')],
      `let name = "fahad";
name = name.toUpperCase();
console.log(name);`),
    D(B('اطبع السطرين بالضبط، وفيهما علامات التنصيص والشرطة:\n`The file is "menu"`\n`C:\\new\\menu.txt`', 'Print these two lines exactly, with the quotes and the backslashes:\n`The file is "menu"`\n`C:\\new\\menu.txt`'),
      `console.log('The file is menu');
console.log('C:\\new\\menu.txt');`,
      { out: `The file is "menu"
C:\\new\\menu.txt` },
      [B('علامة مفردة من الخارج تسمح بالمزدوجة في الداخل.', 'A single quote on the outside allows double quotes inside.'), B('كل شرطة تريد أن تراها تكتبها مرتين.', 'Each backslash that you want to see is typed two times.')],
      `console.log('The file is "menu"');
console.log('C:\\\\new\\\\menu.txt');`),
    D(B('أنشئ `short`: أول 17 حرفاً من `title` ثم `...`، فيصير الطول كله 20.', 'Make `short`: the first 17 letters of `title` and then `...`, so that it is 20 long in all.'),
      `const title = 'Yirgacheffe washed, 250 g bag';
const short = title.slice(20);`,
      { test: `expect(short, 'Yirgacheffe washe...', 'short')
expect(short.length, 20, 'its length')` },
      [B('من البداية إلى 17، لا من 20 إلى النهاية.', 'From the beginning up to 17, and not from 20 to the end.'), B('‏`title.slice(0, 17) + \'...\'`', '`title.slice(0, 17) + \'...\'`')],
      `const title = 'Yirgacheffe washed, 250 g bag';
const short = title.slice(0, 17) + '...';`)
  ],
  code: [
    C(B('اقرأ رمز طلب واعرضه كاملاً', 'Read an order code and show all of it'), `const code = "RYD-0207-B";
const city = code.slice(0, 3);
const number = Number(code.slice(4, 8));
const kind = code.at(-1);
console.log(\`City \${city}, order \${number}, delivery \${kind}\`);
// is the form right?  ten letters, with a dash at places 3 and 8
console.log(code.length === 10 && code[3] === "-" && code[8] === "-");`, { run: 'js' })
  ],
  words: [
    W('index', 'رقم مكان الحرف في النص، ويبدأ من صفر', 'the number of a place in a text, beginning at zero', 'The first letter has index 0.'),
    W('length', 'عدد الوحدات في النص', 'how many units there are in a text', 'The length of `RYD` is 3.'),
    W('slice', 'يقطع جزءاً من النص ويعطيه نصاً جديداً', 'cuts a piece out of a text and gives it as a new text', 'Slice the last four digits of the phone.'),
    W('immutable', 'لا يتغير بعد أن يُنشأ', 'can not change after it is made', 'Texts are immutable.'),
    W('escape character', 'الشرطة `\\` التي تغيّر معنى ما بعدها', 'the backslash, which changes the meaning of what comes after it', 'Put an escape character before the quote.'),
    W('grapheme', 'ما يراه الإنسان حرفاً واحداً، مهما كان في داخله', 'what a person sees as one letter, whatever is inside', 'A family emoji is one grapheme.')
  ],
  read: [
    R('MDN: String', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String', 'صفحة المرجع التي ستعود إليها كل أسبوع. انظر اليوم إلى `at` و`slice` فقط.', 'The page of the reference that you will come back to each week. For today only look at `at` and `slice`.'),
    R('javascript.info: Strings', 'https://javascript.info/string', 'شرح أطول مع تمارين. الجزء عن Unicode في آخره للفضول.', 'A longer explanation with exercises. The part on Unicode at its end is for the curious.')
  ],
  challenge: B('رمز جديد: `RYD-20270103-0207`، وفيه التاريخ. اكتب كوداً يطبع منه: `Order 207 from RYD on 3/1/2027`. لاحظ أن الأصفار الأولى اختفت. ثم أعطه رمزاً ناقصاً حرفاً واحداً، واكتب سطراً يكشف ذلك قبل القراءة: قارن `length`، وتأكد من مكان الشرطتين.',
        'A new code, with the date in it: `RYD-20270103-0207`. Write code that prints from it: `Order 207 from RYD on 3/1/2027`. Notice that the zeros at the front are gone. Then give it a code with one letter missing, and write a line that finds this out before you read: compare `length`, and check the places of the two dashes.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst word = "coffee";\nconsole.log(word[1]);\n```', 'What does this code print?\n\n```js\nconst word = "coffee";\nconsole.log(word[1]);\n```'), ['o'], B('المكان 0 فيه `c`، والمكان 1 فيه `o`. العد من صفر.', 'Place 0 holds `c`, and place 1 holds `o`. Counting begins at zero.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("coffee".slice(2, 5));\n```', 'What does this code print?\n\n```js\nconsole.log("coffee".slice(2, 5));\n```'), ['ffe'], B('الأماكن 2 و3 و4. المكان 5 لا يدخل، فالطول 5 − 2 = 3.', 'The places 2, 3 and 4. Place 5 is not in it, so the length is 5 − 2 = 3.'), {}),
    Q(B('النص فيه 8 حروف. ما رقم مكان الحرف الأخير؟', 'A text has 8 letters. What is the number of the last place?'), [
      '`7`',
      '`8`',
      '`9`',
      '`1`'
    ], B('من 0 إلى 7 ثمانية أماكن. المكان 8 يعطي `undefined`.', 'From 0 to 7 there are eight places. Place 8 gives `undefined`.')),
    Q(B('ماذا تعطي `"Sara"[10]`؟', 'What does `"Sara"[10]` give?'), [
      B('`undefined`، بلا أي رسالة', '`undefined`, without any message'),
      B('خطأ يوقف البرنامج في هذا السطر', 'an error that stops the program here'),
      B('الحرف الأخير، وهو `a`', 'the last letter, which is `a`'),
      B('نصاً فارغاً طوله صفر', 'an empty text whose length is zero')
    ], B('لا يشتكي أحد، وتظهر المشكلة بعد أسطر. لهذا تقارن `length` أولاً.', 'Nobody complains, and the trouble shows some lines later. That is why you compare `length` first.')),
    Q(B('السطر `email.toLowerCase();` وحده لم يغيّر `email`. لماذا؟', 'The line `email.toLowerCase();` by itself did not change `email`. Why?'), [
      B('الأمر أعطى نصاً جديداً لم يأخذه أحد', 'it gave a new text, and nobody took it'),
      B('البريد لا يقبل الحروف الصغيرة أبداً', 'an email never accepts small letters at all'),
      B('الأمر يحتاج إلى القوسين فارغين تماماً', 'it needs something between the two brackets'),
      B('المتغير `const`، ومع `let` كان سيتغير', 'it is a `const`, and with `let` it would change')
    ], B('النص لا يتغير في مكانه أبداً. اكتب `const clean = email.toLowerCase();`.', 'A text never changes where it is. Write `const clean = email.toLowerCase();`.')),
    Q(B('أي سطر يطبع `C:\\temp` صحيحاً؟', 'Which line prints `C:\\temp` correctly?'), [
      '`console.log("C:\\\\temp")`',
      '`console.log("C:\\temp")`',
      '`console.log("C:\\/temp")`',
      '`console.log("C:temp")`'
    ], B('في الثاني `\\t` مسافة جدول. الشرطة التي تريد أن تراها تكتبها مرتين.', 'In the second one `\\t` is a tab. A backslash that you want to see is typed twice.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst name = "noor";\nconsole.log(name[0].toUpperCase() + name.slice(1));\n```', 'What does this code print?\n\n```js\nconst name = "noor";\nconsole.log(name[0].toUpperCase() + name.slice(1));\n```'), ['Noor'], B('الحرف الأول كبيراً، ثم كل ما بعده كما هو.', 'The first letter as a capital, and then all that comes after it.'), {}),
    Q(B('حد الخانة 10، والعميل كتب عشرة رموز تعبيرية، فرفضها `length`. ما الصحيح؟', 'A box allows 10, and a customer typed ten emojis. A check with `length` refused them. What is right?'), [
      B('‏`length` تعد الوحدات، والرمز وحدتان أو أكثر', '`length` counts units, and an emoji is two or more'),
      B('الرموز التعبيرية ممنوعة في كل النصوص', 'emojis are not allowed in any text at all'),
      B('العميل كتب مسافات مخفية بينها', 'the customer typed hidden spaces between them'),
      B('‏`length` تبدأ العد من واحد لا من صفر', '`length` begins to count at one, and not at zero')
    ], B('للعد كما يرى الإنسان استعمل `Intl.Segmenter`.', 'To count as a person sees it, use `Intl.Segmenter`.')),
    O(B('تريد آخر جزء من رمز طلب لا تثق بشكله. رتّب:', 'You want the last part of an order code whose form you do not trust. Put it in order.'), [
      B('انظر إلى `length`', 'look at `length`'),
      B('تأكد من مكان الشرطة', 'check the place of the dash'),
      B('اقطع بـ`slice`', 'cut with `slice`'),
      B('حوّل القطعة بـ`Number`', 'convert the piece with `Number`')
    ], B('القطع من شكل خاطئ يعطي قطعة خاطئة بلا رسالة، فالتأكد قبله.', 'Cutting a wrong form gives a wrong piece without a message, so the checks come first.'))
  ]
};
