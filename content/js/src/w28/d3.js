// JavaScript week 28, day 3 — Git: the memory of the project: what a commit is, one commit for one subject, messages that answer "why", undoing without fear, what never goes in.
// Checked 2027-01-02: every command was run with Git 2.56 in practice repositories, and the answers are its own (the long ones shortened); the second example is a script that makes such a repository and runs it all again.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ذاكرة المشروع', 'The memory of the project'),
  goal: B('تحفظ عملك في Git صوراً صغيرة لكل منها موضوع، وتسأل التاريخ من غيّر هذا ولماذا، وتتراجع دون أن تضيّع شيئاً، ولا يدخل سر أبداً.',
        'You keep your work in Git as small commits with one subject each, ask the history who changed something and why, undo without losing anything, and never let a secret in.'),
  learn: [
    L(B('صورة للمشروع كله، ومعها سبب', 'A picture of the whole project, with a reason'),
      B('على جهاز سامي: ‏`price.js`، و`price-new.js`، و`price-new-FINAL.js`، و`price-FINAL-2.js`. أيها في المتجر الآن؟ لا أحد يعرف.\n\n**‏Git** يحفظ هذا بدل أسماء الملفات. كل **commit** صورة للمشروع كله في لحظة، ومعها: من، ومتى، و**لماذا**، وأي صورة كانت قبلها. فتصير عندك سلسلة تستطيع أن تمشي فيها إلى الوراء.\n\nالشيء الذي يربك الجميع أول مرة: ملفك يمر بـ**ثلاثة أماكن**.\n\n| المكان | ما فيه | الأمر الذي ينقل إليه |\n|---|---|---|\n| **المجلد** | ما تراه وتكتبه الآن | المحرر |\n| **منصة التجهيز** (staging area) | ما سيدخل الصورة القادمة | `git add` |\n| **التاريخ** | الصور المحفوظة | `git commit` |\n\nلماذا المنصة؟ لأنك غيّرت خمسة ملفات، واثنان منها فقط لموضوع واحد. فتختار ما يدخل الصورة.\n\n**ستة أوامر لليوم كله:**\n\n- ‏`git init` مرة واحدة في أول المشروع.\n- ‏`git status` اسأله دائماً: ماذا تغيّر، وما الذي على المنصة؟ وهو يقترح عليك الأمر التالي.\n- ‏`git diff` ما غيّرته ولم تضعه على المنصة. و`git diff --staged` ما سيدخل الصورة.\n- ‏`git add price.js` إلى المنصة.\n- ‏`git commit -m "…"` خذ الصورة.\n- ‏`git log --oneline` السلسلة، الأحدث أولاً.\n\n**متى تأخذ صورة؟** كلما نجح `npm run check` وانتهى شيء له اسم. عشر صور صغيرة في اليوم أفضل من واحدة كبيرة مساء الخميس.',
        'On Sami\'s computer there are `price.js`, `price-new.js`, `price-new-FINAL.js` and `price-FINAL-2.js`. Which of them is in the shop now? Nobody knows.\n\n**Git** keeps this, in place of names of files. Each **commit** is a picture of the whole project at one moment, together with: who, when, **why**, and which picture came before it. So you have a chain that you can walk back along.\n\nWhat confuses everybody the first time: your file passes through **three places**.\n\n| The place | What is in it | What takes it there |\n|---|---|---|\n| **The folder** | what you see and write now | the editor |\n| **The staging area** | what goes into the next picture | `git add` |\n| **The history** | the pictures that are kept | `git commit` |\n\nWhy the staging area? Because you changed five files, and only two of them belong to one subject. So you choose what goes into the picture.\n\n**Six commands for the whole day:**\n\n- `git init` once, at the beginning of the project.\n- `git status`: ask it all the time. What has changed, and what is staged? It also suggests the next command.\n- `git diff`: what you changed and have not staged. And `git diff --staged`: what will be in the picture.\n- `git add price.js`: to the staging area.\n- `git commit -m "…"`: take the picture.\n- `git log --oneline`: the chain, with the newest first.\n\n**When do you take a picture?** Whenever `npm run check` passes and something with a name is finished. Ten small pictures a day are better than one large one on Thursday evening.'),
      `> git init -b main
Initialized empty Git repository in C:/shop/.git/

> git status --short                       ?? : Git sees it, and does not keep it yet
?? price.js

> git add price.js
> git status --short                       A  : it will be in the next picture
A  price.js

> git commit -m "feat: add the tax rate"
[main (root-commit) fe5bffa] feat: add the tax rate
 1 file changed, 1 insertion(+)

  … now you change the line in the editor …

> git diff
-export const TAX = 15;
+export const TAX = 15; // percent

> git commit -am "docs: say that the tax is a percentage"        -a : add what Git knows already
> git log --oneline
7ec9b3c docs: say that the tax is a percentage
fe5bffa feat: add the tax rate`,
      B('حُذف مجلد المشروع بالخطأ مساء الأربعاء. آخر نسخة كانت مرفقاً في بريد من شهر، وضاع بعده كل شيء.', 'One Wednesday evening the folder of the project was deleted by mistake. The last copy was an attachment in a mail a month old, and everything after it was gone.'), { show: 1, lang: 'text' }),
    L(B('صورة واحدة لموضوع واحد', 'One picture for one subject'),
      B('جرّبنا هذا، وفاجأنا نحن أيضاً. عدّلنا تعليقاً في `price.js`، ولاحظنا في الطريق أن `.env` غير محمي، فأضفنا `.gitignore`. ثم حفظنا الاثنين معاً: «وصف الضريبة».\n\nبعد يوم قال أحدهم: التعليق خاطئ، تراجع عنه. والأمر لذلك هو `git revert`: يأخذ صورة **جديدة** تعكس صورة قديمة.\n\nفعكسها **كلها**. واختفى `.gitignore` معها، وعاد `.env` بأسراره إلى القائمة:\n\n```text\n> git status --short\n?? .env\n```\n\nينتظر أول `git add .` يكتبه أي شخص مستعجل. شغّل المثال على جهازك، فهو يعيد القصة في مجلد مؤقت.\n\n**القاعدة: كل commit له موضوع واحد، وتستطيع أن تتراجع عنه وحده.** واختبارها سهل: إن احتجت إلى «و» في العنوان، فهما اثنان.\n\n- ‏`git add price.js` ثم commit، ثم `git add .gitignore` ثم commit.\n- وإن كان التغييران في **ملف واحد**؟ ‏`git add -p` يسألك عن كل قطعة: تدخل أم لا؟\n\n**وثلاثة مواضيع لا تختلط أبداً:** تغيير السلوك، وإعادة الترتيب دون تغيير السلوك، والتنسيق. من يقرأ الثلاثة معاً لا يرى الأول.',
        'We tried this, and it surprised us too. We changed a comment in `price.js`, noticed on the way that `.env` was not protected, and added a `.gitignore`. Then we saved both together: “describe the tax”.\n\nA day later somebody said: the comment is wrong, take it back. The command for that is `git revert`: it takes a **new** picture that turns an old one around.\n\nIt turned around **all** of it. The `.gitignore` went with it, and `.env`, with its secrets, was back on the list:\n\n```text\n> git status --short\n?? .env\n```\n\nIt waits for the first `git add .` of anybody in a hurry. Run the example on your computer: it repeats the story in a temporary folder.\n\n**The rule: every commit has one subject, and you can take it back on its own.** The test is easy: if you need an “and” in the title, there are two of them.\n\n- `git add price.js` and a commit, then `git add .gitignore` and a commit.\n- And if both changes are in **one file**? `git add -p` asks you about each piece: does it go in or not?\n\n**And three subjects that never mix:** changing what the program does, putting things in better order without changing what it does, and formatting. Whoever reads all three at once does not see the first.'),
      `import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const folder = mkdtempSync(join(tmpdir(), "git-story-"));
const git = (...args) => execFileSync("git", args, { cwd: folder, encoding: "utf8", stdio: "pipe" }).trimEnd();
const write = (name, text) => writeFileSync(join(folder, name), text);

git("init", "-b", "main");
git("config", "user.name", "Sara");
git("config", "user.email", "sara@example.com");
write("price.js", "export const TAX = 15;\\n");
git("add", "."); git("commit", "-m", "feat: add the tax rate");

write(".env", "PAY_KEY=not-a-real-one\\n");
write("price.js", "export const TAX = 15; // percent\\n");
write(".gitignore", ".env\\n");
git("add", "."); git("commit", "-m", "docs: describe the tax");            // two subjects in one picture
console.log("before:", git("status", "--short") || "(nothing to report)");

git("revert", "--no-edit", "HEAD");
console.log("after: ", git("status", "--short"));                           // ?? .env
console.log(git("log", "--format=%s"));
rmSync(folder, { recursive: true, force: true });`,
      B('تراجع عمر عن «تحسينات متنوعة» لأنها كسرت الدفع. عاد الدفع، وعاد معه خطأ الضريبة الذي أُصلح في الصورة نفسها.', 'Omar took back “various improvements”, as it had broken the payment. The payment came back, and so did the mistake in the tax that had been repaired in the same picture.'), { node: 1 }),
    L(B('رسالة تجيب عن «لماذا؟»', 'A message that answers “why?”'),
      B('بعد سنة ترى `bags >= 12` في الكود، وكان الاتفاق 10. **من غيّره، ولماذا؟** اسأل التاريخ:\n\n```text\ngit log --oneline -S "bags >= 12"      أي صورة أدخلت هذا النص أو أخرجته\ngit blame price.js                     لكل سطر: آخر صورة غيّرته، ومن\ngit show 7ec9b3c                       الصورة كاملة، مع رسالتها\n```\n\nفإن كانت الرسالة «تحديث»، عرفت من ومتى، ولم تعرف الشيء الوحيد الذي سألت عنه.\n\n**رسالة جيدة:**\n\n```text\nfix: count the discount from 12 bags\n\nThe supplier changed the box from 10 bags to 12 on 1 January.\nHuda agreed on 3 January. Old orders keep their price.\n```\n\n- **العنوان**: ماذا يتغير، في سطر لا يزيد على نحو 70 حرفاً.\n- سطر فارغ.\n- **لماذا**، وما الذي لا يراه من يقرأ الكود. أما **ماذا** تغيّر في الأسطر فـGit يعرفه.\n\nوالكلمة في أول العنوان اتفاق منتشر اسمه **Conventional Commits**:\n\n| الكلمة | المعنى |\n|---|---|\n| `feat` | شيء جديد لمن يستعمل البرنامج |\n| `fix` | إصلاح خطأ يراه من يستعمله |\n| `refactor` | ترتيب، والسلوك كما هو |\n| `docs` و`test` و`chore` | شرح، واختبارات، وما حول المشروع |\n\nو`feat!` بعلامة تعجب: **من يستعملنا عليه أن يغيّر شيئاً**. ولأن الشكل ثابت يستطيع برنامج أن يقرأه: شغّل المثال، فيكتب ملاحظات الإصدار وحده.',
        'A year later you see `bags >= 12` in the code, and the agreement was 10. **Who changed it, and why?** Ask the history:\n\n```text\ngit log --oneline -S "bags >= 12"      which picture brought this text in, or took it out\ngit blame price.js                     for each line: the last picture that changed it, and who\ngit show 7ec9b3c                       the whole picture, with its message\n```\n\nIf the message says “update”, you have learned who and when, and not the one thing that you asked about.\n\n**A good message:**\n\n```text\nfix: count the discount from 12 bags\n\nThe supplier changed the box from 10 bags to 12 on 1 January.\nHuda agreed on 3 January. Old orders keep their price.\n```\n\n- **The title**: what changes, on one line of no more than about 70 characters.\n- An empty line.\n- **Why**, and whatever a reader of the code cannot see. **What** changed in the lines, Git knows by itself.\n\nThe word at the beginning of the title is a widespread agreement called **Conventional Commits**:\n\n| The word | Its meaning |\n|---|---|\n| `feat` | something new for those who use the program |\n| `fix` | the repair of a mistake that they can see |\n| `refactor` | better order, with the same behaviour |\n| `docs`, `test` and `chore` | explanations, tests, and what surrounds the project |\n\nAnd `feat!`, with an exclamation mark: **those who use us have to change something**. As the shape is fixed, a program can read it: run the example, and it writes the release notes by itself.'),
      `const messages = [                                     // from: git log --format=%s v1.3.0..HEAD
  "feat: pick the day of the pickup",
  "fix: count the discount from 12 bags",
  "chore: update eslint",
  "fix: keep the cart when the page is closed",
  "feat!: amounts are in halalas, and not in riyals",
  "refactor: one function for all receipts",
  "various improvements",
];

const headings = { "!": "Take care, this changes how you use it", feat: "New", fix: "Repaired" };
const notes = { "!": [], feat: [], fix: [] };
for (const message of messages) {
  const [, type, mark, text] = /^([a-z]+)(!?): (.+)$/.exec(message) ?? [];
  if (!type) console.log("cannot read:", message);
  else notes[mark || type]?.push(text);                // chore and refactor are not for the customer
}
for (const [key, title] of Object.entries(headings)) {
  console.log(\`\\n\${title}\`);
  for (const text of notes[key]) console.log(\`- \${text}\`);
}`,
      B('في مشروع 300 رسالة، منها 180 نصها «fix». حين ظهر الخطأ احتاجوا يومين ليجدوا أي «fix» أدخله.', 'A project had 300 messages, and 180 of them said “fix”. When the trouble came, it took two days to find which “fix” had brought it in.'), { run: 'js' }),
    L(B('تراجع دون خوف', 'Undoing without fear'),
      B('نصف الخوف من Git خوف من الضياع. فاحفظ جملة واحدة: **ما دخل في commit يكاد لا يضيع، وما لم يدخل لا يعرفه Git.**\n\n| ماذا حدث | الأمر | هل يضيع شيء؟ |\n|---|---|---|\n| أفسدت ملفاً ولم تحفظه | `git restore price.js` | **نعم**: تعديلاتك منذ آخر صورة |\n| وضعت ملفاً على المنصة خطأ | `git restore --staged price.js` | لا |\n| الرسالة الأخيرة خاطئة، ولم ترسلها بعد | `git commit --amend -m "…"` | لا |\n| صورة قديمة خاطئة، وهي عند غيرك | `git revert 7ec9b3c` | لا: صورة جديدة تعكسها |\n| تحتاج إلى مجلد نظيف دقيقة واحدة | `git stash -u` ثم `git stash pop` | لا |\n| «اختفت» صورة | `git reflog` | غالباً تجدها |\n\n**الفرق المهم: هل رآها أحد غيرك؟**\n\n- لم تخرج من جهازك: غيّرها كما تريد بـ`--amend`.\n- أرسلتها: لا تغيّر التاريخ، بل **أضف** إليه بـ`revert`. فزميلك بنى عليها، ومن يغيّر ما تحته يترك له عقدة.\n\n**وشبكة الأمان الأخيرة** ‏`git reflog`: يتذكر أين كنت، حتى بعد أن تحذف. جربنا: حذفنا صورة بـ`git reset --hard HEAD~1`، فاختفى الملف. ثم سألنا reflog وعدنا إليها، فعاد الملف. وهو على جهازك وحدك، وينسى الصور المرمية بعد نحو شهر.\n\n**وأمران يحتاجان إلى نفس عميق:** ‏`git reset --hard` و`git restore .` يمحوان ما لم يُحفظ، دون سؤال ودون سلة محذوفات. اكتب `git status` قبلهما دائماً.',
        'Half of the fear of Git is the fear of losing things. So remember one sentence: **what went into a commit is hardly ever lost, and what did not, Git does not know.**\n\n| What happened | The command | Is anything lost? |\n|---|---|---|\n| You spoiled a file and have not committed it | `git restore price.js` | **Yes**: your changes since the last picture |\n| You staged a file by mistake | `git restore --staged price.js` | No |\n| The last message is wrong, and you have not sent it yet | `git commit --amend -m "…"` | No |\n| An old picture is wrong, and others have it | `git revert 7ec9b3c` | No: a new picture turns it around |\n| You need a clean folder for a minute | `git stash -u`, then `git stash pop` | No |\n| A picture has “disappeared” | `git reflog` | You will probably find it |\n\n**The difference that matters: has anybody else seen it?**\n\n- It has not left your computer: change it as you like, with `--amend`.\n- You have sent it: do not change the history, **add** to it, with `revert`. A colleague has built on it, and whoever changes what lies underneath leaves them with a knot.\n\n**And the last safety net** is `git reflog`: it remembers where you were, even after you delete. We tried: we threw a picture away with `git reset --hard HEAD~1`, and the file was gone. Then we asked the reflog and went back, and the file was there. It lives on your computer alone, and forgets pictures that were thrown away after about a month.\n\n**And two commands that need a deep breath:** `git reset --hard` and `git restore .` wipe out what was not committed, without a question and without a bin. Always type `git status` before them.'),
      `> git log --oneline
ffffb77 feat: gift boxes
c27519e fix: count the discount from 12 bags

> git reset --hard HEAD~1                    the picture "gift boxes" is gone, and its file with it
HEAD is now at c27519e fix: count the discount from 12 bags

> git reflog                                 where have I been?
c27519e HEAD@{0}: reset: moving to HEAD~1
ffffb77 HEAD@{1}: commit: feat: gift boxes

> git reset --hard ffffb77                   and back again
HEAD is now at ffffb77 feat: gift boxes

And for what others have already, never reset, always:
> git revert ffffb77
[main 64d7616] Revert "feat: gift boxes"`,
      B('كتب سامي `git restore .` ليتخلص من سطر واحد. وضاع معه عمل الصباح كله، لأنه لم يأخذ صورة واحدة منذ الثامنة.', 'Sami typed `git restore .` to get rid of a single line. The work of the whole morning went with it, as there had not been one commit since eight o\'clock.'), { show: 1, lang: 'text' }),
    L(B('ما لا يدخل أبداً', 'What never goes in'),
      B('ملف `.gitignore` قائمة بما لا يراه Git. واكتبه **قبل أول صورة**:\n\n```text\nnode_modules/        يعود بأمر npm ci\ndist/                تكتبه الأدوات\ncoverage/\n.env                 الأسرار\n*.log\n```\n\nوبجانب `.env` ضع `.env.example` **داخل** Git: الأسماء كلها دون القيم، ليعرف الجديد ماذا يملأ.\n\n**سؤال مهم: دخل `.env` في صورة أمس. حذفناه اليوم وأضفناه إلى `.gitignore`. هل انتهى الأمر؟** جربنا:\n\n```text\n> git rm --cached .env                  أخرجه من Git وأبقِه على القرص\n> git commit -m "chore: stop tracking .env"\n> git show HEAD~1:.env\nPAY_KEY=not-a-real-one\n```\n\n**ما زال هناك.** هذا عمل Git بالضبط: لا ينسى. وكل من أخذ نسخة من المشروع عنده المفتاح، وبرامج تبحث عن مفاتيح في المشاريع العامة طوال الوقت.\n\n**فالترتيب عند التسرب:**\n\n1. **غيّر المفتاح** عند الخدمة، الآن، واقتل القديم. هذا وحده يحل المشكلة.\n2. انظر في سجل الخدمة: هل استعمله أحد؟\n3. أخرجه من Git كما فوق.\n4. وتنظيف التاريخ يأتي أخيراً، إن احتجت إليه. ولا يغني عن الخطوة الأولى.\n\n**والعادة التي تمنع كل هذا:** ‏`git diff --staged` قبل كل commit. دقيقة تقرأ فيها ما سيبقى إلى الأبد. وغداً نجعل برنامجاً يقرؤه معك.',
        'The file `.gitignore` is a list of what Git does not see. Write it **before the first picture**:\n\n```text\nnode_modules/        comes back with npm ci\ndist/                written by tools\ncoverage/\n.env                 the secrets\n*.log\n```\n\nAnd next to `.env` put a `.env.example` **into** Git: all of the names without the values, so that a newcomer knows what to fill in.\n\n**An important question: yesterday `.env` went into a picture. Today we took it out, and added it to `.gitignore`. Is that the end of it?** We tried:\n\n```text\n> git rm --cached .env                  out of Git, and it stays on the disk\n> git commit -m "chore: stop tracking .env"\n> git show HEAD~1:.env\nPAY_KEY=not-a-real-one\n```\n\n**It is still there.** That is exactly the work of Git: it does not forget. Everybody who took a copy of the project has the key, and there are programs that look for keys in public projects all the time.\n\n**So this is the order when something leaks:**\n\n1. **Change the key** at the service, now, and kill the old one. This alone solves the problem.\n2. Look into the log of the service: has anybody used it?\n3. Take it out of Git, as above.\n4. Cleaning the history comes last, if you need it at all. It does not replace the first step.\n\n**And the habit that prevents all of this:** `git diff --staged` before every commit. One minute to read what will stay for ever. Tomorrow we make a program read it with you.'),
      `const ignored = [".env", "node_modules/", "dist/", "*.log"];

function isIgnored(path) {                                     // a small part of what Git does
  return ignored.some((rule) => {
    if (rule.endsWith("/")) return path.split("/").slice(0, -1).includes(rule.slice(0, -1));
    const name = path.split("/").at(-1);
    return rule.startsWith("*") ? name.endsWith(rule.slice(1)) : name === rule;
  });
}

for (const path of [".env", "server/.env", ".env.local", ".env.example", "node_modules/zod/index.js", "src/price.js", "logs/may.log"]) {
  console.log(isIgnored(path) ? "ignored " : "GOES IN ", path);
}`,
      B('حُذف مفتاح الدفع من الكود وقيل «أصلحناه»، ولم يغيّره أحد. بعد أسبوعين وصلت فاتورة بـ14,000 ريال.', 'The payment key was deleted from the code, everybody said “repaired”, and nobody changed the key itself. Two weeks later there was a bill for 14,000 riyals.'), { run: 'js' })
  ],
  practice: [
    P('على جهازك: مجلد جديد، ثم `git init -b main`. اكتب `price.js` وخذ صورته، ثم غيّر سطراً. شغّل `git status` بعد كل أمر.', 'On your computer: a new folder, then `git init -b main`. Write `price.js` and commit it, then change a line. Run `git status` after every command.', 'يمر الملف بـUntracked، ثم Changes to be committed، ثم modified.', 'The file goes through Untracked, then Changes to be committed, then modified.'),
    P('شغّل المثال الثاني بـ`node story.mjs`. ثم اجعل الصورة الثانية صورتين، وتراجع عن صورة التعليق وحدها.', 'Run the second example with `node story.mjs`. Then turn the second picture into two, and revert only the one with the comment.', '‏after: لا يظهر فيه ‎.env‎: بقي ‎.gitignore‎ في مكانه.', 'The line after: no longer shows .env, as the .gitignore has stayed where it is.'),
    P('في المثال الثالث أصلح الرسالة التي لا تُقرأ، حتى تظهر في «Repaired».', 'In the third example repair the message that cannot be read, so that it appears under “Repaired”.', 'لا يبقى سطر cannot read، وتحت Repaired ثلاثة أسطر.', 'No line says cannot read, and there are three lines under Repaired.'),
    P('خذ صورة، ثم احذفها بـ`git reset --hard HEAD~1`. تأكد أن الملف اختفى، ثم أعدها بـ`git reflog`.', 'Commit something, and throw it away with `git reset --hard HEAD~1`. See that the file is gone, and then bring it back with the help of `git reflog`.', 'الرقم القصير أمام commit في reflog يعيد الملف كما كان.', 'The short number in front of commit in the reflog brings the file back as it was.'),
    P('في مجلد التجربة فقط، ضع `.env` في صورة عن قصد بقيمة وهمية. ثم أخرجه كما في الدرس، وابحث عنه: ‏`git log -p -S "PAY_KEY"`.', 'In the practice folder only, commit a `.env` on purpose, with an invented value. Then take it out as in the lesson, and look for it: `git log -p -S "PAY_KEY"`.', 'يظهر مرتين: حين دخل وحين خرج، والقيمة مكتوبة أمامك.', 'It shows up twice: when it came in and when it went out, with the value written in front of you.'),
    P('شغّل المثال الأخير. السطر ‎`.env.local`‎ يدخل! أضف قاعدة تمنع كل ما يبدأ بـ`.env` إلا `.env.example`. وفي Git الحقيقي اكتب السطرين: ‎`.env*`‎ ثم ‎`!.env.example`‎.', 'Run the last example. The line `.env.local` goes in! Add a rule that stops everything beginning with `.env` except `.env.example`. In the real Git write the two lines: `.env*` and then `!.env.example`.', '‏ignored أمام ‎.env.local‎، وGOES IN أمام ‎.env.example‎. واسأل Git: ‏git check-ignore -v .env.local', 'ignored in front of .env.local, and GOES IN in front of .env.example. And ask Git: git check-ignore -v .env.local')
  ],
  drills: [
    D(B('اقرأ رسالة commit. ‏`read(message)` تعيد `{ type, scope, breaking, text }`، أو `null` إن لم يكن العنوان بالشكل المتفق عليه. الأنواع المسموحة: ‏feat وfix وrefactor وdocs وtest وchore. و`scope` اختياري: ‏`fix(cart): …`، وإلا فـ`null`. والتغيير الكاسر: ‏`!` قبل النقطتين، أو سطر في النص يبدأ بـ`BREAKING CHANGE: `.', 'Read a commit message. `read(message)` returns `{ type, scope, breaking, text }`, or `null` if the title is not in the agreed shape. The types allowed are feat, fix, refactor, docs, test and chore. The `scope` is optional: `fix(cart): …`, and `null` otherwise. A breaking change has a `!` before the colon, or a line in the body that begins with `BREAKING CHANGE: `.'),
      `function read(message) {
  const [type, text] = message.split(": ");
  return { type, scope: null, breaking: false, text };
}`,
      { test: `expect(read("feat: gift boxes"), { type: "feat", scope: null, breaking: false, text: "gift boxes" }, "the plain one");
expect(read("fix(cart): keep it: it is not ours"), { type: "fix", scope: "cart", breaking: false, text: "keep it: it is not ours" }, "with a scope, and a second colon");
expect(read("feat(api)!: halalas"), { type: "feat", scope: "api", breaking: true, text: "halalas" }, "with a mark");
expect(read("refactor: one receipt\\n\\nIt was two.\\nBREAKING CHANGE: receipt() takes an object"), { type: "refactor", scope: null, breaking: true, text: "one receipt" }, "told in the body");
expect(read("fix: say no more\\n\\nNot a BREAKING CHANGE: at all"), { type: "fix", scope: null, breaking: false, text: "say no more" }, "only at the beginning of a line");
expect(read("update"), null, "no shape");
expect(read("fixed: the tax"), null, "a type that we do not know");
expect(read("fix:the tax"), null, "a space belongs after the colon");` },
      [B('اقسم أولاً: ‏`const [title] = message.split("\\n")`.', 'Split first: `const [title] = message.split("\\n")`.'), B('‏`/^(feat|fix|…)(?:\\(([\\w-]+)\\))?(!?): (.+)$/` فيها أربع مجموعات.', '`/^(feat|fix|…)(?:\\(([\\w-]+)\\))?(!?): (.+)$/` has four groups.'), B('الراية `m` تجعل `^` أول كل سطر: ‏`/^BREAKING CHANGE: /m`.', 'The flag `m` makes `^` the beginning of every line: `/^BREAKING CHANGE: /m`.')],
      `function read(message) {
  const [title] = message.split("\\n");
  const found = /^(feat|fix|refactor|docs|test|chore)(?:\\(([\\w-]+)\\))?(!?): (.+)$/.exec(title);
  if (!found) return null;
  const [, type, scope = null, mark, text] = found;
  return { type, scope, breaking: mark === "!" || /^BREAKING CHANGE: /m.test(message), text };
}`),
    D(B('أي رقم للإصدار القادم؟ ‏`next(version, messages)`: تغيير كاسر يرفع الأول ويصفّر ما بعده، و`feat` ترفع الأوسط وتصفّر الأخير، و`fix` ترفع الأخير. ويغلب الأكبر مهما كان الترتيب. وإن لم يكن هناك ما يراه المستعمل، فالرقم كما هو.', 'Which number does the next release get? `next(version, messages)`: a breaking change raises the first number and sets the others to zero, a `feat` raises the middle one and sets the last to zero, and a `fix` raises the last. The greatest wins, whatever the order. If there is nothing that a user would see, the number stays.'),
      `function next(version, messages) {
  const [major, minor, patch] = version.split(".");
  return \`\${major}.\${minor}.\${patch + 1}\`;
}`,
      { test: `expect(next("1.3.4", ["fix: tax"]), "1.3.5", "a repair");
expect(next("1.3.9", ["fix: tax", "fix: date"]), "1.3.10", "numbers, and not texts");
expect(next("1.3.4", ["fix: tax", "feat: gift boxes", "fix: date"]), "1.4.0", "something new");
expect(next("1.3.4", ["feat(api)!: halalas", "fix: tax", "feat: gift boxes"]), "2.0.0", "a breaking change wins, wherever it stands");
expect(next("1.3.4", ["chore: update eslint", "docs: how to run it"]), "1.3.4", "nothing for the user");
expect(next("1.3.4", ["refactor!: one receipt"]), "2.0.0", "the mark counts with every type");
expect(next("1.3.4", ["feature: x", "update"]), "1.3.4", "not in the agreed shape");` },
      [B('حوّل الأجزاء إلى أرقام: ‏`.split(".").map(Number)`.', 'Turn the parts into numbers: `.split(".").map(Number)`.'), B('اسأل القائمة كلها ثلاث مرات، بـ`some`، من الأكبر إلى الأصغر.', 'Ask the whole list three times, with `some`, from the greatest to the smallest.'), B('‏`/^\\w+(\\([\\w-]+\\))?!: /` تمسك العلامة مع أي نوع.', '`/^\\w+(\\([\\w-]+\\))?!: /` catches the mark with any type.')],
      `function next(version, messages) {
  const [major, minor, patch] = version.split(".").map(Number);
  const any = (shape) => messages.some((message) => shape.test(message));
  if (any(/^\\w+(\\([\\w-]+\\))?!: /)) return \`\${major + 1}.0.0\`;
  if (any(/^feat(\\([\\w-]+\\))?: /)) return \`\${major}.\${minor + 1}.0\`;
  if (any(/^fix(\\([\\w-]+\\))?: /)) return \`\${major}.\${minor}.\${patch + 1}\`;
  return version;
}`),
    D(B('في `git status --short` لكل سطر **حرفان** ثم مسافة ثم الاسم: الأول عن المنصة، والثاني عن المجلد. ‏`M ` على المنصة، و` M` تغيّر ولم يُضف، و`MM` الاثنان معاً، و`??` لا يعرفه Git. اكتب `places(text)` تعيد `{ staged, changed, unknown }`، في كل منها الأسماء بترتيبها.', 'In `git status --short` each line has **two letters**, then a space and the name: the first is about the staging area, and the second about the folder. `M ` is staged, ` M` is changed and not added, `MM` is both, and `??` is unknown to Git. Write `places(text)`, which returns `{ staged, changed, unknown }`, each with the names in their order.'),
      `function places(text) {
  const staged = [], changed = [], unknown = [];
  for (const line of text.trim().split("\\n")) {
    const [letters, name] = line.trim().split(" ");
    if (letters === "M") staged.push(name);
  }
  return { staged, changed, unknown };
}`,
      { test: `expect(places("M  price.js\\n M cart.js\\nMM total.js\\nA  gift.js\\n?? .env\\n D old.js\\n"),
  { staged: ["price.js", "total.js", "gift.js"], changed: ["cart.js", "total.js", "old.js"], unknown: [".env"] }, "all of the places");
expect(places(" M first.js\\n"), { staged: [], changed: ["first.js"], unknown: [] }, "the space at the beginning means something");
expect(places(""), { staged: [], changed: [], unknown: [] }, "a clean folder");
expect(places("?? my notes.txt\\n"), { staged: [], changed: [], unknown: ["my notes.txt"] }, "a name with a space");` },
      [B('لا تستعمل `trim()` على السطر: المسافة الأولى جزء من المعنى.', 'Do not use `trim()` on a line: the space at its beginning is part of the meaning.'), B('‏`line[0]` و`line[1]` الحرفان، و`line.slice(3)` الاسم كله.', '`line[0]` and `line[1]` are the two letters, and `line.slice(3)` is the whole name.'), B('ابدأ بـ`??`، ثم اسأل عن كل حرف وحده: هل هو غير المسافة؟', 'Begin with `??`, and then ask about each letter on its own: is it something else than a space?')],
      `function places(text) {
  const staged = [], changed = [], unknown = [];
  for (const line of text.split("\\n").filter(Boolean)) {
    const name = line.slice(3);
    if (line.startsWith("??")) { unknown.push(name); continue; }
    if (line[0] !== " ") staged.push(name);
    if (line[1] !== " ") changed.push(name);
  }
  return { staged, changed, unknown };
}`),
    D(B('غداً سيقرأ برنامج كل تغيير قبل أن يُحفظ. اكتب قلبه: ‏`leaks(diff)` تعيد `[{ file, line }]` لكل سطر **مضاف** فيه سر. السر: اسم ينتهي بـ`KEY` أو `TOKEN` أو `PASSWORD`، ثم `=` أو `:`، ثم قيمة من 8 أحرف على الأقل بين علامتي تنصيص أو دونهما. رقم السطر في الملف **الجديد**: يبدأ العد من الرقم بعد `+` في سطر `@@`، والأسطر المحذوفة لا تُعد.', 'Tomorrow a program will read every change before it is saved. Write its heart: `leaks(diff)` returns `[{ file, line }]` for every line that was **added** and holds a secret. A secret is a name that ends with `KEY`, `TOKEN` or `PASSWORD`, then `=` or `:`, then a value of at least 8 characters, with quotes or without. The line number is the one in the **new** file: counting starts at the number after the `+` in the `@@` line, and deleted lines do not count.'),
      `function leaks(diff) {
  return diff.split("\\n").filter((line) => line.includes("KEY"));
}`,
      { test: `const diff = \`diff --git a/pay.js b/pay.js
index 5ae0f0b..f39983c 100644
--- a/pay.js
+++ b/pay.js
@@ -3,4 +3,5 @@ import { send } from "./send.js";
 const url = "https://pay.example/v1";
-const PAY_KEY = "old-and-gone-123";
+const timeout = 5000;
+const PAY_KEY = "abcd1234efgh";
 export const pay = (amount) => send(url, amount);
@@ -40,2 +41,3 @@ function log() {
 }
+const config = { API_TOKEN: 'zzzzyyyyxxxx' };
 
diff --git a/.env b/.env
--- /dev/null
+++ b/.env
@@ -0,0 +1,2 @@
+NAME=shop
+DB_PASSWORD=hunter2hunter2
\`;
expect(leaks(diff), [{ file: "pay.js", line: 5 }, { file: "pay.js", line: 42 }, { file: ".env", line: 2 }], "only what was added, with its place");
expect(leaks("+++ b/a.js\\n@@ -1 +1,2 @@\\n const a = 1;\\n+const KEY = process.env.PAY_KEY;"), [], "reading it from the environment is right");
expect(leaks("+++ b/a.js\\n@@ -0,0 +1 @@\\n+PAY_KEY="), [], "a name without a value, as in .env.example");
expect(leaks(""), [], "nothing has changed");` },
      [B('مرّ على الأسطر واحفظ شيئين: الملف الحالي، ورقم السطر القادم.', 'Walk along the lines and remember two things: the present file, and the number of the next line.'), B('‏`+++ b/…` يعطي الملف. و`/^@@ .*\\+(\\d+)/` يعطي أول رقم. وكل سطر يبدأ بـ`+` أو بمسافة يزيد العداد.', '`+++ b/…` gives the file. `/^@@ .*\\+(\\d+)/` gives the first number. Each line that begins with a `+` or a space moves the counter on.'), B('القيمة: ‏`(KEY|TOKEN|PASSWORD)\\s*[=:]\\s*["\']?[\\w-]{8,}`. لكن `process.env.PAY_KEY` ليست سراً: النقطة ليست من الأحرف المسموحة، وكلمة `process` سبعة أحرف فقط.', 'The value: `(KEY|TOKEN|PASSWORD)\\s*[=:]\\s*["\']?[\\w-]{8,}`. But `process.env.PAY_KEY` is no secret: a dot is not among the allowed characters, and `process` has seven of them.')],
      `function leaks(diff) {
  const found = [];
  let file = null, next = 0;
  for (const line of diff.split("\\n")) {
    if (line.startsWith("+++ ")) { file = line.slice(6); continue; }
    if (line.startsWith("--- ")) continue;
    const place = /^@@ .*\\+(\\d+)/.exec(line);
    if (place) { next = Number(place[1]); continue; }
    if (line.startsWith("+") && /(KEY|TOKEN|PASSWORD)\\s*[=:]\\s*["']?[\\w-]{8,}/.test(line)) found.push({ file, line: next });
    if (line.startsWith("+") || line.startsWith(" ")) next++;
  }
  return found;
}`),
    M(B('الصورة الأخيرة عند زملائك، وهي خاطئة. اكتب الأمر الذي يتراجع عنها **بصورة جديدة**، دون أن يمس التاريخ.', 'Your colleagues have the last commit, and it is wrong. Write the command that takes it back with **a new commit**, and leaves the history alone.'), ['git revert HEAD', 'git revert --no-edit HEAD', 'git revert HEAD --no-edit', 'git revert @'],
      [B('ليس reset، فهو يحذف من التاريخ.', 'It is not reset, as that takes things out of the history.'), B('الصورة الأخيرة اسمها HEAD.', 'The last commit is called HEAD.')], `[main 64d7616] Revert "docs: say that the tax is a percentage"
 1 file changed, 1 insertion(+), 1 deletion(-)`)
  ],
  code: [
    C(B('أوامر Git التي تكفيك كل يوم', 'The Git commands that are enough for every day'), `# begin
git init -b main                         a new project
git config user.name "Sara"              who takes the pictures (once; --global for all projects)

# every day
git status                               always the first question
git diff                                 what I changed
git add price.js                         this one goes in        (git add -p: piece by piece)
git diff --staged                        what will stay for ever: read it
git commit -m "fix: count the discount from 12 bags"

# asking the history
git log --oneline -10                    the last ten
git log --oneline -- price.js            only this file
git log --oneline -S "bags >= 12"        who brought this text in
git blame price.js                       who wrote each line last
git show 7ec9b3c                         one picture, whole

# undoing
git restore --staged price.js            off the staging area, the file stays
git restore price.js                     back to the last picture: YOUR CHANGES ARE GONE
git commit --amend -m "..."              a better last message (only before you send it)
git revert 7ec9b3c                       take it back with a new picture (after you have sent it)
git reflog                               where have I been?`, { show: 1, lang: 'text' })
  ],
  words: [
    W('repository', 'مجلد المشروع مع كل تاريخه', 'the folder of a project, together with all of its history', 'git init -b main'),
    W('commit', 'صورة للمشروع كله في لحظة، مع من ومتى ولماذا', 'a picture of the whole project at one moment, with who, when and why', 'git commit -m "fix: count the discount from 12 bags"'),
    W('staging area', 'ما سيدخل الصورة القادمة', 'what goes into the next commit', 'git add price.js'),
    W('Conventional Commits', 'اتفاق على أول العنوان: feat وfix وغيرهما', 'an agreement on the beginning of a title: feat, fix and others', 'feat(cart)!: amounts are in halalas'),
    W('gitignore', 'قائمة بما لا يدخل التاريخ أبداً', 'the list of what never goes into the history', '.env'),
    W('revert', 'صورة جديدة تعكس صورة قديمة، والتاريخ يبقى', 'a new commit that turns an old one around, while the history stays', 'git revert 7ec9b3c')
  ],
  read: [
    R('Pro Git: recording changes', 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository', 'الأماكن الثلاثة بالصور، من الكتاب الرسمي المجاني', 'The three places with pictures, from the official free book'),
    R('Conventional Commits', 'https://www.conventionalcommits.org/en/v1.0.0/', 'الاتفاق كاملاً في صفحة واحدة', 'The whole agreement on a single page')
  ],
  challenge: B('ضع مشروع الأسبوع 27 في Git من الصفر: ‏`.gitignore` أولاً، ثم ست صور على الأقل، لكل واحدة موضوع واحد ورسالة تقول لماذا. ثم اطلب من شخص آخر (أو من نفسك بعد أسبوع) أن يعرف من `git log` وحده ما الذي يفعله المشروع، وأي صورة يتراجع عنها لو فسد الخصم.',
        'Put the project of week 27 into Git from nothing: first the `.gitignore`, then at least six commits, each with one subject and a message that says why. Then ask somebody else (or yourself, a week later) to find out from `git log` alone what the project does, and which commit to take back if the discount breaks.'),
  quiz: [
    Q(B('غيّرت خمسة ملفات، واثنان منها لإصلاح الخصم. ماذا تفعل؟', 'You changed five files, and two of them repair the discount. What do you do?'), [
      B('أضيف الاثنين فقط، ثم أحفظ، ثم الباقي', 'Add only those two and commit, and then the others'),
      B('أحفظ الخمسة معاً وأذكر الكل في الرسالة', 'Commit all five, and mention everything in the message'),
      B('أنتظر حتى تنتهي الخمسة ثم أحفظها معاً', 'Wait until all five are finished, and commit them together'),
      B('أنسخ الاثنين إلى مجلد آخر وأحفظ هناك', 'Copy the two to another folder, and commit there')
    ], B('المنصة موجودة لهذا بالضبط: تختار ما يدخل الصورة. فتستطيع أن تتراجع عن الخصم وحده لو احتجت.', 'This is what the staging area is for: you choose what goes into the picture. Then you can take back the discount alone, if you have to.')),
    Q(B('أي رسالة أنفع بعد سنة؟', 'Which message is the most useful a year later?'), [
      '`fix: count the discount from 12 bags`',
      '`update price.js and some other files`',
      '`fix: change >= 10 to >= 12 on line 4`',
      '`Sunday evening work, almost finished`'
    ], B('تقول ماذا تغيّر لمن يستعمل البرنامج. أما الملف والسطر فيعرفهما Git وحده، ولا يحتاج أحد إلى كتابتهما.', 'It says what has changed for those who use the program. The file and the line Git knows by itself, and nobody has to write them down.')),
    Q(B('دخل مفتاح الدفع في صورة وأُرسلت. ما **أول** شيء تفعله؟', 'The payment key went into a commit, and the commit was sent. What do you do **first**?'), [
      B('أغيّر المفتاح عند شركة الدفع', 'Change the key at the payment company'),
      B('أحذفه من الملف وأحفظ صورة جديدة', 'Delete it from the file, and commit again'),
      B('أضيف الملف إلى `.gitignore` فوراً', 'Add the file to `.gitignore` at once'),
      B('أنظف تاريخ المشروع كله منه', 'Clean it out of the whole history')
    ], B('بقي المفتاح في التاريخ وعند كل من أخذ نسخة. لا ينفع بعد ذلك إلا أن يصير المفتاح نفسه بلا قيمة.', 'The key is still in the history, and with everybody who took a copy. After that, only one thing helps: making the key itself worthless.')),
    Q(B('أيها يمحو عملاً لا يمكن أن يعود؟', 'Which one wipes out work that cannot come back?'), [
      B('‏`git restore price.js` قبل أن تحفظ', '`git restore price.js` before you commit'),
      B('‏`git revert HEAD` بعد أن ترسل', '`git revert HEAD` after you have sent it'),
      B('‏`git restore --staged price.js`', '`git restore --staged price.js`'),
      B('‏`git commit --amend` قبل أن ترسل', '`git commit --amend` before you send it')
    ], B('ما لم يدخل في صورة لا يعرفه Git، فلا يستطيع أن يعيده. ولذلك نأخذ صوراً صغيرة كثيرة خلال اليوم.', 'Git does not know what never went into a commit, so it cannot bring it back. That is why we take many small pictures during the day.')),
    Q(B('صورة قديمة عند زملائك أدخلت خطأ. كيف تتراجع عنها؟', 'An old commit, which your colleagues have, brought a mistake in. How do you take it back?'), [
      B('‏`git revert` برقمها', '`git revert` with its number'),
      B('‏`git reset --hard` إلى ما قبلها', '`git reset --hard` to the one before it'),
      B('‏`git commit --amend` ثم أرسلها', '`git commit --amend`, and send it again'),
      B('أحذف المجلد وآخذ نسخة جديدة', 'Delete the folder, and take a fresh copy')
    ], B('التاريخ الذي رآه غيرك لا يُغيّر، بل يُضاف إليه. والصورة الجديدة تقول أيضاً متى تراجعت، ولماذا.', 'A history that others have seen is not changed, it is added to. The new commit also tells when you took it back, and why.')),
    T(B('ما الأمر الذي يريك ما **سيدخل** الصورة القادمة، سطراً سطراً؟', 'Which command shows you, line by line, what **will go into** the next commit?'), ['git diff --staged', 'git diff --cached'], B('أما ‎git diff‎ وحدها فتُري ما لم تضعه على المنصة بعد. واقرأ هذا قبل كل commit.', 'The plain git diff shows what you have not staged yet. Read this one before every commit.'), {}),
    T(B('النسخة `2.4.7`، والرسائل: ‏`fix: tax` و`feat: gift boxes` و`docs: readme`. ما النسخة القادمة؟', 'The version is `2.4.7`, and the messages are `fix: tax`, `feat: gift boxes` and `docs: readme`. What is the next version?'), ['2.5.0', 'v2.5.0'], B('الجديد feat يرفع الأوسط ويصفّر الأخير. والأكبر يغلب، فلا يهم أن معه إصلاحاً.', 'The feat raises the middle number and sets the last one to zero. The greatest wins, so it does not matter that there is a repair too.'), {}),
    T(B('حذفت صورة بـ`git reset --hard` ثم ندمت. ما الأمر الذي يقول لك أين كنت؟', 'You threw a commit away with `git reset --hard`, and then you were sorry. Which command tells you where you have been?'), ['git reflog', 'git reflog show'], B('يتذكر reflog كل مكان وقف فيه HEAD على جهازك، حتى ما لم يعد في السلسلة.', 'The reflog remembers every place where HEAD has stood on your computer, even those that are no longer in the chain.'), {}),
    O(B('رتّب بداية مشروع جديد مع Git.', 'Put the beginning of a new project with Git in order.'), [
      B('‏`git init -b main`', '`git init -b main`'),
      B('اكتب `.gitignore` وفيه `.env` و`node_modules/`', 'Write a `.gitignore` with `.env` and `node_modules/` in it'),
      B('‏`git add .`', '`git add .`'),
      B('اقرأ `git diff --staged`', 'Read `git diff --staged`'),
      B('‏`git commit -m "chore: start the project"`', '`git commit -m "chore: start the project"`')
    ], B('القائمة قبل أول add، وإلا دخلت آلاف الملفات، وربما السر معها.', 'The list comes before the first add, or thousands of files go in, and maybe the secret with them.'))
  ]
};
