// JavaScript week 2, day 2 — cleaning what people type: spaces and case, searching, replacing, cutting at a sign, Arabic digits, and hidden marks in a copied phone number.
// Checked 2027-01-01 on Node 24 and in Edge; trim() leaves the mark U+200F in place (measured).
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تنظيف ما يكتبه الناس', 'Cleaning what people type'),
  goal: B('تأخذ بريداً ورقم جوال واسماً كما كتبها صاحبها، وتخرج منها شكلاً واحداً نظيفاً، وتكشف علامة مخفية في رقم منسوخ.',
        'Take an email, a phone number and a name as they were typed, bring each to one clean form, and find a hidden mark in a pasted number.'),
  learn: [
    L(B('مسافات وحروف كبيرة: `trim` و`toLowerCase`', 'Spaces and capitals: `trim` and `toLowerCase`'),
      B('ريم سجّلت في المتجر مرتين. في الأولى كتبت `reem@example.com`، وفي الثانية كتب لها الهاتف `Reem@example.com ` بحرف كبير ومسافة في الآخر. للعين بريد واحد، وللحاسوب اثنان. فلها الآن حسابان، ونقاطها مقسومة بينهما.\n\nأمران يصلحان أكثر من نصف هذه المشكلات:\n\n- `text.trim()` يزيل المسافات من **الطرفين**. ما في الوسط يبقى.\n- `text.toLowerCase()` يجعل كل الحروف صغيرة، و`toUpperCase()` كبيرة.\n\nولأن كل أمر يعطي نصاً جديداً، تستطيع أن تضع الثاني بعد الأول مباشرة:\n\n`typed.trim().toLowerCase()`\n\nتُقرأ من اليسار إلى اليمين: خذ ما كُتب، أزل المسافات، ثم صغّر.\n\n**متى؟** عند الباب، قبل الحفظ وقبل المقارنة. من ينظّف عند العرض فقط يبقى عنده حسابان في القاعدة.',
        'Reem signed up at the shop twice. The first time it was `reem@example.com`, and the second time the phone wrote `Reem@example.com `, with a capital and a space at the end. To the eye it is one email, and to the computer there are two. So now there are two accounts, and the points are split between them.\n\nTwo commands repair more than half of such trouble:\n\n- `text.trim()` takes the spaces away from **both ends**. What is in the middle stays.\n- `text.toLowerCase()` makes all the letters small, and `toUpperCase()` makes them capitals.\n\nAnd as each command gives a new text, you can put the second right after the first:\n\n`typed.trim().toLowerCase()`\n\nIt is read from left to right: take what was typed, take the spaces away, and then make it small.\n\n**When?** At the door, before you save and before you compare. Whoever only cleans when showing it still has two accounts in the database.'),
      `const first = "reem@example.com";
const second = " Reem@example.com ";
console.log(first === second);
const clean = second.trim().toLowerCase();
console.log(clean);
console.log(first === clean);
console.log("[" + "  Abu  Ali ".trim() + "]");`,
      B('كلمة المرور لا تُنظَّف أبداً، لا `trim` ولا `toLowerCase`. المسافة والحرف الكبير جزء منها، ومن يغيّرها يمنع صاحبها من الدخول.', 'Never clean a password, neither with `trim` nor with `toLowerCase`. The space and the capital are part of it, and whoever changes it locks its owner out.'), { run: 'js' }),
    L(B('هل هو فيه؟ `includes` و`startsWith`', 'Is it in there? `includes` and `startsWith`'),
      B('عمر يريد أن يعرف أي رسائل تسأل عن التوصيل. السؤال «هل في النص كلمة كذا؟» له أربعة أشكال:\n\n| تكتب | تحصل على |\n|---|---|\n| `text.includes("late")` | `true` أو `false` |\n| `text.startsWith("05")` | هل يبدأ بها؟ |\n| `text.endsWith(".pdf")` | هل ينتهي بها؟ |\n| `text.indexOf("@")` | رقم مكانها، أو `-1` إذا لم توجد |\n\nالثلاثة الأولى تجيب بنعم أو لا. والأخير يعطيك المكان، فتقطع عنده بـ`slice`.\n\nكلها تفرّق بين الحرف الكبير والصغير: `"Late order".includes("late")` جوابها `false`! فصغّر النص أولاً، ثم اسأل.\n\nوتبحث عن **حروف** لا عن كلمات. في المثال يعطي السطر الأول `true`، لا بسبب `Late` في أول الرسالة، بل لأن `late` في آخر `chocolate`! جواب صحيح لسبب خاطئ. اختر ما تبحث عنه بعناية، وجرّبه على رسائل حقيقية قبل أن ترسل رداً آلياً لأحد.',
        'Omar wants to know which messages ask about the delivery. The question “is this word in the text?” has four forms:\n\n| You write | You get |\n|---|---|\n| `text.includes("late")` | `true` or `false` |\n| `text.startsWith("05")` | does it begin with this? |\n| `text.endsWith(".pdf")` | does it end with this? |\n| `text.indexOf("@")` | its place, or `-1` when it is not there |\n\nThe first three answer with yes or no. The last one gives you the place, so that you can cut there with `slice`.\n\nThey all tell a capital from a small letter: `"Late order".includes("late")` is `false`! So make the text small first, and then ask.\n\nAnd they look for **letters**, and not for words. In the example the first line gives `true`, not because of `Late` at the front, but because `late` is at the end of `chocolate`! A right answer for a wrong reason. Choose with care what you look for, and try it on real messages before you send anybody an automatic answer.'),
      `const message = "Late order again! My chocolate box is missing.";
console.log(message.includes("late"));
console.log(message.toLowerCase().includes("late order"));
console.log("chocolate".includes("late"));
console.log("0501234567".startsWith("05"));
const email = "reem@example.com";
const at = email.indexOf("@");
console.log(at, email.slice(0, at), email.slice(at + 1));
console.log("no sign here".indexOf("@"));`,
      B('‏`indexOf` تعطي `-1` حين لا تجد، و`slice(0, -1)` أمر صحيح يحذف آخر حرف! بريد بلا `@` يمرّ ومعه اسم مقصوص. اسأل أولاً: `at !== -1`.', '`indexOf` gives `-1` when it finds nothing, and `slice(0, -1)` is a valid command that takes off the last letter! An email without `@` gets through with a clipped name. Ask first: `at !== -1`.'), { run: 'js' }),
    L(B('بدّل: `replace` و`replaceAll`', 'Replace: `replace` and `replaceAll`'),
      B('رقم الجوال يصل بعشرة أشكال: `050-123-4567`، و`050 123 4567`، و`(050) 1234567`. نريد شكلاً واحداً.\n\n- `replaceAll("-", "")` تبدّل **كل** شرطة بلا شيء، أي تحذفها.\n- `replace("-", "")` تبدّل **الأولى فقط**!\n\nوهذا الفرق يخدع كل مبتدئ، لأن الأمرين يعطيان الناتج نفسه حين تكون الشرطة واحدة. جرّبت برقم فيه شرطة، ونجح، ثم جاء رقم فيه شرطتان.\n\nقاعدة: استعمل `replaceAll` دائماً، إلا إذا أردت الأولى وحدها عن قصد.\n\nوتستطيع أن تضع شيئاً مكان شيء: `"1,500".replaceAll(",", "")` تعطي `1500`، وعندها تعمل `Number`. هذا حل مشكلة الأسبوع الأول، حين أعطى `Number("1,500")` القيمة `NaN`.\n\nلكل علامة تريد حذفها سطر أو أمر. طويل، لكنه واضح. وفي الأسبوع 3 تكتب حلقة تُبقي الأرقام وتترك كل ما سواها.',
        'A phone number comes in ten forms: `050-123-4567`, `050 123 4567` and `(050) 1234567`. We want one form.\n\n- `replaceAll("-", "")` replaces **each** dash with nothing, which means that it removes it.\n- `replace("-", "")` replaces **only the first**!\n\nThis difference fools each beginner, because the two give the same result when there is one dash. You tried it with one dash, it worked, and then a number came with two.\n\nA rule: always use `replaceAll`, unless you want only the first on purpose.\n\nYou can also put one thing in the place of another: `"1,500".replaceAll(",", "")` gives `1500`, and then `Number` works. This solves the trouble of week 1, when `Number("1,500")` gave `NaN`.\n\nEach sign that you want to remove needs a command. It is long, but it is clear. In week 3 you will write a loop that keeps the digits and leaves all the rest.'),
      `const phone = "(050) 123-45-67";
console.log(phone.replace("-", ""));
console.log(phone.replaceAll("-", ""));
const clean = phone
  .replaceAll("-", "")
  .replaceAll(" ", "")
  .replaceAll("(", "")
  .replaceAll(")", "");
console.log(clean, clean.length);
console.log(Number("1,500"), Number("1,500".replaceAll(",", "")));`,
      B('في أوروبا يكتب كثيرون `1.500,00` ويعنون ألفاً وخمسمئة. حذف الفواصل يعطيك 1.5! اعرف من أين يأتي الملف قبل أن تحذف علامة من رقم.', 'In much of Europe people write `1.500,00` and mean fifteen hundred. Taking the commas out gives you 1.5! Find out where a file comes from before you remove a sign from a number.'), { run: 'js' }),
    L(B('اقطع عند علامة: `split` و`join`', 'Cut at a sign: `split` and `join`'),
      B('أمس قطعنا رمز الطلب من أماكن ثابتة، وانكسر حين صار رمز المدينة أربعة حروف. الأصح أن نقطع **عند الشرطة**، أينما كانت:\n\n`"RUHX-0207-B".split("-")`\n\nالناتج **قائمة** من ثلاثة نصوص: `[ \'RUHX\', \'0207\', \'B\' ]`. وأماكن القائمة مرقّمة من صفر، مثل `process.argv` تماماً: `parts[0]` المدينة، و`parts[1]` الرقم.\n\nوالعكس `join`: تجمع القائمة نصاً واحداً وبينها ما تختار: `parts.join(" / ")`.\n\nاستعمالات كل يوم:\n\n- الاسم الأول: `name.trim().split(" ")[0]`.\n- عدد الأجزاء: `parts.length`. إذا لم يكن 3 فالرمز خطأ.\n- تاريخ من `2027-01-03` إلى `03/01/2027`: اقطع، ثم أعد الترتيب.\n\nالقوائم لها أسبوع كامل، الرابع. يكفيك الآن أن تأخذ منها جزءاً برقمه.',
        'Yesterday we cut an order code at fixed places, and it broke when the code of the city got four letters. It is better to cut **at the dash**, wherever it is:\n\n`"RUHX-0207-B".split("-")`\n\nThe result is **a list** of three texts: `[ \'RUHX\', \'0207\', \'B\' ]`. The places in a list are numbered from zero, exactly like `process.argv`: `parts[0]` is the city, and `parts[1]` is the number.\n\nThe other way round is `join`: it puts a list together into one text, with what you choose in between: `parts.join(" / ")`.\n\nUses for every day:\n\n- The first name: `name.trim().split(" ")[0]`.\n- How many parts: `parts.length`. When it is not 3, the code is wrong.\n- A date from `2027-01-03` to `03/01/2027`: cut it, and put it in another order.\n\nLists have a whole week of their own, the fourth. For now it is enough to take a part by its number.'),
      `const parts = "RUHX-0207-B".split("-");
console.log(parts);
console.log(parts[0], Number(parts[1]), parts.length);
console.log(parts.join(" / "));
console.log("  Abu Ali ".trim().split(" ")[0]);
const day = "2027-01-03".split("-");
console.log(\`\${day[2]}/\${day[1]}/\${day[0]}\`);
console.log("House, 250 g, 23.00".split(", "));
console.log("Abu  Ali".split(" "));`,
      B('لا تقرأ ملف CSV بـ`split(",")`. يعمل شهراً، ثم يأتي اسم فيه فاصلة: `"Ali, Trading Co"`، فينزاح كل ما بعده خانة. الأسبوع 19 يعلّمك القراءة الصحيحة.', 'Do not read a CSV file with `split(",")`. It works for a month, and then a name comes with a comma in it, `"Ali, Trading Co"`, and all that follows moves by one column. Week 19 teaches you to read it properly.'), { run: 'js' }),
    L(B('رقم يبدو صحيحاً ولا يُقبل', 'A number that looks right and is refused'),
      B('نسخ سامي رقم عميل من رسالة ولصقه في النموذج. تراه `0501234567`، عشرة أرقام بلا مسافة، والنموذج يقول: خطأ! طوله 11.\n\nفي النص علامة **لا تُرى**. التطبيقات التي فيها عربية تضيف علامات اتجاه حول الأرقام، ومنها `U+200F`. و`trim` **لا تزيلها**، لأنها ليست مسافة.\n\nكيف تراها؟ اسأل عن الطول، ثم اطبع رمز أول حرف: `text.codePointAt(0).toString(16)`. الرقم `0` رمزه `30`. إذا رأيت `200f` فقد وجدتها. وتكتبها في الكود `"\\u200f"`، وتحذفها بـ`replaceAll`.\n\nومشكلة ثانية تخص أهلنا: من يكتب من لوحة عربية يرسل `٠٥٠` لا `050`. و`Number("٠٥٠")` تعطي `NaN`. الحل بعشرة أوامر `replaceAll`، أو بسطر واحد تنسخه من قالب اليوم، وتفهمه كاملاً في الأسبوع 7.\n\nترتيب التنظيف: العلامات المخفية، ثم الأرقام العربية، ثم المسافات والشرطات، ثم **تأكد من الطول والبداية**. التنظيف لا يعني أن الرقم صحيح.',
        'Sami copied the number of a customer from a message and pasted it into the form. It looks like `0501234567`, ten digits without a space, and the form says: wrong! Its length is 11.\n\nThere is a mark in the text that **can not be seen**. Apps with Arabic in them add marks of direction around numbers, and one of them is `U+200F`. And `trim` **does not take it away**, because it is not a space.\n\nHow do you see it? Ask for the length, and then print the code of the first letter: `text.codePointAt(0).toString(16)`. The digit `0` has the code `30`. When you see `200f`, you have found it. In code you write it as `"\\u200f"`, and you remove it with `replaceAll`.\n\nThere is a second trouble in our part of the world: an Arabic keyboard sends the Arabic digits for `050`, which look different, and `Number` of those gives `NaN`. It takes ten commands with `replaceAll`, or one line that you copy from the template of today and will understand fully in week 7.\n\nThe order of cleaning: hidden marks, then Arabic digits, then spaces and dashes, and then **check the length and the beginning**. Cleaning does not mean that the number is right.'),
      `const pasted = "\\u200f0501234567";
console.log(pasted);
console.log(pasted.length);
console.log(pasted.trim().length);
console.log(pasted.codePointAt(0).toString(16));
const clean = pasted.replaceAll("\\u200f", "");
console.log(clean.length);
console.log(clean.length === 10 && clean.startsWith("05"));
console.log(Number("\\u0660\\u0665\\u0660"));`,
      B('لا تقل للعميل «الرقم غير صحيح» وهو يراه صحيحاً أمامه. نظّف أولاً ما تستطيع، ثم قل ما الناقص: «الرقم يبدأ بـ05 وطوله عشرة أرقام».', 'Do not tell a customer “the number is wrong” when it looks right on the screen. First clean what you can, and then say what is missing: “the number begins with 05 and has ten digits”.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اكتب بريدك بثلاثة أشكال مختلفة، ونظّف كل واحد.', 'In the first example write your email in three different forms, and clean each of them.', 'السطر نفسه ثلاث مرات، حرفاً حرفاً.', 'The same line three times, letter by letter.'),
    P('في مثال البحث ابحث عن `order` في الرسالة، بالحرف الصغير، بلا `toLowerCase`.', 'In the example on searching look for `order` in the message, in small letters and without `toLowerCase`.', '`true`، لأنها مكتوبة صغيرة في الرسالة. الآن ابحث عن `my`: الجواب `false`.', '`true`, as it is small in the message. Now look for `my`: the answer is `false`.'),
    P('في مثال التبديل بدّل كل `replaceAll` بـ`replace` وشغّل.', 'In the example on replacing change each `replaceAll` into `replace` and run it.', '‏`05012345-67`. بقيت الشرطة الثانية، والطول 11.', '`05012345-67`. The second dash is still there, and the length is 11.'),
    P('اطبع من `2027-01-03` التاريخ بالشكل `3.1.2027`، بلا أصفار في الأول.', 'From `2027-01-03` print the date as `3.1.2027`, without zeros at the front.', '`3.1.2027`. ‏`Number("03")` تعطي 3.', '`3.1.2027`. `Number("03")` gives 3.'),
    P('في مثال `split` انظر إلى السطر الأخير: مسافتان بين الاسمين. كم جزءاً خرج؟', 'In the example on `split` look at the last line: two spaces between the names. How many parts came out?', 'ثلاثة، وفي الوسط نص فارغ: `[ \'Abu\', \'\', \'Ali\' ]`.', 'Three, with an empty text in the middle: `[ \'Abu\', \'\', \'Ali\' ]`.'),
    P('في قالب اليوم ضع رقم جوالك بالشكل الذي تكتبه عادة، ثم بشكل خاطئ عن قصد.', 'In the template of today put your phone number as you usually write it, and then a wrong one on purpose.', 'الأول يصير `9665...` وجوابه `true`، والثاني `false`.', 'The first becomes `9665...` with `true`, and the second gives `false`.')
  ],
  drills: [
    D(B('نظّف `typed` إلى `email`: بلا مسافات في الطرفين، وبحروف صغيرة.', 'Clean `typed` into `email`: no spaces at the ends, and in small letters.'),
      `const typed = '  Fahad@Example.COM ';
const email = typed.trim();`,
      { test: `expect(email, 'fahad@example.com', 'email')` },
      [B('ينقص أمر ثانٍ بعد `trim()`.', 'There is a second command missing after `trim()`.'), B('‏`typed.trim().toLowerCase()`', '`typed.trim().toLowerCase()`')],
      `const typed = '  Fahad@Example.COM ';
const email = typed.trim().toLowerCase();`),
    D(B('من `email` خذ `user` ما قبل `@`، و`domain` ما بعدها.', 'From `email` take `user`, what is before the `@`, and `domain`, what is after it.'),
      `const email = 'orders@mokha.example';
const at = email.indexOf('@');
const user = email.slice(at);
const domain = email.slice(at);`,
      { test: `expect(user, 'orders', 'user')
expect(domain, 'mokha.example', 'domain')` },
      [B('‏`user` من صفر إلى مكان العلامة، و`domain` بعد العلامة بواحد.', '`user` goes from zero to the place of the sign, and `domain` begins one after it.'), B('‏`slice(0, at)` و`slice(at + 1)`.', '`slice(0, at)` and `slice(at + 1)`.')],
      `const email = 'orders@mokha.example';
const at = email.indexOf('@');
const user = email.slice(0, at);
const domain = email.slice(at + 1);`),
    D(B('حوّل `typed` إلى رقم `amount`. فيه فاصلة آلاف، وكلمة `SAR`، ومسافة.', 'Turn `typed` into the number `amount`. It has commas, the word `SAR` and a space in it.'),
      `const typed = '1,250,000 SAR';
const amount = Number(typed.replace(',', ''));`,
      { test: `expect(amount, 1250000, 'amount')` },
      [B('فيه فاصلتان، و`replace` تبدّل الأولى وحدها.', 'There are two commas, and `replace` only replaces the first.'), B('احذف `SAR` أيضاً. والمسافة الباقية لا تضر `Number`.', 'Remove `SAR`, too. The space that is left does not disturb `Number`.')],
      `const typed = '1,250,000 SAR';
const amount = Number(typed.replaceAll(',', '').replaceAll('SAR', ''));`),
    D(B('حوّل `local` إلى الشكل الدولي `phone`: احذف الشرطات والمسافات، ثم ضع `966` مكان الصفر الأول.', 'Turn `local` into the international form `phone`: take out dashes and spaces, and put `966` in the place of the first zero.'),
      `const local = '055-987 65-43';
const digits = local;
const phone = '966' + digits;`,
      { test: `expect(phone, '966559876543', 'phone')` },
      [B('نظّف أولاً، ثم اقطع الصفر بـ`slice(1)`.', 'Clean first, and then cut off the zero with `slice(1)`.'), B('‏`\'966\' + digits.slice(1)`. لا تستعمل `replace(\'0\', \'\')` على رقم قد لا يبدأ بصفر.', '`\'966\' + digits.slice(1)`.')],
      `const local = '055-987 65-43';
const digits = local.replaceAll('-', '').replaceAll(' ', '');
const phone = '966' + digits.slice(1);`),
    D(B('من `line` أنشئ `name` و`grams` (رقم) و`price` (رقم). الفاصل هو `|` وحوله مسافات.', 'From `line` make `name`, `grams` (a number) and `price` (a number). The separator is `|`, with spaces around it.'),
      `const line = 'Yirgacheffe | 500 | 55.00';
const parts = line.split('|');
const name = parts[0];
const grams = parts[1];
const price = parts[2];`,
      { test: `expect(name, 'Yirgacheffe', 'name')
expect(grams, 500, 'grams')
expect(price, 55, 'price')` },
      [B('اطبع `parts`: أين بقيت المسافات؟', 'Print `parts`: where are spaces left?'), B('‏`parts[0].trim()`، و`Number(...)` للاثنين الآخرين.', '`parts[0].trim()`, and `Number(...)` for the other two.')],
      `const line = 'Yirgacheffe | 500 | 55.00';
const parts = line.split('|');
const name = parts[0].trim();
const grams = Number(parts[1]);
const price = Number(parts[2]);`)
  ],
  code: [
    C(B('رقم جوال سعودي من أي شكل إلى شكل واحد', 'A Saudi mobile number, from any form to one form'), `const typed = " +966 50-123-4567 ";        // also try: 050 123 4567   and   00966501234567
// Arabic digits become 0-9 (you will understand this line in week 7)
let digits = typed.replace(/[\\u0660-\\u0669]/g, d => d.charCodeAt(0) - 0x0660);
digits = digits.replace(/[^0-9]/g, "");      // keep the digits only
if (digits.startsWith("00")) digits = digits.slice(2);
if (digits.startsWith("05")) digits = "966" + digits.slice(1);
const ok = digits.length === 12 && digits.startsWith("9665");
console.log(digits, ok);`, { run: 'js' })
  ],
  words: [
    W('trim', 'يزيل المسافات من طرفي النص', 'takes the spaces away from both ends of a text', 'Trim the email before you save it.'),
    W('method chaining', 'أمر بعد أمر على الناتج نفسه في سطر واحد', 'one command after another on the result, in one line', '`typed.trim().toLowerCase()` is method chaining.'),
    W('separator', 'العلامة التي تفصل بين الأجزاء', 'the sign between the parts', 'The separator in this code is a dash.'),
    W('case-sensitive', 'يفرّق بين الحرف الكبير والصغير', 'telling a capital from a small letter', '`includes` is case-sensitive.'),
    W('split', 'يقطع النص عند علامة ويعطي قائمة', 'cuts a text at a sign and gives a list', 'Split the date at the dash.'),
    W('invisible character', 'علامة في النص لا تظهر على الشاشة', 'a mark in a text that does not show on the screen', 'An invisible character made the phone number too long.')
  ],
  read: [
    R('MDN: String.prototype.replaceAll()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll', 'اقرأ المثال الأول، ثم افتح صفحة `replace` وقارن.', 'Read the first example, and then open the page of `replace` and compare.'),
    R('MDN: String.prototype.split()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split', 'أمثلة قصيرة، وفيها ما يحدث حين لا توجد العلامة.', 'Short examples, and what happens when the sign is not there.')
  ],
  challenge: B('هذا سطر وصل من نموذج المتجر: `  mAHA saleh ; 055 987-6543 ;Maha.S@Example.com; 2 x House 250 `. اكتب كوداً يطبع أربعة أسطر نظيفة: الاسم الأول بحرف كبير، والجوال بالشكل الدولي، والبريد، والعدد رقماً. ثم اكتب سطراً نظيفاً واحداً منها مفصولاً بـ`;`. بعدها غيّر الترتيب في السطر الأصلي وشاهد ماذا ينكسر.',
        'This line came from the form of the shop: `  mAHA saleh ; 055 987-6543 ;Maha.S@Example.com; 2 x House 250 `. Write code that prints four clean lines: the first name with a capital, the phone in the international form, the email, and the number of bags as a number. Then build one clean line from them, separated by `;`. After that change the order in the first line, and see what breaks.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("a-b-c".replace("-", ""));\n```', 'What does this code print?\n\n```js\nconsole.log("a-b-c".replace("-", ""));\n```'), ['ab-c'], B('‏`replace` تبدّل الأولى وحدها. لحذف الكل استعمل `replaceAll`.', '`replace` only replaces the first one. Use `replaceAll` to remove them all.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("  Abu Ali ".trim().length);\n```', 'What does this code print?\n\n```js\nconsole.log("  Abu Ali ".trim().length);\n```'), ['7'], B('ذهبت مسافات الطرفين، وبقيت التي في الوسط: 3 + 1 + 3.', 'The spaces at the ends are gone, and the one in the middle stayed: 3 + 1 + 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("House;250;23".split(";")[1]);\n```', 'What does this code print?\n\n```js\nconsole.log("House;250;23".split(";")[1]);\n```'), ['250'], B('القائمة من ثلاثة، والمكان 1 هو الثاني. وهو نص حتى تحوّله.', 'The list has three parts, and place 1 is the second. It is text until you convert it.'), {}),
    Q(B('عميل واحد صار له حسابان: `Omar@x.com` و`omar@x.com`. أين الإصلاح؟', 'One customer got two accounts: `Omar@x.com` and `omar@x.com`. Where is the repair?'), [
      B('عند التسجيل، قبل الحفظ والمقارنة', 'at sign-up, before saving and comparing'),
      B('عند العرض، في صفحة الحساب فقط', 'at display, only on the account page'),
      B('في رسالة تطلب من العميل أن يختار', 'in a message asking them to choose one'),
      B('في كلمة المرور، بجعلها صغيرة', 'in the password, by making it small')
    ], B('نظّف عند الباب، فلا يدخل إلى القاعدة إلا شكل واحد.', 'Clean at the door, so that only one form gets into the database.')),
    Q(B('‏`"no sign".indexOf("@")` تعطي `-1`. لماذا هذا خطر مع `slice(0, at)`؟', '`"no sign".indexOf("@")` gives `-1`. Why is that dangerous with `slice(0, at)`?'), [
      B('يحذف آخر حرف ولا يشتكي أحد', 'it cuts the last letter, and nobody complains'),
      B('يوقف البرنامج بخطأ في هذا السطر', 'it stops the program with an error there'),
      B('يعطي النص كاملاً مرتين متتاليتين', 'it gives the whole text two times in a row'),
      B('يبدأ العد من النهاية إلى البداية', 'it makes the counting go from end to start')
    ], B('‏`slice(0, -1)` أمر صحيح. اسأل أولاً: هل `at !== -1`؟', '`slice(0, -1)` is a valid command. Ask first whether `at !== -1`.')),
    Q(B('رقم منسوخ طوله 11 وأنت تعد عشرة أرقام، و`trim` لم تغيّر شيئاً. ما السبب الأرجح؟', 'A pasted number has the length 11, you count ten digits, and `trim` changed nothing. What is the likely cause?'), [
      B('علامة اتجاه لا تُرى، مثل `U+200F`', 'a mark of direction that nobody sees, such as `U+200F`'),
      B('الرقم الأول يُعد مرتين لأنه صفر', 'the first digit counts twice, as it is a zero'),
      B('‏`length` تزيد واحداً على كل نص', '`length` adds one to each text that it measures'),
      B('النص محفوظ رقماً، والأرقام أطول', 'the text is kept as a number, and those are longer')
    ], B('اطبع `text.codePointAt(0).toString(16)`. الصفر رمزه `30`، وما سواه ضيف.', 'Print `text.codePointAt(0).toString(16)`. A zero has the code `30`, and all else is a guest.')),
    Q(B('كيف تأخذ الاسم الأول من `" Huda Salem "`؟', 'How do you take the first name from `" Huda Salem "`?'), [
      '`name.trim().split(" ")[0]`',
      '`name.split(" ").trim()[0]`',
      '`name.split(" ")[0].trim()`',
      '`name.trim().slice(0, 1)`'
    ], B('بلا `trim` أولاً يكون الجزء الأول نصاً فارغاً، لأن النص يبدأ بمسافة.', 'Without `trim` first, the first part is an empty text, as the text begins with a space.')),
    Q(B('ملف من مورّد ألماني فيه `1.500,00`. حذفت الفواصل فصار الرقم 1.5. ما الدرس؟', 'A file from a German supplier has `1.500,00`. You removed the commas, and the number became 1.5. What is the lesson?'), [
      B('اعرف كيف يكتب المصدر أرقامه', 'find out how the source writes numbers'),
      B('احذف النقاط بدل الفواصل دائماً', 'always remove the points, and not commas'),
      B('لا تستعمل `Number` مع الملفات', 'do not use `Number` with any files'),
      B('اضرب كل الأرقام في ألف بعدها', 'multiply all the numbers by a thousand')
    ], B('العلامة نفسها تعني شيئين في بلدين. جرّب على صف تعرف قيمته.', 'The same sign means two things in two countries. Try it on a row whose value you know.')),
    O(B('رقم جوال وصل من رسالة. رتّب التنظيف:', 'A phone number came in a message. Put the cleaning in order.'), [
      B('احذف العلامات المخفية', 'remove the hidden marks'),
      B('حوّل الأرقام العربية', 'convert the Arabic digits'),
      B('احذف المسافات والشرطات', 'remove spaces and dashes'),
      B('تأكد من الطول والبداية', 'check the length and the beginning')
    ], B('التأكد آخراً، على الشكل النهائي. قبل التنظيف يرفض أرقاماً صحيحة.', 'The check comes last, on the final form. Before cleaning it refuses numbers that are right.'))
  ]
};
