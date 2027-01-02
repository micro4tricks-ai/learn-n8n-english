// JavaScript week 20, day 4 — taking phones, amounts and days out of messages: what is sure and what has to be asked, the pattern that never ends, and how good a reader is.
// Checked 2027-01-02 in Node 24 on a PC with six cores: the times in lesson four were measured there. The sign of the riyal is U+20C1, in Unicode since version 17.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('استخرج، ولا تخمّن', 'Take it out, and do not guess'),
  goal: B('تُخرج الهاتف والمبلغ واليوم من رسائل حقيقية، وتقول «لست متأكداً» حين يجب، وتتجنب النمط الذي يوقف الخادم، وتقيس كم مرة أصبت.',
        'You take the phone, the amount and the day out of real messages, say “I am not sure” when you should, avoid the pattern that stops a server, and measure how often you were right.'),
  learn: [
    L(B('رقم واحد بعشرة أشكال', 'One phone in ten forms'),
      B('هذه كلها الهاتف نفسه، كما كتبه الناس فعلاً:\n\n```text\n0500000000      050 000 0000     050-000-0000     +966500000000\n00966 50 000 0000     966500000000     (050) 0000000     ٠٥٠٠٠٠٠٠٠٠\n```\n\nإن حفظتها كما جاءت، صار للزبون عشرة حسابات. فنحفظ **شكلاً واحداً دولياً**: علامة `+`، ثم رمز الدولة، ثم الرقم بلا صفر في أوله: ‏`+966500000000`. به تتصل وترسل وتقارن.\n\n**الترتيب نفسه كل مرة:**\n\n1. أرقام بشكل واحد، وحذف ما لا يُرى (من درس الأمس).\n2. حذف ما يضعه الناس للتجميل: المسافات، والشرطات، والأقواس، والنقاط.\n3. **بداية واحدة**: ‏`+966` أو `00966` أو `966` أو `0`.\n4. **وفحص** ما بقي: في السعودية جوال يبدأ بـ5 ومعه ثمانية أرقام.\n\n```js\n/^(?:\\+966|00966|966|0)(5\\d{8})$/\n```\n\n**ورقم من بلد آخر؟** إن بدأ بـ`+` فهو يقول بلده بنفسه. اقبله إن كان من 8 إلى 15 رقماً. وإن لم يبدأ بها، فلا تخمّن البلد: اسأل.\n\n**ماذا تعيد الدالة؟** الشكل الموحد، أو `null`. لا «أقرب شيء». رسالة إلى رقم خمّنه برنامج تصل إلى إنسان غريب، وفيها اسم زبونك وعنوانه.',
        'All of these are the same phone, as people really wrote it:\n\n```text\n0500000000      050 000 0000     050-000-0000     +966500000000\n00966 50 000 0000     966500000000     (050) 0000000     ٠٥٠٠٠٠٠٠٠٠\n```\n\nIf you store them as they come, the customer has ten accounts. So we store **one international form**: a `+`, the country code, and the number without the zero at its front: `+966500000000`. With it you call, send and compare.\n\n**The order is the same each time:**\n\n1. One form of digits, and no hidden signs (from yesterday\'s lesson).\n2. Take away what people put there to make it pretty: spaces, hyphens, brackets and dots.\n3. **One beginning**: `+966`, `00966`, `966` or `0`.\n4. **And check** what is left: in Saudi Arabia a mobile begins with a 5, and eight digits follow.\n\n```js\n/^(?:\\+966|00966|966|0)(5\\d{8})$/\n```\n\n**And a number from another country?** If it begins with a `+`, it names its country itself. Take it if it has 8 to 15 digits. If it does not, do not guess the country: ask.\n\n**What does the function return?** The one form, or `null`. Not “the nearest thing”. A message to a number that a program guessed reaches a stranger, with the name and the address of your customer in it.'),
      `const digits = text => text.replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g, "");

function toPhone(text) {
  const bare = digits(text).replace(/[\\s().-]/g, "");
  const saudi = bare.match(/^(?:\\+966|00966|966|0)(5\\d{8})$/);
  if (saudi) return \`+966\${saudi[1]}\`;
  return /^\\+(?!966)[1-9]\\d{7,14}$/.test(bare) ? bare : null;
}
const same = ["0500000000", "050 000 0000", "050-000-0000", "+966500000000", "00966 50 000 0000", "966500000000", "(050) 0000000", "٠٥٠٠٠٠٠٠٠٠", "\\u200F+966 50 000 0000"];
console.log(same.length, "forms ->", new Set(same.map(toPhone)));

for (const text of ["050000000", "05000000001", "0110000000", "+971 50 000 0000", "500000000", "my number"]) console.log(text.padEnd(17), toPhone(text));`,
      B('أضاف برنامج `+966` أمام كل رقم لا يعرفه. فذهبت رسائل زبائن الكويت إلى ناس في الرياض.', 'A program put `+966` in front of every number that it did not know. So the messages for customers in Kuwait went to people in Riyadh.'), { run: 'js' }),
    L(B('أي هذه الأعداد مبلغ؟', 'Which of these numbers is an amount?'),
      B('```text\nOrder 1042: 3 bags at 92.00 SAR, total 276 SAR. Call 0500000000 before 5.\n```\n\nستة أعداد، ومبلغان. **العدد لا يقول ما هو. ما حوله يقول.** فلا نبحث عن أعداد، بل عن **عدد بجانبه عملة**:\n\n| الكتابة | من أين |\n|---|---|\n| `92.00 SAR` و`SAR 92` و`SR 92` | رسائل إنجليزية وأنظمة |\n| ‏`92 ريال` و`٩٢ ر.س` و`92 ريالاً` | الناس |\n| `⃁ 92` | علامة الريال الجديدة، `\\u20C1` |\n\n**العملة قبل العدد أو بعده**، فالنمط خيّران باسم واحد. والعدد نفسه نأخذه واسعاً، ثم نفحصه بدالة: هكذا يُرفض `1,84.5` ولا يُقرأ `1`.\n\n**ومبلغان. أيهما تريد؟** ثلاث قواعد، بالترتيب:\n\n1. مبلغ واحد فقط: هو.\n2. عدة مبالغ، وواحد فقط قبله كلمة مثل `total` أو «المجموع»: هو.\n3. غير ذلك: **لا أعرف**. أعد كل المبالغ، واسأل.\n\nمن يأخذ «الأول» أو «الأكبر» يصيب تسع مرات، ويخطئ في العاشرة بلا أن يقول.\n\n**ومن «90 إلى 110 ريال»** تخرج 110 وحدها. جرّب على رسائل حقيقية قبل أن تثق، وستجد أشكالاً لم تخطر لك. هذا عمل الدرس الأخير.',
        '```text\nOrder 1042: 3 bags at 92.00 SAR, total 276 SAR. Call 0500000000 before 5.\n```\n\nThere are six numbers in it, and two amounts. **A number does not say what it is. What stands around it does.** So we do not look for numbers, but for **a number next to a currency**:\n\n| How it is written | Where from |\n|---|---|\n| `92.00 SAR`, `SAR 92` and `SR 92` | messages in English, and systems |\n| `92 ريال`, `٩٢ ر.س` and `92 ريالاً` | people |\n| `⃁ 92` | the new sign of the riyal, `\\u20C1` |\n\n**The currency comes before the number or after it**, so the pattern has two choices with one name. And we take the number itself loosely, and check it with a function: so `1,84.5` is refused, and not read as `1`.\n\n**And there are two amounts. Which one do you want?** Three rules, in order:\n\n1. There is only one amount: that one.\n2. There are several, and just one has a word such as `total` before it: that one.\n3. Anything else: **I do not know**. Return all the amounts, and ask.\n\nWhoever takes “the first” or “the largest” is right nine times, and wrong the tenth time without saying so.\n\n**And out of “90 to 110 SAR”** comes only the 110. Try it on real messages before you trust it, and you will find forms that you never thought of. That is the work of the last lesson.'),
      `const CURRENCY = String.raw\`(?:SAR|SR|\\u20C1|ر\\.س|ريالات|ريالاً|ريال)\`, NUMBER = String.raw\`[\\d][\\d,.]*\`;
const AMOUNT = new RegExp(\`(?<![\\\\d,.\\\\p{L}])(?<n>\${NUMBER}) ?\${CURRENCY}(?!\\\\p{L})|(?<!\\\\p{L})\${CURRENCY} ?(?<n>\${NUMBER})\`, "giu");
const plain = text => text.replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",");
const toNumber = text => { const bare = text.replace(/[.,]$/, ""); return /^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d{1,2})?$/.test(bare) ? Number(bare.replaceAll(",", "")) : NaN; };

function amounts(message) {
  const text = plain(message);
  return [...text.matchAll(AMOUNT)].map(({ groups, index }) => ({ sum: toNumber(groups.n), total: /(?:total|المجموع|الإجمالي)\\W*$/iu.test(text.slice(Math.max(0, index - 15), index)) }));
}
function theAmount(message) {
  const all = amounts(message), named = all.filter(one => one.total), choice = all.length === 1 ? all : named;
  return choice.length === 1 && !Number.isNaN(choice[0].sum) ? { sum: choice[0].sum } : { ask: all.map(one => one.sum) };
}
for (const text of [
  "Order 1042: 3 bags at 92.00 SAR, total 276 SAR. Call 0500000000 before 5.",
  "حولت لكم ٢٧٦٫٥٠ ريال اليوم", "paid \\u20C1 1,840.00", "92 SAR or 100 SAR?", "SAR 1,84.5", "3 bags please", "SARA 5",
]) console.log(theAmount(text), "<-", text.slice(0, 34));`,
      B('أخذ البرنامج أكبر عدد في الرسالة على أنه المبلغ. ثم كتب أحدهم رقم هاتفه.', 'The program took the largest number of a message as the amount. And then somebody wrote their phone number.'), { run: 'js' }),
    L(B('غداً؟ من أي يوم؟', 'Tomorrow? From which day?'),
      B('«أريد الطلب غداً». متى كُتبت؟ الرسالة وصلت ليلة الثلاثاء، والبرنامج قرأها صباح الأربعاء. **اليوم النسبي يُحسب من وقت الرسالة، بتوقيت كاتبها**، لا من وقت التشغيل:\n\n```js\nreadDay("tomorrow", "2027-01-05")      // the day when the message was sent\n```\n\nهكذا الدالة تعطي الجواب نفسه كلما شغّلتها، ويمكن اختبارها.\n\n**وما الذي نقبله بلا سؤال؟**\n\n| المكتوب | الجواب |\n|---|---|\n| `2027-01-07` | يوم واحد ممكن |\n| ‏`7 January` أو `٧ يناير` | واحد. والسنة: أول يوم قادم بهذا الاسم |\n| ‏`25/1/2027` | واحد، فلا شهر 25 |\n| `today` و`tomorrow` | من يوم الرسالة |\n| ‏`2/1/2027` | **اثنان**: اسأل |\n| «الخميس» | القادم، وإن كان اليوم خميساً؟ **اسأل** |\n| «بعد كم يوم» | لا شيء |\n\n**والشكل لا يكفي:** ‏`31/2/2027` شكلها صحيح. اذهب إلى `Date` وعُد، كما في الأسبوع الماضي.\n\n**والجواب ثلاثة أنواع، لا اثنان:** أعرف، ولا يوجد، و**لست متأكداً**. والثالث يذهب إلى إنسان، أو يصير سؤالاً للزبون: «هل تقصد الخميس 7 يناير؟». سؤال واحد بكلمة نعم أرخص من طلب يصل في اليوم الخطأ.',
        '“I want the order tomorrow.” When was that written? The message came on Tuesday night, and the program read it on Wednesday morning. **A relative day counts from the time of the message, in the time zone of its writer**, and not from the time when the program runs:\n\n```js\nreadDay("tomorrow", "2027-01-05")      // the day when the message was sent\n```\n\nThis way the function gives the same answer whenever you run it, and can be tested.\n\n**And what do we take without asking?**\n\n| What is written | The answer |\n|---|---|\n| `2027-01-07` | there is only one such day |\n| `7 January` or `٧ يناير` | one. And the year: the next day with that name |\n| `25/1/2027` | one, for there is no month 25 |\n| `today` and `tomorrow` | from the day of the message |\n| `2/1/2027` | **two**: ask |\n| “Thursday” | the next one. And if today is a Thursday? **Ask** |\n| “in some days” | nothing |\n\n**And the form is not enough:** `31/2/2027` has a sound form. Go to `Date` and back, as last week.\n\n**And there are three kinds of answer, and not two:** I know, there is none, and **I am not sure**. The third goes to a person, or becomes a question for the customer: “Do you mean Thursday, 7 January?” A question that takes a yes is cheaper than an order on the wrong day.'),
      `const MONTHS = ["january|يناير", "february|فبراير", "march|مارس", "april|أبريل", "may|مايو", "june|يونيو", "july|يوليو", "august|أغسطس", "september|سبتمبر", "october|أكتوبر", "november|نوفمبر", "december|ديسمبر"];
const real = (y, m, d) => { const day = [String(y), String(m).padStart(2, "0"), String(d).padStart(2, "0")].join("-"), date = new Date(\`\${day}T00:00:00Z\`); return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day ? day : null; };
const after = (day, n) => new Date(Date.parse(\`\${day}T00:00:00Z\`) + n * 86_400_000).toISOString().slice(0, 10);

function readDay(message, sent) {                                        // sent: the day of the message. { day }, { ask: [days] } or {}
  const text = message.toLowerCase().replace(/[٠-٩]/g, d => d.codePointAt(0) - 0x0660), year = Number(sent.slice(0, 4));
  const one = (...days) => { const good = [...new Set(days.filter(Boolean))]; return good.length === 1 ? { day: good[0] } : good.length > 1 ? { ask: good } : {}; };
  let m = text.match(/(?<!\\d)(\\d{4})-(\\d{1,2})-(\\d{1,2})(?!\\d)/); if (m) return one(real(m[1], m[2], m[3]));
  m = text.match(/(?<!\\d)(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})(?!\\d)/); if (m) return one(real(m[3], m[2], m[1]), real(m[3], m[1], m[2]));
  for (const [i, name] of MONTHS.entries()) { m = text.match(new RegExp(\`(?<!\\\\d)(\\\\d{1,2}) (?:\${name})(?!\\\\p{L})\`, "u")); if (m) return one([year, year + 1].map(y => real(y, i + 1, m[1])).find(day => day && day >= sent)); }
  if (/\\btomorrow\\b|(?<!\\p{L})(?:غدا|غداً|بكرة)(?!\\p{L})/u.test(text)) return one(after(sent, 1));
  if (/\\btoday\\b|(?<!\\p{L})اليوم(?!\\p{L})/u.test(text)) return one(sent);
  return {};
}
const sent = "2027-01-05";
for (const text of ["on 2027-01-07 please", "25/1/2027", "2/1/2027", "31/2/2027", "٧ يناير", "2 January", "أريده غداً", "in some days"]) console.log(text.padEnd(20), readDay(text, sent));`,
      B('قرأ البرنامج «غداً» صباح اليوم التالي، فأضاف يوماً. كعكة عيد الميلاد وصلت بعد الحفل.', 'The program read “tomorrow” on the next morning, and added a day. The cake reached the party after it was over.'), { run: 'js' }),
    L(B('النمط الذي لا ينتهي', 'The pattern that never ends'),
      B('نمط بريء: أعداد بينها مسافات اختيارية.\n\n```js\n/^(?:\\d+\\s?)+$/\n```\n\nونص من أرقام في آخره حرف واحد. هذا ما قسناه:\n\n| طول النص | الزمن |\n|---|---|\n| 24 رقماً ثم `x` | ‏0.15 ثانية |\n| 26 رقماً ثم `x` | ‏0.65 ثانية |\n| 28 رقماً ثم `x` | ‏2.4 ثانية |\n\nكل رقمين **يضربان الزمن في أربعة**. عند 40 رقماً: أكثر من ساعتين. وخلالها لا يجيب الخادم أحداً، فـNode له خيط واحد. من يعرف هذا يوقف موقعك **برسالة واحدة قصيرة**، واسم الهجوم ReDoS.\n\n**لماذا؟** ‏`\\d+` داخل `(…)+`. الرقم `1111` يُقسم `1111` أو `11 11` أو `1 1 1 1`… وكلها تفشل عند `x`، فيجرّب **كل** التقسيمات قبل أن يقول لا. هذا هو **التراجع** (backtracking).\n\n**أربع قواعد:**\n\n1. **لا تكرار داخل تكرار** لما يمكن أن يُقسم بطريقتين. اجعل الفاصل واجباً: ‏`/^\\d+(?:\\s\\d+)*$/`. الآن طريقة واحدة، وجزء من ألف من الثانية.\n2. **حد للطول قبل النمط:** ‏`if (text.length > 2000) …`. الرسالة الحقيقية أقصر.\n3. **القطع من الأطراف بالدوال:** ‏`/\\s+$/` على خمسين ألف مسافة ثم حرف أخذت 2.8 ثانية. و`trimEnd()` لا شيء يُقاس.\n4. **جرّب بما يفشل في آخره:** ثلاثون حرفاً سليماً ثم واحد خاطئ. النجاح سريع دائماً، والفشل هو البطيء.\n\n**ونمط كتبه المستخدم** لا تشغّله في خادمك. في المتصفح هو يبطئ نفسه فقط.',
        'Here is an innocent pattern: numbers, with a space between them that may be missing.\n\n```js\n/^(?:\\d+\\s?)+$/\n```\n\nAnd a text of digits with one letter at its end. This is what we measured:\n\n| The length of the text | The time |\n|---|---|\n| 24 digits, and then an `x` | 0.15 seconds |\n| 26 digits, and then an `x` | 0.65 seconds |\n| 28 digits, and then an `x` | 2.4 seconds |\n\nEvery two digits **make it four times as long**. With 40 digits it is more than two hours. In that time the server answers nobody, for Node has one thread. Whoever knows this stops your site **with one short message**. The attack is called ReDoS.\n\n**Why?** There is a `\\d+` inside a `(…)+`. The number `1111` can be cut as `1111`, or `11 11`, or `1 1 1 1`… All of them fail at the `x`, so it tries **every** way of cutting before it says no. This is called **backtracking**.\n\n**Four rules:**\n\n1. **No repeat inside a repeat** for what can be cut in two ways. Make the separator a must: `/^\\d+(?:\\s\\d+)*$/`. Now there is one way, and it takes a thousandth of a second.\n2. **A limit for the length before the pattern:** `if (text.length > 2000) …`. A real message is shorter.\n3. **Cut the ends with functions:** `/\\s+$/` on fifty thousand spaces and then a letter took 2.8 seconds. With `trimEnd()` there was nothing to measure.\n4. **Try it with what fails at the end:** thirty good letters, and then a bad one. A success is always fast, and it is the failure that is slow.\n\n**And a pattern that a user wrote** is not run on your server. In a browser they slow down only themselves.'),
      `const slow = /^(?:\\d+\\s?)+$/, fast = /^\\d+(?:\\s\\d+)*$/;
for (const text of ["12 7 40", "12  7", "12 x", ""]) console.log(JSON.stringify(text).padEnd(10), slow.test(text), fast.test(text));

const time = work => { const start = performance.now(); work(); return performance.now() - start; };
const before = time(() => slow.test("1".repeat(20) + "x")), after = time(() => slow.test("1".repeat(23) + "x"));
console.log("three digits more, and it takes much longer:", after > before * 3);
console.log("the other one with a hundred thousand digits:", time(() => fast.test("1".repeat(100_000) + "x")) < 100 ? "at once" : "slow");

const LIMIT = 2000;
function check(text) {                                                   // the limit stands before the pattern
  if (text.length > LIMIT) return \`too long: \${text.length} letters\`;
  return fast.test(text.trimEnd()) ? "a list of numbers" : "something else";
}
console.log(check("3 4 5   "), "|", check("3 x"), "|", check(" ".repeat(5000)));`,
      B('توقف موقع كامل كل ليلة عند التاسعة. السبب: زبون يلصق في خانة الملاحظات نصاً طويلاً من ثلاثين رقماً وحرف.', 'A whole site stood still each night at nine. The reason was a customer who pasted thirty digits and a letter into the box for notes.'), { run: 'js' }),
    L(B('كم هو جيد؟', 'How good is it?'),
      B('«يعمل» ليست جواباً. خذ **ثلاثين رسالة حقيقية** (بعد تغيير الأسماء والأرقام)، واكتب بيدك ما الذي يجب أن يخرج من كل واحدة. هذه **أمثلة معلّمة**. ثم شغّل القارئ، وعُد أربعة أشياء:\n\n| الحالة | المعنى | الضرر |\n|---|---|---|\n| صحيح | خرج ما كتبته بيدك | لا شيء |\n| سأل | قال «لست متأكداً» | دقيقة من إنسان |\n| فاته | لم يجد، وهو موجود | دقيقة، إن علمت |\n| **خطأ** | خرج شيء آخر | طلب خاطئ، ولا أحد يعلم |\n\n**الخطأ أغلى من الكل.** فحين تصلح النمط لا تسأل «هل زاد ما وجده؟» فقط، بل «هل زاد **الخطأ**؟». قارئ يجد 80% ولا يخطئ أبداً خير من قارئ يجد 95% ويخطئ في 5%.\n\n**وكل تغيير يمر على الكل.** نمط واسع قليلاً يصلح رسالة ويكسر ثلاثاً. بلا الأمثلة لا تعرف ذلك إلا من الزبائن. ومعها تعرف في ثانية.\n\n**ومن أين تأتي الأمثلة بعد ذلك؟** من الحياة: كل رسالة صححها إنسان تصير مثالاً جديداً. بعد ثلاثة أشهر عندك مئتان، وهي أثمن من الكود.\n\n**وإن بقي الفائت كثيراً؟** الكلام الحر ليس له شكل. هنا يساعد نموذج ذكاء اصطناعي، كما فعلت في رحلة n8n: هو يقترح، و**أنماطك تفحص** ما اقترحه. والأمثلة نفسها تقيس الاثنين.',
        '“It works” is no answer. Take **thirty real messages** (after changing names and numbers), and write by hand what should come out of each. These are **labelled examples**. Then run the reader, and count four things:\n\n| The case | What it means | The harm |\n|---|---|---|\n| right | out came what you had written by hand | none |\n| it asked | it said “I am not sure” | a minute of a person |\n| missed | it found nothing, though it was there | a minute, if you hear of it |\n| **wrong** | something else came out | a wrong order, and nobody knows |\n\n**A wrong one costs the most.** So when you repair a pattern, do not only ask “does it find more?”, but “are more of them **wrong**?”. A reader that finds 80% and is never wrong is better than one that finds 95% and is wrong in 5%.\n\n**And each change goes through all of them.** A pattern that is a little wider repairs one message and breaks three. Without the examples you hear about that from your customers. With them you know within a second.\n\n**And where do examples come from later?** From life: each message that a person put right becomes a new one. After three months you have two hundred, and they are worth more than the code.\n\n**And if it still misses many?** Free speech has no form. Here an AI model helps, as you did in the n8n journey: it suggests, and **your patterns check** what it suggested. And the same examples measure both.'),
      `const examples = [                                                       // the message, and what a person read in it
  ["call 0500000000", "+966500000000"], ["جوالي ٠٥٠٠٠٠٠٠٠١", "+966500000001"], ["+966 50 000 0002 after 5", "+966500000002"], ["order 0500, 12 bags", null],
  ["IBAN SA0380000000050000000312", null], ["I am on 050-000-0003", "+966500000003"], ["my old one 0500000004, new 0500000005", "ask"], ["no phone", null],
];
const digits = text => text.replace(/[٠-٩]/g, d => d.codePointAt(0) - 0x0660);
const narrow = text => { const all = digits(text).match(/\\b05\\d{8}\\b/g) ?? []; return all.length > 1 ? "ask" : all[0] ? \`+966\${all[0].slice(1)}\` : null; };
const wide = text => { const bare = digits(text).replace(/\\D/g, ""), found = bare.match(/5\\d{8}/); return found ? \`+966\${found[0]}\` : null; };
const good = text => {
  const all = [...digits(text).matchAll(/(?<![\\p{L}\\d])(?:\\+966|00966|0)[ -]?(5\\d(?:[ -]?\\d){7})(?!\\d)/gu)].map(one => \`+966\${one[1].replace(/\\D/g, "")}\`);
  return all.length > 1 ? "ask" : all[0] ?? null;
};
function measure(read) {
  const count = { right: 0, asked: 0, missed: 0, wrong: 0 }, wrong = [];
  for (const [text, want] of examples) {
    const got = read(text), kind = got === want ? "right" : got === "ask" ? "asked" : got === null ? "missed" : "wrong";
    count[kind] += 1; if (kind === "wrong") wrong.push(text);
  }
  return { ...count, messages: wrong };
}
console.log("narrow", measure(narrow));
console.log("wide  ", measure(wide));
console.log("good  ", measure(good));`,
      B('وسّعوا النمط ليجد هاتفين آخرين. وجدهما، وصار يأخذ رقم الحساب البنكي هاتفاً. لم يلاحظ أحد إلا بعد 400 رسالة.', 'They made the pattern wider, to find two more phones. It found them, and began to take bank accounts for phones. Nobody noticed before 400 messages had gone out.'), { run: 'js' })
  ],
  practice: [
    P('اجمع كل الطرق التي كُتب بها رقم هاتف في جهات اتصالك ورسائلك، وغيّر الأرقام، وضعها في `toPhone`.', 'Collect all the ways in which phones are written in your contacts and messages, change the digits, and put them into `toPhone`.', 'أيها أعاد `null`؟ هل هو شكل جديد، أم رقم ناقص فعلاً؟', 'Which of them gave `null`? Is it a new form, or is a digit really missing?'),
    P('خذ عشر رسائل فيها مبالغ، وضع خطاً تحت المبلغ المقصود، ثم شغّل `theAmount`.', 'Take ten messages with amounts in them, underline the one that is meant, and then run `theAmount`.', 'حيث قال `ask`: هل كنت أنت متأكداً؟ وما الكلمة التي دلتك؟', 'Where it said `ask`: were you sure yourself? And which word told you?'),
    P('شغّل `readDay("2 January", sent)` مع `sent` في أول يناير ثم في ثالثه.', 'Run `readDay("2 January", sent)` with a `sent` on the first of January and then on the third.', 'السنة تتغيّر. هل هذا ما يقصده الزبون؟ متى لا يكون؟', 'The year changes. Is that what the customer means? When is it not?'),
    P('قس النمط البطيء مع 20 ثم 22 ثم 24 رقماً وحرف، وارسم الأزمنة على ورقة.', 'Measure the slow pattern with 20, 22 and 24 digits and a letter, and draw the times on paper.', 'اضرب في أربعة حتى تصل إلى 40 رقماً. كم ساعة؟', 'Multiply by four until you reach 40 digits. How many hours is that?'),
    P('ابحث في كودك عن `)+` و`)*`، وانظر إلى ما داخل القوسين.', 'Look for `)+` and `)*` in your code, and see what is inside the brackets.', 'هل فيه `+` أو `*`؟ جرّب ثلاثين حرفاً سليماً ثم حرفاً خاطئاً.', 'Is there a `+` or a `*` in it? Try thirty good letters, and then a bad one.'),
    P('اكتب عشرين مثالاً معلّماً لأي شيء تستخرجه في عملك، منها خمسة لا شيء فيها.', 'Write twenty labelled examples for something that you take out of texts at work, five of them with nothing in them.', 'الخمسة الأخيرة هي التي تكشف النمط الواسع.', 'It is these last five that give a wide pattern away.')
  ],
  drills: [
    D(B('اكتب `toPhone(text)`: جوال سعودي بأي شكل يصير `+9665XXXXXXXX`، وغيره `null`. اقبل المسافات والشرطات والأقواس، والبدايات `+966` و`00966` و`966` و`0`، والأرقام العربية.', 'Write `toPhone(text)`: a Saudi mobile in any form becomes `+9665XXXXXXXX`, and anything else `null`. Take spaces, hyphens and brackets, the beginnings `+966`, `00966`, `966` and `0`, and Arabic digits.'),
      `function toPhone(text) {
  return "+966" + text.slice(1);
}`,
      { test: `for (const text of ["0500000000", "050 000 0000", "(050) 000-0000", "+966500000000", "00966 50 000 0000", "966500000000", "٠٥٠٠٠٠٠٠٠٠"]) expect(toPhone(text), "+966500000000", text);
for (const text of ["050000000", "05000000000", "0110000000", "+971500000000", "966 0500000000", "", "call me"]) expect(toPhone(text), null, JSON.stringify(text));` },
      [B('أولاً الأرقام العربية، ثم `replace(/[\\s()-]/g, "")`.', 'First the Arabic digits, and then `replace(/[\\s()-]/g, "")`.'), B('‏`/^(?:\\+966|00966|966|0)(5\\d{8})$/`.', '`/^(?:\\+966|00966|966|0)(5\\d{8})$/`.')],
      `function toPhone(text) {
  const bare = text.replace(/[٠-٩]/g, d => d.codePointAt(0) - 0x0660).replace(/[\\s()-]/g, "");
  const found = bare.match(/^(?:\\+966|00966|966|0)(5\\d{8})$/);
  return found ? \`+966\${found[1]}\` : null;
}`),
    D(B('اكتب `amounts(text)`: كل المبالغ التي بعدها `SAR`، كأعداد، بالترتيب. الفواصل للآلاف. والعدد الذي ليس بعده `SAR` لا يهم، والعدد المكتوب خطأ مثل `1,84` يُترك.', 'Write `amounts(text)`: all amounts with `SAR` after them, as numbers, in order. Commas are for thousands. A number without `SAR` does not matter, and one that is written wrongly, such as `1,84`, is left out.'),
      `function amounts(text) {
  return (text.match(/\\d+ SAR/g) ?? []).map(parseInt);
}`,
      { test: `expect(amounts("3 bags at 92.50 SAR, total 1,840 SAR"), [92.5, 1840], "two amounts");
expect(amounts("order 1042, call 0500000000"), [], "no amounts");
expect(amounts("1,84 SAR and 5SAR"), [5], "one that is written wrongly");
expect(amounts("12 SARA"), [], "a name, and no currency");
expect(amounts("1,234,567.89 SAR"), [1234567.89], "a large one");` },
      [B('خذ العدد واسعاً: ‏`/(?<![\\d,.])([\\d,.]+) ?SAR\\b/g`، ثم افحصه وحده.', 'Take the number loosely: `/(?<![\\d,.])([\\d,.]+) ?SAR\\b/g`, and then check it by itself.'), B('شكل سليم: ‏`/^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d+)?$/`.', 'A sound form: `/^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d+)?$/`.')],
      `function amounts(text) {
  const SOUND = /^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d+)?$/;
  return [...text.matchAll(/(?<![\\d,.])([\\d,.]+) ?SAR\\b/g)].map(one => one[1]).filter(n => SOUND.test(n)).map(n => Number(n.replaceAll(",", "")));
}`),
    D(B('اكتب `readDay(text, sent)`: ‏`today` و`tomorrow` من يوم الرسالة `sent`، و`YYYY-MM-DD` كما هو إن كان يوماً حقيقياً. ولأي شيء آخر `null`.', 'Write `readDay(text, sent)`: `today` and `tomorrow` count from the day of the message, `sent`, and a `YYYY-MM-DD` stays as it is if it is a real day. For anything else `null`.'),
      `function readDay(text, sent) {
  if (text.includes("tomorrow")) return new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  return text;
}`,
      { test: `expect(readDay("Tomorrow please", "2027-01-31"), "2027-02-01", "over the end of a month");
expect(readDay("today", "2027-01-05"), "2027-01-05", "today");
expect(readDay("on 2027-02-10, thanks", "2027-01-05"), "2027-02-10", "a day in a sentence");
expect(readDay("2027-02-31", "2027-01-05"), null, "a day that is not there");
expect(readDay("soon", "2027-01-05"), null, "no day");` },
      [B('‏`Date.parse(sent + "T00:00:00Z") + 86_400_000`، ثم `toISOString().slice(0, 10)`.', '`Date.parse(sent + "T00:00:00Z") + 86_400_000`, and then `toISOString().slice(0, 10)`.'), B('اليوم الحقيقي يعود كما ذهب: قارن النص قبل `Date` وبعدها.', 'A real day comes back as it went: compare the text before `Date` and after it.')],
      `function readDay(text, sent) {
  const iso = time => new Date(time).toISOString().slice(0, 10), start = Date.parse(\`\${sent}T00:00:00Z\`);
  if (/\\btomorrow\\b/i.test(text)) return iso(start + 86_400_000);
  if (/\\btoday\\b/i.test(text)) return sent;
  const day = text.match(/\\b\\d{4}-\\d{2}-\\d{2}\\b/)?.[0], time = Date.parse(\`\${day}T00:00:00Z\`);
  return day && !Number.isNaN(time) && iso(time) === day ? day : null;
}`),
    D(B('النمط في `isTags(text)` بطيء جداً حين يفشل. أعد كتابته: كلمات من حروف صغيرة بينها فاصلة واحدة، مثل `new,hot,decaf`. والجواب للنصوص السليمة لا يتغيّر.', 'The pattern in `isTags(text)` is very slow when it fails. Write it anew: words of small letters with one comma between them, such as `new,hot,decaf`. The answer for sound texts does not change.'),
      `function isTags(text) {
  return /^(?:[a-z]+,?)+$/.test(text);
}`,
      { test: `for (const text of ["new", "new,hot", "new,hot,decaf"]) expect(isTags(text), true, text);
for (const text of ["", ",new", "new,", "new,,hot", "New", "new hot"]) expect(isTags(text), false, JSON.stringify(text));
const start = Date.now();
expect(isTags("a".repeat(24) + "!"), false, "it fails at the last letter");
expect(isTags("a,".repeat(20_000) + "!"), false, "a long one");
assert(Date.now() - start < 1000, "and it takes less than a second");` },
      [B('اجعل الفاصلة واجبة بين كلمتين، فلا توجد إلا طريقة واحدة للتقسيم.', 'Make the comma a must between two words, so that there is only one way to cut it.'), B('كلمة، ثم أي عدد من «فاصلة وكلمة»: ‏`[a-z]+(?:,[a-z]+)*`.', 'A word, and then any number of “a comma and a word”: `[a-z]+(?:,[a-z]+)*`.')],
      `function isTags(text) {
  return /^[a-z]+(?:,[a-z]+)*$/.test(text);
}`),
    D(B('اكتب `measure(examples, read)`: كل مثال `[text, want]`. أعد `{ right, asked, missed, wrong }`. ‏`read` تعيد قيمة، أو `"ask"`، أو `null`. وإن رمت خطأ فالمثال `wrong`.', 'Write `measure(examples, read)`: each example is `[text, want]`. Return `{ right, asked, missed, wrong }`. The function `read` returns a value, or `"ask"`, or `null`. If it throws, the example is `wrong`.'),
      `function measure(examples, read) {
  const right = examples.filter(([text, want]) => read(text) === want).length;
  return { right, wrong: examples.length - right };
}`,
      { test: `const examples = [["a", 1], ["b", 2], ["c", null], ["d", 4], ["e", null], ["f", 6]];
const read = text => { if (text === "f") throw new Error("broken"); return { a: 1, b: 9, c: null, d: null, e: 5 }[text]; };
expect(measure(examples, read), { right: 2, asked: 0, missed: 1, wrong: 3 }, "one of each kind");
expect(measure([["a", 1], ["b", "ask"], ["c", null]], () => "ask"), { right: 1, asked: 2, missed: 0, wrong: 0 }, "a reader that always asks");
expect(measure([], read), { right: 0, asked: 0, missed: 0, wrong: 0 }, "no examples");` },
      [B('الترتيب: هل يساوي المطلوب؟ ثم `"ask"`؟ ثم `null`؟ وإلا خطأ.', 'In this order: is it what we want? Then `"ask"`? Then `null`? If not, it is wrong.'), B('ضع النداء وحده داخل `try`، وفي `catch` زد `wrong`.', 'Put only the call into the `try`, and count a `wrong` in the `catch`.')],
      `function measure(examples, read) {
  const count = { right: 0, asked: 0, missed: 0, wrong: 0 };
  for (const [text, want] of examples) {
    let got;
    try { got = read(text); } catch { count.wrong += 1; continue; }
    count[got === want ? "right" : got === "ask" ? "asked" : got === null ? "missed" : "wrong"] += 1;
  }
  return count;
}`)
  ],
  code: [
    C(B('قارئ رسائل: هاتف ومبلغ، ومعه ميزانه', 'A reader for messages: a phone and an amount, with its own scales'), `// extract.mjs: node extract.mjs runs the examples. What is not sure is { ask: [...] }, and never a guess
const MAX = 2000;                                                        // a real message is shorter
const plain = text => text.normalize("NFKC").replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g, "").replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",");
const pick = values => { const all = [...new Set(values)]; return all.length === 0 ? null : all.length === 1 ? all[0] : { ask: all }; };

const PHONE = /(?<![\\p{L}\\d+])(?:\\+966|00966|0)[ -]?(5\\d(?:[ -]?\\d){7})(?!\\d)/gu;
const AMOUNT = /(?<![\\p{L}\\d,.])(?<n>\\d[\\d,.]*) ?(?:SAR|SR|\\u20C1|ر\\.س|ريالات|ريالاً|ريال)(?!\\p{L})|(?<!\\p{L})(?:SAR|SR|\\u20C1) ?(?<n>\\d[\\d,.]*)/giu;
const SOUND = /^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d{1,2})?$/;

export function extract(message) {
  if (message.length > MAX) return { phone: null, amount: null, why: \`longer than \${MAX} letters\` };
  const text = plain(message);
  const phones = [...text.matchAll(PHONE)].map(one => \`+966\${one[1].replace(/\\D/g, "")}\`);
  const amounts = [...text.matchAll(AMOUNT)].map(one => one.groups.n.replace(/[.,]$/, "")).filter(n => SOUND.test(n)).map(n => Number(n.replaceAll(",", "")));
  return { phone: pick(phones), amount: pick(amounts) };
}

const examples = [                                                       // add one for each message that a person had to put right
  ["حولت ٢٧٦ ريال، جوالي ٠٥٠ ٠٠٠ ٠٠٠٠", { phone: "+966500000000", amount: 276 }],
  ["paid SAR 1,840.50, call +966 50 000 0000.", { phone: "+966500000000", amount: 1840.5 }],
  ["92 SAR or 100 SAR?", { phone: null, amount: { ask: [92, 100] } }],
  ["IBAN SA0380000000050000000312", { phone: null, amount: null }],
  ["0500000001 or 0500000002", { phone: { ask: ["+966500000001", "+966500000002"] }, amount: null }],
  ["SARA wants 5 bags on 05/05", { phone: null, amount: null }],
];
const wrong = examples.filter(([text, want]) => JSON.stringify(extract(text)) !== JSON.stringify(want));
for (const [text] of wrong) console.log("wrong:", text, extract(text));
const start = performance.now(); extract("0 5".repeat(660)); extract("1,".repeat(990)); const ms = performance.now() - start;
console.log(\`\${examples.length - wrong.length} of \${examples.length} right, and the nasty ones took \${ms < 200 ? "no time" : \`\${Math.round(ms)} ms: look at the patterns\`}\`);
process.exitCode = wrong.length === 0 && ms < 200 ? 0 : 1;`, { node: 1 })
  ],
  words: [
    W('country code', 'الأرقام التي تقول أي بلد، مثل 966', 'the digits that say which country, such as 966', 'Store the number with its country code.'),
    W('relative date', 'يوم يُحسب من يوم آخر، مثل غداً', 'a day that counts from another day, such as tomorrow', 'A relative date needs the day of the message.'),
    W('backtracking', 'الرجوع لتجربة تقسيم آخر', 'going back to try another way of cutting', 'The backtracking took four times as long with two digits more.'),
    W('ReDoS', 'إيقاف خادم بنص يجعل النمط بطيئاً', 'stopping a server with a text that makes a pattern slow', 'A limit for the length helps against ReDoS.'),
    W('labelled example', 'مثال كتب إنسان جوابه الصحيح', 'an example with the right answer, written by a person', 'We have two hundred labelled examples.'),
    W('false match', 'شيء وُجد وليس هو المطلوب', 'something that was found and is not what you wanted', 'A bank account gave us a false match.')
  ],
  read: [
    R('OWASP: Regular expression Denial of Service', 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS', 'اقرأ قسم الأنماط الخطرة، وقارنه بالدرس الرابع.', 'Read the part on evil patterns, and compare it with lesson four.'),
    R('MDN: Quantifiers', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers', 'اقرأ الجدول مرة أخرى، والآن انتبه إلى ما يمكن أن يُقسم بطريقتين.', 'Read the table once more, and now mind what can be cut in two ways.')
  ],
  challenge: B('اكتب ثلاثين رسالة معلّمة لمتجر القهوة، بالعربية والإنجليزية: هاتف، ومبلغ، ويوم. منها خمس بلا شيء، وخمس فيها اثنان من النوع نفسه، واثنتان فيهما رقم حساب بنكي. ثم اكتب القارئ حتى يصير عدد **الخطأ** صفراً، ولو سأل كثيراً. اكتب في جدول ما تغيّر بعد كل تعديل: صحيح، وسأل، وفاته، وخطأ. ثم أعط الرسائل لنموذج على جهازك (كما في رحلة n8n) وقسه بالميزان نفسه. أيهما أخطأ أكثر؟ وأيهما سأل أكثر؟',
        'Write thirty labelled messages for the coffee shop, in Arabic and in English: a phone, an amount and a day. Five of them have nothing, five have two of the same kind, and two have a bank account in them. Then write the reader until the number of **wrong** ones is zero, even if it asks a lot. Keep a table of what changed with each step: right, asked, missed and wrong. Then give the messages to a model on your computer (as in the n8n journey), and measure it with the same scales. Which one was wrong more often? And which asked more often?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst bare = "(050) 000-0000".replace(/[\\s()-]/g, "");\nconsole.log(bare.replace(/^0/, "+966"));\n```', 'What is printed?\n\n```js\nconst bare = "(050) 000-0000".replace(/[\\s()-]/g, "");\nconsole.log(bare.replace(/^0/, "+966"));\n```'), ['+966500000000'], B('حُذف ما للتجميل، ثم صار الصفر الأول رمز الدولة.', 'What was only there to look pretty is gone, and the first zero became the country code.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "3 bags, 276 SAR";\nconsole.log(text.match(/(\\d+) SAR/)[1]);\n```', 'What is printed?\n\n```js\nconst text = "3 bags, 276 SAR";\nconsole.log(text.match(/(\\d+) SAR/)[1]);\n```'), ['276'], B('العدد الذي بجانبه عملة هو المبلغ. والثلاثة عدد أكياس.', 'The number with a currency next to it is the amount. The three is a number of bags.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst sent = "2027-01-31";\nconst next = new Date(Date.parse(sent + "T00:00:00Z") + 86_400_000);\nconsole.log(next.toISOString().slice(0, 10));\n```', 'What is printed?\n\n```js\nconst sent = "2027-01-31";\nconst next = new Date(Date.parse(sent + "T00:00:00Z") + 86_400_000);\nconsole.log(next.toISOString().slice(0, 10));\n```'), ['2027-02-01'], B('غداً يُحسب من يوم الرسالة نفسها، ولو كان آخر الشهر.', 'Tomorrow counts from the day of the message, even at the end of a month.'), {}),
    Q(B('رقم من ثمانية أرقام وصل بلا `+` ولا رمز دولة. ماذا يفعل البرنامج؟', 'A number with eight digits comes without a `+` or a country code. What does the program do?'), [
      B('يسأل الزبون عن بلده', 'it asks the customer for the country'),
      B('يضع `+966` أمامه', 'it puts a `+966` in front of it'),
      B('يضيف صفراً في أوله', 'it adds a zero at the front'),
      B('يحفظه كما هو ويرسل إليه', 'it stores it as it is, and sends to it')
    ], B('التخمين هنا يرسل بيانات زبونك إلى إنسان آخر.', 'A guess here sends the data of your customer to somebody else.')),
    Q(B('في الرسالة مبلغان، ولا كلمة تدل على المجموع. ما الجواب الصحيح؟', 'There are two amounts in a message, and no word that points to a total. What is the right answer?'), [
      B('الاثنان، مع طلب سؤال', 'both of them, with a wish to ask'),
      B('الأكبر، فهو المجموع غالباً', 'the larger one, for it is most often the total'),
      B('الأول، فهو الأهم دائماً', 'the first one, for it always matters most'),
      B('مجموع الاثنين', 'the sum of the two')
    ], B('«لست متأكداً» جواب مفيد. والتخمين الصامت ليس جواباً.', '“I am not sure” is a useful answer. A silent guess is none at all.')),
    Q(B('أي نمط قد يتوقف عنده الخادم مع نص يفشل في آخره؟', 'Which pattern may hold up a server, with a text that fails at its end?'), [
      '`/^(?:\\w+,?)+$/`',
      '`/^\\w+(?:,\\w+)*$/`',
      '`/^[\\w,]{1,200}$/`',
      '`/^\\w+,\\w+,\\w+$/`'
    ], B('تكرار داخل تكرار، والفاصلة اختيارية: طرق التقسيم لا تُعد.', 'A repeat inside a repeat, and the comma may be missing: there are countless ways to cut it.')),
    Q(B('غيّرت النمط، فزاد الصحيح من 24 إلى 26، والخطأ من 0 إلى 3. ماذا تقرر؟', 'You changed the pattern: right went from 24 to 26, and wrong from 0 to 3. What do you decide?'), [
      B('تتراجع وتبحث عن طريقة أخرى', 'go back, and look for another way'),
      B('تبقي التغيير، فالصحيح زاد', 'keep the change, for more are right'),
      B('تحذف الأمثلة الثلاثة', 'delete those three examples'),
      B('تجرّب على رسائل أقل', 'try it on fewer messages')
    ], B('الخطأ يخرج بلا علامة. وما فاته يراه إنسان ويكمله.', 'A wrong one goes out without any sign. What was missed a person sees and fills in.')),
    Q(B('لماذا نضع حداً لطول النص **قبل** النمط؟', 'Why do we put a limit on the length **before** the pattern?'), [
      B('بعده يكون الوقت قد ضاع', 'afterwards the time is already lost'),
      B('الأنماط لا تقبل النص الطويل', 'patterns do not take a long text'),
      B('كي يصغر حجم السجل', 'so that the log stays small'),
      B('لأن `length` لا تعمل بعده', 'because `length` does not work afterwards')
    ], B('النمط البطيء يمسك الخيط الوحيد، فلا يستطيع شيء أن يوقفه من الداخل.', 'A slow pattern holds the only thread, so nothing on the inside can stop it.')),
    O(B('رتّب بناء قارئ رسائل.', 'Put in order how a reader for messages is built.'), [
      B('جمع رسائل حقيقية', 'collect real messages'),
      B('تغيير الأسماء والأرقام فيها', 'change the names and numbers in them'),
      B('كتابة الجواب الصحيح بيدك', 'write the right answers by hand'),
      B('كتابة الأنماط', 'write the patterns'),
      B('عد الصحيح والخطأ', 'count what is right and what is wrong'),
      B('إضافة كل ما صححه إنسان', 'add all that a person put right')
    ], B('الأجوبة قبل الأنماط. وإلا كتبت الجواب الذي يعطيه نمطك.', 'The answers come before the patterns. If not, you write down what your pattern gives.'))
  ]
};
