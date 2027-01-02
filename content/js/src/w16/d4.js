// JavaScript week 16, day 4 — a program that stops well: what keeps it alive, Ctrl+C and the signals, finishing the one in hand, a deadline, and the error that nobody caught.
// Checked 2027-01-02 in Node 24 on Windows 11 and in a Linux container. On Windows a kill from another program ended it at once without its handler; on Linux the handler ran for SIGINT and SIGTERM and not for SIGKILL. A small server with one open connection took 6.4 s to close.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يعرف كيف يتوقف', 'A program that knows how to stop'),
  goal: B('تعرف ما يُبقي برنامجك حياً، وتجعله يكمل ما في يده ويحفظ ويغلق حين يُطلب منه أن يتوقف، ولا يكمل بعد خطأ لا يفهمه.',
        'You know what keeps your program alive, and make it finish, save and close when it is asked to stop, and not go on after an error that it does not understand.'),
  learn: [
    L(B('متى ينتهي البرنامج وحده؟', 'When does a program end by itself?'),
      B('لا أحد يكتب «انتهِ» في آخر البرنامج. ‏Node يسأل بعد كل عمل: **هل بقي شيء أنتظره؟** فإن لم يبق شيء انتهى.\n\n**وما يُبقيه حياً:**\n\n| ما هو | متى يتركه |\n| --- | --- |\n| مؤقت `setTimeout` | حين يعمل، أو بعد `clearTimeout` |\n| مؤقت `setInterval` | **لا يتركه أبداً**، إلا بعد `clearInterval` |\n| ملف أو سؤال على الشبكة | حين يأتي الجواب |\n| خادم يستمع | بعد `server.close()` |\n| أسئلة من لوحة المفاتيح | بعد `lines.close()` |\n| اتصال بقاعدة بيانات | بعد أن تغلقه |\n\nلهذا تسمع كثيراً: «البرنامج أنهى عمله، لكنه لا ينتهي». كتب النتيجة، والنافذة واقفة. **شيء ما زال مفتوحاً.** واسأل Node نفسه ما هو:\n\n```js\nsetTimeout(() => console.error(process.getActiveResourcesInfo()), 2000).unref();\n// [ \'TCPServerWrap\' ]        a server is still listening\n```\n\n**و`unref()`** تقول: هذا المؤقت لا يُبقي البرنامج حياً. إن انتهى كل شيء قبله فانتهِ ولا تنتظره. ستستعملها في الدرس الرابع.\n\n**والعلاج السيئ** هو `process.exit()` في آخر الملف. ينتهي البرنامج، ومعه السطر الذي لم يُكتب بعد في الملف. أغلق ما فتحت، بـ`finally`:\n\n```js\nconst timer = setInterval(showProgress, 1000);\ntry { await sendAll(orders); }\nfinally { clearInterval(timer); }           // closed also when sendAll throws\n```',
        'Nobody writes “end now” at the bottom of a program. After each piece of work Node asks: **is there anything left that I wait for?** If there is nothing, it ends.\n\n**And this keeps it alive:**\n\n| What it is | When it lets go |\n| --- | --- |\n| a timer of `setTimeout` | when it has run, or after a `clearTimeout` |\n| a timer of `setInterval` | **never**, unless you call `clearInterval` |\n| a file, or a question on the network | when the answer comes |\n| a server that listens | after `server.close()` |\n| questions at the keyboard | after `lines.close()` |\n| a connection to a database | after you close it |\n\nThat is why you often hear: “The program is done, and it does not end.” It wrote the result, and the window stands still. **Something is still open.** And ask Node itself what it is:\n\n```js\nsetTimeout(() => console.error(process.getActiveResourcesInfo()), 2000).unref();\n// [ \'TCPServerWrap\' ]        a server is still listening\n```\n\n**And `unref()`** says: this timer does not keep the program alive. If all else is done before it, then end, and do not wait for it. You will use it in lesson four.\n\n**And the bad cure** is a `process.exit()` at the end of the file. The program ends, and with it the line that was not yet written into the file. Close what you opened, in a `finally`:\n\n```js\nconst timer = setInterval(showProgress, 1000);\ntry { await sendAll(orders); }\nfinally { clearInterval(timer); }           // closed also when sendAll throws\n```'),
      `import { setTimeout as wait } from "node:timers/promises";

process.on("exit", code => console.log("the program ends now, with", code));

let ticks = 0;
const timer = setInterval(() => { ticks += 1; }, 20);              // alone, this would keep the program alive for ever
setTimeout(() => console.log("you never see this line"), 60_000).unref();

try { await wait(110); console.log("the work is done"); }
finally { clearInterval(timer); }

console.log("open:", process.getActiveResourcesInfo().filter(name => name === "Timeout").length, "timers that we wait for;", ticks > 2 ? "it ticked" : "it did not tick");`,
      B('مهمة الليل لا تنتهي لأن اتصالاً بقي مفتوحاً. بعد شهر على الجهاز ثلاثون نسخة منها، وكل واحدة تأكل ذاكرة.', 'The job of the night does not end, as a connection stayed open. After a month there are thirty copies of it on the computer, and each of them eats memory.'), { node: 1 }),
    L(B('‏Ctrl+C والإشارات', 'Ctrl+C, and the signals'),
      B('تضغط `Ctrl+C` فيتوقف البرنامج. ما وصله هو **إشارة** (signal): كلمة قصيرة من النظام.\n\n| الإشارة | من يرسلها | هل تستطيع أن تجيب؟ |\n| --- | --- | --- |\n| `SIGINT` | أنت، بـ`Ctrl+C` | نعم |\n| `SIGTERM` | الخادم حين يحدّث أو يُطفأ، و`docker stop` | نعم |\n| `SIGKILL` | النظام، بعد أن يمل الانتظار | **لا. ينتهي في الحال** |\n\nوإن لم تجب انتهى البرنامج **حيث هو**: في وسط الطلب، وفي وسط الملف. ولتجيب:\n\n```js\nprocess.on("SIGINT", stop);\nprocess.on("SIGTERM", stop);\n```\n\n**من لحظة كتابة هذا السطر لم يعد `Ctrl+C` ينهي البرنامج.** صار عملك أنت أن تنهيه. فإن كتبت دالة لا تفعل شيئاً صنعت برنامجاً لا يتوقف.\n\n**والفرق بين Windows وLinux هنا كبير.** جرّبناه على الاثنين:\n\n| | Linux | Windows |\n| --- | --- | --- |\n| `Ctrl+C` في النافذة | تعمل دالتك | تعمل دالتك |\n| برنامج آخر يرسل `SIGTERM` | تعمل دالتك | **ينتهي في الحال، بلا أن تعمل** |\n\nأغلب الخوادم Linux، فاكتب الدالتين دائماً. وعلى جهازك جرّبها بـ`Ctrl+C`.\n\n**ورقم الخروج بعد إشارة** معروف: ‏128 زائد رقم الإشارة. فـ`Ctrl+C` تعطي 130، و`SIGTERM` تعطي 143. رأيت 137 في سجل خادم؟ هذا `SIGKILL`، وكثيراً ما يكون السبب أن الذاكرة امتلأت.',
        'You press `Ctrl+C`, and the program stops. What it got is a **signal**: a short word from the system.\n\n| The signal | Who sends it | Can you answer? |\n| --- | --- | --- |\n| `SIGINT` | you, with `Ctrl+C` | yes |\n| `SIGTERM` | a server that updates or shuts down, and `docker stop` | yes |\n| `SIGKILL` | the system, when it is tired of waiting | **no. It ends at once** |\n\nIf you do not answer, the program ends **where it is**: in the middle of an order, and in the middle of a file. And to answer:\n\n```js\nprocess.on("SIGINT", stop);\nprocess.on("SIGTERM", stop);\n```\n\n**From the moment you write this line, `Ctrl+C` does not end the program any more.** To end it is now your job. With a function that does nothing, you have made a program that does not stop.\n\n**And here Windows and Linux differ a lot.** We tried both:\n\n| | Linux | Windows |\n| --- | --- | --- |\n| `Ctrl+C` in the window | your function runs | your function runs |\n| another program sends a `SIGTERM` | your function runs | **it ends at once, and your function does not run** |\n\nMost servers are Linux, so always write both. On your own computer, try it with `Ctrl+C`.\n\n**And the exit code after a signal** is known: 128 and the number of the signal. So `Ctrl+C` gives 130, and `SIGTERM` gives 143. You see a 137 in the log of a server? That is a `SIGKILL`, and often the reason is that the memory was full.'),
      `// the program sends the signal to itself, so that you can see it here. At your place press Ctrl+C.
import { setTimeout as wait } from "node:timers/promises";

let stopping = false;
const stop = signal => {
  console.log(\`\\n\${signal}: I finish this order, and then I stop\`);
  stopping = true;
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);

setTimeout(() => process.emit("SIGINT", "SIGINT"), 70);

let done = 0;
for (const order of [1001, 1002, 1003, 1004, 1005, 1006]) {
  if (stopping) break;
  await wait(30);
  done += 1;
  console.log("sent", order);
}
console.log(done < 6 ? \`stopped early: \${6 - done} orders are left for the next time\` : "all sent");
process.exitCode = stopping ? 130 : 0;`,
      B('كتبت `process.on("SIGINT", () => console.log("bye"))`، فصار البرنامج يقول bye مع كل ضغطة، ولا ينتهي.', 'You wrote `process.on("SIGINT", () => console.log("bye"))`, and now the program says bye at each press and does not end.'), { node: 1, err: 1 }),
    L(B('أنهِ ما في يدك، ثم توقف', 'Finish what is in your hand, and then stop'),
      B('التوقف الجيد ثلاث خطوات: **لا تأخذ جديداً، وأنهِ ما بدأت، واحفظ أين وصلت.**\n\nالإشارة قد تأتي وأنت في أي سطر. لذلك لا تعمل شيئاً ثقيلاً في دالة الإشارة. ارفع علماً، ودع الحلقة تراه في مكان آمن: **بين طلب وطلب.**\n\n**والعلم وحده لا يوقظ نائماً.** إن كان البرنامج ينتظر دقيقة قبل الإعادة بقي دقيقة. لهذا نستعمل `AbortController` من الأسبوع 13: علم **وجرس** في واحد.\n\n```js\nconst stopping = new AbortController();\nfor (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => stopping.abort());\n\nfor (const order of orders) {\n  if (stopping.signal.aborted) break;                    // the flag: between two orders\n  await send(order);                                     // not cancelled: a half-sent order is the worst case\n  await state.update(old => ({ ...old, last: order.id }));\n  try { await wait(1000, null, { signal: stopping.signal }); }     // the bell: a wait ends at once\n  catch { break; }\n}\n```\n\n**ماذا تقطع، وماذا تترك؟**\n\n| العمل | عند التوقف |\n| --- | --- |\n| انتظار بين محاولتين | اقطعه |\n| قراءة (`GET`) | اقطعها، فلا ضرر |\n| إرسال طلب، أو كتابة ملف | **أكمله** |\n| عمل طويل من خطوات | أكمل الخطوة، واحفظ رقمها |\n\n**وكل هذا لا يكفي وحده.** الكهرباء لا ترسل إشارة، و`SIGKILL` لا ينتظر. لذلك يبقى ما تعلمته أمس هو الأساس: حفظ آمن، ودفتر بعد كل طلب، ومفتاح لا يتكرر. **التوقف النظيف يوفر الوقت، والدفتر يحمي البيانات.**',
        'A good stop has three steps: **take nothing new, finish what you began, and save how far you got.**\n\nThe signal may come while you are at any line. So do nothing heavy in the function for the signal. Raise a flag, and let the loop see it at a safe place: **between two orders.**\n\n**And a flag alone does not wake a sleeper.** If the program waits for a minute before the next try, it goes on for a minute. That is why we use the `AbortController` of week 13: a flag **and a bell** in one.\n\n```js\nconst stopping = new AbortController();\nfor (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => stopping.abort());\n\nfor (const order of orders) {\n  if (stopping.signal.aborted) break;                    // the flag: between two orders\n  await send(order);                                     // not cancelled: a half-sent order is the worst case\n  await state.update(old => ({ ...old, last: order.id }));\n  try { await wait(1000, null, { signal: stopping.signal }); }     // the bell: a wait ends at once\n  catch { break; }\n}\n```\n\n**What do you cut off, and what do you leave alone?**\n\n| The work | At a stop |\n| --- | --- |\n| a wait between two tries | cut it off |\n| a reading (`GET`) | cut it off, it does no harm |\n| sending an order, or writing a file | **finish it** |\n| a long job of many steps | finish the step, and save its number |\n\n**And all this is not enough alone.** A power cut sends no signal, and `SIGKILL` does not wait. So what you learned in the first days stays the ground: a safe saving, a notebook after each order, and a key that is never used twice. **A clean stop saves time, and the notebook saves the data.**'),
      `import { setTimeout as wait } from "node:timers/promises";

const stopping = new AbortController(), started = Date.now();
process.on("SIGTERM", () => stopping.abort());
setTimeout(() => process.emit("SIGTERM"), 60);                       // the server wants us to stop

const state = { last: 0 };
const send = async order => { await wait(40); return order; };       // not cancelled

for (const order of [1001, 1002, 1003]) {
  if (stopping.signal.aborted) break;
  state.last = await send(order);
  console.log("sent and written down:", state.last);
  try { await wait(5000, null, { signal: stopping.signal }); }        // a long wait before the next one
  catch (error) { console.log("the wait was cut off:", error.name); break; }
}
console.log("the next run begins after", state.last, "|", Date.now() - started < 1000 ? "stopped in less than a second" : "that took long");`,
      B('كل شيء يستمع للإشارة، حتى إرسال الطلب. توقف الخادم للتحديث، فانقطع سؤال الدفع في وسطه. هل دُفع أم لا؟ لا أحد يعرف.', 'Everything listens to the signal, even the sending of an order. The server stopped for an update, and a payment was cut off in the middle. Was it paid, or not? Nobody knows.'), { node: 1 }),
    L(B('موعد أخير', 'A deadline'),
      B('الخادم لا ينتظرك إلى الأبد. ‏`docker stop` مثلاً ترسل `SIGTERM`، **وتنتظر عشر ثوانٍ، ثم ترسل `SIGKILL`.** فإن كان إنهاء ما في يدك يأخذ دقيقة قُتلت في وسطه.\n\nفاجعل لنفسك موعداً **أقصر** من موعدهم:\n\n```js\nasync function shutdown(signal) {\n  console.error(`${signal}: stopping`);\n  setTimeout(() => {\n    console.error("not finished in 8 s, I stop now");\n    process.exit(1);\n  }, 8000).unref();                     // if all is done before, this timer does not hold us\n\n  stopping.abort();                     // nothing new\n  server.close();                       // a server takes no new visitors, and finishes with those inside\n}\n```\n\n**لماذا تنهي نفسك بيدك قبل أن يقتلك غيرك؟** لأنك في هذه الحال تكتب سطراً في السجل: «لم أنته». وبعد `SIGKILL` لا يوجد سطر، وتبحث ساعات عن سبب لا يظهر.\n\n**والإغلاق نفسه قد يطول.** خادم صغير عندنا، فيه زائر واحد أبقى اتصاله مفتوحاً، أخذ 6.4 ثانية ليُغلق بعد أن انتهى عمله كله. (تفاصيل ذلك في أسبوع الخوادم، 18.)\n\n**والضغطة الثانية:** من يضغط `Ctrl+C` مرتين يقول: الآن. احترم ذلك:\n\n```js\nlet asked = 0;\nprocess.on("SIGINT", () => {\n  asked += 1;\n  if (asked === 2) process.exit(130);\n  console.error("Finishing this order. Press Ctrl+C again to stop now.");\n  stopping.abort();\n});\n```\n\n**جملة واحدة تفرّق بين برنامج يبدو معلقاً وبرنامج يعرف ما يفعل.**',
        'A server does not wait for you for ever. `docker stop`, for one, sends a `SIGTERM`, **waits ten seconds, and then sends a `SIGKILL`.** If you need a minute to finish what is in your hand, you are killed in the middle of it.\n\nSo give yourself a deadline that is **shorter** than theirs:\n\n```js\nasync function shutdown(signal) {\n  console.error(`${signal}: stopping`);\n  setTimeout(() => {\n    console.error("not finished in 8 s, I stop now");\n    process.exit(1);\n  }, 8000).unref();                     // if all is done before, this timer does not hold us\n\n  stopping.abort();                     // nothing new\n  server.close();                       // a server takes no new visitors, and finishes with those inside\n}\n```\n\n**Why end yourself before somebody else kills you?** Because then you write a line into the log: “I did not finish.” After a `SIGKILL` there is no line, and you look for hours for a reason that does not show.\n\n**And closing itself can take long.** A small server of ours, with one visitor who kept the connection open, took 6.4 seconds to close after all its work was done. (More on that in the week about servers, 18.)\n\n**And the second press:** who presses `Ctrl+C` twice says: now. Respect that:\n\n```js\nlet asked = 0;\nprocess.on("SIGINT", () => {\n  asked += 1;\n  if (asked === 2) process.exit(130);\n  console.error("Finishing this order. Press Ctrl+C again to stop now.");\n  stopping.abort();\n});\n```\n\n**One sentence makes the difference between a program that seems to hang and one that knows what it is doing.**'),
      `import { setTimeout as wait } from "node:timers/promises";

// shutdown(steps, ms): each step gets its turn, and all of them together have a deadline
async function shutdown(steps, ms) {
  const late = Symbol("late"), log = [];
  const limit = wait(ms, late, { ref: false });
  for (const [name, step] of steps) {
    try {
      const result = await Promise.race([step(), limit]);
      if (result === late) return { log, code: 1, stuck: name };
      log.push(\`\${name}: ok\`);
    } catch (error) { log.push(\`\${name}: \${error.message}\`); }          // one that fails does not stop the others
  }
  return { log, code: 0 };
}

const fast = ["take nothing new", async () => {}], save = ["save the notebook", () => wait(20)], broken = ["close the log", async () => { throw new Error("already closed"); }], slow = ["wait for the last order", () => wait(400)];
console.log(await shutdown([fast, save, broken], 150));
console.log(await shutdown([fast, slow, save], 150));`,
      B('الموعد عشر ثوانٍ عندك وعندهم. في كل تحديث يقتلك الخادم قبل رسالتك بلحظة، فلا ترى في السجل شيئاً.', 'The deadline is ten seconds at your place and at theirs. At each update the server kills you a moment before your message, and you see nothing in the log.'), { node: 1 }),
    L(B('الخطأ الذي لم يمسكه أحد', 'The error that nobody caught'),
      B('مهما حرصت سيفلت خطأ: في مؤقت، أو في وعد نسيت `await` قبله. ‏Node يكتب المكدس وينتهي برقم 1. **وهذا هو الصواب.** لكنك تريد سطراً في سجلك قبل ذلك:\n\n```js\nprocess.on("uncaughtException", error => {\n  console.error("nobody caught this:", error);\n  process.exit(1);\n});\n```\n\nالوعد المرفوض الذي لا يمسكه أحد يصل إلى المكان نفسه.\n\n**والخطأ الشائع أن تكتب الدالة بلا `process.exit(1)`.** جرّبنا: **يبقى البرنامج حياً ويكمل.** يبدو هذا جيداً، وهو أسوأ شيء:\n\n- الخطأ وقع في وسط عمل. نصف القائمة تغيّر، ونصفها لا.\n- لا أحد يعرف أي متغير صحيح الآن.\n- والبرنامج يكتب هذا في الملفات، بثقة.\n\nبرنامج مات **يلاحظه** الناس. وبرنامج مريض يعطي أرقاماً خاطئة أشهراً.\n\n**فمن يشغّله من جديد؟** ليس هو. المجدول في الليلة التالية، أو مدير البرامج على الخادم، أو Docker. وما دام دفترك سليماً بدأ من حيث وقف.\n\n**و`exit`:** آخر حدث في حياة البرنامج. لا `await` فيه، ولا مؤقت، ولا شبكة: ما لا ينتهي في السطر نفسه لا يحدث.\n\n```js\nprocess.on("exit", code => {\n  rmSync(lockFile, { force: true });          // rmSync, and not rm: nobody waits any more\n});\n```\n\n**القاعدة في سطر:** أمسك الخطأ حيث تستطيع أن تفعل به شيئاً. وما سواه يُكتب، ثم ينتهي البرنامج.',
        'However careful you are, an error gets away: in a timer, or in a promise whose `await` you forgot. Node writes the stack and ends with a 1. **And that is right.** But you want a line in your own log before that:\n\n```js\nprocess.on("uncaughtException", error => {\n  console.error("nobody caught this:", error);\n  process.exit(1);\n});\n```\n\nA rejected promise that nobody catches gets to the same place.\n\n**And the usual mistake is to write the function without the `process.exit(1)`.** We tried it: **the program stays alive and goes on.** That looks good, and it is the worst of all:\n\n- The error came in the middle of some work. Half of the list is changed, and half is not.\n- Nobody knows which variable is still right.\n- And the program writes that into files, with confidence.\n\nPeople **notice** a dead program. A sick one gives wrong numbers for months.\n\n**So who starts it again?** Not the program itself. The scheduler does in the next night, or the program manager on a server, or Docker. And as long as your notebook is sound, it begins where it stopped.\n\n**And `exit`:** the last event in the life of a program. There is no `await` in it, no timer, and no network: what does not end in the same line does not happen.\n\n```js\nprocess.on("exit", code => {\n  rmSync(lockFile, { force: true });          // rmSync, and not rm: nobody waits any more\n});\n```\n\n**The rule in one line:** catch an error where you can do something about it. All others are written down, and then the program ends.'),
      `import { spawnSync } from "node:child_process";

// the same fault in two programs: one only writes it down and goes on, the other writes it down and ends
const program = end => \`
  let stock = { beans: 5, boxes: 5 };
  process.on("uncaughtException", error => { console.log("log:", error.message); \${end} });
  setTimeout(() => { stock.beans -= 2; stock.cups.size -= 2; stock.boxes -= 2; }, 10);        // it falls in the middle
  setTimeout(() => console.log("saved:", JSON.stringify(stock)), 60);
\`;
for (const end of ["", "process.exit(1);"]) {
  const { stdout, status } = spawnSync(process.execPath, ["-e", program(end)], { encoding: "utf8" });
  console.log(end ? "ends   " : "goes on", "| exit code", status, "|", stdout.trim().split("\\n").join(" | "));
}`,
      B('كتبت `process.on("uncaughtException", () => {})` ليختفي الأحمر من السجل. اختفى، ومعه كل خبر عما يحدث.', 'You wrote `process.on("uncaughtException", () => {})` to make the red go away from the log. It is gone, and so is all news of what happens.'), { node: 1 })
  ],
  practice: [
    P('اكتب برنامجاً فيه `setInterval` يطبع نقطة كل ثانية، وشغّله. ثم أوقفه بـ`Ctrl+C`، واطبع رقم الخروج.', 'Write a program with a `setInterval` that prints a dot each second, and run it. Stop it with `Ctrl+C`, and print the exit code.', 'لا ينتهي وحده أبداً. والرقم ليس صفراً.', 'It never ends by itself. And the number is not zero.'),
    P('شغّل مثال الدرس الثاني عندك، واحذف منه سطر `process.emit`، واجعل الطلبات مئة. اضغط `Ctrl+C` في وسطه.', 'Run the example of lesson two at your place, take out the line with `process.emit`, and make it a hundred orders. Press `Ctrl+C` in the middle.', 'يكتب أنه يكمل هذا الطلب، ثم كم بقي.', 'It writes that it finishes this order, and then how many are left.'),
    P('أضف الضغطة الثانية من الدرس الرابع، واجعل الطلب الواحد يأخذ خمس ثوانٍ.', 'Add the second press of lesson four, and let one order take five seconds.', 'ضغطة واحدة: ينتظر. وضغطتان: ينتهي في الحال برقم 130.', 'One press: it waits. Two presses: it ends at once, with a 130.'),
    P('اكتب برنامجاً يفتح أسئلة بـ`createInterface` ولا يغلقها. ثم اطبع `process.getActiveResourcesInfo()` بعد ثانية.', 'Write a program that opens questions with `createInterface` and does not close them. Then print `process.getActiveResourcesInfo()` after a second.', 'تجد فيها اسماً مثل `TTYWrap`. أضف `close()` فينتهي.', 'You find a name such as `TTYWrap` in it. Add a `close()`, and it ends.'),
    P('ضع `setTimeout(() => { throw new Error("oops"); }, 100)` داخل `try`. هل يُمسك؟', 'Put `setTimeout(() => { throw new Error("oops"); }, 100)` inside a `try`. Is it caught?', 'لا. حين رُمي الخطأ كان `try` قد انتهى.', 'No. When the error was thrown, the `try` was over.'),
    P('في برنامجك الليلي، اكتب على ورقة: ماذا يبقى إن قُطعت الكهرباء عند كل سطر؟', 'For your nightly program, write on paper: what is left if the power goes at each line?', 'السطر الذي لا تعرف جوابه هو مكان الدفتر.', 'The line where you do not know the answer is the place for the notebook.')
  ],
  drills: [
    D(B('اكتب `workThrough(jobs, work, stop)`. ‏`stop` كائن فيه `asked`. نفّذ الأعمال واحداً بعد واحد بـ`await work(job)`. قبل كل عمل انظر إلى `stop.asked`، فإن كانت صحيحة فلا تبدأ جديداً. أعد `{ done, left }`: قائمتان.', 'Write `workThrough(jobs, work, stop)`. `stop` is an object with `asked`. Do the jobs one after another with `await work(job)`. Before each, look at `stop.asked`, and if it is true, begin nothing new. Return `{ done, left }`: two lists.'),
      `async function workThrough(jobs, work, stop) {
  for (const job of jobs) await work(job);
  return { done: jobs, left: [] };
}`,
      { test: `const stop = { asked: false }, finished = [];
const work = async job => { if (job === 2) stop.asked = true; await new Promise(ready => setTimeout(ready, 5)); finished.push(job); };
expect(await workThrough([1, 2, 3, 4], work, stop), { done: [1, 2], left: [3, 4] }, "asked to stop during job 2");
expect(finished, [1, 2], "job 2 was finished, and job 3 never began");
expect(await workThrough([1, 3], async () => {}, { asked: false }), { done: [1, 3], left: [] }, "nobody asked");
expect(await workThrough([1, 3], async () => {}, { asked: true }), { done: [], left: [1, 3] }, "asked before it began");` },
      [B('‏`const done = [];` وأضف العمل بعد أن ينتهي.', '`const done = [];`, and add a job when it has ended.'), B('‏`left` هي `jobs.slice(done.length)`.', '`left` is `jobs.slice(done.length)`.')],
      `async function workThrough(jobs, work, stop) {
  const done = [];
  for (const job of jobs) {
    if (stop.asked) break;
    await work(job);
    done.push(job);
  }
  return { done, left: jobs.slice(done.length) };
}`),
    D(B('اكتب `createStop(say, exit)`: تعيد `{ signal, state }`. أول نداء لـ`signal(name)` يجعل `state.asked` صحيحة ويقول `SIGINT: finishing. Press again to stop now`. والنداء الثاني ينادي `exit(code)`: ‏130 مع `SIGINT` و143 مع `SIGTERM`.', 'Write `createStop(say, exit)`: it returns `{ signal, state }`. The first call of `signal(name)` makes `state.asked` true and says `SIGINT: finishing. Press again to stop now`. The second call calls `exit(code)`: 130 for `SIGINT` and 143 for `SIGTERM`.'),
      `function createStop(say, exit) {
  const state = { asked: false };
  return { state, signal: name => exit(0) };
}`,
      { test: `const said = [], codes = [];
const { signal, state } = createStop(text => said.push(text), code => codes.push(code));
expect(state.asked, false, "at the start");
signal("SIGINT");
expect([state.asked, said, codes], [true, ["SIGINT: finishing. Press again to stop now"], []], "after the first");
signal("SIGINT");
expect([said.length, codes], [1, [130]], "after the second");
const other = []; const two = createStop(() => {}, code => other.push(code)); two.signal("SIGINT"); two.signal("SIGTERM");
expect(other, [143], "the second one was a SIGTERM");` },
      [B('‏`if (state.asked) return exit(…);` في أول الدالة.', '`if (state.asked) return exit(…);` at the start of the function.'), B('‏`({ SIGINT: 130, SIGTERM: 143 })[name]`.', '`({ SIGINT: 130, SIGTERM: 143 })[name]`.')],
      `function createStop(say, exit) {
  const state = { asked: false }, codes = { SIGINT: 130, SIGTERM: 143 };
  const signal = name => {
    if (state.asked) return exit(codes[name]);
    state.asked = true;
    say(\`\${name}: finishing. Press again to stop now\`);
  };
  return { state, signal };
}`),
    D(B('ما فُتح أخيراً يُغلق أولاً. اكتب `createCloser()`: تعيد `{ add, closeAll }`. ‏`add(name, close)` تسجّل دالة إغلاق قد تعيد وعداً. و`closeAll()` تناديها بالعكس، واحدة بعد واحدة. التي تفشل لا توقف غيرها، وتعود رسالتها في القائمة: ‏`["database: busy"]`. والنداء الثاني لا يغلق شيئاً مرتين.', 'What was opened last is closed first. Write `createCloser()`: it returns `{ add, closeAll }`. `add(name, close)` keeps a closing function, which may return a promise. `closeAll()` calls them in reverse, one after another. One that fails does not stop the others, and its message comes back in the list: `["database: busy"]`. A second call closes nothing twice.'),
      `function createCloser() {
  const list = [];
  return {
    add: (name, close) => list.push(close),
    closeAll: async () => { for (const close of list) await close(); }
  };
}`,
      { test: `const log = [], slow = name => async () => { log.push(\`\${name} begins\`); await new Promise(ready => setTimeout(ready, 5)); log.push(\`\${name} ends\`); };
const c = createCloser();
c.add("log", slow("log")); c.add("database", async () => { log.push("database"); throw new Error("busy"); }); c.add("server", slow("server"));
expect(await c.closeAll(), ["database: busy"], "what went wrong");
expect(log, ["server begins", "server ends", "database", "log begins", "log ends"], "the order");
expect([await c.closeAll(), log.length], [[], 5], "the second call");
const d = createCloser(); d.add("timer", () => { throw new Error("gone"); }); d.add("file", () => {});
expect(await d.closeAll(), ["timer: gone"], "functions that are not async");` },
      [B('‏`while (list.length)` مع `list.pop()`: بالعكس، ولا يبقى شيء للمرة الثانية.', '`while (list.length)` with `list.pop()`: in reverse, and nothing is left for a second time.'), B('‏`try { await close(); } catch (error) { problems.push(…); }` يمسك الاثنين.', '`try { await close(); } catch (error) { problems.push(…); }` catches both kinds.')],
      `function createCloser() {
  const list = [];
  return {
    add(name, close) { list.push({ name, close }); },
    async closeAll() {
      const problems = [];
      while (list.length > 0) {
        const { name, close } = list.pop();
        try { await close(); }
        catch (error) { problems.push(\`\${name}: \${error.message}\`); }
      }
      return problems;
    }
  };
}`),
    D(B('اكتب `within(promise, ms, name)`: إن انتهى الوعد قبل `ms` فأعد قيمته أو ارمِ خطأه. وإلا فارمِ `saving took longer than 50 ms` (الاسم والمدة). ولا تترك مؤقتاً يعمل بعد أن تنتهي: نادِ `clearTimeout` دائماً.', 'Write `within(promise, ms, name)`: if the promise ends before `ms`, return its value or throw its error. Otherwise throw `saving took longer than 50 ms` (the name and the time). Leave no timer running when you are done: always call `clearTimeout`.'),
      `async function within(promise, ms, name) {
  return promise;
}`,
      { test: `const real = { set: globalThis.setTimeout.bind(globalThis), clear: globalThis.clearTimeout.bind(globalThis) }; const open = new Set();
globalThis.setTimeout = (f, ms, ...rest) => { const id = real.set(() => { open.delete(id); f(...rest); }, ms); open.add(id); return id; };
globalThis.clearTimeout = id => { open.delete(id); real.clear(id); };
const later = (ms, value) => new Promise(ready => real.set(() => ready(value), ms));
const why = async promise => { try { return await promise; } catch (error) { return error.message; } };
expect([await why(within(later(5, "ok"), 200, "saving")), open.size], ["ok", 0], "in time, and the timers left");
expect([await why(within(later(150, "ok"), 30, "saving")), open.size], ["saving took longer than 30 ms", 0], "too late");
expect([await why(within(Promise.reject(new Error("no disk")), 200, "saving")), open.size], ["no disk", 0], "it fails by itself");
globalThis.setTimeout = real.set; globalThis.clearTimeout = real.clear;` },
      [B('‏`Promise.race([promise, limit])`، حيث `limit` وعد يُرفض بعد `ms`.', '`Promise.race([promise, limit])`, where `limit` is a promise that is rejected after `ms`.'), B('احتفظ برقم المؤقت خارج الوعد، وامسحه في `finally`.', 'Keep the id of the timer outside the promise, and clear it in a `finally`.')],
      `async function within(promise, ms, name) {
  let timer;
  const limit = new Promise((_, fail) => { timer = setTimeout(() => fail(new Error(\`\${name} took longer than \${ms} ms\`)), ms); });
  try { return await Promise.race([promise, limit]); }
  finally { clearTimeout(timer); }
}`),
    D(B('اكتب `readEnd(code)`: تشرح رقم خروج من سجل خادم. ‏0: ‏`done`. ‏1: ‏`failed`. ‏2: ‏`wrong command`. ‏130: ‏`stopped by Ctrl+C`. ‏143: ‏`asked to stop`. ‏137: ‏`killed: look at the memory`. أي رقم آخر فوق 128: ‏`signal 15` (الرقم ناقص 128). وغير ذلك: ‏`failed with 7`.', 'Write `readEnd(code)`: it explains an exit code from the log of a server. 0: `done`. 1: `failed`. 2: `wrong command`. 130: `stopped by Ctrl+C`. 143: `asked to stop`. 137: `killed: look at the memory`. Any other over 128: `signal 15` (the number less 128). And else: `failed with 7`.'),
      `function readEnd(code) {
  return code === 0 ? "done" : "failed";
}`,
      { test: `expect([0, 1, 2].map(readEnd), ["done", "failed", "wrong command"], "0, 1 and 2");
expect([130, 143, 137].map(readEnd), ["stopped by Ctrl+C", "asked to stop", "killed: look at the memory"], "the three signals");
expect([129, 139].map(readEnd), ["signal 1", "signal 11"], "other signals");
expect([7, 128].map(readEnd), ["failed with 7", "failed with 128"], "and the rest");` },
      [B('كائن للأرقام الستة المعروفة، ثم `??`.', 'An object for the six known numbers, and then `??`.'), B('‏`known[code] ?? (code > 128 ? … : …)`.', '`known[code] ?? (code > 128 ? … : …)`.')],
      `function readEnd(code) {
  const known = { 0: "done", 1: "failed", 2: "wrong command", 130: "stopped by Ctrl+C", 143: "asked to stop", 137: "killed: look at the memory" };
  return known[code] ?? (code > 128 ? \`signal \${code - 128}\` : \`failed with \${code}\`);
}`)
  ],
  code: [
    C(B('‏stop.mjs: توقف نظيف لكل برنامج طويل', 'stop.mjs: a clean stop for each long program'), `// stop.mjs      one signal for the whole program, a deadline, and what has to be closed
const closers = [];
const controller = new AbortController();

export const stopping = controller.signal;                         // give it to waits and to readings, not to payments
export const onStop = (name, close) => closers.push({ name, close });

export function listen({ ms = 8000, say = console.error } = {}) {
  let asked = 0;
  for (const [name, number] of [["SIGINT", 2], ["SIGTERM", 15]]) {
    process.on(name, () => {
      asked += 1;
      if (asked > 1) process.exit(128 + number);
      say(\`\${name}: I finish what I began. Once more to stop now.\`);
      process.exitCode = 128 + number;
      setTimeout(() => { say(\`not finished in \${ms} ms, I stop now\`); process.exit(1); }, ms).unref();
      controller.abort();
    });
  }
  process.on("uncaughtException", error => { say("nobody caught this:", error); process.exit(1); });
}

export async function closeAll(say = console.error) {                // call it in the finally of your main program
  while (closers.length > 0) {
    const { name, close } = closers.pop();
    try { await close(); } catch (error) { say(\`\${name}: \${error.message}\`); }
  }
}

// listen();
// try     { for (const order of orders) { if (stopping.aborted) break; await send(order); } }
// finally { await closeAll(); }`, { node: 1 })
  ],
  words: [
    W('signal', 'كلمة قصيرة من النظام إلى البرنامج، مثل «توقف»', 'a short word from the system to a program, such as “stop”', 'Ctrl+C sends the signal SIGINT.'),
    W('graceful shutdown', 'توقف ينهي ما بدأ ويحفظ ثم يغلق', 'a stop that finishes, saves, and then closes', 'With a graceful shutdown no order is lost.'),
    W('deadline', 'آخر وقت مسموح، وبعده نتوقف على أي حال', 'the last moment allowed, after which we stop in any case', 'Our deadline is eight seconds.'),
    W('handler', 'دالة تنتظر حدثاً، وتعمل حين يأتي', 'a function that waits for an event and runs when it comes', 'The handler only raises a flag.'),
    W('resource', 'شيء مفتوح يحتاج إلى إغلاق، كملف أو اتصال', 'something open that has to be closed, such as a file or a connection', 'Close each resource in the finally.'),
    W('clean-up', 'إغلاق ما فتحته وحذف ما صنعته مؤقتاً', 'closing what you opened and deleting what was for a moment', 'The clean-up is in the finally.')
  ],
  read: [
    R('Node.js: Process, signal events', 'https://nodejs.org/api/process.html#signal-events', 'كل الإشارات، وما يعمل منها في Windows.', 'All signals, and which of them work on Windows.'),
    R('Docker: docker stop', 'https://docs.docker.com/reference/cli/docker/container/stop/', 'صفحة قصيرة: ‏`SIGTERM`، ثم مهلة، ثم `SIGKILL`.', 'A short page: a `SIGTERM`, then some time, and then a `SIGKILL`.')
  ],
  challenge: B('خذ عميل الأسبوع 14 وبرنامج المساء، وأضف إليهما `stop.mjs`. اجعل شركة الشحن بطيئة (ثانيتان لكل طرد)، وأوقف البرنامج بـ`Ctrl+C` في الطلب الخامس. يجب أن يكمله، ويكتب أين وصل، ويبدأ في المرة التالية من السادس. ثم اضغط مرتين في الطلب الثامن، وشغّله من جديد: هل صُنع طرد مرتين؟ اكتب ما الذي منع ذلك.',
        'Take the client of week 14 and the evening program, and add `stop.mjs` to them. Make the courier slow (two seconds for each parcel), and stop the program with `Ctrl+C` at the fifth order. It has to finish that, write down how far it got, and begin with the sixth the next time. Then press twice at the eighth order, and run it again: was a parcel made twice? Write down what prevented it.'),
  quiz: [
    T(B('أي إشارة لا يستطيع برنامجك أن يجيب عنها؟', 'Which signal can your program not answer?'), ['SIGKILL'], B('لذلك لا يكفي التوقف النظيف وحده. الدفتر والحفظ الآمن هما الأساس.', 'So a clean stop alone is not enough. The notebook and the safe saving are the ground.'), {}),
    T(B('انتهى برنامج بعد `Ctrl+C` في Linux. ما رقم الخروج المعتاد؟ (128 زائد رقم الإشارة 2)', 'A program ended after a `Ctrl+C` on Linux. What is the usual exit code? (128 and the number of the signal, 2)'), ['130'], B('و`SIGTERM` رقمها 15، فيكون رقم الخروج معها 143.', 'And `SIGTERM` has the number 15, so it gives a 143.'), {}),
    T(B('أكمل: مؤقت لا يُبقي البرنامج حياً: `setTimeout(f, 8000).____()`', 'Complete: a timer that does not keep the program alive: `setTimeout(f, 8000).____()`'), ['unref', 'unref()', '.unref()'], B('بدونها ينتظر كل توقف ثماني ثوانٍ كاملة بلا داعٍ.', 'Without it each stop waits for the whole eight seconds.'), {}),
    Q(B('كتب البرنامج «تم»، والنافذة واقفة. ما السبب غالباً؟', 'The program wrote “done”, and the window stands still. What is the reason, most likely?'), [
      B('شيء ما زال مفتوحاً، كمؤقت أو خادم', 'something is still open, such as a timer or a server'),
      B('الجهاز بطيء في إغلاق النافذة', 'the computer is slow to close the window'),
      B('تنقص `return` في آخر الملف', 'a `return` is missing at the end of the file'),
      B('‏`console.log` الأخيرة لم تُكتب بعد', 'the last `console.log` is not written yet')
    ], B('اسأل `process.getActiveResourcesInfo()`، ثم أغلق ما تجده.', 'Ask `process.getActiveResourcesInfo()`, and then close what you find.')),
    Q(B('أضفت `process.on("SIGINT", …)` فلم يعد `Ctrl+C` ينهي البرنامج. لماذا؟', 'You added `process.on("SIGINT", …)`, and now `Ctrl+C` does not end the program. Why?'), [
      B('صار الإنهاء عمل دالتك', 'ending it is the job of your function now'),
      B('‏`SIGINT` لا تعمل في Windows', '`SIGINT` does not work on Windows'),
      B('الدالة يجب أن تكون `async`', 'the function has to be `async`'),
      B('ينقص `SIGTERM` بجانبها', 'a `SIGTERM` is missing next to it')
    ], B('بوجود دالة يترك النظام القرار لك. اجعلها توقف الحلقة.', 'With a function there, the system leaves the decision to you. Let it stop the loop.')),
    Q(B('جاءت الإشارة والبرنامج يرسل طلب دفع. ما الأفضل؟', 'The signal comes while the program sends a payment. What is best?'), [
      B('يكمله، ثم يتوقف', 'finish it, and then stop'),
      B('يقطعه في الحال', 'cut it off at once'),
      B('يرسله مرة ثانية للتأكد', 'send it a second time, to be sure'),
      B('يتجاهل الإشارة حتى الصباح', 'leave the signal alone until the morning')
    ], B('قطع سؤال دفع يتركك لا تعرف هل دُفع. والانتظار يُقطع، أما الإرسال فلا.', 'Cutting off a payment leaves you not knowing whether it was paid. A wait is cut off, and a sending is not.')),
    Q(B('الخادم ينتظر عشر ثوانٍ ثم يرسل `SIGKILL`. ما موعدك أنت؟', 'The server waits for ten seconds and then sends a `SIGKILL`. What is your own deadline?'), [
      B('ثماني ثوانٍ، ثم سطر في السجل', 'eight seconds, and then a line in the log'),
      B('عشر ثوانٍ بالضبط مثل الخادم', 'exactly ten seconds, as the server'),
      B('دقيقة، ليكتمل كل شيء', 'a minute, so that all gets done'),
      B('بلا موعد، فالخادم له موعد', 'none, as the server has one')
    ], B('إن انتهيت أنت أولاً كتبت السبب. وإن قُتلت فلا سطر.', 'If you end first, you write down the reason. If you are killed, there is no line.')),
    Q(B('لماذا ننهي البرنامج بعد `uncaughtException` ولا نكمل؟', 'Why do we end the program after an `uncaughtException`, and not go on?'), [
      B('لا نعرف أي بياناته بقيت صحيحة', 'we do not know which of its data is still right'),
      B('‏Node لا يسمح بالإكمال بعدها', 'Node does not let it go on after that'),
      B('ليختفي الخطأ من السجل', 'so that the error is gone from the log'),
      B('لأن الذاكرة امتلأت حتماً', 'because the memory must be full')
    ], B('الخطأ وقع في وسط عمل. والبدء من دفتر سليم أسلم من الإكمال بنصف تغيير.', 'The error came in the middle of some work. To begin again from a sound notebook is safer than to go on with half a change.')),
    O(B('رتّب ما يحدث في توقف نظيف.', 'Put in order what happens in a clean stop.'), [
      B('تصل الإشارة', 'the signal comes'),
      B('نرفع العلم ونبدأ الموعد', 'we raise the flag and start the deadline'),
      B('يكتمل الطلب الذي في اليد', 'the order in hand is finished'),
      B('نكتب في الدفتر أين وصلنا', 'we write in the notebook how far we got'),
      B('نغلق ما فتحناه', 'we close what we opened'),
      B('ينتهي البرنامج وحده', 'the program ends by itself')
    ], B('بعد الإغلاق لا يبقى ما يُنتظر، فينتهي بلا `exit`.', 'After the closing there is nothing left to wait for, so it ends without an `exit`.'))
  ]
};
