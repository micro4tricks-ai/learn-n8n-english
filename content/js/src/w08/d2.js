// JavaScript week 8, day 2 — when something fails: try, catch and finally, catching only what you can handle, an error of your own with its cause, one bad line that must not stop the other hundred, and where the catch belongs.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حين يفشل شيء', 'When something fails'),
  goal: B('تضع `try` حول السطر الذي قد يفشل، وتمسك ما تعرفه فقط، وترمي خطأ له رسالة وسبب، ولا يوقف طلب مكسور بقية الطلبات.',
        'Put a `try` around the line that may fail, catch only what you know, throw errors with a message and a cause, and let no broken order stop the others.'),
  learn: [
    L(B('جرّب، وإن وقع فافعل هذا', 'Try it, and if it falls do this'),
      B('بعض الأشياء تفشل وأنت لم تخطئ: ملف كتبه غيرك، ورد من خادم، ورقم أدخله عميل. لا تستطيع أن تمنعها، لكنك تقرر ماذا يحدث بعدها.\n\n```js\ntry {\n  const data = JSON.parse(text);\n  use(data);\n} catch (error) {\n  console.error(error.message);\n}\n```\n\n- يعمل ما داخل `try` سطراً سطراً.\n- إذا رُمي خطأ **توقف عند سطره**، وقفز إلى `catch`. ما بقي من `try` لا يعمل.\n- إذا لم يقع شيء لم تُقرأ `catch` أصلاً.\n- وفي الحالتين يكمل البرنامج بعدهما.\n\nالخطأ قيمة عادية وصلتك في `error`، وفيها `name` و`message` و`stack`. وإذا لم تحتج إليه فاكتب `catch {` وحدها.\n\n**ماذا تضع داخل `try`؟** أقل ما يمكن: السطر الذي قد يفشل **لسبب خارج عنك**. إذا وضعت فيه عشرين سطراً فلن تعرف أيها وقع، وستقول «الملف مكسور» وأنت من كتبت اسم دالة خطأ.\n\n**والمتغير بعدها؟** ‏`const data` داخل القوسين لا تُرى خارجهما. اكتب `let data;` قبل `try`، واملأها في الداخل.',
        'Some things fail without any mistake of yours: a file that somebody else wrote, an answer from a server, a number that a customer typed. You can not prevent them, but you decide what happens next.\n\n```js\ntry {\n  const data = JSON.parse(text);\n  use(data);\n} catch (error) {\n  console.error(error.message);\n}\n```\n\n- What is in the `try` runs line by line.\n- When an error is thrown it **stops at that line**, and jumps to the `catch`. The rest of the `try` does not run.\n- When nothing happens, the `catch` is not even read.\n- In both cases the program goes on after them.\n\nThe error is a normal value that came to you in `error`, with a `name`, a `message` and a `stack`. When you do not need it, write `catch {` alone.\n\n**What do you put into a `try`?** As little as you can: the line that may fail **for a reason outside of you**. When you put twenty lines into it, you will not know which of them fell, and you will say “the file is broken” when you were the one who mistyped the name of a function.\n\n**And the name after it?** A `const data` inside the braces can not be seen outside. Write `let data;` before the `try`, and fill it inside.'),
      `const read = text => {
  let data;
  try {
    data = JSON.parse(text);
    console.log("  read it");
  } catch (error) {
    console.log("  fell:", error.name, "-", error.message);
    return null;
  }
  return data;
};
console.log("good"), read('{"id": 7}');
console.log("bad"), read('{"id": 7');
console.log("the program goes on");

try {
  const order = JSON.parse('{"id": 7}');
  console.log(order.customer.name);
} catch {
  console.log("The file is broken!  <- is it?");
}`,
      B('آخر محاولة تقول «الملف مكسور»، والملف سليم! الذي وقع هو السطر الثاني، لأن الطلب بلا عميل. ‏`try` كبيرة مع رسالة ثابتة تكذب على من يقرأ، وترسله إلى المكان الخاطئ.', 'The last try says “the file is broken”, and the file is fine! What fell was the second line, as the order has no customer. A large `try` with a fixed message lies to whoever reads it, and sends them to the wrong place.'), { run: 'js' }),
    L(B('لا تبلع ما لا تعرفه', 'Do not swallow what you do not know'),
      B('أسوأ سطر في البرمجة كلها:\n\n```js\ncatch {}\n```\n\nوقع شيء، ولن يعرف أحد. هدى ترى تقريراً ناقصاً، وأنت تبحث أسبوعاً.\n\nعندما تمسك خطأ فأمامك ثلاثة أفعال **فقط**:\n\n1. **تعالجه:** عندك جواب بديل حقيقي. الملف غير موجود؟ ابدأ بقائمة فارغة.\n2. **تزيده معنى وترميه من جديد:** «لم أستطع أن أقرأ orders.json»، ومعه السبب.\n3. **تبلّغ به وتقف:** رسالة واضحة، والبرنامج ينتهي بفشل.\n\nوإذا لم يكن عندك واحد منها فلا تمسكه. اتركه يصعد إلى من يستطيع.\n\n**وكيف تعرف أنه الخطأ الذي توقعته؟** اسأله. أخطاء الملفات في Node لها `code`:\n\n```js\ncatch (error) {\n  if (error.code !== "ENOENT") throw error;\n  return [];\n}\n```\n\n‏`ENOENT` تعني: لا يوجد ملف بهذا الاسم. هذا توقعته، فابدأ فارغاً. وأي شيء آخر، كملف مقفل أو JSON مكسور، **يُرمى كما هو**. ‏`throw error` هنا تعني: «ليس هذا الذي أعرفه».',
        'The worst line in all of programming:\n\n```js\ncatch {}\n```\n\nSomething fell, and nobody will know. Huda sees a report with a part missing, and you search for a week.\n\nWhen you catch an error there are **only** three things to do:\n\n1. **Handle it:** you have a real second answer. Is the file not there? Begin with an empty list.\n2. **Give it more meaning and throw it again:** “I could not read orders.json”, together with the reason.\n3. **Report it and stop:** a clear message, and the program ends with a failure.\n\nAnd when you have none of these, do not catch it. Let it go up to someone who can.\n\n**And how do you know that it is the error that you expected?** Ask it. Errors about files have a `code` in Node:\n\n```js\ncatch (error) {\n  if (error.code !== "ENOENT") throw error;\n  return [];\n}\n```\n\n`ENOENT` means that there is no file with this name. You expected that, so begin empty. And anything else, like a file that is locked or a broken JSON, **is thrown as it is**. Here `throw error` means: “this is not the one I know”.'),
      `import { readFileSync, writeFileSync } from "node:fs";

const load = file => {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return [];
  }
  return JSON.parse(text);
};
console.log("no file yet:", load("new.json"));

writeFileSync("good.json", "[7, 8]");
console.log("a good file:", load("good.json"));

writeFileSync("broken.json", "[7, 8");
const swallow = file => { try { return JSON.parse(readFileSync(file, "utf8")); } catch { return []; } };
console.log("swallowed:", swallow("broken.json"), "<- two orders are gone, and nobody knows");
try {
  load("broken.json");
} catch (error) {
  console.log("not swallowed:", error.message);
}`,
      B('‏`swallow` تعيد `[]` لملف مكسور. ثم يضيف البرنامج طلباً جديداً ويحفظ: صار في الملف طلب واحد، وضاع كل ما قبله. بلع الخطأ لا يخفي المشكلة فقط، بل يحوّلها إلى فقد بيانات.', '`swallow` gives `[]` for a broken file. Then the program adds a new order and saves: the file now has one order, and all the ones before are lost. Swallowing an error does not only hide a problem, it turns it into lost data.'), { node: 1 }),
    L(B('خطأ له سبب', 'An error with a cause'),
      B('خطأ صغير في مكان عميق لا يقول شيئاً لمن في الأعلى: `Unexpected end of JSON input`. أي ملف؟ وأي فرع؟\n\nالطبقة التي **تعرف** الملف تضيف ما تعرفه، وتحتفظ بالأصل:\n\n```js\nthrow new Error(`${file} can not be read`, { cause: error });\n```\n\n‏`cause` خانة جاهزة لهذا. ‏Node تطبع الاثنين: رسالتك أولاً، ثم السبب الأصلي بطريقه. لم يضع شيء.\n\n**كيف تكتب رسالة جيدة؟** ثلاثة أشياء: ماذا كنت تفعل، ومع أي شيء، وما الذي وجدته.\n\n| ضعيفة | جيدة |\n|---|---|\n| `Error` | `order 8: no price for "Gift box"` |\n| `invalid input` | `fee has to be a number, and it is "25"` |\n| `Something went wrong` | `sales-olaya.json can not be read` |\n\n**من يقرأ؟** اثنان مختلفان:\n\n- **المبرمج** يريد الملف والسطر والسبب. هذا في الخطأ نفسه.\n- **العميل** يريد ما يفعله: «لم نستطع حفظ طلبك. لم يُخصم شيء. جرّب بعد دقيقة». لا ترِه `ENOENT`، ولا أسماء ملفاتك.\n\nوللحالات التي تفرّق بينها في الكود أعطِ الخطأ `code` من عندك، كما تفعل Node: `error.code = "NO_PRICE"`. لا تقارن نص الرسالة، فسيأتي يوم يحسّن فيه أحد الجملة وينكسر الشرط.',
        'A small error in a deep place says nothing to those at the top: `Unexpected end of JSON input`. Which file? Which branch?\n\nThe layer that **knows** the file adds what it knows, and keeps the original:\n\n```js\nthrow new Error(`${file} can not be read`, { cause: error });\n```\n\n`cause` is a field that is ready for this. Node prints both: your message first, and then the original reason with its path. Nothing was lost.\n\n**How do you write a good message?** Three things: what you were doing, with what, and what you found.\n\n| Weak | Good |\n|---|---|\n| `Error` | `order 8: no price for "Gift box"` |\n| `invalid input` | `fee has to be a number, and it is "25"` |\n| `Something went wrong` | `sales-olaya.json can not be read` |\n\n**Who reads it?** Two different people:\n\n- **The programmer** wants the file, the line and the reason. That is in the error itself.\n- **The customer** wants to know what to do: “We could not save your order. Nothing was charged. Try again in a minute.” Do not show them `ENOENT`, or the names of your files.\n\nAnd for cases that your code has to tell apart, give the error a `code` of your own, as Node does: `error.code = "NO_PRICE"`. Do not compare the text of the message, as one day somebody improves the sentence, and the condition breaks.'),
      `const priceOf = (item, prices) => {
  const price = prices[item.sku];
  if (price === undefined) {
    const error = new Error(\`no price for "\${item.sku}"\`);
    error.code = "NO_PRICE";
    throw error;
  }
  return price * item.bags;
};
const totalOf = (order, prices) => {
  try {
    return order.items.reduce((sum, item) => sum + priceOf(item, prices), 0);
  } catch (error) {
    throw new Error(\`order \${order.id} has no total\`, { cause: error });
  }
};
const prices = { HB: 92, YG: 110 };
console.log(totalOf({ id: 7, items: [{ sku: "HB", bags: 2 }] }, prices));
try {
  totalOf({ id: 8, items: [{ sku: "HB", bags: 1 }, { sku: "GIFT", bags: 1 }] }, prices);
} catch (error) {
  console.log("for us:      ", error.message, "<-", error.cause.message);
  console.log("for the code:", error.cause.code);
  console.log("for the customer: We can not price this order yet. We will call you today.");
}`,
      B('‏`throw "no price"` تعمل، لكنها ترمي نصاً: بلا `message` ولا `stack` ولا رقم سطر. من يكتب `error.message` يحصل على `undefined`. ارمِ `new Error(…)` دائماً.', '`throw "no price"` works, but it throws a text: with no `message`, no `stack` and no number of a line. Whoever writes `error.message` gets `undefined`. Always throw a `new Error(…)`.'), { run: 'js' }),
    L(B('سطر واحد مكسور لا يوقف مئة', 'One broken line does not stop a hundred'),
      B('ملف فيه مئة طلب، والطلب 40 مكسور. أين تضع `try`؟\n\n- **حول الحلقة كلها:** يقع الطلب 40، فيُقفز إلى `catch`، وتضيع الستون التي بعده.\n- **داخل الحلقة، حول طلب واحد:** يُسجّل 40، ويكمل 41.\n\n```js\nfor (const order of orders) {\n  try {\n    done.push(price(order));\n  } catch (error) {\n    failed.push({ id: order.id, why: error.message });\n  }\n}\n```\n\nمكان `try` يقرر **كم تخسر** حين يقع شيء. هذه الجملة هي الدرس كله.\n\nثم قرّر: هل نصف النجاح نجاح؟\n\n- **تقرير:** نعم، مع سطر واضح: «97 من 100، وهذه الثلاثة رُفضت».\n- **تحويل مال من حساب إلى حساب:** لا! إما كله أو لا شيء.\n\nوفي كل الأحوال: **الأعداد تُجمع**. ‏`done.length + failed.length === orders.length`، وإلا ضاع شيء بينهما.\n\nوحدّ أخير: إذا فشل 95 من 100 فالمشكلة ليست في الطلبات. غالباً تغيّر شكل الملف. قل ذلك وقف، بدل أن تطبع 95 سطراً متشابهاً.',
        'A file has a hundred orders, and order 40 is broken. Where do you put the `try`?\n\n- **Around the whole loop:** order 40 falls, it jumps to the `catch`, and the sixty after it are lost.\n- **In the loop, around one order:** 40 is noted, and 41 goes on.\n\n```js\nfor (const order of orders) {\n  try {\n    done.push(price(order));\n  } catch (error) {\n    failed.push({ id: order.id, why: error.message });\n  }\n}\n```\n\nThe place of the `try` decides **how much you lose** when something falls. This sentence is the whole lesson.\n\nThen decide: is half a success a success?\n\n- **A report:** yes, with a clear line: “97 of 100, and these three were refused”.\n- **Moving money from one account to another:** no! Either all of it, or nothing.\n\nAnd in each case **the numbers add up**: `done.length + failed.length === orders.length`, or something was lost in between.\n\nOne last limit: when 95 of 100 fail, the problem is not in the orders. Most likely the form of the file has changed. Say that and stop, in place of printing 95 lines that are alike.'),
      `const orders = [
  { id: 1, items: [{ bags: 2, price: 92 }] },
  { id: 2, items: null },
  { id: 3, items: [{ bags: 1, price: 110 }] },
  { id: 4, items: [{ bags: 1 }] },
];
const price = order => {
  const total = order.items.reduce((sum, item) => sum + item.bags * item.price, 0);
  if (!Number.isFinite(total)) throw new Error("an item has no price");
  return total;
};

const outside = [];
try {
  for (const order of orders) outside.push(price(order));
} catch { /* the other orders are lost */ }
console.log("try around the loop:", outside.length, "of", orders.length);

const done = [], failed = [];
for (const order of orders) {
  try {
    done.push({ id: order.id, total: price(order) });
  } catch (error) {
    failed.push({ id: order.id, why: error.message });
  }
}
console.log("try inside the loop:", done.length, "of", orders.length);
for (const f of failed) console.log(\`  #\${f.id}: \${f.why}\`);
console.log(done.length + failed.length === orders.length ? "every order is in one of the two lists" : "AN ORDER IS LOST");`,
      B('الطلب 4 لم يرمِ شيئاً وحده: `1 * undefined` هي `NaN`، بلا خطأ. لولا سطر `Number.isFinite` لدخل في `done` وأفسد المجموع كله. ‏`try` تمسك ما يُرمى فقط، والصمت يحتاج إلى سؤال.', 'Order 4 threw nothing by itself: `1 * undefined` is `NaN`, with no error. Without the line with `Number.isFinite` it would be in `done`, and spoil the whole sum. A `try` only catches what is thrown, and silence needs a question.'), { run: 'js' }),
    L(B('‏`finally`، وأين يقف الصعود', '`finally`, and where the climb ends'),
      B('أحياناً يجب أن يحدث شيء **في الحالتين**: أغلق الملف، أزل «جارٍ الحفظ…»، أعد الزر إلى العمل. لهذا `finally`:\n\n```js\nbutton.disabled = true;\ntry {\n  save();\n} catch (error) {\n  show("It was not saved");\n} finally {\n  button.disabled = false;\n}\n```\n\nبدونها، وفي يوم وقع فيه الحفظ، بقي الزر مقفلاً إلى الأبد.\n\n**والخطأ الذي لا يمسكه أحد؟** يصعد من الدالة إلى من ناداها، إلى من نادى من ناداها، حتى أعلى البرنامج. هناك تطبعه Node وتقف برمز 1، ويطبعه المتصفح في الكونسول.\n\nفأين تضع `catch`؟ في مكانين غالباً، لا في كل دالة:\n\n1. **قريباً**، حيث عندك بديل حقيقي أو معنى تضيفه.\n2. **في الأعلى**، مرة واحدة: باب أخير يقول جملة واضحة ويحدد رمز الخروج.\n\n```js\ntry {\n  main();\n} catch (error) {\n  console.error(`Stopped: ${error.message}`);\n  process.exitCode = 1;\n}\n```\n\nالدوال في الوسط لا تمسك شيئاً. ترمي وتمرّر، وتبقى قصيرة.\n\n**وحدّ مهم:** ‏`try` لا تمسك ما يقع **لاحقاً** في مؤقت أو رد من الشبكة. حين يقع ذلك تكون قد خرجت منها. السبب والحل في الأسبوع 13.',
        'Sometimes a thing has to happen **in both cases**: close the file, take away “saving…”, make the button work again. That is what `finally` is for:\n\n```js\nbutton.disabled = true;\ntry {\n  save();\n} catch (error) {\n  show("It was not saved");\n} finally {\n  button.disabled = false;\n}\n```\n\nWithout it, on the day when saving fell, the button stayed locked for ever.\n\n**And an error that nobody catches?** It climbs from the function to its caller, to the caller of that one, up to the top of the program. There Node prints it and stops with the code 1, and a browser prints it in the console.\n\nSo where do you put a `catch`? Mostly in two places, and not in each function:\n\n1. **Close by**, where you have a real second answer, or a meaning to add.\n2. **At the top**, once: a last door that says a clear sentence, and sets the exit code.\n\n```js\ntry {\n  main();\n} catch (error) {\n  console.error(`Stopped: ${error.message}`);\n  process.exitCode = 1;\n}\n```\n\nThe functions in the middle catch nothing. They throw and let pass, and stay short.\n\n**And a limit that matters:** a `try` does not catch what falls **later**, in a timer or an answer from the network. When that falls, you have left it already. The reason and the answer are in week 13.'),
      `const log = [];
const save = good => {
  log.push("locked");
  try {
    if (!good) throw new Error("the disk is full");
    log.push("saved");
    return "ok";
  } catch (error) {
    log.push("told the user");
    return "failed";
  } finally {
    log.push("unlocked");
  }
};
console.log(save(true), log.join(", "));
log.length = 0;
console.log(save(false), log.join(", "));

const deep = () => { throw new Error("from below"); };
const middle = () => { deep(); console.log("never"); };
try {
  middle();
} catch (error) {
  console.log("caught at the top:", error.message);
}

try {
  setTimeout(() => console.log("later: the try ended long ago"), 50);
} finally {
  console.log("the try is over");
}`,
      B('لا تكتب `return` داخل `finally`. تغلب كل ما قبلها، وتبلع الخطأ أيضاً: `finally { return "ok"; }` تجعل كل فشل نجاحاً. للتنظيف فقط.', 'Do not write a `return` in a `finally`. It wins over all that came before, and swallows the error too: `finally { return "ok"; }` makes each failure a success. It is only for cleaning up.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اجعل الرسالة الأخيرة صادقة: اطبع `error.message`.', 'In the first example make the last message honest: print the `error.message`.', '`Cannot read properties of undefined (reading \'name\')`', '`Cannot read properties of undefined (reading \'name\')`'),
    P('في المثال الثاني اجعل `load` تقول اسم الملف حين يكون JSON مكسوراً، مع السبب.', 'In the second example make `load` say the name of the file when its JSON is broken, with the cause.', '‏`try` حول `JSON.parse` وحدها، ثم `throw new Error(`${file} is not JSON`, { cause: error })`.', 'A `try` around the `JSON.parse` alone, and then `throw new Error(`${file} is not JSON`, { cause: error })`.'),
    P('في المثال الثالث احذف `try` من `totalOf`. ماذا تخسر الرسالة؟', 'In the third example remove the `try` from `totalOf`. What does the message lose?', 'رقم الطلب. تعرف أن `GIFT` بلا سعر، ولا تعرف في أي طلب.', 'The number of the order. You know that `GIFT` has no price, and not in which order.'),
    P('في المثال الرابع احذف سطر `Number.isFinite` واقرأ النتيجة.', 'In the fourth example remove the line with `Number.isFinite`, and read the result.', '‏`3 of 4`، والطلب 4 بين الناجحة ومجموعه `NaN`.', '`3 of 4`, and order 4 is with the good ones, with a total of `NaN`.'),
    P('في المثال الخامس ضع `return "hidden"` في `finally`. ماذا تعيد `save(false)`؟', 'In the fifth example put a `return "hidden"` into the `finally`. What does `save(false)` give back?', '‏`hidden` في الحالتين. لهذا لا نفعله.', '`hidden` in both cases. That is why we do not do it.'),
    P('ابحث في برامجك السابقة عن كل `catch`، وقل أي الأفعال الثلاثة يفعل.', 'Look for each `catch` in your earlier programs, and say which of the three things it does.', 'إذا لم يكن يعالج، ولا يزيد معنى، ولا يبلّغ: فهو يبلع.', 'If it does not handle, add meaning or report, it swallows.')
  ],
  drills: [
    D(B('اكتب `readOrder(text)`: تعيد السجل، وترمي `invalid JSON` لنص مكسور، و`missing id` إذا لم يوجد `id`.', 'Write `readOrder(text)`: it gives back the record, and throws `invalid JSON` for a broken text and `missing id` when there is no `id`.'),
      `function readOrder(text) {
  try {
    const data = JSON.parse(text);
    if (!data.id) throw new Error('missing id');
    return data;
  } catch {
    throw new Error('invalid JSON');
  }
}`,
      { test: `const message = t => { try { readOrder(t); return 'no error'; } catch (e) { return e.message; } }
expect(readOrder('{"id": 7}'), { id: 7 }, 'a good order')
expect(message('{oops'), 'invalid JSON', 'a broken text')
expect(message('{"total": 3}'), 'missing id', 'no id')
expect(readOrder('{"id": 0}'), { id: 0 }, 'id 0 is an id')
expect(message('null'), 'missing id', 'the text null')` },
      [B('ضع `JSON.parse` وحدها داخل `try`.', 'Put only the `JSON.parse` into the `try`.'), B('‏`if (data?.id === undefined)`، بعد `try` لا داخلها.', '`if (data?.id === undefined)`, after the `try` and not in it.')],
      `function readOrder(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error('invalid JSON', { cause: error });
  }
  if (data?.id === undefined) throw new Error('missing id');
  return data;
}`),
    D(B('اكتب `priceAll(orders, price)`: تعيد `{ done, failed }`، وطلب مكسور لا يوقف البقية.', 'Write `priceAll(orders, price)`: it gives back `{ done, failed }`, and a broken order does not stop the others.'),
      `function priceAll(orders, price) {
  const done = [], failed = [];
  try {
    for (const o of orders) done.push(price(o));
  } catch (error) {
    failed.push(error.message);
  }
  return { done, failed };
}`,
      { test: `const price = o => { if (o.bad) throw new Error('bad ' + o.id); return o.id * 10; }
expect(priceAll([{ id: 1 }, { id: 2, bad: true }, { id: 3 }, { id: 4, bad: true }], price), { done: [10, 30], failed: ['bad 2', 'bad 4'] }, 'four orders')
expect(priceAll([], price), { done: [], failed: [] }, 'no orders')` },
      [B('مكان `try` يقرر كم تخسر.', 'The place of the `try` decides how much you lose.'), B('انقلها إلى داخل الحلقة، حول طلب واحد.', 'Move it into the loop, around one order.')],
      `function priceAll(orders, price) {
  const done = [], failed = [];
  for (const o of orders) {
    try {
      done.push(price(o));
    } catch (error) {
      failed.push(error.message);
    }
  }
  return { done, failed };
}`),
    D(B('الدالة تبلع كل شيء. اجعلها تعيد `[]` فقط إذا كان `error.code` هو `"ENOENT"`، وترمي ما عداه كما هو.', 'The function swallows everything. Make it give back `[]` only when the `error.code` is `"ENOENT"`, and throw all others as they are.'),
      `function loadOr(read) {
  try {
    return read();
  } catch {
    return [];
  }
}`,
      { test: `const fail = (message, code) => () => { const e = new Error(message); e.code = code; throw e; }
expect(loadOr(() => [7]), [7], 'a good file')
expect(loadOr(fail('no file', 'ENOENT')), [], 'no file')
let message = 'swallowed'
try { loadOr(fail('locked', 'EBUSY')) } catch (e) { message = e.message }
expect(message, 'locked', 'a locked file')` },
      [B('أعطِ الخطأ اسماً ثم اسأله.', 'Give the error a name, and then ask it.'), B('‏`if (error.code !== \'ENOENT\') throw error;`', '`if (error.code !== \'ENOENT\') throw error;`')],
      `function loadOr(read) {
  try {
    return read();
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return [];
  }
}`),
    D(B('اكتب `withLock(state, work)`: تجعل `state.busy` نعم، وتشغّل العمل، ثم تعيدها لا **دائماً**، وتترك الخطأ يمر.', 'Write `withLock(state, work)`: it makes `state.busy` true, runs the work, makes it false again **always**, and lets an error pass.'),
      `function withLock(state, work) {
  state.busy = true;
  const result = work();
  state.busy = false;
  return result;
}`,
      { test: `const state = { busy: false }
expect(withLock(state, () => state.busy), true, 'busy while it works')
expect(state.busy, false, 'free after it')
let message = 'swallowed'
try { withLock(state, () => { throw new Error('fell') }) } catch (e) { message = e.message }
expect(message, 'fell', 'the error passes')
expect(state.busy, false, 'free after an error')` },
      [B('‏`try` مع `finally`، بلا `catch`.', 'A `try` with a `finally`, and no `catch`.'), B('‏`try { return work(); } finally { state.busy = false; }`', '`try { return work(); } finally { state.busy = false; }`')],
      `function withLock(state, work) {
  state.busy = true;
  try {
    return work();
  } finally {
    state.busy = false;
  }
}`),
    D(B('اكتب `reasons(error)`: قائمة بالرسالة، ثم رسالة سببها، ثم سبب السبب، إلى آخرها.', 'Write `reasons(error)`: a list with the message, then that of its cause, then the cause of the cause, to the end.'),
      `function reasons(error) {
  return [error.message];
}`,
      { test: `const a = new Error('Unexpected end')
const b = new Error('orders.json can not be read', { cause: a })
const c = new Error('no report today', { cause: b })
expect(reasons(c), ['no report today', 'orders.json can not be read', 'Unexpected end'], 'three layers')
expect(reasons(a), ['Unexpected end'], 'no cause')` },
      [B('حلقة `while` تنزل من خطأ إلى سببه.', 'A `while` loop that goes down from an error to its cause.'), B('‏`while (e) { list.push(e.message); e = e.cause; }`', '`while (e) { list.push(e.message); e = e.cause; }`')],
      `function reasons(error) {
  const list = [];
  let e = error;
  while (e) {
    list.push(e.message);
    e = e.cause;
  }
  return list;
}`)
  ],
  code: [
    C(B('هيكل برنامج يقف بأدب', 'The frame of a program that stops politely'), `// total.mjs    node total.mjs orders.json        0 = all good, 1 = it stopped, 2 = it finished, and some orders were refused
import { readFileSync } from "node:fs";

function readJson(file) {
  let text;
  try { text = readFileSync(file, "utf8"); } catch (error) { throw new Error(\`\${file} can not be opened (\${error.code})\`, { cause: error }); }
  try { return JSON.parse(text); } catch (error) { throw new Error(\`\${file} is not JSON: \${error.message}\`, { cause: error }); }
}
function totalOf(order) {
  if (!Array.isArray(order.items)) throw new Error("no list of items");
  const total = order.items.reduce((sum, item) => sum + item.bags * item.price, 0);
  if (!Number.isFinite(total)) throw new Error("a number is missing");
  return total;
}
function main(file = "orders.json") {
  const orders = readJson(file), failed = [];
  let sum = 0;
  for (const order of orders) {
    try { sum += totalOf(order); } catch (error) { failed.push(\`#\${order.id}: \${error.message}\`); }
  }
  console.log(\`\${orders.length - failed.length} of \${orders.length} orders, \${sum.toFixed(2)} SAR\`);
  for (const line of failed) console.error("refused " + line);
  return failed.length === 0 ? 0 : 2;
}
try {
  process.exitCode = main(process.argv[2]);
} catch (error) {
  console.error(\`Stopped: \${error.message}\`);
  if (process.env.DEBUG) console.error(error);          // DEBUG=1 shows the whole path, for the programmer
  process.exitCode = 1;
}`, { node: 1, args: ["orders.json"], files: { "orders.json": '[{"id": 7, "items": [{"bags": 2, "price": 92}]}, {"id": 8}, {"id": 9, "items": [{"bags": 1}]}]' }, err: 1 })
  ],
  words: [
    W('catch', 'أمسك خطأ رُمي', 'to take an error that was thrown', 'Catch only what you can handle.'),
    W('throw', 'رمى خطأ ليمسكه غيره', 'to send an error up, for others to catch', 'Throw an error with a clear message.'),
    W('finally', 'في الحالتين، نجح أو فشل', 'in both cases, good or bad', 'The `finally` block unlocks the button.'),
    W('cause', 'سبب', 'the reason why something happened', 'The cause is a broken file.'),
    W('rethrow', 'رمى الخطأ نفسه من جديد', 'to throw the same error again', 'Rethrow what you did not expect.'),
    W('crash', 'توقف فجأة', 'to stop suddenly', 'The program crashed at line 12.')
  ],
  read: [
    R('javascript.info: Error handling, try...catch', 'https://javascript.info/try-catch', 'الصفحة الأوضح، وفيها إعادة الرمي و`finally`.', 'The clearest page on it, with rethrowing and `finally`.'),
    R('MDN: Error: cause', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause', 'لماذا تضيف السبب، ومثالان قصيران.', 'Why to add a cause, with two short examples.')
  ],
  challenge: B('اختر شيئاً في يومك قد يفشل: موعد، أو تحويل، أو طلب من مطعم. اكتب له الأجوبة الثلاثة: متى عندك بديل حقيقي؟ متى تسأل من هو أعلم؟ متى تقف وتقول؟ ثم اكتب رسالة لمن ينتظرك: ماذا حدث، وماذا لم يضع، وماذا يفعل الآن.',
        'Choose something in your day that may fail: an appointment, a transfer, an order from a restaurant. Write its three answers: when do you have a real second choice? When do you ask somebody who knows more? When do you stop and say so? Then write a message for the one who is waiting: what happened, what was not lost, and what to do now.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet s = "";\ntry {\n  s += "a";\n  throw new Error("x");\n  s += "b";\n} catch {\n  s += "c";\n}\ns += "d";\nconsole.log(s);\n```', 'What does this code print?\n\n```js\nlet s = "";\ntry {\n  s += "a";\n  throw new Error("x");\n  s += "b";\n} catch {\n  s += "c";\n}\ns += "d";\nconsole.log(s);\n```'), ['acd'], B('قفز عند `throw`، فلم يعمل سطر `b`، ثم أكمل بعدهما.', 'It jumped at the `throw`, so the line with `b` did not run, and then it went on.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst log = [];\nconst f = () => {\n  try {\n    return log.push("a");\n  } finally {\n    log.push("b");\n  }\n};\nconsole.log(f(), log.join(""));\n```', 'What does this code print?\n\n```js\nconst log = [];\nconst f = () => {\n  try {\n    return log.push("a");\n  } finally {\n    log.push("b");\n  }\n};\nconsole.log(f(), log.join(""));\n```'), ['1 ab'], B('القيمة 1 حُسبت أولاً، ثم عملت `finally` قبل أن تخرج الدالة.', 'The value 1 was worked out first, and then the `finally` ran before the function left.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst e = new Error("top", { cause: new Error("deep") });\nconsole.log(e.message, e.cause.message, e.cause.cause);\n```', 'What does this code print?\n\n```js\nconst e = new Error("top", { cause: new Error("deep") });\nconsole.log(e.message, e.cause.message, e.cause.cause);\n```'), ['top deep undefined'], B('السبب خطأ كامل له رسالته، وليس له سبب تحته.', 'The cause is a complete error with its own message, and it has no cause below it.'), {}),
    Q(B('‏`catch { return []; }` حول قراءة ملف الطلبات. ما أسوأ ما يحدث؟', '`catch { return []; }` around reading the file of orders. What is the worst that can happen?'), [
      B('ملف مكسور يُحفظ فوقه فارغاً', 'a broken file is saved over as an empty one'),
      B('يقف البرنامج في أول تشغيل', 'the program stops the first time it runs'),
      B('تُقرأ الطلبات مرتين كل يوم', 'the orders are read twice, each day'),
      B('تظهر رسالة بالإنجليزية للعميل', 'the customer sees a message in English')
    ], B('المكسور صار «لا طلبات»، ثم حُفظ الفراغ فوق البيانات.', 'Broken became “no orders”, and then the emptiness was saved over the data.')),
    Q(B('مئة طلب، وتريد أن يكمل البقية إذا وقع واحد. أين `try`؟', 'There are a hundred orders, and the rest has to go on when one falls. Where is the `try`?'), [
      B('داخل الحلقة، حول طلب واحد', 'in the loop, around one order'),
      B('حول الحلقة كلها', 'around the whole loop'),
      B('حول البرنامج كله', 'around the whole program'),
      B('في `finally` بعد الحلقة', 'in a `finally` after the loop')
    ], B('مكان `try` يقرر كم طلباً تخسر حين يقع شيء.', 'The place of the `try` decides how much you lose when something falls.')),
    Q(B('لماذا لا تكتب `if (error.message === "no price")`؟', 'Why not write `if (error.message === "no price")`?'), [
      B('الجملة قد تُحسَّن فينكسر الشرط', 'the sentence may be improved, and that breaks it'),
      B('الرسالة لا تُقرأ في `catch`', 'a message can not be read inside a `catch`'),
      B('المقارنة بـ`===` لا تعمل مع الأخطاء', 'a comparison with `===` does not work for errors'),
      B('الرسالة تظهر للعميل دائماً', 'the message always shows to the customer')
    ], B('الرسالة للناس، و`code` للكود. لا تخلط بينهما.', 'The message is for people, and a `code` is for the code. Do not mix them.')),
    Q(B('أي رسالة للعميل؟', 'Which message is for the customer?'), [
      B('«لم يُحفظ طلبك، ولم يُخصم شيء»', '“Your order was not saved. Nothing was charged”'),
      B('«ENOENT: orders.json»', '“ENOENT: orders.json”'),
      B('«TypeError في السطر 12»', '“TypeError in line 12 of the cart”'),
      B('«حدث خطأ ما»', '“Something somewhere went wrong, sorry”')
    ], B('تقول ما حدث وما لم يضع. والبقية للمبرمج، أو لا تقول شيئاً.', 'It says what happened and what was not lost. The others are for the programmer, or say nothing.')),
    Q(B('دالة في الوسط لا بديل عندها ولا معنى تضيفه. ماذا تفعل بالخطأ؟', 'A function in the middle has no second answer, and no meaning to add. What does it do with an error?'), [
      B('لا تمسكه', 'does not catch it'),
      B('تمسكه وتطبعه وتكمل', 'catches it, prints it and goes on'),
      B('تمسكه وتعيد `null`', 'catches it and gives back `null`'),
      B('تمسكه وتنتظر', 'catches it and waits')
    ], B('يصعد وحده إلى من يستطيع، وتبقى الدالة قصيرة.', 'It climbs by itself to one who can, and the function stays short.')),
    O(B('وقع خطأ في دالة ناداها `middle` التي ناداها `main` داخل `try`. رتّب:', 'An error falls in `deep`, called by `middle`, called by `main` inside a `try`. Put it in order.'), [
      B('‏`deep` ترمي الخطأ', '`deep` throws the error'),
      B('تتوقف `deep` ولا تعيد شيئاً', '`deep` ends, and gives nothing back'),
      B('تتوقف `middle` عند سطر النداء', '`middle` stops at the line of the call'),
      B('تمسكه `catch` في `main`', 'the `catch` in `main` takes it'),
      B('يكمل البرنامج بعد `catch`', 'the program goes on after the `catch`')
    ], B('الخطأ يصعد طريق النداءات حتى يجد من يمسكه.', 'The error climbs the path of calls until it finds someone to catch it.'))
  ]
};
