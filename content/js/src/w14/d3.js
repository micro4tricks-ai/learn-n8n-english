// JavaScript week 14, day 3 — sending: JSON in the body, the methods, data that are refused field by field, paying once (the key that the server compares), and forms and files.
// Checked 2027-01-02 in Node 24 and Edge, against the practice API of the week (files.js).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أن ترسل', 'Sending'),
  goal: B('ترسل طلباً وتغيّره وتحذفه، وتوصل رسالة كل حقل إلى مكانها، وتضمن أن الطلب لا يُنفّذ مرتين.',
        'You send an order, change it and remove it, bring the message for each field to its place, and make sure that no order is done twice.'),
  learn: [
    L(B('ثلاثة أشياء لإرسال طلب', 'Three things to send an order'),
      B('حتى الآن كنت تسأل وتقرأ. والآن ريم تضغط «أرسل»، ويجب أن يصل الطلب إلى الخادم.\n\n```js\nconst response = await fetch(`${BASE}/orders`, {\n  method: "POST",\n  headers: { "content-type": "application/json" },\n  body: JSON.stringify({ name: "Reem", product: "house", bags: 2 })\n});\n```\n\n| | لماذا | إن نسيته |\n| --- | --- | --- |\n| `method: "POST"` | «عندي شيء جديد لك» | ‏`GET` لا تقبل جسماً: `TypeError` |\n| `content-type` | يقول للخادم كيف يقرأ الجسم | يصل النص، ولا يفهمه: «الاسم غائب» |\n| `JSON.stringify` | الجسم نص، وليس كائناً | يصل `[object Object]`، وضاعت البيانات |\n\n**الفخ أن الثلاثة لا تعطي خطأ في برنامجك.** الخادم وحده يشتكي، وشكواه غريبة: أرسلت الاسم، ويقول إنه غائب. إن رأيت هذا فانظر إلى `content-type` أولاً.\n\n**والجواب `201` معناه «أنشأته».** ومعه عادة أمران: الشيء الجديد في الجسم، بالرقم الذي أعطاه الخادم، و`location` في المعلومات: عنوانه. **الرقم يعطيه الخادم وليس أنت.** لا تحسبه من عدد الطلبات عندك، فغيرك يرسل أيضاً.\n\n**وهل تكفي هذه في صفحة؟** نعم، الدالة نفسها والكود نفسه. يضاف إليها أمر واحد عند المتصفح، وهو درس الغد.',
        'Until now you asked and read. Now Reem presses “send”, and the order has to get to the server.\n\n```js\nconst response = await fetch(`${BASE}/orders`, {\n  method: "POST",\n  headers: { "content-type": "application/json" },\n  body: JSON.stringify({ name: "Reem", product: "house", bags: 2 })\n});\n```\n\n| | Why | If you forget it |\n| --- | --- | --- |\n| `method: "POST"` | “I have something new for you” | a `GET` takes no body: `TypeError` |\n| `content-type` | it tells the server how to read the body | the text arrives and is not understood: “the name is missing” |\n| `JSON.stringify` | a body is a text, and not an object | `[object Object]` arrives, and the data are lost |\n\n**The trap is that the last two give no error in your program.** Only the server complains, and in a strange way: you sent the name, and it says that the name is missing. When you see that, look at the `content-type` first.\n\n**And the answer `201` means “I made it”.** Two things mostly come with it: the new thing in the body, with the number that the server gave it, and `location` in the headers: its address. **The server gives the number, and not you.** Do not work it out from the orders that you have, as others send too.\n\n**Is this enough in a page?** Yes, it is the same function and the same code. The browser adds one thing, and that is the lesson of tomorrow.'),
      `import { BASE } from "./api.mjs";

const order = { name: "Reem", product: "house", bags: 2 };
const json = { "content-type": "application/json" };

const good = await fetch(\`\${BASE}/orders\`, { method: "POST", headers: json, body: JSON.stringify(order) });
console.log(good.status, good.headers.get("location"), await good.json());

const noType = await fetch(\`\${BASE}/orders\`, { method: "POST", body: JSON.stringify(order) });
console.log("no content-type:", noType.status, (await noType.json()).fields.name);

const noText = await fetch(\`\${BASE}/echo\`, { method: "POST", headers: { "content-type": "text/plain" }, body: order });
console.log("no stringify   :", (await noText.json()).text);`,
      B('الجسم سليم والاسم موجود، والخادم يقول `name is missing`. قضى سامي ساعتين في فحص النموذج، والسبب سطر `content-type`.', 'The body is fine and the name is there, and the server says `name is missing`. Sami spent two hours on the form, and the reason was the line with `content-type`.'), { node: 1 }),
    L(B('الفعل يقول ماذا تريد', 'The method says what you want'),
      B('المسار يقول **أي شيء**، والفعل يقول **ماذا تفعل به**:\n\n| | المعنى | مثال | مرتين؟ |\n| --- | --- | --- | --- |\n| `GET` | أعطني | `GET /orders/1001` | لا يضر |\n| `POST` | أنشئ جديداً | `POST /orders` | **طلبان!** |\n| `PATCH` | غيّر هذا الجزء | `PATCH /orders/1001` | لا يضر غالباً |\n| `PUT` | ضع هذا مكان الموجود كله | `PUT /orders/1001` | لا يضر |\n| `DELETE` | احذف | `DELETE /orders/1001` | لا يضر |\n\n**العمود الأخير هو الأهم.** ما يُنفّذ مرتين والنتيجة واحدة يمكن إعادته بأمان إن ضاع الجواب. حذف الطلب 1005 مرتين ينتهي بلا طلب 1005، والمرة الثانية تجيب `404`. لذلك **‏404 بعد إعادة حذف ليس فشلاً**.\n\nو`PATCH` «غالباً»: `{ status: "paid" }` مرتين هي نفسها. أما `{ add: 5 }` فتزيد عشرة.\n\n**‏`PATCH` أم `PUT`؟** ‏`PATCH` ترسل ما تغيّر فقط. و`PUT` ترسل الشيء كاملاً، **وما لم ترسله يُحذف.** كثير من الـAPIs يقبل واحدة منهما، فاقرأ الوثائق.\n\n**اكتب الأفعال بأحرف كبيرة.** ‏`post` تعمل لأن `fetch` تصلحها، و`patch` تصل كما هي، فيرفضها الخادم برقم غريب: `400` أو `405`. والرقم `405` معناه: العنوان صحيح، وهذا الفعل غير مسموح عليه.\n\n**والحذف يجيب غالباً بـ`204`:** تم، والجسم فارغ. لا تقرأه بـ`json()`.',
        'The path says **which thing**, and the method says **what to do with it**:\n\n| | What it means | An example | Twice? |\n| --- | --- | --- | --- |\n| `GET` | give me | `GET /orders/1001` | no harm |\n| `POST` | make a new one | `POST /orders` | **two orders!** |\n| `PATCH` | change this part | `PATCH /orders/1001` | mostly no harm |\n| `PUT` | put this in place of all that is there | `PUT /orders/1001` | no harm |\n| `DELETE` | remove | `DELETE /orders/1001` | no harm |\n\n**The last column matters most.** What is done twice with the same result can be sent again safely if the answer got lost. Order 1005 removed twice ends with no order 1005, and the second time the answer is `404`. So **a 404 after a second removal is no failure**.\n\nAnd `PATCH` is “mostly”: `{ status: "paid" }` twice is the same. But `{ add: 5 }` adds ten.\n\n**`PATCH` or `PUT`?** A `PATCH` sends only what has changed. A `PUT` sends the whole thing, **and what you leave out is gone.** Many APIs take just one of them, so read the documentation.\n\n**Write the methods in capital letters.** `post` works, because `fetch` repairs it. But `patch` arrives as it is, and the server refuses it with a strange number: `400` or `405`. And `405` means: the address is right, and this method is not allowed on it.\n\n**A removal mostly answers with `204`:** done, and the body is empty. Do not read it with `json()`.'),
      `import { BASE } from "./api.mjs";

const send = async (method, path, data) => {
  const response = await fetch(BASE + path, {
    method, headers: { "content-type": "application/json" }, body: data && JSON.stringify(data)
  });
  const text = await response.text();
  console.log(method.padEnd(6), path, "->", response.status, text || "(empty)");
};

await send("PATCH", "/orders/1001", { status: "paid" });
await send("PATCH", "/orders/1001", { status: "paid" });     // the same again: nothing changes
await send("DELETE", "/orders/1005");
await send("DELETE", "/orders/1005");                        // it is gone already
await send("DELETE", "/products");                           // not with this method`,
      B('‏`GET /orders/1001/delete` تبدو عملية، إلى أن يفتح محرك بحث كل الروابط في الصفحة فيحذف المتجر. القراءة لا تغيّر شيئاً أبداً.', '`GET /orders/1001/delete` looks handy, until a search engine opens all links of the page and removes the whole shop. Reading never changes anything.'), { node: 1 }),
    L(B('الخادم يرفض، حقلاً حقلاً', 'The server says no, field by field'),
      B('في الأسبوع الثاني عشر فحصت النموذج في الصفحة قبل الإرسال. **والخادم يفحص من جديد، دائماً.** الفحص في الصفحة لراحة الزائر: رسالة سريعة. والفحص في الخادم للحماية: أي شخص يستطيع أن يرسل بلا صفحتك، بسطر واحد من الطرفية.\n\nويعرف الخادم ما لا تعرفه الصفحة: نفد المنتج قبل دقيقة، أو هذا الجوال مسجل من قبل. يرد بـ`422` (وبعض الـAPIs بـ`400`)، وفي الجسم السبب لكل حقل:\n\n```json\n{ "error": "please correct the order",\n  "fields": { "bags": "must be a whole number from 1" } }\n```\n\n**مهمتك أن تصل كل رسالة إلى حقلها.** ليس `alert("422")`.\n\n```js\nif (response.status === 422) {\n  const { error, fields } = await response.json();\n  return { ok: false, message: error, fields };\n}\n```\n\nلاحظ أنها **تعيد** ولا ترمي. بيانات خاطئة من زائر ليست عطلاً، بل نتيجة متوقعة، والصفحة تعرض الحقول. أما 500 فعطل، فيُرمى.\n\n**ثلاثة أنواع من الرسائل:**\n\n1. لحقل موجود في النموذج: تحته، كما فعلت في الأسبوع 12.\n2. لحقل لا يظهر في النموذج: في أعلى النموذج. وإلا ضغط الزائر «أرسل» ولم يحدث شيء.\n3. رسالة عامة: في أعلى النموذج أيضاً.\n\nورسائل الخادم قد تكون بلغة أخرى أو تقنية. إن كانت أكواداً مثل `too_small` فترجمها في جدول صغير.',
        'In week twelve you checked the form in the page before you sent it. **And the server checks again, always.** The check in the page is for the comfort of the visitor: a quick message. The check at the server is for safety: anybody can send without your page, with one line in a terminal.\n\nAnd the server knows what the page does not: the product was sold out a minute ago, or this phone number is known already. It answers with `422` (some APIs with `400`), and the body has the reason for each field:\n\n```json\n{ "error": "please correct the order",\n  "fields": { "bags": "must be a whole number from 1" } }\n```\n\n**Your job is that each message gets to its field.** Not `alert("422")`.\n\n```js\nif (response.status === 422) {\n  const { error, fields } = await response.json();\n  return { ok: false, message: error, fields };\n}\n```\n\nNote that it **returns**, and does not throw. Wrong data from a visitor are no breakdown but a result that we expect, and the page shows the fields. A 500 is a breakdown, so it is thrown.\n\n**There are three kinds of messages:**\n\n1. For a field in the form: below it, as you did in week 12.\n2. For a field that the form does not show: at the top of the form. Otherwise the visitor presses “send” and nothing happens.\n3. A general message: at the top of the form too.\n\nThe messages of a server may be in another language, or technical. If they are codes such as `too_small`, translate them with a small table.'),
      `import { BASE } from "./api.mjs";

async function createOrder(order) {
  const response = await fetch(\`\${BASE}/orders\`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(order)
  });
  const data = await response.json();
  if (response.ok) return { ok: true, id: data.id };
  if (response.status === 422) return { ok: false, message: data.error, fields: data.fields };
  throw new Error(\`\${response.status} \${data.error}\`);
}

const shown = ["name", "bags"];                       // the fields that the form has
for (const order of [{ name: "Maha", product: "yirga", bags: 1 }, { name: "", product: "tea", bags: 1.5 }]) {
  const result = await createOrder(order);
  if (result.ok) { console.log("thank you, your number is", result.id); continue; }
  for (const [field, why] of Object.entries(result.fields)) {
    console.log(shown.includes(field) ? \`  below \${field}:\` : \`  at the top: \${field}\`, why);
  }
}`,
      B('حذفت فحص الخادم لأن «الصفحة تفحص». بعد أسبوع وصل طلب بعدد −3 ومجموع سالب. لا تثق بما يأتي من خارج الخادم.', 'You took out the check at the server, as “the page checks it”. A week later an order came with −3 bags and a total below zero. Trust nothing that comes from outside the server.'), { node: 1 }),
    L(B('تدفع مرة واحدة', 'Paying once'),
      B('منذ الأسبوع 12 ونحن نصنع مفتاحاً لكل طلب. اليوم نرى ما يفعله الخادم به.\n\nريم ضغطت «أرسل». وصل الطلب، وكُتب، **وضاع الجواب**. الصفحة تقول «لم يصل الجواب، حاول مرة أخرى». وريم تضغط. بلا مفتاح: طلبان. ومع مفتاح يقول الخادم: رأيت هذا من قبل، وهذا جوابه.\n\n```js\nconst key = crypto.randomUUID();       // once for each order, before the first try\n\nawait fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": key }, body });\n```\n\nالاسم `idempotency-key` هو المعتاد عند شركات الدفع. والكلمة تعني: تفعله مرتين والأثر واحد. **اقرأ وثائق الخدمة أولاً:** من لا يعرف المفتاح يتجاهله بصمت، وتظن أنك محمي.\n\n**وماذا يفعل الخادم؟** يحفظ مع كل مفتاح **ما جاء معه** و**جوابه**:\n\n| المفتاح | المحتوى | الخادم |\n| --- | --- | --- |\n| جديد | أي شيء | ينفّذ، ويحفظ الجواب |\n| معروف | نفسه | يعيد الجواب القديم، ولا ينفّذ |\n| معروف | **مختلف** | يرفض: `409` أو `422` |\n\nالسطر الأخير هو ما وعدناك به في مشروع الأسبوع 12: أضافت ريم علبة هدية بعد الإرسال الضائع، وأرسلت بالمفتاح نفسه. لو أعاد الخادم الجواب القديم لضاعت العلبة بصمت.\n\n**وعندما يصل `409`:** الطلب الأول وصل إذن. لا تصنع مفتاحاً جديداً وترسل في الحال. قل لريم: «طلبك السابق وصل. هل تريد إضافة العلبة؟»\n\n**متى يولد مفتاح جديد؟** طلب جديد بعد نجاح السابق. أو تغيّر المحتوى **بعد جواب واضح بأنه لم يُقبل**، مثل `422`.',
        'Since week 12 we have been making a key for each order. Today we see what the server does with it.\n\nReem pressed “send”. The order arrived and was written, **and the answer got lost**. The page says “No answer came, please try again”. And Reem presses. Without a key: two orders. With a key the server says: I have seen this before, and here is its answer.\n\n```js\nconst key = crypto.randomUUID();       // once for each order, before the first try\n\nawait fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": key }, body });\n```\n\nThe name `idempotency-key` is the usual one at payment companies. The word means: you do it twice, and the effect is that of once. **Read the documentation of the service first:** one that does not know the key ignores it in silence, and you think that you are safe.\n\n**And what does the server do?** With each key it keeps **what came with it** and **its answer**:\n\n| The key | The content | The server |\n| --- | --- | --- |\n| new | anything | does it, and keeps the answer |\n| known | the same | gives the old answer again, and does nothing |\n| known | **different** | says no: `409` or `422` |\n\nThe last line is what we promised you in the project of week 12: Reem added a gift box after the sending that got lost, and sent it with the same key. If the server gave the old answer again, the box would be lost in silence.\n\n**And when a `409` comes:** then the first order did arrive. Do not make a new key and send at once. Tell Reem: “Your last order arrived. Do you want to add the box?”\n\n**When is a new key made?** For a new order, after the last one worked. Or when the content changes **after a clear answer that it was not accepted**, such as a `422`.'),
      `import { BASE } from "./api.mjs";

const send = async (order, key) => {
  const response = await fetch(\`\${BASE}/orders\`, {
    method: "POST", headers: { "content-type": "application/json", ...(key && { "idempotency-key": key }) },
    body: JSON.stringify(order)
  });
  const data = await response.json();
  return \`\${response.status} \${data.id ?? data.error}\`;
};
const order = { name: "Reem", product: "house", bags: 2 };

console.log("no key  :", await send(order), "|", await send(order));           // two orders
const key = crypto.randomUUID();
console.log("one key :", await send(order, key), "|", await send(order, key));  // one order
console.log("changed :", await send({ ...order, bags: 3 }, key));`,
      B('وضعت `crypto.randomUUID()` داخل دالة الإرسال، فصار لكل محاولة مفتاح. المفتاح موجود، والحماية غائبة. يولد مع الطلب، وليس مع المحاولة.', 'You put `crypto.randomUUID()` inside the function that sends, so each try has a key of its own. The key is there, and the protection is not. It is born with the order, and not with the try.'), { node: 1 }),
    L(B('نماذج وملفات', 'Forms and files'),
      B('ليس كل جسم JSON. ثلاثة أنواع ستقابلها:\n\n| النوع | متى | في `fetch` |\n| --- | --- | --- |\n| JSON | معظم الـAPIs | `JSON.stringify(data)` مع `content-type` |\n| نموذج بسيط | خدمات أقدم، وطلب مفتاح الدخول غالباً | `new URLSearchParams(data)` |\n| نموذج فيه ملف | رفع صورة أو فاتورة | `new FormData()` |\n\n**وفي الأخيرين لا تكتب `content-type`.** ‏`fetch` تكتبه عنك. ومع `FormData` هذا ضروري: بين الأجزاء خط فاصل عشوائي، واسمه يأتي داخل `content-type`:\n\n```text\nmultipart/form-data; boundary=----formdata-undici-0224…\n```\n\nإن كتبت `"multipart/form-data"` بيدك غاب الفاصل، ولا يعرف الخادم أين ينتهي ملف ويبدأ آخر.\n\n**رفع صورة من صفحة:**\n\n```js\nconst data = new FormData();\ndata.append("order", "1001");\ndata.append("photo", input.files[0]);               // <input type="file">\nawait fetch(`${BASE}/photos`, { method: "POST", body: data });\n```\n\nأو `new FormData(form)` تأخذ النموذج كله. والملف يُرسل كما هو.\n\n**قبل الرفع افحص الحجم والنوع** من `file.size` و`file.type`، فالانتظار دقيقة ثم «الملف كبير» يغضب الناس. والخادم يرد بـ`413` إن كان أكبر من حده.\n\n**وإن كانت الخدمة تريد JSON فيه ملف،** يُحوّل الملف إلى نص اسمه base64، ويزيد حجمه نحو الثلث. استعمله حين تطلبه الوثائق فقط.',
        'Not each body is JSON. You will meet three kinds:\n\n| The kind | When | In `fetch` |\n| --- | --- | --- |\n| JSON | most APIs | `JSON.stringify(data)` with a `content-type` |\n| a plain form | older services, and mostly when you ask for a login key | `new URLSearchParams(data)` |\n| a form with a file | sending a picture or an invoice | `new FormData()` |\n\n**With the last two you write no `content-type`.** `fetch` writes it for you. With `FormData` you need that: between the parts there is a line made by chance, and its name is inside the `content-type`:\n\n```text\nmultipart/form-data; boundary=----formdata-undici-0224…\n```\n\nIf you write `"multipart/form-data"` by hand, the line is missing, and the server does not know where one file ends and the next begins.\n\n**Sending a picture from a page:**\n\n```js\nconst data = new FormData();\ndata.append("order", "1001");\ndata.append("photo", input.files[0]);               // <input type="file">\nawait fetch(`${BASE}/photos`, { method: "POST", body: data });\n```\n\nOr `new FormData(form)` takes the whole form. The file is sent as it is.\n\n**Check the size and the kind before you send,** from `file.size` and `file.type`. A minute of waiting and then “the file is too large” makes people angry. The server answers with `413` if it is over its limit.\n\n**If a service wants a file inside JSON,** the file is turned into a text called base64, which makes it about a third larger. Use it only when the documentation asks for it.'),
      `import { BASE } from "./api.mjs";

const echo = async options => (await fetch(\`\${BASE}/echo\`, { method: "POST", ...options })).json();

const plain = await echo({ body: new URLSearchParams({ name: "Abu Ali", note: "salt & pepper" }) });
console.log(plain.type, "|", plain.text);

const data = new FormData();
data.append("order", "1001");
data.append("photo", new Blob(["pretend this is a picture"], { type: "image/png" }), "bag.png");
const file = await echo({ body: data });
console.log(file.type.replace(/[0-9]{6,}/, "…"));

const wrong = await echo({ headers: { "content-type": "multipart/form-data" }, body: data });
console.log(wrong.type, "<- no boundary: the server cannot take it apart");`,
      B('نسخت سطر `content-type: application/json` من دالة أخرى إلى دالة رفع الصور. يصل الملف سليماً، ويقول الخادم إنه JSON تالف.', 'You copied the line `content-type: application/json` from another function into the one that sends pictures. The file arrives in good shape, and the server says that it is broken JSON.'), { node: 1 })
  ],
  practice: [
    P('شغّل `node api.mjs` في نافذة، ثم مثال الدرس الأول في أخرى، ثم افتح `/orders?page=5` في المتصفح.', 'Run `node api.mjs` in one window and the example of the first lesson in another. Then open `/orders?page=5` in the browser.', 'طلب ريم في آخر القائمة برقم `1048`. وبعد إغلاق الخادم وفتحه يختفي: المتجر في الذاكرة فقط.', 'The order of Reem is the last in the list, with the number `1048`. It is gone when you close the server and open it again: the shop is only in the memory.'),
    P('احذف `method: "POST"` من المثال الأول وشغّله.', 'Take `method: "POST"` out of the first example and run it.', '‏`TypeError: Request with GET/HEAD method cannot have body.`', '`TypeError: Request with GET/HEAD method cannot have body.`'),
    P('اكتب `patch` بأحرف صغيرة في مثال الأفعال بدل `PATCH`.', 'Write `patch` in small letters in the example about methods, in place of `PATCH`.', 'الرقم `400`، وتحذير من Node يقول إن `PATCH` هي الصحيحة.', 'The number `400`, and a warning from Node which says that `PATCH` is right.'),
    P('أرسل طلباً من الطرفية بلا أي برنامج. في PowerShell: `curl.exe -i -X POST http://localhost:3900/orders -d "x"`، وفي غيرها `curl` بالخيارات نفسها.', 'Send an order from the terminal with no program at all. In PowerShell: `curl.exe -i -X POST http://localhost:3900/orders -d "x"`, and elsewhere `curl` with the same options.', '‏`422` وثلاثة حقول غائبة. هكذا يستطيع أي شخص أن يتخطى فحص صفحتك.', '`422` and three fields that are missing. This is how anybody can get past the check of your page.'),
    P('في مثال الدفع مرة واحدة اطبع عدد الطلبات قبل وبعد (`total` من `/orders`).', 'In the example about paying once, print the number of orders before and after (`total` from `/orders`).', '‏`47` ثم `50`: اثنان بلا مفتاح، وواحد بالمفتاح، والمختلف لم يُنشأ.', '`47` and then `50`: two without a key, one with the key, and the different one was not made.'),
    P('في n8n افتح عقدة HTTP Request، واختر `POST`، ثم `Send Body`. انظر إلى القائمة `Body Content Type`.', 'In n8n open an HTTP Request node, choose `POST`, and then `Send Body`. Look at the list `Body Content Type`.', '‏`JSON` و`Form Urlencoded` و`Form-Data`: الأنواع الثلاثة في الدرس الأخير.', '`JSON`, `Form Urlencoded` and `Form-Data`: the three kinds of the last lesson.')
  ],
  drills: [
    D(B('هذه الدالة ترسل، والخادم يقول إن كل الحقول غائبة. فيها ثلاثة أخطاء. أصلحها، وأعد الرقم `id` من الجواب.', 'This function sends, and the server says that all fields are missing. It has three faults. Repair it, and return the `id` from the answer.'),
      `async function createOrder(order) {
  const response = await fetch("https://shop.example/orders", {
    method: "PUT",
    body: order
  });
  return response.id;
}`,
      { test: `let sent;
globalThis.fetch = async (url, options) => { sent = new Request(url, options); return Response.json({ id: 1048 }, { status: 201 }); };
expect(await createOrder({ name: "Reem", bags: 2 }), 1048, "the id");
expect(sent.method, "POST", "the method");
expect(sent.headers.get("content-type"), "application/json", "the content-type");
expect(await sent.text(), '{"name":"Reem","bags":2}', "the body");` },
      [B('إنشاء شيء جديد فعله `POST`.', 'To make a new thing, the method is `POST`.'), B('الجسم `JSON.stringify(order)`، ومعه `headers`. والرقم داخل `await response.json()`.', 'The body is `JSON.stringify(order)`, with `headers`. And the number is inside `await response.json()`.')],
      `async function createOrder(order) {
  const response = await fetch("https://shop.example/orders", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(order)
  });
  return (await response.json()).id;
}`),
    D(B('اكتب `placeErrors(fields, shown)`: تعيد `{ below, top }`. ‏`below` كائن فيه رسائل الحقول الظاهرة، و`top` مصفوفة نصوص `<الحقل>: <الرسالة>` لغيرها.', 'Write `placeErrors(fields, shown)`: it returns `{ below, top }`. `below` is an object with the messages of the fields that are shown, and `top` an array of texts `<field>: <message>` for the others.'),
      `function placeErrors(fields, shown) {
  return { below: fields, top: [] };
}`,
      { test: `expect(placeErrors({ name: "is missing", product: "is sold out", bags: "is too high" }, ["name", "bags"]), { below: { name: "is missing", bags: "is too high" }, top: ["product: is sold out"] }, "one is not shown");
expect(placeErrors({}, ["name"]), { below: {}, top: [] }, "no errors");` },
      [B('حلقة على `Object.entries(fields)`.', 'A loop over `Object.entries(fields)`.'), B('‏`shown.includes(field)` تقرر أين تذهب.', '`shown.includes(field)` decides where it goes.')],
      `function placeErrors(fields, shown) {
  const below = {}, top = [];
  for (const [field, why] of Object.entries(fields)) {
    if (shown.includes(field)) below[field] = why;
    else top.push(\`\${field}: \${why}\`);
  }
  return { below, top };
}`),
    D(B('كن أنت الخادم: أكمل `handle(key, order)`. مفتاح جديد: ينشئ الطلب ويعيد `{ status: 201, id }`. معروف بالمحتوى نفسه: الجواب القديم نفسه. معروف بمحتوى مختلف: `{ status: 409 }`.', 'Be the server: complete `handle(key, order)`. With a new key it makes the order and returns `{ status: 201, id }`. With a known key and the same content it gives the same old answer. With a known key and different content: `{ status: 409 }`.'),
      `const orders = [], keys = new Map();
function handle(key, order) {
  orders.push(order);
  return { status: 201, id: 1000 + orders.length };
}`,
      { test: `expect(handle("a", { bags: 2 }), { status: 201, id: 1001 }, "a new key");
expect(handle("a", { bags: 2 }), { status: 201, id: 1001 }, "the same again");
expect(handle("a", { bags: 3 }), { status: 409 }, "the same key with 3 bags");
expect(handle("b", { bags: 2 }), { status: 201, id: 1002 }, "another key");
expect(orders.length, 2, "orders that were made");` },
      [B('احفظ في `keys` كائناً فيه النص `JSON.stringify(order)` والجواب.', 'Keep an object in `keys` with the text `JSON.stringify(order)` and the answer.'), B('ابحث عن المفتاح أولاً، قبل `push`.', 'Look for the key first, before the `push`.')],
      `const orders = [], keys = new Map();
function handle(key, order) {
  const text = JSON.stringify(order), before = keys.get(key);
  if (before) return before.text === text ? before.answer : { status: 409 };
  orders.push(order);
  const answer = { status: 201, id: 1000 + orders.length };
  keys.set(key, { text, answer });
  return answer;
}`),
    D(B('اكتب `submit(order, tries)`: ترسل الطلب، وتعيد إن رمت `fetch` خطأ أو كان الرقم 503، حتى `tries` مرات، **بالمفتاح نفسه**. تعيد البيانات عند النجاح، وترمي خطأ بعد آخر محاولة أو مع أي رقم سيئ آخر. لا حاجة إلى انتظار هنا.', 'Write `submit(order, tries)`: it sends the order, and sends it again if `fetch` throws or the number is 503, up to `tries` times, **with the same key**. It returns the data when it works, and throws after the last try or with any other bad number. You need no wait here.'),
      `async function submit(order, tries) {
  const response = await fetch("https://shop.example/orders", {
    method: "POST",
    headers: { "content-type": "application/json", "idempotency-key": crypto.randomUUID() },
    body: JSON.stringify(order)
  });
  return response.json();
}`,
      { test: `if (!globalThis.crypto?.randomUUID) Object.defineProperty(globalThis, "crypto", { value: { randomUUID: () => "key-" + Math.random() }, configurable: true });
let keys, plan;
globalThis.fetch = async (url, options) => { const h = new Headers(options.headers), step = plan[Math.min(keys.length, plan.length - 1)]; keys.push(h.get("idempotency-key")); if (step === "cut") throw new TypeError("fetch failed"); return Response.json({ id: 7 }, { status: step }); };
const run = async (steps, tries) => { plan = steps; keys = []; let out; try { out = (await submit({ bags: 1 }, tries)).id; } catch { out = "error"; } return [out, keys.length, new Set(keys).size]; };
expect(await run(["cut", 503, 201], 4), [7, 3, 1], "cut, 503, 201 → [id, tries, different keys]");
expect(await run([201], 4), [7, 1, 1], "fine at once");
const first = keys[0]; await run([201], 4); assert(first && keys[0] !== first, "a new order needs a new key");
expect(await run([422], 4), ["error", 1, 1], "422 is not tried again");
expect(await run(["cut"], 3), ["error", 3, 1], "always cut, three tries");` },
      [B('المفتاح في متغير **قبل** الحلقة.', 'The key is in a variable **before** the loop.'), B('‏`try` حول `fetch` وحدها. في `catch`: إن كانت هذه آخر محاولة فارمِ، وإلا `continue`.', 'A `try` around the `fetch` alone. In the `catch`: throw if this was the last try, or else `continue`.')],
      `async function submit(order, tries) {
  const key = crypto.randomUUID();
  for (let n = 1; ; n += 1) {
    let response;
    try {
      response = await fetch("https://shop.example/orders", {
        method: "POST",
        headers: { "content-type": "application/json", "idempotency-key": key },
        body: JSON.stringify(order)
      });
    } catch (error) {
      if (n === tries) throw error;
      continue;
    }
    if (response.ok) return response.json();
    if (response.status !== 503 || n === tries) throw new Error(\`\${response.status} for the order\`);
  }
}`),
    D(B('اكتب `removeOrder(id)`: تحذف الطلب وتعيد `"removed"` مع 204، و`"was gone"` مع 404، وترمي خطأ فيه الرقم مع غيرهما. الجسم قد يكون فارغاً.', 'Write `removeOrder(id)`: it removes the order and returns `"removed"` with a 204 and `"was gone"` with a 404, and throws an error with the number for any other. The body may be empty.'),
      `async function removeOrder(id) {
  const response = await fetch("https://shop.example/orders/" + id);
  const data = await response.json();
  return data ? "removed" : "was gone";
}`,
      { test: `let asked;
globalThis.fetch = async (url, options = {}) => { asked = \`\${options.method ?? "GET"} \${url}\`; const id = String(url).split("/").pop(); return new Response(null, { status: { 1: 204, 2: 404, 3: 500 }[id] }); };
expect(await removeOrder(1), "removed", "204");
expect(asked, "DELETE https://shop.example/orders/1", "the question");
expect(await removeOrder(2), "was gone", "404");
let error; try { await removeOrder(3); } catch (e) { error = e; }
assert(error?.message.includes("500"), "a 500 is thrown with its number");` },
      [B('‏`{ method: "DELETE" }`، ولا تقرأ الجسم.', '`{ method: "DELETE" }`, and do not read the body.'), B('ابدأ بـ404، ثم `response.ok`، ثم `throw`.', 'Begin with the 404, then `response.ok`, and then the `throw`.')],
      `async function removeOrder(id) {
  const response = await fetch(\`https://shop.example/orders/\${id}\`, { method: "DELETE" });
  if (response.status === 404) return "was gone";
  if (!response.ok) throw new Error(\`\${response.status} for order \${id}\`);
  return "removed";
}`)
  ],
  code: [
    C(B('إرسال JSON بفعل وعنوان ومفتاح', 'Sending JSON with a method, an address and a key'), `// await sendJson("POST", url, order, { "idempotency-key": key })
export async function sendJson(method, url, data, headers = {}) {
  const response = await fetch(url, {
    method,
    headers: { ...(data !== undefined && { "content-type": "application/json" }), ...headers },
    body: data === undefined ? undefined : JSON.stringify(data)
  });
  const text = await response.text();
  if (!response.ok) throw Object.assign(new Error(\`\${response.status} \${method} \${url}: \${text.slice(0, 200)}\`), { status: response.status });
  return text === "" ? null : JSON.parse(text);
}`, { node: 1 })
  ],
  words: [
    W('body', 'البيانات التي يحملها السؤال أو الجواب', 'the data that a question or an answer carries', 'The order is in the body of the request.'),
    W('content type', 'نوع البيانات في الجسم', 'what kind of data is in the body', 'The content type is application/json.'),
    W('idempotent', 'تكراره لا يغيّر النتيجة', 'doing it twice has the effect of once', 'A removal is idempotent.'),
    W('conflict', 'تعارض مع ما هو موجود', 'a clash with what is there already', 'The server answers 409 for a conflict.'),
    W('upload', 'إرسال ملف إلى خادم', 'to send a file to a server', 'Check the size before the upload.'),
    W('form data', 'جسم فيه حقول وملفات', 'a body with fields and files', 'The picture goes in the form data.')
  ],
  read: [
    R('MDN: HTTP request methods', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods', 'جدول الأفعال، وأيها آمن للتكرار.', 'The table of methods, and which of them are safe to repeat.'),
    R('MDN: Using FormData Objects', 'https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Using_FormData_Objects', 'رفع ملف من نموذج، خطوة خطوة.', 'Sending a file from a form, step by step.')
  ],
  challenge: B('اكتب `import.mjs`: يقرأ ملف `new-orders.json` فيه عشرة طلبات، اثنان منها خاطئان، ويرسلها إلى المتجر. لكل طلب مفتاح محفوظ **في الملف نفسه** قبل الإرسال الأول، فتشغيل البرنامج مرتين لا يصنع عشرين طلباً. في النهاية يطبع ما أُنشئ وما رُفض وسبب كل حقل.',
        'Write `import.mjs`: it reads a file `new-orders.json` with ten orders, two of them wrong, and sends them to the shop. Each order has a key that is kept **in the file itself** before the first sending, so running the program twice does not make twenty orders. At the end it prints what was made, what was refused, and the reason for each field.'),
  quiz: [
    T(B('أي رقم يعني «أنشأته»، ومعه غالباً `location`؟', 'Which number means “I made it”, mostly with a `location`?'), ['201'], B('وهو نجاح مثل 200، فافحص بـ`response.ok` وليس بالمساواة.', 'It went well, as a 200 does, so check `response.ok` and do not compare with one number.'), {}),
    T(B('ماذا يصل إلى الخادم كجسم؟\n\n```js\nconst order = { bags: 2 };\nconsole.log(String(order));\n```', 'What gets to the server as the body?\n\n```js\nconst order = { bags: 2 };\nconsole.log(String(order));\n```'), ['[object Object]'], B('هكذا يصير الكائن نصاً بلا `JSON.stringify`، وتضيع البيانات.', 'This is how an object becomes a text without `JSON.stringify`, and the data are lost.'), {}),
    T(B('أي فعل يغيّر جزءاً من شيء موجود؟ اكتبه كما يجب أن يُكتب.', 'Which method changes a part of something that exists? Write it as it has to be written.'), ['PATCH'], B('بأحرف كبيرة، فـ`fetch` لا تصلح `patch` كما تصلح `post`.', 'In capital letters, as `fetch` does not repair `patch` as it does `post`.'), { cs: 1 }),
    Q(B('أرسلت الاسم، والخادم يقول إن الاسم غائب. ما أول ما تفحصه؟', 'You sent the name, and the server says that the name is missing. What do you look at first?'), [
      B('‏`content-type` في السؤال', 'the `content-type` of the question'),
      B('طول الاسم بالأحرف', 'how many letters the name has'),
      B('سرعة الشبكة عند العميل', 'the speed of the customer\'s network'),
      B('هل الاسم مسجل من قبل', 'whether the name is known already')
    ], B('بلا نوع يصل النص ولا يُقرأ كـJSON، فتبدو كل الحقول غائبة.', 'Without a type the text arrives but is not read as JSON, so all fields seem to be missing.')),
    Q(B('ترفع صورة بـ`FormData`. ماذا تكتب في `content-type`؟', 'You send a picture with `FormData`. What do you write as `content-type`?'), [
      B('لا شيء', 'nothing at all'),
      '`multipart/form-data`',
      '`application/json`',
      '`image/png`'
    ], B('‏`fetch` تكتبه ومعه الخط الفاصل بين الأجزاء. والذي تكتبه بيدك ينقصه الفاصل.', '`fetch` writes it, with the line between the parts. What you write by hand lacks that line.')),
    Q(B('حذفت الطلب، وضاع الجواب، فأعدت الحذف فجاء `404`. ماذا تقول؟', 'You removed an order, the answer got lost, you removed it again, and a `404` came. What do you say?'), [
      B('تم الحذف', 'it was removed'),
      B('فشل الحذف', 'the removal failed'),
      B('الرقم خطأ', 'the number is wrong'),
      B('يُعاد مرة ثالثة', 'try a third time')
    ], B('الهدف ألا يكون الطلب موجوداً، وهذا ما حدث. الحذف الأول نجح.', 'The aim was that the order is not there, and that is so. The first removal worked.')),
    Q(B('وصل `409` لأن المفتاح جاء بمحتوى مختلف. ما الذي تعرفه؟', 'A `409` came, as the key had different content. What do you know now?'), [
      B('الطلب الأول وصل', 'the first order arrived'),
      B('لم يصل أي طلب', 'no order arrived'),
      B('المفتاح انتهت مدته', 'the time of the key is over'),
      B('الخادم مشغول الآن', 'the server is busy now')
    ], B('الخادم يعرف المفتاح، فقد نفّذ الأول. اسأل العميل قبل أن ترسل شيئاً جديداً.', 'The server knows the key, so it did the first one. Ask the customer before you send anything new.')),
    Q(B('الصفحة تفحص النموذج جيداً. لماذا يفحص الخادم أيضاً؟', 'The page checks the form well. Why does the server check too?'), [
      B('يمكن الإرسال بلا الصفحة', 'one can send without the page'),
      B('الصفحة أبطأ في الحساب', 'a page is slower at sums'),
      B('‏JSON تغيّر القيم في الطريق', 'JSON changes the values on the way'),
      B('الخادم يصحح الإملاء', 'the server corrects the spelling')
    ], B('سطر `curl` واحد يكفي. فحص الصفحة راحة، وفحص الخادم حماية.', 'One line of `curl` is enough. The check in the page is comfort, and the one at the server is safety.')),
    O(B('رتّب حياة المفتاح مع طلب ضاع جوابه.', 'Put in order the life of the key of an order whose answer got lost.'), [
      B('يُصنع المفتاح', 'the key is made'),
      B('يُرسل الطلب', 'the order is sent'),
      B('يُنشأ الطلب عند الخادم', 'the server makes the order'),
      B('يضيع الجواب', 'the answer gets lost'),
      B('يُرسل مرة أخرى بالمفتاح نفسه', 'it is sent again with the same key'),
      B('يعود الجواب القديم', 'the old answer comes back')
    ], B('طلب واحد عند الخادم، مهما أعدنا الإرسال.', 'There is one order at the server, however often we send it.'))
  ]
};
