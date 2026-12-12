// modules.html: Docker and Git (type «module», assets/js/modules.js). Examples with `run` were run when
// written and `out` is what they printed: docker (the lines of the block in one folder, with `files`),
// git (in order, in one empty folder per group of the same `repo`).
SECTIONS.add({
  page: 'modules', id: 'docker', order: 3, kind: 'ls', type: 'module',
  title: { ar: 'الحاويات بـ Docker', en: 'Containers with Docker' },
  nav: 'Docker',
  desc: { ar: 'تشغّل برنامجك ومعه كل ما يحتاج إليه في حاوية، فيعمل بالشكل نفسه على جهازك وعلى الخادم. تحتاج إلى `Docker` يعمل على جهازك.', en: 'Run your program together with everything it needs in a container, so it behaves the same on your computer and on a server. You need `Docker` running on your computer.' },
  items: [
    { t: { ar: 'الصورة والحاوية', en: 'Images and containers' },
      body: { ar: '**image** قالب جاهز للقراءة بس، و**container** نسخة شغالة منه. `--rm` بتمسح الحاوية بعد ما تخلص. أول مرة الصورة بتتنزّل، فهتشوف سطور تنزيل قبل الناتج.', en: 'An **image** is a read-only template, and a **container** is a running copy of it. `--rm` deletes the container when it finishes. The first run downloads the image, so you will see download lines before the output.' },
      ex: [{ run: 'docker', code: 'docker run --rm alpine:3.20 echo "hello from a container"', out: 'hello from a container' }] },
    { t: { ar: 'ملف Dockerfile', en: 'The Dockerfile' },
      body: { ar: 'وصفة بناء الصورة. اعمل فولدر فيه الملفين دول (`app.py` و`Dockerfile`)، وبعدين ابني وشغّل (البناء بيطبع سطور كتير قبل الناتج). `FROM` الأساس، `WORKDIR` الفولدر جوه الصورة، `COPY` بينسخ ملفاتك، `CMD` الأمر اللي بيشتغل.', en: 'The recipe for building an image. Make a folder with these two files (`app.py` and `Dockerfile`), then build and run (the build prints many lines before the output). `FROM` is the base, `WORKDIR` the folder inside the image, `COPY` copies your files and `CMD` is the command that runs.' },
      ex: [
        { code: 'import os\nprint("Hello", os.environ.get("NAME", "world"))' },
        { code: 'FROM python:3.13-slim\nWORKDIR /app\nCOPY app.py .\nUSER nobody\nCMD ["python", "app.py"]' },
        { run: 'docker', files: true, code: 'docker build -t hello-app .\ndocker run --rm hello-app\ndocker run --rm -e NAME=Mona hello-app', out: 'Hello world\nHello Mona' }
      ] },
    { t: { ar: 'البيانات والمنافذ', en: 'Data and ports' },
      body: { ar: 'ملفات الحاوية بتضيع لما تتمسح، فالبيانات المهمة تتحط في **volume**. و`-p 8080:80` معناها: منفذ 8080 على جهازك يوصل لمنفذ 80 جوه الحاوية.', en: 'A container’s files disappear when it is removed, so important data goes in a **volume**. `-p 8080:80` means: port 8080 on your computer reaches port 80 inside the container.' },
      ex: [{ run: 'docker', code: 'docker volume create notes\ndocker run --rm -v notes:/data alpine:3.20 sh -c "echo saved > /data/note.txt"\ndocker run --rm -v notes:/data alpine:3.20 cat /data/note.txt\ndocker volume rm notes', out: 'notes\nsaved\nnotes' }] },
    { t: { ar: 'عدة خدمات باستخدام Compose', en: 'Several services with Compose' },
      body: { ar: 'ملف `compose.yaml` بيوصف الخدمات مع بعض، والخدمات بتكلّم بعضها **باسم الخدمة**. الباسورد هنا جاي من ملف `.env` جنبه، مش مكتوب في الملف.', en: 'A `compose.yaml` file describes the services together, and services reach each other **by service name**. The password comes from a `.env` file next to it, not from the file itself.' },
      ex: [
        { code: 'POSTGRES_PASSWORD=example-password-change-me' },
        { code: 'services:\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U postgres"]\n      interval: 2s\n      retries: 15\n\n  check:\n    image: postgres:16\n    depends_on:\n      db:\n        condition: service_healthy\n    command: ["pg_isready", "-h", "db", "-U", "postgres"]\n\nvolumes:\n  pgdata:' },
        { run: 'compose', code: 'docker compose up -d\ndocker compose wait check > /dev/null\ndocker compose logs --no-log-prefix check\ndocker compose down -v', out: 'db:5432 - accepting connections' }
      ] }
  ],
  mistakes: [
    { t: { ar: 'نسيان الـ volume', en: 'Forgetting the volume' },
      body: { ar: 'قاعدة بيانات من غير volume دايم ممكن تضيع مع إعادة إنشاء الحاوية. و`docker compose down -v` بتمسح الـ volumes نفسها، فمتستخدمهاش على بيانات حقيقية.', en: 'A database without a lasting volume can be lost when its container is recreated. And `docker compose down -v` deletes the volumes themselves, so do not use it on real data.' } },
    { t: { ar: 'استخدام localhost بين الحاويات', en: 'Using localhost between containers' },
      body: { ar: 'جوه الحاوية، `localhost` معناها الحاوية نفسها. استخدم اسم الخدمة (`db`).', en: 'Inside a container, `localhost` means the container itself. Use the service name (`db`).' } },
    { t: { ar: 'الأسرار داخل الصورة', en: 'Secrets inside the image' },
      body: { ar: 'أي ملف أو `ENV` اتحط في الصورة يقدر أي حد معاه الصورة يقراه. ابعت الأسرار وقت التشغيل، وضيف `.env` في `.dockerignore`.', en: 'Anyone who has the image can read any file or `ENV` put into it. Pass secrets at run time, and add `.env` to `.dockerignore`.' } },
    { t: { ar: 'ترتيب يُهدر الذاكرة المؤقتة', en: 'An order that wastes the cache' },
      body: { ar: 'لو نسخت كل الكود قبل تثبيت المكتبات، أي تعديل هيعيد التثبيت. انسخ ملف المكتبات، ثبّت، وبعدين انسخ الكود.', en: 'If you copy all the code before installing libraries, every edit reinstalls them. Copy the requirements file, install, then copy the code.' },
      ex: [{ code: 'COPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .' }] }
  ],
  tasks: [
    { q: { ar: 'شغّل أمر في حاوية `python:3.13-slim` يطبع `6 * 7` من غير ما تثبّت Python على جهازك.', en: 'Run a command in a `python:3.13-slim` container that prints `6 * 7`, without installing Python on your computer.' },
      ex: [{ run: 'docker', code: 'docker run --rm python:3.13-slim python -c "print(6 * 7)"', out: '42' }] },
    { q: { ar: 'عندك `compose.yaml` وعايز تتأكد إنه سليم من غير ما تشغّل حاجة. تعمل إيه؟', en: 'You have a `compose.yaml` and want to check it without starting anything. What do you do?' },
      a: { ar: 'الأمر ده بيطبع أسماء الخدمات بس لو الملف سليم، ويطلّع رسالة خطأ لو لأ.', en: 'This prints the service names when the file is valid, and an error message when it is not.' },
      ex: [{ run: 'compose', code: 'docker compose config --services', out: 'db\ncheck' }] },
    { q: { ar: 'إيه اللي تحطه في `.dockerignore` لمشروع Python؟', en: 'What goes into `.dockerignore` for a Python project?' },
      a: { ar: 'الأسرار والملفات اللي الصورة مش محتاجاها.', en: 'Secrets and the files the image does not need.' },
      ex: [{ code: '.env\n.git\n.venv\n__pycache__' }] }
  ],
  weeks: [['n8n', 21, 2], ['python', 24, 1], ['python', 45, 1], ['js', 45, 1]],
  links: [
    { t: 'Docker: Get started', url: 'https://docs.docker.com/get-started/' },
    { t: 'Docker: Dockerfile reference', url: 'https://docs.docker.com/reference/dockerfile/' },
    { t: 'Docker: Volumes', url: 'https://docs.docker.com/engine/storage/volumes/' },
    { t: 'Docker Compose', url: 'https://docs.docker.com/compose/' }
  ]
});

