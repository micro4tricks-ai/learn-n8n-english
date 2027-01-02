// JavaScript week 28, day 4 — working together: a branch, a conflict and its silent brother, a pull request that says what was not checked, a review, hooks around the commit.
// Checked 2027-01-02: run with Git 2.56, husky 9.1.7 and lint-staged 17.7.1 in practice repositories with two copies of the same project; the second example repeats the silent conflict by itself. Pull requests themselves were not opened for this lesson: they live on a website, and the steps are those of GitHub's documentation.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('العمل معاً', 'Working together'),
  goal: B('تعمل على فرع قصير العمر، وتحل التعارض وتكشف أخاه الصامت، وتكتب طلب دمج يقول ما لم يُفحص، وتراجع كود غيرك، وتضع حارساً على باب الـcommit.',
        'You work on a branch with a short life, solve a conflict and find its silent brother, write a pull request that says what was not checked, review the code of others, and put a guard at the door of the commit.'),
  learn: [
    L(B('خط لكل تغيير', 'A line for every change'),
      B('تصلح سارة الخصم، ويضيف عمر صناديق الهدايا. كلاهما في `main`. ظهر الجمعة يجب أن يُنشر الخصم حالاً، وصناديق الهدايا نصف مكتوبة. ماذا ننشر؟\n\n**الفرع** (branch) خط خاص يبدأ من صورة، وتمشي عليه وحدك. و`main` يبقى كما هو: **يعمل دائماً، ويمكن نشره في أي لحظة**. هذه هي القاعدة التي يقوم عليها كل ما بعدها.\n\n```text\ngit switch -c fix/discount          فرع جديد، وأنا عليه\n  … صور صغيرة كما أمس …\ngit push -u origin fix/discount     أرسله إلى الموقع الذي يجمعنا\n```\n\n‏`origin` اسم النسخة المشتركة، على GitHub مثلاً. والأمر `git push` لا يمس `main`، بل يرسل فرعك.\n\n**وأنت تعمل، مشى `main`.** أضافت سارة السلة. وعندك طريقان لتأخذ الجديد:\n\n| | ماذا يفعل | متى |\n|---|---|---|\n| ‏`git merge origin/main` | يربط الخطين بصورة جديدة | دائماً مسموح |\n| ‏`git rebase origin/main` | يعيد صورك واحدة واحدة **فوق** الجديد: خط مستقيم | فرعك وحدك، ولا أحد يعمل عليه |\n\nجربنا rebase بعد الإرسال: رفض `git push`، لأن صورنا صارت **صوراً أخرى بأرقام أخرى**. وهو يحتاج إلى `git push --force-with-lease`: يستبدل فرعك، لكنه يرفض إن أضاف أحد إليه شيئاً لم تره. ولا تستعمل `--force` وحدها، ولا تفعل هذا على `main` أبداً.\n\n**وعمر الفرع يوم أو يومان.** فرع عمره ثلاثة أسابيع ليس فرعاً، بل مشروع آخر.',
        'Sara repairs the discount, and Omar adds gift boxes. Both on `main`. At noon on Friday the discount has to be published at once, and the gift boxes are half written. What do we publish?\n\n**A branch** is a line of your own that starts from a commit, and you walk on it alone. And `main` stays as it is: **it always works, and can be published at any moment**. Everything after this stands on that rule.\n\n```text\ngit switch -c fix/discount          a new branch, and I am on it\n  … small commits, like yesterday …\ngit push -u origin fix/discount     send it to the place we share\n```\n\n`origin` is the name of the shared copy, on GitHub for example. And `git push` does not touch `main`, it sends your branch.\n\n**While you were working, `main` moved on.** Sara added the cart. There are two ways to take in what is new:\n\n| | What it does | When |\n|---|---|---|\n| `git merge origin/main` | ties both lines together with a new commit | always allowed |\n| `git rebase origin/main` | puts your commits, one by one, **on top of** what is new: a straight line | the branch is yours alone, and nobody else works on it |\n\nWe tried a rebase after sending: `git push` refused, as our commits had become **other commits with other numbers**. It needs `git push --force-with-lease`: that replaces your branch, and refuses if somebody has added something to it that you have not seen. Do not use the plain `--force`, and never do this on `main`.\n\n**And a branch lives for a day or two.** A branch that is three weeks old is not a branch, it is another project.'),
      `> git fetch                                  what is new over there? (it changes nothing of mine)
> git log --oneline --graph --all
* f53190f fix: discount                      mine
| * 83c8088 feat: cart                       Sara's, on main
|/
* 7439972 feat: price                        where we parted

> git rebase origin/main
Successfully rebased and updated refs/heads/fix/discount.

> git log --oneline --graph --all
* 2a7b039 fix: discount                      the same change, and another number
* 83c8088 feat: cart
* 7439972 feat: price

> git push
 ! [rejected]        fix/discount -> fix/discount (non-fast-forward)
> git push --force-with-lease
 + f53190f...2a7b039 fix/discount -> fix/discount (forced update)`,
      B('بقي فرع «التصميم الجديد» ثلاثة أشهر. ويوم الدمج: 90 تعارضاً، وأسبوع عمل، ثم رُمي كله.', 'The branch “new design” lived for three months. On the day of the merge there were 90 conflicts and a week of work, and then all of it was thrown away.'), { show: 1, lang: 'text' }),
    L(B('التعارض، وأخوه الصامت', 'The conflict, and its silent brother'),
      B('غيّرت سارة حد التوصيل المجاني إلى 250، وغيّره عمر إلى 150، **في السطر نفسه**. لا يعرف Git أيهما الصحيح، فيقف ويضع الاثنين أمامك:\n\n```text\n<<<<<<< HEAD\nexport const FREE_FROM = 25000;\n=======\nexport const FREE_FROM = 15000;\n>>>>>>> feat/free-from-150\n```\n\nفوق الخط ما هو عندك (الفرع الذي تقف عليه)، وتحته ما يأتي. **وهو ليس خطأ، بل سؤال.** والجواب ليس عند Git ولا في الكود، بل عند هدى: 150 أم 250؟\n\n1. اسأل من كتب السطر الآخر، أو اقرأ رسالته: ‏`git log -1 feat/free-from-150`.\n2. اكتب السطر الصحيح، واحذف العلامات الثلاث.\n3. ‏`npm run check`، ثم `git add` و`git commit`.\n\nوإن ارتبكت: ‏`git merge --abort` يعيدك إلى ما قبل الدمج.\n\n**وأخوه الصامت أخطر.** على فرع، غيّر سامي اسم `fee` إلى `deliveryFee` في كل مكان يعرفه. وفي الوقت نفسه أضافت سارة على `main` ملفاً **جديداً** يستعمل `fee`. ملفات مختلفة، فلا تعارض. قال Git: ‏`Merge made`. ثم:\n\n```text\nSyntaxError: The requested module \'./fee.js\' does not provide an export named \'fee\'\n```\n\nكل فرع أخضر وحده، والاثنان معاً أحمر. يقارن Git **الأسطر**، ولا يعرف ماذا تعني. فالقاعدة: **بعد كل دمج شغّل `npm run check`، ولو لم يقل Git شيئاً.** المثال يعيد القصة كاملة على جهازك.',
        'Sara changed the limit for free delivery to 250, and Omar changed it to 150, **on the same line**. Git does not know which is right, so it stops and puts both in front of you:\n\n```text\n<<<<<<< HEAD\nexport const FREE_FROM = 25000;\n=======\nexport const FREE_FROM = 15000;\n>>>>>>> feat/free-from-150\n```\n\nAbove the line is what you have (the branch you stand on), and below it what is coming in. **It is not a mistake, it is a question.** And the answer is not with Git, nor in the code, but with Huda: 150 or 250?\n\n1. Ask whoever wrote the other line, or read the message: `git log -1 feat/free-from-150`.\n2. Write the right line, and delete the three marks.\n3. `npm run check`, then `git add` and `git commit`.\n\nIf you get confused, `git merge --abort` takes you back to before the merge.\n\n**And its silent brother is more dangerous.** On a branch, Sami renamed `fee` to `deliveryFee` in every place that Sami knew of. At the same time Sara added a **new** file on `main` that uses `fee`. Different files, so no conflict. Git said: `Merge made`. And then:\n\n```text\nSyntaxError: The requested module \'./fee.js\' does not provide an export named \'fee\'\n```\n\nEach branch is green alone, and both together are red. Git compares **lines**, and does not know what they mean. So the rule is: **after every merge run `npm run check`, even if Git had nothing to say.** The example repeats the whole story on your computer.'),
      `import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const folder = mkdtempSync(join(tmpdir(), "merge-story-"));
const git = (...args) => execFileSync("git", args, { cwd: folder, encoding: "utf8", stdio: "pipe" }).trimEnd();
const write = (name, text) => writeFileSync(join(folder, name), text);
const run = (name) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [name], { cwd: folder, encoding: "utf8" });
  return status === 0 ? stdout.trim() : stderr.split("\\n").find((line) => line.includes("Error"));
};

git("init", "-b", "main");
git("config", "user.name", "Sami"); git("config", "user.email", "sami@example.com");
write("package.json", '{ "type": "module" }');
write("fee.js", "export const fee = (total) => (total >= 20000 ? 0 : 2000);\\n");
write("main.js", 'import { fee } from "./fee.js";\\nconsole.log("to pay:", 9000 + fee(9000));\\n');
git("add", "."); git("commit", "-m", "feat: the delivery fee");

git("switch", "-c", "refactor/names");                                  // Sami: a better name, everywhere
write("fee.js", "export const deliveryFee = (total) => (total >= 20000 ? 0 : 2000);\\n");
write("main.js", 'import { deliveryFee } from "./fee.js";\\nconsole.log("to pay:", 9000 + deliveryFee(9000));\\n');
git("commit", "-am", "refactor: call the fee what it is");
console.log("the branch: ", run("main.js"));

git("switch", "main");                                                  // Sara: a new file, with the old name
write("receipt.js", 'import { fee } from "./fee.js";\\nconsole.log("delivery:", fee(9000));\\n');
git("add", "."); git("commit", "-m", "feat: print the delivery on the receipt");
console.log("main:       ", run("receipt.js"));

console.log("git says:   ", git("merge", "refactor/names").split("\\n")[0]);
console.log("both:       ", run("receipt.js"));
rmSync(folder, { recursive: true, force: true });`,
      B('حلّ عمر التعارض بالضغط على «قبول الاثنين». صار في الملف سطران للخصم، فأخذ كل زبون الخصم مرتين.', 'Omar solved the conflict by pressing “accept both”. The file had two lines for the discount now, and every customer got it twice.'), { node: 1 }),
    L(B('طلب تغيير يقول ما لم يُفحص', 'A change request that says what was not checked'),
      B('فرعك جاهز. لا تدمجه وحدك، بل افتح **طلب دمج** (pull request): صفحة فيها التغيير، ووصفه، ونتيجة الفحوص، وكلام الزملاء. ثم يُدمج في `main`.\n\nوالوصف ليس إعادة للكود. من يقرؤه يسأل خمسة أسئلة، فأجب عنها قبل أن يسأل:\n\n| العنوان | ماذا تكتب |\n|---|---|\n| **لماذا** | المشكلة كما يراها الزبون، لا الأسطر |\n| **كيف فحصته** | الأوامر والحالات التي جربتها **فعلاً**، ونتيجتها |\n| **ما لم أفحصه** | بصراحة، وهو أنفع سطر في الصفحة |\n| **أين تنظر بتمعن** | المكان الذي لست متأكداً منه |\n| **كيف نتراجع** | وهل يبقى شيء بعد التراجع؟ |\n\nلماذا «ما لم أفحصه»؟ لأن كل تغيير فيه شيء لم يُفحص. إن لم تكتبه ظن القارئ أنك فحصت كل شيء، وظننت أنت أن القارئ سيفحصه. وهكذا يمر الخطأ **بين اثنين**، كل منهما واثق بالآخر.\n\nوينطبق هذا أكثر على كود كتبه مساعد ذكي: «انتهيت وكل شيء يعمل» جملة، لا فحص. اطلب الأمر ونتيجته، وقائمة ما لم يُجرَّب.\n\n**والحجم.** 60 سطراً تُقرأ. و900 سطر يُكتب تحتها «يبدو جيداً». فإن كبر الطلب فاقسمه: الترتيب في طلب، والسلوك الجديد في طلب بعده.\n\nوعند الدمج يعرض GitHub خيار **squash**: صورك العشر تصير صورة واحدة على `main` بعنوان الطلب. فيصير عنوان الطلب هو رسالة التاريخ، فاكتبه كما تعلمت أمس.',
        'Your branch is ready. Do not merge it on your own, but open a **pull request**: a page with the change, its description, the results of the checks, and what colleagues say. Then it is merged into `main`.\n\nThe description is not the code once more. Whoever reads it has five questions, so answer them before they are asked:\n\n| The heading | What you write |\n|---|---|\n| **Why** | the problem as the customer sees it, and not the lines |\n| **How I checked it** | the commands and the cases that you **really** tried, and what came out |\n| **Not checked** | openly, and it is the most useful line on the page |\n| **Look hard at** | the place that you are not sure of |\n| **How to undo it** | and does anything stay behind after undoing? |\n\nWhy “not checked”? Because in every change there is something that nobody has checked. If you do not write it, the reader believes that you checked everything, and you believe that the reader will. That is how a mistake passes **between two people**, each of them trusting the other.\n\nIt holds even more for code written by an AI assistant: “done, and everything works” is a sentence, and not a check. Ask for the command and its result, and for the list of what was not tried.\n\n**And the size.** 60 lines are read. Under 900 lines people write “looks good”. If the request grows, split it: the tidying in one, and the new behaviour in the next.\n\nWhen merging, GitHub offers a **squash**: your ten commits become a single one on `main`, with the title of the request. So the title of the request is the message in the history, and you write it the way you learned yesterday.'),
      `fix: count the discount from 12 bags

## Why
The supplier's box holds 12 bags since 1 January. Customers who order 10 get a discount
that we pay out of our own pocket (Huda, 3 January).

## How I checked it
- npm run check: green (61 tests, 3 of them new: 11, 12 and 13 bags)
- in the test shop: 12 bags of Decaf, 302.40 on the screen and the same on the receipt

## Not checked
- orders that were placed before the change and are paid after it
- the receipt in English

## Look hard at
price.js, line 14: I rely on the cart never holding the same coffee on two lines.

## How to undo it
Revert this commit. Orders paid in the meantime keep their price, nothing in the data changes.`,
      B('كتب سامي «جرّبته ويعمل» ونسي أن يقول: على متصفح واحد. ونسي الزميل أن يسأل. فكان الدفع لا يظهر على iPhone يومين.', 'Sami wrote “tried it, works”, and did not say: in one browser. The colleague did not ask. For two days the payment button did not show on an iPhone.'), { show: 1, lang: 'text' }),
    L(B('كيف تقرأ كود غيرك؟', 'How do you read somebody else\'s code?'),
      B('**المراجعة** (code review) ليست امتحاناً للكاتب. هي عينان أخريان على التغيير قبل أن يراه الزبائن.\n\nاقرأ **بهذا الترتيب**، فالوقت ينتهي قبل الأسئلة:\n\n1. **هل نريد هذا أصلاً؟** اقرأ «لماذا» قبل الكود.\n2. **هل هو صحيح؟** الحواف: صفر، وسالب، وفارغ، ومرتين.\n3. **هل هو آمن؟** من يستطيع أن يناديه؟ هل فيه سر؟ هل يدخل نص من الزبون في أمر؟\n4. **ماذا يحدث حين يفشل؟** ‏`catch` فارغة تعني: لن يعرف أحد.\n5. **هل هناك اختبار** يحمرّ لو أُزيل التغيير؟\n6. **هل سأفهمه بعد سنة؟** الأسماء، لا المسافات. المسافات عمل Prettier.\n\nالمثال فيه دالة إرجاع المال لزبون. تعمل مع الحالة العادية. اقرأها وابحث عن أربعة أخطاء قبل أن تشغّلها.\n\n**واكتب الملاحظة هكذا:** عن الكود لا عن الشخص، ومع مثال، وقل هل توقف الدمج:\n\n- ❌ «هذا خاطئ، كيف لم تنتبه؟»\n- ✅ «**يوقف الدمج:** ‏`refund(order, -50)` ترفع المجموع بدل أن تنقصه. اختبار بقيمة سالبة يكشفه.»\n- ✅ «**سؤال:** ماذا يحدث إن ضغط الزبون مرتين؟»\n- ✅ «**ذوق، تجاهلها إن شئت:** الاسم `left` أوضح من `x`.»\n\n**وأنت الكاتب:** كل سؤال من القارئ يعني أن الكود لم يقلها. فلا تجب في المحادثة فقط، بل اجعل الكود يقولها. واقرأ أنت طلبك أولاً في صفحة المقارنة، بعد ساعة: ستجد نصف الملاحظات وحدك.',
        '**A code review** is not an exam for the author. It is two more eyes on the change, before the customers see it.\n\nRead **in this order**, as the time runs out before the questions do:\n\n1. **Do we want this at all?** Read the “why” before the code.\n2. **Is it right?** The edges: zero, minus, empty, twice.\n3. **Is it safe?** Who can call it? Is there a secret in it? Does a text from a customer end up in a command?\n4. **What happens when it fails?** An empty `catch` means: nobody will ever know.\n5. **Is there a test** that turns red if the change is taken away?\n6. **Will I understand it in a year?** The names, and not the spaces. Spaces are Prettier\'s work.\n\nIn the example there is a function that gives a customer money back. It works for the usual case. Read it, and look for four mistakes before you run it.\n\n**And write a remark like this:** about the code and not the person, with an example, and say whether it stops the merge:\n\n- ❌ “This is wrong, how could you miss it?”\n- ✅ “**Stops the merge:** `refund(order, -50)` raises the total in place of lowering it. A test with a negative amount shows it.”\n- ✅ “**A question:** what happens if the customer presses twice?”\n- ✅ “**Taste, ignore it if you like:** the name `left` is clearer than `x`.”\n\n**And when you are the author:** every question from a reader means that the code did not say it. So do not only answer in the conversation, make the code say it. And read your own request first, on the page with the comparison, an hour later: you will find half of the remarks yourself.'),
      `function refund(order, riyals, user) {
  try {
    if (riyals <= order.paid) {
      order.paid = order.paid - riyals;
      order.log.push(\`refund \${riyals}\`);
    }
  } catch { }
  return "done";
}

const order = { id: "MK-1042", paid: 120, log: [] };
console.log(refund(order, 20, "customer"), order.paid);          // 1. who may do this? nobody asks
console.log(refund(order, -50, "customer"), order.paid);         // 2. minus 50: the order grows
console.log(refund(order, 9999, "customer"), order.paid);        // 3. refused, and it says "done"
console.log(refund({ id: "MK-1043", paid: 90 }, 90, "customer"));// 4. it failed half-way, and says "done"
console.log(0.3 - 0.1);                                          // 5. and why in riyals, and not in halalas?`,
      B('كل المراجعات في فريق كانت عن الفواصل والمسافات. ومر تحتها زر يحذف كل الطلبات دون أن يسأل من أنت.', 'In one team all of the reviews were about commas and spaces. Underneath them passed a button that deletes all orders, without asking who you are.'), { run: 'js' }),
    L(B('حارس على باب الـcommit', 'A guard at the door of the commit'),
      B('كتبت الأمر الواحد، ونسيته مرة. والنسيان ليس عيباً، لكنه عمل برنامج. **الـhook** سكربت يشغّله Git وحده في لحظة معينة:\n\n| الاسم | متى | ماذا نضع فيه |\n|---|---|---|\n| `pre-commit` | قبل أن تُحفظ الصورة | ثوانٍ فقط: الشكل والقواعد على الملفات المتغيرة |\n| `commit-msg` | بعد أن تكتب الرسالة | هل لها الشكل المتفق عليه؟ |\n| `pre-push` | قبل أن يُرسل الفرع | الأمر كله: ‏`npm run check` |\n\nوإن انتهى السكربت برمز غير الصفر، توقف Git.\n\n**المشكلة:** هذه الملفات في `.git/hooks`، وهذا المجلد **لا يُرسل** مع المشروع. لذلك نستعمل **husky**: تضع السكربتات في مجلد `.husky` داخل المشروع، ويشغّلها كل من يكتب `npm install`.\n\n**و lint-staged** تشغّل الأدوات على **ما على المنصة فقط**، لا على المشروع كله. فتبقى ثانيتين ولو كان فيه ألف ملف. جربناهما على ملف كُتب على عجل وفيه `==`:\n\n```text\n✖ eslint --fix --max-warnings 0:\n  2:29  error  Expected \'===\' and instead saw \'==\'  eqeqeq\nhusky - pre-commit script failed (code 1)\n```\n\nلم تُحفظ صورة. ثم أصلحنا السطر، فمرّت، **ودخل الملف منسّقاً** مع أننا لم ننسّقه.\n\n**ثلاثة حدود، فلا تثق أكثر مما يجب:**\n\n- يكفي `git commit --no-verify` ليتخطاه أي شخص. فهو **تذكير سريع**، لا قفل. والقفل على الخادم، فشغّل هناك `npm run check` نفسه.\n- إن طال أكثر من ثوانٍ، تعلم الجميع `--no-verify`.\n- لا تضع فيه ما يحتاج إلى رأي. الحارس لما تقرره آلة دون استثناء.',
        'You wrote the one command, and once you forgot it. Forgetting is no shame, but it is work for a program. **A hook** is a script that Git runs by itself at a certain moment:\n\n| The name | When | What we put into it |\n|---|---|---|\n| `pre-commit` | before the commit is saved | seconds only: looks and rules, on the files that changed |\n| `commit-msg` | after you have written the message | does it have the agreed shape? |\n| `pre-push` | before the branch is sent | the whole command: `npm run check` |\n\nIf the script ends with an exit code that is not zero, Git stops.\n\n**The trouble:** these files are in `.git/hooks`, and that folder **is not sent** with the project. That is why we use **husky**: it keeps the scripts in a folder `.husky` inside the project, and everybody who types `npm install` gets them running.\n\n**And lint-staged** runs the tools on **what is staged, and nothing else**, and not on the whole project. So it stays at two seconds, even with a thousand files. We tried both on a file written in a hurry, with a `==` in it:\n\n```text\n✖ eslint --fix --max-warnings 0:\n  2:29  error  Expected \'===\' and instead saw \'==\'  eqeqeq\nhusky - pre-commit script failed (code 1)\n```\n\nNo commit was made. Then we repaired the line and it went through, **and the file went in formatted**, though we had not formatted it.\n\n**Three limits, so do not trust it more than you should:**\n\n- `git commit --no-verify` is enough for anybody to walk past it. So it is **a quick reminder**, and not a lock. The lock is on the server, so run the same `npm run check` there.\n- If it takes more than seconds, everybody learns `--no-verify`.\n- Put nothing in it that needs an opinion. A guard is for what a machine can decide without exceptions.'),
      `> npm install --save-dev husky lint-staged
> npx husky init                              makes .husky/ and adds "prepare": "husky" to package.json

── package.json ─────────────────────────────
  "lint-staged": {
    "*.{js,ts}": ["eslint --fix --max-warnings 0", "prettier --write"],
    "*.{json,md,css}": "prettier --write"
  }

── .husky/pre-commit ────────────────────────
npx lint-staged

── .husky/commit-msg ────────────────────────
node hooks/message.mjs "$1"                   "$1" is the file with the message in it

── .husky/pre-push ──────────────────────────
npm run check

> git commit -m "update"
✗ "update"
  write it as: fix: count the discount from 10 bags
husky - commit-msg script failed (code 1)`,
      B('وضع الفريق كل الاختبارات في pre-commit: أربع دقائق لكل صورة. بعد أسبوع صار الجميع يحفظون مرة واحدة في اليوم، بـ`--no-verify`.', 'A team put all of its tests into pre-commit: four minutes for every commit. A week later everybody committed once a day, with `--no-verify`.'), { show: 1, lang: 'text' })
  ],
  practice: [
    P('في مشروع أمس: ‏`git switch -c feat/gift-box`، ثم صورة، ثم `git switch main` وانظر إلى الملف. ثم ادمج الفرع.', 'In yesterday\'s project: `git switch -c feat/gift-box`, one commit, then `git switch main` and look at the file. Then merge the branch.', 'الملف يعود كما كان على main، ثم يأتي الجديد مع الدمج: ‏Fast-forward.', 'On main the file is as it was before, and the new part comes with the merge: Fast-forward.'),
    P('اصنع تعارضاً عن قصد: غيّر السطر نفسه على فرعين، وادمج. ثم جرّب `git merge --abort`، ثم ادمج ثانية وحلّه.', 'Make a conflict on purpose: change the same line on two branches, and merge. Try `git merge --abort`, then merge again and solve it.', '‏CONFLICT (content)، وعلامات في الملف. وبعد abort يعود كل شيء نظيفاً.', 'CONFLICT (content), and marks in the file. After the abort everything is clean again.'),
    P('شغّل المثال الثاني بـ`node merge-story.mjs`.', 'Run the second example with `node merge-story.mjs`.', 'السطران الأولان سليمان، و‏git says: Merge made، ثم both: SyntaxError.', 'The first two lines are fine, git says: Merge made, and then both: SyntaxError.'),
    P('اكتب وصف طلب دمج لآخر تغيير في مشروعك، بالعناوين الخمسة. لا تكتب في «ما لم أفحصه» كلمة «لا شيء».', 'Write the description of a pull request for the last change in your project, with the five headings. Under “not checked” do not write “nothing”.', 'سطران على الأقل تحت «ما لم أفحصه». وغالباً ستذهب لتفحص أحدهما الآن.', 'At least two lines under “not checked”. You will probably go and check one of them right now.'),
    P('اقرأ دالة `refund` في المثال الرابع، واكتب ملاحظة مراجعة لكل خطأ: هل يوقف الدمج؟ وأي قيمة تكشفه؟', 'Read `refund` in the fourth example, and write a review remark for each mistake: does it stop the merge? Which value shows it?', 'أربع ملاحظات توقف الدمج على الأقل: الإذن، والسالب، و«done» عند الرفض، وcatch الفارغة.', 'At least four that stop the merge: the permission, the minus, “done” after a refusal, and the empty catch.'),
    P('على جهازك: ركّب husky وlint-staged كما في المثال الخامس، ثم احفظ ملفاً فيه `==`. ثم جرّب `--no-verify` في مجلد التجربة.', 'On your computer: set up husky and lint-staged as in the fifth example, and commit a file with a `==` in it. Then try `--no-verify`, in the practice folder.', 'الأولى تُرفض باسم القاعدة eqeqeq. والثانية تمر: لهذا نفحص على الخادم أيضاً.', 'The first is refused, with the name of the rule eqeqeq. The second goes through: that is why the server checks too.')
  ],
  drills: [
    D(B('اكتب `conflicts(text)` تقرأ ملفاً فيه علامات التعارض، وتعيد `[{ line, ours, theirs }]`: رقم سطر البداية (من 1)، وما فوق الفاصل، وما تحته، كلاهما نص أسطره مجموعة بـ`\\n`. وقد يكون أحدهما فارغاً.', 'Write `conflicts(text)`, which reads a file with conflict marks, and returns `[{ line, ours, theirs }]`: the number of the line where it begins (from 1), what stands above the divider and what stands below, both as texts with their lines joined by `\\n`. One of them may be empty.'),
      `function conflicts(text) {
  return text.includes("<<<<<<<") ? [{ line: 1, ours: "", theirs: "" }] : [];
}`,
      { test: `const text = ["const a = 1;", "<<<<<<< HEAD", "const FREE = 25000;", "=======", "const FREE = 15000;", ">>>>>>> feat/free", "const b = 2;", "<<<<<<< HEAD", "=======", "log(a);", "log(b);", ">>>>>>> feat/free", ""].join("\\n");
expect(conflicts(text), [
  { line: 2, ours: "const FREE = 25000;", theirs: "const FREE = 15000;" },
  { line: 8, ours: "", theirs: "log(a);\\nlog(b);" },
], "two conflicts");
expect(conflicts("const a = 1;\\n"), [], "none");
expect(conflicts("# Title\\n=======\\ntext\\n"), [], "a line of signs in an ordinary file");
expect(conflicts("x\\r\\n<<<<<<< HEAD\\r\\n1\\r\\n=======\\r\\n2\\r\\n>>>>>>> b\\r\\n"), [{ line: 2, ours: "1", theirs: "2" }], "a file from Windows");` },
      [B('احفظ الحالة أثناء المرور: لا شيء، أو فوق الفاصل، أو تحته.', 'Remember where you are on the way: outside, above the divider, or below it.'), B('‏`=======` لها معنى فقط إن كنت داخل تعارض.', '`=======` means something only when you are inside a conflict.'), B('اجمع الأسطر في قائمتين، واجمعهما بـ`join("\\n")` عند `>>>>>>>`.', 'Collect the lines in two lists, and join them with `join("\\n")` when you meet `>>>>>>>`.')],
      `function conflicts(text) {
  const found = [];
  let open = null;
  for (const [i, line] of text.split(/\\r?\\n/).entries()) {
    if (line.startsWith("<<<<<<< ")) open = { line: i + 1, ours: [], theirs: [], side: "ours" };
    else if (!open) continue;
    else if (line === "=======") open.side = "theirs";
    else if (line.startsWith(">>>>>>> ")) {
      found.push({ line: open.line, ours: open.ours.join("\\n"), theirs: open.theirs.join("\\n") });
      open = null;
    } else open[open.side].push(line);
  }
  return found;
}`),
    D(B('اقرأ وصف طلب الدمج. ‏`missing(text)` تعيد أسماء العناوين الغائبة أو الفارغة من هذه الأربعة بترتيبها: ‏`Why` و`How I checked it` و`Not checked` و`How to undo it`. العنوان سطر يبدأ بـ`## `. والفارغ: لا شيء تحته، أو لا شيء فيه غير النقاط والشرطات والمسافات، أو كلمة `nothing` وحدها تحت `Not checked`.', 'Read the description of a pull request. `missing(text)` returns the names of the headings that are absent or empty, out of these four and in this order: `Why`, `How I checked it`, `Not checked` and `How to undo it`. A heading is a line that begins with `## `. Empty means: nothing under it, or nothing but dots, dashes and spaces, or the single word `nothing` under `Not checked`.'),
      `function missing(text) {
  return ["Why", "How I checked it", "Not checked", "How to undo it"].filter((name) => !text.includes(name));
}`,
      { test: `const good = "fix: 12 bags\\n\\n## Why\\nThe box has 12.\\n\\n## How I checked it\\n- npm run check\\n\\n## Not checked\\n- the receipt in English\\n\\n## How to undo it\\nRevert it.\\n";
expect(missing(good), [], "all there");
expect(missing("fix: 12 bags"), ["Why", "How I checked it", "Not checked", "How to undo it"], "only a title");
expect(missing(good.replace("- the receipt in English", "- ")), ["Not checked"], "a heading with an empty list");
expect(missing(good.replace("- the receipt in English", "- Nothing.")), ["Not checked"], "“nothing” is no answer there");
expect(missing(good.replace("Revert it.", "Nothing to do: it is only text")), [], "elsewhere the word is fine");
expect(missing(good.replace("## Why\\nThe box has 12.\\n", "Why not?\\n")), ["Why"], "a word in the text is not a heading");
expect(missing(good.replaceAll("\\n", "\\r\\n")), [], "written on Windows");` },
      [B('قسّم النص عند العناوين: ‏`text.split(/^## /m)`. في كل جزء السطر الأول هو الاسم.', 'Split the text at the headings: `text.split(/^## /m)`. In each part the first line is the name.'), B('اجعلها `Map` من الاسم إلى ما تحته، بعد `trim()`.', 'Make a `Map` from the name to what stands under it, after a `trim()`.'), B('احذف `-` و`.` والمسافات من ما تحته. إن بقي فارغاً، أو بقي `nothing` تحت `Not checked`، فهو غائب.', 'Take `-`, `.` and spaces out of what stands there. If nothing is left, or `nothing` is left under `Not checked`, it counts as absent.')],
      `function missing(text) {
  const parts = new Map(text.split(/^## /m).slice(1).map((part) => {
    const [name, ...rest] = part.split(/\\r?\\n/);
    return [name.trim(), rest.join(" ").replace(/[-.\\s]/g, "").toLowerCase()];
  }));
  return ["Why", "How I checked it", "Not checked", "How to undo it"].filter((name) =>
    !parts.get(name) || (name === "Not checked" && parts.get(name) === "nothing"));
}`),
    D(B('هذه دالة `refund` بعد المراجعة، وعليك تطبيق الملاحظات. المبالغ بالهللات. ‏`refund(order, halalas, user)` تعيد **طلباً جديداً** ولا تمس القديم. وترمي `Error` فيه كلمة: ‏`manager` إن لم يكن `user.role` هو `"manager"`، و`amount` إن لم يكن المبلغ عدداً صحيحاً موجباً، و`paid` إن كان أكبر من المدفوع. والفحص بهذا الترتيب.', 'This is `refund` after the review, and you apply the remarks. Amounts are in halalas. `refund(order, halalas, user)` returns **a new order** and does not touch the old one. It throws an `Error` that holds the word `manager` if `user.role` is not `"manager"`, `amount` if the amount is not a whole number above zero, and `paid` if it is more than was paid. It checks in this order.'),
      `function refund(order, halalas, user) {
  try {
    if (halalas <= order.paid) {
      order.paid = order.paid - halalas;
      order.log.push(\`refund \${halalas}\`);
    }
  } catch { }
  return order;
}`,
      { test: `const huda = { name: "Huda", role: "manager" }, omar = { name: "Omar", role: "staff" };
const order = { id: "MK-1042", paid: 12000, log: ["paid 12000"] };
const says = (...args) => { try { refund(...args); return "no error"; } catch (error) { return error.message; } };
expect(refund(order, 2000, huda), { id: "MK-1042", paid: 10000, log: ["paid 12000", "refund 2000 by Huda"] }, "a new order, with a line that says who");
expect(order, { id: "MK-1042", paid: 12000, log: ["paid 12000"] }, "the old one is as it was");
assert(says(order, 2000, omar).includes("manager"), "only a manager");
assert(says(order, 2000, undefined).includes("manager"), "and not somebody who is not signed in");
for (const wrong of [-50, 0, 10.5, "2000", NaN]) assert(says(order, wrong, huda).includes("amount"), \`the amount \${wrong} is refused\`);
assert(says(order, 12001, huda).includes("paid"), "no more than was paid");
expect(refund(order, 12000, huda).paid, 0, "all of it is allowed");
assert(says(order, -1, omar).includes("manager"), "the permission comes first");` },
      [B('ابدأ بالأسئلة، واحداً في كل سطر: ‏`if (…) throw new Error(…)`. ولا `try` هنا.', 'Begin with the questions, one on each line: `if (…) throw new Error(…)`. And no `try` in here.'), B('‏`user?.role` تحمي من مستعمل غير موجود.', '`user?.role` is safe when there is no user.'), B('الجديد: ‏`{ ...order, paid: …, log: [...order.log, …] }`، وسطر السجل فيه المبلغ والاسم.', 'The new one: `{ ...order, paid: …, log: [...order.log, …] }`, and the line in the log has the amount and the name.')],
      `function refund(order, halalas, user) {
  if (user?.role !== "manager") throw new Error("only a manager may give money back");
  if (!Number.isInteger(halalas) || halalas <= 0) throw new Error("the amount has to be a whole number above zero");
  if (halalas > order.paid) throw new Error(\`only \${order.paid} was paid\`);
  return { ...order, paid: order.paid - halalas, log: [...order.log, \`refund \${halalas} by \${user.name}\`] };
}`),
    D(B('كيف يعرف lint-staged أي أمر لأي ملف؟ اكتب `tasks(config, files)`: لكل نمط في `config` بترتيبه، خذ الملفات التي يناسبها، وأعد `[command, files]` لكل أمر. الأنماط نوعان: ‏`*.js` و`*.{json,md}`، وتُقارن مع اسم الملف دون مجلده. الأمر نص واحد أو قائمة. والنمط الذي لا ملف له لا يظهر.', 'How does lint-staged know which command is for which file? Write `tasks(config, files)`: for each pattern of `config`, in order, take the files that fit it, and return `[command, files]` for each command. There are two kinds of pattern, `*.js` and `*.{json,md}`, and they are compared with the name of the file without its folder. A command is one text or a list. A pattern without any file does not show up.'),
      `function tasks(config, files) {
  return Object.entries(config).map(([pattern, commands]) => [commands, files]);
}`,
      { test: `const config = { "*.{js,ts}": ["eslint --fix", "prettier --write"], "*.{json,md}": "prettier --write", "*.css": "stylelint" };
expect(tasks(config, ["src/price.js", "README.md", "src/a.ts"]), [
  ["eslint --fix", ["src/price.js", "src/a.ts"]],
  ["prettier --write", ["src/price.js", "src/a.ts"]],
  ["prettier --write", ["README.md"]],
], "each command gets its own files");
expect(tasks(config, []), [], "nothing staged");
expect(tasks({ "*.js": "eslint" }, ["a.json", "b.mjs", "js", "docs/x.js.md", "c.js"]), [["eslint", ["c.js"]]], "only the real ending");
expect(tasks({ "*.md": "x" }, ["notes.md/readme.txt"]), [], "the folder does not count");` },
      [B('من النمط إلى قائمة نهايات: احذف `*.` و`{` و`}` وقسّم بالفاصلة.', 'From the pattern to a list of endings: take away `*.`, `{` and `}`, and split at the comma.'), B('الاسم دون المجلد: ‏`file.split("/").at(-1)`. ثم `endsWith("." + ending)`.', 'The name without the folder: `file.split("/").at(-1)`. Then `endsWith("." + ending)`.'), B('‏`[commands].flat()` تجعل النص الواحد قائمة.', '`[commands].flat()` turns a single text into a list.')],
      `function tasks(config, files) {
  return Object.entries(config).flatMap(([pattern, commands]) => {
    const endings = pattern.replace(/^\\*\\.|[{}]/g, "").split(",");
    const mine = files.filter((file) => endings.some((ending) => file.split("/").at(-1).endsWith("." + ending)));
    return mine.length ? [commands].flat().map((command) => [command, mine]) : [];
  });
}`),
    M(B('أنت على `main`. اكتب الأمر الذي يصنع فرعاً اسمه `fix/free-delivery` وينقلك إليه.', 'You are on `main`. Write the command that makes a branch called `fix/free-delivery` and takes you onto it.'), ['git switch -c fix/free-delivery', 'git switch --create fix/free-delivery', 'git checkout -b fix/free-delivery'],
      [B('‏`switch` تنقل، وحرف واحد معها يعني: اصنعه.', '`switch` moves you, and one letter with it means: make it.'), B('الحرف أول كلمة create.', 'The letter is the first one of create.')], `Switched to a new branch 'fix/free-delivery'`)
  ],
  code: [
    C(B('سكربت `commit-msg` صغير: انسخه إلى `hooks/message.mjs`', 'A small `commit-msg` script: copy it into `hooks/message.mjs`'), `// hooks/message.mjs             .husky/commit-msg:   node hooks/message.mjs "$1"
import { readFileSync } from "node:fs";

const file = process.argv[2];
const title = file ? readFileSync(file, "utf8").split("\\n")[0] : "fix(cart): keep the cart when the page is closed";

const problems = [];
if (/^(Merge|Revert) /.test(title)) process.exit(0);                                    // Git writes these by itself
if (!/^(feat|fix|refactor|docs|test|chore)(\\([\\w-]+\\))?!?: \\S/.test(title)) problems.push("write it as: fix: count the discount from 10 bags");
if (title.length > 72) problems.push(\`\${title.length} characters: keep the title under 72, and put the rest below an empty line\`);
if (title.endsWith(".")) problems.push("no full stop at the end of a title");

if (problems.length) {
  console.error(\`✗ "\${title}"\\n  \${problems.join("\\n  ")}\`);
  process.exit(1);
}
console.log("✓", title);`, { node: 1 })
  ],
  words: [
    W('feature branch', 'خط خاص لتغيير واحد، عمره يوم أو يومان', 'a line of its own for one change, which lives for a day or two', 'git switch -c feat/gift-box'),
    W('merge conflict', 'سطر غيّره اثنان: سؤال ينتظر جوابك', 'a line that two people changed: a question that waits for your answer', '<<<<<<< HEAD'),
    W('rebase', 'إعادة صورك واحدة واحدة فوق أحدث main', 'putting your commits, one by one, on top of the latest main', 'git rebase origin/main'),
    W('pull request', 'صفحة فيها التغيير ووصفه وفحوصه قبل أن يُدمج', 'a page with a change, its description and its checks, before it is merged', '## Not checked'),
    W('code review', 'عينان أخريان على التغيير قبل الزبائن', 'two more eyes on a change, before the customers', 'Stops the merge: refund(order, -50) raises the total.'),
    W('git hook', 'سكربت يشغّله Git وحده في لحظة معينة', 'a script that Git runs by itself at a certain moment', '.husky/pre-commit')
  ],
  read: [
    R('GitHub: about pull requests', 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests', 'كيف تفتح طلباً وماذا فيه، وما معنى draft', 'How to open a request and what is in it, and what a draft is'),
    R('husky: get started', 'https://typicode.github.io/husky/get-started.html', 'التركيب في دقيقة، وكيف توقفه مؤقتاً', 'Setting it up in a minute, and how to pause it')
  ],
  challenge: B('اصنع نسختين من مشروع واحد على جهازك: ‏`git clone --bare shop shop.git` ثم `git clone shop.git omar` و`git clone shop.git sara`. كن عمر في مجلد وسارة في آخر. اعملا على فرعين يلتقيان في سطر واحد، واكتب لكل فرع وصف طلب بالعناوين الخمسة. ثم حلّ التعارض، وشغّل الأمر الواحد بعد الدمج.',
        'Make two copies of one project on your computer: `git clone --bare shop shop.git`, then `git clone shop.git omar` and `git clone shop.git sara`. Be Omar in one folder and Sara in the other. Work on two branches that meet on one line, and write a description with the five headings for each. Then solve the conflict, and run the one command after the merge.'),
  quiz: [
    Q(B('ما القاعدة التي تجعل الفروع مفيدة؟', 'Which rule makes branches useful?'), [
      B('‏`main` يعمل دائماً ويمكن نشره الآن', '`main` always works, and can be published now'),
      B('لكل شخص فرع ثابت يعمل عليه طوال السنة', 'Everybody has a fixed branch to work on all year'),
      B('لا يُحذف فرع أبداً، حتى بعد أن يُدمج', 'No branch is ever deleted, even after it is merged'),
      B('كل فرع يُدمج يوم الخميس مع الباقي', 'Each branch is merged on Thursday with the others')
    ], B('إن كان main سليماً دائماً، تستطيع أن تصلح شيئاً عاجلاً وتنشره، مهما كان في الفروع الأخرى من عمل ناقص.', 'If main is always sound, you can repair something urgent and publish it, whatever unfinished work there is on the other branches.')),
    Q(B('قال Git: ‏`Merge made by the \'ort\' strategy`، دون تعارض. ما الخطوة القادمة؟', 'Git said: `Merge made by the \'ort\' strategy`, with no conflict. What is the next step?'), [
      B('أشغّل `npm run check` على النتيجة', 'Run `npm run check` on the result'),
      B('أنشر، فلا تعارض يعني لا مشكلة', 'Publish it, as no conflict means no problem'),
      B('أحذف الفرعين وأبدأ فرعاً جديداً', 'Delete both branches, and begin a new one'),
      B('أقرأ الملفات التي فيها علامات `<<<`', 'Read the files that have the `<<<` marks')
    ], B('يقارن Git الأسطر ولا يفهم معناها. اسم تغيّر في ملف، واستعمال قديم له في ملف آخر: لا تعارض، والبرنامج مكسور.', 'Git compares lines and does not understand them. A name changed in one file, and its old use in another: no conflict, and a broken program.')),
    Q(B('لماذا نكتب «ما لم أفحصه» في الطلب؟', 'Why do we write “not checked” into a request?'), [
      B('كي لا يظن كل منا أن الآخر فحصه', 'So that neither of us believes the other has checked it'),
      B('كي لا يلومني أحد إن ظهر خطأ فيه', 'So that nobody blames me if a mistake turns up there'),
      B('لأن GitHub يرفض الطلب دون هذا العنوان', 'Because GitHub refuses a request without that heading'),
      B('كي يكمل الخادم فحص الباقي وحده', 'So that the server checks the rest by itself')
    ], B('الخطأ يمر في الفجوة بين شخصين يثق كل منهما بالآخر. والسطر الصريح يضع الفجوة أمام العين، فيسدها أحدهما.', 'A mistake passes through the gap between two people who trust each other. An open line puts the gap in plain sight, and one of them closes it.')),
    Q(B('أي ملاحظة مراجعة هي الأنفع؟', 'Which review remark is the most useful?'), [
      B('«‏`refund(order, -50)` ترفع المجموع، فتوقف الدمج»', '“`refund(order, -50)` raises the total, so this stops the merge”'),
      B('«هذه الدالة سيئة، ومن الأفضل أن تُكتب كلها من جديد»', '“This function is bad, and had better be written again completely”'),
      B('«أنا أضع دائماً سطراً فارغاً قبل `return` في كل دالة»', '“I always put an empty line before the `return` in every function”'),
      B('«يبدو جيداً، مع أنني لم أفهم الجزء الأخير منه تماماً»', '“Looks good, though I did not quite understand the last part”')
    ], B('فيها قيمة تستطيع أن تجربها، وما حدث، وهل توقف الدمج. فيعرف الكاتب ماذا يفعل دون سؤال آخر.', 'It has a value that you can try, what happened, and whether it stops the merge. The author knows what to do without another question.')),
    Q(B('عندنا pre-commit يرفض الكود الخاطئ. لماذا نفحص على الخادم أيضاً؟', 'We have a pre-commit that refuses wrong code. Why check on the server as well?'), [
      B('‏`--no-verify` تتخطاه بكلمة واحدة', '`--no-verify` walks past it with one word'),
      B('الخادم أدق من ESLint على جهازك', 'The server is more exact than ESLint on your computer'),
      B('الـhook يعمل مرة واحدة في اليوم', 'The hook works only once a day'),
      B('الخادم يصلح ما يجده من أخطاء', 'The server repairs the mistakes that it finds')
    ], B('الـhook تذكير سريع على جهازك، ويستطيع أي شخص أن يتخطاه. أما الخادم فلا يمر به أحد دون فحص.', 'The hook is a quick reminder on your computer, and anybody can skip it. Nobody gets past the server without the check.')),
    T(B('أنت في وسط دمج فيه تعارضات كثيرة، وتريد أن تعود إلى ما قبله. ما الأمر؟', 'You are in the middle of a merge with many conflicts, and want to go back to before it. Which command?'), ['git merge --abort'], B('يعيد كل الملفات كما كانت قبل الدمج. فلا تخف من أن تجرب، ثم تسأل، ثم تعيد.', 'It puts all files back to where they were before the merge. So do not be afraid to try, ask somebody, and try again.'), {}),
    T(B('ما الأداة التي تشغّل الفحوص على الملفات التي على المنصة **فقط**؟', 'Which tool runs the checks **only** on the files that are staged?'), ['lint-staged', 'lint staged'], B('بهذا يبقى الـhook ثانيتين ولو كان في المشروع ألف ملف، فلا يتعلم أحد أن يتخطاه.', 'So the hook stays at two seconds even in a project with a thousand files, and nobody learns to skip it.'), {}),
    T(B('بعد rebase رُفض `git push`. ما الخيار الذي يستبدل فرعك، ويتوقف إن أضاف أحد إليه شيئاً لم تره؟', 'After a rebase `git push` was refused. Which option replaces your branch, and stops if somebody has added something to it that you have not seen?'), ['--force-with-lease', 'git push --force-with-lease'], B('أما --force وحدها فتمحو ما أضافه زميلك دون أن تقول لك.', 'The plain --force wipes out what a colleague has added, and does not tell you.'), {}),
    O(B('رتّب حياة تغيير واحد من أوله إلى آخره.', 'Put the life of one change in order, from beginning to end.'), [
      B('‏`git switch -c fix/discount`', '`git switch -c fix/discount`'),
      B('صور صغيرة، و`npm run check` ينجح', 'Small commits, and `npm run check` passes'),
      B('‏`git push -u origin fix/discount`', '`git push -u origin fix/discount`'),
      B('افتح طلب دمج بالعناوين الخمسة', 'Open a pull request with the five headings'),
      B('أجب عن المراجعة وعدّل الكود', 'Answer the review, and change the code'),
      B('ادمج، ثم احذف الفرع', 'Merge, and then delete the branch')
    ], B('لا يصل شيء إلى main إلا بعد فحص وعينين أخريين. والفرع المحذوف لا يضيع منه شيء، فصورته في main.', 'Nothing reaches main without a check and another pair of eyes. And nothing is lost with a deleted branch, as its commit is on main.'))
  ]
};
