// JavaScript week 1, day 3 — types: number, string, boolean, undefined and null; typeof; why "20" + 5 is "205"; turning text into a number, NaN, and what counts as empty.
// Checked 2027-01-01: every result in the tables was printed by Node 24 and by the page's own frame.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('رقم أم نص؟', 'A number or a text?'),
  goal: B('تعرف نوع كل قيمة، وتحوّل ما يصلك من الناس إلى أرقام بيدك، وتفهم `NaN` و`undefined` و`null` حين تظهر على الشاشة.',
        'Know the type of each value, turn what people send you into numbers yourself, and understand `NaN`, `undefined` and `null` when they show up on the screen.'),
  learn: [
    L(B('لكل قيمة نوع', 'Each value has a type'),
      B('النوع يقرر ماذا تستطيع أن تفعل بالقيمة. الرقم تضربه، والنص تقصّه، والجواب نعم أو لا تبني عليه قراراً.\n\n| النوع | ما هو | أمثلة |\n|---|---|---|\n| `number` | كل الأرقام، صحيحة وعشرية | `20` و`4.5` و`-3` |\n| `string` | نص بين علامتين | `"Jeddah"` و`\'20\'` |\n| `boolean` | جواب نعم أو لا | `true` و`false` |\n| `undefined` | لم توضع قيمة بعد | متغير بلا قيمة |\n| `null` | فارغ **عن قصد** | «لا يوجد بريد» |\n\nلسؤال القيمة عن نوعها: `typeof`.\n\nانظر إلى `20` و`"20"`: الأول رقم والثاني نص. على الشاشة **يبدوان متشابهين**، ومن هنا يأتي أكثر أخطاء المبتدئين.\n\nورقم الهاتف والرمز البريدي **نص**، حتى لو كان كله أرقاماً. لا أحد يجمع رقمي هاتف، والصفر في أوله يضيع إن جعلته رقماً.',
        'The type decides what you can do with the value. You multiply a number, you cut a text, and you make a decision with a yes or a no.\n\n| Type | What it is | Examples |\n|---|---|---|\n| `number` | all numbers, whole or not | `20`, `4.5` and `-3` |\n| `string` | text in quotes | `"Jeddah"` and `\'20\'` |\n| `boolean` | an answer, yes or no | `true` and `false` |\n| `undefined` | no value was put in yet | a variable without a value |\n| `null` | empty **on purpose** | “there is no email” |\n\nTo ask a value for its type: `typeof`.\n\nLook at `20` and `"20"`: the first is a number and the second is text. On the screen **they look the same**, and this is where most mistakes of beginners come from.\n\nA phone number and a postcode are **text**, even when they are all digits. Nobody adds two phone numbers, and the zero at the front is lost if you make it a number.'),
      `console.log(typeof 20);
console.log(typeof "20");
console.log(typeof true);
let email;
console.log(email, typeof email);
console.log(Number("0551234567"));   // the zero is gone`,
      B('‏`typeof null` تعطي `"object"`، وهذا خطأ قديم في اللغة لا يستطيع أحد إصلاحه الآن، لأن مواقع كثيرة تعتمد عليه. لتسأل هل القيمة `null` اكتب `value === null`.', '`typeof null` gives `"object"`. This is an old mistake in the language that nobody can repair now, because many sites rest on it. To ask whether a value is `null`, write `value === null`.'), { run: 'js' }),
    L(B('‏`"20" + 5` تعطي `205`', '`"20" + 5` gives `205`'),
      B('علامة `+` لها عملان: **تجمع** الأرقام، و**تلصق** النصوص. وإذا كان أحد الطرفين نصاً، لصقت.\n\nوكل ما يكتبه إنسان في صفحة، وكل ما يأتي من ملف أو رابط، يصل **نصاً**. فتخيّل متجراً يضيف أجرة التوصيل إلى السعر:\n\n`"60" + 15` تعطي `"6015"`. فاتورة بستة آلاف ريال لكيس قهوة!\n\nوالأغرب أن العلامات الأخرى لا تلصق، بل **تحوّل وحدها**:\n\n| الكود | الناتج | لماذا |\n|---|---|---|\n| `"20" + 5` | `"205"` | لصق |\n| `"20" - 5` | `15` | لا معنى للطرح في النص، فتحوّل |\n| `"20" * 2` | `40` | مثلها |\n| `"2" + "2"` | `"22"` | نصان |\n| `1 + 1 + "2"` | `"22"` | من اليسار: 2 ثم لصق |\n\nلذلك ينجح البرنامج في الضرب، ويفشل في الجمع، فتظن أن المشكلة في مكان آخر.\n\n**القاعدة:** حوّل إلى رقم **في أول لحظة** تصلك القيمة، ولا تعتمد على التحويل الخفي.',
        'The `+` sign has two jobs: it **adds** numbers, and it **joins** text. When one side is text, it joins.\n\nAnd all that a person types into a page, and all that comes from a file or an address, arrives as **text**. So picture a shop that adds delivery to the price:\n\n`"60" + 15` gives `"6015"`. A bill of six thousand riyals for a bag of coffee!\n\nWhat is stranger still: the other signs do not join. They **convert by themselves**:\n\n| Code | Result | Why |\n|---|---|---|\n| `"20" + 5` | `"205"` | joined |\n| `"20" - 5` | `15` | minus means nothing for text, so it converts |\n| `"20" * 2` | `40` | the same |\n| `"2" + "2"` | `"22"` | two texts |\n| `1 + 1 + "2"` | `"22"` | from the left: 2, and then joined |\n\nSo the program is right when it multiplies, and wrong when it adds, and you think that the problem is somewhere else.\n\n**The rule:** turn it into a number **at the first moment** the value reaches you, and do not rely on the hidden conversion.'),
      `const fromForm = "60";          // typed by a customer
const delivery = 15;
console.log("Wrong:", fromForm + delivery);
console.log("Hidden:", fromForm * 2);
const bag = Number(fromForm);
console.log("Right:", bag + delivery);`,
      B('لا تجعل الرقم صحيحاً بحيلة مثل `fromForm * 1 + delivery`. تعمل اليوم، ولا يفهمها أحد غداً. اكتب `Number(...)` فيقرأ الجميع قصدك.', 'Do not make it right with a trick such as `fromForm * 1 + delivery`. It works today, and nobody understands it tomorrow. Write `Number(...)`, and everybody can read what you mean.'), { run: 'js' }),
    L(B('التحويل بيدك: `Number` و`String` و`Boolean`', 'Convert it yourself: `Number`, `String` and `Boolean`'),
      B('ثلاث دوال، ولكل نوع واحدة:\n\n- ‏`Number("60")` تعطي `60`. والمسافات حول الرقم لا تضر.\n- ‏`String(60)` تعطي `"60"`. مفيدة لأرقام الطلبات.\n- ‏`Boolean(...)` تعطي `true` أو `false`.\n\nماذا يحدث حين لا يكون النص رقماً؟ تحصل على `NaN`، اختصار Not a Number، أي «حساب لا معنى له»:\n\n| الكود | الناتج | الخطر |\n|---|---|---|\n| `Number("60 SAR")` | `NaN` | واضح، جيد |\n| `Number("1,200")` | `NaN` | الفاصلة ليست جزءاً من الرقم |\n| `Number("")` | `0` | **خانة فارغة صارت صفراً!** |\n| `parseFloat("60 SAR")` | `60` | تقرأ حتى أول حرف |\n| `parseFloat("1,200")` | `1` | **ألف ومئتان صارت واحداً!** |\n\n‏`NaN` تنتشر: أي حساب معها يعطي `NaN`. وهي الوحيدة التي **لا تساوي نفسها**: `NaN === NaN` تعطي `false`. لذلك اسأل عنها بـ`Number.isNaN(value)`.',
        'Three functions, one for each type:\n\n- `Number("60")` gives `60`. Spaces around the number do no harm.\n- `String(60)` gives `"60"`. Useful for order numbers.\n- `Boolean(...)` gives `true` or `false`.\n\nWhat happens when the text is not a number? You get `NaN`, short for Not a Number: “a calculation that makes no sense”:\n\n| Code | Result | The danger |\n|---|---|---|\n| `Number("60 SAR")` | `NaN` | clear, and good |\n| `Number("1,200")` | `NaN` | the comma is not part of a number |\n| `Number("")` | `0` | **an empty box became zero!** |\n| `parseFloat("60 SAR")` | `60` | reads up to the first letter |\n| `parseFloat("1,200")` | `1` | **twelve hundred became one!** |\n\n`NaN` spreads: each calculation with it gives `NaN`. And it is the only value that **does not equal itself**: `NaN === NaN` is `false`. So you ask for it with `Number.isNaN(value)`.'),
      `console.log(Number(" 60 ") + 1);
console.log(Number("60 SAR"));
console.log(Number("") + 5);
console.log(parseFloat("1,200"));
const price = Number("sixty");
console.log(price * 3, Number.isNaN(price));
console.log(String(27) + "-A");`,
      B('‏`Number("")` تعطي صفراً، لا `NaN`. عميل نسي الكمية، فصار طلبه صفر كيلو ولم يشتكِ البرنامج. تحقق من الفراغ **قبل** التحويل.', '`Number("")` gives zero, and not `NaN`. A customer forgot the quantity, so the order became zero kilos and the program did not complain. Check for empty **before** you convert.'), { run: 'js' }),
    L(B('‏`undefined` و`null`: فراغان مختلفان', '`undefined` and `null`: two kinds of empty'),
      B('سؤال من سارة: «هل لهذا العميل بريد؟». هناك ثلاثة أجوبة، لا اثنان:\n\n1. نعم: `"reem@example.com"`.\n2. لا، سألناه وليس عنده: `null`.\n3. **لم نسأل بعد**: `undefined`.\n\n- ‏`undefined` تضعها **اللغة** نفسها: متغير أنشأته بلا قيمة، أو شيء طلبته وهو غير موجود.\n- ‏`null` تضعها **أنت**: «أعرف أنه فارغ».\n\nإذا رأيت `undefined` على الشاشة فهي غالباً علامة خطأ: اسم مكتوب خطأ، أو خطوة لم تحدث. وكل موقع رأيت فيه «مرحباً undefined» كان فيه هذا الخطأ.\n\nوالحساب مع كل منهما مختلف: `undefined + 1` تعطي `NaN`، أما `null + 1` فتعطي `1`، لأن `null` تُحسب صفراً. الأولى تفضح الخطأ، والثانية **تخفيه**.',
        'Sara asks: “does this customer have an email?” There are three answers, and not two:\n\n1. Yes: `"reem@example.com"`.\n2. No, we asked and there is none: `null`.\n3. **We have not asked yet**: `undefined`.\n\n- `undefined` is put there by **the language** itself: a variable that you made without a value, or something that you asked for and that is not there.\n- `null` is put there by **you**: “I know that it is empty”.\n\nWhen you see `undefined` on the screen it is mostly the sign of a mistake: a name typed wrong, or a step that did not happen. Each site where you saw “Hello undefined” had this mistake.\n\nCalculating with the two is different: `undefined + 1` gives `NaN`, and `null + 1` gives `1`, because `null` counts as zero. The first shows the mistake, and the second **hides it**.'),
      `let phone;                 // not asked yet
const email = null;        // asked: there is none
console.log("phone:", phone);
console.log("email:", email);
console.log(phone + 1, email + 1);
console.log("Hello " + phone);`,
      B('لا تكتب `let phone = undefined;` بيدك. اترك `undefined` للغة، واستعمل `null` حين تقصد الفراغ. هكذا تعرف بعد شهر من وضع القيمة: أنت أم خطأ.', 'Do not write `let phone = undefined;` yourself. Leave `undefined` to the language, and use `null` when you mean empty. Then you know after a month who put the value there: you, or a mistake.'), { run: 'js' }),
    L(B('ما الذي يُحسب «لا»؟', 'What counts as “no”?'),
      B('في الأسبوع 3 ستكتب: «إذا كان هناك اسم فاطبعه». وجافاسكريبت تقبل أي قيمة مكان نعم أو لا، فتحوّلها بـ`Boolean`.\n\nستّ قيم فقط تُحسب **لا** (falsy)، وكل ما عداها **نعم** (truthy):\n\n`false` و`0` و`""` و`null` و`undefined` و`NaN`\n\n(وهناك سابعة نادرة، `0n`، لأرقام ضخمة جداً.)\n\nثلاث مفاجآت:\n\n| القيمة | تُحسب | لماذا تهم |\n|---|---|---|\n| `"0"` | نعم | نص فيه حرف، ليس فارغاً |\n| `" "` | نعم | مسافة واحدة تكفي |\n| `"false"` | نعم | نص، لا جواب |\n\nوالعكس خطر أيضاً: الصفر يُحسب «لا»، وهو أحياناً **جواب حقيقي**. الخصم صفر، والمخزون صفر، ودرجة الحرارة صفر. من يسأل «هل يوجد خصم؟» فقط لا يفرّق بين «صفر» و«لم نكتب شيئاً».',
        'In week 3 you will write: “if there is a name, print it”. JavaScript accepts any value in the place of a yes or a no, and turns it with `Boolean`.\n\nOnly six values count as **no** (falsy), and everything else as **yes** (truthy):\n\n`false`, `0`, `""`, `null`, `undefined` and `NaN`\n\n(There is a rare seventh, `0n`, for very large numbers.)\n\nThree surprises:\n\n| Value | Counts as | Why it matters |\n|---|---|---|\n| `"0"` | yes | text with a character in it, not empty |\n| `" "` | yes | one space is enough |\n| `"false"` | yes | text, and not an answer |\n\nThe other way round is dangerous, too: zero counts as “no”, and sometimes it is **a real answer**. A discount of zero, a stock of zero, a temperature of zero. Whoever only asks “is there a discount?” can not tell “zero” from “nothing was written”.'),
      `console.log(Boolean("Reem"), Boolean(""));
console.log(Boolean(0), Boolean("0"));
console.log(Boolean(" "), Boolean("false"));
console.log(Boolean(null), Boolean(undefined), Boolean(NaN));
const stock = 0;                       // we counted: none left
console.log("counted?", stock !== undefined);`,
      B('من ملف Excel تصل كلمة `"false"` نصاً، فتُحسب «نعم»، ويصير كل العملاء مشتركين في الرسائل. قارن بالنص نفسه: `answer === "true"`.', 'From an Excel file the word `"false"` arrives as text, counts as “yes”, and all customers are signed up for messages. Compare with the text itself: `answer === "true"`.'), { run: 'js' })
  ],
  practice: [
    P('في الـ Console اكتب `typeof` أمام خمس قيم من عندك: اسمك، وعمرك، و`true`، و`"15"`، و`15 > 3`.', 'In the Console type `typeof` in front of five values of your own: your name, your age, `true`, `"15"`, and `15 > 3`.', '`\'string\'` ثم `\'number\'` ثم `\'boolean\'` ثم `\'string\'` ثم `\'boolean\'` للأخيرة بين قوسين: `typeof (15 > 3)`.', '`\'string\'`, `\'number\'`, `\'boolean\'`, `\'string\'`, and `\'boolean\'` for the last one, in brackets: `typeof (15 > 3)`.'),
    P('اكتب `typeof 15 > 3` بلا قوسين. ماذا حدث؟', 'Type `typeof 15 > 3` without the brackets. What happened?', '`false`. ‏`typeof` تأخذ أقرب قيمة فقط، فصار السؤال: هل النص `"number"` أكبر من 3؟', '`false`. `typeof` only takes the nearest value, so the question became: is the text `"number"` larger than 3?'),
    P('في مثال التوصيل غيّر `"60"` إلى `"60 SAR"` وشغّل.', 'In the example with delivery change `"60"` to `"60 SAR"`, and run it.', 'السطر الأخير `Right: NaN`. الخطأ ظهر بوضوح بدل فاتورة خاطئة.', 'The last line is `Right: NaN`. The mistake shows clearly, in place of a wrong bill.'),
    P('اكتب أربعة أسطر تطبع `Number(...)` لهذه: `"007"` و`"3.50"` و`"12 kg"` و`""`. توقّع قبل أن تشغّل.', 'Write four lines that print `Number(...)` of these: `"007"`, `"3.50"`, `"12 kg"` and `""`. Say what you expect before you run.', '`7` و`3.5` و`NaN` و`0`.', '`7`, `3.5`, `NaN` and `0`.'),
    P('في مثال `null` اجعل `email` بلا قيمة بعد تبديل `const` بـ`let`، وشغّل.', 'In the example with `null` leave `email` without a value, after turning `const` into `let`, and run it.', 'السطر الثالث صار `NaN NaN`، بعد أن كان `NaN 1`.', 'The third printed line of numbers is now `NaN NaN`, and it was `NaN 1`.'),
    P('جد على الشاشة، في أي موقع أو برنامج هذا الأسبوع، كلمة `undefined` أو `NaN` أو `null`.', 'Find the word `undefined`, `NaN` or `null` on a screen this week, in any site or program.', 'صورة شاشة، وجملة واحدة منك: ماذا نسي المبرمج على الأغلب؟', 'A screenshot, and one sentence of yours: what did the programmer most likely forget?')
  ],
  drills: [
    D(B('السعر وأجرة التوصيل وصلا نصاً. اجعل `toPay` مجموعهما رقماً.', 'The price and the delivery arrived as text. Make `toPay` their sum, as a number.'),
      `const price = '60';
const delivery = '15';
const toPay = price + delivery;`,
      { test: `expect(toPay, 75, 'toPay')
assert(typeof toPay === 'number', 'toPay should be a number')` },
      [B('بين نصين، `+` تلصق.', 'Between two texts, `+` joins.'), B('حوّل كل واحد: `Number(price) + Number(delivery)`.', 'Convert each of them: `Number(price) + Number(delivery)`.')],
      `const price = '60';
const delivery = '15';
const toPay = Number(price) + Number(delivery);`),
    D(B('رقم الطلب يجب أن يبدأ بالحرف: `ORD-207`. والعدّاد رقم. أنشئ `nextCode` للطلب **التالي**: `ORD-208`، محسوباً من `last`.', 'An order number begins with letters: `ORD-207`. The counter is a number. Make `nextCode` for the **next** order: `ORD-208`, worked out from `last`.'),
      `const last = 207;
const nextCode = 'ORD-' + last + 1;`,
      { test: `expect(nextCode, 'ORD-208', 'nextCode')` },
      [B('من اليسار: `\'ORD-\' + 207` نص، ثم يُلصق به `1`.', 'From the left: `\'ORD-\' + 207` is text, and then `1` is joined to it.'), B('احسب أولاً بين قوسين: `(last + 1)`.', 'Work it out first, in brackets: `(last + 1)`.')],
      `const last = 207;
const nextCode = 'ORD-' + (last + 1);`),
    D(B('في `typed` نص كتبه عميل. أنشئ `grams` رقماً، و`isBad` جوابها `true` إذا لم يكن النص رقماً. جرّب في ذهنك مع `"250"` أيضاً.', '`typed` holds text from a customer. Make `grams`, a number, and `isBad`, which is `true` when the text was not a number. Try it in your head with `"250"`, too.'),
      `const typed = '250g';
const grams = typed;
const isBad = grams === NaN;`,
      { test: `assert(Number.isNaN(grams), 'grams should be NaN for 250g')
expect(isBad, true, 'isBad')` },
      [B('‏`NaN` لا تساوي أي شيء، ولا نفسها.', '`NaN` equals nothing, and not even itself.'), B('‏`Number(typed)` ثم `Number.isNaN(grams)`.', '`Number(typed)`, and then `Number.isNaN(grams)`.')],
      `const typed = '250g';
const grams = Number(typed);
const isBad = Number.isNaN(grams);`),
    D(B('لعميل جديد ثلاث خانات: الاسم `Maha`، والبريد سألناها عنه وليس عندها، والهاتف لم نسأل عنه بعد. أنشئ `name` و`email` و`phone` بالقيم الصحيحة.', 'A new customer has three boxes: the name `Maha`, an email that we asked for and that does not exist, and a phone number that we have not asked for yet. Make `name`, `email` and `phone` with the right values.'),
      `const name = 'Maha';
const email = '';
let phone = 0;`,
      { test: `expect(name, 'Maha', 'name')
assert(email === null, 'email: we know that it is empty')
assert(phone === undefined, 'phone: nobody has asked yet')` },
      [B('الفراغ عن قصد له كلمة.', 'Empty on purpose has a word of its own.'), B('‏`const email = null;` و`let phone;` بلا قيمة.', '`const email = null;`, and `let phone;` without a value.')],
      `const name = 'Maha';
const email = null;
let phone;`),
    D(B('من غير تشغيل، اكتب في كل سطر ما تعطيه القيمة: `true` أو `false`، مكان علامة الاستفهام. اطبع أربعة أسطر صحيحة.', 'Without running it, write in each line what the value gives, `true` or `false`, in place of the question mark. Print four right lines.'),
      `console.log("empty text:", "?");
console.log("zero:", "?");
console.log("text zero:", "?");
console.log("one space:", "?");`,
      { out: `empty text: false
zero: false
text zero: true
one space: true` },
      [B('النص الفارغ وحده يُحسب «لا» بين النصوص.', 'Among texts, only the empty one counts as “no”.'), B('اكتب `true` و`false` بلا علامتي تنصيص.', 'Write `true` and `false` without quotes.')],
      `console.log("empty text:", false);
console.log("zero:", false);
console.log("text zero:", true);
console.log("one space:", true);`)
  ],
  code: [
    C(B('افحص أي قيمة غريبة بسطر واحد', 'Look at any strange value with one line'), `// Put the strange value here. The brackets show spaces that you can not see.
const strange = " 42";
console.log("[" + strange + "]", typeof strange, "as a number:", Number(strange), "counts as:", Boolean(strange));`, { run: 'js' })
  ],
  words: [
    W('data type', 'نوع القيمة: رقم أو نص أو غيرهما', 'the kind of a value: a number, a text, or another', 'Check the data type before you add the two values.'),
    W('string', 'نص بين علامتي تنصيص', 'text in quotes', 'A phone number is a string, not a number.'),
    W('boolean', 'قيمة من اثنتين: `true` أو `false`', 'one of two values: `true` or `false`', '`isPaid` is a boolean.'),
    W('undefined', 'لم توضع قيمة بعد، تضعها اللغة', 'no value was put in yet; the language puts it there', 'The page says “Hello undefined”: the name never arrived.'),
    W('NaN', 'حساب لا معنى له، مثل تحويل كلمة إلى رقم', 'a calculation that makes no sense, such as turning a word into a number', 'The total is NaN because one price was text.'),
    W('falsy', 'قيمة تُحسب «لا»: الصفر والنص الفارغ وغيرهما', 'a value that counts as “no”: zero, empty text and a few others', 'Zero is falsy, so the line with the discount did not show.')
  ],
  read: [
    R('MDN: JavaScript data types and data structures', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures', 'المرجع الرسمي للأنواع. اقرأ الجزء الأول، وعد إلى الباقي لاحقاً.', 'The official reference on types. Read the first part, and come back for the rest later.'),
    R('javascript.info: Type conversions', 'https://javascript.info/type-conversions', 'جداول التحويل كلها في صفحة قصيرة، مع تمارين.', 'All the tables of conversions on one short page, with exercises.')
  ],
  challenge: B('اصنع «كاشف القيم»: عشر قيم غريبة في عشرة أسطر، ولكل واحدة توقّعك في تعليق قبل التشغيل: ماذا تعطي `Number` وماذا تعطي `Boolean`؟ ضع فيها `"٢٥"` بالأرقام العربية، و`"1e3"`، و`"0x10"`، و`"  "`، و`true`. ثم شغّل وعدّ كم أصبت. لكل خطأ اكتب جملة واحدة تشرح لنفسك السبب. الأرقام العربية ستفاجئك: كثير من عملائك يكتبونها.',
        'Make a “detector of values”: ten strange values in ten lines, each with your guess in a comment before you run it: what does `Number` give, and what does `Boolean` give? Include `"1e3"`, `"0x10"`, `"  "`, `true`, and a number written with Arabic digits. Then run it and count how many you got right. For each miss write one sentence that explains the reason to yourself. The Arabic digits will surprise you, and many of your customers type them.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("3" + 4);\n```', 'What does this code print?\n\n```js\nconsole.log("3" + 4);\n```'), ['34'], B('أحد الطرفين نص، فتلصق `+` النصين ولا تجمع الرقمين. والناتج نص من حرفين.', 'One of the two sides is text, so `+` joins them and does not add.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("30" - 5);\n```', 'What does this code print?\n\n```js\nconsole.log("30" - 5);\n```'), ['25'], B('الطرح لا معنى له في النص، فتحوّله اللغة إلى رقم وحدها. لا تعتمد على ذلك.', 'Minus means nothing for text, so the language turns it into a number by itself. Do not rely on this.'), {}),
    Q(B('عميل ترك خانة الكمية فارغة، وكتبت `Number(quantity)`. ماذا حصلت؟', 'A customer left the box for the quantity empty, and you wrote `Number(quantity)`. What did you get?'), [
      '`0`',
      '`NaN`',
      '`undefined`',
      '`null`'
    ], B('النص الفارغ يصير صفراً بلا شكوى. لذلك يُفحص الفراغ قبل التحويل.', 'Empty text becomes zero without a complaint. That is why you check for empty before converting.'), `console.log(Number(""));`),
    Q(B('كيف تسأل هل `total` هي `NaN`؟', 'How do you ask whether `total` is `NaN`?'), [
      '`Number.isNaN(total)`',
      '`total === NaN`',
      '`typeof total === "NaN"`',
      '`total == "NaN"`'
    ], B('‏`NaN` لا تساوي نفسها، فالمقارنة بـ`===` تعطي `false` دائماً. ونوعها `number`.', '`NaN` does not equal itself, so `===` always gives `false`. And its type is `number`.')),
    Q(B('في الصفحة: «مرحباً undefined». ما الأغلب؟', 'The page says “Hello undefined”. What is most likely?'), [
      B('الاسم لم يصل إلى هذا المتغير', 'the name never got into this variable'),
      B('العميل كتب `undefined` بيده', 'the customer typed `undefined` by hand'),
      B('الاسم فيه حروف عربية كثيرة', 'the name has many Arabic letters in it'),
      B('الاتصال بالإنترنت ضعيف الآن', 'the internet connection is weak just now')
    ], B('‏`undefined` تضعها اللغة حين لا توجد قيمة: اسم مكتوب خطأ، أو خطوة لم تحدث.', 'The language puts `undefined` where there is no value: a name typed wrong, or a step that did not happen.')),
    Q(B('أي قيمة من هذه تُحسب «نعم»؟', 'Which of these values counts as “yes”?'), [
      '`"0"`',
      '`0`',
      '`""`',
      '`null`'
    ], B('هي نص فيه حرف واحد. والنص الفارغ وحده يُحسب «لا» بين النصوص.', 'It is text with one character. Among texts, only the empty one counts as “no”.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(2 + 3 + "5");\n```', 'What does this code print?\n\n```js\nconsole.log(2 + 3 + "5");\n```'), ['55'], B('من اليسار: `2 + 3` رقمان فيُجمعان، ثم يُلصق الناتج بالنص.', 'From the left: `2 + 3` are two numbers, so they are added, and then the result is joined to the text.'), {}),
    Q(B('الجوال `0551234567` في جدول العملاء. أي نوع تختار له؟', 'A mobile number `0551234567` in the table of customers. Which type do you choose?'), [
      B('نص، فالصفر الأول يبقى', 'text, so that the first zero stays'),
      B('رقم، لأن كل ما فيه أرقام', 'a number, as it is made of digits'),
      B('رقم، لأنه يأخذ مكاناً أقل', 'a number, as it takes less room'),
      B('جواب نعم أو لا، إن وُجد', 'a yes or a no, when it is there')
    ], B('لا أحد يجمع رقمي هاتف. ما لا تحسب به فهو نص، ولو كان كله أرقاماً.', 'Nobody adds two phone numbers. What you do not calculate with is text, even when it is all digits.')),
    O(B('وصلت كمية من نموذج. رتّب ما تفعله قبل أن تحسب:', 'A quantity arrives from a form. Put what you do before you calculate in order.'), [
      B('هل الخانة فارغة؟', 'is the box empty?'),
      B('حوّل بـ`Number(...)`', 'convert it with `Number(...)`'),
      B('هل الناتج `NaN`؟', 'is the result `NaN`?'),
      B('هل الرقم معقول؟', 'is the number reasonable?'),
      B('الآن احسب', 'now calculate')
    ], B('الفراغ أولاً، لأن `Number("")` تعطي صفراً. والرقم الصحيح قد يكون غير معقول: 9000 كيلو لمقهى صغير.', 'Empty comes first, because `Number("")` gives zero. And a right number may still not be reasonable: 9000 kilos for a small cafe.'))
  ]
};
