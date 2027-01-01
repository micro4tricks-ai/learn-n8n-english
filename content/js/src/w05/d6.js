// JavaScript week 5, day 6 — review, project (one customer card from three sources), test bank.
// Checked 2027-01-02: check.mjs gives 12 of 12 with the solution on Node 24, and the page ran in Edge.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: بطاقة لكل عميل', 'Project: a card for each customer'),
  goal: B('تجمع ثلاثة مصادر لا تتفق في بطاقة واحدة لكل عميل، وتحفظها في ملف لا يضيع، ثم تختبر الأسبوع كله.',
        'Bring three sources that do not agree together in one card for each customer, save them in a file that does not get lost, and then test the whole week.'),
  review: [
    B('ناقص و`null` وفارغ ثلاثة أشياء. `Object.hasOwn` تسأل عن الوجود، و`??` تعطي بديلاً للأولين فقط.', 'Missing, `null` and empty are three things. `Object.hasOwn` asks whether it is there, and `??` replaces only the first two.'),
    B('ما يخرج إلى غيرك تختاره بالاسم. لا تحذف السري، بل اكتب المسموح.', 'What goes outside you choose by name. Do not take the secret out, write down what is allowed.'),
    B('‏`?.` لما قد ينقص وهو عادي فقط. وفي التغيير العميق انسخ كل طبقة في الطريق.', '`?.` is only for what may be missing, and that is normal. For a deep change copy each layer on the way.'),
    B('سجل ثم أزواج ثم سجل: `Object.entries` و`Object.fromEntries`. والترتيب لا تأخذه من السجل.', 'A record, pairs, and a record again: `Object.entries` and `Object.fromEntries`. Never take an order from a record.'),
    B('‏JSON نص. ‏`undefined` تختفي فيه، و`NaN` تصير `null`، والتاريخ يصير نصاً. جرّب الذهاب والعودة.', 'JSON is a text. In it `undefined` is gone, `NaN` is `null`, and a date is a text. Try it there and back.'),
    B('‏`JSON.parse` داخل `try`، وحدها. ثم افحص الشكل عند الباب، واكتب في `.tmp` قبل أن تبدّل.', '`JSON.parse` in a `try`, by itself. Then check the shape at the door, and write into a `.tmp` before you change over.')
  ],
  project: B('**المشروع: بطاقة لكل عميل.** هدى تريد أن تشكر أفضل عملائها، ولا تعرف من هم. ريم في المتجر باسم كامل، وعند الكاشير `reem`، وعند شركة التوصيل `Reem S.`. صدّر سامي المصادر الثلاثة في ملف واحد. اجمعها في بطاقة واحدة لكل عميل، بلا أن تضيف أحداً غير موجود.\n\n**الملف `sources.json`:**\n\n```json\n{\n  "version": 1,\n  "shop": [\n    { "fullName": "Reem Salem", "mobile": "0501234567", "email": "reem@example.com", "lastAt": "2027-01-02T09:30:00Z" },\n    { "fullName": "Fahad", "mobile": "055 987 6543", "email": "", "lastAt": "2026-12-20T15:00:00Z" },\n    { "fullName": "Maha", "mobile": "12345", "email": "maha@example.com", "lastAt": "2026-12-11T08:00:00Z" }\n  ],\n  "courier": [\n    { "receiver": "Reem S.", "phone": "966501234567", "address": { "city": "RYD" }, "deliveredAt": "2026-12-30T17:20:00Z" },\n    { "receiver": "Noor", "phone": "+966 53 111 2222", "deliveredAt": "2027-01-03T11:00:00Z" }\n  ],\n  "till": [\n    { "customer": "reem", "tel": "+966 50 123 4567", "spent": 860, "seenAt": "2026-12-28T18:00:00Z" },\n    { "customer": "Fahad A.", "tel": "0559876543", "spent": 1240.5, "seenAt": "2027-01-01T19:45:00Z" },\n    { "customer": "walk-in", "tel": null, "spent": 64, "seenAt": null }\n  ]\n}\n```\n\n**ما يطبعه `node cards.mjs sources.json`:**\n\n```\nshop 3: no phone that can be used\ntill 3: no phone that can be used\nFahad        0559876543  -      1240.50  shop+till\nReem Salem   0501234567  RYD     860.00  shop+courier+till\nNoor         0531112222  -         0.00  courier\n----------------------------------------\nCards: 3, from 8 records, 2 left out\nNo email: 2\n```\n\n**ويكتب `cards.json`**، سجلاً فيه `version: 1` و`cards`، وكل بطاقة هكذا:\n\n```json\n{\n  "phone": "0501234567",\n  "name": "Reem Salem",\n  "nameFrom": "shop",\n  "email": "reem@example.com",\n  "city": "RYD",\n  "seenAt": "2027-01-02T09:30:00.000Z",\n  "sources": ["shop", "courier", "till"],\n  "spent": 860\n}\n```\n\n**القواعد:**\n\n- **الجوال يربط.** الأرقام فقط، ثم آخر تسعة، ويجب أن تبدأ بـ5. وإلا فسطر `shop 3: …` ولا بطاقة. العد من 1 داخل كل مصدر.\n- **ترتيب المصادر:** المتجر، ثم التوصيل، ثم الكاشير، مهما كان ترتيبها في الملف. والمصدر الناقص كله عادي.\n- **الاسم والبريد والمدينة:** أول قيمة غير فارغة. ومع الاسم مصدره. الناقص `null`.\n- **المبالغ تُجمع** بالهللات. **وآخر ظهور** هو الأحدث، و`null` إن لم يوجد.\n- **الترتيب:** الأكثر إنفاقاً أولاً، ثم بالاسم، ولا فرق بين حرف كبير وصغير.\n- **الأعمدة:** الاسم 12، مسافة، الجوال، مسافتان، المدينة 4، مسافة، المبلغ 9، مسافتان، المصادر. والخط 40 شرطة.\n- **ملف تالف، أو نسخة أعلى من 1، أو قائمة بدل السجل:** `console.error` فيها اسم الملف، و`process.exit(1)`. و`cards.json` القديم لا يُلمس. الملف بلا رقم نسخة هو النسخة 1.\n\n**الفاحص** `check.mjs` من الأسفل، اثنا عشر ملفاً.\n\n**الجزء الثاني، `card.html`:** تلصق `cards.json`، وتكتب آخر أرقام الجوال، فترى بطاقة واحدة. والتاريخ فيها تاريخ حقيقي يقرؤه الناس.\n\n**والجزء الثالث على ورقة:** بطاقة ريم فيها ثلاث قيم من ثلاثة مصادر. اكتب بجانب كل خانة لماذا وثقت بهذا المصدر. ثم اكتب سؤالاً واحداً يجب أن يُسأل العميل قبل أن تُرسل إليه رسالة.\n\nلا تنظر إلى الحل قبل 9 من 12.',
        '**The project: a card for each customer.** Huda wants to thank her best customers, and does not know who they are. Reem is in the shop with a full name, at the till as `reem`, and at the courier as `Reem S.`. Sami exported the three sources into one file. Bring them together in one card for each customer, and add nobody who does not exist.\n\n**The file `sources.json`:**\n\n```json\n{\n  "version": 1,\n  "shop": [\n    { "fullName": "Reem Salem", "mobile": "0501234567", "email": "reem@example.com", "lastAt": "2027-01-02T09:30:00Z" },\n    { "fullName": "Fahad", "mobile": "055 987 6543", "email": "", "lastAt": "2026-12-20T15:00:00Z" },\n    { "fullName": "Maha", "mobile": "12345", "email": "maha@example.com", "lastAt": "2026-12-11T08:00:00Z" }\n  ],\n  "courier": [\n    { "receiver": "Reem S.", "phone": "966501234567", "address": { "city": "RYD" }, "deliveredAt": "2026-12-30T17:20:00Z" },\n    { "receiver": "Noor", "phone": "+966 53 111 2222", "deliveredAt": "2027-01-03T11:00:00Z" }\n  ],\n  "till": [\n    { "customer": "reem", "tel": "+966 50 123 4567", "spent": 860, "seenAt": "2026-12-28T18:00:00Z" },\n    { "customer": "Fahad A.", "tel": "0559876543", "spent": 1240.5, "seenAt": "2027-01-01T19:45:00Z" },\n    { "customer": "walk-in", "tel": null, "spent": 64, "seenAt": null }\n  ]\n}\n```\n\n**What `node cards.mjs sources.json` prints:**\n\n```\nshop 3: no phone that can be used\ntill 3: no phone that can be used\nFahad        0559876543  -      1240.50  shop+till\nReem Salem   0501234567  RYD     860.00  shop+courier+till\nNoor         0531112222  -         0.00  courier\n----------------------------------------\nCards: 3, from 8 records, 2 left out\nNo email: 2\n```\n\n**And it writes `cards.json`**, a record with `version: 1` and `cards`, and each card looks like this:\n\n```json\n{\n  "phone": "0501234567",\n  "name": "Reem Salem",\n  "nameFrom": "shop",\n  "email": "reem@example.com",\n  "city": "RYD",\n  "seenAt": "2027-01-02T09:30:00.000Z",\n  "sources": ["shop", "courier", "till"],\n  "spent": 860\n}\n```\n\n**The rules:**\n\n- **The phone ties them together.** Only the digits, and of them the last nine, which have to begin with a 5. If not, there is a line `shop 3: …` and no card. Count from 1 in each source.\n- **The order of the sources:** the shop, then the courier, then the till, in whatever order they are in the file. That a whole source is missing is normal.\n- **The name, the email and the city:** the first value that is not empty. With the name goes its source. What is missing is `null`.\n- **Amounts are added**, in halalas. **Last seen** is the latest, and `null` when there is none.\n- **The order of the cards:** the highest spending first, then by name, and capitals make no difference.\n- **The columns:** the name in 12, a space, the phone, two spaces, the city in 4, a space, the amount in 9, two spaces, the sources. The rule is 40 dashes.\n- **A broken file, a version above 1, or a list in place of the record:** `console.error` with the name of the file, and `process.exit(1)`. The old `cards.json` is not touched. A file with no version is version 1.\n\n**The checker** `check.mjs` is below, with twelve files.\n\n**Part two, `card.html`:** you paste `cards.json`, type the last digits of a phone, and see one card. The date in it is a real date that people can read.\n\n**And part three is on paper:** the card of Reem has values from three sources. Write next to each field why you trusted that source. Then write one question that the customer has to be asked before you send a message.\n\nDo not look at the solution before 9 of 12.'),
  data: `// ----- check.mjs -----
// check.mjs    runs your cards.mjs on twelve small files and compares.   node check.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
const LINE = "-".repeat(40), OLD = '{"version":1,"cards":["old"]}\\n';
const card = more => ({ phone: "0501234567", name: "Reem", nameFrom: "shop", email: null, city: null, seenAt: null, sources: ["shop"], spent: 0, ...more });
const shop = (mobile, more) => ({ fullName: "Reem", mobile, email: "", lastAt: null, ...more });
const till = (tel, more) => ({ customer: "reem", tel, spent: 10, seenAt: null, ...more });
const ride = (phone, more) => ({ receiver: "Reem S.", phone, address: { city: "RYD" }, deliveredAt: null, ...more });
const cases = [
  ["one customer in the shop", { version: 1, shop: [shop("0501234567", { email: "r@example.com" })] },
    [card({ email: "r@example.com" })], ["Reem         0501234567  -         0.00  shop", LINE, "Cards: 1, from 1 records, 0 left out", "No email: 0"]],
  ["three ways to write one phone: one card", { version: 1, shop: [shop("050 123-4567")], courier: [ride("966501234567")], till: [till("+966 50 123 4567")] },
    [card({ city: "RYD", spent: 10, sources: ["shop", "courier", "till"] })], ["Reem         0501234567  RYD      10.00  shop+courier+till", LINE, "Cards: 1, from 3 records, 0 left out", "No email: 1"]],
  ["the shop has no name for it: the next source gives one", { version: 1, till: [till("0501234567")], courier: [ride("0501234567")], shop: [shop("0501234567", { fullName: "  " })] },
    [card({ name: "Reem S.", nameFrom: "courier", city: "RYD", spent: 10, sources: ["shop", "courier", "till"] })], ["Reem S.      0501234567  RYD      10.00  shop+courier+till", LINE, "Cards: 1, from 3 records, 0 left out", "No email: 1"]],
  ["records without a phone that can be used do not meet in one card", { version: 1, shop: [shop("12345")], till: [till(null), till("")] },
    [], ["shop 1: no phone that can be used", "till 1: no phone that can be used", "till 2: no phone that can be used", LINE, "Cards: 0, from 3 records, 3 left out", "No email: 0"]],
  ["amounts are added, and 1.1 + 2.2 is 3.3", { version: 1, till: [till("0501234567", { spent: 1.1 }), till("0501234567", { spent: 2.2 })] },
    [card({ name: "reem", nameFrom: "till", spent: 3.3, sources: ["till"] })], ["reem         0501234567  -         3.30  till", LINE, "Cards: 1, from 2 records, 0 left out", "No email: 1"]],
  ["the latest time wins, and not the last one that was read", { version: 1, shop: [shop("0501234567", { lastAt: "2027-01-02T09:30:00Z" })], till: [till("0501234567", { seenAt: "2026-12-28T18:00:00Z" })] },
    [card({ seenAt: "2027-01-02T09:30:00.000Z", spent: 10, sources: ["shop", "till"] })], null],
  ["no time at all is null, and not 1970", { version: 1, courier: [ride("0501234567", { address: null })] },
    [card({ name: "Reem S.", nameFrom: "courier", sources: ["courier"] })], null],
  ["the highest sales first, equal ones by name", { version: 1, till: [till("0500000001", { customer: "Noor", spent: 9 }), till("0500000002", { customer: "fahad", spent: 9 }), till("0500000003", { customer: "Maha", spent: 100 })] },
    null, ["Maha         0500000003  -       100.00  till", "fahad        0500000002  -         9.00  till", "Noor         0500000001  -         9.00  till", LINE, "Cards: 3, from 3 records, 0 left out", "No email: 3"]],
  ["a file without a version, with the hidden mark of Windows", "\\uFEFF" + JSON.stringify({ shop: [shop("0501234567")] }), [card()], null],
  ["a file that is cut in the middle: a stop, and the old cards stay", '{"version": 1, "shop": [{"fullN', "stop", "sources.json"],
  ["a file from a newer program: a stop, and the old cards stay", { version: 2, people: [] }, "stop", "version 2"],
  ["a list in place of the record: a stop", [shop("0501234567")], "stop", "sources.json"],
];
const program = resolve("cards.mjs");
let right = 0, wrong = 0;
for (const [title, input, cards, lines] of cases) {
  const dir = mkdtempSync(join(tmpdir(), "cards-"));
  const text = typeof input === "string" ? input : JSON.stringify(input, null, 1);
  writeFileSync(join(dir, "sources.json"), text);
  writeFileSync(join(dir, "cards.json"), OLD);
  const run = spawnSync(process.execPath, [program, "sources.json"], { cwd: dir, encoding: "utf8", timeout: 10000 });
  const printed = run.stdout.replaceAll("\\r", "").trimEnd(), saved = readFileSync(join(dir, "cards.json"), "utf8");
  let got = null, want = "", have = "";
  try { got = JSON.parse(saved); } catch { /* shown below */ }
  if (cards === "stop") {
    want = \`process.exit(1), a message with "\${lines}", and cards.json as it was\`;
    have = run.status === 1 && run.stderr.includes(lines) && saved === OLD && !run.stderr.includes("    at ") ? want : \`exit \${run.status}, \${run.stderr.trim().split("\\n").slice(0, 4).join("\\n")}\\ncards.json: \${saved === OLD ? "as it was" : "was changed"}\`;
  } else if (cards !== null && !isDeepStrictEqual(got, { version: 1, cards })) {
    want = JSON.stringify({ version: 1, cards }, null, 1);
    have = saved === OLD ? run.stderr.trim().split("\\n").slice(0, 5).join("\\n") || "cards.json was not written" : saved;
  } else if (lines !== null && printed.split("\\n").map(line => line.trimEnd()).join("\\n") !== lines.join("\\n")) {
    want = lines.join("\\n");
    have = printed || run.stderr.trim().split("\\n").slice(0, 5).join("\\n");
  } else if (existsSync(join(dir, "cards.json.tmp"))) {
    want = "no cards.json.tmp at the end";
  }
  rmSync(dir, { recursive: true });
  if (want === have) { right++; continue; }
  wrong += 1;
  if (wrong > 1) { console.log(\`also wrong: \${title}\`); continue; }         // one at a time
  console.log(\`\\n\${title}\\n--- sources.json\\n\${text}\\n--- should be\\n\${want}\\n--- is\\n\${have}\\n\`);
}
console.log(\`\\n\${right} of \${cases.length} files\`);`,
  doneIf: [
    B('‏`node check.mjs` يقول `12 of 12 files`.', '`node check.mjs` says `12 of 12 files`.'),
    B('أضفت مصدراً رابعاً بسطر واحد في الجدول، بلا كود جديد.', 'You added a fourth source with one line in the table, and no new code.'),
    B('كل سجل متروك مسمّى بمصدره ورقمه.', 'Each record that was left out is named with its source and number.'),
    B('حذفت قوساً من `sources.json`، فبقي `cards.json` القديم كما هو.', 'You removed a bracket from `sources.json`, and the old `cards.json` stayed as it was.'),
    B('الصفحة تقول للنص المكسور ما المشكلة، ولا تسكت.', 'For a broken text the page says what is wrong, and is not silent.'),
    B('كتبت على الورقة سبب الثقة بكل مصدر.', 'You wrote on paper why you trust each source.')
  ],
  solution: B('**الجدول هو قلب البرنامج.** لكل مصدر سطر واحد: اسمنا، ومقابله مكانه عندهم. والمدينة عميقة، فكتبنا الطريق `address.city`، ومشيناه خطوة خطوة بـ`value?.[step]`. مصدر رابع هو سطر رابع، وهذا ما تجرّبه في شرط الانتهاء الثاني.\n\n**ثلاث قواعد للجمع، ولا تخلط بينها.** ما يُختار: `card.email ??= mine.email || null`. الفارغ صار `null` أولاً، ثم `??=` تكتب في الفارغ فقط. وما يُجمع: الهللات. وما يُقارن: الوقت، بعد أن صار تاريخاً.\n\n**السجل للجمع والقائمة للعرض.** ‏`cards[digits]` تصل إلى البطاقة بخطوة واحدة. ولما انتهى الجمع أخذنا `Object.values` ورتّبناها. ولو اعتمدنا على ترتيب السجل لخرج غريباً: مفاتيحه أعداد، فتأتي من الصغير إلى الكبير.\n\n**الهللات لا تخرج.** داخل البرنامج `halalas` لأن الجمع بها دقيق. وعند الباب نفكّها من البطاقة بـ`{ halalas, ...card }` ونكتب `spent`. من يقرأ الملف لا يحتاج إلى معرفة طريقتنا.\n\n**كل توقف قبل أول كتابة.** القراءة، ثم الفحص، ثم الحساب، ثم `.tmp`، ثم تغيير الاسم. في أي لحظة تنقطع فيها الكهرباء يوجد ملف كامل.\n\n**وما الذي لا يعرفه هذا البرنامج؟** جوال واحد لعائلة هو عنده عميل واحد. ومن غيّر رقمه عميلان. اكتب هذا لهدى مع القائمة. البطاقة تخمين جيد، لا حقيقة.',
        '**The table is the heart of the program.** Each source has one line: our name, and where it is on their side. The city is deep, so we wrote the path `address.city`, and walked it step by step with `value?.[step]`. A fourth source is a fourth line, and the second condition for being done lets you try it.\n\n**There are three rules for bringing things together, so do not mix them.** What is chosen: `card.email ??= mine.email || null`. An empty text first becomes `null`, and then `??=` only writes where nothing is. What is added: the halalas. And what is compared: the time, after it became a date.\n\n**A record to collect, and a list to show.** `cards[digits]` reaches a card in one step. When all was collected we took `Object.values` and sorted them. Had we relied on the order of the record, it would look strange: its keys are numbers, so they come from the smallest to the largest.\n\n**The halalas do not go out.** Inside the program it is `halalas`, as sums are exact with them. At the door we take them out of the card with `{ halalas, ...card }`, and write `spent`. Whoever reads the file does not have to know how we work.\n\n**Each stop comes before the first write.** Read, then check, then work it out, then the `.tmp`, and then the change of name. At any moment when the power fails, there is one complete file.\n\n**And what does this program not know?** One phone for a whole family is one customer to it. And somebody with a new number is two. Write this to Huda together with the list. The card is a good guess, and not a fact.'),
  solutionCode: `// ----- cards.mjs -----
// cards.mjs    node cards.mjs sources.json      one card for each customer, in cards.json
import { readFileSync, renameSync, writeFileSync } from "node:fs";

const file = process.argv[2] ?? "sources.json";

// 1. read: a broken or a newer file is a stop, before anything is written
let data;
try {
  data = JSON.parse(readFileSync(file, "utf8").replace("\\uFEFF", ""));
} catch (error) {
  console.error(\`\${file}: \${error.message}\`);
  process.exit(1);
}
if (data === null || typeof data !== "object" || Array.isArray(data)) {
  console.error(\`\${file}: a record with the sources is needed\`);
  process.exit(1);
}
if ((data.version ?? 1) > 1) {
  console.error(\`\${file}: version \${data.version} is newer than this program. Update it.\`);
  process.exit(1);
}

// 2. our name for a field : their path to it. The first source has the last word.
const sources = {
  shop: { name: "fullName", phone: "mobile", email: "email", seenAt: "lastAt" },
  courier: { name: "receiver", phone: "phone", city: "address.city", seenAt: "deliveredAt" },
  till: { name: "customer", phone: "tel", spent: "spent", seenAt: "seenAt" },
};

const cards = {};
let records = 0;
let leftOut = 0;
for (const [source, paths] of Object.entries(sources)) {
  for (const [i, record] of (data[source] ?? []).entries()) {
    records += 1;

    // into our own shape
    const mine = {};
    for (const [ours, path] of Object.entries(paths)) {
      let value = record;
      for (const step of path.split(".")) value = value?.[step];
      mine[ours] = typeof value === "string" ? value.trim() : value ?? "";
    }

    // what ties the sources together
    const digits = String(mine.phone).replace(/[^0-9]/g, "").slice(-9);
    if (digits.length < 9 || !digits.startsWith("5")) {
      console.log(\`\${source} \${i + 1}: no phone that can be used\`);
      leftOut += 1;
      continue;
    }

    cards[digits] ??= { phone: \`0\${digits}\`, name: "", nameFrom: "", email: null, city: null, halalas: 0, seenAt: null, sources: [] };
    const card = cards[digits];
    if (card.name === "" && mine.name) {
      card.name = mine.name;
      card.nameFrom = source;
    }
    card.email ??= mine.email || null;                         // the first that is not empty
    card.city ??= mine.city || null;
    card.halalas += Math.round(Number(mine.spent || 0) * 100);  // amounts are added
    const seen = mine.seenAt ? new Date(mine.seenAt) : null;    // and the latest time wins
    if (seen !== null && (card.seenAt === null || seen > card.seenAt)) card.seenAt = seen;
    if (!card.sources.includes(source)) card.sources.push(source);
  }
}

// 3. a list for people: the highest sales first, and equal ones by name
const names = new Intl.Collator("en", { sensitivity: "base", numeric: true });
const list = [];
for (const { halalas, ...card } of Object.values(cards)) list.push({ ...card, spent: halalas / 100 });
list.sort((a, b) => b.spent - a.spent || names.compare(a.name, b.name));

for (const card of list) {
  console.log(\`\${card.name.padEnd(12)} \${card.phone}  \${(card.city ?? "-").padEnd(4)} \${card.spent.toFixed(2).padStart(9)}  \${card.sources.join("+")}\`);
}
let noEmail = 0;
for (const card of list) if (card.email === null) noEmail += 1;
console.log("-".repeat(40));
console.log(\`Cards: \${list.length}, from \${records} records, \${leftOut} left out\`);
console.log(\`No email: \${noEmail}\`);

// 4. save: all of the new file, or all of the old one
writeFileSync("cards.json.tmp", JSON.stringify({ version: 1, cards: list }, null, 2) + "\\n");
renameSync("cards.json.tmp", "cards.json");

// ----- card.html -----
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Customer card</title></head>
<body>
  <p><label for="json">Paste cards.json:</label></p>
  <p><textarea id="json" rows="8" cols="44">{ "version": 1, "cards": [
  { "phone": "0501234567", "name": "Reem Salem", "nameFrom": "shop", "email": "reem@example.com", "city": "RYD",
    "seenAt": "2027-01-02T09:30:00.000Z", "sources": ["shop", "till"], "spent": 860 },
  { "phone": "0559876543", "name": "Fahad", "nameFrom": "shop", "email": null, "city": null,
    "seenAt": null, "sources": ["shop"], "spent": 1240.5 }
] }</textarea></p>
  <p>
    <label for="phone">Phone, or its end</label>
    <input id="phone" value="4567" inputmode="numeric">
    <button id="go">Find</button>
  </p>
  <pre id="card"></pre>
  <script>
    document.querySelector("#go").addEventListener("click", () => {
      const out = document.querySelector("#card");
      const typed = document.querySelector("#phone").value.trim();
      let data;
      try {
        data = JSON.parse(document.querySelector("#json").value, (key, value) =>
          value !== null && key.endsWith("At") ? new Date(value) : value);
      } catch (error) {
        out.textContent = \`This is not correct JSON: \${error.message}\`;
        return;
      }
      if (!Array.isArray(data?.cards)) {
        out.textContent = 'There is no list "cards" in it.';
        return;
      }
      const found = [];
      for (const card of data.cards) {
        if (typed.length >= 3 && card.phone.endsWith(typed)) found.push(card);
      }
      if (found.length !== 1) {
        out.textContent = \`\${found.length} cards end in "\${typed}". Type more digits.\`;
        return;
      }
      const [{ name, nameFrom, email, city, seenAt, spent }] = found;
      const day = seenAt === null ? "not known" : seenAt.toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "Asia/Riyadh" });
      out.textContent = [
        \`\${name} (from the \${nameFrom})\`,
        \`Email: \${email ?? "ask for it"}\`,
        \`City:  \${city ?? "ask for it"}\`,
        \`Spent: \${spent.toFixed(2)} SAR\`,
        \`Last seen: \${day}\`,
      ].join("\\n");
    });
  </script>
</body>
</html>`,
  pitfalls: [
    B('**كل من لا رقم له في بطاقة واحدة.** النص الفارغ مفتاح صالح. افحص طول الأرقام قبل `cards[digits] ??=`، لا بعدها.', '**All those without a phone in one card.** An empty text is a valid key. Check the length of the digits before `cards[digits] ??=`, and not after it.'),
    B('**آخر ظهور في 1970.** ‏`new Date(null)` تاريخ صالح. اسأل `mine.seenAt ?` أولاً.', '**Last seen in 1970.** `new Date(null)` is a valid date. Ask `mine.seenAt ?` first.'),
    B('**البريد الفارغ يمنع البريد الحقيقي.** ‏`""` ليست `null`، فـ`??=` لا تكتب فوقها. حوّلها بـ`|| null` قبل أن تضعها.', '**An empty email keeps the real one out.** `""` is not `null`, so `??=` does not write over it. Turn it into `null` with `|| null` before you store it.'),
    B('**مقارنة نصوص الوقت.** تنجح ما دامت كلها بالشكل نفسه وبـ`Z`. مصدر واحد يكتب `+03:00` يفسدها. قارن تواريخ.', '**Comparing the texts of the times.** It works as long as all have one form, with a `Z`. One source that writes `+03:00` spoils it. Compare dates.'),
    B('**‏`cards.json` صار `{}` أو `[]` بعد خطأ.** الكتابة حدثت قبل الفحص، أو `catch` أكملت العمل. اجعل التوقف داخل `catch`.', '**`cards.json` became `{}` or `[]` after an error.** It was written before the check, or the `catch` went on. Put the stop into the `catch`.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { a: null };\nconsole.log("a" in o, "b" in o, o.a ?? "x");\n```', 'What does this code print?\n\n```js\nconst o = { a: null };\nconsole.log("a" in o, "b" in o, o.a ?? "x");\n```'), ['true false x'], B('الخانة `a` موجودة وفيها `null`، والبديل يعمل معها.', 'The field `a` is there and holds `null`, and the other value acts on it.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst k = "total";\nconst o = { id: 7, [k]: 92 };\nconsole.log(o.total, o.k);\n```', 'What does this code print?\n\n```js\nconst k = "total";\nconst o = { id: 7, [k]: 92 };\nconsole.log(o.total, o.k);\n```'), ['92 undefined'], B('القوسان أخذا ما في `k`، فلا توجد خانة اسمها `k`.', 'The brackets took what is in `k`, so there is no field with the name `k`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst { total: sum, city = "RYD" } = { total: 40 };\nconsole.log(sum, city);\n```', 'What does this code print?\n\n```js\nconst { total: sum, city = "RYD" } = { total: 40 };\nconsole.log(sum, city);\n```'), ['40 RYD'], B('‏`total` باسم `sum`، والمدينة ناقصة فأخذت البديل.', '`total` under the name `sum`, and the city is missing, so it took the other value.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = { n: 1 };\nconst b = a;\ndelete b.n;\nconsole.log(a.n, Object.keys(a).length);\n```', 'What does this code print?\n\n```js\nconst a = { n: 1 };\nconst b = a;\ndelete b.n;\nconsole.log(a.n, Object.keys(a).length);\n```'), ['undefined 0'], B('اسمان لسجل واحد، فالحذف من أحدهما يظهر في الآخر.', 'Two names for one record, so what is removed by one is gone for the other.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst { x, ...rest } = { x: 1, y: 2, z: 3 };\nconsole.log(rest.x, rest.y + rest.z);\n```', 'What does this code print?\n\n```js\nconst { x, ...rest } = { x: 1, y: 2, z: 3 };\nconsole.log(rest.x, rest.y + rest.z);\n```'), ['undefined 5'], B('‏`rest` فيها ما بقي بعد `x`، أي `y` و`z` فقط.', '`rest` has what is left after `x`, which is only `y` and `z`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { items: [{ n: "a" }, { n: "b", tags: ["new"] }] };\nconsole.log(o.items[1].tags[0], o.items[0].tags?.[0]);\n```', 'What does this code print?\n\n```js\nconst o = { items: [{ n: "a" }, { n: "b", tags: ["new"] }] };\nconsole.log(o.items[1].tags[0], o.items[0].tags?.[0]);\n```'), ['new undefined'], B('العنصر الأول بلا `tags`، فتوقفت `?.` بهدوء.', 'The first element has no `tags`, so `?.` stopped quietly.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { p: { q: 1 } };\nconst c = { ...o };\nc.p.q = 2;\nconsole.log(o.p.q, c === o);\n```', 'What does this code print?\n\n```js\nconst o = { p: { q: 1 } };\nconst c = { ...o };\nc.p.q = 2;\nconsole.log(o.p.q, c === o);\n```'), ['2 false'], B('سجلان مختلفان، لكن الطبقة الداخلية مشتركة بينهما.', 'They are two records, but they share the inner layer.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = { b: 2, 3: 1, a: 9, 1: 5 };\nconsole.log(Object.values(s).join());\n```', 'What does this code print?\n\n```js\nconst s = { b: 2, 3: 1, a: 9, 1: 5 };\nconsole.log(Object.values(s).join());\n```'), ['5,1,2,9'], B('المفاتيح الأعداد أولاً: 1 ثم 3، ثم `b` ثم `a`.', 'The keys that are numbers come first: 1, then 3, and then `b` and `a`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst p = [["a", 1], ["b", 2], ["a", 7]];\nconsole.log(Object.fromEntries(p).a);\n```', 'What does this code print?\n\n```js\nconst p = [["a", 1], ["b", 2], ["a", 7]];\nconsole.log(Object.fromEntries(p).a);\n```'), ['7'], B('المفتاح جاء مرتين، والأخير كتب فوق الأول.', 'The key came twice, and the last was written over the first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst t = JSON.stringify({ n: 5, u: undefined });\nconsole.log(t.length, t);\n```', 'What does this code print?\n\n```js\nconst t = JSON.stringify({ n: 5, u: undefined });\nconsole.log(t.length, t);\n```'), ['7 {"n":5}'], B('بقيت خانة واحدة، وطول النص سبعة حروف مع الأقواس.', 'One field is left, and with its braces the text is seven characters long.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = JSON.parse(\'{"v":"12","w":12}\');\nconsole.log(o.v + 1, o.w + 1);\n```', 'What does this code print?\n\n```js\nconst o = JSON.parse(\'{"v":"12","w":12}\');\nconsole.log(o.v + 1, o.w + 1);\n```'), ['121 13'], B('الأولى نص لأنها بين علامتين، والثانية رقم.', 'The first is a text, as it is in quotes, and the second a number.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet out = "";\nfor (const s of ["1", "{", "[2]"]) {\n  try {\n    JSON.parse(s);\n    out += "y";\n  } catch {\n    out += "n";\n  }\n}\nconsole.log(out);\n```', 'What does this code print?\n\n```js\nlet out = "";\nfor (const s of ["1", "{", "[2]"]) {\n  try {\n    JSON.parse(s);\n    out += "y";\n  } catch {\n    out += "n";\n  }\n}\nconsole.log(out);\n```'), ['yny'], B('رقم وحده JSON سليم، والقوس وحده ليس كذلك.', 'A number alone is correct JSON, and a brace alone is not.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = { x: 1 }, b = { x: 1 };\nconsole.log(a === b, JSON.stringify(a) === JSON.stringify(b));\n```', 'What does this code print?\n\n```js\nconst a = { x: 1 }, b = { x: 1 };\nconsole.log(a === b, JSON.stringify(a) === JSON.stringify(b));\n```'), ['false true'], B('سجلان وُلدا في مكانين، ونصاهما متطابقان.', 'Two records that were born in two places, with texts that are alike.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = {};\nfor (const w of ["a", "b", "a"]) o[w] = (o[w] ?? 0) + 1;\nconsole.log(Object.entries(o).join(" "));\n```', 'What does this code print?\n\n```js\nconst o = {};\nfor (const w of ["a", "b", "a"]) o[w] = (o[w] ?? 0) + 1;\nconsole.log(Object.entries(o).join(" "));\n```'), ['a,2 b,1'], B('عدّاد: `a` مرتين و`b` مرة، وكل زوج يُطبع بفاصلة.', 'A counter: `a` twice and `b` once, and each pair prints with a comma.'), {}),
    Q(B('عميل لم يُسأل عن بريده. كيف تحفظ ذلك لتعرفه بعد سنة؟', 'A customer was never asked for an email. How do you save this, so that you know it in a year?'), [
      B('بلا خانة بريد أصلاً', 'with no field for it at all'),
      B('بخانة فيها نص فارغ', 'with a field that holds an empty text'),
      B('بخانة فيها `"no"`', 'with a field that holds `"no"`'),
      B('بخانة فيها الرقم صفر', 'with a field that holds a zero')
    ], B('الناقص يعني «لم نسأل»، و`null` تعني «سألنا وليس عنده».', 'Missing means “not asked”, and `null` means “asked, and there is none”.')),
    Q(B('‏`"toString" in counts` صحيحة والسجل فارغ. لماذا؟', '`"toString" in counts` is true, and the record is empty. Why?'), [
      B('كل سجل يرث أدوات جاهزة', 'records inherit tools that are ready'),
      B('السجل الفارغ يساوي نصاً', 'an empty record equals a text'),
      B('‏`in` تبحث في القيم', '`in` searches the values'),
      B('الاسم محجوز في اللغة', 'the name is reserved by the language')
    ], B('لهذا نسأل بـ`Object.hasOwn`: هل الخانة للسجل نفسه؟', 'This is why we ask with `Object.hasOwn`: does the field belong to the record itself?')),
    Q(B('تريد تغيير المدينة في نسخة دون أن يتغير الأصل. ما الذي ينسخ كل ما يلزم؟', 'You want to change the city in a copy, and not in the original. What copies all that is needed?'), [
      '`{ ...o, c: { ...o.c, city: "JED" } }`',
      '`{ ...o, c: { city: "JED" } }`',
      '`const n = { ...o }; n.c.city = "JED";`',
      '`const n = o; n.c.city = "JED";`'
    ], B('نسخة من الطبقتين مع المدينة الجديدة، والبقية محفوظة.', 'It copies both layers, puts in the new city, and keeps all the rest.')),
    Q(B('‏`for (const x of prices)` أعطت `prices is not iterable`. ما الإصلاح؟', '`for (const x of prices)` gave `prices is not iterable`. What is the repair?'), [
      '`Object.entries(prices)`',
      '`[...prices]`',
      '`prices.toSorted()`',
      '`JSON.parse(prices)`'
    ], B('السجل ليس قائمة. حوّله إلى أزواج ثم مر عليها.', 'A record is no list. Turn it into pairs, and go over those.')),
    Q(B('الإعدادات: `{ ...chosen, ...defaults }`. ما الذي يلاحظه المستخدم؟', 'The settings: `{ ...chosen, ...defaults }`. What does the user notice?'), [
      B('اختياراته لا تعمل', 'no choice has any effect'),
      B('البرنامج يتوقف', 'the program stops'),
      B('الإعدادات تختفي كلها', 'all the settings are gone'),
      B('كل إعداد يظهر مرتين', 'each setting shows twice')
    ], B('الأخير يكتب فوق الأول، فالبديل مسح ما اختاره.', 'The last one is written over the first, so the defaults wiped out the choice.')),
    Q(B('كيف تمر على مفاتيح سجلين معاً بلا تكرار؟', 'How do you go over the keys of two records together, with no repeats?'), [
      '`Object.keys({ ...a, ...b })`',
      '`Object.keys(a, b)`',
      '`Object.keys(a) + Object.keys(b)`',
      '`Object.keys([a, b])`'
    ], B('الدمج يجعل المفتاح المشترك واحداً، ثم تأخذ الأسماء.', 'Merging makes a shared key into one, and then you take the names.')),
    Q(B('‏JSON فيه قيمة `NaN` حُفظت. ماذا يقرأ البرنامج التالي؟', 'A `NaN` was saved as JSON. What does the next program read?'), [
      '`null`',
      '`NaN`',
      '`0`',
      '`"NaN"`'
    ], B('لا يوجد `NaN` في JSON، فيُكتب `null`، ويضيع أثر الخطأ.', 'JSON has no `NaN`, so `null` is written, and the trace of the mistake is lost.')),
    Q(B('أين تضع `try` حين تقرأ ملفاً فيه ألف سطر، كل سطر JSON وحده؟', 'Where do you put the `try` for a file of a thousand lines, each a JSON text of its own?'), [
      B('داخل الحلقة، حول `parse`', 'in the loop, around `parse`'),
      B('حول الحلقة كلها', 'around the whole loop'),
      B('حول البرنامج كله', 'around the whole program'),
      B('بعد الحلقة مباشرة', 'right after the loop')
    ], B('هكذا يُترك السطر المكسور وحده، ويكمل الباقي.', 'This way only the broken line is left out, and the rest goes on.')),
    Q(B('بنيت النص بيدك: `\'{"name":"\' + name + \'"}\'`. متى ينكسر؟', 'You built the text by hand: `\'{"name":"\' + name + \'"}\'`. When does it break?'), [
      B('حين يأتي اسم فيه `"`', 'with a name that has a `"`'),
      B('حين يأتي اسم عربي', 'with an Arabic name'),
      B('حين يأتي اسم طويل', 'with a long name'),
      B('حين يأتي اسم فيه مسافة', 'with a name that has a space')
    ], B('العلامة داخل الاسم تُنهي النص قبل مكانه. `stringify` تعالجها.', 'The quote in the name ends the text too early. `stringify` takes care of it.')),
    Q(B('لماذا تسمّي خانات الوقت كلها بنهاية واحدة مثل `At`؟', 'Why do all the fields with a time get one ending, such as `At`?'), [
      B('ليعرفها المُحيي من اسمها', 'so that the reviver knows them by name'),
      B('لأن JSON يطلب ذلك', 'because JSON asks for it'),
      B('لتُرتّب في آخر السجل', 'so that they come last in the record'),
      B('ليصير الملف أصغر حجماً', 'so that the file gets smaller')
    ], B('الاسم وعد يفهمه الكود، فلا يخمّن من شكل النص.', 'The name is a promise that code understands, so it need not guess from how the text looks.')),
    Q(B('الملف من النسخة 1 والبرنامج يعرف 3. لماذا `if` منفصلة لكل خطوة؟', 'The file is version 1, and the program knows 3. Why an `if` of its own for each step?'), [
      B('ليمر الملف على كل الخطوات', 'so that it goes through all the steps'),
      B('لأن `else` أبطأ بكثير', 'because `else` is much slower'),
      B('لتُحفظ النسخ الثلاث معاً', 'so that all three versions are kept'),
      B('لأن الأرقام ليست نصوصاً', 'because numbers are not texts')
    ], B('‏`else if` تنفذ خطوة واحدة فقط، فيبقى الملف في النسخة 2.', 'An `else if` only does one step, and leaves the file at version 2.')),
    Q(B('‏`typeof order.items === "object"` صحيحة. هل هي قائمة؟', '`typeof order.items === "object"` is true. Is it a list?'), [
      B('لا نعرف بعد', 'we do not know yet'),
      B('نعم، دائماً', 'yes, always'),
      B('لا، بل سجل', 'no, it is a record'),
      B('نعم، إن لم تكن فارغة', 'yes, if it is not empty')
    ], B('القائمة والسجل و`null` كلها `object`. اسأل `Array.isArray`.', 'A list, a record and `null` are all `object`. Ask `Array.isArray`.')),
    Q(B('اسم العميل من المتجر والمدينة من التوصيل والمبلغ من الكاشير. ما الذي تضيفه إلى البطاقة؟', 'The name is from the shop, the city from the courier, the amount from the till. What do you add to the card?'), [
      B('من أين جاءت القيم', 'where the values came from'),
      B('عدد حروف الاسم', 'how many letters the name has'),
      B('ترتيب البطاقة في الملف', 'the place of the card in the file'),
      B('نسخة من كل المصادر', 'a copy of all of the sources')
    ], B('حين يسأل أحد عن قيمة غريبة يكون الجواب في البطاقة نفسها.', 'When somebody asks about a strange value, the answer is in the card itself.')),
    Q(B('‏`undefined` في اختيار المستخدم كتبت فوق البديل. ما الحل؟', 'An `undefined` in what the user chose was written over the default. What is the repair?'), [
      B('ترك الناقص قبل الدمج', 'leave out what is missing before you merge'),
      B('عكس ترتيب الدمج', 'merge in the other order'),
      B('حذف البديل من البرنامج', 'remove the defaults from the program'),
      B('تحويل الكل إلى نص', 'turn all of it into a text')
    ], B('الخانة الموجودة تُكتب ولو كانت بلا قيمة، فلا تدخلها.', 'A field that is there is written even without a value, so do not let it in.')),
    Q(B('أي سؤال يجيبه صف لكل صنف، ولا يجيبه صف لكل طلب؟', 'Which question is answered by a row for each item, and not by a row for each order?'), [
      B('كم كيساً من هذا البن؟', 'how many bags of this coffee?'),
      B('كم طلباً من الرياض؟', 'how many orders from Riyadh?'),
      B('كم مجموع رسوم التوصيل؟', 'what is the sum of the delivery fees?'),
      B('كم عميلاً طلب اليوم؟', 'how many customers ordered today?')
    ], B('تفاصيل الصنف تضيع حين تجمع الطلب في صف واحد.', 'The details of an item are lost when an order is put into one row.')),
    Q(B('‏`writeFileSync` كتبت نصف الملف ثم انقطعت الكهرباء. ما الذي كان يحميك؟', '`writeFileSync` wrote half of the file, and the power failed. What would have protected you?'), [
      B('ملف `.tmp` ثم تغيير الاسم', 'a `.tmp` file, then a change of name'),
      B('كتابة الملف في سطر واحد', 'to write the file as one line'),
      B('‏`try` حول أمر الكتابة', 'a `try` around the command that writes'),
      B('قراءة الملف مرة ثانية', 'to read the file a second time')
    ], B('الملف الحقيقي لا يُلمس حتى يكتمل الجديد بجانبه.', 'The real file is not touched until the new one is complete next to it.')),
    Q(B('‏`isDeepStrictEqual` قالت `false` بعد الحفظ والقراءة. أين تبحث أولاً؟', '`isDeepStrictEqual` said `false` after saving and reading. Where do you look first?'), [
      B('في التواريخ و`undefined`', 'at dates, and at `undefined`'),
      B('في ترتيب الخانات', 'at the order of the fields'),
      B('في الأسماء العربية', 'at the Arabic names'),
      B('في الأرقام الصغيرة', 'at the small numbers')
    ], B('هذه التي لا تعرفها JSON. والترتيب لا يهم هذه المقارنة.', 'These are what JSON does not know. And this comparison does not care about the order.')),
    Q(B('لماذا لا تكفي الأسماء لربط سجلات العميل نفسه؟', 'Why are names not enough to tie the records of one customer together?'), [
      B('تُكتب بأشكال وتتكرر', 'they are typed in many ways, and shared'),
      B('طولها يختلف عن الجوال', 'they are not as long as a phone'),
      B('لا تصلح مفتاحاً في السجل', 'they can not be a key in a record'),
      B('يرفضها JSON بالعربية', 'JSON refuses them in Arabic')
    ], B('الشخص نفسه بثلاث كتابات، واسم واحد لأشخاص كثيرين.', 'One person is typed in three ways, and one name belongs to many people.')),
    Q(B('الخدمة ردت بـ`{ "data": [ … ] }` و`reply.length` هي `undefined`. ما السبب؟', 'The service answered with `{ "data": [ … ] }`, and `reply.length` is `undefined`. Why?'), [
      B('القائمة داخل `data`', 'the list is inside `data`'),
      B('القائمة فارغة', 'the list is empty'),
      B('الرد لم يصل بعد', 'the answer has not come yet'),
      B('‏`length` للنصوص فقط', '`length` is only for texts')
    ], B('‏`reply` سجل لا قائمة. الطول في `reply.data.length`.', '`reply` is a record and no list. The length is in `reply.data.length`.')),
    O(B('قراءة ملف والحفظ فوقه بأمان. رتّب:', 'Reading a file and saving over it safely. Put it in order.'), [
      B('اقرأ نص الملف', 'read the text of the file'),
      B('حوّله إلى بيانات داخل `try`', 'parse it in a `try`'),
      B('افحص النسخة والشكل', 'check the version and the shape'),
      B('غيّر البيانات', 'change the data'),
      B('اكتب في ملف `.tmp`', 'write into a `.tmp` file'),
      B('غيّر الاسم إلى الحقيقي', 'change its name to the real one')
    ], B('كل فحص يسبق أول كتابة، والحقيقي يُستبدل في آخر خطوة.', 'Each check comes before the first write, and the real file is replaced in the last step.')),
    O(B('مورد أرسل قائمة أسعار جديدة. رتّب معرفة ما تغيّر:', 'A supplier sent a new list of prices. Put finding what changed in order.'), [
      B('حوّل القائمتين إلى سجلين', 'turn both lists into records'),
      B('اجمع مفاتيح الاثنين', 'collect the keys of both'),
      B('قارن القيمتين لكل مفتاح', 'compare the two values for each key'),
      B('سمِّ الجديد والمحذوف والمتغير', 'name what is new, removed and changed'),
      B('رتّب من أكبر تغيير', 'sort from the largest change')
    ], B('مفاتيح الاثنين معاً، وإلا فاتك المحذوف كله.', 'It has to be the keys of both, or you miss all that was removed.')),
    O(B('جمع سجلات عميل من ثلاثة مصادر. رتّب:', 'Bringing the records of a customer together from three sources. Put it in order.'), [
      B('حوّل السجل إلى أسماء خاناتك', 'turn the record into your own field names'),
      B('نظّف الجوال', 'clean the phone'),
      B('اترك من لا جوال صالحاً له', 'leave out those without one that can be used'),
      B('ابحث عن البطاقة بالجوال أو أنشئها', 'find the card by the phone, or make it'),
      B('أضف إليها القيم حسب قواعدها', 'add the values to it by their rules')
    ], B('الفحص قبل البطاقة، حتى لا يجتمع من لا رقم لهم.', 'The check comes before the card, so that those without a number do not meet in one.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst d = JSON.parse(\'{"xs":[3,1,2]}\', (k, v) => Array.isArray(v) ? v.length : v);\nconsole.log(d.xs);\n```', 'What does this code print?\n\n```js\nconst d = JSON.parse(\'{"xs":[3,1,2]}\', (k, v) => Array.isArray(v) ? v.length : v);\nconsole.log(d.xs);\n```'), ['3'], B('الدالة مرت على الخانة `xs`، ووضعت طول القائمة مكانها.', 'The function came to the field `xs`, and put the length of the list in its place.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst who = "phone";\nconst c = { name: "Reem", phone: null };\nconsole.log(c[who] ?? "none", c.who ?? "no field");\n```', 'What does this code print?\n\n```js\nconst who = "phone";\nconst c = { name: "Reem", phone: null };\nconsole.log(c[who] ?? "none", c.who ?? "no field");\n```'), ['none no field'], B('‏`c[who]` هي `c.phone` وفيها `null`، ولا توجد خانة `who`.', '`c[who]` is `c.phone`, which holds `null`, and there is no field `who`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = [{ id: 4 }, { id: 9 }];\nconst by = {};\nfor (const x of list) by[x.id] = x;\nby[4].seen = true;\nconsole.log(list[0].seen, by[5]?.seen);\n```', 'What does this code print?\n\n```js\nconst list = [{ id: 4 }, { id: 9 }];\nconst by = {};\nfor (const x of list) by[x.id] = x;\nby[4].seen = true;\nconsole.log(list[0].seen, by[5]?.seen);\n```'), ['true undefined'], B('الفهرس يحمل السجلات نفسها، ولا يوجد رقم 5 فيه.', 'The index holds the same records, and there is no number 5 in it.'), {}),
    T(B('كيف تكتب `data` في نص JSON مرتب بمسافتين لكل طبقة؟ اكتب الأمر كاملاً.', 'How do you write `data` into a JSON text with two spaces for each layer? Write the whole command.'), ['JSON.stringify(data, null, 2)', 'JSON.stringify(data,null,2)'], B('المكان الأوسط يختار الخانات، والأخير عدد المسافات.', 'The place in the middle chooses fields, and the last is the number of spaces.'), {})
  ]
};
