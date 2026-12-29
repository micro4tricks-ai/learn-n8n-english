// Python week 15, day 1 — JavaScript for a Python programmer: where it runs, names and types, equality and truth, loops, functions, numbers, text and errors.
// Checked 2026-12-29: every example ran in jsdom and in Chromium; every output after "// →" is a real one.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const JS = (task, starter, check, hints, solution, opts) => Object.assign(D(task, starter, check, hints, solution, opts), { kind: 'js' });
module.exports = {
  title: B('لغة JavaScript لمن يعرف بايثون', 'JavaScript for those who know Python'),
  goal: B('تنقل ما تعرفه إلى JavaScript في يوم واحد، وتحفظ الاختلافات السبعة التي يقع فيها كل قادم من بايثون.',
    'Move what you know to JavaScript in one day, and learn the seven differences that catch everybody who comes from Python.'),
  learn: [
    L(B('أين تعمل، وكيف تُكتب', 'Where it runs, and how it is written'),
      B('JavaScript هي اللغة الوحيدة التي ينفذها المتصفح نفسه. وتعمل أيضاً خارجه، في n8n وفي Node.\n\nثلاثة أماكن تكتبها فيها اليوم:\n\n1. **Console** في F12: سطر بسطر، مثل `python` في النافذة.\n2. وسم `<script>` في الصفحة.\n3. ملف مستقل: `<script src="app.js" defer></script>` في `<head>`. و`defer` تعني: نفذه بعد أن تكتمل الصفحة.\n\nما يتغير في الكتابة:\n\n| بايثون | JavaScript |\n|---|---|\n| `x = 5` | `const x = 5;` أو `let x = 5;` |\n| `f"Hi {name}"` | `` `Hi ${name}` `` |\n| الإزاحة | `{ }` |\n| `# note` | `// note` |\n| `print(x)` | `console.log(x)` |\n| `None` | `null` أو `undefined` |\n| `True` | `true` |\n| `len(x)` | `x.length` |\n| `total_price` | `totalPrice` |\n\n**`const` هي الأصل:** اسم لا يُربط بقيمة أخرى. و`let` لما سيتغير، كعداد. أما `var` فقديمة، لا تكتبها.\n\nو`null` تعني «لا شيء» وضعته أنت، و`undefined` تعني «لم يضع أحد شيئاً».',
        'JavaScript is the only language that the browser itself runs. It also runs outside it, in n8n and in Node.\n\nThree places to write it today:\n\n1. **The Console** in F12: line by line, like `python` in the terminal.\n2. A `<script>` tag in the page.\n3. A file of its own: `<script src="app.js" defer></script>` in the `<head>`. `defer` means: run it once the page is complete.\n\nWhat changes in the writing:\n\n| Python | JavaScript |\n|---|---|\n| `x = 5` | `const x = 5;` or `let x = 5;` |\n| `f"Hi {name}"` | `` `Hi ${name}` `` |\n| the indentation | `{ }` |\n| `# note` | `// note` |\n| `print(x)` | `console.log(x)` |\n| `None` | `null` or `undefined` |\n| `True` | `true` |\n| `len(x)` | `x.length` |\n| `total_price` | `totalPrice` |\n\n**`const` is the normal one:** a name that is not tied to another value. `let` is for what will change, such as a counter. `var` is old, do not write it.\n\n`null` means “nothing”, put there by you, and `undefined` means “nobody put anything”.'),
      `const name = "Sara";
let orders = 3;
orders += 1;                                  // there is orders++ too

const price = 120.5;
console.log(\`\${name}: \${orders} orders, \${(orders * price).toFixed(2)} SAR\`);

let city;                                     // no value yet
console.log(city, null, typeof city);         // → undefined null undefined
console.log(typeof 5, typeof 5.5, typeof "5", typeof true);   // → number number string boolean
console.log("Riyadh".length, [10, 20, 30].length);            // → 6 3

const cities = ["Riyadh"];
cities.push("Abha");                          // const: the name is fixed, not the content
console.log(cities);`,
      B('كتابة اسم دون `const` أو `let`. في الصفحات القديمة ينشأ متغير عام بصمت، ويخطئ برنامج آخر بسببه. اكتب `"use strict";` أول الملف فيصير خطأً.', 'Writing a name with no `const` or `let`. In an old kind of script a global name is made in silence, and another part goes wrong because of it. Write `"use strict";` at the top of the file, and it becomes an error.'),
      { run: 'js' }),
    L(B('المساواة والصواب', 'Equality and truth'),
      B('**استعمل `===` و`!==` دائماً.** العلامة `==` تحول الأنواع قبل المقارنة، فتصير `"5" == 5` صحيحة، و`"" == 0` كذلك. و`===` تقارن كما تفعل بايثون.\n\nو`and` و`or` و`not` تُكتب `&&` و`||` و`!`. والشرط في سطر: `total > 500 ? "large" : "small"`.\n\n**ما الذي يُعد خاطئاً في الشرط؟** ستة أشياء: `false` و`0` و`""` و`null` و`undefined` و`NaN`. وهنا أول فخ حقيقي:\n\n> القائمة الفارغة `[]` والكائن الفارغ `{}` **صحيحان** في JavaScript.\n\nفالشرط `if (orders)` يعمل ولو كانت القائمة فارغة. اكتب `if (orders.length)`، وللكائن `Object.keys(x).length`.\n\n**والقوائم لا تُقارن بمحتواها:** `[1, 2] === [1, 2]` خاطئة، لأنهما قائمتان مختلفتان. المقارنة هنا مثل `is` في بايثون. للقوائم البسيطة قارن `JSON.stringify` للاثنتين.',
        '**Always use `===` and `!==`.** The sign `==` turns the types before it compares, so `"5" == 5` is true, and so is `"" == 0`. `===` compares as Python does.\n\n`and`, `or` and `not` are written `&&`, `||` and `!`. A condition in one line: `total > 500 ? "large" : "small"`.\n\n**What counts as false in a condition?** Six things: `false`, `0`, `""`, `null`, `undefined` and `NaN`. And here is the first real trap:\n\n> An empty list `[]` and an empty object `{}` are **true** in JavaScript.\n\nSo `if (orders)` goes in even when the list is empty. Write `if (orders.length)`, and for an object `Object.keys(x).length`.\n\n**Lists are not compared by their content:** `[1, 2] === [1, 2]` is false, as they are two different lists. The comparison is like `is` in Python. For simple lists compare the `JSON.stringify` of the two.'),
      `console.log("5" == 5, "5" === 5, "" == 0);              // → true false true
console.log(null == undefined, null === undefined);     // → true false

const orders = [];
if (orders) console.log("an empty list is true!");
if (!orders.length) console.log("no orders");

for (const value of [0, "", "0", null, [], {}, NaN]) {
  console.log(JSON.stringify(value), value ? "true" : "false");
}

const a = [1, 2], b = a;
console.log(a === [1, 2], a === b);                     // → false true
console.log(JSON.stringify(a) === JSON.stringify([1, 2]));

const total = 0;
console.log(total || "no total", total ?? "no total");  // → no total 0`,
      B('`qty || 1` لقيمة ناقصة: تحول الصفر الحقيقي إلى 1. العلامة `??` تعمل مع `null` و`undefined` فقط، وهي ما تريد غالباً.', '`qty || 1` for a missing value: it turns a real zero into a 1. The sign `??` works with `null` and `undefined` only, and is mostly what you want.'),
      { run: 'js' }),
    L(B('الشروط والحلقات', 'Conditions and loops'),
      B('الشرط بين قوسين، والكتلة بين `{ }`:\n\n```\nif (total >= 500) {\n  level = "large";\n} else if (total > 0) {\n  level = "small";\n} else {\n  level = "empty";\n}\n```\n\nوالحلقات:\n\n- `for (const order of orders)` مثل `for order in orders` في بايثون.\n- `for (const [i, order] of orders.entries())` مثل `enumerate`.\n- `for (let i = 0; i < 5; i++)` مثل `range(5)`.\n- `while (...)` و`break` و`continue` كما تعرفها.\n\n**فخ:** `for (const x in orders)` موجودة، لكنها تعطي **أرقام الأماكن نصوصاً**: `"0"` ثم `"1"`. القادم من بايثون يكتبها دون أن ينتبه. اكتب `of`.\n\nوالمتغير المعلن بـ `const` أو `let` داخل `{ }` يختفي بعدها. في بايثون يبقى بعد الحلقة، وهنا لا.\n\nوالمقارنة المتسلسلة `0 < x < 10` لا تعمل كما في بايثون: تُحسب من اليسار فتقارن `true` بـ 10. اكتب `0 < x && x < 10`.',
        'The condition goes in parentheses and the block in `{ }`:\n\n```\nif (total >= 500) {\n  level = "large";\n} else if (total > 0) {\n  level = "small";\n} else {\n  level = "empty";\n}\n```\n\nAnd the loops:\n\n- `for (const order of orders)` is `for order in orders` of Python.\n- `for (const [i, order] of orders.entries())` is `enumerate`.\n- `for (let i = 0; i < 5; i++)` is `range(5)`.\n- `while (...)`, `break` and `continue` are as you know them.\n\n**A trap:** `for (const x in orders)` exists, but gives **the numbers of the places as text**: `"0"`, then `"1"`. Those who come from Python write it without noticing. Write `of`.\n\nA name declared with `const` or `let` inside `{ }` is gone after it. In Python it stays after the loop, here it does not.\n\nA chained comparison `0 < x < 10` does not work as in Python: it goes from the left, and compares `true` with 10. Write `0 < x && x < 10`.'),
      `const totals = [1200, 0, 450, 5100];

for (const [i, total] of totals.entries()) {
  if (total === 0) continue;
  const level = total >= 1000 ? "large" : "small";
  console.log(\`\${i}. \${total} \${level}\`);
}

for (const x in totals) console.log(typeof x, x + 1);     // "in" gives texts: "0" + 1 is "01"

const x = 50;
console.log(0 < x < 10, 0 < x && x < 10);                 // → true false

let sum = 0;
for (let i = 1; i <= 4; i++) sum += i;
console.log(sum);                                         // → 10`,
      B('فاصلة منقوطة بعد الشرط: `if (total > 0);` تنهي الشرط هناك، وما بعده يعمل دائماً.', 'A semicolon after the condition: `if (total > 0);` ends it there, and what follows always runs.'),
      { run: 'js' }),
    L(B('الدوال', 'Functions'),
      B('شكلان ستراهما في كل مكان:\n\n```\nfunction addVat(price, rate = 0.15) {\n  return price * (1 + rate);\n}\n\nconst addVat = (price, rate = 0.15) => price * (1 + rate);\n```\n\nالثاني **دالة سهمية**، وهي `lambda` لكن بلا حدود: تعبير واحد يُعاد وحده، أو كتلة `{ }` فيها `return`. ومع كتلة ودون `return` ترجع `undefined`، وهذا خطأ كل يوم.\n\nوإذا أردت أن تعيد كائناً في سطر، فضعه بين قوسين: `(x) => ({ id: x })`، وإلا ظُن القوس المعقوف بداية كتلة.\n\n**اختلافان خطيران عن بايثون:**\n\n1. **لا خطأ في عدد القيم.** ناديت `addVat()` دون سعر؟ السعر `undefined`، والناتج `NaN`، والبرنامج يكمل. فافحص مدخلات الدوال المهمة بنفسك.\n2. **لا أسماء عند النداء.** `addVat(price=100)` ليست كما في بايثون. لخيارات كثيرة يُمرر كائن واحد: `print({ size: "A4", copies: 2 })`، ويُفك في التعريف: `function print({ size, copies = 1 })`.\n\nوالدوال قيم تمررها إلى دوال أخرى، وغداً تفعل ذلك في كل سطر.',
        'Two forms that you will see everywhere:\n\n```\nfunction addVat(price, rate = 0.15) {\n  return price * (1 + rate);\n}\n\nconst addVat = (price, rate = 0.15) => price * (1 + rate);\n```\n\nThe second is an **arrow function**, which is a `lambda` without its limits: one expression that is returned by itself, or a block `{ }` with a `return`. With a block and no `return` it gives `undefined`, a mistake of every day.\n\nIf you want to return an object in one line, put it in parentheses: `(x) => ({ id: x })`, or the brace is taken for the start of a block.\n\n**Two dangerous differences from Python:**\n\n1. **There is no error about the number of values.** You called `addVat()` with no price? The price is `undefined`, the result is `NaN`, and the program goes on. So check what goes into the functions that matter yourself.\n2. **There are no names in a call.** `addVat(price=100)` is not what it is in Python. For many options one object is passed: `print({ size: "A4", copies: 2 })`, and opened in the definition: `function print({ size, copies = 1 })`.\n\nFunctions are values that you pass to other functions, and tomorrow you do so in every line.'),
      `const addVat = (price, rate = 0.15) => Math.round(price * (1 + rate) * 100) / 100;
console.log(addVat(99.99), addVat(100, 0));        // → 114.99 100

console.log(addVat());                             // → NaN
console.log(addVat("100"));                        // → 115

const wrong = (price) => { price * 2; };           // a block with no return
const item = (id) => ({ id, ready: true });        // { id } is short for { id: id }
console.log(wrong(5), item(7));

function label({ name, qty = 1, unit = "pcs" }) {
  return \`\${name}: \${qty} \${unit}\`;
}
console.log(label({ name: "Pen", qty: 12 }));      // → Pen: 12 pcs

const twice = (f, x) => f(f(x));
console.log(twice((n) => n + 10, 1));              // → 21`,
      B('`addVat("100")` أعطت 115، لأن الضرب يحول النص إلى عدد. لكن `"100" + 15` تعطي `"10015"`. فحوّل القيم إلى أعداد عند دخولها، ولا تترك الأمر للحظ.', '`addVat("100")` gave 115, as multiplying turns text into a number. But `"100" + 15` gives `"10015"`. So turn values into numbers when they come in, and do not leave it to luck.'),
      { run: 'js' }),
    L(B('الأعداد والنصوص والأخطاء', 'Numbers, text and errors'),
      B('**نوع واحد للأعداد**، هو `float` في بايثون. فـ `0.1 + 0.2` ليست 0.3 تماماً، والقسمة `7 / 2` هي 3.5. وللقسمة الصحيحة `Math.floor(7 / 2)`.\n\n**من نص إلى عدد:** `Number("12.5")`. والنص الخاطئ لا يرفع خطأً، بل يعطي `NaN`، وهي قيمة لا تساوي حتى نفسها، فتُفحص بـ `Number.isNaN(x)`. واحذر: `Number("")` تعطي 0.\n\n**من عدد إلى نص:** `x.toFixed(2)` **تعيد نصاً**. وللعرض `new Intl.NumberFormat("en-US", { minimumFractionDigits: 2 }).format(x)`، وفيها فواصل الآلاف.\n\n**النصوص** لا تتغير كما في بايثون. `includes` و`startsWith` و`split` و`trim` و`replaceAll` و`toLowerCase` و`padStart`. و`slice(-3)` تقبل السالب، أما `text[-1]` فتعطي `undefined`، والبديل `text.at(-1)`.\n\n**الأخطاء:** `try { } catch (error) { }`، وترفعها بـ `throw new Error("...")`.\n\nوأهم فرق: قراءة اسم غير موجود في كائن **لا ترفع خطأً**. `order.totl` تعطي `undefined` بصمت، والخطأ يظهر بعد ذلك في مكان آخر: `Cannot read properties of undefined`.',
        '**There is one type for numbers**, the `float` of Python. So `0.1 + 0.2` is not exactly 0.3, and the division `7 / 2` is 3.5. For whole division, `Math.floor(7 / 2)`.\n\n**From text to number:** `Number("12.5")`. A wrong text raises no error but gives `NaN`, a value that does not even equal itself, so it is checked with `Number.isNaN(x)`. Watch out: `Number("")` gives 0.\n\n**From number to text:** `x.toFixed(2)` **returns a text**. For showing, `new Intl.NumberFormat("en-US", { minimumFractionDigits: 2 }).format(x)`, which has the thousands commas.\n\n**Text** does not change, as in Python. `includes`, `startsWith`, `split`, `trim`, `replaceAll`, `toLowerCase`, `padStart`. `slice(-3)` takes a negative, while `text[-1]` gives `undefined`; use `text.at(-1)`.\n\n**Errors:** `try { } catch (error) { }`, and you raise them with `throw new Error("...")`.\n\nThe most important difference: reading a name that is not in an object **raises no error**. `order.totl` gives `undefined` in silence, and the error shows later in another place: `Cannot read properties of undefined`.'),
      `console.log(0.1 + 0.2 === 0.3, 7 / 2, Math.floor(7 / 2));     // → false 3.5 3
console.log(Number("12.5") + 1, Number("12x"), Number(""));   // → 13.5 NaN 0

const amount = 12850.5;
console.log(amount.toFixed(2) + 1);                            // → 12850.501
const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
console.log(money.format(amount));                             // → 12,850.50

const code = " ord-0042 ";
console.log(code.trim().toUpperCase().split("-"), "7".padStart(3, "0"));
console.log(code[-1], "Riyadh".at(-1), "Riyadh".slice(-3));    // → undefined h adh

const order = { id: 7, customer: null };
console.log(order.totl);                                       // → undefined
try {
  console.log(order.customer.name);
} catch (error) {
  console.log(error.name + ": " + error.message);
}

function toAmount(text) {
  const value = Number(text);
  if (String(text).trim() === "" || Number.isNaN(value)) throw new Error("not a number: " + text);
  return value;
}
try { toAmount("12x"); } catch (error) { console.log(error.message); }   // → not a number: 12x`,
      B('`total.toFixed(2) + vat`: الأولى نص، فتلتصق الأرقام ولا تُجمع. اجمع أولاً، ثم استعمل `toFixed` في السطر الذي يعرض.', '`total.toFixed(2) + vat`: the first is text, so the digits stick together and are not added. Add first, and use `toFixed` in the line that shows.'),
      { run: 'js' })
  ],
  practice: [
    P('افتح Console في F12، واكتب `const x = "5"; x + 1` ثم `x * 1 + 1`.', 'Open the Console in F12, and write `const x = "5"; x + 1` and then `x * 1 + 1`.',
      '`"51"` ثم `6`. الجمع يلصق النصوص، والضرب يحولها.', '`"51"` and then `6`. Adding sticks texts together, multiplying turns them into numbers.'),
    P('أنشئ `app.js` فيه `console.log("ready")`، واربطه بصفحتك بـ `<script src="app.js" defer></script>`.', 'Make an `app.js` with `console.log("ready")`, and tie it to your page with `<script src="app.js" defer></script>`.',
      'الكلمة في Console مع كل تحديث. وإذا لم تظهر فانظر في Network: هل الملف 404؟', 'The word in the Console at each reload. If it does not show, look in Network: is the file a 404?'),
    P('اكتب في Console `[] ? 1 : 2` ثم `[].length ? 1 : 2`، وتوقع قبل أن تضغط Enter.', 'In the Console write `[] ? 1 : 2` and then `[].length ? 1 : 2`, and guess before you press Enter.',
      '1 ثم 2. القائمة الفارغة صحيحة.', '1 and then 2. An empty list is true.'),
    P('حوّل دالة قصيرة كتبتها في الشهر الأول من بايثون إلى JavaScript، وجربها بالقيم نفسها.', 'Turn a short function that you wrote in the first month from Python into JavaScript, and try it with the same values.',
      'النتائج نفسها. وجرّبها أيضاً دون أي قيمة: بايثون ترفض، وهذه تعيد `NaN` أو `undefined`.', 'The same results. Try it with no value as well: Python refuses, and this one returns `NaN` or `undefined`.'),
    P('اكتب `for (const x in ["a", "b"]) console.log(x)`، ثم غيّر `in` إلى `of`.', 'Write `for (const x in ["a", "b"]) console.log(x)`, and then change the `in` to `of`.',
      '`0` و`1` أولاً، ثم `a` و`b`.', '`0` and `1` first, then `a` and `b`.'),
    P('في Console اكتب `const o = {id: 1}; o.nmae.length`، واقرأ الخطأ كلمة كلمة.', 'In the Console write `const o = {id: 1}; o.nmae.length`, and read the error word by word.',
      '`Cannot read properties of undefined (reading \'length\')`: الناقص هو ما **قبل** `length`، أي `nmae`.', '`Cannot read properties of undefined (reading \'length\')`: what is missing is what comes **before** `length`, which is `nmae`.')
  ],
  drills: [
    JS(B('اكتب الدالة `orderTotal(price, qty, discount)`: السعر في الكمية ناقص نسبة الخصم (مثل 0.1)، مقرباً إلى خانتين **عدداً لا نصاً**. الكمية إذا لم تُعط فهي 1، والخصم 0.', 'Write the function `orderTotal(price, qty, discount)`: the price times the quantity, less the discount (such as 0.1), rounded to two decimals, **as a number and not a text**. The quantity is 1 if it is not given, and the discount 0.'),
      'function orderTotal(price, qty, discount) {\n  return (price * qty).toFixed(2);\n}\n',
      { test: 'expect(orderTotal(99.99, 3, 0.1), 269.97, "99.99 x 3 less 10%");\nexpect(orderTotal(50), 50, "only a price");\nexpect(orderTotal(10, 0), 0, "a quantity of zero stays zero");\nexpect(typeof orderTotal(1.5, 2), "number", "the type");' },
      [B('القيم المبدئية في التعريف: `(price, qty = 1, discount = 0)`.', 'Defaults go in the definition: `(price, qty = 1, discount = 0)`.'), B('`Math.round(x * 100) / 100` تعطي عدداً.', '`Math.round(x * 100) / 100` gives a number.')],
      'function orderTotal(price, qty = 1, discount = 0) {\n  return Math.round(price * qty * (1 - discount) * 100) / 100;\n}\n'),
    JS(B('اكتب `toNumber(text)`: تعيد العدد من نص مثل `" 1,250.50 "` أو `"SAR 90"` (احذف الفواصل والحروف والمسافات). وإذا لم يبق عدد، فأعد `null`، ولا تعد `NaN` أو 0.', 'Write `toNumber(text)`: it returns the number in a text such as `" 1,250.50 "` or `"SAR 90"` (drop commas, letters and spaces). If no number is left, return `null`, and not `NaN` or 0.'),
      'function toNumber(text) {\n  return Number(text);\n}\n',
      { test: 'for (const [t, want] of [[" 1,250.50 ", 1250.5], ["SAR 90", 90], ["-3", -3], ["", null], ["none", null], ["1.2.3", null], ["0", 0]]) expect(toNumber(t), want, JSON.stringify(t));' },
      [B('`text.replace(/[^0-9.-]/g, "")` تبقي الأرقام والنقطة والسالب.', '`text.replace(/[^0-9.-]/g, "")` keeps the digits, the dot and the minus.'), B('النص الفارغ يصير 0 مع `Number`، فافحصه أولاً.', 'An empty text becomes 0 with `Number`, so check for it first.')],
      'function toNumber(text) {\n  const clean = text.replace(/[^0-9.-]/g, "");\n  const value = Number(clean);\n  return clean === "" || Number.isNaN(value) ? null : value;\n}\n'),
    JS(B('اكتب `slug(title)`: من `"Office  Supplies & Paper!"` إلى `"office-supplies-paper"`. حروف صغيرة، وكل ما ليس حرفاً إنجليزياً أو رقماً يصير شرطة واحدة، ولا شرطة في الأول أو الآخر.', 'Write `slug(title)`: from `"Office  Supplies & Paper!"` to `"office-supplies-paper"`. Small letters, and whatever is not an English letter or a digit becomes one dash, with no dash at the start or the end.'),
      'function slug(title) {\n  return title.toLowerCase();\n}\n',
      { test: 'expect(slug("Office  Supplies & Paper!"), "office-supplies-paper");\nexpect(slug("  A4 "), "a4");\nexpect(slug("--x--"), "x");\nexpect(slug("!!!"), "");' },
      [B('`/[^a-z0-9]+/g` تمسك كل مجموعة مرة واحدة.', '`/[^a-z0-9]+/g` catches each group once.'), B('ثم `/^-|-$/g` للأطراف.', 'Then `/^-|-$/g` for the ends.')],
      'function slug(title) {\n  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");\n}\n'),
    JS(B('صحّح `firstLate(orders)`: يجب أن تعيد أول طلب له `days` أكبر من 7، أو `null` إذا لم يوجد أو كانت القائمة فارغة. في الكود ثلاثة أخطاء من أخطاء اليوم.', 'Repair `firstLate(orders)`: it should return the first order whose `days` is over 7, or `null` if there is none or the list is empty. The code has three of today’s mistakes.'),
      'function firstLate(orders) {\n  if (!orders) return null;\n  for (const order in orders) {\n    if (order.days > "7") order;\n  }\n}\n',
      { test: 'expect(firstLate([{ id: 1, days: 3 }, { id: 2, days: 12 }, { id: 3, days: 9 }]), { id: 2, days: 12 }, "the first late one");\nexpect(firstLate([]), null, "an empty list");\nexpect(firstLate([{ id: 1, days: 7 }]), null, "exactly 7 is not late");' },
      [B('`in` تعطي أرقام الأماكن.', '`in` gives the numbers of the places.'), B('سطر فيه `order;` وحدها لا يعيد شيئاً، وآخر الدالة دون `return` يعيد `undefined`.', 'A line with only `order;` returns nothing, and a function that ends with no `return` gives `undefined`.')],
      'function firstLate(orders) {\n  for (const order of orders) {\n    if (order.days > 7) return order;\n  }\n  return null;\n}\n'),
    JS(B('اكتب `checkOrder(order)`: ترفع `Error` برسالة تحوي اسم الحقل إذا كان `customer` نصاً فارغاً أو ناقصاً، أو كان `total` ليس عدداً (النص `"50"` ليس عدداً) أو سالباً. وتعيد `true` إذا كان سليماً.', 'Write `checkOrder(order)`: it throws an `Error` whose message has the name of the field if `customer` is an empty text or missing, or if `total` is not a number (the text `"50"` is not one) or is negative. It returns `true` if all is well.'),
      'function checkOrder(order) {\n  return true;\n}\n',
      { test: 'expect(checkOrder({ customer: "Sara", total: 0 }), true, "a total of zero is fine");\nfor (const [o, field] of [[{ total: 5 }, "customer"], [{ customer: " ", total: 5 }, "customer"], [{ customer: "Sara", total: "50" }, "total"], [{ customer: "Sara" }, "total"], [{ customer: "Sara", total: NaN }, "total"], [{ customer: "Sara", total: -1 }, "total"]]) {\n  let message = null;\n  try { checkOrder(o); } catch (e) { message = e.message; }\n  assert(message !== null, "no error for " + JSON.stringify(o));\n  assert(message.includes(field), "the message must name " + field + ": " + message);\n}' },
      [B('`typeof order.total !== "number"`، و`NaN` من نوع `number` أيضاً.', '`typeof order.total !== "number"`; a `NaN` is of type `number` too.'), B('`!(order.total >= 0)` تمسك السالب و`NaN` معاً.', '`!(order.total >= 0)` catches both a negative and a `NaN`.')],
      'function checkOrder(order) {\n  if (typeof order.customer !== "string" || !order.customer.trim()) throw new Error("customer is missing");\n  if (typeof order.total !== "number" || !(order.total >= 0)) throw new Error("total is not a good number");\n  return true;\n}\n')
  ],
  code: [
    C(B('بايثون و JavaScript جنباً إلى جنب', 'Python and JavaScript side by side'), `// Python                                    JavaScript
// x = 5                                     const x = 5;
// f"{a} and {b:.2f}"                        \`\${a} and \${b.toFixed(2)}\`
// a == b, a is None                         a === b, a === null || a === undefined   (or: a == null)
// not a and b                               !a && b
// "x" if ok else "y"                        ok ? "x" : "y"
// if items:                                 if (items.length)
// for item in items:                        for (const item of items)
// for i, item in enumerate(items):          for (const [i, item] of items.entries())
// range(10)                                 for (let i = 0; i < 10; i++)
// lambda x: x * 2                           (x) => x * 2
// items.append(x)                           items.push(x)
// items[-1]                                 items.at(-1)
// x in items                                items.includes(x)
// "k" in d                                  "k" in d
// d.get("k", 0)                             d.k ?? 0
// ", ".join(items)                          items.join(", ")
// int("5"), float("5.5")                    Number("5"), Number("5.5")      (NaN, not an error)
// raise ValueError("...")                   throw new Error("...")
// try: ... except E as e:                   try { ... } catch (e) { ... }
// import json; json.loads(t)                JSON.parse(t)
console.log("the only line that runs:", [1, 2, 3].at(-1), "k" in { k: 1 });`, { run: 'js' }),
    C(B('عرض المال والتاريخ والنسبة', 'Showing money, dates and percentages'), `const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Riyadh" });

console.log(money.format(1234567.891));               // → 1,234,567.89
console.log(percent.format(0.124), percent.format(-0.03), percent.format(0));
console.log(day.format(new Date("2026-09-30T21:30:00Z")));   // already the next day in Riyadh

// make the formatter once and use it for all rows: making it is the slow part
console.log([1200, 450.5].map((x) => money.format(x)).join(" | "));`, { run: 'js' })
  ],
  words: [
    W('JavaScript', 'لغة البرمجة التي ينفذها المتصفح', 'the programming language that the browser runs', 'The page uses JavaScript to sort the table.'),
    W('Console', 'المكان الذي تكتب فيه JavaScript وترى رسائلها في F12', 'the place in F12 where you write JavaScript and see its messages', 'The error shows in the Console.'),
    W('const', 'كلمة تعلن اسماً لا يُربط بقيمة أخرى', 'a word that declares a name that is not tied to another value', 'const rate = 0.15;'),
    W('undefined', 'قيمة ما لم يُعط قيمة', 'the value of what was given no value', 'order.totl is undefined.'),
    W('to round', 'أن تقرب العدد إلى أقرب خانة تريدها', 'to bring a number to the nearest one with the decimals you want', 'Round the total to two decimals.'),
    W('arrow function', 'دالة قصيرة بالعلامة =>', 'a short function written with the sign =>', '(x) => x * 2'),
    W('strict equality', 'مقارنة دون تحويل الأنواع', 'a comparison that does not turn the types', '"5" === 5 is false.')
  ],
  read: [
    R('MDN: A re-introduction to JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Language_overview', 'نظرة على اللغة لمن يعرف لغة أخرى.', 'A look at the language for those who know another one.'),
    R('MDN: Equality comparisons', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness', 'الجدول الذي يشرح لماذا لا نستعمل `==`.', 'The table that shows why we do not use `==`.')
  ],
  challenge: B('خذ حاسبة الأسبوع الثاني أو الثالث من بايثون، واكتبها في JavaScript في ملف `calc.js` مع عشرة فحوص في آخره بـ `console.assert(got === want, "...")`. وأضف إليها فحصاً لكل مدخل ناقص أو من نوع خاطئ، لأن اللغة لن تفعل ذلك عنك.',
    'Take your calculator of week 2 or 3 from Python, and write it in JavaScript in a file `calc.js`, with ten checks at its end with `console.assert(got === want, "...")`. Add a check for each value that is missing or of the wrong type, as the language will not do it for you.'),
  quiz: [
    Q(B('ما ناتج `"5" + 1` في JavaScript؟', 'What does `"5" + 1` give in JavaScript?'), ['"51"', '6', B('خطأ `TypeError`', 'A `TypeError`'), 'NaN'], B('الجمع مع نص يلصق. بايثون ترفض، وهذه تكمل، فينكشف الخطأ متأخراً.', 'Adding to a text sticks them together. Python refuses, and this goes on, so the mistake shows late.')),
    Q(B('`orders` قائمة فارغة. متى يعمل `if (orders)`؟', '`orders` is an empty list. When does `if (orders)` go in?'), [B('دائماً، فالقائمة الفارغة صحيحة', 'Always, an empty list is true'), B('أبداً، كما في بايثون تماماً', 'Never, just as in Python'), B('عندما يكون فيها عنصر واحد', 'When it has an item'), B('يرفع خطأ لأنها فارغة', 'It raises an error')], B('الخاطئ ستة أشياء، وليست القائمة منها. اكتب `orders.length`.', 'Six things are false, and a list is not one of them. Write `orders.length`.')),
    Q(B('أي سطر يمر على عناصر القائمة نفسها؟', 'Which line goes over the items of the list themselves?'), ['for (const x of items)', 'for (const x in items)', 'for x in items:', 'for (items as x)'], B('`in` تعطي أرقام الأماكن نصوصاً: `"0"` و`"1"`.', '`in` gives the numbers of the places as text: `"0"`, `"1"`.')),
    Q(B('ناديت دالة تحتاج إلى قيمتين بقيمة واحدة. ماذا يحدث؟', 'You called a function that needs two values with only one. What happens?'), [B('الثانية `undefined` ويكمل الكود', 'The second is `undefined`, and it goes on'), B('`TypeError` عن عدد القيم', 'A `TypeError` about the number of values'), B('تأخذ الثانية قيمة الأولى', 'The second takes the value of the first'), B('يرفض المتصفح تشغيل الملف', 'The browser refuses to run the file')], B('لا فحص لعدد القيم. ضع قيمة مبدئية أو افحص بنفسك.', 'The number of values is not checked. Give a default, or check it yourself.')),
    Q(B('الكمية قد تكون 0 أو ناقصة، وتريد 1 للناقصة فقط. ماذا تكتب؟', 'The quantity may be 0 or missing, and you want 1 only for the missing one. What do you write?'), ['qty ?? 1', 'qty || 1', 'qty && 1', 'qty ? qty : 1'], B('`??` تنظر إلى `null` و`undefined` فقط. والباقي يغير الصفر.', '`??` looks only at `null` and `undefined`. The others change the zero.')),
    Q(B('ما نوع ناتج `(12.5).toFixed(2)`؟', 'What is the type of the result of `(12.5).toFixed(2)`?'), [B('نص', 'Text'), B('عدد', 'Number'), B('عدد عشري خاص', 'A special decimal'), B('قائمة أرقام', 'A list of digits')], B('الناتج للعرض فقط. ولو جمعته بعدد لالتصقا كنصين.', 'It is for showing only. If you add it to a number, they stick together.')),
    T(B('ما ناتج `typeof 5.5`؟', 'What does `typeof 5.5` give?'), ['number', '"number"', "'number'"], B('نوع واحد للأعداد كلها، الصحيح منها والعشري.', 'There is one type for all numbers, whole or not.'), null, 'js:console.log(typeof 5.5)'),
    T(B('ما ناتج `Number("abc")`؟', 'What does `Number("abc")` give?'), ['NaN'], B('لا خطأ، بل قيمة تفسد كل حساب بعدها. فافحصها عند الدخول.', 'No error, but a value that spoils every sum after it. So check for it on the way in.'), { cs: 1 }, 'js:console.log(Number("abc"))'),
    O(B('رتّب كيف يعمل `<script src="app.js" defer>`.', 'Put in order how `<script src="app.js" defer>` works.'), [B('يقرأ المتصفح الوسم', 'The browser reads the tag'), B('ينزّل الملف ويكمل الصفحة معه', 'It fetches the file while the page goes on'), B('تكتمل الصفحة', 'The page is complete'), B('يُنفذ الملف', 'The file runs')], B('فيجد الكود كل العناصر موجودة. ودون `defer` قد ينفذ قبلها.', 'So the code finds all of the elements there. Without `defer` it may run before them.'))
  ]
};
