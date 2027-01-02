// JavaScript week 20, day 6 — review, the project of month five (a desk that reads the messages of customers, and answers them or hands them on) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container: the solution gets 24 of 24, a folder with only the given files gets 0, and each of 200 single mistakes put in on purpose gets less than 24.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع الشهر: مكتب الرسائل', 'Review, and the project of the month: the message desk'),
  goal: B('تبني خادماً يقرأ رسائل الزبائن بالعربية والإنجليزية، ويرد بنفسه على المؤكد، ويسأل سؤالاً واحداً عن الناقص، ويترك الباقي لإنسان ومعه السبب.',
        'You build a server that reads the messages of customers in Arabic and English, answers by itself what is sure, asks one question about what is missing, and leaves the rest to a person with the reason.'),
  review: [
    B('النمط يصف شكلاً، ولا يعرف معنى. ثبّته بـ`^` و`$` حين تفحص، واترك له حدوداً من `\\p{L}` حين تبحث في العربية.', 'A pattern describes a form, and knows no meaning. Hold it with `^` and `$` when you check, and give it edges of `\\p{L}` when you search in Arabic.'),
    B('قطع بأسماء تُقرأ بعد سنة: ‏`(?<bags>…)`. وقبل الطمع: قل ما لا يجوز عبوره، مثل `[^\\]]*`.', 'Pieces with names can be read after a year: `(?<bags>…)`. And against greed, say what must not be crossed, such as `[^\\]]*`.'),
    B('ما تراه ليس ما هو محفوظ. احفظ الأصل كما كتبه صاحبه، وقارن بمفتاح موحّد على **الطرفين**.', 'What you see is not what is stored. Keep the original as its owner wrote it, and compare with a key that was cleaned on **both** sides.'),
    B('خذ ما له شكل مميز أولاً: الهاتف، والمبلغ، واليوم. فما بقي من أعداد هو الكميات.', 'Take out first what has a clear form: the phone, the amount, the day. The numbers that are left are the quantities.'),
    B('كل تغيير في نمط يُقاس على أمثلة: صحيح، سأل، فاته، خطأ. والخطأ الصامت أسوأ من عشرة أسئلة.', 'Every change to a pattern is measured on examples: right, asked, missed, wrong. One silent mistake is worse than ten questions.'),
    B('القرار له ثلاثة مخارج: تلقائي، وسؤال واحد، وإنسان ومعه السبب. وعند الشك، لا ترسل.', 'A decision has three ways out: automatic, one question, and a person with the reason. When in doubt, do not send.')
  ],
  project: B('**مشروع الشهر: مكتب الرسائل.** كل يوم تصل إلى «مخا» مئة رسالة: «٢ خلطة البيت وكيسين ديكاف لبكرة»، و`3 latte`، و«أين طلبي؟». نور يقرؤها كلها ويكتب الطلبات بيده. المطلوب خادم يقرأ الرسالة، ويرد بنفسه حين يكون **كل شيء** مؤكداً، ويسأل سؤالاً واحداً حين ينقص شيء واحد، ويترك الباقي لنور ومعه السبب. لا يخمّن أبداً، ولا يضيع رسالة أجاب عنها.\n\nهذا المشروع يجمع الشهر كله: الأوامر وأرقام الخروج (الأسبوع 17)، والخادم والتوقيع (18)، وملفات CSV (19)، والنصوص (20). وخذ من حلولك السابقة ما تشاء.\n\n```text\ndesk/\n  sample.mjs     given: makes shop/. And with "send" it plays the phone company\n  check.mjs      given: the checker. It makes shops of its own, with other items\n  desk.mjs       <- yours. Split it into files as you like\n  .env           <- yours: DESK_SECRET. Never into git\n```\n\n**ثلاثة أوامر:**\n\n| الأمر | ما يفعله |\n| --- | --- |\n| `node desk.mjs serve <shop>` | الخادم على `127.0.0.1`، والمنفذ من `PORT` أو 3000 |\n| `node desk.mjs test <shop>` | يقيس نفسه على `examples.json` |\n| `node desk.mjs report <shop> <day> <out>` | ملفا اليوم: الطلبات، وما ينتظر إنساناً |\n\n**ما في `shop/`:** ‏`customers.csv` (‏`id,name,arabic,phone`) و`examples.json` و`shop.json`. وفي الأخير كل ما يخص المتجر:\n\n| الحقل | المعنى |\n| --- | --- |\n| `items` | ‏`en` و`ar` والسعر بالهللة، و`names`: أسماء أخرى يكتبها الناس |\n| `units` و`polite` | كلمات تُتخطى: `bags of`، و`please` |\n| `small` | كلمات صغيرة تسقط من آخر اسم الصنف: `for`، `on` |\n| `numbers` | أعداد بالكلمات: `two`، `كيسين` |\n| `person` | كلمات توصل الرسالة إلى إنسان: `cancel`، `شكوى` |\n| `limits` | ‏`pieces` أكثر ما نقبله وحدنا، و`apart` و`clear` للتشابه |\n| `pieces` و`templates` | الجمع باللغتين، والقوالب الخمسة باللغتين |\n| `first` و`timeZone` | رقم أول طلب، والمنطقة الزمنية |\n\n**الرسالة والجواب.** يدخل `{ id, from, name, text, sent }` إلى `POST /messages`، ويخرج 200 ومعه:\n\n| الحقل | القيمة |\n| --- | --- |\n| `id` و`again` | رقم الرسالة، وهل جاءت قبل الآن |\n| `way` | ‏`automatic` أو `question` أو `person` |\n| `order` | ‏`MK-1042` للتلقائي، وإلا `null` |\n| `text` | الجواب للزبون، و`null` إن كانت لإنسان |\n| `why` | السبب لإنسان، وإلا `null` |\n| `lines` و`total` | ‏`[{ item, pieces, sum }]` والاسم الإنجليزي، والمبالغ بالهللة |\n| `day` و`customer` | ‏`2027-01-07` أو `null`، ورقم العميل أو `null` |\n\n**قواعد الباب:**\n\n1. **رقم الخروج 2** حين لا أستطيع العمل، ومعه سطر واحد على `stderr` يسمي السبب: لا سر، أو ملف ناقص أو مكسور، أو المنفذ مشغول، أو أمر أو يوم غير مفهوم.\n2. **خطأ في `shop.json` يُكشف عند التشغيل:** اسم واحد لصنفين (بعد التنظيف)، أو قالب فراغاته غير المطلوب. المطلوب: ‏`order` فيه `name order lines pieces total`، و`orderDay` مثله ومعه `day`، و`item` فيه `name typed choices`، و`count` فيه `name item`، و`day` فيه `name choices`.\n3. **التوقيع قبل كل شيء:** ‏`x-signature` كما في الأسبوع 18، خمس دقائق في الاتجاهين. وبدونه 401، ولا نقرأ شيئاً.\n4. **الأخطاء JSON فيها `error`:** ‏400 و404 و405 مع `Allow`، و413 فوق 20,000 بايت، و422 مع `fields`: كل الحقول الخاطئة معاً. و`from` هاتف مفهوم، و`sent` وقت ينتهي بـ`Z`.\n5. **الرسالة نفسها مرتين:** الجواب نفسه، و`again: true`، ولا رقم طلب جديد، حتى لو جاءت عشر مرات في اللحظة نفسها. والرقم نفسه مع كلام آخر: 422، و`fields` هي `["id"]`.\n6. **الجواب وعد:** إن قُتل البرنامج بعده مباشرة، فكل شيء موجود عند التشغيل التالي.\n7. **السجل** على `stdout`، كل سطر JSON. لا اسم فيه ولا هاتف ولا كلام ولا توقيع.\n\n**قواعد القراءة:**\n\n8. **نظّف الطرفين:** الأرقام العربية، والتشكيل والتطويل، و`أ إ آ`، و`ة`، و`ى`، والحروف الفارسية، وما خرج من PDF، والعلامات الخفية، والحروف الكبيرة.\n9. **أخرج أولاً ما ليس كمية:** الروابط، والهواتف، و`MK-…`، والمبالغ مع `SAR` أو `SR` أو `ريال` أو رمز الريال.\n10. **صنف واحد في كل قطعة.** يفصل بينها: سطر جديد، والفاصلة، و`;` و`&` و`+` و`!` و`?`، ونقطة في آخر كلمة، و`and`، و`و` قبل عدد أو صنف، والعدد التالي. والأشكال: `2 cups`، `2x cup`، `cup x2`، `cup: 2`، `cup 2`. وما ليس فيه عدد ولا صنف فهو كلام.\n11. **العدد** صحيح من 1 إلى 999، أو كلمة من `numbers`. وكل عدد آخر، مثل `2.5` أو `17:30`، يوصل الرسالة إلى إنسان، وهو مذكور في `why`. **لا عدد يُهمل بصمت.**\n12. **الاسم:** مطابق، أو قريب: المسافة ÷ طول الأطول لا تزيد على `apart`، والصنف التالي أبعد منه بـ`clear` على الأقل، والمكتوب أطول من أربعة حروف. وإلا فسؤال `item`: ‏`typed` كما كتبه الزبون، و`choices` حتى ثلاثة أصناف مسافتها لا تزيد على 0.5، والأقرب أولاً. فإن لم يوجد، فكل الأصناف بترتيبها.\n13. **صنف بلا عدد:** سؤال `count`.\n14. **اليوم** يُحسب من `sent` في `timeZone`: ‏`2027-01-07`، و`25/1/2027`، و`7 January` و`7 Jan` و«٧ يناير» (أول يوم كهذا لم يمضِ)، و`today` و`tomorrow` و«اليوم» و«غداً». يومان ممكنان، مثل `2/3/2027`: سؤال `day`. ويوم لا وجود له، أو مضى: إنسان.\n\n**قواعد القرار:**\n\n15. **إنسان** إن وُجد شك واحد: كلمة من `person` (كلمة كاملة)، أو عدد غريب، أو يوم خاطئ، أو الصنف نفسه مرتين، أو قطع أكثر من `limits.pieces`، أو شيئان مفتوحان، أو لا طلب فيها، أو أكثر من 2000 حرف. و`why` يذكر **كل** الأسباب: الكلمة، والعدد، ومجموع القطع، والاسم الإنجليزي للصنف.\n16. **سؤال** إن كان شيء واحد مفتوحاً، ولا شك غيره. ولا يُحفظ نصف طلب.\n17. **العميل بالهاتف**، في كل أشكاله. والاسم يجب أن يوافق: كل كلمة في الاسم الأقصر موجودة في الأطول، أو قريبة منها (0.25). هاتف معروف باسم آخر: إنسان. هاتف جديد: `customer` هو `null`، والطلب يمضي.\n18. **لغة الجواب** هي التي حروفها أكثر في الرسالة. والقائمة `2 × Decaf, 1 × Mug`، وبالعربية بـ`، `. وبين يومين `or` أو «أو». والمجموع `229.00`، والجمع من `Intl.PluralRules`.\n19. **الاسم كتبه غريب:** سطر واحد، و40 حرفاً، و`{total}` فيه يبقى كما هو. ورابط في الاسم أو في الصنف: إنسان. والرابط قد يكون بالعربية، أو بنقطة عريضة `．` أو مدورة `。`، أو فيه علامة لا تُرى.\n\n**القياس والتقرير:**\n\n20. **‏`test`:** الجواب كما أراد الإنسان (ومع التلقائي: الأصناف واليوم) هو `right`. وغيره: تلقائي `wrong`، وسؤال `asked`، وإنسان `missed`. يُطبع كل ما ليس `right` ومعه نصه، والسطر الأخير `{"right":…,"asked":…,"missed":…,"wrong":…}`. ورقم الخروج 1 إن وُجد `wrong`. ولا يُكتب شيء.\n21. **‏`report`:** اليوم في `timeZone`. ‏`orders.csv` للبرامج: `order,day,customer,name,phone,item,pieces,sum`. و`people.csv` للناس: `id,name,phone,why,text`، بـBOM وبلا صيغة تعمل: علامة `\'` قبل `=` و`+` و`-` و`@` في أول النص، وبعد كل `;` أو سطر جديد فيه، ولو فصلت بينهما علامة `"`. والهاتف `+9665…`. والسطر الأخير `{"day":…,"automatic":…,"question":…,"person":…}`.\n22. **كل جواب خلال ثانية**، حتى مع نص كُتب ليعطّلك.\n\n**طريقة العمل:**\n\n1. ‏`node sample.mjs`، واقرأ `shop.json` كله. لا اسم صنف ولا كلمة منه داخل الكود.\n2. ‏`test` قبل الخادم. اكتب دالة واحدة: نص يدخل، وقرار يخرج. وابدأ بالرسالة الأولى في `examples.json`.\n3. ثم العربية، ثم الأيام، ثم الأسئلة. وبعد كل خطوة انظر إلى `wrong`: يبقى صفراً دائماً.\n4. ثم الخادم والتوقيع والحفظ. ثم `node check.mjs`، واقرأ أول علامة ✗.\n5. ثم التقرير. وفي الآخر `node --env-file=.env sample.mjs send`، واقرأ الأجوبة كأنك الزبون.\n\n**وفي النهاية** خذ عشرين رسالة حقيقية، بلا أسماء ولا هواتف، وضعها في `examples.json` ومعها ما تفهمه أنت. ثم أضف أيام الأسبوع، فهي الآن توصل إلى إنسان.',
        '**The project of the month: the message desk.** Each day a hundred messages come to Mokha: `٢ خلطة البيت وكيسين ديكاف لبكرة`, and “3 latte”, and “Where is my order?”. Noor reads them all and writes the orders down by hand. What we need is a server that reads a message, and answers by itself when **everything** is sure. It asks one question when one thing is missing, and leaves the rest to Noor with the reason. It never guesses, and never loses a message that it has answered.\n\nThis project puts the whole month together: commands and exit codes (week 17), the server and the signature (18), CSV files (19), and texts (20). Take from your earlier solutions what you like.\n\n```text\ndesk/\n  sample.mjs     given: makes shop/. And with "send" it plays the phone company\n  check.mjs      given: the checker. It makes shops of its own, with other items\n  desk.mjs       <- yours. Split it into files as you like\n  .env           <- yours: DESK_SECRET. Never into git\n```\n\n**Three commands:**\n\n| The command | What it does |\n| --- | --- |\n| `node desk.mjs serve <shop>` | the server on `127.0.0.1`, with the port from `PORT`, or 3000 |\n| `node desk.mjs test <shop>` | measures itself on `examples.json` |\n| `node desk.mjs report <shop> <day> <out>` | the two files of a day: the orders, and what waits for a person |\n\n**What is in `shop/`:** `customers.csv` (`id,name,arabic,phone`), `examples.json` and `shop.json`. The last one has all that is special to the shop:\n\n| The field | What it means |\n| --- | --- |\n| `items` | `en`, `ar` and the price in halalas, and `names`: other names that people write |\n| `units` and `polite` | words to step over: `bags of`, and `please` |\n| `small` | small words that fall off the end of an item: `for`, `on` |\n| `numbers` | numbers in words: `two`, `كيسين` |\n| `person` | words that bring a message to a person: `cancel`, `شكوى` |\n| `limits` | `pieces` is the most that we take by ourselves, and `apart` and `clear` are for likeness |\n| `pieces` and `templates` | the plurals in both languages, and the five templates in both |\n| `first` and `timeZone` | the number of the first order, and the time zone |\n\n**The message and the answer.** `{ id, from, name, text, sent }` goes into `POST /messages`, and a 200 comes out with:\n\n| The field | Its value |\n| --- | --- |\n| `id` and `again` | the id of the message, and whether it came before |\n| `way` | `automatic`, `question` or `person` |\n| `order` | `MK-1042` for an automatic one, otherwise `null` |\n| `text` | the answer to the customer, and `null` if it is for a person |\n| `why` | the reason for a person, otherwise `null` |\n| `lines` and `total` | `[{ item, pieces, sum }]` with the English name, and amounts in halalas |\n| `day` and `customer` | `2027-01-07` or `null`, and the id of the customer or `null` |\n\n**The rules of the door:**\n\n1. **The exit code 2** when I cannot work, with a single line on `stderr` that names the reason: no secret, a file that is missing or broken, a port in use, or a command or a day that is not understood.\n2. **A mistake in `shop.json` is found at the start:** one name for two items (after cleaning), or a template with other gaps than it should have. These are: `order` has `name order lines pieces total`, `orderDay` has the same and `day`, `item` has `name typed choices`, `count` has `name item`, and `day` has `name choices`.\n3. **The signature comes before everything:** `x-signature` as in week 18, five minutes in both directions. Without it there is a 401, and we read nothing.\n4. **Errors are JSON with an `error`:** 400, 404, 405 with `Allow`, 413 above 20,000 bytes, and 422 with `fields`: all faulty fields together. `from` is a phone that we understand, and `sent` a time that ends with `Z`.\n5. **The same message twice:** the same answer, `again: true`, and no new order number, even if it comes ten times in the same moment. The same id with other words: 422, and `fields` is `["id"]`.\n6. **An answer is a promise:** was the program killed right after it? Everything is there at the next start.\n7. **The log** goes to `stdout`, and each line is JSON. There is no name in it, no phone, no text and no signature.\n\n**The rules of reading:**\n\n8. **Clean both sides:** Arabic digits, vowel marks and the stretching sign, `أ إ آ`, `ة`, `ى`, Persian letters, what came out of a PDF, hidden marks, and capital letters.\n9. **First take out what is no quantity:** links, phones, `MK-…`, and amounts with `SAR`, `SR`, `ريال` or the sign of the riyal.\n10. **One item in each part.** The parts are divided by a new line, a comma, `;`, `&`, `+`, `!` and `?`, a dot at the end of a word, `and`, a `و` before a number or an item, and the next number. The forms are `2 cups`, `2x cup`, `cup x2`, `cup: 2` and `cup 2`. What has neither a number nor an item is talk.\n11. **A number** is whole, from 1 to 999, or a word from `numbers`. Every other one, such as `2.5` or `17:30`, brings the message to a person and is named in `why`. **No number is passed over in silence.**\n12. **The name** is the same, or near: the distance ÷ the length of the longer one is not above `apart`, the next other item is further away by at least `clear`, and what was typed has more than four letters. Otherwise it is the question `item`: `typed` is as the customer wrote it, and `choices` are up to three items that are not further than 0.5, the nearest first. If there are none, they are all items in their order.\n13. **An item without a number** is the question `count`.\n14. **The day** is counted from `sent` in the `timeZone`: `2027-01-07`, `25/1/2027`, `7 January`, `7 Jan` and `٧ يناير` (the first such day that has not passed), `today`, `tomorrow`, `اليوم` and `غداً`. Two days that are possible, as in `2/3/2027`, are the question `day`. A day that is not there, or has passed, is for a person.\n\n**The rules of deciding:**\n\n15. **A person**, if there is a single doubt: a word from `person` (a whole word), a strange number, a wrong day, the same item twice, more pieces than `limits.pieces`, two things open, no order in it, or more than 2000 letters. The `why` names **all** reasons: the word, the number, the sum of the pieces, and the English name of the item.\n16. **A question**, if one thing is open and there is no other doubt. Half an order is not saved.\n17. **The customer is known by the phone**, in all its forms. And the name has to agree: each word of the shorter name is in the longer one, or is near to a word in it (0.25). A known phone with another name is for a person. With a new phone `customer` is `null`, and the order goes on.\n18. **The language of the answer** is the one with more letters in the message. The list is `2 × Decaf, 1 × Mug`, and in Arabic it has `، ` between. Between two days there is `or`, or `أو`. The total is `229.00`, and the plural comes from `Intl.PluralRules`.\n19. **A stranger wrote the name:** it is one line of 40 letters at most, and a `{total}` in it stays as it is. With a link in the name or in the item, it is for a person. A link may be in Arabic letters, or have a wide dot `．`, a round one `。` or a hidden mark in it.\n\n**Measuring, and the report:**\n\n20. **`test`:** an answer as the person wanted it (and for an automatic one, with the same items and day) is `right`. Of the others, an automatic one is `wrong`, a question is `asked`, and a person is `missed`. All that are not `right` are printed with their text, and the last line is `{"right":…,"asked":…,"missed":…,"wrong":…}`. The exit code is 1 if there is a `wrong`. And nothing is written.\n21. **`report`:** the day is one in the `timeZone`. `orders.csv` is for programs: `order,day,customer,name,phone,item,pieces,sum`. `people.csv` is for people: `id,name,phone,why,text`, with a BOM and no formula that works: a `\'` before `=`, `+`, `-` and `@` at the start of a text, and after each `;` or line break in it, even with a `"` between the two. A phone is `+9665…`. The last line is `{"day":…,"automatic":…,"question":…,"person":…}`.\n22. **Each answer comes within a second**, even for a text that was written to hold you up.\n\n**How to work:**\n\n1. `node sample.mjs`, and read all of `shop.json`. No name of an item and no word of it goes into the code.\n2. `test` before the server. Write one function: a text goes in, and a decision comes out. Begin with the first message in `examples.json`.\n3. Then Arabic, the days, and the questions. After each step look at `wrong`: it stays at zero, always.\n4. Then the server, the signature and the saving. Then `node check.mjs`, and read the first ✗.\n5. Then the report. And last `node --env-file=.env sample.mjs send`, and read the answers as if you were the customer.\n\n**At the end** take twenty real messages, without names and phones, and put them into `examples.json` with what you yourself understand. Then add the days of the week, which now go to a person.'),
  data: `// ----- sample.mjs (given) -----
// sample.mjs: node sample.mjs makes shop/ next to it. node --env-file=.env sample.mjs send  sends twelve messages to your desk, as the phone company does
import { createHmac } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const item = (en, ar, price, ...names) => ({ en, ar, price, names });
const shop = {
  timeZone: "Asia/Riyadh", first: 1042, limits: { pieces: 30, apart: 0.15, clear: 0.15 },
  items: [
    item("House blend", "خلطة البيت", 9200, "house", "قهوة البيت"), item("Yirgacheffe", "يرغاتشيف", 11000, "يرقاتشيف"), item("Decaf", "ديكاف", 10000, "بدون كافيين"),
    item("Drip bag", "قهوة مقطرة", 450, "drip bags"), item("Filter paper", "ورق ترشيح", 1250, "filter", "filters", "فلاتر"), item("Mug", "كوب", 4500, "mugs", "أكواب"), item("Gift box", "علبة هدية", 15000, "gift boxes"),
  ],
  units: ["x", "×", "bag", "bags", "of", "كيس", "أكياس", "كيساً", "حبة", "حبات"],
  small: ["for", "on", "by", "at", "ليوم", "يوم", "في", "بـ"],
  numbers: { one: 1, two: 2, three: 3, four: 4, five: 5, "واحد": 1, "كيسين": 2, "كيسان": 2 },
  polite: ["please", "thanks", "thank you", "من فضلك", "لو سمحت", "شكراً"],
  person: ["cancel", "refund", "complaint", "instead", "not", "no", "إلغاء", "استرجاع", "شكوى", "بدل", "لا", "ليس", "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  pieces: { en: { one: "# piece", other: "# pieces" }, ar: { one: "قطعة واحدة", two: "قطعتان", few: "# قطع", many: "# قطعة", other: "# قطعة" } },
  templates: {
    en: {
      order: "Hi {name}, we got your order {order}: {lines}. That is {pieces}, {total} SAR.", orderDay: "Hi {name}, we got your order {order} for {day}: {lines}. That is {pieces}, {total} SAR.",
      item: "Hi {name}, what do you mean by “{typed}”? We have: {choices}.", count: "Hi {name}, how many of this do you want: {item}?", day: "Hi {name}, which day do you mean: {choices}?",
    },
    ar: {
      order: "أهلاً {name}، وصلنا طلبك {order}: {lines}. المجموع {pieces}، {total} ريال.", orderDay: "أهلاً {name}، وصلنا طلبك {order} ليوم {day}: {lines}. المجموع {pieces}، {total} ريال.",
      item: "أهلاً {name}، ماذا تقصد بـ«{typed}»؟ لدينا: {choices}.", count: "أهلاً {name}، كم تريد من: {item}؟", day: "أهلاً {name}، أي يوم تقصد: {choices}؟",
    },
  },
};
const sent = "2027-01-05T09:00:00Z", auto = (lines, day) => ({ way: "automatic", lines, ...(day && { day }) }), ask = { way: "question" }, person = { way: "person" };
const examples = [
  ["2 house blend and 1 mug please", auto({ "House blend": 2, Mug: 1 })], ["السلام عليكم، أريد ٣ أكياس ديكاف و٢ خلطه البيت غداً", auto({ Decaf: 3, "House blend": 2 }, "2027-01-06")],
  ["decaf x2\\nfilter paper x 1", auto({ Decaf: 2, "Filter paper": 1 })], ["2 yirgachefe for 7 January. My number is 050 000 0000", auto({ Yirgacheffe: 2 }, "2027-01-07")], ["كيسين ديكاف لو سمحت", auto({ Decaf: 2 })],
  ["3 latte", ask], ["I want decaf", ask], ["2 decaf on 2/3/2027", ask], ["Where is my order MK-1040?", person], ["cancel the 2 decaf", person], ["2.5 decaf", person], ["2 decaf and 500 mugs", person], ["2 latte and 3 mocha", person],
].map(([text, want]) => ({ text, sent, want }));
const customers = "id,name,arabic,phone\\nC-1,Reem Saleh,ريم صالح,050 000 0001\\nC-2,Fahad Nasser,فهد ناصر,+966500000002\\nC-3,\\"Maha Ali, office\\",مها علي,00966 50 000 0003\\nC-4,Abu Ali,أبو علي,\\n";

const MESSAGES = [
  ["Reem", "0500000001", "2 house blend and 1 mug please"], ["ريم", "+966500000001", "أريد ٣ أكياس ديكاف غداً"], ["Fahad", "0500000002", "3 latte"], ["Noura", "0500000009", "I want decaf"],
  ["مها", "0500000003", "كيسين خلطة البيت و١ كوب"], ["Khalid", "0500000002", "1 decaf"], ["Noura", "0500000009", "2 decaf on 2/3/2027"], ["Abu Ali", "0500000004", "Where is my order MK-1040?"],
  ["Win www.bad.example", "+971500000000", "1 mug"], ["Reem", "0500000001", "cancel the 2 decaf"], ["Fahad", "0500000002", "decaf x2\\nfilter paper x 1"],
];
if (process.argv[2] !== "send") {
  const folder = join(import.meta.dirname, "shop");
  mkdirSync(folder, { recursive: true });
  for (const [name, text] of [["shop.json", JSON.stringify(shop, null, 1)], ["examples.json", JSON.stringify(examples, null, 1)], ["customers.csv", customers]]) writeFileSync(join(folder, name), text);
  console.log(\`shop/ is ready: \${shop.items.length} items, \${examples.length} examples and 4 customers\`);
} else {
  const { DESK_SECRET = "", PORT = "3000" } = process.env, run = Date.now().toString(36);
  const post = async (message, secret = DESK_SECRET) => {
    const raw = JSON.stringify(message), t = Math.floor(Date.now() / 1000), v1 = createHmac("sha256", secret).update(\`\${t}.\${raw}\`).digest("hex");
    const reply = await fetch(\`http://127.0.0.1:\${PORT}/messages\`, { method: "POST", headers: { "content-type": "application/json", "x-signature": \`t=\${t},v1=\${v1}\` }, body: raw }), { way, text, why, again, error } = await reply.json();
    console.log(\`\\n\${message.name}: \${message.text.replaceAll("\\n", " / ")}\\n   \${reply.status} \${way ?? error}\${again ? " (again)" : ""}: \${text ?? why ?? ""}\`);
  };
  try {
    const all = MESSAGES.map(([name, from, text], n) => ({ id: \`\${run}-\${n + 1}\`, from, name, text, sent: new Date().toISOString() }));
    for (const message of all) await post(message);
    await post(all[0]); await post(all[0], "a guess");
  } catch (error) { console.error(\`nobody answers on port \${PORT}: \${error.cause?.code ?? error.message}\`); process.exitCode = 1; }
}

// ----- check.mjs (given) -----
// node check.mjs: twenty-four checks of desk.mjs. It makes shops of its own in the temp folder, with other items than yours: your shop/ is not touched
import { spawn, spawnSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { connect } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";

const wait = ms => new Promise(ready => setTimeout(ready, ms)), root = mkdtempSync(join(tmpdir(), "mokha check ")), SECRET = "secret-for-the-check-3320", DESK = join(import.meta.dirname, "desk.mjs");
const item = (en, ar, price, ...names) => ({ en, ar, price, names });
const SHOP = {
  timeZone: "Asia/Riyadh", first: 7, limits: { pieces: 120, apart: 0.15, clear: 0.15 },
  items: [item("Green tea", "شاي أخضر", 3050, "tea", "شاي"), item("Black coffee", "قهوة سوداء", 2000), item("Black coffer", "صندوق أسود", 90000), item("Chocolate", "شوكولاتة", 1275, "choc (dark)"), item("Cup", "كأس", 1500, "cups"), item("Spoon", "ملعقة", 333)],
  units: ["x", "×", "pack", "packs", "of", "علبة", "علب"], small: ["for", "on", "by", "ليوم", "يوم"], numbers: { one: 1, two: 2, "علبتين": 2 }, polite: ["please", "من فضلك"], person: ["cancel", "no", "إلغاء", "call me"],
  pieces: { en: { one: "# thing", other: "# things" }, ar: { one: "شيء واحد", two: "شيئان", few: "# أشياء", many: "# شيئاً", other: "# شيء" } },
  templates: {
    en: { order: "{name}: {order} = {lines} ({pieces}) {total}", orderDay: "{name}: {order} on {day} = {lines} ({pieces}) {total}", item: "{name}: what is [{typed}]? {choices}.", count: "{name}: how many {item}?", day: "{name}: {choices}?" },
    ar: { order: "{name}: الطلب {order}: {lines} ({pieces}) {total}", orderDay: "{name}: الطلب {order} يوم {day}: {lines} ({pieces}) {total}", item: "{name}: ما [{typed}]؟ {choices}.", count: "{name}: كم {item}؟", day: "{name}: {choices}؟" },
  },
};
const CUSTOMERS = "id,name,arabic,phone\\r\\nK1,Sara Hassan,سارة حسن,050-111-1111\\r\\nK2,\\"Omar Salem, Malqa\\",,00966 502222222\\r\\nK3,Noor Khalid,نور خالد,+966503333333\\r\\nK4,Huda Khalid,هدى خالد,0503333333\\r\\nK5,Maha Ali,,\\r\\n";
let folders = 0, ids = 0;
function makeShop({ shop = SHOP, customers = CUSTOMERS, examples } = {}) {
  const folder = join(root, \`shop \${folders += 1}\`); mkdirSync(folder);
  if (shop !== null) writeFileSync(join(folder, "shop.json"), typeof shop === "string" ? shop : JSON.stringify(shop));
  writeFileSync(join(folder, "customers.csv"), customers);
  if (examples) writeFileSync(join(folder, "examples.json"), JSON.stringify(examples));
  return folder;
}
const run = (words, env = {}) => { const done = spawnSync(process.execPath, [DESK, ...words], { cwd: root, encoding: "utf8", timeout: 20_000, env: { ...process.env, DESK_SECRET: SECRET, ...env } }); return { code: done.status, out: done.stdout, err: done.stderr }; };
const freePort = () => new Promise(ready => { const server = createServer().listen(0, "127.0.0.1", () => { const { port } = server.address(); server.close(() => ready(port)); }); });
const running = new Set();
async function start(folder = makeShop()) {
  const port = await freePort(), child = spawn(process.execPath, [DESK, "serve", folder], { cwd: root, env: { ...process.env, DESK_SECRET: SECRET, PORT: String(port) }, stdio: ["ignore", "pipe", "pipe"] }), box = { child, port, folder, out: "", err: "", url: \`http://127.0.0.1:\${port}\` };
  running.add(child);
  child.stdout.setEncoding("utf8").on("data", text => { box.out += text; }); child.stderr.setEncoding("utf8").on("data", text => { box.err += text; });
  box.ended = new Promise(ready => child.on("close", () => { running.delete(child); ready(); }));
  for (let n = 0; n < 200; n += 1) {
    if (child.exitCode !== null) throw new Error(\`the desk ended at the start: \${box.err.trim().split("\\n")[0] || "without a word"}\`);
    try { await fetch(\`\${box.url}/health\`); return box; } catch { await wait(50); }
  }
  throw new Error("nobody answered GET /health within 10 seconds");
}
const kill = async box => { box.child.kill("SIGKILL"); await box.ended; };
const now = () => Math.floor(Date.now() / 1000), sign = (raw, t = now(), secret = SECRET) => \`t=\${t},v1=\${createHmac("sha256", secret).update(\`\${t}.\${raw}\`).digest("hex")}\`;
async function ask(box, method, path, raw, headers = {}) {
  const reply = await fetch(box.url + path, { method, body: raw, headers, signal: AbortSignal.timeout(10_000) }), text = await reply.text();
  let json; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: reply.status, headers: reply.headers, text, json };
}
const SENT = "2027-01-05T09:00:00Z";                                       // a Tuesday, at noon in Riyadh
const toMessage = (text, more) => ({ id: \`m-\${ids += 1}\`, from: "0559999999", name: "Reem", text, sent: SENT, ...more });
const post = (box, message, header) => { const raw = typeof message === "string" ? message : JSON.stringify(message); return ask(box, "POST", "/messages", raw, { "content-type": "application/json", ...(header !== null && { "x-signature": header ?? sign(raw) }) }); };
async function tell(box, text, more) {
  const reply = await post(box, toMessage(text, more));
  if (reply.status !== 200) throw new Error(\`“\${text.slice(0, 50)}” got the status \${reply.status} (\${reply.text.slice(0, 80)})\`);
  if (typeof reply.json?.text === "string") reply.json.text = reply.json.text.replace(/[\\u200E\\u200F\\u2066-\\u2069]/g, "");      // direction marks are allowed
  return reply.json;
}

function atOnce(box, message, n) {                                         // n copies in one piece, so that they are inside at the same time
  const raw = JSON.stringify(message), one = \`POST /messages HTTP/1.1\\r\\nhost: 127.0.0.1\\r\\ncontent-type: application/json\\r\\nx-signature: \${sign(raw)}\\r\\ncontent-length: \${Buffer.byteLength(raw)}\\r\\n\\r\\n\${raw}\`;
  return new Promise((ready, fail) => {
    const socket = connect(box.port, "127.0.0.1", () => socket.write(one.repeat(n))), timer = setTimeout(() => end(), 5000); let text = "";
    const end = () => { clearTimeout(timer); socket.destroy(); ready({ orders: [...text.matchAll(/"order": ?"(MK-\\d+)"/g)].map(found => found[1]), fresh: [...text.matchAll(/"again": ?false/g)].length }); };
    socket.setEncoding("utf8").on("data", part => { text += part; if ([...text.matchAll(/"again": ?(?:true|false)/g)].length === n && text.trim().endsWith("}")) end(); }).on("error", fail);
  });
}

// --- compare
const show = value => JSON.stringify(value) ?? "nothing";
const same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want).slice(0, 170)} and found \${show(got).slice(0, 170)}\`;
const all = (...tests) => tests.find(Boolean) || "";
const has = (text, part, what) => String(text ?? "").includes(part) ? "" : \`\${what}: “\${part}” is not in \${show(text)?.slice(0, 150)}\`;
const noStack = (text, where) => text.includes("\\n    at ") || text.includes("\\\\n    at ") ? \`there is a stack in \${where}\` : "";
const brief = got => got.way === "automatic" ? got.lines.map(one => \`\${one.pieces} \${one.item}\`).join(", ") + (got.day ? \` on \${got.day}\` : "") : got.way;
async function table(box, pairs, more) { for (const [text, want] of pairs) { const got = await tell(box, text, more), why = same(brief(got), want, \`“\${text}”\`); if (why) return why + (got.why ? \` (\${got.why})\` : ""); } return ""; }
async function persons(box, pairs, more) { for (const [text, part] of pairs) { const got = await tell(box, text, more), why = all(same(got.way, "person", \`“\${text}”\`), same([got.order, got.text], [null, null], \`order and text of “\${text}”\`), has(got.why, part, \`why of “\${text}”\`)); if (why) return why; } return ""; }

const results = [];
async function check(title, test) {
  let why; try { why = await test(); } catch (error) { why = error.name === "TimeoutError" ? "no answer within 10 seconds" : \`\${error.message}\${error.cause?.code ? \` (\${error.cause.code}): is the desk still running?\` : ""}\`; }
  for (const child of running) child.kill("SIGKILL");
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}
const stops = (words, env, part, what) => { const done = run(words, env); return all(same(done.code, 2, \`\${what}: the exit code\`), noStack(done.err, "stderr"), same(done.err.trim().split("\\n").length, 1, \`\${what}: lines on stderr\`), done.err.trim() ? "" : \`\${what}: nothing on stderr\`, has(done.err, part, what)); };
const changed = change => { const shop = structuredClone(SHOP); change(shop); return makeShop({ shop }); };

await check("it ends with 2 and one line when it cannot work", async () => {
  const shop = makeShop(), other = createServer(); await new Promise(ready => other.listen(0, "127.0.0.1", ready)); const PORT = String(other.address().port);
  try { return all(stops(["serve", shop], { DESK_SECRET: "" }, "DESK_SECRET", "without a secret"), stops(["serve", makeShop({ shop: null })], {}, "shop.json", "without shop.json"), stops(["test", makeShop({ shop: "{ items" })], {}, "shop.json", "a broken shop.json"), stops([], {}, "", "without a command"), stops(["dance", shop], {}, "", "an unknown command"), stops(["toString", shop], {}, "", "the command toString"), stops(["report", shop], {}, "", "a report without a day"), stops(["serve", shop], { PORT }, PORT, "a port in use")); } finally { other.close(); }
});
await check("a mistake in shop.json is found at the start", async () => {
  const good = run(["test", makeShop({ examples: [] })]);
  return all(same(good.code, 0, "a sound shop: the exit code"), stops(["serve", changed(shop => { shop.items[4].names.push("TEA"); })], {}, "tea", "one name for two items"), stops(["serve", changed(shop => { shop.templates.en.order = "{name}: {order} {lines} {pieces}"; })], {}, "total", "a template without {total}"),
    stops(["serve", changed(shop => { shop.templates.ar.day = "{name}: {choices} {dya}"; })], {}, "dya", "a template with an unknown gap"), stops(["serve", changed(shop => { delete shop.templates.ar.count; })], {}, "count", "a template that is not there"));
});
await check("the routes, and errors in JSON", async () => {
  const box = await start(), health = await ask(box, "GET", "/health"), lost = await ask(box, "GET", "/nothing"), get = await ask(box, "GET", "/messages");
  return all(same([health.status, health.json], [200, { ok: true }], "GET /health"), same([lost.status, typeof lost.json?.error], [404, "string"], "GET /nothing"), same([get.status, get.headers.get("allow"), typeof get.json?.error], [405, "POST", "string"], "GET /messages"));
});
await check("only a signed message comes in", async () => {
  const box = await start(), message = toMessage("2 cups"), raw = JSON.stringify(message);
  for (const [header, what] of [[null, "no signature"], ["", "an empty one"], [sign(raw, now(), "a guess"), "another secret"], [sign(raw, now() - 400), "an old one"], [sign(raw, now() + 400), "one from tomorrow"], [sign(raw + " "), "one of another text"], [sign(raw).replace("v1=", "v0="), "a v0"], [\`t=\${now()},v1=12\`, "a short one"]]) { const got = await post(box, raw, header), why = all(same(got.status, 401, what), same(typeof got.json?.error, "string", \`\${what}: the error\`)); if (why) return why; }
  const junk = await post(box, "{ not json", sign("x")), good = await post(box, raw, sign(raw).replace(",v1", ",v1=00,v1"));
  return all(same(junk.status, 401, "a wrong signature on a broken body"), same([good.status, good.json?.again, good.json?.order], [200, false, "MK-7"], "the same message, signed, with two v1"));
});
await check("400, 413, and 422 with all faulty fields", async () => {
  const box = await start(), status = async (message, want, what) => { const got = await post(box, message); return all(same(got.status, want, what), noStack(got.text, "the answer")); };
  const empty = await post(box, "{}"), bad = await post(box, { ...toMessage("2 cups"), from: "12345", sent: "yesterday" }), blank = await post(box, { ...toMessage("  "), name: " ", id: 5 });
  return all(await status("{ no", 400, "no JSON"), await status("null", 422, "the body null"), await status(JSON.stringify(toMessage("a".repeat(30_000))), 413, "30,000 letters"), same([empty.status, empty.json?.fields], [422, ["id", "from", "name", "text", "sent"]], "an empty message"), same(bad.json?.fields, ["from", "sent"], "two faulty fields"), same(blank.json?.fields, ["id", "name", "text"], "three faulty fields"), same((await tell(box, "2 cups")).order, "MK-7", "the first order after them"));
});
await check("an order in English: the answer is exactly right", async () => {
  const box = await start(), got = await tell(box, "Hello! 2 green tea and 3 chocolate please"), next = await tell(box, "1 spoon");
  return all(same([got.way, got.again, got.order, got.text, got.why, got.customer, got.day, got.total, got.lines], ["automatic", false, "MK-7", "Reem: MK-7 = 2 × Green tea, 3 × Chocolate (5 things) 99.25", null, null, null, 9925, [{ item: "Green tea", pieces: 2, sum: 6100 }, { item: "Chocolate", pieces: 3, sum: 3825 }]], "the answer"),
    same(next.text, "Reem: MK-8 = 1 × Spoon (1 thing) 3.33", "the text of the next one"));
});
await check("an order in Arabic: letters, digits and plurals", async () => {
  const box = await start(), text = async said => (await tell(box, said, { name: "ريم" })).text;
  return all(await table(box, [["أريد ٣ شاي اخضر", "3 Green tea"], ["۲ قهوه سوداء", "2 Black coffee"], ["٤ قَهْـــوَة سَوْدَاء", "4 Black coffee"], ["علبتين شوكولاته", "2 Chocolate"], ["٥ علب شای أخضر", "5 Green tea"], ["\\u200F٢ كاس من فضلك", "2 Cup"], ["٣ شای", "3 Green tea"], ["٣ ملعقه", "3 Spoon"], ["٢ ك\\u0623س".normalize("NFD"), "2 Cup"], ["١ \\uFEB7\\uFE8E\\uFEF1 أخضر", "1 Green tea"]]),
    same(await text("١ كأس"), "ريم: الطلب MK-17: 1 × كأس (شيء واحد) 15.00", "one"), same(await text("٢ كأس"), "ريم: الطلب MK-18: 2 × كأس (شيئان) 30.00", "two"), same(await text("٣ كأس، ١ ملعقة"), "ريم: الطلب MK-19: 3 × كأس، 1 × ملعقة (4 أشياء) 48.33", "four"), same(await text("١١ ملعقة"), "ريم: الطلب MK-20: 11 × ملعقة (11 شيئاً) 36.63", "eleven"), same(await text("١٠٠ ملعقة"), "ريم: الطلب MK-21: 100 × ملعقة (100 شيء) 333.00", "a hundred"));
});
await check("the forms in which people write a list", async () => table(await start(), [["2x cup", "2 Cup"], ["2 X Cup", "2 Cup"], ["cup x2", "2 Cup"], ["Green tea × 3", "3 Green tea"], ["spoon: 4", "4 Spoon"], ["spoon 4", "4 Spoon"], ["- 2 cups\\n- 3 spoon\\r\\n- one tea", "2 Cup, 3 Spoon, 1 Green tea"], ["2 cups,3 spoon;1 tea + 1 chocolate & 1 black coffee", "2 Cup, 3 Spoon, 1 Green tea, 1 Chocolate, 1 Black coffee"],
  ["2 cups 3 spoon", "2 Cup, 3 Spoon"], ["I want two packs of green tea. Thank you", "2 Green tea"], ["٢ كأس و٣ ملعقة", "2 Cup, 3 Spoon"], ["٢ كأس و علبتين شوكولاتة", "2 Cup, 2 Chocolate"], ["2 cups 😊", "2 Cup"], ["1 choc (dark)", "1 Chocolate"], ["3 CUPS!!", "3 Cup"], ["cup x2, spoon x 5", "2 Cup, 5 Spoon"], ["2 Anderson cups", "question"], ["2 cu\\u200Bp", "2 Cup"]]));
await check("a name with a small mistake, and a name that may be two", async () => {
  const box = await start(), what = async said => (await tell(box, said)).text;
  return all(await table(box, [["2 chocolat", "2 Chocolate"], ["2 grean tea", "2 Green tea"], ["3 شوكلاتة", "3 Chocolate"]]), same(await what("2 choclat"), "Reem: what is [choclat]? Chocolate.", "further than the limit"), same(await what("2 black coffe"), "Reem: what is [black coffe]? Black coffee, Black coffer.", "near to two"), same(await what("2 cupp"), "Reem: what is [cupp]? Cup.", "a short word"), same(await what("2 Zzzzzzzz!"), "Reem: what is [Zzzzzzzz]? Green tea, Black coffee, Black coffer, Chocolate, Cup, Spoon.", "near to nothing"),
    same((await tell(box, "٢ فطيرةٌ")).text, "Reem: ما [فطيرة]؟ شاي أخضر، قهوة سوداء، صندوق أسود، شوكولاتة، كأس، ملعقة.", "in Arabic"), same(await what("2 constructor"), "Reem: what is [constructor]? Green tea, Black coffee, Black coffer, Chocolate, Cup, Spoon.", "the word constructor"));
});
await check("numbers that are no pieces", async () => table(await start(), [["2 cups, my phone is 055 999 9999", "2 Cup"], ["2 cups. +966 55 999 9999", "2 Cup"], ["as in MK-1040: 2 cups", "2 Cup"], ["2 cups for 30.00 SAR", "2 Cup"], ["2 cups, SAR 1,030", "2 Cup"], ["٢ كأس، ٣٠ ريال", "2 Cup"], ["2 cups, see https://shop.example/p/55?n=3", "2 Cup"], ["2 cups, \\u20C1 30", "2 Cup"]]));
await check("a number that is not understood goes to a person", async () => persons(await start(), [["2.5 cups", "2.5"], ["0 cups", "0"], ["1,000 cups", "1,000"], ["2-3 cups", "2-3"], ["2 cups, and come after 5", "5"], ["2 cups at 17:30", "17:30"], ["2 cups, 0551234", "0551234"], ["1/2 tea", "1/2"], ["2 cups and 1,5 tea", "1,5"], ["room 5: 2 cups", "5"], ["5: cup 2", "5"]]));
await check("the day in all its forms, counted in Riyadh", async () => {
  const box = await start(), night = { sent: "2027-01-05T21:30:00Z" };
  return all(await table(box, [["2 cups on 2027-01-07", "2 Cup on 2027-01-07"], ["2 cups, 25/1/2027", "2 Cup on 2027-01-25"], ["1/25/2027: 2 cups", "2 Cup on 2027-01-25"], ["2 cups for 7 January", "2 Cup on 2027-01-07"], ["2 cups by 4 January please", "2 Cup on 2028-01-04"], ["2 cups, 5 Jan", "2 Cup on 2027-01-05"], ["٢ كأس ليوم ٧ أبريل", "2 Cup on 2027-04-07"], ["tomorrow 2 cups", "2 Cup on 2027-01-06"], ["٢ كأس غداً", "2 Cup on 2027-01-06"], ["٢ كأس اليوم", "2 Cup on 2027-01-05"], ["2 cups, 3/3/2027", "2 Cup on 2027-03-03"], ["29 February, 2 cups", "2 Cup on 2028-02-29"]]),
    await table(box, [["2 cups tomorrow", "2 Cup on 2027-01-07"], ["2 cups today", "2 Cup on 2027-01-06"]], night), same((await tell(box, "2 cups tomorrow", { sent: "2027-12-31T10:00:00Z" })).text, "Reem: MK-21 on 2028-01-01 = 2 × Cup (2 things) 30.00", "the text with a day"));
});
await check("a day with two meanings is a question, and no day is a person", async () => {
  const box = await start(), two = await tell(box, "2 cups on 2/3/2027"), arabic = await tell(box, "٢ كأس، ٢/٣/٢٠٢٧"), both = await tell(box, "2 cups today or 2027-01-09");
  return all(same([two.way, two.text, two.order, two.day], ["question", "Reem: 2027-02-03 or 2027-03-02?", null, null], "2/3/2027"), same(arabic.text, "Reem: 2027-02-03 أو 2027-03-02؟", "in Arabic"), same(both.text, "Reem: 2027-01-05 or 2027-01-09?", "two days"), await persons(box, [["2 cups on 31/2/2027", "31/2/2027"], ["2 cups on 2027-02-30", "2027-02-30"], ["2 cups on 2027-01-04", "2027-01-04"], ["2 cups, 31 February", "31"]]));
});
await check("an item without a number is a question", async () => {
  const box = await start(), got = await tell(box, "I want green tea"), half = await tell(box, "2 cups and chocolate");
  return all(same([got.way, got.text, got.why, got.order], ["question", "Reem: how many Green tea?", null, null], "one item"), same([half.way, half.text, half.order], ["question", "Reem: how many Chocolate?", null], "no half order"), same((await tell(box, "أريد شوكولاتة")).text, "Reem: كم شوكولاتة؟", "in Arabic"), same((await tell(box, "2 cups, chocolat")).way, "question", "with a small mistake"), same((await tell(box, "2 cups, my teapot is old")).way, "automatic", "tea inside of teapot"),
    await (async () => { const more = await start(changed(shop => { shop.items.push(item("Cup holder", "حامل", 700)); shop.limits.pieces = 5000; })); return all(same((await tell(more, "I want a cup holder")).text, "Reem: how many Cup holder?", "a name that begins with another name"), same((await tell(more, "999 cups")).way, "automatic", "999 cups, with a high limit"), same((await tell(more, "1000 cups")).way, "person", "1000 cups, with a high limit")); })());
});
await check("one thing open is a question, and two are a person", async () => {
  const box = await start();
  return all(await table(box, [["2 cups and 1 latte", "question"], ["2 latte and 1 mocha", "person"], ["2 latte on 2/3/2027", "person"], ["tea and cups", "person"], ["Good morning", "person"], ["Where is MK-1040?", "person"]]), same((await tell(box, "2 cups and 1 latte")).text, "Reem: what is [latte]? Green tea, Black coffee, Black coffer, Chocolate, Cup, Spoon.", "the question"), same((await tell(box, "2 cups and 1 spoon, ريم")).text, "Reem: MK-7 = 2 × Cup, 1 × Spoon (3 things) 33.33", "English with an Arabic name in it, after questions that take no order number"));
});
await check("words for a person, and only as whole words", async () => {
  const box = await start();
  return all(await persons(box, [["cancel 2 cups", "cancel"], ["2 cups. No, 3", "No"], ["٢ كأس، الغاء", "الغاء"], ["2 cups, and call  me".replace("  ", " "), "call me"]]), await table(box, [["2 cups, nothing else", "2 Cup"], ["2 cups, I cancelled another shop", "2 Cup"], ["2 spoon from noon", "question"]]));
});
await check("too many, twice the same, and all reasons by name", async () => {
  const box = await start(), got = await tell(box, "cancel: 2 cups, 3 cups, 200 tea and 2.5 spoon");
  return all(await table(box, [["100 cups and 20 tea", "100 Cup, 20 Green tea"]]), await persons(box, [["100 cups and 21 tea", "121"], ["2 cups and 1 cup", "Cup"]]), same(got.way, "person", "the long one"), ...["cancel", "Cup", "205", "2.5"].map(part => has(got.why, part, "all reasons")));
});
await check("the phone says who it is, and the name has to agree", async () => {
  const box = await start(), who = async (from, name) => { const got = await tell(box, "1 cup", { from, name }); return \`\${got.way} \${got.customer}\`; };
  for (const [from, name, want] of [["0501111111", "Sara", "automatic K1"], ["+966 50 111 1111", "HASSAN, Sarah", "automatic K1"], ["966501111111", "سارة", "automatic K1"], ["\\u202A+966 50 111 1111\\u202C", "Sara", "automatic K1"], ["٠٥٠١١١١١١١", "ساره حسن", "automatic K1"], ["0502222222", "omar", "automatic K2"], ["0503333333", "Huda", "automatic K4"], ["0503333333", "نور", "automatic K3"], ["0503333333", "Khalid", "person null"], ["0501111111", "Fahad", "person null"], ["0501111111", "Sara Fahad", "person null"], ["0501111111", "...", "person null"], ["0504444444", "Sara Hassan", "automatic null"], ["+971501111111", "Sara Hassan", "automatic null"]]) { const why = same(await who(from, name), want, \`\${name}, \${from}\`); if (why) return why; }
  return same((await tell(box, "latte please, 2 latte", { from: "0502222222", name: "Omar" })).customer, "K2", "the customer of a question");
});
await check("a name from a stranger cannot do anything to the answer", async () => {
  const box = await start(), text = async name => { const got = await tell(box, "1 cup", { name }); return got.text ?? got.way; }, long = "Abdulrahman Abdullah Abdulaziz Alghamdi the second";
  const tail = n => \`: MK-\${n} = 1 × Cup (1 thing) 15.00\`;
  return all(same(await text("{total}"), \`{total}\${tail(7)}\`, "a name {total}"), same(await text("$& $1 $'"), \`$& $1 $'\${tail(8)}\`, "a name with $&"), same(await text(" Reem\\n\\nYou won "), \`Reem You won\${tail(9)}\`, "two lines"), same(await text(long), \`\${long.slice(0, 40)}\${tail(10)}\`, "a long name"), same(await text("😊".repeat(50)), \`\${"😊".repeat(40)}\${tail(11)}\`, "fifty faces"), same(await text("Win at www.bad.example"), "person", "www."), same(await text("http://bad"), "person", "http://"), same(await text("Win 30 bad\\uFF0Eexample"), "person", "a wide dot"), same(await text("ba\\u200Bd.\\u200Bexample"), "person", "a hidden mark in a link"), same(await text("bad\\u2060.example"), "person", "another hidden mark in a link"), same(await text("bad\\u3002example"), "person", "a round dot"), same(await text("جوائز.شبكة"), "person", "an address in Arabic"), same(await text("BAD.example now"), "person", "bad.example"), same(await text("A. Reem"), \`A. Reem\${tail(12)}\`, "a name with a dot"),
    same((await tell(box, "2 bad.example")).way, "person", "a link as an item"), same((await tell(box, "2 latte {choices} now")).text, "Reem: what is [latte {choices} now]? Green tea, Black coffee, Black coffer, Chocolate, Cup, Spoon.", "an item in braces"));
});
await check("the same message twice is one order", async () => {
  const box = await start(), message = toMessage("2 cups"), first = (await post(box, message)).json, again = (await post(box, message)).json, other = await post(box, { ...message, text: "3 cups" }), ten = await atOnce(box, toMessage("1 tea"), 10);
  const moved = await post(box, Object.fromEntries(Object.entries(message).reverse())), twoAsks = toMessage("2 latte"); await post(box, twoAsks);
  return all(same([first.again, first.order], [false, "MK-7"], "the first"), same([again.again, again.order, again.text], [true, "MK-7", first.text], "the second"), same([other.status, other.json?.fields], [422, ["id"]], "the same id with another text"), same(moved.json?.again, true, "with its fields in another order"), same([ten.orders.length, [...new Set(ten.orders)]], [10, ["MK-8"]], "ten at once"), same(ten.fresh, 1, "how many of the ten are new"), same((await post(box, twoAsks)).json?.again, true, "a question twice"), same((await tell(box, "1 tea")).order, "MK-9", "the next number"));
});
await check("killed right after the answer, and nothing is lost", async () => {
  const box = await start(), messages = Array.from({ length: 30 }, (_, n) => toMessage(\`\${n + 1} cups\`)), answered = [], ask1 = toMessage("2 latte"); await post(box, ask1);
  const sending = messages.map(message => post(box, message).then(reply => { answered.push([message, reply.json]); if (answered.length === 12) box.child.kill("SIGKILL"); }).catch(() => {}));
  await Promise.all(sending); await box.ended;
  if (answered.length < 12) return \`only \${answered.length} of 30 messages were answered\`;
  const second = await start(box.folder);
  for (const [message, before] of answered) { const got = (await post(second, message)).json, why = same([got?.again, got?.order, got?.text], [true, before.order, before.text], \`after the restart: “\${message.text}”\`); if (why) return why; }
  const late = await tell(second, "1 tea"), numbers = [late.order]; for (const message of messages) numbers.push((await post(second, message)).json?.order);
  const question = (await post(second, ask1)).json;
  return all(same(new Set(numbers).size, 31, "different order numbers, for thirty-one orders"), same([question.way, question.again], ["question", true], "a question after the restart"));
});
await check("the command test measures, and ends with 1 if something is wrong", async () => {
  const auto = (lines, day) => ({ way: "automatic", lines, ...(day && { day }) }), one = (text, want) => ({ text, sent: SENT, want });
  const good = [one("2 cups", auto({ Cup: 2 })), one("2 cups tomorrow", auto({ Cup: 2 }, "2027-01-06")), one("2 latte", { way: "question" }), one("cancel", { way: "person" }), one("2 tee", auto({ "Green tea": 2 })), one("2.5 cups", auto({ Cup: 3 })), one("3 latte", { way: "person" }), one("2 latte 2 mocha", { way: "question" }), one("cancel 1 cup", auto({ Cup: 1 }))];
  const wrong = [one("3 spoon", auto({ Spoon: 2 })), one("4 spoon", { way: "person" }), one("5 spoon", auto({ Spoon: 5 }, "2027-01-06")), one("6 spoon tomorrow", auto({ Spoon: 6 })), one("7 spoon", auto({ Spoon: 7, Cup: 1 })), one("8 spoon and 1 cup", auto({ Spoon: 8 }))];
  const a = run(["test", makeShop({ examples: good })], { DESK_SECRET: "" }), b = run(["test", makeShop({ examples: [...good, ...wrong] })]), last = text => { try { return JSON.parse(text.trim().split("\\n").at(-1)); } catch { return "no JSON"; } };
  return all(same(last(a.out), { right: 4, asked: 2, missed: 3, wrong: 0 }, "the last line"), same(a.code, 0, "the exit code with nothing wrong"), same(last(b.out), { right: 4, asked: 2, missed: 3, wrong: 6 }, "the last line with six wrong"), same(b.code, 1, "the exit code with something wrong"), has(b.out, "6 spoon tomorrow", "the output"), a.out.includes("2 cups") ? "a right example is in the output: nobody will read it" : "", existsSync(join(root, \`shop \${folders}\`, "data")) ? "the command test has made data/" : "");
});
await check("the report of a day, for programs and for people", async () => {
  const box = await start(), late = { sent: "2027-01-05T21:30:00Z" }, out = join(root, \`out \${folders}\`), read = name => readFileSync(join(out, name), "utf8");
  await tell(box, "2 cups and 1 tea tomorrow", { from: "0501111111", name: "Sara" }); await tell(box, "2 latte"); await tell(box, "=1+1, \\"no\\"\\n-2; =3;=4;\\"=5 cancel", { id: "p-1", name: "-2+3" }); await tell(box, "9 cups", late); await tell(box, "1 spoon", { sent: "2027-01-04T21:00:00Z", name: "Reem, \\"R\\"" });
  const done = run(["report", box.folder, "2027-01-05", out], { DESK_SECRET: "" }), orders = done.code === 0 ? read("orders.csv") : "", people = done.code === 0 ? read("people.csv") : "", next = run(["report", box.folder, "2027-01-06", join(root, \`next \${folders}\`)]), bad = stops(["report", box.folder, "2027-02-30", out], {}, "2027-02-30", "a day that is not there"), none = run(["report", box.folder, "2026-01-01", join(root, \`none \${folders}\`)]);
  const why = (await tell(box, "=1+1, \\"no\\"\\n-2; =3;=4;\\"=5 cancel", { name: "-2+3" })).why, cell = text => /[",\\n]/.test(text) ? \`"\${text.replaceAll('"', '""')}"\` : text;
  return all(same(done.code, 0, \`the exit code (\${done.err.trim().split("\\n")[0]})\`), same(JSON.parse(done.out.trim().split("\\n").at(-1)), { day: "2027-01-05", automatic: 2, question: 1, person: 1 }, "stdout"), same(orders, "order,day,customer,name,phone,item,pieces,sum\\r\\nMK-7,2027-01-06,K1,Sara,+966501111111,Cup,2,30.00\\r\\nMK-7,2027-01-06,K1,Sara,+966501111111,Green tea,1,30.50\\r\\nMK-9,,,\\"Reem, \\"\\"R\\"\\"\\",+966559999999,Spoon,1,3.33\\r\\n", "orders.csv"),
    same(people, \`\\uFEFFid,name,phone,why,text\\r\\np-1,'-2+3,'+966559999999,\${cell(why)},"'=1+1, ""no""\\n'-2; =3;'=4;'""=5 cancel"\\r\\n\`, "people.csv"), same(JSON.parse(next.out.trim().split("\\n").at(-1)).automatic, 1, "the order after midnight in Riyadh"), bad, same(read("orders.csv"), orders, "orders.csv after a bad day"), same(readdirSync(out).sort(), ["orders.csv", "people.csv"], "the files"), same([none.code, JSON.parse(none.out.trim().split("\\n").at(-1))], [0, { day: "2026-01-01", automatic: 0, question: 0, person: 0 }], "a day without messages"));
});
await check("long and nasty texts are quick, and the log is silent about people", async () => {
  const box = await start(), slow = [];
  for (const [text, what] of [["a".repeat(2001), "2,001 letters"], ["1 x ".repeat(490), "1 x, again and again"], ["0 5".repeat(660), "0 5, again and again"], ["1,".repeat(990), "1, again and again"], ["cup ".repeat(490), "cup, again and again"], ["2 " + "green ".repeat(320), "green, again and again"], ["و ".repeat(990), "and, again and again"], ["× ".repeat(990) + "!", "×, again and again"], ["1" + " ×".repeat(990), "1 × ×"]]) { const began = performance.now(), got = await tell(box, text), ms = performance.now() - began; if (ms > 1000) slow.push(\`\${what}: \${Math.round(ms)} ms\`); if (what.startsWith("2,001") && !(got.way === "person" && got.why.includes("2000"))) return \`2,001 letters: I expected a person and the limit 2000 in why, and found \${show(got).slice(0, 120)}\`; }
  const edge = await tell(box, \`2 cups \${"!".repeat(1993)}\`), signature = sign("x"); await tell(box, "2 spoon for my secret garden", { from: "0501234567", name: "Zubaida" }); await post(box, toMessage("1 cup"), signature); await wait(200);
  const lines = box.out.trim().split("\\n"), json = lines.every(line => { try { return typeof JSON.parse(line) === "object"; } catch { return false; } });
  return all(slow.join(", "), same(edge.way, "automatic", "2,000 letters"), json ? "" : "a line of the log is not JSON", has(box.out, "/messages", "the log"), ...[["Zubaida", "a name"], ["501234567", "a phone"], ["secret garden", "a text"], [signature.slice(-20), "a signature"], [SECRET, "the secret"]].map(([part, what]) => (box.out + box.err).includes(part) ? \`the log shows \${what}\` : ""));
});

for (const child of running) child.kill("SIGKILL");
await wait(200);
try { rmSync(root, { recursive: true, force: true, maxRetries: 5 }); } catch { /* the temp folder is cleaned by the system */ }
console.log(\`\\n\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`.', '`node check.mjs` says `24 of 24`.'),
    B('‏`node desk.mjs test shop` يقول `"wrong":0`، وفي `examples.json` عشرون رسالة حقيقية منك على الأقل.', '`node desk.mjs test shop` says `"wrong":0`, and `examples.json` has at least twenty real messages from you.'),
    B('أرسلت الرسائل بـ`sample.mjs send`، وعرفت قبل كل جواب أي مخرج سيأخذ.', 'You sent the messages with `sample.mjs send`, and knew before each answer which way out it would take.'),
    B('غيّرت اسم صنف وسعره في `shop.json` فقط، وصار الجواب صحيحاً بلا لمس الكود.', 'You changed the name and the price of an item in `shop.json` only, and the answer was right without touching the code.'),
    B('قتلت الخادم بيدك بعد جواب مباشرة، وشغّلته، والرسالة نفسها أعطت `again: true`.', 'You killed the server by hand right after an answer, started it, and the same message gave `again: true`.'),
    B('فتحت `people.csv`، ويستطيع نور أن يرد على كل سطر بلا أن يبحث عن شيء.', 'You opened `people.csv`, and Noor could answer each line without looking for anything.'),
    B('تستطيع أن تقول لهدى، بلا كود، ماذا يحدث حين لا يفهم البرنامج الرسالة.', 'You can tell Huda, without any code, what happens when the program does not understand a message.')
  ],
  solution: B('الحل تسعة ملفات صغيرة، ولكل ملف سؤال واحد:\n\n- **‏`text.mjs`: ما شكل النص الموحّد؟** التنظيف، والمسافة، والهاتف، واللغة.\n- **‏`read.mjs`: ماذا في الرسالة؟** سطور، ويوم، وأسئلة مفتوحة، وشكوك. لا ملفات فيه ولا شبكة.\n- **‏`decide.mjs`: أي مخرج؟** يعدّ الشكوك والأسئلة، ولا يقرأ نصاً بنفسه.\n- **‏`answer.mjs`: كيف نقولها؟** القوالب، والجمع، والحماية من الأسماء الغريبة.\n- **‏`shop.mjs`: هل إعداد المتجر سليم؟** يُسأل مرة، عند التشغيل.\n- **‏`store.mjs` و`server.mjs` و`csv.mjs`:** من الأسابيع الماضية، مع تعديل بسيط.\n- **‏`desk.mjs`:** الأوامر الثلاثة.\n\n**ستة قرارات تستحق النظر:**\n\n1. **الشكوك تُجمع ولا تُرمى.** لا `return` عند أول شك. فنور يرى كل الأسباب معاً، والقرار مكان واحد.\n2. **ما أُخرج يترك سطراً جديداً مكانه.** لو حذفنا الهاتف من وسط الجملة، لالتصق ما قبله بما بعده وصار اسم صنف لم يكتبه أحد.\n3. **تنظيف من خطوتين.** ‏`plain` قد تغيّر الطول، و`fold` لا تغيّره أبداً. فالمكان في النص الموحّد هو المكان نفسه في النص المقروء، ونعيد للزبون كلمته هو: «فطيرة» لا «فطيره».\n4. **كل عدد له جواب.** العدد الذي لم يصر كمية يصير شكاً. هذا السطر وحده يمنع أغلب الأخطاء الصامتة.\n5. **رقم الرسالة يُحجز قبل الحفظ**، في الخطوة نفسها التي يُفحص فيها. فعشر نسخ في لحظة واحدة تنتظر الجواب نفسه.\n6. **القوالب تُعبّأ في مرور واحد.** فالفراغ الذي في اسم الزبون لا يُعبّأ، لأن أحداً لا ينظر إلى النص مرة ثانية.\n\n**وما لا يفعله:** ما ليس فيه عدد ولا صنف يُعدّ كلاماً ويمر. «٢ ديكاف، وكوبين» فيها صنف ثانٍ لا يراه، لأن «كوبين» ليست في أي قائمة. لذلك يعيد الجواب القائمة كاملة أمام الزبون، ولذلك نقيس على رسائل حقيقية. ولا يعرف أن الزبون نفسه أرسل الطلب مرتين برقمين مختلفين. والحفظ في ملف واحد يكفي خادماً واحداً، لا اثنين: هذا عمل قاعدة البيانات في الأسبوع 33.',
        'The solution is nine small files, and each has one question:\n\n- **`text.mjs`: what is the one form of a text?** The cleaning, the distance, the phone and the language.\n- **`read.mjs`: what is in the message?** Lines, a day, open questions and doubts. It has no files and no network.\n- **`decide.mjs`: which way out?** It counts the doubts and the questions, and reads no text itself.\n- **`answer.mjs`: how do we say it?** The templates, the plurals, and a guard against strange names.\n- **`shop.mjs`: is what the shop says sound?** It is asked once, at the start.\n- **`store.mjs`, `server.mjs` and `csv.mjs`:** from the last weeks, with small changes.\n- **`desk.mjs`:** the three commands.\n\n**Six decisions are worth a look:**\n\n1. **Doubts are collected, and not thrown.** There is no `return` at the first one. So Noor sees all reasons together, and the decision is in one place.\n2. **What is taken out leaves a new line in its place.** If we cut a phone out of the middle of a sentence, what stood before it would join what stood after it, and become an item that nobody wrote.\n3. **The cleaning has two steps.** `plain` may change the length, and `fold` never does. So a place in the folded text is the same place in the readable one, and we give the customer back their own word: `فطيرة`, and not `فطيره`.\n4. **Every number has an answer.** One that did not become a quantity becomes a doubt. This line alone stops most of the silent mistakes.\n5. **The id of a message is taken before the saving**, in the same step in which it is looked up. So ten copies in one moment wait for the same answer.\n6. **The templates are filled in one pass.** A gap in the name of a customer is not filled, because nobody looks at the text a second time.\n\n**And what it does not do:** what has neither a number nor an item counts as talk, and passes. `٢ ديكاف، وكوبين` has a second item that it does not see, because the one word for “two mugs” is in no list. That is why the answer shows the customer the whole list again, and why we measure on real messages. It does not know that a customer sent one order twice with two ids. And saving in one file is enough for one server, and not for two: that is work for the database of week 33.'),
  solutionCode: `// ----- desk.mjs -----
// desk.mjs: node desk.mjs serve <shop> | test <shop> | report <shop> <day> <out>
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { toLine } from "./csv.mjs";
import { createDesk } from "./server.mjs";
import { openShop, readJson } from "./shop.mjs";
import { openStore, readEntries } from "./store.mjs";
import { toPhone } from "./text.mjs";

const commands = {
  async serve(folder) {
    const { DESK_SECRET: secret, PORT = "3000" } = process.env;
    if (!secret) throw new Error("DESK_SECRET is missing. Put it into .env");
    const { shop, decide } = await openShop(folder), take = await openStore(folder, { first: shop.first, decide });
    const log = entry => console.log(JSON.stringify({ time: new Date().toISOString(), level: "info", ...entry }));
    const server = createDesk({ take, secret, log });
    await new Promise((ready, fail) => server.once("error", fail).listen(Number(PORT), "127.0.0.1", ready));
    log({ event: "start", port: Number(PORT) });
  },
  async test(folder) {                                                   // what a person read, next to what the program reads
    const { shop, decide } = await openShop(folder), count = { right: 0, asked: 0, missed: 0, wrong: 0 };
    for (const { text, sent, want } of await readJson(join(folder, "examples.json"))) {
      const got = decide({ from: "+966500000000", name: "Example", text, sent }, shop.first), lines = Object.fromEntries(got.lines.map(one => [one.item, one.pieces]));
      const asWanted = got.way !== "automatic" || want.way === "automatic" && got.day === (want.day ?? null) && got.lines.length === Object.keys(want.lines).length && got.lines.every(one => want.lines[one.item] === one.pieces);
      const kind = got.way === want.way && asWanted ? "right" : { automatic: "wrong", question: "asked", person: "missed" }[got.way];
      count[kind] += 1;
      if (kind !== "right") console.log(\`\${kind}: \${JSON.stringify(text)} -> \${got.way} \${JSON.stringify(lines)} \${got.day ?? ""} \${got.why ?? ""}\`.trimEnd());
    }
    console.log(JSON.stringify(count));
    return count.wrong > 0 ? 1 : 0;
  },
  async report(folder, day, out) {
    if (!/^\\d{4}-\\d\\d-\\d\\d$/.test(day) || Number.isNaN(Date.parse(day)) || new Date(day).toISOString().slice(0, 10) !== day) throw new Error(\`“\${day}” is not a day such as 2027-01-05\`);
    const { shop } = await openShop(folder), dayOf = new Intl.DateTimeFormat("en-CA", { timeZone: shop.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    const entries = (await readEntries(folder)).filter(({ message }) => dayOf.format(new Date(message.sent)) === day), count = { day, automatic: 0, question: 0, person: 0 };
    let orders = toLine(["order", "day", "customer", "name", "phone", "item", "pieces", "sum"]), people = \`\\uFEFF\${toLine(["id", "name", "phone", "why", "text"])}\`;
    for (const { message: { id, from, name, text }, result } of entries) {
      count[result.way] += 1;
      if (result.way === "automatic") for (const one of result.lines) orders += toLine([result.order, result.day, result.customer, name, toPhone(from), one.item, one.pieces, (one.sum / 100).toFixed(2)]);
      if (result.way === "person") people += toLine([id, name, toPhone(from), result.why, text], { forExcel: true });
    }
    await mkdir(out, { recursive: true });
    const files = [["orders.csv", orders], ["people.csv", people]].map(([name, text]) => ({ path: join(out, name), text }));
    try {
      for (const { path, text } of files) await writeFile(\`\${path}.part\`, text);
      for (const { path } of files) await rename(\`\${path}.part\`, path);
    } finally { for (const { path } of files) await rm(\`\${path}.part\`, { force: true }); }
    console.log(JSON.stringify(count));
  },
};
const WORDS = { serve: 1, test: 1, report: 3 };
const [command, ...words] = process.argv.slice(2);
try {
  if (!Object.hasOwn(commands, command ?? "") || words.length !== WORDS[command]) throw new Error("node desk.mjs serve <shop> | test <shop> | report <shop> <day> <out>");
  process.exitCode = await commands[command](...words) ?? 0;
} catch (error) {
  console.error(error.code === "EADDRINUSE" ? \`port \${process.env.PORT ?? 3000} is in use: is another desk running?\` : error.message);
  process.exitCode = 2;
}

// ----- text.mjs -----
// text.mjs: one form for texts, and how far apart two of them are
const GHOSTS = /[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g;       // direction marks, and spaces without a width

// plain() may change the length. fold() never does: so a place in the folded text is the same place in the plain one
export const plain = text => text.normalize("NFKC").replace(GHOSTS, "").replace(/[\\p{Mn}\\u0640]/gu, "").replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",");
export const fold = text => text.replace(/[أإآٱ]/g, "ا").replace(/[ىی]/g, "ي").replace(/ة/g, "ه").replace(/ک/g, "ك").replace(/\\p{Lu}/gu, c => { const small = c.toLowerCase(); return small.length === c.length ? small : c; });
export const key = text => fold(plain(text)).replace(/\\s+/g, " ").trim();

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
export const apart = (a, b) => distance(a, b) / Math.max(a.length, b.length, 1);      // 0: the same. 1: nothing in common

export function toPhone(text) {                                          // +9665… or another country with its plus. Otherwise null
  const bare = plain(text).replace(/[\\s().-]/g, ""), saudi = bare.match(/^(?:\\+966|00966|966|0)(5\\d{8})$/);
  if (saudi) return \`+966\${saudi[1]}\`;
  return /^\\+(?!966)[1-9]\\d{7,14}$/.test(bare) ? bare : null;
}
export const languageOf = text => (text.match(/\\p{Script=Arabic}/gu) ?? []).length > (text.match(/\\p{Script=Latin}/gu) ?? []).length ? "ar" : "en";

// ----- read.mjs -----
// read.mjs: from a text to lines, a day, open questions and doubts. Without files and without a network
import { apart, fold, key, plain } from "./text.mjs";

const LONGEST = 2000, L = "(?<![\\\\p{L}\\\\p{N}])", R = "(?![\\\\p{L}\\\\p{N}])";   // the edges of a word, in every language
const anyOf = list => list.length === 0 ? "(?!)" : list.map(key).sort((a, b) => b.length - a.length).map(one => RegExp.escape(one)).join("|");
const MONTHS = ["january|jan|يناير", "february|feb|فبراير", "march|mar|مارس", "april|apr|ابريل", "may|مايو", "june|jun|يونيو", "july|jul|يوليو", "august|aug|اغسطس", "september|sep|سبتمبر", "october|oct|اكتوبر", "november|nov|نوفمبر", "december|dec|ديسمبر"];
const NO_ITEMS = [                                                       // numbers that are no pieces: they go out first
  /https?:\\S+/g,
  /(?<![\\p{L}\\d+])(?:\\+966|00966|0)[ -]?5\\d(?:[ -]?\\d){7}(?!\\d)/gu,      // a phone
  /(?<![\\p{L}\\d])mk-?\\d+(?!\\d)/gu,                                       // an order of ours
  /(?<![\\p{L}\\d,.])\\d[\\d,.]* ?(?:sar|sr|\\u20C1|ر\\.س|ريالات|ريالا|ريال)(?!\\p{L})|(?<!\\p{L})(?:sar|sr|\\u20C1) ?\\d[\\d,.]*/gu,
];
const real = (y, m, d) => { const day = [y, String(m).padStart(2, "0"), String(d).padStart(2, "0")].join("-"), date = new Date(\`\${day}T00:00:00Z\`); return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day ? day : null; };
const later = (day, n) => new Date(Date.parse(\`\${day}T00:00:00Z\`) + n * 86_400_000).toISOString().slice(0, 10);

function takeDays(text, today) {                                         // the text without its days, and all days that it may mean
  const days = new Set(), doubts = [], year = Number(today.slice(0, 4));
  const note = (said, ...may) => { const good = may.filter(Boolean); if (good.length === 0) doubts.push(\`“\${said}” is not a day\`); good.forEach(day => days.add(day)); return "\\n"; };
  text = text.replace(/(?<![\\d/-])(\\d{4})-(\\d{1,2})-(\\d{1,2})(?![\\d/-])/g, (said, y, m, d) => note(said, real(y, m, d)))
    .replace(/(?<![\\d/-])(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})(?![\\d/-])/g, (said, a, b, y) => note(said, real(y, b, a), real(y, a, b)));
  for (const [i, names] of MONTHS.entries()) text = text.replace(new RegExp(\`(?<![\\\\d.,/-])(\\\\d{1,2}) (?:\${names})\${R}\`, "gu"), (said, d) => note(said, [year, year + 1].map(y => real(y, i + 1, d)).find(day => day && day >= today)));
  text = text.replace(/(?<!\\p{L})(?:tomorrow|غدا|بكره)(?!\\p{L})/gu, said => note(said, later(today, 1))).replace(/(?<!\\p{L})(?:today|اليوم)(?!\\p{L})/gu, said => note(said, today));
  return { text, days: [...days].sort(), doubts };
}

export function createReader({ items, units, small, polite, numbers, person, limits }) {
  const names = items.map(item => ({ item, keys: [item.en, item.ar, ...item.names].map(key) })), all = names.flatMap(one => one.keys), count = new Map(Object.entries(numbers).map(([word, n]) => [key(word), n]));
  const NUMBER = \`(?:\\\\d[\\\\d.,/:-]*|(?:\${anyOf([...count.keys()])})\${R})\`, NAME = \`(?:\${anyOf(all)})\${R}\`, UNITS = \`(?: *(?:\${anyOf(units)})\${R})*\`;
  const POLITE = new RegExp(\`\${L}(?:\${anyOf(polite)})\${R}\`, "gu"), PERSON = new RegExp(\`\${L}(?:\${anyOf(person)})\${R}\`, "gu"), KNOWN = new RegExp(\`\${L}(?<name>\${NAME})\`, "gu");
  const PARTS = new RegExp(\`[\\\\n،;؛+&!?؟]|,(?!\\\\d)|(?<!\\\\d),|\\\\.(?=\\\\s|$)|\${L}and\${R}|\${L}و ?(?=\${NUMBER}|\${NAME})|(?<=\\\\p{L}) +(?=\${NUMBER} *\\\\P{N})\`, "u");
  const FIRST = new RegExp(\`\${L}(?<n>\${NUMBER})\${UNITS} *(?<typed>\\\\p{L}.*)$\`, "u"), SMALL = new RegExp(\`(?: +(?:\${anyOf(small)}))+$\`, "u"), LAST = new RegExp(\`\${L}(?<typed>\${NAME}) *[:x×]? *(?<n>\${NUMBER})\${UNITS}[^\\\\p{L}\\\\p{N}]*$\`, "u"), ANY = new RegExp(\`\${L}\${NUMBER}|\\\\d+\`, "u");

  const howMany = said => { const bare = said.replace(/[.,/:-]+$/, ""); return count.get(bare) ?? (/^\\d{1,3}$/.test(bare) ? Number(bare) : 0); };
  function match(typed) {                                                // { item }, or { choices }
    const same = names.find(one => one.keys.includes(typed)); if (same) return { item: same.item };
    const near = names.map(one => ({ item: one.item, far: Math.min(...one.keys.map(name => apart(typed, name))) })).sort((a, b) => a.far - b.far);
    if (typed.length > 4 && near[0].far <= limits.apart && (near[1]?.far ?? 1) - near[0].far >= limits.clear) return { item: near[0].item };
    const some = near.filter(one => one.far <= 0.5).slice(0, 3);
    return { choices: (some.length > 0 ? some : names).map(one => one.item) };
  }

  return function read(original, today) {
    const lines = [], open = [], doubts = [];
    if (original.length > LONGEST) return { lines, open, doubts: [\`longer than \${LONGEST} letters\`], day: null };
    const shown = plain(original), whole = fold(shown), asTyped = text => { const at = whole.indexOf(text); return at < 0 ? text : shown.slice(at, at + text.length); };
    for (const word of new Set(whole.match(PERSON))) doubts.push(\`the word “\${asTyped(word)}”\`);

    const dated = takeDays(NO_ITEMS.reduce((text, re) => text.replace(re, "\\n"), whole), today), [day = null, other] = dated.days;
    doubts.push(...dated.doubts);
    if (other) open.push({ kind: "day", choices: dated.days }); else if (day && day < today) doubts.push(\`the day \${day} has passed\`);

    for (const part of dated.text.replace(POLITE, "\\n").split(PARTS)) {
      const text = part.trim(), found = text.match(LAST) ?? text.match(FIRST), { n, typed } = found?.groups ?? {}, left = (found ? text.slice(0, found.index) : text).match(ANY);
      if (left) doubts.push(\`the number \${left[0]}\`);                    // no number is passed over in silence
      if (n) {
        const pieces = howMany(n), name = typed.replace(/[^\\p{L}\\p{N}]+$/u, "").replace(SMALL, ""), { item, choices } = match(name);
        if (pieces === 0) doubts.push(\`the number \${n}\`);
        else if (item) lines.push({ item, pieces });
        else open.push({ kind: "item", typed: asTyped(name), choices });
      } else if (!left && text !== "") {
        const { item } = match(text), here = item ? [item] : [...new Set([...text.matchAll(KNOWN)].map(one => match(one.groups.name).item))];
        for (const one of here) open.push({ kind: "count", item: one });
      }
    }
    const got = lines.map(one => one.item);
    for (const item of new Set(got.filter((one, i) => got.indexOf(one) !== i))) doubts.push(\`\${item.en} twice\`);      // was it meant to be more, or something else?
    return { lines, open, doubts, day: other ? null : day };
  };
}

// ----- decide.mjs -----
// decide.mjs: three ways out. Automatic when all is sure, one question when one thing is open, and a person for the rest
import { fill } from "./answer.mjs";
import { apart, key, languageOf, toPhone } from "./text.mjs";

const sar = halalas => (halalas / 100).toFixed(2);
const wordsOf = name => key(name).split(/[^\\p{L}]+/u).filter(Boolean);
function alike(a, b) {                                                   // each word of the shorter name is, or nearly is, in the longer one
  const [few, many] = [wordsOf(a), wordsOf(b)].sort((x, y) => x.length - y.length);
  return few.length > 0 && few.every(word => many.some(other => apart(word, other) <= 0.25));
}

export function createDecider({ shop, customers, read }) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: shop.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const byPhone = Map.groupBy(customers, one => one.phone);

  function whoIs(phone, name) {
    const known = byPhone.get(phone) ?? [], same = known.filter(one => one.names.some(other => alike(other, name)));
    return known.length === 0 ? { customer: null } : same.length === 1 ? { customer: same[0].id } : { customer: null, doubt: "the phone of a customer, and another name" };
  }
  return function decide({ from, name, text, sent }, order) {
    const { lines, open, doubts, day } = read(text, today.format(new Date(sent))), { customer, doubt } = whoIs(toPhone(from), name), language = languageOf(text);
    const total = lines.reduce((sum, one) => sum + one.pieces * one.item.price, 0), pieces = lines.reduce((sum, one) => sum + one.pieces, 0);
    const result = (way, more) => ({ way, order: null, text: null, why: null, customer, day, lines: lines.map(one => ({ item: one.item.en, pieces: one.pieces, sum: one.pieces * one.item.price })), total, ...more });
    const say = (template, values) => fill(shop, language, template, { name, ...values });

    const reasons = [...doubts, ...(doubt ? [doubt] : []), ...(pieces > shop.limits.pieces ? [\`\${pieces} pieces\`] : []), ...(open.length > 1 ? [\`\${open.length} open questions\`] : []), ...(lines.length + open.length + doubts.length === 0 ? ["no order in it"] : [])];
    try {
      if (reasons.length > 0) return result("person", { why: reasons.join("; ") });
      if (open.length === 1) {
        const { kind, typed, item, choices } = open[0];
        if (kind === "day") return result("question", { text: say("day", { choices: choices.join(language === "ar" ? " أو " : " or ") }) });
        if (kind === "count") return result("question", { text: say("count", { item: item[language] }) });
        return result("question", { text: say("item", { typed, choices: choices.map(one => one[language]).join(language === "ar" ? "، " : ", ") }) });
      }
      const values = { order: \`MK-\${order}\`, lines: lines.map(one => \`\${one.pieces} × \${one.item[language]}\`).join(language === "ar" ? "، " : ", "), pieces, total: sar(total) };
      return result("automatic", { order: \`MK-\${order}\`, text: day ? say("orderDay", { ...values, day }) : say("order", values) });
    } catch (error) { return result("person", { why: error.message }); }       // the template said no: a link in the name, for example
  };
}

// ----- answer.mjs -----
// answer.mjs: a text from a template, or no text at all
import { plain } from "./text.mjs";

const GAP = /\\{(\\w+)\\}/g, LINK = /https?:|www\\.|[\\p{L}\\d-]+\\.\\p{L}{2,}/iu;
const bare = text => plain(text).replace(/\\p{Cf}/gu, "").replaceAll("。", ".");      // every sign that nobody sees, and the dot that some programs take for one
export const GAPS = { order: ["name", "order", "lines", "pieces", "total"], orderDay: ["name", "order", "lines", "pieces", "total", "day"], item: ["name", "typed", "choices"], count: ["name", "item"], day: ["name", "choices"] };
export const gapsOf = template => [...new Set([...template.matchAll(GAP)].map(one => one[1]))];

export function fill({ templates, pieces }, language, name, values) {
  for (const gap of ["name", "typed"]) if (LINK.test(bare(values[gap] ?? ""))) throw new Error(\`a link in the \${gap}\`);      // the two that a stranger wrote
  const word = n => (pieces[language][new Intl.PluralRules(language).select(n)] ?? pieces[language].other).replace("#", n);
  const short = text => [...text.replace(/\\s+/g, " ").trim()].slice(0, 40).join("");
  return templates[language][name].replace(GAP, (all, gap) => gap === "pieces" ? word(values.pieces) : gap === "name" || gap === "typed" ? short(values[gap]) : values[gap]);
}

// ----- shop.mjs -----
// shop.mjs: what the shop says about itself. A mistake in it is found at the start, and not by a customer
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { GAPS, gapsOf } from "./answer.mjs";
import { rowsOf } from "./csv.mjs";
import { createDecider } from "./decide.mjs";
import { createReader } from "./read.mjs";
import { key, toPhone } from "./text.mjs";

export async function readJson(path) {
  const text = await readFile(path, "utf8").catch(error => { throw new Error(\`\${path}: \${error.code === "ENOENT" ? "there is no such file" : error.message}\`); });
  try { return JSON.parse(text); } catch { throw new Error(\`\${path}: this is not JSON\`); }
}
function check({ items, templates }) {
  const owner = new Map();
  for (const item of items) for (const name of [item.en, item.ar, ...item.names].map(key)) {
    if ((owner.get(name) ?? item) !== item) throw new Error(\`shop.json: “\${name}” is a name of \${owner.get(name).en} and of \${item.en}\`);
    owner.set(name, item);
  }
  for (const language of ["en", "ar"]) for (const [name, gaps] of Object.entries(GAPS)) {
    const has = gapsOf(templates?.[language]?.[name] ?? ""), wrong = [...gaps.filter(gap => !has.includes(gap)), ...has.filter(gap => !gaps.includes(gap))];
    if (wrong.length > 0) throw new Error(\`shop.json: the template \${language}.\${name}: look at \${wrong.map(gap => \`{\${gap}}\`).join(", ")}\`);
  }
}
async function readCustomers(path) {
  const customers = [];
  let header;
  for await (const { fields } of rowsOf(path, { separator: "," })) {
    if (!header) { header = fields; continue; }
    const one = Object.fromEntries(header.map((name, i) => [name, fields[i] ?? ""])), phone = toPhone(one.phone);
    if (phone) customers.push({ id: one.id, phone, names: [one.name, one.arabic].filter(Boolean) });      // without a phone nobody can be known again
  }
  return customers;
}
export async function openShop(folder) {
  const shop = await readJson(join(folder, "shop.json"));
  check(shop);
  const customers = await readCustomers(join(folder, "customers.csv"));
  return { shop, decide: createDecider({ shop, customers, read: createReader(shop) }) };
}

// ----- store.mjs -----
// store.mjs: each message with its decision, one a line. First on the disk, and then the answer
import { mkdir, open, readFile } from "node:fs/promises";
import { join } from "node:path";

const fileOf = folder => join(folder, "data", "desk.jsonl");
export async function readEntries(folder) {
  const text = await readFile(fileOf(folder), "utf8").catch(error => { if (error.code === "ENOENT") return ""; throw error; });
  return text.split("\\n").flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });      // half a line: it was never answered
}
export async function openStore(folder, { first, decide }) {
  const seen = new Map(), print = ({ id, from, name, text, sent }) => JSON.stringify([id, from, name, text, sent]);
  let next = first, writing = Promise.resolve();
  for (const { message, result } of await readEntries(folder)) {
    seen.set(message.id, { print: print(message), saved: Promise.resolve(result) });
    if (result.order) next = Math.max(next, Number(result.order.slice(3)) + 1);
  }
  await mkdir(join(folder, "data"), { recursive: true });
  const file = await open(fileOf(folder), "a");

  return async message => {                                              // { result, again }. undefined: this id belongs to another message
    const before = seen.get(message.id);
    if (before) return before.print === print(message) ? { result: await before.saved, again: true } : undefined;
    const result = decide(message, next);
    if (result.order) next += 1;
    const saved = writing.then(async () => { await file.appendFile(\`\\n\${JSON.stringify({ message, result })}\`); await file.datasync(); return result; });
    writing = saved.catch(() => {});
    seen.set(message.id, { print: print(message), saved });              // at once: the same message may be on its way again
    saved.catch(() => seen.delete(message.id));
    return { result: await saved, again: false };
  };
}

// ----- server.mjs -----
// server.mjs: one door for messages. Who has not signed does not come in
import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { toPhone } from "./text.mjs";

const LARGEST = 20_000, fault = (status, error, more) => Object.assign(new Error(error), { status, more });
function isSigned(raw, header, secret) {                                 // as in week eighteen
  const parts = (header ?? "").split(",").map(part => part.trim()), t = parts.find(part => part.startsWith("t="))?.slice(2);
  if (!t || !(Math.abs(Date.now() / 1000 - Number(t)) <= 300)) return false;
  const want = Buffer.from(createHmac("sha256", secret).update(\`\${t}.\`).update(raw).digest("hex"));
  return parts.some(part => { const got = Buffer.from(part.slice(3)); return part.startsWith("v1=") && got.length === want.length && timingSafeEqual(got, want); });
}
async function readBody(req) {
  const parts = []; let size = 0;
  for await (const part of req.iterator({ destroyOnReturn: false })) { size += part.length; if (size > LARGEST) throw fault(413, \`larger than \${LARGEST} bytes\`); parts.push(part); }
  return Buffer.concat(parts);
}
function toMessage(raw) {
  let body; try { body = JSON.parse(raw.toString("utf8")); } catch { throw fault(400, "this is not JSON"); }
  const { id, from, name, text, sent } = body ?? {}, filled = (value, most) => typeof value === "string" && value.trim() !== "" && value.length <= most;
  const good = { id: filled(id, 200), from: filled(from, 40) && toPhone(from) !== null, name: filled(name, 200), text: filled(text, Infinity), sent: typeof sent === "string" && /^\\d{4}-\\d\\d-\\d\\dT[\\d:.]+Z$/.test(sent) && !Number.isNaN(Date.parse(sent)) };
  const fields = Object.keys(good).filter(field => !good[field]);
  if (fields.length > 0) throw fault(422, "the message has faults", { fields });
  return { id, from, name, text, sent };
}
export function createDesk({ take, secret, log }) {
  return createServer(async (req, res) => {
    const path = req.url.split("?")[0], began = performance.now(), note = {};
    const send = (status, body, headers = {}) => { res.writeHead(status, { "content-type": "application/json; charset=utf-8", ...headers }); res.end(JSON.stringify(body)); log({ method: req.method, path, status, ms: Math.round(performance.now() - began), ...note }); };
    try {
      const method = { "/health": "GET", "/messages": "POST" }[path];
      if (!method) throw fault(404, "there is nothing at this address");
      if (req.method !== method) return send(405, { error: \`no \${req.method} here\` }, { allow: method });
      if (path === "/health") return send(200, { ok: true });
      const raw = await readBody(req);
      if (!isSigned(raw, req.headers["x-signature"], secret)) throw fault(401, "the signature is not right");
      const message = toMessage(raw), taken = await take(message);
      if (!taken) throw fault(422, "this id was used for another message", { fields: ["id"] });
      Object.assign(note, { id: message.id, way: taken.result.way, again: taken.again });
      send(200, { id: message.id, again: taken.again, ...taken.result });
    } catch (error) {
      if (!error.status) log({ level: "error", path, message: error.message, stack: error.stack });
      if (!res.headersSent) send(error.status ?? 500, { error: error.status ? error.message : "something went wrong", ...error.more }, req.complete ? {} : { connection: "close" });
    }
  });
}

// ----- csv.mjs -----
// csv.mjs: a CSV of any size, row by row, and the way back
import { createReadStream } from "node:fs";

export async function* rowsOf(path, { separator, encoding = "utf-8" }) {  // gives { line, fields }: the line where the row begins
  const decoder = new TextDecoder(encoding, { fatal: true });
  let row = [], field = "", quoted = false, mark = false, line = 1, start = 1, first = true;
  function* walk(text) {
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      if (c === "\\n") line += 1;
      if (mark) { mark = false; if (c === '"') { field += '"'; continue; } quoted = false; }
      if (quoted) { if (c === '"') mark = true; else field += c; }
      else if (c === '"' && field === "") quoted = true;
      else if (c === separator) { row.push(field); field = ""; }
      else if (c === "\\n") { yield* end(); start = line; }
      else if (c !== "\\r") field += c;
    }
  }
  function* end() {
    row.push(field);
    const message = first && row[0].startsWith("sep=");                 // a word to Excel, and no row
    if (!message && row.some(one => one.trim() !== "")) yield { line: start, fields: row };
    first = false; row = []; field = "";
  }
  for await (const chunk of createReadStream(path)) yield* walk(decoder.decode(chunk, { stream: true }));
  yield* walk(decoder.decode());
  if (quoted && !mark) throw new Error("it ends inside quotes: it was cut off");
  if (field !== "" || row.length > 0) yield* end();
}
export function toLine(values, { forExcel = false } = {}) {
  return \`\${values.map(value => {
    let text = String(value ?? "");
    if (forExcel && typeof value === "string") text = text.replace(/(^|[;\\t\\r\\n])(?="*[=+@\\t\\r-])/g, "$1'");      // no formulas of others. In some countries Excel cuts at a ; too, and drops a " behind it
    return [",", '"', "\\n", "\\r"].some(c => text.includes(c)) ? \`"\${text.replaceAll('"', '""')}"\` : text;
  }).join(",")}\\r\\n\`;
}`,
  pitfalls: [
    B('تأخذ أول عدد في الرسالة على أنه الكمية. يكتب الزبون هاتفه أولاً، فيصير الطلب خمسمئة مليون كيس.', 'Taking the first number in the message as the quantity. The customer writes the phone first, and orders five hundred million bags.'),
    B('تنظّف الرسالة وتنسى أسماء الأصناف. «خلطه» لا تساوي «خلطة»، وكل طلب عربي يصير سؤالاً.', 'Cleaning the message and forgetting the names of the items. `خلطه` is not `خلطة`, and every Arabic order becomes a question.'),
    B('‏`\\b` حول كلمة عربية: لا يجدها أبداً، بلا أي خطأ. استعمل حدوداً من `\\p{L}` مع `u`.', 'A `\\b` around an Arabic word: it never finds it, and there is no error. Use edges of `\\p{L}` with a `u`.'),
    B('ترفع حد التشابه حتى تمر رسالة واحدة. ومعها تمر `decal` وخطآن لم ترهما. قس على كل الأمثلة قبل أن تغيّره.', 'Raising the limit of likeness until one message passes. With it pass `decal` and two mistakes that you did not see. Measure on all examples before you change it.'),
    B('‏«غداً» من ساعة الخادم. الرسالة أُرسلت قبل منتصف الليل وقُرئت بعده، فيصل الطلب متأخراً يوماً.', 'Counting “tomorrow” from the clock of the server. The message was sent before midnight and read after it, and the order comes a day late.'),
    B('ترسل تأكيداً لما فهمته وتسكت عن الباقي. الزبون ينتظر طلباً كاملاً، ويعرف الحقيقة عند الباب.', 'Confirming what you understood, and saying nothing about the rest. The customer waits for a whole order, and learns the truth at the door.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));\n```', 'What is printed?\n\n```js\nconsole.log(/^\\d{3}$/.test("1234"), /\\d{3}/.test("1234"));\n```'), ['false true'], B('بلا `^` و`$` يكفي أن يكون الشكل في مكان ما من النص.', 'Without `^` and `$` it is enough that the form is somewhere in the text.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst m = "3 x decaf".match(/^(?<n>\\d+) x (?<item>.+)$/);\nconsole.log(m.groups.item, Number(m.groups.n) + 1);\n```', 'What is printed?\n\n```js\nconst m = "3 x decaf".match(/^(?<n>\\d+) x (?<item>.+)$/);\nconsole.log(m.groups.item, Number(m.groups.n) + 1);\n```'), ['decaf 4'], B('القطعة نص دائماً، فحوّلها قبل أن تجمع بها.', 'A piece is always a text, so turn it into a number before you add to it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("[a] and [b]".match(/\\[.+\\]/)[0].length);\n```', 'What is printed?\n\n```js\nconsole.log("[a] and [b]".match(/\\[.+\\]/)[0].length);\n```'), ['11'], B('‏`.+` طماعة: أخذت من أول قوس إلى آخر قوس في السطر.', '`.+` is greedy: it took everything from the first bracket to the last one.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("2 decaf, 3 mugs, 10 cups".match(/\\d+/g).length);\n```', 'What is printed?\n\n```js\nconsole.log("2 decaf, 3 mugs, 10 cups".match(/\\d+/g).length);\n```'), ['3'], B('مع `g` تأتي كل المطابقات في قائمة، و`10` مطابقة واحدة.', 'With a `g` all matches come in a list, and the `10` is a single match.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("2027-01-05".replace(/(\\d+)-(\\d+)-(\\d+)/, "$3/$2/$1"));\n```', 'What is printed?\n\n```js\nconsole.log("2027-01-05".replace(/(\\d+)-(\\d+)-(\\d+)/, "$3/$2/$1"));\n```'), ['05/01/2027'], B('‏`$1` هي القطعة الأولى كما جاءت، والأصفار تبقى لأنها نص.', '`$1` is the first piece as it came, and the zeros stay because it is a text.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log("+966500000000".replace(/\\D/g, "").length);\n```', 'What is printed?\n\n```js\nconsole.log("+966500000000".replace(/\\D/g, "").length);\n```'), ['12'], B('‏`\\D` هي كل ما ليس رقماً، وهنا علامة الجمع وحدها.', '`\\D` is everything that is not a digit, and here that is only the plus.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst typed = "3.5";\nconsole.log(/^\\d+$/.test(typed), Number(typed) > 0);\n```', 'What is printed?\n\n```js\nconst typed = "3.5";\nconsole.log(/^\\d+$/.test(typed), Number(typed) > 0);\n```'), ['false true'], B('‏`Number` تقبل الكسر بلا كلام. والنمط يقول إن المطلوب عدد صحيح.', '`Number` takes the decimals without a word. The pattern says that a whole number is wanted.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst a = "\\u0623", b = "\\u0627\\u0654";\nconsole.log(a === b, a === b.normalize("NFC"));\n```', 'What is printed?\n\n```js\nconst a = "\\u0623", b = "\\u0627\\u0654";\nconsole.log(a === b, a === b.normalize("NFC"));\n```'), ['false true'], B('الهمزة جاءت مرة مع الألف في حرف، ومرة في حرف وحدها.', 'Once the hamza came in one letter with the alef, and once as a letter by itself.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst seen = new Map([["m-1", "MK-7"]]);\nlet next = 8;\nfor (const id of ["m-1", "m-2", "m-2"]) if (!seen.has(id)) seen.set(id, `MK-${next++}`);\nconsole.log(next);\n```', 'What is printed?\n\n```js\nconst seen = new Map([["m-1", "MK-7"]]);\nlet next = 8;\nfor (const id of ["m-1", "m-2", "m-2"]) if (!seen.has(id)) seen.set(id, `MK-${next++}`);\nconsole.log(next);\n```'), ['9'], B('رسالة جديدة واحدة فقط أخذت رقماً. والتكرار لا يأخذ شيئاً.', 'Only one new message took a number. And a repeated one takes nothing.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst doubts = ["the number 2.5"], open = ["day"];\nconsole.log(doubts.length > 0 ? "person" : open.length === 1 ? "question" : "automatic");\n```', 'What is printed?\n\n```js\nconst doubts = ["the number 2.5"], open = ["day"];\nconsole.log(doubts.length > 0 ? "person" : open.length === 1 ? "question" : "automatic");\n```'), ['person'], B('الشك يُسأل عنه أولاً. فلا فائدة من سؤال الزبون عن اليوم والعدد غير مفهوم.', 'Doubts come first. It is no use to ask the customer about the day while a number is not understood.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" });\nconsole.log(day.format(new Date("2027-01-05T21:30:00Z")));\n```', 'What is printed?\n\n```js\nconst day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" });\nconsole.log(day.format(new Date("2027-01-05T21:30:00Z")));\n```'), ['2027-01-06'], B('في الرياض ثلاث ساعات زيادة، فقد بدأ اليوم التالي.', 'Riyadh is three hours ahead, so the next day has already begun there.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "Hi {name}".replace("{name}", () => "$& and {total}");\nconsole.log(text);\n```', 'What is printed?\n\n```js\nconst text = "Hi {name}".replace("{name}", () => "$& and {total}");\nconsole.log(text);\n```'), ['Hi $& and {total}'], B('مع دالة يدخل النص كما هو. ومع نص عادي، لـ`$&` معنى خاص.', 'With a function the text goes in as it is. In a plain text, `$&` has a meaning of its own.'), {}),
    T(B('أي علامة بعد النمط تجعل الحروف الكبيرة والصغيرة سواء؟', 'Which flag after a pattern makes capital and small letters alike?'), ['i', '/i'], B('أما العربية فلا حروف كبيرة فيها، وتوحيدها عمل آخر.', 'Arabic has no capital letters, and making its forms one is another piece of work.'), {}),
    T(B('أكمل: أي حرف من أي لغة، مع العلامة `u`: ‏`\\p{____}`', 'Complete the pattern for any letter of any language, with the flag `u`: `\\p{____}`'), ['L', 'Letter'], B('و`N` للأرقام، و`Mn` للتشكيل الذي فوق الحروف.', 'And `N` is for digits, and `Mn` for the marks that stand above letters.'), {}),
    T(B('أي دالة جاهزة تجعل نصاً كتبه إنسان آمناً داخل `new RegExp(…)`؟ اكتب اسمها الكامل.', 'Which ready function makes a text that a person wrote safe inside `new RegExp(…)`? Write its full name.'), ['RegExp.escape', 'RegExp.escape()'], B('بدونها تصير النقطة «أي حرف»، والقوس خطأ يوقف البرنامج.', 'Without it a dot becomes “any letter”, and a bracket is an error that stops the program.'), {}),
    Q(B('تفحص رمزاً من أربعة أرقام بـ`/\\d{4}/`. ماذا يمر وهو خطأ؟', 'You check a code of four digits with `/\\d{4}/`. What gets through though it is wrong?'), [
      B('`12345`', '`12345`'),
      B('`123`', '`123`'),
      B('`12 4`', '`12 4`'),
      B('`abcd`', '`abcd`')
    ], B('أربعة منها تكفي النمط. و`^…$` تقول: هذا كل شيء.', 'Four of them are enough for the pattern. And `^…$` says that this is all.')),
    Q(B('لماذا نضع الاسم الأطول أولاً في `house blend|house`؟', 'Why does the longer name come first in `house blend|house`?'), [
      B('تُؤخذ أول مطابقة', 'the first match is taken'),
      B('الأطول أسرع في البحث', 'a longer one is faster to find'),
      B('الترتيب للقارئ فقط', 'the order is only for the reader'),
      B('القصير لا يعمل وحده أبداً', 'a short one never works by itself')
    ], B('مع `house|house blend` تُؤخذ `house`، ويبقى `blend` كلمة غريبة.', 'With `house|house blend` it takes `house`, and the `blend` is left over as a strange word.')),
    Q(B('صنف اسمه `choc (dark)` أدخلته في نمط كما هو. ماذا يحدث؟', 'An item is called `choc (dark)`, and you put it into a pattern as it is. What happens?'), [
      B('لا يجد اسمه أبداً', 'its own name is never found'),
      B('يجده مرتين', 'it is found two times'),
      B('يعمل كما تتوقع', 'it works as you expect'),
      B('تصير الحروف كبيرة', 'its letters become capitals')
    ], B('القوسان صارا مجموعة، فالنمط يبحث عن `choc dark`. و`RegExp.escape` تحمي الاسم.', 'The brackets became a group, so the pattern looks for `choc dark`. And `RegExp.escape` protects the name.')),
    Q(B('تريد العدد الذي بعده `SAR` بلا أن تأخذ الكلمة. ما الأداة؟', 'You want the number before `SAR`, without taking the word. What is the tool?'), [
      B('‏`(?=…)` بعد العدد', 'a `(?=…)` after the number'),
      B('‏`(?<n>…)` حول الكلمة', 'a `(?<n>…)` around the word'),
      B('‏`^` قبل العدد', 'a `^` before the number'),
      B('‏`g` في آخر النمط', 'a `g` after the pattern')
    ], B('تنظر إلى ما بعد المكان، ولا تجعله جزءاً من المطابقة.', 'It looks at what comes after the place, and does not make it a part of the match.')),
    Q(B('ما الفرق بين `match` مع `g` و`matchAll`؟', 'How does `match` with a `g` differ from `matchAll`?'), [
      B('‏`matchAll` تعطي القطع أيضاً', '`matchAll` gives pieces too'),
      B('‏`matchAll` لا تحتاج إلى `g`', '`matchAll` does not need a `g`'),
      B('‏`match` تقبل العربية وحدها', 'only `match` takes Arabic'),
      B('لا فرق بينهما', 'there is none at all')
    ], B('‏`match` مع `g` تعطي النصوص فقط، بلا `groups` وبلا مكان.', 'A `match` with a `g` gives only the texts, without `groups` and without a place.')),
    Q(B('الاسم في قاعدة البيانات «فاطمة»، والزبون كتب «فاطمه». أين تصلح؟', 'The name in the database is `فاطمة`, and the customer wrote `فاطمه`. Where do you repair it?'), [
      B('في مفتاح المقارنة', 'in the key for comparing'),
      B('في قاعدة البيانات', 'in the database itself'),
      B('في رسالة الزبون المحفوظة', 'in the stored message'),
      B('في الخط الذي يعرضها', 'in the font that shows it')
    ], B('الاسم ملك صاحبه ويبقى كما كتبه. والمفتاح صورة ثانية لا يراها أحد.', 'A name belongs to its owner and stays as it was written. The key is a second picture that nobody sees.')),
    Q(B('لماذا خطوة `fold` في الحل لا تغيّر طول النص أبداً؟', 'Why does the step `fold` in the solution never change the length of the text?'), [
      B('ليبقى كل مكان كما هو', 'so each place stays the same'),
      B('لأن العربية لا تقبل ذلك', 'because Arabic does not allow it'),
      B('لتوفير الذاكرة', 'to save some memory'),
      B('لأن القرص محدود', 'because the disk is limited')
    ], B('نجد الكلمة في النص الموحّد، ثم نقطعها من المقروء بالمكان نفسه.', 'We find the word in the folded text, and then cut it out of the readable one at the same place.')),
    Q(B('«3 قطع» و«11 قطعة» و«قطعتان». من يختار الشكل؟', 'English has two plural forms, and Arabic has up to six. Who chooses the right one?'), [
      B('`Intl.PluralRules`', '`Intl.PluralRules`'),
      B('`Intl.Collator`', '`Intl.Collator`'),
      B('`String.normalize`', '`String.normalize`'),
      B('`Intl.Segmenter`', '`Intl.Segmenter`')
    ], B('تعطيه العدد فيقول `few` أو `many`، والكلمات نفسها من ملفك.', 'You give it a number and it says `few` or `many`. The words themselves come from your file.')),
    Q(B('تقص اسماً طويلاً عند 40، وفي آخره وجه ضاحك. لماذا `[...name]` لا `name.slice`؟', 'You cut a long name at 40, and there is a smiling face at the end. Why `[...name]`, and not `name.slice`?'), [
      B('‏`slice` قد تقص الوجه نصفين', '`slice` may cut the face in two'),
      B('‏`slice` لا تعمل مع العربية', '`slice` does not work with Arabic'),
      B('‏`[...name]` أسرع', '`[...name]` is faster'),
      B('‏`slice` تغيّر الاسم الأصلي', '`slice` changes the original')
    ], B('الوجه مكانان في النص. ونصفه يظهر مربعاً فارغاً في رسالة الزبون.', 'A face takes two places in a text. Half of it shows as an empty box in the message to the customer.')),
    Q(B('«٢ ديكاف، جوالي 0500000000، المجموع ٢٠٠ ريال». بماذا تبدأ؟', '“2 decaf, my phone is 0500000000, total 200 SAR.” What do you begin with?'), [
      B('بالهاتف والمبلغ', 'the phone and the amount'),
      B('بأول عدد في الجملة', 'the first number in it'),
      B('بأصغر عدد فيها', 'the smallest number in it'),
      B('بالصنف وحده', 'only the item')
    ], B('لهما شكل مميز. وبعد إخراجهما يبقى عدد واحد، وهو الكمية.', 'These have a clear form. Once they are out, one number is left, and it is the quantity.')),
    Q(B('لماذا يوصل `2.5 cups` الرسالة إلى إنسان، ولا يصير 2؟', 'Why does `2.5 cups` bring the message to a person, and not become a 2?'), [
      B('لا نعرف ماذا قُصد', 'we do not know what was meant'),
      B('‏JavaScript لا تعرف الكسور', 'JavaScript knows no decimals'),
      B('الكسور ممنوعة في الرسائل', 'decimals are forbidden in messages'),
      B('القالب لا يقبل نقطة', 'the template takes no dot')
    ], B('قد تكون 2 أو 3 أو 25. والتخمين هنا يصل إلى باب الزبون.', 'It may be 2, 3 or 25. And a guess would travel all the way to the door of the customer.')),
    Q(B('‏`2/3/2027` من زبون لا تعرفه. ماذا يفعل البرنامج؟', '`2/3/2027` comes from a customer that you do not know. What does the program do?'), [
      B('يسأله عن أحد يومين', 'asks which of two days it is'),
      B('يأخذ 2 مارس', 'takes the 2nd of March'),
      B('يأخذ 3 فبراير', 'takes the 3rd of February'),
      B('يترك اليوم فارغاً', 'leaves the day empty')
    ], B('سؤال قصير بيومين مكتوبين بوضوح، مثل `2027-02-03 or 2027-03-02`.', 'It is a short question with both days written clearly, such as `2027-02-03 or 2027-03-02`.')),
    Q(B('لماذا نقيس على رسائل حقيقية، لا على رسائل كتبناها نحن؟', 'Why do we measure on real messages, and not on those that we wrote ourselves?'), [
      B('نحن نكتب ما نعرف أنه يعمل', 'we write what we know will work'),
      B('الحقيقية أقصر دائماً', 'the real ones are always shorter'),
      B('الحقيقية بلا أخطاء', 'the real ones have no mistakes'),
      B('القياس يحتاج إلى أسماء', 'measuring needs real names')
    ], B('الزبون يكتب «كوبين» و`deacf` و«زي المرة اللي فاتت». لا يخطر لنا نصفها.', 'Customers write `deacf`, and “the same as last time”. Half of it would never come to our minds.')),
    Q(B('نص من 1900 حرف أوقف الخادم عشرين ثانية. أين تنظر أولاً؟', 'A text of 1,900 letters held up the server for twenty seconds. Where do you look first?'), [
      B('تكرار داخل تكرار', 'a repeat inside a repeat'),
      B('سرعة القرص المستعمل', 'the speed of the disk'),
      B('عدد الأصناف في المتجر', 'the number of items in the shop'),
      B('حجم الذاكرة', 'the size of the memory')
    ], B('مثل `(\\d+\\s?)+`. يجرب المحرك كل طرق التقسيم قبل أن يقول لا.', 'Such as `(\\d+\\s?)+`. The engine tries all ways to divide it before it says no.')),
    Q(B('‏`cupp` كلمة من أربعة حروف، تبعد حرفاً عن `cup`. لماذا نسأل؟', '`cupp` has four letters, and is one letter away from `cup`. Why do we ask?'), [
      B('حرف في كلمة قصيرة كثير', 'one letter of a short word is a lot'),
      B('الأسماء القصيرة ممنوعة', 'short names are not allowed'),
      B('المسافة لا تُحسب لها', 'it has no distance at all'),
      B('‏`cup` ليست في القائمة', '`cup` is not in the list')
    ], B('ربع الكلمة تغيّر. وبالطريقة نفسها تصير `tea` و`ten` صنفاً واحداً.', 'A quarter of the word is different. In the same way `tea` and `ten` would be one item.')),
    Q(B('‏`black coffe` قريبة من `Black coffee` و`Black coffer`. ما الذي يمنع التخمين؟', '`black coffe` is near to `Black coffee` and to `Black coffer`. What stops the guess?'), [
      B('الثاني ليس أبعد بـ`clear`', 'the second is not further by `clear`'),
      B('الاسم أطول من أربعة حروف', 'the name has more than four letters'),
      B('الأول أبعد من `apart`', 'the first is further than `apart`'),
      B('عدد القطع كبير', 'there are too many pieces')
    ], B('قريب وحده لا يكفي. يجب أن يكون الوحيد القريب.', 'Being near is not enough by itself. It has to be the only one that is near.')),
    Q(B('رسالة من هاتف سارة، واسم المرسل فهد. ماذا يفعل البرنامج؟', 'A message comes from the phone of Sara, and the name on it is Fahad. What does the program do?'), [
      B('يتركها لإنسان', 'leaves it to a person'),
      B('يغيّر اسم العميل', 'changes the name of the customer'),
      B('يكتب الطلب باسم سارة', 'writes the order for Sara'),
      B('يرد بـ401', 'answers with a 401')
    ], B('قد يكون الهاتف انتقل إلى شخص آخر، أو هما من بيت واحد. إنسان يعرف بمكالمة.', 'The phone may have a new owner, or the two share a house. A person finds out with one call.')),
    Q(B('اسم المرسل `You won! www.bad.example`. لماذا لا نرد تلقائياً؟', 'The name of a sender is `You won! www.bad.example`. Why is there no automatic answer?'), [
      B('سنرسل رابطه باسمنا', 'we would send the link in our name'),
      B('الاسم طويل جداً', 'the name is much too long'),
      B('الأسماء لا تقبل الإنجليزية', 'names must not be in English'),
      B('الرابط يعطّل الخادم', 'a link stops the server')
    ], B('القالب يبدأ بالاسم. فمن يتحكم في الاسم يكتب أول سطر من رسالتك.', 'The template begins with the name. Whoever controls the name writes the first line of your message.')),
    Q(B('الرسالة فيها شك وسؤال مفتوح معاً. أي مخرج؟', 'A message has both a doubt and an open question. Which way out?'), [
      B('إنسان', 'a person'),
      B('سؤال للزبون', 'a question to the customer'),
      B('تلقائي بما فُهم', 'automatic, with what is clear'),
      B('422 للمرسل', 'a 422 to the sender')
    ], B('السؤال ينفع حين يبقى شيء واحد فقط. والشك لا يجيب عنه الزبون بكلمة.', 'A question helps when only one thing is left. And a doubt is not settled by one word from the customer.')),
    Q(B('عشر نسخ من رسالة واحدة في اللحظة نفسها. متى يُحجز رقمها؟', 'Ten copies of one message come in the same moment. When is its id taken?'), [
      B('قبل أول `await`', 'before the first `await`'),
      B('بعد الحفظ على القرص', 'after saving on the disk'),
      B('بعد إرسال الجواب', 'after sending the answer'),
      B('في تقرير المساء', 'in the report of the evening')
    ], B('بعد `await` تدخل النسخ الأخرى، وتجد أن الرقم غير موجود، فتأخذ رقماً لكل واحدة.', 'After an `await` the other copies come in, find that the id is not there, and each of them gets an order number.')),
    Q(B('لماذا يُفحص القالب عند التشغيل، لا عند أول رسالة؟', 'Why is a template checked at the start, and not with the first message?'), [
      B('الخطأ يراه من غيّره', 'whoever changed it sees the mistake'),
      B('القوالب تتغيّر كل رسالة', 'templates change with each message'),
      B('الفحص بطيء جداً', 'the check is very slow'),
      B('الزبون يستطيع إصلاحه', 'the customer can repair it')
    ], B('وإلا وصل الخطأ الساعة الثالثة ليلاً، مع أول طلب فيه يوم توصيل.', 'Otherwise the mistake would show at three in the night, with the first order that has a delivery day.')),
    Q(B('السجل فيه `id` و`way` والوقت فقط. لماذا لا نضع نص الرسالة؟', 'The log has only the `id`, the `way` and the time. Why is the text of the message not in it?'), [
      B('فيه بيانات الزبون', 'it has data of the customer'),
      B('النص يكسر JSON', 'the text would break the JSON'),
      B('السجل لا يقبل العربية', 'a log takes no Arabic'),
      B('يبطئ الخادم كثيراً', 'it would slow the server a lot')
    ], B('السجل يُنسخ ويُرسل ويبقى سنوات. والرسالة محفوظة في مكان واحد نعرفه.', 'A log is copied, sent around and kept for years. The message is stored in one place that we know.')),
    Q(B('بالأمس ذهبت 7 رسائل إلى إنسان، واليوم 35. ما أول خطوة؟', 'Yesterday 7 messages went to a person, and today it is 35. What is the first step?'), [
      B('تقرأ أسبابها في `people.csv`', 'read the reasons in `people.csv`'),
      B('ترفع حد التشابه إلى الضعف', 'double the limit of likeness in `shop.json`'),
      B('تعيد تشغيل الخادم', 'start the server again'),
      B('تحذف كلمات `person`', 'take out the `person` words')
    ], B('السبب المتكرر يقول ما تغيّر: عرض جديد، أو صنف جديد، أو طريقة كتابة جديدة.', 'The reason that repeats tells you what changed: an offer, a new item, or a new way of writing.')),
    Q(B('غيّرت نمطاً، فصار `asked` أقل بأربعة، و`wrong` واحداً. ماذا تفعل؟', 'You changed a pattern. Now `asked` is lower by four, and `wrong` is one. What do you do?'), [
      B('ترجع، وتصلح الخطأ أولاً', 'go back, and repair the wrong one first'),
      B('تقبل، فالمجموع أفضل', 'take it, for the sum is better'),
      B('تحذف ذلك المثال', 'take that example out'),
      B('تغيّر ما أراده الإنسان', 'change what the person wanted')
    ], B('أربعة أسئلة تكلف أربع دقائق. وطلب خاطئ يكلف زبوناً.', 'Four questions cost four minutes. One wrong order costs a customer.')),
    Q(B('لماذا يكتب `report` تاريخ التوصيل `2027-01-06` في `orders.csv`، لا `6 يناير`؟', 'Why does `report` write a delivery day as `2027-01-06` in `orders.csv`, and not as `6 January`?'), [
      B('يقرؤه برنامج بلا تخمين', 'a program reads it without guessing'),
      B('أقصر من غيره في الملف', 'it takes less room in the file'),
      B('‏Excel لا يعرف شكلاً غيره', 'Excel does not know any other form'),
      B('هكذا كتبه الزبون', 'the customer wrote it so')
    ], B('هذا الملف للبرامج. والشكل الواحد الواضح يُرتَّب ويُقارن كنص.', 'This file is for programs. One clear form can be sorted and compared as a text.')),
    O(B('رتّب طريق الرسالة من الباب إلى الجواب.', 'Put in order the way of a message from the door to the answer.'), [
      B('فحص التوقيع', 'check the signature'),
      B('هل جاءت قبل الآن؟', 'did it come before?'),
      B('تنظيف النص، وإخراج الهاتف واليوم', 'clean the text, and take out the phone and the day'),
      B('قراءة الأصناف والأعداد', 'read the items and the numbers'),
      B('القرار', 'decide'),
      B('الحفظ على القرص', 'save on the disk'),
      B('إرسال الجواب', 'send the answer')
    ], B('الباب أولاً، والحفظ قبل الجواب. فالجواب وعد بأن كل شيء محفوظ.', 'The door is first, and saving comes before the answer. For the answer is a promise that all of it is saved.')),
    O(B('رتّب ما تفعله برسالة فهمها البرنامج خطأ.', 'Put in order what you do with a message that the program understood wrongly.'), [
      B('الاعتذار للزبون وتصحيح طلبه', 'say sorry to the customer, and put the order right'),
      B('إضافة الرسالة إلى `examples.json`', 'add the message to `examples.json`'),
      B('تشغيل `test` ورؤية `wrong`', 'run `test`, and see the `wrong`'),
      B('تغيير النمط أو القائمة', 'change the pattern or the list'),
      B('تشغيل `test` على كل الأمثلة', 'run `test` on all examples')
    ], B('الزبون أولاً. ثم مثال يفشل، ثم إصلاح، ثم كل الأمثلة حتى لا ينكسر غيره.', 'The customer comes first. Then an example that fails, a repair, and all examples, so that nothing else breaks.')),
    O(B('رتّب المطابقة من الأكثر ثقة إلى الأقل.', 'Put the kinds of matching in order, from the surest to the least sure.'), [
      B('الاسم نفسه بعد التنظيف', 'the same name after cleaning'),
      B('اسم آخر من `names`', 'another name from `names`'),
      B('قريب، والوحيد القريب', 'near, and the only one that is near'),
      B('سؤال للزبون', 'a question to the customer')
    ], B('كلما قلّت الثقة زاد ما نطلبه من دليل، إلى أن نسأل.', 'The less sure it is, the more proof we want, until we ask.'))
  ]
};
