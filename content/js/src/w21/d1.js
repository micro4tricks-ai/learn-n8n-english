// JavaScript week 21, day 1 — the Code node from the inside: what comes in, what has to go out, the two modes, the closed room the code runs in, and the mistakes that make no sound.
// All answers of n8n in this day were measured 2027-01-02 in n8n 2.42.5 on Windows 11 with Node 24: the shapes, the messages, the names that are missing, and the times for 20,000 items.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('عقدة Code من الداخل', 'The Code node from the inside'),
  goal: B('تعرف ما يدخل إلى العقدة وما يجب أن يخرج منها، وتختار الوضع الصحيح، وتعرف ما ليس في الغرفة، وتتجنب الأخطاء التي لا تظهر، وتكتب رسالة خطأ يستفيد منها غيرك.',
        'You know what comes into the node and what has to go out of it, choose the right mode, know what is not in the room, avoid the mistakes that do not show, and write an error message that helps somebody else.'),
  learn: [
    L(B('ضيف في برنامج غيرك', 'A guest in another program'),
      B('كل ما كتبته حتى الآن كان برنامجك: أنت تقرأ، وأنت تكتب. في n8n الأمر معكوس. **البرنامج له، وكودك ضيف** تناديه عقدة اسمها Code مرة، تعطيه بيانات، وتنتظر منه بيانات. فالمهم هو **العقد بينكما**.\n\n**ما يدخل:** قائمة من الـitems. كل item سجل فيه `json` (بياناتك)، وقد يكون فيه `binary` (ملف):\n\n```js\n[ { json: { order: "MK-1042", total: 92 } }, { json: { order: "MK-1043", total: 30 } } ]\n```\n\nتأخذها بـ`$input.all()`. **وما يخرج:** قائمة بالشكل نفسه. هكذا أجاب n8n حين جرّبنا كل شكل:\n\n| ما تعيده | ماذا يحدث |\n|---|---|\n| `[{ json: { a: 1 } }]` | سليم |\n| `[{ a: 1 }]` أو `{ a: 1 }` | سليم: n8n يضع `json` بنفسه |\n| `[]` أو `null` | لا items، وما بعدها لا يعمل |\n| `"text"` أو `[1]` أو لا شيء | ‏`Code doesn\'t return items properly` |\n| `[{ json: [1, 2] }]` | ‏`A \'json\' property isn\'t an object [item 0]` |\n| `[{ json: {}, extra: 5 }]` | ‏`Invalid output format [item 0]` |\n\n**اكتب الشكل الكامل دائماً**، ولو قبل n8n المختصر. من يقرأ بعدك يرى فوراً أين البيانات، وتستطيع غداً أن تضيف `binary` أو `pairedItem` بجانبها.\n\n**لتجرّب بيدك:** شغّل n8n (ثبّته كما في الأسبوع الأول من رحلة n8n)، وضع Manual Trigger وبعده Code. والأمثلة هنا تعمل في الصفحة نفسها، ففيها **بديل صغير** عن n8n.',
        'Everything that you wrote until now was your program: you read, and you wrote. In n8n it is the other way round. **The program is theirs, and your code is a guest.** A node with the name Code calls it, gives it data, and waits for data back. So what matters is **the contract between you two**.\n\n**What comes in:** a list of items. Each item is a record with a `json` in it (your data), and maybe a `binary` (a file):\n\n```js\n[ { json: { order: "MK-1042", total: 92 } }, { json: { order: "MK-1043", total: 30 } } ]\n```\n\nYou get it with `$input.all()`. **And what goes out:** a list of the same form. This is what n8n answered when we tried each form:\n\n| What you return | What happens |\n|---|---|\n| `[{ json: { a: 1 } }]` | good |\n| `[{ a: 1 }]` or `{ a: 1 }` | good: n8n puts the `json` there itself |\n| `[]` or `null` | no items, and what comes after does not run |\n| `"text"`, `[1]` or nothing | `Code doesn\'t return items properly` |\n| `[{ json: [1, 2] }]` | `A \'json\' property isn\'t an object [item 0]` |\n| `[{ json: {}, extra: 5 }]` | `Invalid output format [item 0]` |\n\n**Always write the full form**, even if n8n takes the short one. Whoever reads it after you sees at once where the data is, and tomorrow you can put a `binary` or a `pairedItem` next to it.\n\n**To try it by hand:** start n8n (install it as in week one of the n8n journey), and put a Manual Trigger and then a Code node. The examples here run in this page, for there is **a small stand-in** for n8n in them.'),
      `const items = [{ json: { order: "MK-1042", total: 92 } }, { json: { order: "MK-1043", total: 30 } }];
const $input = { all: () => items, first: () => items[0] };

function received(result) {                                              // a stand-in for the look that n8n takes at your answer
  const list = result === null ? [] : Array.isArray(result) ? result : [result], isRecord = one => typeof one === "object" && one !== null && !Array.isArray(one);
  if (!list.every(isRecord)) throw new Error("Code doesn't return items properly");
  if (!list.some(one => "json" in one)) return list.map(json => ({ json }));
  list.forEach((one, i) => {
    if (!isRecord(one.json)) throw new Error(\`A 'json' property isn't an object [item \${i}]\`);
    if (Object.keys(one).some(key => !["json", "binary", "pairedItem", "error"].includes(key))) throw new Error(\`Invalid output format [item \${i}]\`);
  });
  return list;
}
const bodies = {
  "the full form": () => $input.all().map(item => ({ json: { ...item.json, paid: false } })),
  "without json": () => [{ a: 1 }], "nothing to say": () => [], "a number": () => [1], "a forgotten return": () => { $input.all(); },
  "a list in json": () => [{ json: [1, 2] }], "one word too many": () => [{ json: {}, extra: 5 }],
};
for (const [name, body] of Object.entries(bodies)) {
  try { console.log(name.padEnd(19), JSON.stringify(received(body()))); } catch (error) { console.log(name.padEnd(19), "✗", error.message); }
}`,
      B('أعاد الكود `[]` لأن الفلتر لم يجد شيئاً. فلم تعمل عقدة «أرسل التقرير»، وظن الجميع أن الليلة كانت بلا مبيعات.', 'The code returned `[]`, since the filter found nothing. So the node “Send the report” did not run, and everybody believed that there were no sales that night.'), { run: 'js' }),
    L(B('وضعان، وثمن كل واحد', 'Two modes, and the price of each'),
      B('في العقدة خيار اسمه **Mode**:\n\n| | Run Once for All Items | Run Once for Each Item |\n|---|---|---|\n| كم مرة يعمل كودك | مرة واحدة | مرة لكل item |\n| تأخذ البيانات من | `$input.all()` | `$json` أو `$input.item` |\n| تعيد | قائمة | item واحداً، لا قائمة |\n| يرى بقية الـitems | نعم: ترتيب، ومجموع، وتكرار | لا |\n| ‏`$input.all()` و`$input.first()` | نعم | ‏`Can\'t use .all() here` |\n| 20,000 صف على جهازنا | ‏**0.7 ثانية** | ‏**16.6 ثانية** |\n\nالأرقام قسناها بعمل واحد: إضافة الضريبة إلى كل صف. السبب بسيط: في الوضع الثاني يجهّز n8n أدواته ويقرأ كودك من جديد لكل صف.\n\n**فما الاختيار؟** ابدأ بـ**All Items**. فيه كل ما تعلمته عن القوائم، وهو الأسرع. واختر Each Item لعمل صغير مستقل على كل صف، حين تريد أن **يفشل الصف وحده** ويكمل الباقي (درس اليوم الخامس).\n\n**وفي الوضع الثاني فخ صامت:** إن لم تُعد شيئاً، لا يظهر خطأ. **الصف يختفي.** جرّبنا كوداً نسي `return`: دخلت ثلاثة، وخرج صفر، والعقدة خضراء.\n\nقد يكون هذا ما تريده: `return null` تعني «احذف هذا الصف». فاكتبها صراحة، كي يعرف القارئ أنك لم تنسَ.',
        'In the node there is an option with the name **Mode**:\n\n| | Run Once for All Items | Run Once for Each Item |\n|---|---|---|\n| How often your code runs | once | once for each item |\n| You get the data from | `$input.all()` | `$json` or `$input.item` |\n| You return | a list | one item, and not a list |\n| It sees the other items | yes: sorting, totals, duplicates | no |\n| `$input.all()` and `$input.first()` | yes | `Can\'t use .all() here` |\n| 20,000 rows on our computer | **0.7 seconds** | **16.6 seconds** |\n\nWe measured these with the same work: adding the VAT to each row. The reason is simple: in the second mode n8n gets its tools ready and reads your code again for each row.\n\n**So which one?** Begin with **All Items**. Everything that you learned about lists works in it, and it is the faster one. Take Each Item for a small piece of work on each row by itself, when you want **a row to fail alone** while the rest goes on (the lesson of day five).\n\n**And there is a silent trap in the second mode:** if you return nothing, no error shows up. **The row is gone.** We tried code with a forgotten `return`: three went in, none came out, and the node was green.\n\nThat may be what you want: `return null` means “leave this row out”. So write it openly, and the reader knows that you did not forget.'),
      `const items = [92, 30, 0, 110].map((total, n) => ({ json: { order: \`MK-\${1042 + n}\`, total } }));
const vat = total => Math.round(total * 15 / 115 * 100) / 100;

// Run Once for All Items: one call, and the code sees them all
const allMode = body => body({ all: () => items });
// Run Once for Each Item: one call for each, and what is empty is left out without a word
const eachMode = body => items.map(item => body(item.json)).filter(Boolean);

console.log(allMode($input => $input.all().map(item => ({ json: { ...item.json, vat: vat(item.json.total) } }))).map(one => one.json.vat));
console.log(allMode($input => [{ json: { orders: $input.all().length, total: $input.all().reduce((sum, item) => sum + item.json.total, 0) } }]));

console.log(eachMode($json => ({ json: { ...$json, vat: vat($json.total) } })).length, "rows come out");
console.log(eachMode($json => $json.total === 0 ? null : { json: $json }).length, "rows: the one without a total is left out on purpose");
console.log(eachMode($json => { ({ json: { ...$json, vat: vat($json.total) } }); }).length, "rows: somebody forgot the return, and nobody hears about it");`,
      B('في شرط نادر لم يكن هناك `return`. اختفى طلب من كل مئتين، ولم يظهر خطأ واحد طوال شهر.', 'In one rare case there was no `return`. One order in two hundred vanished, and not a single error showed up for a month.'), { run: 'js' }),
    L(B('غرفة ليس فيها كل شيء', 'A room without everything in it'),
      B('كودك لا يعمل في Node مباشرة، بل في **غرفة مغلقة** (sandbox) داخله. لماذا؟ لأن من يكتب في العقدة قد لا يملك الخادم، ولا يجوز أن يقرأ ملفاته وأسراره. فتختفي أسماء تعودت عليها. هذا ما وجدناه:\n\n| ليس هناك | استعمل بدله |\n|---|---|\n| `fetch` | عقدة HTTP Request، أو `this.helpers.httpRequest` |\n| `URL` و`URLSearchParams` | `encodeURIComponent` لكل قيمة |\n| `structuredClone` | `{ ...item.json }`، وللعميق `JSON.parse(JSON.stringify(x))` |\n| `crypto` | عقدة Crypto |\n| `process.env` | القيم من عقدة قبلها، والأسرار من Credentials |\n| `require("fs")` | عقدة Read/Write Files. الرسالة: `is disallowed` |\n| `import` | لا شيء. الرسالة: `Cannot use import statement outside a module` |\n| `AbortController` | خيار `timeout` في الطلب |\n\n**وما هو هناك:** كل لغة جافاسكريبت نفسها (`Map.groupBy` و`RegExp.escape` و`Intl`)، و`Buffer`، و`setTimeout`، و`await` مباشرة. وفوقها أدوات n8n: ‏`$input` و`$json` و`$(\'اسم عقدة\')` و`$now` و`DateTime`.\n\n**كيف تعرف بنفسك؟** ‏`typeof` لا ترمي خطأ مع اسم غير موجود:\n\n```js\nreturn [{ json: { fetch: typeof fetch, url: typeof URL } }];\n```\n\nشغّلها في نسختك أنت. القائمة تتغيّر مع كل إصدار، ومن يدير الخادم يستطيع أن يفتح مكتبات معيّنة.\n\n**والنتيجة العملية:** كود جرّبته في Node قد لا يعمل هنا. غداً نبني غرفة مثلها على جهازك.',
        'Your code does not run in Node directly, but in **a closed room** (a sandbox) inside it. Why? The one who writes in the node may not own the server, and must not read its files and secrets. So names that you are used to are gone. This is what we found:\n\n| Not there | Use this |\n|---|---|\n| `fetch` | the HTTP Request node, or `this.helpers.httpRequest` |\n| `URL` and `URLSearchParams` | `encodeURIComponent` for each value |\n| `structuredClone` | `{ ...item.json }`, and for deep ones `JSON.parse(JSON.stringify(x))` |\n| `crypto` | the Crypto node |\n| `process.env` | values from a node before it, and secrets from Credentials |\n| `require("fs")` | the Read/Write Files node. The message: `is disallowed` |\n| `import` | nothing. The message: `Cannot use import statement outside a module` |\n| `AbortController` | the option `timeout` of the request |\n\n**And what is there:** the whole language JavaScript itself (`Map.groupBy`, `RegExp.escape`, `Intl`), `Buffer`, `setTimeout`, and `await` without more. On top of it come the tools of n8n: `$input`, `$json`, `$(\'name of a node\')`, `$now` and `DateTime`.\n\n**How do you find out yourself?** `typeof` throws no error with a name that is not there:\n\n```js\nreturn [{ json: { fetch: typeof fetch, url: typeof URL } }];\n```\n\nRun that in your own n8n. The list changes with each version, and whoever runs the server can open certain libraries.\n\n**And what it means at work:** code that you tried in Node may not run here. Tomorrow we build a room like it on your computer.'),
      `import vm from "node:vm";

// a new room has the language in it, and nothing of Node
const look = (names, room) => Object.fromEntries(names.map(name => [name, vm.runInContext(\`typeof \${name}\`, room)]));
const empty = vm.createContext({});
console.log("the language:", look(["Array", "Map", "JSON", "RegExp"], empty));
console.log("not there:   ", look(["fetch", "URL", "structuredClone", "process", "setTimeout"], empty));

// whoever makes the room decides what to put on the table
const room = vm.createContext({ setTimeout, Buffer, $input: { all: () => [{ json: { city: "Al Khobar", note: "50% & more" } }] } });
const body = \`
  const query = values => Object.entries(values).map(([key, value]) => encodeURIComponent(key) + "=" + encodeURIComponent(value)).join("&");
  return $input.all().map(item => ({ json: { url: "https://api.example/search?" + query(item.json) } }));\`;
const result = await vm.runInContext(\`(async () => {\${body}\\n})()\`, room);
console.log(result[0].json.url);

try { await vm.runInContext("(async () => fetch('https://api.example'))()", room); } catch (error) { console.log(error.name, "-", error.message); }`,
      B('لصق كوداً من مقال فيه `URLSearchParams`. عمل في المتصفح، وعمل في Node، وفشل في n8n وحده.', 'Somebody pasted code from an article with `URLSearchParams` in it. It ran in the browser, it ran in Node, and it failed in n8n only.'), { node: 1 }),
    L(B('أخطاء بلا صوت', 'Mistakes without a sound'),
      B('الخطأ الذي يظهر باللون الأحمر أسهل الأنواع. هذه خرجت كلها من عقدة **خضراء** في تجربتنا:\n\n| الكود | ما خرج |\n|---|---|\n| `all.map(async item => …)` بلا `Promise.all` | ‏`{}` فارغ لكل صف |\n| سجل واحد يتغيّر ويوضع في القائمة ثلاث مرات | ثلاثة صفوف متساوية: الأخير |\n| `{ price: NaN }` | `{ price: null }` |\n| `{ seen: new Set([1]) }` أو `Map` | `{ seen: {} }` |\n| `{ day: new Date() }` | نص، لا تاريخ |\n| `{ json: {…} }` فوق item فيه ملف | الملف اختفى |\n\n**السبب في أربعة منها واحد:** ما تعيده **يسافر كنص JSON** إلى العقدة التالية. فما لا يعرفه JSON يضيع: `NaN` و`Set` و`Map` والوعود.\n\n**أربع عادات:**\n\n1. ‏`await Promise.all(items.map(async …))` حين يكون في الداخل `await`.\n2. سجل جديد لكل صف: ‏`{ json: { ...item.json, vat } }`. لا تغيّر القديم.\n3. افحص العدد قبل أن يخرج: ‏`if (Number.isNaN(price)) throw …`.\n4. والملف يبقى حين تنسخ الـitem كله: ‏`{ ...item, json: {…} }`.\n\n**ولماذا لا تغيّر القديم؟** ‏`item.json.total = 5` تعمل. لكن من يقرأ كودك يظن أن `$input` ما زال كما جاء، وأنت بعد عشرة أسطر تقرأ منه القيمة «الأصلية».',
        'A mistake that shows up in red is the easiest kind. All of these came out of a **green** node when we tried them:\n\n| The code | What came out |\n|---|---|\n| `all.map(async item => …)` without a `Promise.all` | an empty `{}` for each row |\n| one record that changes, and is put into the list three times | three rows that are the same: the last one |\n| `{ price: NaN }` | `{ price: null }` |\n| `{ seen: new Set([1]) }`, or a `Map` | `{ seen: {} }` |\n| `{ day: new Date() }` | a text, and not a date |\n| `{ json: {…} }` in place of an item with a file | the file is gone |\n\n**Four of them have the same reason:** what you return **travels as JSON text** to the next node. So what JSON does not know gets lost: `NaN`, `Set`, `Map` and promises.\n\n**Four habits:**\n\n1. `await Promise.all(items.map(async …))`, when there is an `await` inside.\n2. A new record for each row: `{ json: { ...item.json, vat } }`. Do not change the old one.\n3. Check a number before it leaves: `if (Number.isNaN(price)) throw …`.\n4. A file stays when you copy the whole item: `{ ...item, json: {…} }`.\n\n**And why not change the old one?** `item.json.total = 5` does work. But whoever reads your code believes that `$input` is still as it came, and ten lines later you read the “original” value from it.'),
      `const travel = result => JSON.parse(JSON.stringify(result));              // what happens between two nodes
const items = ["12.50", "4,50", "150"].map(price => ({ json: { price }, binary: { photo: "cup.png" } }));

console.log("async:   ", travel(items.map(async item => ({ json: item.json }))));

const one = { json: {} };
console.log("one:     ", travel(items.map(item => { one.json.price = item.json.price; return one; })).map(item => item.json.price));
console.log("new ones:", travel(items.map(item => ({ json: { price: item.json.price } }))).map(item => item.json.price));

console.log("numbers: ", travel(items.map(item => ({ json: { price: Number(item.json.price) } }))).map(item => item.json.price));
console.log("others:  ", travel({ seen: new Set([1, 2]), day: new Date(0), nothing: undefined }));

console.log("the file:", Object.keys(travel(items.map(item => ({ json: item.json })))[0]), Object.keys(travel(items.map(item => ({ ...item, json: item.json })))[0]));

Promise.all(items.map(async item => ({ json: { price: item.json.price } }))).then(result => console.log("waited:  ", travel(result).length, "full rows"));`,
      B('سعر مكتوب `4,50` صار `NaN`، ثم `null`. والفاتورة أضافته على أنه صفر.', 'A price written as `4,50` became `NaN`, and then `null`. And the invoice added it as a zero.'), { run: 'js' }),
    L(B('عقدة تقول ما بها', 'A node that says what is wrong with it'),
      B('الساعة الثالثة صباحاً فشل الـworkflow. في السجل: ‏`Cannot read properties of undefined (reading \'toFixed\') [line 4]`. أي طلب؟ أي خانة؟ الآن يبدأ البحث.\n\n‏n8n يضيف `[line 4]`، وهو سطر **كودك** أنت. وهذا كل ما يعرفه. الباقي عليك:\n\n```js\nthrow new Error(`item 2 (MK-1044): price is "4,50", and not a number`);\n```\n\n**شكل عقدة جيدة، من أعلى إلى أسفل:**\n\n1. **الأسماء والحدود** في الأعلى: النسبة، والخانات المطلوبة.\n2. **فحص ما دخل.** خانة غائبة؟ قل أيها، وفي أي صف، وما رقم الطلب.\n3. **العمل**، في دوال صغيرة.\n4. **`return` واحدة** في الآخر.\n\n**كل الأخطاء دفعة واحدة:** اجمعها في قائمة، ثم ارمِ مرة واحدة. من يُصلح الملف يريد الصفوف الثلاثة، لا الأول ثم الثاني ثم الثالث.\n\n**وعدّ:** كم دخل وكم خرج؟ إن لم يتساويا ولم يكن هذا قصدك، فقد ضاع شيء. سطر واحد يكفي.\n\n**ومن يعرف بالخطأ؟** ‏`console.log` تظهر لك وأنت تجرّب في المحرر. أما في الليل فلا يقرأها أحد. الرسالة التي تصل هي رسالة `throw`. فاكتبها لمن سيوقظه الهاتف: ماذا، وأين، وبأي قيمة. وبلا بيانات لا يحتاجها، مثل هاتف الزبون.',
        'At three in the morning the workflow failed. The log says: `Cannot read properties of undefined (reading \'toFixed\') [line 4]`. Which order? Which field? Now the search begins.\n\nn8n adds the `[line 4]`, and it is the line in **your** code. That is all it knows. The rest is up to you:\n\n```js\nthrow new Error(`item 2 (MK-1044): price is "4,50", and not a number`);\n```\n\n**The form of a good node, from top to bottom:**\n\n1. **Names and limits** at the top: the rate, and the fields that are needed.\n2. **A check of what came in.** Is a field missing? Say which one, in which row, and what the order number is.\n3. **The work**, in small functions.\n4. **One `return`** at the end.\n\n**All mistakes at once:** collect them in a list, and then throw one time. Whoever repairs the file wants all three rows, and not the first, then the second, then the third.\n\n**And count:** how many came in, and how many went out? If they are not the same and you did not mean that, something got lost. One line is enough.\n\n**And who hears about a mistake?** A `console.log` shows up for you while you try things in the editor. At night nobody reads it. The message that arrives is the one of the `throw`. So write it for the person whom the phone will wake up: what, where, and with which value. And without data that they do not need, such as the phone of a customer.'),
      `const items = [{ order: "MK-1042", price: "12.50", pieces: 2 }, { order: "MK-1043", pieces: 1 }, { order: "MK-1044", price: "4,50", pieces: 3 }].map(json => ({ json }));
const run = (body, list) => { try { return JSON.stringify(body({ all: () => list })); } catch (error) { return \`✗ \${error.message}\`; } };

const quick = $input => $input.all().map(item => ({ json: { total: item.json.price.length && Number(item.json.price) * item.json.pieces } }));

function careful($input) {
  const NEEDED = ["order", "price", "pieces"];

  const all = $input.all(), faults = [];
  all.forEach(({ json }, i) => {
    const where = \`item \${i} (\${json.order ?? "no order number"})\`;
    for (const field of NEEDED) if (json[field] === undefined) faults.push(\`\${where}: there is no \${field}\`);
    if (json.price !== undefined && !/^\\d+(\\.\\d{1,2})?$/.test(json.price)) faults.push(\`\${where}: price is "\${json.price}", and not a number\`);
  });
  if (faults.length > 0) throw new Error(faults.join("; "));

  const total = json => Math.round(Number(json.price) * 100) * json.pieces / 100;
  const result = all.map(item => ({ json: { ...item.json, total: total(item.json) } }));

  if (result.length !== all.length) throw new Error(\`\${all.length} came in, and \${result.length} go out\`);
  return result;
}
console.log(run(quick, items));
console.log(run(careful, items));
console.log(run(careful, items.slice(0, 1)));`,
      B('كتب في الكود `catch { return []; }` كي «لا يتوقف شيء». فلم يتوقف شيء، ولم يعمل شيء، أسبوعين.', 'Somebody wrote `catch { return []; }` in the code, so that “nothing stops”. Nothing stopped, and nothing worked, for two weeks.'), { run: 'js' })
  ],
  practice: [
    P('في n8n: ‏Manual Trigger ثم Code. أعد كل شكل من جدول الدرس الأول، واحداً بعد آخر.', 'In n8n: a Manual Trigger and then a Code node. Return each form from the table of lesson one, one after another.', 'هل الرسائل نفسها في نسختك؟ أين يظهر رقم الـitem؟', 'Are the messages the same in your version? Where does the number of the item show up?'),
    P('شغّل في Code السطر الذي فيه `typeof` لعشرة أسماء تستعملها عادةً.', 'In a Code node, run the line with `typeof` for ten names that you use often.', 'اكتب قائمتك: موجود، وغير موجود، وما البديل.', 'Write your own list: there, not there, and what to use in its place.'),
    P('أعد 20,000 صف من عقدة، واقسم أسعارها في عقدة بعدها بالوضعين.', 'Return 20,000 rows from one node, and work on their prices in a node after it, with both modes.', 'انظر إلى الزمن في سجل التنفيذ. كم ضعفاً عندك؟', 'Look at the time in the list of executions. How many times longer is it for you?'),
    P('اختر Each Item، واحذف كلمة `return` من الكود.', 'Choose Each Item, and take the word `return` out of the code.', 'العقدة خضراء، ولا شيء يخرج. تذكّر هذا الشكل.', 'The node is green, and nothing comes out. Remember what that looks like.'),
    P('اكتب في السطر الخامس من الكود `null.name`، وشغّله.', 'Write `null.name` in the fifth line of the code, and run it.', 'هل قال `[line 5]`؟ الأسطر الفارغة والتعليقات تُعد أيضاً.', 'Did it say `[line 5]`? Empty lines and comments count too.'),
    P('افتح عقدة Code قديمة عندك، أو من قالب جاهز، وابحث فيها عن الأخطاء الصامتة الستة.', 'Open an old Code node of yours, or one from a template, and look for the six silent mistakes in it.', 'ابدأ بـ`catch` الفارغة وبـ`map(async`.', 'Begin with an empty `catch`, and with `map(async`.')
  ],
  drills: [
    D(B('اكتب `toItems(rows)`: قائمة سجلات تصير items بالشكل الكامل. سجل **جديد** لكل صف، فتغيير الناتج لا يغيّر `rows`. وإن كان أحد الصفوف ليس سجلاً (`null` أو عدد أو قائمة)، فارمِ خطأ فيه رقمه.', 'Write `toItems(rows)`: a list of records becomes items in the full form. Make a **new** record for each row, so that a change in the result does not change `rows`. If a row is no record (`null`, a number or a list), throw an error with its number in it.'),
      `function toItems(rows) {
  return rows.map(row => ({ json: row }));
}`,
      { test: `const rows = [{ order: "MK-1042" }, { order: "MK-1043" }], items = toItems(rows);
expect(items, [{ json: { order: "MK-1042" } }, { json: { order: "MK-1043" } }], "two rows");
items[0].json.order = "changed"; expect(rows[0].order, "MK-1042", "the old rows stay as they are");
expect(toItems([]), [], "no rows");
for (const bad of [null, 5, [1], "text"]) { let message = "no error"; try { toItems([{}, {}, bad]); } catch (error) { message = error.message; } assert(message.includes("2"), \`\${JSON.stringify(bad)} in place 2: the message was “\${message}”\`); }` },
      [B('‏`{ ...row }` سجل جديد.', '`{ ...row }` is a new record.'), B('السجل: ‏`typeof row === "object"`، وليس `null`، وليس `Array.isArray(row)`.', 'A record: `typeof row === "object"`, not `null`, and not `Array.isArray(row)`.')],
      `function toItems(rows) {
  return rows.map((row, i) => {
    if (typeof row !== "object" || row === null || Array.isArray(row)) throw new Error(\`row \${i} is not a record: \${JSON.stringify(row)}\`);
    return { json: { ...row } };
  });
}`),
    D(B('لا توجد `URLSearchParams` في الغرفة. اكتب `query(values)`: سجل يصير `a=1&b=x%20y`. اترك ما قيمته `undefined` أو `null`. والصفر و`false` يبقيان.', 'There is no `URLSearchParams` in the room. Write `query(values)`: a record becomes `a=1&b=x%20y`. Leave out what is `undefined` or `null`. A zero and a `false` stay.'),
      `function query(values) {
  return Object.entries(values).map(([key, value]) => key + "=" + value).join("&");
}`,
      { test: `expect(query({ a: 1, b: "x y" }), "a=1&b=x%20y", "a space");
expect(query({ q: "50% & more" }), "q=50%25%20%26%20more", "signs with a meaning of their own");
expect(query({ "item name": "قهوة" }), "item%20name=%D9%82%D9%87%D9%88%D8%A9", "a key with a space, and Arabic");
expect(query({ page: 0, all: false, from: undefined, to: null }), "page=0&all=false", "empty ones are left out");
expect(query({}), "", "nothing");` },
      [B('‏`encodeURIComponent` للاسم وللقيمة.', 'Use `encodeURIComponent` for the name and for the value.'), B('‏`value !== undefined && value !== null`. لا تكتب `filter(value => value)`.', '`value !== undefined && value !== null`. Do not write `filter(value => value)`.')],
      `function query(values) {
  return Object.entries(values)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => \`\${encodeURIComponent(key)}=\${encodeURIComponent(value)}\`)
    .join("&");
}`),
    D(B('كود العقدة يعيد صفوفاً فارغة. أصلح `body($input, getPrice)`: لكل item سجل جديد فيه `price` من `getPrice(name)` (وهي تعيد وعداً)، وكل ما كان في الـitem يبقى، والملف أيضاً.', 'The code of the node returns empty rows. Repair `body($input, getPrice)`: each item gets a new record with a `price` from `getPrice(name)` (it returns a promise), and all that was in the item stays, the file too.'),
      `async function body($input, getPrice) {
  return $input.all().map(async item => {
    item.json.price = await getPrice(item.json.name);
    return { json: item.json };
  });
}`,
      { test: `const items = [{ json: { name: "Mug", left: 3 }, binary: { photo: { id: "p1" } } }, { json: { name: "Filter", left: 0 } }], before = JSON.stringify(items);
const got = JSON.parse(JSON.stringify(await body({ all: () => items }, async name => ({ Mug: 45, Filter: 12.5 })[name])));
expect(got, [{ json: { name: "Mug", left: 3, price: 45 }, binary: { photo: { id: "p1" } } }, { json: { name: "Filter", left: 0, price: 12.5 } }], "full rows, with the file");
expect(JSON.stringify(items), before, "the items that came in are not changed");
let message = "no error"; try { await body({ all: () => items }, async () => { throw new Error("no answer"); }); } catch (error) { message = error.message; } expect(message, "no answer", "an error comes out");` },
      [B('الوعود لا تسافر. انتظرها كلها: ‏`await Promise.all(…)`.', 'Promises do not travel. Wait for all of them: `await Promise.all(…)`.'), B('‏`{ ...item, json: { ...item.json, price } }` تبقي الملف ولا تغيّر القديم.', '`{ ...item, json: { ...item.json, price } }` keeps the file, and does not change the old one.')],
      `async function body($input, getPrice) {
  return Promise.all($input.all().map(async item => {
    const price = await getPrice(item.json.name);
    return { ...item, json: { ...item.json, price } };
  }));
}`),
    D(B('اكتب `faults(items, fields)`: قائمة بكل خانة غائبة، بالشكل `item 1: no price`. الغائبة هي `undefined` أو `null` أو نص من مسافات فقط. والصفر ليس غائباً. الترتيب: الصفوف أولاً، ثم الخانات كما في `fields`.', 'Write `faults(items, fields)`: a list with each missing field, in the form `item 1: no price`. Missing means `undefined`, `null` or a text of spaces only. A zero is not missing. The order is: first the rows, and then the fields as in `fields`.'),
      `function faults(items, fields) {
  return items.filter(item => !item.json[fields[0]]).map((item, i) => \`item \${i}: no \${fields[0]}\`);
}`,
      { test: `const items = [{ json: { order: "MK-1", price: 0 } }, { json: { order: " " } }, { json: { order: "MK-3", price: null } }];
expect(faults(items, ["order", "price"]), ["item 1: no order", "item 1: no price", "item 2: no price"], "three are missing");
expect(faults(items, ["price", "order"]), ["item 1: no price", "item 1: no order", "item 2: no price"], "the order of the fields");
expect(faults([{ json: { a: false } }], ["a"]), [], "false is a value");
expect(faults([], ["a"]), [], "no items");` },
      [B('‏`items.flatMap((item, i) => fields.filter(…).map(…))`.', '`items.flatMap((item, i) => fields.filter(…).map(…))`.'), B('‏`String(value ?? "").trim() === ""` تجمع الحالات الثلاث.', '`String(value ?? "").trim() === ""` takes care of all three cases.')],
      `function faults(items, fields) {
  const missing = value => String(value ?? "").trim() === "";
  return items.flatMap((item, i) => fields.filter(field => missing(item.json[field])).map(field => \`item \${i}: no \${field}\`));
}`),
    D(B('اكتب `lost(value)`: أسماء الخانات التي **تتغيّر** حين يسافر السجل كنص JSON: `NaN` و`Set` و`Map` و`Date` و`undefined` والوعود وغيرها. السجل مسطح، والقيم السليمة قد تكون قوائم أو سجلات بسيطة.', 'Write `lost(value)`: the names of the fields that **change** when the record travels as JSON text: `NaN`, `Set`, `Map`, `Date`, `undefined`, promises and others. The record is flat, and sound values may be lists or simple records.'),
      `function lost(value) {
  const after = JSON.parse(JSON.stringify(value));
  return Object.keys(value).filter(key => value[key] !== after[key]);
}`,
      { test: `expect(lost({ name: "Mug", price: 45, left: 0, tags: ["new"], size: { ml: 300 }, none: null, ok: false }), [], "all of these arrive as they are");
expect(lost({ price: NaN, day: new Date(0), seen: new Set([1]), map: new Map(), none: undefined, wait: Promise.resolve(1), f() {} }), ["price", "day", "seen", "map", "none", "wait", "f"], "none of these does");
expect(lost({ a: Infinity, b: [1, NaN], c: { d: new Date(0) } }), ["a", "b", "c"], "a fault inside a list or a record");` },
      [B('قارن النوع أولاً: ما الذي يعرفه JSON؟ نص، وعدد سليم، و`true` و`false`، و`null`، وقائمة، وسجل بسيط.', 'Compare the kind first: what does JSON know? A text, a sound number, `true` and `false`, `null`, a list and a simple record.'), B('دالة تنادي نفسها للقوائم والسجلات. والسجل البسيط: ‏`Object.prototype.toString.call(x) === "[object Object]"`.', 'A function that calls itself for lists and records. A simple record: `Object.prototype.toString.call(x) === "[object Object]"`.')],
      `function lost(value) {
  const travels = x => {
    if (x === null || typeof x === "string" || typeof x === "boolean") return true;
    if (typeof x === "number") return Number.isFinite(x);
    if (Array.isArray(x)) return x.every(travels);
    return Object.prototype.toString.call(x) === "[object Object]" && Object.values(x).every(travels);
  };
  return Object.keys(value).filter(key => !travels(value[key]));
}`)
  ],
  code: [
    C(B('هيكل لكل عقدة Code جديدة', 'A frame for each new Code node'), `// Code node, mode: Run Once for All Items
// In:  orders from “Get orders”: { order, price, pieces }
// Out: the same items, and a total in SAR. One bad row stops them all, and the message names it.

const NEEDED = ["order", "price", "pieces"];
const VAT = 0.15;

// ---- the work: small functions that know nothing about n8n ----
const halalas = text => Math.round(Number(text) * 100);
const addTotal = row => ({ ...row, total: halalas(row.price) * row.pieces / 100, vatRate: VAT });

function faultsOf(row, i) {
  const where = \`item \${i} (\${row.order ?? "no order number"})\`;
  const missing = NEEDED.filter(field => String(row[field] ?? "").trim() === "").map(field => \`\${where}: no \${field}\`);
  return missing.length > 0 ? missing : Number.isFinite(halalas(row.price)) ? [] : [\`\${where}: price is "\${row.price}"\`];
}

// ---- the shell: in, check, out ----
const all = $input.all();
const faults = all.flatMap((item, i) => faultsOf(item.json, i));
if (faults.length > 0) throw new Error(\`\${faults.length} faults: \${faults.slice(0, 5).join("; ")}\`);

return all.map(item => ({ ...item, json: addTotal(item.json) }));`, { show: 1, lang: 'js' })
  ],
  words: [
    W('guest code', 'كود يعمل داخل برنامج غيرك', 'code that runs inside somebody else\'s program', 'Guest code has to keep to the contract.'),
    W('run mode', 'خيار يحدد كم مرة يعمل الكود', 'an option that says how often the code runs', 'The run mode is once for all items.'),
    W('sandbox', 'غرفة مغلقة يعمل فيها الكود بلا وصول إلى غيرها', 'a closed room where code runs and cannot reach what is outside', 'There is no fetch in this sandbox.'),
    W('silently', 'بلا رسالة وبلا أثر', 'without a message or a trace', 'The row was dropped silently.'),
    W('output shape', 'الشكل الذي يجب أن يخرج به الجواب', 'the form that an answer must have', 'n8n checks the output shape of the node.'),
    W('stand-in', 'شيء يقوم مقام الأصلي وقت التجربة', 'a thing that takes the place of the real one while you try', 'The page has a small stand-in for n8n.')
  ],
  read: [
    R('n8n: Code node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/', 'اقرأ قسم الوضعين، وقسم ما لا تستطيعه العقدة.', 'Read the part on the two modes, and the part on what the node cannot do.'),
    R('n8n: Data structure', 'https://docs.n8n.io/data/data-structure/', 'شكل الـitem كما يصفه أصحابه: ‏`json` و`binary`.', 'The form of an item, as its makers describe it: `json` and `binary`.')
  ],
  challenge: B('اكتب عقدة Code تفحص غيرها. تأخذ items طلبات، وتعيد item واحداً هو **تقرير**: كم صفاً دخل، وأسماء كل الخانات التي رأتها، ولكل خانة: في كم صف غابت، وما أنواع قيمها (`string` و`number`…)، وأقصر قيمة وأطولها. ضعها بعد أي عقدة تجلب بيانات من خدمة خارجية. ثم جرّبها على مئة صف حقيقي. ما الذي فاجأك: خانة تأتي مرة عدداً ومرة نصاً؟ خانة لم تظهر إلا في ثلاثة صفوف؟ احتفظ بها، ففي كل مشروع جديد تبدأ بها.',
        'Write a Code node that examines others. It takes items of orders, and returns one item, which is **a report**: how many rows came in, the names of all fields that it saw, and for each field: in how many rows it was missing, which kinds of values it has (`string`, `number` and so on), and its shortest and longest value. Put it behind any node that gets data from a service outside. Then try it on a hundred real rows. What surprised you: a field that is a number in one row and a text in another? A field that showed up in three rows only? Keep this node, for each new project begins with it.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst items = [{ json: { n: 1 } }, { json: { n: 2 } }];\nconst out = items.map(item => ({ json: { n: item.json.n * 10 } }));\nconsole.log(out[1].json.n);\n```', 'What is printed?\n\n```js\nconst items = [{ json: { n: 1 } }, { json: { n: 2 } }];\nconst out = items.map(item => ({ json: { n: item.json.n * 10 } }));\nconsole.log(out[1].json.n);\n```'), ['20'], B('يأتي سجل جديد لكل item، والقيمة موجودة داخل `json`.', 'There is a new record for each item, and the value is inside `json`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst travel = value => JSON.parse(JSON.stringify(value));\nconsole.log(travel({ price: Number("4,50") }).price);\n```', 'What is printed?\n\n```js\nconst travel = value => JSON.parse(JSON.stringify(value));\nconsole.log(travel({ price: Number("4,50") }).price);\n```'), ['null'], B('الفاصلة تجعلها `NaN`، و`NaN` لا وجود لها في JSON، فتصير `null`.', 'The comma makes it `NaN`, and there is no `NaN` in JSON, so it becomes `null`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst one = { json: {} };\nconst out = [1, 2, 3].map(n => { one.json.n = n; return one; });\nconsole.log(out[0].json.n);\n```', 'What is printed?\n\n```js\nconst one = { json: {} };\nconst out = [1, 2, 3].map(n => { one.json.n = n; return one; });\nconsole.log(out[0].json.n);\n```'), ['3'], B('السجل واحد، ووُضع في القائمة ثلاث مرات. فالكل يعرض آخر قيمة.', 'It is one record that was put into the list three times. So all of them show the last value.'), {}),
    Q(B('الوضع Each Item، ونسيت `return`. ماذا يحدث؟', 'The mode is Each Item, and you forgot the `return`. What happens?'), [
      B('تختفي الصفوف بلا خطأ', 'the rows vanish without an error'),
      B('تقف العقدة وتذكر رقم السطر', 'the node stops, and names the line'),
      B('تمر الصفوف كما دخلت', 'the rows go through as they came in'),
      B('يخرج صف واحد فارغ في الآخر', 'one empty row comes out at the end')
    ], B('في هذا الوضع «لا شيء» تعني «احذف هذا الصف»، فلا يراها n8n خطأ.', 'In this mode “nothing” means “leave this row out”, so n8n does not take it as a mistake.')),
    Q(B('تريد مجموع كل الطلبات في صف واحد. أي وضع؟', 'You want the total of all orders in one row. Which mode is it?'), [
      'Run Once for All Items',
      'Run Once for Each Item',
      B('كلاهما، بالسرعة نفسها', 'both, at the same speed'),
      B('لا هذا ولا ذاك: الكود لا يجمع', 'neither: code cannot add up')
    ], B('المجموع يحتاج أن يرى كل الصفوف معاً، والوضع الآخر يرى صفاً واحداً في كل مرة.', 'A total has to see all rows together, and the other mode sees one row at a time.')),
    Q(B('الكود يعمل في Node على جهازك، وفي العقدة: ‏`URL is not defined`. لماذا؟', 'The code runs in Node on your computer, and in the node it says `URL is not defined`. Why?'), [
      B('العقدة غرفة مغلقة، وفيها بعض الأسماء فقط', 'the node is a closed room with only some of the names'),
      B('نسخة Node داخل n8n قديمة ولا تعرف هذا الاسم', 'the Node inside n8n is old and does not know the name'),
      B('يجب أن تكتب `import` في أول سطر من الكود', 'you must write an `import` in the first line of the code'),
      B('الخادم غير متصل بالإنترنت', 'the server has no internet')
    ], B('الاسم موجود في Node، لكن من بنى الغرفة لم يضعه فيها.', 'The name is there in Node, but whoever made the room did not put it in.')),
    Q(B('عقدة أخذت items فيها صور، وأعادت `{ json: {…} }`. ماذا حدث للصور؟', 'A node took items with pictures, and returned `{ json: {…} }`. What happened to the pictures?'), [
      B('لم تعد مع الصفوف', 'they are no longer with the rows'),
      B('انتقلت إلى داخل `json`', 'they moved into the `json`'),
      B('بقيت، فـn8n يحفظها', 'they stayed, for n8n keeps them'),
      B('صارت نصاً طويلاً', 'they became a long text')
    ], B('الصورة في `binary` بجانب `json`. وما لا تعيده لا يخرج.', 'A picture is in `binary`, next to the `json`. What you do not return does not go out.')),
    Q(B('أي رسالة خطأ تساعد من يستيقظ في الليل؟', 'Which error message helps somebody who wakes up at night?'), [
      '`item 2 (MK-1044): no price`',
      '`Something went wrong, please try again`',
      '`undefined is not a function`',
      '`Error in the Code node of the workflow`'
    ], B('فيها أي صف، وأي طلب، وأي خانة. فيفتح الطلب ويصلحه.', 'It says which row, which order and which field. So they open that order, and repair it.')),
    O(B('رتّب أجزاء عقدة جيدة، من أعلى إلى أسفل.', 'Put the parts of a good node in order, from top to bottom.'), [
      B('الأسماء والحدود', 'names and limits'),
      B('أخذ الـitems', 'take the items'),
      B('فحص الخانات المطلوبة', 'check the fields that are needed'),
      B('رمي خطأ واحد فيه كل العيوب', 'throw one error with all faults in it'),
      B('العمل على كل صف', 'do the work on each row'),
      B('‏`return` واحدة', 'one `return`')
    ], B('الفحص يأتي قبل العمل، فلا يخرج من العقدة نصف جواب.', 'The check comes before the work, so that no half answer goes out.'))
  ]
};
