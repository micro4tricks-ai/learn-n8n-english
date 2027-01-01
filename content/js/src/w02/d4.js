// JavaScript week 2, day 4 — questions with a yes or a no: three equals signs, text that is compared letter by letter, and, or and not, a value that is missing against one that is zero, and a choice in one line.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أسئلة جوابها نعم أو لا', 'Questions with a yes or a no'),
  goal: B('تكتب قاعدة عمل كسؤال واحد، وتعرف لماذا يكون "9" أكبر من "10"، وتفرّق بين قيمة ناقصة وقيمة هي صفر، وتختار كلمة من اثنتين في سطر.',
        'Write a rule of the business as one question, find out why "9" is greater than "10", tell a missing value from one that is zero, and choose one word of two in a line.'),
  learn: [
    L(B('السؤال قيمة: `true` أو `false`', 'A question is a value: `true` or `false`'),
      B('هل وصل الطلب إلى حد التوصيل المجاني؟ هذا سؤال، وفي الكود تكتبه هكذا: `total >= 200`. الناتج **قيمة** مثل أي قيمة: `true` أو `false`. تطبعها، وتعطيها اسماً.\n\n| تكتب | السؤال |\n|---|---|\n| `a === b` | هل هما متساويان تماماً؟ |\n| `a !== b` | هل هما مختلفان؟ |\n| `a > b` و`a < b` | أكبر؟ أصغر؟ |\n| `a >= b` و`a <= b` | أكبر أو يساوي؟ أصغر أو يساوي؟ |\n\nانتبه إلى عدد علامات `=`:\n\n- واحدة `=` **تضع** قيمة في اسم.\n- ثلاث `===` **تسأل**.\n- اثنتان `==` تسأل أيضاً، لكنها تحوّل الأنواع قبل السؤال: `"" == 0` جوابها `true`! لا تستعملها.\n\nوأعطِ السؤال اسماً يُقرأ كجملة: `const freeDelivery = total >= 200;`. الأسماء التي تبدأ بـ`is` أو `has` تقول لمن يقرأ إن القيمة نعم أو لا.',
        'Has the order reached the limit for free delivery? That is a question, and in code you write it like this: `total >= 200`. The result is **a value** like any other: `true` or `false`. You can print it, and give it a name.\n\n| You write | The question |\n|---|---|\n| `a === b` | are they exactly equal? |\n| `a !== b` | are they different? |\n| `a > b` and `a < b` | greater? smaller? |\n| `a >= b` and `a <= b` | greater or equal? smaller or equal? |\n\nCount the `=` signs:\n\n- One, `=`, **puts** a value into a name.\n- Three, `===`, **asks**.\n- Two, `==`, asks as well, but it converts the types before it does: `"" == 0` is `true`! Do not use it.\n\nAnd give the question a name that reads like a sentence: `const freeDelivery = total >= 200;`. Names that begin with `is` or `has` tell the reader that the value is a yes or a no.'),
      `const total = 200;
console.log(total > 200);
console.log(total >= 200);
const freeDelivery = total >= 200;
console.log("Free delivery:", freeDelivery);
console.log("5" === 5, Number("5") === 5);
console.log("" == 0, "" === 0);`,
      B('«أكثر من 200» أم «من 200»؟ الفرق بين `>` و`>=` حالة واحدة، وهي أكثر حالة يجرّبها العملاء. اسأل هدى، ثم جرّب الكود بـ199 و200 و201.', '“Over 200” or “from 200”? The difference between `>` and `>=` is one single case, and it is the one that customers try most. Ask Huda, and then test the code with 199, 200 and 201.'), { run: 'js' }),
    L(B('مقارنة النصوص: حرفاً حرفاً', 'Comparing texts: letter by letter'),
      B('أكبر طلب اليوم: `"9"` أم `"10"`؟ اسأل `"9" > "10"`، والجواب `true`!\n\nالطرفان نص، فيُقارنان كما في القاموس: الحرف الأول مع الحرف الأول. ‏`9` بعد `1`، فانتهى السؤال، ولم ينظر أحد إلى الباقي. لو كان أحدهما رقماً لتحوّل الآخر. لكن القيم التي تأتي من خانتين، أو من `process.argv`، نصوص كلها.\n\nوعند الحروف ثلاث مفاجآت:\n\n- كل الحروف الكبيرة **قبل** الصغيرة: `"Zain" < "amal"` جوابها `true`.\n- المسافة قبل الجميع: `" Reem"` ليست `"Reem"`.\n- الترتيب برمز الحرف، لا بترتيب الناس. للعرض على الناس أداة أخرى في الأسبوع 4.\n\nوهناك نص تُفيدك مقارنته: التاريخ المكتوب `2027-01-03`، السنة ثم الشهر ثم اليوم، وكلها بأصفارها. ترتيبه حرفاً حرفاً هو ترتيبه في الزمن. لهذا تُكتب التواريخ هكذا في الملفات.',
        'Which order is larger today: `"9"` or `"10"`? Ask `"9" > "10"`, and the answer is `true`!\n\nBoth sides are text, so they are compared as in a dictionary: the first letter with the first letter. `9` comes after `1`, the question is over, and nobody looked at the rest. If one of them were a number, the other would be converted. But values from two boxes, or from `process.argv`, are all text.\n\nWith letters there are three surprises:\n\n- All the capitals come **before** the small letters: `"Zain" < "amal"` is `true`.\n- A space comes before them all: `" Reem"` is not `"Reem"`.\n- The order is by the code of a letter, and not the order that people use. To show a list to people there is another tool, in week 4.\n\nAnd there is a text that is useful to compare: a date written as `2027-01-03`, with the year, then the month, then the day, all with their zeros. Its order letter by letter is its order in time. That is why dates are written like this in files.'),
      `console.log("9" > "10");
console.log(Number("9") > Number("10"));
console.log("Zain" < "amal");
console.log("Zain".toLowerCase() < "amal");
console.log("2027-01-03" > "2026-12-31");
console.log("3/1/2027" > "31/12/2026");
console.log("RYD" === "ryd".toUpperCase());`,
      B('الخطأ يختبئ أسابيع: ما دامت كل الكميات بين 1 و9 فالترتيب صحيح. في اليوم الذي يأتي فيه طلب من عشرة أكياس يصير أصغر طلب عندك.', 'This mistake hides for weeks: while all the amounts are between 1 and 9, the order is right. On the day an order for ten bags comes, it becomes your smallest order.'), { run: 'js' }),
    L(B('`&&` و`||` و`!`: و، أو، ليس', '`&&`, `||` and `!`: and, or, not'),
      B('القاعدة عند هدى: «توصيل مجاني لمن طلب بـ200 وكان في الرياض، أو لأي عميل مميز». ثلاثة أسئلة في واحد:\n\n- `a && b` **و**: `true` إذا كان الاثنان `true`.\n- `a || b` **أو**: `true` إذا كان أحدهما على الأقل.\n- `!a` **ليس**: تعكس الجواب.\n\nالكود: `(total >= 200 && city === "RYD") || isVip`\n\n‏`&&` تُحسب قبل `||`، كما يُحسب الضرب قبل الجمع. فالقوسان هنا لا يغيّران الناتج، لكنهما يقولان قصدك. ضعهما دائماً حين تجتمع العلامتان.\n\n**خطأ يقع فيه الجميع مرة:** «المدينة الرياض أو جدة» تُكتب `city === "RYD" || "JED"`. هذا ليس السؤال الذي تظنه! الطرف الثاني نص غير فارغ، فهو دائماً «نعم». كل مدينة تمرّ. الصحيح أن تكتب السؤال كاملاً مرتين:\n\n`city === "RYD" || city === "JED"`\n\nوهما يتوقفان مبكراً: إذا كان أول `&&` هو `false` فلا أحد ينظر إلى الثاني. تكتب `text && text.length > 3` فلا تسأل عن طول شيء غير موجود.',
        'Huda\'s rule is: “free delivery for an order of 200 in Riyadh, or for any customer who is a VIP”. Three questions in one:\n\n- `a && b` is **and**: `true` when both are `true`.\n- `a || b` is **or**: `true` when at least one of them is.\n- `!a` is **not**: it turns the answer round.\n\nThe code: `(total >= 200 && city === "RYD") || isVip`\n\n`&&` is worked out before `||`, just as multiplying comes before adding. So the brackets do not change the result here, but they say what you mean. Always write them when both signs are there.\n\n**A mistake that everybody makes once:** “the city is Riyadh or Jeddah” is written as `city === "RYD" || "JED"`. This is not the question that you think! The second side is a text that is not empty, so it always counts as “yes”. Every city gets through. What is right is to write the complete question twice:\n\n`city === "RYD" || city === "JED"`\n\nAnd both stop early: when the first side of `&&` is `false`, nobody looks at the second. You write `text && text.length > 3`, and so you do not ask for the length of something that is not there.'),
      `const total = 150;
const city = "DMM";
const isVip = true;
console.log((total >= 200 && city === "RYD") || isVip);
console.log(!isVip);
console.log(city === "RYD" || "JED");
console.log(city === "RYD" || city === "JED");
let phone;
console.log(phone && phone.length === 10);`,
      B('السطر السادس طبع `JED` لا `true`: `||` تعطيك **القيمة** التي توقفت عندها، لا جواباً بنعم أو لا. هذا مفيد في الدرس التالي، ومربك إذا لم تعرفه.', 'The sixth line printed `JED`, and not `true`: `||` gives you **the value** where it stopped, and not a yes or a no. This is useful in the next lesson, and confusing when you do not know it.'), { run: 'js' }),
    L(B('قيمة ناقصة ليست صفراً: `??` و`?.`', 'A missing value is not zero: `??` and `?.`'),
      B('خصم العميل إن وُجد، وإلا فعشرة بالمئة. يكتبه كثيرون هكذا: `discount || 10`.\n\nوعميل هدى كتب خصمه **صفراً** عن قصد. صفر يُحسب «لا»، فأخذ عشرة! كل صفر صحيح يصير عشرة، ولا أحد يشتكي، لأن العميل سعيد.\n\nالعلامة الصحيحة `??`: خذ القيمة التالية **فقط** إذا كانت الأولى `undefined` أو `null`.\n\n| القيمة | `value \\|\\| 10` | `value ?? 10` |\n|---|---|---|\n| `undefined` | 10 | 10 |\n| `null` | 10 | 10 |\n| `0` | **10** | 0 |\n| `""` | **10** | `""` |\n| `25` | 25 | 25 |\n\nقاعدة: للقيم الافتراضية `??`. واستعمل `||` إذا أردت أن يُحسب الفارغ ناقصاً أيضاً، كاسم فارغ يصير «ضيف».\n\nوأختها `?.`: «إن وُجد». ‏`phone.length` على شيء غير موجود توقف البرنامج: `TypeError: Cannot read properties of undefined`. هذه أشهر رسالة في جافاسكريبت. أما `phone?.length` فتعطي `undefined` وتمضي. وتجتمعان: `phone?.length ?? 0`.',
        'The discount of the customer if there is one, and ten percent if not. Many write it like this: `discount || 10`.\n\nAnd for one customer Huda wrote a discount of **zero**, on purpose. Zero counts as “no”, so it became ten! Each zero that was right becomes ten, and nobody complains, because the customer is happy.\n\nThe right sign is `??`: take the next value **only** when the first is `undefined` or `null`.\n\n| The value | `value \\|\\| 10` | `value ?? 10` |\n|---|---|---|\n| `undefined` | 10 | 10 |\n| `null` | 10 | 10 |\n| `0` | **10** | 0 |\n| `""` | **10** | `""` |\n| `25` | 25 | 25 |\n\nA rule: for default values use `??`. Use `||` when an empty text should count as missing, too, as with an empty name that becomes “guest”.\n\nIts sister is `?.`: “if it is there”. `phone.length` on something that is not there stops the program: `TypeError: Cannot read properties of undefined`. This is the best-known message in JavaScript. But `phone?.length` gives `undefined` and goes on. And the two work together: `phone?.length ?? 0`.'),
      `const discount = 0;
console.log(discount || 10);
console.log(discount ?? 10);
let typed;
console.log(typed ?? 10);
console.log("" || "guest");
let phone;
console.log(phone?.length);
console.log(phone?.length ?? 0);
console.log(phone.length);`,
      B('لا تضع `?.` في كل مكان «للأمان». إذا كان الجوال **يجب** أن يوجد فدع البرنامج يتوقف ويقول لك. ‏`?.` تخفي المشكلة، ثم تظهر بعد عشرة أسطر في مكان لا علاقة له بها.', 'Do not put `?.` everywhere “to be safe”. When a phone number **must** be there, let the program stop and tell you. `?.` hides the trouble, and it shows ten lines later in a place that has nothing to do with it.'), { run: 'js', err: 1 }),
    L(B('اختر واحدة من اثنتين: `? :`', 'Choose one of two: `? :`'),
      B('«كيس واحد: `1 bag`. غير ذلك: `bags`.» في الأسبوع الأول تركنا `1 bags` في عرض السعر. الآن تصلحها.\n\n`سؤال ? القيمة إذا نعم : القيمة إذا لا`\n\n`const word = bags === 1 ? "bag" : "bags";`\n\nاقرأها: «هل الأكياس واحد؟ إذن `bag`، وإلا `bags`.»\n\nالناتج **قيمة**، فتضعها حيث تضع أي قيمة: في اسم، أو داخل `${...}`، أو في `console.log`.\n\nمتى تستعملها؟ حين تختار **قيمة** من اثنتين. ومتى لا؟ حين تريد أن **تفعل** شيئاً، أو عندك ثلاث حالات. لذلك `if`، وهي أول درس في الأسبوع 3.\n\nوللعربية مشكلة أكبر: كيس، كيسان، 3 أكياس، 11 كيساً، 100 كيس. خمسة أشكال، و`? :` لا تكفي. غداً أداة جاهزة تعرفها كلها.',
        '“One bag: `1 bag`. Otherwise: `bags`.” In week 1 we left `1 bags` in the quote. Now you can repair it.\n\n`question ? the value if yes : the value if no`\n\n`const word = bags === 1 ? "bag" : "bags";`\n\nRead it: “is it one bag? Then `bag`, otherwise `bags`.”\n\nThe result is **a value**, so you put it where any value goes: into a name, inside `${...}`, or into `console.log`.\n\nWhen do you use it? When you choose one **value** of two. And when not? When you want to **do** something, or when there are three cases. For that there is `if`, the first lesson of week 3.\n\nArabic has a greater problem here: it has different forms for one, for two, for 3 to 10, for 11 to 99 and for a hundred. `? :` is not enough for that. Tomorrow there is a ready tool that knows them all.'),
      `const bags = 1;
const word = bags === 1 ? "bag" : "bags";
console.log(\`\${bags} \${word}\`);
const total = 180;
const delivery = total >= 200 ? 0 : 25;
console.log(\`Delivery: \${delivery === 0 ? "free" : delivery + " SAR"}\`);
const missing = 200 - total;
console.log(missing > 0 ? \`Add \${missing} SAR for free delivery\` : "Free delivery!");`,
      B('‏`? :` داخل `? :` داخل `? :` تعمل، ولا يقرؤها أحد بعد أسبوع، ولا أنت. واحدة في السطر، وإلا فاستعمل `if`.', 'A `? :` inside a `? :` inside a `? :` works, and after a week nobody can read it, and neither can you. Use one in a line, or else `if`.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول جرّب `total` بـ199 ثم 200 ثم 201.', 'In the first example try `total` with 199, then 200, and then 201.', 'عند 200 وحدها يختلف السطران الأولان: `false` ثم `true`.', 'Only at 200 do the first two lines differ: `false`, and then `true`.'),
    P('في الـ Console اكتب `"100" < "20"` ثم `100 < 20` ثم `"100" < 20`.', 'In the Console type `"100" < "20"`, then `100 < 20`, and then `"100" < 20`.', '`true` ثم `false` ثم `false`. رقم واحد يكفي ليتحول الآخر.', '`true`, `false` and `false`. One number is enough for the other side to be converted.'),
    P('اكتب قاعدة هدى كاملة، وجرّبها بأربعة عملاء: (250، RYD، لا)، (250، JED، لا)، (50، JED، مميز)، (50، RYD، لا).', 'Write the full rule of Huda and try it with four customers: (250, RYD, no), (250, JED, no), (50, JED, VIP), (50, RYD, no).', '`true` ثم `false` ثم `true` ثم `false`.', '`true`, `false`, `true` and `false`.'),
    P('في مثال `??` غيّر `discount` إلى `null`، ثم إلى `25`.', 'In the example on `??` change `discount` to `null`, and then to `25`.', 'مع `null` السطران `10`، ومع 25 السطران `25`. لا يختلفان إلا في الصفر والنص الفارغ.', 'With `null` both lines are `10`, and with 25 both are `25`. They only differ for zero and empty text.'),
    P('في المثال نفسه اقرأ رسالة الخطأ في آخره. ما النوع؟ وأي سطر؟ ثم أصلحه.', 'In the same example read the error message at its end. Which kind is it, and which line? Then repair it.', '`TypeError` في السطر 10. اكتب `phone?.length` أو أعطِ `phone` قيمة.', 'A `TypeError` in line 10. Write `phone?.length`, or give `phone` a value.'),
    P('أصلح عرض السعر من الأسبوع الأول: `1 bag` و`4 bags`.', 'Repair the quote from week 1: `1 bag` and `4 bags`.', 'مع كيس واحد يُطبع `1 bag of 250 g at 92 SAR a kilo`. والفاحص القديم سيشتكي الآن: غيّر السطر المنتظر فيه أيضاً.', 'With one bag it prints `1 bag of 250 g at 92 SAR a kilo`. The old checker now complains: change the expected line there, too.')
  ],
  drills: [
    D(B('أنشئ `free`: `true` إذا كان `total` من 200 فأكثر **و** كان `km` أقل من 15.', 'Make `free`: `true` when `total` is 200 or more **and** `km` is below 15.'),
      `const total = 200;
const km = 14.5;
const free = total > 200 || km > 15;`,
      { test: `expect(free, true, 'free for 200 and 14.5')
assert(typeof free === 'boolean', 'free should be true or false')` },
      [B('«من 200 فأكثر» فيها المساواة. و«و» لها علامة أخرى.', '“200 or more” includes equal. And “and” has another sign.'), B('‏`total >= 200 && km < 15`', '`total >= 200 && km < 15`')],
      `const total = 200;
const km = 14.5;
const free = total >= 200 && km < 15;`),
    D(B('أنشئ `inArea`: `true` فقط إذا كانت `city` هي `RYD` أو `KHJ`. هنا المدينة `JED`.', 'Make `inArea`: `true` only when `city` is `RYD` or `KHJ`. Here the city is `JED`.'),
      `const city = 'JED';
const inArea = city === 'RYD' || 'KHJ';`,
      { test: `expect(inArea, false, 'inArea for JED')` },
      [B('الطرف الثاني ليس سؤالاً.', 'The second side is not a question.'), B('‏`city === \'RYD\' || city === \'KHJ\'`', '`city === \'RYD\' || city === \'KHJ\'`')],
      `const city = 'JED';
const inArea = city === 'RYD' || city === 'KHJ';`),
    D(B('الكميتان من خانتين، فهما نص. أنشئ `isMore`: هل طلب اليوم أكبر من طلب أمس؟', 'The two amounts come from two boxes, so they are text. Make `isMore`: is the order of today larger than that of yesterday?'),
      `const today = '12';
const yesterday = '8';
const isMore = today > yesterday;`,
      { test: `expect(isMore, true, 'isMore for 12 and 8')` },
      [B('‏`1` قبل `8` في القاموس.', '`1` comes before `8` in a dictionary.'), B('‏`Number(today) > Number(yesterday)`', '`Number(today) > Number(yesterday)`')],
      `const today = '12';
const yesterday = '8';
const isMore = Number(today) > Number(yesterday);`),
    D(B('أنشئ `rate`: خصم العميل إن وُجد، وإلا 10. وصفر قيمة صحيحة. ثم `letters`: طول `note` أو صفر إذا لم توجد.', 'Make `rate`: the discount of the customer if there is one, and 10 if not. Zero is a valid value. Then `letters`: the length of `note`, or zero when there is none.'),
      `const discount = 0;
let note;
const rate = discount || 10;
const letters = 5;`,
      { test: `expect(rate, 0, 'rate')
expect(letters, 0, 'letters')` },
      [B('علامة تفرّق بين الصفر والناقص.', 'There is a sign that tells zero from missing.'), B('‏`discount ?? 10`، و`note?.length ?? 0`.', '`discount ?? 10`, and `note?.length ?? 0`.')],
      `const discount = 0;
let note;
const rate = discount ?? 10;
const letters = note?.length ?? 0;`),
    D(B('اطبع `1 cup: 20 SAR` لكوب واحد، بحيث يطبع الكود نفسه `cups` مع غيره. استعمل `? :`.', 'For one cup print `1 cup: 20 SAR`, with code that prints `cups` for any other number. Use `? :`.'),
      `const cups = 1;
const word = "cups";
console.log(\`\${cups} \${word}: \${cups * 20} SAR\`);`,
      { out: `1 cup: 20 SAR` },
      [B('السؤال: هل العدد واحد؟', 'The question is: is the number one?'), B('‏`cups === 1 ? "cup" : "cups"`', '`cups === 1 ? "cup" : "cups"`')],
      `const cups = 1;
const word = cups === 1 ? "cup" : "cups";
console.log(\`\${cups} \${word}: \${cups * 20} SAR\`);`)
  ],
  code: [
    C(B('قواعد التوصيل، كل سؤال باسم', 'The delivery rules, each question with a name'), `const total = 180;
const city = "RYD";
let isVip;                     // nobody filled this in
const isBig = total >= 200;
const isNear = city === "RYD" || city === "KHJ";
const isFree = (isBig && isNear) || (isVip ?? false);
const fee = isFree ? 0 : 25;
console.log({ isBig, isNear, isFree, fee });
console.log(isFree ? "Delivery is free." : \`Delivery: \${fee} SAR\`);`, { run: 'js' })
  ],
  words: [
    W('strict equality', 'المقارنة بـ`===` بلا تحويل الأنواع', 'comparing with `===`, without converting the types', 'Use strict equality everywhere.'),
    W('logical operator', 'علامة تجمع أسئلة: `&&` و`||` و`!`', 'a sign that joins questions: `&&`, `||` and `!`', 'Two logical operators in one line need brackets.'),
    W('short-circuit', 'التوقف عند أول طرف يكفي للجواب', 'stopping at the first side that settles the answer', '`&&` short-circuits when the first side is false.'),
    W('nullish coalescing', 'العلامة `??`: خذ الثاني إذا كان الأول ناقصاً فقط', 'the sign `??`: take the second only when the first is missing', 'Use nullish coalescing for a default discount.'),
    W('optional chaining', 'العلامة `?.`: اقرأ إن وُجد الشيء', 'the sign `?.`: read it if the thing is there', 'Optional chaining gives `undefined`, and no error.'),
    W('ternary operator', 'اختيار قيمة من اثنتين بـ`? :`', 'choosing one value of two with `? :`', 'A ternary operator picks `bag` or `bags`.')
  ],
  read: [
    R('MDN: Nullish coalescing operator (??)', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing', 'المرجع الرسمي، وفيه المقارنة مع `||` بأمثلة.', 'The official reference, with the comparison to `||` and examples.'),
    R('MDN: Equality comparisons and sameness', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness', 'جدول يبيّن لماذا تعطي `==` أجوبة غريبة. انظر إلى الجدول فقط.', 'A table that shows why `==` gives strange answers. Only look at the table.')
  ],
  challenge: B('اكتب قاعدة العيد: هدية لمن طلب بـ300 أو أكثر، أو لمن طلب أول مرة وكان طلبه 150 أو أكثر، ولا هدية لمن له طلب غير مدفوع. ابدأ بأربعة أسماء: `total` و`isFirst` و`hasUnpaid` و`gift`. ثم اكتب جدولاً من ست حالات على ورقة مع الجواب الذي تنتظره، ومنها 300 و299 و150، وجرّبها واحدة واحدة. أي حالة خالفت ورقتك؟',
        'Write the rule for Eid: a gift for an order of 300 or more, or for a first order of 150 or more, and no gift for whoever has an unpaid order. Begin with four names: `total`, `isFirst`, `hasUnpaid` and `gift`. Then write a table of six cases on paper with the answer that you expect, 300, 299 and 150 among them, and try them one by one. Which case did not match your paper?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("9" > "10");\n```', 'What does this code print?\n\n```js\nconsole.log("9" > "10");\n```'), ['true'], B('نصان، فالمقارنة بالحرف الأول: `9` بعد `1`. حوّلهما بـ`Number`.', 'Two texts, so the first letters are compared: `9` comes after `1`. Convert them with `Number`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst stock = 0;\nconsole.log(stock ?? 5, stock || 5);\n```', 'What does this code print?\n\n```js\nconst stock = 0;\nconsole.log(stock ?? 5, stock || 5);\n```'), ['0 5'], B('‏`??` لا تبدّل إلا الناقص، و`||` تبدّل الصفر أيضاً.', '`??` only replaces what is missing, and `||` replaces zero as well.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst n = 3;\nconsole.log(n > 1 && n < 3);\n```', 'What does this code print?\n\n```js\nconst n = 3;\nconsole.log(n > 1 && n < 3);\n```'), ['false'], B('الأول `true`، والثاني `3 < 3` وهو `false`. و`&&` تحتاج إلى الاثنين.', 'The first is `true`, and the second, `3 < 3`, is `false`. `&&` needs both.'), {}),
    Q(B('ما الفرق بين `=` و`===`؟', 'What is the difference between `=` and `===`?'), [
      B('الأولى تضع قيمة، والثانية تسأل', 'the first puts a value, the second asks'),
      B('الثانية أسرع، والعمل نفسه', 'the second is faster, the work the same'),
      B('الأولى للأرقام، والثانية للنصوص', 'the first is for numbers, the second for text'),
      B('الثانية تضع القيمة ثلاث مرات', 'the second puts the value three times')
    ], B('واحدة للوضع وثلاث للسؤال. ولا تستعمل الاثنتين `==`.', 'One puts a value, and three ask. Do not use two, `==`.')),
    Q(B('‏`city === "RYD" || "JED"` تسمح لكل المدن. لماذا؟', '`city === "RYD" || "JED"` lets every city through. Why?'), [
      B('النص `"JED"` وحده يُحسب «نعم»', 'the text `"JED"` by itself counts as “yes”'),
      B('‏`||` تعني «و» حين يكون الطرفان نصاً', '`||` means “and” when both sides are text'),
      B('‏`===` لا تعمل مع أسماء المدن القصيرة', '`===` does not work with such short names'),
      B('الحروف الكبيرة تساوي أي حروف أخرى', 'capitals are equal to any other letters')
    ], B('كل طرف سؤال مستقل. اكتب `city === "JED"` كاملة.', 'Each side is a question of its own. Write `city === "JED"` in full.')),
    Q(B('‏`TypeError: Cannot read properties of undefined (reading \'length\')`. ما الذي حدث؟', '`TypeError: Cannot read properties of undefined (reading \'length\')`. What happened?'), [
      B('قرأت `.length` من شيء غير موجود', 'you read `.length` from something that is not there'),
      B('الطول أكبر من الحد المسموح للنص', 'the length is above the limit that a text may have'),
      B('كلمة `length` مكتوبة بحرف ناقص', 'the word `length` was typed with a letter missing'),
      B('النص فارغ، فليس له طول يُقرأ', 'the text is empty, and so it has no length at all')
    ], B('ابحث عن الاسم الذي **قبل** `.length`: هو `undefined`. النص الفارغ طوله صفر بلا خطأ.', 'Look for the name **before** `.length`: that is what is `undefined`. An empty text has the length zero, with no error.')),
    Q(B('عندك ثلاث حالات: مدفوع، ومعلّق، وملغى، ولكل منها عمل. ماذا تستعمل؟', 'There are three cases, paid, waiting and cancelled, with something to do for each. What do you use?'), [
      '`if`',
      '`? :`',
      '`&&`',
      '`??`'
    ], B('‏`? :` لاختيار قيمة من اثنتين. للعمل وللحالات الكثيرة `if`، في الأسبوع 3.', '`? :` is for choosing one value of two. For doing things, and for many cases, there is `if`, in week 3.')),
    Q(B('بأي أرقام تختبر القاعدة `total >= 200`؟', 'With which numbers do you test the rule `total >= 200`?'), [
      '199, 200, 201',
      '100, 500, 900',
      '200, 300, 400',
      '1, 2, 3'
    ], B('الأخطاء تسكن عند الحد: `>` مكان `>=` لا تظهر إلا عند 200 بالضبط.', 'Mistakes live at the limit: `>` in the place of `>=` only shows at exactly 200.')),
    O(B('رتّب من يُحسب أولاً في `!a || b && c > 2`:', 'Put in order what is worked out first in `!a || b && c > 2`.'), [
      '`!a`',
      '`c > 2`',
      '`b && ...`',
      '`... || ...`'
    ], B('ليس، ثم المقارنة، ثم «و»، ثم «أو». ولا تعتمد على ذاكرتك: ضع القوسين.', 'Not, then comparing, then “and”, and then “or”. Do not rely on your memory: write the brackets.'))
  ]
};
