// JavaScript week 18, day 4 — webhooks: the other one calls you. A signature over the raw bytes, an old copy sent again, answer first and work later, the same event twice and in the wrong order, and events that were missed.
// Checked 2027-01-02 in Node 24 with Express 5.1.0. Facts from the public documentation of that day: GitHub wants an answer within 10 seconds; Stripe tries again for up to three days, promises no order, and its libraries allow 5 minutes.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('webhooks: حين يتصلون هم بك', 'Webhooks: when they call you'),
  goal: B('تستقبل أحداثاً من خدمة أخرى وتثق بها: توقيع، ووقت، وحفظ قبل الجواب، ولا عمل مرتين، ولا شيء يفوت حين تُغلق.',
        'You receive events from another service and can trust them: a signature, a time, saving before the answer, no work twice, and nothing missed while you are closed.'),
  learn: [
    L(B('لا تسأل: دعهم يخبروك', 'Do not ask: let them tell you'),
      B('شركة الدفع تعرف متى دفع فهد. وأنت تريد أن تعرف. طريقان:\n\n- **تسأل كل دقيقة:** «هل دفع؟ هل دفع؟» ‏1440 سؤالاً في اليوم، وأغلبها «لا». وتعرف متأخراً دقيقة.\n- **يخبرونك:** تعطيهم عنواناً عندك، ويرسلون إليه `POST` لحظة الدفع. هذا هو **webhook**.\n\n```text\nyou ask      your server  ──GET /payments──▶  the payment company\nthey tell    your server  ◀──POST /hooks/pay──  the payment company\n```\n\nانقلبت الأدوار: أنت الآن الخادم، وهم السائل. استقبلت مثل هذا في n8n بعقدة Webhook، واليوم تكتب ما بداخلها.\n\n**وما يصل اسمه حدث:**\n\n```json\n{ "id": "evt_81", "type": "payment.done", "at": "2027-01-02T16:00:01Z", "data": { "order": 1001, "total": 23000 } }\n```\n\n‏`id` رقم هذا الحدث، و`type` ما حدث، و`data` على أي شيء.\n\n**وهنا أربع مشكلات لا توجد حين تسأل أنت.** هي درس لكل منها اليوم:\n\n1. العنوان مفتوح للعالم. **من قال إنها شركة الدفع؟**\n2. من رأى رسالة صحيحة يستطيع أن **يرسلها من جديد**.\n3. لا ينتظرونك. **تأخرت؟ يرسلون ثانية.** فيصل الحدث مرتين.\n4. كان خادمك مغلقاً ساعة. **ما الذي فات؟**\n\n**ولا تعتمد على أن العنوان سر.** سيظهر في سجل، أو في صورة شاشة.',
        'The payment company knows when Fahad has paid. And you want to know it. There are two ways:\n\n- **You ask each minute:** “Is it paid? Is it paid?” 1440 questions a day, and most answers are “no”. And you know it up to a minute late.\n- **They tell you:** you give them an address of yours, and they send it a `POST` at the moment of the payment. This is a **webhook**.\n\n```text\nyou ask      your server  ──GET /payments──▶  the payment company\nthey tell    your server  ◀──POST /hooks/pay──  the payment company\n```\n\nThe roles have turned: now you are the server, and they are the one who asks. You received such things in n8n with the Webhook node, and today you write what is inside it.\n\n**And what arrives is called an event:**\n\n```json\n{ "id": "evt_81", "type": "payment.done", "at": "2027-01-02T16:00:01Z", "data": { "order": 1001, "total": 23000 } }\n```\n\n`id` is the number of this event, `type` is what happened, and `data` tells to what.\n\n**And here are four problems that do not exist when you ask yourself.** Each has a lesson today:\n\n1. The address is open to the world. **Who says that this is the payment company?**\n2. Whoever has seen a true message can **send it again**.\n3. They do not wait for you. **Were you late? They send once more.** So the event comes twice.\n4. Your server was off for an hour. **What did you miss?**\n\n**And do not count on the address being a secret.** It will show up in a log, or in a screenshot.'),
      `import { createServer } from "node:http";

const orders = new Map([[1001, { id: 1001, name: "Fahad", status: "new" }]]);

const server = createServer(async (req, res) => {                         // too trusting: the lessons below mend it
  const parts = [];
  for await (const part of req) parts.push(part);
  const event = JSON.parse(Buffer.concat(parts));
  if (event.type === "payment.done") orders.get(event.data.order).status = "paid";
  res.writeHead(200).end();
});
server.listen(0, "127.0.0.1", async () => {
  const hook = \`http://127.0.0.1:\${server.address().port}/hooks/pay\`;
  // this is not the payment company. It is anybody
  const reply = await fetch(hook, { method: "POST", body: JSON.stringify({ id: "evt_1", type: "payment.done", data: { order: 1001, total: 0 } }) });
  console.log(reply.status, orders.get(1001));
  server.close();
});`,
      B('وضعت العنوان باسم طويل لا يُخمَّن، واكتفيت. ثم نسخه موظف في محادثة ليسأل عن خطأ.', 'You gave the address a long name that nobody can guess, and left it at that. Then somebody copied it into a chat to ask about an error.'), { node: 1 }),
    L(B('توقيع: هل هو حقاً؟', 'A signature: is it really them?'),
      B('بينك وبين الشركة نص لا يعرفه غيركما: **السر المشترك**. لا يسافر أبداً. هم يخلطونه بالرسالة ويحسبون بصمة، ويرسلونها في ترويسة. وأنت تحسب الشيء نفسه. تطابقا؟ كتبها من يعرف السر، ولم يتغيّر فيها حرف.\n\n```js\nimport { createHmac, timingSafeEqual } from "node:crypto";\n\nconst sign = raw => createHmac("sha256", SECRET).update(raw).digest("hex");\n```\n\nهذا اسمه **HMAC**: بصمة بسر. وهي بصمة أمس، ومعها كلمة لا يعرفها الغريب.\n\n**الخطأ الذي يقع فيه الجميع: ما الذي نوقّعه؟** **البايتات كما وصلت.** جرّبنا:\n\n```text\ncame:             {"id": "evt_1", "total": 250.0}\nparse, stringify: {"id":"evt_1","total":250}         <- another text, another signature\n```\n\nالكائن نفسه، والنص مختلف. فاحتفظ بالجسم الخام:\n\n```js\napp.post("/hooks/pay", express.raw({ type: "application/json" }), handler);   // req.body: a Buffer\napp.use(express.json());                                                      // for the others, AFTER it\n```\n\nلو جاءت `express.json()` أولاً لقرأت الجسم، ولم يبقَ خام. جرّبناه: ‏`req.body` كائن، وكل توقيع خاطئ.\n\n**والمقارنة ليست `===`.** المقارنة العادية تتوقف عند أول حرف مختلف. فمن يقيس الوقت بدقة يعرف كم حرفاً أصاب. ‏`timingSafeEqual` تأخذ الوقت نفسه دائماً. لكنها **ترمي خطأ إن اختلف الطول**، فاسأل عنه أولاً.\n\n**ولا توقيع، أو توقيع خاطئ: ‏401، وقف هنا.** لا تقرأ الجسم، ولا تكتبه في السجل كأنه حدث.',
        'Between you and the company there is a text that nobody else knows: the **shared secret**. It never travels. They mix it with the message, work out a fingerprint, and send that in a header. And you work out the same. Do they match? Then it was written by one who knows the secret, and not a letter was changed.\n\n```js\nimport { createHmac, timingSafeEqual } from "node:crypto";\n\nconst sign = raw => createHmac("sha256", SECRET).update(raw).digest("hex");\n```\n\nThis is called **HMAC**: a fingerprint with a secret. It is the fingerprint of last week, together with a word that the stranger does not know.\n\n**The mistake that everybody makes: what do we sign?** **The bytes as they came.** We tried it:\n\n```text\ncame:             {"id": "evt_1", "total": 250.0}\nparse, stringify: {"id":"evt_1","total":250}         <- another text, another signature\n```\n\nIt is the same object, and another text. So keep the raw body:\n\n```js\napp.post("/hooks/pay", express.raw({ type: "application/json" }), handler);   // req.body: a Buffer\napp.use(express.json());                                                      // for the others, AFTER it\n```\n\nIf `express.json()` came first, it would read the body, and nothing raw would be left. We tried it: `req.body` is an object, and every signature is wrong.\n\n**And the comparison is not a `===`.** A plain comparison stops at the first letter that differs. So whoever measures the time closely learns how many letters were right. `timingSafeEqual` always takes the same time. But it **throws an error if the lengths differ**, so ask for those first.\n\n**No signature, or a wrong one: 401, and stop here.** Do not read the body, and do not write it into the log as if it were an event.'),
      `import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = "practice-secret";                                         // in life: from the environment
const sign = raw => createHmac("sha256", SECRET).update(raw).digest("hex");

function isGenuine(raw, given = "") {
  const want = Buffer.from(sign(raw)), got = Buffer.from(given);
  return got.length === want.length && timingSafeEqual(got, want);        // the length first: otherwise it throws
}
const raw = '{"id": "evt_1", "type": "payment.done", "total": 250.0}';     // the sender wrote it like this
const signature = sign(raw);

console.log("as it came       :", isGenuine(raw, signature));
console.log("one number more  :", isGenuine(raw.replace("250.0", "9250.0"), signature));
console.log("parse, stringify :", isGenuine(JSON.stringify(JSON.parse(raw)), signature));
console.log("no signature     :", isGenuine(raw), "| a short one:", isGenuine(raw, "abc"));
console.log("another secret   :", isGenuine(raw, createHmac("sha256", "a guess").update(raw).digest("hex")));`,
      B('كل التوقيعات خاطئة، والموعد غداً، فكتبت `if (!ok) console.warn("bad signature")` ومضيت. ما زال هذا السطر هناك.', 'All signatures were wrong and the deadline was tomorrow, so you wrote `if (!ok) console.warn("bad signature")` and went on. That line is still there.'), { node: 1 }),
    L(B('رسالة صحيحة من الأسبوع الماضي', 'A true message of last week'),
      B('رأى أحدهم رسالة حقيقية في سجل: «أعد 100 ريال إلى فهد». توقيعها صحيح، وسيبقى صحيحاً إلى الأبد. يرسلها كما هي، عشر مرات. **لم يكسر شيئاً: أعاد تشغيل شريط.** واسم هذا *replay*.\n\n**الحل: الوقت داخل ما يُوقّع.** ترسل شركات كثيرة ترويسة كهذه:\n\n```text\nx-signature: t=1798905601,v1=5f8a…\n```\n\nوالتوقيع على `1798905601.` ثم الجسم. فلا يستطيع أحد أن يغيّر الوقت. ثم تسأل سؤالين:\n\n1. هل التوقيع صحيح لهذا الوقت وهذا الجسم؟\n2. هل الوقت قريب من الآن؟ خمس دقائق هي المعتادة.\n\n**والساعة قد تكون متأخرة عندك،** أو متقدمة عندهم. لذلك نسأل عن الفرق في الاتجاهين: ‏`Math.abs(now - time)`. وخمس دقائق تتسع لهذا.\n\n**وخلال الخمس دقائق؟** رقم الحدث: رأيناه من قبل (الدرس التالي).\n\n**وتغيير السر بلا انقطاع.** تسرّب، أو مضت سنة. إن غيّرته عندك أولاً رُفضت رسائلهم، وإن غيّروه أولاً رُفضت أيضاً. فاقبل سرين معاً، يوماً واحداً:\n\n```js\nconst good = SECRETS.some(secret => matches(raw, time, signature, secret));\n```\n\nولهذا قد ترى في الترويسة `v1=` مرتين: هم يفعلون الشيء نفسه من جهتهم. اقبل إن صح **أي** منهما.\n\n**واقرأ وثائق كل شركة.** الأسماء والترتيب تختلف: واحدة توقّع الجسم وحده، وأخرى معه الوقت، وثالثة بـbase64. لكن الفكرة واحدة: سر، وبايتات خام، وبصمة، ومقارنة بوقت ثابت.',
        'Somebody saw a real message in a log: “give 100 riyals back to Fahad”. Its signature is right, and will be right for ever. They send it as it is, ten times. **They broke nothing: they played a tape again.** This is called a *replay*.\n\n**The answer: put the time into what is signed.** Many companies send a header such as this:\n\n```text\nx-signature: t=1798905601,v1=5f8a…\n```\n\nAnd the signature is over `1798905601.` and then the body. So nobody can change the time. And then you ask two questions:\n\n1. Is the signature right for this time and this body?\n2. Is the time close to now? Five minutes is the usual.\n\n**And your clock may be slow,** or theirs fast. So we ask for the difference in both directions: `Math.abs(now - time)`. And five minutes leave room for that.\n\n**And within the five minutes?** The number of the event: we have seen it before (the next lesson).\n\n**And how to change the secret without a break.** It leaked, or a year has passed. If you change it first, their messages are refused, and if they change it first, they are too. So take two secrets at once, for one day:\n\n```js\nconst good = SECRETS.some(secret => matches(raw, time, signature, secret));\n```\n\nThat is also why you may see `v1=` twice in the header: they do the same from their side. Accept it if **any** of them is right.\n\n**And read the documentation of each company.** The names and the order differ: one signs the body alone, another adds the time, and a third writes base64. But the idea is one: a secret, raw bytes, a fingerprint, and a comparison that always takes the same time.'),
      `import { createHmac, timingSafeEqual } from "node:crypto";

const SECRETS = ["new-practice-secret", "old-practice-secret"];           // for one day, both
const sign = (raw, time, secret) => createHmac("sha256", secret).update(\`\${time}.\`).update(raw).digest("hex");
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

function verify(raw, header = "", now = Date.now() / 1000) {
  const pairs = header.split(",").map(part => part.trim().split("="));
  const time = Number(pairs.find(([name]) => name === "t")?.[1]), signs = pairs.filter(([name]) => name === "v1").map(([, value]) => value ?? "");
  if (!Number.isInteger(time) || signs.length === 0) return "no signature";
  if (!signs.some(one => SECRETS.some(secret => same(one, sign(raw, time, secret))))) return "wrong signature";
  return Math.abs(now - time) > 300 ? "too old" : "good";
}
const raw = '{"id":"evt_7","type":"refund","total":10000}', now = 1_798_905_601;
const header = (time, secret) => \`t=\${time},v1=\${sign(raw, time, secret)}\`;

console.log("fresh              :", verify(raw, header(now - 2, SECRETS[0]), now));
console.log("with the old secret:", verify(raw, header(now - 2, SECRETS[1]), now));
console.log("a week later       :", verify(raw, header(now - 7 * 86_400, SECRETS[0]), now));
console.log("with a new time    :", verify(raw, header(now - 7 * 86_400, SECRETS[0]).replace(/t=\\d+/, \`t=\${now}\`), now));
console.log("nothing            :", verify(raw, undefined, now));`,
      B('رُفضت كل الرسائل صباح الأحد. لم يتغيّر الكود ولا السر. كانت ساعة الخادم متأخرة سبع دقائق.', 'On Sunday morning all messages were refused. Neither the code nor the secret had changed. The clock of the server was seven minutes slow.'), { node: 1 }),
    L(B('أجب أولاً، واعمل بعد ذلك', 'Answer first, and work afterwards'),
      B('وصل الحدث. تحفظ الطلب، وترسل بريداً، وتطبع الفاتورة، وتخبر الفرع: اثنتا عشرة ثانية. ثم تجيب 200.\n\n**فات الأوان.** ‏GitHub تنتظر عشر ثوانٍ، وغيرها أقل. اعتبرت الشركة أنك لم تستلم، وستعيد. فيرسل البريد مرتين، وتُطبع فاتورتان.\n\n**القاعدة: احفظ، وأجب، ثم اعمل.**\n\n```text\n1. check the signature\n2. write the event into your inbox (on the disk)\n3. answer 200                         <- a few milliseconds\n4. the work, at its own pace\n```\n\n**والحفظ قبل الجواب، لا بعده.** ‏200 تعني «صار عندي، ولا ترسله ثانية». إن قلتها وانقطعت الكهرباء قبل الحفظ ضاع الدفع إلى الأبد، ولن يعيده أحد. فشل الحفظ؟ أجب 500، وهم يعيدون. هذا ما تريده.\n\n**الحدث نفسه مرتين** أمر عادي لا خطأ. شركة جادة تعد بأن يصل **مرة واحدة على الأقل**. فاكتب `event.id` في الدفتر، ومن جاء ثانية: ‏**200**، ولا عمل. لا تجب بخطأ، وإلا أعادوا أياماً.\n\n**والترتيب غير مضمون.** قد يصل «أُرسل» قبل «دُفع». لا تعتمد على ترتيب الوصول:\n\n- قارن الوقت أو رقم النسخة الذي في الحدث، وتجاهل الأقدم مما عندك.\n- أو اعتبر الحدث جرساً فقط: «تغيّر شيء في الطلب 1001»، **واسأل الشركة عن حاله الآن.** سؤال واحد زائد، ولا خوف من الترتيب. هذا جرس اليوم الخامس في الأسبوع الماضي.\n\n**وأحداث لا تهمك؟** ‏200 أيضاً. سيضيفون أنواعاً جديدة بلا أن يسألوك.',
        'The event arrived. You save the order, send a mail, print the invoice and tell the branch: twelve seconds. Then you answer 200.\n\n**It is too late.** GitHub waits for ten seconds, and others for less. The company decided that you did not receive it, and will send it again. So the mail goes out twice, and two invoices are printed.\n\n**The rule: save, answer, and then work.**\n\n```text\n1. check the signature\n2. write the event into your inbox (on the disk)\n3. answer 200                         <- a few milliseconds\n4. the work, at its own pace\n```\n\n**And the saving comes before the answer, and not after it.** A 200 means “I have it, do not send it again”. If you say it, and the power goes before you have saved, the payment is lost for ever, and nobody will repeat it. Did the saving fail? Answer 500, and they send again. That is what you want.\n\n**The same event twice** is normal, and no fault. A serious company promises that it arrives **at least once**. So write the `event.id` into your notebook, and if it comes again: **200**, and no work. Do not answer with an error, or they will repeat it for days.\n\n**And the order is not promised.** “Sent” may arrive before “paid”. Do not count on the order of arrival:\n\n- Compare the time or the version number in the event, and ignore what is older than what you have.\n- Or take the event only as a bell: “something changed with order 1001”, **and ask the company how it is now.** One question more, and no worry about the order. This is the bell of day five last week.\n\n**And events that do not concern you?** 200 as well. They will add new kinds without asking you.'),
      `import { setTimeout as wait } from "node:timers/promises";

const inbox = [], seen = new Set(), orders = new Map([[1001, { status: "new", version: 1 }]]), mails = [];

function receive(event) {                                                 // the signature was checked before
  if (seen.has(event.id)) return "200, seen before";
  seen.add(event.id);
  inbox.push(event);                                                      // in life: on the disk, and before the answer
  return "200, kept";
}
async function work() {
  while (inbox.length > 0) {
    const { type, data } = inbox.shift(), order = orders.get(data.order);
    if (!order || !["order.paid", "order.sent"].includes(type)) continue;                // not for us
    if (data.version <= order.version) { console.log(\`   \${type} (version \${data.version}) is older than what we have\`); continue; }
    await wait(20);                                                       // the slow part: mail, invoice …
    Object.assign(order, { status: type.slice(6), version: data.version });
    mails.push(type);
  }
}
const paid = { id: "evt_1", type: "order.paid", data: { order: 1001, version: 2 } }, sent = { id: "evt_2", type: "order.sent", data: { order: 1001, version: 3 } };
const began = performance.now();
for (const event of [sent, paid, sent, { id: "evt_3", type: "customer.birthday", data: {} }]) console.log(event.id, event.type, "->", receive(event));
console.log("all four were answered in less than 20 ms:", performance.now() - began < 20);
await work();
console.log(orders.get(1001), "mails:", mails);`,
      B('أجبت 404 لحدث لا تعرفه. بعد ثلاثة أيام من الإعادة أوقفت الشركة العنوان كله، ومعه أحداث الدفع.', 'You answered 404 to an event that you did not know. After three days of repeating, the company switched off the whole address, and the payments with it.'), { node: 1 }),
    L(B('كنت مغلقاً ساعة', 'You were closed for an hour'),
      B('تحديث للخادم، أو كهرباء. ماذا عن أحداث تلك الساعة؟\n\n**أغلبها يعود وحده.** ‏Stripe مثلاً تعيد حتى ثلاثة أيام، وتتباعد المرات. **وبعضها لا:** ‏GitHub لا تعيد من نفسها. اعرف أيهما عندك **قبل** أن تحتاج إليه.\n\n**فلا تعتمد على الجرس وحده.** أضف سؤالاً واحداً كل ليلة:\n\n```text\neach night: give me all payments since yesterday 00:00  →  which of them are not in my notebook?\n```\n\nالأحداث للسرعة، والسؤال للاكتمال. هذا مشروع الشهر الماضي نفسه: نسخة تكمل مما فات.\n\n**والعمل نفسه قد يفشل.** البريد مغلق. الحدث محفوظ عندك، فأعد أنت، بانتظار يطول. وبعد خمس مرات إلى مكان ينظر إليه إنسان. كله من الأسبوع 17: ‏`in` و`done` و`failed`، والحدث ملف.\n\n**وكيف تجرّب وأنت على جهازك؟** لا يصل إليك أحد من الإنترنت:\n\n1. **كن أنت المرسل.** اكتب `send.mjs`: يوقّع حدثاً ويرسله. تجرّب به التوقيع الخاطئ، والقديم، والمكرر، والترتيب المقلوب. لن ترسل لك الشركة هذه أبداً.\n2. **زر الإعادة عندهم.** في صفحة الإعدادات قائمة بما أُرسل وجوابك عنه، وزر يعيد واحداً.\n3. **نفق** (tunnel): برنامج يعطيك عنواناً عاماً يصل إلى جهازك. للتجربة ساعة، بسر تجريبي، ثم أغلقه. هو باب حقيقي إلى جهازك.\n\n**وسرّ التجربة غير سر الإنتاج.** دائماً.',
        'There was an update of the server, or the power went. What about the events of that hour?\n\n**Most of them come back by themselves.** Stripe, for example, tries again for up to three days, at growing distances. **And some do not:** GitHub does not repeat by itself. Find out which of the two you have **before** you need it.\n\n**So do not count on the bell alone.** Add one question each night:\n\n```text\neach night: give me all payments since yesterday 00:00  →  which of them are not in my notebook?\n```\n\nEvents are for speed, and the question is for completeness. It is the project of last month: a copy that catches up on what it missed.\n\n**And the work itself may fail.** The mail is down. The event is safe with you, so you repeat it yourself, with a wait that grows. And after five times it goes to a place where a person looks. It is all from week 17: `in`, `done` and `failed`, with an event as the file.\n\n**And how do you try it on your own computer?** Nobody on the internet can reach you there:\n\n1. **Be the sender yourself.** Write a `send.mjs` that signs an event and sends it. With it you try the wrong signature, the old one, the repeated one, and the wrong order. The company will never send you those.\n2. **Their button for sending again.** The settings page has a list of what was sent and what you answered, and a button to repeat one.\n3. **A tunnel:** a program that gives you a public address which leads to your computer. Use it for an hour of trying, with a practice secret, and then close it. It is a real door to your computer.\n\n**And the secret for practice is never the one for real use.** Always.'),
      `// what did we miss? The notebook against the list of the company
const theirs = [
  { id: "pay_1", order: 1001, total: 23000, at: "2027-01-01T20:10:00Z" },
  { id: "pay_2", order: 1002, total: 10580, at: "2027-01-02T09:31:00Z" },
  { id: "pay_3", order: 1003, total: 46000, at: "2027-01-02T09:47:00Z" },
];
const ours = new Map([["pay_1", { order: 1001, total: 23000 }], ["pay_2", { order: 1002, total: 1058 }], ["pay_9", { order: 1009, total: 5000 }]]);

function compare(theirs, ours) {
  const ids = new Set(theirs.map(one => one.id));
  return {
    missed: theirs.filter(one => !ours.has(one.id)).map(one => one.id),
    different: theirs.filter(one => ours.has(one.id) && ours.get(one.id).total !== one.total).map(one => one.id),
    unknownToThem: [...ours.keys()].filter(id => !ids.has(id))
  };
}
const found = compare(theirs, ours);
console.log(found);
console.log(found.missed.length + found.different.length + found.unknownToThem.length === 0 ? "all is complete" : "please look at it: this is money");`,
      B('عملت الأحداث عاماً كاملاً بلا خطأ، فلم تقارن قط. في جرد السنة نقص أحد عشر دفعاً، كلها من ليلة تحديث واحدة.', 'The events worked for a whole year without a fault, so you never compared. At the end of the year eleven payments were missing, all from the night of one update.'), { run: 'js' })
  ],
  practice: [
    P('شغّل مثال الدرس الأول، وادفع عن فهد بـ`curl` من نافذة أخرى.', 'Run the example of lesson one, and pay for Fahad with `curl` from another window.', 'نجح الدفع بلا ريال واحد. اترك الخادم مفتوحاً على منفذ ثابت لتجرّب.', 'The payment worked without a riyal. Give the server a fixed port for the trial.'),
    P('اكتب `send.mjs`: يوقّع حدثاً بسر من البيئة ويرسله، ومعه خيارات `--old` و`--wrong` و`--twice`.', 'Write a `send.mjs` that signs an event with a secret from the environment and sends it, with the options `--old`, `--wrong` and `--twice`.', '‏200 و401 و401 و200 مرتين. ستستعمله في كل مشروع قادم.', '200, 401, 401, and 200 two times. You will use it in each project to come.'),
    P('انقل `app.use(express.json())` فوق طريق الـwebhook.', 'Move `app.use(express.json())` above the route of the webhook.', 'كل توقيع صار خاطئاً، ولم تتغيّر دالة التوقيع. تذكّر شكل هذا الخطأ.', 'Every signature is wrong now, and the signing function did not change. Remember what this mistake looks like.'),
    P('اجعل العمل يأخذ 15 ثانية، وأرسل بـ`AbortSignal.timeout(10_000)`. ثم أجب أولاً.', 'Let the work take 15 seconds, and send with an `AbortSignal.timeout(10_000)`. Then answer first.', 'في الأولى يظن المرسل أنك لم تستلم، والعمل تم. هذا أصل التكرار.', 'The first time the sender thinks you did not get it, and the work was done. That is where repeats come from.'),
    P('أرسل من n8n إلى خادمك: عقدة HTTP Request، بعنوان جهازك.', 'Send from n8n to your server, with an HTTP Request node and the address of your computer.', 'إن كان n8n في Docker فالعنوان `host.docker.internal`، والخادم على `0.0.0.0` وقت التجربة.', 'If n8n runs in Docker the address is `host.docker.internal`, and the server listens on `0.0.0.0` during the trial.'),
    P('اقرأ صفحة التوقيع عند شركة تستعملها، واكتب خمسة أسطر: اسم الترويسة، وما يُوقّع، والشكل، والمهلة، والإعادة.', 'Read the page about signatures of a company that you use, and write five lines: the name of the header, what is signed, the form, the time limit, and the repeats.', 'لا تتطابق شركتان في الخمسة. ولهذا لا تُنسخ الدالة من مشروع إلى آخر كما هي.', 'No two companies agree on all five. That is why the function is not copied from one project to the next as it is.')
  ],
  drills: [
    D(B('اكتب `readSignature(header)`: ‏`"t=1798905601,v1=abc,v1=def"` تعطي `{ time: 1798905601, signs: ["abc", "def"] }`. المسافات لا تهم، وأسماء أخرى تُهمل، والترتيب قد يختلف. بلا وقت صحيح، أو بلا `v1` فيه قيمة، أو بلا ترويسة: ‏`null`.', 'Write `readSignature(header)`: `"t=1798905601,v1=abc,v1=def"` gives `{ time: 1798905601, signs: ["abc", "def"] }`. Spaces do not matter, other names are ignored, and the order may differ. Without a proper time, without a `v1` that has a value, or without a header: `null`.'),
      `function readSignature(header) {
  const [time, sign] = header.split(",");
  return { time: Number(time.slice(2)), signs: [sign.slice(3)] };
}`,
      { test: `expect(readSignature("t=1798905601,v1=abc"), { time: 1798905601, signs: ["abc"] }, "one signature");
expect(readSignature("v0=old, v1=abc ,t=1798905601, v1=def"), { time: 1798905601, signs: ["abc", "def"] }, "two, with others, in another order");
expect(readSignature("t=5,v1=a=b="), { time: 5, signs: ["a=b="] }, "a value with = in it");
expect([readSignature(undefined), readSignature(""), readSignature("v1=abc"), readSignature("t=,v1=abc"), readSignature("t=soon,v1=abc"), readSignature("t=5"), readSignature("t=5,v1=")], Array(7).fill(null), "not complete");` },
      [B('قطّع عند أول `=` فقط: ‏`indexOf("=")`.', 'Cut only at the first `=`: `indexOf("=")`.'), B('‏`Number("")` صفر، فاسأل عن النص الفارغ.', '`Number("")` is zero, so ask for the empty text.')],
      `function readSignature(header) {
  let time = NaN;
  const signs = [];
  for (const part of (header ?? "").split(",").map(one => one.trim())) {
    const at = part.indexOf("="), name = part.slice(0, at), value = part.slice(at + 1);
    if (at < 1 || value === "") continue;
    if (name === "t") time = Number(value);
    if (name === "v1") signs.push(value);
  }
  return Number.isInteger(time) && signs.length > 0 ? { time, signs } : null;
}`),
    D(B('اكتب `verify(raw, { time, signs }, { secrets, now, sign })`: ‏`sign(text, secret)` معطاة، والنص الموقّع هو `time` ثم نقطة ثم `raw`. أعد `"good"`، أو `"wrong"` إن لم يطابق أي توقيع أي سر، أو `"late"` إن صح التوقيع وفرق الوقت أكثر من 300 ثانية في أي اتجاه. وقارن بوقت ثابت: دالة `same(a, b)` تكتبها أنت تمر على كل الحروف ولا تتوقف مبكراً.', 'Write `verify(raw, { time, signs }, { secrets, now, sign })`: `sign(text, secret)` is given, and the signed text is the `time`, a dot, and then `raw`. Return `"good"`, or `"wrong"` if no signature fits any secret, or `"late"` if the signature is right and the time is more than 300 seconds away in either direction. And compare in constant time: write a `same(a, b)` of your own that goes through all letters and does not stop early.'),
      `function verify(raw, { time, signs }, { secrets, now, sign }) {
  return signs[0] === sign(raw, secrets[0]) ? "good" : "wrong";
}
function same(a, b) {
  return a === b;
}`,
      { test: `const sign = (text, secret) => [...\`\${secret}|\${text}\`].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 4294967291, 7).toString(16).padStart(8, "0");
const raw = '{"id":"evt_1"}', secrets = ["new", "old"], given = (time, secret, text = raw) => ({ time, signs: [sign(\`\${time}.\${text}\`, secret)] }), go = (what, now = 1000) => verify(raw, what, { secrets, now, sign });
expect([go(given(1000, "new")), go(given(990, "old"))], ["good", "good"], "both secrets");
expect([go(given(1000, "guess")), go(given(1000, "new", raw + " ")), go({ time: 1001, signs: given(1000, "new").signs }), go({ time: 1000, signs: ["abc"] })], ["wrong", "wrong", "wrong", "wrong"], "wrong");
expect(go({ time: 1000, signs: ["00000000", ...given(1000, "new").signs] }), "good", "the second signature is right");
expect([go(given(700, "new")), go(given(699, "new")), go(given(1300, "new")), go(given(1301, "new"))], ["good", "late", "good", "late"], "300 seconds both ways");
expect(go(given(1, "guess")), "wrong", "wrong goes before late");
expect([same("abcd", "abcd"), same("abcd", "abce"), same("abc", "abcd"), same("", "a"), same("", "")], [true, false, false, false, true], "same");
assert(!same.toString().includes("a === b") && !same.toString().includes("a == b"), "same should go through the letters");` },
      [B('اجمع الفروق: ‏`differ += x === y ? 0 : 1`، وأعد الحكم بعد الحلقة.', 'Count the differences: `differ += x === y ? 0 : 1`, and give the verdict after the loop.'), B('‏`signs.some(one => secrets.some(secret => …))`.', '`signs.some(one => secrets.some(secret => …))`.')],
      `function verify(raw, { time, signs }, { secrets, now, sign }) {
  const good = signs.some(one => secrets.some(secret => same(one, sign(\`\${time}.\${raw}\`, secret))));
  if (!good) return "wrong";
  return Math.abs(now - time) > 300 ? "late" : "good";
}
function same(a, b) {
  let differ = a.length === b.length ? 0 : 1;
  for (let i = 0; i < a.length; i += 1) differ += a[i] === b[i] ? 0 : 1;
  return differ === 0;
}`),
    D(B('اكتب `createReceiver(save)`: تعيد `receive(event)` الذي يعيد رقم الحال. ‏`save(event)` قد تفشل أو تتأخر. حدث جديد: احفظ، ثم 200. رأيناه وحُفظ: ‏200 بلا حفظ. فشل الحفظ: ‏500، والمرة التالية تحاول من جديد. الحدث نفسه مرتين معاً: حفظ واحد، والاثنان يأخذان نتيجته. وحدث بلا `id` نصي: ‏400.', 'Write `createReceiver(save)`: it returns a `receive(event)` that gives the status number. `save(event)` may fail, or take time. A new event: save it, and then 200. One that was seen and saved: 200 without saving. If the saving fails: 500, and the next time it tries again. The same event twice at once: one saving, and both get its result. An event without an `id` that is a text: 400.'),
      `function createReceiver(save) {
  const seen = new Set();
  return async event => {
    if (seen.has(event.id)) return 200;
    seen.add(event.id);
    save(event);
    return 200;
  };
}`,
      { test: `const saved = []; let broken = false;
const receive = createReceiver(async event => { await null; await null; if (broken) throw new Error("the disk is full"); saved.push(event.id); });
const late = receive({ id: "evt_1" }); expect(saved.length, 0, "not saved yet"); expect([await late, saved.length], [200, 1], "200 comes after the saving");
expect([await receive({ id: "evt_1" }), saved.length], [200, 1], "seen before");
broken = true; expect([await receive({ id: "evt_2" }), saved.length], [500, 1], "the saving failed");
broken = false; expect([await receive({ id: "evt_2" }), saved.length], [200, 2], "and the next time it works");
expect([await Promise.all([receive({ id: "evt_3" }), receive({ id: "evt_3" })]), saved.length], [[200, 200], 3], "two at once");
broken = true; expect(await Promise.all([receive({ id: "evt_4" }), receive({ id: "evt_4" })]), [500, 500], "two at once, and it failed"); broken = false;
expect([await receive({}), await receive({ id: 5 }), await receive({ id: "" }), await receive(null), saved.length], [400, 400, 400, 400, 3], "no id");` },
      [B('‏`Map` من الرقم إلى وعد الحفظ.', 'A `Map` from the id to the promise of the saving.'), B('عند الفشل احذف الرقم، ثم أعد 500.', 'When it fails, delete the id, and then return 500.')],
      `function createReceiver(save) {
  const seen = new Map();
  return async event => {
    const id = event?.id;
    if (typeof id !== "string" || id === "") return 400;
    if (!seen.has(id)) seen.set(id, save(event));
    try { await seen.get(id); return 200; }
    catch { seen.delete(id); return 500; }
  };
}`),
    D(B('اكتب `applyEvents(order, events)`: ‏`order` فيه `{ status, version }`. كل حدث `{ id, type, version }`، و`type` مثل `order.paid`. طبّق بترتيب الوصول: حدث نسخته أكبر مما عندنا يغيّر الحالة والنسخة، والأقدم أو المساوي يُهمل، والنوع غير المعروف يُهمل ولا يغيّر النسخة. الأنواع: ‏`paid` و`sent` و`cancelled`. أعد `{ order, used }`: ‏`used` أرقام ما طُبّق. لا تغيّر الأصل.', 'Write `applyEvents(order, events)`: `order` has `{ status, version }`. Each event is `{ id, type, version }`, with a `type` such as `order.paid`. Apply them as they arrive: an event with a larger version than ours changes the status and the version, an older or equal one is ignored, and an unknown type is ignored and does not change the version. The types are `paid`, `sent` and `cancelled`. Return `{ order, used }`, where `used` has the ids of what was applied. Do not change the original.'),
      `function applyEvents(order, events) {
  for (const event of events) order.status = event.type.split(".")[1];
  return { order, used: events.map(event => event.id) };
}`,
      { test: `const start = Object.freeze({ id: 1001, status: "new", version: 1 }), e = (id, type, version) => ({ id, type, version });
expect(applyEvents(start, [e("a", "order.paid", 2), e("b", "order.sent", 3)]), { order: { id: 1001, status: "sent", version: 3 }, used: ["a", "b"] }, "in the right order");
expect(applyEvents(start, [e("b", "order.sent", 3), e("a", "order.paid", 2)]), { order: { id: 1001, status: "sent", version: 3 }, used: ["b"] }, "in the wrong order");
expect(applyEvents(start, [e("a", "order.paid", 2), e("a", "order.paid", 2)]).used, ["a"], "the same twice");
expect(applyEvents(start, [e("x", "order.viewed", 9), e("y", "customer.paid", 9), e("a", "order.paid", 2)]), { order: { id: 1001, status: "paid", version: 2 }, used: ["a"] }, "types that do not concern us");
expect(applyEvents(start, []), { order: { id: 1001, status: "new", version: 1 }, used: [] }, "nothing");` },
      [B('‏`const TYPES = { "order.paid": "paid", … }` مع `Object.hasOwn`.', '`const TYPES = { "order.paid": "paid", … }` with an `Object.hasOwn`.'), B('ابدأ بنسخة: ‏`let now = { ...order }`.', 'Begin with a copy: `let now = { ...order }`.')],
      `function applyEvents(order, events) {
  const TYPES = { "order.paid": "paid", "order.sent": "sent", "order.cancelled": "cancelled" }, used = [];
  let now = { ...order };
  for (const { id, type, version } of events) {
    if (!Object.hasOwn(TYPES, type) || version <= now.version) continue;
    now = { ...now, status: TYPES[type], version };
    used.push(id);
  }
  return { order: now, used };
}`),
    D(B('اكتب `workThrough(inbox, work, { tries, wait })`: ‏`inbox` قائمة أحداث. لكل حدث `await work(event)`. إن فشل: انتظر `await wait(1)` ثم 2 ثم 4… ثوانٍ وأعد، حتى `tries` محاولات في المجموع. أعد `{ done, failed }`: ‏`done` أرقام، و`failed` قائمة `{ id, why }`. فشل حدث لا يوقف التالي، ولا ننتظر بعد المحاولة الأخيرة. وخطأ له `permanent: true` لا يُعاد.', 'Write `workThrough(inbox, work, { tries, wait })`: `inbox` is a list of events. For each one `await work(event)`. If it fails, wait with `await wait(1)`, then 2, then 4… seconds and try again, up to `tries` tries in all. Return `{ done, failed }`, where `done` has ids and `failed` is a list of `{ id, why }`. An event that fails does not stop the next one, and we do not wait after the last try. An error with `permanent: true` is not tried again.'),
      `async function workThrough(inbox, work, { tries, wait }) {
  for (const event of inbox) await work(event);
  return { done: inbox.map(event => event.id), failed: [] };
}`,
      { test: `const waits = [], calls = [], wait = async seconds => { waits.push(seconds); };
const work = async event => { calls.push(event.id); const count = calls.filter(id => id === event.id).length; if (event.bad === "always") throw new Error("the mail is down"); if (event.bad === "data") throw Object.assign(new Error("no such order"), { permanent: true }); if (count <= (event.bad ?? 0)) throw new Error("busy"); };
expect(await workThrough([{ id: "a" }, { id: "b" }], work, { tries: 3, wait }), { done: ["a", "b"], failed: [] }, "all is well"); expect(waits, [], "and no wait");
expect(await workThrough([{ id: "c", bad: 2 }, { id: "d" }], work, { tries: 3, wait }), { done: ["c", "d"], failed: [] }, "the third try works"); expect(waits, [1, 2], "with two waits");
waits.length = 0; calls.length = 0;
expect(await workThrough([{ id: "e", bad: "always" }, { id: "f" }], work, { tries: 4, wait }), { done: ["f"], failed: [{ id: "e", why: "the mail is down" }] }, "one fails for good, and the next goes on"); expect([waits, calls], [[1, 2, 4], ["e", "e", "e", "e", "f"]], "four tries, three waits");
waits.length = 0; calls.length = 0;
expect(await workThrough([{ id: "g", bad: "data" }], work, { tries: 4, wait }), { done: [], failed: [{ id: "g", why: "no such order" }] }, "a permanent one"); expect([waits, calls], [[], ["g"]], "is tried once");` },
      [B('حلقة داخل حلقة: الأحداث، ثم المحاولات من 1.', 'A loop in a loop: the events, and then the tries from 1.'), B('‏`wait(2 ** (attempt - 1))`.', '`wait(2 ** (attempt - 1))`.')],
      `async function workThrough(inbox, work, { tries, wait }) {
  const done = [], failed = [];
  for (const event of inbox) {
    for (let attempt = 1; ; attempt += 1) {
      try { await work(event); done.push(event.id); break; }
      catch (error) {
        if (error.permanent || attempt >= tries) { failed.push({ id: event.id, why: error.message }); break; }
        await wait(2 ** (attempt - 1));
      }
    }
  }
  return { done, failed };
}`)
  ],
  code: [
    C(B('‏hooks.mjs: استقبال بتوقيع ودفتر على القرص', 'hooks.mjs: receiving with a signature and a notebook on the disk'), `// hooks.mjs      a router for Express. Mount it BEFORE app.use(express.json())
//   app.use("/hooks", hooksRouter({ secrets: [process.env.HOOK_SECRET], folder: "data/events", work }));
import { createHmac, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import express from "express";

const TOLERANCE = 300;                                                  // seconds, both ways
export const signatureOf = (raw, time, secret) => createHmac("sha256", secret).update(\`\${time}.\`).update(raw).digest("hex");
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

function isGenuine(raw, header = "", secrets, now = Date.now() / 1000) {
  const parts = header.split(",").map(part => part.trim()), time = Number(parts.find(part => part.startsWith("t="))?.slice(2) || NaN);
  const signs = parts.filter(part => part.startsWith("v1=")).map(part => part.slice(3));
  return Number.isInteger(time) && Math.abs(now - time) <= TOLERANCE && signs.some(one => secrets.some(secret => same(one, signatureOf(raw, time, secret))));
}
const isId = id => typeof id === "string" && id.length > 0 && id.length <= 80 && [...id].every(c => "abcdefghijklmnopqrstuvwxyz0123456789_-".includes(c.toLowerCase()));      // it becomes a file name

export function hooksRouter({ secrets, folder, work, log = console.error }) {
  if (secrets.length === 0 || secrets.some(secret => !secret)) throw new Error("HOOK_SECRET is missing");      // better no server than an open door
  const at = (box, id) => join(folder, box, \`\${id}.json\`), router = express.Router();
  const ready = Promise.all(["in", "done"].map(box => mkdir(join(folder, box), { recursive: true })));
  const known = async id => (await Promise.all(["in", "done"].map(box => readFile(at(box, id)).then(() => true, () => false)))).includes(true);
  let busy = Promise.resolve();

  async function workThrough() {                                       // one after another. What fails stays in \`in\` for the next time
    for (const name of (await readdir(join(folder, "in"))).filter(name => name.endsWith(".json")).sort()) {
      const id = name.slice(0, -5);
      try { await work(JSON.parse(await readFile(at("in", id), "utf8"))); await rename(at("in", id), at("done", id)); }
      catch (error) { log(\`event \${id}: \${error.message}, it stays\`); }
    }
  }
  router.post("/", express.raw({ type: () => true, limit: "1mb" }), async (req, res) => {
    if (!Buffer.isBuffer(req.body) || !isGenuine(req.body, req.get("x-signature"), secrets)) return res.status(401).json({ error: "the signature is not right" });
    let event;
    try { event = JSON.parse(req.body.toString("utf8")); } catch { return res.status(400).json({ error: "this is not JSON" }); }
    if (!isId(event?.id)) return res.status(400).json({ error: "the event has no id" });
    await ready;
    if (!await known(event.id)) { await writeFile(\`\${at("in", event.id)}.tmp\`, req.body); await rename(\`\${at("in", event.id)}.tmp\`, at("in", event.id)); }      // safe on the disk …
    res.status(200).json({ ok: true });                                // … and only now the answer
    busy = busy.then(workThrough);
  });
  busy = ready.then(workThrough);                                      // what was left over from before the last stop
  return Object.assign(router, { idle: () => busy });
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('HMAC', 'بصمة لا يستطيع حسابها إلا من يعرف السر', 'a fingerprint that only those who know the secret can work out', 'The header carries an HMAC.'),
    W('shared secret', 'نص يعرفه الطرفان فقط، ولا يسافر', 'a text that only the two sides know, and that never travels', 'Keep the shared secret in the environment.'),
    W('raw body', 'الجسم كما وصل، بايتاً بايتاً', 'the body as it came, byte by byte', 'We sign the raw body.'),
    W('replay', 'إرسال رسالة صحيحة قديمة من جديد', 'sending an old and genuine message once more', 'The time in the header stops a replay.'),
    W('delivery', 'محاولة واحدة لإيصال حدث', 'one attempt to bring you an event', 'The second delivery was late.'),
    W('at least once', 'يصل دائماً، وقد يصل أكثر من مرة', 'it always arrives, and perhaps more than one time', 'They promise at least once, so we check the id.')
  ],
  read: [
    R('GitHub: Best practices for using webhooks', 'https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks', 'قائمة قصيرة. ضع علامة أمام ما فعلته اليوم.', 'A short list. Tick what you did today.'),
    R('Stripe: Receive events in your webhook endpoint', 'https://docs.stripe.com/webhooks', 'قارن ترويستهم بدرس اليوم الثالث.', 'Compare their header with lesson three of today.')
  ],
  challenge: B('ابنِ الطرفين: ‏`sender.mjs` شركة دفع صغيرة تحفظ أحداثها، وترسلها، وتعيد ما لم تأخذ عنه 2xx بانتظار يطول، وخادمك يستقبل. ثم كن قاسياً: اقتل المستقبل في كل لحظة ممكنة عشرين مرة بينما المرسل يرسل مئة دفع. في الآخر: مئة دفع في دفترك، لا تسعة وتسعون ولا مئة وواحد. إن لم تصل إلى هذا فاكتب بين أي سطرين ضاع.',
        'Build both sides: a `sender.mjs` is a small payment company that keeps its events, sends them, and repeats with a growing wait whatever did not get a 2xx, and your server receives. Then be cruel: kill the receiver twenty times, at every possible moment, while the sender sends a hundred payments. At the end there are a hundred payments in your notebook, and not ninety-nine, and not a hundred and one. If you do not get there, write down between which two lines it was lost.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst raw = \'{"total": 250.0}\';\nconsole.log(JSON.stringify(JSON.parse(raw)) === raw);\n```', 'What is printed?\n\n```js\nconst raw = \'{"total": 250.0}\';\nconsole.log(JSON.stringify(JSON.parse(raw)) === raw);\n```'), ['false'], B('المسافة والصفر اختفيا، فصار النص غير الذي وُقّع.', 'The space and the zero are gone, so it is not the text that was signed.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst seen = new Set();\nconst events = ["evt_1", "evt_2", "evt_1"];\nconsole.log(events.filter(id => !seen.has(id) && seen.add(id)).length);\n```', 'What is printed?\n\n```js\nconst seen = new Set();\nconst events = ["evt_1", "evt_2", "evt_1"];\nconsole.log(events.filter(id => !seen.has(id) && seen.add(id)).length);\n```'), ['2'], B('الثالث هو الأول نفسه. نجيب عنه بـ200، ولا نعمل.', 'The third is the first one again. We answer it with a 200, and do no work.'), {}),
    T(B('رأيت هذا الحدث من قبل وحفظته. أي رقم حال ترسل؟', 'You have seen and saved this event before. Which status number do you send?'), ['200'], B('رقم خطأ يجعلهم يعيدونه أياماً، وهو عندك سليم.', 'An error number makes them repeat it for days, and you have it safe and sound.'), {}),
    Q(B('على أي شيء نحسب التوقيع؟', 'What do we work the signature out from?'), [
      B('البايتات كما وصلت', 'the bytes as they came'),
      B('الكائن بعد `JSON.parse`', 'the object after `JSON.parse`'),
      B('قيمة `event.id` وحدها', 'the value of `event.id` alone'),
      B('عنوان المرسل والوقت', 'the address of the sender and the time')
    ], B('أي تحويل يغيّر مسافة أو رقماً، فتتغيّر البصمة كلها.', 'Any conversion changes a space or a number, and then the whole fingerprint is another.')),
    Q(B('كل التوقيعات خاطئة منذ أضفت طريق `/orders`. ماذا تفحص أولاً؟', 'All signatures are wrong since you added the route `/orders`. What do you check first?'), [
      B('هل صارت `express.json` قبل الطريق؟', 'does `express.json` now come before it?'),
      B('هل تغيّر السر عند الشركة منذ أمس؟', 'has the company changed the secret?'),
      B('هل الطلبات أكثر من اللازم؟', 'are there too many requests?'),
      B('هل انتهت شهادة الموقع؟', 'has the certificate of the site run out?')
    ], B('من يقرأ الجسم أولاً لا يترك منه شيئاً خاماً لغيره.', 'Whoever reads the body first leaves nothing raw of it for the others.')),
    Q(B('لماذا يدخل الوقت في النص الموقّع؟', 'Why is the time part of the signed text?'), [
      B('كي لا تُعاد رسالة قديمة', 'so that an old message cannot be sent again'),
      B('كي نعرف سرعة الشبكة بيننا', 'so that we know the speed of the network'),
      B('كي يكون كل توقيع أقصر', 'so that each signature is shorter'),
      B('كي تُرتّب الأحداث وحدها', 'so that the events sort themselves')
    ], B('لو كان خارجه لكتب المهاجم وقتاً جديداً، وبقي التوقيع صحيحاً.', 'If it were outside, an attacker would write a new time, and the signature would stay right.')),
    Q(B('متى تجيب بـ200؟', 'When do you answer with a 200?'), [
      B('بعد الحفظ، وقبل العمل', 'after saving, and before the work'),
      B('قبل الحفظ، كي نسرع', 'before saving, to be quick'),
      B('بعد أن ينتهي كل العمل', 'after all the work is done'),
      B('قبل فحص التوقيع', 'before checking the signature')
    ], B('‏200 وعد بأنه صار عندك. والعمل الطويل يجعلهم يعيدون.', 'A 200 is a promise that you have it. And long work makes them send again.')),
    Q(B('وصل «أُرسل» قبل «دُفع». ما الحل السليم؟', '“Sent” arrived before “paid”. What is the sound way?'), [
      B('نقارن رقم النسخة في الحدث', 'we compare the version in the event'),
      B('نؤخر كل حدث دقيقة كاملة', 'we delay each event by a full minute'),
      B('نرفض الأول بـ400 فيعيدونه', 'we refuse the first with a 400'),
      B('نطبّق آخر ما وصل دائماً', 'we always apply what came last')
    ], B('الأقدم مما عندنا يُهمل. أو نسأل الشركة عن الحال الآن.', 'What is older than ours is ignored. Or we ask the company how it is now.')),
    O(B('رتّب ما يفعله الخادم بحدث وصل.', 'Put in order what the server does with an event that came.'), [
      B('يقرأ الجسم خاماً', 'it reads the raw body'),
      B('يفحص التوقيع والوقت', 'it checks the signature and the time'),
      B('يحوّله من JSON', 'it parses the JSON'),
      B('يسأل: هل رأيته من قبل؟', 'it asks: have I seen it before?'),
      B('يحفظه على القرص', 'it saves it on the disk'),
      B('يجيب بـ200', 'it answers with a 200'),
      B('يعمل', 'it does the work')
    ], B('لا يُقرأ معنى الرسالة قبل أن نعرف من كتبها.', 'We do not look at what a message says before we know who wrote it.'))
  ]
};
