// JavaScript week 22, day 3 — Apps Script and the world: asking with UrlFetchApp, sending signed rows to n8n, receiving with doPost (no headers, always 200, versions), a column as a queue, cache and daily quotas.
// Checked against the Apps Script documentation on 2027-01-02. The examples run in google.mjs, a small model of our own; they were not run in a Google account.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الجدول وn8n يتكلمان', 'The sheet and n8n talk'),
  goal: B('تسأل خدمة من داخل الجدول وتقرأ جوابها ولو كان خطأ، وترسل كل صف موقّعاً ومرة واحدة، وتفتح باباً لا يدخله غريب، وتحسب حصتك قبل أن تنفد.',
        'You ask a service from inside the sheet and read its answer even if it is an error, send each row signed and once, open a door that no stranger gets through, and calculate your share before it is used up.'),
  learn: [
    L(B('اسأل موقعاً من داخل الجدول', 'Ask a website from inside the sheet'),
      B('سعر الصرف، وحالة الشحنة، ورصيد النقاط: كلها عند خدمات أخرى. ‏`UrlFetchApp.fetch` هي `fetch` هنا، مع أربعة فروق تفاجئ من جاء من Node.\n\n```js\nconst response = UrlFetchApp.fetch(url, {\n  method: "post",\n  contentType: "application/json",\n  payload: JSON.stringify(order),\n  headers: { Authorization: "Bearer " + token },\n  muteHttpExceptions: true,\n  timeoutSeconds: 30,\n});\nconst status = response.getResponseCode(), text = response.getContentText();\n```\n\n1. **لا `await`.** الجواب يأتي في السطر نفسه، والكود واقف.\n2. **‏`payload` كائن يعني نموذجاً**، لا JSON. ‏`{ pieces: 2 }` تخرج `pieces=2`. حوّله بنفسك، واكتب `contentType`.\n3. **رقم 400 وما فوق يرمي خطأ**، عكس `fetch` التي تعرفها. والجواب الذي فيه السبب يضيع أغلبه. ‏`muteHttpExceptions: true` تعيد لك الجواب، وعليك أن تسأل عن الرقم.\n4. **المهلة 360 ثانية** إن لم تقل شيئاً: كل الدقائق الست التي لك. قل `timeoutSeconds`.\n\n**وتأكد أنه JSON.** خدمة متعطلة تعيد صفحة HTML ومعها 200 أحياناً. اقرأ النص أولاً، ثم جرّب `JSON.parse`، وفي الخطأ ضع أول 80 حرفاً.\n\n**وعشرون سؤالاً؟** واحداً بعد آخر: عشرون ضعف الوقت. ‏`UrlFetchApp.fetchAll([…])` ترسلها معاً وتعيد الأجوبة **بالترتيب نفسه**. وكل واحد منها يحتاج `muteHttpExceptions` خاصة به، وإلا أسقط واحد فاشل الباقين.\n\n**ومعاً لا تعني بلا حد.** الخدمة الأخرى ترى مئة طلب في لحظة. أرسل عشرة في كل مرة.',
        'The exchange rate, the state of a parcel, the number of points: all of it is with other services. `UrlFetchApp.fetch` is the `fetch` in here, with four differences that surprise people who come from Node.\n\n```js\nconst response = UrlFetchApp.fetch(url, {\n  method: "post",\n  contentType: "application/json",\n  payload: JSON.stringify(order),\n  headers: { Authorization: "Bearer " + token },\n  muteHttpExceptions: true,\n  timeoutSeconds: 30,\n});\nconst status = response.getResponseCode(), text = response.getContentText();\n```\n\n1. **No `await`.** The answer comes on the same line, and the code stands still.\n2. **A `payload` that is an object means a form**, and not JSON. `{ pieces: 2 }` goes out as `pieces=2`. Turn it into a text yourself, and write the `contentType`.\n3. **A number of 400 and above throws an error**, unlike the `fetch` that you know. And most of the answer with the reason in it is lost. `muteHttpExceptions: true` gives you the answer, and it is up to you to ask for the number.\n4. **The time limit is 360 seconds** if you say nothing: that is all of your six minutes. Say `timeoutSeconds`.\n\n**And make sure that it is JSON.** A service that is down sometimes sends an HTML page with a 200. Read the text first, then try `JSON.parse`, and put the first 80 characters into the error.\n\n**And twenty questions?** One after the other takes twenty times as long. `UrlFetchApp.fetchAll([…])` sends them together and gives the answers **in the same order**. Each of them needs its own `muteHttpExceptions`, or one that fails takes the others with it.\n\n**And together does not mean without a limit.** The other service sees a hundred requests in one moment. Send ten at a time.'),
      `import { makeGoogle } from "./google.mjs";

const answer = ({ url, body, contentType }) => {
  if (url.endsWith("/form")) return { body: \`I got \${contentType.split("/")[1]}: \${body}\` };
  if (url.endsWith("/down")) return { body: "<!doctype html><title>We will be back soon</title>" };
  if (url.endsWith("/MK-2")) return { status: 404, body: { error: "MK-2 was never handed over to us" } };
  return { body: { state: "on the way" } };
};
const code = \`
function asJson(response) {
  const status = response.getResponseCode(), text = response.getContentText();
  let data; try { data = JSON.parse(text); } catch { throw new Error(status + ", and this is not JSON: " + text.slice(0, 40)); }
  if (status >= 400) throw new Error(status + ": " + (data.error || text.slice(0, 80)));
  return data;
}
function attempt(name, work) { try { console.log(name, work()); } catch (error) { console.log(name, "ERROR", error.message); } }
function look() {
  const SWIFT = "https://swift.test/", quiet = { muteHttpExceptions: true, timeoutSeconds: 30 };
  attempt("object: ", () => UrlFetchApp.fetch(SWIFT + "form", { method: "post", payload: { pieces: 2 } }).getContentText());
  attempt("json:   ", () => UrlFetchApp.fetch(SWIFT + "form", { method: "post", contentType: "application/json", payload: JSON.stringify({ pieces: 2 }) }).getContentText());
  attempt("loud:   ", () => UrlFetchApp.fetch(SWIFT + "MK-2").getContentText());
  attempt("quiet:  ", () => asJson(UrlFetchApp.fetch(SWIFT + "MK-2", quiet)).state);
  attempt("down:   ", () => asJson(UrlFetchApp.fetch(SWIFT + "down", quiet)).state);
  const start = Date.now(), numbers = ["MK-1", "MK-2", "MK-3"];
  const answers = UrlFetchApp.fetchAll(numbers.map(number => ({ url: SWIFT + number, ...quiet })));
  numbers.forEach((number, i) => attempt(number + ":   ", () => asJson(answers[i]).state));
  console.log("three together, on the clock of the model:", Date.now() - start, "ms");
}\`;
const google = makeGoogle({ answer });
google.run(code, "look");
console.log(google.logs.join("\\n"));`,
      B('كل طلب فيه كائن عادي في `payload`. والخدمة ردّت 200 دائماً، لأنها وجدت نموذجاً فارغاً فلم تحفظ شيئاً.', 'Each request had a plain object as its `payload`. The service always answered 200, for it found an empty form and saved nothing.'), { node: 1 }),
    L(B('من الجدول إلى n8n، ومعه توقيع', 'From the sheet to n8n, with a signature'),
      B('صف جديد في الجدول، ويجب أن يبدأ سير عمل في n8n. عنوان الـ webhook يعرفه كل من رآه مرة. فكيف يعرف n8n أن الطلب من جدولكم؟ كما في الأسبوع 18: **توقيع**.\n\n```js\nconst body = JSON.stringify(order), at = String(Date.now());\nconst bytes = Utilities.computeHmacSha256Signature(at + "." + body, secret, Utilities.Charset.UTF_8);\n```\n\nثلاثة أشياء مختلفة هنا:\n\n- **النتيجة قائمة أعداد من ‎-128 إلى 127**، لا نص. للحصول على الحروف الست عشرية المعروفة: ‏`bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("")`. من نسي `& 255` خرج له `-3f`.\n- **قل مجموعة الحروف**: ‏`Utilities.Charset.UTF_8`. بلا ذلك لا تقول الوثائق ماذا يحدث للحروف العربية، والطرف الآخر يحسب على UTF-8.\n- **وقّع النص الذي سترسله بعينه.** لا توقّع كائناً، ثم ترسل `JSON.stringify` أخرى.\n\n**وأين السر؟** ليس في الكود. الكود يُنسخ مع الجدول، ويراه كل من يستطيع تعديل الجدول. مكانه:\n\n**Project Settings ‏> Script Properties**، ثم `getScriptProperties().getProperty("N8N_SECRET")`.\n\nهذا أفضل، وليس مثالياً: **من يستطيع تعديل الجدول يستطيع تعديل الكود المربوط به، فيقرأ السر.** فأعطِ الناس حق التعديل بحساب، أو ضع الكود في ملف مستقل لا يفتحه إلا اثنان.\n\n**وإن كان السر غائباً؟** توقف ورسالة واضحة. ‏`null` تصير النص `"null"`، وتوقّع به كل شيء بلا خطأ.\n\n**وعنوانان، لا واحد:** في n8n عنوان للتجربة وآخر للعمل. ضع العنوان في Properties أيضاً، فلا تصل طلبات التجربة إلى المستودع.',
        'There is a new row in the sheet, and a workflow in n8n has to begin. Everybody who once saw the address of the webhook knows it. So how does n8n know that the request comes from your sheet? As in week 18: with a **signature**.\n\n```js\nconst body = JSON.stringify(order), at = String(Date.now());\nconst bytes = Utilities.computeHmacSha256Signature(at + "." + body, secret, Utilities.Charset.UTF_8);\n```\n\nThree things are different in here:\n\n- **The result is a list of numbers from -128 to 127**, and not a text. For the well-known hex letters: `bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("")`. Without the `& 255` you get things like `-3f`.\n- **Say the character set**: `Utilities.Charset.UTF_8`. Without it, the documentation does not say what happens to Arabic letters, and the other side calculates with UTF-8.\n- **Sign the very text that you will send.** Do not sign an object, and then send another `JSON.stringify`.\n\n**And where is the secret?** Not in the code. The code is copied along with the sheet, and is seen by all who may edit the sheet. Its place is:\n\n**Project Settings > Script Properties**, and then `getScriptProperties().getProperty("N8N_SECRET")`.\n\nThat is better, and not perfect: **whoever may edit the sheet may edit the code that is bound to it, and so can read the secret.** So be careful with the right to edit, or put the code into a file of its own that only two people can open.\n\n**And if the secret is missing?** Stop, with a clear message. A `null` becomes the text `"null"`, and signs everything without an error.\n\n**And there are two addresses, not one:** n8n has one for trying and one for real work. Put the address into the properties as well, so that the orders of a trial do not get to the warehouse.'),
      `import { createHmac } from "node:crypto";
import { makeGoogle } from "./google.mjs";

const code = \`
const hex_ = bytes => bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("");
function setting_(name) {
  const value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) throw new Error("the setting “" + name + "” is missing. Project Settings > Script Properties");
  return value;
}
function send(order) {
  const body = JSON.stringify(order), at = String(Date.now());
  const signature = hex_(Utilities.computeHmacSha256Signature(at + "." + body, setting_("N8N_SECRET"), Utilities.Charset.UTF_8));
  const response = UrlFetchApp.fetch(setting_("N8N_URL"), { method: "post", contentType: "application/json", payload: body, headers: { "X-Mokha-Time": at, "X-Mokha-Signature": signature }, muteHttpExceptions: true, timeoutSeconds: 30 });
  return response.getResponseCode();
}
function wrongHex() { return Utilities.computeHmacSha256Signature("a", "b").slice(0, 6).map(b => b.toString(16)).join(" "); }\`;
// what n8n does on the other side (week 18)
const answer = ({ body, headers }) => {
  const right = createHmac("sha256", "a-long-test-secret").update(\`\${headers["X-Mokha-Time"]}.\${body}\`).digest("hex");
  return { status: right === headers["X-Mokha-Signature"] ? 200 : 401 };
};
const settings = { N8N_URL: "https://n8n.mokha.test/webhook/orders", N8N_SECRET: "a-long-test-secret" };
const order = { order: "MK-1042", customer: "ريم", pieces: 2 };
console.log("signed:          ", makeGoogle({ answer, properties: settings }).run(code, "send", order));
console.log("with a wrong one:", makeGoogle({ answer, properties: { ...settings, N8N_SECRET: "guessed" } }).run(code, "send", order));
try { makeGoogle({ answer, properties: { N8N_URL: settings.N8N_URL } }).run(code, "send", order); } catch (error) { console.log("no secret:       ", error.message); }
console.log("without & 255:   ", makeGoogle().run(code, "wrongHex"));`,
      B('نسخوا الجدول لفرع جديد، وبقي السر مكتوباً في الكود. وصار عند عشرين شخصاً مفتاح المستودع.', 'They copied the sheet for a new branch, and the secret was still written in the code. So twenty people had the key to the warehouse.'), { node: 1 }),
    L(B('باب إلى الجدول', 'A door into the sheet'),
      B('والآن العكس: n8n يريد أن يكتب «شُحن» في الجدول. دالة اسمها `doPost` تصير باباً على الإنترنت، بعد أن تنشرها: **Deploy ‏> New deployment ‏> Web app**.\n\n```js\nfunction doPost(e) {\n  const message = JSON.parse(e.postData.contents);\n  …\n  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);\n}\n```\n\n**وهذا الباب غريب. خمس حقائق:**\n\n1. **لا ترى الـ headers.** لا يوجد مكان لها في `e`. فالتوقيع يجب أن يكون **داخل الجسم**.\n2. **الجواب دائماً 200.** لا تستطيع أن تقول 401 ولا 400. فقل `{ "ok": false, "error": … }`، وليسأل n8n عن `ok`، لا عن الرقم.\n3. **وإن رمى الكود خطأ** عاد إلى المرسل صفحة HTML. أمسك كل شيء.\n4. **الجواب يأتي بتحويل** إلى عنوان آخر. من يرسل يجب أن يتبع التحويل، وإلا رأى 302 فقط.\n5. **المنشور نسخة ثابتة.** غيّرت الكود وحفظت؟ العنوان `/exec` ما زال يعمل بالقديم، حتى تصنع **نسخة جديدة للنشر نفسه**: Manage deployments ‏> Edit ‏> New version. والعنوان `/dev` يعمل بآخر ما حفظت، لكن للمحررين وحدهم.\n\n**وإعدادان عند النشر:**\n\n- **Execute as: Me**: الكود يعمل باسمك وبصلاحياتك، أياً كان المرسل.\n- **Who has access: Anyone**: ‏n8n ليس عنده حساب Google يدخل به. ومعناها **أي إنسان** عنده العنوان.\n\nفالاثنان معاً يعنيان: غريب يشغّل كوداً بصلاحياتك. ولذلك التوقيع ليس زينة، ووقت الرسالة معه، فلا تُعاد رسالة قديمة.\n\n**وقائمة بيضاء لما يُكتب.** لا تكتب ما جاء كما جاء. ‏`state` واحدة من ثلاث، والطلب موجود في الجدول، ولا شيء غير ذلك.',
        'And now the other way round: n8n wants to write “sent” into the sheet. A function with the name `doPost` becomes a door on the internet, after you have published it: **Deploy > New deployment > Web app**.\n\n```js\nfunction doPost(e) {\n  const message = JSON.parse(e.postData.contents);\n  …\n  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);\n}\n```\n\n**And it is a strange door. Here are five facts:**\n\n1. **You do not see the headers.** There is no place for them in `e`. So the signature has to be **inside the body**.\n2. **The answer is always 200.** You can say neither 401 nor 400. So say `{ "ok": false, "error": … }`, and let n8n ask for `ok`, and not for the number.\n3. **And if the code throws an error**, the sender gets an HTML page. Catch everything.\n4. **The answer comes by way of a redirect** to another address. The sender has to follow it, or will see nothing but a 302.\n5. **What is published is a fixed version.** You changed the code and saved it? The address `/exec` still runs the old one, until you make **a new version for the same deployment**: Manage deployments > Edit > New version. The address `/dev` runs what you saved last, but for editors only.\n\n**And there are two settings when you publish:**\n\n- **Execute as: Me**: the code runs as you and with your rights, whoever sends something.\n- **Who has access: Anyone**: n8n has no Google account to sign in with. And it means **any person** who has the address.\n\nSo the two together mean: a stranger runs code with your rights. That is why the signature is no decoration, and why the time of the message goes with it, so that an old message cannot be sent again.\n\n**And have a list of what may be written.** Do not write what came as it came. The `state` is one of three, the order is in the sheet, and nothing else is accepted.'),
      `import { createHmac } from "node:crypto";
import { makeGoogle } from "./google.mjs";

const code = \`
const STATES = ["packed", "sent", "delivered"];
const say_ = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
const hex_ = bytes => bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("");
function doPost(e) {
  try {
    const { at, payload, signature } = JSON.parse(e.postData.contents), secret = PropertiesService.getScriptProperties().getProperty("SHEET_SECRET");
    if (!secret) throw new Error("the sheet has no secret yet");
    if (signature !== hex_(Utilities.computeHmacSha256Signature(at + "." + payload, secret, Utilities.Charset.UTF_8))) throw new Error("the signature is wrong");
    if (!(Math.abs(Date.now() - Number(at)) <= 5 * 60000)) throw new Error("the message is too old");
    const { order, state } = JSON.parse(payload);
    if (!STATES.includes(state)) throw new Error("an unknown state");
    const sheet = SpreadsheetApp.getActive().getSheetByName("Orders"), i = sheet.getDataRange().getValues().findIndex(row => row[0] === order);
    if (i < 1) throw new Error("no such order");
    sheet.getRange(i + 1, 2).setValue(state);
    return say_({ ok: true, order, state });
  } catch (error) { return say_({ ok: false, error: error.message }); }
}\`;
const now = new Date("2027-01-05T09:00:00Z"), google = makeGoogle({ now, properties: { SHEET_SECRET: "a-long-test-secret" }, sheets: { Orders: [["order", "state"], ["MK-1", "new"], ["MK-2", "new"]] } });
const pack = (data, { secret = "a-long-test-secret", minutes = 0 } = {}) => {                  // a Code node in n8n does this
  const payload = JSON.stringify(data), at = String(+now - minutes * 60_000);
  return { at, payload, signature: createHmac("sha256", secret).update(\`\${at}.\${payload}\`).digest("hex") };
};
for (const [name, message] of [["right", pack({ order: "MK-2", state: "sent" })], ["a stranger", pack({ order: "MK-1", state: "sent" }, { secret: "guess" })], ["an hour old", pack({ order: "MK-1", state: "sent" }, { minutes: 60 })], ["a formula", pack({ order: "MK-1", state: "=IMPORTXML(1)" })], ["no JSON", "hello"]]) {
  const { status, body } = google.post(code, message);
  console.log(name.padEnd(12), status, body);
}
console.log(JSON.stringify(google.grid("Orders")));`,
      B('أصلحوا الخطأ في الكود وحفظوه، وجرّبوه في المحرّر فنجح. وظل العنوان المنشور يعمل بالنسخة القديمة ثلاثة أسابيع.', 'They fixed the mistake in the code, saved it, and tried it in the editor, where it worked. The published address went on with the old version for three weeks.'), { node: 1 }),
    L(B('عمود واحد يصير طابوراً', 'One column becomes a queue'),
      B('تريد أن ترسل كل صف جديد إلى n8n **مرة واحدة**. والشبكة تنقطع، والكود يتوقف، وسامي يضغط الزر بيده. الجدول نفسه يكفي: عمود `sent` يقول أين وصل كل صف.\n\n| في العمود | المعنى |\n|---|---|\n| فارغ | لم يُرسل بعد |\n| وقت | وصل، في هذا الوقت |\n| `try 2: 503` | فشل مرتين، وسنحاول ثانية |\n| `stopped: 422` | لن نحاول. ينتظر إنساناً |\n\nموعد كل عشر دقائق: خذ أول عشرين صفاً فارغاً أو `try`، أرسلها، واكتب النتيجة **بعد كل واحد**.\n\n**ولماذا بعد كل واحد، والكتابة غالية؟** لأن الذي أُرسل لا يعود. لو انقطع الكود بعد عشر رسائل وقبل الكتابة، لأُرسلت العشر ثانية. هنا الأمان أغلى من السرعة.\n\n**وتبقى ثغرة واحدة:** وصلت الرسالة، وانقطع الكود قبل أن يكتب. لا يستطيع الجدول أن يسدّها. يسدّها الطرف الآخر: أرسل مع كل صف **مفتاحاً لا يتغير** (رقم الطلب)، وليقل n8n «رأيته من قبل» ولا يعمله مرتين. هذا مفتاح الأسبوع 14.\n\n**وأي فشل يُعاد؟**\n\n- ‏`429` و`5xx` وانقطاع الشبكة: نعم، في الموعد التالي.\n- ‏`400` و`401` و`422`: لا. لن يتغير الجواب بالإعادة. قف وأخبر إنساناً.\n- خمس محاولات؟ قف أيضاً.\n\n**والقفل حول الاختيار والإرسال كله؟** هنا نعم، بـ`tryLock(0)`: إن كان أحد يرسل فاخرج بهدوء. لا أحد ينتظر، فلا بأس أن يطول. والكود الذي يضيف الطلبات يأخذ قفلاً **آخر**: ‏`getDocumentLock`.',
        'You want to send each new row to n8n **once**. And the network breaks, the code is cut off, and Sami clicks the button by hand. The sheet itself is enough: a column `sent` says how far each row has got.\n\n| In the column | What it means |\n|---|---|\n| empty | not sent yet |\n| a time | it got there, at this time |\n| `try 2: 503` | it failed twice, and we will try again |\n| `stopped: 422` | we will not try again. It waits for a person |\n\nA trigger every ten minutes: take the first twenty rows that are empty or have a `try`, send them, and write the result **after each one**.\n\n**And why after each one, if writing is expensive?** Because what has been sent does not come back. If the code were cut off after ten messages and before the writing, the ten would go out again. Here safety is worth more than speed.\n\n**And one gap stays:** the message got there, and the code was cut off before it wrote. The sheet cannot close it. The other side closes it: send with each row **a key that never changes** (the order number), and let n8n say “I have seen this one” and not do it twice. That is the key of week 14.\n\n**And which failures are tried again?**\n\n- `429`, `5xx` and a broken network: yes, with the next trigger.\n- `400`, `401` and `422`: no. The answer will not change. Stop, and tell a person.\n- Five tries? Stop as well.\n\n**And a lock around the choosing and all of the sending?** In this case yes, with `tryLock(0)`: if somebody is sending, leave quietly. Nobody is waiting, so it may take long. And the code that adds orders takes **another** lock: `getDocumentLock`.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function nextState(before, status) {                                           // what the column says after a try
  if (status >= 200 && status < 300) return new Date();
  const tries = Number(/^try (\\\\d+)/.exec(before)?.[1] ?? 0) + 1;
  if (status !== 0 && status !== 429 && status < 500) return "stopped: " + status;
  return tries >= 5 ? "stopped: " + status + " after " + tries + " tries" : "try " + tries + ": " + status;
}
function sendNew() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(0)) return;                                                // somebody is on it
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders"), rows = sheet.getDataRange().getValues();
  const waiting = rows.map(([order, total, sent], i) => ({ row: i + 1, order, total, sent })).slice(1).filter(({ sent }) => sent === "" || /^try /.test(sent)).slice(0, 20);
  for (const { row, order, total, sent } of waiting) {
    let status = 0;
    try { status = UrlFetchApp.fetch("https://n8n.mokha.test/webhook/orders", { method: "post", contentType: "application/json", payload: JSON.stringify({ order, total }), headers: { "Idempotency-Key": order }, muteHttpExceptions: true, timeoutSeconds: 20 }).getResponseCode(); } catch (error) { console.warn(order, error.message); }
    sheet.getRange(row, 3).setValue(nextState(sent, status));
    SpreadsheetApp.flush();                                                    // now, and not at the end
  }
}\`;
const seen = new Map();
let round = 0;
const answer = ({ body, headers }) => {
  const { order } = JSON.parse(body), key = headers["Idempotency-Key"];
  if (order === "MK-2" && round < 3) return { status: 503 };
  if (order === "MK-3") return { status: 422 };
  if (order === "MK-4" && round === 1) { seen.set(key, 1); throw new Error("the network broke: the order was saved, and the answer got lost"); }
  seen.set(key, (seen.get(key) ?? 0) + 1);
  return { status: 200 };
};
const google = makeGoogle({ answer, now: new Date("2027-01-05T09:00:00Z"), sheets: { Orders: [["order", "total", "sent"], ["MK-1", 50, ""], ["MK-2", 92, ""], ["MK-3", 30, ""], ["MK-4", 60, ""]] } });
for (round = 1; round <= 4; round += 1) {
  google.run(code, "sendNew");
  console.log(\`round \${round}:\`, google.grid("Orders").slice(1).map(([order, , sent]) => \`\${order} \${sent instanceof Date || sent.toISOString ? "OK" : sent}\`).join(" | "));
}
console.log("requests:", google.requests.length, "| MK-4 got to n8n", seen.get("MK-4"), "times, with the same key");`,
      B('كتبوا «أُرسل» لكل الصفوف في آخر الكود. وانقطع مرة بعد 60 رسالة، فوصل إلى 60 زبوناً إشعاران.', 'They wrote “sent” into all rows at the end of the code. Once it was cut off after 60 messages, and 60 customers got two notices.'), { node: 1 }),
    L(B('لا تسأل مرتين، واعرف حصتك', 'Do not ask twice, and know your share'),
      B('كل صف يسأل عن سعر الصرف. 500 صف، و500 سؤال، والجواب نفسه.\n\n**الذاكرة المؤقتة** ‏`CacheService` تحفظ نصاً لمدة:\n\n```js\nconst cache = CacheService.getScriptCache();\nlet text = cache.get("rate");\nif (text === null) { text = …; cache.put("rate", text, 3600); }\n```\n\n- المدة بالثواني. من غير أن تقول: 600. والأطول 21600، أي ست ساعات.\n- القيمة حتى 100 كيلوبايت، ونص فقط.\n- **قد تختفي قبل وقتها.** هي للسرعة، لا للحفظ. ما لا تريد أن يضيع مكانه خلية أو Properties.\n- **لا تحفظ الفشل.** من حفظ صفحة الخطأ ساعة، كررها ساعة.\n\n**وللحساب حصة كل يوم.** من الوثائق (يناير 2027، وقد تتغير):\n\n| الشيء | حساب عادي | حساب عمل |\n|---|---|---|\n| مستلمو الرسائل | 100 | 1500 |\n| أسئلة `UrlFetchApp` | 20000 | 100000 |\n| وقت المواعيد | 90 دقيقة | 6 ساعات |\n| قراءة Properties وكتابتها | 50000 | 500000 |\n\n**الحصة للإنسان، لا للجدول.** عشرة جداول يشغلها حساب واحد تأخذ من الحصة نفسها. وعند نفادها ترمي الدالة خطأ، في منتصف ما كنت تعمل.\n\n**فاحسب قبل أن تبني:** 30 صفاً × كل دقيقة × 24 ساعة = 43200 سؤال. لا يكفي. كل عشر دقائق: 4320. يكفي.\n\n**وأسأل قبل أن ترسل:** ‏`MailApp.getRemainingDailyQuota()`. عندك 80 رسالة والباقي 50؟ لا تبدأ، أو أرسل الأهم أولاً. الأسوأ أن يصل إلى نصف الزبائن ولا تعرف أي نصف.',
        'Each row asks for the exchange rate. 500 rows, 500 questions, and the same answer.\n\n**The cache**, `CacheService`, keeps a text for a while:\n\n```js\nconst cache = CacheService.getScriptCache();\nlet text = cache.get("rate");\nif (text === null) { text = …; cache.put("rate", text, 3600); }\n```\n\n- The time is in seconds. If you say nothing: 600. The longest is 21600, which is six hours.\n- A value may have up to 100 kilobytes, and is a text only.\n- **It may be gone before its time.** It is there for speed, and not for keeping. What must not get lost belongs into a cell or into Properties.\n- **Do not keep a failure.** Whoever kept the error page for an hour repeated it for an hour.\n\n**And an account has a share for each day.** From the documentation (January 2027, and it may change):\n\n| What | A normal account | A work account |\n|---|---|---|\n| people who get a mail | 100 | 1,500 |\n| questions of `UrlFetchApp` | 20,000 | 100,000 |\n| time of all triggers | 90 minutes | 6 hours |\n| reading and writing Properties | 50,000 | 500,000 |\n\n**The share belongs to the person, and not to the sheet.** Ten sheets that run as one account take from the same share. And when it is used up, the function throws an error, in the middle of what you were doing.\n\n**So calculate before you build:** 30 rows × each minute × 24 hours = 43,200 questions. Not enough. Every ten minutes: 4,320. Enough.\n\n**And ask before you send:** `MailApp.getRemainingDailyQuota()`. You have 80 messages, and 50 are left? Do not begin, or send the most important ones first. The worst is that half of the customers get it, and you do not know which half.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function cached_(key, seconds, work) {
  const cache = CacheService.getScriptCache(), known = cache.get(key);
  if (known !== null) return JSON.parse(known);
  const value = work();                                   // if this throws, nothing is kept
  cache.put(key, JSON.stringify(value), seconds);
  return value;
}
function rate() {
  return cached_("rate", 3600, () => {
    const response = UrlFetchApp.fetch("https://rates.test/usd", { muteHttpExceptions: true });
    if (response.getResponseCode() !== 200) throw new Error("no rate today: " + response.getResponseCode());
    return JSON.parse(response.getContentText()).sar;
  });
}
function fiveHundred() { let sum = 0; for (let i = 0; i < 500; i += 1) sum += rate(); return sum; }
function tell(people) {
  const left = MailApp.getRemainingDailyQuota();
  if (left < people.length) throw new Error("only " + left + " mails are left today, and there are " + people.length + " people. Nothing was sent");
  for (const one of people) MailApp.sendEmail(one, "New prices", "…");
  return people.length + " sent";
}\`;
let down = true;
const google = makeGoogle({ mailsLeft: 50, answer: () => (down ? { status: 503 } : { body: { sar: 3.75 } }) });
try { google.run(code, "rate"); } catch (error) { console.log(error.message); }
down = false;
console.log("500 rows:", google.run(code, "fiveHundred"), "| questions in all:", google.calls.fetch);
google.clock.time += 3601_000;
google.run(code, "rate");
console.log("an hour later:", google.calls.fetch);
const people = n => Array.from({ length: n }, (_, i) => \`c\${i}@mokha.test\`);
for (const n of [80, 30, 30]) try { console.log(google.run(code, "tell", people(n))); } catch (error) { console.log(error.message); }
console.log("30 rows each minute:", 30 * 60 * 24, "| every ten minutes:", 30 * 6 * 24);`,
      B('أرسلوا عرض العيد إلى 140 زبوناً من حساب عادي. توقف بعد المئة، فأعادوه غداً من البداية.', 'They sent the offer for the feast to 140 customers from a normal account. It stopped after a hundred, and the next day they began again from the top.'), { node: 1 })
  ],
  practice: [
    P('خذ سعراً من خدمة عامة بلا مفتاح واكتبه في خلية مع وقته. جرّب `contentType` ناقصة في طلب POST.', 'Take a rate from a public service without a key, and write it into a cell with its time. Try a POST with the `contentType` left out.', 'ما الذي وصل إلى الطرف الآخر؟', 'What got to the other side?'),
    P('ضع سراً في Script Properties، ثم انسخ الجدول. ابحث عن السر في النسخة.', 'Put a secret into the Script Properties, and then copy the sheet. Look for the secret in the copy.', 'هل ذهب الكود معها؟ وهل ذهب السر؟', 'Did the code go along? And did the secret?'),
    P('انشر `doGet` تعيد رقماً. غيّر الرقم، واحفظ، وافتح `/exec` ثم `/dev`.', 'Publish a `doGet` that returns a number. Change the number, save it, and open `/exec` and then `/dev`.', 'متى يتغير الأول؟', 'When does the first one change?'),
    P('أرسل إلى عنوانك طلباً بـ`curl`، مرة بـ`-L` ومرة بدونها.', 'Send a request to your address with `curl`, once with `-L` and once without it.', 'ماذا ترى حين لا يتبع التحويل؟', 'What do you see if it does not follow the redirect?'),
    P('في مثال الطابور، اجعل MK-2 ترد 503 دائماً، وشغّل ست جولات.', 'In the example of the queue, let MK-2 always answer 503, and run six rounds.', 'في أي جولة توقفت المحاولات؟ وماذا كُتب؟', 'In which round did the tries stop? And what was written?'),
    P('احسب حصة جدولك: كم سؤالاً ورسالة ودقيقة في اليوم؟', 'Calculate the share of your sheet: how many questions, messages and minutes a day?', 'أي رقم أقرب إلى حده؟', 'Which number is closest to its limit?')
  ],
  drills: [
    D(B('اكتب `toHex(bytes)`: قائمة أعداد من ‎-128 إلى 127 إلى نص ست عشري بحروف صغيرة. و`fromHex(text)` عكسها.', 'Write `toHex(bytes)`: a list of numbers from -128 to 127 becomes a hex text in small letters. And `fromHex(text)` does the opposite.'),
      `function toHex(bytes) {
  return bytes.map(b => b.toString(16)).join("");
}
function fromHex(text) {
  return text.match(/../g).map(pair => parseInt(pair, 16));
}`,
      { test: `expect(toHex([0, 1, 15, 16, 127, -128, -1]), "00010f107f80ff", "two letters for each, and no minus"); expect(fromHex("00010f107f80ff"), [0, 1, 15, 16, 127, -128, -1], "back"); expect(toHex([]), "", "nothing"); expect(fromHex(""), [], "nothing, back"); expect(fromHex("FF"), [-1], "capital letters");
const all = Array.from({ length: 256 }, (_, i) => i - 128); expect(fromHex(toHex(all)), all, "all 256, there and back");` },
      [B('‏`(b & 255)` تجعل ‎-1 عدد 255. ثم `padStart(2, "0")`.', '`(b & 255)` makes 255 out of -1. Then `padStart(2, "0")`.'), B('في العكس: إن كان العدد 128 أو أكثر فاطرح 256. و`match` تعيد `null` لنص فارغ.', 'The other way: if the number is 128 or more, take 256 away. And `match` returns `null` for an empty text.')],
      `function toHex(bytes) {
  return bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("");
}
function fromHex(text) {
  return (text.match(/../g) ?? []).map(pair => parseInt(pair, 16)).map(n => (n > 127 ? n - 256 : n));
}`),
    D(B('اكتب `readAnswer(status, text)`: أعد `{ ok: true, data }` أو `{ ok: false, again, error }`. ليس JSON: فشل يُعاد، وفي `error` الرقم وأول 40 حرفاً. ‏`429` و500 فأكثر: يُعاد. و4xx غيرها: لا يُعاد. وفي JSON الفاشل خذ الرسالة من `error` أو `message` (نص)، وإلا فالرقم.', 'Write `readAnswer(status, text)`: return `{ ok: true, data }` or `{ ok: false, again, error }`. Not JSON: a failure to be tried again, with the number and the first 40 characters in `error`. `429` and 500 or more: again. Other 4xx: not again. In a JSON that failed take the message from `error` or `message` (a text), or else the number.'),
      `function readAnswer(status, text) {
  const data = JSON.parse(text);
  if (status === 200) return { ok: true, data };
  return { ok: false, again: status >= 500, error: data.error };
}`,
      { test: `expect(readAnswer(200, '{"a":1}'), { ok: true, data: { a: 1 } }, "fine"); expect(readAnswer(201, "null"), { ok: true, data: null }, "201, and null is JSON"); expect(readAnswer(422, '{"message":"no stock"}'), { ok: false, again: false, error: "no stock" }, "422 with a message"); expect(readAnswer(429, '{"error":"slow down"}'), { ok: false, again: true, error: "slow down" }, "429");
const page = readAnswer(200, "<!doctype html><title>We will be back very soon, please wait</title>"); expect([page.ok, page.again], [false, true], "an HTML page with a 200"); assert(page.error.includes("200") && page.error.includes("<!doctype html>") && !page.error.includes("please wait"), \`the message was “\${page.error}”\`);
const odd = readAnswer(503, '{"error":{"code":7}}'); expect([odd.again, typeof odd.error, odd.error.includes("503")], [true, "string", true], "the error is an object"); expect(readAnswer(400, "null").again, false, "a null that failed"); expect(readAnswer(502, "").again, true, "an empty answer");` },
      [B('‏`try { data = JSON.parse(text); } catch { return … }` أولاً.', 'First `try { data = JSON.parse(text); } catch { return … }`.'), B('الرسالة: ‏`[data?.error, data?.message].find(one => typeof one === "string") ?? String(status)`.', 'The message: `[data?.error, data?.message].find(one => typeof one === "string") ?? String(status)`.')],
      `function readAnswer(status, text) {
  let data;
  try { data = JSON.parse(text); } catch { return { ok: false, again: true, error: \`\${status}, and this is not JSON: \${text.slice(0, 40)}\` }; }
  if (status >= 200 && status < 300) return { ok: true, data };
  return { ok: false, again: status === 429 || status >= 500, error: [data?.error, data?.message].find(one => typeof one === "string") ?? String(status) };
}`),
    D(B('اكتب `checkMessage(text, { now, sign, orders, states })`: افتح الظرف `{ at, payload, signature }` بالترتيب: JSON صحيح، ثم التوقيع `sign(at + "." + payload)`، ثم العمر (5 دقائق إلى أي جهة)، ثم `payload` نفسها: ‏`order` موجود في `orders`، و`state` في `states`. أعد `{ ok: true, order, state }` أو `{ ok: false, error }` بكلمة واحدة: `json`، `signature`، `time`، `order`، `state`.', 'Write `checkMessage(text, { now, sign, orders, states })`: open the envelope `{ at, payload, signature }` in this order: right JSON, then the signature `sign(at + "." + payload)`, then its age (5 minutes either way), and then the `payload` itself: `order` is in `orders`, and `state` is in `states`. Return `{ ok: true, order, state }`, or `{ ok: false, error }` with one word: `json`, `signature`, `time`, `order`, `state`.'),
      `function checkMessage(text, { now, sign, orders, states }) {
  const { at, payload, signature } = JSON.parse(text);
  const { order, state } = JSON.parse(payload);
  if (now - at > 300000) return { ok: false, error: "time" };
  if (signature !== sign(at + "." + payload)) return { ok: false, error: "signature" };
  return { ok: true, order, state };
}`,
      { test: `const sign = text => "s" + [...text].reduce((n, letter) => (n * 31 + letter.charCodeAt(0)) % 1000003, 7), now = 1_000_000_000, room = { now, sign, orders: ["MK-1"], states: ["sent"] };
const pack = (data, at = String(now)) => { const payload = typeof data === "string" ? data : JSON.stringify(data); return { at, payload, signature: sign(at + "." + payload) }; }, go = message => checkMessage(typeof message === "string" ? message : JSON.stringify(message), room), good = { order: "MK-1", state: "sent" };
expect(go(pack(good)), { ok: true, order: "MK-1", state: "sent" }, "right"); for (const [message, error, label] of [["hello", "json", "no JSON"], ["null", "json", "null"], ["5", "signature", "a number has no signature"], [{ ...pack(good), payload: JSON.stringify({ order: "MK-1", state: "x" }) }, "signature", "changed on the way"], [{}, "signature", "an empty one"], [pack(good, String(now - 300001)), "time", "too old"], [pack(good, String(now + 300001)), "time", "from the future"], [pack(good, "soon"), "time", "no time at all"], [pack("oops"), "json", "the inner text is no JSON"], [pack({ order: "MK-9", state: "sent" }), "order", "an unknown order"], [pack({ order: "MK-1", state: "=1" }), "state", "an unknown state"]]) expect(go(message), { ok: false, error }, label);
expect(go(pack(good, String(now - 300000))).ok, true, "exactly five minutes"); expect(go({ ...pack("oops"), signature: "x" }).error, "signature", "the payload is not read before the signature was checked"); expect(go({ ...pack(good), extra: 1 }).ok, true, "more fields in the envelope");` },
      [B('دالة صغيرة: ‏`const json = text => { try { return JSON.parse(text); } catch { return null; } }`. و`null` هي `json`.', 'A small function: `const json = text => { try { return JSON.parse(text); } catch { return null; } }`. A `null` means `json`.'), B('العمر: ‏`!(Math.abs(now - Number(at)) <= 300000)`. هكذا تسقط `NaN` أيضاً.', 'The age: `!(Math.abs(now - Number(at)) <= 300000)`. That way a `NaN` fails too.')],
      `function checkMessage(text, { now, sign, orders, states }) {
  const json = one => { try { return JSON.parse(one); } catch { return null; } }, no = error => ({ ok: false, error });
  const envelope = json(text);
  if (envelope === null) return no("json");
  const { at, payload, signature } = envelope;
  if (signature === undefined || signature !== sign(\`\${at}.\${payload}\`)) return no("signature");
  if (!(Math.abs(now - Number(at)) <= 300_000)) return no("time");
  const data = json(payload);
  if (data === null) return no("json");
  if (!orders.includes(data.order)) return no("order");
  if (!states.includes(data.state)) return no("state");
  return { ok: true, order: data.order, state: data.state };
}`),
    D(B('اكتب `nextState(before, status, now)`: ‏2xx تعيد `now`. ‏0 (الشبكة) و429 و5xx: ‏`"try N: status"` وN يزيد عما في `before`، وفي المحاولة الخامسة `"stopped: status"`. وغيرها `"stopped: status"` فوراً.', 'Write `nextState(before, status, now)`: 2xx returns `now`. 0 (the network), 429 and 5xx: `"try N: status"`, with an N that is one more than in `before`, and with the fifth try `"stopped: status"`. All else is `"stopped: status"` at once.'),
      `function nextState(before, status, now) {
  if (status === 200) return now;
  const tries = Number(before[4]) + 1;
  return status >= 500 ? \`try \${tries}: \${status}\` : \`stopped: \${status}\`;
}`,
      { test: `expect(nextState("", 200, "T"), "T", "fine"); expect(nextState("try 2: 503", 202, "T"), "T", "fine in the end, with 202"); expect(nextState("", 503, "T"), "try 1: 503", "the first try"); expect(nextState("try 1: 503", 0, "T"), "try 2: 0", "the network"); expect(nextState("try 3: 0", 429, "T"), "try 4: 429", "too many questions");
expect(nextState("try 4: 503", 500, "T"), "stopped: 500", "the fifth"); expect(nextState("try 12: 503", 500, "T"), "stopped: 500", "a number with two digits"); expect(nextState("", 422, "T"), "stopped: 422", "it will not get better"); expect(nextState("try 1: 503", 401, "T"), "stopped: 401", "401"); expect(nextState("", 302, "T"), "stopped: 302", "a redirect");` },
      [B('‏`/^try (\\d+)/.exec(before)?.[1] ?? 0`.', '`/^try (\\d+)/.exec(before)?.[1] ?? 0`.'), B('شرطان لـ`try`: الرقم من النوع الذي يُعاد، والمحاولات أقل من خمس.', 'Two conditions for a `try`: the number is of the kind that is tried again, and there are fewer than five tries.')],
      `function nextState(before, status, now) {
  if (status >= 200 && status < 300) return now;
  const tries = Number(/^try (\\d+)/.exec(before)?.[1] ?? 0) + 1;
  const again = status === 0 || status === 429 || status >= 500;
  return again && tries < 5 ? \`try \${tries}: \${status}\` : \`stopped: \${status}\`;
}`),
    D(B('اكتب `makeCached({ get, put })`: أعد `cached(key, seconds, work)`. القيمة أي شيء يقبله JSON، ومنه `0` و`null` و`false`. لا تحفظ إن رمت `work`. ولا تحفظ نصاً أطول من `100000` حرف، لكن أعد القيمة. ونص تالف في الذاكرة كأنه غير موجود. والمدة لا تزيد عن 21600.', 'Write `makeCached({ get, put })`: return `cached(key, seconds, work)`. The value is anything that JSON takes, such as `0`, `null` and `false`. Keep nothing if `work` throws. Do not keep a text longer than `100000` characters, but return the value. A broken text in the cache counts as not there. The time is never more than 21600.'),
      `const makeCached = ({ get, put }) => (key, seconds, work) => {
  const known = get(key);
  if (known) return known;
  const value = work();
  put(key, value, seconds);
  return value;
};`,
      { test: `function room(start = {}) { const store = new Map(Object.entries(start)), log = []; return { store, log, cached: makeCached({ get: key => store.get(key) ?? null, put: (key, value, seconds) => { if (typeof value !== "string") throw new Error("only texts can be kept"); store.set(key, value); log.push(seconds); } }) }; }
for (const value of [{ sar: 3.75 }, 0, null, false, "", [1]]) { const { cached } = room(); let times = 0; const work = () => { times += 1; return value; }; expect([cached("k", 60, work), cached("k", 60, work), times], [value, value, 1], \`kept: \${JSON.stringify(value)}\`); }
{ const { cached, store } = room(); let message = ""; try { cached("k", 60, () => { throw new Error("503"); }); } catch (error) { message = error.message; } expect([message, store.size], ["503", 0], "a failure is not kept"); }
{ const { cached, store } = room(); expect(cached("k", 60, () => "x".repeat(100001)).length, 100001, "a long value comes back"); expect(store.size, 0, "and is not kept"); } expect(room({ k: "{oops" }).cached("k", 60, () => 5), 5, "a broken text"); { const { cached, log } = room(); cached("a", 99999, () => 1); cached("b", 60, () => 1); expect(log, [21600, 60], "the time"); }` },
      [B('السؤال `known !== null`، والقيمة من `JSON.parse`.', 'The question is `known !== null`, and the value comes from `JSON.parse`.'), B('‏`try { return JSON.parse(known); } catch { }` ثم أكمل كأنها غير موجودة.', '`try { return JSON.parse(known); } catch { }`, and then go on as if it were not there.')],
      `const makeCached = ({ get, put }) => (key, seconds, work) => {
  const known = get(key);
  if (known !== null) { try { return JSON.parse(known); } catch { /* a broken text: work it out again */ } }
  const value = work(), text = JSON.stringify(value);
  if (text.length <= 100_000) put(key, text, Math.min(seconds, 21_600));
  return value;
};`)
  ],
  code: [
    C(B('web.gs: السؤال، والإرسال الموقّع، والباب الداخل', 'web.gs: asking, sending with a signature, and the door in'), `// web.gs. Settings in Script Properties: N8N_URL, N8N_SECRET (from the sheet to n8n), SHEET_SECRET (from n8n to the sheet)

const hex_ = bytes => bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("");
const sign_ = (text, secret) => hex_(Utilities.computeHmacSha256Signature(text, secret, Utilities.Charset.UTF_8));
function setting_(name) {
  const value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) throw new Error(\`The setting “\${name}” is missing. Project Settings > Script Properties\`);
  return value;
}
// returns { status, data }. status 0: the network broke. Never throws because of the other side
function ask_(url, { method = "get", body, headers = {}, seconds = 30 } = {}) {
  try {
    const response = UrlFetchApp.fetch(url, { method, headers, muteHttpExceptions: true, timeoutSeconds: seconds, ...(body !== undefined && { contentType: "application/json", payload: body }) });
    const text = response.getContentText();
    let data = null; try { data = JSON.parse(text); } catch { /* an HTML page, or nothing */ }
    return { status: response.getResponseCode(), data, text: text.slice(0, 200) };
  } catch (error) { return { status: 0, data: null, text: error.message }; }
}
function sendToN8n_(key, data) {
  const body = JSON.stringify(data), at = String(Date.now());
  return ask_(setting_("N8N_URL"), { method: "post", body, headers: { "Idempotency-Key": key, "X-Mokha-Time": at, "X-Mokha-Signature": sign_(\`\${at}.\${body}\`, setting_("N8N_SECRET")) } });
}
// n8n sends { at, payload, signature }: the payload is a text, and signature = hex HMAC-SHA256 of at + "." + payload. Ask for "ok" in the answer: the number is always 200
function doPost(e) {
  let answer;
  try {
    const { at, payload, signature } = JSON.parse(e.postData.contents);
    if (signature !== sign_(\`\${at}.\${payload}\`, setting_("SHEET_SECRET"))) throw new Error("the signature is wrong");
    if (!(Math.abs(Date.now() - Number(at)) <= 300_000)) throw new Error("the message is too old");
    answer = { ok: true, ...receive(JSON.parse(payload)) };              // receive(): yours. It checks each field, and throws if one is wrong
  } catch (error) { console.error(error.stack || error.message); answer = { ok: false, error: error.message }; }
  return ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON);
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('web app deployment', 'نشر الكود ليصير له عنوان على الإنترنت', 'publishing the code so that it has an address on the internet', 'A new version of the web app deployment keeps its address.'),
    W('form payload', 'جسم على شكل نموذج: ‏name=value', 'a body in the form of name=value', 'An object becomes a form payload.'),
    W('envelope', 'رسالة حولها وقتها وتوقيعها', 'a message with its time and signature around it', 'The envelope has a signature inside the body.'),
    W('sent column', 'عمود يقول أين وصل كل صف', 'a column that says how far each row has got', 'An empty cell in the sent column waits for its turn.'),
    W('remaining quota', 'ما بقي من حصة اليوم', 'what is left of the share of the day', 'Ask for the remaining quota before you write to 80 people.'),
    W('signed byte', 'عدد من ‎-128 إلى 127', 'a number from -128 to 127', 'A signed byte of -1 is ff in hex.')
  ],
  read: [
    R('Apps Script: UrlFetchApp', 'https://developers.google.com/apps-script/reference/url-fetch/url-fetch-app', 'اقرأ جدول الخيارات، ولا سيما ما يحدث حين لا تكتبها.', 'Read the table of options, above all what happens if you leave them out.'),
    R('Apps Script: web apps', 'https://developers.google.com/apps-script/guides/web', 'انظر إلى حقول `e`، وتأكد بنفسك: لا مكان للـ headers.', 'Look at the fields of `e`, and see for yourself: there is no place for headers.')
  ],
  challenge: B('اربط جدولاً بـ n8n في الاتجاهين. من الجدول: كل صف جديد في `Orders` يصل إلى webhook موقّعاً، مرة واحدة، وعمود `sent` يقول أين وصل. ومن n8n: كل ساعة رسالة فيها حالات عشرين طلباً دفعة واحدة (لا عشرون رسالة)، موقّعة داخل الجسم، فتُكتب في الجدول بكتابة واحدة. ماذا تفعل إن كان واحد من العشرين غير معروف: ترفض الكل، أم تكتب التسعة عشر وتقول أيها فشل؟ اختر، واكتب السبب. جرّب كل شيء في `google.mjs` أولاً، ومنه: توقيع خاطئ، ورسالة عمرها ساعة، والرسالة نفسها مرتين، وشبكة تنقطع بعد أن وصل الطلب.',
        'Connect a sheet with n8n in both directions. From the sheet: each new row in `Orders` gets to a webhook with a signature, once, and a column `sent` says how far it got. From n8n: each hour one message with the states of twenty orders at once (and not twenty messages), signed inside the body, which goes into the sheet with one write. What do you do if one of the twenty is unknown: refuse all of them, or write the nineteen and say which one failed? Choose, and write down why. Try everything in `google.mjs` first, among it: a wrong signature, a message that is an hour old, the same message twice, and a network that breaks after the order got there.'),
  quiz: [
    T(B('بايت من التوقيع. ماذا يُطبع؟\n\n```js\nconst b = -1;\nconsole.log(b.toString(16), (b & 255).toString(16));\n```', 'One byte of a signature. What is printed?\n\n```js\nconst b = -1;\nconsole.log(b.toString(16), (b & 255).toString(16));\n```'), ['-1 ff'], B('القائمة من Google فيها أعداد سالبة. ‏`& 255` تعيدها بين 0 و255.', 'The list from Google has negative numbers in it. `& 255` brings them back between 0 and 255.'), {}),
    T(B('‏`null` من Properties. ماذا يُطبع؟\n\n```js\nconst secret = null;\nconsole.log(("key:" + secret).length, Boolean(secret));\n```', 'A `null` from Properties. What is printed?\n\n```js\nconst secret = null;\nconsole.log(("key:" + secret).length, Boolean(secret));\n```'), ['8 false'], B('صارت النص `null` من أربعة حروف، ووقّعت به بلا خطأ. اسأل قبل أن تستعمله.', 'It became the text `null` with four letters, and signed without an error. Ask before you use it.'), {}),
    T(B('30 صفاً كل دقيقة. كم سؤالاً في اليوم؟\n\n```js\nconst perDay = 30 * 60 * 24;\nconsole.log(perDay, perDay <= 20000);\n```', '30 rows each minute. How many questions is that in a day?\n\n```js\nconst perDay = 30 * 60 * 24;\nconsole.log(perDay, perDay <= 20000);\n```'), ['43200 false'], B('الحصة 20000 لحساب عادي. كل عشر دقائق تصير 4320.', 'The share is 20,000 for a normal account. Every ten minutes it becomes 4,320.'), {}),
    Q(B('‏`payload: { pieces: 2 }` بلا `contentType`. ماذا يصل؟', '`payload: { pieces: 2 }` without a `contentType`. What gets there?'), [
      '`pieces=2`',
      '`{"pieces":2}`',
      '`[object Object]`',
      B('لا شيء: يرمي خطأ', 'nothing: it throws an error')
    ], B('كائن في `payload` يعني نموذجاً. لـJSON حوّله بنفسك واكتب النوع.', 'An object in `payload` means a form. For JSON turn it into a text yourself, and write the type.')),
    Q(B('كيف يعرف n8n أن `doPost` رفضت رسالته؟', 'How does n8n know that `doPost` refused its message?'), [
      B('من حقل `ok` في الجواب', 'from the field `ok` in the answer'),
      B('من الرقم 401', 'from the number 401'),
      B('من header في الجواب', 'from a header of the answer'),
      B('لا يصل جواب أصلاً', 'no answer comes at all')
    ], B('لا تستطيع الدالة أن تختار الرقم. فالحقيقة يجب أن تكون في الجسم.', 'The function cannot choose the number. So the truth has to be in the body.')),
    Q(B('لماذا التوقيع داخل الجسم في الرسائل القادمة إلى الجدول؟', 'Why is the signature inside the body of messages to the sheet?'), [
      B('لأن `e` لا تحمل الـ headers', 'because `e` has no headers in it'),
      B('لأنه أسرع في الحساب', 'because it is faster to calculate'),
      B('لأن n8n لا يرسل headers', 'because n8n sends no headers'),
      B('لأن Google يحذف الجسم الموقّع', 'because Google drops a signed body')
    ], B('ما لا تراه لا تستطيع أن تفحصه. فالوقت والتوقيع يأتيان مع الرسالة نفسها.', 'You cannot check what you do not see. So the time and the signature come with the message itself.')),
    Q(B('أصلحت الكود وحفظته، و`/exec` ما زال يخطئ. لماذا؟', 'You fixed the code and saved it, and `/exec` still gets it wrong. Why?'), [
      B('هو يعمل بالنسخة المنشورة', 'it runs the published version'),
      B('يحتاج ساعة ليتحدث', 'it takes an hour to update'),
      B('الحفظ لا يعمل للمربوط بجدول', 'saving does not work in a bound script'),
      B('يجب حذف الموعد أولاً', 'the trigger has to be deleted first')
    ], B('اصنع نسخة جديدة للنشر نفسه: يبقى العنوان، ويتغير الكود.', 'Make a new version for the same deployment: the address stays, and the code changes.')),
    Q(B('لماذا يُكتب عمود `sent` بعد كل رسالة، والكتابة بطيئة؟', 'Why is the column `sent` written after each message, although writing is slow?'), [
      B('لئلا يُعاد ما أُرسل إن انقطع', 'so that nothing is sent again after a cut'),
      B('لأن `setValues` لا تقبل التواريخ', 'because `setValues` does not take dates'),
      B('ليرى الناس الصفوف تتحرك', 'so that people see the rows move'),
      B('لأن القفل يمنع الكتابة معاً', 'because the lock stops writing all at once')
    ], B('ما خرج لا يعود. هنا نشتري الأمان ببعض الثواني.', 'What went out does not come back. Here we buy safety with a few seconds.')),
    O(B('رتّب فحص رسالة وصلت إلى `doPost`.', 'Put in order the check of a message that came to `doPost`.'), [
      B('فتح الظرف من JSON', 'open the envelope from JSON'),
      B('فحص التوقيع', 'check the signature'),
      B('فحص عمر الرسالة', 'check how old the message is'),
      B('قراءة ما في داخله', 'read what is inside'),
      B('فحص كل حقل', 'check each field'),
      B('الكتابة في الجدول', 'write into the sheet')
    ], B('لا تقرأ ما في الداخل قبل أن تعرف ممن جاء.', 'Do not read what is inside before you know who it is from.'))
  ]
};
