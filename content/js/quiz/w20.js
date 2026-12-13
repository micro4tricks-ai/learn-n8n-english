// JavaScript week 20 — quiz overrides: stronger wrong options and extra weekly-test questions.
const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: [B('3 أرقام بالضبط', 'exactly 3 digits'), B('3 أرقام أو أقل', '3 digits or fewer'), B('الرقم 3 مكرر', 'the digit 3 repeated')],
    d1q1: [B('كل التطابقات', 'every match'), B('لا يستبدل شيئاً', 'no match is changed'), B('آخر تطابق فقط', 'only the last match')],
    d1q2: ['m', 'y', 's'],
    d2q0: ['(?:…)', '(?=…)', '(?<=…)'],
    d2q1: ['greedy', B('غير صالح', 'invalid'), 'optional'],
    d2q2: [B('الرقم وEGP', 'the number and EGP'), B('EGP فقط', 'just EGP'), B('الرقم والمسافة', 'number plus space')],
    d3q0: ['250', '0', '25'],
    d3q1: ['sort()', 'reverse()', 'Intl.Segmenter("ar")'],
    d3q2: [B('العرض للعميل على الشاشة', 'showing it to the customer'), B('الطباعة', 'printing'), B('استبدال الأصل في قاعدة البيانات', 'replacing the original')],
    d4q0: [B('شهر 15', 'month 15'), B('حسب توقيت السيرفر', 'depends on the server zone'), B('10 مارس 2027', '10 March 2027')],
    d4q1: [B('آمن', 'safe'), B('أسرع من a+', 'faster than a+'), B('خطأ SyntaxError', 'a SyntaxError')],
    d4q2: [B('اجعله كله lazy', 'make it all lazy'), B('ثبّته بـ ^ و$', 'anchor it with ^ $'), B('أضف flag s فقط', 'just add the s flag')],
    d5q0: ['2', '0', '3'],
    d5q1: [B('تصل undefined إلى العميل كما هي', 'undefined reaches the customer as it is'), B('تُحذف الخانة من الرسالة بصمت', 'the field is silently removed from the message'), B('تُكتب قيمة عميل آخر مؤقتاً', 'another customer’s value is used for now')],
    d5q2: [B('اقبلها مباشرة', 'accept it directly'), B('احذفها تماماً', 'delete it for good'), B('اختر أول عميل في القائمة', 'take the first customer')],
    t0: [B('أي حرف من الحروف', 'any single character'), B('رقم', 'a digit'), B('أول كل كلمة وآخرها', 'the edges of each word')],
    t1: [B('أول تطابق فقط', 'the first match only'), B('خطأ لأنه لا يمكن استخدام flag مرتين', 'an error, as two flags cannot be used'), B('كل التطابقات بحالة الحروف نفسها', 'all matches, but only in the same case')],
    t2: [B('flag i', 'the i flag'), B('لا يوجد أي flag', 'no flag at all'), 'flag m'],
    t3: [B('lookahead دون استهلاك', 'a lookahead check'), B('مجموعة لها اسم', 'a named group'), B('مجموعة اختيارية قد تغيب', 'an optional group')],
    t4: ['$40', '$', '4'],
    t5: [B('أزل المسافات الزائدة فقط', 'removing just the extra spaces'), B('normalize("NFC") وحدها دون شيء آخر', 'calling normalize("NFC") and nothing else'), B('توحيد ة مع ه فقط دون شيء آخر', 'merging only taa marbuta and haa')],
    t6: ['"31"', 'NaN', '"4"'],
    t7: ['split("")', 'slice', 'Intl.Collator'],
    t8: [B('تحوّله إلى 3 مارس', 'turn it into 3 March'), B('تحوّله إلى 28 فبراير', 'turn it into 28 February'), B('تقبله كما هو', 'accept it as is')],
    t9: [B('تجعل كل quantifier كسولاً بـ ?', 'make every quantifier lazy with ?'), B('تضيف g دائماً', 'always add the g flag'), B('تحيط النمط بـ try/catch وتكمل', 'wrap the pattern in try/catch')],
    t10: [B('شخصان مختلفان بالتأكيد', 'surely two people'), B('فحص includes()', 'an includes() check'), B('مقارنة بـ ===', 'an === comparison')],
    t11: ['regex', 'template literal', 'capture group']
  },
  test: [
    { q: B('ماذا يطبع هذا الكود: `console.log("a-b-c".replace("-", "+"), "a-b-c".replace(/-/g, "+"));`', 'What does this print: `console.log("a-b-c".replace("-", "+"), "a-b-c".replace(/-/g, "+"));`'), o: ['a+b+c a+b+c', 'a+b-c a+b+c', 'a+b-c a+b-c', 'a-b+c a+b+c'], a: 1, why: B('replace بنص عادي تستبدل أول تطابق فقط، ومع g تستبدل الكل.', 'replace with a plain string changes only the first match; with g it changes all.') },
    { q: B('ماذا يطبع هذا الكود: `console.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));`', 'What does this print: `console.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));`'), o: ['true true', 'false false', 'false true', 'true false'], a: 2, why: B('^ و$ يشترطان أن يكون النص كله 3 أرقام؛ ودونهما يكفي أن يجد 3 داخل النص.', '^ and $ require the whole text to be 3 digits; without them finding 3 inside is enough.') },
    { q: B('ماذا يطبع هذا الكود: `const s = "<b>A</b><b>B</b>"; console.log(s.match(/<b>(.*)<\\/b>/)[1]);`', 'What does this print: `const s = "<b>A</b><b>B</b>"; console.log(s.match(/<b>(.*)<\\/b>/)[1]);`'), o: ['A', 'B', '<b>A</b><b>B</b>', 'A</b><b>B'], a: 3, why: B('.* جشعة فتأخذ حتى آخر </b>؛ .*? كانت ستأخذ A فقط.', '.* is greedy so it runs to the last </b>; .*? would take just A.') },
    { q: B('ماذا يطبع هذا الكود: `const m = "Order #1042 total 90".match(/#(?<id>\\d+)/); console.log(m.groups.id, m[0]);`', 'What does this print: `const m = "Order #1042 total 90".match(/#(?<id>\\d+)/); console.log(m.groups.id, m[0]);`'), o: ['1042 #1042', '1042 1042', '#1042 1042', '1042 Order #1042 total 90'], a: 0, why: B('groups.id فيه ما داخل المجموعة فقط، وm[0] فيه التطابق كله ومعه #.', 'groups.id holds only the group, while m[0] is the whole match including #.') },
    { q: B('ماذا يطبع هذا الكود: `console.log(Number("\\u0662\\u0665\\u0660"));`', 'What does this print: `console.log(Number("\\u0662\\u0665\\u0660"));`'), o: ['250', 'NaN', '0', 'SyntaxError'], a: 1, why: B('هذه أرقام عربية مشرقية (٢٥٠)، وNumber لا تفهمها؛ حوّلها إلى اللاتينية أولاً.', 'These are Eastern Arabic digits for 250, which Number does not read; convert them to Latin first.') },
    { q: B('أكمل السطر حتى يزيل كل علامات التشكيل: `s.replace(/[\\u064B-\\u065F]/___, "");`', 'Complete the line so it removes every diacritic: `s.replace(/[\\u064B-\\u065F]/___, "");`'), o: ['i', 'm', 'g', 'y'], a: 2, why: B('دون g ستُزال أول علامة فقط.', 'Without g only the first mark is removed.') },
    { q: B('أكمل السطر حتى تفصل بفاصلة أو ; أو | : `raw.split(/\\s*___\\s*/);`', 'Complete the line to split on a comma, ; or |: `raw.split(/\\s*___\\s*/);`'), o: ['(,;|)', '{,;|}', ',;|', '[;,|]'], a: 3, why: B('الأقواس المربعة فئة حروف: أي واحد من الثلاثة. (,;|) تعني النص ",;" أو فارغاً.', 'Square brackets are a character class: any one of the three. (,;|) means the text ",;" or nothing.') },
    { q: B('بحث العملاء عن «احمد» لا يجد «أَحْمَد». ماذا تفعل؟', 'A search for a name typed without hamza or diacritics does not find the stored form that has them. What do you do?'), o: [B('تطبّع نص البحث والاسم المخزن بالدالة نفسها', 'normalise the query and stored name with one function'), B('تطبّع نص البحث فقط وتترك المخزن', 'normalise only the query and leave the stored names'), B('تضيف flag i للبحث', 'add the i flag to the search'), B('ترتب الأسماء بـ Intl.Collator قبل البحث', 'sort the names with Intl.Collator first')], a: 0, why: B('يجب أن يمر الطرفان بالتطبيع نفسه؛ i تتجاهل الفرق بين الحروف الإنجليزية الكبيرة والصغيرة فقط لا الهمزة.', 'Both sides need the same normalisation; the i flag handles letter case, not hamzas or diacritics.') },
    { q: B('السيرفر يتوقف ثوانيَ عندما يرسل أحد نصاً طويلاً إلى فحص `^(\\w+\\s?)+$`. ما أنسب علاج؟', 'The server stalls for seconds when someone sends long text to `^(\\w+\\s?)+$`. What is the best cure?'), o: [B('تضيف flag g للنمط', 'add the g flag to the pattern'), B('تحدد طول المدخل وتحذف التكرار المتداخل', 'cap the input length and remove the nested repetition'), B('تجعل الفحص async حتى لا يتعطل', 'make the check async so it cannot block'), B('تضع النمط داخل try/catch', 'put the pattern inside try/catch')], a: 1, why: B('التكرار المتداخل يسبب backtracking أسّياً؛ و async لا يجعل الـ regex يعمل على thread آخر.', 'Nested repetition causes exponential backtracking, and async does not move a regex to another thread.') },
    { q: B('فاتورة مكتوب فيها `1.250,50`، والكود أزال الفواصل «,» ثم استخدم Number فكانت النتيجة 1.2505. ما الصحيح؟', 'An invoice says `1.250,50`; the code removed the commas, called Number and got 1.2505. What is right?'), o: [B('تحذف النقاط والفواصل كلها', 'remove all dots and commas'), B('تستخدم parseInt بدلاً من Number', 'use parseInt instead of Number'), B('تحدد أن آخر فاصل هو العشري وتحذف الباقي', 'treat the last separator as decimal and drop the rest'), B('تضرب الناتج في 1000 دائماً', 'always multiply the result by 1000')], a: 2, why: B('الصيغة الأوروبية تستخدم النقطة للآلاف والفاصلة للعشري: الناتج 1250.5.', 'The European format uses a dot for thousands and a comma for decimals: the value is 1250.5.') },
    { q: B('وصلت إلى العميل رسالة فيها «أهلًا undefined». ماذا يحتاج القالب؟', 'A message reached a customer as “Hi undefined”. What does the template function need?'), o: [B('تستبدل بـ undefined نصاً فارغاً وترسل', 'swap undefined for an empty string and send'), B('تضع القيمة داخل String() قبل الإرسال', 'wrap the value in String() before sending'), B('تضيف flag u لنمط الـ placeholder', 'add the u flag to the placeholder pattern'), B('تكشف القيمة الناقصة وتعلّمها ولا ترسل', 'detect missing values, mark them and do not send')], a: 3, why: B('يجب أن تظهر القيمة الناقصة كتنبيه للفريق لا أن تصل إلى العميل.', 'A missing value should raise a warning for the team, not reach the customer.') },
    { q: B('تريد التأكد من أن خانة الرقم كلها رقم طلب مثل `ORD-2026-101`. أيّ نمط؟', 'You want the whole field to be an order number like `ORD-2026-101`. Which pattern?'), o: ['/^ORD-\\d{4}-\\d{3,}$/', '/ORD-\\d{4}-\\d{3,}/', '/^ORD-\\d-\\d$/', '/[ORD]-\\d{4}-\\d{3}/g'], a: 0, why: B('التحقق يحتاج إلى ^ و$؛ دونهما يقبل نصاً حول الرقم.', 'Validation needs ^ and $; without them extra text around the number is accepted.') }
  ]
};
