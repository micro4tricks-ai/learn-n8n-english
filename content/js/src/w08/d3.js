// JavaScript week 8, day 3 — hunting a mistake as a method: make it come back, make it small, guess and ask, halve the distance, print what helps and take it away again, and a case that stays after the repair.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صيد الخطأ طريقة لا حظ', 'Hunting a mistake is a method, not luck'),
  goal: B('تجعل الخطأ يعود كل مرة، وتصغّره إلى سجل واحد، وتخمّن ثم تسأل، وتطبع ما يفيد فقط، وتصلح السبب، وتترك حالة تمنعه أن يعود.',
        'Make a mistake come back each time, make it as small as one record, guess and then ask, print only what helps, repair the reason, and leave a case that keeps it from coming back.'),
  learn: [
    L(B('اجعله يعود', 'Make it come back'),
      B('«أحياناً يخرج المجموع خاطئاً». لا تستطيع أن تصلح «أحياناً». لو غيّرت شيئاً ولم يظهر الخطأ، فهل أصلحته أم أنه نام؟\n\n**الخطوة الأولى دائماً: سطر واحد يُظهر الخطأ كل مرة.**\n\nمن أين يأتي «أحياناً»؟ من شيء يتغير بين مرة ومرة:\n\n- **البيانات:** يقع مع طلب معين. اعثر عليه.\n- **الوقت:** يقع آخر الشهر، أو بعد منتصف الليل. ثبّت التاريخ: `isLate(order, new Date("2027-01-31"))`. لهذا أدخلنا الساعة من الباب في الأسبوع السادس.\n- **الترتيب:** يقع إذا ضُغط الزر قبل أن يُملأ الحقل.\n- **ما بقي من قبل:** ملف قديم، أو قيمة في الذاكرة.\n\nفاسأل صاحب البلاغ: مع أي طلب؟ ومتى؟ وماذا فعلت قبله؟\n\nوعندما لا تعرف الطلب، دع البرنامج يبحث: مرّ على كل الطلبات، واطبع الذي لا يحقق القاعدة. القاعدة شيء تعرف أنه صحيح دائماً: «المبلغ رقم»، و«المجموع لا يقل عن رسوم التوصيل».\n\n**ولا تلمس الكود قبل أن يعود الخطأ أمامك.** هذه القاعدة وحدها توفّر ساعات.',
        '“Sometimes the total is wrong.” You can not repair “sometimes”. When you change something and the mistake does not show, did you repair it, or is it asleep?\n\n**The first step, always: one line that shows the mistake each time.**\n\nWhere does a “sometimes” come from? From something that is different from one time to the next:\n\n- **The data:** it happens with one particular order. Find it.\n- **The time:** it happens at the end of the month, or after midnight. Fix the date: `isLate(order, new Date("2027-01-31"))`. That is why we let the clock in by the door in week 6.\n- **The order of things:** it happens when the button is pressed before the field is filled.\n- **What was left from before:** an old file, or a value in the memory.\n\nSo ask the one who reported it: with which order? When? What did you do before it?\n\nAnd when you do not know which order it is, let the program search: go over all of them, and print the one that breaks the rule. A rule is something that you know is always true: “the amount is a number”, “the total is not less than the delivery fee”.\n\n**And do not touch the code before the mistake comes back in front of you.** This rule alone saves hours.'),
      `const totalOf = order => {
  const goods = order.bags * order.price;
  const discount = order.code ? goods * order.percent / 100 : 0;
  return goods - discount + order.fee;
};
const orders = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1, bags: i % 4 + 1, price: 92, fee: 25,
  ...(i % 97 === 50 ? { code: "NEW" } : i % 7 === 0 ? { code: "TEN", percent: 10 } : {}),
}));

const isTrue = total => Number.isFinite(total) && total >= 25;
const broken = orders.filter(order => !isTrue(totalOf(order)));
console.log(\`\${broken.length} of \${orders.length} break the rule:\`, broken.map(o => o.id));
console.log(broken[0]);
console.log("the line that shows it each time:", totalOf({ bags: 1, price: 92, fee: 25, code: "NEW" }));`,
      B('«جرّبته عشر مرات ولم يحدث» لا تعني أنه سليم. هنا الخطأ في خمسة طلبات من 500. عشر تجارب عشوائية تفوته غالباً. ابحث عنه بقاعدة على كل البيانات، لا بالحظ.', '“I tried it ten times and it did not happen” does not mean that it is fine. Here the mistake is in five orders of 500, and ten random tries mostly miss it. Look for it with a rule over all the data, and not with luck.'), { run: 'js' }),
    L(B('صغّره حتى يظهر', 'Make it small until it shows'),
      B('معك ملف من 500 طلب يقع، وبرنامج من 300 سطر. كثير على أي عقل.\n\n**احذف حتى لا يبقى إلا الخطأ.** نصف البيانات، ثم نصف الباقي. هل ما زال يقع؟ احذف أكثر. اختفى؟ أعد النصف الأخير، فالسبب فيه.\n\nاسم هذا في البحث: **القسمة على اثنين**. انظر إلى قوتها:\n\n| الطلبات | تجارب واحداً واحداً | تجارب بالنصف |\n|---|---|---|\n| 8 | حتى 8 | 3 |\n| 500 | حتى 500 | 9 |\n| 1,000,000 | حتى مليون | 20 |\n\nوتعمل على الكود أيضاً. عشر خطوات بين مدخل سليم ومخرج فاسد؟ اطبع القيمة عند الخطوة **الخامسة**. سليمة؟ فالخطأ بعدها. فاسدة؟ فهو قبلها أو فيها. ثلاث أو أربع طبعات تكفي لعشر خطوات.\n\nوتعمل على الزمن: «كان يعمل يوم الأحد». بين الأحد واليوم عشرون حفظاً في git. جرّب الأوسط. وعند git أمر يفعل ذلك اسمه `git bisect`، ستحتاج إليه يوماً.\n\nوالهدف مثال صغير: سجل واحد، ودالة واحدة، وسطر يطبع. حين تصل إليه يكون السبب غالباً واضحاً أمامك، أو صار سؤالاً يستطيع غيرك أن يجيب عنه في دقيقة.',
        'You have a file of 500 orders that falls, and a program of 300 lines. That is a lot for any mind.\n\n**Remove things until only the mistake is left.** Half of the data, and then half of the rest. Does it still fall? Remove more. Is it gone? Put the last half back, the reason is in it.\n\nIts name in searching is **halving**. Look at how strong it is:\n\n| Orders | Tries one by one | Tries by halves |\n|---|---|---|\n| 8 | up to 8 | 3 |\n| 500 | up to 500 | 9 |\n| 1,000,000 | up to a million | 20 |\n\nIt works on code too. Are there ten steps between a good input and a bad output? Print the value at the **fifth**. Is it good? The mistake is after it. Is it bad? It is before it, or in it. Three or four prints are enough for ten steps.\n\nAnd it works on time: “on Sunday it was fine”. Between Sunday and today there are twenty commits in git. Try the one in the middle. Git has a command that does it, `git bisect`, and one day you will need it.\n\nThe goal is a small example: one record, one function, and a line that prints. When you get there, the reason is mostly plain to see, or it has become a question that somebody else can answer in a minute.'),
      `let tries = 0;
const falls = list => {
  tries += 1;
  return Number.isNaN(list.reduce((sum, o) => sum + o.bags * o.price, 0));
};
const orders = Array.from({ length: 500 }, (_, i) => ({ id: i + 1, bags: 1, price: i === 341 ? undefined : 92 }));
console.log("all of them fall:", falls(orders));

let rest = orders;
while (rest.length > 1) {
  const middle = Math.floor(rest.length / 2);
  const left = rest.slice(0, middle);
  rest = falls(left) ? left : rest.slice(middle);
  console.log(\`\${String(rest.length).padStart(3)} left, from #\${rest[0].id}\`);
}
console.log("found:", rest[0], "in", tries, "tries");`,
      B('القسمة تعمل إذا كان السبب واحداً. إذا كان في النصفين معاً خطآن، فستجد واحداً وتظن أنك انتهيت. بعد كل إصلاح شغّل القائمة **كلها** من جديد.', 'Halving works when there is one reason. If both halves have a mistake, you find one of them and think that you are done. After each repair run the **whole** list again.'), { run: 'js' }),
    L(B('خمّن ثم اسأل', 'Guess, and then ask'),
      B('المبتدئ يغيّر سطراً ويشغّل، ثم سطراً آخر. بعد عشرين دقيقة في الكود سبعة تغييرات، ولا أحد يعرف أيها نفع.\n\nالمحترف يكتب جملة:\n\n> أظن أن **الرسوم نص لا رقم**. إذا كان ذلك صحيحاً فسيطبع `typeof order.fee` كلمة `string`.\n\nثم سطر واحد يسأل. والجواب نعم أو لا، وكلاهما مكسب:\n\n- **نعم:** عرفت السبب. الآن فقط تصلح.\n- **لا:** شطبت فكرة، ولن تعود إليها.\n\nهذه ثلاثة أسطر في ورقة: **التخمين، والسؤال، والجواب.** وعندما تكون في الفكرة الرابعة ستشكر نفسك.\n\n**قواعد تحفظ وقتك:**\n\n- **تغيير واحد في كل مرة.** وإن لم ينفع فأعده كما كان، قبل التالي.\n- **اشكّ في ما أنت متأكد منه.** «القائمة ليست فارغة طبعاً». اطبع طولها. نصف الأخطاء هناك.\n- **هل تعدّل الملف الذي تشغّله؟** ضع سطراً يطبع `HERE`. إن لم يظهر فأنت في ملف آخر، أو لم تحفظ.\n- **ساعة بلا تقدم؟** قم. اشرح المشكلة بصوت عالٍ لأي أحد، حتى لكوب القهوة. وأنت تقول «ثم تدخل القيمة هنا…» تسمع الخطأ.',
        'A beginner changes a line and runs, and then another line. After twenty minutes there are seven changes in the code, and nobody knows which of them helped.\n\nA professional writes a sentence:\n\n> I think that **the fee is a text and not a number**. If that is so, `typeof order.fee` will print the word `string`.\n\nAnd then there is one line that asks. The answer is yes or no, and you win with both:\n\n- **Yes:** you know the reason. Only now do you repair.\n- **No:** you have crossed out an idea, and you will not come back to it.\n\nIt is three lines on paper: **the guess, the question, the answer.** When you are at your fourth idea you will thank yourself.\n\n**Rules that save your time:**\n\n- **One change at a time.** When it did not help, put it back as it was before the next one.\n- **Doubt what you are sure of.** “Of course the list is not empty.” Print its length. Half of all mistakes are there.\n- **Are you changing the file that you run?** Put in a line that prints `HERE`. If it does not show, you are in another file, or you did not save.\n- **An hour without progress?** Get up. Explain the problem aloud to anybody, even to your coffee cup. While you say “and then the value comes in here…” you hear the mistake.'),
      `const settings = JSON.parse('{"freeFrom": "200", "fee": 25}');
const fee = goods => goods >= settings.freeFrom ? 0 : settings.fee;
const toPay = list => {
  const goods = list.reduce((sum, item) => sum + item.price, "");
  return goods + fee(goods);
};
const cart = [{ price: 92 }, { price: 35 }];
console.log("the symptom:", JSON.stringify(toPay(cart)), "| by hand:", 92 + 35 + 25);

const ask = (guess, yes) => console.log(yes ? "YES" : "no ", guess);
ask("the fee is a text", typeof settings.fee === "string");
ask("a price is a text", cart.some(item => typeof item.price === "string"));
ask("the sum of the goods is a text", typeof cart.reduce((sum, item) => sum + item.price, "") === "string");

const repaired = list => {
  const goods = list.reduce((sum, item) => sum + item.price, 0);
  return goods + fee(goods);
};
console.log("with one change:", repaired(cart));`,
      B('في الطريق وجدت أن `freeFrom` نص. ليس سبب **هذا** الخطأ، لأن `>=` تحوّله. لا تصلحه الآن في التغيير نفسه! اكتبه في قائمة، وأكمل ما بدأت. إصلاحان معاً يعنيان أنك لا تعرف أيهما نفع.', 'On the way you found that `freeFrom` is a text. It is not the reason of **this** mistake, as the `>=` changes it. Do not repair it now, in the same change! Write it on a list, and finish what you began. Two repairs together mean that you do not know which of them helped.'), { run: 'js' }),
    L(B('اطبع بذكاء', 'Print cleverly'),
      B('‏`console.log(x)` تكفي كثيراً. لكن في `console` أدوات أحسن، وكلها هنا وفي Node:\n\n| تريد | تكتب |\n|---|---|\n| القيمة مع اسمها | `console.log({ goods, fee })` |\n| قائمة سجلات، بأعمدة تختارها | `console.table(list, ["id", "total"])` |\n| كم مرة وصلنا إلى هنا؟ | `console.count("fee")` |\n| كم استغرق؟ | `console.time("read")` … `console.timeEnd("read")` |\n| من نادى هذه الدالة؟ | `console.trace()` |\n| اطبع فقط إذا كُسرت القاعدة | `console.assert(total >= 0, "below zero", order)` |\n| اجمع سطوراً تحت عنوان | `console.group("order 7")` … `console.groupEnd()` |\n\nالقوسان المعقوفان في السطر الأول حيلة صغيرة من الأسبوع الخامس، وتغنيك عن كتابة الأسماء مرتين.\n\n**ما الذي يفسد الطباعة؟**\n\n- **كثيرة:** ألف سطر لا يقرؤها أحد. اطبع ما يخالف فقط: `if (order.id === 342)`.\n- **بلا عنوان:** `undefined` وحدها في الشاشة. من أي سطر هي؟\n- **متأخرة:** السجل الذي يتغير بعد الطباعة. في المتصفح قد تفتحه فترى حالته **الآن**، لا وقت الطباعة. اطبع نسخة: `structuredClone(order)`.\n\n**وأزلها حين تنتهي.** ضع في كل سطر مؤقت علامة واحدة، مثل `// DEBUG`، ثم ابحث عنها قبل الحفظ.',
        '`console.log(x)` is often enough. But `console` has better tools, and all of them are here and in Node:\n\n| You want | You write |\n|---|---|\n| the value with its name | `console.log({ goods, fee })` |\n| a list of records, with the columns you choose | `console.table(list, ["id", "total"])` |\n| how many times did we get here? | `console.count("fee")` |\n| how long did it take? | `console.time("read")` … `console.timeEnd("read")` |\n| who called this function? | `console.trace()` |\n| print only when the rule is broken | `console.assert(total >= 0, "below zero", order)` |\n| put lines together under a title | `console.group("order 7")` … `console.groupEnd()` |\n\nThe braces in the first line are a small trick from week 5, and you do not have to write the names twice.\n\n**What spoils printing?**\n\n- **Too much of it:** nobody reads a thousand lines. Print only what breaks the rule: `if (order.id === 342)`.\n- **No title:** an `undefined` alone on the screen. From which line is it?\n- **Too late:** a record that changes after it was printed. In a browser you may open it and see how it is **now**, and not when it was printed. Print a copy: `structuredClone(order)`.\n\n**And take it away when you are done.** Put one mark on each line that is only for now, like `// DEBUG`, and search for it before you save.'),
      `const orders = [
  { id: 7, name: "Reem", city: "RYD", bags: 2, price: 92, note: "call before" },
  { id: 8, name: "Fahad", city: "JED", bags: 1, price: -110, note: "" },
  { id: 9, name: "Maha", city: "RYD", bags: 3, price: 92, note: "" },
];
const totalOf = order => {
  console.count("totalOf");
  const total = order.bags * order.price;
  console.assert(total >= 0, "below zero in order", order.id);
  return total;
};
const rows = orders.map(order => ({ ...order, total: totalOf(order) }));
console.table(rows, ["id", "city", "total"]);

const goods = rows[0].total, fee = 25;
console.log({ goods, fee });

console.group("order 7");
console.log("bags", orders[0].bags);
console.log("price", orders[0].price);
console.groupEnd();
console.log("back outside");`,
      B('‏`console.assert` لا توقف البرنامج. تطبع وتكمل. هي عين تراقب في أثناء البحث، وليست فحصاً يحمي المتجر. للحماية `throw`.', '`console.assert` does not stop the program. It prints, and goes on. It is an eye that watches while you search, and no check that protects the shop. For protection there is `throw`.'), { run: 'js' }),
    L(B('أصلح، ثم أثبت', 'Repair, and then prove it'),
      B('وجدت السبب. لا تسرع. خمس خطوات تفصل بين «أظن أنه صلح» و«صلح»:\n\n1. **اكتب حالة تفشل الآن.** السطر الصغير من أول اليوم صار حالة في الجدول. شغّله وشاهده يفشل.\n2. **أصلح السبب، لا العرض.** لماذا كانت الرسوم نصاً؟ من ملف الإعدادات. حوّلها **هناك**، مرة واحدة، عند القراءة.\n3. **شغّل الحالة:** نجحت.\n4. **شغّل كل الحالات القديمة:** لم ينكسر غيرها.\n5. **ابحث عن إخوتها:** الخطأ نفسه قد يكون في مكان آخر. إذا كانت الرسوم تأتي نصاً، فماذا عن `freeFrom`؟\n\nالحالة تبقى إلى الأبد. لماذا؟ لأن الأخطاء **تعود**: بعد ستة أشهر يعيد أحدهم كتابة القراءة وينسى التحويل. يومها تفشل حالتك في ثانية، بدل أن يكتشفها عميل.\n\nوالفرق بين السبب والعرض يستحق ورقة. اسأل «لماذا؟» مرتين أو ثلاثاً:\n\n- المجموع خاطئ. لماذا؟ الرسوم نص.\n- لماذا؟ الملف يكتبها بين علامتي تنصيص.\n- لماذا لم ننتبه؟ لا أحد يفحص الملف عند قراءته. **هنا الإصلاح.**',
        'You found the reason. Do not hurry. Five steps lie between “I think it is repaired” and “it is repaired”:\n\n1. **Write a case that fails now.** The small line from the start of today becomes a case in the table. Run it, and see it fail.\n2. **Repair the reason, and not the symptom.** Why was the fee a text? It came from the file of settings. Change it **there**, once, when it is read.\n3. **Run the case:** it passes.\n4. **Run all the old cases:** nothing else broke.\n5. **Look for its brothers:** the same mistake may be in another place. If the fee comes as a text, what about `freeFrom`?\n\nThe case stays for ever. Why? Because mistakes **come back**: in six months somebody writes the reading again, and forgets to change the text. On that day your case fails within a second, and no customer has to find it.\n\nThe difference between a reason and a symptom is worth a piece of paper. Ask “why?” two or three times:\n\n- The total is wrong. Why? The fee is a text.\n- Why? The file has it in quotes.\n- Why did we not notice? Nobody checks the file when it is read. **Here is the repair.**'),
      `const cases = [
  ["a normal order", { goods: 100, fee: 25 }, 125],
  ["free delivery", { goods: 300, fee: 0 }, 300],
  ["BUG of 2 January: the fee came as a text", { goods: 100, fee: "25" }, 125],
  ["its brother: the goods came as a text", { goods: "100", fee: 25 }, 125],
];
const check = (name, toPay) => {
  const bad = cases.filter(([, order, want]) => toPay(order) !== want);
  console.log(\`\${name}: \${cases.length - bad.length} of \${cases.length}\`);
  for (const [title, order, want] of bad) console.log(\`  x \${title}: wanted \${want}, got \${JSON.stringify(toPay(order))}\`);
};
check("before", order => order.goods + order.fee);
check("only the symptom", order => parseFloat(order.goods + order.fee));
check("the reason", order => {
  const { goods, fee } = { goods: Number(order.goods), fee: Number(order.fee) };
  return goods + fee;
});`,
      B('الإصلاح الأوسط حوّل **الجواب** إلى رقم، فصار `10025` رقماً بدل نص. اختفى العرض الذي في البلاغ («يظهر نص»)، وبقي المال خاطئاً. لهذا في كل حالة رقم منتظر، لا «لا يظهر خطأ».', 'The repair in the middle turned **the answer** into a number, so `10025` is now a number and not a text. The symptom of the report (“a text shows”) is gone, and the money is still wrong. That is why each case has an expected number, and not “no error shows”.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول غيّر الدالة حتى لا يخالف أي طلب القاعدة. ما القرار الذي احتجت إليه؟', 'In the first example change the function so that no order breaks the rule. Which decision did you need?', 'ماذا يعني رمز بلا نسبة؟ صفر خصم، أو رفض الطلب. اسأل هدى.', 'What does a code without a percentage mean? No discount, or an order that is refused. Ask Huda.'),
    P('في المثال الثاني ضع السعر الناقص في الطلب 1 ثم في الطلب 500. هل يتغير عدد التجارب كثيراً؟', 'In the second example put the missing price into order 1, and then into order 500. Does the number of tries change much?', 'لا. يبقى نحو تسعة أو عشرة.', 'No. It stays at about nine or ten.'),
    P('في المثال الثالث اكتب سؤالاً رابعاً يكشف أن `freeFrom` نص.', 'In the third example write a fourth question that finds that `freeFrom` is a text.', '‏`ask("freeFrom is a text", typeof settings.freeFrom === "string")` تقول YES.', '`ask("freeFrom is a text", typeof settings.freeFrom === "string")` says YES.'),
    P('في المثال الرابع أضف `console.time` حول سطر `rows`.', 'In the fourth example put a `console.time` around the line of `rows`.', 'يظهر وقت أقل من بضعة أجزاء من ألف، ويتغير كل مرة.', 'A time of less than a few milliseconds shows, and it changes each time.'),
    P('في المثال الخامس أضف حالة: البضاعة `""`. ماذا تقول؟ وهل هذا ما تريده؟', 'In the fifth example add a case with the goods `""`. What does it say? And is that what you want?', '‏`Number("")` صفر، فيدفع العميل الرسوم فقط. غالباً تريد رفضاً.', '`Number("")` is zero, so the customer pays only the fee. Mostly you want it refused.'),
    P('افتح أقدم برنامج كتبته، وابحث فيه عن طباعات نسيتها. احذفها.', 'Open the oldest program that you wrote, and look for prints that you forgot. Remove them.', 'ما بقي يجب أن يكون للمستخدم، لا لك.', 'What is left should be for the user, and not for you.')
  ],
  drills: [
    D(B('اكتب `findBroken(list, isGood)`: أول عنصر لا يحقق القاعدة أو يرمي خطأ، أو `null`.', 'Write `findBroken(list, isGood)`: the first element that breaks the rule or throws an error, or `null`.'),
      `function findBroken(list, isGood) {
  return list.find(x => !isGood(x)) ?? null;
}`,
      { test: `expect(findBroken([1, 2, -3, -4], n => n > 0), -3, 'below zero')
expect(findBroken([{ a: { b: 1 } }, {}], o => o.a.b === 1), {}, 'the rule throws')
expect(findBroken([1], n => n > 0), null, 'all good')` },
      [B('الخطأ داخل السؤال يعني أن العنصر مكسور أيضاً.', 'An error in the question means that the element is broken too.'), B('حلقة فيها `try { if (!isGood(x)) return x; } catch { return x; }`', 'A loop with `try { if (!isGood(x)) return x; } catch { return x; }`')],
      `function findBroken(list, isGood) {
  for (const x of list) {
    try {
      if (!isGood(x)) return x;
    } catch {
      return x;
    }
  }
  return null;
}`),
    D(B('اكتب `firstBad(n, isBad)` بالقسمة على اثنين: النسخ من 1 إلى n، وبعد أول نسخة مكسورة كل ما بعدها مكسور. 20 سؤالاً على الأكثر لمليون نسخة.', 'Write `firstBad(n, isBad)` by halving: versions 1 to n, and after the first broken one all are broken. At most 20 questions for a million versions.'),
      `function firstBad(n, isBad) {
  for (let v = 1; v <= n; v++) {
    if (isBad(v)) return v;
  }
}`,
      { test: `let asked = 0
const from = first => v => { asked += 1; return v >= first; }
expect(firstBad(10, from(7)), 7, '7 of 10')
expect(firstBad(10, from(1)), 1, 'the first')
expect(firstBad(10, from(10)), 10, 'the last')
asked = 0
expect(firstBad(1000000, from(654321)), 654321, 'a million')
assert(asked <= 20, 'it asked ' + asked + ' times, and 20 are enough')` },
      [B('احتفظ بطرفين: `low` و`high`، واسأل عن الأوسط.', 'Keep two ends, `low` and `high`, and ask about the middle.'), B('مكسورة؟ `high = mid`. سليمة؟ `low = mid + 1`. وتنتهي حين يلتقيان.', 'Broken? `high = mid`. Fine? `low = mid + 1`. It ends when they meet.')],
      `function firstBad(n, isBad) {
  let low = 1, high = n;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (isBad(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}`),
    D(B('في الدالة خطأ واحد. جِد حالة تكشفه، ثم أصلحه: خصم 10٪ من 200، و15٪ من 500.', 'There is one mistake in the function. Find a case that shows it, and repair it: 10% from 200, and 15% from 500.'),
      `function discount(sum) {
  if (sum >= 200) return sum * 0.1;
  if (sum >= 500) return sum * 0.15;
  return 0;
}`,
      { test: `expect(discount(100), 0, '100')
expect(discount(200), 20, '200')
expect(discount(400), 40, '400')
expect(discount(600), 90, '600')` },
      [B('أي سطر لا يعمل أبداً؟', 'Which line never runs?'), B('السؤال عن 500 يأتي أولاً.', 'The question about 500 comes first.')],
      `function discount(sum) {
  if (sum >= 500) return sum * 0.15;
  if (sum >= 200) return sum * 0.1;
  return 0;
}`),
    D(B('خطآن في `summary`. لا تغيّر إلا ما يلزم: المجموع بلا الملغاة، و`count` عددها بلا الملغاة.', 'There are two mistakes in `summary`. Change only what you must: the sum without the cancelled ones, and `count` how many there are without them.'),
      `function summary(orders) {
  const open = orders.filter(o => o.status = 'paid');
  const sum = open.reduce((t, o) => t + o.total, 0);
  return { count: orders.length, sum };
}`,
      { test: `const list = [{ status: 'paid', total: 100 }, { status: 'cancelled', total: 50 }, { status: 'new', total: 10 }]
expect(summary(list), { count: 2, sum: 110 }, 'one is cancelled')
expect(list[1].status, 'cancelled', 'the original')` },
      [B('‏`=` واحدة تضع ولا تسأل. والمطلوب: كل ما ليس ملغى.', 'A single `=` puts in, and does not ask. And what is wanted is all that is not cancelled.'), B('‏`o.status !== \'cancelled\'` و`open.length`', '`o.status !== \'cancelled\'` and `open.length`')],
      `function summary(orders) {
  const open = orders.filter(o => o.status !== 'cancelled');
  const sum = open.reduce((t, o) => t + o.total, 0);
  return { count: open.length, sum };
}`),
    D(B('الدالة تعمل في أول نداء وتخطئ في الثاني. أصلحها بلا أن تغيّر ما تعيده.', 'The function works for the first call, and is wrong for the second. Repair it without changing what it gives back.'),
      `const seen = [];
function unique(list) {
  for (const x of list) {
    if (!seen.includes(x)) seen.push(x);
  }
  return seen;
}`,
      { test: `expect(unique([1, 1, 2]), [1, 2], 'the first call')
expect(unique([5]), [5], 'the second call')
expect(unique([1]), [1], 'the third call')` },
      [B('ما الذي بقي من النداء السابق؟', 'What was left from the call before?'), B('انقل `const seen = []` إلى داخل الدالة.', 'Move the `const seen = []` into the function.')],
      `function unique(list) {
  const seen = [];
  for (const x of list) {
    if (!seen.includes(x)) seen.push(x);
  }
  return seen;
}`)
  ],
  code: [
    C(B('ورقة الصيد: اطبعها، أو انسخها إلى ملف', 'The hunting sheet: print it, or copy it into a file'), `SHOWS EACH TIME:  the one line that gives the mistake: ______________________
SMALLEST DATA:    the record that is enough: ______________________

GUESS 1:  I think that ______________________
ASK:      if so, this prints ____________ :  console.log(____________)
ANSWER:   yes / no

GUESS 2:  ...

REASON (why? why? why?): ______________________
CASE that fails before the repair: ______________________
REPAIR, one change: ______________________
ALL the cases pass: [ ]      The DEBUG lines are gone: [ ]
ITS BROTHERS, other places with the same mistake: ______________________
SEEN ON THE WAY, for later: ______________________`, { show: 1, lang: 'text' })
  ],
  words: [
    W('reproduce', 'أعاد إظهار الخطأ متى شاء', 'to make a mistake happen again when you want', 'Reproduce it before you repair it.'),
    W('hypothesis', 'تخمين تستطيع أن تفحصه', 'a guess that you can check', 'My hypothesis is that the fee is a text.'),
    W('isolate', 'عزل السبب عن غيره', 'to keep the reason apart from all else', 'Isolate the broken record.'),
    W('debug', 'بحث عن الخطأ وأصلحه', 'to find a mistake and repair it', 'It took an hour to debug the report.'),
    W('evidence', 'دليل', 'what shows that something is true', 'Print it, we need evidence.'),
    W('regression', 'خطأ عاد بعد إصلاحه', 'a mistake that came back after its repair', 'A case in the table prevents a regression.')
  ],
  read: [
    R('MDN: console', 'https://developer.mozilla.org/en-US/docs/Web/API/console', 'كل أدوات `console` بأمثلة، ومنها `table` و`group`.', 'All the tools of `console` with examples, `table` and `group` too.'),
    R('Node.js: Debugging', 'https://nodejs.org/en/learn/getting-started/debugging', 'نظرة على ما تتعلمه غداً: أن توقف البرنامج وتنظر في داخله.', 'A look at what you learn tomorrow: to stop a program and look inside.')
  ],
  challenge: B('اطلب من صديق، أو من مساعد الذكاء الاصطناعي، أن يضع خطأً واحداً في برنامج لك دون أن يقول أين. املأ ورقة الصيد كاملة قبل أن تغيّر أي سطر. كم تخميناً احتجت؟ وهل كان التخمين الأول صحيحاً؟',
        'Ask a friend, or an AI assistant, to put one mistake into a program of yours, and not to say where. Fill in the whole hunting sheet before you change a line. How many guesses did you need? Was the first one right?'),
  quiz: [
    T(B('نسخ من 1 إلى 64، وواحدة منها أول مكسورة. كم سؤالاً يكفي بالقسمة على اثنين؟ اكتب الرقم.', 'There are versions 1 to 64, and one of them is the first broken one. How many questions are enough by halving? Write the number.'), ['6', 'six'], B('64 ثم 32 ثم 16 ثم 8 ثم 4 ثم 2 ثم 1: ست مرات.', '64, then 32, 16, 8, 4, 2 and 1: that is six times.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst goods = 100, fee = "25";\nconsole.log(typeof (goods + fee), goods - fee);\n```', 'What does this code print?\n\n```js\nconst goods = 100, fee = "25";\nconsole.log(typeof (goods + fee), goods - fee);\n```'), ['string 75'], B('الجمع يلصق والطرح يحسب. لهذا يظهر الخطأ في مكان دون آخر.', 'Adding glues and subtracting works it out. That is why the mistake shows in one place and not in another.'), {}),
    T(B('أي أداة من `console` تقول كم مرة وصلنا إلى هذا السطر؟ اكتب اسمها فقط.', 'Which tool of `console` says how many times we got to this line? Write only its name.'), ['count', 'console.count', 'console.count()', 'count()'], B('‏`console.count("fee")` تطبع `fee: 1` ثم `fee: 2` وهكذا.', '`console.count("fee")` prints `fee: 1`, then `fee: 2`, and so on.'), {}),
    Q(B('البلاغ يقول «أحياناً». ما أول عمل؟', 'The report says “sometimes”. What do you do first?'), [
      B('جملة تُظهره كل مرة', 'find a line that shows it each time'),
      B('إصلاح السطر الأقرب إلى الشك', 'repair the line that you suspect most'),
      B('إعادة كتابة الدالة من أولها', 'write the function again from its start'),
      B('انتظار بلاغ ثانٍ', 'wait for a second report')
    ], B('بلا ذلك لن تعرف هل أصلحته أم أنه لم يحدث هذه المرة.', 'Without that you will not know if you repaired it, or if it only did not happen this time.')),
    Q(B('عشر خطوات، والأولى سليمة والأخيرة فاسدة. أين تطبع أولاً؟', 'There are ten steps. The first is good and the last is bad. Where do you print first?'), [
      B('عند الخامسة', 'at the fifth'),
      B('عند الثانية', 'at the second'),
      B('عند التاسعة', 'at the ninth'),
      B('عند العشر كلها معاً', 'at all ten of them at once')
    ], B('سؤال واحد في الوسط يحذف نصف الخطوات، أياً كان الجواب.', 'One question in the middle removes half of the steps, whatever the answer is.')),
    Q(B('غيّرت سطراً ولم يختفِ الخطأ. ماذا تفعل به قبل الفكرة التالية؟', 'You changed a line, and the mistake is still there. What do you do with that change before the next idea?'), [
      B('تعيده كما كان', 'put it back as it was'),
      B('تتركه، فقد ينفع', 'leave it, it may help'),
      B('تكتب فوقه تعليقاً', 'put a comment above it'),
      B('تضيف إليه تغييراً آخر', 'add another change to it')
    ], B('وإلا جمعت سبعة تغييرات، ولا تعرف أيها صنع الفرق.', 'If not, you collect seven changes, and do not know which of them made the difference.')),
    Q(B('المجموع `"12725"` والمطلوب 152. أصلحه أحدهم بـ`Number(toPay)`. ما رأيك؟', 'The total is `"12725"`, and 152 is wanted. Somebody repairs it with `Number(toPay)`. What do you think?'), [
      B('صار رقماً وبقي خاطئاً', 'it is a number now, and still wrong'),
      B('إصلاح صحيح وقصير', 'a right repair, and a short one'),
      B('يحتاج إلى `try` حوله', 'it needs a `try` around it'),
      B('يصلح السبب ويترك العرض', 'it repairs the reason, not the symptom')
    ], B('العرض اختفى، والجمع ما زال يلصق. حوّل كل قيمة قبل الجمع.', 'The symptom is gone, and the adding still glues. Change each value before you add.')),
    Q(B('لماذا تبقى حالة الخطأ في الجدول بعد الإصلاح؟', 'Why does the case of the mistake stay in the table after the repair?'), [
      B('لأن الأخطاء تعود', 'because mistakes come back'),
      B('لأن الجدول لا يُحذف منه', 'because nothing leaves a table'),
      B('لتكون ذكرى لمن أصلح', 'as a memory of who repaired it'),
      B('حتى يزيد عدد الحالات', 'so that there are more cases')
    ], B('يوم يعيد أحد كتابة الكود تفشل في ثانية، قبل أي عميل.', 'On the day when somebody rewrites the code it fails within a second, before any customer.')),
    O(B('رتّب الصيد من البلاغ إلى النهاية:', 'Put the hunt in order, from the report to the end.'), [
      B('أظهر الخطأ كل مرة بسطر واحد', 'show the mistake each time, with one line'),
      B('صغّر البيانات حتى سجل واحد', 'make the data small, down to one record'),
      B('خمّن واسأل حتى تجد السبب', 'guess and ask until you find the reason'),
      B('اكتب حالة تفشل', 'write a case that fails'),
      B('أصلح وشغّل كل الحالات', 'repair, and run all the cases')
    ], B('الحالة قبل الإصلاح، وإلا فلن تعرف أنها كانت ستكشفه.', 'The case comes before the repair, or you will not know that it would have found it.'))
  ]
};
