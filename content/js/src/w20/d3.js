// JavaScript week 20, day 3 — Arabic text: what is stored behind what you see, a key for searching, the order of cleaning steps, numbers and plurals, and sorting and words.
// Checked 2027-01-02 in Node 24 (ICU 78). The times in lesson five were measured with 100,000 names on a PC with six cores.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('النص العربي كما هو محفوظ', 'Arabic text as it is stored'),
  goal: B('تفهم لماذا يختلف نصان متشابهان، وتبحث في أسماء كتبها ناس حقيقيون، وتنظّف بالترتيب الصحيح، وتعرض الأرقام والجمع كما يجب.',
        'You understand why two texts that look alike differ, search in names that real people typed, clean in the right order, and show numbers and plurals as they should be.'),
  learn: [
    L(B('ما تراه، وما هو محفوظ', 'What you see, and what is stored'),
      B('اسمان على الشاشة، متشابهان تماماً. و`===` تقول: مختلفان. كل حرف رقم، والرقم قد يختلف وشكله واحد:\n\n| ترى | المحفوظ | من أين؟ |\n|---|---|---|\n| `أ` | `0623`، أو `0627 0654` | لوحة المفاتيح، أو ملف من macOS |\n| `محمد` | ‏4 حروف، أو 8 مع التشكيل | نص منسوخ من كتاب |\n| `قهوة` | ومعها `0640` | التطويل: قهـــوة |\n| `ي` | `064A`، أو `06CC` | لوحة عربية، أو فارسية |\n| `ك` | `0643`، أو `06A9` | مثلها |\n| `لا` | حرفان، أو `FEFB` وحده | نص خرج من PDF |\n\n**الأداة الأولى دائماً:** اطبع الأرقام، ولا تجادل الشاشة:\n\n```js\nconst hex = text => [...text].map(c => c.codePointAt(0).toString(16)).join(" ");\n```\n\n**و`normalize` توحّد الأشكال:**\n\n| الاسم | ما يفعله | متى |\n|---|---|---|\n| `NFC` | يجمع الحرف وعلامته: `0627 0654` ← `0623` | قبل أن **تحفظ** |\n| `NFD` | يفكهما | نادراً |\n| `NFKC` | مثل الأول، ويعيد أشكال PDF إلى حروفها | للبحث، ولما جاء من PDF |\n| `NFKD` | يفك كل شيء: «أ» تصير ألفاً وهمزة | تجنبه مع العربية |\n\n**احفظ ما كتبه الناس بـNFC، ولا تغيّر أكثر.** اسم الزبون هو كما كتبه. والتوحيد للبحث يأتي في الدرس التالي، في مكان آخر.',
        'Two names on the screen, exactly alike. And `===` says that they differ. Each letter is a number, and the number may differ while the shape is one:\n\n| You see | What is stored | Where from? |\n|---|---|---|\n| `أ` | `0623`, or `0627 0654` | the keyboard, or a file from macOS |\n| `محمد` | 4 letters, or 8 with the vowel marks | a text copied from a book |\n| `قهوة` | and `0640` in it | the stretching sign: `قهـــوة` |\n| `ي` | `064A`, or `06CC` | an Arabic keyboard, or a Persian one |\n| `ك` | `0643`, or `06A9` | the same |\n| `لا` | two letters, or `FEFB` alone | a text that came out of a PDF |\n\n**The first tool is always:** print the numbers, and do not argue with the screen:\n\n```js\nconst hex = text => [...text].map(c => c.codePointAt(0).toString(16)).join(" ");\n```\n\n**And `normalize` makes the forms one:**\n\n| The name | What it does | When |\n|---|---|---|\n| `NFC` | joins a letter and its sign: `0627 0654` becomes `0623` | before you **store** |\n| `NFD` | takes them apart | rarely |\n| `NFKC` | as the first, and turns the shapes of a PDF back into letters | for searching, and for what came from a PDF |\n| `NFKD` | takes everything apart: `أ` becomes an alef and a hamza | avoid it with Arabic |\n\n**Store what people wrote in NFC, and change no more.** The name of a customer is what they typed. Making things alike for a search comes in the next lesson, and in another place.'),
      `const hex = text => [...text].map(c => c.codePointAt(0).toString(16).padStart(4, "0")).join(" ");
const typed = "أحمد", fromMac = "أحمد".normalize("NFD");
console.log("the same on the screen:", typed === fromMac, typed.length, fromMac.length);
console.log(hex(typed), "|", hex(fromMac));
console.log("after NFC:", typed === fromMac.normalize("NFC"));

const marks = "مُحَمَّد", stretched = "قهـــوة";
console.log("with marks:", marks.length, "| stretched:", stretched.length, stretched === "قهوة");

const fromPdf = "\\uFEFB";                                                 // lam and alef, as one shape
for (const form of ["NFC", "NFKC"]) console.log(form.padEnd(4), hex(fromPdf.normalize(form)));
console.log("NFKC and NFKD of one letter:", hex("أ".normalize("NFKC")), "|", hex("أ".normalize("NFKD")));
console.log("Persian letters stay as they are:", hex("\\u06CC\\u06A9".normalize("NFKC")));`,
      B('عميل سُجّل مرتين: مرة من الهاتف ومرة من ملف. لكل واحد نصف الطلبات، والخصم لا يصل أبداً.', 'One customer was entered twice: once from the phone, and once from a file. Each has half of the orders, and the discount never comes.'), { run: 'js' }),
    L(B('مفتاح للبحث، بجانب الأصل', 'A key for searching, next to the original'),
      B('تكتب سارة `احمد`، والاسم المحفوظ `أحمد`. الناس لا يكتبون الهمزات والتاء المربوطة كما يجب، ولن يفعلوا. فنصنع لكل اسم **مفتاحاً**: صورة مبسّطة للمقارنة فقط.\n\n| الخطوة | من | إلى |\n|---|---|---|\n| ‏`NFKC` | أشكال PDF | حروف |\n| التشكيل والتطويل | `مُحَمَّـد` | `محمد` |\n| الألف | `أ إ آ ٱ` | `ا` |\n| الألف المقصورة والياء الفارسية | `ى ی` | `ي` |\n| التاء المربوطة | `ة` | `ه` |\n| الكاف الفارسية | `ک` | `ك` |\n| غير المرئي، والمسافات | | مسافة واحدة |\n\n```text\nname  أحمد الزهراني      <- shown, printed, stored. Never changed\nkey   احمد الزهراني      <- compared. Never shown\n```\n\n**والمفتاح للطرفين:** ما يُبحث عنه يمر بالدالة نفسها. من ينظّف جهة واحدة لا يجد شيئاً.\n\n**والمفتاح يخسر شيئاً، وهذا ثمنه.** ‏`علي` و`على` صارا واحداً، وكذلك `كرة` و`كره`. للبحث هذا جيد: تعرض الاثنين، ويختار إنسان. ولـ**القرار** هذا خطر: لا تدمج عميلين، ولا ترسل طلباً، لأن مفتاحيهما متساويان. هناك تحتاج إلى شيء ثانٍ، مثل الهاتف.\n\n**وغيّر الدالة؟** كل المفاتيح المحفوظة صارت قديمة. احسبها من جديد، أو احسب المفتاح عند القراءة ما دامت القائمة صغيرة.',
        'Sara types `احمد`, and the stored name is `أحمد`. People do not write hamzas and the closing `ة` as they should, and never will. So we make a **key** for each name: a plainer picture of it, for comparing only.\n\n| The step | From | To |\n|---|---|---|\n| `NFKC` | the shapes of a PDF | letters |\n| vowel marks and the stretching sign | `مُحَمَّـد` | `محمد` |\n| alef | `أ إ آ ٱ` | `ا` |\n| the alef that looks like a yeh, and the Persian yeh | `ى ی` | `ي` |\n| the closing teh | `ة` | `ه` |\n| the Persian kaf | `ک` | `ك` |\n| what nobody sees, and spaces | | one space |\n\n```text\nname  أحمد الزهراني      <- shown, printed, stored. Never changed\nkey   احمد الزهراني      <- compared. Never shown\n```\n\n**And the key is for both sides:** what somebody looks for goes through the same function. Whoever cleans only one side finds nothing.\n\n**And the key loses something, which is its price.** `علي` and `على` have become one, and so have `كرة` and `كره`. For a search that is fine: you show both, and a person chooses. For a **decision** it is dangerous: do not merge two customers, and do not send an order, because their keys are alike. There you need a second thing, such as the phone.\n\n**Did you change the function?** Then all stored keys are old. Work them out again, or work the key out while reading, as long as the list is small.'),
      `const key = text => text.normalize("NFKC")
  .replace(/[\\p{Mn}\\u0640]/gu, "")                                       // vowel marks, and the stretching sign
  .replace(/[أإآٱ]/g, "ا").replace(/[ىی]/g, "ي").replace(/ة/g, "ه").replace(/ک/g, "ك")
  .replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g, "")       // what nobody sees
  .replace(/\\s+/g, " ").trim().toLowerCase();

const customers = ["أحمد الزهراني", "فاطمة علي", "مُنى  حسن", "Reem Ali"];
const find = typed => customers.filter(name => key(name).includes(key(typed)));
for (const typed of ["احمد", "فاطمه", "مني", "reem", "زهرانى"]) console.log(typed.padEnd(8), find(typed));

const halfDone = customers.filter(name => key(name).includes("فاطمة"));
console.log("only one side cleaned:", halfDone);

const pairs = [["علي", "على"], ["كرة", "كره"], ["حسن", "حسين"]];
for (const [a, b] of pairs) console.log(a, b, key(a) === key(b) ? "the same key: a person has to choose" : "two keys");`,
      B('دُمج عميلان لأن مفتاحيهما متساويان. أحدهما له دين، والآخر دفعه له النظام من رصيده.', 'Two customers were merged because their keys were alike. One of them had a debt, and the system paid it from the credit of the other.'), { run: 'js' }),
    L(B('ترتيب خطوات التنظيف', 'The order of the cleaning steps'),
      B('كل برنامج يقرأ كلام الناس يبدأ بجملة: «احذف علامات الترقيم». وهذه رسالة قبلها وبعدها:\n\n```text\nbefore   Order #1042: 1,840.50 SAR. Call 050-000-0000!\nafter    Order 1042 184050 SAR Call 0500000000\n```\n\nالألف والثمانمئة صارت مئة وأربعة وثمانين ألفاً. ولم يعد أحد يعرف أن `1042` رقم طلب، فالعلامة `#` ذهبت. **علامات الترقيم كانت أدلّة.**\n\n**القاعدة: خذ ما له شكل، ثم نظّف ما بقي.**\n\n1. **احفظ الأصل** كما وصل. لا شيء يعيد ما حُذف.\n2. **ما لا يُرى**، وأشكال الأرقام: `٣` تصير `3`. هذا لا يضيّع معنى.\n3. **استخرج** ما له شكل: المبالغ والهواتف والتواريخ وأرقام الطلبات. وضع مكان كل واحد فراغاً.\n4. **الآن** علامات الترقيم والمسافات، لما بقي من كلام.\n5. **وفي الآخر المفتاح،** إن كنت ستقارن.\n\n**ولكل خطوة جار يحتاج إليها:** حذف الأسطر الجديدة أولاً يُضيع «كل سطر صنف». والحروف الصغيرة أولاً تُضيع الأسماء. وحذف التشكيل بعد `NFD` يحذف الهمزة معه، لأنها صارت علامة.\n\n**اكتب الخطوات قائمة لها أسماء،** ودالة تطبع النص بعد كل واحدة. حين يخرج شيء غريب ترى **في أي خطوة** ضاع، بلا تخمين.',
        'Every program that reads what people write begins with one sentence: “take the punctuation away”. Here is a message before and after it:\n\n```text\nbefore   Order #1042: 1,840.50 SAR. Call 050-000-0000!\nafter    Order 1042 184050 SAR Call 0500000000\n```\n\nOne thousand eight hundred and forty became a hundred and eighty-four thousand. And nobody can tell any more that `1042` is the number of an order, for the `#` is gone. **The punctuation was the clue.**\n\n**The rule: take what has a form, and then clean what is left.**\n\n1. **Keep the original** as it came. Nothing brings back what was deleted.\n2. **What nobody sees**, and the forms of digits: `٣` becomes `3`. That loses no meaning.\n3. **Take out** what has a form: amounts, phones, dates and order numbers. Put a space in the place of each.\n4. **Now** the punctuation and the spaces, for the words that are left.\n5. **And last the key,** if you are going to compare.\n\n**And each step has a neighbour that needs it:** to take the line breaks away first loses “one item on each line”. To write small letters first loses the names. And to take vowel marks away after an `NFD` takes the hamza with them, for it has become a mark.\n\n**Write the steps as a list with names,** and a function that prints the text after each. When something odd comes out, you see **in which step** it was lost, without guessing.'),
      `const message = "Order #١٠٤٢: 1,840.50 SAR.\\nCall 050-000-0000, please!";
console.log("punctuation first:", message.replace(/[^\\p{L}\\p{N}\\s]/gu, "").replace(/\\s+/g, " "));

const FORMS = [["order", /#\\d+/g], ["amount", /\\d{1,3}(?:,\\d{3})*\\.\\d{2}(?= ?SAR)/g], ["phone", /\\b05\\d(?:-?\\d){7}\\b/g]];
const steps = {
  "digits in one form": state => ({ ...state, text: state.text.replace(/[٠-٩]/g, d => d.codePointAt(0) - 0x0660) }),
  "take what has a form": state => {
    const found = {}; let text = state.text;
    for (const [name, re] of FORMS) { found[name] = text.match(re) ?? []; text = text.replace(re, " "); }
    return { ...state, text, found };
  },
  "punctuation and spaces": state => ({ ...state, text: state.text.replace(/[^\\p{L}\\p{N}\\s]/gu, " ").replace(/\\s+/g, " ").trim() }),
};
function clean(original, { show = false } = {}) {
  let state = { original, text: original };
  for (const [name, step] of Object.entries(steps)) { state = step(state); if (show) console.log(\`  \${name.padEnd(23)}\${JSON.stringify(state.text)}\`); }
  return state;
}
const { found, text, original } = clean(message, { show: true });
console.log(found, "| words:", text.split(" "));
console.log("the original is still there:", original === message);
console.log("NFD and then the marks:", "أمل".normalize("NFD").replace(/\\p{Mn}/gu, "") === "امل", "<- the hamza went too");`,
      B('نظّف البرنامج رسائل الزبائن قبل حفظها، لتوفير المساحة. بعد شهرين أرادوا أرقام الطلبات منها، ولم تعد فيها.', 'A program cleaned the messages of customers before it stored them, to save space. Two months later somebody wanted the order numbers, and they were gone.'), { run: 'js' }),
    L(B('أرقام، وجمع، واتجاه', 'Numbers, plurals and direction'),
      B('**الأرقام ثلاثة أنواع:** `0-9`، و`٠-٩` (من `0660`)، و`۰-۹` الفارسية (من `06F0`). وعلامة الكسور العربية `٫`، وللآلاف `٬`. ‏`Number("٣")` تعطي `NaN`. فحوّلها **عند الباب**، مرة واحدة.\n\n**وللعرض** العكس: احفظ `1840.5`، واعرضه بلغة القارئ:\n\n```js\nnew Intl.NumberFormat("ar-SA").format(1840.5)            // ١٬٨٤٠٫٥\nnew Intl.NumberFormat("ar-SA-u-nu-latn").format(1840.5)  // 1,840.5\n```\n\nولا تقرأ أبداً ما كتبته للعرض.\n\n**والجمع في العربية ستة أشكال،** لا اثنان. ‏«3 كيس» تقول للزبون إن آلة كتبت هذا. ‏`Intl.PluralRules` تعرف أي شكل:\n\n| العدد | الشكل | الكلمة |\n|---|---|---|\n| 1 | `one` | كيس واحد |\n| 2 | `two` | كيسان |\n| 3–10 | `few` | 3 أكياس |\n| 11–99 | `many` | 11 كيساً |\n| 100 | `other` | 100 كيس |\n| 0 | `zero` | لا أكياس |\n\n**والاتجاه:** جملة عربية فيها رقم هاتف أو رمز مثل `MK-1042` قد تنقلب قطعها على الشاشة، والنص نفسه سليم. في الصفحة ضع الغريب في `<bdi>`. وفي رسالة نصية بلا وسوم، ضعه بين `\\u2068` و`\\u2069`. هاتان علامتان لا تُريان، وتقولان: هذه القطعة لها اتجاهها.\n\n**لا تصلح الاتجاه بعكس الحروف.** ما يبدو مقلوباً عندك يصير مقلوباً فعلاً عند غيرك.',
        '**There are three kinds of digits:** `0-9`, `٠-٩` (from `0660`), and the Persian `۰-۹` (from `06F0`). The Arabic decimal sign is `٫`, and `٬` is for thousands. `Number("٣")` gives `NaN`. So convert them **at the door**, once.\n\n**And for showing** it is the other way: store `1840.5`, and show it in the language of the reader:\n\n```js\nnew Intl.NumberFormat("ar-SA").format(1840.5)            // ١٬٨٤٠٫٥\nnew Intl.NumberFormat("ar-SA-u-nu-latn").format(1840.5)  // 1,840.5\n```\n\nAnd never read back what you wrote for showing.\n\n**And Arabic has six forms for how many,** and not two. `3 كيس` tells a customer that a machine wrote it. `Intl.PluralRules` knows which form:\n\n| The number | The form | The word |\n|---|---|---|\n| 1 | `one` | `كيس واحد` |\n| 2 | `two` | `كيسان` |\n| 3–10 | `few` | `3 أكياس` |\n| 11–99 | `many` | `11 كيساً` |\n| 100 | `other` | `100 كيس` |\n| 0 | `zero` | `لا أكياس` |\n\n**And the direction:** in an Arabic sentence with a phone number or a code such as `MK-1042` the pieces may change places on the screen, while the text itself is sound. In a page put the foreign piece into a `<bdi>`. In a message without tags put it between `\\u2068` and `\\u2069`. These are two signs that nobody sees, which say: this piece has its own direction.\n\n**Do not repair the direction by turning the letters around.** What looks turned on your side is then really turned on the side of everybody else.'),
      `const plain = text => text.replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",");
console.log(Number("٣"), "->", Number(plain("٣")), "|", plain("١٬٨٤٠٫٥"), "|", plain("۴۵"));

for (const locale of ["ar-SA", "ar-SA-u-nu-latn", "en"]) console.log(locale.padEnd(16), new Intl.NumberFormat(locale).format(1840.5));

const rules = new Intl.PluralRules("ar");
const BAGS = { zero: () => "لا أكياس", one: () => "كيس واحد", two: () => "كيسان", few: n => \`\${n} أكياس\`, many: n => \`\${n} كيساً\`, other: n => \`\${n} كيس\` };
const bags = n => BAGS[rules.select(n)](n);
console.log([0, 1, 2, 3, 10, 11, 99, 100, 103].map(n => \`\${rules.select(n)}: \${bags(n)}\`));

const apart = text => \`\\u2068\${text}\\u2069\`;                             // this piece has its own direction
const sentence = \`وصل الطلب \${apart("MK-1042")} وفيه \${bags(3)}.\`;
console.log(sentence, "| the text is sound:", sentence.includes("MK-1042"));`,
      B('عُرض السعر بـ`toLocaleString("ar-SA")`، ثم قُرئ من الصفحة بـ`Number`. كل المجاميع صارت `NaN` عند من هواتفهم بالعربية فقط.', 'A price was shown with `toLocaleString("ar-SA")`, and then read from the page with `Number`. All sums became `NaN`, only for those with an Arabic phone.'), { run: 'js' }),
    L(B('رتّب، وقسّم، واقطع', 'Sort, split and cut'),
      B('**الترتيب.** ‏`sort()` وحدها ترتب بالأرقام المحفوظة. والهمزات هناك قبل كل الحروف، فتأتي `أمل` في أول القائمة و`امل` بعد `إيمان`. استعمل من يعرف اللغة:\n\n```js\nconst arabic = new Intl.Collator("ar", { numeric: true });\nnames.sort(arabic.compare)\n```\n\nومعها `numeric: true` يأتي `فرع 9` قبل `فرع 10`. واصنعه **مرة واحدة**: ترتيب مئة ألف اسم بـ`localeCompare` أخذ 313 ميلي ثانية، وبه 137.\n\n**الكلمات.** ‏`split(" ")` تترك الفواصل ملتصقة: «الطلب،». و`Intl.Segmenter` تعرف أين تنتهي الكلمة:\n\n```js\nconst words = new Intl.Segmenter("ar", { granularity: "word" });\n[...words.segment(text)].filter(one => one.isWordLike).map(one => one.segment)\n```\n\n**وما لا تعرفه:** ‏«والقهوة» عندها كلمة واحدة، فالواو و«ال» ملتصقتان. من يعد «قهوة» لا يجدها. للبحث تكفي `includes` على المفتاح. ولأكثر من ذلك تحتاج إلى أداة لغوية، أو إلى نموذج ذكاء اصطناعي.\n\n**والقطع.** ‏`text.slice(0, 20)` قد تقطع رمزاً من نصفه، فيظهر �. والتشكيل قد ينفصل عن حرفه. اقطع بـ`granularity: "grapheme"`: كل ما يراه القارئ حرفاً واحداً. والطباخة 👩‍🍳 واحدة منها، و`length` تقول 5.\n\n**ومن يحذف `\\u200B-\\u200F` من كل نص** يحذف معها `\\u200D`، وهو الصمغ بين قطع هذا الرمز، والطباخة تصير امرأة ومقلاة. احذفها من الأرقام والمفاتيح، لا من كلام الناس.',
        '**Sorting.** A plain `sort()` goes by the stored numbers. There the letters with a hamza come before all others, so `أمل` is at the top of the list and `امل` comes after `إيمان`. Use something that knows the language:\n\n```js\nconst arabic = new Intl.Collator("ar", { numeric: true });\nnames.sort(arabic.compare)\n```\n\nWith `numeric: true` a `فرع 9` comes before a `فرع 10`. And make it **once**: sorting a hundred thousand names took 313 ms with `localeCompare`, and 137 with this.\n\n**Words.** A `split(" ")` leaves the commas on: `الطلب،`. And `Intl.Segmenter` knows where a word ends:\n\n```js\nconst words = new Intl.Segmenter("ar", { granularity: "word" });\n[...words.segment(text)].filter(one => one.isWordLike).map(one => one.segment)\n```\n\n**What it does not know:** for it `والقهوة` is one word, because “and” and “the” are joined to it. Whoever counts `قهوة` does not find it. For a search an `includes` on the key is enough. For more you need a tool for the language, or an AI model.\n\n**And cutting.** A `text.slice(0, 20)` may cut a sign in half, and then a � shows. And a vowel mark may be parted from its letter. Cut with `granularity: "grapheme"`: all that the reader sees as one letter. The cook 👩‍🍳 is one of them, and `length` says 5.\n\n**And whoever takes `\\u200B-\\u200F` out of every text** also takes out `\\u200D`, which is the glue between the pieces of this sign, and the cook becomes a woman and a pan. Take them out of numbers and keys, and not out of what people write.'),
      `const names = ["يوسف", "أمل", "بدر", "إيمان", "امل", "ثامر"];
console.log("plain sort:", [...names].sort().join(" "));
console.log("collator:  ", [...names].sort(new Intl.Collator("ar").compare).join(" "));
const branches = ["فرع 10", "فرع 9", "فرع 1"];
console.log([...branches].sort(new Intl.Collator("ar").compare), [...branches].sort(new Intl.Collator("ar", { numeric: true }).compare));

const text = "وصل الطلب، شكراً! والقهوة ممتازة.";
const words = [...new Intl.Segmenter("ar", { granularity: "word" }).segment(text)].filter(one => one.isWordLike).map(one => one.segment);
console.log("split:    ", text.split(" "));
console.log("segmenter:", words, "| has the word coffee:", words.includes("قهوة"), text.includes("قهوة"));

const letters = new Intl.Segmenter("ar", { granularity: "grapheme" });
const cut = (text, n) => [...letters.segment(text)].slice(0, n).map(one => one.segment).join("");
const cook = "\\u{1F469}\\u200D\\u{1F373}";
console.log(cook.length, [...cook].length, [...letters.segment(cook)].length);
console.log("cut at 7:", ("Hello " + cook).slice(0, 7).isWellFormed(), cut("Hello " + cook, 7).isWellFormed());
console.log("marks stay with their letter:", cut("مُحَمَّد", 2).length, "stored, 2 seen");`,
      B('قُطعت رسالة واتساب عند 160 حرفاً في وسط رمز. رفضتها الخدمة كلها، ولم يصل أي تأكيد في تلك الليلة.', 'A message for WhatsApp was cut at 160 letters, in the middle of a sign. The service refused all of it, and no confirmation went out that night.'), { run: 'js' })
  ],
  practice: [
    P('اكتب اسمك مرتين: من لوحة المفاتيح، ومنسوخاً من ملف PDF أو موقع، واطبع أرقام حروف الاثنين.', 'Write a name twice: from the keyboard, and copied out of a PDF or a web page. Print the numbers of the letters of both.', 'إن اختلفا، فأي خطوة من المفتاح تجعلهما واحداً؟', 'If they differ, which step of the key makes them one?'),
    P('شغّل دالة المفتاح على كل أسماء المنتجات أو العملاء عندك، وابحث عن مفتاحين متساويين.', 'Run the key function over all products or customers that you have, and look for two keys that are alike.', 'كل زوج إما تكرار حقيقي، أو اسمان مختلفان. لا يقرر ذلك إلا إنسان.', 'Each pair is either a real double or two different names. Only a person can decide that.'),
    P('خذ خطوات التنظيف في الدرس الثالث واقلب ترتيبها، واطبع النص بعد كل خطوة.', 'Take the cleaning steps of lesson three and turn their order around. Print the text after each step.', 'في أي خطوة ضاع المبلغ؟ وفي أيها ضاع رقم الطلب؟', 'In which step was the amount lost? And in which the order number?'),
    P('اكتب دالة الجمع لكلمة من عملك: «طلب» أو «فاتورة» أو «يوم»، بالأشكال الستة.', 'Write the plural function for a word of your work, such as `طلب` or `فاتورة` or `يوم`, with all six forms.', 'اقرأ الناتج من 0 إلى 12 بصوت عالٍ. ثم 100 و101 و102.', 'Read the results from 0 to 12 aloud. And then 100, 101 and 102.'),
    P('رتّب قائمة أسماء عربية بـ`sort()` ثم بـ`Intl.Collator`، واكتب القائمتين متجاورتين.', 'Sort a list of Arabic names with `sort()` and then with `Intl.Collator`, and write the two lists side by side.', 'أي الأسماء قفز؟ كلها تبدأ بهمزة.', 'Which names jumped? All of them begin with a hamza.'),
    P('ضع في صفحة HTML جملة عربية في وسطها `+966 50 000 0000`، مرة وحدها ومرة داخل `<bdi>`.', 'Put an Arabic sentence with `+966 50 000 0000` in its middle into an HTML page, once as it is and once inside a `<bdi>`.', 'أين ظهرت علامة `+`؟ انسخ النصين: هل يختلفان؟', 'Where did the `+` show up? Copy both texts: do they differ?')
  ],
  drills: [
    D(B('اكتب `searchKey(text)`: بلا تشكيل ولا تطويل، و`أ إ آ` تصير `ا`، و`ى` تصير `ي`، و`ة` تصير `ه`، والمسافات واحدة ومقصوصة من الطرفين.', 'Write `searchKey(text)`: without vowel marks and without the stretching sign. `أ إ آ` become `ا`, `ى` becomes `ي`, `ة` becomes `ه`, and spaces are single and trimmed at both ends.'),
      `function searchKey(text) {
  return text.trim();
}`,
      { test: `expect(searchKey("مُحَمَّد"), "محمد", "vowel marks");
expect(searchKey("قهـــوة"), "قهوه", "the stretching sign, and the closing teh");
expect(searchKey(" أحمد   إلى آخر "), "احمد الي اخر", "alef, yeh and spaces");
expect(searchKey("أمل".normalize("NFD")), "امل", "a hamza that is stored apart");
expect(searchKey("شيء مسؤول"), "شيء مسؤول", "the other hamzas stay");` },
      [B('ابدأ بـ`normalize("NFKC")`، فتجتمع الهمزة مع حرفها.', 'Begin with `normalize("NFKC")`, so that the hamza joins its letter.'), B('العلامات كلها: `/[\\p{Mn}\\u0640]/gu`.', 'All the marks: `/[\\p{Mn}\\u0640]/gu`.')],
      `function searchKey(text) {
  return text.normalize("NFKC").replace(/[\\p{Mn}\\u0640]/gu, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\\s+/g, " ").trim();
}`),
    D(B('اكتب `readNumber(text)`: تقبل `1,840.5` و`١٬٨٤٠٫٥` و`۴۵` والمسافات حولها، وتعيد عدداً. ولأي شيء آخر تعيد `null`.', 'Write `readNumber(text)`: it takes `1,840.5`, `١٬٨٤٠٫٥` and `۴۵`, with spaces around them, and returns a number. For anything else it returns `null`.'),
      `function readNumber(text) {
  return Number(text);
}`,
      { test: `expect(readNumber("1,840.5"), 1840.5, "Latin digits");
expect(readNumber(" ١٬٨٤٠٫٥ "), 1840.5, "Arabic digits and signs");
expect(readNumber("۴۵"), 45, "Persian digits");
expect(readNumber(""), null, "nothing");
expect(readNumber("٣ أكياس"), null, "a word after it");
expect(readNumber("1,84.5"), null, "a comma in the wrong place");` },
      [B('الرقم العربي يبدأ من `0x0660` والفارسي من `0x06F0`: باقي القسمة على 16 هو القيمة.', 'Arabic digits begin at `0x0660`, and Persian ones at `0x06F0`: the remainder by 16 is the value.'), B('بعد التحويل افحص الشكل كله بنمط، ثم احذف الفواصل.', 'After converting, check the whole form with a pattern, and then take the commas away.')],
      `function readNumber(text) {
  const plain = text.replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",").trim();
  return /^(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d+)?$/.test(plain) ? Number(plain.replaceAll(",", "")) : null;
}`),
    D(B('اكتب `countWord(text, word)`: كم مرة تأتي الكلمة **وحدها** في النص، لا داخل كلمة أطول. وتعمل مع العربية.', 'Write `countWord(text, word)`: how many times the word stands **by itself** in the text, and not inside a longer one. It has to work with Arabic.'),
      `function countWord(text, word) {
  return (text.match(new RegExp(\`\\\\b\${word}\\\\b\`, "g")) ?? []).length;
}`,
      { test: `expect(countWord("كيس بن، ثم بن آخر.", "بن"), 2, "two times, with a comma behind one");
expect(countWord("لبن وبنك", "بن"), 0, "inside other words");
expect(countWord("cat, category, cat!", "cat"), 2, "Latin letters too");
expect(countWord("C++ and C++", "C++"), 2, "a word with signs");` },
      [B('الحد هنا: قبلها لا حرف `(?<!\\p{L})`، وبعدها لا حرف.', 'The edge here: no letter before it, `(?<!\\p{L})`, and none after it.'), B('‏`RegExp.escape(word)`، والحرفان `gu`.', '`RegExp.escape(word)`, and the letters `gu`.')],
      `function countWord(text, word) {
  return (text.match(new RegExp(\`(?<!\\\\p{L})\${RegExp.escape(word)}(?!\\\\p{L})\`, "gu")) ?? []).length;
}`),
    D(B('اكتب `preview(text, n)`: أول `n` مما يراه القارئ حرفاً، وبعدها `…` إن قُطع شيء. لا تقطع رمزاً ولا تفصل التشكيل عن حرفه.', 'Write `preview(text, n)`: the first `n` of what a reader sees as letters, with a `…` after them if something was cut. Do not cut a sign in two, and do not part a vowel mark from its letter.'),
      `function preview(text, n) {
  return text.slice(0, n) + "…";
}`,
      { test: `const cook = "\\u{1F469}\\u200D\\u{1F373}";
expect(preview("Hello", 10), "Hello", "nothing to cut");
expect(preview("Hello", 5), "Hello", "just as long");
expect(preview("Hello", 2), "He…", "cut");
expect(preview(cook + cook + "!", 1), cook + "…", "a sign of several pieces");
expect(preview("مُحَمَّد", 2), "مُحَ…", "marks stay with their letter");` },
      [B('‏`new Intl.Segmenter(undefined, { granularity: "grapheme" })`.', '`new Intl.Segmenter(undefined, { granularity: "grapheme" })`.'), B('اجمعها في قائمة، وقارن طولها بـ`n`.', 'Put them into a list, and compare its length with `n`.')],
      `function preview(text, n) {
  const letters = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map(one => one.segment);
  return letters.length > n ? letters.slice(0, n).join("") + "…" : text;
}`),
    D(B('اكتب `orders(n)`: عدد الطلبات بالعربية: `لا طلبات`، `طلب واحد`، `طلبان`، `3 طلبات`، `11 طلباً`، `100 طلب`.', 'Write `orders(n)`: how many orders there are, in Arabic: `لا طلبات`, `طلب واحد`, `طلبان`, `3 طلبات`, `11 طلباً`, `100 طلب`.'),
      `function orders(n) {
  return n === 1 ? "طلب واحد" : \`\${n} طلبات\`;
}`,
      { test: `expect([0, 1, 2].map(orders), ["لا طلبات", "طلب واحد", "طلبان"], "0, 1 and 2");
expect([3, 10, 103, 1005].map(orders), ["3 طلبات", "10 طلبات", "103 طلبات", "1005 طلبات"], "3 to 10, also after a hundred");
expect([11, 99, 111].map(orders), ["11 طلباً", "99 طلباً", "111 طلباً"], "11 to 99");
expect([100, 101, 1000].map(orders), ["100 طلب", "101 طلب", "1000 طلب"], "hundreds");` },
      [B('‏`new Intl.PluralRules("ar").select(n)` تعيد أحد ستة أسماء.', '`new Intl.PluralRules("ar").select(n)` returns one of six names.'), B('كائن فيه نص أو دالة لكل اسم.', 'An object with a function for each name.')],
      `function orders(n) {
  const forms = { zero: "لا طلبات", one: "طلب واحد", two: "طلبان", few: \`\${n} طلبات\`, many: \`\${n} طلباً\`, other: \`\${n} طلب\` };
  return forms[new Intl.PluralRules("ar").select(n)];
}`)
  ],
  code: [
    C(B('وحدة للنص العربي: مفتاح، وأرقام، وجمع، وقص', 'A module for Arabic text: a key, digits, plurals and cutting'), `// arabic.mjs: for searching, comparing and showing. It never changes what you store, except tidy(). node arabic.mjs runs its examples
const GHOSTS = /[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g;      // marks for the direction, and spaces without a width
const arabic = new Intl.Collator("ar", { numeric: true }), rules = new Intl.PluralRules("ar"), letters = new Intl.Segmenter("ar", { granularity: "grapheme" });

export const tidy = text => text.normalize("NFC").trim();                // before you store a name: no more than this
export const digits = text => text.replace(/[٠-٩۰-۹]/g, d => d.codePointAt(0) % 16).replace(/٫/g, ".").replace(/٬/g, ",");
export const key = text => digits(text.normalize("NFKC")).replace(GHOSTS, "").replace(/[\\p{Mn}\\u0640]/gu, "").replace(/[أإآٱ]/g, "ا").replace(/[ىی]/g, "ي").replace(/ة/g, "ه").replace(/ک/g, "ك").replace(/\\s+/g, " ").trim().toLowerCase();
export const find = (list, typed, name = one => one) => { const wanted = key(typed); return wanted === "" ? [] : list.filter(one => key(name(one)).includes(wanted)); };
export const byName = (a, b) => arabic.compare(a, b);
export const plural = forms => n => forms[rules.select(n)].replace("#", n);         // { zero, one, two, few, many, other }
export const cut = (text, n) => { const all = [...letters.segment(text)]; return all.length > n ? \`\${all.slice(0, n).map(one => one.segment).join("")}…\` : text; };
export const apart = text => \`\\u2068\${text}\\u2069\`;                       // a phone or a code inside an Arabic sentence

const bags = plural({ zero: "لا أكياس", one: "كيس واحد", two: "كيسان", few: "# أكياس", many: "# كيساً", other: "# كيس" });
const tests = [
  [key("مُحَمَّـد  الأحمدي"), "محمد الاحمدي"], [key("فاطمة"), key("فاطمه")], [key("\\u200F٠٥٠"), "050"], [find(["أحمد", "منى"], "احمد"), ["أحمد"]], [find(["أحمد"], " "), []],
  [["فرع 10", "فرع 9"].sort(byName), ["فرع 9", "فرع 10"]], [[1, 2, 3, 11, 100].map(bags), ["كيس واحد", "كيسان", "3 أكياس", "11 كيساً", "100 كيس"]], [cut("مُحَمَّد", 1), "مُ…"], [digits("١٬٨٤٠٫٥"), "1,840.5"],
];
const wrong = tests.filter(([got, want]) => JSON.stringify(got) !== JSON.stringify(want));
console.log(wrong.length === 0 ? \`\${tests.length} examples are right\` : wrong);
process.exitCode = wrong.length === 0 ? 0 : 1;`, { node: 1 })
  ],
  words: [
    W('normalization', 'جعل أشكال النص المختلفة شكلاً واحداً', 'making different forms of a text one', 'Normalization joins the letter and its hamza.'),
    W('tashkeel', 'علامات الحركات فوق الحروف وتحتها', 'the vowel marks above and below Arabic letters', 'Take the tashkeel away for the search key.'),
    W('tatweel', 'خط يمد الكلمة ولا معنى له', 'a line that stretches a word and means nothing', 'The tatweel made two equal names differ.'),
    W('search key', 'صورة مبسّطة للنص، للمقارنة فقط', 'a plainer picture of a text, only for comparing', 'Compare the search keys, and show the names.'),
    W('collator', 'من يرتب النصوص بقواعد لغة', 'something that sorts texts by the rules of a language', 'Make the collator once, and use it for the whole list.'),
    W('plural rules', 'أي شكل للجمع مع هذا العدد', 'which form of a word goes with a number', 'The plural rules of Arabic have six forms.')
  ],
  read: [
    R('MDN: String.normalize()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize', 'اقرأ الفرق بين الأشكال الأربعة، والمثال الأول.', 'Read how the four forms differ, and the first example.'),
    R('MDN: Intl.Segmenter', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter', 'انظر إلى المثالين: حروف، وكلمات.', 'Look at the two examples: letters, and words.')
  ],
  challenge: B('ابنِ صفحة **بحث عن عميل** بقائمة من خمسين اسماً عربياً ولاتينياً تؤلّفها. اكتب فيها فتظهر النتائج مع كل حرف، مرتبة بـ`Intl.Collator`. الجزء الذي طابق ملوّن **في الاسم الأصلي** بتشكيله وهمزاته، لا في المفتاح: هذا هو الجزء الصعب، فالمفتاح أقصر من الاسم. وفوقها سطر يقول كم نتيجة، بالجمع الصحيح. جرّب: ‏`احمد`، و`فاطمه`، ورقماً بالعربية، ونصاً لا يوجد.',
        'Build a page that **finds a customer** in a list of fifty names that you make up, some in Arabic and some in Latin letters. While somebody types, the results show with each letter, sorted with `Intl.Collator`. The part that fitted is in colour **in the original name**, with its marks and hamzas, and not in the key. That is the hard part, for the key is shorter than the name. Above it a line says how many there are, with the right plural. Try `احمد`, `فاطمه`, a number in Arabic digits, and a text that is not there.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst apart = "\\u0627\\u0654";\nconsole.log(apart.length, apart.normalize("NFC").length);\n```', 'What is printed?\n\n```js\nconst apart = "\\u0627\\u0654";\nconsole.log(apart.length, apart.normalize("NFC").length);\n```'), ['2 1'], B('ألف وهمزة منفصلتان، ثم حرف واحد. والشكل على الشاشة لم يتغيّر.', 'An alef and a hamza apart, and then one letter. On the screen nothing has changed.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst digit = "\\u0663";\nconsole.log(Number(digit), digit.codePointAt(0) - 0x0660);\n```', 'What is printed?\n\n```js\nconst digit = "\\u0663";\nconsole.log(Number(digit), digit.codePointAt(0) - 0x0660);\n```'), ['NaN 3'], B('‏`Number` لا تعرف الأرقام العربية. حوّلها أنت، عند الباب.', '`Number` does not know Arabic digits. Convert them yourself, at the door.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "1,840.50 SAR";\nconsole.log(text.replace(/[^\\p{L}\\p{N}]/gu, ""));\n```', 'What is printed?\n\n```js\nconst text = "1,840.50 SAR";\nconsole.log(text.replace(/[^\\p{L}\\p{N}]/gu, ""));\n```'), ['184050SAR'], B('حُذفت العلامات أولاً، فصار المبلغ أكبر مئة مرة. استخرجه قبل ذلك.', 'The signs went first, and the amount became a hundred times larger. Take it out before that.'), {}),
    Q(B('أين يُستعمل مفتاح البحث `key(name)`؟', 'Where is the search key `key(name)` used?'), [
      B('في المقارنة فقط', 'only for comparing'),
      B('في الفاتورة المطبوعة', 'on the printed invoice'),
      B('مكان الاسم في قاعدة البيانات', 'in the place of the name in the database'),
      B('في رسالة الترحيب', 'in the welcome message')
    ], B('الاسم يُعرض ويُحفظ كما كتبه صاحبه. والمفتاح صورة ناقصة عن قصد.', 'The name is shown and stored as its owner wrote it. The key is a poorer picture, on purpose.')),
    Q(B('مفتاحا عميلين متساويان. ماذا يفعل البرنامج؟', 'The keys of two customers are alike. What does the program do?'), [
      B('يعرضهما على إنسان', 'it shows both to a person'),
      B('يدمجهما في سجل واحد', 'it merges them into one record'),
      B('يحذف الأحدث منهما', 'it deletes the newer one of them'),
      B('يضيف رقماً إلى اسم الثاني', 'it adds a number to the second name')
    ], B('‏`علي` و`على` لهما مفتاح واحد. للدمج تحتاج إلى دليل ثانٍ، مثل الهاتف.', '`علي` and `على` have one key. To merge you need a second proof, such as the phone.')),
    Q(B('لماذا نفضّل NFKC على NFKD مع العربية؟', 'Why do we prefer NFKC to NFKD with Arabic?'), [
      B('الثاني يفصل الهمزة عن حرفها', 'the second parts a hamza from its letter'),
      B('الثاني يحذف المسافات', 'the second takes the spaces away'),
      B('الأول يعمل في المتصفح وحده', 'the first works only in a browser'),
      B('الأول يترجم الحروف', 'the first translates the letters')
    ], B('ثم يأتي حذف التشكيل فيحذف الهمزة معه، وتضيع بلا أن تقصد.', 'Then the step that takes marks away takes the hamza too, without your meaning it.')),
    Q(B('مفردات قائمة عربية جاءت بـ`أ` و`إ` في أولها، ثم `ا` بعدها. ما السبب؟', 'A sorted Arabic list has all names with a hamza first, and those with a bare alef after them. Why?'), [
      B('‏`sort()` رتبت بالأرقام', '`sort()` went by the stored numbers'),
      B('الملف محفوظ بترميز قديم', 'the file is in an old encoding'),
      B('الأسماء مكتوبة خطأ', 'the names are written wrongly'),
      B('القائمة أطول من اللازم', 'the list is longer than it should be')
    ], B('‏`new Intl.Collator("ar").compare` يعرف ترتيب الحروف كما يعرفه القارئ.', '`new Intl.Collator("ar").compare` knows the order of letters, as a reader does.')),
    Q(B('هاتف داخل جملة عربية ظهر مقلوب القطع. ماذا تفعل؟', 'A phone in an Arabic sentence shows with its pieces turned around. What do you do?'), [
      B('تضعه في `<bdi>`', 'put it into a `<bdi>`'),
      B('تعكس أرقامه في الكود', 'turn its digits around in the code'),
      B('تكتبه بأرقام عربية', 'write it in Arabic digits'),
      B('تحذف علامة `+` منه', 'take the `+` out of it')
    ], B('النص سليم، والعرض وحده يخلط الاتجاهين. فقل إن للقطعة اتجاهها.', 'The text is sound, and only the display mixes two directions. So say that the piece has its own.')),
    O(B('رتّب قراءة رسالة كتبها زبون.', 'Put in order how a message from a customer is read.'), [
      B('حفظ الأصل', 'keep the original'),
      B('توحيد الأرقام، وحذف ما لا يُرى', 'one form of digits, and no hidden signs'),
      B('استخراج المبالغ والهواتف', 'take out amounts and phones'),
      B('حذف الترقيم مما بقي', 'take the punctuation out of the rest'),
      B('صنع المفتاح للمقارنة', 'make the key for comparing')
    ], B('كل خطوة تحذف شيئاً. فاجعل آخرها أكثرها حذفاً.', 'Each step takes something away. So let the one that takes the most be the last.'))
  ]
};
