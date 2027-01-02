// JavaScript week 18, day 3 — nothing comes in unchecked: all faults at once, only the fields that we know, our own prices, a description of the data (by hand and with Zod), and the same order sent twice.
// The Zod example was run 2027-01-02 with the Zod 4 interface (zod/v4 of package 3.25.76) in Node 24; the newest package was 4.6.7.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('لا شيء يدخل بلا فحص', 'Nothing comes in unchecked'),
  goal: B('يرفض خادمك ما لا يصح برسالة تُصلح الخطأ، ولا يأخذ من الزبون سعراً ولا حالة، ولا يحفظ الطلب نفسه مرتين.',
        'Your server refuses what is not right with a message that mends the fault, takes no price and no status from the customer, and never saves the same order twice.'),
  learn: [
    L(B('النموذج لا يحميك', 'The form does not protect you'),
      B('في الأسبوع التاسع كتبت `required` و`min="1"` في النموذج. المتصفح يمنع الطلب الناقص. **والخادم لا يعرف ذلك.** أي شخص يرسل بلا نموذج:\n\n```bash\ncurl.exe -X POST http://127.0.0.1:3000/orders -H "content-type: application/json" -d "{\\"bags\\":-3}"\n```\n\nثلاثة أكياس بالسالب. والمجموع بالسالب. هل يدفع له المتجر؟\n\n**فحص النموذج للراحة: جواب سريع لإنسان أخطأ. وفحص الخادم للأمان.** تحتاج إلى الاثنين، والثاني وحده لا يُستغنى عنه.\n\n**ثلاث طبقات من الأسئلة:**\n\n| السؤال | مثال |\n| --- | --- |\n| **الشكل:** هل هو كائن؟ والحقل نص أو رقم؟ | ‏`bags: "two"` |\n| **الحدود:** كم أقله وكم أكثره؟ | ‏`bags: -3`، واسم من مليون حرف |\n| **المعنى:** هل يصح عندنا؟ | منتج لا نبيعه، وتاريخ تسليم أمس |\n\n**وكل الأخطاء معاً.** من يصلح خطأ ثم يرى الثاني ثم الثالث يترك الصفحة. فلا ترمِ عند الأول. اجمعها في كائن من اسم الحقل إلى الرسالة:\n\n```js\n{ "name": "at least 2 letters", "bags": "a whole number from 1 to 50" }\n```\n\n**والرسالة تقول ما الصحيح،** وليس `invalid`. «رقم من 1 إلى 50» تُصلح الخطأ.',
        'In week nine you wrote `required` and `min="1"` into the form. The browser stops an order that is not complete. **And the server knows nothing of that.** Anybody can send without the form:\n\n```bash\ncurl.exe -X POST http://127.0.0.1:3000/orders -H "content-type: application/json" -d "{\\"bags\\":-3}"\n```\n\nMinus three bags. And a total below zero. Does the shop pay them?\n\n**The check in the form is for comfort: a quick answer for a person who slipped. The check on the server is for safety.** You need both, and only the second one cannot be left out.\n\n**There are three layers of questions:**\n\n| The question | An example |\n| --- | --- |\n| **The form:** is it an object? Is the field a text or a number? | `bags: "two"` |\n| **The limits:** what is the least, and what the most? | `bags: -3`, and a name of a million letters |\n| **The meaning:** does it make sense for us? | a product that we do not sell, a delivery date of yesterday |\n\n**And all faults at once.** Whoever mends one and then sees the second, and then the third, leaves the page. So do not throw at the first. Gather them in an object from the name of the field to the message:\n\n```js\n{ "name": "at least 2 letters", "bags": "a whole number from 1 to 50" }\n```\n\n**And the message says what is right,** and not `invalid`. “A number from 1 to 50” mends the fault.'),
      `const PRODUCTS = { "house-blend": 92, decaf: 100, yirgacheffe: 110 };

function checkOrder(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) return { faults: { body: "send an object" } };
  const faults = {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (name.length < 2 || name.length > 80) faults.name = "2 to 80 letters";
  if (!Number.isInteger(body.bags) || body.bags < 1 || body.bags > 50) faults.bags = "a whole number from 1 to 50";
  if (typeof body.product !== "string" || !Object.hasOwn(PRODUCTS, body.product)) faults.product = \`one of: \${Object.keys(PRODUCTS).join(", ")}\`;
  return Object.keys(faults).length > 0 ? { faults } : { order: { name, product: body.product, bags: body.bags } };
}
const tries = [
  { name: " Reem ", product: "decaf", bags: 2 },
  { name: "R", product: "tea", bags: -3 },
  { name: "Fahad", product: "constructor", bags: "2" },
  ["Reem"], null,
];
for (const body of tries) console.log(JSON.stringify(body), "->", JSON.stringify(checkOrder(body)));`,
      B('فحصت الهاتف في الصفحة فقط. ثم كتب زميلك برنامجاً يرسل الطلبات من Excel، وامتلأت القاعدة بـ`#N/A`.', 'You checked the phone only in the page. Then a colleague wrote a program that sends orders from Excel, and the database filled up with `#N/A`.'), { run: 'js' }),
    L(B('خذ ما تعرفه، واترك الباقي', 'Take what you know, and leave the rest'),
      B('هذا السطر في ألف مثال على الإنترنت:\n\n```js\nconst order = { id: newId(), status: "new", ...req.body };\n```\n\nيبدو مختصراً. فأرسل أحدهم:\n\n```json\n{ "name": "Reem", "bags": 2, "status": "paid", "price": 1, "id": 1001 }\n```\n\nكل ما في الجسم دخل، **وغطّى ما كتبته أنت.** الطلب مدفوع، بريال واحد، وفوق طلب غيره. لم يخترق شيئاً: أنت الذي فتحت الباب.\n\n**القاعدة: لا تنشر ما جاءك. سمِّ الحقول واحداً واحداً.**\n\n```js\nconst { name, product, bags } = checked;\nconst order = { id: newId(), status: "new", name, product, bags, price: PRICES[product] };\n```\n\n**وما لا يُسأل عنه الزبون أبداً:**\n\n- **السعر والمجموع.** خذهما من قائمتك. الصفحة تعرض السعر، ولا تقرره.\n- **من هو.** من الجلسة أو المفتاح، لا من `body.userId`.\n- **الحالة والأوقات.** تكتبها أنت.\n\n**وماذا عن حقل لا تعرفه؟** رأيان سليمان: تجاهله، أو ارفضه برسالة. الثاني أنفع لمن يبرمج: من كتب `bag` بدل `bags` يعرف في الحال.\n\n**والمال بالهللات.** ‏`0.1 * 3` ليست `0.3`. السعر 92 ريالاً هو 9200 هللة، رقم صحيح. اقسم على 100 عند العرض فقط، وقرّب مرة واحدة في مكان واحد.',
        'This line is in a thousand examples on the internet:\n\n```js\nconst order = { id: newId(), status: "new", ...req.body };\n```\n\nIt looks short. Then somebody sent this:\n\n```json\n{ "name": "Reem", "bags": 2, "status": "paid", "price": 1, "id": 1001 }\n```\n\nAll of the body went in, **and covered what you had written.** The order is paid, for one riyal, and on top of somebody else\'s order. They broke into nothing: you opened the door.\n\n**The rule: never spread what came to you. Name the fields one by one.**\n\n```js\nconst { name, product, bags } = checked;\nconst order = { id: newId(), status: "new", name, product, bags, price: PRICES[product] };\n```\n\n**And what a customer is never asked for:**\n\n- **The price and the total.** Take them from your own list. The page shows the price, and does not decide it.\n- **Who they are.** That comes from the session or the key, and not from `body.userId`.\n- **The status and the times.** You write those.\n\n**And what about a field that you do not know?** Two opinions are sound: ignore it, or refuse it with a message. The second is kinder to whoever writes the program: if they typed `bag` and not `bags`, they know at once.\n\n**And money goes in halalas.** `0.1 * 3` is not `0.3`. A price of 92 riyals is 9200 halalas, a whole number. Divide by 100 only when you show it, and round once, in one place.'),
      `const PRICES = { "house-blend": 9200, decaf: 10000 };                    // in halalas
const body = { name: "Reem", product: "decaf", bags: 3, status: "paid", price: 1, id: 1001, bag: 9 };
let last = 1040;

const careless = { id: last + 1, status: "new", ...body };
console.log("careless:", careless.id, careless.status, careless.price);

const FIELDS = ["name", "product", "bags"];
const unknown = Object.keys(body).filter(field => !FIELDS.includes(field));
console.log("not known here:", unknown.join(", "));

function makeOrder({ name, product, bags }) {
  const net = PRICES[product] * bags, vat = Math.round(net * 15 / 100);
  return { id: last += 1, status: "new", name, product, bags, net, vat, total: net + vat };
}
const order = makeOrder(body);
console.log("careful :", order.id, order.status, \`\${(order.total / 100).toFixed(2)} SAR\`);
console.log("and 0.1 * 3 is", 0.1 * 3);`,
      B('‏`Object.assign(user, req.body)` في صفحة «بياناتي». أضاف أحدهم `"role": "admin"` إلى الطلب، وصار مديراً.', '`Object.assign(user, req.body)` on the page “my details”. Somebody added `"role": "admin"` to the request, and was the manager.'), { run: 'js' }),
    L(B('جواب يفهمه برنامج وإنسان', 'An answer for a program and a person'),
      B('الطلب فيه خطأ. أي رقم؟\n\n| الرقم | متى | ماذا يفعل المرسل؟ |\n| --- | --- | --- |\n| ‏400 | لم نفهمه: ‏JSON تالف | يصلح برنامجه |\n| ‏401 | لا نعرف من هو | يرسل مفتاحاً |\n| ‏403 | نعرفه، وليس له ذلك | يسأل صاحب المكان |\n| ‏404 | لا يوجد | يراجع الرقم |\n| ‏409 | يتعارض مع الحال الآن: طلب أُلغي من قبل | يقرأ من جديد، ثم يقرر |\n| ‏415 | نوع آخر غير JSON | يغيّر الترويسة |\n| ‏422 | فهمناه، والبيانات لا تصح | يصلح الحقول |\n| ‏429 | أسئلة كثيرة | ينتظر `retry-after` |\n\nكثيرون يستعملون 400 مكان 422. لا بأس، بشرط واحد: **الشيء نفسه في كل مكان**، ومكتوب.\n\n**والجسم بشكل واحد:**\n\n```json\n{\n  "error": "the order has 2 faults",\n  "fields": { "bags": "a whole number from 1 to 50", "items.1.product": "we do not sell tea" }\n}\n```\n\n- ‏`error` جملة لإنسان، موجودة **دائماً**.\n- ‏`fields` لبرنامج: اسم الحقل كما أُرسل. فتضع الصفحة كل رسالة تحت خانتها.\n- وللقوائم: ‏`items.1.product` تعني الثاني. كلمة `product` وحدها لا تقول أي سطر من عشرين.\n\n**ولا تعد ما أُرسل لك كما هو.** ‏`"<img onerror=…> is not a product"` في رسالة، وصفحة تكتبها بـ`innerHTML`: شُغّل كود غريب. اذكر ما الصحيح، واترك ما كتبه.\n\n**ولا تقل أكثر مما يلزم.** في الدخول: «هذا البريد غير مسجل» تخبر الغريب من عندك ومن ليس عندك.',
        'There is a fault in the request. Which number?\n\n| The number | When | What does the sender do? |\n| --- | --- | --- |\n| 400 | we did not understand it: broken JSON | mends the program |\n| 401 | we do not know who it is | sends a key |\n| 403 | we know who, and they may not | asks the owner |\n| 404 | there is no such thing | looks at the number again |\n| 409 | it clashes with how things are: the order was cancelled before | reads again, and then decides |\n| 415 | another type, and not JSON | changes the header |\n| 422 | we understood it, and the data is not right | mends the fields |\n| 429 | too many questions | waits for the `retry-after` |\n\nMany use 400 where 422 belongs. That is fine on one condition: **the same everywhere**, and written down.\n\n**And the body has one shape:**\n\n```json\n{\n  "error": "the order has 2 faults",\n  "fields": { "bags": "a whole number from 1 to 50", "items.1.product": "we do not sell this" }\n}\n```\n\n- `error` is a sentence for a person, and is **always** there.\n- `fields` is for a program: the name of the field as it was sent. So the page puts each message below its box.\n- And for lists: `items.1.product` means the second. The word `product` alone does not say which of twenty lines.\n\n**And do not send back what was sent to you as it is.** With `"<img onerror=…> is not a product"` in a message, and a page that writes it with `innerHTML`, strange code has run. Say what is right, and leave out what they wrote.\n\n**And do not say more than is needed.** At a login, “this email is not registered” tells a stranger who is with you and who is not.'),
      `const PRODUCTS = ["house-blend", "decaf", "yirgacheffe"];

function checkItems(items) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 20) return { items: "1 to 20 lines" };
  const fields = {};
  for (const [i, item] of items.entries()) {
    if (!PRODUCTS.includes(item?.product)) fields[\`items.\${i}.product\`] = \`one of: \${PRODUCTS.join(", ")}\`;
    if (!Number.isInteger(item?.bags) || item.bags < 1 || item.bags > 50) fields[\`items.\${i}.bags\`] = "a whole number from 1 to 50";
  }
  return fields;
}
function reply(fields) {
  const many = Object.keys(fields).length;
  return many === 0 ? [201, { ok: true }] : [422, { error: \`the order has \${many} \${many === 1 ? "fault" : "faults"}\`, fields }];
}
for (const items of [[{ product: "decaf", bags: 2 }], [{ product: "decaf", bags: 2 }, { product: "tea", bags: 0 }], [], [null]]) {
  const [status, body] = reply(checkItems(items));
  console.log(status, JSON.stringify(body, null, 1).replaceAll("\\n", ""));
}`,
      B('كل الأخطاء ترجع 200 مع `{ ok: false }`. برنامج المراقبة يقول إن كل شيء سليم، منذ أسبوعين.', 'All errors come back as a 200 with `{ ok: false }`. The monitoring has said that all is well for two weeks.'), { run: 'js' }),
    L(B('صف البيانات مرة واحدة', 'Describe the data once'),
      B('عشرة حقول تعني عشرين سطر `if`. وطريق آخر بحقول قريبة، فتُنسخ وتُعدّل. **حوّل القواعد إلى بيانات:** وصف لما نقبله، ودالة واحدة تفحص أي وصف.\n\n```js\nconst Order = {\n  name: text({ min: 2, max: 80 }),\n  bags: whole({ min: 1, max: 50 }),\n  note: optional(text({ max: 300 })),\n};\nconst { value, faults } = check(Order, req.body);\n```\n\nهذا الوصف اسمه *schema*. والدالة في المثال، أربعة عشر سطراً. تكفي لأداة صغيرة.\n\n**ومكتبة تفعل الشيء نفسه وأكثر: Zod.**\n\n```js\nimport { z } from "zod";\n\nconst Order = z.strictObject({\n  name: z.string().trim().min(2).max(80),\n  items: z.array(z.object({ product: z.enum(PRODUCTS), bags: z.int().min(1).max(50) })).min(1),\n});\nconst result = Order.safeParse(req.body);\n```\n\n- **‏`safeParse`** لا ترمي. تعطي `{ success: true, data }` أو `{ success: false, error }`.\n- **‏`data` نسخة نظيفة:** الاسم بلا مسافات، وبلا حقول زائدة. استعملها هي، لا `req.body`.\n- **‏`z.object`** تحذف الحقل الغريب بصمت. و`z.strictObject` ترفضه.\n- **‏`error.issues`** قائمة: ‏`path` و`message`. ومنها تبني `fields`.\n\n**ومتى Zod؟** حين تكثر الأشكال، أو تدخل TypeScript (الأسبوع 25): الوصف نفسه يعطي النوع. وللأشياء التي لا يراها وصف واحد (هل المنتج في المخزن؟) يبقى كودك أنت، **بعدها**.\n\n**وافحص كل باب، لا الطلبات وحدها:** جواب خدمة أخرى، وملف إعدادات، ورسالة من n8n. كلها جاءت من خارج برنامجك.',
        'Ten fields mean twenty lines of `if`. And another route has similar fields, so they are copied and changed. **Turn the rules into data:** a description of what we take, and one function that checks any description.\n\n```js\nconst Order = {\n  name: text({ min: 2, max: 80 }),\n  bags: whole({ min: 1, max: 50 }),\n  note: optional(text({ max: 300 })),\n};\nconst { value, faults } = check(Order, req.body);\n```\n\nSuch a description is called a *schema*. And the function is in the example, in fourteen lines. It is enough for a small tool.\n\n**And a library does the same and more: Zod.**\n\n```js\nimport { z } from "zod";\n\nconst Order = z.strictObject({\n  name: z.string().trim().min(2).max(80),\n  items: z.array(z.object({ product: z.enum(PRODUCTS), bags: z.int().min(1).max(50) })).min(1),\n});\nconst result = Order.safeParse(req.body);\n```\n\n- **`safeParse`** does not throw. It gives `{ success: true, data }` or `{ success: false, error }`.\n- **`data` is a clean copy:** the name without spaces around it, and no extra fields. Use that, and not `req.body`.\n- **`z.object`** drops a strange field silently. And `z.strictObject` refuses it.\n- **`error.issues`** is a list with a `path` and a `message`. From it you build your `fields`.\n\n**And when Zod?** When there are many shapes, or when TypeScript comes in (week 25): the same description gives the type. And for what no description can see (is the product in stock?) your own code remains, **after it**.\n\n**And check each door, not only requests:** the answer of another service, a settings file, a message from n8n. They all came from outside your program.'),
      `const text = ({ min = 0, max }) => value => {
  if (typeof value !== "string") throw new Error("a text");
  const clean = value.trim();
  if (clean.length < min || clean.length > max) throw new Error(\`\${min} to \${max} letters\`);
  return clean;
};
const whole = ({ min, max }) => value => { if (!Number.isInteger(value) || value < min || value > max) throw new Error(\`a whole number from \${min} to \${max}\`); return value; };
const optional = rule => value => value === undefined ? undefined : rule(value);

function check(schema, body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) return { faults: { body: "an object" } };
  const value = {}, faults = {};
  for (const [field, rule] of Object.entries(schema)) {
    try { const clean = rule(Object.hasOwn(body, field) ? body[field] : undefined); if (clean !== undefined) value[field] = clean; }
    catch (error) { faults[field] = error.message; }
  }
  for (const field of Object.keys(body)) if (!Object.hasOwn(schema, field)) faults[field] = "we do not know this field";
  return Object.keys(faults).length > 0 ? { faults } : { value };
}
const Order = { name: text({ min: 2, max: 80 }), bags: whole({ min: 1, max: 50 }), note: optional(text({ max: 300 })) };
for (const body of [{ name: " Reem ", bags: 2 }, { name: "Reem", bags: 2, note: "ring the bell" }, { name: "R", bag: 2 }]) console.log(JSON.stringify(check(Order, body)));`,
      B('فحصت بـZod، ثم كتبت `save(req.body)` في السطر التالي. فُحصت نسخة، وحُفظت الأخرى بكل ما فيها.', 'You checked with Zod, and wrote `save(req.body)` on the next line. One copy was checked, and the other was saved with all that was in it.'), { run: 'js' }),
    L(B('الطلب نفسه مرتين', 'The same order twice'),
      B('ضغطت ريم «أرسل». حُفظ الطلب، **وانقطع الخط قبل أن يصل الجواب.** رأت خطأ، فضغطت ثانية. طلبان، وخصم مرتين.\n\nوالبرامج تفعل هذا أكثر من الناس: ‏n8n وكل أداة مهذبة تعيد السؤال حين لا يأتي جواب. وهي على حق.\n\n‏`GET` و`DELETE` و`PUT` لا خوف منها: المرة الثانية تترك الحال نفسه. **‏`POST` هي المشكلة:** كل مرة شيء جديد.\n\n**الحل: المرسل يعطي العملية رقماً.** رأيته من جهة السائل في الأسبوع 14، واليوم من جهة الخادم:\n\n```text\nPOST /orders\nidempotency-key: 7c1d-4f02\n```\n\nالصفحة تصنع الرقم حين يُفتح النموذج، لا حين يُضغط الزر. فالضغطتان لهما رقم واحد.\n\n**والخادم يحتفظ بدفتر: الرقم ← الجواب.**\n\n| ما جاء | ما نفعله |\n| --- | --- |\n| رقم جديد | نعمل، ونحفظ الجواب، ونرسله |\n| رقم نعرفه، والجسم نفسه | نرسل **الجواب المحفوظ**، ولا نعمل |\n| رقم نعرفه، وجسم آخر | ‏422: خطأ في برنامج المرسل |\n| رقم يعمل الآن ولم ينته | ‏409، أو ننتظر الأول |\n| الأول فشل بسبب عندنا (500) | لا نحفظه: المحاولة التالية تعمل |\n\n**والسطر الرابع يُنسى دائماً.** الضغطتان بينهما عشر ميلي ثوانٍ. الثانية تسأل الدفتر قبل أن يكتب الأول. فاكتب الرقم **قبل** العمل، لا بعده: احتفظ بالوعد نفسه، وينتظره الاثنان.\n\n**ولا تحتفظ إلى الأبد:** يوم واحد يكفي. والدفتر في الذاكرة يضيع مع كل تشغيل. في قاعدة بيانات (الأسبوع 33) يصير سطراً واحداً بجانب الطلب.',
        'Reem pressed “send”. The order was saved, **and the line broke before the answer arrived.** There was an error on the screen, so Reem pressed again. Two orders, and the money was taken twice.\n\nAnd programs do this more than people: n8n, and every well-behaved tool, asks again when no answer comes. And they are right.\n\n`GET`, `DELETE` and `PUT` are no worry: the second time leaves things the same. **`POST` is the problem:** each time makes something new.\n\n**The answer: the sender gives the action a number.** You saw it from the side of the one who asks in week 14, and today from the side of the server:\n\n```text\nPOST /orders\nidempotency-key: 7c1d-4f02\n```\n\nThe page makes the number when the form opens, and not when the button is pressed. So both presses have one number.\n\n**And the server keeps a notebook: the number → the answer.**\n\n| What came | What we do |\n| --- | --- |\n| a new number | do the work, keep the answer, and send it |\n| a number that we know, with the same body | send the **answer that we kept**, and do no work |\n| a number that we know, with another body | 422: a fault in the program of the sender |\n| a number that is at work now, and has not ended | 409, or we wait for the first |\n| the first failed because of us (a 500) | we do not keep it: the next try does the work |\n\n**And the fourth line is always forgotten.** The two presses are ten milliseconds apart. The second asks the notebook before the first has written. So write the number down **before** the work, and not after: keep the promise itself, and both wait for it.\n\n**And do not keep it for ever:** one day is enough. A notebook in memory is lost with each start. In a database (week 33) it becomes one line next to the order.'),
      `import { setTimeout as wait } from "node:timers/promises";

const orders = [], book = new Map();                                      // number -> { print, answer: a promise }
async function makeOrder(body) { await wait(30); orders.push(body); return { status: 201, body: { id: 1000 + orders.length, ...body } }; }

async function once(key, body, work) {
  const print = JSON.stringify(body), before = book.get(key);
  if (before) return before.print === print ? before.answer : { status: 422, body: { error: "this number was used for another order" } };
  const answer = work(body);
  book.set(key, { print, answer });                                       // before the work has ended
  answer.catch(() => book.delete(key));                                   // it failed: the next try may work
  return answer;
}
const order = { name: "Reem", bags: 2 };
const two = await Promise.all([once("7c1d", order, makeOrder), once("7c1d", order, makeOrder)]);      // two presses at once
console.log("both get:", two.map(one => \`\${one.status} order \${one.body.id}\`).join(" and "), "| orders:", orders.length);
console.log("a minute later:", (await once("7c1d", order, makeOrder)).body.id, "| orders:", orders.length);
console.log("another body:", (await once("7c1d", { name: "Fahad", bags: 9 }, makeOrder)).status);

const fail = async () => { await wait(5); throw new Error("the database is away"); };
console.log("it fails:", await once("9a9a", order, fail).catch(error => error.message));
console.log("and again:", (await once("9a9a", order, makeOrder)).status, "| orders:", orders.length);`,
      B('عطّلت الزر بعد الضغطة الأولى، وظننت أن المشكلة انتهت. ثم حمّلت ريم الصفحة من جديد، ووافقت على «إعادة إرسال النموذج».', 'You switched the button off after the first press, and thought the problem was gone. Then Reem loaded the page again, and said yes to “send the form again”.'), { node: 1 })
  ],
  practice: [
    P('أرسل إلى خادم أمس من الطرفية: كمية سالبة، واسماً من ألف حرف، وقائمة مكان الكائن.', 'Send to the server of yesterday from the terminal: an amount below zero, a name of a thousand letters, and a list in place of the object.', 'قبلها كلها. هذا ما كان سيحدث في أول يوم أمام الناس.', 'It took all of them. That is what would have happened on the first day in front of the public.'),
    P('اكتب `checkOrder` لمتجرك، واستعملها في `POST /orders`.', 'Write a `checkOrder` for your shop, and use it in `POST /orders`.', 'خطآن في طلب واحد يرجعان معاً في جواب واحد.', 'Two faults in one order come back together in one answer.'),
    P('ضع `...req.body` في كود تجريبي، وحاول أن تحصل على طلب مدفوع بريال واحد.', 'Put a `...req.body` into trial code, and try to get a paid order for one riyal.', 'نجحت في أقل من دقيقة. ثم سمِّ الحقول، وحاول ثانية.', 'You did it in less than a minute. Then name the fields, and try again.'),
    P('اكتب صفحة فيها النموذج، وضع كل رسالة من `fields` تحت خانتها.', 'Write a page with the form, and put each message from `fields` below its box.', 'لا تحتاج الصفحة إلى أي قاعدة. غيّر حداً في الخادم، فتتغيّر الرسالة وحدها.', 'The page needs none of the rules. Change a limit on the server, and the message changes by itself.'),
    P('ثبّت Zod، واكتب الوصف نفسه، وقارن الرسائل برسائلك.', 'Install Zod, write the same description, and compare its messages with yours.', 'رسائله صحيحة وعامة. أضف رسالتك: ‏`.min(2, "2 letters or more")`.', 'Its messages are right and general. Add your own: `.min(2, "2 letters or more")`.'),
    P('أضف `idempotency-key` إلى الخادم، وأرسل الطلب نفسه عشر مرات معاً بـ`Promise.all`.', 'Add the `idempotency-key` to the server, and send the same order ten times at once with `Promise.all`.', 'طلب واحد، وعشرة أجوبة فيها الرقم نفسه. احذف الترويسة: عشرة طلبات.', 'One order, and ten answers with the same number. Take the header away: ten orders.')
  ],
  drills: [
    D(B('اكتب `checkOrder(body)`: أعد `{ value }` أو `{ faults }`. ‏`name` نص من 2 إلى 80 حرفاً بعد حذف المسافات من طرفيه. ‏`phone` نص فيه 10 أرقام يبدأ بـ`05`. ‏`bags` رقم صحيح من 1 إلى 50. ‏`note` اختياري، نص حتى 300 حرف. ‏`value` فيها هذه الحقول فقط. ‏`faults` من اسم الحقل إلى نص. وما ليس كائناً: ‏`{ faults: { body: … } }`.', 'Write `checkOrder(body)`: return `{ value }` or `{ faults }`. `name` is a text of 2 to 80 letters, once the spaces around it are gone. `phone` is a text of 10 digits that begins with `05`. `bags` is a whole number from 1 to 50. `note` may be missing, and is a text of up to 300 letters. `value` has only these fields. `faults` goes from the name of the field to a text. And for what is no object: `{ faults: { body: … } }`.'),
      `function checkOrder(body) {
  if (!body.name) return { faults: { name: "missing" } };
  return { value: body };
}`,
      { test: `const good = { name: " Reem ", phone: "0500000000", bags: 2 }, bad = body => Object.keys(checkOrder(body).faults ?? {}).sort();
expect(checkOrder(good), { value: { name: "Reem", phone: "0500000000", bags: 2 } }, "a good order");
expect(checkOrder({ ...good, note: "ring", status: "paid" }).value, { name: "Reem", phone: "0500000000", bags: 2, note: "ring" }, "only the fields that we know");
expect(bad({}), ["bags", "name", "phone"], "all faults at once");
expect([bad({ ...good, name: " R " }), bad({ ...good, name: "x".repeat(81) }), bad({ ...good, name: 12 })], [["name"], ["name"], ["name"]], "name");
expect([bad({ ...good, phone: "050000000" }), bad({ ...good, phone: "0600000000" }), bad({ ...good, phone: "05000000a0" }), bad({ ...good, phone: 500000000 }), bad({ ...good, phone: "05 0000000" })], Array(5).fill(["phone"]), "phone");
expect([bad({ ...good, bags: "2" }), bad({ ...good, bags: 0 }), bad({ ...good, bags: 51 }), bad({ ...good, bags: 1.5 })], Array(4).fill(["bags"]), "bags");
expect([bad({ ...good, note: 5 }), bad({ ...good, note: "x".repeat(301) })], [["note"], ["note"]], "note");
expect([bad(null), bad(undefined), bad([good]), bad("x")], Array(4).fill(["body"]), "no object");` },
      [B('لأرقام الهاتف: ‏`[...phone].every(c => c >= "0" && c <= "9")`.', 'For the digits of the phone: `[...phone].every(c => c >= "0" && c <= "9")`.'), B('ابدأ بـ`const faults = {}`، واملأها، واسأل في الآخر.', 'Begin with `const faults = {}`, fill it, and ask at the end.')],
      `function checkOrder(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) return { faults: { body: "send an object" } };
  const faults = {}, name = typeof body.name === "string" ? body.name.trim() : "", { phone, bags, note } = body;
  if (name.length < 2 || name.length > 80) faults.name = "2 to 80 letters";
  if (typeof phone !== "string" || phone.length !== 10 || !phone.startsWith("05") || ![...phone].every(c => c >= "0" && c <= "9")) faults.phone = "10 digits that begin with 05";
  if (!Number.isInteger(bags) || bags < 1 || bags > 50) faults.bags = "a whole number from 1 to 50";
  if (note !== undefined && (typeof note !== "string" || note.length > 300)) faults.note = "a text of up to 300 letters";
  if (Object.keys(faults).length > 0) return { faults };
  return { value: { name, phone, bags, ...(note !== undefined && { note }) } };
}`),
    D(B('اكتب `priceOrder(items, prices)`: ‏`prices` من اسم المنتج إلى السعر بالهللات. أعد `{ lines, net, vat, total }` كلها بالهللات. كل سطر `{ product, bags, sum }`. الضريبة 15% من `net`، تُقرّب مرة واحدة. أي سعر في `items` يُهمل. ومنتج ليس في `prices` يرمي خطأ له `status` 422.', 'Write `priceOrder(items, prices)`: `prices` goes from the name of a product to its price in halalas. Return `{ lines, net, vat, total }`, all in halalas. Each line is `{ product, bags, sum }`. The VAT is 15% of `net`, rounded once. Any price in `items` is ignored. A product that is not in `prices` throws an error with a `status` of 422.'),
      `function priceOrder(items, prices) {
  const lines = items.map(item => ({ ...item, sum: item.price * item.bags }));
  const net = lines.reduce((all, line) => all + line.sum, 0);
  return { lines, net, vat: net * 0.15, total: net * 1.15 };
}`,
      { test: `const prices = { decaf: 10000, "house-blend": 9200, sample: 333 };
expect(priceOrder([{ product: "decaf", bags: 2 }, { product: "house-blend", bags: 1 }], prices), { lines: [{ product: "decaf", bags: 2, sum: 20000 }, { product: "house-blend", bags: 1, sum: 9200 }], net: 29200, vat: 4380, total: 33580 }, "two lines");
expect(priceOrder([{ product: "decaf", bags: 1, price: 1, sum: 1, free: true }], prices), { lines: [{ product: "decaf", bags: 1, sum: 10000 }], net: 10000, vat: 1500, total: 11500 }, "a price from the customer is ignored");
expect(priceOrder([{ product: "sample", bags: 1 }, { product: "sample", bags: 1 }], prices), { lines: [{ product: "sample", bags: 1, sum: 333 }, { product: "sample", bags: 1, sum: 333 }], net: 666, vat: 100, total: 766 }, "rounded once");
for (const product of ["tea", "constructor"]) { let status; try { priceOrder([{ product, bags: 1 }], prices); } catch (error) { status = error.status; } expect(status, 422, \`a product that we do not sell: \${product}\`); }` },
      [B('‏`Object.hasOwn(prices, product)`.', '`Object.hasOwn(prices, product)`.'), B('‏`Math.round(net * 15 / 100)` مرة واحدة على المجموع.', '`Math.round(net * 15 / 100)` once, for the sum.')],
      `function priceOrder(items, prices) {
  const lines = items.map(({ product, bags }) => {
    if (!Object.hasOwn(prices, product)) throw Object.assign(new Error("we do not sell this"), { status: 422 });
    return { product, bags, sum: prices[product] * bags };
  });
  const net = lines.reduce((all, line) => all + line.sum, 0), vat = Math.round(net * 15 / 100);
  return { lines, net, vat, total: net + vat };
}`),
    D(B('اكتب `check(schema, body)`: ‏`schema` من اسم الحقل إلى قاعدة. القاعدة دالة تعيد القيمة النظيفة، أو ترمي. ويمكن أن يكون مكانها كائن (وصف داخلي) أو قائمة فيها وصف واحد (قائمة من الأشياء). أعد `{ value, faults }`، وأسماء الأخطاء بمسارها: ‏`address.city` و`items.1.bags`. وحقل لا نعرفه خطأ: ‏`"unknown"`. وما ليس كائناً أو قائمة حيث ننتظرهما: ‏`"an object"` أو `"a list"`، وفي الأعلى اسمه `body`.', 'Write `check(schema, body)`: `schema` goes from the name of a field to a rule. A rule is a function that returns the clean value, or throws. In its place there may be an object (a description inside) or a list with one description in it (a list of things). Return `{ value, faults }`, with the faults named by their path: `address.city` and `items.1.bags`. A field that we do not know is a fault: `"unknown"`. And what is no object or list where we expect one: `"an object"` or `"a list"`, and at the top its name is `body`.'),
      `function check(schema, body) {
  const value = {}, faults = {};
  for (const [field, rule] of Object.entries(schema)) {
    try { value[field] = rule(body[field]); } catch (error) { faults[field] = error.message; }
  }
  return { value, faults };
}`,
      { test: `const text = v => { if (typeof v !== "string" || !v.trim()) throw new Error("a text"); return v.trim(); }, whole = v => { if (!Number.isInteger(v)) throw new Error("a whole number"); return v; };
const Order = { name: text, address: { city: text }, items: [{ product: text, bags: whole }] };
const good = { name: " Reem ", address: { city: "Riyadh" }, items: [{ product: "decaf", bags: 2 }] };
expect(check(Order, good), { value: { ...good, name: "Reem" }, faults: {} }, "a good one, and clean");
expect(check(Order, { ...good, name: 5, address: { city: "" } }).faults, { name: "a text", "address.city": "a text" }, "inside an object");
expect(check(Order, { ...good, items: [{ product: "decaf", bags: 2 }, { product: "tea", bags: "2" }] }).faults, { "items.1.bags": "a whole number" }, "inside a list");
expect(check(Order, { ...good, status: "paid", address: { city: "Riyadh", x: 1 } }).faults, { status: "unknown", "address.x": "unknown" }, "fields that we do not know");
expect(check(Order, { name: "Reem", address: null, items: "none" }).faults, { address: "an object", items: "a list" }, "no object, and no list");
expect([check(Order, null).faults, check(Order, [good]).faults, check({ tags: [text] }, { tags: ["a", 1] }).faults], [{ body: "an object" }, { body: "an object" }, { "tags.1": "a text" }], "at the top, and a list of plain values");` },
      [B('دالة داخلية `walk(rule, value, path)` تعيد القيمة النظيفة، وتكتب الأخطاء في مكان واحد.', 'A function inside, `walk(rule, value, path)`, returns the clean value and writes the faults in one place.'), B('ثلاث حالات: دالة، ثم `Array.isArray(rule)`، ثم كائن.', 'Three cases: a function, then `Array.isArray(rule)`, and then an object.'), B('‏`path ? `${path}.${name}` : name`.', '`path ? `${path}.${name}` : name`.')],
      `function check(schema, body) {
  const faults = {};
  const walk = (rule, value, path) => {
    const inner = name => path ? \`\${path}.\${name}\` : String(name);
    if (typeof rule === "function") { try { return rule(value); } catch (error) { faults[path] = error.message; return undefined; } }
    if (Array.isArray(rule)) {
      if (!Array.isArray(value)) { faults[path] = "a list"; return undefined; }
      return value.map((item, i) => walk(rule[0], item, inner(i)));
    }
    if (value === null || typeof value !== "object" || Array.isArray(value)) { faults[path || "body"] = "an object"; return undefined; }
    for (const name of Object.keys(value)) if (!Object.hasOwn(rule, name)) faults[inner(name)] = "unknown";
    return Object.fromEntries(Object.entries(rule).map(([name, next]) => [name, walk(next, Object.hasOwn(value, name) ? value[name] : undefined, inner(name))]));
  };
  const value = walk(schema, body, "");
  return { value, faults };
}`),
    D(B('اكتب `createOnce(work)`: تعيد `once(key, body)`. رقم جديد: ‏`work(body)`. رقم معروف والجسم نفسه: الجواب نفسه بلا عمل، ولو كان الأول لم ينته. رقم معروف وجسم آخر: خطأ له `status` 422. وإن فشل العمل فالرقم يُنسى. و`key` غير موجود: يعمل في كل مرة.', 'Write `createOnce(work)`: it returns `once(key, body)`. A new key: `work(body)`. A known key with the same body: the same answer without any work, even if the first has not ended. A known key with another body: an error with a `status` of 422. If the work fails, the key is forgotten. Without a `key` it works each time.'),
      `function createOnce(work) {
  const book = new Map();
  return async (key, body) => {
    if (book.has(key)) return book.get(key);
    const answer = await work(body);
    book.set(key, answer);
    return answer;
  };
}`,
      { test: `let count = 0, broken = false;
const once = createOnce(async body => { count += 1; const mine = count; await null; await null; if (broken) throw new Error("away"); return \`\${body.name} \${mine}\`; });
expect([await once("k1", { name: "Reem" }), await once("k1", { name: "Reem" }), count], ["Reem 1", "Reem 1", 1], "a second time, later");
expect([await Promise.all([once("k2", { name: "Huda" }), once("k2", { name: "Huda" }), once("k2", { name: "Huda" })]), count], [["Huda 2", "Huda 2", "Huda 2"], 2], "three at once");
let status; try { await once("k1", { name: "Fahad" }); } catch (error) { status = error.status; }
expect([status, count], [422, 2], "the same key for another body");
broken = true;
const errors = await Promise.all([once("k3", { name: "Omar" }), once("k3", { name: "Omar" })].map(p => p.catch(error => error.message)));
broken = false;
expect([errors, await once("k3", { name: "Omar" })], [["away", "away"], "Omar 4"], "it failed for both, and the next try works");
expect([await once(undefined, { name: "Sara" }), await once(undefined, { name: "Sara" })], ["Sara 5", "Sara 6"], "no key");` },
      [B('احفظ الوعد، لا الجواب، وقبل أي `await`.', 'Keep the promise and not the answer, and before any `await`.'), B('قارن الجسم بـ`JSON.stringify`.', 'Compare the bodies with `JSON.stringify`.'), B('‏`answer.catch(() => book.delete(key))`.', '`answer.catch(() => book.delete(key))`.')],
      `function createOnce(work) {
  const book = new Map();
  return async (key, body) => {
    if (key === undefined) return work(body);
    const print = JSON.stringify(body), before = book.get(key);
    if (before) {
      if (before.print !== print) throw Object.assign(new Error("this key was used for another body"), { status: 422 });
      return before.answer;
    }
    const answer = work(body);
    book.set(key, { print, answer });
    answer.catch(() => book.delete(key));
    return answer;
  };
}`),
    D(B('اكتب `changeStatus(order, next)`: الطلب `new` يصير `paid` أو `cancelled`. و`paid` يصير `sent` أو `cancelled`. و`sent` و`cancelled` نهاية. أعد طلباً جديداً ولا تغيّر القديم. الحالة نفسها مرة ثانية: أعد الطلب كما هو. انتقال غير مسموح: خطأ له `status` 409، وفي رسالته الحالتان. وكلمة ليست حالة: ‏422.', 'Write `changeStatus(order, next)`: a `new` order becomes `paid` or `cancelled`. A `paid` one becomes `sent` or `cancelled`. `sent` and `cancelled` are the end. Return a new order, and do not change the old one. The same status a second time: return the order as it is. A step that is not allowed: an error with a `status` of 409, and both statuses in its message. A word that is no status: 422.'),
      `function changeStatus(order, next) {
  order.status = next;
  return order;
}`,
      { test: `const order = status => Object.freeze({ id: 1001, status }), fail = (...args) => { try { return changeStatus(...args); } catch (error) { return error; } };
expect([changeStatus(order("new"), "paid"), changeStatus(order("paid"), "sent"), changeStatus(order("paid"), "cancelled")], [{ id: 1001, status: "paid" }, { id: 1001, status: "sent" }, { id: 1001, status: "cancelled" }], "steps that are allowed");
expect(changeStatus(order("sent"), "sent"), { id: 1001, status: "sent" }, "the same again");
for (const [from, to] of [["new", "sent"], ["sent", "cancelled"], ["cancelled", "paid"], ["paid", "new"]]) { const error = fail(order(from), to); assert(error.status === 409 && error.message.includes(from) && error.message.includes(to), \`\${from} to \${to} should be a 409 with both words\`); }
expect([fail(order("new"), "gone").status, fail(order("new"), "constructor").status, fail(order("new"), undefined).status], [422, 422, 422], "no such status");` },
      [B('جدول: ‏`{ new: ["paid", "cancelled"], … }`.', 'A table: `{ new: ["paid", "cancelled"], … }`.'), B('الترتيب: هل هي حالة؟ هل هي نفسها؟ هل هي مسموحة؟', 'The order: is it a status? Is it the same? Is it allowed?')],
      `function changeStatus(order, next) {
  const steps = { new: ["paid", "cancelled"], paid: ["sent", "cancelled"], sent: [], cancelled: [] };
  const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
  if (typeof next !== "string" || !Object.hasOwn(steps, next)) fail(422, \`one of: \${Object.keys(steps).join(", ")}\`);
  if (next === order.status) return order;
  if (!steps[order.status].includes(next)) fail(409, \`an order that is \${order.status} cannot become \${next}\`);
  return { ...order, status: next };
}`)
  ],
  code: [
    C(B('‏orders.mjs: طلب يُفحص ويُسعّر ويُحفظ مرة واحدة (Zod وExpress)', 'orders.mjs: an order that is checked, priced and saved once (Zod and Express)'), `// orders.mjs      npm install express zod
import express from "express";
import { z } from "zod";

const PRICES = { "house-blend": 9200, decaf: 10000, yirgacheffe: 11000 };      // halalas
const Order = z.strictObject({
  name: z.string().trim().min(2, "2 letters or more").max(80),
  phone: z.string().length(10, "10 digits").startsWith("05", "it begins with 05"),
  items: z.array(z.strictObject({ product: z.enum(Object.keys(PRICES)), bags: z.int().min(1).max(50) })).min(1).max(20),
});
const fieldsOf = error => Object.fromEntries(error.issues.map(issue => [issue.path.join(".") || "body", issue.message]));

export function createOrders() {
  const app = express(), orders = new Map(), book = new Map();
  app.use(express.json({ limit: "20kb" }));

  app.post("/orders", async (req, res) => {
    const checked = Order.safeParse(req.body);
    if (!checked.success) { const fields = fieldsOf(checked.error); return res.status(422).json({ error: \`the order has \${Object.keys(fields).length} fault(s)\`, fields }); }
    const key = req.get("idempotency-key"), print = JSON.stringify(checked.data), before = key && book.get(key);
    if (before && before.print !== print) return res.status(422).json({ error: "this idempotency-key was used for another order" });
    const saving = before?.answer ?? save(checked.data);
    if (key && !before) { book.set(key, { print, answer: saving }); saving.catch(() => book.delete(key)); setTimeout(() => book.delete(key), 86_400_000).unref(); }
    const order = await saving;
    res.status(201).location(\`/orders/\${order.id}\`).json(order);
  });

  async function save({ name, phone, items }) {                        // name by name: nothing else gets in
    const net = items.reduce((all, { product, bags }) => all + PRICES[product] * bags, 0), vat = Math.round(net * 15 / 100);
    const order = { id: 1001 + orders.size, status: "new", at: new Date().toISOString(), name, phone, items, net, vat, total: net + vat };
    orders.set(order.id, order);
    return order;
  }
  return app;
}

const server = createOrders().listen(0, "127.0.0.1", async () => {       // a short trial. For real: a fixed port
  const ask = async (body, key) => { const reply = await fetch(\`http://127.0.0.1:\${server.address().port}/orders\`, { method: "POST", headers: { "content-type": "application/json", ...(key && { "idempotency-key": key }) }, body: JSON.stringify(body) }); return [reply.status, await reply.json()]; };
  const good = { name: "Reem", phone: "0500000000", items: [{ product: "decaf", bags: 2 }] };
  const twice = await Promise.all([ask(good, "7c1d"), ask(good, "7c1d")]);
  console.log(twice.map(([status, order]) => \`\${status} order \${order.id}, \${order.total / 100} SAR\`));
  console.log(await ask({ ...good, name: "R", status: "paid", items: [{ product: "tea", bags: 0 }] }));
  server.close();
});`, { show: 1, lang: 'js' })
  ],
  words: [
    W('validation', 'فحص ما جاء من الخارج قبل استعماله', 'checking what came from outside before you use it', 'Validation happens on the server too.'),
    W('schema', 'وصف للبيانات التي نقبلها', 'a description of the data that we take', 'The schema has four fields.'),
    W('field error', 'رسالة تخص حقلاً واحداً بعينه', 'a message that belongs to one field', 'Show each field error below its box.'),
    W('trust boundary', 'الخط الذي يدخل منه ما لم تكتبه أنت', 'the line across which comes what you did not write', 'The request crosses a trust boundary.'),
    W('strict', 'يرفض ما لا يعرفه، ولا يتجاهله', 'refuses what it does not know, and does not ignore it', 'A strict schema finds typing mistakes.'),
    W('halala', 'جزء من مئة من الريال، نحسب به بأرقام صحيحة', 'a hundredth of a riyal, so that we count in whole numbers', 'The price is 9200 halalas.')
  ],
  read: [
    R('Zod: Defining schemas', 'https://zod.dev/api', 'خذ منها ما تحتاج إليه الآن: النصوص، والأرقام، والقوائم.', 'Take what you need now: texts, numbers and lists.'),
    R('OWASP: Mass assignment', 'https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html', 'قصة `...req.body` بأسمائها في كل لغة.', 'The story of `...req.body`, under its name in each language.')
  ],
  challenge: B('اكتب `PATCH /orders/:id`: يغيّر الملاحظة أو الحالة فقط، بجدول الحالات من التدريب. وإن فتح موظفان الطلب نفسه وغيّراه؟ أرسل مع الطلب رقم نسخة، واطلب منه أن يعود، وأجب بـ409 إن سبقه أحد. ثم اجلس مكان المهاجم نصف ساعة: اكتب عشرة أجسام تحاول أن تكسر بها خادمك، وما حدث لكل منها.',
        'Write a `PATCH /orders/:id` that changes only the note or the status, with the table of statuses from the drill. And what if two people open the same order and both change it? Send a version number with the order, ask for it back, and answer with a 409 if somebody was faster. Then sit in the chair of an attacker for half an hour: write ten bodies with which you try to break your server, and what happened to each.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst body = { name: "Reem", status: "paid" };\nconst order = { status: "new", ...body };\nconsole.log(order.status);\n```', 'What is printed?\n\n```js\nconst body = { name: "Reem", status: "paid" };\nconst order = { status: "new", ...body };\nconsole.log(order.status);\n```'), ['paid'], B('ما يأتي بعد يغطي ما قبله. وهكذا دفع أحدهم بلا أن يدفع.', 'What comes later covers what came before. That is how somebody paid without paying.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst net = 3 * 9200;\nconsole.log((net + Math.round(net * 15 / 100)) / 100);\n```', 'What is printed?\n\n```js\nconst net = 3 * 9200;\nconsole.log((net + Math.round(net * 15 / 100)) / 100);\n```'), ['317.4'], B('بالهللات كل رقم صحيح، والقسمة على 100 في الآخر فقط.', 'In halalas each number is whole, and we divide by 100 only at the end.'), {}),
    T(B('طلب مفهوم، وكميته سالبة. أي رقم حال اخترنا له؟', 'We understood the order, and its amount is below zero. Which status number did we choose for it?'), ['422'], B('و400 لما لم نستطع قراءته. والمهم أن يكون الشيء نفسه في كل مكان.', 'And 400 is for what we could not read. What matters is that it is the same everywhere.'), {}),
    Q(B('الصفحة تفحص الكمية. لماذا يفحصها الخادم أيضاً؟', 'The page checks the amount. Why does the server check it too?'), [
      B('يمكن الإرسال بلا الصفحة', 'one can send without the page'),
      B('الصفحة تفحص ببطء', 'the page checks slowly'),
      B('كي تظهر الرسالة مرتين', 'so that the message shows twice'),
      B('لأن JSON تغيّر الأرقام', 'because JSON changes numbers')
    ], B('أي برنامج يستطيع أن يسأل خادمك، والصفحة واحد منها فقط.', 'Any program can talk to your server, and the page is only one of them.')),
    Q(B('من أين يأتي سعر الطلب؟', 'Where does the price of an order come from?'), [
      B('من قائمة الخادم', 'from the list of the server'),
      B('من حقل مخفي في النموذج', 'from a hidden field in the form'),
      B('من جسم الطلب بعد فحصه', 'from the body, once it is checked'),
      B('من ذاكرة المتصفح', 'from the storage of the browser')
    ], B('الثلاثة الأخرى يكتبها الزبون. فحص الرقم لا يجعله سعرك.', 'The other three are written by the customer. Checking the number does not make it your price.')),
    Q(B('فحصت بـ`safeParse`. ماذا تحفظ؟', 'You checked with `safeParse`. What do you save?'), [
      B('‏`result.data`', '`result.data`'),
      B('‏`req.body`', '`req.body`'),
      B('‏`result.success`', '`result.success`'),
      B('‏`req.query`', '`req.query`')
    ], B('هي النسخة النظيفة. و`req.body` ما زال فيها كل ما أُرسل.', 'That is the clean copy. And `req.body` still has all that was sent.')),
    Q(B('لماذا نكتب رقم العملية قبل العمل وليس بعده؟', 'Why do we write down the key before the work, and not after it?'), [
      B('الثاني قد يأتي والأول يعمل', 'the second may come while the first works'),
      B('الكتابة بعده أبطأ بكثير', 'writing it afterwards is much slower'),
      B('كي يبقى لو فشل العمل', 'so that it stays if the work fails'),
      B('لأن `Map` تحتاج إلى ترتيب', 'because a `Map` needs an order')
    ], B('ضغطتان بينهما عشر ميلي ثوانٍ، والعمل يأخذ ثلاثين.', 'Two presses are ten milliseconds apart, and the work takes thirty.')),
    Q(B('أُلغي الطلب أمس، واليوم جاء طلب بإرساله. أي جواب؟', 'The order was cancelled yesterday, and today a request comes to send it. Which answer?'), [
      B('‏409، والحالة الآن', '409, and the status now'),
      B('‏404، كأنه لا يوجد', '404, as if it were not there'),
      B('‏500، فالخطأ عندنا', '500, for the fault is ours'),
      B('‏200، ونتجاهل الطلب', '200, and we ignore it')
    ], B('الطلب سليم، والحال لا تسمح. يقرأ المرسل من جديد ثم يقرر.', 'The request is sound, and the state does not allow it. The sender reads again, and then decides.')),
    O(B('رتّب رحلة طلب جديد في الخادم.', 'Put in order the way of a new order through the server.'), [
      B('هل نستطيع قراءته؟', 'can we read it?'),
      B('هل الحقول سليمة؟', 'are the fields right?'),
      B('هل رأينا رقم العملية؟', 'have we seen its key?'),
      B('نحسب السعر من قائمتنا', 'we work out the price from our list'),
      B('نحفظ', 'we save'),
      B('نجيب بـ201 ومكان الطلب', 'we answer with a 201 and where it is')
    ], B('كل خطوة أرخص من التي بعدها، فالطلب السيئ يُرفض مبكراً.', 'Each step is cheaper than the next, so a bad order is refused early.'))
  ]
};
