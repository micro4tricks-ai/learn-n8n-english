// JavaScript week 20, day 1 — search patterns: reading and writing one, how many times, the letters behind the slash, replacing and splitting, and when to leave them alone.
// Checked 2027-01-02 in Node 24 (RegExp.escape is there, and in all new browsers since 2025).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نمط بدل عشرة شروط', 'A pattern, and not ten conditions'),
  goal: B('تقرأ نمط بحث وتكتبه: شكل الحرف، وكم مرة، وأين، ثم تبدّل به وتقطع. وتعرف متى لا تحتاج إليه.',
        'You read a search pattern and write one: which letter, how many times, and where. Then you replace and cut with it. And you know when you do not need one.'),
  learn: [
    L(B('ثمانية شروط في سطر', 'Eight conditions in one line'),
      B('رقم الطلب في موكا شكله `MK-1042`. كيف تتأكد أن ما كتبه الزبون رقم طلب؟ طوله 7، ويبدأ بـ`MK-`، وكل ما بعدها أرقام… ثمانية شروط. أو سطر واحد:\n\n```js\n/^MK-\\d{4}$/.test(text)\n```\n\nهذا **نمط بحث** (regex): وصف لشكل النص، بين شرطتين مائلتين. اقرأه قطعة قطعة:\n\n| القطعة | المعنى |\n|---|---|\n| `MK-` | هذه الحروف نفسها |\n| `\\d` | رقم واحد من 0 إلى 9 |\n| `[ABC]` | حرف واحد من هذه |\n| `[0-9a-f]` | حرف واحد من هذين المدَيين |\n| `[^,]` | أي حرف ما عدا الفاصلة |\n| `.` | أي حرف ما عدا السطر الجديد |\n| `\\s` | مسافة من أي نوع |\n| `{4}` | ما قبلها، أربع مرات |\n| `^` و`$` | أول النص، وآخره |\n\n**وللنقطة نفسها** اكتب `\\.`. والشرطة المعكوسة تعيد للعلامة معناها العادي. كذلك `\\(` و`\\+` و`\\?` و`\\$` و`\\/`.\n\n**و`^` و`$` هما الفرق بين سؤالين.** بدونهما السؤال: «هل **فيه** رقم طلب؟». ومعهما: «هل **هو** رقم طلب؟». للفحص اكتب الاثنين دائماً. وللبحث داخل رسالة اتركهما.',
        'An order number at Mokha looks like `MK-1042`. How do you make sure that what a customer typed is one? It has 7 letters, begins with `MK-`, all that follows are digits… eight conditions. Or one line:\n\n```js\n/^MK-\\d{4}$/.test(text)\n```\n\nThis is a **search pattern** (a regex): a description of the form of a text, between two slashes. Read it piece by piece:\n\n| The piece | What it means |\n|---|---|\n| `MK-` | just these letters |\n| `\\d` | one digit from 0 to 9 |\n| `[ABC]` | one letter out of these |\n| `[0-9a-f]` | one letter out of these two ranges |\n| `[^,]` | any letter but a comma |\n| `.` | any letter but a line break |\n| `\\s` | a space of any kind |\n| `{4}` | what stands before it, four times |\n| `^` and `$` | the start of the text, and its end |\n\n**For a real dot** write `\\.`. The backslash gives a sign its ordinary meaning back. The same goes for `\\(`, `\\+`, `\\?`, `\\$` and `\\/`.\n\n**And `^` and `$` are the difference between two questions.** Without them the question is “is there an order number **in it**?”. With them it is “**is it** an order number?”. To check something, always write both. To search inside a message, leave them out.'),
      `function isOrderByHand(text) {
  if (text.length !== 7) return false;
  if (!text.startsWith("MK-")) return false;
  for (const c of text.slice(3)) if (c < "0" || c > "9") return false;
  return true;
}
const ORDER = /^MK-\\d{4}$/;

const samples = ["MK-1042", "MK-104", "mk-1042", "MK-10a2", "MK-10421", " MK-1042"];
for (const text of samples) console.log(JSON.stringify(text).padEnd(11), isOrderByHand(text), ORDER.test(text));

console.log("without ^ and $:", /MK-\\d{4}/.test("MK-10421 is late"), "| with them:", ORDER.test("MK-10421 is late"));
console.log("a dot that means anything:", /^4.50$/.test("4x50"), "| a real dot:", /^4\\.50$/.test("4x50"));`,
      B('فحص بلا `$` قبل `MK-10421` على أنه `MK-1042`. والشكوى سُجّلت على طلب زبون آخر.', 'A check without the `$` took `MK-10421` for `MK-1042`. And the complaint was filed under the order of another customer.'), { run: 'js' }),
    L(B('كم مرة؟', 'How many times?'),
      B('يكتب الناس «3 أكياس» و«3أكياس» و«12  كيس». العدد يختلف، فنقول **كم مرة** بعد القطعة:\n\n| تكتب | المعنى |\n|---|---|\n| `\\d+` | مرة **أو أكثر** |\n| `\\d*` | أي عدد، **ولو صفراً** |\n| `\\d?` | مرة أو لا شيء |\n| `\\d{2}` | مرتان بالضبط |\n| `\\d{2,4}` | من مرتين إلى أربع |\n| `\\d{2,}` | مرتان فأكثر |\n\nوهي تخص القطعة التي قبلها **وحدها**: ‏`ab+` هي `a` ثم `b` كثيرة. ولتكرار أكثر من حرف ضعها بين `(?:` و`)`: ‏`(?:ab)+`.\n\n**مثال نقرؤه معاً:** سعر مثل `1,840.50`:\n\n```text\n^\\d{1,3}(?:,\\d{3})*(?:\\.\\d{2})?$\n\n\\d{1,3}        one to three digits\n(?:,\\d{3})*    a comma and three digits, any number of times\n(?:\\.\\d{2})?   perhaps a dot and two digits\n```\n\n**وفخ النجمة:** ‏`\\d*` تنجح مع **لا شيء**. فالنمط `/\\d*/` يقول `true` لكل نص في العالم. إن كان الشيء واجباً فاكتب `+`.\n\n**والرقم هنا شكل لا قيمة.** النمط يعرف أن `99` رقمان، ولا يعرف أنها أكثر من 50. افحص الشكل بالنمط، ثم حوّل، ثم قارن. من يكتب نمطاً لـ«من 1 إلى 50» يكتب سطراً لا يقرؤه أحد بعده.',
        'People write “3 bags”, “3bags” and “12  bag”. The numbers differ, so after a piece we say **how many times**:\n\n| You write | What it means |\n|---|---|\n| `\\d+` | once **or more** |\n| `\\d*` | any number of times, **even zero** |\n| `\\d?` | once or not at all |\n| `\\d{2}` | exactly twice |\n| `\\d{2,4}` | two to four times |\n| `\\d{2,}` | twice or more |\n\nIt belongs to the piece before it **alone**: `ab+` is an `a` and then many `b`. To repeat more than one letter, put them between `(?:` and `)`: `(?:ab)+`.\n\n**An example that we read together:** a price such as `1,840.50`:\n\n```text\n^\\d{1,3}(?:,\\d{3})*(?:\\.\\d{2})?$\n\n\\d{1,3}        one to three digits\n(?:,\\d{3})*    a comma and three digits, any number of times\n(?:\\.\\d{2})?   perhaps a dot and two digits\n```\n\n**The trap of the star:** `\\d*` is happy with **nothing**. So the pattern `/\\d*/` says `true` to every text in the world. If a thing has to be there, write `+`.\n\n**And a number here is a form, and not a value.** The pattern knows that `99` is two digits, and does not know that it is more than 50. Check the form with the pattern, then convert, then compare. Whoever writes a pattern for “1 to 50” writes a line that nobody can read afterwards.'),
      `const BAGS = /^\\d+\\s*bags?$/;
for (const text of ["3 bags", "3bags", "12   bag", "1 bag", "bags", "3.5 bags", "3 bagss"]) console.log(JSON.stringify(text).padEnd(12), BAGS.test(text));

const PRICE = /^\\d{1,3}(?:,\\d{3})*(?:\\.\\d{2})?$/;
for (const text of ["92", "92.00", "1,840.50", "1840.50", "1,84.00", "92.5", ""]) console.log(JSON.stringify(text).padEnd(12), PRICE.test(text));

console.log("the star is happy with nothing:", /\\d*/.test("no digits here"), "| the plus is not:", /\\d+/.test("no digits here"));

const readBags = text => {                                               // the form first, and then the value
  if (!/^\\d{1,3}$/.test(text)) return "that is no number of bags";
  const bags = Number(text);
  return bags >= 1 && bags <= 50 ? bags : \`\${bags} is not between 1 and 50\`;
};
console.log(readBags("12"), "|", readBags("99"), "|", readBags("x"));`,
      B('كُتب الفحص `/^\\d*$/` للهاتف. تركه سبعون زبوناً فارغاً، والصفحة قالت لكل منهم «شكراً».', 'The check for the phone was written as `/^\\d*$/`. Seventy customers left it empty, and the page said “thank you” to each of them.'), { run: 'js' }),
    L(B('الحروف بعد الشرطة', 'The letters behind the slash'),
      B('بعد الشرطة الأخيرة حروف تغيّر طريقة البحث كله:\n\n| الحرف | ما يفعله |\n|---|---|\n| `i` | الكبير والصغير سواء: ‏`mk-1042` مقبول |\n| `g` | كل ما يطابق، لا الأول فقط |\n| `m` | ‏`^` و`$` لكل **سطر**، لا للنص كله |\n| `u` | الحرف حرف كامل، و`\\p{…}` تعمل. اكتبه دائماً مع العربية |\n\n**وثلاث طرق للسؤال:**\n\n```js\n/\\d+/.test(text)          // true or false\ntext.match(/\\d+/)         // the first, with its place: result[0], result.index. Or null\ntext.match(/\\d+/g)        // a list of all of them. Or null, and not []\n```\n\n**‏`null` وليس قائمة فارغة.** لذلك نكتب `text.match(/\\d+/g) ?? []`. بدونها أول رسالة بلا أرقام تسقط البرنامج.\n\n**وفخ يضيّع يوماً كاملاً:** نمط فيه `g`، محفوظ في ثابت، مع `test`. النمط **يتذكر أين وقف**، فالسؤال الثاني يبدأ من هناك:\n\n```text\nconst DIGIT = /\\d/g;\nDIGIT.test("a1")   true\nDIGIT.test("a1")   false      <- the same question!\nDIGIT.test("a1")   true\n```\n\nصف ينجح وصف يفشل، بالتناوب، والبيانات سليمة. **القاعدة:** ‏`g` مع `match` و`matchAll` و`replace`. ومع `test` لا `g` أبداً.',
        'Behind the last slash there are letters that change the whole search:\n\n| The letter | What it does |\n|---|---|\n| `i` | capital and small letters are alike: `mk-1042` is taken |\n| `g` | all that fits, and not just the first |\n| `m` | `^` and `$` for each **line**, and not for the whole text |\n| `u` | a letter is a whole letter, and `\\p{…}` works. Always write it with Arabic |\n\n**And there are three ways to ask:**\n\n```js\n/\\d+/.test(text)          // true or false\ntext.match(/\\d+/)         // the first, with its place: result[0], result.index. Or null\ntext.match(/\\d+/g)        // a list of all of them. Or null, and not []\n```\n\n**It is a `null`, and not an empty list.** That is why we write `text.match(/\\d+/g) ?? []`. Without it the first message that has no digits brings the program down.\n\n**And there is a trap that costs a whole day:** a pattern with a `g`, kept in a constant, with `test`. The pattern **remembers where it stopped**, so the second question begins there:\n\n```text\nconst DIGIT = /\\d/g;\nDIGIT.test("a1")   true\nDIGIT.test("a1")   false      <- the same question!\nDIGIT.test("a1")   true\n```\n\nOne row is fine and the next is not, in turns, and the data is sound. **The rule:** `g` goes with `match`, `matchAll` and `replace`. With `test` there is never a `g`.'),
      `const message = "Hi, mk-1042 is late.\\nMK-1050 came, thanks.\\nAnd Mk-1061?";
console.log("the first:", message.match(/mk-\\d{4}/i)[0], "at", message.match(/mk-\\d{4}/i).index);
console.log("all:", message.match(/mk-\\d{4}/gi));
console.log("only at the start of a line:", message.match(/^mk-\\d{4}/gim));
console.log("none:", "no order here".match(/mk-\\d{4}/gi), "->", ("no order here".match(/mk-\\d{4}/gi) ?? []).length);

const WITH_G = /^MK-\\d{4}$/g, PLAIN = /^MK-\\d{4}$/;
const rows = ["MK-1001", "MK-1002", "MK-1003", "MK-1004"];
console.log("with g:   ", rows.map(row => WITH_G.test(row)));
console.log("without g:", rows.map(row => PLAIN.test(row)));

console.log("a cup is one letter with u:", /^.$/.test("\\u{1F375}"), /^.$/u.test("\\u{1F375}"));`,
      B('رُفض نصف أرقام الطلبات في ملف سليم. والنصف المرفوض نجح حين أعادوا تجربته وحده.', 'Half of the order numbers in a sound file were rejected. And each rejected one was fine when they tried it again by itself.'), { run: 'js' }),
    L(B('بدّل، واقطع', 'Replace, and cut'),
      B('**‏`replace` تأخذ نمطاً.** ومع `g` تبدّل الكل:\n\n```js\ntext.replace(/\\s+/g, " ").trim()          // many spaces become one\ntext.replace(/[^\\d+]/g, "")               // only digits and + stay\ntext.replace(/\\d+/g, n => Number(n) * 2)  // a function: it is asked for each one\n```\n\nالدالة تأخذ ما طابق، وتعيد البديل. بها تحسب، أو تبحث في جدول، أو تترك ما لا تعرفه كما هو.\n\n**وعلامة `$` في البديل لها معنى:** ‏`$1` هي المجموعة الأولى، و`$&` هي كل ما طابق. جميل حين تقصده. لكن إن كان البديل **نصاً من غيرك**، مثل «خصم $&»، فسيتغيّر أمامك. الحل: دالة، ‏`() => text`. فما تعيده الدالة يُكتب كما هو.\n\n**و`split` تقطع بنمط:** ‏`"a; b,c".split(/\\s*[;,]\\s*/)` تعطي ثلاثة أسماء بلا مسافات حولها.\n\n**ما المسافة؟** ‏`\\s` تعرف المسافة العادية والجدولة والسطر الجديد والمسافة التي لا تنكسر (`\\u00A0`، وتأتي من Word وصفحات الويب). ولا تعرف الحروف **غير المرئية**: علامة اتجاه الكتابة `\\u200F` التي يضعها واتساب قبل الأرقام، والفاصل الصفري `\\u200B`. احذفهما باسميهما:\n\n```js\ntext.replace(/[\\u200B-\\u200F\\u2066-\\u2069\\uFEFF]/g, "")\n```\n\nلهذا «الرقمان متساويان على الشاشة، و`===` تقول لا». اطبع `text.length`، وستعرف.',
        '**`replace` takes a pattern.** And with a `g` it replaces all of them:\n\n```js\ntext.replace(/\\s+/g, " ").trim()          // many spaces become one\ntext.replace(/[^\\d+]/g, "")               // only digits and + stay\ntext.replace(/\\d+/g, n => Number(n) * 2)  // a function: it is asked for each one\n```\n\nThe function gets what fitted, and returns what goes in its place. With it you calculate, look something up in a table, or leave what you do not know as it is.\n\n**And the sign `$` has a meaning in the new text:** `$1` is the first group, and `$&` is all that fitted. That is nice if you want it. But if the new text **comes from others**, such as “save $& now”, it changes before your eyes. The cure is a function, `() => text`. What a function returns is written as it is.\n\n**And `split` cuts with a pattern:** `"a; b,c".split(/\\s*[;,]\\s*/)` gives three names without spaces around them.\n\n**What is a space?** `\\s` knows the ordinary space, the tab, the line break, and the space that does not break (`\\u00A0`, which comes from Word and from web pages). It does not know the **invisible** letters: the mark for the direction of writing, `\\u200F`, which WhatsApp puts before numbers, and the space of no width, `\\u200B`. Take them away by name:\n\n```js\ntext.replace(/[\\u200B-\\u200F\\u2066-\\u2069\\uFEFF]/g, "")\n```\n\nThat is why “the two numbers are the same on the screen, and `===` says no”. Print `text.length`, and you will know.'),
      `const raw = "  House   blend ;Decaf,  Yirgacheffe  ";
console.log(raw.trim().split(/\\s*[;,]\\s*/).map(name => name.replace(/\\s+/g, " ")));

const PRICES = { decaf: 100, mug: 45 };
console.log("2 decaf and 1 mug and 1 cake".replace(/(\\d+) (\\w+)/g, (all, n, name) => name in PRICES ? \`\${all} (\${n * PRICES[name]} SAR)\` : all));

const note = "save $& today";                                            // a text that somebody else wrote
console.log("as a text:    ", "Offer: NOTE!".replace("NOTE", note));
console.log("as a function:", "Offer: NOTE!".replace("NOTE", () => note));

const pasted = "\\u200F050\\u00A0000\\u00A00000", typed = "0500000000";
const noGhosts = text => text.replace(/[\\u200B-\\u200F\\u2066-\\u2069\\uFEFF]/g, "").replace(/\\s/g, "");
console.log(pasted.length, pasted.replace(/\\s/g, "") === typed, "|", noGhosts(pasted).length, noGhosts(pasted) === typed);`,
      B('رقم منسوخ من واتساب لم يُوجد في قائمة العملاء. كان أوله حرفاً لا يُرى.', 'A number that was copied from WhatsApp was not found in the list of customers. It began with a letter that nobody can see.'), { run: 'js' }),
    L(B('متى لا تكتب نمطاً؟', 'When do you not write a pattern?'),
      B('النمط أداة للنص القصير الذي تعرف شكله. وليس لكل شيء:\n\n| المهمة | الأفضل |\n|---|---|\n| هل ينتهي بـ`.csv`؟ | ‏`text.endsWith(".csv")` |\n| هل فيه كلمة؟ | ‏`text.includes("late")` |\n| ‏CSV، ‏HTML، ‏JSON | قارئ له. فيها أشياء داخل أشياء |\n| تاريخ **صحيح** | الشكل بالنمط، ثم `Date` ذهاباً وإياباً |\n| هل البريد يعمل؟ | شكل بسيط، ثم **رسالة إليه** |\n\n**البريد:** لا يوجد نمط يعرف أن العنوان موجود. ونمط من مئتي حرف نُسخ من الإنترنت يرفض عناوين سليمة. يكفي: شيء، ثم `@`، ثم شيء فيه نقطة، بلا مسافات: ‏`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/`.\n\n**نص من المستخدم داخل النمط؟** صفحة البحث تأخذ ما كُتب وتصنع منه نمطاً. ثم يكتب أحدهم `C++` أو `(new`:\n\n```js\nnew RegExp(typed, "i")                  // "(new" throws, and "." finds everything\nnew RegExp(RegExp.escape(typed), "i")   // each sign is just a sign\n```\n\n**‏`RegExp.escape`** في Node 24 والمتصفحات الجديدة.\n\n**وثلاث عادات لنمط يعيش:**\n\n1. **اسم له:** ‏`const ORDER = …`. والقارئ لا يفك الرموز.\n2. **جدول أمثلة بجانبه:** خمسة يجب أن تُقبل، وخمسة يجب أن تُرفض. هو الشرح وهو الاختبار.\n3. **قصير.** إن تجاوز نصف السطر فاقسمه إلى خطوتين. نمطان بسيطان خير من واحد ذكي.',
        'A pattern is a tool for a short text whose form you know. It is not for everything:\n\n| The task | Better |\n|---|---|\n| does it end with `.csv`? | `text.endsWith(".csv")` |\n| is a word in it? | `text.includes("late")` |\n| CSV, HTML, JSON | a reader for it. There are things inside of things |\n| a **real** date | the form with a pattern, and then `Date`, there and back |\n| does the email address work? | a simple form, and then **a message to it** |\n\n**Email:** no pattern knows whether an address exists. And a pattern of two hundred letters that was copied from the internet refuses good addresses. This is enough: something, then `@`, then something with a dot in it, and no spaces: `/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/`.\n\n**A text of the user inside a pattern?** A search page takes what was typed and makes a pattern of it. And then somebody types `C++` or `(new`:\n\n```js\nnew RegExp(typed, "i")                  // "(new" throws, and "." finds everything\nnew RegExp(RegExp.escape(typed), "i")   // each sign is just a sign\n```\n\n**`RegExp.escape`** is there in Node 24 and in the new browsers.\n\n**And three habits for a pattern that lives long:**\n\n1. **A name:** `const ORDER = …`. Then the reader need not work out the signs.\n2. **A table of examples next to it:** five that have to be taken, and five that have to be refused. It is the explanation, and the test.\n3. **Short.** If it is longer than half a line, cut it into two steps. Two simple patterns are better than a clever one.'),
      `const items = ["House blend", "Decaf (new)", "Cold brew 1.5 l", "Cold brew 125 l"];
function find(typed, safe) {
  try { const re = new RegExp(safe ? RegExp.escape(typed) : typed, "i"); return items.filter(name => re.test(name)); }
  catch (error) { return \`\${error.name}: the search page is broken\`; }
}
for (const typed of ["(new", "1.5", "decaf"]) console.log(typed.padEnd(6), "as it is:", find(typed, false), "| escaped:", find(typed, true));

const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;                              // it looks like an address. Only a message proves it
const yes = ["sara@example.com", "s.a+coffee@mail.example.co", "x_1@example.sa"], no = ["sara", "sara@home", "@example.com", "sa ra@example.com", "a@b@example.com"];
function table(name, pattern, yes, no) {
  const wrong = [...yes.filter(text => !pattern.test(text)), ...no.filter(text => pattern.test(text))];
  console.log(\`\${name}: \${yes.length + no.length} examples, \${wrong.length === 0 ? "all right" : \`wrong: \${wrong.join(", ")}\`}\`);
}
table("EMAIL", EMAIL, yes, no);
table("a strict one from the internet", /^\\w+@\\w+\\.com$/, yes, no);`,
      B('كتب زبون `(` في خانة البحث، فصارت الصفحة بيضاء. ولم يكتشف أحد ذلك شهرين، لأنهم كانوا يبحثون عن «قهوة».', 'A customer typed `(` into the search box, and the page went white. Nobody noticed for two months, because they always searched for “coffee”.'), { run: 'js' })
  ],
  practice: [
    P('اكتب نمطاً لرقم لوحة أو رقم فاتورة أو رمز منتج من عملك.', 'Write a pattern for a number plate, an invoice number or a product code from your work.', 'اكتب عشرة أمثلة قبل النمط: خمسة سليمة وخمسة لا. ثم جرّب. أيها فاجأك؟', 'Write ten examples before the pattern: five good ones and five bad ones. Then try. Which one surprised you?'),
    P('خذ نمط السعر من الدرس الثاني، واحذف `^` ثم `$`، وجرّب الأمثلة السبعة بعد كل حذف.', 'Take the pattern for the price from lesson two, take away the `^` and then the `$`, and try the seven examples after each.', 'أي الأمثلة تغيّر جوابه؟ ابدأ بـ`1840.50`، وابحث عن الجزء الذي قبله.', 'For which examples does the answer change? Begin with `1840.50`, and find the part that it took.'),
    P('افتح أداة البحث في محرر الكود، وشغّل زر `.*`، وابحث عن `console\\.log\\(.*\\)`.', 'Open the search of your code editor, switch on the `.*` button, and look for `console\\.log\\(.*\\)`.', 'هذا أكثر مكان ستستعمل فيه الأنماط كل يوم. جرّب الآن الاستبدال بـ`$&`.', 'This is the place where you will use patterns most, each day. Now try a replacement with `$&`.'),
    P('انسخ رقم هاتف من رسالة واتساب، والصقه بين علامتي اقتباس في Node، واطبع طوله.', 'Copy a phone number out of a WhatsApp message, paste it between quotation marks in Node, and print its length.', 'إن كان أطول مما تعد بعينك، فاطبع `[...text].map(c => c.codePointAt(0).toString(16))`.', 'If it is longer than what you count with your eyes, print `[...text].map(c => c.codePointAt(0).toString(16))`.'),
    P('اكتب الفحص نفسه مرتين: مرة بـ`/…/g` ومرة بدونها، وجرّبه على عشرة صفوف متشابهة.', 'Write the same check twice: once with `/…/g` and once without, and try it on ten rows that are alike.', 'اطبع `pattern.lastIndex` بعد كل مرة. هذا هو ما يتذكره.', 'Print `pattern.lastIndex` after each time. That is what it remembers.'),
    P('افتح [regex101](https://regex101.com/)، واختر JavaScript، والصق نمط السعر.', 'Open [regex101](https://regex101.com/), choose JavaScript, and paste the pattern for the price.', 'اقرأ الشرح على اليمين قطعة قطعة. لا تلصق فيه بيانات زبائن حقيقيين.', 'Read the explanation at the side, piece by piece. Do not paste the data of real customers into it.')
  ],
  drills: [
    D(B('اكتب `isCode(text)` لرمز منتج: ثلاثة حروف كبيرة، ثم شرطة، ثم من رقمين إلى أربعة، ولا شيء غير ذلك. مثل `COF-25`.', 'Write `isCode(text)` for a product code: three capital letters, a hyphen, and two to four digits, and nothing else. For example `COF-25`.'),
      `function isCode(text) {
  return /[A-Z]-\\d/.test(text);
}`,
      { test: `for (const text of ["COF-25", "MUG-100", "TEA-1234"]) assert(isCode(text), \`\${text} is a code\`);
for (const text of ["COF-2", "COF-12345", "cof-25", "COFF-25", "CO-25", "COF25", "COF-25 ", "x COF-25", "COF-2a", ""]) assert(!isCode(text), \`\${JSON.stringify(text)} is no code\`);` },
      [B('`[A-Z]{3}` ثلاثة حروف كبيرة.', '`[A-Z]{3}` is three capital letters.'), B('الفحص يحتاج إلى `^` في أوله و`$` في آخره.', 'A check needs a `^` at its front and a `$` at its end.')],
      `function isCode(text) {
  return /^[A-Z]{3}-\\d{2,4}$/.test(text);
}`),
    D(B('أصلح `countLate(rows)`: تعد الصفوف التي فيها `late` بأي حالة للحروف. الآن تفوّت بعضها.', 'Repair `countLate(rows)`: it counts the rows that have `late` in them, in capital or small letters. At the moment it misses some.'),
      `const LATE = /late/g;
function countLate(rows) {
  return rows.filter(row => LATE.test(row)).length;
}`,
      { test: `expect(countLate(["late", "late", "late", "late"]), 4, "four rows that are alike");
expect(countLate(["very LATE", "on time", "Late again"]), 2, "capital letters");
expect(countLate([]), 0, "no rows");
expect(countLate(["late", "late"]), 2, "asked again");` },
      [B('مع `test` لا نكتب `g`: النمط يتذكر أين وقف.', 'With `test` we write no `g`: the pattern remembers where it stopped.'), B('الحرف `i` يجعل الكبير والصغير سواء.', 'The letter `i` makes capital and small letters alike.')],
      `const LATE = /late/i;
function countLate(rows) {
  return rows.filter(row => LATE.test(row)).length;
}`),
    D(B('اكتب `numbers(text)`: كل الأعداد في النص، كأعداد، ومنها الكسور مثل `4.5`. وإن لم يوجد شيء فقائمة فارغة.', 'Write `numbers(text)`: all numbers in the text, as numbers, and decimals such as `4.5` too. If there are none, an empty list.'),
      `function numbers(text) {
  return text.match(/\\d/g);
}`,
      { test: `expect(numbers("3 bags for 92.50 and 12 cups"), [3, 92.5, 12], "three numbers");
expect(numbers("no numbers"), [], "none");
expect(numbers("Bring 4. Thanks."), [4], "a full stop is no decimal");
expect(numbers("2026"), [2026], "a whole number, and not four digits");` },
      [B('الكسر قطعة اختيارية: `(?:\\.\\d+)?`.', 'The decimals are a piece that may be missing: `(?:\\.\\d+)?`.'), B('`match` تعيد `null` إن لم تجد: أضف `?? []`.', '`match` returns `null` if it finds nothing: add `?? []`.')],
      `function numbers(text) {
  return (text.match(/\\d+(?:\\.\\d+)?/g) ?? []).map(Number);
}`),
    D(B('اكتب `fill(template, values)`: تبدّل كل `{name}` بقيمته. ما لا قيمة له يبقى كما هو. والقيمة قد تكون فيها `$&`.', 'Write `fill(template, values)`: it replaces each `{name}` with its value. What has no value stays as it is. And a value may have `$&` in it.'),
      `function fill(template, values) {
  for (const name in values) template = template.replace(\`{\${name}}\`, values[name]);
  return template;
}`,
      { test: `expect(fill("Hi {name}, {count} bags. Bye {name}!", { name: "Sara", count: 3 }), "Hi Sara, 3 bags. Bye Sara!", "twice the same name");
expect(fill("Hi {name}, {city}", { name: "Omar" }), "Hi Omar, {city}", "a name without a value");
expect(fill("{note}", { note: "save $& now" }), "save $& now", "a dollar sign in the value");
expect(fill("{a}{b}", { a: "{b}", b: "1" }), "{b}1", "a value is not filled again");` },
      [B('مرة واحدة بنمط فيه `g`، ودالة تبحث في `values`.', 'Once, with a pattern that has a `g`, and a function that looks into `values`.'), B('النمط `/\\{(\\w+)\\}/g`، والدالة تأخذ `(all, name)`.', 'The pattern is `/\\{(\\w+)\\}/g`, and the function gets `(all, name)`.')],
      `function fill(template, values) {
  return template.replace(/\\{(\\w+)\\}/g, (all, name) => Object.hasOwn(values, name) ? String(values[name]) : all);
}`),
    D(B('اكتب `search(names, typed)`: الأسماء التي فيها ما كُتب، بأي حالة للحروف. وما كُتب نص عادي، ولو كان `(` أو `.`. والمسافات حوله لا تهم، والفراغ لا يجد شيئاً.', 'Write `search(names, typed)`: the names that have what was typed in them, in capital or small letters. What was typed is an ordinary text, even if it is a `(` or a `.`. Spaces around it do not matter, and nothing finds nothing.'),
      `function search(names, typed) {
  return names.filter(name => new RegExp(typed).test(name));
}`,
      { test: `const names = ["House blend", "Decaf (new)", "Brew 1.5 l", "Brew 125 l"];
expect(search(names, "HOUSE"), ["House blend"], "capital letters");
expect(search(names, "(new"), ["Decaf (new)"], "an open bracket");
expect(search(names, "1.5"), ["Brew 1.5 l"], "a dot is a dot");
expect(search(names, "  brew "), ["Brew 1.5 l", "Brew 125 l"], "spaces around it");
expect(search(names, "  "), [], "nothing was typed");` },
      [B('هنا لا تحتاج إلى نمط: `toLowerCase()` و`includes`.', 'You need no pattern here: `toLowerCase()` and `includes`.'), B('قص المسافات أولاً، ثم اسأل: هل بقي شيء؟', 'Trim the spaces first, and then ask: is anything left?')],
      `function search(names, typed) {
  const wanted = typed.trim().toLowerCase();
  return wanted === "" ? [] : names.filter(name => name.toLowerCase().includes(wanted));
}`)
  ],
  code: [
    C(B('صندوق أنماط: اسم، ونمط، وجدول أمثلة', 'A box of patterns: a name, a pattern and a table of examples'), `// patterns.mjs: each pattern has a name and its examples. node patterns.mjs runs the examples
export const PATTERNS = {
  order: { re: /^MK-\\d{4}$/, yes: ["MK-1042"], no: ["MK-104", "mk-1042", "MK-10421", " MK-1042"] },
  price: { re: /^\\d{1,3}(?:,\\d{3})*(?:\\.\\d{2})?$/, yes: ["92", "92.00", "1,840.50"], no: ["", "1840.50", "1,84.00", "92.5"] },
  email: { re: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, yes: ["sara@example.com", "s.a+x@mail.example.co"], no: ["sara", "sara@home", "a@b@example.com"] },
  time: { re: /^(?:[01]\\d|2[0-3]):[0-5]\\d$/, yes: ["00:00", "09:30", "23:59"], no: ["24:00", "9:30", "12:60"] },
};
export const is = (name, text) => PATTERNS[name].re.test(text);           // no g in any of them: test() would remember

let wrong = 0;
for (const [name, { re, yes, no }] of Object.entries(PATTERNS)) {
  if (re.global) { wrong += 1; console.log(\`\${name}: has a g\`); }
  for (const text of yes) if (!re.test(text)) { wrong += 1; console.log(\`\${name}: refuses \${JSON.stringify(text)}\`); }
  for (const text of no) if (re.test(text)) { wrong += 1; console.log(\`\${name}: takes \${JSON.stringify(text)}\`); }
}
console.log(wrong === 0 ? "all examples are right" : \`\${wrong} wrong\`);
process.exitCode = wrong === 0 ? 0 : 1;`, { node: 1 })
  ],
  words: [
    W('regex', 'نمط يصف شكل النص', 'a pattern that describes the form of a text', 'The regex finds every order number.'),
    W('character class', 'مجموعة حروف، يُؤخذ منها واحد', 'a set of letters, of which one is taken', 'The character class has the digits and a dot.'),
    W('quantifier', 'كم مرة تأتي القطعة', 'how many times a piece comes', 'The quantifier is a plus: once or more.'),
    W('search flag', 'حرف بعد الشرطة يغيّر طريقة البحث', 'a letter behind the slash that changes how it searches', 'The search flag i takes capital letters too.'),
    W('escape', 'أن تعيد للعلامة معناها العادي', 'to give a sign its ordinary meaning back', 'Escape the dot with a backslash.'),
    W('zero-width', 'حرف موجود ولا يُرى', 'there, but without any width, so that nobody sees it', 'A zero-width mark stood before the phone number.')
  ],
  read: [
    R('MDN: Regular expressions', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions', 'اقرأ الجداول الأربعة في الأول. ارجع إليها، ولا تحفظها.', 'Read the four tables at the start. Come back to them, and do not learn them by heart.'),
    R('MDN: RegExp.escape()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape', 'اقرأ لماذا تُكتب أول حروف الناتج برموز غريبة. ليس خطأ.', 'Read why the first letters of the result look strange. It is not a mistake.')
  ],
  challenge: B('ابنِ **مختبر أنماط** صغيراً في صفحة واحدة: خانة للنمط، وأزرار للحروف `g` و`i` و`m` و`u`، وخانة للنص، وتحتها النص وكل ما طابق ملوّن، وعددها. نمط ناقص مثل `(` يعطي جملة مفهومة ولا يكسر الصفحة. والنص قد يكون فيه `<b>`، فلا تستعمل `innerHTML`. ثم أضف جدول أمثلة: سطر لكل مثال، وعلامة صح أو خطأ بجانبه.',
        'Build a small **pattern lab** in one page: a box for the pattern, buttons for the letters `g`, `i`, `m` and `u`, and a box for the text. Below it stands the text with everything that fitted in colour, and how many there were. An unfinished pattern such as `(` gives a sentence that people understand, and does not break the page. The text may have a `<b>` in it, so do not use `innerHTML`. Then add a table of examples: one line for each, with a sign for right or wrong next to it.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log(/\\d{3}/.test("12345"));\n```', 'What is printed?\n\n```js\nconsole.log(/\\d{3}/.test("12345"));\n```'), ['true'], B('بلا `^` و`$` يكفي أن توجد ثلاثة أرقام في أي مكان.', 'Without `^` and `$` it is enough that three digits stand somewhere in it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "a1b22c333";\nconsole.log(text.match(/\\d+/g).length);\n```', 'What is printed?\n\n```js\nconst text = "a1b22c333";\nconsole.log(text.match(/\\d+/g).length);\n```'), ['3'], B('‏`+` تأخذ الأرقام المتجاورة معاً: ‏1 و22 و333.', 'The `+` takes digits that stand together as one: 1, 22 and 333.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("1 - 2 - 3".replace(/\\s/g, ""));\n```', 'What is printed?\n\n```js\nconsole.log("1 - 2 - 3".replace(/\\s/g, ""));\n```'), ['1-2-3'], B('‏`g` تحذف كل المسافات. بدونها تُحذف الأولى فقط.', 'The `g` takes all the spaces away. Without it only the first one goes.'), {}),
    Q(B('أي نمط يقبل `4.50` ولا يقبل `4x50`؟', 'Which pattern takes `4.50`, and does not take `4x50`?'), [
      '`/^\\d\\.\\d\\d$/`',
      '`/^\\d.\\d\\d$/`',
      '`/^\\d+\\d\\d$/`',
      '`/^[\\d.x]+$/`'
    ], B('النقطة وحدها تعني أي حرف. والشرطة المعكوسة قبلها تجعلها نقطة.', 'A dot by itself means any letter. The backslash before it makes it a real dot.')),
    Q(B('‏`/^\\d*$/.test("")` تعطي `true`. لماذا؟', '`/^\\d*$/.test("")` gives `true`. Why?'), [
      B('النجمة تقبل صفر مرات', 'a star takes zero times as well'),
      B('النص الفارغ يُعد رقماً', 'an empty text counts as a digit'),
      B('‏`test` تعيد `true` عند الخطأ', '`test` returns `true` after an error'),
      B('لأن `^` و`$` يلغيان بعضهما', 'because `^` and `$` cancel each other')
    ], B('للحقل الواجب اكتب `+`، أو عدداً مثل `{10}`.', 'For a field that has to be there write a `+`, or a number such as `{10}`.')),
    Q(B('نمط ثابت فيه `g` يُستعمل مع `test` على ألف صف سليم. ماذا ترى؟', 'A constant pattern with a `g` is used with `test` on a thousand sound rows. What do you see?'), [
      B('صف ينجح وصف يفشل', 'one row is fine, and the next is not'),
      B('كلها تنجح', 'all of them are fine'),
      B('الأول فقط ينجح', 'only the first one is fine, and no other'),
      B('خطأ عند الصف الثاني', 'an error at the second row')
    ], B('يتذكر أين وقف في `lastIndex`، ويبدأ الصف التالي من هناك.', 'It remembers where it stopped in `lastIndex`, and begins the next row there.')),
    Q(B('‏`text.match(/\\d+/g)` على نص بلا أرقام: ماذا تعيد؟', '`text.match(/\\d+/g)` on a text without digits: what does it return?'), [
      '`null`',
      '`[]`',
      '`false`',
      '`""`'
    ], B('لذلك نضيف `?? []` قبل أن نسأل عن الطول أو ندور عليها.', 'That is why we add `?? []` before we ask for its length or go through it.')),
    Q(B('رقمان متشابهان على الشاشة، و`===` تقول إنهما مختلفان. ماذا تطبع أولاً؟', 'Two numbers look the same on the screen, and `===` says that they differ. What do you print first?'), [
      B('طول كل منهما', 'the length of each of them'),
      B('نوع المتصفح', 'the kind of browser'),
      B('اليوم والساعة', 'the day and the time'),
      B('لون الخط في الصفحة', 'the colour of the letters on the page')
    ], B('طول أكبر مما تراه يعني حرفاً غير مرئي، وغالباً علامة اتجاه.', 'A length that is more than you see means an invisible letter, most often a mark for the direction.')),
    O(B('رتّب كتابة نمط يعيش طويلاً.', 'Put in order how a pattern that lives long is written.'), [
      B('أمثلة سليمة وأمثلة خاطئة', 'good examples and bad ones'),
      B('النمط بـ`^` و`$`', 'the pattern, with `^` and `$`'),
      B('تشغيل كل الأمثلة', 'run all examples'),
      B('إضافة مثال لكل مفاجأة', 'add an example for each surprise'),
      B('اسم واضح في ملف واحد', 'a clear name, in one file')
    ], B('الأمثلة أولاً. من يبدأ بالنمط يكتب أمثلة تنجح معه.', 'The examples come first. Whoever begins with the pattern writes examples that suit it.'))
  ]
};
