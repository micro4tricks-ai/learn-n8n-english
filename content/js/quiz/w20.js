// JavaScript week 20 — quiz overrides: stronger wrong options and extra weekly-test questions.
const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: [B('3 أرقام بالظبط', 'exactly 3 digits'), B('3 أرقام أو أقل', '3 digits or fewer'), B('الرقم 3 مكرر', 'the digit 3 repeated')],
    d1q1: [B('كل التطابقات', 'every match'), B('مش بيبدّل حاجة', 'no match is changed'), B('آخر تطابق بس', 'only the last match')],
    d1q2: ['m', 'y', 's'],
    d2q0: ['(?:…)', '(?=…)', '(?<=…)'],
    d2q1: ['greedy', B('غلط', 'invalid'), 'optional'],
    d2q2: [B('الرقم وEGP', 'the number and EGP'), B('EGP بس', 'just EGP'), B('الرقم والمسافة', 'number plus space')],
    d3q0: ['250', '0', '25'],
    d3q1: ['sort()', 'reverse()', 'Intl.Segmenter("ar")'],
    d3q2: [B('العرض للعميل على الشاشة', 'showing it to the customer'), B('الطباعة', 'printing'), B('استبدال الأصل في الداتابيز', 'replacing the original')],
    d4q0: [B('شهر 15', 'month 15'), B('حسب توقيت السيرفر', 'depends on the server zone'), B('10 مارس 2027', '10 March 2027')],
    d4q1: [B('آمن', 'safe'), B('أسرع من a+', 'faster than a+'), B('خطأ SyntaxError', 'a SyntaxError')],
    d4q2: [B('خلي كله lazy', 'make it all lazy'), B('ثبّته بـ ^ و$', 'anchor it with ^ $'), B('ضيف flag s وبس', 'just add the s flag')],
    d5q0: ['2', '0', '3'],
    d5q1: [B('undefined توصل للعميل زي ما هي', 'undefined reaches the customer as it is'), B('الخانة تتشال من الرسالة بصمت', 'the field is silently removed from the message'), B('تتكتب قيمة عميل تاني مؤقتًا', 'another customer’s value is used for now')],
    d5q2: [B('اقبلها على طول', 'accept it directly'), B('امسحها خالص', 'delete it for good'), B('اختار أول عميل في القايمة', 'take the first customer')],
    t0: [B('أي حرف من الحروف', 'any single character'), B('رقم', 'a digit'), B('أول وآخر كل كلمة', 'the edges of each word')],
    t1: [B('أول تطابق بس', 'the first match only'), B('خطأ لأن مينفعش flagين', 'an error, as two flags cannot be used'), B('كل التطابقات بنفس حالة الحروف', 'all matches, but only in the same case')],
    t2: [B('flag i', 'the i flag'), B('مفيش أي flag', 'no flag at all'), 'flag m'],
    t3: [B('lookahead من غير استهلاك', 'a lookahead check'), B('مجموعة ليها اسم', 'a named group'), B('مجموعة اختيارية ممكن تغيب', 'an optional group')],
    t4: ['$40', '$', '4'],
    t5: [B('شيل المسافات الزيادة بس', 'removing just the extra spaces'), B('normalize("NFC") لوحدها من غير حاجة تانية', 'calling normalize("NFC") and nothing else'), B('توحيد ة مع ه بس من غير حاجة تانية', 'merging only taa marbuta and haa')],
    t6: ['"31"', 'NaN', '"4"'],
    t7: ['split("")', 'slice', 'Intl.Collator'],
    t8: [B('تحوّله 3 مارس', 'turn it into 3 March'), B('تحوّله 28 فبراير', 'turn it into 28 February'), B('تقبله زي ما هو', 'accept it as is')],
    t9: [B('تخلي كل quantifier كسول بـ ?', 'make every quantifier lazy with ?'), B('تضيف g دايمًا', 'always add the g flag'), B('تلف النمط في try/catch وتكمل', 'wrap the pattern in try/catch')],
    t10: [B('أكيد شخصين مختلفين', 'surely two people'), B('فحص includes()', 'an includes() check'), B('مقارنة بـ ===', 'an === comparison')],
    t11: ['regex', 'template literal', 'capture group']
  },
  test: [
    { q: B('الكود ده بيطبع إيه: `console.log("a-b-c".replace("-", "+"), "a-b-c".replace(/-/g, "+"));`', 'What does this print: `console.log("a-b-c".replace("-", "+"), "a-b-c".replace(/-/g, "+"));`'), o: ['a+b+c a+b+c', 'a+b-c a+b+c', 'a+b-c a+b-c', 'a-b+c a+b+c'], a: 1, why: B('replace بنص عادي بتبدّل أول تطابق بس، ومع g بتبدّل الكل.', 'replace with a plain string changes only the first match; with g it changes all.') },
    { q: B('الكود ده بيطبع إيه: `console.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));`', 'What does this print: `console.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));`'), o: ['true true', 'false false', 'false true', 'true false'], a: 2, why: B('^ و$ بيطلبوا إن النص كله 3 أرقام؛ من غيرهم يكفي يلاقي 3 جوه النص.', '^ and $ require the whole text to be 3 digits; without them finding 3 inside is enough.') },
    { q: B('الكود ده بيطبع إيه: `const s = "<b>A</b><b>B</b>"; console.log(s.match(/<b>(.*)<\\/b>/)[1]);`', 'What does this print: `const s = "<b>A</b><b>B</b>"; console.log(s.match(/<b>(.*)<\\/b>/)[1]);`'), o: ['A', 'B', '<b>A</b><b>B</b>', 'A</b><b>B'], a: 3, why: B('.* جشعة فبتاخد لحد آخر </b>؛ .*? كانت هتاخد A بس.', '.* is greedy so it runs to the last </b>; .*? would take just A.') },
    { q: B('الكود ده بيطبع إيه: `const m = "Order #1042 total 90".match(/#(?<id>\\d+)/); console.log(m.groups.id, m[0]);`', 'What does this print: `const m = "Order #1042 total 90".match(/#(?<id>\\d+)/); console.log(m.groups.id, m[0]);`'), o: ['1042 #1042', '1042 1042', '#1042 1042', '1042 Order #1042 total 90'], a: 0, why: B('groups.id فيه اللي جوه المجموعة بس، وm[0] فيه التطابق كله ومعاه #.', 'groups.id holds only the group, while m[0] is the whole match including #.') },
    { q: B('الكود ده بيطبع إيه: `console.log(Number("\\u0662\\u0665\\u0660"));`', 'What does this print: `console.log(Number("\\u0662\\u0665\\u0660"));`'), o: ['250', 'NaN', '0', 'SyntaxError'], a: 1, why: B('دي أرقام عربية مشرقية (٢٥٠)، وNumber مبيفهمهاش؛ حوّلها لاتيني الأول.', 'These are Eastern Arabic digits for 250, which Number does not read; convert them to Latin first.') },
    { q: B('كمّل السطر عشان يشيل كل علامات التشكيل: `s.replace(/[\\u064B-\\u065F]/___, "");`', 'Complete the line so it removes every diacritic: `s.replace(/[\\u064B-\\u065F]/___, "");`'), o: ['i', 'm', 'g', 'y'], a: 2, why: B('من غير g هتتشال أول علامة بس.', 'Without g only the first mark is removed.') },
    { q: B('كمّل السطر عشان تفصل بفاصلة أو ; أو | : `raw.split(/\\s*___\\s*/);`', 'Complete the line to split on a comma, ; or |: `raw.split(/\\s*___\\s*/);`'), o: ['(,;|)', '{,;|}', ',;|', '[;,|]'], a: 3, why: B('الأقواس المربعة فئة حروف: أي واحد من التلاتة. (,;|) معناها النص ",;" أو فاضي.', 'Square brackets are a character class: any one of the three. (,;|) means the text ",;" or nothing.') },
    { q: B('بحث العملاء عن «احمد» مش بيلاقي «أَحْمَد». تعمل إيه؟', 'A search for a name typed without hamza or diacritics does not find the stored form that has them. What do you do?'), o: [B('تطبّع نص البحث والاسم المخزن بنفس الدالة', 'normalise the query and stored name with one function'), B('تطبّع نص البحث بس وتسيب المخزن', 'normalise only the query and leave the stored names'), B('تضيف flag i للبحث', 'add the i flag to the search'), B('ترتب الأسماء بـ Intl.Collator قبل البحث', 'sort the names with Intl.Collator first')], a: 0, why: B('لازم الطرفين يعدوا على نفس التطبيع؛ i بتفرق في حروف الإنجليزي الكبيرة بس مش الهمزة.', 'Both sides need the same normalisation; the i flag handles letter case, not hamzas or diacritics.') },
    { q: B('السيرفر بيعلق ثواني لما حد يبعت نص طويل لفحص `^(\\w+\\s?)+$`. أنسب علاج؟', 'The server stalls for seconds when someone sends long text to `^(\\w+\\s?)+$`. What is the best cure?'), o: [B('تضيف flag g للنمط', 'add the g flag to the pattern'), B('تحدد طول المدخل وتشيل التكرار المتداخل', 'cap the input length and remove the nested repetition'), B('تخلي الفحص async عشان مايعطلش', 'make the check async so it cannot block'), B('تحط النمط جوه try/catch', 'put the pattern inside try/catch')], a: 1, why: B('التكرار المتداخل بيعمل backtracking أسّي؛ و async مش بيخلي الـ regex يشتغل على thread تاني.', 'Nested repetition causes exponential backtracking, and async does not move a regex to another thread.') },
    { q: B('فاتورة مكتوب فيها `1.250,50`، والكود شال الفواصل «,» وعمل Number فطلع 1.2505. الصح؟', 'An invoice says `1.250,50`; the code removed the commas, called Number and got 1.2505. What is right?'), o: [B('تشيل النقط والفواصل كلها', 'remove all dots and commas'), B('تستخدم parseInt بدل Number', 'use parseInt instead of Number'), B('تحدد إن آخر فاصل هو العشري وتشيل الباقي', 'treat the last separator as decimal and drop the rest'), B('تضرب الناتج في 1000 دايمًا', 'always multiply the result by 1000')], a: 2, why: B('الصيغة الأوروبية بتستخدم النقطة للآلاف والفاصلة للعشري: الناتج 1250.5.', 'The European format uses a dot for thousands and a comma for decimals: the value is 1250.5.') },
    { q: B('رسالة خرجت للعميل فيها «أهلًا undefined». القالب محتاج إيه؟', 'A message reached a customer as “Hi undefined”. What does the template function need?'), o: [B('تستبدل undefined بنص فاضي وتبعت', 'swap undefined for an empty string and send'), B('تحط القيمة جوه String() قبل الإرسال', 'wrap the value in String() before sending'), B('تضيف flag u لنمط الـ placeholder', 'add the u flag to the placeholder pattern'), B('تكشف القيمة الناقصة وتعلّمها وماتبعتش', 'detect missing values, mark them and do not send')], a: 3, why: B('القيمة الناقصة لازم تظهر كتنبيه للفريق مش توصل للعميل.', 'A missing value should raise a warning for the team, not reach the customer.') },
    { q: B('عايز تتأكد إن خانة الرقم كلها رقم طلب زي `ORD-2026-101`. أنهي نمط؟', 'You want the whole field to be an order number like `ORD-2026-101`. Which pattern?'), o: ['/^ORD-\\d{4}-\\d{3,}$/', '/ORD-\\d{4}-\\d{3,}/', '/^ORD-\\d-\\d$/', '/[ORD]-\\d{4}-\\d{3}/g'], a: 0, why: B('التحقق محتاج ^ و$؛ من غيرهم يقبل نص حوالين الرقم.', 'Validation needs ^ and $; without them extra text around the number is accepted.') }
  ]
};
