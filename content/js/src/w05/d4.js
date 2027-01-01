// JavaScript week 5, day 4 — JSON is a text and not a record: its strict rules, writing it for people and for machines, reading it with try/catch, what gets lost on the way, and a file that is read and written safely.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('JSON: السجل حين يسافر', 'JSON: a record that travels'),
  goal: B('تحوّل السجل إلى نص وتعود به، وتقرأ نصاً مكسوراً بلا توقف مفاجئ، وتعرف ما الذي يضيع في الطريق، وتحفظ في ملف دون أن تخاطر بالقديم.',
        'Turn a record into a text and back, read a broken text without a sudden stop, know what gets lost on the way, and save to a file without putting the old one at risk.'),
  learn: [
    L(B('نص يشبه السجل', 'A text that looks like a record'),
      B('السجل يعيش في ذاكرة برنامجك، ويموت معه. لترسله إلى خدمة أو تحفظه في ملف يجب أن يصير **نصاً**. والنص المتفق عليه بين كل اللغات هو JSON.\n\n- `JSON.stringify(order)` من سجل إلى نص.\n- `JSON.parse(text)` من نص إلى سجل.\n\nهو نص حقاً: `text.length` عدد حروف، و`text.id` لا شيء، و`text[0]` هو القوس.\n\n**وقواعده أشد من قواعد السجل في كودك:**\n\n- كل اسم بين علامتين **مزدوجتين**: `"id"`. لا `id` ولا `\'id\'`.\n- كل نص بين مزدوجتين أيضاً.\n- لا فاصلة بعد آخر عنصر.\n- لا تعليقات.\n- القيم ستة أنواع فقط: نص، رقم، `true` و`false`، `null`، قائمة، سجل.\n\nفما تنسخه من كودك إلى ملف `.json` لا يعمل كما هو. والعكس يعمل: كل JSON سليم هو كود سليم.',
        'A record lives in the memory of your program, and dies with it. To send it to a service or keep it in a file it has to become **a text**. And the text that all languages agree on is JSON.\n\n- `JSON.stringify(order)`, from a record to a text.\n- `JSON.parse(text)`, from a text to a record.\n\nIt really is a text: `text.length` is a number of characters, `text.id` is nothing, and `text[0]` is the brace.\n\n**And its rules are stricter than those of a record in your code:**\n\n- Each name is in **double** quotes: `"id"`. Not `id`, and not `\'id\'`.\n- Each text is in double quotes too.\n- No comma after the last element.\n- No comments.\n- There are only six kinds of value: text, number, `true` and `false`, `null`, list, record.\n\nSo what you copy from your code into a `.json` file does not work as it is. The other way does: all correct JSON is correct code.'),
      `const order = { id: 7, name: "Reem", paid: true, items: ["House", "Cups"], note: null };
const text = JSON.stringify(order);
console.log(text);
console.log(typeof text, text.length, text.id, text[0]);

const back = JSON.parse(text);
console.log(back.id + 1, back.items[1], back === order);

console.log(JSON.parse("12") + 1, JSON.parse('"12"') + 1, JSON.parse("[1, 2]").length);`,
      B('‏`JSON.stringify` مرتين على الشيء نفسه تعطي نصاً داخل نص: `"{\\"id\\":7}"`. من يقرؤه مرة واحدة يحصل على نص، و`.id` منه `undefined`. إذا رأيت شرطات مائلة كثيرة في رد خدمة فهذا هو السبب.', '`JSON.stringify` twice on one thing gives a text in a text: `"{\\"id\\":7}"`. Whoever reads it once gets a text, and its `.id` is `undefined`. When you see many backslashes in the answer of a service, this is why.'), { run: 'js' }),
    L(B('اكتبه لإنسان أو لآلة', 'Write it for a person, or for a machine'),
      B('`JSON.stringify(data)` سطر واحد طويل: أصغر حجماً، وهو ما ترسله. ولملف يفتحه إنسان:\n\n`JSON.stringify(data, null, 2)`\n\nالرقم 2 مسافات كل طبقة. والملف الآن يُقرأ، ويُقارن سطراً بسطر حين يتغير.\n\n**والمكان الأوسط؟** يختار ما يُكتب. أبسط أشكاله قائمة أسماء:\n\n`JSON.stringify(order, ["id", "city"])`\n\nتُكتب هاتان فقط. هي قائمة المسموح من اليوم الأول، في مكانها الطبيعي: باب الخروج. لكن انتبه: القائمة تسري على **كل الطبقات**. إذا كان في الطلب `customer` وداخله `name`، فيجب أن يكون الاسمان في القائمة، وإلا خرج سجل فارغ.\n\n**ولماذا لا أبني النص بيدي؟** ‏`\'{"name":"\' + name + \'"}\'` يعمل حتى يأتي اسم فيه علامة تنصيص: `Abu "Ali"`. عندها النص مكسور. `stringify` تضع الشرطة المائلة قبلها وحدها، وتعرف السطر الجديد والرموز. لا تبنِ JSON بالقوالب أبداً.',
        '`JSON.stringify(data)` is one long line: the smallest size, and what you send. For a file that a person opens:\n\n`JSON.stringify(data, null, 2)`\n\nThe 2 is the spaces for each layer. Now the file can be read, and compared line by line when it changes.\n\n**And the place in the middle?** It chooses what is written. Its simplest form is a list of names:\n\n`JSON.stringify(order, ["id", "city"])`\n\nOnly these two are written. It is the list of what is allowed from day 1, in its natural place: the door to the outside. But take care: the list counts for **all the layers**. If the order has a `customer` with a `name` inside, both names have to be in the list, or an empty record comes out.\n\n**And why not build the text by hand?** `\'{"name":"\' + name + \'"}\'` works until a name comes with a quote in it: `Abu "Ali"`. Then the text is broken. `stringify` puts a backslash before it by itself, and knows about new lines and symbols. Never build JSON with templates.'),
      `const order = { id: 7, city: "RYD", cost: 120, customer: { name: 'Abu "Ali"', phone: "0501234567" } };

console.log(JSON.stringify(order, null, 2));
console.log(JSON.stringify(order, ["id", "city"]));
console.log(JSON.stringify(order, ["id", "customer"]));
console.log(JSON.stringify(order, ["id", "customer", "name"]));

const byHand = '{"name":"' + order.customer.name + '"}';
console.log(byHand);
console.log(JSON.stringify({ name: order.customer.name }));`,
      B('ملف إعدادات كُتب في سطر واحد، ثم غيّرت هدى فيه قيمة واحدة بيدها وحذفت قوساً. لا أحد يجد القوس في سطر من ألفي حرف. ما قد يفتحه إنسان يُكتب بـ`null, 2`.', 'A file of settings was written in one line. Then Huda changed one value in it by hand, and removed a bracket. Nobody finds a bracket in a line of two thousand characters. What a person may open is written with `null, 2`.'), { run: 'js' }),
    L(B('النص المكسور: `try` و`catch`', 'A broken text: `try` and `catch`'),
      B('`JSON.parse` على نص غير سليم توقف البرنامج بـ`SyntaxError`. والنص يأتي من الخارج، فسيُكسر يوماً: ملف ناقص، أو صفحة خطأ من الخادم تبدأ بـ`<`.\n\nلا يوجد سؤال تسأله قبل القراءة: «هل هو سليم؟» لا جواب إلا بالمحاولة. لهذا توجد:\n\n```js\ntry {\n  data = JSON.parse(text);\n} catch (error) {\n  console.error(`orders.json: ${error.message}`);\n}\n```\n\nاقرأها: **جرّب** ما في القوسين الأولين. إذا وقع خطأ فاترك الباقي منهما، واذهب إلى **`catch`**، والخطأ في الاسم `error`. ورسالته في `error.message`.\n\n**ثلاث قواعد:**\n\n1. ضع داخل `try` **السطر الذي قد يفشل فقط**. كتلة من خمسين سطراً تخفي خطأ إملاء في السطر الأربعين، وتقول «الملف تالف».\n2. قل اسم الملف. الرسالة وحدها لا تعرفه.\n3. لا تترك `catch` فارغة. الخطأ المبتلع أسوأ من التوقف.\n\nهذه مقدمة. الأخطاء موضوع الأسبوع 8.',
        '`JSON.parse` on a text that is not correct stops the program with a `SyntaxError`. The text comes from outside, so one day it will be broken: half a file, or an error page of the server that begins with `<`.\n\nThere is no question to ask before reading. “Is it correct?” has no answer but to try. This is what it is for:\n\n```js\ntry {\n  data = JSON.parse(text);\n} catch (error) {\n  console.error(`orders.json: ${error.message}`);\n}\n```\n\nRead it as: **try** what is in the first braces. When an error happens, leave the rest of them, and go to **`catch`**, with the error in the name `error`. Its message is in `error.message`.\n\n**Three rules:**\n\n1. Put into `try` **only the line that may fail**. A block of fifty lines hides a spelling mistake in line forty, and says “the file is broken”.\n2. Say the name of the file. The message alone does not know it.\n3. Do not leave a `catch` empty. An error that is swallowed is worse than a stop.\n\nThis is an introduction. Errors are the subject of week 8.'),
      `const texts = {
  good: '{"id": 7}',
  quotes: "{'id': 7}",
  comma: '{"id": 7,}',
  half: '{"id": 7, "na',
  page: "<!DOCTYPE html><h1>502</h1>",
  empty: "",
};
for (const [name, text] of Object.entries(texts)) {
  try {
    const data = JSON.parse(text);
    console.log(\`\${name}: id is \${data.id}\`);
  } catch (error) {
    console.log(\`\${name}: \${error.message}\`);
  }
}`,
      B('`catch { data = []; }` تبدو لطيفة: لا توقف. ثم ينتهي البرنامج بـ«0 طلبات»، ويحفظ قائمة فارغة **فوق الملف التالف**. ضاع ما كان يمكن إصلاحه بحذف فاصلة.', '`catch { data = []; }` looks kind: no stop. Then the program ends with “0 orders”, and saves an empty list **over the broken file**. What one comma less could have repaired is lost.'), { run: 'js' }),
    L(B('ما الذي يضيع في الطريق؟', 'What gets lost on the way?'),
      B('JSON تعرف ستة أنواع. وما عداها يتغير أو يختفي، **بلا أي رسالة**:\n\n| في السجل | في النص |\n|---|---|\n| `undefined` في خانة | تختفي الخانة |\n| `undefined` في قائمة | `null` |\n| دالة | تختفي |\n| `NaN` و`Infinity` | `null` |\n| تاريخ | نص: `"2027-01-02T09:00:00.000Z"` |\n| `Map` و`Set` | `{}` فارغ |\n\nوالسطر الأخير مخيف: قائمة كاملة تصير `{}` وأنت لا تدري. تعالجها غداً مع التاريخ.\n\n**`NaN` تصير `null`** أخطر مما تبدو. حساب خاطئ أعطى `NaN`، فحُفظ `null`، وقرأه برنامج آخر فقال «لا يوجد مبلغ» أو جمعه صفراً. الخطأ غيّر اسمه في الطريق.\n\nورقم كبير، من 17 خانة أو أكثر، يتغير آخره عند القراءة. رأيته في الأسبوع الثاني: المعرفات الطويلة نصوص.\n\n**العادة الجيدة:** قبل أن تثق بشكل جديد، اذهب وعد: `JSON.parse(JSON.stringify(x))`، واطبع الاثنين واحداً فوق الآخر.',
        'JSON knows six kinds. All else changes or disappears, **with no message**:\n\n| In the record | In the text |\n|---|---|\n| `undefined` in a field | the field is gone |\n| `undefined` in a list | `null` |\n| a function | gone |\n| `NaN` and `Infinity` | `null` |\n| a date | a text: `"2027-01-02T09:00:00.000Z"` |\n| `Map` and `Set` | an empty `{}` |\n\nThe last line is frightening: a whole list becomes `{}`, and you do not know. You will handle it tomorrow, with the date.\n\n**That `NaN` becomes `null`** is more dangerous than it looks. A wrong sum gave `NaN`, so `null` was saved, and another program read it and said “there is no amount”, or counted it as zero. The mistake changed its name on the way.\n\nAnd a large number, of 17 digits or more, gets another ending when it is read. You saw it in week 2: long ids are text.\n\n**The good habit:** before you trust a new shape, go there and back: `JSON.parse(JSON.stringify(x))`, and print the two, one above the other.'),
      `const order = {
  id: 7,
  coupon: undefined,
  total: Number("18O"),
  at: new Date("2027-01-02T09:00:00Z"),
  tags: new Set(["gift", "new"]),
  steps: ["packed", undefined, "sent"],
};
const back = JSON.parse(JSON.stringify(order));
console.log(back);

for (const key of Object.keys(order)) {
  if (!Object.hasOwn(back, key)) console.log(\`lost: \${key}\`);
  else if (typeof back[key] !== typeof order[key]) console.log(\`changed: \${key}, \${typeof order[key]} -> \${typeof back[key]}\`);
}
console.log(JSON.parse('{"id": 12345678901234567890}').id);`,
      B('‏`coupon: undefined` اختفت، فالطرف الآخر لا يعرف هل لا يوجد كوبون أم نسيت إرساله. إذا كان «لا يوجد» خبراً مهماً فاكتب `null`. هو الوحيد الذي يصل.', '`coupon: undefined` is gone, so the other side does not know whether there is no coupon, or you forgot to send it. When “there is none” is news that matters, write `null`. It is the only one that arrives.'), { run: 'js' }),
    L(B('ملف يُقرأ ويُكتب بأمان', 'A file that is read and written safely'),
      B('أول برنامج يتذكر: يقرأ `orders.json`، ويضيف طلباً، ويحفظه.\n\n- `readFileSync(file, "utf8")` من مشروعيك الماضيين: نص الملف.\n- `writeFileSync(file, text)` تكتب. و**تمحو ما كان**.\n\n**أول تشغيل:** الملف غير موجود، وهذا عادي. `existsSync(file)` تسأل. أما ملف موجود وتالف فليس عادياً: توقف، ولا تكتب فوقه.\n\n**وماذا لو انقطعت الكهرباء أثناء الكتابة؟** نصف ملف، والقديم ضاع. الحل سطران بدل سطر:\n\n1. اكتب في ملف آخر: `orders.json.tmp`\n2. ثم `renameSync` إلى الاسم الحقيقي.\n\nتغيير الاسم يحدث مرة واحدة: إما القديم كاملاً وإما الجديد كاملاً.\n\n**علامة Windows الخفية:** ملف حُفظ من بعض البرامج يبدأ بـ`\\uFEFF`، فيقول `JSON.parse`: `Unexpected token`، والملف يبدو سليماً تماماً. احذفها قبل القراءة: `text.replace("\\uFEFF", "")`.\n\nهذا يكفي لأداة على جهازك يشغلها شخص واحد. لبرنامج يكتب فيه اثنان معاً تحتاج إلى قاعدة بيانات، وهي في الأسبوع 33.',
        'The first program that remembers: it reads `orders.json`, adds an order, and saves it.\n\n- `readFileSync(file, "utf8")`, from your last two projects: the text of a file.\n- `writeFileSync(file, text)` writes. And **it wipes out what was there**.\n\n**The first run:** the file is not there, and that is normal. `existsSync(file)` asks. But a file that is there and broken is not normal: stop, and do not write over it.\n\n**And when the power fails while it writes?** Half a file, and the old one is lost. The repair is two lines in place of one:\n\n1. Write into another file: `orders.json.tmp`\n2. Then `renameSync` to the real name.\n\nA change of name happens at once: you have either all of the old file, or all of the new one.\n\n**The hidden mark of Windows:** a file that was saved by some programs begins with `\\uFEFF`. Then `JSON.parse` says `Unexpected token`, and the file looks perfectly correct. Take it away before you read: `text.replace("\\uFEFF", "")`.\n\nThis is enough for a tool on your computer that one person runs. When two write at the same time you need a database, which comes in week 33.'),
      `// add.mjs    node add.mjs Reem 185
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const file = "orders.json";
const [name, total] = process.argv.slice(2);

let orders = [];
if (existsSync(file)) {
  try {
    orders = JSON.parse(readFileSync(file, "utf8").replace("\\uFEFF", ""));
  } catch (error) {
    console.error(\`\${file} is broken, nothing was changed: \${error.message}\`);
    process.exit(1);
  }
}
const id = (orders.at(-1)?.id ?? 0) + 1;
orders.push({ id, name, total: Number(total) });

writeFileSync(\`\${file}.tmp\`, JSON.stringify(orders, null, 2) + "\\n");
renameSync(\`\${file}.tmp\`, file);
console.log(\`Order \${id} saved, \${orders.length} in the file.\`);
console.log(readFileSync(file, "utf8"));`,
      B('الرقم الجديد من `orders.length + 1` يتكرر بعد أول حذف: ثلاثة طلبات حُذف أولها، فالطول 2 والجديد 3، وهناك 3 من قبل. خذ **آخر** رقم وزد واحداً.', 'A new number from `orders.length + 1` repeats after the first removal: of three orders the first is removed, so the length is 2, the new one is 3, and there is a 3 already. Take **the last** number, and add one.'), { node: 1, args: ["Reem", "185"], files: { "orders.json": "[{\"id\": 1, \"name\": \"Fahad\", \"total\": 92}, {\"id\": 4, \"name\": \"Maha\", \"total\": 240}]" } })
  ],
  practice: [
    P('في المثال الأول شغّل `JSON.stringify(text)` على النص نفسه واطبع الناتج.', 'In the first example run `JSON.stringify(text)` on the text itself, and print what comes out.', 'نص داخل نص، وفيه شرطات مائلة كثيرة.', 'A text in a text, full of backslashes.'),
    P('في المثال الثاني غيّر الرقم 2 إلى 4، ثم احذفه مع `null`.', 'In the second example change the 2 to 4, and then remove it with the `null`.', 'الطبقات تبتعد أكثر، ثم سطر واحد.', 'The layers move further in, and then it is one line.'),
    P('في المثال الثالث أصلح النصوص الثلاثة `quotes` و`comma` و`half` واحداً بعد الآخر.', 'In the third example repair the three texts `quotes`, `comma` and `half`, one after another.', 'كل إصلاح يبدّل رسالة بـ`id is 7`.', 'Each repair turns a message into `id is 7`.'),
    P('في المثال الثالث اقرأ رسالة `empty`. كيف تقولها لهدى؟', 'In the third example read the message of `empty`. How do you say it to Huda?', '‏«الملف فارغ». نهاية النص قبل أن يبدأ.', '“The file is empty.” The text ended before it began.'),
    P('في المثال الرابع غيّر `coupon` إلى `null`.', 'In the fourth example change `coupon` to `null`.', 'وصلت هذه المرة، واختفى سطر `lost`.', 'This time it arrived, and the line `lost` is gone.'),
    P('على جهازك: شغّل `add.mjs` مرتين، ثم احذف قوساً من الملف بيدك وشغّله ثالثة.', 'On your computer: run `add.mjs` twice, then remove a bracket from the file by hand and run it a third time.', '‏`is broken, nothing was changed`. افتح الملف: الطلبان ما زالا فيه.', '`is broken, nothing was changed`. Open the file: both orders are still in it.')
  ],
  drills: [
    D(B('النص `text` فيه سجل. ضع في `next` رقمه زائد واحد.', 'The text `text` holds a record. Put its number plus one into `next`.'),
      `const text = '{"id": 7}';
const next = text.id + 1;`,
      { test: `expect(next, 8, 'next')` },
      [B('النص ليس له `id`.', 'A text has no `id`.'), B('‏`JSON.parse(text).id + 1`', '`JSON.parse(text).id + 1`')],
      `const text = '{"id": 7}';
const next = JSON.parse(text).id + 1;`),
    D(B('أصلح النص ليُقرأ. لا تغيّر القيم.', 'Repair the text so that it can be read. Do not change the values.'),
      `const text = "{ 'city': 'RYD', 'fee': 25, }";
const data = JSON.parse(text);`,
      { test: `expect(data.city, 'RYD', 'city')
expect(data.fee, 25, 'fee')` },
      [B('علامات مزدوجة للأسماء والنصوص، فضع النص كله بين مفردتين.', 'Double quotes for names and texts, so put the whole text in single ones.'), B('ولا فاصلة بعد 25.', 'And no comma after the 25.')],
      `const text = '{ "city": "RYD", "fee": 25 }';
const data = JSON.parse(text);`),
    D(B('اكتب في `out` نص JSON فيه `id` و`city` فقط.', 'Write into `out` a JSON text with only `id` and `city`.'),
      `const order = { id: 7, city: 'RYD', cost: 120, phone: '050' };
const out = JSON.stringify(order);`,
      { test: `expect(out, '{"id":7,"city":"RYD"}', 'out')` },
      [B('المكان الثاني في `stringify` يأخذ قائمة أسماء.', 'The second place in `stringify` takes a list of names.'), B('‏`JSON.stringify(order, [\'id\', \'city\'])`', '`JSON.stringify(order, [\'id\', \'city\'])`')],
      `const order = { id: 7, city: 'RYD', cost: 120, phone: '050' };
const out = JSON.stringify(order, ['id', 'city']);`),
    D(B('اطبع `id` كل سطر سليم، و`bad line` مع رقم السطر للمكسور. لا تتوقف عند أول خطأ.', 'Print the `id` of each correct line, and `bad line` with its number for a broken one. Do not stop at the first mistake.'),
      `const lines = ['{"id":1}', '{"id":', '{"id":3}'];
for (let i = 0; i < lines.length; i++) {
  console.log(JSON.parse(lines[i]).id);
}`,
      { out: `1
bad line 2
3` },
      [B('‏`try` و`catch` داخل الحلقة، لا حولها.', '`try` and `catch` in the loop, and not around it.'), B('في `catch`: `console.log(\'bad line\', i + 1);`', 'In the `catch`: `console.log(\'bad line\', i + 1);`')],
      `const lines = ['{"id":1}', '{"id":', '{"id":3}'];
for (let i = 0; i < lines.length; i++) {
  try {
    console.log(JSON.parse(lines[i]).id);
  } catch {
    console.log('bad line', i + 1);
  }
}`),
    D(B('ضع في `lost` أسماء الخانات التي لا تصل إلى النص.', 'Put into `lost` the names of the fields that do not get into the text.'),
      `const order = { id: 7, coupon: undefined, note: null, total: 0 };
const lost = [];`,
      { test: `expect(lost.join(), 'coupon', 'lost')` },
      [B('اذهب وعد، ثم اسأل عن كل مفتاح في السجل العائد.', 'Go there and back, and ask for each key in the record that came back.'), B('‏`if (!Object.hasOwn(back, key)) lost.push(key);`', '`if (!Object.hasOwn(back, key)) lost.push(key);`')],
      `const order = { id: 7, coupon: undefined, note: null, total: 0 };
const lost = [];
const back = JSON.parse(JSON.stringify(order));
for (const key of Object.keys(order)) {
  if (!Object.hasOwn(back, key)) lost.push(key);
}`)
  ],
  code: [
    C(B('افتح ملف JSON لا تعرفه', 'Open a JSON file that you do not know'), `// look.mjs    node look.mjs file.json      what is in it?
import { readFileSync } from "node:fs";

const file = process.argv[2];
let data;
try {
  data = JSON.parse(readFileSync(file, "utf8").replace("\\uFEFF", ""));
} catch (error) {
  console.error(\`\${file}: \${error.message}\`);
  process.exit(1);
}
const list = Array.isArray(data) ? data : [data];
console.log(Array.isArray(data) ? \`A list of \${data.length}\` : "One record");

const fields = {};
for (const record of list) {
  for (const [key, value] of Object.entries(record)) {
    const kind = value === null ? "null" : Array.isArray(value) ? "list" : typeof value;
    fields[key] ??= { times: 0, kinds: [], example: JSON.stringify(value).slice(0, 30) };
    fields[key].times += 1;
    if (!fields[key].kinds.includes(kind)) fields[key].kinds.push(kind);
  }
}
for (const [key, { times, kinds, example }] of Object.entries(fields)) {
  const note = times < list.length ? \`missing in \${list.length - times}\` : "";
  console.log(\`\${key.padEnd(10)} \${kinds.join(" or ").padEnd(16)} \${example.padEnd(20)} \${note}\`);
}`, { node: 1, args: ["orders.json"], files: { "orders.json": "[{\"id\": 1, \"total\": 92, \"tags\": [\"gift\"]}, {\"id\": 2, \"total\": \"185\"}, {\"id\": 3, \"total\": null, \"city\": \"RYD\"}]" } })
  ],
  words: [
    W('parse', 'قرأ نصاً وحوّله إلى بيانات', 'to read a text and turn it into data', 'Parse the answer before you use it.'),
    W('stringify', 'حوّل بيانات إلى نص', 'to turn data into a text', 'Stringify the record before you save it.'),
    W('malformed', 'مكتوب خطأ فلا يُقرأ', 'written wrongly, so it can not be read', 'The file is malformed near the end.'),
    W('double quotes', 'علامتا التنصيص المزدوجتان', 'the quotes that JSON needs', 'Names in JSON are in double quotes.'),
    W('trailing comma', 'فاصلة بعد آخر عنصر', 'a comma after the last element', 'A trailing comma breaks the file.'),
    W('swallow', 'أخفى الخطأ ولم يخبر به', 'to hide an error and tell nobody', 'An empty catch swallows the error.')
  ],
  read: [
    R('javascript.info: JSON methods', 'https://javascript.info/json', 'الطريقان، مع المكان الأوسط والأخير.', 'Both directions, with the middle and the last place.'),
    R('JSON.org', 'https://www.json.org/json-ar.html', 'القواعد كلها في صفحة واحدة بالعربية.', 'All the rules on a single page.')
  ],
  challenge: B('ابحث على جهازك عن ملف ينتهي بـ`.json`. في مجلد أي برنامج مثبّت ستجد واحداً. شغّل عليه `look.mjs` دون أن تغيّره. كم خانة عرفت معناها من اسمها؟ وهل وجدت خانة فيها نوعان من القيم؟',
        'Find a file on your computer that ends in `.json`. You will find one in the folder of almost any program. Run `look.mjs` on it, and do not change it. How many fields did you understand from their names? And did you find a field with two kinds of value?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst text = JSON.stringify({ a: undefined, b: null, c: 0 });\nconsole.log(text);\n```', 'What does this code print?\n\n```js\nconst text = JSON.stringify({ a: undefined, b: null, c: 0 });\nconsole.log(text);\n```'), ['{"b":null,"c":0}'], B('‏`undefined` تختفي خانتها، و`null` والصفر يصلان.', 'The field with `undefined` is gone, and `null` and zero arrive.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst text = JSON.stringify([1, NaN, 3]);\nconsole.log(text, typeof text);\n```', 'What does this code print?\n\n```js\nconst text = JSON.stringify([1, NaN, 3]);\nconsole.log(text, typeof text);\n```'), ['[1,null,3] string'], B('‏`NaN` لا توجد في JSON فصارت `null`، والناتج نص.', 'JSON has no `NaN`, so it became `null`, and the result is a text.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\ntry {\n  n = 1;\n  JSON.parse("{oops}");\n  n = 2;\n} catch {\n  n += 10;\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\ntry {\n  n = 1;\n  JSON.parse("{oops}");\n  n = 2;\n} catch {\n  n += 10;\n}\nconsole.log(n);\n```'), ['11'], B('الخطأ أوقف باقي `try`، فبقيت 1، ثم أضافت `catch` عشرة.', 'The error stopped the rest of the `try`, so it stayed 1, and then the `catch` added ten.'), {}),
    Q(B('أي نص يقرؤه `JSON.parse`؟', 'Which text can `JSON.parse` read?'), [
      '`{"a": [1, 2]}`',
      '`{a: [1, 2]}`',
      '`{\'a\': [1, 2]}`',
      '`{"a": [1, 2,]}`'
    ], B('الأسماء بعلامتين مزدوجتين، ولا فاصلة بعد الأخير.', 'Names are in double quotes, and there is no comma after the last one.')),
    Q(B('الرسالة: `Unexpected token \'<\'`. ما الذي وصلك غالباً؟', 'The message is `Unexpected token \'<\'`. What did you most likely get?'), [
      B('صفحة ويب بدل البيانات', 'a web page in place of data'),
      B('رقم أصغر من المتوقع', 'a number that is too small'),
      B('ملف فارغ تماماً', 'a file with nothing in it'),
      B('نص بعلامات مفردة', 'a text in single quotes')
    ], B('صفحات HTML تبدأ بـ`<`. الخادم رد بصفحة خطأ أو دخول.', 'HTML pages begin with `<`. The server answered with an error or a sign-in page.')),
    Q(B('لماذا لا تضع خمسين سطراً في `try` واحدة؟', 'Why do you not put fifty lines into one `try`?'), [
      B('خطأ آخر يُحسب على الملف', 'another mistake is blamed on the file'),
      B('‏`try` لا تقبل الحلقات', '`try` does not accept loops'),
      B('البرنامج يصير أبطأ كثيراً', 'the program gets much slower'),
      B('الأسماء فيها لا تُقرأ', 'names can not be read in it')
    ], B('‏`catch` تمسك كل خطأ فيها، حتى خطأ الإملاء في كودك.', 'The `catch` takes each error in it, even a spelling mistake in your code.')),
    Q(B('الملف موجود لكنه تالف. ماذا يفعل البرنامج؟', 'The file is there, but broken. What does the program do?'), [
      B('يخبر ويتوقف بلا كتابة', 'says so and stops, and writes nothing'),
      B('يبدأ بقائمة فارغة ويحفظ', 'starts with an empty list, and saves it'),
      B('يحذف الملف ويعيد إنشاءه', 'removes the file, and makes a new one'),
      B('يكمل ولا يقول شيئاً لأحد', 'goes on, and tells nobody about it')
    ], B('الكتابة فوقه تضيّع ما كان يمكن إصلاحه بحرف واحد.', 'To write over it loses what one character could have repaired.')),
    Q(B('لماذا تكتب في `.tmp` ثم تغيّر الاسم؟', 'Why do you write into a `.tmp` and then change the name?'), [
      B('لا يبقى نصف ملف أبداً', 'half a file is never left'),
      B('الملف يصير أصغر', 'the file gets smaller'),
      B('الكتابة تصير أسرع', 'writing gets faster'),
      B('الاسم يحفظ التاريخ', 'the name keeps the date')
    ], B('تغيير الاسم يحدث دفعة واحدة: القديم كاملاً أو الجديد كاملاً.', 'A change of name happens at once: all of the old file, or all of the new one.')),
    O(B('أداة تضيف طلباً إلى ملف JSON. رتّب:', 'A tool that adds an order to a JSON file. Put it in order.'), [
      B('اقرأ نص الملف', 'read the text of the file'),
      B('حوّله داخل `try`', 'parse it in a `try`'),
      B('أضف الطلب إلى القائمة', 'add the order to the list'),
      B('اكتب النص في ملف `.tmp`', 'write the text into a `.tmp` file'),
      B('غيّر اسمه إلى الاسم الحقيقي', 'change its name to the real one')
    ], B('الملف الحقيقي لا يُلمس حتى يكتمل الجديد.', 'The real file is not touched until the new one is complete.'))
  ]
};
