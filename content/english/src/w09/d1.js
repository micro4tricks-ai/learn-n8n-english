const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('Git بالإنجليزية: أوامر ورسائل', 'Git in English: commands and messages'),
  goal: B('تقرأ أوامر Git كأنها جمل، وتفهم رسائله، وتقول لزميلك ماذا فعلت.', 'Read Git commands as sentences, understand its messages, and tell a colleague what you did.'),
  learn: [
    L(B('الأمر جملة', 'A command is a sentence'),
      B('**git** يحفظ تاريخ ملفات المشروع. وكل أمر فيه فعل إنجليزي:\n- `git clone <url>`: **Clone** the repository. خذ نسخة كاملة إلى جهازك\n- `git switch -c new-menu`: **Create** a branch and **switch to** it.\n- `git add menu.js`: **Add** the file to the next commit.\n- `git commit -m "Add a menu"`: **Save** the changes with a message.\n- `git push`: **Push** the commits to the server.\n- `git pull`: **Pull** the latest changes from the server.', '**git** keeps the history of the files in a project. Every command has an English verb:\n- `git clone <url>`: **Clone** the repository. Take a full copy to your computer\n- `git switch -c new-menu`: **Create** a branch and **switch to** it.\n- `git add menu.js`: **Add** the file to the next commit.\n- `git commit -m "Add a menu"`: **Save** the changes with a message.\n- `git push`: **Push** the commits to the server.\n- `git pull`: **Pull** the latest changes from the server.'),
      'I pulled the latest changes, created a branch and pushed two commits.',
      B('ما بعد الشرطة مثل -m و -c يسمى flag أو option: يغيّر طريقة عمل الأمر.', 'The part with a dash, like -m or -c, is called a flag or an option. It changes how the command works.')),
    L(B('الحروف الصغيرة مع Git', 'The small words of Git'),
      B('- push **to**: I pushed my branch **to** GitHub.\n- pull **from**: Pull the changes **from** main.\n- merge … **into**: Merge the branch **into** main.\n- switch **to**: Switch **to** the main branch.\n- **on** a branch: I\'m **on** the new-menu branch.\n- commits **ahead of** / **behind**: Your branch is two commits **behind** main.', '- push **to**: I pushed my branch **to** GitHub.\n- pull **from**: Pull the changes **from** main.\n- merge … **into**: Merge the branch **into** main.\n- switch **to**: Switch **to** the main branch.\n- **on** a branch: I\'m **on** the new-menu branch.\n- commits **ahead of** / **behind**: Your branch is two commits **behind** main.'),
      "I'm on the fix-login branch. It's three commits ahead of main.",
      B('نقول on a branch وليس in a branch، كأنك تقف على غصن.', 'We say on a branch, not in a branch, as if you are standing on it.')),
    L(B('رسائل git status', 'The messages of git status'),
      B('- **nothing to commit**: لا يوجد تغيير تحفظه\n- **Untracked files**: ملفات جديدة لا يتابعها Git بعد\n- **Changes not staged for commit**: عدّلت ملفات، ولم تضفها بعد بـ add\n- **Changes to be committed**: جاهزة للحفظ\n- **Your branch is up to date with \'origin/main\'**: مثل نسخة الخادم آخر مرة سألته\n\n**staged** تعني: وُضع في قائمة الـ commit القادم.', '- **nothing to commit**: there is no change to save\n- **Untracked files**: new files that Git does not follow yet\n- **Changes not staged for commit**: you changed files, but you did not add them yet\n- **Changes to be committed**: ready to be saved\n- **Your branch is up to date with \'origin/main\'**: the same as the server, the last time you asked it\n\n**staged** means: on the list for the next commit.'),
      'Changes not staged for commit:\n  (use "git add <file>..." to update what will be committed)',
      B('اقرأ ما بين القوسين. Git يكتب لك هناك الأمر الذي تحتاجه غالباً.', 'Read the text in brackets. Git often writes the command that you need there.')),
    L(B('التعارض: merge conflict', 'A merge conflict'),
      B('شخصان غيّرا **السطر نفسه**، و Git لا يعرف أيهما يختار:\n`CONFLICT (content): Merge conflict in menu.js`\n`Automatic merge failed; fix conflicts and then commit the result.`\n\nفي الملف ترى ثلاث علامات: `<<<<<<<` ثم `=======` ثم `>>>>>>>`. اختر النص الصحيح، واحذف العلامات، ثم add و commit.\n\nبالكلام: I **resolved** the conflict in menu.js.', 'Two people changed **the same line**, and Git does not know which one to use:\n`CONFLICT (content): Merge conflict in menu.js`\n`Automatic merge failed; fix conflicts and then commit the result.`\n\nIn the file you see three marks: `<<<<<<<`, `=======` and `>>>>>>>`. Choose the right text, delete the marks, and then add and commit.\n\nWhen you speak: I **resolved** the conflict in menu.js.'),
      "There's a conflict in menu.js. I'll resolve it now.",
      B('التعارض ليس خطأ من أحد. هو سؤال من Git: أيّ النصين تريد؟', 'A conflict is not a mistake. It is a question from Git: which text do you want?')),
    L(B('رسائل خطأ شائعة', 'Common error messages'),
      B('- **git: \'comit\' is not a git command**: خطأ في الكتابة\n- **pathspec \'x\' did not match any file(s) known to git**: لا يوجد ملف ولا branch بهذا الاسم\n- **not a git repository**: أنت في مجلد آخر\n- **Updates were rejected**: على الخادم commits ليست عندك. اسحبها أولاً (pull)\n- **Permission denied**: الخادم لا يعرفك، أو ليس لك إذن', '- **git: \'comit\' is not a git command**: a typo\n- **pathspec \'x\' did not match any file(s) known to git**: there is no file or branch with this name\n- **not a git repository**: you are in a different folder\n- **Updates were rejected**: the server has commits that you do not have. Pull first\n- **Permission denied**: the server does not know you, or you have no permission'),
      "error: pathspec 'mian' did not match any file(s) known to git\n= I typed mian, not main.",
      B('عند Updates were rejected لا تستخدم --force. قد تحذف عمل زميلك. اسحب أولاً.', 'When updates are rejected, do not use --force. You can delete the work of a colleague. Pull first.'))
  ],
  practice: [
    P('اقرأ كل أمر كجملة إنجليزية: `git clone <url>` / `git switch main` / `git push` / `git add .`', 'Say each command as an English sentence: `git clone <url>` / `git switch main` / `git push` / `git add .`',
      'Clone the repository. / Switch to the main branch. / Push the commits to the server. / Add all the changes to the next commit.', 'Clone the repository. / Switch to the main branch. / Push the commits to the server. / Add all the changes to the next commit.'),
    P('أكمل: I pushed my work ___ GitHub. / Merge it ___ main. / Are you ___ the right branch? / Pull the changes ___ main.', 'Complete: I pushed my work ___ GitHub. / Merge it ___ main. / Are you ___ the right branch? / Pull the changes ___ main.',
      'to / into / on / from', 'to / into / on / from'),
    P('إذا كان Git على جهازك، فاصنع مجلداً جديداً واكتب فيه `git init` ثم `git status`. ماذا يقول؟', 'If you have Git on your computer, make a new folder, and type `git init` and then `git status`. What does it say?',
      'On branch main (أو master)، ثم No commits yet، ثم nothing to commit.', 'On branch main (or master), then No commits yet, and then nothing to commit.'),
    P('أضف ملفاً في المجلد نفسه وأعد `git status`، ثم أضفه وأعد الأمر مرة ثالثة. ما العنوان في كل مرة؟', 'Put a file in the same folder and run `git status`. Then add it and run the command a third time. What is the title each time?',
      'Untracked files في المرة الثانية، ثم Changes to be committed بعد git add.', 'Untracked files the second time, and Changes to be committed after git add.'),
    P('اشرح لزميل بجملتين معنى: Updates were rejected because the remote contains work that you do not have locally.', 'Explain to a colleague in two sentences: Updates were rejected because the remote contains work that you do not have locally.',
      "مثل: Somebody pushed new commits before you. Pull them first, and then push again.", 'Like: Somebody pushed new commits before you. Pull them first, and then push again.'),
    P('احكِ بصوتك يومك مع Git في 4 جمل بالماضي: pulled، created، committed، pushed.', 'Tell the story of a day with Git in 4 sentences in the past: pulled, created, committed, pushed.',
      'مثل: I pulled the latest changes. I created a branch for the search box. I committed my work twice. At the end of the day I pushed the branch.', 'Like: I pulled the latest changes. I created a branch for the search box. I committed my work twice. At the end of the day I pushed the branch.')
  ],
  code: [
    { u: B('ماذا فعلت في Git', 'What you did in Git'), p: "I pulled the latest changes from ___.\nI created a branch called ___.\nI pushed ___ commits to ___.\nThere was a conflict in ___, and I resolved it." }
  ],
  words: [
    W('repository', 'مستودع المشروع وتاريخه', 'a project with its files and their history', 'Clone the repository first.'),
    W('commit', 'حفظ مجموعة تغييرات برسالة؛ يحفظ', 'a saved group of changes with a message', 'This commit adds a search box.'),
    W('branch', 'فرع، خط عمل منفصل', 'a separate line of work', 'I work on my own branch.'),
    W('clone', 'ينسخ المستودع كاملاً', 'to copy a full repository to your computer', 'I cloned the project this morning.'),
    W('push', 'يرفع الـ commits إلى الخادم', 'to send your commits to the server', "Don't forget to push your work."),
    W('command', 'أمر', 'a line that tells the computer what to do', 'This command shows the status.'),
    W('terminal', 'نافذة الأوامر', 'a window where you type commands', 'Open the terminal and type git status.'),
    W('merge conflict', 'تعارض عند الدمج', 'when two changes to the same line meet', 'We have a merge conflict in one file.')
  ],
  drills: [
    FIX('I pushed my branch in GitHub.', ['I pushed my branch to GitHub.'], [B('push شيئاً إلى مكان. ما الكلمة؟', 'You push something in the direction of a place. Which word?')]),
    FIX('I am in the main branch.', ['I am on the main branch.', "I'm on the main branch."], [B('ما الكلمة التي تأتي مع branch؟', 'Which small word goes with branch?')]),
    WRITE('قل إنك حللت التعارض في menu.js. ابدأ بـ I resolved.', 'Say that the conflict in menu.js is no longer a problem because of you. Start with I resolved.', ['I resolved the conflict in menu.js.', 'I resolved the merge conflict in menu.js.'],
      [B('resolved ثم the conflict ثم in واسم الملف.', 'resolved, the conflict, and then in with the name of the file.')]),
    SAY('Pull the latest changes before you create a branch.'),
    FREE('احكِ في 3 جمل أو أكثر ما فعلته في Git اليوم، بالماضي. استخدم pulled أو cloned، و branch، و pushed … to.', 'Tell what you did in Git today, in 3 sentences or more, in the past. Use pulled or cloned, branch, and pushed … to.',
      'I pulled the latest changes from main. I created a branch for the new menu. I pushed two commits to GitHub.',
      [SENT(3), RU('\\b(pulled|cloned)\\b', '`pulled` أو `cloned`', '`pulled` or `cloned`'), RU('\\bbranch\\b', 'كلمة `branch`', 'the word `branch`'), RU('\\bpushed [^.!?]*\\bto\\b', '`pushed … to`', '`pushed … to`')],
      ['I pull the latest changes. I created a branch. I pushed two commits to GitHub.', 'I pulled the latest changes. I created a branch. I pushed two commits in GitHub.'],
      [B('القالب في قسم الكود يعطيك الجمل الثلاث.', 'The pattern in the code section gives you the three sentences.')])
  ],
  read: [
    R('Git — A tutorial introduction', 'https://git-scm.com/docs/gittutorial', 'اقرأ حتى Making changes فقط، وضع خطاً تحت كل فعل.', 'Read only as far as Making changes, and mark every verb.'),
    R('GitHub Docs — About Git', 'https://docs.github.com/en/get-started/using-git/about-git', 'اقرأ قسم الأوامر الأساسية. كل سطر جملة فيها فعل.', 'Read the part with the basic commands. Every line is a sentence with a verb.'),
    R('Learn Git Branching', 'https://learngitbranching.js.org/', 'لعبة مجانية تتعلم بها الفروع بالرسم. جرّب أول مستويين بالإنجليزية.', 'A free game that shows branches as a picture. Try the first two levels in English.')
  ],
  challenge: B('اصنع تعارضاً بنفسك في مجلد تجارب: غيّر السطر نفسه في فرعين ثم ادمجهما. اقرأ الرسالة كلها بصوتك، ثم حلّ التعارض.', 'Make a conflict yourself in a test folder: change the same line on two branches, and merge them. Read the full message aloud, and then resolve it.'),
  quiz: [
    Q(B('ماذا يفعل `git clone <url>`؟', 'What does `git clone <url>` do?'), [B('ينسخ المستودع كاملاً إلى جهازك', 'it copies the full repository to your computer'), B('يحذف نسختك ويأخذ نسخة جديدة من الخادم', 'it deletes your copy and takes a new one from the server'), B('يرفع عملك إلى الخادم', 'it sends your work to the server'), B('يدمج فرعين', 'it puts two branches together')], B('clone نسخة مطابقة: الملفات ومعها تاريخها كله.', 'A clone is the same copy: the files with their full history.')),
    Q(B('Merge the branch ___ main.', 'Merge the branch ___ main.'), ['into', 'on', 'at', 'from to'], B('عمل الفرع يدخل في main ويصير جزءاً منه، فنستخدم into.', 'The branch goes inside main, so we use into.')),
    Q(B('git status يقول: Untracked files: notes.txt. المعنى:', 'git status says: Untracked files: notes.txt. It means:'), [B('ملف جديد لا يتابعه Git بعد', 'a new file that Git does not follow yet'), B('ملف فيه خطأ يجب إصلاحه الآن', 'a file with an error that you must fix now'), B('ملف حُذف من الخادم', 'a file that was deleted on the server'), B('ملف جاهز للحفظ', 'a file that is ready to be saved')], B('track يتابع. استخدم git add ليبدأ Git بمتابعته.', 'To track is to follow. Use git add, and Git starts to follow it.')),
    Q(B('Updates were rejected. ما أول خطوة؟', 'Updates were rejected. What is the first step?'), ['git pull', 'git push --force', 'git clone', 'git init'], B('على الخادم عمل ليس عندك، فاسحبه أولاً ثم ارفع عملك.', 'The server has work that you do not have. Pull it first, and then push.')),
    Q(B('متى يحدث merge conflict؟', 'When does a merge conflict happen?'), [B('عندما يتغير السطر نفسه في فرعين', 'when the same line changes on two branches'), B('عندما تكون رسالة الـ commit طويلة', 'when the commit message is too long'), B('عندما ينقطع الإنترنت', 'when the internet stops'), B('عندما يكون الملف فارغاً', 'when the file is empty')], B('Git لا يستطيع أن يختار بين النصين، فيسألك أنت.', 'Git cannot choose between the two texts, so it asks you.')),
    Q(B('Your branch is behind main by 3 commits. المعنى:', 'Your branch is behind main by 3 commits. It means:'), [B('في main ثلاثة commits ليست عندك', 'main has 3 commits that you do not have'), B('عندك ثلاثة commits ليست في main', 'you have 3 commits that main does not have'), B('حُذفت ثلاثة commits', '3 commits were deleted'), B('بقيت ثلاثة أيام', '3 days are left')], B('كلمة behind تعني متأخراً عن، وعكسها ahead of متقدماً على.', 'behind means that you have less, and ahead of means that you have more.')),
    T(B('أكمل بكلمة واحدة: Switch ___ the main branch.', 'Complete with one word: Switch ___ the main branch.'), ['to'], B('switch to تعني انتقل إلى الفرع أو الصفحة.', 'switch to means to go to another branch or page.')),
    T(B("Git يقول: 'psuh' is not a git command. اكتب الأمر الصحيح من كلمة واحدة بعد git.", "Git says: 'psuh' is not a git command. Write the correct word after git."), ['push', 'git push'], B('حرفان في غير مكانهما: psuh والصحيح push.', 'Two letters are in the wrong order: the correct word is push.')),
    O(B('رتّب يوم عمل عادي مع Git:', 'Put a normal day with Git in order:'), ['Pull the latest changes.', 'Create a branch.', 'Change the files.', 'Commit the changes.', 'Push the branch.'], B('تبدأ بأحدث نسخة، ثم فرع، ثم تعمل، ثم تحفظ، ثم ترفع.', 'Start with the newest version, make a branch, work, save, and then push.'))
  ]
};
