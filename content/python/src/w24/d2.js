// Python week 24, day 2 — several services in one compose file: names and secrets, health that tells the truth, an API and a worker on one database, and a backup that was restored.
// Checked 2026-12-30 with Docker Compose 5.8.1, n8n 2.42.5 and SQLite 3.46 in python:3.14-slim: the messages, the 404 of n8n, the false "healthy" and the restore are from our own runs.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الخدمات معاً: compose', 'The services together: compose'),
  goal: B('تصف مشروعك كله في ملف واحد: الواجهة، والعامل، وn8n، والبيانات. وتعرف بصدق هل يعمل، وتستعيد نسخة احتياطية بيدك قبل أن تحتاجها.',
    'You describe your whole project in one file: the API, the worker, n8n and the data. You know truly whether it works, and you restore a backup by hand before you need it.'),
  learn: [
    L(B('ملف واحد للمشروع كله', 'One file for the whole project'),
      B('عندك واجهة تستقبل الطلبات، وعامل يصنع التقرير، وn8n يرسله إلى الناس. ثلاثة أوامر `docker run` طويلة؟ لا. تكتبها في `compose.yaml` مرة واحدة، ثم:\n\n- `docker compose up -d`: شغّل كل شيء. وإن غيّرت الملف وكررت الأمر، يعيد إنشاء ما تغير وحده.\n- `docker compose ps` و`docker compose logs -f worker`.\n- `docker compose down`: أوقف واحذف الحاويات. **وتبقى البيانات.**\n- `docker compose down -v`: واحذف البيانات أيضاً. حرف واحد!\n\nوفي الملف خمس أفكار:\n\n**1. صورة واحدة لخدمتين.** الواجهة والعامل كود واحد، ويختلف `command` فقط.\n\n**2. الأسماء عناوين.** العامل يصل إلى n8n بـ `http://n8n:5678`، لا بـ `localhost`.\n\n**3. لا `ports` إلا لما يراه الناس.** الخدمات يصل بعضها إلى بعض بلا ذلك. وحين جربنا فتح `localhost:8000` من الجهاز رُفض، وهذا ما نريده: الدخول من باب واحد، غداً.\n\n**4. `volumes`** للبيانات: `data` اسم مكان يديره Docker، ويبقى بعد حذف الحاوية.\n\n**5. `restart: unless-stopped`**: إن سقطت الخدمة أو أُعيد تشغيل الخادم، عادت وحدها.\n\nوالمسافات في YAML جزء من المعنى، كما في بايثون. وافحص الملف قبل التشغيل بـ `docker compose config -q`: يسكت إن كان سليماً.',
        'You have an API that takes orders, a worker that makes the report, and n8n that sends it to people. Three long `docker run` commands? No. You write them into `compose.yaml` once, and then:\n\n- `docker compose up -d`: start everything. If you change the file and type it again, it makes only what changed anew.\n- `docker compose ps`, and `docker compose logs -f worker`.\n- `docker compose down`: stop and remove the containers. **The data stays.**\n- `docker compose down -v`: remove the data as well. One letter!\n\nThere are five ideas in the file:\n\n**1. One image for two services.** The API and the worker are one code, and only the `command` differs.\n\n**2. Names are addresses.** The worker reaches n8n at `http://n8n:5678`, and not at `localhost`.\n\n**3. No `ports`, except for what people see.** The services reach each other without it. When we tried to open `localhost:8000` from the computer it was refused, and that is what we want: there is one door, and it comes tomorrow.\n\n**4. `volumes`** for the data: `data` is the name of a place that Docker looks after. It stays when the container is removed.\n\n**5. `restart: unless-stopped`**: if the service falls, or the server starts again, it comes back by itself.\n\nSpaces have a meaning in YAML, as in Python. Check the file before you run it with `docker compose config -q`: it says nothing if the file is right.'),
      `services:
  api:
    image: shop:\${VERSION:-dev}
    build: .
    env_file: .env
    volumes:
      - data:/data
    restart: unless-stopped

  worker:
    image: shop:\${VERSION:-dev}                  # the same image, another command
    command: ["python", "-m", "app.worker"]
    env_file: .env
    volumes:
      - data:/data
    restart: unless-stopped

  n8n:
    image: docker.n8n.io/n8nio/n8n:2.42.5
    environment:
      N8N_ENCRYPTION_KEY: \${N8N_ENCRYPTION_KEY:?set it in .env}
      GENERIC_TIMEZONE: Asia/Riyadh
    volumes:
      - n8n:/home/node/.n8n
    restart: unless-stopped

volumes:
  data:
  n8n:`,
      B('كتبت `localhost` في عنوان n8n داخل إعدادات العامل. و`localhost` هناك هو العامل نفسه.', 'You wrote `localhost` as the address of n8n in the settings of the worker. There, `localhost` is the worker itself.'), { show: 1 }),
    L(B('ملف .env والمتغيرات', 'The .env file and the variables'),
      B('الملف `compose.yaml` يدخل Git. و`.env` لا يدخله أبداً. وفي Git تضع `.env.example`: الأسماء نفسها بلا قيم، مع سطر يشرح كيف تُصنع.\n\nو`.env` يُستعمل بطريقتين، وكثيرون يخلطون بينهما:\n\n- **`env_file: .env`**: كل ما فيه يدخل الحاوية.\n- **`${NAME}` في الملف**: compose يضع القيمة في مكانها، قبل التشغيل. ولا تدخل الحاوية إلا إن كتبتها تحت `environment`.\n\nوللطريقة الثانية ثلاثة أشكال:\n\n- `${VERSION}`: إن غابت صارت نصاً فارغاً، مع تحذير.\n- `${VERSION:-dev}`: إن غابت أو كانت فارغة خذ `dev`.\n- `${N8N_ENCRYPTION_KEY:?set it in .env}`: إن غابت **لا تبدأ**. وهذا ما قاله حين نسيناها:\n\n```\nrequired variable N8N_ENCRYPTION_KEY is missing a value: set it in .env\n```\n\nاستعمل الشكل الثالث لكل سر.\n\nوانتبه إلى مفتاح n8n هذا: به يشفّر كلمات السر التي عنده. إن ضاع، فالنسخة الاحتياطية تعود، وكل credential فيها لا يُفتح. احفظه في مدير كلمات السر، **بعيداً عن الخادم**.\n\nو`docker compose config` يطبع الملف بعد وضع القيم، **ومنها الأسرار**. فلا تلصق ناتجه في محادثة أو issue. مع `-q` لا يطبع شيئاً.',
        'The file `compose.yaml` goes into Git. `.env` never does. Into Git goes `.env.example`: the same names without values, and a line that says how to make them.\n\n`.env` is used in two ways, and many people mix them up:\n\n- **`env_file: .env`**: all that is in it goes into the container.\n- **`${NAME}` in the file**: compose puts the value in its place, before the start. It goes into the container only if you write it under `environment`.\n\nThe second way has three forms:\n\n- `${VERSION}`: if it is missing it becomes an empty text, with a warning.\n- `${VERSION:-dev}`: if it is missing or empty, take `dev`.\n- `${N8N_ENCRYPTION_KEY:?set it in .env}`: if it is missing, **do not start**. This is what it said when we forgot it:\n\n```\nrequired variable N8N_ENCRYPTION_KEY is missing a value: set it in .env\n```\n\nUse the third form for every secret.\n\nTake care of this key of n8n: with it, n8n encrypts the passwords that it holds. If it is lost, the backup comes back, and no credential in it can be opened. Keep it in a password manager, **away from the server**.\n\n`docker compose config` prints the file with the values in it, **the secrets too**. So do not paste its output into a chat or an issue. With `-q` it prints nothing.'),
      `# .env.example: copy to .env, fill in, and never commit .env
# a new secret:  python -c "import secrets; print(secrets.token_urlsafe(32))"
SHOP_KEY=
SHOP_WEBHOOK=http://n8n:5678/webhook/shop-report
SHOP_WEBHOOK_KEY=
N8N_ENCRYPTION_KEY=
# on a server: shop.example.com and n8n.example.com, with a DNS record for each
SITE=localhost
N8N_SITE=n8n.localhost`,
      B('غيّرت قيمة في `.env` وكتبت `docker compose restart`. لم يتغير شيء: الحاوية تحتفظ ببيئتها. اكتب `up -d`.', 'You changed a value in `.env`, and typed `docker compose restart`. Nothing changed: the container keeps its environment. Type `up -d`.'), { show: 1 }),
    L(B('صحة لا تكذب', 'Health that does not lie'),
      B('`docker compose ps` يقول `Up`. ومعناه أن البرنامج بدأ ولم يخرج، **لا أنه يعمل**. فتضيف `healthcheck`: أمر يعمل كل 15 ثانية، وإن فشل ثلاث مرات صارت الخدمة `unhealthy`.\n\nومع `docker compose up -d --wait` ينتظر الأمر حتى تصير بخير، ويفشل إن لم تصر. وانتبه: **خدمة بلا فحص يكفيها أن تعمل**. فقد عاد إلينا الأمر، وn8n ما زال يرفض الاتصال لثوان.\n\nوماذا تفحص؟ الواجهة تجيب، وقاعدتها تُفتح. والعامل؟ ليس له عنوان تسأله. فيكتب كل دقيقة **نبضة** (heartbeat) في القاعدة: الوقت الآن. وتنظر الواجهة: هل مرت ثلاث دقائق بلا نبضة؟\n\n**وهنا وقعنا في خطأ حقيقي.** نشرنا نسخة عاملها يفشل فوراً، لنجرب الرجوع. فقالت `/health` إن كل شيء بخير، ونُشرت النسخة المكسورة! لماذا؟ نبضة النسخة **القديمة** كانت من عشرين ثانية فقط.\n\nوالحل كلمة واحدة: تُحفظ النبضة مع **رقم النسخة**، وتبحث الواجهة عن نبضة نسختها هي. بعدها رُفضت النسخة المكسورة، وعاد كل شيء إلى ما قبلها.\n\nالمثال يعيد القصة. والدرس: **اكسر برنامجك عمداً، وانظر هل يلاحظ الفحص.** فحص لم تره يفشل لا تعرف هل يعمل.\n\nو`/health` مفتوحة للجميع، فلا تقل فيها إلا القليل: لا أسماء ملفات، ولا نص الخطأ.',
        '`docker compose ps` says `Up`. That means that the program started and did not end, and **not that it works**. So you add a `healthcheck`: a command that runs every 15 seconds. When it fails three times, the service is `unhealthy`.\n\nWith `docker compose up -d --wait` the command waits until it is well, and fails if it never is. Take care: **for a service without a check, it is enough to run**. The command came back to us while n8n still refused connections for some seconds.\n\nWhat do you check? The API answers, and its database opens. And the worker? It has no address that you could ask. So it writes a **heartbeat** into the database each minute: the time now. The API looks: have three minutes passed without one?\n\n**Here we made a real mistake.** We deployed a version with a worker that fails at once, to try the way back. `/health` said that all was well, and the broken version was in use! Why? The heartbeat of the **old** version was only twenty seconds old.\n\nThe repair is one word: the heartbeat is stored with the **version number**, and the API looks for one of its own version. After that the broken version was refused, and everything went back to the one before.\n\nThe example plays the story again. The lesson: **break your program on purpose, and look whether the check notices.** If you never saw a check fail, you do not know whether it works.\n\n`/health` is open to everybody, so it says little: no names of files, and no text of an error.'),
      `import sqlite3

SILENT = 180                                       # seconds
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE beats (version TEXT PRIMARY KEY, at REAL)")

def beat(version, now):                            # the worker calls this each minute
    db.execute("INSERT INTO beats VALUES (?, ?) ON CONFLICT DO UPDATE SET at = excluded.at", (version, now))

def health_first(now):                             # our first idea: is there any heartbeat?
    at, = db.execute("SELECT MAX(at) FROM beats").fetchone()
    return "ok" if at is not None and now - at < SILENT else "silent"

def health(version, now):                          # the repair: one of my own version
    row = db.execute("SELECT at FROM beats WHERE version = ?", (version,)).fetchone()
    return "ok" if row and now - row[0] < SILENT else "silent"

beat("1.1.0", now=1000)                            # the old version works
# at 1020 we start 1.2.0, and its worker fails before the first heartbeat
print("first idea, at 1030:", health_first(1030))
print("repaired, at 1030:  ", health("1.2.0", 1030))
beat("1.3.0", now=1100)
print("1.3.0, a good one:  ", health("1.3.0", 1130))
print("and after a silence:", health("1.3.0", 1290))`,
      B('جعلت الفحص ينادي n8n وخدمة الدفع أيضاً. تعطلت خدمة الدفع ساعة، فأوقف النظام متجراً سليماً. افحص ما تملكه أنت.', 'You let the check call n8n and the payment service as well. The payment service was down for an hour, and the system took a healthy shop off the air. Check what is yours.'), { run: 1 }),
    L(B('واجهة وعامل على قاعدة واحدة', 'An API and a worker on one database'),
      B('لماذا عامل منفصل؟ لأن الواجهة تجيب في أجزاء من الثانية، والتقرير يحتاج إلى وقت وإلى شبكة. وإن سقط أحدهما يبقى الآخر.\n\nوكلاهما يكتب في ملف SQLite واحد. هذا يعمل جيداً بشرطين: `PRAGMA journal_mode = WAL` فتستمر القراءة أثناء الكتابة، و`timeout=10` فينتظر الكاتب دوره. وكلاهما على الجهاز نفسه. **ومتى PostgreSQL؟** حين تكتب خدمات كثيرة في الوقت نفسه، أو تكون على أكثر من خادم. لا قبل ذلك.\n\nوالعامل يعمل كل دقيقة بقاعدة واحدة: **يمكن أن تعمل الجولة في أي وقت، وأي عدد من المرات، ويُنجز العمل مرة واحدة.** فلا يسأل «هل الساعة السابعة؟» بل: «هل مرت السابعة، وليس عندي تقرير أمس؟». فإن كان الخادم مطفأً في السابعة، يعمل حين يعود.\n\nوإبلاغ n8n خطوة منفصلة: التقرير يُحفظ أولاً، ومعه `told = 0`. ثم يُرسل، ثم يصير 1. وهذا سجل العامل عندنا حين شغّلناه وn8n بلا workflow، ثم أعدنا تشغيل n8n:\n\n```\nWARNING n8n did not take the report: HTTP Error 404: Not Found\nWARNING n8n did not take the report: Connection refused\n```\n\nوفي الجولة التالية أخذه، ولم يضع شيء، ولم يتدخل أحد.\n\nوفي n8n: عقدة Webhook مع `Header Auth`. جربنا طلباً بلا مفتاح فرد 403.',
        'Why a worker of its own? Because the API answers within a fraction of a second, and the report needs time and a network. If one of them falls, the other one stays.\n\nBoth write into one SQLite file. That works well on two conditions: `PRAGMA journal_mode = WAL`, so that reading goes on during a write, and `timeout=10`, so that a writer waits for its turn. Both are on the same computer. **And when PostgreSQL?** When many services write at the same time, or when they are on more than one server. Not before.\n\nThe worker runs each minute by one rule: **a round can run at any time and any number of times, and the work is done once.** So it does not ask “is it seven o\'clock?”, but “is it past seven, and do I have no report for yesterday?” If the server was off at seven, it works when it comes back.\n\nTelling n8n is a step of its own: the report is stored first, with `told = 0`. Then it is sent, and then it becomes 1. This is our log of the worker, when n8n had no workflow yet, and then was started again:\n\n```\nWARNING n8n did not take the report: HTTP Error 404: Not Found\nWARNING n8n did not take the report: Connection refused\n```\n\nIn the next round n8n took it. Nothing was lost, and nobody had to do anything.\n\nIn n8n there is a Webhook node with `Header Auth`. We tried a request without the key, and it answered 403.'),
      `import sqlite3
from datetime import datetime, timedelta

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (day TEXT, total INTEGER);
CREATE TABLE reports (day TEXT PRIMARY KEY, orders INTEGER, total INTEGER, told INTEGER DEFAULT 0);
INSERT INTO orders VALUES ('2027-01-04', 23000), ('2027-01-04', 11550);
""")

def tick(now, send):
    day = (now.date() - timedelta(days=1)).isoformat()
    if now.strftime("%H:%M") >= "07:00":
        db.execute("""INSERT INTO reports (day, orders, total)
                      SELECT ?, COUNT(*), COALESCE(SUM(total), 0) FROM orders WHERE day = ?
                      ON CONFLICT DO NOTHING""", (day, day))
    for day, count, total in db.execute("SELECT day, orders, total FROM reports WHERE told = 0").fetchall():
        try:
            send(f"{day}: {count} orders, {total / 100:.2f} SAR")
        except OSError as error:
            print("  not sent:", error)
            return                                   # the next round tries again
        db.execute("UPDATE reports SET told = 1 WHERE day = ?", (day,))

def down(text):
    raise ConnectionError("n8n is down")

for hour, minute, send in ((6, 59, print), (9, 12, down), (9, 13, print), (9, 14, print)):
    print(f"{hour:02}:{minute:02}")
    tick(datetime(2027, 1, 5, hour, minute), send)`,
      B('أرسلت إلى n8n داخل المعاملة نفسها التي تكتب في القاعدة. تأخر n8n عشرين ثانية، وانتظرت معه كل الطلبات الجديدة.', 'You sent to n8n inside of the transaction that writes to the database. n8n was slow for twenty seconds, and all of the new orders waited with it.'), { run: 1 }),
    L(B('نسخة احتياطية استعدتها بيدك', 'A backup that you have restored'),
      B('نسخ الملف بـ `cp` أثناء الكتابة قد يعطيك نصف معاملة. فاطلبها من SQLite نفسها: `VACUUM INTO` تكتب نسخة كاملة سليمة والبرنامج يعمل. وعندنا أمر واحد:\n\n```\ndocker compose exec -T api python -m app.backup\n/data/backups/shop-2026-12-30-062035.db: 3 orders\n```\n\nوهو يفعل ثلاثة أشياء: ينسخ، **ويفتح النسخة ويفحصها ويعد ما فيها**، ثم يبقي آخر 14. اجعله يعمل كل ليلة من cron الخادم، وقبل كل نشر.\n\n**والنسخة على الخادم نفسه نصف نسخة.** إن ضاع الخادم ضاعت معه. خذها إلى مكان آخر: `docker compose cp api:/data/backups/. ./copies`، ثم إلى جهازك أو إلى تخزين سحابي، كل يوم، بأمر آلي.\n\n**والآن الاستعادة، قبل أن تحتاج إليها.** جربناها: حفظنا نسخة، ومسحنا كل الطلبات، ثم:\n\n1. `docker compose stop api worker`\n2. `docker compose run --rm --no-deps api python -m app.restore /data/backups/…`\n3. `docker compose up -d --wait`\n\nعادت الطلبات الثلاثة، وأخذ كل ذلك **خمس ثوان**. اكتب الرقم الذي تجده أنت في README: صاحب العمل سيسأل «كم نتوقف؟».\n\nولماذا أمر خاص، لا `cp` فوق الملف القديم؟ لأن بجانبه ملف `-wal` فيه كتابات سابقة، وقد يفسد النسخة. ودالة `source.backup(target)` تكتب عبر SQLite، فلا تترك أثراً من القديم.\n\nو`compose` لا يحفظ n8n بهذا: اقرأ الأسبوع 22 في مسار n8n، واحفظ مفتاحه.',
        'Copying the file with `cp` during a write can give you half of a transaction. So ask SQLite for it: `VACUUM INTO` writes a whole, sound copy while the program runs. We have one command:\n\n```\ndocker compose exec -T api python -m app.backup\n/data/backups/shop-2026-12-30-062035.db: 3 orders\n```\n\nIt does three things: it copies, it **opens the copy, checks it and counts what is in it**, and it keeps the last 14. Let the cron of the server run it each night, and run it before each release.\n\n**A copy on the same server is half a copy.** If the server is lost, the copy is lost with it. Take it to another place: `docker compose cp api:/data/backups/. ./copies`, and then to your computer or to a cloud store, each day, with a command that runs by itself.\n\n**Now restore it, before you need it.** We tried it: we made a copy, removed all of the orders, and then:\n\n1. `docker compose stop api worker`\n2. `docker compose run --rm --no-deps api python -m app.restore /data/backups/…`\n3. `docker compose up -d --wait`\n\nThe three orders came back, and all of it took **five seconds**. Write the number that you find into the README: the owner will ask “how long are we closed?”\n\nWhy a command for it, and not a `cp` over the old file? Because next to it there is a file `-wal` with earlier writes, and it can spoil the copy. The function `source.backup(target)` writes through SQLite, and leaves nothing of the old one.\n\nThis does not save n8n: read week 22 of the n8n track, and keep its key.'),
      `import sqlite3
import tempfile
from contextlib import closing
from pathlib import Path

folder = Path(tempfile.mkdtemp())
live, copy = folder / "shop.db", folder / "copy.db"

def count(path):
    with closing(sqlite3.connect(path)) as db:
        return db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]

with closing(sqlite3.connect(live)) as db, db:
    db.execute("CREATE TABLE orders (reference TEXT PRIMARY KEY)")
    db.executemany("INSERT INTO orders VALUES (?)", [("A-1",), ("A-2",), ("A-3",)])

with closing(sqlite3.connect(live)) as db:
    db.execute("VACUUM INTO ?", (str(copy),))                      # the copy
with closing(sqlite3.connect(copy)) as db:
    print("the copy is", db.execute("PRAGMA integrity_check").fetchone()[0], "and has", count(copy))

with closing(sqlite3.connect(live)) as db, db:
    db.execute("DELETE FROM orders")                               # the bad day
print("after the bad day:", count(live))

with closing(sqlite3.connect(copy)) as source, closing(sqlite3.connect(live)) as target:
    source.backup(target)                                          # the way back
print("restored:", count(live))`,
      B('النسخ يعمل كل ليلة منذ سنة، ولم يفتح أحد نسخة. يوم احتجتم إليها كان الملف فارغاً: البرنامج نسخ مجلداً قديماً.', 'The backup ran every night for a year, and nobody ever opened one. On the day when you needed it, the file was empty: it had copied an old folder.'), { run: 1 })
  ],
  practice: [
    P('اكتب `compose.yaml` لمشروعك بخدمتين، وافحصه بـ `docker compose config -q`، ثم شغّله.', 'Write a `compose.yaml` for your project with two services, check it with `docker compose config -q`, and start it.', 'لا يطبع الفحص شيئاً، و`docker compose ps` يعرض الاثنتين.', 'The check prints nothing, and `docker compose ps` shows both.'),
    P('احذف سراً من `.env` وشغّل.', 'Take one secret out of `.env`, and start.', 'يتوقف قبل أن تبدأ أي حاوية، ويذكر الاسم. وإن بدأ فاستعمل `:?`.', 'It stops before any container starts, and names the variable. If it starts, use `:?`.'),
    P('من داخل الواجهة نادِ n8n باسمه: `docker compose exec api python -c "import urllib.request as u; print(u.urlopen(\'http://n8n:5678/healthz\').status)"`.', 'Call n8n by its name from inside the API: `docker compose exec api python -c "import urllib.request as u; print(u.urlopen(\'http://n8n:5678/healthz\').status)"`.', 'الرقم 200. وإن رُفض الاتصال فانتظر: ما زال n8n يبدأ.', 'The number 200. If the connection is refused, wait: n8n is still starting.', '200'),
    P('أوقف العامل وحده بـ `docker compose stop worker`، وانتظر أربع دقائق، وافتح `/health`.', 'Stop only the worker with `docker compose stop worker`, wait for four minutes, and open `/health`.', 'الرمز 503 وكلمة `silent`. فالفحص يلاحظ.', 'The code 503 and the word `silent`. So the check notices.'),
    P('اكتب `docker compose down` ثم `up -d`، واقرأ بياناتك.', 'Type `docker compose down` and then `up -d`, and read your data.', 'كل شيء في مكانه. ولا تجرب `-v` إلا على مشروع تجربة.', 'Everything is in its place. Try `-v` only on a project that is for trying.'),
    P('خذ نسخة، وأفسد البيانات، واستعدها، والساعة في يدك.', 'Make a copy, spoil the data, and restore it with a watch in your hand.', 'رقم بالثواني أو الدقائق تكتبه في README.', 'A number of seconds or minutes, which you write into the README.')
  ],
  drills: [
    D(B('اكتب `fill(text, env)` كما يفعل compose. `${NAME}` تصير القيمة، أو نصاً فارغاً إن غابت. و`${NAME:-default}` تأخذ `default` إن غابت القيمة أو كانت فارغة. و`${NAME:?message}` ترفع `ValueError` فيه الاسم والرسالة إن غابت أو كانت فارغة. و`$$` تصير `$` واحدة.', 'Write `fill(text, env)`, which does what compose does. `${NAME}` becomes the value, or an empty text if it is missing. `${NAME:-default}` takes `default` if the value is missing or empty. `${NAME:?message}` raises a `ValueError` with the name and the message if it is missing or empty. `$$` becomes one `$`.'),
      'def fill(text, env):\n    for name, value in env.items():\n        text = text.replace("${" + name + "}", value)\n    return text\n',
      { test: 'env = {"VERSION": "1.4.0", "EMPTY": "", "SITE": "shop.example.com"}\nassert fill("shop:${VERSION}", env) == "shop:1.4.0"\nassert fill("shop:${VERSION:-dev} ${NONE:-dev} ${EMPTY:-dev}", env) == "shop:1.4.0 dev dev"\nassert fill("[${NONE}][${EMPTY}]", env) == "[][]"\nassert fill("https://${SITE:?set it}/", env) == "https://shop.example.com/"\nfor name in ("KEY", "EMPTY"):\n    try:\n        fill("a ${" + name + ":?set it in .env} b", env)\n    except ValueError as error:\n        assert name in str(error) and "set it in .env" in str(error), error\n    else:\n        raise AssertionError(name + " must stop it")\nassert fill("costs 5$$ and ${VERSION}", env) == "costs 5$ and 1.4.0"\nassert fill("$${VERSION}", env) == "${VERSION}", "two signs protect it"\nassert fill("${NONE:-}", env) == ""' },
      [B('نمط واحد يكفي: `\\$\\$|\\$\\{(\\w+)(?::([-?])([^}]*))?\\}` مع دالة في `re.sub`.', 'One pattern is enough: `\\$\\$|\\$\\{(\\w+)(?::([-?])([^}]*))?\\}`, with a function in `re.sub`.'), B('إن كانت `match[0] == "$$"` فأعد `"$"` أولاً.', 'If `match[0] == "$$"`, return `"$"` first.')],
      'import re\n\nSHAPE = re.compile(r"\\$\\$|\\$\\{(\\w+)(?::([-?])([^}]*))?\\}")\n\n\ndef fill(text, env):\n    def value(match):\n        if match[0] == "$$":\n            return "$"\n        name, kind, extra = match.groups()\n        found = env.get(name, "")\n        if found:\n            return found\n        if kind == "?":\n            raise ValueError(f"required variable {name} is missing a value: {extra}")\n        return extra if kind == "-" else ""\n\n    return SHAPE.sub(value, text)\n'),
    D(B('اكتب `health(database_ok, beats, version, now)` تعيد `(الرمز، قاموس)`. `beats` قاموس من رقم النسخة إلى وقت آخر نبضة بالثواني. إن كانت القاعدة لا تجيب: `503` و`{"status": "down", "database": "no answer"}`. وإلا فانظر إلى نبضة **هذه النسخة**: إن وُجدت ومضى عليها أقل من 180 ثانية: `200` و`{"status": "ok", "worker": "ok"}`، وإلا `503` و`{"status": "down", "worker": "silent"}`.', 'Write `health(database_ok, beats, version, now)`, which returns `(the code, a dictionary)`. `beats` is a dictionary from a version number to the time of its last heartbeat in seconds. If the database does not answer: `503` and `{"status": "down", "database": "no answer"}`. Otherwise look at the heartbeat of **this version**: if there is one, less than 180 seconds old: `200` and `{"status": "ok", "worker": "ok"}`, and if not: `503` and `{"status": "down", "worker": "silent"}`.'),
      'def health(database_ok, beats, version, now):\n    if beats and now - max(beats.values()) < 180:\n        return 200, {"status": "ok", "worker": "ok"}\n    return 503, {"status": "down", "worker": "silent"}\n',
      { test: 'ok = (200, {"status": "ok", "worker": "ok"})\nsilent = (503, {"status": "down", "worker": "silent"})\nassert health(True, {"1.0": 1000}, "1.0", 1100) == ok\nassert health(True, {"1.0": 1000}, "1.1", 1010) == silent, "the heartbeat of the old version does not count"\nassert health(True, {"1.0": 1000, "1.1": 1005}, "1.1", 1184) == ok\nassert health(True, {"1.1": 1000}, "1.1", 1180) == silent\nassert health(True, {}, "1.0", 5) == silent\nassert health(True, {"1.0": 0}, "1.0", 10) == ok, "a time of zero is a time"\nassert health(False, {"1.0": 1000}, "1.0", 1001) == (503, {"status": "down", "database": "no answer"})' },
      [B('`at = beats.get(version)` ثم اسأل `at is not None`، لا `if at`.', '`at = beats.get(version)`, and then ask `at is not None`, and not `if at`.'), B('القاعدة أولاً: إن لم تجب فلا معنى للنبضة.', 'The database first: if it does not answer, the heartbeat means nothing.')],
      'def health(database_ok, beats, version, now):\n    if not database_ok:\n        return 503, {"status": "down", "database": "no answer"}\n    at = beats.get(version)\n    if at is not None and now - at < 180:\n        return 200, {"status": "ok", "worker": "ok"}\n    return 503, {"status": "down", "worker": "silent"}\n'),
    D(B('أي نسخ نحذف؟ اكتب `to_delete(names, today)`. الأسماء مثل `shop-2027-01-05.db`، و`today` من نوع `date`. نبقي كل نسخ آخر 7 أيام (اليوم وستة قبله)، ومن كل شهر أقدم **أول نسخة فيه**. وأي اسم لا يتبع هذا الشكل لا يُحذف أبداً. تعيد الأسماء التي تُحذف مرتبة.', 'Which copies do we delete? Write `to_delete(names, today)`. The names are like `shop-2027-01-05.db`, and `today` is a `date`. We keep all copies of the last 7 days (today and the six before), and of each month **the first copy in it**. A name that does not have this form is never deleted. It returns the names to delete, sorted.'),
      'def to_delete(names, today):\n    return sorted(names)[:-7]\n',
      { test: 'from datetime import date\nt = date(2027, 1, 10)\nn = lambda *days: [f"shop-{d}.db" for d in days]\nassert to_delete(n("2027-01-10", "2027-01-04"), t) == []\nassert to_delete(n("2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"), t) == n("2027-01-02", "2027-01-03")\nassert to_delete(n("2026-12-31", "2026-12-05", "2026-12-20", "2026-11-30"), t) == n("2026-12-20", "2026-12-31")\nassert to_delete(["notes.txt", "shop-old.db", "shop-2026-13-45.db", "shop.db"], t) == [], "leave what you do not know"\nassert to_delete([], t) == []\nnames = n("2027-01-03", "2027-01-01", "2027-01-02")\nto_delete(names, t)\nassert names == n("2027-01-03", "2027-01-01", "2027-01-02")' },
      [B('`date.fromisoformat(text)` ترفع `ValueError` لتاريخ مستحيل. اجعل الدالة التي تقرأ الاسم تعيد `None`.', '`date.fromisoformat(text)` raises a `ValueError` for an impossible date. Let the function that reads a name return `None`.'), B('مر على التواريخ مرتبة، واحفظ في مجموعة كل شهر رأيته: `(day.year, day.month)`.', 'Walk through the dates in order, and keep each month that you saw in a set: `(day.year, day.month)`.')],
      'from datetime import date, timedelta\n\n\ndef day_of(name):\n    if not (name.startswith("shop-") and name.endswith(".db")):\n        return None\n    try:\n        return date.fromisoformat(name[5:-3])\n    except ValueError:\n        return None\n\n\ndef to_delete(names, today):\n    oldest = today - timedelta(days=6)\n    months, out = set(), []\n    for day, name in sorted((day_of(name), name) for name in names if day_of(name)):\n        first = (day.year, day.month) not in months\n        months.add((day.year, day.month))\n        if day < oldest and not first:\n            out.append(name)\n    return out\n'),
    D(B('ما المفتوح للعالم؟ اكتب `open_ports(services)`. `services` قاموس من اسم الخدمة إلى قائمة `ports` كما في compose. تعيد قائمة `(الخدمة، المنفذ)` مرتبة لكل منفذ يصل إليه الناس، **ما عدا 80 و443**. الأشكال: `"8000:8000"` مفتوح على منفذ 8000، و`"8080:80"` على 8080، و`"127.0.0.1:5432:5432"` للجهاز وحده، و`"0.0.0.0:9000:9000"` مفتوح، و`"5353:53/udp"` على 5353، و`"3000"` وحده يأخذ منفذاً عشوائياً مفتوحاً: أعد `0`.', 'What is open to the world? Write `open_ports(services)`. `services` is a dictionary from the name of a service to its list of `ports`, as in compose. It returns a sorted list of `(service, port)` for each port that people can reach, **except 80 and 443**. The forms: `"8000:8000"` is open on port 8000, `"8080:80"` on 8080, `"127.0.0.1:5432:5432"` is for the computer only, `"0.0.0.0:9000:9000"` is open, `"5353:53/udp"` is on 5353, and `"3000"` alone gets a random open port: return `0`.'),
      'def open_ports(services):\n    return sorted((name, int(p.split(":")[0])) for name, ports in services.items() for p in ports)\n',
      { test: 's = {"caddy": ["80:80", "443:443", "443:443/udp"], "api": ["8000:8000"], "db": ["127.0.0.1:5432:5432"], "n8n": []}\nassert open_ports(s) == [("api", 8000)], open_ports(s)\nassert open_ports({"db": ["5432:5432"], "web": ["8080:80", "0.0.0.0:9000:9000"]}) == [("db", 5432), ("web", 8080), ("web", 9000)]\nassert open_ports({"dns": ["5353:53/udp"], "x": ["3000"]}) == [("dns", 5353), ("x", 0)]\nassert open_ports({"x": ["127.0.0.1:3000:80"], "y": ["127.0.0.1::80"]}) == []\nassert open_ports({}) == []' },
      [B('احذف `/udp` أولاً بـ `partition("/")`، ثم `split(":")`، وعدد الأجزاء يخبرك بالشكل.', 'Take off `/udp` first with `partition("/")`, and then `split(":")`: the number of parts tells you the form.'), B('مع ثلاثة أجزاء: الأول هو العنوان. وما بدأ بـ `127.` للجهاز وحده.', 'With three parts, the first one is the address. What starts with `127.` is for the computer only.')],
      'def open_ports(services):\n    found = []\n    for name, ports in services.items():\n        for text in ports:\n            parts = text.partition("/")[0].split(":")\n            if len(parts) == 3 and parts[0].startswith("127."):\n                continue\n            port = 0 if len(parts) == 1 else int(parts[-2] or 0)\n            if port not in (80, 443):\n                found.append((name, port))\n    return sorted(found)\n'),
    D(B('بأي ترتيب تبدأ الخدمات؟ اكتب `start_order(needs)`: قاموس من الخدمة إلى قائمة ما تحتاج إليه قبلها. تعيد قائمة **مراحل**: في كل مرحلة الخدمات التي بدأ كل ما تحتاجه من قبل، مرتبة أبجدياً، وتبدأ معاً. وترفع `ValueError` إن احتاجت خدمة إلى اسم غير موجود، أو دارت الحاجات في دائرة.', 'In which order do the services start? Write `start_order(needs)`: a dictionary from a service to the list of what it needs before it. It returns a list of **stages**: in each stage there are the services for which all that they need has started, sorted by name, and they start together. It raises a `ValueError` if a service needs a name that does not exist, or if the needs go round in a circle.'),
      'def start_order(needs):\n    return [[name] for name in sorted(needs, key=lambda n: len(needs[n]))]\n',
      { test: 'n = {"caddy": ["api", "n8n"], "api": ["db"], "worker": ["api"], "n8n": ["db"], "db": []}\nassert start_order(n) == [["db"], ["api", "n8n"], ["caddy", "worker"]], start_order(n)\nassert start_order({"b": [], "a": []}) == [["a", "b"]]\nassert start_order({}) == []\nfor bad in ({"a": ["b"], "b": ["a"]}, {"a": ["a"]}, {"a": ["none"]}, {"x": [], "a": ["b"], "b": ["c"], "c": ["a"]}):\n    try:\n        start_order(bad)\n    except ValueError:\n        continue\n    raise AssertionError(f"{bad} must be refused")\nassert n["caddy"] == ["api", "n8n"], "do not change what you were given"' },
      [B('مجموعة `started`. في كل دورة خذ كل خدمة لم تبدأ و`set(needs[name]) <= started`.', 'A set `started`. In each turn take every service that has not started and has `set(needs[name]) <= started`.'), B('دورة لا تجد شيئاً، وما زال هناك من لم يبدأ: هذه دائرة، أو اسم غير موجود.', 'A turn that finds nothing, while some have not started: that is a circle, or a name that does not exist.')],
      'def start_order(needs):\n    started, stages = set(), []\n    while len(started) < len(needs):\n        stage = sorted(name for name in needs if name not in started and set(needs[name]) <= started)\n        if not stage:\n            raise ValueError(f"these can never start: {sorted(set(needs) - started)}")\n        stages.append(stage)\n        started.update(stage)\n    return stages\n')
  ],
  code: [
    C(B('فحص الصحة في compose، بلا curl', 'A health check in compose, without curl'), `# the slim image has no curl and no wget, so Python asks
  api:
    image: shop:\${VERSION:-dev}
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/health', timeout=3)"]
      interval: 15s          # how often
      timeout: 5s
      retries: 3             # after three failures in a row: unhealthy
      start_period: 20s      # failures do not count while it starts
      start_interval: 2s     # and in this time it asks more often

# then:  docker compose up -d --wait --wait-timeout 90 && echo "it works"`, { show: 1 }),
    C(B('PostgreSQL بدلاً من SQLite: الجزء الذي يتغير', 'PostgreSQL instead of SQLite: the part that changes'), `  db:
    image: postgres:18
    environment:
      POSTGRES_USER: shop
      POSTGRES_DB: shop
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?set it in .env}
    volumes:
      - pg:/var/lib/postgresql      # up to version 17: /var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U shop"]
      interval: 5s
      retries: 10
    restart: unless-stopped         # and no "ports": only the other services need it

  api:
    environment:
      DATABASE_URL: postgresql://shop:\${POSTGRES_PASSWORD}@db:5432/shop
    depends_on:
      db:
        condition: service_healthy  # wait until it answers, and not only until it runs

# a backup:  docker compose exec -T db pg_dump -U shop -Fc shop > shop.dump
# restore:   docker compose exec -T db pg_restore -U shop -d shop --clean --if-exists < shop.dump`, { show: 1 })
  ],
  words: [
    W('docker compose', 'أداة تشغل عدة حاويات من ملف واحد', 'a tool that runs several containers from one file', 'With docker compose, one command starts all.'),
    W('volume', 'مكان للبيانات يبقى بعد حذف الحاوية', 'a place for data that stays when the container is gone', 'The database is on a volume.'),
    W('in the background', 'في الخلفية، دون أن يراه أحد', 'at work, but not in front of you', 'The report is made in the background.'),
    W('worker', 'عامل: برنامج ينجز الأعمال وحده', 'a program that does jobs by itself', 'The worker makes the report at seven.'),
    W('restart policy', 'متى تعود الحاوية وحدها', 'the rule that says when a container starts again', 'The restart policy brings it back after a crash.'),
    W('unhealthy', 'يعمل، ولا يؤدي عمله', 'running, but not doing its job', 'Docker says that the service is unhealthy.')
  ],
  read: [
    R('Docker: Interpolation in a Compose file', 'https://docs.docker.com/reference/compose-file/interpolation/', 'صفحة قصيرة فيها كل أشكال `${NAME}`، وعلامتا `$$`. اقرأها من أولها.', 'A short page with all of the forms of `${NAME}`, and the `$$`. Read it from the top.'),
    R('SQLite: Appropriate Uses For SQLite', 'https://www.sqlite.org/whentouse.html', 'من صانعيها: متى تكفي، ومتى تحتاج إلى خادم قاعدة. اقرأ القسم الثاني.', 'From those who made it: when it is enough, and when you need a database server. Read the second part.')
  ],
  challenge: B('أضف إلى `compose.yaml` خدمة ثالثة من مشاريعك السابقة، لها نبضة خاصة في القاعدة، وتظهر في `/health`. ثم اكسرها عمداً بثلاث طرق (خطأ عند البداية، وخطأ في كل جولة، وتوقف بلا خطأ)، واكتب أي الثلاث لاحظها الفحص.',
    'Add a third service from your earlier projects to `compose.yaml`, with a heartbeat of its own in the database that shows in `/health`. Then break it on purpose in three ways (an error at the start, an error in each round, and a stop without an error), and write down which of the three the check noticed.'),
  quiz: [
    Q(B('العامل وn8n في ملف compose واحد. ما عنوان n8n داخل إعدادات العامل؟', 'The worker and n8n are in one compose file. What is the address of n8n in the settings of the worker?'), [B('`http://n8n:5678`', '`http://n8n:5678`'), B('`http://localhost:5678`', '`http://localhost:5678`'), B('`http://127.0.0.1:5678`', '`http://127.0.0.1:5678`'), B('`http://worker:5678`', '`http://worker:5678`')], B('اسم الخدمة هو عنوانها داخل شبكة compose. و`localhost` داخل العامل هو العامل نفسه، فلا أحد هناك على 5678.', 'The name of a service is its address inside the network of compose. Inside the worker, localhost is the worker itself, and nobody is there on 5678.')),
    Q(B('كتبت `docker compose down`، ثم `up -d`. ماذا حدث للطلبات المحفوظة في volume؟', 'You typed `docker compose down`, and then `up -d`. What happened to the orders on the volume?'), [B('بقيت كما هي', 'They are still there'), B('حُذفت مع الحاويات', 'They were deleted with the containers'), B('انتقلت إلى الصورة', 'They moved into the image'), B('تعود بعد `restart` فقط', 'They come back only after a `restart`')], B('الأمر down يحذف الحاويات والشبكة، ولا يلمس volumes. والذي يحذفها هو down -v، فلا تكتبه على خادم حقيقي.', 'The command down removes the containers and the network, and does not touch volumes. What deletes them is down -v, so never type it on a real server.')),
    Q(B('`docker compose ps` يقول إن العامل `Up 3 days`. ماذا تعرف يقيناً؟', '`docker compose ps` says that the worker is `Up 3 days`. What do you know for sure?'), [B('أنه بدأ ولم يخرج', 'That it started, and has not ended'), B('أنه ينجز عمله كل دقيقة', 'That it does its work each minute'), B('أن السجل بلا أخطاء', 'That there are no errors in the log'), B('أن القاعدة تجيبه', 'That the database answers it')], B('كلمة Up تعني أن البرنامج يعمل فقط. قد يفشل في كل جولة منذ ثلاثة أيام. لذلك يكتب نبضة، ويفحصها /health.', 'The word Up means only that the program is running. It may have failed in every round for three days. That is why it writes a heartbeat, and /health checks it.')),
    Q(B('نشرنا نسخة عاملها مكسور، وقال الفحص إنها بخير. ما السبب الحقيقي؟', 'We deployed a version with a broken worker, and the check said that it was well. What was the real reason?'), [B('نبضة النسخة السابقة ما زالت حديثة', 'The heartbeat of the old version was still fresh'), B('الفحص يعمل مرة كل ساعة', 'The check runs once an hour'), B('Docker لا يفحص الخدمات الخلفية إطلاقاً', 'Docker never checks services in the background'), B('العامل أرسل نبضة ثم سقط', 'The worker sent a heartbeat, and then fell')], B('كانت النبضة بلا رقم نسخة، فاختبأ العامل الميت خلف نبضة من قبله. حفظنا الرقم معها، فظهر الخطأ.', 'The heartbeat had no version number, so the dead worker hid behind the one before it. We stored the number with it, and the fault showed.')),
    Q(B('أي سطر يمنع البداية إن نقص السر؟', 'Which line prevents a start when the secret is missing?'), [B('`${KEY:?set it in .env}`', '`${KEY:?set it in .env}`'), B('`${KEY:-set it in .env}`', '`${KEY:-set it in .env}`'), B('`${KEY}`', '`${KEY}`'), B('`$${KEY}`', '`$${KEY}`')], B('علامة :? توقف الأمر كله وتطبع رسالتك. أما :- فتضع النص مكان السر، ويبدأ البرنامج بمفتاح يعرفه الجميع.', 'The sign :? stops the whole command and prints your message. With :- the text takes the place of the secret, and the program starts with a key that everybody knows.')),
    Q(B('لماذا لا تستعيد النسخة بـ `cp copy.db shop.db` فقط؟', 'Why do you not restore a copy with just `cp copy.db shop.db`?'), [B('ملف `-wal` القديم قد يفسدها', 'The old `-wal` file can spoil it'), B('لأن `cp` لا ينسخ الملفات الكبيرة', 'Because `cp` does not copy large files'), B('النسخة مضغوطة بـ `VACUUM`', 'The copy is packed by `VACUUM`'), B('القاعدة لا تقبل إلا ملفاً باسمها الأول', 'The database accepts only its first name')], B('في -wal كتابات تخص القاعدة القديمة، وقد تُطبق على الجديدة. الدالة backup في sqlite3 تكتب عبر SQLite نفسها، فلا يبقى من القديم شيء.', 'The -wal file has writes that belong to the old database, and they can be applied to the new one. The function backup of sqlite3 writes through SQLite itself, so nothing of the old one is left.')),
    T(B('ما الأمر الذي يفحص `compose.yaml` ولا يطبع الأسرار؟', 'Which command checks `compose.yaml` and does not print the secrets?'), ['docker compose config -q', 'docker compose config --quiet'], B('مع -q يسكت إن كان الملف سليماً. وبدونه يطبع الملف كاملاً وفيه قيم .env.', 'With -q it says nothing if the file is right. Without it, it prints the whole file with the values of .env in it.')),
    T(B('ما اسم الوضع في SQLite الذي يسمح بالقراءة أثناء الكتابة؟ (`PRAGMA journal_mode = …`)', 'What is the name of the mode of SQLite that allows reading during a write? (`PRAGMA journal_mode = …`)'), ['WAL', 'write-ahead log', 'write-ahead logging'], B('هو WAL: الكتابة تذهب أولاً إلى ملف جانبي، فيقرأ الآخرون القاعدة كما كانت. ولذلك ترى ملفاً ينتهي بـ -wal.', 'It is WAL: a write goes to a side file first, so the others read the database as it was. That is why you see a file that ends with -wal.')),
    O(B('رتّب خطوات الاستعادة.', 'Put the steps of a restore in order.'), [B('أوقف الواجهة والعامل', 'Stop the API and the worker'), B('افحص النسخة: `integrity_check`', 'Check the copy: `integrity_check`'), B('اكتبها فوق القاعدة عبر SQLite', 'Write it over the database through SQLite'), B('شغّل، وانتظر حتى تصير بخير', 'Start, and wait until it is healthy'), B('عد الطلبات وقارن', 'Count the orders and compare')], B('أوقف من يكتب أولاً، وافحص قبل أن تلمس القاعدة الحية، ولا تقل «عادت» قبل أن تعد ما فيها.', 'First stop those who write, check before you touch the live database, and do not say “it is back” before you have counted what is in it.'))
  ]
};
