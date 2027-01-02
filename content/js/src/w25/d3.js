// JavaScript week 25, day 3 — this or that: a word out of a list, narrowing, a union with a field that tells the kind, `never` as the alarm for a case that was forgotten, and where narrowing gets lost.
// Checked 2027-01-02: TypeScript handbook (narrowing, everyday types); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('هذا أو ذاك', 'This or that'),
  goal: B('تحوّل النصوص المفتوحة إلى كلمات من قائمة، وتضيّق القيمة بأسئلة عادية، وتصف الحالات الحقيقية فقط، وتضع إنذاراً للحالة التي ستُنسى، وتعرف أين يضيع التضييق.',
        'You turn open texts into words out of a list, narrow a value with plain questions, describe only the cases that are real, set an alarm for the case that will be forgotten, and know where narrowing gets lost.'),
  learn: [
    L(B('كلمة من قائمة', 'A word out of a list'),
      B('حالة الطلب في برنامجك نص. فكتب أحدهم `"payed"`، وآخر `"Paid"`. والتقرير يعدّ `"paid"` فقط، فنقص ثلاثة طلبات، ولا خطأ واحد.\n\nحالة الطلب ليست «أي نص». هي واحدة من أربع كلمات. فقل ذلك:\n\n`type Status = "new" | "paid" | "sent" | "done"`\n\nالعلامة `|` تعني «أو». و`"paid"` هنا **نوع** فيه قيمة واحدة. ماذا تكسب؟\n\n- خطأ الكتابة يظهر فوراً، حتى في المقارنة: `status === "payed"` مستحيلة، وستقول لك ذلك.\n- المحرر يعرض الكلمات الأربع وأنت تكتب.\n- من يقرأ يعرف كل الحالات من سطر واحد.\n\nوتنفع أيضاً مع أي أنواع: ‏`string | number`، و`Coffee | null`.\n\n**فخ صغير:** كتبت `const order = { status: "paid" }`. ما نوع `status`؟ ليس `"paid"`، بل `string`، لأن الحقل قد يتغير لاحقاً. فترفضه دالة تريد `Status`. العلاج: قل ما هو من البداية، `const order: Order = { … }`.\n\n**ومتى لا تفعل ذلك؟** اسم الزبون، والمدينة، والملاحظة: هذه نصوص حقاً. الاتحاد للقوائم القصيرة التي يعرفها **كودك**، ويتصرف مع كل واحدة منها بشكل مختلف.',
        'The status of an order is text in your program. So somebody wrote `"payed"`, and somebody else `"Paid"`. The report counts only `"paid"`, so three orders were missing, without a single error.\n\nThe status of an order is not “any text”. It is one of four words. So say that:\n\n`type Status = "new" | "paid" | "sent" | "done"`\n\nThe sign `|` means “or”. And here `"paid"` is a **type** that holds one value. What do you win?\n\n- A typing mistake shows at once, even in a comparison: `status === "payed"` can never be true, and you are told so.\n- The editor offers you the four words while you type.\n- Whoever reads knows all the cases from one line.\n\nIt works with any types too: `string | number`, and `Coffee | null`.\n\n**A small trap:** you wrote `const order = { status: "paid" }`. What is the type of `status`? It is not `"paid"`, but `string`, because the field may change later. So a function that wants a `Status` refuses it. The cure is to say what it is from the start: `const order: Order = { … }`.\n\n**And when do you not do this?** The name of a customer, a city, a note: these are really texts. A union is for short lists that your **code** knows, and where it does something different for each.'),
      `type Status = "new" | "paid" | "sent" | "done";
type Order = { id: string; status: Status };

const orders: Order[] = [{ id: "MK-1", status: "paid" }, { id: "MK-2", status: "sent" }, { id: "MK-3", status: "payed" }];
const count = (status: Status) => orders.filter(order => order.status === status).length;
console.log("paid:", count("paid"));

console.log(orders.filter(order => order.status === "Paid").length);     // this can never be true

const loose = { id: "MK-4", status: "new" };        // status: string
orders.push(loose);`,
      B('كتبت `type Status = string` مع تعليق فيه الكلمات الأربع. التعليق لا يفحصه أحد، وبعد سنة كانت في قاعدة البيانات سبع كتابات.', 'You wrote `type Status = string`, with the four words in a comment. Nobody checks a comment, and a year later there were seven spellings in the database.'), { run: 'ts', err: 1 }),
    L(B('التضييق: اسأل، فتعرف', 'Narrowing: ask, and you know'),
      B('القيمة `string | number | null`، فماذا تستطيع أن تفعل بها؟ لا شيء تقريباً، لأن TypeScript لا تعرف أيها هي. **اسأل بـ JavaScript عادية**، وستفهم سؤالك:\n\n| السؤال | بعده تعرف أنها |\n|---|---|\n| ‏`typeof value === "number"` | رقم |\n| ‏`value === null` | `null`، وفي الباقي ليست `null` |\n| ‏`Array.isArray(value)` | مصفوفة |\n| ‏`value instanceof Error` | خطأ |\n| ‏`"phone" in value` | الكائن الذي فيه هذا الحقل |\n\nهذا اسمه **narrowing**: كل سؤال يضيّق ما يمكن أن تكونه. لا توجد كلمة جديدة تتعلمها.\n\n**اخرج مبكراً.** ‏`if (value === null) return "-";` في أول الدالة، ثم انسَ `null` في الباقي كله. وآخر سطر في المثال بلا سؤال: لم يبقَ إلا النص.\n\n**فخ الصفر:** ‏`if (discount)` تبدو كأنها تسأل «هل يوجد خصم؟». لكنها ترفض `0` و`""` أيضاً. و`0` خصم صحيح، ومعناه «بلا خصم»، وليس «لا نعرف». إن كان الرقم أو النص قد يكون فارغاً بشكل صحيح، فاسأل بوضوح: `discount !== undefined`.\n\nالفخ هنا أن TypeScript راضية في الحالتين. هذه مسألة معنى، لا نوع.',
        'A value is `string | number | null`. What can you do with it? Almost nothing, because TypeScript does not know which one it is. **Ask in plain JavaScript**, and it understands your question:\n\n| The question | After it you know that it is |\n|---|---|\n| `typeof value === "number"` | a number |\n| `value === null` | `null`, and everywhere else it is not `null` |\n| `Array.isArray(value)` | an array |\n| `value instanceof Error` | an error |\n| `"phone" in value` | the object that has this field |\n\nThis is called **narrowing**: each question makes what it can be a little narrower. There is no new word to learn for it.\n\n**Leave early.** Write `if (value === null) return "-";` at the top of the function, and then forget about `null` in all the rest. The last line of the example needs no question at all: only text is left.\n\n**The trap of zero:** `if (discount)` looks as if it asked “is there a discount?”. But it turns away `0` and `""` too. And a `0` is a fine discount, which means “no discount” and not “we do not know”. If a number or a text may rightly be empty, ask clearly: `discount !== undefined`.\n\nThe trap is that TypeScript is happy with both. This is about what you mean, and not about a type.'),
      `function show(value: string | number | string[] | null): string {
  if (value === null) return "-";
  if (typeof value === "number") return value.toFixed(2);       // here it is a number
  if (Array.isArray(value)) return value.join(", ");            // here it is a list
  return value.trim();                                          // and only text is left
}
console.log([show(92.5), show(null), show(["Decaf", "Kenya"]), show("  Olaya ")]);

function price(full: number, discount?: number): string {
  const wrong = discount ? "known" : "unknown";                 // a 0 is thrown away too
  const right = discount !== undefined ? "known" : "unknown";
  return \`\${full - (discount ?? 0)} SAR, the discount is \${wrong} / \${right}\`;
}
console.log(price(92, 10));
console.log(price(92, 0));
console.log(price(92));`,
      B('‏`typeof value === "object"` صحيحة أيضاً لـ`null`. فدخلت `null` إلى الفرع، وتوقف البرنامج. اسأل عن `null` أولاً، وسترى أن TypeScript تذكّرك.', '`typeof value === "object"` is true for `null` as well. So a `null` went into that branch, and the program stopped. Ask about `null` first. You will see that TypeScript reminds you.'), { run: 'ts' }),
    L(B('حقل يقول أي نوع', 'A field that tells the kind'),
      B('الدفع نقداً أو ببطاقة أو بتحويل. ولكل طريقة حقول. فكتب المبرمج:\n\n`{ cash: boolean; given?: number; last4?: string; ref?: string }`\n\nكم حالة يسمح بها هذا النوع؟ نقد ومعه رقم بطاقة. بطاقة بلا رقم. لا شيء أبداً. أغلبها **مستحيل** في المتجر، والكود يسأل عنها في كل سطر.\n\nصف الحالات الحقيقية فقط، وأعطِ كل واحدة حقلاً واحداً مشتركاً يقول ما هي:\n\n```ts\ntype Payment =\n  | { kind: "cash"; given: number }\n  | { kind: "card"; last4: string }\n  | { kind: "transfer"; ref: string };\n```\n\nهذا **discriminated union**. تسأل عن `payment.kind` مرة، فتعرف كل الحقول الأخرى: في فرع `"cash"` يوجد `given` أكيداً، ولا يوجد `last4`. بلا `?` وبلا أسئلة أخرى.\n\n**وهذا أهم ما في هذا الأسبوع.** اجعل الحالات المستحيلة **لا تُكتب**. فلا تحتاج إلى فحصها، ولا إلى اختبارها، ولا إلى شرحها.\n\nأين تجدها؟ حيث ترى حقولاً اختيارية يأتي بعضها مع بعض. رسالة أو صورة أو موقع. طلب توصيل أو استلام. نجح ومعه نتيجة، أو فشل ومعه سبب.\n\nواسم الحقل اختيارك: ‏`kind` أو `type` أو `status`. المهم أن يكون في كل الأشكال، وقيمته كلمة ثابتة.',
        'People pay with cash, by card or by transfer. Each way has its own fields. So the programmer wrote:\n\n`{ cash: boolean; given?: number; last4?: string; ref?: string }`\n\nHow many cases does this type allow? Cash with the number of a card. A card without a number. Nothing at all. Most of them are **impossible** in the shop, and the code asks about them in each line.\n\nDescribe only the real cases, and give each of them one field that they all have, to say what it is:\n\n```ts\ntype Payment =\n  | { kind: "cash"; given: number }\n  | { kind: "card"; last4: string }\n  | { kind: "transfer"; ref: string };\n```\n\nThis is a **discriminated union**. You ask about `payment.kind` once, and know all the other fields: in the branch `"cash"` there is a `given` for sure, and there is no `last4`. Without a `?`, and without more questions.\n\n**And this is the most important thing of this week.** Make it so that impossible cases **cannot be written**. Then you need not check them, test them or explain them.\n\nWhere do you find them? Wherever you see optional fields that come together in groups. A message, a picture or a place. A delivery or a pickup. It worked and there is a result, or it failed and there is a reason.\n\nThe name of the field is your choice: `kind`, `type` or `status`. What matters is that all shapes have it, and that its value is a fixed word.'),
      `type Payment =
  | { kind: "cash"; given: number }
  | { kind: "card"; last4: string }
  | { kind: "transfer"; ref: string };

function receipt(total: number, payment: Payment): string {
  if (payment.kind === "cash") return \`cash \${payment.given}, change \${payment.given - total}\`;
  if (payment.kind === "card") return \`card ending in \${payment.last4}\`;
  return \`transfer \${payment.ref}\`;
}
console.log(receipt(184, { kind: "cash", given: 200 }));
console.log(receipt(184, { kind: "card", last4: "6411" }));

const wrong: Payment = { kind: "card", given: 200 };            // a card, and money in the hand
const early = (payment: Payment) => payment.last4;              // before asking which one it is
console.log(wrong.kind, early({ kind: "transfer", ref: "T-9" }));`,
      B('في الطلب حقل `delivered: boolean` وحقل `deliveredAt?: string`. فوُجد طلب سُلّم بلا وقت، وآخر لم يُسلّم وله وقت. حقلان يقولان شيئاً واحداً سيختلفان يوماً.', 'An order had a field `delivered: boolean` and a field `deliveredAt?: string`. So there was an order that was delivered at no time, and one that had a time and was not delivered. Two fields that say one thing will disagree one day.'), { run: 'ts', err: 1 }),
    L(B('إنذار للحالة المنسية', 'An alarm for the case you forgot'),
      B('بعد ثلاثة أشهر يضيف المتجر الدفع بالمحفظة: ‏`| { kind: "wallet"; phone: string }`. وفي البرنامج سبعة أماكن تسأل عن `kind`. من يجدها؟\n\n**النوع `never` يعني «لا توجد قيمة هنا».** سألت عن كل الحالات، فماذا بقي في الآخر؟ لا شيء. فقل ذلك:\n\n```ts\ndefault: {\n  const missing: never = payment;\n  throw new Error("unknown payment: " + JSON.stringify(missing));\n}\n```\n\nما دمت سألت عن الثلاث كلها، فالسطر سليم. أضف الرابعة، فيبقى شيء في الآخر، وهو ليس `never`. فتظهر رسالة **في كل مكان نسي الحالة الجديدة**، وفيها اسمها.\n\nهذا عكس ما تعوّدت. بدل أن تبحث أنت، تعطيك TypeScript قائمة العمل.\n\n**ولماذا `throw` أيضاً؟** لأن الأنواع تُمحى. قد يأتي من الـ API نوع دفع لم يخبرك به أحد. ‏`never` يحميك من نسيانك، و`throw` من بيانات الآخرين.\n\n**ولا تكتب `default` تعطي جواباً عادياً**، مثل `default: return "card"`. فكل حالة جديدة تصير بطاقة، بصمت. هذا السطر وحده يطفئ الإنذار.\n\nوجدول أقصر: ‏`const label: Record<Payment["kind"], string> = { … }`. إن نقص منه مفتاح ظهرت رسالة. و`Payment["kind"]` تعني «أنواع هذا الحقل كلها»، وسيأتي شرحها الأسبوع القادم.',
        'Three months later the shop adds paying with a wallet: `| { kind: "wallet"; phone: string }`. And there are seven places in the program that ask about `kind`. Who finds them?\n\n**The type `never` means “there is no value here”.** You asked about all the cases, so what is left at the end? Nothing. So say that:\n\n```ts\ndefault: {\n  const missing: never = payment;\n  throw new Error("unknown payment: " + JSON.stringify(missing));\n}\n```\n\nAs long as you asked about all three, this line is fine. Add the fourth, and something is left at the end, which is not `never`. So a message shows **in each place that forgot the new case**, with its name in it.\n\nThis turns around what you are used to. In place of you searching, TypeScript hands you the list of work.\n\n**And why a `throw` as well?** Because types are taken away. The API may send a kind of payment that nobody told you about. `never` protects you from what you forget, and `throw` from the data of others.\n\n**And do not write a `default` that gives a normal answer**, such as `default: return "card"`. Each new case then becomes a card, in silence. That one line turns the alarm off.\n\nA table is shorter: `const label: Record<Payment["kind"], string> = { … }`. If a key is missing there is a message. `Payment["kind"]` means “all the types of this field”, and next week explains it.'),
      `type Payment =
  | { kind: "cash"; given: number }
  | { kind: "card"; last4: string }
  | { kind: "wallet"; phone: string };                 // new, since this morning

function fee(total: number, payment: Payment): number {
  switch (payment.kind) {
    case "cash": return 0;
    case "card": return total * 0.02;
    default: {
      const missing: never = payment;                  // the alarm
      throw new Error("unknown payment: " + JSON.stringify(missing));
    }
  }
}
console.log(fee(200, { kind: "card", last4: "6411" }));
console.log(fee(200, { kind: "wallet", phone: "0500000000" }));`,
      B('أضفت الحالة الجديدة إلى النوع في ملف، وشغّلت البرنامج ليلاً. عمل كل شيء إلا رسوم المحفظة: كانت صفراً شهراً كاملاً، لأن آخر سطر كان `return 0`.', 'You added the new case to the type in one file, and ran the program that night. All worked, except the fee for wallets: it was zero for a whole month, because the last line was `return 0`.'), { run: 'ts', err: 1 }),
    L(B('أين يضيع التضييق', 'Where narrowing gets lost'),
      B('سألت، ومع ذلك تقول TypeScript «قد تكون `null`». ليست غبية: بين سؤالك واستعمالك **مرّ وقت**.\n\nثلاثة أماكن تضيع فيها الإجابة:\n\n**1. داخل دالة تعمل لاحقاً.** سألت عن `order.courier`، ثم استعملته داخل دالة ترسلها إلى غيرك. متى ستعمل؟ لا أحد يعرف، وقد يكون الحقل تغيّر.\n\n**2. مع `has` ثم `get`.** ‏`map.has(id)` سؤال، و`map.get(id)` سؤال آخر. لا رابط بينهما عندها. خذ القيمة أولاً، ثم اسأل عنها: `const coffee = map.get(id); if (coffee === undefined) …`.\n\n**3. في حقل داخل مصفوفة.** ‏`orders.filter(order => order.courier !== null)` تترك الطلبات التي لها مندوب، لكن نوع كل طلب بقي كما هو. التي تضيّق **العنصر نفسه** تعمل: `reasons.filter(reason => reason !== null)`.\n\n**والعلاج واحد في الثلاثة: ضع القيمة في `const`، واسأل عن الـ `const`.** لا شيء يستطيع تغييرها بعد ذلك، فيبقى جوابك صحيحاً في كل مكان.\n\n**وعلامة `!`؟** ‏`order.courier!` تعني «صدّقني، ليست `null`». هي لا تفحص شيئاً. كل `!` مكان يستطيع البرنامج أن يتوقف فيه. ستجدها في كود كثير، وغداً نعرف متى تُقبل.',
        'You asked, and TypeScript still says “it may be `null`”. It is not being stupid: between your question and your use **time has passed**.\n\nThere are three places where the answer gets lost:\n\n**1. Inside a function that runs later.** You asked about `order.courier`, and then used it inside a function that you hand to others. When will it run? Nobody knows, and by then the field may have changed.\n\n**2. With `has` and then `get`.** `map.has(id)` is one question, and `map.get(id)` another. It sees no link between them. Take the value first, and then ask about it: `const coffee = map.get(id); if (coffee === undefined) …`.\n\n**3. In a field inside an array.** `orders.filter(order => order.courier !== null)` keeps the orders that have a courier, but the type of each order stays as it was. What narrows is a question about **the item itself**: `reasons.filter(reason => reason !== null)`.\n\n**All three have the same cure: put the value into a `const`, and ask about the `const`.** Nothing can change it after that, so your answer stays true everywhere.\n\n**And the sign `!`?** `order.courier!` means “believe me, it is not `null`”. It checks nothing. Each `!` is a place where the program can stop. You will find it in a lot of code, and tomorrow we see when it is fine.'),
      `type Order = { id: string; courier: string | null };
const later: (() => string)[] = [];                    // work that will be done after this

function plan(order: Order) {
  if (order.courier === null) return;
  later.push(() => order.courier.toUpperCase());       // 1. the question is forgotten in here
}
function better({ id, courier }: Order) {
  if (courier === null) return;
  later.push(() => \`\${id} with \${courier.toUpperCase()}\`);
}

const prices = new Map([["Decaf", 100]]);
if (prices.has("Decaf")) console.log(prices.get("Decaf") + 15);    // 2. two questions that do not know each other
const decaf = prices.get("Decaf");
if (decaf !== undefined) console.log(decaf + 15);

const mine: Order = { id: "MK-1", courier: "Swift" };
plan(mine);
better(mine);
mine.courier = null;                                   // it happens: the courier said no
console.log(later[1]());
console.log(later[0]());`,
      B('وضعت `!` لتسكت الرسالة الأولى، كما في إجابة على الإنترنت. وتوقف البرنامج بعد أسبوع، حين اعتذر مندوب بين السؤال والإرسال.', 'You put a `!` there to make the first message go away, as in an answer from the internet. A week later the program stopped, when a courier said no between the question and the sending.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول أصلح الرسائل الثلاث، بلا تغيير `Status`.', 'In the first example repair the three messages, without changing `Status`.', '«لم يجد TypeScript خطأ»، و`paid: 2`.', '“TypeScript found no error”, and `paid: 2`.'),
    P('في المثال الثاني أضف `boolean` إلى أنواع `value`، ولا تغيّر شيئاً آخر.', 'In the second example add `boolean` to the types of `value`, and change nothing else.', 'رسالة في السطر الأخير من `show`. لماذا هناك؟', 'A message in the last line of `show`. Why there?'),
    P('في المثال الثالث أضف استلاماً من الفرع بلا دفع: `{ kind: "free"; reason: string }`.', 'In the third example add an order that is a present: `{ kind: "free"; reason: string }`.', 'السطر الأخير من `receipt` يعترض، لأنه ظن أن التحويل وحده هو الباقي.', 'The last line of `receipt` complains, because it thought that only the transfer was left.'),
    P('في المثال الرابع أضف `case "wallet"` برسوم 1٪.', 'In the fourth example add a `case "wallet"` with a fee of 1%.', 'سكت الإنذار، ويطبع 4 ثم 2.', 'The alarm is silent, and it prints 4 and then 2.'),
    P('في المثال الخامس اكتب `plan` بطريقة `better`، وأصلح السطر الثاني أيضاً.', 'In the fifth example write `plan` in the way of `better`, and repair the second line too.', 'لا رسائل، ولا يتوقف البرنامج في السطر الأخير.', 'No messages, and the program does not stop at the last line.'),
    P('ابحث في برنامج قديم لك عن كائن فيه حقلان اختياريان أو أكثر.', 'Look in an old program of yours for an object with two or more optional fields.', 'أي حقلين يأتيان معاً دائماً؟ ارسم الحالات الحقيقية على ورقة.', 'Which two always come together? Draw the real cases on paper.')
  ],
  drills: [
    X(B('اكتب `type Status` بالكلمات الأربع `new` و`paid` و`sent` و`done`. ثم `next(status)` تعيد الحالة التالية بهذا الترتيب، و`null` بعد `done`. نوع ما تعيده `Status | null`.', 'Write a `type Status` with the four words `new`, `paid`, `sent` and `done`. Then `next(status)` returns the status that follows, in this order, and `null` after `done`. Its type is `Status | null`.'),
      `type Status = string;

function next(status: Status): Status | null {
  return status === "new" ? "payed" : null;
}`,
      `const all: Status[] = ["new", "paid", "sent", "done"];
expect(all.map(next), ["paid", "sent", "done", null]);
const words: __Same<Status, "new" | "paid" | "sent" | "done"> = true; //: Status has exactly these four words
const gives: __Same<ReturnType<typeof next>, Status | null> = true; //: next returns a Status or null
// @ts-expect-error a word that is not in the list
() => next("payed");`,
      [B('كل كلمة بين علامتي تنصيص، وبينها `|`.', 'Each word stands in quotes, with a `|` between them.'), B('جدول قصير: `const after: Record<Status, Status | null> = { new: "paid", … }`.', 'A short table: `const after: Record<Status, Status | null> = { new: "paid", … }`.')],
      `type Status = "new" | "paid" | "sent" | "done";

function next(status: Status): Status | null {
  const after: Record<Status, Status | null> = { new: "paid", paid: "sent", sent: "done", done: null };
  return after[status];
}`),
    X(B('حقل الكمية يأتي بأشكال كثيرة. اكتب `amount(value)` ونوع وسيطها `string | number | null | undefined`: الرقم كما هو، والنص يُحوَّل بعد إزالة المسافات، و`0` لـ`null` و`undefined` والنص الفارغ. وما ليس رقماً (`NaN`) يعطي `0` أيضاً.', 'The field for the quantity comes in many forms. Write `amount(value)`, where the type of the parameter is `string | number | null | undefined`: a number stays as it is, a text is turned into one without its spaces, and `null`, `undefined` and an empty text give `0`. What is no number (`NaN`) gives `0` too.'),
      `function amount(value: string | number | null | undefined): number {
  return value.trim() ? Number(value) : 0;
}`,
      `expect([amount(3), amount("3"), amount(" 2.5 ")], [3, 3, 2.5]);
expect([amount(null), amount(undefined), amount(""), amount("   ")], [0, 0, 0, 0], "nothing is a zero");
expect([amount("two"), amount(NaN), amount("3 bags")], [0, 0, 0], "what is no number");
expect(amount(-1), -1, "a number stays as it is");
const takes: __Same<Parameters<typeof amount>[0], string | number | null | undefined> = true; //: the type of the parameter stays as it was
assert(!/\\bas\\b|\\bany\\b|value!/.test(yourCode), "ask, without as, any or !");`,
      [B('اسأل عن `null` و`undefined` معاً: `value == null`، أو استعمل `??`.', 'Ask about `null` and `undefined` together: `value == null`, or use `??`.'), B('بعد `typeof value === "string"` تستطيع أن تنادي `trim`.', 'After `typeof value === "string"` you can call `trim`.'), B('‏`Number.isNaN(n) ? 0 : n` في الآخر.', '`Number.isNaN(n) ? 0 : n` at the end.')],
      `function amount(value: string | number | null | undefined): number {
  if (value === null || value === undefined) return 0;
  const number = typeof value === "string" ? Number(value.trim()) : value;
  return Number.isNaN(number) ? 0 : number;
}`),
    X(B('النوع `Delivery` يسمح بحالات مستحيلة. اكتبه من جديد كثلاثة أشكال، بحقل `kind`: ‏`"pickup"` ومعه `branch`، و`"courier"` ومعه `name` و`city`، و`"digital"` ومعه `email`. كل الحقول نصوص. ثم عدّل `where` لتعيد `"at Olaya"`، و`"Swift to Riyadh"`، و`"mail to reem@example.com"`.', 'The type `Delivery` allows impossible cases. Write it again as three shapes, with a field `kind`: `"pickup"` with a `branch`, `"courier"` with a `name` and a `city`, and `"digital"` with an `email`. All fields are texts. Then change `where` to return `"at Olaya"`, `"Swift to Riyadh"` and `"mail to reem@example.com"`.'),
      `type Delivery = { branch?: string; name?: string; city?: string; email?: string };

function where(delivery: Delivery): string {
  if (delivery.branch) return "at " + delivery.branch;
  return delivery.name + " to " + delivery.city;
}`,
      `expect(where({ kind: "pickup", branch: "Olaya" }), "at Olaya");
expect(where({ kind: "courier", name: "Swift", city: "Riyadh" }), "Swift to Riyadh");
expect(where({ kind: "digital", email: "reem@example.com" }), "mail to reem@example.com");
// @ts-expect-error a pickup with a city
const a: Delivery = { kind: "pickup", city: "Riyadh" };
// @ts-expect-error a courier without a city
const b: Delivery = { kind: "courier", name: "Swift" };
// @ts-expect-error nothing at all
const c: Delivery = {};
// @ts-expect-error a kind that we do not have
const d: Delivery = { kind: "drone", name: "Falcon", city: "Abha" };
const kinds: __Same<Delivery["kind"], "pickup" | "courier" | "digital"> = true; //: three kinds`,
      [B('‏`type Delivery = { kind: "pickup"; branch: string } | …`', '`type Delivery = { kind: "pickup"; branch: string } | …`'), B('اسأل عن `delivery.kind`، لا عن وجود الحقول.', 'Ask about `delivery.kind`, and not whether the fields are there.')],
      `type Delivery =
  | { kind: "pickup"; branch: string }
  | { kind: "courier"; name: string; city: string }
  | { kind: "digital"; email: string };

function where(delivery: Delivery): string {
  switch (delivery.kind) {
    case "pickup": return "at " + delivery.branch;
    case "courier": return delivery.name + " to " + delivery.city;
    case "digital": return "mail to " + delivery.email;
  }
}`),
    X(B('أضف إلى `Entry` حالة ثالثة: ‏`{ kind: "refund"; id: string; amount: number }`. ثم صحّح `cash` لتُنقص المبلغ المردود. وبدّل الجواب العادي في `default` بإنذار: `never` و`throw`، فلا تُنسى الحالة الرابعة. نص الخطأ يبدأ بـ`unknown`.', 'Add a third case to `Entry`: `{ kind: "refund"; id: string; amount: number }`. Then correct `cash`, so that it takes off the amount that was given back. And replace the normal answer in `default` with an alarm, `never` and a `throw`, so that nobody forgets a fourth case. The text of the error begins with `unknown`.'),
      `type Entry =
  | { kind: "sale"; id: string; amount: number }
  | { kind: "expense"; what: string; amount: number };

function cash(entries: readonly Entry[]): number {
  let sum = 0;
  for (const entry of entries) {
    switch (entry.kind) {
      case "sale": sum += entry.amount; break;
      default: sum -= entry.amount;
    }
  }
  return sum;
}`,
      `expect(cash([{ kind: "sale", id: "MK-1", amount: 184 }, { kind: "expense", what: "milk", amount: 40 }, { kind: "refund", id: "MK-1", amount: 92 }]), 52);
expect(cash([]), 0);
const kinds: __Same<Entry["kind"], "sale" | "expense" | "refund"> = true; //: three kinds of entry
let said = "";
try { cash([JSON.parse('{ "kind": "gift", "amount": 5 }')]); } catch (error) { said = error instanceof Error ? error.message : "something else"; }
assert(/^unknown/.test(said), "a kind that nobody knows must stop with an error that begins with unknown, and it said: " + JSON.stringify(said));
assert(/:\\s*never\\b|satisfies\\s+never\\b/.test(yourCode), "the alarm needs a never");
// @ts-expect-error a refund without the id of its order
() => cash([{ kind: "refund", amount: 5 }]);`,
      [B('‏`case` لكل حالة معروفة أولاً، ثم `default` للإنذار.', 'First a `case` for each kind that is known, and then `default` for the alarm.'), B('‏`const missing: never = entry;` ثم `throw new Error("unknown entry: " + …)`.', '`const missing: never = entry;`, and then `throw new Error("unknown entry: " + …)`.')],
      `type Entry =
  | { kind: "sale"; id: string; amount: number }
  | { kind: "expense"; what: string; amount: number }
  | { kind: "refund"; id: string; amount: number };

function cash(entries: readonly Entry[]): number {
  let sum = 0;
  for (const entry of entries) {
    switch (entry.kind) {
      case "sale": sum += entry.amount; break;
      case "expense":
      case "refund": sum -= entry.amount; break;
      default: {
        const missing: never = entry;
        throw new Error("unknown entry: " + JSON.stringify(missing));
      }
    }
  }
  return sum;
}`),
    X(B('هذه الدالة تجهّز رسائل تُرسل لاحقاً. وفيها ثلاث رسائل من TypeScript. أصلحها **بلا `!` وبلا `as`**. الطلب بلا زبون أو بلا هاتف يُترك. وما عُرف عند التجهيز يبقى كما هو، ولو تغيّر الطلب بعد ذلك.', 'This function prepares messages that are sent later. TypeScript has three messages about it. Repair them **without `!` and without `as`**. An order without a customer or without a phone is left out. And what was known when the message was prepared stays as it is, even if the order changes after that.'),
      `type Customer = { name: string; phone?: string };
type Order = { id: string; customer: Customer | null };

function prepare(orders: Order[], phones: Map<string, string>): (() => string)[] {
  const jobs: (() => string)[] = [];
  for (const order of orders) {
    if (order.customer === null) continue;
    if (phones.has(order.customer.name)) order.customer.phone = phones.get(order.customer.name);
    if (!order.customer.phone) continue;
    jobs.push(() => order.id + " to " + order.customer.phone.replace(/^0/, "+966"));
  }
  return jobs;
}`,
      `const orders: Order[] = [
  { id: "MK-1", customer: { name: "Reem", phone: "0500000000" } },
  { id: "MK-2", customer: null },
  { id: "MK-3", customer: { name: "Fahad" } },
  { id: "MK-4", customer: { name: "Maha" } },
];
const jobs = prepare(orders, new Map([["Maha", "0511111111"], ["Reem", "0522222222"]]));
orders[0].customer = null;
orders[3].customer = { name: "Noura" };
expect(jobs.map(job => job()), ["MK-1 to +966522222222", "MK-4 to +966511111111"], "the phone of the list comes first, and later changes do not matter");
expect(prepare([], new Map()), []);
assert(!/\\bas\\b|\\bany\\b|[\\w)\\]]!(?!=)/.test(yourCode), "without as, any or !");`,
      [B('خذ القيمة مرة في `const`، واسأل عنها.', 'Take the value once into a `const`, and ask about that.'), B('‏`const phone = phones.get(customer.name) ?? customer.phone;`', '`const phone = phones.get(customer.name) ?? customer.phone;`'), B('داخل الدالة الصغيرة استعمل الـ `const` فقط، لا `order.customer`.', 'Inside the small function use only your `const`, and not `order.customer`.')],
      `type Customer = { name: string; phone?: string };
type Order = { id: string; customer: Customer | null };

function prepare(orders: Order[], phones: Map<string, string>): (() => string)[] {
  const jobs: (() => string)[] = [];
  for (const { id, customer } of orders) {
    if (customer === null) continue;
    const phone = phones.get(customer.name) ?? customer.phone;
    if (!phone) continue;
    jobs.push(() => id + " to " + phone.replace(/^0/, "+966"));
  }
  return jobs;
}`)
  ],
  code: [
    C(B('قالب: حالات حقيقية وإنذار', 'A template: real cases and an alarm'), `type Message =
  | { kind: "text"; body: string }
  | { kind: "image"; url: string; caption?: string }
  | { kind: "place"; lat: number; lng: number };

const unknown = (value: never): never => { throw new Error("unknown: " + JSON.stringify(value)); };

function preview(message: Message): string {
  switch (message.kind) {
    case "text": return message.body.slice(0, 20);
    case "image": return "[image] " + (message.caption ?? "");
    case "place": return \`[place] \${message.lat}, \${message.lng}\`;
    default: return unknown(message);        // one alarm for the whole program
  }
}
console.log(preview({ kind: "text", body: "Two bags of Decaf, please" }));
console.log(preview({ kind: "place", lat: 24.71, lng: 46.67 }));`, { run: 'ts' })
  ],
  words: [
    W('union type', 'نوع معناه «هذا أو ذاك»، وبين الأنواع علامة `|`.', 'A type that means “this or that”, with a `|` between the types.', 'string | number'),
    W('literal type', 'نوع فيه قيمة واحدة بعينها، مثل كلمة أو رقم.', 'A type that holds one exact value, such as a word or a number.', 'type Status = "new" | "paid";'),
    W('narrowing', 'أن تسأل عن القيمة، فتعرف TypeScript في هذا الفرع أي نوع هي.', 'When you ask about a value, so that TypeScript knows its type in that branch.', 'if (typeof value === "string") …'),
    W('discriminated union', 'أشكال فيها كلها حقل واحد مشترك، وقيمته تقول أي شكل هو.', 'Shapes that all have one field in common, whose value tells which shape it is.', '{ kind: "cash"; given: number } | { kind: "card"; last4: string }'),
    W('never', 'نوع بلا أي قيمة: لا يمكن أن يصل شيء إلى هنا.', 'A type without any value: nothing can ever arrive here.', 'const missing: never = payment;'),
    W('exhaustive check', 'سطر يعترض عند الفحص إن نسيت حالة من الحالات.', 'A line that complains while the types are checked if you forgot one of the cases.', 'default: return unknown(message);')
  ],
  read: [
    R('TypeScript: Narrowing', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', 'كل الأسئلة التي تفهمها TypeScript، والاتحاد بحقل مشترك، و`never`. أهم صفحة في هذا الأسبوع.', 'All the questions that TypeScript understands, unions with a common field, and `never`. The most important page of this week.'),
    R('TypeScript: Union Types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types', 'بداية قصيرة عن «هذا أو ذاك»، وعن الكلمات كأنواع.', 'A short start about “this or that”, and about words as types.')
  ],
  challenge: B('اكتب على ورقة كل ما يمكن أن يحدث لطلب في متجرك: جديد، مدفوع، أُرسل مع مندوب ورقم تتبع، سُلّم في وقت، أُلغي لسبب.\n\n1. اكتب `type OrderState` بشكل لكل حالة. أي حقل يخص أي حالة؟\n2. اكتب دالة `line(state)` تعيد سطراً للزبون، وفي آخرها إنذار.\n3. أضف حالة «أُعيد الطلب»، ولا تبحث عن أي مكان: دع الرسائل تقودك.',
        'Write on paper all that can happen to an order of your shop: it is new, it is paid, it was sent with a courier and a tracking number, it was delivered at some time, it was cancelled for a reason.\n\n1. Write a `type OrderState` with one shape for each case. Which field belongs to which case?\n2. Write a function `line(state)` that returns a line for the customer, with an alarm at the end.\n3. Add the case “the order came back”, and do not look for any places: let the messages lead you.'),
  quiz: [
    Q(B('‏`status` من نوع `"new" | "paid"`. ماذا تقول TypeScript عن هذا الشرط؟\n\n```ts\n\nconst check = (status: "new" | "paid") => status === "Paid";\n\n```', '`status` is a `"new" | "paid"`. What does TypeScript say about this condition?\n\n```ts\n\nconst check = (status: "new" | "paid") => status === "Paid";\n\n```'), [
      B('لا يمكن أن يتحقق أبداً', 'it can never be true'),
      B('سليم، فالاثنان نصان', 'it is fine, as both are texts'),
      B('تحتاج إلى `==` مكان `===`', 'it needs a `==` in place of the `===`'),
      B('تحوّل الحرف الكبير وحدها', 'it changes the capital letter by itself')
    ], B('لا توجد قيمة مشتركة بين النوعين، فالمقارنة خطأ كتابة أكيد.', 'The two types have no value in common, so the comparison is a typing mistake for sure.')),
    Q(B('الخصم `discount?: number`، و`0` تعني «اتفقنا على لا خصم». كيف تسأل إن كان معروفاً؟', 'There is a `discount?: number`, and `0` means “we agreed on no discount”. How do you ask whether it is known?'), [
      '`discount !== undefined`',
      '`Boolean(discount) === true`',
      '`discount > 0`',
      '`!!discount`'
    ], B('الثلاثة الأخرى ترفض الصفر أيضاً. و TypeScript راضية عنها كلها، فهذا فرق في المعنى.', 'The other three turn a zero away too. TypeScript is happy with all of them, as the difference is in what you mean.')),
    Q(B('لماذا نضع `kind` بدل حقول اختيارية كثيرة؟', 'Why do we use a `kind` in place of many optional fields?'), [
      B('الحالات المستحيلة لا يمكن كتابتها', 'impossible cases cannot be written'),
      B('الكائن يصير أصغر في الذاكرة', 'the object takes less memory'),
      B('‏`JSON.stringify` تصير أسرع', '`JSON.stringify` gets faster'),
      B('‏Node يفحص الحقول وقت التشغيل', 'Node.js checks the fields at run time')
    ], B('بطاقة ومعها نقد ليست حالة في المتجر. ومع `kind` ترفضها TypeScript قبل أن تصل إلى أحد.', 'A card with cash is no case of the shop. With a `kind`, TypeScript refuses it before it reaches anybody.')),
    Q(B('في آخر `switch` كتب زميلك `default: return "card"`. ما المشكلة؟', 'At the end of a `switch` your colleague wrote `default: return "card"`. What is the problem?'), [
      B('كل حالة جديدة تصير بطاقة بصمت', 'each new case becomes a card, in silence'),
      B('‏`default` أبطأ من `case` بكثير', 'a `default` is much slower than a `case`'),
      B('‏`switch` لا تقبل نصاً بعد `return`', 'a `switch` takes no text after a `return`'),
      B('‏`default` يجب أن تكون في الأول', 'the `default` has to come first')
    ], B('سطر واحد يعطي جواباً لكل شيء يطفئ الإنذار. فلا رسالة حين تضيف المحفظة.', 'One line with an answer for everything turns the alarm off. There is no message when you add the wallet.')),
    Q(B('سألت `if (map.has(id))`، ثم `map.get(id)` ما زالت قد تكون `undefined`. ما العلاج؟', 'You asked `if (map.has(id))`, and `map.get(id)` may still be `undefined`. What is the cure?'), [
      B('خذها في `const`، ثم اسأل عنها', 'take it into a `const`, and ask about that'),
      B('اكتب `map.get(id)!` لأنك سألت', 'write `map.get(id)!`, as you have asked'),
      B('اسأل `has` مرتين متتاليتين', 'ask `has` twice, one after the other'),
      B('غيّر نوع الـ `Map` إلى `any`', 'change the type of the `Map` to `any`')
    ], B('‏`has` و`get` سؤالان منفصلان عندها. وقيمة في `const` لا يغيّرها أحد بعد السؤال.', 'To TypeScript, `has` and `get` are two separate questions. Nobody can change a value in a `const` after you asked.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Shape = { kind: "bag"; grams: number } | { kind: "box"; bags: number };\nconst grams = (shape: Shape): number => (shape.kind === "bag" ? shape.grams : shape.bags * 250);\nconsole.log(grams({ kind: "bag", grams: 1000 }) + grams({ kind: "box", bags: 6 }));\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Shape = { kind: "bag"; grams: number } | { kind: "box"; bags: number };\nconst grams = (shape: Shape): number => (shape.kind === "bag" ? shape.grams : shape.bags * 250);\nconsole.log(grams({ kind: "bag", grams: 1000 }) + grams({ kind: "box", bags: 6 }));\n\n```'), ['2500'], B('‏1000 من الكيس، و6 في 250 من العلبة. وكل فرع يعرف حقوله بعد السؤال.', '1000 from the bag, and 6 times 250 from the box. Each branch knows its own fields after the question.'), {}),
    T(B('اكتب اسم النوع الذي لا توجد له أي قيمة.', 'Write the name of the type that has no value at all.'), ['never'], B('يبقى في الآخر بعد أن تسأل عن كل الحالات. فإن بقيت حالة، فليس `never`، وتظهر رسالة.', 'It is what is left after you asked about all cases. If a case is left, it is not `never`, and there is a message.'), {}),
    T(B('اكتب السؤال الذي يعرف أن `value` نص، بـ`typeof`. (الشرط وحده)', 'Write the question that tells whether `value` is text, with `typeof`. (only the condition)'), ['typeof value === "string"', 'typeof value === \'string\'', 'typeof value == "string"', 'typeof value == \'string\'', '"string" === typeof value'], B('‏JavaScript عادية، وTypeScript تقرأ السؤال وتفهمه.', 'It is plain JavaScript, and TypeScript reads the question and understands it.'), { sp: 0 }),
    O(B('رتّب كيف تضيف طريقة دفع جديدة إلى برنامج فيه إنذار.', 'Put the way to add a new kind of payment, in a program with an alarm, in order.'), [
      B('أضف الشكل الجديد إلى `Payment`', 'add the new shape to `Payment`'),
      B('شغّل `npm run check`', 'run `npm run check`'),
      B('أضف `case` في كل مكان سمّته الرسائل', 'add a `case` in each place that the messages name'),
      B('شغّل الفحص حتى يسكت', 'run the check until it is silent'),
      B('جرّب الدفع الجديد في اختبار', 'try the new payment in a test')
    ], B('النوع أولاً، فتصير الرسائل قائمة عملك. والاختبار في الآخر، لأن الرسوم الخطأ نوعها صحيح.', 'The type comes first, and the messages become your list of work. The test comes last, as a wrong fee still has the right type.'))
  ]
};
