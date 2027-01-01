// JavaScript week 2, day 5 — written as people read it: amounts and large numbers, dates and the time zone, "tomorrow" and "in 3 days", lists with the right "and", the six plural forms of Arabic, and columns in a terminal.
// Checked 2027-01-01 on Node 24 (ICU 78) and in Edge: the same text in both. What Intl prints may change a little between versions.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اكتب للناس كما يقرؤون', 'Write it as people read it'),
  goal: B('تعرض المبلغ والتاريخ و«غداً» والجمع كما يكتبها الناس بالعربية والإنجليزية، بأداة جاهزة في اللغة، وتصفّ أعمدة إيصال.',
        'Show an amount, a date, “tomorrow” and a plural as people write them, in English and in Arabic, with a tool that is ready in the language, and line up the columns of a receipt.'),
  learn: [
    L(B('مبلغ يُقرأ: `Intl.NumberFormat`', 'An amount that can be read: `Intl.NumberFormat`'),
      B('`1234567.5` رقم صحيح، ولا يقرؤه أحد. نريد `1,234,567.50`.\n\nفي كل متصفح، وفي Node، أداة جاهزة اسمها `Intl`، من كلمة «دولي». تعرف كيف يكتب الناس الأرقام والتواريخ في مئات اللغات والبلدان. لا تثبّت شيئاً.\n\nتعمل بخطوتين:\n\n1. تصنع **منسّقاً** مرة واحدة: لأي لغة، وبأي شكل.\n2. تستعمله كما تشاء: `money.format(1234.5)`.\n\nرمز اللغة:\n\n| الرمز | الناتج لمبلغ 1234.5 |\n|---|---|\n| `en-SA` | `SAR 1,234.50` |\n| `ar` | الكلمات عربية، والأرقام `1,234.50` |\n| `ar-SA` | الكلمات عربية، والأرقام ٠ إلى ٩ العربية |\n\nإذا أردت لغة بلد مع أرقام `0-9` فاكتب `ar-SA-u-nu-latn`. اسأل أصحاب المتجر ما يريدون، ولا تخمّن.\n\nقلنا أمس: احسب بالهللات واعرض بالريال. هذا هو العرض. والناتج **نص**، فلا تحسب به.',
        '`1234567.5` is a valid number, and nobody can read it. We want `1,234,567.50`.\n\nIn each browser and in Node there is a ready tool called `Intl`, short for “international”. It knows how people write numbers and dates in hundreds of languages and countries. You install nothing.\n\nIt works in two steps:\n\n1. You make **a formatter** once: for which language, and in which form.\n2. You use it as often as you like: `money.format(1234.5)`.\n\nThe code of the language:\n\n| The code | The result for 1234.5 |\n|---|---|\n| `en-SA` | `SAR 1,234.50` |\n| `ar` | words in Arabic, digits `1,234.50` |\n| `ar-SA` | words in Arabic, and the Arabic digits, too |\n\nWhen you want the language of a country with the digits `0-9`, write `ar-SA-u-nu-latn`. Ask the people of the shop what they want, and do not guess.\n\nYesterday we said: calculate in halalas and show it in riyals. This is the showing. And the result is **text**, so do not calculate with it.'),
      `const money = new Intl.NumberFormat("en-SA", { style: "currency", currency: "SAR" });
const halalas = 123450;
console.log(money.format(halalas / 100));
console.log(money.format(0.5));
const plain = new Intl.NumberFormat("en-US");
console.log(plain.format(1234567.891));
const percent = new Intl.NumberFormat("en-US", { style: "percent" });
console.log(percent.format(0.15));`,
      B('المسافة بين `SAR` والرقم ليست مسافة عادية؛ هي مسافة لا ينكسر عندها السطر. اختبار يقارن `"SAR 0.50"` المكتوبة بيدك سيفشل، والنصان متطابقان للعين. هذا من ضيوف اليوم الثاني.', 'The space between `SAR` and the number is not an ordinary space; it is one where the line does not break. A test that compares it with a `"SAR 0.50"` typed by hand fails, and the two look the same. It is one of the guests of day 2.'), { run: 'js' }),
    L(B('تاريخ يفهمه الجميع: `Intl.DateTimeFormat`', 'A date that everybody understands: `Intl.DateTimeFormat`'),
      B('`03/01/2027`: الثالث من يناير، أم الأول من مارس؟ يتوقف على من يقرأ. عميل في أمريكا ينتظر الطلب شهرين.\n\nاكتب الشهر **كلمة** وانتهى الشك: `3 Jan 2027`. و`Intl.DateTimeFormat` يفعلها بأي لغة:\n\n- `dateStyle`: ‏`short` أو `medium` أو `long` أو `full`. الأخير معه اسم اليوم.\n- `timeStyle`: للساعة، بالكلمات نفسها.\n- `timeZone`: ‏`"Asia/Riyadh"`. **اكتبها دائماً** إذا عرضت ساعة.\n\nلماذا المنطقة؟ الخادم غالباً على توقيت UTC، وهو قبل الرياض بثلاث ساعات. طلب في الواحدة صباحاً من يوم الأحد في الرياض هو عند الخادم **السبت** العاشرة مساء. رسالة واحدة بتاريخ أمس تكفي لعشرة اتصالات.\n\nوللتخزين شكل واحد: `2027-01-03T06:30:00Z`. الحرف `Z` يعني UTC. تخزّن هكذا، وتعرض بمنسّق.\n\nالتواريخ موضوع كبير، ونعود إليه مع الكائنات. يكفيك اليوم أن تعرض تاريخاً وصل إليك.',
        '`03/01/2027`: is it the third of January or the first of March? It depends on who reads it. A customer in America waits two months for the order.\n\nWrite the month as **a word**, and there is no doubt: `3 Jan 2027`. And `Intl.DateTimeFormat` does it in any language:\n\n- `dateStyle`: `short`, `medium`, `long` or `full`. The last one has the name of the day in it.\n- `timeStyle`: for the hour, with the same words.\n- `timeZone`: `"Asia/Riyadh"`. **Always write it** when you show an hour.\n\nWhy the time zone? A server mostly runs on UTC, which is three hours behind Riyadh. An order at one in the morning on a Sunday in Riyadh is, for the server, on **Saturday** at ten in the evening. One message with the date of yesterday is enough for ten phone calls.\n\nTo keep a date there is one form: `2027-01-03T06:30:00Z`. The `Z` means UTC. You keep it like this, and show it with a formatter.\n\nDates are a large subject, and we come back to them with objects. For today it is enough to show a date that reached you.'),
      `const placed = new Date("2027-01-02T22:15:00Z");
const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "Asia/Riyadh" });
console.log(day.format(placed));
const utc = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" });
console.log(utc.format(placed));
const both = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Riyadh"
});
console.log(both.format(placed));`,
      B('بلا `timeZone` يأخذ المنسّق توقيت الجهاز الذي يعمل عليه. على جهازك في الرياض كل شيء صحيح، وعلى الخادم يتأخر اليوم. لهذا لا تكتشفه إلا بعد النشر.', 'Without `timeZone` the formatter takes the time of the computer that it runs on. On your computer in Riyadh all is right, and on the server the day is late. That is why you only find out after publishing.'), { run: 'js' }),
    L(B('«غداً» و«خلال 3 أيام»، وقائمة بالواو', '“Tomorrow”, “in 3 days”, and a list with “and”'),
      B('رسالة العميل: «طلبك يصل غداً». لا تكتب `if` لكل حالة. `Intl.RelativeTimeFormat` يعرف:\n\n| تعطيه | `en` |\n|---|---|\n| `format(0, "day")` | `today` |\n| `format(1, "day")` | `tomorrow` |\n| `format(3, "day")` | `in 3 days` |\n| `format(-2, "week")` | `2 weeks ago` |\n\nالموجب للمستقبل والسالب للماضي. وكلمة `today` و`tomorrow` تأتي فقط مع `{ numeric: "auto" }`. بدونها: `in 1 day`.\n\nوهو **لا يحسب** الأيام. أنت تعطيه العدد.\n\nوللقوائم `Intl.ListFormat`: تعطيه قائمة فيضع الفواصل و`and` في مكانها: `House, Brava, and Cups`. وبالعربية يضع الواو ملتصقة بالكلمة، كما نكتبها.\n\nما الذي كسبته؟ رسالة واحدة في الكود تعمل بلغتين. تغيّر رمز اللغة وحده، ولا تترجم «غداً» بنفسك.',
        'The message to the customer: “your order comes tomorrow”. Do not write an `if` for each case. `Intl.RelativeTimeFormat` knows them:\n\n| You give it | You get |\n|---|---|\n| `format(0, "day")` | `today` |\n| `format(1, "day")` | `tomorrow` |\n| `format(3, "day")` | `in 3 days` |\n| `format(-2, "week")` | `2 weeks ago` |\n\nA positive number is the future, and a negative one the past. The words `today` and `tomorrow` only come with `{ numeric: "auto" }`. Without it you get `in 1 day`.\n\nIt **does not work out** the days. You give it the number.\n\nFor lists there is `Intl.ListFormat`: you give it a list, and it puts the commas and the `and` in their places: `House, Brava, and Cups`. In Arabic it joins the word for “and” to the next word, just as it is written.\n\nWhat did you gain? One message in the code works in two languages. You only change the code of the language, and do not translate “tomorrow” yourself.'),
      `const when = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(when.format(0, "day"));
console.log(when.format(1, "day"));
console.log(when.format(3, "day"));
console.log(when.format(-2, "week"));
const list = new Intl.ListFormat("en", { type: "conjunction" });
const items = ["House blend", "Brava grinder", "cups"];
console.log(\`Your \${list.format(items)} will arrive \${when.format(1, "day")}.\`);
console.log(list.format(["cups"]));`,
      B('«غداً» في رسالة تُقرأ بعد يومين خطأ. استعملها في رسالة تُقرأ فوراً، واكتب معها التاريخ: «غداً، الأحد 3 يناير».', '“Tomorrow” is wrong in a message that is read after two days. Use it in a message that is read at once, and write the date next to it: “tomorrow, Sunday 3 January”.'), { run: 'js' }),
    L(B('كيس، كيسان، أكياس: `Intl.PluralRules`', 'One bag, two bags: `Intl.PluralRules`'),
      B('«لديك 3 كيس في السلة». كل عربي يرى أن آلة كتبتها. في الإنجليزية شكلان، وفي العربية للعدد **ست** حالات:\n\n| الاسم | الأعداد | المعدود |\n|---|---|---|\n| `zero` | 0 | لا أكياس |\n| `one` | 1 | كيس واحد |\n| `two` | 2 | كيسان |\n| `few` | 3 إلى 10 | 3 أكياس |\n| `many` | 11 إلى 99 | 11 كيساً |\n| `other` | 100، 101، 102، والكسور | 100 كيس |\n\nوتعود الحالات بعد المئة: 103 مثل 3، و111 مثل 11.\n\nلا تكتب هذه القاعدة بنفسك. `Intl.PluralRules` يعرفها لكل لغة: تعطيه العدد فيعطيك **اسم الحالة**، وأنت تضع لكل اسم جملته:\n\n`forms[rules.select(3)]`\n\n‏`forms` هنا كائن: أسماء ولكل اسم قيمة. تراه كاملاً في الأسبوع 5. الآن انسخه وغيّر كلماته.\n\nترتيب الأعمال إذا كان الموقع بالعربية: هذا أول ما تصلحه. يراه العميل في السلة، وفي كل رسالة.',
        '“You have 1 bags in the cart.” Everybody sees that a machine wrote it. English has two forms, and other languages have more. Polish has four, and Arabic has **six**:\n\n| The name | Arabic uses it for | English uses it for |\n|---|---|---|\n| `zero` | 0 | |\n| `one` | 1 | 1 |\n| `two` | 2 | |\n| `few` | 3 to 10 | |\n| `many` | 11 to 99 | |\n| `other` | 100, 101, 102, and fractions | all the rest, and 0 |\n\nAfter a hundred the cases come back: 103 is like 3, and 111 is like 11.\n\nDo not write this rule yourself. `Intl.PluralRules` knows it for each language: you give it the number, it gives you **the name of the case**, and you have a sentence ready for each name:\n\n`forms[rules.select(3)]`\n\nHere `forms` is an object: names, with a value for each. You will see it fully in week 5. For now copy it, and change its words.\n\nWhen a shop has an Arabic site, this is the first thing to repair. The customer sees it in the cart, and in each message.'),
      `const ar = new Intl.PluralRules("ar");
const forms = {
  zero: "لا أكياس", one: "كيس واحد", two: "كيسان",
  few: "# أكياس", many: "# كيسًا", other: "# كيس"
};
console.log(ar.select(0), ar.select(1), ar.select(2), ar.select(3), ar.select(11), ar.select(100));
console.log(forms[ar.select(2)].replace("#", 2));
console.log(forms[ar.select(7)].replace("#", 7));
console.log(forms[ar.select(26)].replace("#", 26));
console.log(forms[ar.select(103)].replace("#", 103));
const en = new Intl.PluralRules("en");
console.log(en.select(0), en.select(1), en.select(2));`,
      B('اختبر رسائلك بستة أعداد على الأقل: 0 و1 و2 و3 و11 و100. من يختبر بـ5 فقط يرى جملة صحيحة ويسلّم خمسة أخطاء.', 'Test your messages with at least six numbers: 0, 1, 2, 3, 11 and 100. Whoever only tests with 5 sees a right sentence, and hands over five mistakes.'), { run: 'js' }),
    L(B('أعمدة مستقيمة: `padEnd` و`padStart`', 'Straight columns: `padEnd` and `padStart`'),
      B('قائمة الأسعار في الطرفية، أو في ملف نصي، أو على طابعة الإيصالات. كل سطر بطول مختلف، والأسعار مبعثرة.\n\n- `text.padEnd(16)` تضيف مسافات **في الآخر** حتى يصير الطول 16. للأسماء.\n- `text.padStart(8)` تضيفها **في الأول**. للأرقام، فتصطف الهللات تحت الهللات.\n\nولها قيمة ثانية، ما تملأ به: `"7".padStart(4, "0")` تعطي `0007`. هكذا تُكتب أرقام الطلبات.\n\nهما للنصوص فقط. حوّل الرقم أولاً: `price.toFixed(2).padStart(8)`، أو `String(7).padStart(4, "0")`.\n\nوإذا كان النص أطول من العدد فلا شيء يُقطع، ويخرج العمود عن مكانه. اقطع بـ`slice(0, 16)` أولاً إذا كانت الأسماء من الناس.\n\nمتى لا تستعملهما؟ في صفحة ويب. المسافات هناك تُضغط إلى واحدة، والجداول لها وسوم، في الأسبوع 9.',
        'A price list in the terminal, in a text file, or on the printer for receipts. Each line has another length, and the prices are all over the place.\n\n- `text.padEnd(16)` adds spaces **at the end** until the length is 16. This is for names.\n- `text.padStart(8)` adds them **at the front**. This is for numbers, so that halalas stand below halalas.\n\nThere is a second value, what to fill with: `"7".padStart(4, "0")` gives `0007`. This is how order numbers are written.\n\nBoth only work on text. Convert a number first: `price.toFixed(2).padStart(8)`, or `String(7).padStart(4, "0")`.\n\nWhen the text is longer than the number, nothing is cut, and the column moves out of its place. First cut it with `slice(0, 16)` when the names come from people.\n\nWhen do you not use them? In a web page. There many spaces become one, and tables have tags of their own, in week 9.'),
      `console.log("House blend".padEnd(16) + "23.00".padStart(8));
console.log("Yirgacheffe".padEnd(16) + "55.00".padStart(8));
console.log("Brava grinder".padEnd(16) + "1250.00".padStart(8));
console.log("-".repeat(24));
console.log("Total".padEnd(16) + (23 + 55 + 1250).toFixed(2).padStart(8));
console.log("Order " + String(7).padStart(4, "0"));
console.log("A very long coffee name".slice(0, 16).padEnd(16) + "9.00".padStart(8));`,
      B('مع العربية لا يستقيم العمود في كثير من الطرفيات: الحروف تتصل وعرضها يختلف. للعربية اعرض في صفحة أو في Excel.', 'With Arabic the column is not straight in many terminals: the letters are joined, and their widths differ. For Arabic show it in a page, or in Excel.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول بدّل `"en-SA"` بـ`"ar"`، ثم بـ`"ar-SA"`.', 'In the first example change `"en-SA"` to `"ar"`, and then to `"ar-SA"`.', 'المبلغ نفسه بالعربية، ثم بالأرقام العربية أيضاً.', 'The same amount in Arabic, and then with the Arabic digits, too.'),
    P('في مثال التاريخ بدّل `dateStyle` بين `short` و`medium` و`long`.', 'In the example on dates change `dateStyle` between `short`, `medium` and `long`.', '`03/01/2027` ثم `3 Jan 2027` ثم `3 January 2027`. أيها لا يُفهم خطأ؟', '`03/01/2027`, then `3 Jan 2027`, and then `3 January 2027`. Which ones can not be misread?'),
    P('احذف `timeZone` من المنسّق الأول وشغّل.', 'Take `timeZone` out of the first formatter and run it.', 'إذا كان جهازك على توقيت الرياض فلا شيء يتغير. وهذا بالضبط ما يخفي الخطأ.', 'When your computer is on the time of Riyadh, nothing changes. That is exactly what hides the mistake.'),
    P('اطبع «أمس» و«قبل 5 أيام» و«بعد شهرين» بالإنجليزية، ثم غيّر الرمز إلى `ar`.', 'Print “yesterday”, “5 days ago” and “in 2 months”, and then change the code to `ar`.', '`yesterday` و`5 days ago` و`in 2 months`، ثم `أمس` و`قبل 5 أيام` و`خلال شهرين`.', '`yesterday`, `5 days ago` and `in 2 months`, and then the same three in Arabic.'),
    P('في مثال الجمع اكتب جملك أنت لكلمة «طلب»، وجرّبها بالأعداد الستة.', 'In the example on plurals use the English rule, with the forms `# order` and `# orders`, and try the numbers 0, 1, 2 and 11.', 'طلب واحد، طلبان، 3 طلبات، 11 طلباً، 100 طلب.', '`0 orders`, `1 order`, `2 orders` and `11 orders`.'),
    P('في مثال الأعمدة أضف سطراً لمنتج من عندك، وعدّل المجموع.', 'In the example on columns add a line for a product of your own, and change the total.', 'الهللات كلها في عمود واحد مستقيم.', 'All the halalas stand in one straight column.')
  ],
  drills: [
    D(B('اطبع رقم الطلب `7` بالشكل `INV-00007`، خمس خانات.', 'Print the order number `7` in the form `INV-00007`, with five digits.'),
      `const n = 7;
console.log("INV-" + n);`,
      { out: `INV-00007` },
      [B('حوّل الرقم إلى نص أولاً.', 'First turn the number into text.'), B('‏`String(n).padStart(5, "0")`', '`String(n).padStart(5, "0")`')],
      `const n = 7;
console.log("INV-" + String(n).padStart(5, "0"));`),
    D(B('اطبع السطرين، الاسم بعرض 12 والسعر بعرض 8، ليصطف السعران.', 'Print the two lines with the name 12 wide and the price 8 wide, so that the two prices line up.'),
      `console.log("Latte" + "20.00");
console.log("Cold brew" + "126.00");`,
      { out: `Latte          20.00
Cold brew     126.00` },
      [B('الاسم تملؤه من الآخر، والسعر من الأول.', 'Fill the name at its end, and the price at its front.'), B('‏`"Latte".padEnd(12) + "20.00".padStart(8)`', '`"Latte".padEnd(12) + "20.00".padStart(8)`')],
      `console.log("Latte".padEnd(12) + "20.00".padStart(8));
console.log("Cold brew".padEnd(12) + "126.00".padStart(8));`),
    D(B('أنشئ `text`: متى يصل الطلب، بـ`Intl.RelativeTimeFormat` وبالإنجليزية. ليوم واحد يجب أن يكون `tomorrow`.', 'Make `text`: when the order arrives, with `Intl.RelativeTimeFormat` in English. For one day it must be `tomorrow`.'),
      `const days = 1;
const when = new Intl.RelativeTimeFormat('en');
const text = when.format(days, 'day');`,
      { test: `expect(text, 'tomorrow', 'text')` },
      [B('اطبع `text` الآن: `in 1 day`. ينقص خيار.', 'Print `text` now: `in 1 day`. An option is missing.'), B('‏`{ numeric: \'auto\' }` بعد رمز اللغة.', '`{ numeric: \'auto\' }` after the code of the language.')],
      `const days = 1;
const when = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const text = when.format(days, 'day');`),
    D(B('أنشئ `text` من `forms` و`n` بقاعدة الجمع الإنجليزية: `1 order` هنا، و`orders` لغيره.', 'Make `text` from `forms` and `n` with the English plural rule: `1 order` here, and `orders` for the rest.'),
      `const n = 1;
const forms = { one: '# order', other: '# orders' };
const rules = new Intl.PluralRules('en');
const text = forms.other.replace('#', n);`,
      { test: `expect(text, '1 order', 'text')
expect(forms[rules.select(5)], '# orders', 'the rule for 5')` },
      [B('أي اسم تعطيه `rules.select(n)`؟', 'Which name does `rules.select(n)` give?'), B('‏`forms[rules.select(n)].replace(\'#\', n)`', '`forms[rules.select(n)].replace(\'#\', n)`')],
      `const n = 1;
const forms = { one: '# order', other: '# orders' };
const rules = new Intl.PluralRules('en');
const text = forms[rules.select(n)].replace('#', n);`),
    D(B('الطلب وصل في `placed`. أنشئ `day` تاريخه في الرياض بالشكل `3 Jan 2027`.', 'The order was placed at `placed`. Make `day`, its date in Riyadh, in the form `3 Jan 2027`.'),
      `const placed = new Date('2027-01-02T22:15:00Z');
const f = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const day = f.format(placed);`,
      { test: `expect(day, '3 Jan 2027', 'day')` },
      [B('الآن يعطي اليوم السابق. لأي مكان كُتبت الساعة؟', 'It now gives the day before. For which place is the hour written?'), B('‏`timeZone: \'Asia/Riyadh\'`', '`timeZone: \'Asia/Riyadh\'`')],
      `const placed = new Date('2027-01-02T22:15:00Z');
const f = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'Asia/Riyadh' });
const day = f.format(placed);`)
  ],
  code: [
    C(B('رسالة واحدة بلغتين', 'One message in two languages'), `// change this one word to "ar", and the numbers, the day and the money change with it
const lang = "en";
const bags = 3;
const halalas = 15870;
const days = 2;
const money = new Intl.NumberFormat(lang, { style: "currency", currency: "SAR" });
const when = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
const rules = new Intl.PluralRules(lang);
const words = {
  en: { one: "# bag", other: "# bags" },
  ar: { zero: "لا أكياس", one: "كيس واحد", two: "كيسان", few: "# أكياس", many: "# كيسًا", other: "# كيس" }
};
const count = words[lang][rules.select(bags)].replace("#", bags);
console.log(\`\${count} / \${money.format(halalas / 100)} / \${when.format(days, "day")}\`);`, { run: 'js' })
  ],
  words: [
    W('Intl', 'أداة جاهزة في اللغة لكتابة الأرقام والتواريخ كما يقرؤها الناس', 'a ready tool in the language that writes numbers and dates as people read them', 'Use `Intl` before you install a library.'),
    W('locale', 'رمز اللغة والبلد، مثل `ar-SA`', 'a code for a language and a country, such as `en-SA`', 'The locale decides where the comma goes.'),
    W('relative time', 'وقت يُقال بالنسبة إلى الآن، مثل «غداً»', 'a time told from now, such as “tomorrow”', 'Use relative time in a message that is read at once.'),
    W('UTC', 'التوقيت العالمي الذي تُخزَّن به الأوقات', 'the world time in which times are kept', 'Riyadh is three hours ahead of UTC.'),
    W('plural', 'صيغة الجمع، وللعربية ست حالات مع العدد', 'the form for more than one; Arabic has six cases', 'The plural of bag is bags.'),
    W('padding', 'مسافات أو أصفار تملأ النص إلى طول ثابت', 'spaces or zeros that fill a text up to a fixed length', 'Add padding so that the prices line up.')
  ],
  read: [
    R('MDN: Intl', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl', 'قائمة كل المنسّقات. افتح واحداً في الأسبوع ولا تحفظها.', 'The list of all the formatters. Open one a week, and do not learn them by heart.'),
    R('Unicode CLDR: Language Plural Rules', 'https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html', 'قواعد الجمع في كل اللغات، من المصدر الذي تأخذ منه المتصفحات. ابحث في الصفحة عن Arabic.', 'The plural rules of all languages, from the source that browsers use. Look for Arabic on the page.')
  ],
  challenge: B('اكتب إيصالاً يُطبع في الطرفية بعرض 32 حرفاً: اسم المتجر في الوسط، والتاريخ في الرياض، ورقم الطلب بخمس خانات، وثلاثة منتجات بأسعار مصطفة، وخط، ثم المجموع. لتضع الاسم في الوسط احسب المسافات: `(32 - name.length) / 2`، وانتبه إذا كان الناتج كسراً. ثم جرّب منتجاً اسمه أطول من العمود.',
        'Write a receipt for the terminal, 32 letters wide: the name of the shop in the middle, the date in Riyadh, the order number with five digits, three products with prices that line up, a line, and then the total. To put the name in the middle work out the spaces: `(32 - name.length) / 2`, and take care when the result has a fraction. Then try a product whose name is longer than the column.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(String(42).padStart(5, "0"));\n```', 'What does this code print?\n\n```js\nconsole.log(String(42).padStart(5, "0"));\n```'), ['00042'], B('أصفار في الأول حتى يصير الطول خمسة. و`String` أولاً، لأن الأمر للنصوص.', 'Zeros at the front until the length is five.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst f = new Intl.NumberFormat("en-US");\nconsole.log(f.format(12500));\n```', 'What does this code print?\n\n```js\nconst f = new Intl.NumberFormat("en-US");\nconsole.log(f.format(12500));\n```'), ['12,500'], B('المنسّق يضع فاصلة الآلاف. والناتج نص للعرض.', 'The formatter puts in the comma of thousands. The result is text, for showing.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst w = new Intl.RelativeTimeFormat("en", { numeric: "auto" });\nconsole.log(w.format(-1, "day"));\n```', 'What does this code print?\n\n```js\nconst w = new Intl.RelativeTimeFormat("en", { numeric: "auto" });\nconsole.log(w.format(-1, "day"));\n```'), ['yesterday'], B('السالب للماضي، و`auto` تعطي الكلمة بدل `1 day ago`.', 'A negative number is the past, and `auto` gives the word in place of `1 day ago`.'), {}),
    Q(B('لماذا تكتب `timeZone: "Asia/Riyadh"` وجهازك في الرياض؟', 'Your computer is in Riyadh. Why do you still write `timeZone: "Asia/Riyadh"`?'), [
      B('الخادم قد يكون على توقيت آخر', 'the server may run on another time'),
      B('بدونها لا يعمل المنسّق أبداً', 'without it the formatter never works'),
      B('لتظهر الأشهر باللغة العربية', 'so that the months show in Arabic'),
      B('لأن التاريخ يُخزَّن معها', 'because the date is stored with it')
    ], B('الكود نفسه يعمل في مكانين. من غيرها يتأخر اليوم ثلاث ساعات على الخادم.', 'The same code runs in two places. Without it the day changes three hours late on the server.')),
    Q(B('أي كتابة للتاريخ لا يُساء فهمها في أي بلد؟', 'Which way to write a date can not be misread in any country?'), [
      '`3 Jan 2027`',
      '`03/01/2027`',
      '`01/03/2027`',
      '`3.1.27`'
    ], B('الشهر كلمة، فلا أحد يسأل أي الرقمين هو الشهر.', 'The month is a word, so nobody asks which of the numbers is the month.')),
    Q(B('كم حالة للعدد تعرفها `Intl.PluralRules("ar")`؟', 'How many cases does `Intl.PluralRules("ar")` know?'), [
      '6',
      '2',
      '3',
      '4'
    ], B('‏`zero` و`one` و`two` و`few` و`many` و`other`. اختبر بـ0 و1 و2 و3 و11 و100.', '`zero`, `one`, `two`, `few`, `many` and `other`. Test with 0, 1, 2, 3, 11 and 100.')),
    Q(B('كتبت اختباراً يقارن ناتج منسّق العملة بـ`"SAR 0.50"` التي كتبتها بيدك، ففشل. لماذا؟', 'You wrote a test that compares the formatter\'s amount with a `"SAR 0.50"` typed by hand, and it failed. Why?'), [
      B('المسافة التي يكتبها المنسّق من نوع آخر', 'the formatter writes a different kind of space'),
      B('المنسّق يقرّب المبلغ إلى ريال كامل', 'the formatter rounds the amount to a full riyal'),
      B('المقارنة بـ`===` لا تعمل مع النصوص', 'comparing with `===` does not work on any text'),
      B('العملة تُكتب بعد الرقم في كل اللغات', 'the currency comes after the number everywhere')
    ], B('مسافة لا ينكسر عندها السطر. للعين واحدة، ورمزها مختلف.', 'It is a space where the line does not break. To the eye it is the same, and its code is different.')),
    Q(B('قائمة أسعار في صفحة ويب، والأعمدة بـ`padEnd` غير مستقيمة. لماذا؟', 'A price list in a web page, with columns made by `padEnd`, is not straight. Why?'), [
      B('الصفحة تضغط المسافات إلى واحدة', 'a page turns many spaces into one'),
      B('`padEnd` لا تعمل في المتصفح', '`padEnd` does not work in a browser'),
      B('الأسماء الإنجليزية أقصر دائماً', 'English names are always shorter'),
      B('الأرقام تُكتب من اليمين', 'numbers are written from the right')
    ], B('للطرفية والملفات النصية فقط. في الصفحة تستعمل جدولاً.', 'They are for the terminal and text files only. In a page you use a table.')),
    O(B('تريد عرض مبلغ محسوب بالهللات. رتّب:', 'You want to show an amount that was worked out in halalas. Put it in order.'), [
      B('اصنع المنسّق مرة واحدة', 'make the formatter once'),
      B('أنهِ كل الحساب بالهللات', 'finish all the work in halalas'),
      B('اقسم على 100', 'divide by 100'),
      B('مرّر الناتج إلى `format`', 'give the result to `format`')
    ], B('المنسّق آخر محطة. ما يخرج منه نص، فلا يُحسب به.', 'The formatter is the last stop. After it there is text, and nobody calculates with that.'))
  ]
};
