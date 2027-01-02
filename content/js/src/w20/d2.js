// JavaScript week 20, day 2 — taking the piece that you want: groups with names, as little as possible, this or that, looking around, and from the lines of a log to records.
// Checked 2027-01-02 in Node 24.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خذ القطعة التي تريدها', 'Take the piece that you want'),
  goal: B('تُخرج من النص ما يهمك بأسماء واضحة، وتمنع النمط من أن يأخذ أكثر مما يجب، وتقرأ سجلاً كاملاً وأنت تعرف ما الذي لم يُفهم.',
        'You take what matters out of a text, with clear names, keep a pattern from taking more than it should, and read a whole log while you know what was not understood.'),
  learn: [
    L(B('قطع بأسماء', 'Pieces with names'),
      B('النمط حتى الآن يجيب بنعم أو لا. والآن نريد **ما في الداخل**. رسالة بنك:\n\n```text\nPaid 1,840.00 SAR to Harbour Beans on 2027-01-02\n```\n\nالقوسان يحفظان ما بينهما. وبـ`?<name>` يأخذ اسماً:\n\n```js\nconst PAID = /Paid (?<sum>[\\d,.]+) SAR to (?<who>.+) on (?<day>\\d{4}-\\d{2}-\\d{2})/;\nconst found = text.match(PAID);\nfound.groups.sum     // "1,840.00"\nfound.groups.who     // "Harbour Beans"\n```\n\nبلا أسماء تكتب `found[1]` و`found[2]`. ثم تضيف قوسين في الوسط بعد شهر، فيصير `found[2]` شيئاً آخر. **الاسم لا يتحرك.**\n\n**ثلاثة أشياء تُنسى:**\n\n1. **‏`match` تعيد `null`** إن لم تجد. و`null.groups` يسقط البرنامج. اسأل أولاً.\n2. **كل ما يخرج نص.** ‏`"1,840.00"` ليست عدداً بعد. حوّلها بدالة الأسبوع الماضي.\n3. **قوسان للتجميع فقط؟** اكتب `(?:…)`. القارئ يعرف حينها أنك لا تريد ما فيهما.\n\n**وكل المرات في رسالة طويلة:** ‏`matchAll` ومعها `g`. تعطي لكل مرة النتيجة كاملة بأسمائها، لا النص وحده كما تفعل `match` مع `g`:\n\n```js\nfor (const { groups, index } of text.matchAll(ALL)) …\n```\n\nوبلا `g` ترمي `matchAll` خطأ، وهذا خير من أن تسكت.',
        'Until now a pattern has answered with yes or no. Now we want **what is inside**. A message of the bank:\n\n```text\nPaid 1,840.00 SAR to Harbour Beans on 2027-01-02\n```\n\nBrackets keep what is between them. With `?<name>` it gets a name:\n\n```js\nconst PAID = /Paid (?<sum>[\\d,.]+) SAR to (?<who>.+) on (?<day>\\d{4}-\\d{2}-\\d{2})/;\nconst found = text.match(PAID);\nfound.groups.sum     // "1,840.00"\nfound.groups.who     // "Harbour Beans"\n```\n\nWithout names you write `found[1]` and `found[2]`. Then, a month later, you add brackets in the middle, and `found[2]` is something else. **A name does not move.**\n\n**Three things are forgotten:**\n\n1. **`match` returns `null`** if it finds nothing. And `null.groups` brings the program down. Ask first.\n2. **All that comes out is text.** `"1,840.00"` is no number yet. Convert it with the function of last week.\n3. **Brackets only to hold things together?** Write `(?:…)`. Then the reader knows that you do not want what is in them.\n\n**And all of them in a long message:** `matchAll`, with a `g`. For each one it gives the whole result with its names, and not just the text, as `match` does with a `g`:\n\n```js\nfor (const { groups, index } of text.matchAll(ALL)) …\n```\n\nWithout the `g` `matchAll` throws an error, and that is better than silence.'),
      `const PAID = /^Paid (?<sum>[\\d,.]+) SAR to (?<who>.+) on (?<day>\\d{4}-\\d{2}-\\d{2})$/;
for (const text of ["Paid 1,840.00 SAR to Harbour Beans on 2027-01-02", "Your code is 4821"]) {
  const found = text.match(PAID);
  if (!found) { console.log("no payment:", text); continue; }
  const { sum, who, day } = found.groups;
  console.log({ day, who, sum: Number(sum.replaceAll(",", "")) });
}

const order = "3 x House blend, 1 x Decaf, 12 x Drip bag.";
for (const { groups, index } of order.matchAll(/(?<bags>\\d+) x (?<item>[A-Z][a-z]+(?: [a-z]+)?)/g)) console.log(index, { ...groups, bags: Number(groups.bags) });

console.log("match with g gives only the texts:", order.match(/(\\d+) x ([A-Z])/g));
try { "a".matchAll(/a/); } catch (error) { console.log(error.name, "- matchAll wants a g"); }

const day = "2027-01-02".replace(/(?<y>\\d+)-(?<m>\\d+)-(?<d>\\d+)/, "$<d>/$<m>/$<y>");
console.log("names work in replace too:", day);`,
      B('غيّر البنك كلمة واحدة في الرسالة. ‏`match` أعادت `null`، وتوقف البرنامج كله، ومعه بقية الرسائل التي لم تتغيّر.', 'The bank changed one word of its message. `match` returned `null`, and the whole program stopped, with all the other messages that had not changed.'), { run: 'js' }),
    L(B('الأقل الذي يكفي', 'As little as will do'),
      B('نريد ما بين علامتي الاقتباس:\n\n```text\nitems "House blend" and "Decaf" are out\n\n/"(.+)"/      ->  House blend" and "Decaf        <- too much!\n/"(.+?)"/     ->  House blend\n/"([^"]+)"/   ->  House blend\n```\n\n**`+` و`*` طمّاعتان:** تأخذان أطول ما يمكن، ثم تتراجعان حتى ينجح الباقي. فوصل النمط الأول إلى **آخر** علامة في السطر.\n\n**علاجان:**\n\n- **‏`+?` و`*?`**: خذ الأقل، وزد عند الحاجة.\n- **‏`[^"]+`**: أي حرف ما عدا علامة الاقتباس. **هذا أفضل**: يقول بالضبط ما تقصد، ولا يستطيع أن يعبر العلامة أبداً، وهو أسرع.\n\n**ولماذا لا تكفي `?` وحدها؟** الكسولة تبدأ من أول مكان ممكن، ولا تبحث عن أقصر نتيجة في النص. في هذا السطر نريد آخر رابط قبل كلمة `invoice`:\n\n```text\n<a>menu</a> <a>invoice</a>\n/<a>.*?invoice/   ->   <a>menu</a> <a>invoice\n```\n\nبدأت عند أول `<a>`، وكان مسموحاً لها أن تعبر كل شيء حتى تجد الكلمة. ‏`[^<]*` لا تعبر.\n\n**والنقطة لا تعبر السطر.** ‏`.` لا تطابق السطر الجديد. لنص على عدة أسطر أضف الحرف `s`، أو اكتب `[^]`.\n\n**القاعدة:** كلما كتبت `.*` فاسأل: ما الحرف الذي يجب ألا أعبره؟ ثم اكتب `[^…]*` به.',
        'We want what is between the quotation marks:\n\n```text\nitems "House blend" and "Decaf" are out\n\n/"(.+)"/      ->  House blend" and "Decaf        <- too much!\n/"(.+?)"/     ->  House blend\n/"([^"]+)"/   ->  House blend\n```\n\n**`+` and `*` are greedy:** they take as much as they can, and then go back until the rest fits. So the first pattern reached the **last** mark of the line.\n\n**There are two cures:**\n\n- **`+?` and `*?`**: take as little as will do, and more when needed.\n- **`[^"]+`**: any letter but a quotation mark. **This one is better**: it says exactly what you mean, can never cross the mark, and is faster.\n\n**And why is the `?` not enough?** The lazy one starts at the first possible place, and does not look for the shortest result in the text. In this line we want the last link before the word `invoice`:\n\n```text\n<a>menu</a> <a>invoice</a>\n/<a>.*?invoice/   ->   <a>menu</a> <a>invoice\n```\n\nIt began at the first `<a>`, and was allowed to cross everything until it found the word. A `[^<]*` does not cross.\n\n**And a dot does not cross a line.** `.` does not fit a line break. For a text of several lines add the letter `s`, or write `[^]`.\n\n**The rule:** whenever you write `.*`, ask: which letter must I not cross? Then write `[^…]*` with it.'),
      `const line = 'items "House blend" and "Decaf" are out';
console.log("greedy:    ", line.match(/"(.+)"/)[1]);
console.log("lazy:      ", line.match(/"(.+?)"/)[1]);
console.log("not a mark:", [...line.matchAll(/"([^"]+)"/g)].map(one => one[1]));

const links = "<a>menu</a> <a>invoice 7</a>";
console.log("lazy starts at the first place:", links.match(/<a>.*?invoice/)[0]);
console.log("and this one cannot cross:     ", links.match(/<a>[^<]*invoice/)[0]);

const mail = "Note: please\\ncall first\\nEnd";
console.log("a dot stops at the line:", mail.match(/Note: (.*)End/), "| with s:", JSON.stringify(mail.match(/Note: (.*)End/s)[1]));

const receipt = "Total: 92.00 SAR. Paid: 100.00 SAR. Change: 8.00 SAR.";
console.log("the greedy one takes the last amount:", receipt.match(/Total: .*?(\\d+\\.\\d+)/)[1], "and", receipt.match(/Total: .*(\\d\\.\\d+)/)[1]);`,
      B('نمط لحذف الملاحظات `/\\(.*\\)/g` رأى قوساً في أول السطر وآخر في نهايته، فحذف اسم الزبون والمبلغ بينهما.', 'A pattern to take notes away, `/\\(.*\\)/g`, saw a bracket at the start of the line and another at its end, and deleted the customer and the amount between them.'), { run: 'js' }),
    L(B('هذا أو ذاك', 'This or that'),
      B('الخط العمودي يعني «أو»:\n\n```js\n/(?:SAR|riyals?|SR)/i       // three ways to write the currency\n```\n\n**ضعه بين قوسين دائماً.** «أو» هي الأضعف بين كل العلامات، فتقسم **النمط كله**:\n\n```text\n/^cash|card$/        "begins with cash" OR "ends with card"\n/^(?:cash|card)$/    the whole text is cash, or it is card\n```\n\nالأول يقبل «cash back later» و«lost my card». وهذا الخطأ لا يظهر في المثال الذي تجربه، فجرّب ما **يجب أن يُرفض**.\n\n**والترتيب يهم.** يجرّب من اليسار، ويأخذ **أول** ما ينجح، لا الأطول:\n\n```text\n"Decaf large".match(/Decaf|Decaf large/)[0]     ->  Decaf\n```\n\nضع الأطول أولاً. ومن يبني النمط من قائمة أصناف يرتبها بالطول، ويحمي كل اسم بـ`RegExp.escape`.\n\n**وقطعة قد لا تأتي:** ‏`(?:, (?<note>.+))?`. إن لم تأتِ فقيمتها `undefined`، لا نص فارغ. اكتب `groups.note ?? ""`.\n\n**والاسم نفسه في البديلين؟** المبلغ قبل العملة أو بعدها:\n\n```js\n/(?<sum>\\d+) SAR|SAR (?<sum>\\d+)/\n```\n\nهذا مسموح في Node 24 والمتصفحات الجديدة، لأن واحداً منهما فقط سيعمل. وفي القديمة خطأ عند التشغيل.',
        'The upright bar means “or”:\n\n```js\n/(?:SAR|riyals?|SR)/i       // three ways to write the currency\n```\n\n**Always put it in brackets.** “Or” is the weakest of all the signs, so it cuts **the whole pattern** in two:\n\n```text\n/^cash|card$/        "begins with cash" OR "ends with card"\n/^(?:cash|card)$/    the whole text is cash, or it is card\n```\n\nThe first takes “cash back later” and “lost my card”. This mistake does not show up in the example that you try, so try what **has to be refused**.\n\n**And the order matters.** It tries from the left, and takes the **first** that fits, and not the longest:\n\n```text\n"Decaf large".match(/Decaf|Decaf large/)[0]     ->  Decaf\n```\n\nPut the longest first. And whoever builds the pattern from a list of items sorts them by length, and protects each name with `RegExp.escape`.\n\n**And a piece that may not come:** `(?:, (?<note>.+))?`. If it does not come, its value is `undefined`, and not an empty text. Write `groups.note ?? ""`.\n\n**And the same name on both sides?** An amount before the currency or after it:\n\n```js\n/(?<sum>\\d+) SAR|SAR (?<sum>\\d+)/\n```\n\nThat is allowed in Node 24 and in the new browsers, because only one of them can work. In old ones it is an error at the start.'),
      `const loose = /^cash|card$/, exact = /^(?:cash|card)$/;
for (const text of ["cash", "card", "cash back later", "lost my card"]) console.log(text.padEnd(16), loose.test(text), exact.test(text));

const items = ["Decaf", "Decaf large", "Brew 1.5 l"];
const inOrder = new RegExp(items.join("|"), "gi"), longFirst = new RegExp(items.toSorted((a, b) => b.length - a.length).map(RegExp.escape).join("|"), "gi");
const wish = "One decaf large, one Brew 125 l, one decaf";
console.log("as the list is:      ", wish.match(inOrder));
console.log("longest first, safe: ", wish.match(longFirst));

const LINE = /^(?<bags>\\d+) x (?<item>[^,]+)(?:, (?<note>.+))?$/;
for (const text of ["2 x Decaf, ground fine", "1 x Mug"]) { const { bags, item, note } = text.match(LINE).groups; console.log({ bags, item, note: note ?? "" }); }

const SUM = /(?<sum>\\d+(?:\\.\\d+)?) ?(?:SAR|riyals?)|(?:SAR|SR) ?(?<sum>\\d+(?:\\.\\d+)?)/i;
console.log(["92.50 riyals", "SAR 40", "sr40", "40"].map(text => text.match(SUM)?.groups.sum ?? "no amount"));`,
      B('فحص طريقة الدفع `/^cash|card$/` قبل «cash, I will pay tomorrow». والطلب سُجّل مدفوعاً.', 'The check for the payment, `/^cash|card$/`, took “cash, I will pay tomorrow”. And the order was filed as paid.'), { run: 'js' }),
    L(B('انظر حولك ولا تأخذ', 'Look around, and take nothing'),
      B('أحياناً يهمك **ما حول** القطعة، ولا تريده في الناتج:\n\n| تكتب | المعنى |\n|---|---|\n| `\\d+(?= SAR)` | أرقام **بعدها** `SAR` |\n| `\\d+(?! SAR)` | أرقام **ليس بعدها** `SAR` |\n| `(?<=#)\\d+` | أرقام **قبلها** `#` |\n| `(?<!#)\\d+` | أرقام **ليس قبلها** `#` |\n| `\\b` | حد كلمة: حرف بجانب ما ليس حرفاً |\n\n**حد الكلمة** يمنع `cat` من أن توجد في `category`: ‏`/\\bcat\\b/`.\n\n**لكن `\\b` لا تعرف العربية.** الحرف عندها هو `[A-Za-z0-9_]` فقط. في «كيس بن» لا ترى حروفاً، فلا حدود. والنمط `/\\bبن\\b/` يقول `false`، وبلا خطأ. الحل بـ`\\p{L}`، أي «حرف في أي لغة»، مع `u`:\n\n```js\n/(?<!\\p{L})بن(?!\\p{L})/u         // not inside another word\n```\n\nوهذه تجد «بن» ولا تجدها في «لبن». ومثلها `\\w` و`\\d`: الأولى لا ترى العربية، والثانية لا ترى `٣`. اكتب `\\p{L}` للحروف و`\\p{Nd}` للأرقام.\n\n**ومتى نحتاج إلى النظر حولنا؟** نادراً. غالباً تكفي مجموعة باسم: خذ أكثر، واقرأ القطعة التي تريدها. استعملها حين **تبدّل**، لأن ما تنظر إليه لا يُستبدل. مثل إخفاء رقم الهاتف إلا آخر أربعة:\n\n```js\nphone.replace(/\\d(?=\\d{4})/g, "•")       // ••••••4821\n```',
        'Sometimes you care about **what is around** a piece, and do not want it in the result:\n\n| You write | What it means |\n|---|---|\n| `\\d+(?= SAR)` | digits **with** `SAR` after them |\n| `\\d+(?! SAR)` | digits **without** `SAR` after them |\n| `(?<=#)\\d+` | digits **with** a `#` before them |\n| `(?<!#)\\d+` | digits **without** a `#` before them |\n| `\\b` | the edge of a word: a letter next to what is no letter |\n\n**The edge of a word** keeps `cat` from being found in `category`: `/\\bcat\\b/`.\n\n**But `\\b` does not know Arabic.** For it a letter is only `[A-Za-z0-9_]`. In an Arabic text it sees no letters, and so no edges. A pattern with an Arabic word between two `\\b` says `false`, without an error. The cure is `\\p{L}`, which means “a letter of any language”, with a `u`:\n\n```js\n/(?<!\\p{L})coffee(?!\\p{L})/u         // not inside another word. Put any word there\n```\n\nThe same goes for `\\w` and `\\d`: the first does not see Arabic letters, and the second does not see Arabic digits. Write `\\p{L}` for letters and `\\p{Nd}` for digits.\n\n**And when do we need to look around?** Rarely. Most often a group with a name is enough: take more, and read the piece that you want. Use it when you **replace**, because what you only look at is not replaced. For example, to hide a phone number except the last four digits:\n\n```js\nphone.replace(/\\d(?=\\d{4})/g, "•")       // ••••••4821\n```'),
      `const text = "Order #1042: 3 bags, 276 SAR, and order #1043: 92 SAR";
console.log("before SAR:", text.match(/\\d+(?= SAR)/g), "| after #:", text.match(/(?<=#)\\d+/g));
console.log("not after #:", text.match(/(?<![#\\d])\\d+/g));
console.log("careless:   ", text.match(/(?<!#)\\d+/g), "<- it began in the middle of 1042");

console.log("hidden:", "0500004821".replace(/\\d(?=\\d{4})/g, "•"));
console.log("with commas:", "1840500".replace(/\\d(?=(?:\\d{3})+$)/g, "$&,"));

console.log("cat in category:", /cat/.test("category"), "| with edges:", /\\bcat\\b/.test("category"), /\\bcat\\b/.test("my cat!"));
const bean = "\\u0628\\u0646", bag = "\\u0643\\u064A\\u0633 " + bean, milk = "\\u0644" + bean;      // coffee beans, "a bag of beans", and milk
console.log("Arabic with \\\\b:", new RegExp(\`\\\\b\${bean}\\\\b\`).test(bag), "| with \\\\p{L}:", new RegExp(\`(?<!\\\\p{L})\${bean}(?!\\\\p{L})\`, "u").test(bag), "| in milk:", new RegExp(\`(?<!\\\\p{L})\${bean}(?!\\\\p{L})\`, "u").test(milk));`,
      B('عدّاد الشكاوى يبحث عن كلمات عربية بـ`\\b`. قال «صفر شكاوى» ستة أشهر، وفرحت هدى بذلك.', 'The counter of complaints looked for Arabic words with `\\b`. It said “no complaints” for six months, and Huda was pleased.'), { run: 'js' }),
    L(B('من سطور إلى سجلات', 'From lines to records'),
      B('سجل الخادم من الأسبوع الثامن عشر كان JSON. وسجل البواب، والبرامج القديمة، نص:\n\n```text\n2027-01-02 09:14:07 ERROR [pay] timeout after 5003 ms order=MK-1042\n2027-01-02 09:14:09 INFO  [web] GET /menu 200\n    at connect (net.js:12)\n```\n\n**اقرأ بخطوتين لا بنمط واحد طويل:**\n\n1. **شكل السطر:** الوقت، والمستوى، والمصدر، و**الباقي كما هو**.\n2. **ما في الباقي،** إن احتجت إليه: رقم الطلب، والمدة. كل واحد بنمط صغير، وقد لا يوجد.\n\nنمط واحد لكل شيء يفشل كله حين يتغيّر جزء. والصغار يفشل واحد منها فقط، وتعرف أيها.\n\n**وسطر لا يطابق؟** ثلاثة احتمالات: تكملة لما قبله (كالسطر الثالث هنا)، أو سطر مقطوع، أو **شكل جديد لا تعرفه**. لا تتخطه في صمت. ضع ما يبدأ بمسافة مع سابقه، واجمع الباقي في قائمة، و**اطبع عددها** في الآخر:\n\n```text\n12,408 lines: 12,391 read, 15 belong to the one before, 2 not understood\n```\n\nهذا السطر الأخير هو ما يخبرك أن البرنامج الذي يكتب السجل تغيّر يوم الثلاثاء.\n\n**وللنمط الطويل:** اجمعه من قطع لها أسماء. ‏`.source` تعطي نص النمط:\n\n```js\nconst DAY = /\\d{4}-\\d{2}-\\d{2}/, TIME = /\\d{2}:\\d{2}:\\d{2}/;\nconst LINE = new RegExp(`^(?<at>${DAY.source} ${TIME.source}) (?<level>[A-Z]+) +…`);\n```\n\nانتبه: داخل نص عادي تُكتب الشرطة مرتين، ‏`\\\\d`. ولذلك نأخذها من `.source`.',
        'The log of our server in week eighteen was JSON. The log of a doorkeeper, and of older programs, is text:\n\n```text\n2027-01-02 09:14:07 ERROR [pay] timeout after 5003 ms order=MK-1042\n2027-01-02 09:14:09 INFO  [web] GET /menu 200\n    at connect (net.js:12)\n```\n\n**Read it in two steps, and not with one long pattern:**\n\n1. **The form of a line:** the time, the level, the source, and **the rest as it is**.\n2. **What is in the rest,** if you need it: the order, the time it took. Each has a small pattern, and may not be there.\n\nOne pattern for everything fails as a whole when a part changes. Of the small ones only one fails, and you know which.\n\n**And a line that does not fit?** There are three cases: it goes on from the one before (as the third line here), it was cut off, or it is **a new form that you do not know**. Do not skip it in silence. Put what begins with a space to the line before, collect the others in a list, and **print how many there are** at the end:\n\n```text\n12,408 lines: 12,391 read, 15 belong to the one before, 2 not understood\n```\n\nIt is this last line that tells you that the program which writes the log was changed on Tuesday.\n\n**And a long pattern** is put together from pieces with names. `.source` gives the text of a pattern:\n\n```js\nconst DAY = /\\d{4}-\\d{2}-\\d{2}/, TIME = /\\d{2}:\\d{2}:\\d{2}/;\nconst LINE = new RegExp(`^(?<at>${DAY.source} ${TIME.source}) (?<level>[A-Z]+) +…`);\n```\n\nTake care: inside an ordinary text a backslash is written twice, `\\\\d`. That is why we take it from `.source`.'),
      `const DAY = /\\d{4}-\\d{2}-\\d{2}/, TIME = /\\d{2}:\\d{2}:\\d{2}/;
const LINE = new RegExp(\`^(?<at>\${DAY.source} \${TIME.source}) (?<level>[A-Z]+) +\\\\[(?<from>\\\\w+)\\\\] (?<rest>.*)$\`);

function readLog(text) {
  const records = [], strange = [];
  let more = 0;
  for (const line of text.split("\\n").filter(line => line.trim() !== "")) {
    const found = line.match(LINE);
    if (found) { records.push({ ...found.groups, more: [] }); continue; }
    if (/^\\s/.test(line) && records.length > 0) { records.at(-1).more.push(line.trim()); more += 1; continue; }
    strange.push(line);
  }
  return { records, strange, more };
}
const log = \`2027-01-02 09:14:07 ERROR [pay] timeout after 5003 ms order=MK-1042
    at connect (net.js:12)
2027-01-02 09:14:09 INFO  [web] GET /menu 200
2027-01-02T09:14:11Z warn web: slow answer
2027-01-02 09:15:30 ERROR [pay] timeout after 5001 ms order=MK-1050\`;

const { records, strange, more } = readLog(log);
console.log(\`\${records.length} read, \${more} belongs to the one before, \${strange.length} not understood:\`, strange);
for (const { at, rest } of records.filter(one => one.level === "ERROR")) {
  const order = rest.match(/\\border=(?<order>MK-\\d{4})\\b/)?.groups.order ?? "no order", ms = Number(rest.match(/(?<ms>\\d+) ms\\b/)?.groups.ms);
  console.log(at.slice(11), order, ms);
}`,
      B('بعد تحديث البرنامج صار التقرير «0 أخطاء». لم يتحسن شيء: تغيّر شكل السطر، فلم يُقرأ أي خطأ.', 'After an update of the program the report said “0 errors”. Nothing had improved: the form of the lines was new, and no error was read at all.'), { run: 'js' })
  ],
  practice: [
    P('خذ رسالة من بنكك أو من شركة توصيل، وغيّر الأسماء والأرقام، ثم اكتب نمطاً بأسماء يأخذ المبلغ والتاريخ.', 'Take a message from your bank or from a courier, change the names and numbers, and write a pattern with names that takes the amount and the date.', 'احذف كلمة من الرسالة. هل يقول برنامجك «لا أفهم»، أم يسقط؟', 'Take one word out of the message. Does your program say “I do not understand”, or does it fall over?'),
    P('في نمط فيه ثلاث مجموعات بأرقام، أضف قوسين في أوله، وانظر إلى `[1]` و`[2]`. ثم أعطها أسماء وأعد التجربة.', 'In a pattern with three groups by number add brackets at its front, and look at `[1]` and `[2]`. Then give them names, and try again.', 'الأرقام انزلقت كلها. والأسماء بقيت.', 'All the numbers have moved. The names have not.'),
    P('اكتب `/"(.*)"/` و`/"(.*?)"/` و`/"([^"]*)"/` وجرّبها على سطر فيه ثلاثة نصوص بين اقتباس.', 'Write `/"(.*)"/`, `/"(.*?)"/` and `/"([^"]*)"/`, and try them on a line with three texts in quotation marks.', 'ثم أضف `g` لكل منها، وعُد النتائج: واحدة، وثلاث، وثلاث.', 'Then add a `g` to each, and count the results: one, three and three.'),
    P('ابحث في كود كتبته عن نمط فيه `|`. هل هو بين قوسين؟ جرّب نصاً يبدأ بالأول وينتهي بشيء آخر.', 'Look in code that you wrote for a pattern with a `|`. Is it in brackets? Try a text that begins with the first word and ends with something else.', 'إن قُبل النص، فقد وجدت خطأ حقيقياً في برنامجك.', 'If that text is taken, you have found a real mistake in your program.'),
    P('ابحث عن كلمة عربية قصيرة بـ`\\b`، ثم بـ`(?<!\\p{L})` و`(?!\\p{L})` مع `u`.', 'Look for a short Arabic word with `\\b`, and then with `(?<!\\p{L})` and `(?!\\p{L})` and a `u`.', 'جرّب جملة فيها الكلمة وحدها، وجملة هي فيها جزء من كلمة أطول.', 'Try a sentence that has the word by itself, and one where it is a part of a longer word.'),
    P('شغّل خادم الأسبوع الماضي، أو أي برنامج يكتب سجلاً نصياً، واقرأ مئة سطر بالطريقة التي في الدرس الأخير.', 'Run any program that writes a log as text, and read a hundred lines the way the last lesson does.', 'كم سطراً لم يُفهم؟ انظر إليها كلها قبل أن تصلح النمط.', 'How many lines were not understood? Look at all of them before you repair the pattern.')
  ],
  drills: [
    D(B('اكتب `readPaid(text)`: من رسالة مثل `Paid 1,840.00 SAR to Harbour Beans on 2027-01-02` تعيد `{ sum, who, day }`، و`sum` عدد. ولأي شيء آخر تعيد `null`.', 'Write `readPaid(text)`: from a message such as `Paid 1,840.00 SAR to Harbour Beans on 2027-01-02` it returns `{ sum, who, day }`, with `sum` as a number. For anything else it returns `null`.'),
      `function readPaid(text) {
  const found = text.match(/Paid (.+) SAR to (.+) on (.+)/);
  return { sum: found[1], who: found[2], day: found[3] };
}`,
      { test: `expect(readPaid("Paid 1,840.00 SAR to Harbour Beans on 2027-01-02"), { sum: 1840, who: "Harbour Beans", day: "2027-01-02" }, "a payment");
expect(readPaid("Paid 92.50 SAR to Tea on Time on 2027-01-03"), { sum: 92.5, who: "Tea on Time", day: "2027-01-03" }, "a name with \`on\` in it");
expect(readPaid("Your code is 4821"), null, "another message");
expect(readPaid("Paid some SAR to Omar on 2027-01-02"), null, "no amount");
expect(readPaid("Paid 5.00 SAR to Omar on Friday"), null, "no day");` },
      [B('أعطها أسماء: `(?<sum>[\\d,]+\\.\\d{2})`.', 'Give them names: `(?<sum>[\\d,]+\\.\\d{2})`.'), B('اسأل عن `null` قبل `groups`، واحذف الفواصل قبل `Number`.', 'Ask for `null` before you use `groups`, and take the commas away before `Number`.')],
      `function readPaid(text) {
  const found = text.match(/^Paid (?<sum>[\\d,]+\\.\\d{2}) SAR to (?<who>.+) on (?<day>\\d{4}-\\d{2}-\\d{2})$/);
  if (!found) return null;
  const { sum, who, day } = found.groups;
  return { sum: Number(sum.replaceAll(",", "")), who, day };
}`),
    D(B('اكتب `quoted(text)`: كل ما بين علامتي اقتباس، في قائمة، بالترتيب. والنص الفارغ `""` يُحسب.', 'Write `quoted(text)`: everything between quotation marks, as a list, in order. An empty text `""` counts.'),
      `function quoted(text) {
  const found = text.match(/"(.+)"/);
  return found ? [found[1]] : [];
}`,
      { test: `expect(quoted('items "House blend" and "Decaf" are out'), ["House blend", "Decaf"], "two of them");
expect(quoted("nothing here"), [], "none");
expect(quoted('"" and "a"'), ["", "a"], "an empty one");
expect(quoted('"two\\nlines"'), ["two\\nlines"], "over two lines");` },
      [B('‏`[^"]*` لا تعبر علامة الاقتباس، وتعبر السطر.', '`[^"]*` does not cross a quotation mark, and it does cross a line.'), B('‏`[...text.matchAll(/…/g)].map(one => one[1])`.', '`[...text.matchAll(/…/g)].map(one => one[1])`.')],
      `function quoted(text) {
  return [...text.matchAll(/"([^"]*)"/g)].map(one => one[1]);
}`),
    D(B('اكتب `payment(text)`: تعيد `"cash"` أو `"card"` إن كان النص **كله** واحداً منهما بأي حالة للحروف وبمسافات حوله، وإلا `null`.', 'Write `payment(text)`: it returns `"cash"` or `"card"` if the **whole** text is one of them, in capital or small letters and with spaces around it, and `null` if not.'),
      `function payment(text) {
  const found = text.match(/^cash|card$/i);
  return found ? found[0] : null;
}`,
      { test: `expect(payment(" Cash "), "cash", "spaces and a capital letter");
expect(payment("CARD"), "card", "capital letters");
expect(payment("cash, I will pay tomorrow"), null, "more than the word");
expect(payment("lost my card"), null, "the word at the end");
expect(payment(""), null, "nothing");` },
      [B('‏«أو» تقسم النمط كله. ضعها بين قوسين.', 'An “or” cuts the whole pattern in two. Put it in brackets.'), B('‏`/^\\s*(cash|card)\\s*$/i`، ثم حروف صغيرة.', '`/^\\s*(cash|card)\\s*$/i`, and then small letters.')],
      `function payment(text) {
  const found = text.match(/^\\s*(cash|card)\\s*$/i);
  return found ? found[1].toLowerCase() : null;
}`),
    D(B('اكتب `hide(text)`: كل رقم هاتف من عشرة أرقام في النص يظهر منه آخر أربعة، وقبلها `******`. وأي عدد أطول أو أقصر يبقى كما هو.', 'Write `hide(text)`: of each phone number with ten digits in the text only the last four show, with `******` before them. Any number that is longer or shorter stays as it is.'),
      `function hide(text) {
  return text.replace(/\\d{6}(\\d{4})/, "******$1");
}`,
      { test: `expect(hide("call 0500004821 or 0500001234"), "call ******4821 or ******1234", "two phones");
expect(hide("order 1042, 12 bags"), "order 1042, 12 bags", "short numbers");
expect(hide("card 4000123412341234"), "card 4000123412341234", "a longer number is no phone");
expect(hide("(0500004821)"), "(******4821)", "in brackets");` },
      [B('قبلها لا رقم: `(?<!\\d)`، وبعدها لا رقم: `(?!\\d)`.', 'No digit before it: `(?<!\\d)`, and none after it: `(?!\\d)`.'), B('و`g` كي يبدّل كل الأرقام.', 'And a `g`, so that it replaces all of them.')],
      `function hide(text) {
  return text.replace(/(?<!\\d)\\d{6}(\\d{4})(?!\\d)/g, "******$1");
}`),
    D(B('اكتب `summary(log)`: كل سطر شكله `HH:MM LEVEL text`. أعد `{ errors, strange }`: عدد أسطر `ERROR`، وعدد الأسطر التي لم تُفهم. الأسطر الفارغة لا تُحسب، والسطر الذي يبدأ بمسافة تكملة لما قبله فلا يُحسب.', 'Write `summary(log)`: each line looks like `HH:MM LEVEL text`. Return `{ errors, strange }`: how many lines are `ERROR`, and how many were not understood. Empty lines do not count, and a line that begins with a space goes on from the one before, so it does not count either.'),
      `function summary(log) {
  return { errors: log.match(/ERROR/g).length, strange: 0 };
}`,
      { test: `expect(summary("09:14 ERROR pay: timeout\\n    at connect\\n09:15 INFO no ERROR today\\n\\n09:16 ERROR web: closed"), { errors: 2, strange: 0 }, "the word in a text is no level");
expect(summary("09:14 INFO ok\\n9:15 ERROR cut\\n{\\"level\\":\\"error\\"}"), { errors: 0, strange: 2 }, "two lines of another form");
expect(summary(""), { errors: 0, strange: 0 }, "an empty log");` },
      [B('قسّم إلى أسطر، ثم اسأل كل سطر: `/^\\d{2}:\\d{2} (?<level>[A-Z]+) /`.', 'Split it into lines, and then ask each: `/^\\d{2}:\\d{2} (?<level>[A-Z]+) /`.'), B('ما لا يطابق، ولا يبدأ بمسافة، وليس فارغاً: غريب.', 'What does not fit, does not begin with a space and is not empty is strange.')],
      `function summary(log) {
  let errors = 0, strange = 0;
  for (const line of log.split("\\n")) {
    const found = line.match(/^\\d{2}:\\d{2} (?<level>[A-Z]+) /);
    if (found?.groups.level === "ERROR") errors += 1;
    else if (!found && line !== "" && !/^\\s/.test(line)) strange += 1;
  }
  return { errors, strange };
}`)
  ],
  code: [
    C(B('قارئ سجل نصي، من خطوتين، يقول ما لم يفهمه', 'A reader for a log in text, in two steps, that says what it did not understand'), `// readlog.mjs: node readlog.mjs < app.log      the errors by their source, and how much of the log was understood
import { createInterface } from "node:readline";

const LINE = /^(?<at>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) (?<level>[A-Z]+) +\\[(?<from>\\w+)\\] (?<rest>.*)$/;     // step one: the form of the line
const DETAILS = { order: /\\border=(MK-\\d{4})\\b/, ms: /\\b(\\d+) ms\\b/, status: /\\b([1-5]\\d\\d)$/ };                      // step two: each may be missing
const details = rest => Object.fromEntries(Object.entries(DETAILS).flatMap(([name, re]) => { const found = rest.match(re); return found ? [[name, found[1]]] : []; }));

const count = { lines: 0, read: 0, more: 0 }, strange = [], errors = new Map();
for await (const line of createInterface({ input: process.stdin })) {
  if (line.trim() === "") continue;
  count.lines += 1;
  const found = line.match(LINE);
  if (!found) { if (/^\\s/.test(line) && count.read > 0) count.more += 1; else strange.push(\`line \${count.lines}: \${line.slice(0, 80)}\`); continue; }
  count.read += 1;
  const { level, from, rest, at } = found.groups;
  if (level === "ERROR") errors.set(from, [...(errors.get(from) ?? []), { at, ...details(rest) }]);
}
for (const [from, list] of errors) console.log(\`\${from}: \${list.length} errors, the last\`, list.at(-1));
console.log(\`\${count.lines} lines: \${count.read} read, \${count.more} belong to the one before, \${strange.length} not understood\`);
for (const line of strange.slice(0, 5)) console.log(\`  \${line}\`);
process.exitCode = strange.length > count.lines * 0.01 ? 1 : 0;           // more than one in a hundred: the form has changed`, { node: 1, stdin: "2027-01-02 09:14:07 ERROR [pay] timeout after 5003 ms order=MK-1042\n    at connect (net.js:12)\n2027-01-02 09:14:09 INFO  [web] GET /menu 200\n2027-01-02T09:14:11Z warn web: slow\n2027-01-02 09:15:30 ERROR [web] GET /pay 502\n", err: 1 })
  ],
  words: [
    W('capture group', 'قوسان يحفظان ما طابق بينهما', 'brackets that keep what fitted between them', 'The first capture group holds the amount.'),
    W('named group', 'مجموعة لها اسم تقرأ به قيمتها', 'a group with a name, by which you read its value', 'Use a named group, so that nothing moves.'),
    W('alternation', 'اختيار: هذا أو ذاك', 'a choice: this or that', 'Put the alternation in brackets.'),
    W('greedy', 'يأخذ أكثر ما يستطيع', 'taking as much as it can', 'A greedy star took the whole line.'),
    W('lookahead', 'شرط على ما بعد القطعة بلا أخذه', 'a condition on what follows, without taking it', 'The lookahead asks for four more digits.'),
    W('word boundary', 'المكان بين حرف وما ليس حرفاً', 'the place between a letter and what is no letter', 'A word boundary does not work with Arabic.')
  ],
  read: [
    R('MDN: Groups and backreferences', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Groups_and_backreferences', 'اقرأ الجدول، ثم المثال الذي فيه أسماء.', 'Read the table, and then the example with names.'),
    R('MDN: Unicode character class escape', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape', 'اقرأ الأمثلة: ‏`\\p{L}` و`\\p{Nd}` و`\\p{Script=…}`.', 'Read the examples: `\\p{L}`, `\\p{Nd}` and `\\p{Script=…}`.')
  ],
  challenge: B('اكتب **قارئ رسائل**: ملف فيه عشرون رسالة من البنك وشركات التوصيل (ألّفها بنفسك، بلا بيانات حقيقية)، وقائمة قواعد، لكل قاعدة اسم ونمط ودالة تصنع السجل. البرنامج يجرّب القواعد بالترتيب، ويقول لكل رسالة أي قاعدة قرأتها. وفي الآخر: كم رسالة لكل قاعدة، و**أي رسالة قرأتها قاعدتان** (هذا خطأ في القواعد)، وأيها لم تُقرأ. ثم أضف نوعاً جديداً بلا أن تلمس البرنامج: سطر في القائمة، وثلاثة أمثلة.',
        'Write a **reader of messages**: a file with twenty messages from a bank and from couriers (make them up, without any real data), and a list of rules. Each rule has a name, a pattern, and a function that makes the record. The program tries the rules in order, and says for each message which rule read it. At the end it says how many messages each rule read, **which messages were read by two rules** (that is a mistake in the rules), and which were not read. Then add a new kind without touching the program: one line in the list, and three examples.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst found = "MK-1042 late".match(/MK-(?<n>\\d+)/);\nconsole.log(found.groups.n);\n```', 'What is printed?\n\n```js\nconst found = "MK-1042 late".match(/MK-(?<n>\\d+)/);\nconsole.log(found.groups.n);\n```'), ['1042'], B('المجموعة تحفظ ما بين القوسين فقط، وهو نص لا عدد.', 'The group keeps only what is between its brackets. And it is a text, and no number.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("<a><b>".match(/<.+>/)[0]);\n```', 'What is printed?\n\n```js\nconsole.log("<a><b>".match(/<.+>/)[0]);\n```'), ['<a><b>'], B('الطمّاعة وصلت إلى آخر `>` في النص. اكتب `<[^>]+>`.', 'The greedy one went on to the last `>` of the text. Write `<[^>]+>`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("7 SAR, 8 USD".match(/\\d(?= USD)/)[0]);\n```', 'What is printed?\n\n```js\nconsole.log("7 SAR, 8 USD".match(/\\d(?= USD)/)[0]);\n```'), ['8'], B('‏`(?= USD)` شرط على ما بعد الرقم، ولا يدخل في الناتج.', 'The `(?= USD)` is a condition on what follows, and is not in the result.'), {}),
    Q(B('أي نص يقبله `/^yes|no$/` وكان يجب أن يرفضه؟', 'Which text does `/^yes|no$/` take, though it should refuse it?'), [
      '`yesterday`',
      '`nobody`',
      '`maybe`',
      '`Yes`'
    ], B('النمط يعني: يبدأ بـyes، أو ينتهي بـno. والقوسان حول الخيارين يصلحانه.', 'It means: begins with yes, or ends with no. Brackets around the two choices repair it.')),
    Q(B('قطعة اختيارية `(?<note>…)?` لم تأتِ في النص. ما قيمة `groups.note`؟', 'An optional piece `(?<note>…)?` did not come in the text. What is `groups.note`?'), [
      '`undefined`',
      '`""`',
      '`null`',
      '`false`'
    ], B('اكتب `groups.note ?? ""` إن كنت تريد نصاً على كل حال.', 'Write `groups.note ?? ""` if you want a text in any case.')),
    Q(B('‏`/\\bشاي\\b/.test("كوب شاي")` تعطي `false`. لماذا؟', 'A pattern with an Arabic word between two `\\b` gives `false`, though the word is there. Why?'), [
      B('‏`\\b` تعرف الحروف اللاتينية فقط', '`\\b` knows only Latin letters'),
      B('العربية تُقرأ من اليمين', 'Arabic is read from the right'),
      B('ينقصها الحرف `g`', 'the letter `g` is missing'),
      B('الكلمة أقصر من أربعة حروف', 'the word has fewer than four letters')
    ], B('استعمل `(?<!\\p{L})` و`(?!\\p{L})` مع `u`، فهي تعرف كل اللغات.', 'Use `(?<!\\p{L})` and `(?!\\p{L})` with a `u`, for they know all languages.')),
    Q(B('تريد ما بين `[` و`]` في سطر فيه عدة أقواس. ما الأفضل؟', 'You want what is between `[` and `]` in a line with several brackets. What is best?'), [
      '`/\\[([^\\]]*)\\]/g`',
      '`/\\[(.*)\\]/g`',
      '`/\\[([^\\[]*)\\[/g`',
      '`/[(.*)]/g`'
    ], B('يقول ما لا يجوز عبوره. والأخير مجموعة حروف، لا أقواس.', 'It says what must not be crossed. And the last one is a set of letters, and no brackets at all.')),
    Q(B('سطر من السجل لا يطابق نمطك. ما الصواب؟', 'A line of the log does not fit your pattern. What is right?'), [
      B('تجمعه، وتطبع كم سطراً كهذا', 'collect it, and print how many there are'),
      B('تتخطاه، فهو سطر واحد من ألوف', 'skip it, for it is one line of thousands'),
      B('توقف البرنامج عنده فوراً', 'stop the program right there'),
      B('تكتب نمطاً يقبل كل شيء', 'write a pattern that takes everything')
    ], B('سطر غريب واحد لا شيء. وألف سطر غريب خبر: تغيّر البرنامج الآخر.', 'One strange line is nothing. A thousand of them are news: the other program has changed.')),
    O(B('رتّب قراءة سجل نصي.', 'Put in order how a log in text is read.'), [
      B('تقسيمه إلى أسطر', 'cut it into lines'),
      B('نمط لشكل السطر', 'a pattern for the form of a line'),
      B('ضم التكملة إلى سابقها', 'join what goes on to the line before'),
      B('أنماط صغيرة لما في الباقي', 'small patterns for what is in the rest'),
      B('عد ما لم يُفهم', 'count what was not understood')
    ], B('كل خطوة صغيرة تفشل وحدها، فتعرف أين تنظر.', 'Each small step fails by itself, so you know where to look.'))
  ]
};
