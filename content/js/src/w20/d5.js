// JavaScript week 20, day 5 — almost the same: how many letters apart, when a program may decide, finding one person in two lists, messages from a template, and the whole way from a message to an answer.
// Checked 2027-01-02 in Node 24 on a PC with six cores: the times in lesson three were measured there, with 5,000 made-up names.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يشبهه، لكن هل هو؟', 'It looks like it, but is it?'),
  goal: B('تجد الصنف والشخص رغم أخطاء الكتابة، وتعرف متى يقرر البرنامج ومتى يسأل، وترسل رسائل لا فراغ فيها، وتجمع القطع كلها في طريق واحد.',
        'You find the item and the person in spite of typing mistakes, know when the program decides and when it asks, send messages without a gap in them, and put all the pieces together into one way.'),
  learn: [
    L(B('كم حرفاً بينهما؟', 'How many letters apart?'),
      B('كتب الزبون `yirgachefe`. والصنف اسمه `Yirgacheffe`. المفتاح من الدرس الثالث لا يكفي، فهنا خطأ حقيقي في الكتابة. نسأل: **كم تعديلاً** يلزم ليصير الأول مثل الثاني؟ التعديل حرف يُضاف، أو يُحذف، أو يُبدّل.\n\n| كُتب | الصنف | التعديلات |\n|---|---|---|\n| `yirgachefe` | `yirgacheffe` | 1 |\n| `hose blend` | `house blend` | 1 |\n| `decafe` | `decaf` | 1 |\n| `decal` | `decaf` | 1، وهي كلمة أخرى! |\n| `deacf` | `decaf` | 2، فحرفان تبادلا المكان |\n| `tea` | `decaf` | 3 |\n\nهذه **مسافة التعديل** (Levenshtein). تُحسب بجدول: كل خانة تأخذ الأرخص من ثلاثة جيران. والكود عشرة أسطر، تراه في المثال، ولا تحتاج إلى حفظه.\n\n**والرقم وحده لا يكفي.** ثلاثة أخطاء في `yirgacheffe` شيء، وثلاثة في `tea` كلمة أخرى كلها. فنقسم على طول الأطول:\n\n```text\nyirgachefe -> yirgacheffe    1 / 11 = 0.09     very near\ntea        -> decaf          3 / 5  = 0.60     nothing in common\n```\n\n**وما لا تراه المسافة:**\n\n- **ترتيب الكلمات:** ‏`blend house` بعيدة جداً عن `house blend`. رتّب الكلمات أبجدياً في المفتاح قبل القياس.\n- **كلمة ناقصة:** ‏`filter` بعيدة عن `filter paper`. اسأل أيضاً: هل أحدهما **جزء** من الآخر؟\n- **المعنى:** ‏`box` و`gift box`، و«بن» و«قهوة». هذا يحتاج إلى جدول تصحيح، أو إلى نموذج.',
        'A customer typed `yirgachefe`. The item is called `Yirgacheffe`. The key of lesson three is not enough, for here is a real mistake in writing. We ask: **how many edits** does it take to turn the first into the second? An edit is a letter that is added, taken away or changed.\n\n| What was typed | The item | Edits |\n|---|---|---|\n| `yirgachefe` | `yirgacheffe` | 1 |\n| `hose blend` | `house blend` | 1 |\n| `decafe` | `decaf` | 1 |\n| `decal` | `decaf` | 1, and it is another word! |\n| `deacf` | `decaf` | 2, for two letters changed places |\n| `tea` | `decaf` | 3 |\n\nThis is the **edit distance** (Levenshtein). It is worked out with a table: each field takes the cheapest of three neighbours. The code is ten lines. You see it in the example, and need not learn it by heart.\n\n**And the number alone is not enough.** Three mistakes in `yirgacheffe` are one thing, and three in `tea` are a whole other word. So we divide by the length of the longer one:\n\n```text\nyirgachefe -> yirgacheffe    1 / 11 = 0.09     very near\ntea        -> decaf          3 / 5  = 0.60     nothing in common\n```\n\n**And what the distance does not see:**\n\n- **The order of words:** `blend house` is very far from `house blend`. Sort the words by letter in the key before you measure.\n- **A missing word:** `filter` is far from `filter paper`. Also ask: is one of them **a part** of the other?\n- **The meaning:** `box` and `gift box`, or “beans” and “coffee”. That needs a correction table, or a model.'),
      `function distance(a, b) {                                                // how many letters to add, take away or change
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);           // from nothing to each part of b
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
const apart = (a, b) => distance(a, b) / Math.max(a.length, b.length, 1);          // 0: the same. 1: nothing in common

for (const [typed, item] of [["yirgachefe", "yirgacheffe"], ["decal", "decaf"], ["deacf", "decaf"], ["tea", "decaf"], ["blend house", "house blend"], ["filter", "filter paper"]])
  console.log(typed.padEnd(12), item.padEnd(13), distance(typed, item), apart(typed, item).toFixed(2));

const words = text => text.toLowerCase().split(" ").sort().join(" ");
console.log("with the words sorted:", distance(words("blend house"), words("house blend")));`,
      B('بحث عن أقرب اسم أعطى «Decaf» لمن كتب «Decal». كان يريد ملصقاً للسيارة، وأخذ كيس قهوة بلا كافيين.', 'A search for the nearest name gave “Decaf” to somebody who had typed “Decal”. They wanted a sticker for the car, and got a bag of coffee.'), { run: 'js' }),
    L(B('متى يقرر البرنامج وحده؟', 'When may the program decide?'),
      B('«الأقرب» موجود دائماً. من كتب `mocha` له أيضاً أقرب صنف، والمسافة 0.8. فالسؤال ليس «ما الأقرب؟»، بل **«هل هو قريب بما يكفي، ووحده؟»**. شرطان:\n\n1. **قريب:** أقل من حد، مثل 0.15.\n2. **وأقرب بوضوح من الثاني:** إن كان الثاني قريباً منه، فأنت ترمي قطعة نقد.\n\n| كُتب | الأول | الثاني | القرار |\n|---|---|---|---|\n| `yirgachefe` | 0.09 | 0.80 | خذه |\n| `gift bag` | 0.25 | 0.50 | اسأل |\n| `mocha` | 0.80 | 0.82 | لا أعرف |\n\nفالقرار ثلاثة، كالأمس: **خذه**، أو **اسأل مع أفضل ثلاثة**، أو **غير موجود**.\n\n**من أين يأتي الحد 0.15؟** ليس من الهواء ولا من هذا الدرس. من **أمثلة معلّمة**: شغّل كل الحدود من 0.1 إلى 0.5، وعُد الصحيح والخطأ لكل واحد. واختر أوسع حد **بلا خطأ**.\n\n**والكلمات القصيرة:** حرف واحد في `tea` هو ثلث الكلمة. ولكلمة من أربعة حروف أو أقل اطلب التساوي التام.\n\n**وحسب الضرر يتغيّر الحد:**\n\n| القرار | الحد |\n|---|---|\n| ترتيب نتائج البحث | واسع: إنسان يرى ويختار |\n| اسم صنف في طلب، والزبون سيؤكد | متوسط |\n| دمج حسابين، أو دفع مال | **لا مسافة هنا أبداً** |\n\n**وما صححه إنسان يُحفظ** في جدول التصحيح. في المرة القادمة لا يُسأل عنه أحد، ولا تُقاس له مسافة.',
        'There is always a “nearest”. Somebody who typed `mocha` has a nearest item as well, at 0.8. So the question is not “which is the nearest?”, but **“is it near enough, and the only one?”**. There are two conditions:\n\n1. **It is near:** below a limit, such as 0.15.\n2. **And clearly nearer than the second:** if the second is about as near, you are tossing a coin.\n\n| What was typed | The first | The second | The decision |\n|---|---|---|---|\n| `yirgachefe` | 0.09 | 0.80 | take it |\n| `gift bag` | 0.25 | 0.50 | ask |\n| `mocha` | 0.80 | 0.82 | I do not know |\n\nSo there are three decisions, as yesterday: **take it**, **ask with the best three**, or **there is none**.\n\n**Where does the limit of 0.15 come from?** Not out of the air, and not from this lesson. It comes from **labelled examples**: run all limits from 0.1 to 0.5, and count what is right and what is wrong for each. Choose the widest limit **without a wrong one**.\n\n**And short words:** one letter of `tea` is a third of the word. For a word of four letters or fewer ask for exactly the same.\n\n**And the limit depends on the harm:**\n\n| The decision | The limit |\n|---|---|\n| the order of search results | wide: a person sees them and chooses |\n| the name of an item in an order that the customer will confirm | in the middle |\n| merging two accounts, or paying money | **never use a distance here** |\n\n**And what a person put right is kept** in the correction table. Next time nobody is asked about it, and no distance is measured.'),
      `function distance(a, b) { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i += 1) { const next = [i]; for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; }
const ITEMS = ["house blend", "yirgacheffe", "decaf", "drip bag", "filter paper", "gift box"];

function choose(typed, { limit = 0.15, clear = 0.15 } = {}) {
  const word = typed.trim().toLowerCase();
  if (ITEMS.includes(word)) return { take: word };
  const near = ITEMS.map(item => ({ item, far: distance(word, item) / Math.max(word.length, item.length) })).sort((a, b) => a.far - b.far);
  if (word.length > 4 && near[0].far <= limit && near[1].far - near[0].far >= clear) return { take: near[0].item };
  const maybe = near.filter(one => one.far <= 0.5).slice(0, 3).map(one => one.item);
  return maybe.length > 0 ? { ask: maybe } : {};
}
for (const typed of ["Decaf", "yirgachefe", "gift bag", "mocha", "tea"]) console.log(typed.padEnd(11), choose(typed));

const examples = [["yirgachefe", "yirgacheffe"], ["yirgachef", "yirgacheffe"], ["hose blend", "house blend"], ["decal", null], ["gift bag", null], ["drip bags", "drip bag"], ["drop box", null]];
for (const limit of [0.1, 0.15, 0.19, 0.25, 0.4]) {
  const got = examples.map(([typed, want]) => [choose(typed, { limit }).take ?? null, want]);
  console.log(\`limit \${limit}: right \${got.filter(([a, b]) => a === b).length}, missed \${got.filter(([a, b]) => a === null && b).length}, wrong \${got.filter(([a, b]) => a && a !== b).length}\`);
}`,
      B('كان الحد 0.4 لأن «أحداً لم يشتكِ». كان كل ثامن طلب فيه صنف لم يطلبه الزبون، والزبائن أعادوه وسكتوا.', 'The limit was 0.4, because “nobody complained”. One order in eight had an item that the customer had not asked for, and they sent it back and said nothing.'), { run: 'js' }),
    L(B('شخص واحد في قائمتين', 'One person in two lists'),
      B('قائمة من المتجر وأخرى من الفعالية. من في الاثنتين؟ الاسم وحده ضعيف: في الرياض ألف «محمد علي». والبريد والهاتف قويان. فنجمع **أدلة**:\n\n| الدليل | القوة |\n|---|---|\n| الهاتف نفسه (بعد التوحيد) | قوي. وقد يكون هاتف البيت كله |\n| البريد نفسه (بحروف صغيرة) | قوي |\n| مفتاح الاسم نفسه | ضعيف وحده |\n| اسم قريب | أضعف |\n| المدينة | تساعد، ولا تكفي |\n\n**القرار من الاثنين معاً:**\n\n- هاتف نفسه **و**اسم قريب ← الشخص نفسه.\n- هاتف نفسه واسم مختلف تماماً ← **إنسان ينظر**: زوج وزوجة؟ رقم قديم؟\n- اسم نفسه بلا هاتف ← إنسان ينظر.\n- غير ذلك ← شخص جديد.\n\n**والسرعة.** مقارنة كل واحد بكل واحد: خمسة آلاف اسم تعطي 12.5 مليون زوج، وأخذت **66 ثانية**. وخمسون ألفاً تأخذ مئة ضعف: قرابة ساعتين. فلا تقارن إلا **من قد يتشابهون**: ضعهم أولاً في مجموعات (الحرف الأول واسم العائلة مثلاً)، وقارن داخل المجموعة. الأسماء نفسها: نصف مليون زوج، و**2.7 ثانية**.\n\n**والثمن:** من أخطأ في الحرف الأول لا يُقارن بشبيهه. فاجعل المجموعة من شيئين، مرة بالعائلة ومرة بآخر أربعة أرقام من الهاتف.\n\n**ولا تدمج. اربط.** اكتب «هذان ربما واحد، والدليل كذا»، واترك السجلين كما هما. الربط يُفك بنقرة. والدمج لا يُفك أبداً.',
        'One list is from the shop, and another from the event. Who is in both? The name alone is weak: there are a thousand people called Mohammed Ali in Riyadh. An email address and a phone are strong. So we collect **evidence**:\n\n| The evidence | How strong |\n|---|---|\n| the same phone (in one form) | strong. It may be the phone of a whole house |\n| the same email (in small letters) | strong |\n| the same key of the name | weak by itself |\n| a name that is near | weaker |\n| the town | it helps, and is not enough |\n\n**The decision comes from two together:**\n\n- the same phone **and** a near name: the same person.\n- the same phone and a wholly different name: **a person looks**. A married couple? An old number?\n- the same name without a phone: a person looks.\n- anything else: somebody new.\n\n**And the speed.** Compare everyone with everyone: five thousand names give 12.5 million pairs, and took **66 seconds**. Fifty thousand take a hundred times as long: close to two hours. So compare only **those who may be alike**: put them into groups first (by the first letter and the family name, for example), and compare inside a group. With the same names there were half a million pairs, in **2.7 seconds**.\n\n**And the price:** somebody with a mistake in the first letter is never compared with their double. So make the groups in two ways, once by the family name, and once by the last four digits of the phone.\n\n**And do not merge. Link.** Write down “these two may be one, for this reason”, and leave both records as they are. A link is undone with a click. A merge is never undone.'),
      `function distance(a, b) { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i += 1) { const next = [i]; for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; }
const nameKey = name => name.toLowerCase().replace(/[^\\p{L} ]/gu, "").split(/ +/).filter(Boolean).sort().join(" ");
const near = (a, b) => distance(nameKey(a), nameKey(b)) / Math.max(nameKey(a).length, nameKey(b).length, 1);

const shop = [{ id: 1, name: "Sara Hassan", phone: "+966500000001" }, { id: 2, name: "Omar Salem", phone: "+966500000002" }, { id: 3, name: "Maha Ali", phone: null }, { id: 4, name: "Fahad Nasser", phone: "+966500000004" }];
const event = [{ name: "Hassan, Sarah", phone: "+966500000001" }, { name: "Noura Khalid", phone: "+966500000002" }, { name: "maha ali", phone: "+966500000009" }, { name: "Reem Saleh", phone: null }];

const byPhone = Map.groupBy(shop.filter(one => one.phone), one => one.phone), byName = Map.groupBy(shop, one => nameKey(one.name));
function judge(guest) {
  const phone = (guest.phone && byPhone.get(guest.phone)) ?? [], sure = phone.filter(one => near(one.name, guest.name) <= 0.25);
  if (sure.length === 1) return { same: sure[0].id, why: \`the same phone, and the names are \${near(sure[0].name, guest.name).toFixed(2)} apart\` };
  if (phone.length > 0) return { look: phone.map(one => one.id), why: "the same phone, and another name" };
  const named = byName.get(nameKey(guest.name)) ?? [];
  return named.length > 0 ? { look: named.map(one => one.id), why: "the same name, and no phone to prove it" } : { fresh: true };
}
for (const guest of event) console.log(guest.name.padEnd(14), judge(guest));`,
      B('دمج برنامج كل من لهم الهاتف نفسه. كان هاتف مكتب، وصار أربعون موظفاً زبوناً واحداً، وله 40 عيد ميلاد.', 'A program merged all who had the same phone. It was the phone of an office, and forty people became one customer, with forty birthdays.'), { run: 'js' }),
    L(B('رسالة من قالب', 'A message from a template'),
      B('الجواب للزبون نص ثابت فيه فراغات:\n\n```text\nHi {name}, we got your order {order}: {bags} bags, {total} SAR.\n```\n\nدالة التعبئة كتبتها في اليوم الأول. والآن ما يجعلها صالحة للناس:\n\n1. **قيمة ناقصة تمنع الإرسال.** رسالة فيها `Hi undefined` أسوأ من لا رسالة. اجمع كل الناقص، وارمِ خطأ يسمّيه.\n2. **وقيمة زائدة خطأ أيضاً:** أعطيت `totl` ولا مكان لها. غالباً خطأ كتابة.\n3. **القيمة نص من غريب.** اسم فيه `{total}` لا يُملأ مرة أخرى، لأننا نمر **مرة واحدة**. وفي رسالة HTML يمر كل اسم بدالة تهرّب `<` و`&`. وفي رسالة نصية: سطر واحد، وبحد للطول، **وقيمة فيها رابط توقف الإرسال**. من يكتب في خانة الاسم «ربحت جائزة، اضغط هنا» يستعمل متجرك ليرسل إلى ضحاياه.\n4. **قالب لكل لغة**، لا جملة تُركّب من قطع. ‏`"You have " + n + " bags"` لا تُترجم، فالعربية تغيّر الكلمة مع العدد.\n5. **بلا منطق في القالب.** ما يحتاج إلى شرط يُحسب قبله، ويدخل كنص جاهز.\n\n**ومن يغيّر القوالب؟** هدى، لا أنت. فهي في ملف، وبرنامجك يفحصها كلها **عند التشغيل**: يملأ كل قالب ببيانات تجربة. الخطأ يظهر عندك صباحاً، لا عند الزبون ليلاً.\n\n**وخدمات مثل واتساب** توافق على القالب قبل استعماله، وفراغاتها أرقام: ‏`{{1}}` و`{{2}}`. الفكرة نفسها. فاحفظ أسماءك، وحوّلها عند الإرسال.',
        'The answer to a customer is a fixed text with gaps in it:\n\n```text\nHi {name}, we got your order {order}: {bags} bags, {total} SAR.\n```\n\nYou wrote the function that fills it on day one. Here is what makes it fit for people:\n\n1. **A missing value stops the sending.** A message with `Hi undefined` is worse than none. Collect all that is missing, and throw an error that names it.\n2. **A value too many is a mistake as well:** you gave a `totl`, and there is no place for it. Most often it is a typing mistake.\n3. **A value is a text from a stranger.** A name with `{total}` in it is not filled again, because we go through **once**. In an HTML message each name goes through a function that escapes `<` and `&`. In a text message it is one line, with a limit, and **a value with a link in it stops the sending**. Whoever writes “you won a prize, click here” into the box for the name is using your shop to write to their victims.\n4. **One template for each language**, and not a sentence out of pieces. `"You have " + n + " bags"` cannot be translated, for Arabic changes the word with the number.\n5. **No logic in a template.** What needs a condition is worked out before, and goes in as a finished text.\n\n**And who changes the templates?** Huda does, and not you. So they are in a file, and your program checks all of them **at the start**: it fills each one with test data. The mistake shows up with you in the morning, and not with a customer at night.\n\n**And services such as WhatsApp** approve a template before it is used, and their gaps are numbers: `{{1}}` and `{{2}}`. It is the same idea. So keep your names, and turn them into numbers when you send.'),
      `const GAP = /\\{(\\w+)\\}/g;
const gaps = template => new Set([...template.matchAll(GAP)].map(one => one[1]));
const line = (value, max = 40) => String(value).replace(/\\s+/g, " ").trim().slice(0, max);          // one line, and not too long
const LINK = /https?:|www\\.|\\b[a-z\\d-]+\\.(?:com|net|example)\\b/i;

function fill(template, values) {
  const wanted = gaps(template), given = Object.keys(values).filter(name => values[name] !== undefined && values[name] !== null && values[name] !== "");
  const missing = [...wanted].filter(name => !given.includes(name)), extra = Object.keys(values).filter(name => !wanted.has(name));
  const links = given.filter(name => LINK.test(values[name]));
  if (links.length > 0) throw new Error(\`a link in: \${links.join(", ")}\`);
  if (missing.length + extra.length > 0) throw new Error(\`missing: \${missing.join(", ") || "-"}; no place for: \${extra.join(", ") || "-"}\`);
  return template.replace(GAP, (all, name) => line(values[name]));
}
const bags = { en: n => \`\${n} bag\${n === 1 ? "" : "s"}\`, ar: n => ({ one: "كيس واحد", two: "كيسان", few: \`\${n} أكياس\`, many: \`\${n} كيساً\` }[new Intl.PluralRules("ar").select(n)] ?? \`\${n} كيس\`) };
const TEMPLATES = { en: "Hi {name}, we got your order {order}: {bags}, {total} SAR.", ar: "أهلاً {name}، وصلنا طلبك {order}: {bags}، المجموع {total} ريال." };

for (const [language, n] of [["en", 1], ["en", 3], ["ar", 2], ["ar", 3]]) console.log(fill(TEMPLATES[language], { name: "Sara", order: "MK-1042", bags: bags[language](n), total: (92 * n).toFixed(2) }));
for (const values of [{ name: "Omar", order: "MK-1043", bags: "1 bag" }, { name: "Omar", order: "MK-1043", bags: "1 bag", totl: 92 }, { name: "You won! http://bad.example", order: "MK-1", bags: "1 bag", total: 92 }]) { try { fill(TEMPLATES.en, values); } catch (error) { console.log("not sent.", error.message); } }
console.log(fill("Hi {name}!", { name: "{total}\\n\\nSara, and a very long name that does not end here" }));`,
      B('وصل إلى 1,200 زبون: «أهلاً undefined، طلبك في الطريق». لم يكن هناك طلب. كان أحدهم يجرّب القالب.', '1,200 customers got “Hi undefined, your order is on its way”. There was no order. Somebody had been trying out the template.'), { run: 'js' }),
    L(B('من الرسالة إلى الجواب', 'From the message to the answer'),
      B('كل ما كتبته هذا الشهر قطع من طريق واحد:\n\n```text\nmessage -> keep it -> plain text -> take out -> match -> decide -> answer\n                                                            |\n                                                            +-> a person, with the reason\n```\n\n**ثلاثة مخارج فقط:**\n\n| القرار | متى | ماذا يحدث |\n|---|---|---|\n| **تلقائي** | كل شيء مؤكد | يُحفظ، ويخرج الجواب |\n| **سؤال للزبون** | شيء واحد ناقص أو ملتبس | سؤال واحد واضح، لا خمسة |\n| **إنسان** | غير ذلك | الرسالة الأصلية، وما فهمناه، والسبب |\n\n**قواعد تجعل الطريق صالحاً ليلاً بلا أحد:**\n\n1. **كل خطوة دالة** تأخذ وتعيد، بلا شبكة ولا ملفات. تختبر كل واحدة بسطر. والشبكة في الطرفين فقط.\n2. **احفظ الأصل مع القرار.** ‏«لماذا أرسلنا هذا؟» سؤال سيأتي بعد شهر.\n3. **رقم الرسالة يمنع التكرار.** الرسالة نفسها مرتين: جواب واحد.\n4. **الشك يجمع ولا يُنسى.** صنف ملتبس واحد يكفي ليذهب الطلب كله إلى سؤال. لا ترسل نصف طلب.\n5. **عُد المخارج كل يوم.** ‏«82 تلقائي، 11 سؤال، 7 إنسان». إن صار الإنسان 30 غداً، فقد تغيّر شيء: حملة، أو لهجة، أو شكل جديد.\n\n**ولا تحذف الإنسان من الطريق.** الهدف أن يأتيه عشر رسائل تستحق، لا مئة. ومن العشر يتعلم البرنامج: جدول التصحيح، والأمثلة، والأنماط.\n\nهذا هو مشروع الشهر غداً.',
        'All that you wrote this month are pieces of one way:\n\n```text\nmessage -> keep it -> plain text -> take out -> match -> decide -> answer\n                                                            |\n                                                            +-> a person, with the reason\n```\n\n**There are only three ways out:**\n\n| The decision | When | What happens |\n|---|---|---|\n| **automatic** | everything is sure | it is saved, and the answer goes out |\n| **a question to the customer** | one thing is missing or has two meanings | one clear question, and not five |\n| **a person** | anything else | the original message, what we understood, and the reason |\n\n**These rules make it fit to run at night with nobody there:**\n\n1. **Each step is a function** that takes and returns, without network or files. You test each with one line. The network is only at both ends.\n2. **Keep the original with the decision.** “Why did we send this?” is a question that will come in a month.\n3. **The id of the message stops doubles.** The same message twice gives one answer.\n4. **Doubt adds up, and is not forgotten.** One item with two meanings is enough to turn the whole order into a question. Do not send half an order.\n5. **Count the ways out each day.** “82 automatic, 11 questions, 7 for a person.” If it is 30 for a person tomorrow, something has changed: a campaign, a way of speaking, or a new form.\n\n**And do not take the person out of the way.** The aim is that ten messages reach them that deserve it, and not a hundred. And the program learns from these ten: the correction table, the examples and the patterns.\n\nThis is the project of the month, tomorrow.'),
      `const ITEMS = { "house blend": 92, decaf: 100, mug: 45 }, FIXES = new Map([["house", "house blend"], ["decafe", "decaf"]]);
const plain = text => text.normalize("NFKC").replace(/[٠-٩]/g, d => d.codePointAt(0) - 0x0660).toLowerCase();

function takeOut(text) {                                                 // "2 x decaf" or "2 decaf", one on a line or with commas
  return text.split(/[\\n,]|\\band\\b/).map(part => part.trim()).filter(Boolean).flatMap(part => { const m = part.match(/(?<!\\d)(?<bags>\\d{1,2})(?: ?x)? (?<item>[a-z][a-z ]*)/); return m ? [{ bags: Number(m.groups.bags), typed: m.groups.item.trim() }] : []; });
}
const match = line => { const item = Object.hasOwn(ITEMS, line.typed) ? line.typed : FIXES.get(line.typed); return item ? { ...line, item } : line; };
function decide(lines) {
  const unknown = lines.filter(one => !one.item), total = lines.reduce((all, one) => all + (one.item ? one.bags * ITEMS[one.item] : 0), 0);
  if (lines.length === 0) return { way: "person", why: "I found no order in it" };
  if (unknown.length === 1) return { way: "question", text: \`What is "\${unknown[0].typed}"? We have: \${Object.keys(ITEMS).join(", ")}.\` };
  if (unknown.length > 1) return { way: "person", why: \`\${unknown.length} items that I do not know\` };
  return { way: "automatic", text: \`\${lines.map(one => \`\${one.bags} x \${one.item}\`).join(", ")}: \${total} SAR\` };
}
const seen = new Set(), count = { automatic: 0, question: 0, person: 0 };
for (const { id, text } of [
  { id: "a1", text: "Hi, ٢ house blend and 1 mug" }, { id: "a2", text: "3 decafe\\n1 latte" }, { id: "a1", text: "Hi, ٢ house blend and 1 mug" }, { id: "a3", text: "Where is my order?" }, { id: "a4", text: "2 x decaf" },
]) {
  if (seen.has(id)) { console.log(id, "came twice: nothing to do"); continue; }
  seen.add(id);
  const decision = decide(takeOut(plain(text)).map(match)); count[decision.way] += 1;
  console.log(id, decision);
}
console.log(count);`,
      B('قرأ البرنامج صنفين من ثلاثة، وأرسل «تم تأكيد طلبك». الثالث كان سبب الطلب كله.', 'The program read two items out of three, and sent “your order is confirmed”. The third was the reason for the whole order.'), { run: 'js' })
  ],
  practice: [
    P('احسب بيدك مسافة التعديل بين `cafe` و`coffee`، ثم شغّل الدالة.', 'Work out the edit distance between `cafe` and `coffee` by hand, and then run the function.', 'اكتب التعديلات واحداً واحداً. هل وجدت طريقة أقصر منها؟', 'Write the edits down one by one. Did you find a shorter way than the function?'),
    P('خذ أسماء منتجاتك، واحسب المسافة بين كل اثنين، ورتّبها.', 'Take the names of your products, work out the distance between every two of them, and sort them.', 'أقرب زوج هو أخطر زوج. هل يجب أن يكون الحد أصغر من نصف مسافتهما؟', 'The nearest pair is the most dangerous one. Should your limit be less than half of their distance?'),
    P('اكتب عشرين كتابة خاطئة حقيقية لأصنافك، وشغّل الحدود من 0.1 إلى 0.5.', 'Write down twenty real misspellings of your items, and run the limits from 0.1 to 0.5.', 'أين يظهر أول خطأ؟ قف قبله.', 'Where does the first wrong one show up? Stop before it.'),
    P('غيّر قاعدة واحدة في `judge`: اقبل الهاتف وحده بلا اسم. شغّله على القائمتين.', 'Change one rule in `judge`: take the phone alone, without the name. Run it on the two lists.', 'من صار الشخص نفسه، وهو ليس كذلك؟', 'Who has become the same person, though they are not?'),
    P('خذ رسالة ترسلها كل أسبوع، واجعلها قالباً بالعربية والإنجليزية، واملأها بالأعداد 1 و2 و3 و11.', 'Take a message that you send each week, make a template of it in Arabic and English, and fill it with 1, 2, 3 and 11.', 'اقرأ الثمانية بصوت عالٍ. أيها كتبته آلة؟', 'Read all eight aloud. Which of them was written by a machine?'),
    P('اكتب على ورقة طريق رسالة واحدة من رسائلك اليوم، من وصولها إلى جوابها، وضع علامة حيث قرر إنسان.', 'Write on paper the way of one of today\'s messages, from its arrival to its answer, and mark where a person decided.', 'أي هذه القرارات له قاعدة تستطيع أن تقولها؟ هذه وحدها للبرنامج.', 'Which of these decisions has a rule that you can say? Only those are for the program.')
  ],
  drills: [
    D(B('اكتب `near(typed, item)`: المسافة مقسومة على طول الأطول، بعد الحروف الصغيرة وقص الأطراف وترتيب الكلمات. ‏`distance` جاهزة.', 'Write `near(typed, item)`: the distance divided by the length of the longer one, after small letters, trimming, and sorting the words. `distance` is there for you.'),
      `function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

function near(typed, item) {
  return distance(typed, item);
}`,
      { test: `expect(near("decaf", "Decaf "), 0, "only a capital letter and a space");
expect(near("blend house", "House blend"), 0, "the words in another order");
expect(near("decal", "decaf"), 0.2, "one letter of five");
expect(near("", ""), 0, "two empty texts");
expect(near("tea", "decaf"), 0.6, "three of five");` },
      [B('دالة صغيرة للمفتاح: ‏`trim().toLowerCase().split(/\\s+/).sort().join(" ")`.', 'A small function for the key: `trim().toLowerCase().split(/\\s+/).sort().join(" ")`.'), B('قسّم على `Math.max(a.length, b.length, 1)`، فلا قسمة على صفر.', 'Divide by `Math.max(a.length, b.length, 1)`, so that you never divide by zero.')],
      `function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

function near(typed, item) {
  const key = text => text.trim().toLowerCase().split(/\\s+/).sort().join(" "), a = key(typed), b = key(item);
  return distance(a, b) / Math.max(a.length, b.length, 1);
}`),
    D(B('اكتب `choose(scores)`: قائمة `{ item, far }` بأي ترتيب. إن كان الأقرب 0.2 أو أقل، والثاني أبعد منه بـ0.15 على الأقل، فأعد `{ take: item }`. وإلا إن وُجد ما هو 0.5 أو أقل فأعد `{ ask: [...] }` بالأقرب أولاً، ثلاثة على الأكثر. وإلا `{}`.', 'Write `choose(scores)`: a list of `{ item, far }` in any order. If the nearest is 0.2 or less, and the second is at least 0.15 further away, return `{ take: item }`. If not, and some are 0.5 or less, return `{ ask: [...] }` with the nearest first, three at most. Otherwise `{}`.'),
      `function choose(scores) {
  return { take: scores.sort((a, b) => a.far - b.far)[0].item };
}`,
      { test: `const s = pairs => pairs.map(([item, far]) => ({ item, far }));
expect(choose(s([["b", 0.8], ["a", 0.1]])), { take: "a" }, "near, and the only one");
expect(choose(s([["a", 0.1], ["b", 0.2]])), { ask: ["a", "b"] }, "two that are near");
expect(choose(s([["a", 0.3], ["b", 0.5], ["c", 0.4], ["d", 0.45]])), { ask: ["a", "c", "d"] }, "the best three");
expect(choose(s([["a", 0.8]])), {}, "nothing is near");
expect(choose(s([["a", 0.2]])), { take: "a" }, "only one item in the shop");
expect(choose([]), {}, "an empty shop");` },
      [B('رتّب نسخة بـ`toSorted`. والثاني قد لا يوجد: ‏`second?.far ?? Infinity`.', 'Sort a copy with `toSorted`. There may be no second: `second?.far ?? Infinity`.'), B('بعد القبول: ‏`filter(one => one.far <= 0.5).slice(0, 3)`.', 'After the taking: `filter(one => one.far <= 0.5).slice(0, 3)`.')],
      `function choose(scores) {
  const near = scores.toSorted((a, b) => a.far - b.far), [first, second] = near;
  if (first && first.far <= 0.2 && (second?.far ?? Infinity) - first.far >= 0.15) return { take: first.item };
  const maybe = near.filter(one => one.far <= 0.5).slice(0, 3).map(one => one.item);
  return maybe.length > 0 ? { ask: maybe } : {};
}`),
    D(B('اكتب `bestLimit(examples)`: كل مثال `{ far, same }`، أي المسافة وهل هما الشيء نفسه فعلاً. أعد أكبر `far` لمثال `same: true` نستطيع قبوله بلا أن نقبل معه أي `same: false`. وإن لم يوجد فأعد `0`.', 'Write `bestLimit(examples)`: each example is `{ far, same }`, the distance, and whether the two really are the same. Return the largest `far` of a `same: true` that we can accept without accepting any `same: false` with it. If there is none, return `0`.'),
      `function bestLimit(examples) {
  return Math.max(...examples.map(one => one.far));
}`,
      { test: `const e = pairs => pairs.map(([far, same]) => ({ far, same }));
expect(bestLimit(e([[0.1, true], [0.3, false], [0.2, true], [0.4, true]])), 0.2, "0.4 would let in a wrong one");
expect(bestLimit(e([[0.1, true], [0.4, true]])), 0.4, "no wrong ones at all");
expect(bestLimit(e([[0.1, false], [0.2, true]])), 0, "the wrong one is nearer");
expect(bestLimit(e([[0.2, true], [0.2, false]])), 0, "just as far away");
expect(bestLimit([]), 0, "no examples");` },
      [B('أصغر `far` بين ما هو `same: false`. وإن لم يوجد فـ`Infinity`.', 'The smallest `far` among those with `same: false`. If there are none, `Infinity`.'), B('ثم أكبر `far` من الصحيحة **تحته**، ومعها 0.', 'And then the largest `far` of the good ones **below** it, together with 0.')],
      `function bestLimit(examples) {
  const wall = Math.min(Infinity, ...examples.filter(one => !one.same).map(one => one.far));
  return Math.max(0, ...examples.filter(one => one.same && one.far < wall).map(one => one.far));
}`),
    D(B('اكتب `fill(template, values)`: تملأ `{name}`. إن نقصت قيمة (غائبة أو `null` أو `""`) فارمِ خطأ رسالته `missing: a, b` بكل الناقص، بترتيب القالب وبلا تكرار. والقيمة تصير سطراً واحداً، ولا تُملأ مرة أخرى. و`0` قيمة.', 'Write `fill(template, values)`: it fills each `{name}`. If values are missing (not there, `null` or `""`), throw an error with the message `missing: a, b`, with all of them, in the order of the template and each only once. A value becomes one line, and is not filled again. And `0` is a value.'),
      `function fill(template, values) {
  return template.replace(/\\{(\\w+)\\}/g, (all, name) => values[name]);
}`,
      { test: `const error = work => { try { work(); return "no error"; } catch (e) { return e.message; } };
expect(fill("Hi {name}, {n} bags. Bye {name}", { name: "Sara", n: 0 }), "Hi Sara, 0 bags. Bye Sara", "a zero, and a name twice");
expect(error(() => fill("{a} {b} {c} {a}", { b: "x", c: "" })), "missing: a, c", "two are missing");
expect(error(() => fill("{a}", { a: null })), "missing: a", "null");
expect(fill("{a}", { a: " {b}\\n\\nnew  line " }), "{b} new line", "one line, and not filled again");` },
      [B('اجمع الأسماء بـ`matchAll` في `Set`، وصفِّ الناقص قبل أن تبدّل شيئاً.', 'Collect the names with `matchAll` in a `Set`, and find what is missing before you replace anything.'), B('ناقص: ‏`[undefined, null, ""].includes(values[name])`.', 'Missing is: `[undefined, null, ""].includes(values[name])`.')],
      `function fill(template, values) {
  const GAP = /\\{(\\w+)\\}/g, names = new Set([...template.matchAll(GAP)].map(one => one[1]));
  const missing = [...names].filter(name => [undefined, null, ""].includes(values[name]));
  if (missing.length > 0) throw new Error(\`missing: \${missing.join(", ")}\`);
  return template.replace(GAP, (all, name) => String(values[name]).replace(/\\s+/g, " ").trim());
}`),
    D(B('اكتب `judge(guest, customers)`: لكل واحد `{ id, name, phone }`. هاتف نفسه واسم نفسه (بلا فرق بين الحروف الكبيرة والصغيرة): ‏`{ same: id }`. أحدهما فقط: ‏`{ look: [ids] }`. ولا شيء: ‏`{ fresh: true }`. هاتف `null` لا يساوي أحداً. وإن انطبق الاثنان على أكثر من عميل فـ`look`.', 'Write `judge(guest, customers)`: each has `{ id, name, phone }`. The same phone and the same name (capital and small letters are alike): `{ same: id }`. Only one of the two: `{ look: [ids] }`. Neither: `{ fresh: true }`. A phone that is `null` is like no other. If both fit more than one customer, it is a `look`.'),
      `function judge(guest, customers) {
  const found = customers.find(one => one.phone === guest.phone || one.name === guest.name);
  return found ? { same: found.id } : { fresh: true };
}`,
      { test: `const customers = [{ id: 1, name: "Sara", phone: "1" }, { id: 2, name: "Omar", phone: "2" }, { id: 3, name: "Maha", phone: null }, { id: 4, name: "Noor", phone: "2" }, { id: 5, name: "Reem", phone: "5" }, { id: 6, name: "Reem", phone: "5" }];
expect(judge({ name: "SARA", phone: "1" }, customers), { same: 1 }, "both");
expect(judge({ name: "Huda", phone: "2" }, customers), { look: [2, 4] }, "only the phone, of two people");
expect(judge({ name: "maha", phone: null }, customers), { look: [3] }, "only the name");
expect(judge({ name: "Sami", phone: null }, customers), { fresh: true }, "two without a phone are not alike");
expect(judge({ name: "Reem", phone: "5" }, customers), { look: [5, 6] }, "both, and twice in the list");` },
      [B('اكتب دالتين: ‏`samePhone(one)` و`sameName(one)`، ثم صفِّ.', 'Write two functions, `samePhone(one)` and `sameName(one)`, and then filter.'), B('إن كان من انطبق عليه الاثنان واحداً فقط فهو `same`. وإلا كل من انطبق عليه أحدهما.', 'If just one customer fits both, it is `same`. Otherwise take all who fit either of them.')],
      `function judge(guest, customers) {
  const samePhone = one => guest.phone !== null && one.phone === guest.phone, sameName = one => one.name.toLowerCase() === guest.name.toLowerCase();
  const both = customers.filter(one => samePhone(one) && sameName(one));
  if (both.length === 1) return { same: both[0].id };
  const some = customers.filter(one => samePhone(one) || sameName(one)).map(one => one.id);
  return some.length > 0 ? { look: some } : { fresh: true };
}`)
  ],
  code: [
    C(B('مطابق الأسماء: مفتاح، وجدول تصحيح، ومسافة، وحد من الأمثلة', 'A matcher for names: a key, a correction table, a distance, and a limit from examples'), `// matcher.mjs: node matcher.mjs tries the limits on the examples. The order: the same, then the table, then part of a name, then the distance
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) { const next = [i]; for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; }
  return row[b.length];
}
const key = text => text.normalize("NFKC").replace(/[\\p{Mn}\\u0640]/gu, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase().split(/[^\\p{L}\\p{N}]+/u).filter(Boolean).sort().join(" ");

export function matcher(names, { fixes = {}, limit = 0.15, clear = 0.15, maybe = 0.5 } = {}) {
  const list = names.map(name => ({ name, key: key(name) })), table = new Map(Object.entries(fixes).map(([wrong, right]) => [key(wrong), right]));
  return typed => {
    const wanted = key(typed), exact = list.filter(one => one.key === wanted);
    if (wanted === "") return {};
    if (exact.length === 1) return { take: exact[0].name, how: "the same" };
    if (table.has(wanted)) return { take: table.get(wanted), how: "the table" };
    const parts = list.filter(one => wanted.split(" ").every(word => one.key.split(" ").includes(word)));
    if (parts.length === 1) return { take: parts[0].name, how: "part of a name" };
    if (parts.length > 1) return { ask: parts.slice(0, 3).map(one => one.name) };
    const near = list.map(one => ({ name: one.name, far: distance(wanted, one.key) / Math.max(wanted.length, one.key.length) })).sort((a, b) => a.far - b.far);
    if (wanted.length > 4 && near[0].far <= limit && (near[1]?.far ?? 1) - near[0].far >= clear) return { take: near[0].name, how: \`\${near[0].far.toFixed(2)} apart\` };
    const some = near.filter(one => one.far <= maybe).slice(0, 3).map(one => one.name);
    return some.length > 0 ? { ask: some } : {};
  };
}
const items = ["House blend", "Yirgacheffe", "Decaf", "Drip bag", "Filter paper", "Gift box"], fixes = { "قهوة البيت": "House blend" };
const examples = [["yirgachefe", "Yirgacheffe"], ["Blend, house", "House blend"], ["filter", "Filter paper"], ["قهوه البيت", "House blend"], ["decal", null], ["gift bag", null], ["hose blend", "House blend"], ["latte", null], ["yirgachef", "Yirgacheffe"]];
for (const limit of [0.1, 0.15, 0.19, 0.25]) {
  const find = matcher(items, { fixes, limit }), got = examples.map(([typed, want]) => ({ typed, want, take: find(typed).take ?? null }));
  const wrong = got.filter(one => one.take !== null && one.take !== one.want), missed = got.filter(one => one.take === null && one.want !== null);
  console.log(\`limit \${limit}: \${got.length - wrong.length - missed.length} right, missed: \${missed.map(one => one.typed).join(", ") || "-"}, wrong: \${wrong.map(one => \`\${one.typed} -> \${one.take}\`).join(", ") || "-"}\`);
}
console.log(matcher(items, { fixes })("gift bag"), matcher(items)("bag"));`, { node: 1 })
  ],
  words: [
    W('edit distance', 'كم حرفاً نغيّر ليصير النص مثل الآخر', 'how many letters to change to turn one text into another', 'The edit distance between the two names is one.'),
    W('near match', 'شيء يشبه المطلوب وليس هو تماماً', 'something that is like what you want, but not quite it', 'A near match goes to a person.'),
    W('runner-up', 'الثاني بعد الأفضل', 'the second best', 'The runner-up is almost as near, so we ask.'),
    W('linked record', 'سجل مربوط بآخر: ربما هما لشخص واحد', 'a record tied to another: they may be of one person', 'A linked record can be parted again.'),
    W('template gap', 'مكان في القالب يُملأ بقيمة', 'a place in a template that gets a value', 'A template gap without a value stops the message.'),
    W('hand-over', 'تسليم العمل إلى إنسان ومعه السبب', 'giving the work to a person, with the reason', 'The hand-over has the original message in it.')
  ],
  read: [
    R('MDN: Intl.PluralRules', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules', 'اقرأ المثال الأول. العربية فيه بستة أشكال.', 'Read the first example. Arabic is in it, with its six forms.'),
    R('Levenshtein distance', 'https://en.wikipedia.org/wiki/Levenshtein_distance', 'انظر إلى مثال `kitten` و`sitting` في الأول، واتبع التعديلات الثلاثة.', 'Look at the example of `kitten` and `sitting` at the start, and follow the three edits.')
  ],
  challenge: B('خذ قائمتين تؤلّفهما: 40 عميلاً من المتجر و30 ضيفاً من فعالية، منهم 12 في الاثنتين بأخطاء مختلفة: حرف ناقص، وكلمتان مقلوبتان، وهمزة، وهاتف بشكل آخر، وزوجان بهاتف واحد. اكتب برنامجاً يخرج ثلاثة ملفات: متأكد، ويحتاج إلى نظر، وجديد. وفي كل سطر **السبب**. ثم اكتب صفحة بسيطة تعرض ما يحتاج إلى نظر، الاثنين متجاورين، بزرين: «واحد» و«اثنان»، وتحفظ القرار. وشغّل البرنامج ثانية: يجب ألا يسأل عما قررته.',
        'Make up two lists: 40 customers of the shop and 30 guests of an event, 12 of them in both, with different mistakes: a missing letter, two words turned around, a hamza, a phone in another form, and a couple with one phone. Write a program that makes three files: sure, somebody has to look, and new. Each line has **the reason** in it. Then write a simple page that shows those where somebody has to look, both side by side, with two buttons, “one” and “two”, and keeps the decision. Run the program again: it must not ask about what you have decided.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst first = 0.18, second = 0.22;\nconsole.log(first <= 0.2 && second - first >= 0.15 ? "take" : "ask");\n```', 'What is printed?\n\n```js\nconst first = 0.18, second = 0.22;\nconsole.log(first <= 0.2 && second - first >= 0.15 ? "take" : "ask");\n```'), ['ask'], B('قريب، لكن الثاني قريب مثله. فالاختيار بينهما رمية نقد.', 'It is near, but the second is just as near. To choose between them is to toss a coin.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst key = text => text.toLowerCase().split(" ").sort().join(" ");\nconsole.log(key("House Blend") === key("blend house"));\n```', 'What is printed?\n\n```js\nconst key = text => text.toLowerCase().split(" ").sort().join(" ");\nconsole.log(key("House Blend") === key("blend house"));\n```'), ['true'], B('الحروف الصغيرة وترتيب الكلمات يزيلان فرقين لا معنى لهما.', 'Small letters and sorted words take away two differences that mean nothing.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst n = 200;\nconsole.log(n * (n - 1) / 2);\n```', 'What is printed?\n\n```js\nconst n = 200;\nconsole.log(n * (n - 1) / 2);\n```'), ['19900'], B('هذا عدد الأزواج بين 200 اسم. ومع 2000 يصير مئة ضعف.', 'That is how many pairs 200 names give. With 2000 it is a hundred times as many.'), {}),
    Q(B('مسافة التعديل بين `decal` و`decaf` هي 1. ماذا تستنتج؟', 'The edit distance between `decal` and `decaf` is 1. What follows from that?'), [
      B('كتابتهما متقاربة فقط', 'only their spelling is alike'),
      B('هما بالتأكيد صنف واحد', 'they are certainly the same item'),
      B('الدالة فيها خطأ', 'the function has a mistake in it'),
      B('الحد يجب أن يكون أكبر', 'the limit has to be larger')
    ], B('المسافة لا تعرف المعاني. لذلك يحتاج الحد إلى أمثلة فيها مثل هذا الزوج.', 'A distance knows no meanings. That is why a limit needs examples with a pair like this one.')),
    Q(B('هاتف واحد، واسمان مختلفان تماماً. ماذا يفعل البرنامج؟', 'One phone, and two names that are wholly different. What does the program do?'), [
      B('يعرضهما على إنسان', 'it shows them to a person'),
      B('يدمجهما، فالهاتف دليل قوي', 'it merges them, for a phone is strong evidence'),
      B('يحذف الهاتف من الاثنين', 'it deletes the phone from both'),
      B('يتجاهل الثاني', 'it ignores the second one')
    ], B('قد يكونان من بيت واحد. والدمج الخاطئ لا يُفك.', 'They may be of one house. And a wrong merge cannot be undone.')),
    Q(B('مقارنة خمسة آلاف اسم كلها ببعضها تأخذ دقيقة. كيف تصير ثلاث ثوان؟', 'Comparing five thousand names, each with each, takes a minute. How does it become three seconds?'), [
      B('نقارن داخل مجموعات فقط', 'compare only inside groups'),
      B('نكتب النمط بلا `g`', 'write the pattern without a `g`'),
      B('نشغّل البرنامج مرتين معاً', 'run the program twice at the same time'),
      B('نزيد حد المسافة', 'make the limit for the distance larger')
    ], B('أغلب الأزواج لا شبه بينها أصلاً. فلا تحسب لها شيئاً.', 'Most pairs have nothing in common to begin with. So work out nothing for them.')),
    Q(B('قالب ينقصه `total`. ماذا تفعل دالة التعبئة؟', 'A template lacks its `total`. What does the filling function do?'), [
      B('ترمي خطأ يسمّي الناقص', 'it throws an error that names it'),
      B('تكتب `undefined` مكانه', 'it writes `undefined` in its place'),
      B('تحذف الجملة التي فيها الفراغ', 'it deletes the sentence with the gap'),
      B('تكتب صفراً وترسل الرسالة', 'it writes a zero and sends the message')
    ], B('رسالة لا تخرج تُصلح في دقيقة. ورسالة خاطئة خرجت لا تعود.', 'A message that does not go out is repaired within a minute. A wrong one never comes back.')),
    Q(B('طلب من ثلاثة أصناف، واحد منها ملتبس. ما القرار؟', 'An order has three items, and one of them has two meanings. What is the decision?'), [
      B('سؤال واحد قبل أي تأكيد', 'one question before any confirmation'),
      B('تأكيد الصنفين وترك الثالث', 'confirm two of them, and leave the third'),
      B('تأكيد الثلاثة بأقرب معنى', 'confirm all three, with the nearest meaning'),
      B('حذف الطلب كله', 'delete the whole order')
    ], B('الزبون ينتظر طلباً كاملاً. ونصف التأكيد يبدو له تأكيداً كاملاً.', 'The customer waits for a whole order. And half a confirmation looks like a whole one.')),
    O(B('رتّب من الرسالة إلى الجواب.', 'Put in order the way from the message to the answer.'), [
      B('حفظ الأصل ورقمه', 'keep the original and its id'),
      B('نص بشكل واحد', 'a text in one form'),
      B('استخراج الأصناف والأعداد', 'take out the items and numbers'),
      B('مطابقة الأسماء بالقائمة', 'match the names with the list'),
      B('القرار: تلقائي أو سؤال أو إنسان', 'decide: automatic, a question, or a person'),
      B('الجواب من قالب', 'the answer, from a template')
    ], B('كل خطوة دالة تُختبر وحدها. والشبكة عند الطرفين فقط.', 'Each step is a function that is tested by itself. The network is only at both ends.'))
  ]
};
