// JavaScript week 13, day 3 — async and await: the chain reads like plain lines, try works again, the forgotten await, one after the other or together, and loops that really wait.
// Checked 2027-01-02 in Node 24 and Edge. The times in lesson 4 were measured with timers of 300 ms.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('async وawait: انتظار يُقرأ بسهولة', 'async and await: waiting that reads well'),
  goal: B('تكتب خطوات تنتظر كأنها أسطر عادية، وتلتقط أخطاءها بـ`try`، وتعرف وجه `await` المنسية، وتختار بين «واحداً بعد آخر» و«معاً»، وتكتب حلقة تنتظر فعلاً.',
        'You write steps that wait as if they were plain lines, catch their errors with `try`, know the face of a forgotten `await`, choose between “one after the other” and “together”, and write a loop that really waits.'),
  learn: [
    L(B('السلسلة تصير أسطراً عادية', 'The chain becomes plain lines'),
      B('سلسلة الأمس، مكتوبة بطريقتين:\n\n```js\nfunction summary(id) {\n  return getCustomer(id).then(customer =>\n    getOrders(customer.id).then(orders => `${customer.name}: ${orders.length}`));\n}\n\nasync function summary(id) {\n  const customer = await getCustomer(id);\n  const orders = await getOrders(customer.id);\n  return `${customer.name}: ${orders.length}`;\n}\n```\n\nهما الشيء نفسه بالضبط. ‏`await` تعني: قف **هنا في هذه الدالة** حتى يصل الجواب، ثم أعطني إياه. والخيط لا يقف: يذهب ليخدم غيرك ويعود.\n\n**قاعدتان:**\n\n1. ‏`await` مكانها داخل دالة مكتوب قبلها `async`. وتعمل أيضاً في أعلى ملف `.mjs`، وفي الكونسول، وفي Code node في n8n.\n2. **دالة `async` تعيد وعداً دائماً**، ولو كتبت `return 5`. فمن يناديها يحتاج إلى `await` أيضاً.\n\n```js\nconst a = summary(7);           // a promise\nconst b = await summary(7);     // "Reem: 2"\n```\n\nوهكذا تنتشر `async` إلى أعلى، من أصغر دالة حتى مستمع الضغطة:\n\n```js\nbutton.addEventListener("click", async () => {\n  status.textContent = await summary(7);\n});\n```\n\n**وماذا حدث للمتغيرات؟** ‏`customer` تُرى في كل السطور بعدها. لا تداخل، ولا كائن مؤقت يحمل الاثنين.\n\nالأقواس مهمة حين تأخذ جزءاً من الجواب: `(await getOrders(7)).length`. بدونها تسأل الوعد نفسه عن طوله.',
        'Yesterday\'s chain, written in two ways:\n\n```js\nfunction summary(id) {\n  return getCustomer(id).then(customer =>\n    getOrders(customer.id).then(orders => `${customer.name}: ${orders.length}`));\n}\n\nasync function summary(id) {\n  const customer = await getCustomer(id);\n  const orders = await getOrders(customer.id);\n  return `${customer.name}: ${orders.length}`;\n}\n```\n\nThey are exactly the same thing. `await` means: stop **here, in this function**, until the answer is there, and then give it to me. The thread does not stop: it goes to serve others, and comes back.\n\n**Two rules:**\n\n1. `await` lives in a function with `async` written before it. It also works at the top of an `.mjs` file, in the console, and in the Code node of n8n.\n2. **An `async` function always returns a promise**, even if you write `return 5`. So those who call it need an `await` too.\n\n```js\nconst a = summary(7);           // a promise\nconst b = await summary(7);     // "Reem: 2"\n```\n\nSo the `async` spreads upwards, from the smallest function to the listener of a press:\n\n```js\nbutton.addEventListener("click", async () => {\n  status.textContent = await summary(7);\n});\n```\n\n**And what happened to the variables?** `customer` is seen in all the lines after it. There is no nesting, and no object in between that carries both.\n\nThe brackets matter when you take a part of the answer: `(await getOrders(7)).length`. Without them you ask the promise itself how long it is.'),
      `const later = value => new Promise(ready => setTimeout(() => ready(value), 5));
const getCustomer = id => later({ id, name: "Reem" });
const getOrders = id => later([{ id: 1042 }, { id: 1057 }]);

async function summary(id) {
  const customer = await getCustomer(id);
  const orders = await getOrders(customer.id);
  return \`\${customer.name}: \${orders.length} orders\`;
}

async function main() {
  console.log("without await:", summary(7));
  console.log("with await:   ", await summary(7));
}
main();
console.log("main() is waiting, and this line is not");`,
      B('‏`constructor` أو `render()` تصير `async` «لأن داخلها `await`»، فتُرسم الصفحة قبل وصول البيانات. اجعل التحميل في دالة، والرسم في دالة أخرى تُنادى حين تصل.', 'A `render()` becomes `async` “because there is an `await` in it”, and the page is drawn before the data are there. Put the loading in one function, and the drawing in another that is called when they have come.'), { run: 'js' }),
    L(B('‏`try` تعمل من جديد', '`try` works again'),
      B('يوم الأحد قلنا إن `try` تنتهي قبل أن يقع الخطأ. مع `await` الدالة **ما زالت واقفة داخل `try`**، فتلتقطه:\n\n```js\nasync function load() {\n  spinner.hidden = false;\n  try {\n    const orders = await getOrders(7);\n    draw(orders);\n  } catch (error) {\n    status.textContent = "The orders did not load. Try again.";\n    console.error(error);\n  } finally {\n    spinner.hidden = true;\n  }\n}\n```\n\nكل ما عرفته في الأسبوع الثامن يعود كما هو: التقط حيث تعرف ماذا تفعل، ولا تُسكت شيئاً، ونظّف في `finally`.\n\n**وفخ واحد دقيق: `return` داخل `try`.**\n\n```js\nasync function price(id) {\n  try {\n    return getPrice(id);            // leaves the try at once, with a promise\n  } catch { return lastPrice; }     // never\n}\n```\n\nأعدت الوعد نفسه وخرجت من `try`. حين يفشل بعد قليل لا أحد يحرسه. اكتب `return await getPrice(id)` **داخل `try`**. وفي أي مكان آخر لا تحتاج إليها.\n\n**و`try` صغيرة أفضل.** في المثال الأول لو كان الخطأ في `draw` لقالت الرسالة «لم تُحمَّل الطلبات»، وقد حُمّلت. ضع داخلها ما قد يفشل من الخارج، وما بعده خارجها:\n\n```js\nlet orders;\ntry { orders = await getOrders(7); }\ncatch (error) { return say("The orders did not load"); }\ndraw(orders);                       // a mistake here is OUR mistake, and looks like one\n```\n\n**ومن ينادي `load()` بلا `await`؟** المستمع، وآخر سطر في البرنامج. هناك لا أحد فوقه. إما أن تلتقط الدالة كل شيء بنفسها، وإما `load().catch(report)`.',
        'On the first day we said that a `try` is over before the error happens. With an `await` the function **is still standing inside the `try`**, so it catches it:\n\n```js\nasync function load() {\n  spinner.hidden = false;\n  try {\n    const orders = await getOrders(7);\n    draw(orders);\n  } catch (error) {\n    status.textContent = "The orders did not load. Try again.";\n    console.error(error);\n  } finally {\n    spinner.hidden = true;\n  }\n}\n```\n\nAll that you learned in week eight comes back as it was: catch where you know what to do, make nothing silent, and clean up in the `finally`.\n\n**And there is one fine trap: a `return` inside a `try`.**\n\n```js\nasync function price(id) {\n  try {\n    return getPrice(id);            // leaves the try at once, with a promise\n  } catch { return lastPrice; }     // never\n}\n```\n\nYou returned the promise itself and left the `try`. When it fails a little later, nobody guards it. Write `return await getPrice(id)` **inside a `try`**. You do not need it anywhere else.\n\n**And a small `try` is better.** In the first example, if the mistake were in `draw`, the message would say “the orders did not load”, and they did. Put into it what may fail from outside, and the rest after it:\n\n```js\nlet orders;\ntry { orders = await getOrders(7); }\ncatch (error) { return say("The orders did not load"); }\ndraw(orders);                       // a mistake here is OUR mistake, and looks like one\n```\n\n**And who calls `load()` without an `await`?** A listener, and the last line of a program. There is nobody above them. Either the function catches all by itself, or `load().catch(report)`.'),
      `const getPrice = id => new Promise((ok, no) => setTimeout(() => id === "house" ? ok(25) : no(new Error(\`no price for \${id}\`)), 5));

async function careless(id) {
  try { return getPrice(id); }              // the promise goes out, and the guard stays behind
  catch { return "last price"; }
}
async function careful(id) {
  try { return await getPrice(id); }
  catch (error) { return \`last price (\${error.message})\`; }
  finally { console.log("asked for", id); }
}

(async () => {
  console.log(await careful("house"));
  console.log(await careful("gold"));
  console.log(await careless("gold").catch(error => \`not caught inside: \${error.message}\`));
})();`,
      B('نقلت الكود من `then` إلى `await` وحذفت `.catch()` من آخر السلسلة، ونسيت أن تضع `try` مكانها. في اليوم الأول يعمل كل شيء، وفي أول انقطاع صفحة صامتة.', 'You moved the code from `then` to `await`, took the `.catch()` from the end of the chain, and forgot to put a `try` in its place. On the first day all works, and at the first failure the page is silent.'), { run: 'js' }),
    L(B('‏`await` المنسية', 'The forgotten `await`'),
      B('هذا أكثر خطأ في الكود غير المتزامن، وهو **لا يعطي خطأ**. تعلّم أن تعرف وجهه:\n\n| ما تراه | ما حدث |\n|---|---|\n| `[object Promise]` في الصفحة أو في رسالة عميل | وُضع الوعد في نص |\n| `Promise { <pending> }` في الطرفية | طُبع الوعد لا جوابه |\n| `orders.map is not a function` | ‏`orders` وعد، لا مصفوفة |\n| `undefined` مكان الاسم | ‏`customer.name`، و`customer` وعد |\n| شرط صحيح دائماً | الوعد كائن |\n| `NaN` أو `0` في المجموع | حساب مع وعد |\n| «حُفظ» ظهرت ولا ملف | لم ينتظر أحد نهاية الحفظ |\n\nوالأخير هو الأخطر:\n\n```js\nasync function placeOrder(order) {\n  save(order);                       // forgot the await\n  return "saved";                    // says so before it is true\n}\n```\n\nلا خطأ، ولا تحذير. وإن فشل الحفظ جاء سطر أحمر وحيد، بعد أن قيل لريم «وصل طلبك».\n\n**سؤال واحد يكشفها:** هل الدالة التي أناديها تعيد وعداً؟ مرّر الفأرة فوق اسمها في VS Code. إن قرأت `Promise<…>` فأين `await`؟\n\n**وأحياناً تتركها عن قصد:** سطر في سجل الإحصاء لا يستحق أن ينتظره العميل. قل ذلك صراحة، والتقط خطأه:\n\n```js\nvoid log(order).catch(console.warn);     // on purpose: nobody waits for the log\n```\n\nكلمة `void` تقول للقارئ: لم أنسَ. وهناك أدوات تبحث عن النسيان في المشروع كله، نراها مع TypeScript.',
        'This is the most common mistake in asynchronous code, and it **gives no error**. Learn to know its face:\n\n| What you see | What happened |\n|---|---|\n| `[object Promise]` in the page, or in a message to a customer | the promise was put into a text |\n| `Promise { <pending> }` in the terminal | the promise was printed, and not its answer |\n| `orders.map is not a function` | `orders` is a promise, and no array |\n| `undefined` in place of a name | `customer.name`, and `customer` is a promise |\n| a condition that is always true | a promise is an object |\n| `NaN` in the total | a sum with a promise in it |\n| “Saved” showed, and there is no file | nobody waited for the end of the saving |\n\nAnd the last one is the most dangerous:\n\n```js\nasync function placeOrder(order) {\n  save(order);                       // forgot the await\n  return "saved";                    // says so before it is true\n}\n```\n\nNo error, and no warning. And if the saving fails, there is one lonely red line, after Reem was told “we have your order”.\n\n**One question finds it:** does the function that I call return a promise? Put the mouse on its name in VS Code. If you read `Promise<…>`, where is the `await`?\n\n**And now and then you leave it out on purpose:** a line in the statistics is not worth letting a customer wait. Say so, and catch its error:\n\n```js\nvoid log(order).catch(console.warn);     // on purpose: nobody waits for the log\n```\n\nThe word `void` tells the reader: I did not forget. And there are tools that look for forgotten ones in a whole project. We see them with TypeScript.'),
      `const later = value => new Promise(ready => setTimeout(() => ready(value), 5));
const getTotal = () => later(50), isPaid = () => later(false);

(async () => {
  const total = getTotal(), paid = isPaid();             // both forgot the await
  console.log(\`Your total: \${total} SAR\`);
  console.log("with delivery:", total + 20);
  console.log(paid ? "ship it!" : "wait for the money");

  console.log(\`Your total: \${await total} SAR\`);
  console.log("with delivery:", await total + 20);
  console.log(await paid ? "ship it!" : "wait for the money");
})();`,
      B('اختبارك نجح لأن الوعد «صحيح»: `if (await_forgotten())`. جرّب دائماً الحالة التي يجب أن تفشل: طلباً غير مدفوع، ومنتجاً غير موجود.', 'Your trial passed because a promise counts as true. Always try the case that has to fail too: an order that is not paid, a product that does not exist.'), { run: 'js' }),
    L(B('واحداً بعد آخر، أم معاً؟', 'One after the other, or together?'),
      B('لوحة الصباح تحتاج إلى ثلاثة أشياء، وكل منها 300 جزء من الألف:\n\n```js\nconst orders = await getOrders();         // 300\nconst stock = await getStock();           // 300 more\nconst weather = await getWeather();       // 300 more: about 900\n```\n\nلا أحد منها يحتاج إلى الآخر، ومع ذلك وقفت ثلاث مرات. تذكّر: **العمل يبدأ عند النداء، لا عند `await`**. فابدأها كلها، ثم انتظر:\n\n```js\nconst [orders, stock, weather] = await Promise.all([getOrders(), getStock(), getWeather()]);\n// about 300: as long as the slowest\n```\n\nالقياس على جهازي: ‏930 مقابل 322. والدالة `Promise.all` هي درس الغد.\n\n**متى تكتب واحداً بعد آخر؟**\n\n- **الثاني يحتاج إلى جواب الأول:** العميل ثم طلباته.\n- **الترتيب جزء من المعنى:** احجز المخزون، ثم خذ المال.\n- **الطرف الآخر لا يتحمل:** مئة سؤال معاً لخدمة تسمح بخمسة.\n\n**لا تكتبها هكذا:**\n\n```js\nconst a = getOrders(), b = getStock();     // both started\nconst orders = await a;                     // a takes its time…\nconst stock = await b;                      // …and b failed meanwhile, with nobody around it\n```\n\nيبدو ذكياً، وفيه ثقب: إن فشل `b` وأنت واقف عند `a`، فهو في تلك اللحظة وعد فاشل بلا من يلتقطه. وNode يوقف البرنامج. ‏`Promise.all` تحرس الكل من البداية.\n\n**كيف ترى المشكلة؟** ارسم سطرين: متى بدأ كل عمل ومتى انتهى. في أدوات المتصفح يرسمها لك `Network`: درج يعني واحداً بعد آخر، وأعمدة متوازية تعني معاً.',
        'The board of the morning needs three things, and each takes 300 milliseconds:\n\n```js\nconst orders = await getOrders();         // 300\nconst stock = await getStock();           // 300 more\nconst weather = await getWeather();       // 300 more: about 900\n```\n\nNone of them needs another, and still you stopped three times. Remember: **the work begins at the call, and not at the `await`**. So start them all, and then wait:\n\n```js\nconst [orders, stock, weather] = await Promise.all([getOrders(), getStock(), getWeather()]);\n// about 300: as long as the slowest\n```\n\nMeasured on my computer: 930 against 322. And the function `Promise.all` is tomorrow\'s lesson.\n\n**When do you write one after the other?**\n\n- **The second needs the answer of the first:** the customer, and then the orders.\n- **The order has a meaning:** keep the stock aside, and then take the money.\n- **The other side cannot take it:** a hundred questions together, for a service that allows five.\n\n**Do not write it like this:**\n\n```js\nconst a = getOrders(), b = getStock();     // both started\nconst orders = await a;                     // a takes its time…\nconst stock = await b;                      // …and b failed meanwhile, with nobody around it\n```\n\nIt looks clever, and has a hole: if `b` fails while you are standing at `a`, it is at that moment a failed promise that nobody catches. And Node stops the program. `Promise.all` guards them all from the start.\n\n**How do you see the problem?** Draw two lines: when did each job begin, and when did it end. In the tools of the browser, `Network` draws them for you: stairs mean one after the other, and bars side by side mean together.'),
      `const job = (name, ms) => new Promise(ready => setTimeout(() => ready(name), ms));
const round = ms => \`\${Math.round(ms / 10) * 10} ms\`;

(async () => {
  let start = Date.now();
  await job("orders", 30); await job("stock", 30); await job("weather", 30);
  console.log("one after the other: about 90 →", Date.now() - start >= 88);

  start = Date.now();
  const got = await Promise.all([job("orders", 30), job("stock", 30), job("weather", 30)]);
  console.log("together: below 80 →", Date.now() - start < 80, got);
})();`,
      B('«جعلتُ كل شيء معاً فصار أسرع»، ومنها أخذ المال قبل التأكد من المخزون. المعاً للقراءة. والكتابة التي يعتمد بعضها على بعض تبقى سطراً بعد سطر.', '“I put everything together and it is faster”, and that included taking the money before the stock was sure. Together is for reading. Writes that depend on each other stay line after line.'), { run: 'js' }),
    L(B('حلقات تنتظر فعلاً', 'Loops that really wait'),
      B('ترسل رسالة لكل عميل، ثم تكتب «انتهى»:\n\n```js\ncustomers.forEach(async customer => {\n  await send(customer);\n});\nconsole.log("all sent");          // printed first, before a single one\n```\n\n‏`forEach` تنادي دالتك وترمي ما تعيده. ودالتك تعيد وعداً. فلا أحد ينتظر، ولا أحد يلتقط الخطأ. **`await` لا توقف إلا الدالة التي هي فيها**، وهي هنا الدالة الصغيرة.\n\n| تريد | اكتب |\n|---|---|\n| واحداً بعد آخر | `for (const c of customers) await send(c);` |\n| كلها معاً، والأجوبة بالترتيب | `await Promise.all(customers.map(send))` |\n| خمسة في كل مرة | درس الغد |\n\n**و`map` مع `async`** تعطيك مصفوفة **وعود**، لا أجوبة. لذلك تلزمها `Promise.all`:\n\n```js\nconst totals = await Promise.all(ids.map(async id => (await getOrder(id)).total));\n```\n\n**و`filter` لا تعرف الوعود أبداً:**\n\n```js\nconst paid = orders.filter(async o => await isPaid(o));    // keeps ALL of them\n```\n\nكل دالة أعادت وعداً، والوعد صحيح. اسأل أولاً، ثم صفِّ:\n\n```js\nconst answers = await Promise.all(orders.map(isPaid));\nconst paid = orders.filter((order, i) => answers[i]);\n```\n\nوالأمر نفسه مع `some` و`every` و`find` و`sort`: كلها تريد الجواب الآن.\n\n**وخطأ في الثالث من مئة؟** ‏`for…of` تقف عنده، والباقي لم يُرسل. قرر: تقف الدفعة، أم تسجل الخطأ وتكمل؟ في الرسائل الثاني غالباً، و`try` داخل الحلقة:\n\n```js\nconst failed = [];\nfor (const customer of customers) {\n  try { await send(customer); }\n  catch (error) { failed.push({ customer, error }); }\n}\n```',
        'You send a message to each customer, and then write “done”:\n\n```js\ncustomers.forEach(async customer => {\n  await send(customer);\n});\nconsole.log("all sent");          // printed first, before a single one\n```\n\n`forEach` calls your function and throws away what it returns. And your function returns a promise. So nobody waits, and nobody catches an error. **An `await` stops only the function that it is in**, and here that is the small one.\n\n| You want | Write |\n|---|---|\n| one after the other | `for (const c of customers) await send(c);` |\n| all together, with the answers in order | `await Promise.all(customers.map(send))` |\n| five at a time | tomorrow\'s lesson |\n\n**And `map` with an `async`** gives you an array of **promises**, and not of answers. That is why it needs the `Promise.all`:\n\n```js\nconst totals = await Promise.all(ids.map(async id => (await getOrder(id)).total));\n```\n\n**And `filter` knows nothing of promises:**\n\n```js\nconst paid = orders.filter(async o => await isPaid(o));    // keeps ALL of them\n```\n\nEach function returned a promise, and a promise counts as true. First ask, and then filter:\n\n```js\nconst answers = await Promise.all(orders.map(isPaid));\nconst paid = orders.filter((order, i) => answers[i]);\n```\n\nIt is the same with `some`, `every`, `find` and `sort`: they all want the answer now.\n\n**And an error at the third of a hundred?** `for…of` stops there, and the others were not sent. Decide: does the whole batch stop, or do you write the error down and go on? For messages it is mostly the second, with a `try` inside the loop:\n\n```js\nconst failed = [];\nfor (const customer of customers) {\n  try { await send(customer); }\n  catch (error) { failed.push({ customer, error }); }\n}\n```'),
      `const wait = ms => new Promise(ready => setTimeout(ready, ms));
const isPaid = async order => { await wait(3); return order.paid; };
const orders = [{ id: 1, paid: true }, { id: 2, paid: false }, { id: 3, paid: true }];

(async () => {
  orders.forEach(async order => { await wait(2); console.log("   sent", order.id); });
  console.log("forEach: “all sent”, it says");
  await wait(10);

  for (const order of orders) { await wait(2); console.log("   sent", order.id); }
  console.log("for…of: all sent, and it is true");

  console.log("filter with async keeps", orders.filter(async o => await isPaid(o)).length);
  const answers = await Promise.all(orders.map(isPaid));
  console.log("ask first, then filter: ", orders.filter((o, i) => answers[i]).length);
})();`,
      B('برنامج في Node يرسل بـ`forEach` ثم يكتب `process.exit()`: يتوقف قبل أن يخرج أي شيء، بلا خطأ. لا تكتب `process.exit()` بعد عمل غير متزامن، واستعمل `process.exitCode`.', 'A program in Node sends with `forEach`, and then says `process.exit()`: it stops before anything has gone out, without an error. Do not write a `process.exit()` after asynchronous work. Use `process.exitCode`.'), { run: 'js' })
  ],
  practice: [
    P('حوّل مثال السلسلة من أمس (`getCustomer(7).then(…)`) إلى دالة `async` بـ`await`. قارن عدد الأقواس.', 'Turn yesterday\'s example of the chain (`getCustomer(7).then(…)`) into an `async` function with `await`. Compare the number of brackets.', 'الناتج نفسه 289، وكل خطوة في سطر له اسم.', 'The same result, 289, and each step is a line with a name.'),
    P('في مثال `try` احذف `await` من `careful` وشغّل. أي سطر تغيّر؟', 'In the example of `try` take the `await` out of `careful` and run it. Which line changed?', 'خطأ `gold` لم تلتقطه `careful`، وتوقف ما بعده.', 'The error of `gold` was not caught in `careful`, and what follows did not run.'),
    P('في مثال `await` المنسية اقرأ أول ثلاثة أسطر. أيها قد يصل إلى عميل دون أن ينتبه أحد؟', 'In the example of the forgotten `await` read the first three lines. Which of them could reach a customer unnoticed?', 'الأول في رسالة، والثالث أخطر: شُحن طلب لم يُدفع.', 'The first in a message. And the third is worse: an order was shipped that is not paid.'),
    P('افتح أي موقع كبير، وفي أدوات المطور افتح Network وأعد التحميل. ابحث عن درج: طلب لا يبدأ إلا بعد أن ينتهي آخر.', 'Open any large site, and in the developer tools open Network and load the page again. Look for stairs: a request that begins only when another has ended.', 'تراها في عمود Waterfall. اضغط على طلب لتعرف من بدأه في Initiator.', 'You see them in the column Waterfall. Press a request, and Initiator tells who began it.'),
    P('في المثال الرابع اجعل مهمة `stock` تحتاج إلى 90. كم صار الوقت في الطريقتين؟', 'In the fourth example let the job `stock` take 90. How long do the two ways take now?', '‏150 تقريباً واحداً بعد آخر، و90 معاً: زمن الأبطأ.', 'About 150 one after the other, and 90 together: the time of the slowest.'),
    P('في المثال الأخير اجعل `isPaid` ترمي خطأ للطلب 2، وشغّل سطر `filter` وحده. ماذا ترى؟', 'In the last example let `isPaid` throw an error for order 2, and run only the line with `filter`. What do you see?', 'النتيجة 3، ثم خطأ أحمر لم يلتقطه أحد.', 'The result is 3, and then there is a red error that nobody caught.')
  ],
  drills: [
    D(B('أعد كتابة `invoice(id)` بـ`async` و`await`، بلا أي `then`. تعيد نصاً مثل `Reem: 289 SAR`. وللعميل الذي لا طلبات له `Reem: nothing to pay`.', 'Write `invoice(id)` again with `async` and `await`, without any `then`. It returns a text like `Reem: 289 SAR`, and for a customer without orders `Reem: nothing to pay`.'),
      `const later = (value, error) => new Promise((ok, no) => setTimeout(() => error ? no(new Error(error)) : ok(value), 5));
const getCustomer = id => id < 9 ? later({ id, name: id === 7 ? "Reem" : "Fahad" }) : later(null, \`no customer \${id}\`);
const getOrders = id => later(id === 7 ? [{ total: 197 }, { total: 92 }] : []);

async function invoice(id) {
  const customer = getCustomer(id);
  const orders = getOrders(customer.id);
  return \`\${customer.name}: \${orders.length} SAR\`;
}`,
      { test: `expect(await invoice(7), 'Reem: 289 SAR', 'customer 7')
expect(await invoice(8), 'Fahad: nothing to pay', 'customer 8')
let message = 'no error'; await invoice(9).catch(e => { message = e.message })
expect(message, 'no customer 9', 'customer 9')
assert(!/\\.then\\(/.test(invoice.toString()), 'there is still a then in invoice')` },
      [B('كل نداء يعيد وعداً يحتاج إلى `await`.', 'Each call that returns a promise needs an `await`.'), B('المجموع بـ`reduce`، وللمصفوفة الفارغة سطر خاص.', 'The sum with `reduce`, and a line of its own for an empty array.')],
      `const later = (value, error) => new Promise((ok, no) => setTimeout(() => error ? no(new Error(error)) : ok(value), 5));
const getCustomer = id => id < 9 ? later({ id, name: id === 7 ? "Reem" : "Fahad" }) : later(null, \`no customer \${id}\`);
const getOrders = id => later(id === 7 ? [{ total: 197 }, { total: 92 }] : []);

async function invoice(id) {
  const customer = await getCustomer(id);
  const orders = await getOrders(customer.id);
  if (orders.length === 0) return \`\${customer.name}: nothing to pay\`;
  return \`\${customer.name}: \${orders.reduce((sum, order) => sum + order.total, 0)} SAR\`;
}`),
    D(B('اكتب `load(get, view)`: تجعل `view.busy` صحيحة، ثم تضع جواب `get()` في `view.data`. وعند الفشل تضع `view.error = "Could not load"` وتترك البيانات القديمة. وفي الحالتين تعود `busy` إلى `false`، ولا يخرج خطأ. والبداية تمسح خطأ المرة السابقة.', 'Write `load(get, view)`: it sets `view.busy` to true, and then puts the answer of `get()` into `view.data`. On failure it sets `view.error = "Could not load"` and leaves the old data. In both cases `busy` goes back to `false`, and no error gets out. And the start wipes out the error of the last time.'),
      `async function load(get, view) {
  view.busy = true;
  try {
    view.data = get();
    view.busy = false;
  } catch {
    view.error = "Could not load";
  }
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const view = { busy: false, data: [1], error: 'old' }
const p = load(async () => { await pause(10); return [1, 2] }, view)
expect([view.busy, view.data, view.error ?? ''], [true, [1], ''], 'while loading: busy, data, error')
await p; expect([view.busy, view.data, view.error ?? ''], [false, [1, 2], ''], 'loaded')
await load(async () => { await pause(5); throw new Error('down') }, view)
expect([view.busy, view.data, view.error], [false, [1, 2], 'Could not load'], 'failed')
await load(async () => [], view); expect([view.busy, view.data, view.error ?? ''], [false, [], ''], 'and loaded again')` },
      [B('‏`view.data = await get()` داخل `try`.', '`view.data = await get()` inside the `try`.'), B('‏`busy = false` مكانها `finally`، وكتابة `error = ""` في البداية.', 'The `busy = false` belongs in a `finally`, and an `error = ""` at the start.')],
      `async function load(get, view) {
  view.busy = true;
  view.error = "";
  try {
    view.data = await get();
  } catch {
    view.error = "Could not load";
  } finally {
    view.busy = false;
  }
}`),
    D(B('في `placeOrder` ثلاث `await` منسية، فتقبل أي طلب. أصلحها: تحجز المخزون، وإن لم يكفِ تعيد `"sold out"`. ثم تحفظ، وتعيد رقم الطلب. والترتيب مهم.', 'In `placeOrder` three `await`s are forgotten, so it takes any order. Repair it: it keeps the stock aside, and returns `"sold out"` if there is not enough. Then it saves, and returns the number of the order. And the order of the steps matters.'),
      `async function placeOrder(order, shop) {
  const enough = shop.reserve(order.product, order.bags);
  if (!enough) return "sold out";
  const saved = shop.save(order);
  shop.log(\`order \${saved.id}\`);
  return saved.id;
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const make = (stock, logFails) => { const s = { steps: [], async reserve(p, n) { await pause(5); s.steps.push('reserve'); return n <= stock }, async save(o) { await pause(5); s.steps.push('save'); return { id: 1045 } }, async log(t) { await pause(5); if (logFails) throw new Error('no log'); s.steps.push(t) } }; return s }
let s = make(5)
expect(await placeOrder({ product: 'house', bags: 2 }, s), 1045, 'an order of 2, with 5 in stock')
expect(s.steps, ['reserve', 'save', 'order 1045'], 'the steps')
s = make(1); expect(await placeOrder({ product: 'house', bags: 2 }, s), 'sold out', 'an order of 2, with 1 in stock')
expect(s.steps, ['reserve'], 'the steps when sold out')` },
      [B('ثلاث دوال من `shop`، وكلها تعيد وعوداً.', 'Three functions of `shop`, and all of them return promises.'), B('‏`if (!enough)` مع وعد لا تتحقق أبداً.', '`if (!enough)` is never true with a promise.')],
      `async function placeOrder(order, shop) {
  const enough = await shop.reserve(order.product, order.bags);
  if (!enough) return "sold out";
  const saved = await shop.save(order);
  await shop.log(\`order \${saved.id}\`);
  return saved.id;
}`),
    D(B('اكتب `morning(api)`: تعيد `{ orders, stock, late }`. الثلاث الأولى مستقلة في `api.orders()` و`api.stock()`، فاطلبهما **معاً**. ثم `api.late(orders)` تحتاج إلى الطلبات.', 'Write `morning(api)`: it returns `{ orders, stock, late }`. `api.orders()` and `api.stock()` do not need each other, so ask for them **together**. And then `api.late(orders)` needs the orders.'),
      `async function morning(api) {
  const orders = await api.orders();
  const stock = await api.stock();
  const late = await api.late(orders);
  return { orders, stock, late };
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const make = bad => { const a = { open: 0, most: 0, async job(v, e) { a.open += 1; a.most = Math.max(a.most, a.open); await pause(10); a.open -= 1; if (e) throw new Error(e); return v }, orders: () => a.job([1, 2, 3]), stock: () => a.job({ house: 4 }, bad), late: list => { if (!Array.isArray(list)) throw new Error('late() did not get the orders'); return a.job(list.length - 1) } }; return a }
const api = make()
expect(await morning(api), { orders: [1, 2, 3], stock: { house: 4 }, late: 2 }, 'the answer')
expect(api.most, 2, 'questions that were open at the same time')
let message = 'no error'; await morning(make('stock is down')).catch(e => { message = e.message })
expect(message, 'stock is down', 'when stock fails')` },
      [B('‏`const [orders, stock] = await Promise.all([…])`.', '`const [orders, stock] = await Promise.all([…])`.'), B('والثالثة في سطر بعدها.', 'And the third on a line after it.')],
      `async function morning(api) {
  const [orders, stock] = await Promise.all([api.orders(), api.stock()]);
  const late = await api.late(orders);
  return { orders, stock, late };
}`),
    D(B('اكتب `sendAll(customers, send)`: ترسل **واحداً بعد آخر**، ولا توقفها رسالة فاشلة. تعيد `{ sent, failed }`: عدد ما وصل، ومصفوفة أسماء من لم تصلهم.', 'Write `sendAll(customers, send)`: it sends **one after the other**, and a message that fails does not stop it. It returns `{ sent, failed }`: how many arrived, and an array of the names of those who got none.'),
      `async function sendAll(customers, send) {
  let sent = 0;
  const failed = [];
  customers.forEach(async customer => {
    await send(customer);
    sent += 1;
  });
  return { sent, failed };
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
let open = 0, most = 0, order = []
const send = async c => { open += 1; most = Math.max(most, open); await pause(c.ms); open -= 1; order.push(c.name); if (c.bad) throw new Error('no phone') }
const list = [{ name: 'Reem', ms: 12 }, { name: 'Fahad', ms: 3, bad: true }, { name: 'Maha', ms: 5 }]
expect(await sendAll([list[0], list[2]], send), { sent: 2, failed: [] }, 'two messages that arrive')
order = []
expect(await sendAll(list, send), { sent: 2, failed: ['Fahad'] }, 'three, and one fails')
expect([most, order], [1, ['Reem', 'Fahad', 'Maha']], 'open at once, and the order')
expect(await sendAll([], send), { sent: 0, failed: [] }, 'nobody')` },
      [B('‏`for…of` مكان `forEach`.', '`for…of` in place of `forEach`.'), B('‏`try` و`catch` داخل الحلقة، لا حولها.', 'The `try` and `catch` go inside the loop, and not around it.')],
      `async function sendAll(customers, send) {
  let sent = 0;
  const failed = [];
  for (const customer of customers) {
    try {
      await send(customer);
      sent += 1;
    } catch {
      failed.push(customer.name);
    }
  }
  return { sent, failed };
}`)
  ],
  code: [
    C(B('شكل برنامج كامل في Node', 'The shape of a whole program in Node'), `// morning.mjs — run it with: node morning.mjs
import { readFile, writeFile } from "node:fs/promises";

async function main() {
  const shop = JSON.parse(await readFile("shop.json", "utf8"));
  const late = shop.orders.filter(order => order.state === "late");
  await writeFile("late.json", JSON.stringify(late, null, 2));      // the await: or “done” is not true
  console.log(\`\${late.length} late orders written\`);
}

try {
  await main();
} catch (error) {
  console.error(\`The report was not made: \${error.message}\`);
  process.exitCode = 1;                                              // n8n, or cron, sees that it failed
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('async', 'دالة تعيد وعداً دائماً', 'a word before a function: it returns a promise and may use await', 'Mark the function as async.'),
    W('await', 'قف هنا حتى يصل الجواب', 'to stop in this function until a promise has settled', 'Await the answer before you print it.'),
    W('sequential', 'واحداً بعد آخر', 'one after the other', 'Sequential requests took 900 ms.'),
    W('spinner', 'علامة «جارٍ التحميل»', 'the small moving sign that says: loading', 'Hide the spinner in finally.'),
    W('waterfall', 'رسم يبيّن متى بدأ كل طلب ومتى انتهى', 'a drawing of when each request began and ended', 'The waterfall looks like stairs.'),
    W('on purpose', 'عن قصد', 'because you wanted it, not by mistake', 'I left the await out on purpose.')
  ],
  read: [
    R('MDN: async function', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function', 'المرجع، وفيه جزء يقارن بين البدء واحداً بعد آخر ومعاً.', 'The reference, with a part that compares starting in order and together.'),
    R('MDN: How to use promises', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises', 'درس مع تمارين، وآخره عن `async` و`await`.', 'A lesson with exercises. Its end is about `async` and `await`.')
  ],
  challenge: B('خذ `month.mjs` من الأسبوع السابع أو أي برنامج لك يقرأ ملفاً، واجعله `async`: القراءة والكتابة من `node:fs/promises`، و`main()` واحدة، و`try` في آخره. ثم احذف الملف الذي يقرؤه وشغّله: هل الرسالة مفهومة لمن لا يبرمج؟ وهل رقم الخروج 1؟',
        'Take `month.mjs` of week seven, or any program of yours that reads a file, and make it `async`: reading and writing from `node:fs/promises`, one `main()`, and a `try` at its end. Then delete the file it reads and run it: can somebody who does not program understand the message? And is the exit code 1?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst isPaid = async () => false;\nconsole.log(isPaid() ? "ship" : "wait");\n```', 'What is printed?\n\n```js\nconst isPaid = async () => false;\nconsole.log(isPaid() ? "ship" : "wait");\n```'), ['ship'], B('الدالة أعادت وعداً، والوعد كائن، فالشرط صحيح دائماً.', 'The function returned a promise, and a promise is an object, so the condition is true.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst orders = [{ paid: true }, { paid: false }, { paid: false }];\nconst isPaid = async order => order.paid;\nconsole.log(orders.filter(isPaid).length);\n```', 'What is printed?\n\n```js\nconst orders = [{ paid: true }, { paid: false }, { paid: false }];\nconst isPaid = async order => order.paid;\nconsole.log(orders.filter(isPaid).length);\n```'), ['3'], B('‏`filter` لا تنتظر، وكل وعد صحيح، فبقيت الثلاثة كلها.', '`filter` does not wait, and each promise counts as true, so all three stay.'), {}),
    T(B('أكمل ليبقى الخطأ داخل `try`: `try { return ____ getPrice(id); } catch { return 0; }`', 'Complete it so that the error stays in the `try`: `try { return ____ getPrice(id); } catch { return 0; }`'), ['await'], B('بدونها تخرج الدالة بالوعد، ولا أحد يحرسه حين يفشل.', 'Without it the function leaves with the promise, and nobody guards it when it fails.'), {}),
    Q(B('ما الذي يتوقف عند `await`؟', 'What stops at an `await`?'), [
      B('الدالة التي هي فيها', 'the function that it is in'),
      B('الصفحة كلها', 'the whole page'),
      B('كل الدوال غير المتزامنة', 'all asynchronous functions'),
      B('المتصفح', 'the browser')
    ], B('اليد تذهب لخدمة غيرها، ثم تعود إلى هذا السطر.', 'The hand goes to serve others, and comes back to this line.')),
    Q(B('رسالة وصلت إلى عميل: `Your total: [object Promise] SAR`. ما الإصلاح؟', 'A customer got this message: `Your total: [object Promise] SAR`. What is the repair?'), [
      B('‏`await` قبل حساب المجموع', 'an `await` before getting the total'),
      B('‏`JSON.stringify` للمجموع', 'a `JSON.stringify` of the total'),
      B('‏`String(total)` في الرسالة', 'a `String(total)` in the message'),
      B('‏`total.value` في الرسالة', 'a `total.value` in the message')
    ], B('وُضع الوعد نفسه في النص، قبل أن يصل جوابه.', 'The promise itself was put into the text, before its answer came.')),
    Q(B('ثلاثة أسئلة مستقلة، كل منها 200. كتبتَ ثلاثة أسطر فيها `await`. كم تنتظر تقريباً؟', 'Three questions do not need each other, and each takes 200. You wrote three lines with `await`. How long do you wait, about?'), [
      '600',
      '200',
      '400',
      '0'
    ], B('السطر الثاني لا يبدأ قبل أن ينتهي الأول. ابدأها معاً.', 'The second line does not begin before the first has ended. Start them together.')),
    Q(B('أي من هذه يجب أن يبقى واحداً بعد آخر؟', 'Which of these has to stay one after the other?'), [
      B('حجز المخزون ثم أخذ المال', 'keeping the stock, then taking the money'),
      B('قراءة الطلبات وقراءة الطقس', 'reading the orders and the weather'),
      B('تحميل صور ثلاثة منتجات', 'loading pictures of three products'),
      B('أسعار أربعة فروع', 'the prices of four branches')
    ], B('الثاني يعتمد على نجاح الأول. والبقية قراءة مستقلة.', 'The second depends on the first. The others are reads that stand alone.')),
    Q(B('‏`customers.forEach(async c => { await send(c); }); console.log("done");` ماذا يحدث؟', '`customers.forEach(async c => { await send(c); }); console.log("done");` What happens?'), [
      B('‏`done` تظهر قبل أي إرسال', '`done` shows before any is sent'),
      B('تُرسل بالترتيب ثم `done`', 'they go out in order, then `done`'),
      B('لا يُرسل شيء أبداً', 'nothing is ever sent'),
      B('خطأ في كتابة الكود', 'an error in the syntax')
    ], B('‏`forEach` ترمي الوعود التي تعود إليها. استعمل `for…of`.', '`forEach` throws the promises away. Use `for…of`.')),
    O(B('رتّب ما يُطبع: دالة `main` تطبع `A` ثم `await wait(10)` ثم `B`. والسكربت: `main(); console.log("C");`', 'Put in order what is printed and done: the function `main` prints `A`, then does `await wait(10)`, then prints `B`. And the script is: `main(); console.log("C");`'), [
      B('يُطبع `A`', '`A` is printed'),
      B('تقف `main` عند `await`', '`main` stops at the `await`'),
      B('يُطبع `C`', '`C` is printed'),
      B('يرن المؤقت', 'the timer rings'),
      B('يُطبع `B`', '`B` is printed')
    ], B('دالة `async` تعمل عادية حتى أول `await`، ثم يعود من ناداها.', 'An `async` function runs as usual until its first `await`, and then those who called it go on.'))
  ]
};
