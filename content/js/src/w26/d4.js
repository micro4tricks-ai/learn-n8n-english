// JavaScript week 26, day 4 — types that compute: mapped types for every field, a question inside a type, taking a part out with infer, texts with a pattern, and how to test a type and when to stop.
// Checked 2027-01-02: TypeScript handbook (mapped, conditional and template literal types); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أنواع تحسب', 'Types that compute'),
  goal: B('تعطي شيئاً لكل حقل، وتسأل داخل النوع، وتأخذ جزءاً منه بـ`infer`، وتصف شكل نص، وتختبر الأنواع، وتعرف متى تكتب ثلاثة أسطر بيدك بدلاً منها.',
        'You give something to each field, ask a question inside a type, take a part out with `infer`, describe the pattern of a text, test your types, and know when to write three lines by hand.'),
  learn: [
    L(B('شيء لكل حقل', 'Something for every field'),
      B('في نموذج الطلب أربعة حقول. ولكل حقل عنوان يظهر فوقه، ورسالة خطأ قد تظهر تحته. وحين أُضيف `branch` إلى `Order`، نُسي عنوانه، فظهر فوق الحقل: undefined.\n\nتريد نوعاً يقول: «**لكل** حقل في `Order`، نص». لا تكتب الأسماء مرة ثانية، مُرّ عليها:\n\n`type Labels<T> = { [Key in keyof T]: string };`\n\nتُقرأ مثل حلقة: لكل `Key` من أسماء حقول `T`، حقل بالاسم نفسه، ونوعه `string`. اسمها **نوع محوّل**. وهكذا كُتبت `Partial` نفسها:\n\n`type Partial<T> = { [Key in keyof T]?: T[Key] };`\n\nوبعلامة واحدة تغيّر الحقول:\n\n- ‏`?` تجعله قد يغيب، و`-?` تجعله واجباً.\n- ‏`readonly` للقراءة فقط، و`-readonly` تزيلها.\n\nوفي الداخل تستطيع أن تستعمل `T[Key]`، نوع هذا الحقل بالذات. فعمود في جدول يعرف كيف يعرض قيمته:\n\n`type Columns<T> = { [Key in keyof T]: { title: string; show: (value: T[Key]) => string } };`\n\nفدالة العرض لحقل `total` تأخذ رقماً، ولحقل `paid` تأخذ صح أو خطأ. ولو أضفت حقلاً، طلبت منك TypeScript عموده.\n\n**استعملها حين يكون لكل حقل شيء مقابل:** عناوين، أخطاء، أعمدة، قواعد فحص. وإن أردت بعض الحقول فقط، فالأسماء بيدك أوضح.',
        'The form of an order has four fields. Each has a label above it, and an error message that may show below it. When `branch` was added to `Order`, its label was forgotten, and above the field it said: undefined.\n\nYou want a type that says: “for **each** field of `Order`, a text”. Do not write the names a second time. Walk through them:\n\n`type Labels<T> = { [Key in keyof T]: string };`\n\nRead it like a loop: for each `Key` of the names of the fields of `T`, a field with the same name, of type `string`. It is called a **mapped type**. And this is how `Partial` itself is written:\n\n`type Partial<T> = { [Key in keyof T]?: T[Key] };`\n\nOne sign changes the fields:\n\n- `?` lets a field be missing, and `-?` makes it needed.\n- `readonly` is for reading only, and `-readonly` takes that away.\n\nInside you can use `T[Key]`, the type of just this field. So a column of a table knows how to show its value:\n\n`type Columns<T> = { [Key in keyof T]: { title: string; show: (value: T[Key]) => string } };`\n\nThe function that shows the `total` takes a number, and the one for `paid` takes a true or false. And if you add a field, TypeScript asks you for its column.\n\n**Use it where each field has something that goes with it:** labels, errors, columns, rules. If you want only some of the fields, names written by hand are clearer.'),
      `type Order = { customer: string; total: number; paid: boolean };

type Errors<T> = { [Key in keyof T]?: string };
function check(order: Order): Errors<Order> {
  const errors: Errors<Order> = {};
  if (order.customer.trim() === "") errors.customer = "Who is it for?";
  if (order.total <= 0) errors.total = "More than zero, please";
  return errors;
}
console.log(check({ customer: " ", total: 184, paid: false }));

type Columns<T> = { [Key in keyof T]: { title: string; show: (value: T[Key]) => string } };
const columns: Columns<Order> = {
  customer: { title: "Customer", show: value => value },
  total: { title: "SAR", show: value => value.toFixed(2) },       // a number, and it knows
  paid: { title: "Paid", show: value => value ? "yes" : "no" },
};
console.log(columns.total.title, columns.total.show(184), columns.paid.show(true));

const labels: { [Key in keyof Order]: string } = { customer: "Customer", total: "Total" };     // one is missing`,
      B('رسالة الخطأ كُتبت في `errors.phone_number`، والحقل اسمه `phone`. فلم تظهر، والزر رمادي، ولا أحد يعرف لماذا.', 'The error was written to `errors.phone_number`, and the field was called `phone`. So it did not show, the button was grey, and nobody knew why.'), { run: 'ts', err: 1 }),
    L(B('سؤال داخل النوع', 'A question inside a type'),
      B('تحفظ الطلب بـ`JSON.stringify`، ثم تقرؤه. كان `at` من نوع `Date`، وعاد **نصاً**. ولو كتبت `as Order`، لقال لك النوع إن `order.at.getFullYear()` صحيحة، ولسقطت عند التشغيل.\n\nتريد نوعاً يصف «شكل الطلب بعد JSON»: كل `Date` تصير `string`، وما عداها يبقى. هذا يحتاج إلى سؤال:\n\n`type Json<T> = T extends Date ? string : T;`\n\nهي `شرط ? نعم : لا` التي تعرفها، لكن للأنواع: هل `T` يناسب `Date`؟ اسمها **نوع شرطي**. وتجتمع مع الحلقة لتصل إلى الحقول في الداخل.\n\n**وعد من أمس: الحقول الرقمية وحدها.** مُرّ على الحقول، وضع اسم الحقل إن كان رقماً، و`never` إن لم يكن، ثم خذ كل القيم:\n\n`type NumberKeys<T> = { [Key in keyof T]: T[Key] extends number ? Key : never }[keyof T];`\n\nو`never` تختفي من الاتحاد: «لا شيء».\n\n**ومع اتحاد تُسأل عن كل اختيار وحده.** ‏`Json<Date | number>` هي `Json<Date> | Json<number>`. اسم ذلك **التوزيع**. وبه تعمل `Exclude`: ‏`T extends Gone ? never : T`، تسأل كل كلمة، وتُسقط المحذوفة. وإن لم ترد التوزيع، فضع قوسين: ‏`[T] extends [Date]`.\n\nتحتاج إلى أن **تقرأ** هذا كثيراً، فأنواع المكتبات مليئة به. وتحتاج إلى أن تكتبه نادراً.',
        'You save an order with `JSON.stringify`, and read it again. The `at` was a `Date`, and it came back as **text**. If you had written `as Order`, the type would tell you that `order.at.getFullYear()` is right, and it would fail when it runs.\n\nYou want a type that describes “the order after JSON”: each `Date` becomes a `string`, and all the rest stays. That needs a question:\n\n`type Json<T> = T extends Date ? string : T;`\n\nIt is the `condition ? yes : no` that you know, but for types: does `T` fit `Date`? It is called a **conditional type**. Together with the loop it gets to the fields inside.\n\n**A promise from yesterday: only the fields with numbers.** Walk through the fields, put the name of the field if it is a number, and `never` if it is not, and then take all the values:\n\n`type NumberKeys<T> = { [Key in keyof T]: T[Key] extends number ? Key : never }[keyof T];`\n\nAnd `never` falls out of a union: “nothing”.\n\n**With a union, each choice is asked by itself.** `Json<Date | number>` is `Json<Date> | Json<number>`. It is said that the question is **distributed**. That is how `Exclude` works: `T extends Gone ? never : T` asks each word, and drops the ones to leave out. If you do not want that, put brackets: `[T] extends [Date]`.\n\nYou will have to **read** this often, as the types of libraries are full of it. You will have to write it rarely.'),
      `type Json<T> =
  T extends Date ? string :
  T extends object ? { [Key in keyof T]: Json<T[Key]> } :
  T;

type Order = { id: string; at: Date; items: { name: string; roasted: Date }[] };
const order: Order = { id: "MK-1", at: new Date("2027-01-02T09:00:00Z"), items: [{ name: "Decaf", roasted: new Date("2026-12-30T00:00:00Z") }] };

const read: Json<Order> = JSON.parse(JSON.stringify(order));
console.log(read.at.slice(0, 10), read.items[0]?.roasted.slice(0, 10));       // texts, in the list too

type NumberKeys<T> = { [Key in keyof T]: T[Key] extends number ? Key : never }[keyof T];
type Row = { name: string; bags: number; price: number };
const key: NumberKeys<Row> = "price";
console.log(key);

const text: NumberKeys<Row> = "name";                             // this one is a text
read.at.getFullYear();                                            // would fail when it runs`,
      B('‏`localStorage` حفظ وقت إغلاق اليوم، وقُرئ كأنه `Date`. فسقطت صفحة التقرير عند كل من أعاد فتحها، ولم تسقط عند من بناها.', '`localStorage` kept the time at which the day was closed, and it was read as if it were a `Date`. The report failed for everybody who opened it again, and not for the one who built it.'), { run: 'ts', err: 1 }),
    L(B('‏`infer`: خذ الجزء الذي في الداخل', '`infer`: take the part that is inside'),
      B('أمس أخذت نوع عنصر القائمة بـ`[number]`، وقبله ما داخل الوعد بـ`Awaited`. كيف كُتبت `Awaited`؟ بسؤال فيه **فراغ**:\n\n`type Inside<T> = T extends Promise<infer Value> ? Value : T;`\n\nتُقرأ: هل `T` وعد بشيء ما؟ سمِّ هذا الشيء `Value`. إن نعم فأعطني `Value`، وإلا فأعطني `T` كما هي.\n\n‏`infer` تعني: «استنتج ما يقع في هذا المكان، وأعطه اسماً». وتضعها حيث تريد:\n\n- ‏`T extends readonly (infer Item)[] ? Item : never`: عنصر القائمة.\n- ‏`T extends (...args: never[]) => infer R ? R : never`: ما تعيده الدالة. هذه هي `ReturnType`.\n- ‏`T extends (data: infer Data) => string ? Data : never`: الوسيط الأول.\n\n**متى تكتبها بيدك؟** حين لا توجد أداة جاهزة. مثال حقيقي: جدول قوالب رسائل، كل قالب دالة تأخذ بيانات مختلفة. لا تكتب خريطة `Messages` بجانبه، بل اشتقها منه: مُرّ على القوالب، ومن كل دالة خذ نوع وسيطها.\n\nفتضيف قالباً واحداً في مكان واحد، وتعرف `render` بياناته وحدها.\n\n**وانتبه إلى الفرع الثاني.** ‏`: never` تعني «لو لم يناسب فلا شيء». وخطأ في القالب سيظهر لك كرسالة غريبة بعيدة: «لا يمكن إسناد كذا إلى never». حين ترى `never` في مكان لا تتوقعه، فابحث عن سؤال كان جوابه «لا».',
        'Yesterday you took the type of an item of a list with `[number]`, and the day before, what is in a promise with `Awaited`. How is `Awaited` written? With a question that has **a gap** in it:\n\n`type Inside<T> = T extends Promise<infer Value> ? Value : T;`\n\nRead it: is `T` a promise of something? Call this something `Value`. If yes, give me `Value`, and if not, give me `T` as it is.\n\n`infer` means: “work out what is at this place, and give it a name”. You put it where you want:\n\n- `T extends readonly (infer Item)[] ? Item : never`: the item of a list.\n- `T extends (...args: never[]) => infer R ? R : never`: what a function returns. This is `ReturnType`.\n- `T extends (data: infer Data) => string ? Data : never`: the first parameter.\n\n**When do you write it yourself?** When there is no ready tool. Here is a real case: a table with templates of messages, where each template is a function that takes data of its own. Do not write the map `Messages` next to it, but derive it: walk through the templates, and take the type of the parameter out of each function.\n\nSo you add one template in one place, and `render` knows its data by itself.\n\n**And watch the second branch.** `: never` means “if it does not fit, then nothing”. A mistake in a template will show as a strange message somewhere else: “not assignable to never”. When you see a `never` where you do not expect it, look for a question whose answer was “no”.'),
      `const TEMPLATES = {
  paid: (data: { id: string; total: number }) => \`\${data.id}: we got \${data.total.toFixed(2)} SAR\`,
  late: (data: { id: string; days: number }) => \`\${data.id}: \${data.days} days late, sorry\`,
};
type DataOf<T> = T extends (data: infer Data) => string ? Data : never;
type Messages = { [Name in keyof typeof TEMPLATES]: DataOf<(typeof TEMPLATES)[Name]> };

const table: { [Name in keyof Messages]: (data: Messages[Name]) => string } = TEMPLATES;
function render<Name extends keyof Messages>(name: Name, data: Messages[Name]): string {
  return table[name](data);
}
console.log(render("paid", { id: "MK-1", total: 184 }));
console.log(render("late", { id: "MK-2", days: 3 }));

type Item<T> = T extends readonly (infer One)[] ? One : never;
const bags: Item<number[]> = 2;
const none: Item<number> = 2;                                     // not a list, so never
render("late", { id: "MK-2", total: 92 });
console.log(bags);`,
      B('نسخوا نوع بيانات كل قالب إلى ملف `types`. وبعد سنة كان أحد عشر نوعاً من أربعين لا يطابق قالبه.', 'They copied the type of the data of each template into a file `types`. A year later eleven of the forty did not match their template.'), { run: 'ts', err: 1 }),
    L(B('نصوص لها شكل', 'Texts with a pattern'),
      B('رقم الطلب `"MK-1042"`، ورقم الهاتف `"0500000000"`. كلاهما `string`، فمن السهل أن تضع أحدهما مكان الآخر. أنواع النصوص تستطيع أن تصف **شكل** النص، بالعلامة نفسها التي تكتب بها النصوص:\n\n`` type OrderId = `MK-${number}`; ``\n\nفـ`"MK-1042"` مقبول، و`"1042"` رسالة. ومع اتحادات تُضرب الاختيارات في بعضها:\n\n`` type Sku = `${Coffee}-${Size}`; ``\n\nثلاثة أنواع من القهوة في حجمين: ستة رموز، ولا واحد منها كُتب بيدك.\n\n**حدودها، وكلها مهمة:**\n\n1. **هي فحص للكود، لا لما يأتي من الخارج.** نص من نموذج نوعه `string`، ولا يصير `OrderId` إلا بعد حارس فيه تعبير نمطي (الأسبوع العشرون).\n2. **‏`${number}` أوسع مما تظن.** تقبل `"MK-1.5"` و`"MK--3"` و`"MK-007"`. فليست مكان التعبير النمطي.\n3. **الضرب يكبر بسرعة.** عشرة ألوان في عشرين قياساً في خمسين اسماً: عشرة آلاف نص، ويبطؤ المحرر. وعند مئة ألف ترفضها TypeScript.\n\nأين تنفع فعلاً؟ أسماء تبنيها من أسماء: مفاتيح إعدادات، أسماء أحداث مثل `order:paid`، رموز منتجات. ولرقم الطلب غداً طريقة أنسب: رقم «مختوم» لا يُصنع إلا من باب واحد.',
        'The number of an order is `"MK-1042"`, and a phone number is `"0500000000"`. Both are a `string`, so it is easy to put one in the place of the other. Types of texts can describe the **pattern** of a text, with the same signs with which you write texts:\n\n`` type OrderId = `MK-${number}`; ``\n\nSo `"MK-1042"` is fine, and `"1042"` is a message. With unions, each choice is joined with each of the others:\n\n`` type Sku = `${Coffee}-${Size}`; ``\n\nThree kinds of coffee in two sizes: six codes, and none of them written by hand.\n\n**Its limits, and all of them matter:**\n\n1. **It checks code, and not what comes from outside.** A text from a form is a `string`, and becomes an `OrderId` only after a guard with a regular expression (week twenty).\n2. **`${number}` is wider than you think.** It takes `"MK-1.5"`, `"MK--3"` and `"MK-007"`. So it does not replace a regular expression.\n3. **The number of choices grows fast.** Ten colours by twenty sizes by fifty names: ten thousand texts, and the editor gets slow. At a hundred thousand TypeScript refuses it.\n\nWhere is it really useful? For names that you build from names: keys of settings, names of events such as `order:paid`, codes of products. For the number of an order there is a better way tomorrow: a “stamped” id that can be made at one door only.'),
      `type OrderId = \`MK-\${number}\`;
const open = (id: OrderId): string => "opening " + id;
console.log(open("MK-1042"), "|", open("MK-1.5"), "|", open("MK-007"));       // wider than you think

type Coffee = "house" | "decaf";
type Size = "250" | "1000";
type Sku = \`\${Coffee}-\${Size}\`;                                   // four codes
const stock: Record<Sku, number> = { "house-250": 12, "house-1000": 3, "decaf-250": 0, "decaf-1000": 5 };
const sku = (coffee: Coffee, size: Size): Sku => \`\${coffee}-\${size}\`;
console.log(stock[sku("decaf", "1000")]);

const isOrderId = (text: string): text is OrderId => /^MK-[1-9]\\d{0,6}$/.test(text);
const typed: string = "MK-1042";                                  // from a form
if (isOrderId(typed)) console.log(open(typed));

open("0500000000");
open(typed);`,
      B('دالة `refund(id: string, phone: string)` نوديت والوسيطان معكوسان. بحثت عن طلب رقمه `0500000000`، ولم تجده، وقالت للزبون: لا يوجد طلب.', 'A function `refund(id: string, phone: string)` was called with the two the wrong way round. It looked for an order with the number `0500000000`, found none, and told the customer: there is no such order.'), { run: 'ts', err: 1 }),
    L(B('افحص النوع، واعرف متى تقف', 'Test the type, and know when to stop'),
      B('النوع الذي يحسب هو **كود**. يخطئ مثل الكود، لكن خطأه صامت: نوع صار `any` أو `never` لا يطبع شيئاً. فافحصه بطريقتين، وكلتاهما في ملف عادي يقرؤه `tsc`:\n\n1. **هذا يجب أن يُقبل، وذاك يجب أن يُرفض.** سطر فوقه `// @ts-expect-error سبب`. إن لم يكن فيه خطأ، فالتعليق نفسه يصير خطأ. فهو اختبار حقيقي.\n2. **هذان النوعان متطابقان.** أداة صغيرة `Same<A, B>` تعطي `true` أو `false`، وسطر: ‏`const t1: Same<Shown, { name: string }> = true;`\n\nتمارين هذا الأسبوع كلها تُفحص هكذا. وستستعملها في مشروع الغد.\n\n**ومتى تقف؟** الأنواع لتساعد من يقرأ. وهذه علامات أنك تجاوزت:\n\n- سؤال داخل سؤال داخل سؤال، ولا تستطيع أن تشرحه لسارة في دقيقة.\n- رسالة الخطأ أطول من الدالة، ولا أحد يفهم منها ما المطلوب.\n- النوع يستعمله مكان واحد. اكتب ثلاثة أسطر بيدك.\n- احتجت إلى `as` في الداخل أكثر من مرة لتُسكت النوع.\n\n**وفكّر من الجهة الأخرى قبل أن تحسب.** بدل «احسب أسماء الحقول الرقمية في `T`»، قل: «أعطني أي قائمة لعناصرها حقل بهذا الاسم وهو رقم»: ‏`items: readonly Record<Key, number>[]`. سطر واحد بلا شرط، ورسالته تُقرأ. المثال يقارن بينهما.',
        'A type that computes is **code**. It goes wrong like code, but its mistake is silent: a type that became `any` or `never` prints nothing. So test it, in two ways, both in an ordinary file that `tsc` reads:\n\n1. **This has to be accepted, and that has to be refused.** A line with `// @ts-expect-error why` above it. If there is no error in it, the comment itself becomes an error. So it is a real test.\n2. **These two types are the same.** A small tool `Same<A, B>` gives `true` or `false`, and a line: `const t1: Same<Shown, { name: string }> = true;`\n\nAll the drills of this week are checked like that. And you will use it in the project.\n\n**And when do you stop?** Types are there to help whoever reads. These are signs that you went too far:\n\n- There is a question in a question in a question, and you cannot explain it to Sara in one minute.\n- The error message is longer than the function, and nobody learns from it what is wanted.\n- The type is used in one place. Write three lines by hand.\n- You needed an `as` inside, more than once, to make the type be quiet.\n\n**And think from the other side before you compute.** In place of “work out the names of the fields of `T` that are numbers”, say: “give me any list whose items have a field of this name, and it is a number”: `items: readonly Record<Key, number>[]`. That is one line, without a question, and its message can be read. The example compares the two.'),
      `type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

type Coffee = { name: string; price: number; cost: number };
type Shown = Omit<Coffee, "cost">;
const t1: Same<Shown, { name: string; price: number }> = true;
const t2: Same<Shown, Coffee> = false;
// @ts-expect-error the cost is not shown
const t3: keyof Shown = "cost";
// @ts-expect-error there is no mistake in this line, and that is a mistake
const t4: keyof Shown = "price";

// from the other side: no question, and a message that can be read
function sumBy<Key extends string>(items: readonly Record<Key, number>[], key: Key): number {
  return items.reduce((sum, item) => sum + item[key], 0);
}
const coffees: Coffee[] = [{ name: "Decaf", price: 100, cost: 61 }, { name: "House blend", price: 92, cost: 55 }];
console.log(sumBy(coffees, "price"), sumBy(coffees, "cost"));
sumBy(coffees, "name");`,
      B('نوع من أربعين سطراً يفحص عناوين الواجهة. تركه صاحبه وانتقل، وبعد شهرين وُضع `any` فوقه لأن أحداً لم يستطع أن يضيف عنواناً.', 'A type of forty lines checked the addresses of an API. Its author moved on, and two months later an `any` was put over it, because nobody could add an address.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول أضف حقلاً `branch: string` إلى `Order`.', 'In the first example add a field `branch: string` to `Order`.', 'ثلاث رسائل: في `check` المنادى، وفي الأعمدة، وفي العناوين.', 'Three messages: at the call of `check`, at the columns, and at the labels.'),
    P('في المثال الثاني غيّر `JSON.parse(…)` إلى `order` مباشرة.', 'In the second example change `JSON.parse(…)` into just `order`.', 'رسالة: ‏`Date` ليست `string`. ‏`JSON.parse` كانت تعيد `any`.', 'A message: a `Date` is not a `string`. `JSON.parse` gave an `any`.'),
    P('في المثال الثالث أضف قالباً `refund` بياناته `id` و`amount`، ثم ارسمه.', 'In the third example add a template `refund` with an `id` and an `amount`, and render it.', 'لم تكتب أي نوع آخر.', 'You wrote no other type.'),
    P('في المثال الرابع أضف حجماً `"500"` إلى `Size`.', 'In the fourth example add a size `"500"` to `Size`.', 'رسالة في `stock`: ينقصه رمزان. ما هما؟', 'A message at `stock`: two codes are missing. Which ones?'),
    P('في المثال الخامس احذف سطر التعليق فوق `t3`، ثم أعده.', 'In the fifth example take away the comment above `t3`, and then put it back.', 'بلا التعليق تظهر الرسالة الحقيقية.', 'Without the comment the real message shows.'),
    P('افتح ملف أنواع لمكتبة تستعملها (`.d.ts`)، واقرأ نوعاً واحداً فيه سؤال.', 'Open a types file (`.d.ts`) of a library that you use, and read one type with a question in it.', 'قل بجملة: متى يكون الجواب نعم، ومتى لا؟', 'Say it in one sentence: when is the answer yes, and when is it no?')
  ],
  drills: [
    X(B('اكتب `Errors<T>`: لكل حقل نص قد يغيب. ثم اكتب `check(draft)`: ‏`customer` لا يكون فارغاً، و`bags` عدد صحيح من 1 إلى 50، و`isFine(errors)` تعيد `true` إن لم يكن فيه أي خطأ.', 'Write `Errors<T>`: for each field a text that may be missing. Then write `check(draft)`: the `customer` may not be empty, and `bags` is a whole number from 1 to 50. And `isFine(errors)` returns `true` if there is no error in it.'),
      `type Draft = { customer: string; bags: number; note: string };

type Errors<T> = object;

function check(draft: Draft): Errors<Draft> {
  return {};
}
function isFine(errors: Errors<Draft>): boolean {
  return false;
}`,
      `const t1: __Same<Errors<Draft>, { customer?: string; bags?: string; note?: string }> = true; //: Errors<Draft> has a text that may be missing for each field
const t2: __Same<Errors<{ city: number }>, { city?: string }> = true; //: and it works for any type
const good = check({ customer: "Reem", bags: 2, note: "" });
expect([good, isFine(good)], [{}, true]);
const bad = check({ customer: "  ", bags: 0, note: "" });
expect(Object.keys(bad).sort(), ["bags", "customer"]);
expect(isFine(bad), false);
expect([1, 50, 51, 2.5, NaN].map(bags => isFine(check({ customer: "Reem", bags, note: "" }))), [true, true, false, false, false], "the number of bags");
// @ts-expect-error there is no such field
() => bad.phone;`,
      [B('‏`{ [Key in keyof T]?: string }`', '`{ [Key in keyof T]?: string }`'), B('‏`Number.isInteger(draft.bags)` ترفض `NaN` والكسور.', '`Number.isInteger(draft.bags)` refuses `NaN` and parts of a number.'), B('‏`Object.keys(errors).length === 0`', '`Object.keys(errors).length === 0`')],
      `type Draft = { customer: string; bags: number; note: string };

type Errors<T> = { [Key in keyof T]?: string };

function check(draft: Draft): Errors<Draft> {
  const errors: Errors<Draft> = {};
  if (draft.customer.trim() === "") errors.customer = "Who is it for?";
  if (!Number.isInteger(draft.bags) || draft.bags < 1 || draft.bags > 50) errors.bags = "A whole number from 1 to 50";
  return errors;
}
function isFine(errors: Errors<Draft>): boolean {
  return Object.keys(errors).length === 0;
}`),
    X(B('اكتب `Json<T>`: كل `Date`، ولو في الداخل أو في قائمة، تصير `string`. ثم اكتب `revive(json)` تعيد `Order` حقيقياً من شكله بعد JSON.', 'Write `Json<T>`: each `Date`, also deeper inside or in a list, becomes a `string`. Then write `revive(json)`, which gives a real `Order` back from its shape after JSON.'),
      `type Order = { id: string; at: Date; items: { name: string; roasted: Date }[] };

type Json<T> = T;

function revive(json: Json<Order>): Order {
  return json;
}`,
      `type After = Json<Order>;
const t1: __Same<After["at"], string> = true; //: after JSON the field at is a string
const t2: __Same<After["id"], string> = true; //: the field id stays a string
const t3: __Same<After["items"][number]["roasted"], string> = true; //: the dates inside the list become strings too
const t4: __Same<Json<{ n: number; b: boolean }>, { n: number; b: boolean }> = true; //: numbers and booleans stay as they are
const order: Order = { id: "MK-1", at: new Date("2027-01-02T09:00:00Z"), items: [{ name: "Decaf", roasted: new Date("2026-12-30T00:00:00Z") }] };
const back = revive(JSON.parse(JSON.stringify(order)));
expect(back.at instanceof Date && back.at.getUTCFullYear(), 2027);
expect(back.items[0]?.roasted instanceof Date, true, "the date of the item is a real date again");
expect(JSON.stringify(back), JSON.stringify(order));
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('ثلاثة أسطر: ‏`Date` تصير `string`، ثم الكائن تمر على حقوله، ثم ما بقي كما هو.', 'Three lines: a `Date` becomes a `string`, then for an object walk through its fields, and then the rest as it is.'), B('في حلقة الحقول نادِ النوع نفسه: ‏`Json<T[Key]>`.', 'In the loop over the fields use the type itself: `Json<T[Key]>`.'), B('‏`{ ...json, at: new Date(json.at), items: json.items.map(…) }`', '`{ ...json, at: new Date(json.at), items: json.items.map(…) }`')],
      `type Order = { id: string; at: Date; items: { name: string; roasted: Date }[] };

type Json<T> =
  T extends Date ? string :
  T extends object ? { [Key in keyof T]: Json<T[Key]> } :
  T;

function revive(json: Json<Order>): Order {
  return {
    ...json,
    at: new Date(json.at),
    items: json.items.map(item => ({ ...item, roasted: new Date(item.roasted) })),
  };
}`),
    X(B('اكتب `sumBy(items, key)`: تجمع حقلاً واحداً، ولا تقبل إلا اسم حقل رقمي. فكّر من الجهة الأخرى: أي قائمة تصلح لهذا الاسم؟', 'Write `sumBy(items, key)`: it adds up one field, and takes only the name of a field with numbers. Think from the other side: which list is right for this name?'),
      `function sumBy<T>(items: readonly T[], key: keyof T): number {
  return items.reduce((sum, item) => sum + Number(item[key]), 0);
}`,
      `const rows = [{ name: "Decaf", bags: 2, price: 100 }, { name: "House blend", bags: 1, price: 92 }];
expect([sumBy(rows, "price"), sumBy(rows, "bags"), sumBy([], "bags")], [192, 3, 0]);
// @ts-expect-error a name is no number
() => sumBy(rows, "name");
// @ts-expect-error there is no such field
() => sumBy(rows, "prise");
const fixed: readonly { total: number }[] = [{ total: 5 }];
expect(sumBy(fixed, "total"), 5);
assert(!/\\bany\\b|\\bas\\b|Number\\(/.test(yourCode), "without any, as and Number()");`,
      [B('النوع العام هو الاسم وحده: ‏`<Key extends string>`.', 'The generic type is just the name: `<Key extends string>`.'), B('‏`items: readonly Record<Key, number>[]`', '`items: readonly Record<Key, number>[]`')],
      `function sumBy<Key extends string>(items: readonly Record<Key, number>[], key: Key): number {
  return items.reduce((sum, item) => sum + item[key], 0);
}`),
    X(B('في `COMMANDS` أوامر البوت، وكل أمر دالة تأخذ بيانات مختلفة. اشتق `Inputs`: لكل أمر نوع بياناته. ثم اكتب `run(name, input)` تنادي الأمر الصحيح.', '`COMMANDS` has the commands of the bot, and each is a function that takes data of its own. Derive `Inputs`: for each command, the type of its data. Then write `run(name, input)`, which calls the right command.'),
      `const COMMANDS = {
  price: (input: { coffee: string }) => \`price of \${input.coffee}\`,
  refund: (input: { id: string; amount: number }) => \`\${input.amount.toFixed(2)} back for \${input.id}\`,
};

type Inputs = { price: unknown; refund: unknown };

function run(name: string, input: object): string {
  return "";
}`,
      `const t1: __Same<Inputs["price"], { coffee: string }> = true; //: Inputs["price"] is the data of the command price
const t2: __Same<Inputs["refund"], { id: string; amount: number }> = true; //: Inputs["refund"] is the data of the command refund
expect(run("price", { coffee: "Decaf" }), "price of Decaf");
expect(run("refund", { id: "MK-1", amount: 92 }), "92.00 back for MK-1");
// @ts-expect-error the data of another command
() => run("refund", { coffee: "Decaf" });
// @ts-expect-error there is no such command
() => run("help", {});
assert((yourCode.match(/amount\\s*:/g) ?? []).length === 1, "the data is described once, in COMMANDS");
assert(!/\\bany\\b|\\bas\\b|===/.test(yourCode), "without any, as and asking for each name");`,
      [B('‏`T extends (input: infer Input) => string ? Input : never`، في حلقة على `keyof typeof COMMANDS`.', '`T extends (input: infer Input) => string ? Input : never`, in a loop over `keyof typeof COMMANDS`.'), B('قبل النداء ضع الجدول في متغير نوعه حلقة على `Inputs`، كما في المثال الثالث.', 'Before the call put the table into a variable whose type is a loop over `Inputs`, as in the third example.'), B('‏`const table: { [Name in keyof Inputs]: (input: Inputs[Name]) => string } = COMMANDS;`', '`const table: { [Name in keyof Inputs]: (input: Inputs[Name]) => string } = COMMANDS;`')],
      `const COMMANDS = {
  price: (input: { coffee: string }) => \`price of \${input.coffee}\`,
  refund: (input: { id: string; amount: number }) => \`\${input.amount.toFixed(2)} back for \${input.id}\`,
};

type InputOf<T> = T extends (input: infer Input) => string ? Input : never;
type Inputs = { [Name in keyof typeof COMMANDS]: InputOf<(typeof COMMANDS)[Name]> };

const table: { [Name in keyof Inputs]: (input: Inputs[Name]) => string } = COMMANDS;

function run<Name extends keyof Inputs>(name: Name, input: Inputs[Name]): string {
  return table[name](input);
}`),
    X(B('اسم كل حدث هو `الشيء:ما حدث`، مثل `order:paid`. اشتق `EventName` من القائمتين، واكتب `eventName(thing, what)`، و`isEventName(text)` تفحص نصاً من الخارج بلا كتابة أي اسم كامل بيدك.', 'The name of each event is `thing:what`, such as `order:paid`. Derive `EventName` from the two lists. Write `eventName(thing, what)`, and `isEventName(text)`, which checks a text from outside without any full name written by hand.'),
      `const THINGS = ["order", "stock"] as const;
const WHATS = ["new", "paid", "gone"] as const;

type EventName = string;

function eventName(thing: string, what: string): EventName {
  return thing + what;
}
function isEventName(text: string): boolean {
  return text.includes(":");
}`,
      `const t1: __Same<EventName, "order:new" | "order:paid" | "order:gone" | "stock:new" | "stock:paid" | "stock:gone"> = true; //: EventName has the six names
expect([eventName("order", "paid"), eventName("stock", "gone")], ["order:paid", "stock:gone"]);
expect(["order:new", "stock:paid", "order", "order:", "paid:order", "order:paid:new", "orders:new"].map(isEventName),
  [true, true, false, false, false, false, false]);
const text: string = "order:paid";
if (isEventName(text)) { const name: EventName = text; expect(name, "order:paid"); }
// @ts-expect-error a thing that is not in the list
() => eventName("coffee", "new");
assert(!/\\bany\\b|\\bas\\b(?! const)/.test(yourCode), "without any and as");`,
      [B('‏`(typeof THINGS)[number]` ثم نص بالنمط `${Thing}:${What}`.', '`(typeof THINGS)[number]`, and then a text with the pattern `${Thing}:${What}`.'), B('في الحارس: هل يوجد شيء وحدث يبنيان هذا النص؟ ‏`THINGS.some(thing => WHATS.some(…))`', 'In the guard: is there a thing and a what that build this text? `THINGS.some(thing => WHATS.some(…))`')],
      `const THINGS = ["order", "stock"] as const;
const WHATS = ["new", "paid", "gone"] as const;

type Thing = (typeof THINGS)[number];
type What = (typeof WHATS)[number];
type EventName = \`\${Thing}:\${What}\`;

function eventName(thing: Thing, what: What): EventName {
  return \`\${thing}:\${what}\`;
}
function isEventName(text: string): text is EventName {
  return THINGS.some(thing => WHATS.some(what => eventName(thing, what) === text));
}`)
  ],
  code: [
    C(B('قالب: أنواع صغيرة تنفع في كل مشروع، واختباراتها', 'A template: small types for every project, and their tests'), `type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

type Without<T, Key extends keyof T> = Omit<T, Key>;              // Omit that checks the name
type Labels<T> = { [Key in keyof T]: string };                    // one text for each field
type Errors<T> = { [Key in keyof T]?: string };
type Item<T extends readonly unknown[]> = T[number];              // one item of a list

type Order = { id: string; total: number };
const t1: Same<Without<Order, "id">, { total: number }> = true;
const t2: Same<Errors<Order>, { id?: string; total?: string }> = true;
const t3: Same<Item<Order[]>, Order> = true;
// @ts-expect-error a label is missing
const labels: Labels<Order> = { id: "Number" };
console.log("the types are as expected", t1 && t2 && t3);`, { run: 'ts' })
  ],
  words: [
    W('mapped type', 'نوع يمر على حقول نوع آخر، ويعطي شيئاً لكل حقل.', 'A type that walks through the fields of another type, and gives something for each.', '{ [Key in keyof T]: string }'),
    W('conditional type', 'نوع فيه سؤال: إن ناسب هذا ذاك فنوع، وإلا فنوع آخر.', 'A type with a question: one type if this fits that, and another if not.', 'T extends Date ? string : T'),
    W('infer', 'يسمّي الجزء الذي يقع في مكان ما داخل نوع، لتأخذه.', 'Names the part at some place inside a type, so that you can take it.', 'T extends Promise<infer Value> ? Value : T'),
    W('template literal type', 'نوع يصف شكل نص، بأجزاء ثابتة وأجزاء تتغير.', 'A type that describes the pattern of a text, with fixed and changing parts.', 'type OrderId = `MK-${number}`;'),
    W('distributive', 'سؤال يُطرح على كل اختيار من الاتحاد وحده.', 'Of a question: asked for each choice of a union by itself.', 'Exclude<"a" | "b", "a">  // "b"'),
    W('type test', 'سطر يتأكد أن نوعاً هو ما نتوقعه، أو أن خطأ يُرفض.', 'A line that makes sure that a type is as expected, or that a mistake is refused.', '// @ts-expect-error no such field')
  ],
  read: [
    R('TypeScript: Mapped Types', 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html', 'اقرأ حتى العلامات `-?` و`-readonly`، واترك ما بعدها لحين الحاجة.', 'Read up to the signs `-?` and `-readonly`, and leave the rest until you need it.'),
    R('TypeScript: Conditional Types', 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html', 'انظر قسم `infer`، وقسم التوزيع في آخر الصفحة.', 'Look at the part about `infer`, and the one about distributive types at the end of the page.')
  ],
  challenge: B('خذ نموذجاً أو جدولاً حقيقياً من مشروعك.\n\n1. اكتب نوع الصف، ثم `Columns<Row>`: لكل حقل عنوان ودالة عرض تأخذ نوع هذا الحقل.\n2. اكتب دالة تأخذ الأعمدة والصفوف، وتعيد الجدول نصاً.\n3. أضف حقلاً إلى الصف. هل طلبت منك TypeScript عموده؟\n4. اكتب اختبارين للأنواع: واحداً بـ`Same`، وواحداً بـ`@ts-expect-error`. ثم خرّب النوع عمداً، وتأكد أنهما لاحظا.\n5. اسأل نفسك بصدق: هل النوع أوضح من كتابة الحقول الأربعة بيدك؟ إن كان الجواب لا، فاحذفه.',
        'Take a real form or table of your project.\n\n1. Write the type of a row, and then `Columns<Row>`: for each field a title, and a function that shows it and takes the type of this field.\n2. Write a function that takes the columns and the rows, and returns the table as text.\n3. Add a field to the row. Did TypeScript ask you for its column?\n4. Write two tests for the types: one with `Same`, and one with `@ts-expect-error`. Then break the type on purpose, and make sure that both notice.\n5. Ask yourself honestly: is the type clearer than writing the four fields by hand? If not, delete it.'),
  quiz: [
    Q(B('ما شكل `Flags`؟\n\n```ts\n\ntype Coffee = { name: string; price: number };\ntype Flags = { [Key in keyof Coffee]?: boolean };\n\n```', 'What does `Flags` look like?\n\n```ts\n\ntype Coffee = { name: string; price: number };\ntype Flags = { [Key in keyof Coffee]?: boolean };\n\n```'), [
      '`{ name?: boolean; price?: boolean }`',
      '`{ name: boolean; price: boolean }`',
      '`{ name?: string; price?: number }`',
      '`{ Key?: boolean }`'
    ], B('الحلقة تمر على اسمي الحقلين، وتعطي كل واحد `boolean` قد يغيب.', 'The loop walks through the two names, and gives each a `boolean` that may be missing.')),
    Q(B('ما نوع `A`؟\n\n```ts\n\ntype Json<T> = T extends Date ? string : T;\ntype A = Json<Date | number>;\n\n```', 'What is the type `A`?\n\n```ts\n\ntype Json<T> = T extends Date ? string : T;\ntype A = Json<Date | number>;\n\n```'), [
      '`string | number`',
      '`string`',
      '`Date | number`',
      '`never`'
    ], B('يُسأل كل اختيار وحده: ‏`Date` صارت `string`، و`number` بقيت.', 'Each choice is asked by itself: `Date` became `string`, and `number` stayed.')),
    Q(B('نص كتبه زبون في نموذج. كيف يصير `OrderId` وهو `` `MK-${number}` ``؟', 'A customer wrote a text into a form. How does it become an `OrderId`, which is `` `MK-${number}` ``?'), [
      B('بعد حارس يفحصه بتعبير نمطي', 'after a guard that checks it with a regular expression'),
      B('وحده، لأن النوع يفحص عند التشغيل أيضاً', 'by itself, as the type also checks at run time'),
      B('بـ`as OrderId`، فالنوع يكفي', 'with an `as OrderId`, as the type is enough'),
      B('لا يمكن ذلك أبداً، فهو `string`', 'never, because it is a `string`')
    ], B('النوع يُحذف قبل التشغيل. ما يأتي من الخارج يُفحص بكود.', 'The type is gone before the code runs. What comes from outside is checked by code.')),
    Q(B('ماذا يحدث إن لم يكن في السطر الذي تحت `// @ts-expect-error` أي خطأ؟', 'What happens if the line below `// @ts-expect-error` has no error?'), [
      B('التعليق نفسه يصير خطأ', 'the comment itself becomes an error'),
      B('لا شيء، فهو تعليق', 'nothing happens, as it is only a comment'),
      B('يُحذف السطر من الناتج', 'the line is left out of the output'),
      B('يُفحص السطر الذي بعده', 'the line after it is checked')
    ], B('لذلك يصلح اختباراً. أما `@ts-ignore` فتسكت في الحالتين.', 'That is why it works as a test. A `@ts-ignore` is silent in both cases.')),
    Q(B('أي علامة تقول إن النوع صار أعقد مما يجب؟', 'What is a sign that a type has become too complicated?'), [
      B('لا يستطيع أحد أن يضيف إليه إلا كاتبه', 'only its author can add anything to it'),
      B('فيه حلقة تمر على كل حقول نوع آخر', 'it has a loop over all the fields of another type'),
      B('له اختبار بـ`Same` في ملف منفصل', 'it has a test with `Same` in another file'),
      B('اسمه طويل ومكوّن من كلمتين', 'its name is long, and made of two words')
    ], B('النوع لمن يقرأ. إن خاف منه الجميع وضعوا فوقه `any`.', 'A type is for its readers. If everybody is afraid of it, they put an `any` over it.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Row = { bags: number; price: number };\nconst titles: { [Key in keyof Row]: string } = { bags: "Bags", price: "SAR" };\nconsole.log(Object.values(titles).join("/"));\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Row = { bags: number; price: number };\nconst titles: { [Key in keyof Row]: string } = { bags: "Bags", price: "SAR" };\nconsole.log(Object.values(titles).join("/"));\n\n```'), ['Bags/SAR'], B('النوع يُحذف، ويبقى كائن عادي فيه نصان، فتُوصل قيمتاه.', 'The type is taken away, and an ordinary object with two texts is left.'), {}),
    T(B('أي كلمة تسمّي الجزء الذي داخل نوع، في `T extends Promise<___ Value> ? Value : T`؟', 'Which word names the part inside a type, in `T extends Promise<___ Value> ? Value : T`?'), ['infer'], B('استنتج ما في هذا المكان، وأعطه اسماً لتستعمله بعدها.', 'Work out what is at this place, and give it a name.'), {}),
    T(B('كم نصاً في النوع `` `${Size}-${Color}` ``، والأول فيه 3 اختيارات والثاني 4؟', 'How many texts are in the type `` `${Size}-${Color}` ``, if the first has 3 choices and the second 4?'), ['12'], B('كل اختيار مع كل اختيار: ‏3 في 4. لذلك تكبر بسرعة.', 'Each choice with each other one: 3 times 4. That is why it grows fast.'), {}),
    O(B('رتّب: كيف تحسب TypeScript `Exclude<"new" | "done", "done">`؟', 'Put in order: how does TypeScript work out `Exclude<"new" | "done", "done">`?'), [
      B('تأخذ كل كلمة وحدها', 'it takes each word by itself'),
      B('تسأل: هل هي المطلوب حذفها؟', 'it asks: is this the one to leave out?'),
      B('تضع `never` مكان ما يُحذف', 'it puts a `never` in place of what goes'),
      B('تجمع ما بقي: ‏`"new"`', 'it joins what is left: `"new"`')
    ], B('هذا هو التوزيع، و`never` تختفي من أي اتحاد.', 'The question is distributed, and a `never` falls out of any union.'))
  ]
};
