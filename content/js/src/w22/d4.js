// JavaScript week 22, day 4 — Apps Script with Gmail, Drive, Docs and Calendar: mail that goes out once, the inbox as a source (threads and messages), a document from a template, events without duplicates, and whose permission the code uses.
// Checked against the Apps Script documentation on 2027-01-02 (quotas, scopes, replaceText, deployments). The examples run in google.mjs, a small model of our own; they were not run in a Google account.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البريد والملفات والتقويم', 'Mail, files and the calendar'),
  goal: B('ترسل رسالة مرة واحدة وبعد تجربة، وتقرأ مرفقات البريد بلا أن تفوتك واحدة، وتخرج PDF من قالب، وتجعل التقويم يطابق الجدول، وتعرف بإذن من يعمل كل ذلك.',
        'You send a mail once and after a trial, read the attachments of your inbox without missing one, make a PDF from a template, keep the calendar in line with the sheet, and know with whose permission all of that runs.'),
  learn: [
    L(B('رسالة لا تُسحب', 'A mail that cannot be taken back'),
      B('الصف الخاطئ في جدول تصلحه. الرسالة الخاطئة إلى 80 زبوناً لا تصلحها. فالبريد يحتاج خطوات أكثر من الجدول.\n\n**ثلاث درجات، واصعدها بالترتيب:**\n\n1. **إلى نفسك.** إعداد `MAIL_TO` في Properties: إن كان موجوداً ذهبت كل الرسائل إليه، وفي العنوان اسم صاحبها الحقيقي.\n2. **مسوّدة.** ‏`GmailApp.createDraft(to, subject, body, options)`: تظهر في Drafts، وإنسان يقرأ ويضغط إرسال.\n3. **إرسال.** ‏`MailApp.sendEmail({ to, subject, body, htmlBody, name, replyTo })`.\n\nبعض الأعمال تبقى عند الثانية إلى الأبد، وهذا جيد: عرض سعر يكتبه الكود، ويرسله عمر بعد أن ينظر.\n\n**نص وHTML معاً.** ‏`htmlBody` جميلة، و`body` لمن لا يرى HTML. وكل قيمة تدخل HTML **تُهرَّب**: اسم زبون مثل `<b>Ali` يكسر الرسالة، و`<a href=…>` يضع رابطه في رسالة باسم المتجر.\n\n**ومرة واحدة.** كالأمس: عمود `mailed` يُكتب بعد كل رسالة. واقرأه قبل أن ترسل.\n\n**وعد الباقي أولاً:** ‏`MailApp.getRemainingDailyQuota()`. والعد **بالمستلمين**، لا بالرسائل: رسالة إلى ثلاثة تأخذ ثلاثة.\n\n**ولا تضع الزبائن معاً في `to`.** كل واحد يرى عناوين الباقين. رسالة لكل زبون.\n\n**و`MailApp` أم `GmailApp`؟** الأولى ترسل فقط، وتطلب إذن الإرسال وحده. والثانية تطلب إذناً **بكل بريدك**: قراءة وحذفاً. إن كنت ترسل فقط فاستعمل الأولى.',
        'A wrong row in a sheet can be put right. A wrong mail to 80 customers cannot. So mail needs more steps than a sheet.\n\n**There are three stairs, and you go up in this order:**\n\n1. **To yourself.** A setting `MAIL_TO` in the properties: if it is there, all mails go to it, with the name of the real receiver in the subject.\n2. **A draft.** `GmailApp.createDraft(to, subject, body, options)`: it shows up under Drafts, and a person reads it and clicks send.\n3. **Sending.** `MailApp.sendEmail({ to, subject, body, htmlBody, name, replyTo })`.\n\nSome work stays on the second stair for ever, and that is good: an offer that the code writes, and that Omar sends after having a look.\n\n**Text and HTML together.** The `htmlBody` is pretty, and the `body` is for those who do not see HTML. And each value that goes into HTML is **escaped**: the name of a customer such as `<b>Ali` breaks the mail, and an `<a href=…>` puts their link into a mail in the name of the shop.\n\n**And once.** As yesterday: a column `mailed` is written after each mail. And read it before you send.\n\n**And count what is left first:** `MailApp.getRemainingDailyQuota()`. What counts is the **receivers**, and not the mails: one mail to three people takes three.\n\n**And do not put customers together into `to`.** Each of them sees the addresses of the others. One mail for each customer.\n\n**And `MailApp` or `GmailApp`?** The first one only sends, and asks for the right to send and nothing else. The second one asks for the right to **all of your mail**: reading and deleting too. If you only send, use the first.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
const escape_ = text => String(text).replace(/[&<>"']/g, letter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[letter]);
function mail_({ to, subject, lines }) {
  const test = PropertiesService.getScriptProperties().getProperty("MAIL_TO");
  MailApp.sendEmail({ to: test || to, subject: test ? "[for " + to + "] " + subject : subject, body: lines.join("\\\\n"), htmlBody: lines.map(line => "<p>" + escape_(line) + "</p>").join(""), name: "Mokha Coffee" });
}
function thank() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders"), rows = sheet.getDataRange().getValues();
  const waiting = rows.map(([name, to, mailed], i) => ({ row: i + 1, name, to, mailed })).slice(1).filter(one => one.mailed === "" && /^[^@\\\\s,]+@[^@\\\\s,]+$/.test(one.to));
  if (MailApp.getRemainingDailyQuota() < waiting.length) throw new Error("not enough mails are left today. Nothing was sent");
  for (const { row, name, to } of waiting) {
    mail_({ to, subject: "Your order is on its way", lines: ["Dear " + name + ",", "your coffee left the shop today."] });
    sheet.getRange(row, 3).setValue(new Date());
    SpreadsheetApp.flush();
  }
  return waiting.length;
}\`;
const sheets = { Orders: [["name", "mail", "mailed"], ["Reem", "reem@shop.test", ""], ["<b>Ali & sons", "ali@shop.test", ""], ["Fahad", "fahad@shop.test, maha@shop.test", ""], ["Maha", "", ""]] };
const trial = makeGoogle({ sheets, properties: { MAIL_TO: "huda@mokha.test" } });
console.log("trial:", trial.run(code, "thank"), trial.mails.map(({ to, subject }) => \`\${to} \${subject}\`));
const real = makeGoogle({ sheets });
console.log("real: ", real.run(code, "thank"), "sent, and a second click sends", real.run(code, "thank"));
console.log(real.mails[1].to, "|", real.mails[1].htmlBody);`,
      B('وضعوا 60 عنواناً في `to` ليوفروا الحصة. لم يوفروا شيئاً، وصار عند كل زبون عناوين الباقين.', 'They put 60 addresses into `to` to save on the share. Nothing was saved, and each customer had the addresses of all the others.'), { node: 1 }),
    L(B('البريد الوارد مصدر بيانات', 'The inbox as a source of data'),
      B('شركة Swift ترسل كل مساء رسالة معها ملف CSV: حالة كل شحنة. اليوم يفتحها نور وينقلها بيده.\n\n```js\nconst threads = GmailApp.search(\'from:reports@swift.test has:attachment newer_than:7d -label:mokha-done\', 0, 50);\n```\n\nالبحث هو نفسه الذي تكتبه في أعلى Gmail. جرّبه هناك أولاً، وانظر ماذا يأتي.\n\n**Gmail يعطيك محادثات، لا رسائل.** والمحادثة (thread) فيها رسالة أو عشرون. وهنا الفخ الأكبر:\n\n- العلامة (label) توضع على **المحادثة** كلها.\n- رسالة الغد بالعنوان نفسه قد تدخل المحادثة القديمة، وعليها علامة `mokha-done`.\n- فلا يجدها البحث، ولا يشتكي أحد.\n\n**فلا تجعل العلامة هي الذاكرة.** الذاكرة هي **رقم الرسالة**: ‏`message.getId()`، في ورقة `Log` في الجدول. والبحث يضيّق فقط، بالأيام. والعلامة للناس، ليروا ما عُمل.\n\n**ومن الذي أرسل؟** ‏`from:` تبحث في نص يكتبه المرسل. لا تنفّذ أمراً لأن رسالة قالت ذلك. اقرأ **بيانات** فقط، وافحصها كما تفحص كل شيء من الخارج.\n\n**والمرفق:** ‏`message.getAttachments()` قائمة. اختر بالاسم والنوع، لا «الأول»: توقيع الرسالة وصورتها مرفقات أيضاً. ثم `getDataAsString("UTF-8")`، ومحلل CSV الذي كتبته في الأسبوع 19، أو `Utilities.parseCsv`.\n\n**والترتيب:** من القديم إلى الجديد. البحث يعيد الأحدث أولاً، فإن كتبت بترتيبه غلبت حالة الأمس حالة اليوم.',
        'Each evening the courier Swift sends a mail with a CSV file: the state of each parcel. Today Noor opens it and copies it by hand.\n\n```js\nconst threads = GmailApp.search(\'from:reports@swift.test has:attachment newer_than:7d -label:mokha-done\', 0, 50);\n```\n\nThe search is the same one that you type at the top of Gmail. Try it there first, and see what comes.\n\n**Gmail gives you threads, and not messages.** A thread has one message in it, or twenty. And here is the biggest trap:\n\n- A label is put on the **whole thread**.\n- The message of tomorrow with the same subject may land in the old thread, which has the label `mokha-done`.\n- So the search does not find it, and nobody complains.\n\n**So do not make the label the memory.** The memory is **the id of the message**: `message.getId()`, in a sheet `Log`. The search only narrows things down, by days. And the label is for people, so that they can see what has been done.\n\n**And who sent it?** `from:` looks at a text that the sender wrote. Do not carry out an order because a mail says so. Read **data** only, and check it as you check everything from outside.\n\n**And the attachment:** `message.getAttachments()` is a list. Choose by name and kind, and not “the first”: the picture in a signature is an attachment too. Then `getDataAsString("UTF-8")`, and the CSV reader that you wrote in week 19, or `Utilities.parseCsv`.\n\n**And the order:** from old to new. The search gives the newest first, and if you write in that order, the state of yesterday wins over the state of today.'),
      `import { makeGoogle } from "./google.mjs";

const common = \`
function read_(message) {
  const file = message.getAttachments().find(one => /^swift.*\\\\.csv$/i.test(one.getName()));
  if (!file) return [];
  return file.getDataAsString("UTF-8").trim().split(/\\\\r?\\\\n/).slice(1).map(line => line.split(",")).filter(cells => cells.length === 2);
}
const book = () => SpreadsheetApp.getActive();\`;
const byLabel = common + \`
function collect() {
  const done = GmailApp.getUserLabelByName("mokha-done") || GmailApp.createLabel("mokha-done");
  for (const thread of GmailApp.search("from:reports@swift.test has:attachment -label:mokha-done", 0, 50)) {
    for (const message of thread.getMessages()) for (const [order, state] of read_(message)) book().getSheetByName("States").appendRow([order, state]);
    thread.addLabel(done);
  }
}\`;
const byId = common + \`
function collect() {
  const log = book().getSheetByName("Log"), known = new Set(log.getDataRange().getValues().map(([id]) => id));
  const messages = GmailApp.search("from:reports@swift.test has:attachment newer_than:7d", 0, 50).flatMap(thread => thread.getMessages()).filter(one => !known.has(one.getId())).sort((a, b) => a.getDate() - b.getDate());
  for (const message of messages) {
    for (const [order, state] of read_(message)) book().getSheetByName("States").appendRow([order, state]);
    log.appendRow([message.getId(), message.getDate()]);
  }
}\`;
const letter = (day, text) => ({ from: "reports@swift.test", subject: "Parcels", date: \`2027-01-0\${day}T18:00:00+03:00\`, files: [{ name: "logo.png", type: "image/png" }, { name: "swift-parcels.csv", type: "text/csv", text: \`order,state\\n\${text}\` }] });
for (const [name, code] of [["label", byLabel], ["id", byId]]) {
  const google = makeGoogle({ now: new Date("2027-01-04T20:00:00+03:00"), sheets: { States: [], Log: [["message", "date"]] }, inbox: [letter(3, "MK-1,packed"), letter(4, "MK-1,sent\\nMK-2,packed")] });
  google.run(code, "collect"); google.run(code, "collect");
  const first = google.grid("States").map(row => row.join(" ")).join(", ");
  google.clock.time += 86_400_000;
  google.arrive(letter(5, "MK-2,sent"), 1);                              // tomorrow's message lands in the same thread
  google.run(code, "collect");
  console.log(name.padEnd(5), "|", first, "| the next day:", google.grid("States").slice(3).map(row => row.join(" ")).join(", ") || "NOTHING NEW");
}`,
      B('عمل مع العلامات شهراً كاملاً. ثم صارت الشركة ترسل بالعنوان نفسه كل يوم، فجمعها Gmail في محادثة واحدة، وتوقف كل شيء بصمت.', 'It worked with labels for a whole month. Then the courier used the same subject each day, Gmail put them into one thread, and everything stopped without a word.'), { node: 1 }),
    L(B('مستند من قالب', 'A document from a template'),
      B('كل عرض سعر عند عمر: ينسخ ملف الأمس، ويغيّر الاسم والمبلغ، وينسى أحدها. اجعل للمتجر **قالباً** واحداً فيه أماكن فارغة: `{{name}}` و`{{total}}`.\n\nالطريق خمس خطوات:\n\n```js\nconst copy = DriveApp.getFileById(TEMPLATE).makeCopy(`Offer ${order}`, folder);\nconst doc = DocumentApp.openById(copy.getId());\ndoc.getBody().replaceText("\\\\{\\\\{name\\\\}\\\\}", name);\ndoc.saveAndClose();\nconst pdf = folder.createFile(copy.getAs(MimeType.PDF));\n```\n\n**خمسة أماكن يقع فيها الناس:**\n\n1. **يعدّلون القالب نفسه.** النسخة أولاً، ثم التعديل. وإلا صار القالب «عرض ريم» إلى الأبد.\n2. **‏`replaceText` تأخذ نمطاً، لا نصاً.** نص القوس `{` له معنى فيه، فاكتب قبله `\\\\`. والنقطة تعني أي حرف.\n3. **بلا `saveAndClose` قبل الـ PDF** قد تخرج النسخة القديمة: التعديلات لم تصل بعد.\n4. **مكان نُسي.** ابحث عن `{{` في النص بعد الملء. إن بقي واحد فلا ترسل شيئاً.\n5. **رأس الصفحة وذيلها** ليسا في `getBody()`. لهما `getHeader()` و`getFooter()`.\n\n**والملفات في Drive تُعرف بالرقم، لا بالاسم.** ملفان في مجلد واحد قد يحملان الاسم نفسه، بلا شكوى. ولهذا `getFilesByName` تعيد **قائمة تمشي فيها** (`hasNext`، `next`)، لا ملفاً.\n\nفضغطة ثانية تصنع «Offer MK-1» ثانياً. الحل: احفظ رقم الملف في صف الطلب، وإن كان موجوداً فلا تصنع جديداً.\n\n**وامسح ما صنعته في الطريق:** النسخة التي أخذت منها الـ PDF: ‏`copy.setTrashed(true)`. تذهب إلى السلة، وتعود منها ثلاثين يوماً.',
        'Each offer of Omar\'s goes like this: copy the file of yesterday, change the name and the amount, and forget one of them. Give the shop **one template** with empty places: `{{name}}` and `{{total}}`.\n\nThe way has five steps:\n\n```js\nconst copy = DriveApp.getFileById(TEMPLATE).makeCopy(`Offer ${order}`, folder);\nconst doc = DocumentApp.openById(copy.getId());\ndoc.getBody().replaceText("\\\\{\\\\{name\\\\}\\\\}", name);\ndoc.saveAndClose();\nconst pdf = folder.createFile(copy.getAs(MimeType.PDF));\n```\n\n**Here are five places where people fall:**\n\n1. **They change the template itself.** First the copy, and then the change. Or the template says “Offer for Reem” for ever.\n2. **`replaceText` takes a pattern, and not a text.** A `{` means something in it, so write `\\\\` in front. And a dot means any letter.\n3. **Without `saveAndClose` before the PDF** the old state may come out: the changes have not arrived yet.\n4. **A place was forgotten.** Look for `{{` in the text after filling it. If one is left, send nothing.\n5. **The header and footer of the page** are not in `getBody()`. They have `getHeader()` and `getFooter()`.\n\n**And files in Drive are known by their id, not by their name.** Two files in one folder may have the same name, and nobody complains. That is why `getFilesByName` gives you **a list to walk through** (`hasNext`, `next`), and not a file.\n\nSo a second click makes a second “Offer MK-1”. The answer: keep the id of the file in the row of the order, and if it is there, do not make a new one.\n\n**And clean up what you made on the way:** the copy from which you took the PDF: `copy.setTrashed(true)`. It goes to the trash, and can come back from there for thirty days.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function fill_(text, values, replace) {
  for (const [name, value] of Object.entries(values)) replace("\\\\\\\\{\\\\\\\\{" + name + "\\\\\\\\}\\\\\\\\}", String(value));
  const left = text().match(/\\\\{\\\\{[^}]*\\\\}\\\\}/g);
  if (left) throw new Error("these places are still empty: " + left.join(", "));
}
function makeOffer(row) {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders"), [order, name, total, known] = sheet.getRange(row, 1, 1, 4).getValues()[0];
  if (known) return "it is there already: " + known;
  const folder = DriveApp.getFolderById("Offers"), copy = DriveApp.getFileById("f1").makeCopy("Offer " + order, folder);
  try {
    const doc = DocumentApp.openById(copy.getId()), body = doc.getBody();
    fill_(() => body.getText(), { name, total: Number(total).toFixed(2) }, (pattern, value) => body.replaceText(pattern, value));
    doc.saveAndClose();
    const pdf = folder.createFile(copy.getAs(MimeType.PDF));
    sheet.getRange(row, 4).setValue(pdf.getId());
    return pdf.getName();
  } finally { copy.setTrashed(true); }                            // with a mistake as well: no half-filled file stays
}
function carelessOffer() {                                        // the template itself, and a dot that means any letter
  const body = DocumentApp.openById("f1").getBody();
  body.replaceText("{{name}}", "Reem"); body.replaceText("1.5", "2.0");
}\`;
const sheets = { Orders: [["order", "name", "total", "file"], ["MK-1", "Reem", 92, ""]] };
for (const text of ["Dear {{name}}, the total is {{total}} SAR.", "Dear {{name}}, the total is {{total}} SAR until {{day}}."]) {
  const google = makeGoogle({ sheets, files: { "Templates/Offer": text, "Offers/note": "-" } });
  for (let click = 1; click <= 2; click += 1) try { console.log(google.run(code, "makeOffer", 2)); } catch (error) { console.log(error.message); }
  console.log("   files:", google.files().filter(one => !one.startsWith("Offers/note")).join(" | "));
}
const google = makeGoogle({ files: { "Templates/Offer": "{{name}}: 1.5 kg, call 105" } });
google.run(code, "carelessOffer");
console.log("the template after one careless run:", google.files()[0]);`,
      B('القالب نفسه تغيّر مرة واحدة. وخرج 40 عرضاً وفي كل منها «عزيزتي ريم».', 'The template itself was changed once. 40 offers went out, and each began with “Dear Reem”.'), { node: 1 }),
    L(B('موعد في التقويم، مرة واحدة', 'An event in the calendar, once'),
      B('كل توصيل كبير يجب أن يظهر في تقويم المتجر. والطلب يتغير: يوم آخر، أو إلغاء. الكود الأول الذي يكتبه كل الناس:\n\n```js\ncalendar.createEvent(`Delivery ${order}`, start, end);\n```\n\nيعمل أول مرة. وفي الليلة التالية يصنع موعداً ثانياً للطلب نفسه، وهكذا.\n\n**الفكرة التي تحتاجها: اجعل الواقع يطابق الجدول.** لا «اصنع موعداً»، بل: هذا الطلب، هل له موعد؟\n\n| في الجدول | في التقويم | افعل |\n|---|---|---|\n| موجود | لا | اصنع، واحفظ رقمه في الصف |\n| موجود | بالوقت نفسه | **لا شيء** |\n| موجود بوقت آخر | موجود | غيّر وقته |\n| ملغى | موجود | احذفه، وأفرغ الرقم |\n\nهكذا تشغّله مئة مرة، والنتيجة نفسها. ولهذا الأسلوب اسم: **المطابقة** (reconciling). يصلح لكل ما له حال: مواعيد، ومستخدمون، وأسعار.\n\n**وكيف تعرف موعدك؟** احفظ `event.getId()` في الصف. ولا تبحث بالعنوان: سيغيّره أحد. ويمكن أن تضع على الموعد نفسه علامة لا يراها الناس: ‏`event.setTag("order", "MK-1")`.\n\n**وحذفه أحد من التقويم؟** ‏`getEventById` تعيد `null`. فهو غير موجود: اصنعه من جديد، أو اسأل لماذا حُذف. اختر، ولا تدع الكود ينهار.\n\n**والوقت:** خلية التاريخ وخلية الساعة تعطيان شيئين. ركّب الوقت بالمنطقة صراحة: ‏`new Date("2027-01-05T10:00:00+03:00")`. أما `new Date(2027, 0, 5, 10)` فبمنطقة الكود، وقد تكون غير ما تظن.\n\n**والضيوف:** ‏`{ guests: "a@x.test", sendInvites: true }` **يرسل بريداً** إلى إنسان، عند كل إنشاء. جرّب بلا ضيوف أولاً.',
        'Each large delivery has to show up in the calendar of the shop. And orders change: another day, or cancelled. The first code that everybody writes:\n\n```js\ncalendar.createEvent(`Delivery ${order}`, start, end);\n```\n\nIt works the first time. The next night it makes a second event for the same order, and so on.\n\n**The thought that you need: make the real world match the sheet.** Not “make an event”, but: this order, does it have an event?\n\n| In the sheet | In the calendar | What to do |\n|---|---|---|\n| is there | no | make it, and keep its id in the row |\n| is there | at the same time | **nothing** |\n| is there, at another time | is there | change its time |\n| cancelled | is there | delete it, and empty the id |\n\nThat way you can run it a hundred times with the same result. This way of working has a name: **reconciling**. It is good for everything that has a state: events, users, prices.\n\n**And how do you know your event?** Keep `event.getId()` in the row. And do not search by the title: somebody will change it. You can also put a mark on the event itself that people do not see: `event.setTag("order", "MK-1")`.\n\n**And somebody deleted it in the calendar?** `getEventById` returns `null`. So it is not there: make it again, or ask why it was deleted. Choose, and do not let the code fall over.\n\n**And the time:** a cell with a date and a cell with an hour give you two things. Put the time together with its zone: `new Date("2027-01-05T10:00:00+03:00")`. A `new Date(2027, 0, 5, 10)` is in the zone of the code, which may not be the one that you think.\n\n**And guests:** `{ guests: "a@x.test", sendInvites: true }` **sends a mail** to a person, each time that you create one. Try it without guests first.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
const ZONE = "+03:00";
function plan(wanted, event) {                               // what has to be done for one order: nothing else decides
  if (!wanted) return event ? "delete" : "nothing";
  if (!event) return "create";
  return +event.start === +wanted.start && +event.end === +wanted.end ? "nothing" : "move";
}
function syncDeliveries() {
  const calendar = CalendarApp.getDefaultCalendar(), sheet = SpreadsheetApp.getActive().getSheetByName("Deliveries"), done = [];
  sheet.getDataRange().getValues().slice(1).forEach(([order, day, hour, state, id], i) => {
    const start = new Date(day + "T" + hour + ":00" + ZONE), wanted = state === "cancelled" ? null : { start, end: new Date(+start + 3600000) };
    const event = id ? calendar.getEventById(id) : null;
    const todo = plan(wanted, event && { start: event.getStartTime(), end: event.getEndTime() });
    if (todo === "create") { const made = calendar.createEvent("Delivery " + order, wanted.start, wanted.end); made.setTag("order", order); sheet.getRange(i + 2, 5).setValue(made.getId()); }
    if (todo === "move") event.setTime(wanted.start, wanted.end);
    if (todo === "delete") event.deleteEvent();
    if (!wanted && id) sheet.getRange(i + 2, 5).setValue("");
    done.push(order + " " + todo);
  });
  console.log(done.join(", "));
}\`;
const google = makeGoogle({ sheets: { Deliveries: [["order", "day", "hour", "state", "event"], ["MK-1", "2027-01-05", "10:00", "", ""], ["MK-2", "2027-01-05", "14:00", "", ""]] } });
const step = (title, change = () => {}) => { change(); google.run(code, "syncDeliveries"); console.log(title.padEnd(16), google.logs.at(-1), "|", google.events().join(", ")); };
const write = (a1, value) => google.run(\`function put(a1, value) { SpreadsheetApp.getActive().getSheetByName("Deliveries").getRange(a1).setValue(value); }\`, "put", a1, value);
step("the first night"); step("the second");
step("another hour", () => write("C2", "11:30"));
step("cancelled", () => write("D3", "cancelled"));
step("deleted by hand", () => google.run(\`function drop() { CalendarApp.getDefaultCalendar().getEvents(new Date("2027-01-01"), new Date("2027-02-01")).forEach(one => one.deleteEvent()); }\`, "drop"));`,
      B('كود يصنع مواعيد كل ليلة، بلا أن يسأل عما هناك. بعد أسبوعين كان في كل يوم 14 موعداً لطلب واحد، ومحوها أخذ نهاراً.', 'Code that made events each night, and did not ask what was there. After two weeks there were 14 events a day for one order, and it took a day to delete them.'), { node: 1 }),
    L(B('بإذن من يعمل هذا؟', 'Whose permission is it?'),
      B('ضغطت هدى زراً، فخرجت رسالة. من بريد من؟ وعمل موعد الصباح: من الذي فتح الملف؟ الجواب يتغير بحسب الطريق:\n\n| كيف بدأ | باسم من |\n|---|---|\n| قائمة، أو زر | من يضغط |\n| ‏`onEdit` و`onOpen` | من أمام الشاشة، **وبلا إذن** |\n| موعد (installable) | من صنعه |\n| ‏`doPost`، و«Execute as me» | من نشره |\n| ‏`doPost`، و«User accessing» | من يزوره |\n\n**فنتيجتان:**\n\n- كود يعمل معك ولا يعمل مع سامي: هو لا يملك الملف أو التقويم. جرّب بحساب آخر قبل أن تسلّم.\n- عنوان web app باسمك يعطي الزائر **عينيك**: إن أعاد صفوفاً، فقد فتحت جدولاً لم تشاركه مع أحد.\n\n**والأذونات نفسها (scopes):** ‏Google يقرأ الكود ويستنتج ما يحتاجه. وكلمة واحدة تكفي لطلب كبير:\n\n| الكلمة في الكود | ما يطلبه |\n|---|---|\n| ‏`MailApp` | إرسال البريد فقط |\n| ‏`GmailApp` | **كل** البريد: قراءة وكتابة وحذفاً |\n| ‏`DriveApp` | كل الملفات |\n| ‏`SpreadsheetApp` | كل جداولك، لا هذا فقط |\n\nوتستطيع أن تضيّق. في `appsscript.json`:\n\n```json\n{ "oauthScopes": ["https://www.googleapis.com/auth/spreadsheets.currentonly", "https://www.googleapis.com/auth/script.send_mail"] }\n```\n\n‏`spreadsheets.currentonly`: هذا الجدول وحده.\n\n**والإنسان قد يوافق على بعضها فقط.** الشاشة فيها مربعات. فقد يعمل الجدول ولا يعمل البريد. اقرأ رسالة الخطأ: ستقول أي إذن ينقص.\n\n**والسؤال الأخير:** ماذا لو أخذ غيرك هذا الكود بإذنك؟ كل من يعدّل الجدول يعدّل الكود، وموعدك يشغّله غداً **بإذنك أنت**. فصاحب المواعيد حساب للمتجر، لا حساب مدير فيه كل شيء.',
        'Huda clicked a button, and a mail went out. From whose mailbox? The morning trigger ran: who opened the file? The answer depends on the way in:\n\n| How it began | As whom it runs |\n|---|---|\n| a menu, or a button | the one who clicks |\n| `onEdit` and `onOpen` | the one at the screen, **without permission** |\n| an installable trigger | the one who made it |\n| `doPost`, with “Execute as me” | the one who published it |\n| `doPost`, with “User accessing” | the one who visits |\n\n**So there are two results:**\n\n- Code that works for you, and not for Sami: that account does not have the file or the calendar. Try it with another account before you hand it over.\n- The address of a web app in your name gives the visitor **your eyes**: if it returns rows, you have opened a sheet that you shared with nobody.\n\n**And the permissions themselves (scopes):** Google reads the code and works out what it needs. One word is enough for a large request:\n\n| The word in the code | What it asks for |\n|---|---|\n| `MailApp` | sending mail, and no more |\n| `GmailApp` | **all** mail: reading, writing and deleting |\n| `DriveApp` | all files |\n| `SpreadsheetApp` | all of your sheets, and not only this one |\n\nAnd you can make it smaller. In `appsscript.json`:\n\n```json\n{ "oauthScopes": ["https://www.googleapis.com/auth/spreadsheets.currentonly", "https://www.googleapis.com/auth/script.send_mail"] }\n```\n\n`spreadsheets.currentonly` is this one sheet only.\n\n**And a person may agree to some of them only.** The screen has checkboxes. So the sheet may work, and the mail may not. Read the error message: it says which permission is missing.\n\n**And the last question:** what if somebody else uses this code with your permission? Whoever edits the sheet can edit the code, and tomorrow your trigger runs it **with your permission**. So the triggers belong to an account of the shop, and not to the account of a manager that can open everything.'),
      `// which permissions does this code ask for, and is there a smaller one?
const AUTH = "https://www.googleapis.com/auth/";
const NEEDS = {
  GmailApp: { scope: "https://mail.google.com/", note: "all mail. Only sending? MailApp is enough" },
  MailApp: { scope: AUTH + "script.send_mail" },
  DriveApp: { scope: AUTH + "drive", note: "all files. Only reading? drive.readonly is enough" },
  DocumentApp: { scope: AUTH + "documents" },
  CalendarApp: { scope: AUTH + "calendar" },
  UrlFetchApp: { scope: AUTH + "script.external_request" },
  SpreadsheetApp: { scope: AUTH + "spreadsheets", note: "all sheets. Only this one? spreadsheets.currentonly is enough", smaller: code => !/openBy(Id|Url)/.test(code) && AUTH + "spreadsheets.currentonly" },
};
function permissions(code) {
  const plain = code.replace(/\\/\\*[\\s\\S]*?\\*\\/|(^|\\s)\\/\\/.*$/gm, "");             // in here, a comment asks for nothing
  return Object.entries(NEEDS).filter(([name]) => new RegExp(\`\\\\b\${name}\\\\.\`).test(plain)).map(([name, { scope, note, smaller }]) => ({ name, scope: smaller?.(plain) || scope, note }));
}
const code = \`
// DriveApp.getFiles() was used here once
function morning() {
  const rows = SpreadsheetApp.getActive().getDataRange().getValues();
  GmailApp.sendEmail("huda@mokha.test", "Good morning", rows.length + " orders");
}\`;
for (const text of [code, code.replace("GmailApp", "MailApp")]) {
  const found = permissions(text);
  console.log(JSON.stringify({ oauthScopes: found.map(one => one.scope) }, null, 1));
  for (const { name, note } of found) if (note && name !== "SpreadsheetApp") console.log(\`  \${name}: \${note}\`);
}`,
      B('كود صغير لعدّ الرسائل طلب إذناً بكل البريد. ونسخة منه عند عشرة موظفين، فصار كل تعديل في الكود يصل إلى عشرة صناديق بريد.', 'A small piece of code that counts mails asked for the right to all mail. Ten people had a copy of it running, and so each change in the code reached ten mailboxes.'), { node: 1 })
  ],
  practice: [
    P('أرسل إلى نفسك رسالة فيها اسم `<i>Ali</i>`، مرة بلا تهريب ومرة به.', 'Send yourself a mail with the name `<i>Ali</i>`, once without escaping and once with it.', 'انظر إلى الرسالتين جنباً إلى جنب.', 'Look at the two mails side by side.'),
    P('اكتب بحثاً في Gmail يجد فواتير آخر شهر. ثم أعطه لـ`GmailApp.search` واطبع العناوين.', 'Write a search in Gmail that finds the invoices of the last month. Then give it to `GmailApp.search` and print the subjects.', 'كم محادثة، وكم رسالة؟', 'How many threads, and how many messages?'),
    P('أرسل لنفسك رسالتين بالعنوان نفسه، وضع علامة بعد الأولى.', 'Send yourself two mails with the same subject, and add a label after the first one.', 'هل على الثانية العلامة أيضاً؟', 'Does the second one have the label too?'),
    P('اصنع قالباً فيه ثلاثة أماكن، واملأ اثنين فقط.', 'Make a template with three places, and fill only two.', 'هل منعك الكود من إخراج الـ PDF؟', 'Did the code stop you from making the PDF?'),
    P('شغّل مثال التقويم، وأضف طلباً وقته قبل وقت آخر بنصف ساعة.', 'Run the example with the calendar, and add an order that is half an hour before another.', 'هل يجب أن ينبّه الكود إلى التداخل؟ أين تضع هذا الفحص؟', 'Should the code warn about the overlap? Where would you put that check?'),
    P('افتح Overview في مشروعك واقرأ قائمة الأذونات. ثم ضيّقها في `appsscript.json`.', 'Open the Overview of your project and read the list of permissions. Then make it smaller in `appsscript.json`.', 'ما الذي توقف عن العمل؟ أعده وحده.', 'What stopped working? Give back only that.')
  ],
  drills: [
    D(B('اكتب `toHtml(lines)`: كل سطر `<p>…</p>`، مهرّباً (`& < > " \'`). سطر فارغ لا يخرج. وسطر كله عنوان `https://` بلا مسافات يصير رابطاً، والعنوان مهرّب في المكانين. و`http:` و`javascript:` نص عادي.', 'Write `toHtml(lines)`: each line becomes `<p>…</p>`, escaped (`& < > " \'`). An empty line does not come out. A line that is nothing but an `https://` address without spaces becomes a link, and the address is escaped in both places. `http:` and `javascript:` are plain text.'),
      `function toHtml(lines) {
  return lines.map(line => (line.includes("https://") ? \`<p><a href="\${line}">\${line}</a></p>\` : \`<p>\${line.replace("<", "&lt;")}</p>\`)).join("");
}`,
      { test: `expect(toHtml(["Dear Reem,", "", "  ", "thank you"]), "<p>Dear Reem,</p><p>thank you</p>", "lines, and none for the empty ones"); expect(toHtml(["<b>A & B</b> \\"x\\" 'y'"]), "<p>&lt;b&gt;A &amp; B&lt;/b&gt; &quot;x&quot; &#39;y&#39;</p>", "escaped, all of them");
expect(toHtml(["https://mokha.test/o?a=1&b=2"]), '<p><a href="https://mokha.test/o?a=1&amp;b=2">https://mokha.test/o?a=1&amp;b=2</a></p>', "a link"); expect(toHtml(['https://x.test/"onmouseover="a']), '<p><a href="https://x.test/&quot;onmouseover=&quot;a">https://x.test/&quot;onmouseover=&quot;a</a></p>', "a quote in an address");
for (const text of ["see https://x.test now", "http://x.test", "javascript:alert(1)"]) expect(toHtml([text]), \`<p>\${text}</p>\`, text); expect(toHtml([]), "", "nothing"); expect(toHtml([0, 42]), "<p>0</p><p>42</p>", "numbers");` },
      [B('‏`String(line).trim()` أولاً، ثم رشّح الفارغ، ثم هرّب.', 'First `String(line).trim()`, then filter out the empty ones, and then escape.'), B('الرابط: ‏`/^https:\\/\\/\\S+$/.test(line)`.', 'A link: `/^https:\\/\\/\\S+$/.test(line)`.')],
      `function toHtml(lines) {
  const escape = text => text.replace(/[&<>"']/g, letter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[letter]);
  return lines.map(line => String(line).trim()).filter(line => line !== "").map(line => {
    const safe = escape(line);
    return /^https:\\/\\/\\S+$/.test(line) ? \`<p><a href="\${safe}">\${safe}</a></p>\` : \`<p>\${safe}</p>\`;
  }).join("");
}`),
    D(B('اكتب `newMessages(threads, known)`: كل محادثة `{ messages: [{ id, date, from, files }] }`، و`known` مجموعة `Set` بأرقام ما عُمل. أعد رسائل Swift الجديدة من الأقدم إلى الأحدث `{ id, file }`: المرسل عنوانه `reports@swift.test` تماماً (وقد يأتي `Swift <reports@swift.test>`)، وفيها ملف اسمه ينتهي بـ`.csv` بأي حروف: أول واحد.', 'Write `newMessages(threads, known)`: each thread is `{ messages: [{ id, date, from, files }] }`, and `known` is a `Set` with the ids of what was done. Return the new messages of Swift from the oldest to the newest as `{ id, file }`: the address of the sender is exactly `reports@swift.test` (it may come as `Swift <reports@swift.test>`), and it has a file whose name ends with `.csv` in any letters: the first of them.'),
      `function newMessages(threads, known) {
  return threads.map(({ messages }) => messages[0]).filter(one => !known.has(one.id) && one.from.includes("swift.test")).map(({ id, files }) => ({ id, file: files[0] }));
}`,
      { test: `const make = (id, date, from = "reports@swift.test", files = ["logo.png", "day.CSV", "b.csv"]) => ({ id, date: new Date(\`2027-01-0\${date}T18:00:00Z\`), from, files });
expect(newMessages([{ messages: [make("a", 1), make("c", 3)] }, { messages: [make("b", 2)] }], new Set(["a"])), [{ id: "b", file: "day.CSV" }, { id: "c", file: "day.CSV" }], "a new one in an old thread, oldest first");
expect(newMessages([{ messages: [make("a", 1, "Swift <reports@swift.test>"), make("b", 2, "reports@swift.test.evil.test"), make("c", 3, "\\"reports@swift.test\\" <x@evil.test>"), make("d", 4, "Huda <huda@mokha.test>"), make("e", 5, "Reports@Swift.test")] }], new Set()).map(one => one.id), ["a", "e"], "who it is from");
expect(newMessages([{ messages: [make("a", 1, undefined, ["logo.png"]), make("b", 2, undefined, []), make("c", 3, undefined, ["csv.txt"])] }], new Set()), [], "without a CSV file"); expect(newMessages([], new Set()), [], "nothing");` },
      [B('‏`flatMap(({ messages }) => messages)`، ثم `filter`، ثم `sort((a, b) => a.date - b.date)`.', '`flatMap(({ messages }) => messages)`, then `filter`, and then `sort((a, b) => a.date - b.date)`.'), B('العنوان هو ما بين القوسين الأخيرين إن وُجدا: ‏`/<([^<>]+)>\\s*$/.exec(from)?.[1] ?? from`.', 'The address is what stands between the last two brackets, if there are any: `/<([^<>]+)>\\s*$/.exec(from)?.[1] ?? from`.')],
      `function newMessages(threads, known) {
  const address = from => (/<([^<>]+)>\\s*$/.exec(from)?.[1] ?? from).trim().toLowerCase();
  return threads.flatMap(({ messages }) => messages)
    .filter(one => !known.has(one.id) && address(one.from) === "reports@swift.test")
    .map(one => ({ ...one, file: one.files.find(name => /\\.csv$/i.test(name)) }))
    .filter(one => one.file)
    .sort((a, b) => a.date - b.date)
    .map(({ id, file }) => ({ id, file }));
}`),
    D(B('اكتب `fillPlan(template, values)`: أعد `{ steps, missing, unused }`. ‏`steps` قائمة `[pattern, value]` لـ`replaceText`: النمط يجد `{{name}}` وحدها ولو كان في الاسم حرف له معنى مثل `.`، والقيمة نص. ‏`missing`: أماكن بلا قيمة (أو قيمتها فارغة أو `null`)، كل اسم مرة. ‏`unused`: قيم بلا مكان.', 'Write `fillPlan(template, values)`: return `{ steps, missing, unused }`. `steps` is a list of `[pattern, value]` for `replaceText`: the pattern finds `{{name}}` only, even if the name has a letter with a meaning in it such as `.`, and the value is a text. `missing`: places without a value (or with an empty one or `null`), each name once. `unused`: values without a place.'),
      `function fillPlan(template, values) {
  return { steps: Object.entries(values).map(([name, value]) => [\`{{\${name}}}\`, value]), missing: [], unused: [] };
}`,
      { test: `const fill = (text, { steps }) => steps.reduce((now, [pattern, value]) => now.replace(new RegExp(pattern, "g"), () => value), text);
const plan = fillPlan("{{name}}: {{total}} ({{name}})", { name: "Reem", total: 92 }); expect([plan.missing, plan.unused], [[], []], "all there"); expect(plan.steps.map(one => typeof one[1]), ["string", "string"], "values are texts"); expect(fill("{{name}}: {{total}} ({{name}})", plan), "Reem: 92 (Reem)", "filled");
const odd = fillPlan("{{a.b}} {{aXb}}", { "a.b": "1", aXb: "2" }); expect(fill("{{a.b}} {{aXb}}", odd), "1 2", "a dot in a name"); expect(fillPlan("{{a}} {{b}} {{c}} {{a}}", { b: "", c: null, d: 5, e: 0 }), { steps: [], missing: ["a", "b", "c"], unused: ["d", "e"] }, "missing and unused"); expect(fill("{{n}}", fillPlan("{{n}}", { n: 0 })), "0", "a zero is a value"); expect(fillPlan("no places", {}), { steps: [], missing: [], unused: [] }, "no places");` },
      [B('الأماكن: ‏`new Set([...template.matchAll(/\\{\\{([^{}]+)\\}\\}/g)].map(one => one[1]))`.', 'The places: `new Set([...template.matchAll(/\\{\\{([^{}]+)\\}\\}/g)].map(one => one[1]))`.'), B('هرّب كل حرف له معنى: ‏`text.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")`.', 'Escape each letter with a meaning: `text.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")`.')],
      `function fillPlan(template, values) {
  const places = [...new Set([...template.matchAll(/\\{\\{([^{}]+)\\}\\}/g)].map(one => one[1]))];
  const has = name => Object.hasOwn(values, name) && values[name] !== null && values[name] !== undefined && values[name] !== "";
  const plain = text => text.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&");
  return { steps: places.filter(has).map(name => [plain(\`{{\${name}}}\`), String(values[name])]), missing: places.filter(name => !has(name)), unused: Object.keys(values).filter(name => !places.includes(name)) };
}`),
    D(B('اكتب `reconcile(rows, events)`: ‏`rows` قائمة `{ order, start, cancelled }`، و`events` قائمة `{ id, order, start }` (`order` من العلامة، وقد تكون `null` لموعد كتبه إنسان). أعد `{ create, move, remove }`: أرقام طلبات، و`[id, start]`، وأرقام مواعيد. موعدان لطلب واحد: أبقِ الأول واحذف الباقي. ولا تلمس موعد إنسان. وموعد لطلب غير موجود في الجدول يُحذف.', 'Write `reconcile(rows, events)`: `rows` is a list of `{ order, start, cancelled }`, and `events` is a list of `{ id, order, start }` (the `order` comes from the tag, and may be `null` for an event that a person wrote). Return `{ create, move, remove }`: order numbers, `[id, start]`, and ids of events. Two events for one order: keep the first and remove the rest. Do not touch the event of a person. An event for an order that is not in the sheet is removed.'),
      `function reconcile(rows, events) {
  const create = rows.filter(row => !events.some(event => event.order === row.order)).map(row => row.order);
  return { create, move: [], remove: events.filter(event => !rows.some(row => row.order === event.order)).map(event => event.id) };
}`,
      { test: `const row = (order, start, cancelled = false) => ({ order, start, cancelled }), event = (id, order, start) => ({ id, order, start });
expect(reconcile([row("A", 10), row("B", 20), row("C", 30)], [event(1, "A", 10), event(2, "B", 25)]), { create: ["C"], move: [[2, 20]], remove: [] }, "one is right, one moves, one is new"); expect(reconcile([row("A", 10, true), row("B", 20, true)], [event(1, "A", 10)]), { create: [], move: [], remove: [1] }, "cancelled");
expect(reconcile([row("A", 10)], [event(1, "A", 10), event(2, "A", 10), event(3, "A", 11)]), { create: [], move: [], remove: [2, 3] }, "three for one order"); expect(reconcile([row("A", 10)], [event(1, "A", 9), event(2, "A", 10)]), { create: [], move: [[1, 10]], remove: [2] }, "the first one stays, and is moved");
expect(reconcile([], [event(1, null, 10), event(2, "X", 10)]), { create: [], move: [], remove: [2] }, "the event of a person stays"); const rows = [row("A", 10)]; const after = reconcile(rows, [event(7, "A", 10)]); expect(after, { create: [], move: [], remove: [] }, "the second run does nothing");` },
      [B('رشّح أولاً ما هو لنا: ‏`events.filter(one => one.order !== null)`.', 'First keep those that are ours: `events.filter(one => one.order !== null)`.'), B('‏`Map` من الطلب إلى أول موعد له. ما لم يدخلها مكرر. ثم مرّ على الصفوف، ثم على ما بقي.', 'A `Map` from the order to its first event. What did not get in is one too many. Then go over the rows, and then over what is left.')],
      `function reconcile(rows, events) {
  const create = [], move = [], remove = new Set(), first = new Map();
  for (const event of events) {
    if (event.order === null) continue;
    if (first.has(event.order)) remove.add(event.id); else first.set(event.order, event);
  }
  const wanted = new Map(rows.filter(row => !row.cancelled).map(row => [row.order, row]));
  for (const [order, { start }] of wanted) {
    const event = first.get(order);
    if (!event) create.push(order);
    else if (+event.start !== +start) move.push([event.id, start]);
  }
  for (const [order, event] of first) if (!wanted.has(order)) remove.add(event.id);
  return { create, move, remove: events.map(one => one.id).filter(id => remove.has(id)) };
}`),
    D(B('اكتب `runsAs(way, { clicker, maker, publisher, visitor, executeAs })`: باسم من يعمل الكود؟ الطرق: `menu`، `simple`، `trigger`، `web`. أعد `{ who, permission }`: ‏`permission` هي `false` للبسيطة فقط. و`web` بحسب `executeAs`: ‏`"me"` أو `"visitor"`. طريق غير معروف يرمي خطأ فيه اسمه.', 'Write `runsAs(way, { clicker, maker, publisher, visitor, executeAs })`: as whom does the code run? The ways are `menu`, `simple`, `trigger` and `web`. Return `{ who, permission }`: `permission` is `false` for the simple one only. `web` depends on `executeAs`: `"me"` or `"visitor"`. An unknown way throws an error with its name in it.'),
      `function runsAs(way, { clicker, maker }) {
  return { who: way === "trigger" ? maker : clicker, permission: true };
}`,
      { test: `const people = { clicker: "sami", maker: "huda", publisher: "omar", visitor: "n8n", executeAs: "me" };
expect(runsAs("menu", people), { who: "sami", permission: true }, "a menu"); expect(runsAs("simple", people), { who: "sami", permission: false }, "onEdit"); expect(runsAs("trigger", people), { who: "huda", permission: true }, "a trigger runs as its maker"); expect(runsAs("web", people), { who: "omar", permission: true }, "a web app, as me"); expect(runsAs("web", { ...people, executeAs: "visitor" }), { who: "n8n", permission: true }, "a web app, as the visitor");
for (const [way, more] of [["cron", {}], ["web", { executeAs: "anyone" }], ["toString", {}]]) { let message = "no error"; try { runsAs(way, { ...people, ...more }); } catch (error) { message = error.message; } assert(message.includes(more.executeAs ?? way), \`the message was “\${message}”\`); }` },
      [B('جدول أفضل من شروط: كائن من الطريق إلى صاحبه.', 'A table is better than conditions: an object from the way to the person.'), B('‏`Object.hasOwn(table, way)`، وإلا وجدت `toString`.', '`Object.hasOwn(table, way)`, or you will find `toString`.')],
      `function runsAs(way, { clicker, maker, publisher, visitor, executeAs }) {
  const web = { me: publisher, visitor }, people = { menu: clicker, simple: clicker, trigger: maker };
  const [table, key] = way === "web" ? [web, executeAs] : [people, way];
  if (!Object.hasOwn(table, key)) throw new Error(\`I do not know “\${key}”\`);
  return { who: table[key], permission: way !== "simple" };
}`)
  ],
  code: [
    C(B('office.gs: بريد، ومستند، وموعد، بلا تكرار', 'office.gs: mail, a document and an event, without doubles'), `// office.gs

const escape_ = text => String(text).replace(/[&<>"']/g, letter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[letter]);

// while the property MAIL_TO is there, all mails go to that address. Delete it on the day that you go live
function mail_({ to, subject, lines }) {
  if (!/^[^@\\s,;]+@[^@\\s,;]+$/.test(to)) throw new Error(\`“\${to}” is not one address\`);
  if (MailApp.getRemainingDailyQuota() < 1) throw new Error("no mails are left today");
  const test = PropertiesService.getScriptProperties().getProperty("MAIL_TO");
  MailApp.sendEmail({ to: test || to, subject: test ? \`[for \${to}] \${subject}\` : subject, body: lines.join("\\n"), htmlBody: lines.map(line => \`<p>\${escape_(line)}</p>\`).join(""), name: "Mokha Coffee" });
}
// fills {{name}} and returns the PDF file. The template stays as it is, and a place without a value stops everything
function pdfFrom_(templateId, folderId, title, values) {
  const folder = DriveApp.getFolderById(folderId), copy = DriveApp.getFileById(templateId).makeCopy(title, folder);
  try {
    const doc = DocumentApp.openById(copy.getId()), body = doc.getBody();
    for (const [name, value] of Object.entries(values)) body.replaceText(\`\\\\{\\\\{\${name}\\\\}\\\\}\`, String(value));
    const left = body.getText().match(/\\{\\{[^}]*\\}\\}/g);
    if (left) throw new Error(\`“\${title}”: these places are still empty: \${left.join(", ")}\`);
    doc.saveAndClose();
    return folder.createFile(copy.getAs(MimeType.PDF));
  } finally { copy.setTrashed(true); }
}
// makes the calendar match one row. Returns the id to keep in the row ("" if there is no event any more)
function syncEvent_(calendar, id, wanted, title, tag) {
  const event = id ? calendar.getEventById(id) : null;
  if (!wanted) { if (event) event.deleteEvent(); return ""; }
  if (!event) { const made = calendar.createEvent(title, wanted.start, wanted.end); made.setTag("mokha", tag); return made.getId(); }
  if (+event.getStartTime() !== +wanted.start || +event.getEndTime() !== +wanted.end) event.setTime(wanted.start, wanted.end);
  return id;
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('mail draft', 'رسالة مكتوبة تنتظر من يرسلها', 'a mail that is written and waits for somebody to send it', 'The code makes a mail draft, and Omar sends it.'),
    W('mail thread', 'محادثة فيها رسالة أو أكثر', 'a conversation with one mail or more in it', 'A label belongs to the whole mail thread.'),
    W('placeholder', 'مكان فارغ في قالب', 'an empty place in a template', 'The placeholder {{name}} becomes the name.'),
    W('reconcile', 'يجعل شيئين متطابقين، ويعمل ما ينقص فقط', 'to make two things match, doing only what is missing', 'Each night we reconcile the calendar with the sheet.'),
    W('OAuth scope', 'إذن واحد محدد لكود', 'one certain permission for a piece of code', 'Ask for the smallest OAuth scope that works.'),
    W('file ID', 'رقم الملف الذي لا يتغير ولو تغيّر اسمه', 'the id of a file, which stays when its name changes', 'Keep the file ID in the row of the order.')
  ],
  read: [
    R('Apps Script: authorization', 'https://developers.google.com/apps-script/guides/services/authorization', 'الجدول الأول فيه: باسم من يعمل كل نوع.', 'The first table there says as whom each kind runs.'),
    R('Apps Script: GmailApp', 'https://developers.google.com/apps-script/reference/gmail/gmail-app', 'اقرأ `search`، ثم انظر إلى الإذن المطلوب في آخرها.', 'Read `search`, and then look at the permission that it needs at its end.')
  ],
  challenge: B('ابنِ «مكتب العروض»: ورقة `Offers` فيها طلبات عروض (اسم، وبريد، وأصناف، ويوم التوصيل). كل صباح، لكل صف جديد: PDF من قالب، ومسوّدة رسالة معها الملف، وموعد في التقويم لليوم الأخير للعرض. الشروط: تشغيله مرتين لا يصنع شيئاً مرتين، وتغيير يوم التوصيل ينقل الموعد فقط، وصف ناقص لا يوقف الباقين ويُكتب فيه ما ينقصه. ثم اكتب قائمة الأذونات التي يطلبها، وأصغر قائمة تكفيه. وأخيراً: أي خطوة من الثلاث تريد أن يبقى فيها إنسان، ولماذا؟',
        'Build an “offers office”: a sheet `Offers` with requests for offers (a name, a mail address, items, and the day of delivery). Each morning, for each new row: a PDF from a template, a draft of a mail with the file, and an event in the calendar for the last day of the offer. The conditions: running it twice makes nothing twice, a change of the day of delivery only moves the event, and a row with something missing does not stop the others and says what it lacks. Then write down the list of permissions that it asks for, and the smallest list that is enough. And finally: in which of the three steps do you want a person to stay, and why?'),
  quiz: [
    T(B('النمط يبحث في نص القالب. ماذا يُطبع؟\n\n```js\nconst text = "1.5 kg, call 105";\nconsole.log(text.replace(new RegExp("1.5", "g"), "2"));\n```', 'The pattern searches the text of a template. What is printed?\n\n```js\nconst text = "1.5 kg, call 105";\nconsole.log(text.replace(new RegExp("1.5", "g"), "2"));\n```'), ['2 kg, call 2'], B('النقطة تعني أي حرف، فأصابت الهاتف أيضاً. اكتب قبلها `\\\\`.', 'A dot means any letter, so the phone was hit as well. Write `\\\\` in front of it.'), {}),
    T(B('رسالتان في كل محادثة. ماذا يُطبع؟\n\n```js\nconst threads = [{ messages: ["a", "b"] }, { messages: ["c", "d"] }];\nconsole.log(threads.length, threads.flatMap(one => one.messages).length);\n```', 'Two messages in each thread. What is printed?\n\n```js\nconst threads = [{ messages: ["a", "b"] }, { messages: ["c", "d"] }];\nconsole.log(threads.length, threads.flatMap(one => one.messages).length);\n```'), ['2 4'], B('البحث يعيد محادثتين، وفيهما أربع رسائل. من أخذ الأولى فقط ضيّع نصفها.', 'The search gives two threads, with four messages in them. Whoever takes only the first ones loses half.'), {}),
    T(B('القالب بعد الملء. ماذا يُطبع؟\n\n```js\nconst text = "Dear Reem, until {{day}}";\nconsole.log((text.match(/\\{\\{[^}]*\\}\\}/g) ?? []).length);\n```', 'The template after filling it. What is printed?\n\n```js\nconst text = "Dear Reem, until {{day}}";\nconsole.log((text.match(/\\{\\{[^}]*\\}\\}/g) ?? []).length);\n```'), ['1'], B('بقي مكان واحد بلا قيمة. هذا الفحص يمنع خروج الرسالة.', 'One place is left without a value. This check keeps the mail from going out.'), {}),
    Q(B('كود يرسل تقريراً فقط. أيهما تستعمل؟', 'The code only sends a report. Which one do you use?'), [
      B('‏`MailApp`: إذن الإرسال وحده', '`MailApp`: the right to send only'),
      B('‏`GmailApp`: لأنها أسرع', '`GmailApp`: because it is faster'),
      B('‏`GmailApp`: لأن حصتها أكبر', '`GmailApp`: because it has a larger share'),
      B('لا فرق بينهما في الأذونات', 'both ask for the same permissions')
    ], B('‏`GmailApp` تطلب كل البريد، قراءة وحذفاً. خذ أصغر إذن يكفي.', '`GmailApp` asks for all mail, with reading and deleting. Take the smallest permission that is enough.')),
    Q(B('لماذا لا تكفي العلامة `done` لتذكّر ما عُمل؟', 'Why is the label `done` not enough to remember what was done?'), [
      B('رسالة جديدة قد تدخل محادثة معلّمة', 'a new message may land in a labelled thread'),
      B('العلامات تختفي بعد أسبوع', 'labels are gone after a week'),
      B('البحث لا يعرف العلامات', 'the search does not know labels'),
      B('العلامة توضع على المرفق وحده', 'a label is put on the attachment only')
    ], B('العلامة على المحادثة كلها. والذاكرة الصحيحة رقم كل رسالة.', 'The label is on the whole thread. The right memory is the id of each message.')),
    Q(B('لماذا `getFilesByName` لا تعيد ملفاً واحداً؟', 'Why does `getFilesByName` not return one file?'), [
      B('قد يحمل ملفان الاسم نفسه', 'two files may have the same name'),
      B('لأنها تبحث في كل Drive', 'because it searches all of Drive'),
      B('لأن الملف قد يكون كبيراً', 'because the file may be large'),
      B('لأنها تعيد النسخ القديمة أيضاً', 'because it returns old versions as well')
    ], B('الاسم في Drive ليس هوية. احفظ رقم الملف.', 'In Drive a name does not say who a file is. Keep its id.')),
    Q(B('الطلب في الجدول، وموعده في التقويم بالوقت نفسه. ماذا يفعل الكود؟', 'The order is in the sheet, and its event is in the calendar at the same time. What does the code do?'), [
      B('لا شيء', 'nothing at all'),
      B('يحذفه ويصنعه من جديد', 'deletes it and makes it again'),
      B('يصنع موعداً آخر للتأكد', 'makes another one to be sure'),
      B('يغيّر وقته إلى الوقت نفسه', 'moves it to the same time')
    ], B('المطابقة تعمل ما ينقص فقط. وحذفه وصنعه يرسل دعوات جديدة إلى الضيوف.', 'Reconciling does only what is missing. Deleting and making it again sends new invitations to the guests.')),
    Q(B('صنعت هدى موعد الصباح، وعدّل سامي الكود. باسم من يعمل غداً؟', 'Huda made the morning trigger, and Sami changed the code. As whom does it run tomorrow?'), [
      B('باسم هدى، وبكود سامي', 'as Huda, with the code of Sami'),
      B('باسم سامي، لأنه آخر من عدّل', 'as Sami, who made the last change'),
      B('لا يعمل حتى توافق هدى', 'it does not run until Huda agrees'),
      B('باسم هدى، وبالكود القديم', 'as Huda, with the old code')
    ], B('الموعد بإذن صانعه، والكود آخر ما حُفظ. ولهذا لا يكون صاحبه حساباً يفتح كل شيء.', 'The trigger has the permission of its maker, and the code is what was saved last. That is why it should not belong to an account that opens everything.')),
    O(B('رتّب صنع PDF من قالب.', 'Put in order how to make a PDF from a template.'), [
      B('نسخ القالب', 'copy the template'),
      B('ملء الأماكن في النسخة', 'fill the places in the copy'),
      B('هل بقي مكان فارغ؟', 'is a place still empty?'),
      B('‏`saveAndClose()`', '`saveAndClose()`'),
      B('صنع الـ PDF', 'make the PDF'),
      B('النسخة إلى السلة', 'move the copy to the trash')
    ], B('النسخة أولاً، والحفظ قبل الـ PDF، وإلا خرج النص القديم.', 'The copy comes first, and saving before the PDF, or the old text may come out.'))
  ]
};
