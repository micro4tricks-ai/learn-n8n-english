// JavaScript week 2, day 6 — review, project (an order card from messy input, then the message in two languages), test bank.
// Checked 2027-01-01: check.mjs gives 12 of 12 with the solution on Node 24, and the page ran in Edge in both languages.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المراجعة ومشروع بطاقة الطلب واختبار الأسبوع', 'Review, the order card project and the weekly test'),
  goal: B('تكتب برنامجاً يأخذ طلباً كما وصل في رسالة، وينظّفه ويرفض الناقص ويحسبه بالهللات، ثم رسالة للعميل بلغتين، ثم تختبر نفسك.',
        'Write a program that takes an order as it came in a message, cleans it, refuses what is incomplete and works it out in halalas, then a message to the customer in two languages, and then test yourself.'),
  review: [
    B('النص لا يتغير. كل أمر يعطي نصاً جديداً، فخذه في اسم. والأماكن من صفر.', 'A text does not change. Each command gives a new one, so take it into a name. Places begin at zero.'),
    B('نظّف عند الباب: العلامات المخفية، ثم المسافات والحالة، ثم التأكد. و`replaceAll` لا `replace`.', 'Clean at the door: hidden marks, then spaces and case, and then the check. Use `replaceAll`, and not `replace`.'),
    B('المال بالهللات: `Math.round(price * 100)` عند الدخول، وعلى 100 عند العرض. التقريب مرة واحدة حيث قررت.', 'Money in halalas: `Math.round(price * 100)` on the way in, and by 100 when you show it. Round once, where you decided.'),
    B('‏`===` دائماً. والقيم من الخانات نصوص، فـ`"9" > "10"`. حوّل قبل أن تقارن.', 'Always `===`. Values from boxes are text, so `"9" > "10"`. Convert before you compare.'),
    B('‏`??` للناقص، و`||` تأكل الصفر. و`?.` حين يُسمح للشيء ألا يوجد.', '`??` is for what is missing, and `||` swallows a zero. `?.` is for a thing that is allowed to be missing.'),
    B('‏`Intl` يكتب المبلغ والتاريخ و«غداً» والجمع. آخر خطوة، والناتج نص.', '`Intl` writes the amount, the date, “tomorrow” and the plural. It is the last step, and its result is text.')
  ],
  project: B('**بطاقة الطلب.** الطلبات تصل من رسائل: اسم حوله مسافات، وجوال بخمسة أشكال، وسعر. ينسخها عمر كما هي، فيتصل السائق برقم خاطئ مرة في الأسبوع. اكتب البرنامج الذي يقف عند الباب.\n\n**الجزء الأول: `card.mjs` في الطرفية.** خمس قيم: الاسم، والجوال، وعدد الأكياس، وسعر الكيس بالريال، وبعد كم يوم يصل.\n\n`node card.mjs "Reem" "0501234567" 2 92.50 1`\n\nويطبع ستة أسطر. العمود الأول بعرض 12، والثاني بعرض 10:\n\n```\nOrder for Reem\nPhone: 966501234567\n2 bags          185.00\nVAT 15%          27.75\nTo pay          212.75\nArrives tomorrow\n```\n\n**القواعد:**\n\n- الاسم: بلا مسافات في الطرفين، وحروفه **كما كتبها صاحبه**.\n- الجوال: يُقبل `050...` و`+966...` و`00966...`، ومعها مسافات وشرطات وأقواس وعلامة `U+200F`. ويُطبع دائماً `9665` وبعدها ثمانية أرقام.\n- الحساب بالهللات، والضريبة 15% على المجموع، مقرّبة إلى هللة.\n- `1 bag` و`2 bags`. والوصول: `today` أو `tomorrow` أو `in 3 days`.\n- المدخل السيئ: رسالة بـ`console.error` تقول **ما الخطأ**، وفيها `For example` ومثال، ثم `process.exit(1)`، ولا سطر من البطاقة.\n\n**الفاحص:** `check.mjs` من الأسفل، اثنتا عشرة حالة. ابدأ بالحالة الأولى وحدها، ثم خذ الباقي واحدة واحدة.\n\n**الجزء الثاني: `card.html`.** خمس خانات، إحداها اللغة، وزر يكتب رسالة للعميل بالعربية أو الإنجليزية: العدد بجمعه الصحيح، والمبلغ، والموعد. استعمل قالب اليوم الخامس. جرّبه بـ1 و2 و3 و11 كيساً بالعربية.\n\nلا تنظر إلى الحل قبل 8 من 12.',
        '**The order card.** Orders come in messages: a name with spaces around it, a phone number in five forms, and a price. Omar copies them as they are, and so once a week the driver calls a wrong number. Write the program that stands at the door.\n\n**Part one: `card.mjs` in the terminal.** Five values: the name, the phone, the number of bags, the price of a bag in riyals, and in how many days it arrives.\n\n`node card.mjs "Reem" "0501234567" 2 92.50 1`\n\nIt prints six lines. The first column is 12 wide, and the second 10:\n\n```\nOrder for Reem\nPhone: 966501234567\n2 bags          185.00\nVAT 15%          27.75\nTo pay          212.75\nArrives tomorrow\n```\n\n**The rules:**\n\n- The name: no spaces at the ends, and its letters **as its owner wrote them**.\n- The phone: `050...`, `+966...` and `00966...` are accepted, with spaces, dashes, brackets and the mark `U+200F`. It is always printed as `9665` with eight digits after it.\n- Work in halalas, with VAT of 15% on the sum, rounded to a halala.\n- `1 bag` and `2 bags`. The arrival: `today`, `tomorrow` or `in 3 days`.\n- Bad input: a message with `console.error` that says **what is wrong**, with `For example` and an example, then `process.exit(1)`, and not one line of the card.\n\n**The checker:** `check.mjs` from below, with twelve cases. Begin with the first case alone, and then take the others one by one.\n\n**Part two: `card.html`.** Five boxes, one of them for the language, and a button that writes a message to the customer in English or in Arabic: the number with its right plural, the amount and the day. Use the template of day 5. In Arabic try it with 1, 2, 3 and 11 bags.\n\nDo not look at the solution before 8 of 12.'),
  data: `// ----- check.mjs -----
// check.mjs    runs your card.mjs twelve times and compares.   node check.mjs
import { spawnSync } from "node:child_process";
const good = [
  ["the order from the text", ["Reem", "0501234567", "2", "92.50", "1"],
    "Order for Reem\\nPhone: 966501234567\\n2 bags          185.00\\nVAT 15%          27.75\\nTo pay          212.75\\nArrives tomorrow"],
  ["one bag, a name of two words, today", ["  Abu Ali ", "(055) 987-6543", "1", "92.10", "0"],
    "Order for Abu Ali\\nPhone: 966559876543\\n1 bag            92.10\\nVAT 15%          13.82\\nTo pay          105.92\\nArrives today"],
  ["a phone with +966 and dashes", ["Maha", "+966 54-111-22-33", "12", "19.99", "3"],
    "Order for Maha\\nPhone: 966541112233\\n12 bags         239.88\\nVAT 15%          35.98\\nTo pay          275.86\\nArrives in 3 days"],
  ["a phone with 00966", ["Fahad", "00966501234567", "10", "1250", "2"],
    "Order for Fahad\\nPhone: 966501234567\\n10 bags       12500.00\\nVAT 15%        1875.00\\nTo pay        14375.00\\nArrives in 2 days"],
  ["a pasted phone with a hidden mark", ["Noor", "\\u200f0501234567", "3", "0.70", "1"],
    "Order for Noor\\nPhone: 966501234567\\n3 bags            2.10\\nVAT 15%           0.32\\nTo pay            2.42\\nArrives tomorrow"],
];
const bad = [
  ["a name of spaces only", ["   ", "0501234567", "2", "92.50", "1"]],
  ["a phone with a digit missing", ["Reem", "050123456", "2", "92.50", "1"]],
  ["a phone with a letter in it", ["Reem", "05012E4567", "2", "92.50", "1"]],
  ["half a bag", ["Reem", "0501234567", "1.5", "92.50", "1"]],
  ["a price of zero", ["Reem", "0501234567", "2", "0", "1"]],
  ["the days are an empty text", ["Reem", "0501234567", "2", "92.50", ""]],
  ["nothing at all", []],
];
const run = args => spawnSync(process.execPath, ["card.mjs", ...args], { encoding: "utf8" });
let right = 0;
for (const [title, args, want] of good) {
  const got = run(args), out = got.stdout.replaceAll("\\r", "").trimEnd();
  if (out === want) { right++; continue; }
  console.log(\`\\n\${title}:  node card.mjs \${args.map(a => \`"\${a}"\`).join(" ")}\`);
  console.log(\`--- should print\\n\${want}\\n--- printed\\n\${out || got.stderr.trim().split("\\n").slice(0, 5).join("\\n")}\`);
}
for (const [title, args] of bad) {
  const got = run(args);
  if (got.status === 1 && got.stdout.trim() === "" && got.stderr.includes("For example")) { right++; continue; }
  console.log(\`\\nshould be refused: \${title}\\n--- needs: console.error with "For example", process.exit(1), and nothing else printed\`);
}
console.log(\`\\n\${right} of \${good.length + bad.length} cases\`);`,
  doneIf: [
    B('‏`node check.mjs` يقول `12 of 12 cases`.', '`node check.mjs` says `12 of 12 cases`.'),
    B('لا يوجد كسر في أسطر الحساب إلا 0.15، وبعدها `Math.round` مباشرة.', 'There is no fraction in the lines that calculate except 0.15, with `Math.round` right around it.'),
    B('كل سؤال عن المدخل له اسم يُقرأ: `phoneOk`، و`daysOk`.', 'Each question about the input has a name that can be read: `phoneOk`, `daysOk`.'),
    B('رسالة الرفض تقول أي قيمة هي الخطأ.', 'The message that refuses says which value is wrong.'),
    B('الصفحة تكتب `كيسان` لا `2 أكياس`.', 'In Arabic the page writes the special word for two bags, without a digit in it.'),
    B('نسخت رقماً من رسالة حقيقية عندك، وقُبل.', 'You pasted a number from a real message of yours, and it was accepted.')
  ],
  solution: B('**التنظيف سلسلة، والتأكد سؤال.** السلسلة تحذف ما نعرف أنه زائد. ثم يأتي السؤال: اثنا عشر رقماً، تبدأ بـ`9665`، و`String(Number(phone)) === phone`. الأخير يقول: إذا حوّلته رقماً ورجعت به نصاً فهو نفسه، فليس فيه حرف. `05012E4567` تسقط هنا وحدها.\n\n**لماذا لا نغيّر حروف الاسم؟** لأن «أصلح» الأسماء تفسدها: `McDonald` تصير `Mcdonald`. ولا نأخذ الكلمة الأولى: `Abu Ali` ليس اسمه `Abu`. المسافات خطأ كتابة، أما الحروف فلصاحبها.\n\n**خانة الأيام هي الفخ.** النص الفارغ يصير صفراً، والصفر هنا قيمة صحيحة تعني اليوم! لو سألنا `days >= 0` وحدها لوعدنا العميل بالوصول اليوم. لذلك نسأل عن النص قبل الرقم.\n\n**الهللات ليست مبالغة.** الحالة الثانية: 92.10 ريالاً. بالهللات الضريبة 1381.5، فتصير 1382. وبالكسور `(92.1 * 0.15).toFixed(2)` تعطي `13.81`. جرّبنا كل مبلغ حتى 2000 ريال بخطوة عشر هللات: اختلفت الطريقتان في ثلثها.\n\n**الرسالة تعرض الأجوبة نفسها:** كائن فيه خمسة أسماء، أربعة `true` وواحد `false`. يرى عمر فوراً أين الخطأ، ولم نكتب خمس رسائل. هذا ما تكسبه حين تعطي السؤال اسماً.\n\n**الصفحة:** أسطر المال لم تتغير. الجديد هو اللغة: `words[lang]` للجمع، و`lang` نفسها لثلاثة منسّقات. انظر إلى العربية بعد يومين: كتب `Intl` «بعد الغد» وحده.\n\n**ما بقي:** الأرقام العربية `٠٥٠` تُرفض. سطر من قالب اليوم الثاني يكفي، وضعه قبل السلسلة.',
        '**Cleaning is a chain, and checking is a question.** The chain takes out what we know to be too much. Then comes the question: twelve digits, beginning with `9665`, and `String(Number(phone)) === phone`. The last one says: when you turn it into a number and back into text it is the same, so there is no letter in it. Only here does `05012E4567` fall.\n\n**Why do we not change the letters of the name?** Because code that “repairs” names spoils them: `McDonald` becomes `Mcdonald`. We do not take the first word either: the name of `Abu Ali` is not `Abu`. Spaces are a typing mistake, but the letters belong to their owner.\n\n**The box for the days is the trap.** An empty text becomes zero, and here zero is a valid value that means today! With `days >= 0` alone we would promise the customer that it arrives today. So we ask about the text before the number.\n\n**Halalas are not too much care.** The second case is 92.10 riyals. In halalas the VAT is 1381.5, which becomes 1382. With fractions, `(92.1 * 0.15).toFixed(2)` gives `13.81`. We tried each amount up to 2,000 riyals in steps of ten halalas: in a third of them the two ways differed.\n\n**The message shows the answers themselves:** an object with five names, four `true` and one `false`. Omar sees at once where the mistake is, and we did not write five messages. This is what you gain when a question has a name.\n\n**The page:** the lines on money have not changed. What is new is the language: `words[lang]` for the plural, and `lang` itself for three formatters. Look at Arabic with two days: `Intl` writes the one word for “the day after tomorrow” by itself.\n\n**What is left:** the Arabic digits are refused. One line from the template of day 2 is enough, before the chain.'),
  solutionCode: `// ----- card.mjs -----
// card.mjs    node card.mjs "Reem" "050 123 4567" 2 92.50 1
//             the customer, the phone, the bags, the price of one bag in riyals, the days until it arrives
const VAT = 0.15;

// input: text, cleaned at the door
const name = (process.argv[2] ?? "").trim();
const typed = process.argv[3] ?? "";
const bags = Number(process.argv[4]);
const priceHalalas = Math.round(Number(process.argv[5]) * 100);
const daysText = process.argv[6] ?? "";
const days = Number(daysText);

const digits = typed
  .replaceAll("\\u200f", "")
  .replaceAll(" ", "")
  .replaceAll("-", "")
  .replaceAll("(", "")
  .replaceAll(")", "")
  .replaceAll("+", "");
const noZeros = digits.startsWith("00") ? digits.slice(2) : digits;
const phone = noZeros.startsWith("05") ? "966" + noZeros.slice(1) : noZeros;

// is it usable?  one name for each question
const nameOk = name !== "";
const phoneOk = phone.length === 12 && phone.startsWith("9665") && String(Number(phone)) === phone;
const bagsOk = Number.isInteger(bags) && bags > 0;
const priceOk = priceHalalas > 0;
const daysOk = daysText.trim() !== "" && Number.isInteger(days) && days >= 0;
if (!(nameOk && phoneOk && bagsOk && priceOk && daysOk)) {
  console.error("Please repair what is false:", { nameOk, phoneOk, bagsOk, priceOk, daysOk });
  console.error('For example:  node card.mjs "Reem" "050 123 4567" 2 92.50 1');
  process.exit(1);
}

// work: whole halalas only
const sum = priceHalalas * bags;
const vat = Math.round(sum * VAT);
const toPay = sum + vat;

// output
const label = \`\${bags} \${bags === 1 ? "bag" : "bags"}\`;
const when = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(\`Order for \${name}\`);
console.log(\`Phone: \${phone}\`);
console.log(label.padEnd(12) + (sum / 100).toFixed(2).padStart(10));
console.log("VAT 15%".padEnd(12) + (vat / 100).toFixed(2).padStart(10));
console.log("To pay".padEnd(12) + (toPay / 100).toFixed(2).padStart(10));
console.log(\`Arrives \${when.format(days, "day")}\`);

// ----- card.html -----
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Message to the customer</title>
<h1>Message to the customer</h1>
<p><label>Language <select id="lang"><option value="en">English</option><option value="ar">العربية</option></select></label></p>
<p><label>Customer <input id="name"></label></p>
<p><label>Bags <input id="bags" value="1"></label></p>
<p><label>Price of one bag <input id="price"></label></p>
<p><label>Days until it arrives <input id="days" value="1"></label></p>
<button id="go">Write the message</button>
<p id="out" dir="auto"></p>
<script>
  const words = {
    en: { one: "# bag", other: "# bags" },
    ar: { zero: "لا أكياس", one: "كيس واحد", two: "كيسان", few: "# أكياس", many: "# كيسًا", other: "# كيس" }
  };
  document.querySelector("#go").addEventListener("click", () => {
    const lang = document.querySelector("#lang").value;
    const name = document.querySelector("#name").value.trim();
    const bags = Number(document.querySelector("#bags").value);
    const priceHalalas = Math.round(Number(document.querySelector("#price").value) * 100);
    const daysText = document.querySelector("#days").value.trim();
    const days = Number(daysText);
    const out = document.querySelector("#out");

    const ok = name !== "" && Number.isInteger(bags) && bags > 0 && priceHalalas > 0
      && daysText !== "" && Number.isInteger(days) && days >= 0;
    if (!ok) {
      out.textContent = "Fill in the name, a whole number of bags, a price above zero, and the days (0 is today).";
      return;
    }

    const sum = priceHalalas * bags;
    const toPay = sum + Math.round(sum * 0.15);
    const count = words[lang][new Intl.PluralRules(lang).select(bags)].replace("#", bags);
    const money = new Intl.NumberFormat(lang, { style: "currency", currency: "SAR" }).format(toPay / 100);
    const when = new Intl.RelativeTimeFormat(lang, { numeric: "auto" }).format(days, "day");
    out.textContent = lang === "ar"
      ? \`مرحباً \${name}، طلبك \${count} بمبلغ \${money}، ويصل \${when}.\`
      : \`Hello \${name}, your order of \${count} for \${money} arrives \${when}.\`;
  });
</script>`,
  pitfalls: [
    B('**عمود مزاح بحرف.** `padEnd(12)` للعنوان و`padStart(10)` للمبلغ. إذا وضعت مسافة بينهما في القالب صار العرض 23. عدّ حروف السطر بـ`.length`.', '**A column that is off by one.** `padEnd(12)` for the label and `padStart(10)` for the amount. With a space between the two in the template the line is 23 wide. Count it with `.length`.'),
    B('**‏`replace` في السلسلة.** ينجح مع رقم فيه شرطة واحدة، ويسقط عند `54-111-22-33`.', '**`replace` in the chain.** It works with one dash, and fails at `54-111-22-33`.'),
    B('**حذف الصفر بـ`replace("0", "")`.** يحذف أول صفر أينما كان. في `966501234567` هو الذي بعد الخمسة!', '**Taking the zero off with `replace("0", "")`.** It takes out the first zero, wherever it is. In `966501234567` that is the one after the five!'),
    B('**‏`92.50` بعد `Number` تصير `92.5`.** فلا تطبع السعر كما دخل. كل مبلغ يمر بـ`toFixed(2)`.', '**After `Number`, `92.50` becomes `92.5`.** So do not print the price as it came in. Each amount goes through `toFixed(2)`.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst code = "JED-1034";\nconsole.log(code.at(-1), code.length);\n```', 'What does this code print?\n\n```js\nconst code = "JED-1034";\nconsole.log(code.at(-1), code.length);\n```'), ['4 8'], B('‏`at(-1)` الأول من النهاية، والشرطة تُعد حرفاً.', '`at(-1)` is the first from the end, and the dash counts as a letter.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("Brava grinder".slice(6));\n```', 'What does this code print?\n\n```js\nconsole.log("Brava grinder".slice(6));\n```'), ['grinder'], B('من المكان 6 إلى الآخر. المسافة في المكان 5.', 'From place 6 to the end. The space is at place 5.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("250 g".slice(0, -2));\n```', 'What does this code print?\n\n```js\nconsole.log("250 g".slice(0, -2));\n```'), ['250'], B('كل شيء إلا آخر حرفين: المسافة و`g`. والناتج نص.', 'All but the last two letters, the space and the `g`. The result is text.'), {}),
    Q(B('لماذا لا تعمل `name[0] = "S"`؟', 'Why does `name[0] = "S"` not work?'), [
      B('النص ثابت ولا يتغير في مكانه', 'a text is fixed, and does not change in place'),
      B('المكان الأول رقمه 1 لا 0', 'the first place has the number 1, and not 0'),
      B('القوسان المربعان للقوائم فقط', 'square brackets are only used for lists'),
      B('الحرف يحتاج إلى علامة مفردة', 'a letter needs single quotes around it')
    ], B('ابنِ نصاً جديداً: `"S" + name.slice(1)`.', 'Build a new text instead: `"S" + name.slice(1)`.')),
    Q(B('الخانة تقبل 20 حرفاً، وتعد بـ`length`. من يشتكي أولاً؟', 'A box allows 20 letters, and counts with `length`. Who complains first?'), [
      B('من يكتب بتشكيل أو رموز تعبيرية', 'those who type emojis or vowel marks'),
      B('من يكتب أرقاماً في الخانة', 'those who type digits into the box'),
      B('من اسمه أقصر من خمسة حروف', 'those whose name is below five letters'),
      B('من يكتب بحروف كبيرة فقط', 'those who type in capitals only')
    ], B('كل حركة وكل جزء من الرمز وحدة في `length`، والعين لا تعدها.', 'Each mark and each part of an emoji is a unit for `length`, and the eye does not count them.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("a\\tb".length);\n```', 'What does this code print?\n\n```js\nconsole.log("a\\tb".length);\n```'), ['3'], B('‏`\\t` علامة واحدة، ولو كُتبت بحرفين في الكود.', '`\\t` is one sign, although it is typed as two letters in the code.'), {}),
    Q(B('أي سطر فيه خطأ `SyntaxError`؟', 'Which line is a `SyntaxError`?'), [
      '`"He said "ok""`',
      '`\'He said "ok"\'`',
      '`"He said \'ok\'"`',
      '`"He said \\"ok\\""`'
    ], B('النص ينتهي عند ثاني علامة مزدوجة، فتبقى `ok` بلا معنى.', 'The text ends at the second double quote, and `ok` is left without a meaning.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("Omar@Shop.example".toLowerCase().startsWith("omar@"));\n```', 'What does this code print?\n\n```js\nconsole.log("Omar@Shop.example".toLowerCase().startsWith("omar@"));\n```'), ['true'], B('صغّرنا أولاً ثم سألنا. بلا التصغير الجواب `false`.', 'We made it small first, and then asked. Without that the answer is `false`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("2 x House".indexOf("x"));\n```', 'What does this code print?\n\n```js\nconsole.log("2 x House".indexOf("x"));\n```'), ['2'], B('المكان 0 فيه `2`، والمكان 1 فيه المسافة، ثم `x`.', 'Place 0 holds `2`, place 1 the space, and then comes `x`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("10:30:00".split(":").length);\n```', 'What does this code print?\n\n```js\nconsole.log("10:30:00".split(":").length);\n```'), ['3'], B('علامتان تفصلان بين ثلاثة أجزاء: ساعة ودقيقة وثانية.', 'Two signs stand between three parts.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(["RYD", "0207"].join("-"));\n```', 'What does this code print?\n\n```js\nconsole.log(["RYD", "0207"].join("-"));\n```'), ['RYD-0207'], B('‏`join` عكس `split`: تجمع القائمة وبينها ما اخترت.', '`join` is `split` the other way round: it puts a list together with what you chose in between.'), {}),
    Q(B('تريد أن تعرف هل اسم الملف ينتهي بـ`.pdf`، مهما كانت حالة الحروف. ماذا تكتب؟', 'You want to know whether a file name ends in `.pdf`, in capitals or not. What do you write?'), [
      '`name.toLowerCase().endsWith(".pdf")`',
      '`name.endsWith(".pdf").toLowerCase()`',
      '`name.includes("pdf") === "end"`',
      '`name.slice(-4).trim() === "pdf"`'
    ], B('صغّر النص أولاً، ثم اسأل. في الثاني تحاول تصغير `true`.', 'Make the text small first, and then ask. The second one tries to make `true` small.')),
    Q(B('عميل يقول: كلمة مروري صحيحة والموقع يرفضها. وجدت في الكود `password.trim()` عند الدخول فقط. ما الذي حدث؟', 'A customer says: my password is right, and the site refuses it. In the code you find `password.trim()` only at sign-in. What happened?'), [
      B('كلمته تنتهي بمسافة، فحُذفت هنا وحدها', 'it ends with a space, which is only taken off here'),
      B('‏`trim` تجعل الحروف كلها صغيرة عند الدخول', '`trim` makes all of its letters small at sign-in'),
      B('كلمة المرور أطول من الحد الذي تقبله `trim`', 'it is longer than the limit that `trim` accepts'),
      B('‏`trim` لا تعمل إلا مع البريد والأسماء', '`trim` only works with an email or with a name')
    ], B('كلمة المرور تُحفظ وتُقارن كما كُتبت. التنظيف للأسماء والبريد والأرقام.', 'A password is kept and compared as it was typed. Cleaning is for names, emails and numbers.')),
    Q(B('‏`"  a  b  ".trim()` ماذا يبقى فيه؟', 'What is left in `"  a  b  ".trim()`?'), [
      B('المسافتان في الوسط', 'the two spaces in the middle'),
      B('مسافة واحدة في الوسط', 'one single space in the middle'),
      B('لا مسافة على الإطلاق', 'no space in it at all'),
      B('المسافتان في الآخر', 'the two spaces at the end')
    ], B('‏`trim` للطرفين فقط. ما في الوسط تبدّله بـ`replaceAll`.', '`trim` is only for the ends. You replace what is in the middle with `replaceAll`.')),
    Q(B('كيف تكشف علامة مخفية في أول النص؟', 'How do you find a hidden mark at the front of a text?'), [
      '`text.codePointAt(0)`',
      '`text.toUpperCase()`',
      '`text.trim()[0]`',
      '`text.join("?")`'
    ], B('الرقم لا يخفى. الأرقام 0 إلى 9 رموزها من 48 إلى 57.', 'A code can not hide. The digits 0 to 9 have the codes 48 to 57.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log((8 + 4) / 2 * 3);\n```', 'What does this code print?\n\n```js\nconsole.log((8 + 4) / 2 * 3);\n```'), ['18'], B('القوسان أولاً، 12، ثم القسمة والضرب من اليسار: 6 ثم 18.', 'The brackets first, 12, and then dividing and multiplying from the left: 6, and then 18.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(75 % 60, Math.floor(75 / 60));\n```', 'What does this code print?\n\n```js\nconsole.log(75 % 60, Math.floor(75 / 60));\n```'), ['15 1'], B('‏75 دقيقة هي ساعة واحدة كاملة، ويبقى منها 15 دقيقة.', '75 minutes are one hour and 15 minutes.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(-3 % 7);\n```', 'What does this code print?\n\n```js\nconsole.log(-3 % 7);\n```'), ['-3'], B('الباقي يأخذ إشارة الأول. أضف 7 قبل `%` إذا أردت يوماً في الأسبوع.', 'The remainder takes the sign of the first number. Add 7 before `%` when you want a day of the week.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(Math.round(12.5), Math.round(-12.5));\n```', 'What does this code print?\n\n```js\nconsole.log(Math.round(12.5), Math.round(-12.5));\n```'), ['13 -12'], B('النصف يذهب إلى الأعلى دائماً، والأعلى من ‎-12.5 هو ‎-12.', 'A half always goes up, and up from -12.5 is -12.'), {}),
    Q(B('لماذا 0.1 + 0.2 لا تساوي 0.3 تماماً عند الحاسوب؟', 'Why is 0.1 + 0.2 not exactly 0.3 for a computer?'), [
      B('العُشر لا ينتهي في نظامه الثنائي', 'a tenth has no end in its binary system'),
      B('الذاكرة ممتلئة فيقصّ الأرقام', 'the memory is full, so it cuts digits'),
      B('جافاسكريبت تجمع من اليمين', 'JavaScript adds from the right side'),
      B('الكسور تُحفظ نصاً ثم تُلصق', 'fractions are kept as text and joined')
    ], B('كما لا ينتهي الثلث في أرقامنا. المحفوظ تقريب قريب جداً.', 'Just as a third has no end in our digits. What is kept is a very close guess.')),
    Q(B('السعر 92.10 والضريبة 15%. بالهللات 13.82، وبالكسور مع `toFixed(2)` خرجت 13.81. لماذا؟', 'The price is 92.10, with VAT of 15%. In halalas it is 13.82, and with fractions and `toFixed(2)` it is 13.81. Why?'), [
      B('المحفوظ أقل من 13.815 بشيء لا يُرى', 'what is kept is a tiny bit below 13.815'),
      B('‏`toFixed` تقطع ولا تقرّب أي رقم أبداً', '`toFixed` always cuts, and never rounds'),
      B('الهللات تضيف هللة واحدة على كل فاتورة', 'halalas add one halala to each bill'),
      B('‏15% من الهللات أكبر من 15% من الريال', '15% of halalas is more than 15% of riyals')
    ], B('على الحد تماماً يقرر الجزء الذي لا يُرى. الأرقام الصحيحة تزيل الشك.', 'Exactly at the limit the part that nobody sees decides. Whole numbers take the doubt away.')),
    Q(B('أين يقع التحويل من ريال إلى هللات؟', 'Where do you turn riyals into halalas?'), [
      B('عند قراءة السعر، قبل أي حساب', 'when the price is read, before any work'),
      B('في سطر الطباعة، بعد المجموع', 'in the line that prints, after the total'),
      B('بعد حساب الضريبة وقبل الخصم', 'after the VAT, and before the discount'),
      B('حين يشتكي المحاسب من فرق', 'when the accountant finds a difference')
    ], B('بعد التحويل كل الحساب بأرقام صحيحة، ثم ترجع عند العرض.', 'After that all the work is with whole numbers, and you go back when you show it.')),
    Q(B('عندك 1000 غرام والكوب يأخذ 18. كم كوباً كاملاً؟', 'You have 1000 grams, and a cup takes 18. How many full cups?'), [
      '`Math.floor(1000 / 18)`',
      '`Math.ceil(1000 / 18)`',
      '`Math.round(1000 / 18)`',
      '`Math.max(1000, 18)`'
    ], B('‏55.6 تعني 55 كوباً كاملاً. الكوب الناقص لا يُباع.', '55.6 means 55 full cups. A cup that is not full is not sold.')),
    Q(B('معرّف من 18 رقماً يصل في JSON بلا علامتي تنصيص. ما الخطر؟', 'An id of 18 digits comes in JSON without quotes. What is the danger?'), [
      B('آخره يتغير عند القراءة، بلا رسالة', 'its end changes as it is read, with no message'),
      B('الملف كله يُرفض عند القراءة بخطأ', 'the whole file is refused, with an error'),
      B('يُقرأ سالباً لأن الرقم كبير جداً', 'it is read as a negative, as it is so large'),
      B('يحتاج إلى وقت أطول بكثير للقراءة', 'it takes a great deal longer to be read')
    ], B('أكبر رقم آمن من 16 خانة. اطلب المعرّف نصاً من المصدر.', 'The largest safe number has 16 digits. Ask the source for the id as text.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(typeof (200 >= 150));\n```', 'What does this code print?\n\n```js\nconsole.log(typeof (200 >= 150));\n```'), ['boolean'], B('السؤال قيمة من نوعها الخاص: `true` أو `false`.', 'A question is a value with a type of its own: `true` or `false`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("2027-02-01" > "2027-01-31");\n```', 'What does this code print?\n\n```js\nconsole.log("2027-02-01" > "2027-01-31");\n```'), ['true'], B('السنة ثم الشهر ثم اليوم بأصفارها: ترتيب الحروف هو ترتيب الزمن.', 'Year, month and day with their zeros: the order of the letters is the order in time.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst paid = false;\nconst sent = true;\nconsole.log(!paid && sent);\n```', 'What does this code print?\n\n```js\nconst paid = false;\nconst sent = true;\nconsole.log(!paid && sent);\n```'), ['true'], B('ليس مدفوعاً جوابه `true`، وأُرسل جوابه `true`، والاثنان معاً `true`.', 'Not paid is `true`, and sent is `true`. Both together are `true`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst note = "";\nconsole.log((note ?? "none") === "");\n```', 'What does this code print?\n\n```js\nconst note = "";\nconsole.log((note ?? "none") === "");\n```'), ['true'], B('النص الفارغ موجود، فلا تبدّله `??`. أما `||` فتعطي `none`.', 'An empty text is there, so `??` does not replace it. But `||` gives `none`.'), {}),
    Q(B('خصم العميل صفر عن قصد، والكود `discount || 10`. ما النتيجة؟', 'The discount of a customer is zero on purpose, and the code is `discount || 10`. What is the result?'), [
      B('يأخذ 10 بالمئة بلا رسالة', '10 percent is given, with no message'),
      B('يأخذ صفراً كما أُريد له', 'zero is given, as it was meant'),
      B('يتوقف البرنامج عند السطر', 'the program stops at this line'),
      B('يُسأل العميل عن خصمه', 'the customer is asked about it')
    ], B('الصفر يُحسب «لا» عند `||`. استعمل `??` للقيم الافتراضية.', 'For `||` a zero counts as “no”. Use `??`.')),
    Q(B('كيف تسأل: المدينة الرياض أو الدمام؟', 'How do you ask whether the city is Riyadh or Dammam?'), [
      '`city === "RYD" || city === "DMM"`',
      '`city === "RYD" || "DMM"`',
      '`city === ("RYD" || "DMM")`',
      '`city = "RYD" || "DMM"`'
    ], B('كل طرف سؤال كامل. الثالث يسأل عن الرياض وحدها، والأخير يضع قيمة.', 'Each side is a complete question. The third only asks about Riyadh, and the last one puts a value.')),
    Q(B('متى **لا** تستعمل `?.`؟', 'When do you **not** use `?.`?'), [
      B('حين يجب أن يوجد الشيء دائماً', 'when the thing must always be there'),
      B('حين تكون الخانة اختيارية للعميل', 'when the box is optional for people'),
      B('حين تقرأ الملاحظة إن كُتبت', 'when you read a note, if there is one'),
      B('حين لا يكون للعميل رقم ثانٍ', 'when there may be no second phone')
    ], B('الخطأ الصريح في مكانه أفضل من `undefined` يظهر بعد عشرة أسطر.', 'An open error at its place is better than an `undefined` that shows ten lines later.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst n = 5;\nconsole.log(n % 2 === 0 ? "even" : "odd");\n```', 'What does this code print?\n\n```js\nconst n = 5;\nconsole.log(n % 2 === 0 ? "even" : "odd");\n```'), ['odd'], B('الباقي 1، فالجواب `false`، فتؤخذ القيمة بعد النقطتين.', 'The remainder is 1, so the answer is `false`, and the value after the colon is taken.'), {}),
    Q(B('الخادم يعرض طلب الواحدة صباحاً بتاريخ أمس. ما الناقص؟', 'The server shows an order of one in the morning with the date of yesterday. What is missing?'), [
      '`timeZone: "Asia/Riyadh"`',
      '`dateStyle: "full"`',
      '`hour: "2-digit", hour12: true`',
      '`numeric: "auto"`'
    ], B('الخادم على UTC غالباً، قبل الرياض بثلاث ساعات.', 'A server mostly runs on UTC, three hours behind Riyadh.')),
    Q(B('أي الأعداد يكفي لاختبار جملة عربية فيها عدد؟', 'Which numbers are enough to test an Arabic sentence with a number in it?'), [
      '0, 1, 2, 3, 11, 100',
      '1, 2, 3, 4, 5, 6',
      '5, 50, 500, 5000',
      '1, 10, 20, 30, 40'
    ], B('واحد من كل حالة من الست. الأرقام القريبة من بعضها تعيد الحالة نفسها.', 'One from each of the six cases. Numbers that are close to each other repeat the same case.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("7".padStart(3, "0") + "|" + "ab".padEnd(4) + "|");\n```', 'What does this code print?\n\n```js\nconsole.log("7".padStart(3, "0") + "|" + "ab".padEnd(4) + "|");\n```'), ['007|ab  |'], B('أصفار في الأول إلى ثلاثة، ومسافتان في الآخر إلى أربعة.', 'Zeros at the front up to three, and two spaces at the end up to four.'), {}),
    Q(B('أي قيمة تخزّنها في الملف لتاريخ الطلب؟', 'Which value do you keep in the file for the date of an order?'), [
      '`2027-01-03T06:30:00Z`',
      '`3 Jan 2027, 09:30`',
      '`03/01/2027 09:30`',
      '`tomorrow, 9:30 AM`'
    ], B('شكل واحد بالتوقيت العالمي، يُرتّب ويُحوّل إلى أي لغة. والباقي للعرض.', 'One form in world time, which can be sorted and turned into any language. The others are for showing.')),
    Q(B('‏`money.format(20) + money.format(5)` أعطى نصاً غريباً. ما الإصلاح؟', '`money.format(20) + money.format(5)` gave a strange text. What is the repair?'), [
      '`money.format(20 + 5)`',
      '`Number(money.format(20)) + 5`',
      '`money.format(20).add(5)`',
      '`money.format("20" + "5")`'
    ], B('الحساب بالأرقام أولاً، والمنسّق آخراً. ناتجه نص لا يعود رقماً.', 'Calculate with numbers first, and use the formatter last. Its result is text, and does not go back to a number.')),
    Q(B('المنتج اسمه أطول من عرض العمود في `padEnd(16)`. ماذا يحدث؟', 'The name of a product is longer than the column in `padEnd(16)`. What happens?'), [
      B('يبقى كاملاً ويزيح ما بعده', 'it stays whole, and pushes the rest away'),
      B('يُقطع عند الحرف السادس عشر', 'it is cut at the sixteenth letter'),
      B('ينتقل إلى السطر التالي وحده', 'it goes to the next line by itself'),
      B('يوقف البرنامج بخطأ في الطول', 'it stops the program with an error')
    ], B('‏`padEnd` تزيد ولا تقطع. اقطع أنت بـ`slice(0, 16)` قبلها.', '`padEnd` only adds, and never cuts. Cut it yourself with `slice(0, 16)` before that.')),
    O(B('نص من إنسان حتى يصير رقماً تحسب به. رتّب:', 'A text from a person, until it is a number that you calculate with. Put it in order.'), [
      B('احذف الفواصل والمسافات', 'take out commas and spaces'),
      B('اسأل: هل هو فارغ؟', 'ask whether it is empty'),
      B('حوّل بـ`Number`', 'convert it with `Number`'),
      B('اسأل: هل هو في الحدود؟', 'ask whether it is within the limits')
    ], B('الفراغ يُسأل عنه قبل التحويل، لأنه يصير صفراً بعده.', 'You ask about empty before converting, because after it the empty text is a zero.')),
    O(B('رتّب من الأصغر إلى الأكبر كما تقارن جافاسكريبت **النصوص**:', 'Put these **texts** in the order of JavaScript, the smallest first.'), [
      '`"10"`',
      '`"9"`',
      '`"Zain"`',
      '`"amal"`'
    ], B('الأرقام، ثم الحروف الكبيرة، ثم الصغيرة. و`1` قبل `9`.', 'Digits, then capitals, and then small letters. And `1` comes before `9`.')),
    Q(B('الفاحص يقول 11 من 12، والباقي: «الأيام نص فارغ». ما الإصلاح؟', 'The checker says 11 of 12, and what is left is “the days are an empty text”. What is the repair?'), [
      B('اسأل عن النص قبل أن يصير رقماً', 'ask about the text before it is a number'),
      B('اجعل الأيام واحداً إذا كانت صفراً', 'make the days one when they are zero'),
      B('احذف الحالة، فلا أحد يكتب هذا', 'remove the case, as nobody types this'),
      B('بدّل `>=` بـ`>` في سؤال الأيام', 'change `>=` to `>` in the question on days')
    ], B('‏`Number("")` صفر، والصفر هنا يعني اليوم. بعد التحويل لا يمكن التفريق.', '`Number("")` is zero, and here zero means today. After converting nobody can tell them apart.')),
    Q(B('برنامج «يصلح» الأسماء: حرف أول كبير والباقي صغير. من يتضرر؟', 'A program “repairs” names: a capital first, and the rest small. Who is harmed?'), [
      B('من اسمه `McDonald` أو `AlOtaibi`', 'people called `McDonald` or `AlOtaibi`'),
      B('من كتب اسمه بالعربية كاملاً', 'people who wrote it in another alphabet'),
      B('من ترك مسافة في آخر الاسم', 'people who left a space at the end of it'),
      B('من اسمه من ثلاثة حروف فقط', 'people whose name has only three letters')
    ], B('الحروف لصاحب الاسم. احذف المسافات الزائدة، واترك ما عداها.', 'The letters belong to the owner of the name. Take out extra spaces, and leave the rest alone.'))
  ]
};
