// JavaScript week 28, day 5 — code that others understand: refactoring with a net, names and comments, when to leave things apart, folders by subject and a README that runs, decisions and releases.
// Checked 2027-01-02: the examples ran in the page; `npm version`, `git tag` and `git describe` were run with npm 11.19 and Git 2.56 in a practice repository.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كود يفهمه غيرك', 'Code that others understand'),
  goal: B('ترتّب كوداً قديماً دون أن يتغير ما يفعله، وتختار أسماء تجيب عن الأسئلة، وتعرف متى تترك المتشابهين منفصلين، وتكتب README يعمل وقراراً يُفهم بعد سنة.',
        'You tidy old code without changing what it does, choose names that answer questions, know when to leave things that look alike apart, and write a README that works and a decision that can be understood a year later.'),
  learn: [
    L(B('رتّب الكود وتحتك شبكة', 'Tidy the code, with a net under you'),
      B('دالة السعر في المثال تعمل. ولا أحد يجرؤ على لمسها. فيها أربع علامات يسميها الناس **روائح** (code smells): ليست أخطاء، لكنها تقول: هنا سيقع الخطأ القادم.\n\n| الرائحة | لماذا تتعب؟ | العلاج |\n|---|---|---|\n| أرقام بلا اسم: ‏`20000` و`1500` | ما هي؟ وهل الثانية هي الأولى نفسها؟ | `const FREE_FROM = 20000` |\n| ‏`if` داخل `if` داخل `if` | تحمل أربعة شروط في رأسك | اخرج مبكراً (الأسبوع 3) |\n| متغير يتغير معناه: ‏`p` | بضاعة؟ أم بضاعة مع توصيل؟ | اسم لكل شيء |\n| دالة تفعل خمسة أشياء | لا تستطيع أن تختبر واحداً | دالة لكل شيء |\n\n**إعادة الترتيب** (refactoring): تغيّر **شكل** الكود، و**سلوكه** كما هو تماماً. فكيف تعرف أنه كما هو؟ لا بعينك، بل **بشبكة**:\n\n1. اكتب اختبارات تصف ما يفعله الآن، حتى الغريب منه. أو قارن القديم والجديد على مئات الحالات، كما في المثال.\n2. خطوة صغيرة واحدة. شغّل. صورة commit.\n3. ثم التالية.\n\nشغّل المثال. الدالة الجديدة أجمل، وتبدو مطابقة. والمقارنة وجدت **حالات مختلفة**: كلها حين يكون العدد غير موجود. فـ`bags > 0` مع `undefined` تعطي «لا»، و`bags <= 0` تعطي «لا» أيضاً! ليست إحداهما عكس الأخرى. والقديمة تعيد 0، والجديدة `NaN`.\n\nووجدنا شيئاً غريباً في القديمة أيضاً: لو صار الكيس بـ25 ريالاً، فعضو يشتري 8 أكياس (200 ريال) تنزله الهدية إلى 185، **فيدفع التوصيل**. هل هذا مقصود؟ **لا تصلحه الآن.** الترتيب في commit، والسؤال لهدى، والإصلاح في commit آخر.',
        'The price function in the example works. And nobody dares to touch it. It has four signs that people call **code smells**: they are not mistakes, but they say: this is where the next mistake will happen.\n\n| The smell | Why is it tiring? | The cure |\n|---|---|---|\n| numbers without a name: `20000` and `1500` | what are they? And is the second 20000 the same as the first? | `const FREE_FROM = 20000` |\n| an `if` in an `if` in an `if` | you carry four conditions in your head | leave early (week 3) |\n| a variable that changes its meaning: `p` | the goods? Or the goods with delivery? | a name for each thing |\n| a function that does five things | you cannot test one of them | a function for each |\n\n**Refactoring** means: you change the **shape** of the code, and its **behaviour** stays exactly as it was. How do you know that it did? Not with your eyes, but with **a net**:\n\n1. Write tests that describe what it does now, the strange parts included. Or compare the old and the new on hundreds of cases, as in the example.\n2. One small step. Run. A commit.\n3. Then the next one.\n\nRun the example. The new function is nicer, and looks the same. And the comparison found **cases that differ**: all of them when the number of bags is missing. `bags > 0` with `undefined` is a “no”, and `bags <= 0` is a “no” as well! Neither is the opposite of the other. The old one returns 0, and the new one `NaN`.\n\nWe also found something strange in the old one: if a bag cost 25 riyals, a member who buys 8 of them (200 riyals) is taken down to 185 by the gift, **and then pays for delivery**. Is that on purpose? **Do not repair it now.** The tidying goes into one commit, the question goes to Huda, and the repair into another commit.'),
      `function old(bags, member, city) {
  let p = 0;
  if (bags > 0) {
    if (bags >= 10) { p = Math.round(bags * 2800 * 0.9); } else { p = bags * 2800; }
    if (member) { if (p >= 20000) { p = p - 1500; } }
    if (city === "Riyadh") { if (p < 20000) { p = p + 2000; } } else { p = p + 3500; }
  }
  return p;
}

const BAG = 2800, MANY = 10, FREE_FROM = 20000, GIFT = 1500;          // halalas, and bags
const DELIVERY = { inRiyadh: 2000, elsewhere: 3500 };

function price(bags, member, city) {
  if (bags <= 0) return 0;
  const goods = bags >= MANY ? Math.round(bags * BAG * 0.9) : bags * BAG;
  const sum = member && goods >= FREE_FROM ? goods - GIFT : goods;
  if (city !== "Riyadh") return sum + DELIVERY.elsewhere;
  return sum < FREE_FROM ? sum + DELIVERY.inRiyadh : sum;
}

let compared = 0;
const different = [];
for (const bags of [undefined, -1, 0, 1, 7, 8, 9, 10, 11, 50])
  for (const member of [true, false])
    for (const city of ["Riyadh", "Jeddah", undefined]) {
      compared++;
      if (!Object.is(old(bags, member, city), price(bags, member, city))) different.push([bags, member, city, old(bags, member, city), price(bags, member, city)]);
    }
console.log("compared:", compared, "different:", different.length);
console.log("the first:", different[0]);`,
      B('رتّب عمر دالة الفاتورة وأصلح فيها شيئاً غريباً في الطريق. كان الغريب اتفاقاً مع أكبر زبون، مكتوباً في عقد.', 'Omar tidied the invoice function, and repaired something strange on the way. The strange thing was an agreement with the biggest customer, written in a contract.'), { run: 'js' }),
    L(B('الاسم والتعليق', 'The name and the comment'),
      B('تكتب الكود مرة، ويُقرأ عشرات المرات. والقارئ غالباً أنت، وقد نسيت.\n\n**الاسم يجيب عن سؤال القارئ:**\n\n| بدل | اكتب | لأن |\n|---|---|---|\n| `data`، `info`، `tmp` | `lateOrders` | كل شيء «بيانات» |\n| `flag` | `isPaid`، `hasCoupon` | يُقرأ سؤالاً جوابه نعم أو لا |\n| `time = 30` | `timeoutSeconds = 30` | الوحدة في الاسم. 30 ماذا؟ |\n| `price` | `priceHalalas` | هذا وحده يمنع خطأ الأسبوع الماضي |\n| `process()` | `sendReceipts()` | ماذا يحدث إن ناديتها؟ |\n\n**وإن لم تجد اسماً واضحاً**، فغالباً الدالة تفعل شيئين. الاسم الصعب رسالة من الكود.\n\n**والتعليق يقول لماذا، لا ماذا.**\n\n```js\ni++;                            // زد i بواحد                 <- احذفه\nawait wait(1100);               // شركة الرسائل تقبل رسالة واحدة في الثانية، والوثيقة تقول «نحو ثانية»\n```\n\nالأول يعيد الكود. والثاني لا يستطيع أحد أن يعرفه من الكود، ومن يحذف السطر سيعرف ماذا يكسر.\n\n**وتعليق يكذب أسوأ من لا شيء.** الكود يتغير، والتعليق لا يشتكي. لذلك: اسم أولاً، ثم اختبار، ثم تعليق إن بقي شيء لا يُقال بهما.\n\n**و`TODO`؟** اكتب معها من ومتى: ‏`// TODO (Sara, after Ramadan): one message for both branches`. و`TODO` وحدها تعيش إلى الأبد.\n\nالمثال دالتان تفعلان الشيء نفسه. اقرأ الأولى وحاول أن تقول ماذا تفعل قبل أن تنظر إلى الثانية.',
        'You write code once, and it is read dozens of times. The reader is usually you, and you have forgotten.\n\n**A name answers the reader\'s question:**\n\n| In place of | Write | Because |\n|---|---|---|\n| `data`, `info`, `tmp` | `lateOrders` | everything is “data” |\n| `flag` | `isPaid`, `hasCoupon` | it reads as a question with a yes or a no |\n| `time = 30` | `timeoutSeconds = 30` | the unit is in the name. 30 of what? |\n| `price` | `priceHalalas` | this alone prevents last week\'s mistake |\n| `process()` | `sendReceipts()` | what will happen if I call it? |\n\n**And if you cannot find a clear name**, the function probably does two things. A difficult name is a message from the code.\n\n**And the comment says why, and not what.**\n\n```js\ni++;                            // add one to i                <- delete it\nawait wait(1100);               // the message company takes one a second, and its page says “about a second”\n```\n\nThe first one repeats the code. The second says what nobody can learn from the code, and whoever deletes the line will know what breaks.\n\n**And a comment that lies is worse than none.** The code changes, and the comment does not complain. So: first a name, then a test, and then a comment, if something is left that those two cannot say.\n\n**And `TODO`?** Write who and when with it: `// TODO (Sara, after Ramadan): one message for both branches`. A plain `TODO` lives for ever.\n\nIn the example there are two functions that do the same. Read the first, and try to say what it does before you look at the second.'),
      `function check(d, t) {
  const r = [];
  for (const x of d) {
    if (x.s === 2 && !x.f && t - x.d > 172800000) r.push(x.i);      // check x
  }
  return r;
}

const DAY = 24 * 60 * 60 * 1000;
const STATUS = { new: 1, paid: 2, sent: 3 };

function lateOrderIds(orders, now) {
  const isLate = (order) => now - order.paidAt > 2 * DAY;           // Huda promises “within two days” on the site
  return orders
    .filter((order) => order.status === STATUS.paid && !order.isPickup && isLate(order))
    .map((order) => order.id);
}

const now = Date.parse("2027-01-10T09:00:00Z");
console.log(check([{ i: "MK-1042", s: 2, f: false, d: now - 3 * DAY }], now));
console.log(lateOrderIds([{ id: "MK-1042", status: STATUS.paid, isPickup: false, paidAt: now - 3 * DAY }], now));`,
      B('قال التعليق: «الضريبة 5%»، والكود يحسب 15%. صدّق المحاسب الجديد التعليق، وأرسل تقرير ربع سنة كامل.', 'The comment said “the tax is 5%”, and the code took 15%. The new accountant believed the comment, and sent the report for a whole quarter.'), { run: 'js' }),
    L(B('متى تترك الشيئين منفصلين؟', 'When do you leave two things apart?'),
      B('تعلمت ألا تكتب الشيء مرتين. وهذا صحيح لـ**المعرفة** الواحدة: نسبة الضريبة في مكان واحد، لأنها إن تغيرت تغيرت في كل مكان.\n\nلكن سطرين **متشابهين** ليسا دائماً معرفة واحدة. في المثال:\n\n- الطلب يُقبل إن كان بين 1 و50 كيساً، لأن السيارة صغيرة.\n- والهدية تُقبل إن كانت بين 1 و50 حرفاً، لأن البطاقة صغيرة.\n\nالكود نفسه. دمجهما سامي في `between1and50`. ثم اشترت هدى سيارة أكبر، وصار الحد 80، **فصارت البطاقة تقبل 80 حرفاً** وتُطبع ناقصة.\n\nالسؤال الصحيح ليس «هل يتشابهان؟» بل **«هل يتغيران للسبب نفسه؟»**\n\n**وعلامة الدمج الخاطئ:** دالة مشتركة تكبر فيها الخيارات: ‏`show(order, true, false, true)`. كل مستعمل جديد أضاف `if`. فكّها إلى دالتين واضحتين.\n\n**وقاعدة سهلة: انتظر الثالثة.** المرة الأولى اكتبها. والثانية انسخها ولاحظ. والثالثة عرفت الآن ما المشترك فعلاً، فاجمعه. النسختان تُجمعان في عشر دقائق، والجمع الخاطئ يُفك في أسبوع.\n\n**ومتى لا ترتّب أصلاً؟** كود قبيح لا يلمسه أحد ولا يتغير: اتركه. رتّب ما ستغيّره **اليوم**، قبل أن تغيّره.',
        'You have learned not to write a thing twice. That is right for a single **piece of knowledge**: the rate of the tax in one place, as when it changes, it changes everywhere.\n\nBut two lines that **look alike** are not always one piece of knowledge. In the example:\n\n- An order is accepted if it is between 1 and 50 bags, as the car is small.\n- A gift message is accepted if it is between 1 and 50 letters, as the card is small.\n\nThe same code. Sami joined them in `between1and50`. Then Huda bought a bigger car, the limit became 80, **and the card accepted 80 letters**, and was printed with its end missing.\n\nThe right question is not “do they look alike?” but **“do they change for the same reason?”**\n\n**And the sign of a wrong joining:** a shared function whose options keep growing: `show(order, true, false, true)`. Each new user of it has added an `if`. Take it apart into two clear functions.\n\n**And an easy rule: wait for the third.** The first time, write it. The second time, copy it and take note. The third time you know what is really shared, so bring it together. Two copies are joined in ten minutes, and a wrong joining is taken apart in a week.\n\n**And when do you not tidy at all?** Ugly code that nobody touches and that does not change: leave it. Tidy what you are going to change **today**, before you change it.'),
      `// Sami: “it is the same code, so let us write it once”
let limit = 50;
const between1and50 = (n) => n >= 1 && n <= limit;

limit = 80;                                                    // a bigger car
console.log("60 bags:", between1and50(60));                    // right
console.log("a card with 60 letters:", between1and50(60));     // and the printer cuts it at 50

// two facts, two names: each changes when its own reason changes
const BAGS_IN_THE_CAR = 80;
const LETTERS_ON_THE_CARD = 50;
const fitsTheCar = (bags) => bags >= 1 && bags <= BAGS_IN_THE_CAR;
const fitsTheCard = (text) => text.length >= 1 && text.length <= LETTERS_ON_THE_CARD;
console.log("60 bags:", fitsTheCar(60), "| a card with 60 letters:", fitsTheCard("x".repeat(60)));`,
      B('دالة `render` واحدة لتسع صفحات، فيها 14 خياراً. لإضافة زر في صفحة واحدة كان الفريق يختبر التسع كلها.', 'One function `render` for nine pages, with 14 options. To add a button to a single page, the team had to test all nine.'), { run: 'js' }),
    L(B('عشر دقائق من النسخ إلى التشغيل', 'Ten minutes from copying to running'),
      B('يوم تأتي نور إلى الفريق، تفتح المجلد. ماذا ترى؟\n\n**المجلدات حسب الموضوع، لا حسب النوع:**\n\n```text\nحسب النوع                       حسب الموضوع\ncontrollers/orders.js           orders/routes.js\ncontrollers/stock.js            orders/price.js\nmodels/orders.js                orders/price.test.js\nmodels/stock.js                 stock/stock.js\ntests/orders.test.js            stock/stock.test.js\n```\n\nعلى اليمين كل تغيير في الطلبات داخل مجلد واحد، والاختبار بجانب ما يختبره. ومن أسماء المجلدات تعرف أن هذا **متجر**، لا أنه «يستعمل controllers». والأسماء المشتركة فعلاً، كالمال والتواريخ، في `shared/`، وأبقه صغيراً.\n\n**والـREADME باب البيت.** خمسة أجزاء بهذا الترتيب:\n\n1. **ما هذا؟** سطران، يفهمهما من ليس مبرمجاً.\n2. **كيف أشغّله؟** ثلاثة أوامر تُنسخ كما هي. ولا كلمة «ببساطة».\n3. **الإعدادات:** كل اسم في `.env.example`، ومن أين تأتي قيمته.\n4. **كيف أفحص؟** ‏`npm run check`.\n5. **أين ماذا؟** المجلدات في خمسة أسطر، ومن تسأل.\n\n**وكيف تختبر README؟** كما تختبر الكود: **شغّله.** انسخ المشروع إلى مجلد جديد فارغ، ونفّذ ما كُتب فيه حرفاً بحرف، ولا تستعمل شيئاً تعرفه أنت. ستتعثر في أول عشر دقائق غالباً، فقد نسيت خطوة صارت عادة عندك. والأفضل أن يفعلها شخص لم ير المشروع، وأنت ساكت بجانبه.',
        'The day Noor joins the team, Noor opens the folder. What is there to see?\n\n**Folders by subject, and not by kind:**\n\n```text\nby kind                         by subject\ncontrollers/orders.js           orders/routes.js\ncontrollers/stock.js            orders/price.js\nmodels/orders.js                orders/price.test.js\nmodels/stock.js                 stock/stock.js\ntests/orders.test.js            stock/stock.test.js\n```\n\nOn the right, every change to the orders stays inside one folder, and a test stands next to what it tests. The names of the folders tell you that this is **a shop**, and not that it “uses controllers”. What is really shared, such as money and dates, goes into `shared/`, and keep that one small.\n\n**And the README is the door of the house.** Five parts, in this order:\n\n1. **What is this?** Two lines that somebody who is not a programmer understands.\n2. **How do I run it?** Three commands to copy as they are. And not the word “simply”.\n3. **The settings:** every name in `.env.example`, and where its value comes from.\n4. **How do I check it?** `npm run check`.\n5. **What is where?** The folders in five lines, and whom to ask.\n\n**And how do you test a README?** The way you test code: **run it.** Copy the project into a new, empty folder, and do what it says letter by letter, using nothing that you know yourself. You will probably stumble in the first ten minutes, as there is a step that has become a habit for you. Better still, let somebody do it who has never seen the project, and sit next to them without a word.'),
      `# Mokha shop: orders

Takes orders from the website, works out the price, and tells the customer when the coffee is ready.

## Run it
    npm ci
    cp .env.example .env          then fill it in, see below
    npm start                     http://localhost:3000

## Settings (.env)
| name      | what it is                       | where it comes from              |
|-----------|----------------------------------|----------------------------------|
| PAY_KEY   | key of the payment company       | ask Huda for a test key          |
| SMS_FROM  | the number that messages come from | the same for everybody: see .env.example |

## Before you hand something over
    npm run check                 looks, rules, types, tests: about 15 seconds

## What is where
    orders/    price, receipt, the page that takes an order
    stock/     how many bags are left
    messages/  what we send to customers
    shared/    money and dates, and nothing else
    docs/decisions/   why it is the way it is

Questions: Sara (orders), Omar (stock)`,
      B('قال README: «شغّل الخادم كالمعتاد». والمعتاد كان في رأس شخص ترك الشركة في مايو.', 'The README said: “start the server as usual”. The usual was in the head of somebody who had left the company in May.'), { show: 1, lang: 'text' }),
    L(B('لماذا هو هكذا؟ وأي نسخة عند الزبون؟', 'Why is it like this? And which version does the customer have?'),
      B('**قرار مكتوب.** بعد سنة يسأل شخص ذكي: لماذا نحفظ الطلبات في ملف، لا في قاعدة بيانات؟ سيغيّرها، ثم يكتشف السبب بنفسه، بالطريقة الصعبة. فاكتب لكل قرار يصعب الرجوع عنه صفحة قصيرة في `docs/decisions/`. اسمها في الكتب **ADR**:\n\n- **الوضع**: ماذا كان عندنا يومها.\n- **القرار**: جملة واحدة.\n- **ما رفضناه، ولماذا**: هذا هو الجزء الذي يوفّر الوقت.\n- **متى نعيد النظر**: رقم أو حدث، لا «لاحقاً».\n\nولا تعدّل القديمة حين يتغير القرار، بل اكتب جديدة تقول: «تحل محل 0003».\n\n**سجل للناس.** ‏`CHANGELOG.md` يقول لمن **يستعمل** البرنامج ماذا تغيّر في كل إصدار: الجديد، والمتغير، والمُصلح. ليس نسخة من `git log`: لا يهم هدى أنك رتّبت دالة.\n\n**رقم للصورة.** الوسم (tag) اسم ثابت لصورة واحدة. وهناك أمر واحد يفعل الثلاثة: يرفع الرقم في `package.json`، ويحفظ صورة، ويضع عليها الوسم:\n\n```text\n> npm version minor\nv1.4.0\n> git describe                 بعد صورتين من الإصدار\nv1.4.0-2-gec5d683\n```\n\nفإن قال زبون «عندي 1.4.0»، فـ`git switch --detach v1.4.0` يعطيك كوده بالضبط. وجربنا الأمر وفي المجلد تعديل لم يُحفظ، فرفض: ‏`Git working directory not clean`. وهذا لمصلحتك.\n\nولا يُرسل الوسم وحده مع `git push`: اكتب `git push --follow-tags`.',
        '**A decision in writing.** A year later somebody clever asks: why do we keep the orders in a file, and not in a database? They will change it, and then find out the reason by themselves, the hard way. So for every decision that is hard to go back on, write a short page in `docs/decisions/`. Books call it an **ADR**:\n\n- **The situation**: what we had on that day.\n- **The decision**: one sentence.\n- **What we turned down, and why**: this is the part that saves time.\n- **When we look at it again**: a number or an event, and not “later”.\n\nAnd do not edit the old one when the decision changes, write a new one that says: “replaces 0003”.\n\n**A record for people.** `CHANGELOG.md` tells those who **use** the program what has changed in each release: new, changed, repaired. It is not a copy of `git log`: Huda does not mind that you have tidied a function.\n\n**A number for the picture.** A tag is a fixed name for one commit. And a single command does all three: it raises the number in `package.json`, makes a commit, and puts the tag on it:\n\n```text\n> npm version minor\nv1.4.0\n> git describe                 two commits after the release\nv1.4.0-2-gec5d683\n```\n\nIf a customer says “I have 1.4.0”, then `git switch --detach v1.4.0` gives you exactly that code. We also tried the command with an unsaved change in the folder, and it refused: `Git working directory not clean`. That is for your own good.\n\nAnd a plain `git push` does not send the tag: write `git push --follow-tags`.'),
      `── docs/decisions/0003-orders-in-a-file.md ──────────────
# 3. Orders are kept in a file            accepted, 3 January 2027 (Huda, Sara)

Situation: about 40 orders a day, one server, nobody here knows databases well.
Decision:  one line of JSON for each order, added at the end of orders.jsonl.
Turned down:
  - Postgres: right for later, and a second thing to look after today
  - a spreadsheet: two people saving at once lose a line (it happened in November)
Look again: at 500 orders a day, or when there is a second server.

── CHANGELOG.md ─────────────────────────────────────────
## 1.4.0 (10 January 2027)
New
- Customers can pick the day of the pickup.
Changed
- The discount begins at 12 bags, and no longer at 10.
Repaired
- The cart is still there after closing the page.`,
      B('أعاد الفريق كتابة نظام الحجز بقاعدة بيانات أخرى، وبعد شهرين وجد المشكلة التي هرب منها أصحابه قبل ثلاث سنوات.', 'A team rewrote the booking system with another database, and two months later met the very trouble that its authors had run away from three years before.'), { show: 1, lang: 'text' })
  ],
  practice: [
    P('شغّل المثال الأول. ثم أصلح `price` بتغيير السطر الأول فقط، حتى تصير الحالات المختلفة صفراً.', 'Run the first example. Then repair `price` by changing its first line only, until no case differs.', '‏compared: 60 different: 0. الحل: ‏if (!(bags > 0)) return 0;', 'compared: 60 different: 0. The answer: if (!(bags > 0)) return 0;'),
    P('في المثال الأول غيّر سعر الكيس من 2800 إلى 2500 في الدالتين، واطبع `old(8, true, "Riyadh")` و`old(8, false, "Riyadh")`.', 'In the first example change the price of a bag from 2800 to 2500 in both functions, and print `old(8, true, "Riyadh")` and `old(8, false, "Riyadh")`.', '‏20500 و20000: العضو يدفع أكثر من غيره! هذا سؤال لهدى، وليس جزءاً من الترتيب.', '20500 and 20000: the member pays more than the others! That is a question for Huda, and not a part of the tidying.'),
    P('افتح كوداً كتبته في الشهر الثالث. غيّر خمسة أسماء فقط، ولا شيء غيرها، ثم شغّله.', 'Open some code that you wrote in month three. Change five names and nothing else, and run it.', 'يعمل كما كان، وتستطيع أن تقرأه بصوت عال.', 'It works as before, and you can read it aloud.'),
    P('ابحث في مشاريعك عن دالة لها خياران `true`/`false` أو أكثر. هل تتغير كل استعمالاتها للسبب نفسه؟', 'Look in your projects for a function with two or more `true`/`false` options. Do all of its users change for the same reason?', 'جملة واحدة: «نعم، لأن…» أو دالتان باسمين واضحين.', 'One sentence: “yes, because…”, or two functions with clear names.'),
    P('اكتب README لمشروع الأسبوع 27 بالأجزاء الخمسة. ثم انسخ المشروع إلى مجلد جديد دون `node_modules` و`.env`، ونفّذ ما كتبته حرفاً بحرف.', 'Write a README for the project of week 27 with the five parts. Then copy the project into a new folder without `node_modules` and `.env`, and do what you wrote, letter by letter.', 'توقفت مرة واحدة على الأقل؟ أضف السطر الناقص وأعد.', 'Did you get stuck at least once? Add the missing line, and do it again.'),
    P('في مجلد التجربة: ‏`npm version minor`، ثم صورة جديدة، ثم `git describe`. ثم غيّر ملفاً ولا تحفظه، وشغّل `npm version patch`.', 'In the practice folder: `npm version minor`, then a new commit, then `git describe`. Then change a file without committing it, and run `npm version patch`.', '‏v1.1.0-1-g… ثم رفض: ‏Git working directory not clean.', 'v1.1.0-1-g… and then a refusal: Git working directory not clean.')
  ],
  drills: [
    V(B('قبل أن ترتّب، انسج الشبكة. هذا كود قديم ستلمسه غداً، وهو **صحيح كما هو**. اكتب اختبارات تصف ما يفعله الآن، وتلاحظ أربعة أخطاء قد يقع فيها من يرتّبه.', 'Before you tidy, weave the net. This is old code that you will touch tomorrow, and it is **right as it is**. Write tests that describe what it does now, and that notice four mistakes that somebody tidying it might make.'),
      `// label.js
export function label(order) {
  let s = "";
  if (order.items.length > 0) {
    if (order.items.length == 1) { s = order.items[0]; } else { s = order.items[0] + " +" + (order.items.length - 1); }
    if (order.gift) { s = "[gift] " + s; }
    if (order.paid) { } else { s = s + " (unpaid)"; }
  } else { s = "empty"; }
  return s;
}`, 'label.test.js',
      `import { expect, it } from "vitest";
import { label } from "./label.js";

it("shows the coffee", () => {
  expect(label({ items: ["Decaf"], gift: false, paid: true })).toBe("Decaf");
});`,
      [[B('العدد بعد + يحسب الأول أيضاً', 'the number after the + counts the first one too'), `(order.items.length - 1)`, `order.items.length`],
       [B('كلمة gift اختفت', 'the word gift has gone'), `s = "[gift] " + s;`, `s = s;`],
       [B('غير المدفوع لا يظهر', 'an unpaid order does not show'), `s = s + " (unpaid)";`, `s = s;`],
       [B('الطلب الفارغ صار نصاً فارغاً', 'an empty order has become an empty text'), `s = "empty";`, `s = "";`]],
      [B('جدول `it.each` فيه سطر لكل شكل من الطلبات.', 'An `it.each` table with a line for every shape of order.'), B('طلب هدية غير مدفوع فيه ثلاثة أنواع يجمع ثلاث حالات في سطر.', 'An unpaid gift order with three kinds puts three cases into one line.'), B('لا تنس الطلب الفارغ، فهو أول ما ينكسر حين تقلب الشرط.', 'Do not forget the empty order, as it is the first to break when you turn the condition around.')],
      `import { expect, it } from "vitest";
import { label } from "./label.js";

it.each([
  ["one kind", { items: ["Decaf"], gift: false, paid: true }, "Decaf"],
  ["three kinds", { items: ["Decaf", "Mug", "Filter"], gift: false, paid: true }, "Decaf +2"],
  ["a gift", { items: ["Decaf", "Mug"], gift: true, paid: true }, "[gift] Decaf +1"],
  ["a gift that is not paid", { items: ["Decaf"], gift: true, paid: false }, "[gift] Decaf (unpaid)"],
  ["nothing at all", { items: [], gift: true, paid: false }, "empty"],
])("%s", (_, order, want) => {
  expect(label(order)).toBe(want);
});`),
    D(B('الآن رتّب. ‏`label` نفسها، والسلوك كما هو تماماً، لكن دون `if` داخل `if`، ودون `else` فارغة، ودون متغير يتغير معناه. الفاحص يقارنها بالقديمة على كل الحالات، وينظر في كودها: لا أكثر من مستوى واحد من الأقواس داخل الدالة.', 'Now tidy it. The same `label`, with exactly the same behaviour, but without an `if` inside an `if`, without an empty branch, and without a variable that changes its meaning. The checker compares it with the old one on all cases, and looks at the code: no more than one level of braces inside the function.'),
      `function label(order) {
  let s = "";
  if (order.items.length > 0) {
    if (order.items.length == 1) { s = order.items[0]; } else { s = order.items[0] + " +" + (order.items.length - 1); }
    if (order.gift) { s = "[gift] " + s; }
    if (order.paid) { } else { s = s + " (unpaid)"; }
  } else { s = "empty"; }
  return s;
}`,
      { test: `const old = (order) => {
  let s = "";
  if (order.items.length > 0) {
    if (order.items.length == 1) { s = order.items[0]; } else { s = order.items[0] + " +" + (order.items.length - 1); }
    if (order.gift) { s = "[gift] " + s; }
    if (order.paid) { } else { s = s + " (unpaid)"; }
  } else { s = "empty"; }
  return s;
};
for (const items of [[], ["Decaf"], ["Decaf", "Mug"], ["Decaf", "Mug", "Filter"]])
  for (const gift of [true, false, undefined])
    for (const paid of [true, false, undefined])
      expect(label({ items, gift, paid }), old({ items, gift, paid }), \`\${items.length} kinds, gift \${gift}, paid \${paid}\`);
const code = label.toString().replace(/\`(?:\\\\.|[^\`])*\`|"[^"]*"/g, '""');
let depth = 0, deepest = 0;
for (const sign of code) { if (sign === "{") deepest = Math.max(deepest, ++depth); if (sign === "}") depth--; }
assert(deepest <= 2, "no block inside a block");
assert(!/\\{\\s*\\}/.test(code), "no empty branch");
assert(!/\\blet\\b/.test(code), "every name keeps one meaning");` },
      [B('ابدأ بالحالة التي تنهي كل شيء: ‏`if (order.items.length === 0) return "empty";`.', 'Begin with the case that ends everything: `if (order.items.length === 0) return "empty";`.'), B('ثلاث قطع، لكل منها اسم: ما قبل، والاسم مع العدد، وما بعد.', 'Three pieces, each with a name: what goes before, the name with its number, and what goes after.'), B('القطعة التي لا تظهر نص فارغ: ‏`const note = order.paid ? "" : " (unpaid)";`.', 'A piece that does not show is an empty text: `const note = order.paid ? "" : " (unpaid)";`.')],
      `function label(order) {
  const [first, ...others] = order.items;
  if (order.items.length === 0) return "empty";
  const gift = order.gift ? "[gift] " : "";
  const more = others.length ? \` +\${others.length}\` : "";
  const note = order.paid ? "" : " (unpaid)";
  return gift + first + more + note;
}`),
    D(B('سلسلة `else if` تكبر مع كل مدينة. حوّلها إلى **جدول** خارج الدالة. ‏`fee(city, kilos)`: رسم المدينة، وفوق 5 كيلو يُزاد 200 هللة عن كل كيلو زائد (الكسر يُحسب كيلو كاملاً). والمدينة غير المعروفة ترمي خطأ فيه اسمها، فاليوم تعيد `undefined` بصمت. وانتبه: ‏`constructor` ليست مدينة.', 'A chain of `else if` that grows with every city. Turn it into **a table** outside the function. `fee(city, kilos)`: the fee of the city, and above 5 kilos another 200 halalas for each extra kilo (a part counts as a whole one). An unknown city throws an error with its name in it, as today it silently returns `undefined`. And take care: `constructor` is not a city.'),
      `function fee(city, kilos) {
  let f;
  if (city === "Riyadh") f = 2000;
  else if (city === "Jeddah") f = 3500;
  else if (city === "Dammam") f = 3500;
  else if (city === "Abha") f = 4500;
  else if (city === "Tabuk") f = 4500;
  if (kilos > 5) f = f + (kilos - 5) * 200;
  return f;
}`,
      { test: `const says = (...args) => { try { return fee(...args); } catch (error) { return error.message; } };
expect(["Riyadh", "Jeddah", "Dammam", "Abha", "Tabuk"].map((city) => says(city, 1)), [2000, 3500, 3500, 4500, 4500], "the five cities");
expect(says("Riyadh", 5), 2000, "five kilos are still included");
expect(says("Riyadh", 7), 2400, "two extra");
expect(says("Abha", 5.2), 4700, "a part of a kilo counts as one");
assert(String(says("Mecca", 1)).includes("Mecca"), "an unknown city says its name");
assert(String(says("constructor", 1)).includes("constructor"), "a name that every object knows is no city");
assert(!/else\\s+if/.test(fee.toString()), "a table, and not a chain");` },
      [B('الجدول: ‏`const FEES = new Map([["Riyadh", 2000], …])`. والـMap لا تعرف أسماء لم تضعها.', 'The table: `const FEES = new Map([["Riyadh", 2000], …])`. A Map knows no names that you have not put there.'), B('اسأل أولاً: ‏`if (!FEES.has(city)) throw new Error(…)`.', 'Ask first: `if (!FEES.has(city)) throw new Error(…)`.'), B('الزيادة: ‏`Math.max(0, Math.ceil(kilos - 5)) * 200`، وأعط الرقمين اسمين.', 'The extra: `Math.max(0, Math.ceil(kilos - 5)) * 200`, and give both numbers a name.')],
      `const FEES = new Map([["Riyadh", 2000], ["Jeddah", 3500], ["Dammam", 3500], ["Abha", 4500], ["Tabuk", 4500]]);
const KILOS_INCLUDED = 5;
const EXTRA_KILO = 200;

function fee(city, kilos) {
  if (!FEES.has(city)) throw new Error(\`we do not deliver to \${city}\`);
  const extra = Math.max(0, Math.ceil(kilos - KILOS_INCLUDED));
  return FEES.get(city) + extra * EXTRA_KILO;
}`),
    D(B('اكتب كاشف الأرقام التي بلا اسم. ‏`magic(code)` تعيد `[line, number]` لكل رقم في الكود، إلا: ‏0 و1، وما في سطر يبدأ بـ`const` واسم بأحرف **كبيرة**، وما داخل نص `"…"`، وما في تعليق `//`، والرقم الذي هو جزء من اسم مثل `h2`.', 'Write the finder of numbers without a name. `magic(code)` returns `[line, number]` for every number in the code, except: 0 and 1, those on a line that begins with `const` and a name in **capital** letters, those inside a text `"…"`, those in a comment `//`, and a number that is part of a name, such as `h2`.'),
      `function magic(code) {
  return [...code.matchAll(/\\d+/g)].map((found) => [1, Number(found[0])]);
}`,
      { test: `expect(magic("const FREE_FROM = 20000;\\nif (sum >= 20000) fee = 0;"), [[2, 20000]], "the named one is fine");
expect(magic("total * 0.15 + 2.5"), [[1, 0.15], [1, 2.5]], "with a decimal point");
expect(magic('show("20 bags"); // 30 for members\\nh2.size = i + 1;'), [], "texts, comments, names, and 1");
expect(magic("wait(1100);\\n\\nwait(5000, 3);"), [[1, 1100], [3, 5000], [3, 3]], "with their lines");
expect(magic("const limit = 50;"), [[1, 50]], "a name in small letters may be changed by anybody");
expect(magic(""), [], "nothing");` },
      [B('عالج كل سطر وحده، واحذف أولاً ما لا يهم: ‏`line.replace(/"[^"]*"/g, "")` ثم ما بعد `//`.', 'Deal with each line on its own, and first take out what does not matter: `line.replace(/"[^"]*"/g, "")`, and then what follows `//`.'), B('السطر ذو الاسم: ‏`/^\\s*const [A-Z][A-Z0-9_]* =/`.', 'A line with a name: `/^\\s*const [A-Z][A-Z0-9_]* =/`.'), B('الرقم وحده: ‏`/(?<![\\w.])\\d+(?:\\.\\d+)?/g`. الجزء الأول يعني: لا حرف ولا نقطة قبله.', 'A number on its own: `/(?<![\\w.])\\d+(?:\\.\\d+)?/g`. The first part means: no letter and no dot before it.')],
      `function magic(code) {
  return code.split("\\n").flatMap((line, i) => {
    if (/^\\s*const [A-Z][A-Z0-9_]* =/.test(line)) return [];
    const bare = line.replace(/"[^"]*"/g, "").replace(/\\/\\/.*/, "");
    return [...bare.matchAll(/(?<![\\w.])\\d+(?:\\.\\d+)?/g)]
      .map((found) => Number(found[0]))
      .filter((number) => number !== 0 && number !== 1)
      .map((number) => [i + 1, number]);
  });
}`),
    M(B('أضفت شيئاً جديداً لمن يستعمل البرنامج. اكتب الأمر الواحد الذي يرفع الرقم في `package.json`، ويحفظ صورة، ويضع الوسم.', 'You have added something new for those who use the program. Write the single command that raises the number in `package.json`, makes a commit, and sets the tag.'), ['npm version minor'],
      [B('يبدأ بـ`npm version`، وبعدها أي الأرقام الثلاثة.', 'It begins with `npm version`, and then which of the three numbers.'), B('الجديد دون كسر يرفع الرقم الأوسط.', 'Something new that breaks nothing raises the middle number.')], `v1.4.0`)
  ],
  code: [
    C(B('هيكل لقرار مكتوب: ‏`docs/decisions/0001-name.md`', 'The skeleton of a written decision: `docs/decisions/0001-name.md`'), `# 1. <the decision as a short sentence>

Status: accepted, <date> (<who was there>)            later maybe: replaced by 0007

## Situation
What did we have on that day? Numbers, if there are any: orders a day, people, money, time.

## Decision
One sentence. We will …

## What we turned down
- <the other way>: why not, in one line
- doing nothing: what would it have cost?

## What follows from it
What becomes easier, and what becomes harder. Be honest about the second.

## Look at it again when
A number or an event: 500 orders a day, a second server, the contract ends in June.`, { show: 1, lang: 'text' })
  ],
  words: [
    W('refactoring', 'تغيير شكل الكود وسلوكه كما هو تماماً', 'changing the shape of code, while its behaviour stays exactly the same', 'compared: 60 different: 0'),
    W('code smell', 'علامة تقول: هنا سيقع الخطأ القادم', 'a sign that says: the next mistake will happen here', 'show(order, true, false, true)'),
    W('magic number', 'رقم في الكود لا يقول أحد ما هو', 'a number in the code, and nobody says what it is', 'if (sum >= 20000)'),
    W('README', 'باب المشروع: ما هو، وكيف أشغّله، ومن أسأل', 'the door of a project: what it is, how to run it, whom to ask', 'npm ci'),
    W('ADR', 'صفحة قصيرة لقرار: لماذا، وما رفضناه، ومتى نعيد النظر', 'a short page for a decision: why, what was turned down, and when to look again', 'docs/decisions/0003-orders-in-a-file.md'),
    W('changelog', 'ما تغيّر في كل إصدار، لمن يستعمل البرنامج', 'what has changed in each release, for those who use the program', '## 1.4.0 (10 January 2027)')
  ],
  read: [
    R('Keep a Changelog', 'https://keepachangelog.com/en/1.1.0/', 'لماذا ليس السجل نسخة من git log، مع مثال كامل', 'Why it is not a copy of git log, with a full example'),
    R('Architectural Decision Records', 'https://adr.github.io/', 'ما هي، وقوالب جاهزة تختار منها', 'What they are, and ready templates to choose from')
  ],
  challenge: B('خذ أكثر ملف تخاف منه في كل ما كتبت. اكتب له الشبكة أولاً، ثم خمس خطوات ترتيب، كل واحدة صورة وحدها وكلها خضراء. ثم اكتب قراراً واحداً أخذته في ذلك المشروع وكدت تنسى سببه.',
        'Take the file that you fear most in all that you have written. First weave the net for it, then make five steps of tidying, each a commit of its own, and all of them green. Then write down one decision that you took in that project, and whose reason you had nearly forgotten.'),
  quiz: [
    Q(B('رتّبت دالة، ووجدت في الطريق أنها تحسب الهدية خطأ. ماذا تفعل؟', 'You are tidying a function, and find on the way that it works out the gift wrongly. What do you do?'), [
      B('أنهي الترتيب كما هو، ثم أصلحها وحدها', 'Finish the tidying as it is, and then repair that on its own'),
      B('أصلحها الآن، فالملف مفتوح أمامي على كل حال', 'Repair it now, as the file is open in front of me anyway'),
      B('أترك الترتيب كله وأعيد الملف القديم كما كان', 'Drop the tidying altogether, and bring back the old file'),
      B('أكتب تعليقاً يقول إن الحساب هنا غير دقيق', 'Write a comment which says that the sum is not exact here')
    ], B('تغيير الشكل وتغيير السلوك صورتان. وربما كان «الخطأ» اتفاقاً لا تعرفه، فاسأل قبل أن تصلح.', 'Changing the shape and changing the behaviour are two commits. And the “mistake” may be an agreement that you do not know of, so ask before you repair.')),
    Q(B('أي تعليق يستحق أن يبقى؟', 'Which comment deserves to stay?'), [
      '`// the message company takes one a second`',
      '`// loop over all orders and check them`',
      '`// increase the counter by one each time`',
      '`// changed by Sami on 3 January 2027`'
    ], B('يقول لماذا، ولا يستطيع أحد أن يعرفه من الكود. والباقي يعيد الكود، أو يعيد ما يعرفه Git.', 'It says why, and nobody could learn it from the code. The others repeat the code, or repeat what Git knows.')),
    Q(B('دالتان فيهما الكود نفسه تماماً. متى تجمعهما؟', 'Two functions hold exactly the same code. When do you join them?'), [
      B('حين تتغيران للسبب نفسه', 'When they change for the same reason'),
      B('دائماً، فلا يُكتب شيء مرتين', 'Always, as nothing is written twice'),
      B('حين يزيد الكود على عشرة أسطر', 'When the code is longer than ten lines'),
      B('حين تكونان في الملف نفسه', 'When they are in the same file')
    ], B('حد السيارة وحد البطاقة رقم واحد اليوم، ولكل منهما سبب. اجمع المعرفة الواحدة، لا الأسطر المتشابهة.', 'The limit of the car and that of the card are one number today, and each has its own reason. Join one piece of knowledge, and not lines that look alike.')),
    Q(B('كيف تتأكد أن README صحيح؟', 'How do you make sure that a README is right?'), [
      B('أنفّذه حرفياً في مجلد جديد فارغ', 'I follow it to the letter in a new, empty folder'),
      B('أقرؤه مرتين وأصحح الإملاء كله', 'I read it twice, and correct all of the spelling'),
      B('أطلب من أداة أن تكتبه من الكود', 'I ask a tool to write it from the code'),
      B('أقارنه بـREADME لمشروع مشهور', 'I compare it with that of a famous project')
    ], B('الخطوة الناقصة هي التي صارت عادة عندك، فلا تراها وأنت تقرأ. المجلد الفارغ لا يعرف عاداتك.', 'The missing step is the one that has become a habit, so you do not see it when reading. An empty folder does not know your habits.')),
    Q(B('ما أنفع جزء في قرار مكتوب بعد سنة؟', 'Which part of a written decision is the most useful a year later?'), [
      B('ما رفضناه، ولماذا رفضناه', 'What we turned down, and why'),
      B('اسم من كتب الصفحة أول مرة', 'The name of whoever wrote the page'),
      B('طريقة تثبيت ما اخترناه', 'How to install what we chose'),
      B('عدد الساعات التي أخذها', 'The number of hours that it took')
    ], B('الكود يقول ماذا اخترنا. ولا شيء يقول ما الذي جربناه وتركناه، فيعيد غيرك الطريق نفسه إلى الحائط نفسه.', 'The code says what we chose. Nothing says what we tried and dropped, so somebody else walks the same road to the same wall.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst bags = undefined;\nconsole.log(bags > 0, bags <= 0);\n```', 'What does this code print?\n\n```js\nconst bags = undefined;\nconsole.log(bags > 0, bags <= 0);\n```'), ['false false'], B('لذلك ليس قلب الشرط مجرد قلب العلامة. الآمن: !(bags > 0).', 'That is why turning a condition around is not only turning the sign around. The safe way is !(bags > 0).'), {}),
    T(B('المجلد فيه تعديل لم يُحفظ في صورة. شغّلت `npm version patch`. هل يرفع الرقم؟ اكتب yes أو no.', 'There is a change in the folder that is not committed. You ran `npm version patch`. Does it raise the number? Write yes or no.'), ['no'], B('يرفض: Git working directory not clean. وإلا حمل الوسم اسم إصدار لا يطابق ما في المجلد.', 'It refuses: Git working directory not clean. Otherwise the tag would carry the name of a release that is not what is in the folder.'), {}),
    T(B('ما الأمر الذي يعطيك اسم أقرب إصدار، وكم صورة جاءت بعده؟', 'Which command gives you the name of the nearest release, and how many commits came after it?'), ['git describe', 'git describe --tags'], B('يعطي مثلاً v1.4.0-2-gec5d683: إصدار 1.4.0، وبعده صورتان، ورقم الصورة الحالية.', 'It gives something like v1.4.0-2-gec5d683: release 1.4.0, two commits after it, and the number of the present one.'), {}),
    O(B('رتّب إعادة ترتيب دالة قديمة بأمان.', 'Put the safe tidying of an old function in order.'), [
      B('اكتب اختبارات تصف ما تفعله الآن', 'Write tests that describe what it does now'),
      B('أفسدها مرة وتأكد أن الاختبار يحمرّ', 'Spoil it once, and see that a test turns red'),
      B('خطوة ترتيب واحدة صغيرة', 'One small step of tidying'),
      B('شغّل الاختبارات، ثم صورة', 'Run the tests, and then a commit'),
      B('كرر حتى تقدر أن تضيف ما جئت من أجله', 'Repeat until you can add what you came for')
    ], B('الشبكة قبل القفز. وإن احمرّ شيء فالخطوة الأخيرة وحدها هي السبب، وتراجعك عنها أمر واحد.', 'The net comes before the jump. If something turns red, only the last step can be the cause, and taking it back is one command.'))
  ]
};