(function(){
  function git(repo, code, out){ return { run: 'git', repo: repo, code: code, out: out }; }
  SECTIONS.add({
    page: 'modules', id: 'git', order: 4, kind: 'ls', type: 'module',
    title: { ar: 'إدارة الإصدارات بـ Git', en: 'Version control with Git' },
    nav: 'Git',
    desc: { ar: 'يحفظ تاريخ ملفاتك، فتستطيع الرجوع والمقارنة والعمل مع غيرك. اكتب الأوامر في مجلد تجريبي فارغ، في `Git Bash` على Windows أو طرفية Linux (على macOS عدّل الملف بيدك بدل `sed -i`).', en: 'It keeps the history of your files, so you can go back, compare and work with others. Type the commands in an empty practice folder, in `Git Bash` on Windows or a Linux terminal (on macOS edit the file by hand instead of `sed -i`).' },
    items: [
      { t: { ar: 'أول مستودع', en: 'Your first repository' },
        body: { ar: 'الملف بيعدّي على 3 أماكن: فولدر الشغل، وبعدين **staging** بـ `git add`، وبعدين التاريخ بـ `git commit`. أول مرة على جهازك عرّف اسمك وإيميلك بـ `git config --global user.name` و`user.email`.', en: 'A file passes through 3 places: the working folder, then **staging** with `git add`, then history with `git commit`. On a new computer, first set your name and email with `git config --global user.name` and `user.email`.' },
        ex: [git('a', 'git init -q -b main\necho "milk" > list.txt\ngit status --short\ngit add list.txt\ngit status --short\ngit commit -q -m "Add shopping list"\ngit log --format=%s', '?? list.txt\nA  list.txt\nAdd shopping list')] },
      { t: { ar: 'الفروع والدمج', en: 'Branches and merging' },
        body: { ar: '**branch** خط شغل مستقل. اعمل فرع لكل تغيير، وادمجه في `main` لما يخلص.', en: 'A **branch** is a separate line of work. Make one per change and merge it into `main` when it is done.' },
        ex: [git('a', 'git switch -q -c add-bread\necho "bread" >> list.txt\ngit commit -q -am "Add bread"\ngit switch -q main\ncat list.txt\ngit merge -q add-bread\ncat list.txt', 'milk\nmilk\nbread')] },
      { t: { ar: 'التعارض (Conflict)', en: 'Conflicts' },
        body: { ar: 'لو فرعين غيّروا نفس السطر، Git بيقف ويعلّم المكان بـ `<<<<<<<` و`=======` و`>>>>>>>`. افتح الملف، سيب النص الصح وامسح العلامات، وبعدين `git add` و`git commit`.', en: 'When two branches change the same line, Git stops and marks the place with `<<<<<<<`, `=======` and `>>>>>>>`. Open the file, keep the right text, delete the markers, then `git add` and `git commit`.' },
        ex: [git('a', 'git switch -q -c oat\nsed -i "s/milk/oat milk/" list.txt\ngit commit -q -am "Use oat milk"\ngit switch -q main\nsed -i "s/milk/skim milk/" list.txt\ngit commit -q -am "Use skim milk"\ngit merge oat > /dev/null || cat list.txt', '<<<<<<< HEAD\nskim milk\n=======\noat milk\n>>>>>>> oat\nbread'),
          git('a', 'printf "oat milk\\nbread\\n" > list.txt\ngit add list.txt\ngit commit -q -m "Merge oat"\ngit status --short\ncat list.txt', 'oat milk\nbread')] },
      { t: { ar: 'التراجع', en: 'Undoing' },
        body: { ar: '`git restore` بيرجّع ملف لآخر حالة محفوظة (التعديل اللي متعملوش commit **بيضيع**). `git revert` بيعمل commit جديد يعكس commit قديم، وده الآمن للشغل المشترك.', en: '`git restore` puts a file back to the last saved state (uncommitted edits are **lost**). `git revert` makes a new commit that reverses an old one, which is the safe way on shared work.' },
        ex: [git('b', 'git init -q -b main\necho "v1" > app.txt\ngit add app.txt\ngit commit -q -m "v1"\necho "oops" > app.txt\ngit restore app.txt\ncat app.txt\necho "v2" > app.txt\ngit commit -q -am "v2"\ngit revert --no-edit HEAD > /dev/null\ncat app.txt\ngit log --format=%s', 'v1\nv1\nRevert "v2"\nv2\nv1')] },
      { t: { ar: 'المستودع البعيد', en: 'The remote repository' },
        body: { ar: '`git push` بيرفع commits، و`git pull` بينزّلها. المثال بيستخدم فولدر كأنه السيرفر عشان تجرّب من غير حساب؛ مع GitHub بتحط رابط المستودع بدله.', en: '`git push` uploads commits and `git pull` downloads them. The example uses a folder as the server so you can try it without an account; with GitHub you put the repository URL instead.' },
        ex: [git('c', 'git init -q --bare -b main server.git\ngit clone -q server.git me 2> /dev/null\ncd me\necho "hi" > a.txt\ngit add a.txt\ngit commit -q -m "First"\ngit push -q origin main\ncd ..\ngit clone -q server.git friend\ngit -C friend log --format=%s', 'First')] }
    ],
    mistakes: [
      { t: { ar: 'رفع سر على المستودع', en: 'Committing a secret' },
        body: { ar: 'مسحه في commit جديد مش كفاية لأنه فاضل في التاريخ. **غيّر** المفتاح نفسه فورًا، وبعدين نضّف التاريخ لو محتاج.', en: 'Deleting it in a new commit is not enough, because it stays in history. **Change** the key itself at once, then clean the history if you need to.' } },
      { t: { ar: 'توقّع أن يزيل .gitignore ملفًا متتبَّعًا', en: 'Expecting .gitignore to drop a tracked file' },
        body: { ar: '`.gitignore` بيأثر على الملفات اللي لسه متتبعتش بس. شيل المتتبّع بـ `git rm --cached`.', en: '`.gitignore` only affects files that are not tracked yet. Remove a tracked one with `git rm --cached`.' },
        ex: [git('d', 'git init -q -b main\necho "KEY=example" > .env\ngit add .env\ngit commit -q -m "Start"\necho ".env" > .gitignore\ngit ls-files\ngit rm -q --cached .env\ngit add .gitignore\ngit commit -q -m "Stop tracking .env"\ngit ls-files', '.env\n.gitignore')] },
      { t: { ar: 'تنفيذ git add . دون مراجعة', en: 'git add . without looking' },
        body: { ar: 'اقرا `git status` و`git diff --staged` قبل كل commit.', en: 'Read `git status` and `git diff --staged` before every commit.' } },
      { t: { ar: 'الأوامر التي تمحو العمل', en: 'Commands that destroy work' },
        body: { ar: '`git reset --hard` بيمسح التعديلات المحلية، و`git push --force` ممكن يمسح شغل زميلك. متستخدمهمش وأنت مش متأكد.', en: '`git reset --hard` erases local edits, and `git push --force` can erase a colleague’s work. Do not use them unless you are sure.' } }
    ],
    tasks: [
      { q: { ar: 'في مستودع جديد: اعمل commit، وبعدين فرع `fix` فيه commit تاني، وادمجه في `main`.', en: 'In a new repository: make a commit, then a branch `fix` with a second commit, and merge it into `main`.' },
        ex: [git('t1', 'git init -q -b main\necho "one" > n.txt\ngit add n.txt\ngit commit -q -m "One"\ngit switch -q -c fix\necho "two" >> n.txt\ngit commit -q -am "Two"\ngit switch -q main\ngit merge -q fix\ngit log --format=%s', 'Two\nOne')] },
      { q: { ar: 'عملت `git add` لملف بالغلط ولسه معملتش commit. شيله من staging من غير ما تخسر التعديل.', en: 'You ran `git add` on a file by mistake and have not committed. Unstage it without losing the edit.' },
        ex: [git('t2', 'git init -q -b main\necho "a" > f.txt\ngit add f.txt\ngit commit -q -m "a"\necho "b" >> f.txt\ngit add f.txt\ngit restore --staged f.txt\ngit status --short\ncat f.txt', ' M f.txt\na\nb')] },
      { q: { ar: 'اعرض التغييرات اللي في staging قبل ما تعمل commit.', en: 'Show the staged changes before you commit.' },
        ex: [git('t3', 'git init -q -b main\necho "old" > f.txt\ngit add f.txt\ngit commit -q -m "a"\necho "new" > f.txt\ngit add f.txt\ngit diff --staged | tail -n 2', '-old\n+new')] }
    ],
    weeks: [['n8n', 2, 3], ['n8n', 28, 3], ['python', 7, 5], ['js', 28, 3], ['english', 9, 1]],
    links: [
      { t: 'Pro Git', url: 'https://git-scm.com/book/en/v2' },
      { t: 'gittutorial', url: 'https://git-scm.com/docs/gittutorial' },
      { t: 'git restore', url: 'https://git-scm.com/docs/git-restore' },
      { t: 'git revert', url: 'https://git-scm.com/docs/git-revert' },
      { t: 'gitignore', url: 'https://git-scm.com/docs/gitignore' }
    ]
  });
})();
