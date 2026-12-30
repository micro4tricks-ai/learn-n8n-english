// Python week 24, day 3 — on a server: the first hour, one door with HTTPS, a release that goes back by itself, changes to a database that has users, and watching from outside.
// Checked 2026-12-30: deploy.sh, the way back, and HTTPS with Caddy 2.10 ran on Docker Desktop with the local certificate of Caddy. No server was rented for this lesson; what concerns one comes from the pages of Docker, Caddy and Ubuntu, and from weeks 21 and 22 of the n8n track.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('على الخادم: HTTPS ونشر يعود وحده', 'On the server: HTTPS, and a release that goes back'),
  goal: B('تنقل مشروعك إلى خادم بباب واحد مشفر، وتنشر نسخة جديدة بأمر واحد يعود وحده إن فشلت، وتعرف بالعطل قبل العميل.',
    'You move your project to a server with one encrypted door, deploy a new version with one command that goes back by itself if it fails, and know about a failure before the customer does.'),
  learn: [
    L(B('الساعة الأولى على الخادم', 'The first hour on a server'),
      B('الخادم (VPS) جهاز لينكس تستأجره بالشهر. ومشروعنا صغير: استعملت الواجهة 39 ميغابايت من الذاكرة، والعامل 13، وCaddy 12. والكبير هو n8n: بين 180 و350. فجهاز بذاكرة 2 غيغابايت يكفي بداية، ثم انظر في `docker stats`.\n\nوفي الساعة الأولى، بهذا الترتيب:\n\n1. **ادخل بمفتاح SSH، لا بكلمة سر**، وجرّب نافذة ثانية قبل أن تغلق الأولى.\n2. مستخدم عادي اسمه `deploy`، وامنع دخول `root` وكلمات السر.\n3. التحديثات الأمنية الآلية (`unattended-upgrades`).\n4. جدار حماية يفتح 22 و80 و443 فقط.\n5. Docker من موقعه الرسمي.\n\n**وفخ يقع فيه كثيرون:** تكتب في compose `"5432:5432"`، والجدار `ufw` لا يسمح بهذا المنفذ، فتظن أنك آمن. وصفحة Docker تقول بوضوح: المنفذ المنشور يمر **قبل** قواعد ufw. فقاعدتك مفتوحة للعالم. لذلك لا تكتب `ports` إلا لـ Caddy، وإن احتجت إلى المنفذ لنفسك فاكتب `127.0.0.1:5432:5432`.\n\nوتفاصيل كل خطوة، مع أوامرها، في مسار n8n: الأسبوع 21، اليوم 4.\n\n**ولنكن صادقين:** لم نستأجر خادماً لهذا الدرس. كل ما في هذا الأسبوع جُرّب على Docker في جهازنا. والملفات نفسها تعمل على الخادم، ويبقى ما يخصه: اسم النطاق، والجدار، والشهادة الحقيقية. جرّب هذه أول مرة على مشروع لا ينتظره أحد.',
        'A server (VPS) is a Linux computer that you rent by the month. Our project is small: the API used 39 MB of memory, the worker 13, and Caddy 12. The big one is n8n, with 180 to 350. So 2 GB of memory are enough to start, and after that you look at `docker stats`.\n\nIn the first hour, in this order:\n\n1. **Log in with an SSH key, and not with a password**, and try a second window before you close the first one.\n2. A normal user with the name `deploy`; no login for `root`, and none with passwords.\n3. Security updates that run by themselves (`unattended-upgrades`).\n4. A firewall that opens only 22, 80 and 443.\n5. Docker, from its own site.\n\n**A trap that catches many people:** you write `"5432:5432"` into compose, and your firewall `ufw` does not allow this port, so you feel safe. The page of Docker says it clearly: a published port passes **before** the rules of ufw. Your database is open to the world. So write `ports` only for Caddy, and if you need a port for yourself, write `127.0.0.1:5432:5432`.\n\nEach step with its commands is in the n8n track: week 21, day 4.\n\n**To be honest:** we did not rent a server for this lesson. All of this week was tried with Docker on our own computer. The same files work on a server, and what belongs to it is left: the domain name, the firewall, and the real certificate. Try these for the first time on a project that nobody is waiting for.'),
      `# on your computer: a key, once
ssh-keygen -t ed25519
ssh-copy-id deploy@203.0.113.10

# on the server: what is open to the world? Ask twice.
sudo ufw status                     # what you allowed
docker ps --format '{{.Names}}  {{.Ports}}'
# good:  shop-caddy-1  0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp
# bad:   shop-db-1     0.0.0.0:5432->5432/tcp     (open, whatever ufw says)

# and ask from outside, from your own computer
curl -m 5 http://203.0.113.10:5432 ; curl -m 5 http://203.0.113.10:8000    # both must fail`,
      B('منعت الدخول بكلمة السر قبل أن تجرب المفتاح، وأغلقت النافذة. الآن لا يدخل أحد، ولا أنت.', 'You turned passwords off before you tried the key, and closed the window. Now nobody can log in, and neither can you.'), { show: 1 }),
    L(B('باب واحد: Caddy', 'One door: Caddy'),
      B('الناس يصلون إلى Caddy وحده. وهو يفك التشفير، وينظر إلى الاسم، ويسلّم الطلب إلى الخدمة الصحيحة. هذا اسمه **reverse proxy**. والملف كله ستة أسطر.\n\nوأجمل ما فيه أنه **يطلب شهادة HTTPS ويجددها وحده**. ويحتاج إلى أربعة أشياء:\n\n1. سجل `A` في DNS يشير بالاسم إلى عنوان خادمك.\n2. المنفذان 80 و443 مفتوحان، ومن الخارج.\n3. الاسم مكتوب في `Caddyfile`.\n4. مكان دائم لبياناته: `caddy:/data`. وبدونه يطلب شهادة جديدة مع كل تشغيل، وللجهة التي تعطيها حد أسبوعي.\n\nفأنشئ سجل DNS **قبل** أن تشغله، وتأكد منه بـ `nslookup shop.example.com`.\n\nوعلى جهازك؟ الاسم `localhost` لا تعطيه أي جهة شهادة، فيصنع Caddy واحدة محلية. جربناها: `curl -k https://localhost/health` رد، و`http://` حُوّل إلى `https://` بالرمز 308. والحرف `-k` يعني «لا تفحص الشهادة»: لجهازك فقط، ولا تكتبه في برنامج أبداً.\n\nويغنيك عن أشياء كثيرة، ولا يغنيك عن المفتاح: `X-API-Key` ما زال لازماً. HTTPS يخفي الكلام في الطريق، ولا يسأل من يتكلم.\n\nوإن كان المشروع لك وحدك (لوحة، أو n8n) فلا تفتحه للعالم أصلاً: نفق SSH أو شبكة خاصة.',
        'People reach only Caddy. It takes off the encryption, looks at the name, and hands the request to the right service. This is called a **reverse proxy**. The whole file has six lines.\n\nThe best of it is that it **asks for a certificate for HTTPS, and renews it, by itself**. It needs four things:\n\n1. An `A` record in the DNS that leads from the name to the address of your server.\n2. The ports 80 and 443 are open, from outside.\n3. The name is in the `Caddyfile`.\n4. A place for its data that stays: `caddy:/data`. Without it, it asks for a new certificate at each start, and the office that gives them has a weekly limit.\n\nSo make the DNS record **before** you start it, and make sure with `nslookup shop.example.com`.\n\nAnd on your own computer? No office gives a certificate for `localhost`, so Caddy makes a local one. We tried it: `curl -k https://localhost/health` answered, and `http://` was sent on to `https://` with the code 308. The `-k` means “do not check the certificate”: only on your own computer, and never in a program.\n\nIt saves you much, but not the key: `X-API-Key` is still needed. HTTPS hides what is said on the way, and does not ask who is speaking.\n\nIf the project is for you alone (a dashboard, or n8n), do not open it to the world at all: use an SSH tunnel or a private network.'),
      `# Caddyfile (next to compose.yaml)
{$SITE} {
	reverse_proxy api:8000
}

{$N8N_SITE} {
	reverse_proxy n8n:5678
}

# compose.yaml: the only service with "ports"
#  caddy:
#    image: caddy:2.10-alpine
#    ports: ["80:80", "443:443"]
#    environment:
#      SITE: \${SITE:-localhost}
#      N8N_SITE: \${N8N_SITE:-n8n.localhost}
#    volumes:
#      - ./Caddyfile:/etc/caddy/Caddyfile:ro
#      - caddy:/data
#    restart: unless-stopped`,
      B('شغّلت Caddy عشرين مرة قبل أن يصل سجل DNS. وصلت إلى الحد، وصار عليك أن تنتظر حتى والاسم صحيح.', 'You started Caddy twenty times before the DNS record was there. You reached the limit, and now you must wait, although the name is right.'), { show: 1 }),
    L(B('نشر يعود وحده', 'A release that goes back by itself'),
      B('النشر أخطر دقيقة في الأسبوع. فلا تكتب أوامره بيدك في كل مرة، بل اكتبها مرة في `deploy.sh`:\n\n1. **النسخة القديمة معروفة**: اسمها في ملف `.deployed`.\n2. الصورة الجديدة جاهزة **قبل** أن نلمس القديمة.\n3. نسخة احتياطية.\n4. شغّل وانتظر حتى يصير الفحص سليماً، 90 ثانية على الأكثر.\n5. نجح؟ اكتب الاسم الجديد. فشل؟ اعرض آخر السجل، **وشغّل القديمة**، واخرج بالرقم 1.\n\nجربناه بنسخة يفشل عاملها عمداً:\n\n```\nworker-1  | RuntimeError: a mistake\n1.2.0 did not become healthy; going back to 1.1.0\n```\n\nعادت القديمة، وأخذ ذلك دقيقة، أغلبها انتظار الفحوص الثلاثة. وقبلها، كما قرأت أمس، نجح النشر المكسور لأن الفحص كان يكذب. **فالرجوع الآلي لا يساوي أكثر من فحصه.**\n\nولماذا رقم لكل نسخة، لا `latest`؟ لأن «ارجع إلى السابقة» يحتاج إلى اسم للسابقة. والصورة القديمة ما زالت على الخادم، فالرجوع ثوان.\n\nوهناك توقف قصير: الحاوية القديمة تتوقف قبل أن تبدأ الجديدة. لمتجر صغير هذا مقبول، ومن ينادي الواجهة يعيد المحاولة (الأسبوع 14). فانشر في ساعة هادئة، ولا تنشر مساء الخميس ثم تغلق جهازك.',
        'A release is the most dangerous minute of the week. So do not type its commands by hand each time. Write them once, into `deploy.sh`:\n\n1. **The old version is known**: its name is in the file `.deployed`.\n2. The new image is ready **before** we touch the old one.\n3. A backup.\n4. Start, and wait until the check is well, for 90 seconds at most.\n5. It worked? Write the new name down. It failed? Show the end of the log, **start the old one**, and leave with the exit code 1.\n\nWe tried it with a version with a worker that fails on purpose:\n\n```\nworker-1  | RuntimeError: a mistake\n1.2.0 did not become healthy; going back to 1.1.0\n```\n\nThe old one came back. It took one minute, most of it waiting for the three checks. Before that, as you read yesterday, the broken release went through, because the check did not tell the truth. **A way back is worth no more than its check.**\n\nWhy a number for each version, and not `latest`? Because “go back to the one before” needs a name for the one before. The old image is still on the server, so going back takes seconds.\n\nThere is a short gap: the old container stops before the new one starts. For a small shop that is fine, and whoever calls the API tries again (week 14). So deploy at a quiet hour, and do not deploy on the last evening of the week and then close your computer.'),
      `#!/bin/sh
# ./deploy.sh 1.4.0      starts this version, and goes back to the one before if it does not become healthy
set -eu
cd "$(dirname "$0")"
new="\${1:?which version? for example: ./deploy.sh 1.4.0}"
old="$(cat .deployed 2>/dev/null || true)"

export VERSION="$new"
image="$(docker compose config --images api | head -n 1)"
docker image inspect "$image" >/dev/null 2>&1 || docker compose pull api || docker compose build api

if [ -n "$old" ]; then
    VERSION="$old" docker compose exec -T api python -m app.backup     # before anything changes
fi

if docker compose up -d --wait --wait-timeout 90; then
    echo "$new" > .deployed
    echo "running: $new"
    exit 0
fi

docker compose logs --tail 20 api worker
if [ -n "$old" ]; then
    echo "$new did not become healthy; going back to $old"
    VERSION="$old" docker compose up -d --wait --wait-timeout 90
fi
exit 1`,
      B('شغّلت `git pull` و`up -d --build` على الخادم. فشل البناء في منتصفه، والكود القديم لم يعد موجوداً لتعود إليه.', 'You ran `git pull` and `up -d --build` on the server. The build failed half way, and the old code was no longer there to go back to.'), { show: 1 }),
    L(B('تغيير جدول فيه بيانات', 'Changing a table that has data in it'),
      B('الكود يعود في دقيقة. والقاعدة؟ إن حذفت النسخة الجديدة عموداً، ثم عدت إلى القديمة، فالقديمة تطلب عموداً لم يعد موجوداً.\n\nفالقاعدة: **النسخة القديمة يجب أن تعمل مع الجدول الجديد.** فتقسم كل تغيير كبير إلى نشرتين أو أكثر:\n\n1. **وسّع**: أضف العمود الجديد، وله قيمة افتراضية. القديمة لا تراه، ولا يزعجها.\n2. انقل: النسخة الجديدة تكتب في الاثنين، وتملأ الصفوف القديمة.\n3. **ضيّق**: بعد أسبوع بلا رجوع، احذف العمود القديم في نشرة وحدها.\n\nفإعادة تسمية عمود ليست سطراً، بل ثلاث نشرات. والمثال يقارن الطريقتين.\n\nوكيف تعرف أي تغيير وصل إلى هذه القاعدة؟ رقم داخلها. في SQLite جاهز: `PRAGMA user_version`. والبرنامج عند بدايته ينفذ ما فوق هذا الرقم بالترتيب، كل واحد في معاملة. (رأيت الفكرة في الأسبوع 19.) وفي مشاريع PostgreSQL تفعل ذلك أداة مثل Alembic، في الأسبوع 30.\n\nوثلاث عادات:\n\n- جرّب التغيير على **نسخة من القاعدة الحقيقية**، لا على قاعدة فارغة. مليون صف يأخذ وقتاً.\n- لا تعدّل خطوة نُفذت. اكتب خطوة جديدة.\n- نسخة احتياطية قبلها. فإن حدث الأسوأ عدت إليها، وتخسر ما دخل بعدها فقط.',
        'Code goes back within a minute. And the database? If the new version removed a column, and you go back to the old one, the old one asks for a column that is not there any more.\n\nSo the rule is: **the old version must work with the new table.** You cut each big change into two releases or more:\n\n1. **Widen**: add the new column, with a default. The old version does not see it, and is not disturbed.\n2. Move: the new version writes into both, and fills the old rows.\n3. **Narrow**: after a week without going back, remove the old column in a release of its own.\n\nSo renaming a column is not one line, but three releases. The example compares the two ways.\n\nHow do you know which change has reached this database? There is a number inside it. SQLite has one ready: `PRAGMA user_version`. At its start the program runs all that is above this number in order, each step in a transaction. (You met the idea in week 19.) In PostgreSQL projects a tool such as Alembic does this, in week 30.\n\nThree habits:\n\n- Try the change on **a copy of the real database**, and not on an empty one. A million rows take time.\n- Never edit a step that has run. Write a new one.\n- Make a backup first. If the worst happens you go back to it, and lose only what came in after it.'),
      `import sqlite3

def fresh():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE orders (reference TEXT PRIMARY KEY, city TEXT)")
    db.execute("INSERT INTO orders VALUES ('A-1', 'Jeddah')")
    db.commit()
    return db

def old_version(db):                                    # the code that we may have to go back to
    db.execute("INSERT INTO orders (reference, city) VALUES ('A-2', 'Riyadh')")
    return db.execute("SELECT reference, city FROM orders").fetchall()

def try_old(name, db):
    try:
        print(name, "-> the old version works:", old_version(db))
    except sqlite3.Error as error:
        print(name, "-> the old version is broken:", error)

STEPS = ["ALTER TABLE orders ADD COLUMN branch TEXT NOT NULL DEFAULT ''",
         "UPDATE orders SET branch = city WHERE branch = ''"]

def migrate(db):
    done = db.execute("PRAGMA user_version").fetchone()[0]
    for number, step in enumerate(STEPS[done:], done + 1):
        with db:
            db.execute("BEGIN")
            db.execute(step)
            db.execute(f"PRAGMA user_version = {number}")
    return db.execute("PRAGMA user_version").fetchone()[0]

db = fresh()
db.execute("ALTER TABLE orders RENAME COLUMN city TO branch")
try_old("renamed", db)

db = fresh()
print("steps done:", migrate(db), "and again:", migrate(db))
try_old("widened", db)`,
      B('غيّرت الجدول بيدك على الخادم «هذه المرة فقط». لا أثر له في Git، والخادم الجديد بعد سنة لا يعمل.', 'You changed the table by hand on the server, “just this once”. There is no trace of it in Git, and the new server a year later does not work.'), { run: 1 }),
    L(B('تعرف قبل العميل', 'You know before the customer does'),
      B('أسوأ طريقة لمعرفة العطل اتصال من العميل. وتحتاج إلى أربعة أسئلة فقط:\n\n**1. هل يجيب من الخارج؟** خدمة على **جهاز آخر** تفتح `/health` كل خمس دقائق وترسل إليك. فالخادم المطفأ لا يرسل تنبيهاً عن نفسه. وقد يكون هذا workflow في n8n على خادم آخر، أو خدمة جاهزة.\n\n**2. هل وصل ما كان يجب أن يصل؟** إن لم يأت تقرير الصباح حتى الثامنة فأنت تعرف. وهذا يكشف عطلاً لا خطأ فيه.\n\n**3. هل يمتلئ القرص؟** السجلات أول سبب. Docker يحفظ سجل الحاوية **بلا حد** ما لم تقل غير ذلك. فاكتب `logging: {driver: local}`: يبقي نحو 100 ميغابايت لكل حاوية ويحذف الأقدم. والثاني الصور القديمة: `docker image ls`، ثم احذف ما لن تعود إليه.\n\n**4. متى تنتهي الشهادة والنطاق؟** Caddy يجدد الشهادة. أما النطاق فيدفعه إنسان، بريده قديم.\n\n**ولا تنبه عند أول فشل.** طلب واحد يضيع في الشبكة، ومن يستيقظ مرتين بلا سبب يغلق التنبيه. مرتان متتاليتان، ورسالة واحدة عند العطل، وواحدة عند العودة وفيها المدة. هذا ما في المثال.\n\nوحين يصل التنبيه، أول ثلاثة أوامر:\n\n- `docker compose ps`\n- `docker compose logs --since 15m`\n- `df -h`\n\nاكتبها في README، لأنك ستقرؤها وأنت نصف نائم.',
        'The worst way to learn about a failure is a call from the customer. You need only four questions:\n\n**1. Does it answer from outside?** A service on **another computer** opens `/health` every five minutes, and writes to you. A server that is off sends no warning about itself. This can be a workflow in n8n on another server, or a service that you subscribe to.\n\n**2. Did what should arrive arrive?** If the morning report is not there by eight, you know. This finds a failure that has no error.\n\n**3. Is the disk getting full?** The logs are the first reason. Docker keeps the log of a container **without a limit**, unless you say otherwise. So write `logging: {driver: local}`: it keeps about 100 MB for each container, and throws the oldest away. The second reason is old images: `docker image ls`, and remove those that you will not go back to.\n\n**4. When do the certificate and the domain end?** Caddy renews the certificate. The domain is paid by a person, with an old mail address.\n\n**Do not warn at the first failure.** One request gets lost in the network, and a person who wakes up twice for nothing turns the warning off. Two in a row, one message when it goes down, and one when it is back, with how long it took. That is what the example does.\n\nWhen the warning comes, the first three commands are:\n\n- `docker compose ps`\n- `docker compose logs --since 15m`\n- `df -h`\n\nWrite them into the README, because you will read them half asleep.'),
      `class Watch:
    """Tells once when it goes down, and once when it is back."""

    def __init__(self, failures=2):
        self.failures, self.bad, self.since, self.told = failures, 0, None, False

    def look(self, minute, ok):
        if ok:
            message = f"BACK after {minute - self.since} minutes" if self.told else None
            self.bad, self.since, self.told = 0, None, False
            return message
        self.bad += 1
        if self.since is None:
            self.since = minute
        if self.bad >= self.failures and not self.told:
            self.told = True
            return f"DOWN since minute {self.since}"
        return None

watch = Watch()
for minute, ok in ((0, True), (5, False), (10, True), (15, False), (20, False), (25, False), (30, True), (35, True)):
    message = watch.look(minute, ok)
    if message:
        print(f"minute {minute}: {message}")`,
      B('وضعت برنامج المراقبة على الخادم نفسه. انقطعت الكهرباء عنه، فسكت الاثنان معاً.', 'You put the program that watches on the same server. The power went off, and both were silent together.'), { run: 1 })
  ],
  practice: [
    P('أضف Caddy إلى `compose.yaml` على جهازك، واكتب `curl -k https://localhost/health`.', 'Add Caddy to your `compose.yaml` on your own computer, and type `curl -k https://localhost/health`.', 'الجواب يصل عبر Caddy، و`http://localhost:8000` لا يفتح.', 'The answer comes through Caddy, and `http://localhost:8000` does not open.'),
    P('انشر `1.0.0` ثم `1.1.0` بـ `deploy.sh`، وغيّر شيئاً صغيراً بينهما.', 'Deploy `1.0.0` and then `1.1.0` with `deploy.sh`, with a small change between them.', '`/health` تعرض الرقم الجديد، و`.deployed` فيه الرقم نفسه.', '`/health` shows the new number, and `.deployed` has the same one.'),
    P('اكسر العامل عمداً، وانشر `1.2.0`.', 'Break the worker on purpose, and deploy `1.2.0`.', 'يعود إلى 1.1.0 وحده، ورقم الخروج 1. وإن قال إنه نجح فالعيب في الفحص.', 'It goes back to 1.1.0 by itself, with the exit code 1. If it says that it worked, the fault is in the check.', '1'),
    P('أضف عموداً إلى جدول عندك بخطوة لها رقم، ثم شغّل النسخة القديمة من برنامجك عليه.', 'Add a column to one of your tables in a step with a number, and then run the old version of your program on it.', 'القديمة تعمل كأن شيئاً لم يكن.', 'The old one works as if nothing had happened.'),
    P('اكتب `docker stats --no-stream` و`docker system df`.', 'Type `docker stats --no-stream` and `docker system df`.', 'كم ذاكرة تحتاج فعلاً؟ وأيهما أكبر على القرص: بياناتك أم الصور؟', 'How much memory do you really need? What is larger on the disk, your data or the images?'),
    P('عندك خادم؟ ادخل نافذتين، وافحص المنافذ من جهازك. وليس عندك؟ اكتب قائمة الساعة الأولى بيدك، فستحتاجها.', 'You have a server? Log in with two windows, and check the ports from your own computer. You have none? Write the list of the first hour by hand; you will need it.', '22 و80 و443 فقط. وكل منفذ آخر يفشل.', 'Only 22, 80 and 443. Every other port fails.')
  ],
  drills: [
    D(B('اكتب `wait_healthy(check, clock, sleep, limit=90, every=5)`. `check()` تعيد `True` أو `False`، وقد ترفع `OSError` ومعناه «ليس بعد». تعيد `True` عند أول نجاح، و`False` إن مرت `limit` ثانية. افحص فوراً أولاً، ولا تنم بعد انتهاء الوقت. `clock()` الثواني الآن، و`sleep(n)` تنتظر.', 'Write `wait_healthy(check, clock, sleep, limit=90, every=5)`. `check()` returns `True` or `False`, and it can raise an `OSError`, which means “not yet”. It returns `True` at the first success, and `False` when `limit` seconds have passed. Check at once first, and do not sleep when the time is over. `clock()` is the seconds now, and `sleep(n)` waits.'),
      'def wait_healthy(check, clock, sleep, limit=90, every=5):\n    for _ in range(limit // every):\n        sleep(every)\n        if check():\n            return True\n    return False\n',
      { test: 'def world(*answers, cost=0):\n    state = {"now": 100, "slept": [], "asked": 0}\n    answers = list(answers)\n    def check():\n        state["now"] += cost\n        state["asked"] += 1\n        a = answers.pop(0) if len(answers) > 1 else answers[0]\n        if isinstance(a, Exception):\n            raise a\n        return a\n    def sleep(n):\n        state["slept"].append(n)\n        state["now"] += n\n    return state, check, (lambda: state["now"]), sleep\ns, *w = world(True)\nassert wait_healthy(*w) is True and s["slept"] == [], "check at once"\ns, *w = world(False, ConnectionRefusedError(), False, True)\nassert wait_healthy(*w) is True and s["slept"] == [5, 5, 5], s\ns, *w = world(False)\nassert wait_healthy(*w, limit=20) is False\nassert s["now"] - 100 <= 20, s\ns, *w = world(False, cost=10)\nassert wait_healthy(*w, limit=30) is False and s["asked"] <= 3, "a slow check takes time too"\ns, *w = world(ValueError("a mistake in the check"))\ntry:\n    wait_healthy(*w)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("only OSError means not yet")' },
      [B('`end = clock() + limit`، ثم حلقة `while True`: افحص، ثم اسأل عن الوقت، ثم نم.', '`end = clock() + limit`, and then a `while True` loop: check, ask for the time, and sleep.'), B('إن كان `clock() + every >= end` فالنوم لن يفيد: أعد `False`.', 'If `clock() + every >= end`, sleeping does not help any more: return `False`.')],
      'def wait_healthy(check, clock, sleep, limit=90, every=5):\n    end = clock() + limit\n    while True:\n        try:\n            if check():\n                return True\n        except OSError:\n            pass\n        if clock() + every >= end:\n            return False\n        sleep(every)\n'),
    D(B('اكتب `deploy(new, old, do)`. الكائن `do` فيه: `prepare(v)` و`backup()` و`start(v)` و`healthy(v)` التي تعيد `True` أو `False`، و`write(v)`. الترتيب: جهّز الجديدة، ثم نسخة احتياطية (إن كانت هناك قديمة)، ثم شغّل، ثم افحص. النجاح: اكتب الاسم وأعد `"running NEW"`. الفشل: شغّل القديمة وافحصها، وأعد `"back to OLD"`، وإن لم تكن سليمة هي أيضاً أو لم توجد فأعد `"DOWN"`. وأي خطأ يُرفع في `prepare` أو `backup` يعني أن القديمة لم تُلمس: أعد `"kept OLD"` (أو `"nothing started"` بلا قديمة).', 'Write `deploy(new, old, do)`. The object `do` has `prepare(v)`, `backup()`, `start(v)`, `healthy(v)`, which returns `True` or `False`, and `write(v)`. The order: prepare the new one, then a backup (if there is an old one), then start, then check. When it works: write the name, and return `"running NEW"`. When it fails: start the old one and check it, and return `"back to OLD"`; if that is not healthy either, or there is none, return `"DOWN"`. Any error raised by `prepare` or `backup` means that the old one was not touched: return `"kept OLD"` (or `"nothing started"` without an old one).'),
      'def deploy(new, old, do):\n    do.backup()\n    do.start(new)\n    do.prepare(new)\n    if do.healthy(new):\n        do.write(new)\n        return f"running {new}"\n    return "DOWN"\n',
      { test: 'class Do:\n    def __init__(self, good=(), broken=()):\n        self.good, self.broken, self.log = good, broken, []\n    def __getattr__(self, name):\n        def act(*args):\n            self.log.append(" ".join([name, *args]))\n            if name in self.broken:\n                raise RuntimeError(name)\n            return args[0] in self.good if name == "healthy" else None\n        return act\nd = Do(good=["2"])\nassert deploy("2", "1", d) == "running 2"\nassert d.log == ["prepare 2", "backup", "start 2", "healthy 2", "write 2"], d.log\nd = Do(good=["1"])\nassert deploy("2", "1", d) == "back to 1"\nassert d.log == ["prepare 2", "backup", "start 2", "healthy 2", "start 1", "healthy 1"], d.log\nassert deploy("2", "1", Do()) == "DOWN"\nd = Do()\nassert deploy("1", None, d) == "DOWN" and "backup" not in d.log, d.log\nfor what in ("prepare", "backup"):\n    d = Do(good=["1", "2"], broken=[what])\n    assert deploy("2", "1", d) == "kept 1", what\n    assert not any(line.startswith("start") for line in d.log), d.log\nassert deploy("1", None, Do(broken=["prepare"])) == "nothing started"\nd = Do(good=["1"])\nassert deploy("1", None, d) == "running 1" and d.log == ["prepare 1", "start 1", "healthy 1", "write 1"]' },
      [B('`try` حول أول سطرين وحدهما: `prepare` و`backup`.', 'A `try` around the first two lines only: `prepare` and `backup`.'), B('`write` تأتي بعد الفحص، لا قبله. وإلا ظن النشر القادم أن المكسورة هي القديمة السليمة.', '`write` comes after the check, and not before. Otherwise the next release believes that the broken one is the good old one.')],
      'def deploy(new, old, do):\n    try:\n        do.prepare(new)\n        if old:\n            do.backup()\n    except Exception:\n        return f"kept {old}" if old else "nothing started"\n    do.start(new)\n    if do.healthy(new):\n        do.write(new)\n        return f"running {new}"\n    if old:\n        do.start(old)\n        if do.healthy(old):\n            return f"back to {old}"\n    return "DOWN"\n'),
    D(B('اكتب `next_version(tags, change)`. `tags` أسماء مثل `"v1.9.0"`، وقد يكون بينها غير ذلك: تجاهله. خذ **أعلى** نسخة (`1.10.0` أعلى من `1.9.0`). و`change` إحدى ثلاث: `"fix"` تزيد الأخير، و`"feature"` تزيد الأوسط وتصفر الأخير، و`"breaking"` تزيد الأول وتصفر ما بعده. وغير ذلك `ValueError`. وبلا أي نسخة أعد `"v1.0.0"`.', 'Write `next_version(tags, change)`. `tags` has names such as `"v1.9.0"`, and maybe others: ignore those. Take the **highest** version (`1.10.0` is higher than `1.9.0`). `change` is one of three: `"fix"` adds to the last number, `"feature"` adds to the middle one and makes the last one zero, `"breaking"` adds to the first one and makes the rest zero. Anything else is a `ValueError`. Without any version, return `"v1.0.0"`.'),
      'def next_version(tags, change):\n    major, minor, patch = max(tags)[1:].split(".")\n    return f"v{major}.{minor}.{int(patch) + 1}"\n',
      { test: 'assert next_version(["v1.9.0", "v1.10.0", "v1.2.7"], "fix") == "v1.10.1"\nassert next_version(["v1.9.3"], "feature") == "v1.10.0"\nassert next_version(["v1.9.3", "v0.99.0"], "breaking") == "v2.0.0"\nassert next_version(["latest", "v2", "v1.0.0-beta", "v1.0.0", "x1.5.0"], "fix") == "v1.0.1"\nassert next_version([], "fix") == next_version(["latest"], "breaking") == "v1.0.0"\nfor tags in (["v1.0.0"], []):\n    try:\n        next_version(tags, "big")\n    except ValueError:\n        continue\n    raise AssertionError("an unknown change must be refused")' },
      [B('حوّل كل اسم إلى tuple من ثلاثة أعداد، فتعمل `max` كما تريد: `(1, 10, 0) > (1, 9, 0)`.', 'Turn each name into a tuple of three numbers, and `max` does what you want: `(1, 10, 0) > (1, 9, 0)`.'), B('`re.fullmatch(r"v(\\d+)\\.(\\d+)\\.(\\d+)", tag)`', '`re.fullmatch(r"v(\\d+)\\.(\\d+)\\.(\\d+)", tag)`')],
      'import re\n\n\ndef next_version(tags, change):\n    if change not in ("fix", "feature", "breaking"):\n        raise ValueError(f"unknown change {change!r}")\n    found = [re.fullmatch(r"v(\\d+)\\.(\\d+)\\.(\\d+)", tag) for tag in tags]\n    versions = [tuple(map(int, match.groups())) for match in found if match]\n    if not versions:\n        return "v1.0.0"\n    major, minor, patch = max(versions)\n    if change == "fix":\n        return f"v{major}.{minor}.{patch + 1}"\n    if change == "feature":\n        return f"v{major}.{minor + 1}.0"\n    return f"v{major + 1}.0.0"\n'),
    D(B('هل نستطيع الرجوع؟ اكتب `can_go_back(before, after)`. كل منهما قاموس: اسم الجدول إلى قاموس من اسم العمود إلى `"required"` (لازم وبلا قيمة افتراضية) أو `"optional"`. النسخة القديمة تعرف `before` فقط، وتقرأ كل أعمدته وتكتب فيها. أعد قائمة مرتبة بالمشكلات: `"orders is gone"`، و`"orders.city is gone"`، و`"orders.branch is required"` لعمود جديد لازم في جدول قديم. والجدول الجديد كله لا يضر. وقائمة فارغة تعني أن الرجوع آمن.', 'Can we go back? Write `can_go_back(before, after)`. Both are dictionaries: from the name of a table to a dictionary from the name of a column to `"required"` (needed, and without a default) or `"optional"`. The old version knows only `before`, and reads and writes all of its columns. Return a sorted list of the problems: `"orders is gone"`, `"orders.city is gone"`, and `"orders.branch is required"` for a new column that is needed in an old table. A table that is all new does no harm. An empty list means that it is safe to go back.'),
      'def can_go_back(before, after):\n    return sorted(f"{table} is gone" for table in before if table not in after)\n',
      { test: 'b = {"orders": {"reference": "required", "city": "optional"}, "reports": {"day": "required"}}\nassert can_go_back(b, b) == []\nassert can_go_back(b, b | {"beats": {"version": "required"}}) == [], "a new table is safe"\nassert can_go_back(b, b | {"orders": {"reference": "required", "city": "optional", "branch": "optional"}}) == []\nassert can_go_back(b, b | {"orders": {"reference": "required", "city": "optional", "branch": "required"}}) == ["orders.branch is required"]\nassert can_go_back(b, b | {"orders": {"reference": "required", "branch": "optional"}}) == ["orders.city is gone"]\nassert can_go_back(b, {"orders": {"reference": "required", "city": "required", "x": "required"}}) == ["orders.x is required", "reports is gone"]\nassert can_go_back({}, b) == []' },
      [B('المجموعات تكفي: `before[table].keys() - after[table].keys()` هي ما ذهب.', 'Sets are enough: `before[table].keys() - after[table].keys()` is what is gone.'), B('والجديد هو العكس، وتأخذ منه اللازم وحده.', 'What is new is the other way round, and of that you take only the required ones.')],
      'def can_go_back(before, after):\n    problems = []\n    for table, columns in before.items():\n        if table not in after:\n            problems.append(f"{table} is gone")\n            continue\n        now = after[table]\n        problems += [f"{table}.{name} is gone" for name in columns if name not in now]\n        problems += [f"{table}.{name} is required" for name, kind in now.items() if name not in columns and kind == "required"]\n    return sorted(problems)\n'),
    D(B('مراقب يجمع. اكتب الصنف `Watch(failures=2)` وفيه `look(name, minute, ok)` تعيد رسالة أو `None`، لكل خدمة وحدها. بعد `failures` من الفشل المتتالي: `"api DOWN since 15"`، مرة واحدة، والدقيقة هي **أول** فشل. وعند العودة بعد رسالة: `"api BACK after 15 min"`. وفيه `down()` تعيد أسماء ما أُعلن أنه متعطل، مرتبة.', 'A watcher for many. Write the class `Watch(failures=2)` with `look(name, minute, ok)`, which returns a message or `None`, for each service on its own. After `failures` failures in a row: `"api DOWN since 15"`, once, and the minute is that of the **first** failure. When it is back after a message: `"api BACK after 15 min"`. There is also `down()`, which returns the names of those that were reported as down, sorted.'),
      'class Watch:\n    def __init__(self, failures=2):\n        self.failures = failures\n        self.bad = 0\n\n    def look(self, name, minute, ok):\n        if ok:\n            self.bad = 0\n            return None\n        self.bad += 1\n        if self.bad >= self.failures:\n            return f"{name} DOWN since {minute}"\n\n    def down(self):\n        return []\n',
      { test: 'w = Watch()\nassert [w.look("api", m, ok) for m, ok in ((0, True), (5, False), (10, True), (15, False))] == [None] * 4\nassert w.down() == []\nassert w.look("n8n", 15, False) is None, "each service on its own"\nassert w.look("api", 20, False) == "api DOWN since 15"\nassert w.look("api", 25, False) is None, "only once"\nassert w.look("n8n", 20, False) == "n8n DOWN since 15"\nassert w.down() == ["api", "n8n"]\nassert w.look("api", 30, True) == "api BACK after 15 min"\nassert w.look("api", 35, True) is None\nassert w.down() == ["n8n"]\none = Watch(failures=1)\nassert one.look("x", 0, False) == "x DOWN since 0"\nassert one.look("x", 3, True) == "x BACK after 3 min", "minute zero is a time"\nthree = Watch(3)\nassert [three.look("y", m, False) for m in (1, 2, 3, 4)] == [None, None, "y DOWN since 1", None]' },
      [B('قاموس `self.bad` من الاسم إلى قائمة دقائق الفشل المتتالية: أولها البداية، وطولها العدد.', 'A dictionary `self.bad`, from the name to the list of the minutes that failed in a row: the first one is the start, and the length is the count.'), B('الرسالة حين يساوي الطول `failures` بالضبط، فلا تتكرر.', 'The message comes when the length is exactly `failures`, so it does not come again.')],
      'class Watch:\n    def __init__(self, failures=2):\n        self.failures, self.bad = failures, {}\n\n    def look(self, name, minute, ok):\n        if ok:\n            minutes = self.bad.pop(name, [])\n            return f"{name} BACK after {minute - minutes[0]} min" if len(minutes) >= self.failures else None\n        minutes = self.bad.setdefault(name, [])\n        minutes.append(minute)\n        return f"{name} DOWN since {minutes[0]}" if len(minutes) == self.failures else None\n\n    def down(self):\n        return sorted(name for name, minutes in self.bad.items() if len(minutes) >= self.failures)\n')
  ],
  code: [
    C(B('أعمال الليل: نسخة، ثم إلى مكان آخر', 'The jobs of the night: a backup, and then to another place'), `# crontab -e   (for the user deploy; the times are those of the server: check with "date")
# 02:10  a copy inside of the volume; 02:20  into the folder copies (mkdir copies), for the other computer to fetch
10 2 * * *  cd /home/deploy/shop && docker compose exec -T api python -m app.backup >> backup.log 2>&1
20 2 * * *  cd /home/deploy/shop && docker compose cp api:/data/backups/. ./copies >> backup.log 2>&1

# on ANOTHER computer, each morning (it fetches, so the server has no key to your archive)
# rsync -a deploy@203.0.113.10:shop/copies/ ./shop-copies/

# once a month: restore the newest copy on your own computer, and count the orders`, { show: 1 }),
    C(B('دفتر الأعطال: أول خمس دقائق', 'The notebook for failures: the first five minutes'), `# RUNBOOK.md

## It does not answer
1. docker compose ps                      what is not "healthy"?
2. docker compose logs --since 15m api worker
3. df -h ; free -h                        is the disk or the memory full?
4. docker compose up -d --wait            starts what is missing; changes nothing that is well
5. ./deploy.sh THE_VERSION_BEFORE         if it began with a release (see .deployed and backup.log)

## The report did not come
1. curl https://SITE/health               "silent" means: the worker
2. docker compose logs --since 2h worker  "n8n did not take" means: n8n; look at its executions

## The data is wrong
1. docker compose stop api worker         first, so that it does not get worse
2. docker compose exec / run ... app.restore /data/backups/NAME      we measured: five seconds

Who to call:            ......
Keys are kept in:       the password manager of the customer
Last restore we tried:  ......`, { show: 1 })
  ],
  words: [
    W('server', 'خادم: جهاز يعمل دائماً ويجيب غيره', 'a computer that is always on and answers others', 'The server is in another city.'),
    W('reverse proxy', 'باب واحد يوزع الطلبات على الخدمات', 'one door that hands requests to the right service', 'The reverse proxy looks at the name.'),
    W('certificate', 'شهادة تثبت أن الموقع هو صاحب الاسم', 'a proof that a site owns its name', 'The certificate ends in two months.'),
    W('firewall', 'جدار حماية يفتح منافذ ويغلق غيرها', 'something that decides which ports are open', 'The firewall opens only three ports.'),
    W('to deploy', 'ينشر نسخة على الخادم', 'to put a new version to work on a server', 'We deploy at a quiet hour.'),
    W('downtime', 'مدة التوقف', 'the time in which it does not work', 'The downtime was one minute.')
  ],
  read: [
    R('Caddy: Automatic HTTPS', 'https://caddyserver.com/docs/automatic-https', 'اقرأ Overview وActivation: ماذا يحتاج، وماذا يفعل مع `localhost`.', 'Read the overview and the activation: what it needs, and what it does with `localhost`.'),
    R('Docker: Packet filtering and firewalls', 'https://docs.docker.com/engine/network/packet-filtering-firewalls/', 'اقرأ قسم Docker and ufw كاملاً، فهو قصير، وقد يحمي قاعدة بياناتك.', 'Read the whole part “Docker and ufw”. It is short, and it may save your database.')
  ],
  challenge: B('اكتب `RUNBOOK.md` لمشروعك، ثم أعطه لشخص آخر مع جهازك، واكسر شيئاً وهو لا ينظر. هل يعيده إلى العمل بالملف وحده؟ كل سؤال يسألك إياه سطر ناقص.',
    'Write a `RUNBOOK.md` for your project. Give it to somebody else together with your computer, and break something while they do not look. Can they repair it with the file alone? Each question that they ask is a missing line.'),
  quiz: [
    Q(B('الجدار `ufw` يسمح بـ 22 و80 و443. وفي compose كتبت `"5432:5432"` للقاعدة. من يصل إليها؟', 'The firewall `ufw` allows 22, 80 and 443. In compose you wrote `"5432:5432"` for the database. Who can reach it?'), [B('كل من على الإنترنت', 'Everybody on the internet'), B('خدمات compose وحدها', 'Only the services of compose'), B('الخادم وحده، والجدار يمنع غيره', 'Only the server; the firewall stops the others'), B('لا أحد حتى تفتح المنفذ في ufw', 'Nobody, until you open the port in ufw')], B('المنافذ المنشورة تمر قبل قواعد ufw، كما تقول صفحة Docker. لا تكتب ports للقاعدة، أو اكتب 127.0.0.1 قبلها.', 'Published ports pass before the rules of ufw, as the page of Docker says. Write no ports for a database, or put 127.0.0.1 before them.')),
    Q(B('ما الذي يحتاجه Caddy ليأخذ شهادة حقيقية؟', 'What does Caddy need to get a real certificate?'), [B('سجل DNS، ومنفذي 80 و443', 'A DNS record, and the ports 80 and 443'), B('ملف شهادة تشتريه كل سنة وتنسخه', 'A certificate file that you buy each year'), B('مفتاح API من المتصفح', 'An API key from the browser'), B('سطر `tls` فيه كلمة سر', 'A line `tls` with a password')], B('الاسم يشير إلى خادمك، والمنفذان مفتوحان من الخارج، والاسم في Caddyfile. ثم يطلبها ويجددها وحده.', 'The name leads to your server, the two ports are open from outside, and the name is in the Caddyfile. Then it asks for it and renews it by itself.')),
    Q(B('لماذا نكتب الاسم الجديد في `.deployed` بعد الفحص لا قبله؟', 'Why do we write the new name into `.deployed` after the check, and not before it?'), [B('كي لا نعود يوماً إلى نسخة مكسورة', 'So that we never go back to a broken version'), B('لأن الملف مقفل أثناء التشغيل', 'Because the file is locked during the start'), B('ليعرف Docker أي صورة يبني', 'So that Docker knows which image to build'), B('ليكون النشر القادم أسرع بقليل من هذا', 'So that the next release is a little quicker than this one')], B('الملف يعني «آخر نسخة رأيناها سليمة». لو كتبته قبل الفحص، صارت المكسورة هي التي يعود إليها النشر القادم.', 'The file means “the last version that we saw healthy”. Written before the check, it would make the broken one the place to go back to next time.')),
    Q(B('تريد أن تسمي العمود `city` باسم `branch` في متجر يعمل. ما أول نشرة؟', 'You want to rename the column `city` to `branch` in a shop that is running. What is the first release?'), [B('أضف `branch` واترك `city`', 'Add `branch`, and leave `city`'), B('سمّه مباشرة بـ `RENAME COLUMN`', 'Rename it at once with `RENAME COLUMN`'), B('احذف `city` وأضف `branch`', 'Remove `city`, and add `branch`'), B('أوقف المتجر يوماً وانقل كل البيانات', 'Close the shop for a day, and move the data')], B('هكذا تعمل النسخة القديمة مع الجدول الجديد، فيبقى الرجوع ممكناً. والحذف في نشرة وحدها بعد أيام.', 'This way the old version works with the new table, and you can still go back. The removal is a release of its own, days later.')),
    Q(B('أين تضع البرنامج الذي يراقب الخادم؟', 'Where do you put the program that watches the server?'), [B('على جهاز آخر', 'On another computer'), B('على الخادم، فهو أسرع', 'On the server, because it is quicker there'), B('داخل حاوية الواجهة', 'Inside the container of the API'), B('في cron الخادم كل دقيقة', 'In the cron of the server, each minute')], B('إن انطفأ الخادم انطفأ كل ما عليه، ومنه المراقب. والعطل الذي لا يخبرك به أحد هو الأطول.', 'If the server goes off, all that is on it goes off too, with the watcher. The failure that nobody tells you about is the longest one.')),
    Q(B('امتلأ القرص، والقاعدة صغيرة. ما أول ما تفحصه في مشروع Docker؟', 'The disk is full, and the database is small. What do you check first in a Docker project?'), [B('السجلات والصور القديمة', 'The logs and the old images'), B('ملفات بايثون في الصورة', 'The Python files in the image'), B('حجم `compose.yaml`', 'The size of `compose.yaml`'), B('عدد المنافذ المفتوحة', 'The number of open ports')], B('السجل الافتراضي بلا حد، وكل نشرة تترك صورة. اكتب logging مع driver: local، واحذف ما لن تعود إليه.', 'The default log has no limit, and each release leaves an image. Write logging with driver: local, and remove those that you will not go back to.')),
    T(B('ما سجل DNS الذي يربط الاسم بعنوان IPv4؟ (حرف واحد)', 'Which DNS record leads from a name to an IPv4 address? (one letter)'), ['A', 'A record'], B('سجل A للعنوان IPv4، وAAAA للعنوان IPv6. أنشئه قبل أن تشغل Caddy، وتأكد منه بـ nslookup.', 'An A record is for an IPv4 address, and AAAA for IPv6. Make it before you start Caddy, and make sure with nslookup.')),
    T(B('أيهما أعلى في الإصدارات: `1.9.0` أم `1.10.0`؟ اكتبه.', 'Which version is higher: `1.9.0` or `1.10.0`? Type it.'), ['1.10.0', 'v1.10.0'], B('كل جزء عدد وحده، و10 أكبر من 9. والنص يقول العكس، لأن الحرف 9 بعد 1. لذلك تحولها إلى أعداد قبل المقارنة.', 'Each part is a number on its own, and 10 is more than 9. As text it is the other way round, because the character 9 comes after 1. So turn them into numbers before you compare.'), null, 'print(max(["1.9.0", "1.10.0"], key=lambda v: tuple(map(int, v.split(".")))))'),
    O(B('رتّب ما يفعله `deploy.sh`.', 'Put what `deploy.sh` does in order.'), [B('يجهز الصورة الجديدة', 'It gets the new image ready'), B('يأخذ نسخة احتياطية', 'It makes a backup'), B('يشغل النسخة الجديدة', 'It starts the new version'), B('ينتظر حتى يصير الفحص سليماً', 'It waits until the check is well'), B('يكتب الرقم في `.deployed`', 'It writes the number into `.deployed`')], B('ما قد يفشل ولا يلمس شيئاً يأتي أولاً: الصورة ثم النسخة. والاسم يُكتب في النهاية، بعد أن رأينا أنها سليمة.', 'What can fail without touching anything comes first: the image, and then the backup. The name is written at the end, after we saw that it is healthy.'))
  ]
};
