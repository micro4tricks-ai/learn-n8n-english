// JavaScript week 25, day 2 — describing shapes: a name for a type, optional and readonly fields, arrays, tuples and records, the type of a function, and an interface next to a type; only the fields that you use.
// Checked 2027-01-02: TypeScript handbook (everyday types, object types, functions); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('وصف الأشكال', 'Describing shapes'),
  goal: B('تعطي كل شكل اسماً، وتصف ما تستعمله فقط، وتقول ما قد يغيب وما لا يتغير، وتكتب أنواع القوائم والجداول والدوال، وتنقل الأنواع بين الملفات.',
        'You give each shape a name, describe only what you use, say what may be missing and what never changes, write the types of lists, tables and functions, and move types between files.'),
  learn: [
    L(B('اسم للشكل', 'A name for a shape'),
      B('أمس كتبت `{ name: string; price: number }` أربع مرات. غداً يضيف أحدهم `grams`، فيعدّل ثلاثة أماكن وينسى الرابع.\n\n**‏`type` يعطي الشكل اسماً:** `type Coffee = { name: string; price: number }`. ثم تكتب `Coffee` في كل مكان، وتعدّل في مكان واحد. والأسماء تبدأ بحرف كبير.\n\n**وما الذي يُقارَن؟ الشكل، لا الاسم.** أي كائن فيه `name` نص و`price` رقم هو `Coffee`، ولو لم يسمع بهذا الاسم قط. فلا تحتاج إلى أن «تصنع» منه شيئاً.\n\n**وحقل زائد؟** هنا قاعدتان، وتحيّران كل من يبدأ:\n\n- كائن تكتبه **في مكانه مباشرة**: الحقل الزائد خطأ. غالباً هو خطأ كتابة، مثل `pirce`.\n- كائن له اسم من قبل: الحقل الزائد مسموح. عنده ما تحتاجه، وعنده غيره.\n\n**صف الحقول التي تستعملها فقط.** ‏API للطقس يعيد 60 حقلاً، وأنت تحتاج إلى ثلاثة. ثلاثة أسطر في النوع تكفي. والباقي موجود، ولا يهمّك. وصف طويل لأشياء لا تستعملها كلام لا يفحصه أحد، ويصير كذباً مع أول تغيير.\n\nوفي المثال رسالتان. واحدة منهما أنقذتنا من سعر اسمه `pirce`.',
        'Yesterday you wrote `{ name: string; price: number }` four times. Tomorrow somebody adds `grams`, changes three of the places, and forgets the fourth.\n\n**`type` gives a shape a name:** `type Coffee = { name: string; price: number }`. Then you write `Coffee` everywhere, and change it in one place. The names begin with a capital letter.\n\n**And what is compared? The shape, and not the name.** Each object with a `name` that is text and a `price` that is a number is a `Coffee`, even if it never heard of this name. So you do not have to “make” anything out of it.\n\n**And one field too many?** There are two rules here, and they puzzle everybody who begins:\n\n- an object that you write **right there, in its place**: a field too many is a mistake. It is mostly a typing mistake, such as `pirce`.\n- an object that had a name before: a field too many is allowed. It has what you need, and more.\n\n**Describe only the fields that you use.** A weather API returns 60 fields, and you need three. Three lines in the type are enough. The others are there, and are not your business. A long description of things that you do not use is talk that nobody checks, and the first change turns it into a lie.\n\nIn the example there are two messages. One of them saved us from a price called `pirce`.'),
      `type Coffee = { name: string; price: number };

function tag(coffee: Coffee): string {
  return \`\${coffee.name}: \${coffee.price} SAR\`;
}

const fromApi = { id: 7, name: "Decaf", price: 100, farm: "Huila", score: 86 };   // five fields
console.log(tag(fromApi));                                // fine: it has the two that we need

console.log(tag({ name: "House blend", price: 92, size: 250 }));   // written in its place: one too many
console.log(tag({ name: "Yirgacheffe", pirce: 110 }));             // a typing mistake`,
      B('نسخت جواب الـ API كله إلى نوع من 60 حقلاً. بعد شهر حُذف حقل لم تستعمله قط، وظل نوعك يقول إنه موجود. فاستعمله زميل، وصدّقك.', 'You copied the whole answer of the API into a type with 60 fields. A month later a field that you never used was gone, and your type still said that it was there. A colleague used it, and believed you.'), { run: 'ts', err: 1 }),
    L(B('قد يغيب، ولا يتغيّر', 'May be missing, and never changes'),
      B('ليس لكل زبون هاتف. اكتب علامة `?` بعد الاسم: ‏`phone?: string`. ومعناها: قد لا يوجد هذا الحقل.\n\nومن الآن تسألك TypeScript كل مرة: «وإن لم يوجد؟». ولن تتركك حتى تجيب:\n\n- ‏`customer.phone ?? "no phone"`: قيمة بديلة.\n- ‏`customer.phone?.replace(…)`: خطوة إن وُجد، وإلا `undefined`.\n- ‏`if (customer.phone) { … }`: وداخل القوسين هو نص أكيد.\n\n**‏`?` أو `null`؟** ‏`phone?: string`: قد لا يُكتب الحقل أصلاً. و`phone: string | null`: يُكتب دائماً، وقد يكون فارغاً عمداً. الثاني أفضل حين يجب أن يقرر الكاتب، فلا يستطيع أن ينسى.\n\n**و`readonly` تمنع الكتابة:** ‏`readonly id: string`. رقم الطلب لا يتغير بعد إنشائه، ومن يحاول يرى رسالة. ومصفوفة لا يجوز أن تغيّرها الدالة: `readonly Coffee[]`. فلا تستطيع أن تنادي فيها `sort` أو `push`. تذكر أن `sort` يغيّر المصفوفة الأصلية. هذه الكلمة تمنع ذلك قبل أن يحدث، و`toSorted` تعطيك نسخة.\n\n**انتبه:** ‏`readonly` وعد على الورق، مثل كل الأنواع. وهي للحقل نفسه، لا لما داخله.',
        'Not every customer has a phone. Write a `?` after the name: `phone?: string`. It means that this field may not be there.\n\nFrom now on TypeScript asks you each time: “and if it is not there?”. It does not let you go until you answer:\n\n- `customer.phone ?? "no phone"`: another value in its place.\n- `customer.phone?.replace(…)`: a step if it is there, and otherwise `undefined`.\n- `if (customer.phone) { … }`: inside the brackets it is text for sure.\n\n**A `?` or a `null`?** With `phone?: string` the field may not be written at all. With `phone: string | null` it is always written, and may be empty on purpose. The second is better when the writer has to decide, because then nobody can forget it.\n\n**And `readonly` forbids writing:** `readonly id: string`. The number of an order does not change after it was made, and whoever tries sees a message. An array that a function must not change is a `readonly Coffee[]`. You cannot call `sort` or `push` on it. Remember that `sort` changes the original array. This word stops that before it happens, and `toSorted` gives you a copy.\n\n**Be careful:** `readonly` is a promise on paper, like all types. And it is for the field itself, and not for what is inside it.'),
      `type Customer = { readonly id: string; name: string; phone?: string };

function call(customer: Customer): string {
  return customer.name + ": " + customer.phone.slice(-4);          // 1. and if there is no phone?
}
function greet(customer: Customer): string {
  return customer.name + ": " + (customer.phone?.slice(-4) ?? "no phone");
}

const reem: Customer = { id: "C-7", name: "Reem" };
console.log(greet(reem), "|", greet({ id: "C-8", name: "Fahad", phone: "0500000000" }));
reem.id = "C-9";                                                   // 2. it must not change

function withDelivery(prices: readonly number[]): readonly number[] {
  prices.push(25);                                                 // 3. this changes the list of the caller
  return prices;
}
console.log(withDelivery([110, 92]));`,
      B('جعلت كل الحقول اختيارية بـ`?` لأن الرسائل اختفت بذلك. الآن يسأل كل سطر في البرنامج «وإن لم يوجد؟»، حتى عن اسم الزبون.', 'You made all fields optional with a `?`, because that made the messages go away. Now each line of the program asks “and if it is not there?”, even about the name of the customer.'), { run: 'ts', err: 1 }),
    L(B('قوائم وجداول وأزواج', 'Lists, tables and pairs'),
      B('ثلاثة أشكال تحمل أشياء كثيرة:\n\n| تكتب | متى |\n|---|---|\n| ‏`Coffee[]` | قائمة من شيء واحد، بأي طول |\n| ‏`[string, number]` | **tuple**: عدد ثابت، ولكل مكان نوعه |\n| ‏`Record<string, number>` | جدول: مفتاح نص، وقيمة رقم |\n\n**الـ tuple** للأزواج القصيرة: ‏`Object.entries` تعطي `[string, number]` لكل سطر. لكن من ثلاثة أماكن فأكثر اجعله كائناً: ‏`row.price` يُقرأ، و`row[2]` لا.\n\n**و`Record` فيه فخ حقيقي.** ‏`stock["Mocha"]` لصنف لا يوجد يعطي `undefined`، والنوع يقول `number`! الكود في المثال يطبع `NaN`، ولا رسالة واحدة.\n\nالخيار `noUncheckedIndexedAccess` في `tsconfig.json` يصلح هذا: يصير نوع `stock[name]` هو `number | undefined`، فتُسأل. وكذلك `list[0]`، فقد تكون القائمة فارغة. ليس جزءاً من `strict`، و`npx tsc --init` يكتبه لك. **شغّله في كل مشروع جديد.** في المثال التالي له هو مشغّل.\n\n**وإن كانت المفاتيح معروفة** فاكتبها: ‏`Record<"Olaya" | "Malqa", number>`. فلا تستطيع أن تنسى فرعاً، ولا أن تخترع فرعاً. ومعنى `|` بالتفصيل غداً.',
        'Three shapes hold many things:\n\n| You write | When |\n|---|---|\n| `Coffee[]` | a list of one kind of thing, of any length |\n| `[string, number]` | a **tuple**: a fixed number of places, each with its own type |\n| `Record<string, number>` | a table: the key is text, and the value is a number |\n\n**A tuple** is for short pairs: `Object.entries` gives a `[string, number]` for each line. But with three places or more, make it an object: `row.price` can be read, and `row[2]` cannot.\n\n**And a `Record` has a real trap.** `stock["Mocha"]`, for something that is not there, gives `undefined`, and the type says `number`! The code of the example prints `NaN`, and there is not a single message.\n\nThe option `noUncheckedIndexedAccess` in `tsconfig.json` repairs this: the type of `stock[name]` becomes `number | undefined`, and so you are asked. The same goes for `list[0]`, because a list may be empty. It is not a part of `strict`, and `npx tsc --init` writes it for you. **Turn it on in each new project.** In the drill after this lesson it is on.\n\n**And if the keys are known**, write them: `Record<"Olaya" | "Malqa", number>`. Then you can neither forget a branch nor invent one. What `|` means comes in detail tomorrow.'),
      `const stock: Record<string, number> = { "House blend": 25, Decaf: 28 };
console.log(stock["Mocha"] - 1);                       // not there. The type says: a number

const sold: [string, number][] = [["House blend", 4], ["Decaf", 1]];
for (const [name, qty] of sold) console.log(name, (stock[name] ?? 0) - qty);

const branches: Record<"Olaya" | "Malqa" | "Airport", number> = { Olaya: 12, Malqa: 8, Airport: 5 };
console.log(Object.values(branches).reduce((all, one) => all + one, 0), "bags in all branches");`,
      B('‏`orders[0].total` في تقرير الصباح. ويوم الجمعة لم يأتِ أي طلب، فتوقف التقرير. والنوع قال إن `orders[0]` موجود دائماً.', '`orders[0].total` stood in the report of the morning. On a Friday there was no order at all, and the report stopped. The type had said that `orders[0]` is always there.'), { run: 'ts' }),
    L(B('نوع الدالة', 'The type of a function'),
      B('في JavaScript ترسل دالة إلى دالة كل يوم: إلى `map` و`retry` وزر في الصفحة. ونوعها يُكتب كالدالة السهمية: ما يدخل، ثم `=>`، ثم ما يخرج.\n\n`type Rule = (order: Order) => string | null`\n\nأسماء الوسائط للقارئ فقط. ثم `const rules: Rule[] = […]`، فلا تكتب نوع `order` في كل دالة: هو معروف من `Rule`.\n\n**كلمات تحتاجها:**\n\n- ‏`void`: «لا أحد يستعمل ما تعيده». دالة تسجّل سطراً: `(line: string) => void`.\n- ‏`Promise<Order>`: دالة `async` تعيد وعداً بطلب. نسيت `await`؟ سترى الرسالة في المثال، وفيها سؤال مفيد: `Did you forget to use \'await\'?`\n- ‏`discount?: number` أو `discount = 0`: وسيط يجوز ألا يُرسل.\n\n**دالة بوسائط أقل مقبولة.** ‏`["a", "b"].map(x => x)` تتجاهل الرقم الذي ترسله `map`، وهذا عادي. لكن دالة تطلب **أكثر** مما سيُرسل إليها خطأ.\n\n**وخمسة وسائط من النوع نفسه؟** ‏`send("MK-1042", "Reem", "Swift")` ثلاثة نصوص، وأي ترتيب يمرّ. اجعلها كائناً: `send({ order, customer, courier })`. الأسماء تحمي حيث لا تحمي الأنواع.',
        'In JavaScript you hand functions to functions each day: to `map`, to `retry`, to a button in a page. Their type is written like an arrow function: what goes in, then `=>`, then what comes out.\n\n`type Rule = (order: Order) => string | null`\n\nThe names of the parameters are only for the reader. Then, with `const rules: Rule[] = […]`, you do not write the type of `order` in each function: it is known from `Rule`.\n\n**Words that you need:**\n\n- `void`: “nobody uses what you return”. A function that logs a line is `(line: string) => void`.\n- `Promise<Order>`: an `async` function returns the promise of an order. Did you forget an `await`? You see the message in the example, and it asks a useful question: `Did you forget to use \'await\'?`\n- `discount?: number` or `discount = 0`: an argument that may be left out.\n\n**A function with fewer parameters is fine.** `["a", "b"].map(x => x)` ignores the number that `map` sends, and that is normal. But a function that asks for **more** than it will get is a mistake.\n\n**And five parameters of the same type?** `send("MK-1042", "Reem", "Swift")` has three texts, and any order of them goes through. Make it an object: `send({ order, customer, courier })`. Names protect you where types cannot.'),
      `type Order = { id: string; total: number; city: string };
type Rule = (order: Order) => string | null;             // a reason, or nothing

const rules: Rule[] = [
  order => (order.total > 0 ? null : "the total is not above zero"),
  order => (order.city ? null : "there is no city"),
];
const problems = (order: Order) => rules.map(rule => rule(order)).filter(reason => reason !== null);
console.log(problems({ id: "MK-1042", total: 0, city: "" }));

async function load(id: string): Promise<Order> {
  return { id, total: 184, city: "Riyadh" };
}
const order = load("MK-1043");
console.log(order.total);                                // something is missing here`,
      B('نوع الوسيط كان `Function`. فقبلت أي دالة، بأي وسائط، وأعادت أي شيء. اكتب السهم دائماً، فهو الذي يفحص.', 'The type of the parameter was `Function`. So it took any function, with any arguments, and gave back anything. Always write the arrow, because that is what gets checked.'), { run: 'ts', err: 1 }),
    L(B('‏`interface` أو `type`؟', 'An `interface` or a `type`?'),
      B('ستراهما في كل مشروع، وتسأل ما الفرق. لوصف كائن، لا فرق تقريباً:\n\n```ts\ntype Coffee = { name: string; price: number };\ninterface Coffee { name: string; price: number }\n```\n\n| | `type` | `interface` |\n|---|---|---|\n| كائن | نعم | نعم |\n| «هذا أو ذاك» ‏(`\\|`)، و tuple، ودالة | نعم | لا |\n| يُبنى على غيره | `Coffee & { roast: string }` | `interface Roasted extends Coffee { … }` |\n| الاسم نفسه مرتين | خطأ | **يُدمجان** |\n\nالصف الأخير هو الفرق المهم. الدمج مفيد حين تضيف شيئاً إلى أنواع مكتبة، وخطر حين يحدث بالصدفة: كتب اثنان `interface Order` في المكان نفسه، فصار واحداً فيه حقول الاثنين.\n\n**قرارنا في هذا المسار:** ‏`type` لكل شيء. كلمة واحدة تكفي كل الأشكال، ولا تُدمج وحدها. وإن كان المشروع الذي دخلته يستعمل `interface` فافعل مثله: الاتفاق أهم من الاختيار.\n\n**وأنواع في ملف آخر:** ‏`export type Order = …`، ثم `import type { Order } from "./types.ts"`. كلمة `type` في الاستيراد ضرورية: ‏Node يمحو السطر كله بسببها. وبدونها يبحث عن شيء اسمه `Order` وقت التشغيل، ولا يجده.',
        'You see both in each project, and ask what the difference is. To describe an object there is almost none:\n\n```ts\ntype Coffee = { name: string; price: number };\ninterface Coffee { name: string; price: number }\n```\n\n| | `type` | `interface` |\n|---|---|---|\n| an object | yes | yes |\n| “this or that” (`\\|`), a tuple, a function | yes | no |\n| built on another one | `Coffee & { roast: string }` | `interface Roasted extends Coffee { … }` |\n| the same name twice | a mistake | **they are merged** |\n\nThe last row is the difference that matters. Merging is useful when you add something to the types of a library, and dangerous when it happens by chance: two people wrote an `interface Order` in the same place, and it became one, with the fields of both.\n\n**What we do in this journey:** a `type` for everything. One word is enough for all shapes, and it does not merge by itself. And if the project that you join uses `interface`, then do the same: to agree is more important than to choose.\n\n**And types in another file:** `export type Order = …`, and then `import type { Order } from "./types.ts"`. The word `type` in the import is needed: it is why Node.js takes the whole line away. Without it, Node.js looks for something called `Order` while the program runs, and does not find it.'),
      `import { orders } from "./orders.ts";
import type { Order } from "./orders.ts";

type Delivery = Order & { courier: string };            // all of an order, and one field more

const deliver = (order: Order, courier: string): Delivery => ({ ...order, courier });
for (const order of orders) {
  const { id, city, courier } = deliver(order, order.city === "Riyadh" ? "Swift" : "Camel");
  console.log(id, city, courier);
}`,
      B('حذفت كلمة `type` من الاستيراد. ‏`tsc` في مشروع بلا `verbatimModuleSyntax` لم يقل شيئاً، وتوقف Node بـ `does not provide an export named \'Order\'`.', 'You removed the word `type` from the import. In a project without `verbatimModuleSyntax`, `tsc` said nothing, and Node.js stopped with `does not provide an export named \'Order\'`.'), { node: 1, ts: 1, files: { "orders.ts": `export type Order = { id: string; total: number; city: string };

export const orders: Order[] = [
  { id: "MK-1042", total: 184, city: "Riyadh" },
  { id: "MK-1043", total: 110, city: "Jeddah" },
];
` } })
  ],
  practice: [
    P('في المثال الأول صحّح `pirce`، واحذف `size`.', 'In the first example correct `pirce`, and remove `size`.', '«لم يجد TypeScript خطأ»، وثلاثة أسطر فيها أسعار.', '“TypeScript found no error”, and three lines with prices.'),
    P('في المثال الثاني أصلح الرسائل الثلاث، واحدة بعد واحدة. للثالثة أعد نسخة: `[...prices, 25]`.', 'In the second example repair the three messages, one after the other. For the third one return a copy: `[...prices, 25]`.', 'يطبع سطرين، والثاني `[ 110, 92, 25 ]`.', 'It prints two lines, and the second is `[ 110, 92, 25 ]`.'),
    P('في المثال الثالث احذف `Airport: 5` من `branches`، وشغّل.', 'In the third example remove `Airport: 5` from `branches`, and run it.', 'رسالة تسمّي الفرع الناقص.', 'A message that names the branch that is missing.'),
    P('في المثال الرابع ضع `await` في مكانها، ثم أضف قاعدة ثالثة: رقم الطلب يبدأ بـ `MK-`.', 'In the fourth example put the `await` in its place, and then add a third rule: the number of an order begins with `MK-`.', 'هل احتجت إلى كتابة نوع `order` في قاعدتك؟', 'Did you have to write the type of `order` in your rule?'),
    P('صف ثلاثة حقول من طلب في برنامجك، بنوع واحد اسمه `Order`.', 'Describe three fields of an order in a program of yours, with one type called `Order`.', 'أي حقل قد يغيب؟ وأي حقل لا يجوز أن يتغير؟', 'Which field may be missing? And which one must never change?'),
    P('احفظ المثال الخامس في ملفين على جهازك، وشغّله. ثم احذف كلمة `type` من سطر الاستيراد الثاني.', 'Save the fifth example in two files on your computer, and run it. Then remove the word `type` from the second import.', 'يتوقف Node، و`npm run check` يقول لك لماذا.', 'Node.js stops, and `npm run check` tells you why.')
  ],
  drills: [
    X(B('اكتب `type Coffee`: اسم وسعر، و`readonly id` نص، و`decaf` اختياري (`boolean`). ثم `describe(coffee)` تعيد `"Decaf (100 SAR)"`، ومعها ` - no caffeine` في الآخر إن كان `decaf` يساوي `true`.', 'Write a `type Coffee`: a name and a price, a `readonly id` that is text, and an optional `decaf` (a `boolean`). Then `describe(coffee)` returns `"Decaf (100 SAR)"`, with ` - no caffeine` at the end if `decaf` is `true`.'),
      `type Coffee = { name: string };

function describe(coffee: Coffee): string {
  return coffee.name;
}`,
      `expect(describe({ id: "c1", name: "House blend", price: 92 }), "House blend (92 SAR)");
expect(describe({ id: "c2", name: "Swiss", price: 100, decaf: true }), "Swiss (100 SAR) - no caffeine");
expect(describe({ id: "c3", name: "Kenya", price: 120, decaf: false }), "Kenya (120 SAR)");
const shape: __Same<Coffee, { readonly id: string; name: string; price: number; decaf?: boolean }> = true; //: Coffee has these four fields, and no others
// @ts-expect-error the id must not change
(coffee: Coffee) => { coffee.id = "x"; };
// @ts-expect-error a coffee without a price
const bare: Coffee = { id: "c4", name: "Decaf" };`,
      [B('‏`readonly` قبل الاسم، و`?` بعده.', '`readonly` comes before the name, and a `?` after it.'), B('‏`coffee.decaf ? " - no caffeine" : ""` تكفي: الغائب مثل `false`.', '`coffee.decaf ? " - no caffeine" : ""` is enough: what is missing is like a `false`.')],
      `type Coffee = { readonly id: string; name: string; price: number; decaf?: boolean };

function describe(coffee: Coffee): string {
  return \`\${coffee.name} (\${coffee.price} SAR)\` + (coffee.decaf ? " - no caffeine" : "");
}`),
    X(B('هنا `noUncheckedIndexedAccess` مشغّل. اكتب `take(stock, name, qty)`: تعيد الكمية الباقية بعد البيع. صنف لا يوجد كميته `0`. وإن لم تكفِ الكمية فأعد `null`. ولا تغيّر `stock`.', 'Here `noUncheckedIndexedAccess` is on. Write `take(stock, name, qty)`: it returns what is left after the sale. Of something that is not there, we have `0`. If there is not enough, return `null`. And do not change `stock`.'),
      `function take(stock: Record<string, number>, name: string, qty: number): number | null {
  return stock[name] - qty;
}`,
      `const stock = { Decaf: 28, Kenya: 2 };
expect(take(stock, "Decaf", 3), 25);
expect(take(stock, "Kenya", 2), 0, "the last ones");
expect(take(stock, "Kenya", 3), null, "not enough");
expect(take(stock, "Mocha", 1), null, "not there");
expect(stock, { Decaf: 28, Kenya: 2 }, "the stock is as it was");
assert(!/\\bas\\b|!\\s*[-;,)]|any/.test(yourCode), "answer the question, without as, ! or any");`,
      [B('اقرأ الرسالة: ماذا يعطي `stock[name]` إن لم يوجد؟', 'Read the message: what does `stock[name]` give if it is not there?'), B('‏`const have = stock[name] ?? 0;` ثم قارن.', '`const have = stock[name] ?? 0;`, and then compare.')],
      `function take(stock: Record<string, number>, name: string, qty: number): number | null {
  const have = stock[name] ?? 0;
  return have >= qty ? have - qty : null;
}`, { ts: { noUncheckedIndexedAccess: true } }),
    X(B('اكتب `type Rule`: دالة تأخذ `Order` وتعيد سبباً (نص) أو `null`. ثم `check(order, rules)` تعيد قائمة الأسباب، بلا `null`. ونوع ما تعيده `string[]`. القائمة `rules` لا يجوز أن تتغير، واكتب ذلك في نوعها.', 'Write a `type Rule`: a function that takes an `Order`, and returns a reason (a text) or `null`. Then `check(order, rules)` returns the list of reasons, without any `null`. Its type is `string[]`. The list `rules` must not be changed, and its type has to say so.'),
      `type Order = { id: string; total: number };
type Rule = Function;

function check(order: Order, rules: Rule[]) {
  return rules.map(rule => rule(order));
}`,
      `const rules: readonly Rule[] = [order => (order.total > 0 ? null : "no total"), order => (order.id.startsWith("MK-") ? null : "a strange id")];
expect(check({ id: "MK-1", total: 5 }, rules), []);
expect(check({ id: "X", total: 0 }, rules), ["no total", "a strange id"], "in the order of the rules");
const rule: __Same<Rule, (order: Order) => string | null> = true; //: a Rule takes an Order and returns a text or null
const gives: __Same<ReturnType<typeof check>, string[]> = true; //: check returns a list of texts, without null
// @ts-expect-error a rule that returns a number
() => check({ id: "X", total: 0 }, [() => 5]);
// @ts-expect-error a rule that reads a field that is not there
() => check({ id: "X", total: 0 }, [order => order.city]);`,
      [B('نوع الدالة سهم: `(order: Order) => …`.', 'The type of a function is an arrow: `(order: Order) => …`.'), B('قائمة للقراءة فقط: `readonly Rule[]`.', 'A list only for reading is a `readonly Rule[]`.'), B('‏`.filter(reason => reason !== null)` تزيل `null` من النوع أيضاً.', '`.filter(reason => reason !== null)` removes `null` from the type too.')],
      `type Order = { id: string; total: number };
type Rule = (order: Order) => string | null;

function check(order: Order, rules: readonly Rule[]): string[] {
  return rules.map(rule => rule(order)).filter(reason => reason !== null);
}`),
    X(B('الـ API يعيد 60 حقلاً لكل مدينة، ونحتاج إلى ثلاثة: `name` نص، و`temp` رقم، و`rain` رقم قد يغيب. اكتب `type Weather` بهذه الثلاثة فقط، ثم `advice(weather)`: ‏`"ice"` إن كانت الحرارة 30 أو أكثر، وإلا `"hot"`. وإن كان `rain` أكبر من 50 فأضف ` - late` في الآخر.', 'The API returns 60 fields for each city, and we need three: `name` is text, `temp` is a number, and `rain` is a number that may be missing. Write a `type Weather` with only these three, and then `advice(weather)`: `"ice"` if the temperature is 30 or more, and otherwise `"hot"`. If `rain` is above 50, add ` - late` at the end.'),
      `type Weather = {};

function advice(weather: Weather): string {
  return "hot";
}`,
      `const fromApi = { id: 1, name: "Riyadh", temp: 41, wind: 12, sun: 11.5, rain: 0 };
expect(advice(fromApi), "ice", "the other fields do no harm");
expect([advice({ name: "Abha", temp: 30 }), advice({ name: "Abha", temp: 29.9 })], ["ice", "hot"], "30 itself, and no rain at all");
expect([advice({ name: "Taif", temp: 18, rain: 80 }), advice({ name: "Taif", temp: 18, rain: 50 })], ["hot - late", "hot"]);
const shape: __Same<Weather, { name: string; temp: number; rain?: number }> = true; //: three fields, and rain may be missing
// @ts-expect-error a temperature that is text
() => advice({ name: "Abha", temp: "30" });`,
      [B('‏`rain?: number`، ثم تسألك: وإن لم يوجد؟', '`rain?: number`, and then you are asked: and if it is not there?'), B('‏`(weather.rain ?? 0) > 50`.', '`(weather.rain ?? 0) > 50`.')],
      `type Weather = { name: string; temp: number; rain?: number };

function advice(weather: Weather): string {
  const drink = weather.temp >= 30 ? "ice" : "hot";
  return (weather.rain ?? 0) > 50 ? drink + " - late" : drink;
}`),
    X(B('‏`send` تأخذ ثلاثة نصوص، ومن يناديها يخطئ في الترتيب. غيّرها لتأخذ **كائناً واحداً** من `type Parcel`: ‏`order` و`customer` و`courier`. والأخير واحد من `"Swift"` أو `"Camel"` أو `"Falcon"` فقط. النص الذي تعيده يبقى كما هو.', '`send` takes three texts, and those who call it mix up their order. Change it to take **one object** of the `type Parcel`: `order`, `customer` and `courier`. The last one is only `"Swift"`, `"Camel"` or `"Falcon"`. The text that it returns stays as it is.'),
      `function send(order: string, customer: string, courier: string): string {
  return \`\${order} to \${customer} with \${courier}\`;
}`,
      `expect(send({ order: "MK-1042", customer: "Reem", courier: "Swift" }), "MK-1042 to Reem with Swift");
expect(send({ courier: "Camel", order: "MK-1", customer: "Fahad" }), "MK-1 to Fahad with Camel", "in any order");
const shape: __Same<Parcel, { order: string; customer: string; courier: "Swift" | "Camel" | "Falcon" }> = true; //: a Parcel has these three fields, and three couriers
// @ts-expect-error three texts, as before
() => send("MK-1042", "Reem", "Swift");
// @ts-expect-error a courier that we do not have
() => send({ order: "MK-1", customer: "Reem", courier: "swift" });
// @ts-expect-error without a customer
() => send({ order: "MK-1", courier: "Swift" });`,
      [B('‏`type Parcel = { order: string; … }`، ثم `send({ order, customer, courier }: Parcel)`.', '`type Parcel = { order: string; … }`, and then `send({ order, customer, courier }: Parcel)`.'), B('واحد من ثلاثة نصوص: `"Swift" | "Camel" | "Falcon"`.', 'One of three texts is `"Swift" | "Camel" | "Falcon"`.')],
      `type Parcel = { order: string; customer: string; courier: "Swift" | "Camel" | "Falcon" };

function send({ order, customer, courier }: Parcel): string {
  return \`\${order} to \${customer} with \${courier}\`;
}`)
  ],
  code: [
    C(B('قالب: أنواع متجر صغير', 'A template: the types of a small shop'), `type Line = { name: string; qty: number; price: number };
type Order = {
  readonly id: string;
  customer: { name: string; phone?: string };
  lines: readonly Line[];
  note: string | null;                    // always written, and empty on purpose
};

const total = (order: Order): number => order.lines.reduce((sum, line) => sum + line.qty * line.price, 0);

const order: Order = { id: "MK-1042", customer: { name: "Reem" }, lines: [{ name: "Decaf", qty: 2, price: 100 }], note: null };
console.log(order.id, order.customer.phone ?? "no phone", total(order));`, { run: 'ts' })
  ],
  words: [
    W('type alias', 'اسم تعطيه لنوع، فتكتبه في مكان واحد وتستعمله في كل مكان.', 'A name that you give to a type, so that you write it once and use it everywhere.', 'type Coffee = { name: string; price: number };'),
    W('interface', 'طريقة أخرى لوصف كائن. واثنان بالاسم نفسه يُدمجان.', 'Another way to describe an object. Two with the same name are merged.', 'interface Coffee { name: string }'),
    W('optional property', 'حقل قد لا يوجد، وبعد اسمه علامة استفهام.', 'A field that may not be there, with a question mark after its name.', 'phone?: string'),
    W('readonly', 'كلمة تمنع تغيير حقل أو مصفوفة، عند الفحص فقط.', 'A word that forbids changing a field or an array, only while the types are checked.', 'readonly id: string'),
    W('tuple', 'مصفوفة بعدد ثابت من الأماكن، ولكل مكان نوعه.', 'An array with a fixed number of places, where each place has its own type.', '[string, number]'),
    W('function type', 'وصف دالة: ما يدخلها، ثم سهم، ثم ما يخرج منها.', 'The description of a function: what goes in, then an arrow, then what comes out.', 'type Rule = (order: Order) => string | null;')
  ],
  read: [
    R('TypeScript: Object Types', 'https://www.typescriptlang.org/docs/handbook/2/objects.html', 'الحقول الاختيارية، و`readonly`، والحقل الزائد، والـ tuples. اقرأ أول نصف الصفحة.', 'Optional fields, `readonly`, a field too many, and tuples. Read the first half of the page.'),
    R('TypeScript: noUncheckedIndexedAccess', 'https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess', 'الخيار الذي يسألك «وإن لم يوجد؟» عند كل قوسين مربعين.', 'The option that asks you “and if it is not there?” at each pair of square brackets.')
  ],
  challenge: B('افتح برنامج الأسبوع 19 الذي يقرأ طلبات من CSV، واكتب له ملف `types.ts` فيه `Line` و`Order` و`Customer`.\n\n1. صف الحقول التي يستعملها البرنامج فقط.\n2. ضع `?` أو `| null` حيث قد يغيب شيء، واكتب بجانبها لماذا.\n3. اسأل عن كل حقل: هل يتغير بعد أن يُنشأ؟ فإن لم يكن يتغير، فـ `readonly`.',
        'Open the program of week 19 that reads orders from a CSV, and write a file `types.ts` for it, with a `Line`, an `Order` and a `Customer`.\n\n1. Describe only the fields that the program uses.\n2. Put a `?` or a `| null` where something may be missing, and write next to it why.\n3. Ask about each field: does it change after it was made? If not, it is `readonly`.'),
  quiz: [
    Q(B('‏`tag` تريد `{ name: string }`. أي سطر يرفضه TypeScript؟\n\n```ts\n\nconst tag = (coffee: { name: string }) => coffee.name;\nconst decaf = { name: "Decaf", price: 100 };\ntag(decaf);                            // A\ntag({ name: "Decaf", price: 100 });    // B\n\n```', '`tag` wants a `{ name: string }`. Which line does TypeScript refuse?\n\n```ts\n\nconst tag = (coffee: { name: string }) => coffee.name;\nconst decaf = { name: "Decaf", price: 100 };\ntag(decaf);                            // A\ntag({ name: "Decaf", price: 100 });    // B\n\n```'), [
      B('‏`B` وحده', 'only `B`'),
      B('‏`A` وحده', 'only `A`'),
      B('الاثنين معاً', 'both of them'),
      B('ولا واحداً منهما', 'neither of them')
    ], B('الحقل الزائد خطأ فقط في كائن مكتوب في مكانه مباشرة. و`decaf` كان له اسم قبل ذلك.', 'A field too many is a mistake only in an object that is written right in its place. `decaf` had a name before.')),
    Q(B('الـ API يعيد 60 حقلاً، وبرنامجك يقرأ ثلاثة. كم حقلاً تكتب في النوع؟', 'An API returns 60 fields, and your program reads three. How many do you write in the type?'), [
      B('الثلاثة التي تقرؤها', 'the three that you read'),
      B('الستين كلها، ليكون كاملاً', 'all 60 of them, to be complete'),
      B('الثلاثة، والباقي `any`', 'the three, and `any` for the rest'),
      B('لا شيء، فالمحرر يعرفها', 'none, for the editor knows them')
    ], B('كل سطر في النوع ادعاء. وما لا تستعمله لا يفحصه أحد، فيصير كذباً مع أول تغيير.', 'Each line of a type is a claim. What you do not use is checked by nobody, and turns into a lie with the first change.')),
    Q(B('لماذا `readonly number[]` لوسيط دالة ترتّب الأسعار؟', 'Why a `readonly number[]` for the parameter of a function that sorts prices?'), [
      B('تمنعها من تغيير قائمة من ناداها', 'it cannot change the list of its caller'),
      B('تجعل الترتيب أسرع بكثير', 'it makes the sorting a lot faster'),
      B('تمنع إرسال قائمة فارغة إليها', 'nobody can send it an empty list'),
      B('تجمّد القائمة وقت التشغيل أيضاً', 'it freezes the list while it runs too')
    ], B('‏`sort` يغيّر المصفوفة الأصلية. والكلمة ترفض ندائها عليها، فتستعمل `toSorted`. ووقت التشغيل لا يبقى منها شيء.', '`sort` changes the original array. The word refuses that call, so you use `toSorted`. Nothing of it is left while the program runs.')),
    Q(B('في `strict` وحده، ما نوع `stock["Mocha"]` إن كان `stock` من نوع `Record<string, number>`؟', 'With only `strict`, what is the type of `stock["Mocha"]` if `stock` is a `Record<string, number>`?'), [
      '`number`',
      '`undefined`',
      '`number | undefined`',
      '`unknown`'
    ], B('وهذا هو الفخ: قد لا يوجد المفتاح. والخيار `noUncheckedIndexedAccess` يجعله `number | undefined`.', 'And this is the trap: the key may not be there. The option `noUncheckedIndexedAccess` makes it a `number | undefined`.')),
    Q(B('متى تختار `note: string | null` بدل `note?: string`؟', 'When do you choose `note: string | null` in place of `note?: string`?'), [
      B('حين يجب أن يقرر الكاتب كل مرة', 'when the writer has to decide each time'),
      B('حين يكون النص طويلاً جداً', 'when the text may turn out to be very long'),
      B('حين لا تقرأ الحقل أبداً', 'when you never read this field'),
      B('حين يأتي الحقل من نموذج', 'when the field comes from a form')
    ], B('‏`null` تُكتب عمداً. والحقل الاختياري ينساه أحدهم، ولا رسالة.', 'A `null` is written on purpose. An optional field can be forgotten, and there is no message.')),
    T(B('اكتب نوع زوج: نص ثم رقم، مثل `["Decaf", 2]`.', 'Write the type of a pair: a text and then a number, such as `["Decaf", 2]`.'), ['[string, number]'], B('عدد ثابت من الأماكن، ولكل مكان نوعه. و`(string | number)[]` تقبل أي طول وأي ترتيب.', 'A fixed number of places, each with its own type. `(string | number)[]` would take any length, in any order.'), { sp: 0 }),
    T(B('اكتب نوع دالة تأخذ نصاً، ولا يستعمل أحد ما تعيده. سمِّ الوسيط `line`.', 'Write the type of a function that takes a text, and nobody uses what it returns. Call the parameter `line`.'), ['(line: string) => void'], B('‏`void` تقول للقارئ: لا تنتظر شيئاً منها. وهكذا يوصف سجل أو زر.', '`void` tells the reader not to expect anything from it. This is how a log or a button is described.'), { sp: 0 }),
    T(B('اكتب سطر الاستيراد الذي يأخذ **النوع** `Order` من الملف `types.ts` الذي بجانبك.', 'Write the import that takes the **type** `Order` from the file `types.ts` next to yours.'), ['import type { Order } from "./types.ts"', 'import type { Order } from "./types.ts";', 'import type { Order } from \'./types.ts\'', 'import type { Order } from \'./types.ts\';', 'import { type Order } from "./types.ts"', 'import { type Order } from "./types.ts";', 'import { type Order } from \'./types.ts\'', 'import { type Order } from \'./types.ts\';'], B('كلمة `type` تجعل Node يمحوه. والامتداد `.ts` كامل، لأن Node لا يخمّنه.', 'The word `type` lets Node.js take it away. And the ending `.ts` is written, because Node.js does not guess it.'), { sp: 0 }),
    O(B('عندك جواب API طويل. رتّب كيف تصل إلى نوع جيد له.', 'You have a long answer of an API. Put the way to a good type for it in order.'), [
      B('اكتب ما يحتاجه برنامجك', 'write down what your program needs'),
      B('ابحث عن هذه الحقول في الجواب', 'find these fields in the answer'),
      B('صفها وحدها في `type`', 'describe only them in a `type`'),
      B('علّم ما قد يغيب', 'mark what may be missing'),
      B('افحص البيانات عند دخولها', 'check the data as it comes in')
    ], B('الوصف يبدأ من حاجتك، لا من الجواب. والخطوة الأخيرة درس اليوم الرابع.', 'A description begins with what you need, and not with the answer. The last step is the lesson of day four.'))
  ]
};
