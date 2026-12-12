// JavaScript week 6 — functions, scope and closures.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الدوال والنطاق والـ Closures', 'Functions, scope and closures'),
  goal: B('تكتب دوال نظيفة بمدخلات ومخرجات واضحة (وقيم افتراضية وrest وdestructuring)، وتفهم الـ arrow functions والنطاق والـ closures والـ callbacks والدوال التي تعيد دوال — وهي أساس كل كود أتمتة قابل لإعادة الاستخدام.',
          'Write clean functions with clear inputs and outputs (defaults, rest and destructuring), and understand arrow functions, scope, closures, callbacks and functions that return functions — the base of all reusable automation code.'),
  days: [
    { title: B('الدالة: اسم لعمل يتكرر', 'The function: a name for repeated work'),
      goal: B('تعرّف الدوال وتستدعيها، وتفهم المدخلات (parameters) والمخرجات (return) ولماذا تفعل الدالة شيئاً واحداً.', 'Declare and call functions, understand inputs (parameters) and outputs (return), and why a function should do one thing.'),
      learn: [
        { h: B('التعريف والاستدعاء', 'Declaring and calling'),
          p: B('`function addVat(price) { return price * 1.14; }` تعرّف دالة اسمها addVat تأخذ `price` وتعيد الناتج. `addVat(200)` **تستدعيها** وتعطي 228. الدالة تجعلك تكتب العمل مرة واحدة وتستخدمه 100 مرة، وتصلح الخطأ في مكان واحد. إذا وجدت نفسك تنسخ الأسطر الـ 3 نفسها، فهذه دالة تنتظر أن تُكتب.',
            '`function addVat(price) { return price * 1.14; }` declares a function named addVat that takes `price` and returns the result. `addVat(200)` **calls** it and gives 228. A function lets you write the work once and use it a hundred times, fixing a mistake in one place. When you catch yourself copying the same 3 lines, that is a function waiting to be written.'),
          ex: 'function addVat(price) {\n  return price * 1.14;\n}\nconsole.log(addVat(200), addVat(99.5));\nconst prices = [100, 250, 40];\nfor (const p of prices) console.log(p, "→", addVat(p).toFixed(2));', run: 'js' },
        { h: B('return: الدالة تعيد قيمة', 'return: a function gives back a value'),
          p: B('`return` يعيد قيمة إلى المكان الذي استدعى الدالة **ويخرج من الدالة فوراً** — أي سطر بعده لا يُنفَّذ. الدالة التي ليس فيها return تعيد `undefined`. فرّق بين دالة «تعيد» قيمة (تستطيع استخدامها في عملية حسابية) ودالة «تطبع» فقط (console.log داخلها) — الأولى أنفع بكثير وأسهل في الاختبار.',
            '`return` gives a value back to the caller **and leaves the function at once** — no line after it runs. A function without return gives `undefined`. Tell apart a function that «returns» a value (you can use it in a calculation) from one that only «prints» (console.log inside) — the first is far more useful and easier to test.'),
          ex: 'function printTotal(a, b) { console.log("total", a + b); }\nfunction getTotal(a, b) { return a + b; }\nconst x = printTotal(2, 3);\nconst y = getTotal(2, 3);\nconsole.log("printTotal gave", x, "| getTotal gave", y, "and y * 2 =", y * 2);', run: 'js' },
        { h: B('parameters وarguments', 'Parameters and arguments'),
          p: B('**parameters** هي الأسماء في تعريف الدالة (`function fee(city, weight)`)، و**arguments** هي القيم التي ترسلها وأنت تستدعي (`fee("Giza", 3)`). الترتيب مهم. إذا أرسلت أقل من المطلوب، يكون الناقص undefined؛ وإذا أرسلت أكثر، تُتجاهل الزيادة. عندما تزيد المدخلات على 3، أرسل **كائناً** (الدرس القادم).',
            '**Parameters** are the names in the function’s definition (`function fee(city, weight)`), and **arguments** are the values you pass when calling (`fee("Giza", 3)`). Order matters. Pass fewer than needed and the missing ones are undefined; pass more and the extra ones are ignored. Once there are more than 3 inputs, pass an **object** (next lesson).'),
          ex: 'function shippingFee(city, weightKg) {\n  const base = city === "Cairo" ? 40 : 60;\n  return base + Math.max(0, weightKg - 1) * 10;\n}\nconsole.log(shippingFee("Cairo", 1), shippingFee("Aswan", 4));\nconsole.log(shippingFee("Cairo"));          // weightKg is undefined → NaN\nconsole.log(shippingFee("Giza", 2, "extra")); // extra is ignored', run: 'js' },
        { h: B('الدالة تفعل شيئاً واحداً', 'A function does one thing'),
          p: B('دالة اسمها `processOrder` تنظّف وتحسب وترسل إيميل وتكتب في الشيت = يصعب اختبارها ويصعب تغيير جزء منها. قسّمها: `cleanOrder` و`computeTotal` و`sendEmail` و`saveRow`، ودالة رئيسية تستدعيها بالترتيب. الاسم يبدأ بفعل (`get` و`clean` و`build` و`is` و`send`) ويقول بالضبط ما تفعله.',
            'A function named `processOrder` that cleans, calculates, sends an email and writes to the sheet is hard to test and hard to change in part. Split it: `cleanOrder`, `computeTotal`, `sendEmail` and `saveRow`, plus a main function calling them in order. The name starts with a verb (`get`, `clean`, `build`, `is`, `send`) and says exactly what it does.'),
          ex: 'const cleanOrder = o => ({ ...o, email: o.email.trim().toLowerCase() });\nconst computeTotal = o => o.items.reduce((s, i) => s + i.qty * i.price, 0);\nconst isBigOrder = total => total >= 1000;\nfunction handle(order) {\n  const clean = cleanOrder(order);\n  const total = computeTotal(clean);\n  return { email: clean.email, total, big: isBigOrder(total) };\n}\nconsole.log(handle({ email: " A@B.COM ", items: [{ qty: 3, price: 400 }] }));', run: 'js' },
        { h: B('الـ hoisting ومتى تكون الدالة متاحة', 'Hoisting and when a function is available'),
          p: B('دوال `function name() {}` يتعرّف عليها JS قبل تشغيل الملف (hoisting)، فتستطيع أن تستدعيها **قبل** سطر تعريفها. هذا يسمح بأن تكتب الدالة الرئيسية في الأعلى والتفاصيل في الأسفل. لكن الدوال المخزّنة في متغير (`const f = () => {}`) لا تكون متاحة إلا بعد سطرها. عرّف المهم بوضوح ورتّب الملف لكي يُقرأ من أعلى إلى أسفل.',
            '`function name() {}` declarations are known to JS before the file runs (hoisting), so you can call them **before** their line. That lets you put the main function at the top and the details below. But functions stored in a variable (`const f = () => {}`) only exist after their line. Name the important things clearly and arrange the file to read from top to bottom.'),
          ex: 'console.log(greet("Sara"));   // works: declarations are hoisted\nfunction greet(name) {\n  return "Hello " + name;\n}\ntry {\n  console.log(shout("hi"));\n} catch (err) {\n  console.log("not yet:", err.message);\n}\nconst shout = s => s.toUpperCase() + "!";\nconsole.log(shout("hi"));', run: 'js' }
      ],
      practice: [
        B('اكتب 5 دوال صغيرة: ضريبة، خصم، تحويل عملة، تحويل حرارة، قسط.', 'Write 5 small functions: VAT, discount, currency conversion, temperature conversion, instalment.'),
        B('اكتب نسخة «تطبع» ونسخة «تعيد» للعملية الحسابية نفسها واستخدم الثانية في عملية حسابية أكبر.', 'Write a «printing» and a «returning» version of the same calculation, and use the second in a bigger one.'),
        B('استدعِ دالة بمدخلات ناقصة وزائدة وشاهد النتيجة.', 'Call a function with missing and extra arguments and look at the result.'),
        B('قسّم دالة كبيرة (اكتبها أولاً) إلى 4 دوال كل واحدة تفعل شيئاً واحداً.', 'Split a big function (write it first) into 4 functions doing one thing each.'),
        B('سمِّ 8 دوال بأسماء تبدأ بفعل.', 'Name 8 functions with names that start with a verb.'),
        B('جرّب استدعاء function قبل تعريفها وconst قبل تعريفها.', 'Try calling a function declaration before its line, and a const function before its line.')
      ],
      code: [
        { u: B('ملف بترتيب مقروء', 'A file in readable order'), p: 'main();\n\nfunction main() {\n  const orders = loadOrders();\n  console.log(summarise(orders));\n}\nfunction loadOrders() { return [{ total: 300 }, { total: 900 }]; }\nfunction summarise(list) { return { count: list.length, total: list.reduce((s, o) => s + o.total, 0) }; }' }
      ],
      words: [
        { t: 'function', m: B('كود له اسم يأخذ مدخلات ويعيد ناتجاً', 'named code that takes inputs and returns a result'), ex: 'function addVat(p) { … }' },
        { t: 'call', m: B('تستدعي الدالة لكي تعمل', 'to run a function'), ex: 'addVat(200)' },
        { t: 'parameter', m: B('اسم المدخل في تعريف الدالة', 'an input’s name in the function definition'), ex: 'function f(price)' },
        { t: 'return value', m: B('القيمة التي تعيدها الدالة', 'the value a function gives back'), ex: 'return total;' },
        { t: 'single responsibility', m: B('الدالة تفعل شيئاً واحداً فقط', 'a function does only one thing'), ex: 'cleanOrder vs sendEmail' },
        { t: 'hoisting', m: B('تعريف الدوال قبل تشغيل باقي الكود', 'declarations made known before the rest of the code runs'), ex: 'call before declare' },
        { t: 'reusable', m: B('يمكن استخدامه من جديد في أماكن كثيرة', 'usable again in many places'), ex: 'a reusable helper' }
      ],
      read: [{ lib: 'The Modern JavaScript Tutorial', what: B('Functions (كله مع التمارين).', 'Functions (all of it, with the exercises).') },
        { lib: 'MDN: JavaScript Guide', what: B('Functions: Defining functions وCalling functions.', 'Functions: Defining functions and Calling functions.') }],
      challenge: B('خذ سكربت تقرير الشهر الأول الخاص بك وأعد كتابته كدوال صغيرة (كل دالة 10 أسطر أو أقل، واسمها فعل)، ودالة `main` في الأعلى تُقرأ مثل الفهرس — ويبقى الناتج كما هو بالضبط.', 'Take your month-one report script and rewrite it as small functions (each 10 lines or fewer, named with a verb), with a `main` function at the top that reads like a table of contents — and the output exactly as before.'),
      quiz: [
        { q: B('الدالة التي ليس فيها return تعيد:', 'A function without return gives:'), o: ['undefined', 'null', '0'], a: 0, why: B('undefined تلقائياً.', 'undefined automatically.') },
        { q: B('السطر الذي بعد return:', 'The line after return:'), o: [B('لا يُنفَّذ', 'does not run'), B('يُنفَّذ', 'runs'), B('يُنفَّذ مرتين', 'runs twice')], a: 0, why: B('return يخرج.', 'return leaves.') },
        { q: B('في `fee("Giza", 3)` هذه القيم اسمها:', 'In `fee("Giza", 3)` those values are:'), o: ['arguments', 'parameters', 'returns'], a: 0, why: B('القيم وقت الاستدعاء.', 'The values at the call.') },
        { q: B('أفضل اسم لدالة تفحص الإيميل:', 'The best name for a function that checks an email:'), o: ['isValidEmail', 'email', 'check2'], a: 0, why: B('فعل/سؤال واضح.', 'A clear verb/question.') }
      ] },

    { title: B('المدخلات الذكية: الافتراضي والكائن وrest', 'Smart inputs: defaults, objects and rest'),
      goal: B('تعطي الدوال قيماً افتراضية، وترسل لها الإعدادات ككائن مفكوك، وتأخذ عدداً مفتوحاً من القيم.', 'Give functions default values, pass them settings as a destructured object, and take any number of values.'),
      learn: [
        { h: B('القيم الافتراضية', 'Default values'),
          p: B('`function fee(city, weightKg = 1)` إذا استُدعيت دون weightKg (أو بـ undefined) تأخذ 1. يمكن أن يكون الافتراضي عملية حسابية أو حتى parameter قبله: `function price(base, vat = base * 0.14)`. هذا يلغي `if (x === undefined) x = ...` من أول كل دالة. انتبه: `null` لا يشغّل الافتراضي، undefined فقط.',
            '`function fee(city, weightKg = 1)`: called without weightKg (or with undefined) it takes 1. A default can be a calculation, or even an earlier parameter: `function price(base, vat = base * 0.14)`. It removes `if (x === undefined) x = ...` from the top of every function. Careful: `null` does not trigger the default, only undefined.'),
          ex: 'function shippingFee(city, weightKg = 1, express = false) {\n  const base = city === "Cairo" ? 40 : 60;\n  return (base + (weightKg - 1) * 10) * (express ? 1.5 : 1);\n}\nconsole.log(shippingFee("Cairo"), shippingFee("Cairo", 3), shippingFee("Giza", 2, true));\nconsole.log(shippingFee("Cairo", undefined, true), shippingFee("Cairo", null));', run: 'js' },
        { h: B('كائن إعدادات بدلاً من مدخلات كثيرة', 'An options object instead of many inputs'),
          p: B('`sendInvoice("Sara", "s@x.com", true, false, "ar", 3)` — هل يفهم أحد ما هما true وfalse هنا؟ أرسل كائناً: `sendInvoice({ name, email, attachPdf: true, lang: "ar" })`، وفكّه في التعريف بقيم افتراضية: `function sendInvoice({ name, email, attachPdf = true, lang = "en", retries = 3 } = {})`. يُقرأ الاستدعاء مثل الكلام، والترتيب غير مهم.',
            '`sendInvoice("Sara", "s@x.com", true, false, "ar", 3)` — does anyone know what those trues and falses mean? Pass an object: `sendInvoice({ name, email, attachPdf: true, lang: "ar" })`, and destructure it in the definition with defaults: `function sendInvoice({ name, email, attachPdf = true, lang = "en", retries = 3 } = {})`. The call reads like a sentence, and order no longer matters.'),
          ex: 'function sendInvoice({ name, email, attachPdf = true, lang = "en", retries = 3 } = {}) {\n  if (!email) return "missing email";\n  return `to ${email} (${name ?? "customer"}) lang=${lang} pdf=${attachPdf} retries=${retries}`;\n}\nconsole.log(sendInvoice({ name: "Sara", email: "s@x.com", lang: "ar" }));\nconsole.log(sendInvoice({ email: "o@x.com", attachPdf: false }));\nconsole.log(sendInvoice());', run: 'js' },
        { h: B('rest: عدد مفتوح من القيم', 'Rest: any number of values'),
          p: B('`function sum(...numbers)` تجمّع كل الـ arguments في مصفوفة اسمها numbers. `sum(1, 2, 3)` و`sum(5)` و`sum()` كلها تعمل. يمكن أن تسبقها parameters عادية: `function log(level, ...parts)`. والعكس وقت الاستدعاء: `sum(...prices)` يفك مصفوفة إلى arguments.',
            '`function sum(...numbers)` gathers all the arguments into an array named numbers. `sum(1, 2, 3)`, `sum(5)` and `sum()` all work. Normal parameters can come first: `function log(level, ...parts)`. And the reverse at call time: `sum(...prices)` spreads an array into arguments.'),
          ex: 'function sum(...numbers) {\n  let s = 0;\n  for (const n of numbers) s += n;\n  return s;\n}\nconsole.log(sum(1, 2, 3), sum(5), sum());\nfunction log(level, ...parts) { console.log(`[${level.toUpperCase()}]`, ...parts); }\nlog("info", "order", 77, "saved");\nconst prices = [10, 20, 30];\nconsole.log(sum(...prices));', run: 'js' },
        { h: B('تعيد أكثر من قيمة', 'Returning more than one value'),
          p: B('تعيد الدالة قيمة واحدة، لكن هذه القيمة قد تكون **كائناً** (`return { total, vat, items }`) أو **مصفوفة** (`return [value, error]`). من يستدعي يفكّها بـ destructuring: `const { total, vat } = calc(order);`. الكائن أوضح لأن الأسماء تقول ما هي كل قيمة.',
            'A function returns one value, but that value can be an **object** (`return { total, vat, items }`) or an **array** (`return [value, error]`). The caller unpacks it with destructuring: `const { total, vat } = calc(order);`. The object is clearer, because the names say what each value is.'),
          ex: 'function calc(lines, vatRate = 0.14) {\n  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);\n  const vat = Math.round(subtotal * vatRate * 100) / 100;\n  return { subtotal, vat, total: subtotal + vat, count: lines.length };\n}\nconst { total, vat, count } = calc([{ qty: 2, price: 45 }, { qty: 1, price: 650 }]);\nconsole.log(total, vat, count);', run: 'js' },
        { h: B('الدالة النقية (pure)', 'The pure function'),
          p: B('الدالة **النقية**: المدخلات نفسها تعطي دائماً الناتج نفسه، ولا تغيّر أي شيء خارجها (لا تعدّل المصفوفة التي وصلتها، ولا متغيراً عاماً، ولا ترسل طلبات). هذه أسهل دوال على الإطلاق في الاختبار والفهم. اجعل أغلب كودك نقياً (الحسابات والتنظيف)، والأجزاء «غير النقية» (الشبكة والملفات والوقت) قليلة ومعزولة.',
            'A **pure** function always gives the same result for the same inputs and changes nothing outside itself (it does not edit the array it receives, nor a global variable, nor send requests). These are the easiest functions in the world to test and understand. Keep most of your code pure (calculations and cleaning), and the «impure» parts (network, files, time) few and isolated.'),
          ex: 'const cart = [{ sku: "A", qty: 1 }];\nfunction addItemImpure(list, item) { list.push(item); return list; }\nfunction addItemPure(list, item) { return [...list, item]; }\nconst a = addItemPure(cart, { sku: "B", qty: 2 });\nconsole.log(cart.length, a.length);   // 1 2: cart untouched\naddItemImpure(cart, { sku: "C", qty: 1 });\nconsole.log(cart.length);            // 2: changed!', run: 'js' }
      ],
      practice: [
        B('اكتب دالة شحن بـ 3 قيم افتراضية واستدعها 4 مرات بطرق مختلفة.', 'Write a shipping function with 3 defaults and call it 4 different ways.'),
        B('حوّل دالة بـ 6 مدخلات إلى دالة تأخذ كائن إعدادات مفكوكاً.', 'Turn a 6-argument function into one taking a destructured options object.'),
        B('اكتب `average(...nums)` تعيد 0 إذا لم توجد أرقام.', 'Write `average(...nums)` returning 0 when there are no numbers.'),
        B('اكتب دالة تعيد `{ ok, value, error }` وفكّها عند الاستدعاء.', 'Write a function returning `{ ok, value, error }` and unpack it at the call.'),
        B('اكتب نسختين نقية وغير نقية للعمل نفسه وأثبت الفرق.', 'Write pure and impure versions of the same job and show the difference.'),
        B('صنّف 6 دوال من عملك: نقية أم لا ولماذا.', 'Classify 6 functions from your work: pure or not, and why.')
      ],
      code: [
        { u: B('دالة بإعدادات افتراضية كاملة', 'A function with full default options'), p: 'function report({ title = "Report", currency = "EGP", decimals = 2, rows = [] } = {}) {\n  const total = rows.reduce((s, r) => s + r, 0);\n  return `${title}: ${total.toFixed(decimals)} ${currency}`;\n}\nconsole.log(report({ rows: [10.5, 4] }), "|", report());' }
      ],
      words: [
        { t: 'default parameter', m: B('قيمة افتراضية للمدخل إذا لم يُرسَل', 'a value used when the input is not passed'), ex: 'function f(x = 1)' },
        { t: 'options object', m: B('كائن إعدادات بدلاً من مدخلات كثيرة بالترتيب', 'a settings object instead of many ordered inputs'), ex: 'send({ email, lang })' },
        { t: 'rest parameter', m: B('...name يجمّع باقي المدخلات في مصفوفة', '...name gathers the remaining arguments into an array'), ex: 'function sum(...n)' },
        { t: 'pure function', m: B('المدخلات نفسها ← الناتج نفسه ودون تأثير في الخارج', 'same inputs → same output, with no outside effects'), ex: 'const add = (a, b) => a + b' },
        { t: 'side effect', m: B('تأثير خارج الدالة: تغيير بيانات، شبكة، ملف، طباعة', 'an effect outside the function: data change, network, file, printing'), ex: 'list.push(x)' },
        { t: 'signature', m: B('شكل الدالة: اسمها ومدخلاتها وناتجها', 'a function’s shape: name, inputs and output'), ex: 'calc(lines, vatRate) → { total }' },
        { t: 'readability', m: B('سهولة قراءة الكود وفهمه', 'how easy code is to read and understand'), ex: 'options objects help readability' }
      ],
      read: [{ lib: 'The Modern JavaScript Tutorial', what: B('Rest parameters and spread syntax، وDestructuring assignment: Smart function parameters.', 'Rest parameters and spread syntax, and Destructuring assignment: Smart function parameters.') },
        { lib: 'Eloquent JavaScript, 4th edition', what: B('Chapter 3: Functions (حتى Closure).', 'Chapter 3: Functions (up to Closure).') }],
      challenge: B('اكتب `buildMessage({ customer, order, lang = "ar", channel = "whatsapp", includeItems = true })` تعيد نص رسالة تأكيد طلب بالعربية أو الإنجليزية، مختصراً لواتساب ومفصّلاً للإيميل، ونقية تماماً (لا console.log داخلها) — مع 6 حالات اختبار ✓.', 'Write `buildMessage({ customer, order, lang = "ar", channel = "whatsapp", includeItems = true })` returning an order-confirmation text in Arabic or English, short for WhatsApp and detailed for email, and completely pure (no console.log inside) — with 6 test cases, all ✓.'),
      quiz: [
        { q: B('`function f(x = 5) { return x; } f(null)`:', '`function f(x = 5) { return x; } f(null)`:'), o: ['null', '5', 'undefined'], a: 0, why: B('الافتراضي لـ undefined فقط.', 'Defaults are for undefined only.') },
        { q: B('`function f(...a) { return a.length; } f(1, 2, 3)`:', '`function f(...a) { return a.length; } f(1, 2, 3)`:'), o: ['3', '1', '[1, 2, 3]'], a: 0, why: B('rest مصفوفة.', 'rest is an array.') },
        { q: B('الدالة النقية:', 'A pure function:'), o: [B('لا تغيّر شيئاً خارجها', 'changes nothing outside itself'), B('تطبع دائماً', 'always prints'), B('دون مدخلات', 'has no inputs')], a: 0, why: B('ودون side effects.', 'And has no side effects.') },
        { q: B('أوضح استدعاء:', 'The clearest call:'), o: ['send({ email, lang: "ar", pdf: true })', 'send(e, "ar", true, false)', 'send(true, true)'], a: 0, why: B('الأسماء تشرح.', 'The names explain.') }
      ] },

    { title: B('Arrow functions والدوال كقيم', 'Arrow functions and functions as values'),
      goal: B('تكتب arrow functions بشكل صحيح، وترسل دوالاً إلى دوال (callbacks)، وتخزّن الدوال في متغيرات وكائنات ومصفوفات.', 'Write arrow functions correctly, pass functions to functions (callbacks), and store functions in variables, objects and arrays.'),
      learn: [
        { h: B('شكل الـ arrow function', 'The shape of an arrow function'),
          p: B('`const double = x => x * 2;` مثل `function double(x) { return x * 2; }`. قواعد الكتابة: المدخل الواحد يمكن دون أقواس، وصفر أو أكثر من واحد يحتاج أقواساً `(a, b) =>` و`() =>`. إذا كان الجسم تعبيراً واحداً، تعيده **تلقائياً** دون return. وإذا كان أكثر من سطر، يجب `{ }` و`return`. وإذا كنت تعيد كائناً في سطر: `x => ({ id: x })` (بين قوسين).',
            '`const double = x => x * 2;` equals `function double(x) { return x * 2; }`. Writing rules: one input may skip the brackets; zero or several need them, `(a, b) =>` and `() =>`. If the body is a single expression it is returned **automatically**, without return. With more than one line you need `{ }` and `return`. And returning an object on one line: `x => ({ id: x })` (in brackets).'),
          ex: 'const double = x => x * 2;\nconst add = (a, b) => a + b;\nconst now = () => new Date().getFullYear();\nconst toRow = (name, total) => ({ name, total, vip: total > 1000 });\nconst describe = total => {\n  const label = total > 1000 ? "big" : "small";\n  return `${total} is ${label}`;\n};\nconsole.log(double(4), add(2, 3), typeof now(), toRow("Sara", 1200), describe(50));', run: 'js' },
        { h: B('الدوال قيم مثل أي قيمة', 'Functions are values like any other'),
          p: B('الدالة في JS **قيمة**: تُخزَّن في متغير، وتوضع في مصفوفة أو كائن، وتُرسَل إلى دالة أخرى، وتُعاد من دالة. هذا ما يجعل `map(fn)` و`addEventListener("click", fn)` و`setTimeout(fn, 1000)` ممكنة. عندما ترسل دالة، أرسل **اسمها** دون قوسين (`fn`)؛ القوسان `fn()` ينفّذانها.',
            'In JS a function is a **value**: it can be stored in a variable, put in an array or object, passed to another function and returned from one. That is what makes `map(fn)`, `addEventListener("click", fn)` and `setTimeout(fn, 1000)` possible. When you pass a function, pass its **name** without brackets (`fn`); `fn()` with brackets runs it.'),
          ex: 'const formatters = {\n  egp: n => n.toFixed(2) + " EGP",\n  usd: n => "$" + (n / 48).toFixed(2),\n  pct: n => (n * 100).toFixed(1) + "%"\n};\nconsole.log(formatters.egp(1250), formatters.usd(1250), formatters.pct(0.137));\nconst steps = [s => s.trim(), s => s.toLowerCase(), s => s.replaceAll(" ", "-")];\nlet slug = "  New Year Offer ";\nfor (const step of steps) slug = step(slug);\nconsole.log(slug);', run: 'js' },
        { h: B('callbacks: أرسل دالة تُنفَّذ لاحقاً', 'Callbacks: pass a function to run later'),
          p: B('الـ **callback** دالة ترسلها إلى دالة أخرى لكي تستدعيها **هي** في الوقت المناسب: «عندما يُضغط الزر نفّذ هذه»، «لكل عنصر نفّذ هذه»، «بعد ثانية نفّذ هذه». أنت تحدد **ماذا** يُفعل، والدالة الأخرى تحدد **متى** و**على من**. هذا أساس الأحداث وmethods المصفوفات والكود غير المتزامن.',
            'A **callback** is a function you pass to another function so that **it** calls it at the right moment: «when the button is clicked, run this», «for each item, run this», «after one second, run this». You decide **what** happens; the other function decides **when** and **on what**. It is the base of events, array methods and async code.'),
          ex: 'function forEachOrder(orders, callback) {\n  for (const o of orders) callback(o);\n}\nconst orders = [{ id: 1, total: 300 }, { id: 2, total: 1800 }];\nforEachOrder(orders, o => console.log("order", o.id));\nforEachOrder(orders, o => { if (o.total > 1000) console.log("VIP order", o.id); });\nsetTimeout(() => console.log("ran later (after the rest)"), 0);\nconsole.log("this prints first");', run: 'js' },
        { h: B('اكتب دالة تأخذ callback', 'Writing a function that takes a callback'),
          p: B('عندما تجد دالتين متشابهتين تختلفان في **خطوة واحدة**، اجعل هذه الخطوة callback. مثال: `countWhere(list, test)` تعدّ العناصر التي يعيد `test(x)` لها true — تستخدمها لعدّ المدفوع، أو الكبير، أو الذي من القاهرة، دون أن تكتب لوب جديداً كل مرة. هذا بالضبط ما يفعله `filter` وأخواته.',
            'When two functions are alike and differ in **one step**, make that step a callback. Example: `countWhere(list, test)` counts the items for which `test(x)` returns true — use it to count the paid ones, the big ones or the Cairo ones without writing a new loop each time. That is exactly what `filter` and its siblings do.'),
          ex: 'function countWhere(list, test) {\n  let n = 0;\n  for (const x of list) if (test(x)) n++;\n  return n;\n}\nconst orders = [\n  { total: 300, paid: true, city: "Cairo" }, { total: 1800, paid: false, city: "Giza" },\n  { total: 950, paid: true, city: "Cairo" }\n];\nconsole.log(countWhere(orders, o => o.paid));\nconsole.log(countWhere(orders, o => o.total > 900));\nconsole.log(countWhere(orders, o => o.city === "Cairo"));', run: 'js' },
        { h: B('this والـ arrow functions', 'this and arrow functions'),
          p: B('`this` داخل method عادية (`total() { return this.items... }`) يشير إلى الكائن. الـ arrow function **ليس لها this خاص بها** — تأخذه من المكان الذي كُتبت فيه. القاعدة العملية: استخدم method عادية للدوال **داخل الكائنات** التي تحتاج this، وarrow في كل مكان آخر (callbacks وmap والأحداث). سنتعمّق في this مع الكلاسات.',
            '`this` inside a normal method (`total() { return this.items... }`) points at the object. An arrow function **has no this of its own** — it borrows it from where it was written. The practical rule: use normal methods for functions **inside objects** that need this, and arrows everywhere else (callbacks, map, events). We dig into this with classes.'),
          ex: 'const cart = {\n  items: [100, 250],\n  total() { return this.items.reduce((a, b) => a + b, 0); },\n  badTotal: () => typeof this === "undefined" ? "this is undefined here" : "no items on this"\n};\nconsole.log(cart.total());\nconsole.log(cart.badTotal());', run: 'js' }
      ],
      practice: [
        B('حوّل 6 دوال function إلى arrow functions (منها واحدة تعيد كائناً).', 'Turn 6 function declarations into arrow functions (one returning an object).'),
        B('أنشئ كائن formatters فيه 4 دوال تنسيق واستخدمها.', 'Make a formatters object holding 4 formatting functions and use them.'),
        B('أنشئ مصفوفة خطوات تنظيف (دوال) ومرّ عليها لتطبيقها على نص.', 'Make an array of cleaning steps (functions) and run them over a string.'),
        B('اكتب `countWhere` وجرّبها بـ 4 callbacks مختلفة.', 'Write `countWhere` and try it with 4 different callbacks.'),
        B('اكتب `findFirst(list, test)` تعيد أول عنصر يحقق الشرط.', 'Write `findFirst(list, test)` returning the first item that passes the test.'),
        B('جرّب this في method عادية وفي arrow داخل كائن وشاهد الفرق.', 'Try this in a normal method and in an arrow inside an object and see the difference.')
      ],
      code: [
        { u: B('pipe: سلسلة خطوات', 'pipe: a chain of steps'), p: 'const pipe = (...fns) => input => fns.reduce((value, fn) => fn(value), input);\nconst cleanEmail = pipe(s => String(s ?? ""), s => s.trim(), s => s.toLowerCase());\nconsole.log(cleanEmail("  SARA@Mail.COM "), JSON.stringify(cleanEmail(null)));' }
      ],
      words: [
        { t: 'arrow function', m: B('دالة مختصرة بـ =>', 'a short function written with =>'), ex: 'x => x * 2' },
        { t: 'implicit return', m: B('إرجاع تلقائي في arrow من سطر واحد', 'the automatic return of a one-line arrow'), ex: 'x => x + 1' },
        { t: 'callback', m: B('دالة تُرسَل إلى دالة أخرى لتستدعيها', 'a function passed to another function to be called'), ex: 'btn.addEventListener("click", cb)' },
        { t: 'first-class function', m: B('الدوال قيم: تُخزَّن وتُرسل وتُرجَع', 'functions are values: stored, passed and returned'), ex: 'const f = add;' },
        { t: 'higher-order function', m: B('دالة تأخذ دالة أو تُرجع دالة', 'a function taking or returning a function'), ex: 'map(fn)' },
        { t: 'this', m: B('الكائن الذي استُدعيت عليه الـ method', 'the object a method was called on'), ex: 'this.items' },
        { t: 'method', m: B('دالة داخل كائن', 'a function inside an object'), ex: 'cart.total()' }
      ],
      read: [{ lib: 'The Modern JavaScript Tutorial', what: B('Function expressions وArrow functions, the basics.', 'Function expressions and Arrow functions, the basics.') },
        { lib: 'MDN: JavaScript Reference', what: B('Arrow function expressions: Description.', 'Arrow function expressions: Description.') }],
      challenge: B('اكتب مكتبة صغيرة `validators` (كائن دوال: required وemail وphone وmin وmax وoneOf) و`validate(record, rules)` تأخذ قواعد مثل `{ email: [required, email], qty: [required, min(1)] }` وتعيد كل الأخطاء — الـ min وmax دوال تعيد دوالاً.', 'Write a small `validators` library (an object of functions: required, email, phone, min, max, oneOf) and `validate(record, rules)` taking rules like `{ email: [required, email], qty: [required, min(1)] }` and returning every error — with min and max being functions that return functions.'),
      quiz: [
        { q: B('`const f = x => ({ x })` تعيد:', '`const f = x => ({ x })` returns:'), o: [B('كائن', 'an object'), 'undefined', B('خطأ', 'an error')], a: 0, why: B('الأقواس حول الكائن.', 'The brackets around the object.') },
        { q: B('كيف ترسل دالة كـ callback؟', 'How do you pass a function as a callback?'), o: [B('باسمها دون ()', 'by name, without ()'), B('بـ fn()', 'as fn()'), B('بين علامات تنصيص', 'in quotes')], a: 0, why: B('() تنفّذها.', '() runs it.') },
        { q: B('arrow function داخل كائن وتحتاج this:', 'An arrow function inside an object that needs this:'), o: [B('استخدم method عادية بدلاً منها', 'use a normal method instead'), B('ممتاز هكذا', 'that is fine'), B('ضع this في الأقواس', 'put this in brackets')], a: 0, why: B('arrow ليس لها this خاص.', 'Arrows have no own this.') },
        { q: B('higher-order function:', 'A higher-order function:'), o: [B('تأخذ دالة أو تعيد دالة', 'takes or returns a function'), B('سريعة', 'is fast'), B('في أول الملف', 'is at the top of the file')], a: 0, why: B('مثل map وfilter.', 'Like map and filter.') }
      ] },

    { title: B('النطاق والـ Closures', 'Scope and closures'),
      goal: B('تفهم من يرى أي متغير، وكيف تتذكر الدالة المتغيرات التي حولها (closure)، وتستخدم ذلك في العدّادات والـ cache والإعدادات.', 'Understand who sees which variable, how a function remembers the variables around it (closure), and use that for counters, caches and settings.'),
      learn: [
        { h: B('النطاق: الداخل يرى الخارج', 'Scope: inside sees outside'),
          p: B('لكل دالة ولكل بلوك `{}` نطاق. الكود **في الداخل** يستطيع قراءة المتغيرات التي **في الخارج** (وما هو أبعد حتى أعلى الملف)، لكن الخارج **لا يرى** الداخل. إذا وُجد متغيران بالاسم نفسه، يغلب الأقرب (shadowing) — تجنّبه لأنه مربك. المتغيرات العامة (أعلى الملف) قلّلها: أي دالة يمكن أن تغيّرها.',
            'Every function and every `{}` block has a scope. Code **inside** can read variables **outside** (and further out, up to the top of the file), but outside **cannot** see inside. If two variables share a name, the nearest wins (shadowing) — avoid it, it confuses. Keep global variables (top of the file) few: any function can change them.'),
          ex: 'const shop = "Nile Store";          // outer\nfunction receipt(total) {\n  const vat = total * 0.14;           // inner to receipt\n  return `${shop}: ${total + vat}`;   // inside reads outside ✓\n}\nconsole.log(receipt(100));\nconsole.log(typeof vat);              // "undefined": outside cannot see inside\nconst name = "outer";\nfunction shadow() { const name = "inner"; return name; }\nconsole.log(shadow(), name);', run: 'js' },
        { h: B('الـ Closure: الدالة تتذكر', 'Closure: the function remembers'),
          p: B('عندما تُعاد دالة من داخل دالة أخرى، تبقى **متذكرة** المتغيرات التي كانت حولها حتى بعد أن تنتهي الدالة الأم. هذا اسمه **closure**. مثال: `makeCounter()` تعيد دالة كل مرة تستدعيها تزيد عدّاداً خاصاً بها لا يستطيع أحد من الخارج لمسه. كل استدعاء لـ makeCounter ينشئ عدّاداً جديداً مستقلاً.',
            'When a function is returned from inside another function, it keeps **remembering** the variables that were around it, even after the outer function has finished. That is a **closure**. Example: `makeCounter()` returns a function that, each time you call it, increases its own private counter that nothing outside can touch. Each call to makeCounter makes a new, independent counter.'),
          ex: 'function makeCounter(start = 0) {\n  let count = start;\n  return () => {\n    count++;\n    return count;\n  };\n}\nconst invoices = makeCounter(1000);\nconst tickets = makeCounter();\nconsole.log(invoices(), invoices(), invoices());\nconsole.log(tickets(), tickets());\nconsole.log(typeof count);   // the counters are private', run: 'js' },
        { h: B('دوال تصنع دوالاً', 'Functions that make functions'),
          p: B('Closure يتيح لك أن تنشئ «مصنع» دوال بإعدادات: `const vatFor = rate => price => price * (1 + rate);` ثم `const egyptVat = vatFor(0.14);` و`const ksaVat = vatFor(0.15);`. كل دالة تتذكر نسبتها. هذا اسمه **partial application**، وستستخدمه لإنشاء validators وformatters وقواعد بإعدادات مختلفة.',
            'Closures let you build a «factory» of functions with settings: `const vatFor = rate => price => price * (1 + rate);` then `const egyptVat = vatFor(0.14);` and `const ksaVat = vatFor(0.15);`. Each function remembers its own rate. This is **partial application**, and you will use it to build validators, formatters and rules with different settings.'),
          ex: 'const vatFor = rate => price => Math.round(price * (1 + rate) * 100) / 100;\nconst egyptVat = vatFor(0.14);\nconst ksaVat = vatFor(0.15);\nconsole.log(egyptVat(100), ksaVat(100));\nconst minLength = n => text => String(text ?? "").length >= n || `needs ${n}+ characters`;\nconst atLeast3 = minLength(3);\nconsole.log(atLeast3("ab"), atLeast3("abcd"));', run: 'js' },
        { h: B('cache بالـ closure (memoize)', 'A cache with a closure (memoize)'),
          p: B('إذا كانت دالة بطيئة أو مكلفة (طلب API، عملية حسابية ثقيلة) وتُستدعى بالمدخل نفسه كثيراً، فخزّن النتائج: closure فيها Map تتذكر «هذا المدخل كان ناتجه كذا». الاستدعاء الثاني بالمدخل نفسه يعود فوراً. في الأتمتة هذا يوفّر طلبات API ويمنعك من تجاوز حد الـ rate limit.',
            'If a function is slow or costly (an API request, a heavy calculation) and is called with the same input often, store the results: a closure holding a Map that remembers «this input gave that result». The second call with the same input returns at once. In automation this saves API requests and keeps you under the rate limit.'),
          ex: 'function memoize(fn) {\n  const cache = new Map();\n  return arg => {\n    if (cache.has(arg)) return cache.get(arg);\n    const result = fn(arg);\n    cache.set(arg, result);\n    return result;\n  };\n}\nlet calls = 0;\nconst slowRate = currency => { calls++; return { USD: 48.5, EUR: 52.1 }[currency] ?? null; };\nconst rate = memoize(slowRate);\nconsole.log(rate("USD"), rate("USD"), rate("EUR"), rate("USD"));\nconsole.log("real calls:", calls);', run: 'js' },
        { h: B('فخ الـ closure في اللوب', 'The closure trap in loops'),
          p: B('مع `var` في لوب، كل الدوال التي أُنشئت داخله ترى المتغير **نفسه**، فتطبع كلها آخر قيمة. مع `let` لكل دورة متغير جديد، فتتذكر كل دالة قيمتها. هذا سبب آخر لاستخدام let/const فقط. ستقابل هذا الفخ في كود قديم يستخدم setTimeout داخل for.',
            'With `var` in a loop, every function created inside sees the **same** variable, so they all print the last value. With `let` each round gets a new variable, so each function remembers its own. One more reason to use only let/const. You will meet this trap in old code using setTimeout inside for.'),
          ex: 'const withVar = [], withLet = [];\nfor (var i = 1; i <= 3; i++) withVar.push(() => i);\nfor (let j = 1; j <= 3; j++) withLet.push(() => j);\nconsole.log("var:", withVar.map(f => f()));\nconsole.log("let:", withLet.map(f => f()));', run: 'js' }
      ],
      practice: [
        B('اكتب مثال shadowing وأعد التسمية فيه ليصبح واضحاً.', 'Write a shadowing example, then rename it to make it clear.'),
        B('أنشئ `makeCounter` وأنشئ منه 3 عدّادات مستقلة.', 'Write `makeCounter` and make 3 independent counters with it.'),
        B('أنشئ مصنع `discountFor(rate)` و3 دوال خصم منه.', 'Make a `discountFor(rate)` factory and 3 discount functions from it.'),
        B('أنشئ `memoize` وأثبت بعدّاد أن الدالة الأصلية استُدعيت مرة واحدة لكل مدخل.', 'Write `memoize` and prove with a counter that the original ran once per input.'),
        B('أعد إنتاج فخ var في اللوب وأصلحه بـ let.', 'Reproduce the var-in-a-loop trap and fix it with let.'),
        B('اكتب `makeIdGenerator(prefix)` يُخرج `INV-0001` و`INV-0002`...', 'Write `makeIdGenerator(prefix)` producing `INV-0001`, `INV-0002`...')
      ],
      code: [
        { u: B('once: الدالة تعمل مرة واحدة فقط', 'once: the function runs only once'), p: 'function once(fn) {\n  let done = false, result;\n  return (...args) => {\n    if (!done) { done = true; result = fn(...args); }\n    return result;\n  };\n}\nconst sendWelcome = once(email => `welcome sent to ${email}`);\nconsole.log(sendWelcome("a@x.com"), "|", sendWelcome("b@x.com"));' }
      ],
      words: [
        { t: 'scope chain', m: B('سلسلة النطاقات من الداخل إلى الخارج التي يبحث فيها JS', 'the chain of scopes from inside out that JS searches'), ex: 'inner → outer → global' },
        { t: 'closure', m: B('دالة تتذكر المتغيرات التي كانت حولها', 'a function remembering the variables around it'), ex: 'makeCounter()' },
        { t: 'shadowing', m: B('متغير داخلي باسم متغير خارجي نفسه يغطّي عليه', 'an inner variable hiding an outer one with the same name'), ex: 'const name inside and outside' },
        { t: 'global variable', m: B('متغير في أعلى الملف يستطيع أي أحد تغييره', 'a variable at the top level that anything can change'), ex: 'let config = …' },
        { t: 'factory function', m: B('دالة تصنع وتعيد دوالاً أو كائنات', 'a function that makes and returns functions or objects'), ex: 'vatFor(0.14)' },
        { t: 'memoize', m: B('تخزين نتائج دالة لكي لا تُحسب من جديد', 'storing a function’s results so they are not recomputed'), ex: 'memoize(fetchRate)' },
        { t: 'private state', m: B('بيانات لا يستطيع أحد من الخارج الوصول إليها', 'data nothing outside can reach'), ex: 'the counter inside a closure' }
      ],
      read: [{ lib: 'MDN: Closures', what: B('الصفحة كلها، وخصوصاً Practical closures وEmulating private methods.', 'The whole page, especially Practical closures and Emulating private methods.') },
        { lib: 'The Modern JavaScript Tutorial', what: B('Variable scope, closure (مع التمارين).', 'Variable scope, closure (with the exercises).') }],
      challenge: B('أنشئ `rateLimiter(maxPerMinute)` يعيد دالة `tryRun(task)`: إذا كان عدد مرات التشغيل في آخر 60 ثانية أقل من الحد تنفّذ وتعيد النتيجة، وإلا تعيد `{ waitMs }` — بـ closure فيها مصفوفة أوقات، وجرّبه بـ «ساعة وهمية» (دالة now تُرسَل إليه) لكي لا ينتظر الاختبار دقيقة فعلاً.', 'Build `rateLimiter(maxPerMinute)` returning a function `tryRun(task)`: if fewer runs than the limit happened in the last 60 seconds it runs the task and returns its result, otherwise it returns `{ waitMs }` — using a closure holding an array of times, and tested with a «fake clock» (a now function passed in) so the test does not really wait a minute.'),
      quiz: [
        { q: B('الكود داخل دالة يستطيع قراءة متغيرات:', 'Code inside a function can read variables:'), o: [B('التي خارجها', 'outside it'), B('التي داخل دوال أخرى', 'inside other functions'), B('لا شيء', 'none')], a: 0, why: B('من الداخل إلى الخارج.', 'Inside sees outside.') },
        { q: B('`const c = makeCounter(); c(); c();` آخر قيمة:', '`const c = makeCounter(); c(); c();` the last value:'), o: ['2', '1', '0'], a: 0, why: B('العدّاد يتذكر.', 'The counter remembers.') },
        { q: B('memoize يفيد عندما:', 'memoize helps when:'), o: [B('تكون الدالة بطيئة وتُستدعى بالمدخل نفسه', 'the function is slow and called with the same input'), B('الدالة تطبع', 'the function prints'), B('لا توجد مدخلات', 'there are no inputs')], a: 0, why: B('يوفّر الحساب.', 'It saves the work.') },
        { q: B('في `for (let i...) fns.push(() => i)` تعيد كل دالة:', 'In `for (let i...) fns.push(() => i)` each function returns:'), o: [B('قيمة i في دورتها', 'i’s value in its own round'), B('آخر قيمة', 'the last value'), 'undefined'], a: 0, why: B('let متغير جديد في كل دورة.', 'let makes a new variable each round.') }
      ] },

    { title: B('مشروع: مكتبة أدوات تنظيف وتنسيق', 'A project: a cleaning and formatting toolkit'),
      goal: B('تجمع الأسبوع في مكتبة دوال صغيرة نقية وقابلة لإعادة الاستخدام، بأسماء واضحة واختبارات، تستخدمها في كل مشاريعك القادمة.', 'Bring the week together in a small library of pure, reusable functions with clear names and tests, for use in all your future projects.'),
      learn: [
        { h: B('لماذا مكتبة خاصة بك', 'Why your own library'),
          p: B('ستكتب الأشياء نفسها في كل مشروع: تنظيف الهاتف والإيميل، أول حرف كبير، تنسيق المبالغ والتواريخ، التقريب إلى خانتين، حذف التكرار. اجمعها في ملف واحد `utils.mjs` بدوال نقية مختبرة، وانسخه إلى أي مشروع (أو Code node). هذا يوفّر ساعات ويقلل الأخطاء، ومع الوقت يصبح «صندوق أدواتك».',
            'You will write the same things in every project: cleaning a phone and an email, capitalising, formatting money and dates, rounding to two decimals, removing duplicates. Gather them in one `utils.mjs` file of tested pure functions, and copy it into any project (or Code node). It saves hours and reduces mistakes, and in time it becomes «your toolbox».'),
          ex: '// utils.mjs — the plan\n// text:   clean, titleCase, slugify, mask\n// numbers: round2, toNumber, money\n// people: cleanPhone, isValidPhone, cleanEmail, isValidEmail\n// lists:  unique, groupBy, sumBy\nconsole.log("toolkit plan ready");', run: 'js' },
        { h: B('دوال النصوص', 'Text functions'),
          p: B('كل دالة تقبل أي قيمة (حتى null) وتحوّلها إلى نص أولاً بـ `String(v ?? "")` — لكي لا تتعطل إذا وصلها حقل فارغ. `slugify` ينشئ اسماً صالحاً لملف أو رابط، و`mask` يخفي نص البيانات الحساسة. اجعل كل دالة قصيرة ومفهومة من اسمها.',
            'Every function accepts any value (even null) and turns it into text first with `String(v ?? "")` — so it never crashes on an empty field. `slugify` makes a name safe for a file or a link, and `mask` hides part of sensitive data. Keep each function short and clear from its name.'),
          ex: 'const text = v => String(v ?? "").trim();\nconst titleCase = v => text(v).toLowerCase().split(/\\s+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(" ");\nconst slugify = v => text(v).toLowerCase().replace(/[^a-z0-9\\u0600-\\u06FF]+/g, "-").replace(/^-+|-+$/g, "");\nconst mask = (v, keep = 3) => { const s = text(v); return s.length <= keep * 2 ? "*".repeat(s.length) : s.slice(0, keep) + "*".repeat(s.length - keep * 2) + s.slice(-keep); };\nconsole.log(titleCase("  aHMED ali "), slugify("New Offer: 50% OFF!"), mask("01012345678"), JSON.stringify(titleCase(null)));', run: 'js' },
        { h: B('دوال الأرقام والمبالغ', 'Number and money functions'),
          p: B('`toNumber` يقبل `"1,250.50"` و`"١٢٥٠"` (أرقام عربية) و`" 99 "` ويعيد رقماً أو null. `round2` للمبالغ. `money(n, currency)` يعيد نصاً منسّقاً بـ Intl. الأرقام العربية (٠١٢٣...) تُحوَّل بجدول بسيط — وهذا يحدث كثيراً في بيانات العملاء المصرية.',
            '`toNumber` accepts `"1,250.50"`, `"١٢٥٠"` (Arabic digits) and `" 99 "` and returns a number or null. `round2` for money. `money(n, currency)` returns formatted text with Intl. Arabic digits (`٠١٢٣...`) are converted with a simple table — common in Egyptian customer data.'),
          ex: 'const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";\nconst toWestern = s => String(s ?? "").replace(/[٠-٩]/g, d => AR_DIGITS.indexOf(d));\nconst toNumber = v => { const n = Number(toWestern(v).replaceAll(",", "").trim()); return v === "" || v == null || Number.isNaN(n) ? null : n; };\nconst round2 = n => Math.round(n * 100) / 100;\nconst money = (n, currency = "EGP") => new Intl.NumberFormat("en", { style: "currency", currency }).format(n);\nconsole.log(toNumber("1,250.50"), toNumber("١٢٥٠"), toNumber("abc"), toNumber(""));\nconsole.log(round2(10.005 + 0.1), money(1250.5), money(99, "USD"));', run: 'js' },
        { h: B('دوال القوائم', 'List functions'),
          p: B('`unique` لحذف المكرر (حتى بمفتاح: الإيميل نفسه)، و`groupBy` و`sumBy` بـ callback للمفتاح. عندما تأخذ الدالة callback، تعمل على أي شكل بيانات: `sumBy(orders, o => o.total)` و`groupBy(tickets, t => t.team)`. هذا تصميم مكتبات مثل lodash نفسه.',
            '`unique` removes duplicates (even by a key: the same email), plus `groupBy` and `sumBy` with a callback for the key. Because they take callbacks, they work on any data shape: `sumBy(orders, o => o.total)` and `groupBy(tickets, t => t.team)`. The same design as libraries such as lodash.'),
          ex: 'const unique = (list, key = x => x) => { const seen = new Set(); return list.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };\nconst groupBy = (list, key) => list.reduce((g, x) => { (g[key(x)] ??= []).push(x); return g; }, {});\nconst sumBy = (list, value) => list.reduce((s, x) => s + value(x), 0);\nconst people = [{ e: "a@x.com", city: "Cairo", t: 10 }, { e: "A@x.com".toLowerCase(), city: "Cairo", t: 5 }, { e: "b@x.com", city: "Giza", t: 7 }];\nconsole.log(unique(people, p => p.e).length, Object.keys(groupBy(people, p => p.city)), sumBy(people, p => p.t));', run: 'js' },
        { h: B('اختبر مكتبتك', 'Test your library'),
          p: B('المكتبة دون اختبارات ليست مكتبة. أنشئ دالة `test(name, got, want)` تقارن (بـ JSON.stringify للكائنات والمصفوفات) وتطبع ✓ أو ✗ وتعدّ. اكتب 3 حالات على الأقل لكل دالة منها حالة «غريبة» (null، نص فارغ، أرقام عربية). عندما تعدّل دالة لاحقاً، شغّل الاختبارات لتطمئن.',
            'A library without tests is not a library. Write a `test(name, got, want)` function that compares (with JSON.stringify for objects and arrays), prints ✓ or ✗ and keeps count. Write at least 3 cases per function, one of them «odd» (null, empty text, Arabic digits). When you change a function later, run the tests and relax.'),
          ex: 'let pass = 0, fail = 0;\nfunction test(name, got, want) {\n  const ok = JSON.stringify(got) === JSON.stringify(want);\n  ok ? pass++ : fail++;\n  console.log(ok ? "✓" : "✗", name, ok ? "" : `got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);\n}\nconst cleanPhone = v => String(v ?? "").replace(/\\D/g, "").replace(/^20(?=1)/, "0");\ntest("dashes", cleanPhone("010-1234-5678"), "01012345678");\ntest("country code", cleanPhone("+20 10 1234 5678"), "01012345678");\ntest("null", cleanPhone(null), "");\nconsole.log(`${pass} passed, ${fail} failed`);', run: 'js' }
      ],
      practice: [
        B('اكتب خطة utils فيها 4 مجموعات و12 دالة.', 'Write a utils plan with 4 groups and 12 functions.'),
        B('اكتب دوال النصوص الأربع وجرّبها على null ونص فارغ.', 'Write the four text functions and try them on null and empty text.'),
        B('اكتب toNumber يفهم الفواصل والأرقام العربية.', 'Write toNumber understanding separators and Arabic digits.'),
        B('اكتب unique بمفتاح وgroupBy وsumBy بـ callbacks.', 'Write unique with a key, and groupBy and sumBy with callbacks.'),
        B('اكتب دالة test و3 حالات لكل دالة.', 'Write a test function and 3 cases per function.'),
        B('استخدم المكتبة لتنظيف 10 صفوف حقيقية.', 'Use the library to clean 10 real rows.')
      ],
      code: [
        { u: B('ملف utils.mjs بالتصدير', 'utils.mjs with exports'), p: '// utils.mjs\nexport const text = v => String(v ?? "").trim();\nexport const round2 = n => Math.round(n * 100) / 100;\nexport const cleanEmail = v => text(v).toLowerCase();\n// in another file:\n// import { cleanEmail, round2 } from "./utils.mjs";', show: 1, lang: 'js' }
      ],
      words: [
        { t: 'utility function', m: B('دالة مساعدة عامة تستخدمها في كل مكان', 'a general helper function used everywhere'), ex: 'round2(n)' },
        { t: 'toolkit', m: B('مجموعة أدوات جاهزة', 'a set of ready tools'), ex: 'my utils toolkit' },
        { t: 'slug', m: B('اسم صالح لرابط أو ملف من حروف وأرقام وشرطات', 'a link- or file-safe name of letters, digits and dashes'), ex: 'new-offer-50-off' },
        { t: 'mask', m: B('إخفاء جزء من بيانات حساسة', 'hiding part of sensitive data'), ex: '010*****678' },
        { t: 'assertion', m: B('سطر يتأكد أن الناتج كالمتوقع', 'a line checking that a result is as expected'), ex: 'test("null", f(null), "")' },
        { t: 'export', m: B('تجعل دالة متاحة لملفات أخرى', 'making a function available to other files'), ex: 'export const round2 = …' },
        { t: 'import', m: B('تحضر دالة من ملف آخر', 'bringing in a function from another file'), ex: 'import { round2 } from "./utils.mjs"' }
      ],
      read: [{ lib: 'Eloquent JavaScript, 4th edition', what: B('Chapter 3: Closure وRecursion وGrowing functions وFunctions and side effects.', 'Chapter 3: Closure, Recursion, Growing functions, and Functions and side effects.') },
        { lib: 'Exercism: JavaScript track', what: B('حل تمرينين من concept «Functions» وتمرين «Closures».', 'Solve two exercises from the «Functions» concept and the «Closures» one.') }],
      challenge: B('حوّل المكتبة إلى ملف `utils.mjs` بـ export، وأنشئ `utils.test.mjs` يستورد كل الدوال ويشغّل 36 حالة اختبار ويضبط `process.exitCode = 1` إذا وُجد أي فشل — وشغّله بـ `node utils.test.mjs`.', 'Turn the library into a `utils.mjs` file with exports, and write `utils.test.mjs` that imports every function, runs 36 test cases and sets `process.exitCode = 1` on any failure — then run it with `node utils.test.mjs`.'),
      quiz: [
        { q: B('لماذا تبدأ دوال المكتبة بـ `String(v ?? "")`؟', 'Why do the library functions start with `String(v ?? "")`?'), o: [B('لكي لا تتعطل مع null أو undefined', 'so they never crash on null or undefined'), B('أسرع', 'faster'), B('مجرد عادة', 'just habit')], a: 0, why: B('الحقول الفارغة كثيرة.', 'Many fields are empty.') },
        { q: B('`toNumber("١٢")` في المكتبة يعيد:', '`toNumber("١٢")` in the library returns:'), o: ['12', 'NaN', 'null'], a: 0, why: B('يحوّل الأرقام العربية.', 'It converts Arabic digits.') },
        { q: B('ميزة `sumBy(list, fn)` أنها:', 'The advantage of `sumBy(list, fn)` is that it:'), o: [B('تعمل على أي شكل بيانات', 'works on any data shape'), B('لا تحتاج إلى callback', 'needs no callback'), B('ترتّب', 'sorts')], a: 0, why: B('الـ callback يحدد القيمة.', 'The callback picks the value.') },
        { q: B('كل دالة في المكتبة تحتاج:', 'Each library function needs:'), o: [B('حالات اختبار منها حالة غريبة', 'test cases, including an odd one'), B('console.log داخلها', 'a console.log inside'), B('متغير عام', 'a global variable')], a: 0, why: B('ثقة عندما تعدّل.', 'Confidence when you change it.') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تراجع الدوال والنطاق والـ closures، وتسلّم مكتبة مختبرة ومشروعاً يستخدمها، وتجتاز اختبار الأسبوع.', 'Review functions, scope and closures, deliver a tested library and a project using it, and pass the weekly test.'),
      review: [
        B('الدالة اسم لعمل يتكرر: parameters داخلة وreturn خارجة، وشيء واحد فقط.', 'A function names repeated work: parameters in, return out, one job only.'),
        B('return يخرج فوراً، ودونه يكون الناتج undefined.', 'return leaves at once; without it the result is undefined.'),
        B('قيم افتراضية لـ undefined فقط، وكائن إعدادات عندما تكثر المدخلات.', 'Defaults are for undefined only; use an options object when inputs pile up.'),
        B('`...rest` يجمّع، و`...spread` يفك.', '`...rest` gathers, and `...spread` unpacks.'),
        B('الدالة النقية لا تغيّر شيئاً خارجها وأسهل في الاختبار.', 'A pure function changes nothing outside itself and is easiest to test.'),
        B('arrow: السطر الواحد يعيد تلقائياً، والكائن بين ()، وليس لها this خاص.', 'Arrows: one line returns automatically, an object goes in (), and no own this.'),
        B('الدوال قيم: تُرسَل callbacks وتُخزَّن في كائنات ومصفوفات.', 'Functions are values: passed as callbacks and stored in objects and arrays.'),
        B('Closure: الدالة تتذكر متغيراتها — عدّادات ومصانع دوال وcache.', 'Closures: functions remember their variables — counters, function factories and caches.')
      ],
      project: B('**مشروع الأسبوع: «مكتبة أدواتي + منظّف قائمة».**\n1. `utils.mjs` فيه 14 دالة نقية على الأقل في 4 مجموعات (النصوص، الأرقام والمبالغ، الأشخاص، القوائم) بـ export، وكل دالة تتحمّل null.\n2. `utils.test.mjs` فيه 3 حالات لكل دالة ويُخرج exit code 1 إذا وُجد فشل.\n3. `clean-list.mjs` يستورد المكتبة ويستخدمها على 25 صف عميل (اكتبها بأخطاء): التنظيف، التحقق، حذف المكرر بالإيميل، التجميع بالمدينة، الإجمالي بـ sumBy.\n4. استخدم closure واحدة على الأقل (مثلاً `makeIdGenerator` لأرقام العملاء الجدد، أو memoize).\n5. اطبع تقريراً بالـ formatters الخاصة بك، ولا يوجد أي console.log داخل utils.',
        '**Weekly project: «my toolkit + a list cleaner».**\n1. `utils.mjs` holding at least 14 pure functions in 4 groups (text, numbers and money, people, lists) with exports, each handling null.\n2. `utils.test.mjs` with 3 cases per function, exiting with code 1 on any failure.\n3. `clean-list.mjs` importing the library and using it on 25 customer rows (write them with mistakes): clean, validate, remove duplicates by email, group by city, total with sumBy.\n4. Use at least one closure (for instance `makeIdGenerator` for new customer numbers, or memoize).\n5. Print a report with your formatters, and no console.log at all inside utils.'),
      test: [
        { q: B('`function f(a, b = 2) { return a + b; } f(3)`:', '`function f(a, b = 2) { return a + b; } f(3)`:'), o: ['5', 'NaN', '3'], a: 0, why: B('b افتراضي 2.', 'b defaults to 2.') },
        { q: B('`const g = () => { 5 }; g()`:', '`const g = () => { 5 }; g()`:'), o: ['undefined', '5', B('خطأ', 'an error')], a: 0, why: B('مع {} يجب return.', 'With {} you need return.') },
        { q: B('`const h = () => 5; h()`:', '`const h = () => 5; h()`:'), o: ['5', 'undefined', '"5"'], a: 0, why: B('إرجاع تلقائي.', 'Implicit return.') },
        { q: B('`function s(...n) { return n; } s()`:', '`function s(...n) { return n; } s()`:'), o: ['[]', 'undefined', 'null'], a: 0, why: B('مصفوفة فارغة.', 'An empty array.') },
        { q: B('أي دالة نقية؟', 'Which function is pure?'), o: ['const add = (a, b) => a + b', 'const log = x => console.log(x)', 'const push = x => list.push(x)'], a: 0, why: B('لا توجد side effects.', 'No side effects.') },
        { q: B('ترسل دالة اسمها handle كـ callback:', 'Passing a function named handle as a callback:'), o: ['btn.addEventListener("click", handle)', 'btn.addEventListener("click", handle())', 'btn.addEventListener("click", "handle")'], a: 0, why: B('دون ().', 'Without ().') },
        { q: B('متغير عُرّف داخل دالة:', 'A variable declared inside a function:'), o: [B('لا يُرى خارجها', 'is not visible outside it'), B('يُرى في كل الملف', 'is visible in the whole file'), B('يصبح global', 'becomes global')], a: 0, why: B('نطاق الدالة.', 'Function scope.') },
        { q: B('`const mk = n => () => n * 2; mk(4)()`:', '`const mk = n => () => n * 2; mk(4)()`:'), o: ['8', 'function', 'NaN'], a: 0, why: B('closure تتذكر n.', 'The closure remembers n.') },
        { q: B('العدّادان `a = makeCounter()` و`b = makeCounter()`:', 'The counters `a = makeCounter()` and `b = makeCounter()`:'), o: [B('مستقلان', 'are independent'), B('يشتركان في العدّ نفسه', 'share the same count'), B('واحد فقط يعمل', 'only one works')], a: 0, why: B('كل استدعاء closure جديدة.', 'Each call makes a new closure.') },
        { q: B('memoize يخزّن:', 'memoize stores:'), o: [B('نتائج الدالة لكل مدخل', 'the function’s result per input'), B('الكود', 'the code'), B('الأخطاء فقط', 'only errors')], a: 0, why: B('cache.', 'A cache.') },
        { q: B('أفضل توقيع لدالة إرسال بـ 6 إعدادات:', 'The best signature for a send function with 6 settings:'), o: ['send({ to, subject, lang, pdf, cc, retries })', 'send(to, subject, lang, pdf, cc, retries)', 'send(settings1, settings2)'], a: 0, why: B('كائن مفكوك واضح.', 'A clear destructured object.') },
        { q: B('`this` داخل arrow function في كائن:', '`this` inside an arrow function in an object:'), o: [B('ليس الكائن', 'is not the object'), B('هو الكائن', 'is the object'), B('هو الدالة', 'is the function')], a: 0, why: B('arrow تأخذ this من الخارج.', 'Arrows take this from outside.') }
      ] }
  ]
};
