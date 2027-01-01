// Python week 45, day 1 — an image that you can trust: the chain of keys behind the cache, a red test that stops the build, what stays in a layer, numbers in place of names, and the same name with something else behind it.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The Dockerfile was built and run with Docker 29.10 and uv 0.14.0; the official Python image was replaced by another Debian image with Python 3.13 that was already here. Measured: 12 s for the first build, 7 s after a change in the code, and no image with a red test.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صورة تثق بها', 'An image that you can trust'),
  goal: B('تعرف لماذا أعاد Docker البناء، وتجعل اختباراً أحمر يمنع الصورة، ولا تترك سراً في طبقة، وتشغّل البرنامج برقم مستخدم يكتب في مكان واحد، وتنشر المحتوى الذي اختبرته لا اسمه.',
        'You know why Docker builds again, let a red test stop the image, leave no secret in a layer, run the program under a user number that writes at one place, and release what you have tested, and not its name.'),
  learn: [
    L(B('لماذا أعاد البناء كل شيء؟', 'Why did it build everything again?'),
      B('في الأسبوع 24 تعلمت ترتيب الأسطر في Dockerfile. اليوم ترى **كيف يقرر Docker** أن سطراً لم يتغير.\n\nلكل سطر مفتاح. ويُصنع من ثلاثة أشياء: مفتاح السطر الذي قبله، والسطر نفسه، وبصمة الملفات التي ينسخها. لذلك هي سلسلة: إذا تغير مفتاح، تغير كل ما بعده.\n\n```\n   910c5a31 = 910c5a31  RUN uv sync                  from the cache\n   328b57a0 > f9aeb64b  COPY app                     1 s\n   76361533 > b4f41001  RUN compile                  6 s\n```\n\nلم يتغير شيء في السطر الأخير. لكنه يقف بعد سطر تغيّر.\n\n**والثمن في المثال:** حرف واحد في `README.md` يكلف 52 ثانية مع `COPY .` في الأول، ولا شيء حين تنسخ المكتبات وحدها ثم الكود وحده.\n\n**ثلاثة أشياء تكسر السلسلة ولا يراها أحد:**\n\n- ملف لا يحتاج إليه البرنامج: `.git` أو `.venv` أو صورة لقطة شاشة. اكتبها في `.dockerignore`.\n- تاريخ البناء في سطر مبكر: `ARG BUILD_TIME` يتغير كل مرة. ضعه في آخر سطر.\n- وفي الفحص الآلي يبدأ كل شيء **على جهاز فارغ**، فلا يوجد مخزن أصلاً. يجب أن تحفظه في مكان وتعيده (اليوم الثالث).\n\n**وحين تتغير المكتبات حقاً؟** سطر `RUN` يبدأ من الصفر وينزّل كل شيء. لذلك في القالب:\n\n```\nRUN --mount=type=cache,target=/root/.cache/uv uv sync --locked ...\n```\n\nهذا مجلد يبقى بين بناء وآخر ولا يدخل الصورة. تتغير مكتبة واحدة، فتُنزَّل واحدة.',
        'In week 24 you learned in which order to put the lines of a Dockerfile. Today you see **how Docker decides** that a line has not changed.\n\nEach line has a key. It is made of three things: the key of the line before it, the line itself, and the fingerprint of the files that it copies. So it is a chain: if one key changes, all that come after it change too.\n\n```\n   910c5a31 = 910c5a31  RUN uv sync                  from the cache\n   328b57a0 > f9aeb64b  COPY app                     1 s\n   76361533 > b4f41001  RUN compile                  6 s\n```\n\nNothing has changed in the last line. But it stands after one that did.\n\n**And the price in the example:** one letter in `README.md` costs 52 seconds if `COPY .` comes first, and nothing if you copy what the libraries need, and then the code alone.\n\n**Three things break the chain without anybody noticing:**\n\n- a file that the program does not need: `.git`, `.venv`, or a screenshot. Write them into `.dockerignore`.\n- the time of the build in an early line: `ARG BUILD_TIME` is another one each time. Put it into the last line.\n- and in the automatic check everything begins **on an empty machine**, so there is no cache at all. You have to keep it somewhere and bring it back (day three).\n\n**And if the libraries really change?** A `RUN` line begins from nothing and downloads it all. So the template says:\n\n```\nRUN --mount=type=cache,target=/root/.cache/uv uv sync --locked ...\n```\n\nThis is a folder that stays from one build to the next, and never gets into the image. If one library changes, one is downloaded.'),
      `import hashlib

FILES = {"pyproject.toml": "fastapi", "uv.lock": "fastapi 0.170", "app/main.py": "version 1", "README.md": "hello"}
SECONDS = {"FROM python": 0, "RUN uv sync": 45, "COPY": 1, "RUN compile": 6}

COPY_ALL_FIRST = [("FROM python", []), ("COPY .", list(FILES)), ("RUN uv sync", []), ("RUN compile", [])]
LIBRARIES_FIRST = [("FROM python", []), ("COPY pyproject.toml uv.lock", ["pyproject.toml", "uv.lock"]), ("RUN uv sync", []),
                   ("COPY app", ["app/main.py"]), ("RUN compile", [])]

def build(steps, files, cache):
    """The key of a layer is made of the key before it, the line itself, and the files that it copies."""
    key, rows = "", []
    for line, names in steps:
        text = "|".join([key, line, *(name + "=" + files[name] for name in names)])
        key = hashlib.sha256(text.encode()).hexdigest()[:8]
        cost = 0 if key in cache else next(s for word, s in SECONDS.items() if line.startswith(word))
        rows.append((key, line, "from the cache" if key in cache else f"{cost} s"))
        cache.add(key)
    return rows

for title, steps in (("everything is copied first", COPY_ALL_FIRST), ("the libraries come first", LIBRARIES_FIRST)):
    cache = set()
    build(steps, FILES, cache)                                  # yesterday
    print(title)
    for change in ("README.md", "app/main.py", "uv.lock"):
        rows = build(steps, FILES | {change: "new"}, set(cache))
        seconds = sum(int(cost.split()[0]) for _, _, cost in rows if cost != "from the cache")
        print(f"   {change:12} has changed: {seconds:2} s")

print("\\nthe keys, after a change in app/main.py")
cache = set()
old = build(LIBRARIES_FIRST, FILES, cache)
for (before, line, _), (after, _, cost) in zip(old, build(LIBRARIES_FIRST, FILES | {"app/main.py": "new"}, cache)):
    print(f"   {before} {'=' if before == after else '>'} {after}  {line:28} {cost}")`,
      B('كتب أحدهم `COPY . .` في أول الملف «مؤقتاً». بعد أشهر صار كل فحص تسع دقائق، فتوقف الناس عن انتظاره ودمجوا بلا نتيجة. البناء البطيء لا يضيع الوقت فقط، بل يعلّم الفريق ألا ينظر.', 'Somebody wrote `COPY . .` at the top of the file, “for now”. Months later each check took nine minutes, so people no longer waited for it, and merged without the result. A slow build does not only cost time. It teaches a team not to look.'), { run: 1 }),
    L(B('بوابة داخل البناء', 'A gate inside the build'),
      B('تريد شيئين معاً: صورة صغيرة ليس فيها مترجم ولا pytest، وصورة لا تُبنى أبداً إذا كان اختبار أحمر. الجواب **مراحل**: أكثر من `FROM` في ملف واحد.\n\n```\nbase   ->  build (uv, libraries)  ->  test (pytest)\nbase   ->  final (only .venv and the code)\n```\n\nالصورة التي ترسلها هي `final` وحدها: 215 ميغابايت بدل 725 في المثال.\n\n**وهنا فخ يقع فيه الجميع.** يكتب الفريق مرحلة `test`، ويرى البناء أخضر، فيطمئن. انظر إلى المثال:\n\n```\nthe test stage is there, and nobody needs it\n   built: base, build, final\n   an image of 215 MB\n```\n\nاختباران أحمران، وصورة جاهزة! Docker يسأل: ماذا تحتاج `final`؟ ولا يبني غير ذلك. لا أحد يحتاج إلى `test`، فلم تعمل أصلاً. جرّبنا هذا بـ Docker الحقيقي أيضاً: مرحلة فيها `exit 1`، والبناء ينجح.\n\n**العلاج سطر واحد.** تكتب الاختبارات ملفاً فارغاً إذا نجحت، وتنسخه `final`:\n\n```\nFROM build AS test\nRUN python -m pytest -q && touch /tests-are-green\n\nFROM base AS final\nCOPY --from=test /tests-are-green /\n```\n\nالآن تحتاج `final` إلى شيء لا يوجد إلا بعد اختبار أخضر. فلا طريق إلى صورة من حوله، لا في الفحص الآلي ولا على جهازك في الثامنة مساءً.\n\n**ولماذا لا تكفي الاختبارات التي تعمل قبل البناء؟** لأنها تختبر الكود على جهاز آخر. هنا تعمل فوق `base` نفسها، بنسخة Python نفسها ومكتبات النظام نفسها.',
        'You want two things at once: a small image with no compiler and no pytest in it, and an image that is never built if a test is red. The answer is **stages**: more than one `FROM` in one file.\n\n```\nbase   ->  build (uv, libraries)  ->  test (pytest)\nbase   ->  final (only .venv and the code)\n```\n\nThe image that you send is only `final`: 215 megabytes in place of 725 in the example.\n\n**And here is a trap that everybody falls into.** The team writes a stage `test`, sees the build turn green, and feels safe. Look at the example:\n\n```\nthe test stage is there, and nobody needs it\n   built: base, build, final\n   an image of 215 MB\n```\n\nTwo red tests, and an image that is ready! Docker asks: what does `final` need? It builds nothing else. Nobody needs `test`, so it never ran. We tried this with the real Docker too: a stage with `exit 1` in it, and the build goes well.\n\n**The cure is one line.** The tests write an empty file if they are green, and `final` copies it:\n\n```\nFROM build AS test\nRUN python -m pytest -q && touch /tests-are-green\n\nFROM base AS final\nCOPY --from=test /tests-are-green /\n```\n\nNow `final` needs something that only exists after a green test. There is no way to an image around it, neither in the automatic check nor on your machine at eight in the evening.\n\n**And why are the tests that run before the build not enough?** They test the code on another machine. Here they run on the very same `base`, with the same Python and the same libraries of the system.'),
      `# stage: (built on, takes files from, what happens in it, megabytes that it adds)
STAGES = {
    "base": (None, [], "python:3.14-slim", 120),
    "build": ("base", [], "uv, a compiler, all libraries", 480),
    "test": ("build", [], "pytest: 2 tests are red", 30),
    "final": ("base", ["build"], "only .venv and the code", 95),
}
RED = {"test"}

def build(target, stages):
    """Docker looks at what the target needs, and builds nothing else."""
    needed, todo = [], [target]
    while todo:
        name = todo.pop()
        if name not in needed:
            needed.append(name)
            base, others, *_ = stages[name]
            todo += [n for n in [base, *others] if n]
    built = [name for name in stages if name in needed]
    for name in built:
        if name in RED:
            return built, f"stopped in “{name}”: no image"
    size, name = 0, target
    while name:
        size, name = size + stages[name][3], stages[name][0]
    return built, f"an image of {size} MB"

gate = STAGES | {"final": ("base", ["build", "test"], "needs a file that only a green test writes", 95)}
for title, stages in (("the test stage is there, and nobody needs it", STAGES), ("final copies one file from the test stage", gate)):
    built, result = build("final", stages)
    print(f"{title}\\n   built: {', '.join(built)}\\n   {result}")
print("\\nall in one stage:", sum(stage[3] for stage in STAGES.values()), "MB")`,
      B('كانت مرحلة `test` في الملف منذ سنة، وفيها 140 اختباراً. حين وصلها أحدهم أخيراً بالصورة، كان 31 منها أحمر منذ أشهر. بوابة لم تقل لا أبداً: اكسر اختباراً اليوم وانظر.', 'The stage `test` had been in the file for a year, with 140 tests. When somebody finally connected it to the image, 31 of them had been red for months. If a gate has never said no, break a test today and see.'), { run: 1 }),
    L(B('ما حُذف لم يذهب', 'What was deleted has not gone'),
      B('الصورة ليست مجلداً. هي **كومة من الطبقات**، وكل سطر يضع فوقها ما تغيّر. وحذف ملف هو أيضاً تغيير: ورقة جديدة مكتوب عليها «لم يعد موجوداً». والملف تحتها.\n\n```\nwhat the program sees: /usr/bin/python, /app/main.py, /app/prices.csv\nits size: 260 MB, and what is sent: 350 MB\nstill in a layer, for everybody who has the image: /app/.env, /app/data.zip\n```\n\nلذلك نتيجتان:\n\n1. **الحجم لا ينقص أبداً بسطر لاحق.** `RUN rm` في سطر وحده يزيد الصورة قليلاً.\n2. **السر يبقى.** من عنده الصورة يفك الطبقة الثانية ويقرأ `.env`. لا يحتاج إلى أي حيلة: `docker save` يعطيه ملف tar لكل طبقة.\n\n**القاعدة: نزّل، واستعمل، واحذف في سطر `RUN` واحد.** عندها لا توجد لحظة بين طبقتين يبقى فيها الملف.\n\n**وسر تحتاج إليه أثناء البناء**، كمفتاح فهرس الحزم الداخلي:\n\n```\nRUN --mount=type=secret,id=key,env=INDEX_KEY uv sync --locked\ndocker build --secret id=key,env=INDEX_KEY .\n```\n\nيظهر المفتاح أثناء هذا السطر فقط، ولا يُكتب في أي طبقة. أما `ARG KEY=...` فيبقى في تاريخ الصورة، ويعرضه `docker history` لكل من عنده.\n\n**كيف تنظر بنفسك؟**\n\n```\ndocker history --no-trunc desk        # the lines and their sizes\ndocker save desk -o desk.tar          # all the layers, as files\n```\n\n**ومرحلة `final` من الدرس السابق تحل أغلب هذا وحدها:** ما بقي في `build` لا يُرسل أبداً. تنسخ منها ما تريد بالاسم، فلا تنسى أن تحذف.',
        'An image is no folder. It is **a pile of layers**, and each line puts on top what has changed. To delete a file is a change as well: a new sheet that says “not there any more”. And the file is below it.\n\n```\nwhat the program sees: /usr/bin/python, /app/main.py, /app/prices.csv\nits size: 260 MB, and what is sent: 350 MB\nstill in a layer, for everybody who has the image: /app/.env, /app/data.zip\n```\n\nSo there are two results:\n\n1. **The size never goes down in a later line.** A `RUN rm` in a line of its own makes the image a little larger.\n2. **The secret stays.** Whoever has the image opens the second layer and reads `.env`. It takes no trick at all: `docker save` gives a tar file for each layer.\n\n**The rule: download, use and delete in one `RUN` line.** Then there is no moment between two layers in which the file is left.\n\n**And for a secret that you need during the build**, such as the key for your own index of packages:\n\n```\nRUN --mount=type=secret,id=key,env=INDEX_KEY uv sync --locked\ndocker build --secret id=key,env=INDEX_KEY .\n```\n\nThe key is there during this line only, and is written into no layer. But `ARG KEY=...` stays in the history of the image, and `docker history` shows it to all who have it.\n\n**How do you look for yourself?**\n\n```\ndocker history --no-trunc desk        # the lines and their sizes\ndocker save desk -o desk.tar          # all the layers, as files\n```\n\n**And the stage `final` from the last lesson solves most of this by itself:** what is left in `build` is never sent. You copy from it what you want, by name, so there is nothing that you could forget to delete.'),
      `LAYERS = [
    ("FROM python:3.14-slim", {"/usr/bin/python": 120_000}),
    ("COPY . .", {"/app/main.py": 20, "/app/.env": 1, "/app/data.zip": 90_000}),
    ("RUN unzip data.zip", {"/app/prices.csv": 140_000}),
    ("RUN rm .env data.zip", {"/app/.env": None, "/app/data.zip": None}),         # None: “not there any more”
]

def seen(layers):
    files = {}
    for _, changes in layers:
        files |= changes
    return {name: size for name, size in files.items() if size is not None}

def sent(layers):
    return sum(size or 0 for _, changes in layers for size in changes.values())

print("what the program sees:", ", ".join(seen(LAYERS)))
print(f"its size: {sum(seen(LAYERS).values()) / 1000:.0f} MB, and what is sent: {sent(LAYERS) / 1000:.0f} MB")
print("still in a layer, for everybody who has the image:",
      ", ".join(sorted({n for _, c in LAYERS for n, s in c.items() if s} - set(seen(LAYERS)))))

ONE_STEP = [LAYERS[0], ("COPY main.py .", {"/app/main.py": 20}),
            ("RUN --mount=type=secret,id=key,env=KEY get, unzip and remove", {"/app/prices.csv": 140_000})]
print(f"\\nget, use and remove in one step: {sent(ONE_STEP) / 1000:.0f} MB, and nothing is hidden in it:",
      {n for _, c in ONE_STEP for n, s in c.items() if s} == set(seen(ONE_STEP)))`,
      B('نُسخ `.env` إلى صورة عامة، وحُذف في السطر التالي. بعد يومين استعمل أحد المفتاح. الفريق قال: «لكننا حذفناه». من بحث عنه لم يشغّل الصورة أصلاً، بل قرأ طبقاتها.', 'An `.env` got into a public image, and was deleted in the next line. Two days later somebody used the key. The team said: “but we deleted it”. Whoever looked for it had never even run the image, and only read its layers.'), { run: 1 }),
    L(B('أرقام، لا أسماء', 'Numbers, and not names'),
      B('أضفت `USER app` كما تعلمت، فظهر في الخادم: `Permission denied: /data/desk.db`. بعد ساعة كتب أحدهم `USER root`، وعاد كل شيء يعمل. هذا الدرس يوفر عليك الاثنين.\n\n**لينكس يقارن أرقاماً.** المستخدم `app` في الصورة هو 10001. والمجلد على الخادم صاحبه 0 أو 1000. الأسماء للعرض فقط، وقد يكون للرقم نفسه اسم آخر خارج الحاوية.\n\nانظر إلى سطرين في المثال:\n\n```\n/data, new volume  root 755   read+write+run  read+run\n/data, prepared   10001 755   read+write+run  read+write+run\n```\n\nمجلد البيانات الجديد صاحبه root، فلا يكتب فيه 10001. جرّبناه: `can\'t create /data/x: Permission denied`.\n\n**العلاج في الصورة نفسها.** حين يوجد المجلد في الصورة ومعه صاحبه، يأخذ الـ volume **الجديد** صاحبه منه:\n\n```\nRUN useradd --uid 10001 --no-create-home app && install -d -o app /data\nUSER 10001\nVOLUME /data\n```\n\nأما مجلد من الخادم (`-v /srv/desk:/data`) فصاحبه من الخادم. غيّره هناك مرة واحدة: `chown 10001 /srv/desk`.\n\n**ولماذا الرقم في `USER`، لا الاسم؟** لأن من يشغّل الحاوية يستطيع أن يتأكد أنه ليس 0 دون أن يفتح الصورة. واختر رقماً كبيراً ثابتاً، فلا يلتقي بمستخدم حقيقي على الخادم.\n\n**وما الذي تكسبه؟** آخر سطرين في المثال. من دخل من ثغرة في مكتبة يستطيع أن يقرأ الكود، لكنه لا يغيّره. والملفات في القالب صاحبها root والبرنامج يقرؤها فقط. يكتب في `/data`، ولا يكتب في أي مكان آخر.',
        'You added `USER app` as you had learned, and the server said: `Permission denied: /data/desk.db`. An hour later somebody wrote `USER root`, and everything worked again. This lesson saves you both.\n\n**Linux compares numbers.** The user `app` in the image is 10001. The folder on the server belongs to 0 or to 1000. Names are only for showing, and the same number may have another name outside the container.\n\nLook at two lines of the example:\n\n```\n/data, new volume  root 755   read+write+run  read+run\n/data, prepared   10001 755   read+write+run  read+write+run\n```\n\nA new folder for data belongs to root, so 10001 cannot write into it. We tried it: `can\'t create /data/x: Permission denied`.\n\n**The cure is in the image itself.** If the folder is in the image, with its owner, a **new** volume takes the owner from there:\n\n```\nRUN useradd --uid 10001 --no-create-home app && install -d -o app /data\nUSER 10001\nVOLUME /data\n```\n\nBut a folder of the server (`-v /srv/desk:/data`) has the owner that it has on the server. Change it there, once: `chown 10001 /srv/desk`.\n\n**And why the number in `USER`, and not the name?** Because whoever runs the container can make sure that it is not 0, without opening the image. And take a large fixed number, so that it does not meet a real user of the server.\n\n**And what do you gain?** See the last two lines of the example. Whoever gets in through a hole in a library can read the code, and not change it. In the template the files belong to root, and the program only reads them. It writes into `/data`, and nowhere else.'),
      `def may(what, person, file):
    """Linux compares numbers, and not names. 0 may read and write everything."""
    uid, groups = person
    owner, group, mode = file
    shift = 6 if uid == owner else 3 if group in groups else 0
    if uid == 0:
        return what != "run" or bool(mode & 0o111)
    return bool(mode >> shift & {"read": 4, "write": 2, "run": 1}[what])

ROOT, APP = (0, {0}), (10001, {10001})
FILES = {
    "/app/main.py       root 644": (0, 0, 0o644),
    "/app/start.sh      root 744": (0, 0, 0o744),
    "/data, new volume  root 755": (0, 0, 0o755),
    "/data, prepared   10001 755": (10001, 10001, 0o755),
    "/run/key.txt       root 600": (0, 0, 0o600),
}
print(f"{'':30}{'as root (0)':16}as the app (10001)")
for name, file in FILES.items():
    cells = ["+".join(w for w in ("read", "write", "run") if may(w, who, file)) or "nothing" for who in (ROOT, APP)]
    print(f"{name:30}{cells[0]:16}{cells[1]}")

print("\\nwhat can somebody do who gets in through a hole in a library?")
for title, who in (("as root", ROOT), ("as the app", APP)):
    print(f"   {title:11}: change main.py? {'yes' if may('write', who, (0, 0, 0o644)) else 'no'}")`,
      B('عملت الحاوية كـ root، ومعها مجلد من الخادم. كتبت فيه ملفات صاحبها root، فلم تستطع النسخة الاحتياطية، وهي مستخدم عادي، أن تقرأها. ستة أسابيع من النسخ الفارغة، ولا خطأ ظاهر.', 'The container ran as root, with a folder of the server in it. The files that it wrote there belonged to root, and the backup, which is a usual user, could not read them. Six weeks of empty backups, and no error that anybody saw.'), { run: 1 }),
    L(B('الاسم نفسه، وشيء آخر خلفه', 'The same name, and something else behind it'),
      B('اختبرت `desk:1.4.0` يوم الأحد. ويوم الثلاثاء نشرتها، فوقعت. الكود لم يتغير، والرقم لم يتغير. ماذا تغيّر؟\n\nالاسم (tag) **ملصق**، لا محتوى. يمكن أن يُنزع ويُلصق على صورة أخرى. والبصمة (digest) هي المحتوى نفسه: حرف واحد يتغير، فتتغير كلها.\n\n```\nwe tested         sha256:58d774f84d\nbuilt once more   sha256:a54b0e88e5   the same code, the same number, another image\n```\n\nبنى الفحص الصورة مرة ثانية للنشر. وبين المرتين انتقل الملصق `python:3.14-slim` إلى إصدار أحدث. فنشرت صورة **لم يختبرها أحد**.\n\n**لذلك قاعدتان:**\n\n1. **ابنِ مرة واحدة.** ما اختُبر هو ما يُنشر، بالبصمة:\n\n```\ndocker pull ghcr.io/shop/desk@sha256:58d7...\n```\n\n2. **ثبّت ما تبني عليه بالبصمة**، واترك الاسم للقارئ:\n\n```\nFROM python:3.14-slim-trixie@sha256:1f3c...\n```\n\n**لكن البصمة لا تتحدث وحدها.** وهذا مقصود، وله ثمن: لن يصلك إصلاح أمني في OpenSSL إلا إذا طلبته. لذلك يأتي معها Dependabot، أو بناء كل أسبوع (اليوم الخامس): التحديث يصير طلب دمج تراه وتختبره، لا مفاجأة يوم ثلاثاء.\n\n**و`latest`؟** هو ملصق يقول «آخر ما دُفع»، لا «الأفضل» ولا «الأحدث». لا يظهر أبداً في ملف على الخادم.\n\n**كيف يعرف البرنامج من هو؟** القالب في اليوم الثاني له `/version`. يعطي الرقم وcommit، وتمررهما في آخر البناء. في الثامنة مساءً هذا أول سؤال: ماذا يعمل الآن **فعلاً**؟',
        'You tested `desk:1.4.0` on Sunday. On Tuesday you released it, and it fell over. The code had not changed, and nor had the number. So what had?\n\nA name (tag) is **a sticker**, and not what is inside. It can be taken off and put onto another image. The fingerprint (digest) is what is inside: change one letter, and all of it is different.\n\n```\nwe tested         sha256:58d774f84d\nbuilt once more   sha256:a54b0e88e5   the same code, the same number, another image\n```\n\nThe pipeline built the image a second time for the release. Between the two, the sticker `python:3.14-slim` had moved on to a newer one. So you released an image that **nobody had tested**.\n\n**So there are two rules:**\n\n1. **Build once.** What was tested is what is released, by its fingerprint:\n\n```\ndocker pull ghcr.io/shop/desk@sha256:58d7...\n```\n\n2. **Fix what you build on by its fingerprint**, and leave the name for the reader:\n\n```\nFROM python:3.14-slim-trixie@sha256:1f3c...\n```\n\n**But a fingerprint does not update itself.** This is meant so, and it has a price: a security repair in OpenSSL only gets to you if you ask for it. So Dependabot goes with it, or a build each week (day five): the update becomes a pull request that you see and test, and not a surprise on a Tuesday.\n\n**And `latest`?** It is a sticker that says “the last one pushed”, and not “the best” or “the newest”. It never stands in a file on a server.\n\n**How does the program know who it is?** The template of day two has a `/version`. It gives the number and the commit, and you pass both in at the end of the build. At eight in the evening this is the first question: what is **really** running now?'),
      `import hashlib, json

def digest(thing):                       # the fingerprint of all that is in it
    return "sha256:" + hashlib.sha256(json.dumps(thing, sort_keys=True).encode()).hexdigest()[:10]

store, tags = {}, {}                     # like the place where images live: content by fingerprint, and names that point to it
def push(image, *names):
    store[digest(image)] = image
    tags.update(dict.fromkeys(names, digest(image)))
    return digest(image)

BASE_JAN = {"python": "3.14.10", "openssl": "3.5.4"}
BASE_FEB = {"python": "3.14.11", "openssl": "3.5.5"}
push(BASE_JAN, "python:3.14-slim")
tested = push({"base": tags["python:3.14-slim"], "code": "v1.4.0"}, "desk:1.4.0", "desk:latest")
print("we tested        ", tested)

push(BASE_FEB, "python:3.14-slim")       # the same name, something else behind it
again = push({"base": tags["python:3.14-slim"], "code": "v1.4.0"}, "desk:1.4.0")
print("built once more  ", again, "  the same code, the same number, another image")

def run(name):
    image = store[name if name.startswith("sha256:") else tags[name]]
    return store[image["base"]]["python"]

print("\\ndesk:1.4.0        runs Python", run("desk:1.4.0"))
print("desk@" + tested, "runs Python", run(tested), "  this is the one that we tested")`,
      B('كان في الخادم `image: desk:latest`. أعاد الخادم التشغيل ليلاً بعد تحديث، فسحب آخر ما دُفع: فرع تجربة. لم ينشر أحد شيئاً، ومع ذلك تغيّر كل شيء.', 'The server had `image: desk:latest`. At night it restarted after an update, and pulled the last thing that had been pushed: a branch with a trial. Nobody had released anything, and yet everything was different.'), { run: 1 })
  ],
  practice: [
    P('ابنِ صورة مشروعك مرتين بلا تغيير، ثم غيّر حرفاً في `README.md` وابنِها. أي سطر لم يقل `CACHED`؟', 'Build the image of your project twice without a change, then change one letter in `README.md` and build again. Which line did not say `CACHED`?', 'إذا ظهر أي سطر غير الأخير، فالملف يدخل مبكراً أو ينقصه `.dockerignore`.', 'If there is any, that file gets in too early, or is missing in `.dockerignore`.'),
    P('في `a1.py` أضف `("COPY README.md", ["README.md"])` بعد `FROM` في القائمة الثانية. كم ثانية يكلف تغيير `README.md` الآن؟', 'In `a1.py` add `("COPY README.md", ["README.md"])` after `FROM` in the second list. How many seconds does a change in `README.md` cost now?', '‏54 بدل 0. ملف لا يقرؤه البرنامج يقف الآن قبل المكتبات.', '54 in place of 0. A file that the program never reads now stands before the libraries.'),
    P('في `a2.py` اجعل `RED = set()`. ما حجم الصورة في الحالتين؟', 'In `a2.py` write `RED = set()`. How large is the image in both cases?', '‏215 ميغابايت في الاثنتين: الملف الفارغ من `test` لا يزن شيئاً. البوابة مجانية.', '215 MB in both: the empty file from `test` weighs nothing. The gate is free.'),
    P('اكسر اختباراً واحداً في مشروعك، وابنِ الصورة. هل توقف البناء؟', 'Break one test in your project, and build the image. Did the build stop?', 'إذا خرجت صورة، فالمرحلة غير موصولة. ابحث عن `COPY --from=test` في آخر مرحلة.', 'If an image came out, the stage is not connected. Look for `COPY --from=test` in the last stage.'),
    P('شغّل `docker history --no-trunc` على صورة لك. هل ترى كلمة مثل KEY أو TOKEN؟', 'Run `docker history --no-trunc` on an image of yours. Do you see a word like KEY or TOKEN?', 'إذا كان فيها قيمة، فقد تسرّب السر: أنهه أولاً، ثم استعمل `--mount=type=secret`.', 'If there is a value in it, the secret has leaked: first end it, and then use `--mount=type=secret`.'),
    P('في `a4.py` أضف ملفاً صاحبه 0 ومجموعته 10001 وصلاحيته `0o664`. ماذا يستطيع البرنامج؟', 'In `a4.py` add a file with the owner 0, the group 10001 and the mode `0o664`. What can the app do?', 'يقرأ ويكتب، من خلال المجموعة. هكذا يشترك برنامجان في مجلد واحد دون أن يكون أحدهما root.', 'Read and write, through the group. This is how two programs share a folder, and neither of them is root.')
  ],
  drills: [
    D(B('اكتب `rebuilt(steps, before, after)`. ‏`steps` قائمة من `(line, paths)`، و`paths` أسماء ملفات، أو مجلدات تنتهي بـ `/` وتعني كل ما فيها، أو `.` وتعني كل الملفات. و`before` و`after` قاموسان من اسم الملف إلى محتواه. أعط قائمة الأسطر (`line`) التي تُبنى من جديد: أول سطر تغيّر ما ينسخه، وكل ما بعده. والملف المضاف أو المحذوف تغيير أيضاً.', 'Write `rebuilt(steps, before, after)`. `steps` is a list of `(line, paths)`, where `paths` are names of files, or folders that end with `/` and mean all that is in them, or `.`, which means all files. `before` and `after` are dictionaries from the name of a file to what is in it. Give the list of the lines that are built again: the first line with a change in what it copies, and all that come after it. A file that was added or removed is a change as well.'),
      `def rebuilt(steps, before, after):
    return [line for line, paths in steps if any(before.get(path) != after.get(path) for path in paths)]`,
      { test: `S = [("FROM python", []), ("COPY lock", ["pyproject.toml", "uv.lock"]), ("RUN sync", []), ("COPY app", ["app/"]), ("RUN compile", []), ("COPY all", ["."])]
F = {"pyproject.toml": "1", "uv.lock": "1", "app/main.py": "1", "app/db/tables.py": "1", "README.md": "1", "apple.txt": "1"}
assert rebuilt(S, F, dict(F)) == []
assert rebuilt(S, F, F | {"uv.lock": "2"}) == ["COPY lock", "RUN sync", "COPY app", "RUN compile", "COPY all"]
assert rebuilt(S, F, F | {"app/main.py": "2"}) == rebuilt(S, F, F | {"app/db/tables.py": "2"}) == ["COPY app", "RUN compile", "COPY all"]
assert rebuilt(S, F, F | {"app/new.py": "1"}) == ["COPY app", "RUN compile", "COPY all"], "a new file is a change"
assert rebuilt(S, F, {k: v for k, v in F.items() if k != "app/main.py"}) == ["COPY app", "RUN compile", "COPY all"], "and so is a file that has gone"
assert rebuilt(S, F, F | {"README.md": "2"}) == ["COPY all"] and rebuilt(S, F, F | {"apple.txt": "2"}) == ["COPY all"], "apple.txt is not in app/"
assert rebuilt(S[:5], F, F | {"README.md": "2"}) == [] and rebuilt([], F, {}) == []` },
      [B('دالة `part(files, paths)` تعطي القاموس الذي يراه السطر، ثم قارن القاموسين كاملين.', 'A function `part(files, paths)` gives the dictionary that a line sees, and then compare both dictionaries as a whole.'), B('امش مع `enumerate`، وعند أول اختلاف أعط أسطر `steps[n:]`.', 'Walk with `enumerate`, and at the first difference give the lines of `steps[n:]`.')],
      `def part(files, paths):
    def copied(name):
        return any(path == "." or name == path or (path.endswith("/") and name.startswith(path)) for path in paths)
    return {name: text for name, text in files.items() if copied(name)}

def rebuilt(steps, before, after):
    for n, (_, paths) in enumerate(steps):
        if part(before, paths) != part(after, paths):
            return [line for line, _ in steps[n:]]
    return []`),
    D(B('اكتب `built(dockerfile, target=None)`: أسماء المراحل التي يبنيها Docker فعلاً، بترتيبها في الملف. المرحلة تبدأ بـ `FROM image AS name` (الحروف الكبيرة والصغيرة سواء في `FROM` و`AS`)، وقد تكون `image` اسم مرحلة سابقة. وسطر `COPY --from=name` يحتاج إلى تلك المرحلة، وقد يكون `name` صورة من الخارج فلا تُذكر. ‏`target` الافتراضي هو آخر مرحلة. تجاهل أسطر التعليق التي تبدأ بـ `#`.', 'Write `built(dockerfile, target=None)`: the names of the stages that Docker really builds, in the order of the file. A stage begins with `FROM image AS name` (`FROM` and `AS` in large or small letters), and `image` may be the name of an earlier stage. A line `COPY --from=name` needs that stage, and `name` may also be an image from outside, which is not listed. Without a `target` it is the last stage. Pass over lines with a comment, which begin with `#`.'),
      `import re

def built(dockerfile, target=None):
    return re.findall(r"^FROM \\S+ AS (\\S+)", dockerfile, re.MULTILINE)`,
      { test: `D = '''
# FROM old AS nothing
FROM python:3.14 AS base
RUN echo FROM here AS there
from base as build
COPY --from=ghcr.io/astral-sh/uv:0.14 /uv /bin/
RUN uv sync
FROM build AS test
RUN pytest
FROM node:24 AS pages
RUN npm run build
FROM base AS final
COPY --from=build --chown=0:0 /app /app
# COPY --from=test /green /
COPY --link --from=pages /out /app/static
'''
assert built(D) == ["base", "build", "pages", "final"], built(D)
assert built(D, "test") == ["base", "build", "test"] and built(D, "pages") == ["pages"] and built(D, "base") == ["base"]
assert built(D + "COPY --from=test /green /") == ["base", "build", "test", "pages", "final"], "now somebody needs the tests"
assert built("FROM a AS x\\nFROM x AS y\\nFROM y AS z\\nFROM b AS w", "z") == ["x", "y", "z"]` },
      [B('امش سطراً سطراً. `FROM` يبدأ مرحلة ويسجل ما بُنيت عليه، و`COPY` يضيف إلى ما تحتاجه المرحلة الحالية.', 'Walk line by line. A `FROM` begins a stage and writes down what it is built on, and a `COPY` adds to what the present stage needs.'), B('ثم `todo = [target]` و`needed = set()`، كما في `reach` من الأسبوع 44. وفي النهاية رتّب حسب الملف.', 'Then `todo = [target]` and `needed = set()`, as with `reach` in week 44. And at the end use the order of the file.')],
      `import re

def built(dockerfile, target=None):
    needs, name = {}, None
    for line in dockerfile.splitlines():
        if found := re.match(r"\\s*FROM\\s+(\\S+)\\s+AS\\s+(\\S+)", line, re.IGNORECASE):
            name = found[2]
            needs[name] = {found[1]}
        elif name and re.match(r"\\s*COPY\\s", line, re.IGNORECASE):
            needs[name] |= set(re.findall(r"--from=(\\S+)", line))
    wanted, todo = set(), [target or name]
    while todo:
        stage = todo.pop()
        if stage in needs and stage not in wanted:
            wanted.add(stage)
            todo += needs[stage]
    return [stage for stage in needs if stage in wanted]`),
    D(B('اكتب `look(layers)`. كل طبقة قاموس من المسار إلى حجمه، أو `None` إذا حُذف. والحذف قد يكون لمجلد: `"/app/tmp/": None` يحذف كل ما تحته **مما سبق**. أعط `(seen, sent, hidden)`: قاموس ما يراه البرنامج، ومجموع ما يُرسل (كل حجم في كل طبقة)، وقائمة مرتبة بالمسارات التي لا يراها البرنامج وهي في طبقة ما. وملف كُتب فوقه يبقى مرئياً، فلا يُذكر.', 'Write `look(layers)`. Each layer is a dictionary from a path to its size, or to `None` if it was deleted. A folder can be deleted as well: `"/app/tmp/": None` deletes all below it **that came before**. Give `(seen, sent, hidden)`: a dictionary of what the program sees, the sum of what is sent (each size in each layer), and a sorted list of the paths that the program does not see and that are in some layer. A file that was written over is still seen, so it is not listed.'),
      `def look(layers):
    seen = {}
    for layer in layers:
        seen |= layer
    return seen, sum(size for size in seen.values() if size), []`,
      { test: `L = [{"/bin/python": 100}, {"/app/main.py": 5, "/app/.env": 1, "/app/tmp/a": 30, "/app/tmp/b/c": 40, "/app/tmpl": 2}, {"/app/main.py": 6}, {"/app/.env": None, "/app/tmp/": None}]
seen, sent, hidden = look(L)
assert seen == {"/bin/python": 100, "/app/main.py": 6, "/app/tmpl": 2}, seen
assert sent == 184, "the first main.py is sent as well"
assert hidden == ["/app/.env", "/app/tmp/a", "/app/tmp/b/c"], hidden
seen, sent, hidden = look(L + [{"/app/tmp/a": 7}])
assert seen["/app/tmp/a"] == 7 and sent == 191 and hidden == ["/app/.env", "/app/tmp/b/c"], "it came back after the folder was deleted"
assert look([{"/x": 3, "/y": 0}]) == ({"/x": 3, "/y": 0}, 3, []) and look([]) == ({}, 0, []), "an empty file is a file"` },
      [B('في كل طبقة عالج الحذف أولاً، ثم الملفات الجديدة. ومسار ينتهي بـ `/` يحذف كل ما يبدأ به.', 'In each layer deal with what was deleted first, and then with the new files. A path that ends with `/` deletes all that begins with it.'), B('اجمع `ever`، وهي كل مسار كان له حجم، ثم `sorted(ever - set(seen))`. وقارن بـ `is None`، فالحجم قد يكون 0.', 'Collect `ever`, which is each path that had a size, and then `sorted(ever - set(seen))`. And compare with `is None`, as a size can be 0.')],
      `def look(layers):
    seen, ever, sent = {}, set(), 0
    for layer in layers:
        for path in [path for path, size in layer.items() if size is None]:
            gone = [name for name in seen if name == path or (path.endswith("/") and name.startswith(path))]
            for name in gone:
                del seen[name]
        for path, size in layer.items():
            if size is not None:
                seen[path] = size
                ever.add(path)
                sent += size
    return seen, sent, sorted(ever - set(seen))`),
    D(B('اكتب `may(what, uid, groups, file)`، حيث `file` هي `(owner, group, mode)` و`what` واحدة من `"read"` و`"write"` و`"run"`. لينكس يختار **فئة واحدة**: صاحب الملف، وإلا المجموعة، وإلا الآخرون، وينظر إلى أرقامها فقط. الرقم 0 يقرأ ويكتب كل شيء، ويشغّل ما فيه حق تشغيل لأي فئة. ثم `problems(uid, groups, files, needs)`: ‏`needs` قاموس من المسار إلى كلمات مثل `"read write"`، فأعط قائمة مرتبة بنصوص مثل `"/data: write"` لكل حق ناقص (بترتيب الكلمات داخل المسار)، و`"/x: missing"` إذا لم يكن المسار في `files`.', 'Write `may(what, uid, groups, file)`, where `file` is `(owner, group, mode)` and `what` is one of `"read"`, `"write"` and `"run"`. Linux picks **one class**: the owner, or else the group, or else the others, and only looks at the bits of that one. The number 0 reads and writes everything, and runs what has a right to run for any class. Then write `problems(uid, groups, files, needs)`: `needs` is a dictionary from a path to words like `"read write"`, so give a list of texts like `"/data: write"` for each right that is missing (paths sorted, and the words in their order), and `"/x: missing"` if the path is not in `files`.'),
      `def may(what, uid, groups, file):
    owner, group, mode = file
    bit = {"read": 4, "write": 2, "run": 1}[what]
    return bool(mode & bit)

def problems(uid, groups, files, needs):
    return []`,
      { test: `assert may("read", 10001, {10001}, (0, 0, 0o644)) and not may("write", 10001, {10001}, (0, 0, 0o644))
assert may("write", 10001, {10001}, (10001, 0, 0o600)) and may("write", 5, {7, 9}, (0, 9, 0o020)) and not may("read", 5, {7}, (0, 9, 0o640))
assert may("read", 5, {5}, (5, 5, 0o077)) is False, "the owner has nothing here, though all others have everything"
assert may("run", 6, {5}, (5, 5, 0o604)) is False and may("read", 6, {5}, (5, 5, 0o604)) is False, "the class of the group, and not that of the others"
assert may("write", 0, {0}, (5, 5, 0o000)) is True and may("run", 0, {0}, (5, 5, 0o644)) is False and may("run", 0, {0}, (5, 5, 0o010)) is True
F = {"/app": (0, 0, 0o755), "/data": (0, 0, 0o755), "/key": (0, 0, 0o600)}
N = {"/key": "read", "/data": "read write", "/app": "read run", "/tmp": "write"}
assert problems(10001, {10001}, F, N) == ["/data: write", "/key: read", "/tmp: missing"], problems(10001, {10001}, F, N)
assert problems(0, {0}, F, N) == ["/tmp: missing"] and problems(10001, set(), F | {"/data": (10001, 0, 0o700)}, {"/data": "write read"}) == []
assert problems(7, set(), {"/x": (1, 1, 0)}, {"/x": "write read run"}) == ["/x: write", "/x: read", "/x: run"]` },
      [B('الفئة: `shift = 6 if uid == owner else 3 if group in groups else 0`، ثم `mode >> shift & bit`.', 'The class: `shift = 6 if uid == owner else 3 if group in groups else 0`, and then `mode >> shift & bit`.'), B('الرقم 0 أولاً: `return what != "run" or bool(mode & 0o111)`.', 'The number 0 first: `return what != "run" or bool(mode & 0o111)`.')],
      `def may(what, uid, groups, file):
    owner, group, mode = file
    if uid == 0:
        return what != "run" or bool(mode & 0o111)
    shift = 6 if uid == owner else 3 if group in groups else 0
    return bool(mode >> shift & {"read": 4, "write": 2, "run": 1}[what])

def problems(uid, groups, files, needs):
    found = []
    for path, words in sorted(needs.items()):
        if path not in files:
            found.append(f"{path}: missing")
        else:
            found += [f"{path}: {word}" for word in words.split() if not may(word, uid, groups, files[path])]
    return found`),
    D(B('اكتب `pin(dockerfile, digests)`: أضف `@sha256:…` من `digests` إلى كل صورة من الخارج في أسطر `FROM` و`COPY --from=`. لا تلمس: اسم مرحلة سابقة، و`scratch`، ورقم مرحلة (`--from=0`)، وصورة فيها بصمة من قبل. وصورة بلا اسم إصدار تعني `:latest` عند البحث في `digests`، لكن النص نفسه لا يتغير إلا بالبصمة. صورة غير موجودة في `digests`: ‏`KeyError`. وكل ما بقي، حتى المسافات، يبقى كما هو.', 'Write `pin(dockerfile, digests)`: add the `@sha256:…` from `digests` to each image from outside in lines with `FROM` and `COPY --from=`. Do not touch the name of an earlier stage, `scratch`, the number of a stage (`--from=0`), or an image that has a fingerprint already. An image without a tag means `:latest` when you look into `digests`, but the text itself only gets the fingerprint. An image that is not in `digests` is a `KeyError`. All the rest, even the spaces, stays as it is.'),
      `def pin(dockerfile, digests):
    for name, digest in digests.items():
        dockerfile = dockerfile.replace(name, name + "@" + digest)
    return dockerfile`,
      { test: `G = {"python:3.14": "sha256:aa", "python:3.14-slim": "sha256:bb", "uv:0.14": "sha256:cc", "nginx:latest": "sha256:dd", "base:latest": "sha256:ee"}
D = "FROM python:3.14-slim AS base\\n# python:3.14 is large\\nFROM  base AS build\\nCOPY --from=uv:0.14 /uv /bin/\\nRUN echo python:3.14\\nFROM scratch AS empty\\nFROM nginx\\nCOPY --chown=0 --from=build /a /b\\nCOPY --from=0 /x /y\\n"
W = D.replace("FROM python:3.14-slim AS", "FROM python:3.14-slim@sha256:bb AS").replace("--from=uv:0.14", "--from=uv:0.14@sha256:cc").replace("FROM nginx", "FROM nginx@sha256:dd")
assert pin(D, G) == W, pin(D, G)
assert pin(W, {}) == W, "what has a fingerprint is left alone"
assert pin("FROM --platform=linux/amd64 python:3.14\\n", G) == "FROM --platform=linux/amd64 python:3.14@sha256:aa\\n"
try: pin("FROM redis:8", G); raise SystemExit("redis:8 is not known")
except KeyError: pass
assert pin("FROM base\\n", G) == "FROM base@sha256:ee\\n", "here no stage has this name"` },
      [B('`re.sub` مع دالة، ونمطان: `^(FROM\\s+(?:--\\S+\\s+)*)(\\S+)` و`(--from=)(\\S+)` في أسطر COPY.', '`re.sub` with a function, and two patterns: `^(FROM\\s+(?:--\\S+\\s+)*)(\\S+)`, and `(--from=)(\\S+)` in lines with COPY.'), B('الإصدار موجود إذا كانت `:` في آخر جزء بعد `/`. واجمع أسماء المراحل وأنت تمشي سطراً سطراً.', 'There is a tag if a `:` is in the last part after `/`. And collect the names of the stages while you walk line by line.')],
      `import re

def pin(dockerfile, digests):
    stages = {"scratch"}

    def fixed(found):
        before, image = found.groups()
        if image in stages or image.isdigit() or "@" in image:
            return found[0]
        full = image if ":" in image.rsplit("/", 1)[-1] else image + ":latest"
        return f"{before}{image}@{digests[full]}"

    lines = []
    for line in dockerfile.splitlines(keepends=True):
        new = re.sub(r"^(FROM\\s+(?:--\\S+\\s+)*)(\\S+)", fixed, line)
        if line.startswith("COPY"):
            new = re.sub(r"(--from=)(\\S+)", fixed, new)
        if name := re.search(r"^FROM\\s.*\\sAS\\s+(\\S+)", line):
            stages.add(name[1])
        lines.append(new)
    return "".join(lines)`)
  ],
  code: [
    C(B('`Dockerfile`: صغير، وببوابة، وبلا root (القسم `app/main.py` في اليوم الثاني)', '`Dockerfile`: small, with a gate, and without root (the file `app/main.py` comes on day two)'), `# Dockerfile — the desk of the shop.   docker build -t desk .
FROM python:3.14-slim-trixie AS base
WORKDIR /app
ENV PATH="/app/.venv/bin:$PATH" PYTHONUNBUFFERED=1

FROM base AS build
COPY --from=ghcr.io/astral-sh/uv:0.14 /uv /bin/
ENV UV_LINK_MODE=copy UV_COMPILE_BYTECODE=1 UV_PYTHON_DOWNLOADS=never
COPY pyproject.toml uv.lock ./
RUN --mount=type=cache,target=/root/.cache/uv uv sync --locked --no-dev --no-install-project
COPY app ./app

FROM build AS test
RUN --mount=type=cache,target=/root/.cache/uv uv sync --locked --no-install-project
COPY tests ./tests
RUN python -m pytest -q && touch /tests-are-green

FROM base AS final
RUN useradd --uid 10001 --no-create-home app && install -d -o app /data
COPY --from=build /app /app
COPY --from=test /tests-are-green /
USER 10001
VOLUME /data
EXPOSE 8000
HEALTHCHECK --interval=10s --timeout=3s --start-period=20s CMD ["python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/ready', timeout=2)"]
# who am I? At the end, as it is another one for each build
ARG APP_VERSION=dev APP_COMMIT=unknown
ENV APP_VERSION=$APP_VERSION APP_COMMIT=$APP_COMMIT
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--timeout-graceful-shutdown", "20"]`, { show: 1 })
  ],
  words: [
    W('build stage', 'قسم من Dockerfile يبدأ بـ FROM، وقد لا يصل إلى الصورة', 'a part of a Dockerfile that begins with FROM, and may never get into the image', 'The compiler only lives in the first build stage.'),
    W('cache mount', 'مجلد يبقى بين بناء وآخر ولا يدخل الصورة', 'a folder that stays from one build to the next, and never gets into the image', 'With a cache mount, only the new library is downloaded.'),
    W('build context', 'كل الملفات التي تُرسل إلى Docker حين تبني', 'all the files that are sent to Docker when you build', 'Keep `.git` out of the build context.'),
    W('digest', 'بصمة الصورة كلها: المحتوى نفسه، لا اسمه', 'the fingerprint of a whole image: what is in it, and not its name', 'We release by digest, and not by tag.'),
    W('user ID', 'الرقم الذي يعرف به لينكس المستخدم', 'the number by which Linux knows a user', 'The user ID of the app is 10001.'),
    W('base image', 'الصورة التي تبني فوقها', 'the image that you build on', 'The base image gets a security update each month.')
  ],
  read: [
    R('Docker docs: Multi-stage builds', 'https://docs.docker.com/build/building/multi-stage/', 'ابحث عن الفرق بين BuildKit والبناء القديم في المراحل التي لا يحتاج إليها أحد.', 'Look for the difference between BuildKit and the old builder for stages that nobody needs.'),
    R('uv: Using uv in Docker', 'https://docs.astral.sh/uv/guides/integration/docker/', 'اقرأ قسم Optimizations، وقارن كل سطر فيه بالقالب.', 'Read the section Optimizations, and compare each line of it with the template.')
  ],
  challenge: B('خذ صورة مشروعك الحالية واكتب أربعة أرقام: حجمها، ووقت البناء الأول، ووقت البناء بعد تغيير سطر في الكود، وما يعرضه `docker history` من أسرار (أرجو أن يكون صفراً). ثم أعد كتابة الملف بمراحل، وبوابة اختبار، ورقم مستخدم، ومجلد بيانات واحد. اكتب الأرقام الأربعة من جديد. وأخيراً اكسر اختباراً، وتأكد أن البناء يقول لا.',
        'Take the present image of your project and write down four numbers: its size, the time of the first build, the time of a build after one line of the code has changed, and how many secrets `docker history` shows (zero, hopefully). Then write the file again with stages, a gate for the tests, a user number, and one folder for data. Write down the four numbers once more. And at the end break a test, and make sure that the build says no.'),
  quiz: [
    Q(B('في Dockerfile مرحلة `test` فيها اختبار أحمر، والبناء نجح. لماذا؟', 'A Dockerfile has a stage `test` with a red test, and the build went well. Why?'), [
      B('لا تحتاج المرحلة الأخيرة إلى شيء منها', 'the last stage needs nothing from it'),
      B('الاختبارات الحمراء تحذير فقط في Docker', 'for Docker, red tests are only a warning'),
      B('حفظ Docker نتيجة خضراء قديمة', 'Docker kept an older, green result in its cache'),
      B('تعمل المراحل بالتوازي، فانتهت قبلها', 'stages run side by side, and it was done before')
    ], B('يبني Docker ما يحتاج إليه الهدف فقط. انسخ ملفاً من `test` إلى `final`، فتصير بوابة.', 'Docker only builds what the target needs. Copy one file from `test` into `final`, and it becomes a gate.')),
    T(B('كم سطراً يُبنى من جديد؟ اكتب ما يطبعه الكود.\n\n```python\nsteps = ["FROM", "COPY uv.lock", "RUN uv sync", "COPY app", "RUN compile"]\nchanged = "COPY app"\nprint(len(steps[steps.index(changed):]))\n```', 'How many lines are built again? Write what the code prints.\n\n```python\nsteps = ["FROM", "COPY uv.lock", "RUN uv sync", "COPY app", "RUN compile"]\nchanged = "COPY app"\nprint(len(steps[steps.index(changed):]))\n```'), ['2'], B('السطر الذي تغيّر وما بعده. المكتبات قبله، فتبقى كما هي.', 'The line that changed, and what comes after it. The libraries come before, so they stay.'), {}, `steps = ["FROM", "COPY uv.lock", "RUN uv sync", "COPY app", "RUN compile"]
changed = "COPY app"
print(len(steps[steps.index(changed):]))`),
    Q(B('نُسخ `.env` إلى الصورة، وحُذف في السطر التالي. أين هو الآن؟', 'An `.env` was copied into the image, and deleted in the next line. Where is it now?'), [
      B('في الطبقة التي نسخته', 'in the layer that copied it'),
      B('لا يوجد في أي مكان', 'nowhere, as it was deleted'),
      B('في مخزن جهاز البناء فقط', 'only in the cache of the machine that built it'),
      B('في مجلد مؤقت داخل الحاوية', 'in a temporary folder of the container')
    ], B('الحذف ورقة جديدة فوق الكومة. كل من عنده الصورة يقرأ ما تحتها، دون أن يشغّلها.', 'Deleting is a new sheet on top of the pile. All who have the image can read what is below it, without running it.')),
    T(B('كم ميغابايت تُرسل؟ اكتب ما يطبعه الكود.\n\n```python\nlayers = [{"python": 120}, {"data.zip": 90}, {"data.zip": 0}]     # the last line deletes it\nprint(sum(size for layer in layers for size in layer.values()))\n```', 'How many megabytes are sent? Write what the code prints.\n\n```python\nlayers = [{"python": 120}, {"data.zip": 90}, {"data.zip": 0}]     # the last line deletes it\nprint(sum(size for layer in layers for size in layer.values()))\n```'), ['210'], B('الحذف في سطر لاحق لا يوفر شيئاً. نزّل واستعمل واحذف في سطر واحد، فتبقى 120.', 'Deleting in a later line saves nothing. Download, use and delete in one line, and it stays at 120.'), {}, `layers = [{"python": 120}, {"data.zip": 90}, {"data.zip": 0}]     # the last line deletes it
print(sum(size for layer in layers for size in layer.values()))`),
    Q(B('البرنامج يعمل بالرقم 10001، و`/data` مجلد من الخادم صاحبه 1000. ما العلاج؟', 'The program runs as 10001, and `/data` is a folder of the server that belongs to 1000. What is the cure?'), [
      B('‏`chown 10001` للمجلد على الخادم', '`chown 10001` for the folder on the server'),
      B('‏`USER root` في آخر سطر من Dockerfile', '`USER root` in the last line of the Dockerfile'),
      B('‏`chmod 777` للمجلد، فيكتب فيه الجميع', '`chmod 777` for the folder, so that all can write'),
      B('مستخدم في الصورة بالاسم نفسه الذي في الخادم', 'a user in the image with the same name as on the server')
    ], B('لينكس يقارن الأرقام. والاسم نفسه برقم آخر لا يغيّر شيئاً، و777 تفتح المجلد لكل برنامج على الخادم.', 'Linux compares numbers. The same name with another number changes nothing, and 777 opens the folder to each program on the server.')),
    T(B('هل ننشر ما اختبرناه؟ اكتب ما يطبعه الكود.\n\n```python\ntags = {"desk:1.4": "sha256:aa"}\ntested = tags["desk:1.4"]\ntags["desk:1.4"] = "sha256:bb"          # somebody has built it once more\nprint(tags["desk:1.4"] == tested)\n```', 'Do we release what we have tested? Write what the code prints.\n\n```python\ntags = {"desk:1.4": "sha256:aa"}\ntested = tags["desk:1.4"]\ntags["desk:1.4"] = "sha256:bb"          # somebody has built it once more\nprint(tags["desk:1.4"] == tested)\n```'), ['False'], B('الاسم بقي، والمحتوى تبدّل. انشر بالبصمة التي اختبرتها.', 'The name stayed, and what is behind it has changed. Release by the fingerprint that you tested.'), { cs: 1 }, `tags = {"desk:1.4": "sha256:aa"}
tested = tags["desk:1.4"]
tags["desk:1.4"] = "sha256:bb"          # somebody has built it once more
print(tags["desk:1.4"] == tested)`),
    Q(B('تحتاج إلى مفتاح أثناء البناء فقط. كيف تعطيه؟', 'You need a key, and only during the build. How do you pass it?'), [
      B('‏`RUN --mount=type=secret`', '`RUN --mount=type=secret`'),
      B('‏`ARG KEY` مع `--build-arg`', '`ARG KEY` with `--build-arg`'),
      B('‏`ENV KEY` ثم `ENV KEY=""`', '`ENV KEY`, and then `ENV KEY=""`'),
      B('‏`COPY .env` ثم `RUN rm .env`', '`COPY .env`, and then `RUN rm .env`')
    ], B('الثلاثة الأخرى تبقى في تاريخ الصورة أو في طبقة منها. والأول موجود أثناء سطر واحد.', 'The other three stay in the history of the image or in one of its layers. The first is only there during one line.')),
    Q(B('ثبّت الفريق الصورة الأساس بالبصمة. ما الذي يجب أن يأتي معها؟', 'The team has fixed the base image by its fingerprint. What has to come with it?'), [
      B('طلب تحديث منتظم نختبره', 'a regular update request that we test'),
      B('‏`latest` كاسم احتياطي', '`latest` as a second name'),
      B('بناء جديد قبل كل نشر', 'a new build before each release'),
      B('لا شيء، فهي الآن آمنة', 'nothing, as it is safe now')
    ], B('البصمة تجمّد الثغرات مع كل ما بقي. التحديث يصير قراراً تراه، لا مفاجأة، لكنه يجب أن يأتي.', 'A fingerprint freezes the holes along with all the rest. The update becomes a decision that you see and no surprise, but it has to come.')),
    O(B('رتّب أسطر Dockerfile، فيكلف تغيير الكود أقل وقت:', 'Put the lines of a Dockerfile in order, so that a change in the code costs the least time.'), [
      B('`FROM python:3.14-slim`', '`FROM python:3.14-slim`'),
      B('`COPY pyproject.toml uv.lock ./`', '`COPY pyproject.toml uv.lock ./`'),
      B('`RUN uv sync --locked --no-install-project`', '`RUN uv sync --locked --no-install-project`'),
      B('`COPY app ./app`', '`COPY app ./app`'),
      B('`ENV APP_COMMIT=$COMMIT`', '`ENV APP_COMMIT=$COMMIT`')
    ], B('من الأندر تغيّراً إلى الأكثر. رقم commit يتغير في كل بناء، فلا يقف شيء بعده.', 'From what rarely changes to what changes often. The commit is another one for each build, so nothing stands after it.'))
  ]
};
