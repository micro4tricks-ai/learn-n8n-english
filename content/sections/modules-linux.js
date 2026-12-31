// modules.html: looking after a small Linux server after its first day (type «module», assets/js/modules.js).
// The runnable examples need no server: Python, or Git Bash. Server commands are shown without an output.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'linux', order: 13, kind: 'ls', type: 'module',
  title: T('خادم Linux الصغير بعد اليوم الأول', 'A small Linux server after the first day'),
  nav: T('خادم Linux', 'Linux server'),
  desc: T('أسبوع n8n رقم 21 يعلمك كيف تجهّز الخادم. هذه الوحدة لما بعده: خدمة تعمل دونك، وصلاحيات تفهمها، وسجل تعرف كيف تقرؤه، وقرص لا يمتلئ فجأة. الأمثلة التي لها ناتج تعمل على جهازك دون خادم.',
    'n8n week 21 teaches you how to set the server up. This module is for afterwards: a service that runs without you, permissions you understand, a log you can read, and a disk that does not fill up by surprise. Every example that shows an output runs on your own PC, with no server.'),
  items: [
    C(['كل برنامج يعمل باسم شخص', 'Every program runs as somebody'],
      ['ما يستطيع المخترق أن يلمسه هو ما يستطيع **ذلك المستخدم** أن يلمسه. لذلك:\n\n- لكل شخص حساب، ولكل خدمة حساب خاص بها، بلا كلمة سر وبلا نافذة أوامر.\n- السكربت الذي يعمل وحده يحصل على مستخدم جديد. لا تشغّله بـ `root` ولا باسمك.\n- `sudo` يعطي أشخاصاً محددين أوامر المسؤول، بكلمة سرهم، ويترك سطراً في السجل. عدّل قواعده بـ `visudo` فقط، لأنه يرفض الملف المكسور قبل أن يغلق عليك الباب.\n\nوخدمة تحتاج إلى أمر واحد من أوامر المسؤول تأخذ قاعدة **لذلك الأمر وحده**، لا عضوية في مجموعة `sudo` أو `docker` (وعضوية `docker` تساوي root).',
       'What an intruder can touch is what **that user** can touch. So:\n\n- Each person has an account, and each service has its own, with no password and no shell.\n- A script that runs by itself gets a new user. Do not run it as `root` or as yourself.\n- `sudo` gives named people administrator commands, with their own password, and leaves a line in the log. Change its rules only with `visudo`, because it refuses a broken file before it locks you out.\n\nA service that needs one administrator command gets a rule for **that one command**, not membership of the `sudo` or `docker` group (membership of `docker` equals root).'],
      [{ code: T(R`# مستخدم لخدمة: بلا كلمة سر، وبلا نافذة أوامر، ومجلده /srv/stock
sudo useradd --system --home-dir /srv/stock --create-home --shell /usr/sbin/nologin stockbot
id stockbot
sudo -u stockbot python3 /srv/stock/export.py      # جرّب السكربت باسمه هو`, R`# a user for a service: no password, no shell, and its folder is /srv/stock
sudo useradd --system --home-dir /srv/stock --create-home --shell /usr/sbin/nologin stockbot
id stockbot
sudo -u stockbot python3 /srv/stock/export.py      # try the script as that user`) }]),
    C(['كيف يقرر Linux: مسموح أم مرفوض؟', 'How does Linux decide: allowed or denied?'],
      ['لكل ملف مالك ومجموعة وثلاث خانات: المالك، المجموعة، الآخرون. وفي كل خانة `r` قراءة = 4، و `w` كتابة = 2، و `x` تنفيذ = 1. فالرقم `750` يعني: المالك كل شيء، المجموعة قراءة وتنفيذ، الآخرون لا شيء.\n\nوالمهم: Linux يأخذ **أول خانة تنطبق عليك** ولا ينظر إلى ما بعدها. لذلك المالك مع `044` مرفوض، والغريب مسموح له!\n\nوللمجلد معنى آخر: `r` يعرض الأسماء، و `x` يسمح بالمرور، و `w` يسمح بالإضافة **والحذف**. فحذف ملف يعتمد على **مجلده** لا عليه.\n\n**القاعدة:** عند «permission denied» افحص كل مجلد في الطريق، لا الملف وحده: `namei -l /srv/stock/data/list.csv`.',
       'Every file has an owner, a group and three slots: owner, group, others. In each slot `r` (read) = 4, `w` (write) = 2, `x` (execute) = 1. So `750` means: everything for the owner, read and execute for the group, nothing for others.\n\nThe important part: Linux takes **the first slot that fits you** and does not look further. So with `044` the owner is refused and a stranger is allowed!\n\nFor a folder the letters mean something else: `r` lists the names, `x` lets you pass through, `w` lets you add **and delete**. So deleting a file depends on its **folder**, not on the file.\n\n**The rule:** on «permission denied» check every folder on the way, not only the file: `namei -l /srv/stock/data/list.csv`.'],
      [{ run: 'py', code: R`def letters(mode):
    return "".join(c if mode >> (8 - i) & 1 else "-" for i, c in enumerate("rwxrwxrwx"))

def may_read(mode, is_owner, in_group):
    slot = 6 if is_owner else 3 if in_group else 0       # the first slot that fits, and no other
    return bool(mode >> slot & 4)

for mode in (0o750, 0o600, 0o644, 0o044):
    print(f"{mode:03o} {letters(mode)}  owner:{may_read(mode, True, True)}  group:{may_read(mode, False, True)}  others:{may_read(mode, False, False)}")`, out: '750 rwxr-x---  owner:True  group:True  others:False\n600 rw-------  owner:True  group:False  others:False\n644 rw-r--r--  owner:True  group:True  others:True\n044 ---r--r--  owner:False  group:True  others:True' }]),
    C(['777 ليست حلاً', '777 is never the answer'],
      ['حاوية لا تستطيع الكتابة في مجلد، فيكتب أحدهم `chmod 777` ويعمل كل شيء، ويصبح المجلد مفتوحاً لكل برنامج على الجهاز. السؤال الصحيح: **أي مستخدم يطلب؟** ثم أعطه الملكية: `chown`.\n\nوالحاوية تُحسب مستخدماً **برقمه** لا باسمه. اعرف الرقم من داخلها بـ `docker compose exec app id`، ثم `sudo chown -R 1000:1000 ./data`.\n\nقيم آمنة: الأسرار `600`، والملفات `644`، والمجلدات والبرامج `755` أو `750`. و `umask` يحدد ما يحصل عليه الملف الجديد: يُزيل بتات، ولا يطرح أرقاماً، كما يظهر في السطر الأخير.',
       'A container cannot write to a folder, so somebody types `chmod 777`, everything works, and the folder is open to every program on the machine. The right question is **which user is asking?** Then give that user the ownership: `chown`.\n\nA container counts as a user by its **number**, not its name. Find the number from inside with `docker compose exec app id`, then `sudo chown -R 1000:1000 ./data`.\n\nSafe values: secrets `600`, files `644`, folders and programs `755` or `750`. The `umask` decides what a new file gets: it removes bits, it does not subtract numbers, as the last line shows.'],
      [{ run: 'py', code: R`for mask in (0o022, 0o027, 0o077):
    print(f"umask {mask:03o}: file {0o666 & ~mask:03o}, folder {0o777 & ~mask:03o}   (subtracting would say {0o666 - mask:03o})")`, out: 'umask 022: file 644, folder 755   (subtracting would say 644)\numask 027: file 640, folder 750   (subtracting would say 637)\numask 077: file 600, folder 700   (subtracting would say 567)' }]),
    C(['سكربت يصبح خدمة: systemd', 'A script becomes a service: systemd'],
      ['إذا كان البرنامج يعمل لأنك كتبت أمره في نافذة، فهو ليس في التشغيل الفعلي بعد. ملف نصي صغير يخبر النظام: ماذا يشغّل، وباسم من، وبعد ماذا، وكم ينتظر.\n\nوالمؤقّت (timer) أفضل من `cron` عندما يؤلم التشغيل الفائت أو المكرر: له سجل، ومستخدم، ومهلة، ولا يبدأ نسخة ثانية والأولى تعمل، ومع `Persistent=true` يعوّض ما فات والجهاز مطفأ.\n\nحقيقتان مختلفتان: **enabled** تعني «يبدأ مع الجهاز»، و **active** تعني «يعمل الآن». والأمر `enable --now` يفعل الاثنين. وبعد أي تعديل في الملف: `daemon-reload`.',
       'If a program runs because you typed its command in a window, it is not in production yet. A small text file tells the system what to run, as whom, after what, and how long to wait.\n\nA timer is better than `cron` when a missed or doubled run would hurt: it has a log, a user, a time limit, it does not start a second copy while the first is running, and with `Persistent=true` it makes up for what it missed while the machine was off.\n\nTwo different facts: **enabled** means «starts with the machine», **active** means «is running now». `enable --now` does both. After any change to the file: `daemon-reload`.'],
      [{ code: R`# /etc/systemd/system/stock-export.service
[Unit]
Description=Send the evening stock list
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
User=stockbot
WorkingDirectory=/srv/stock
EnvironmentFile=/etc/stock/export.env
ExecStart=/usr/bin/python3 /srv/stock/export.py
TimeoutStartSec=10min

# /etc/systemd/system/stock-export.timer
[Unit]
Description=Every evening at 21:30

[Timer]
OnCalendar=*-*-* 21:30
Persistent=true

[Install]
WantedBy=timers.target` },
       { code: T(R`sudo systemctl daemon-reload
sudo systemctl start stock-export.service         # جرّبها الآن مرة
sudo systemctl enable --now stock-export.timer    # ثم سلّمها للساعة
systemctl list-timers stock-export.timer          # متى المرة القادمة؟`, R`sudo systemctl daemon-reload
sudo systemctl start stock-export.service         # try it once, now
sudo systemctl enable --now stock-export.timer    # then hand it to the clock
systemctl list-timers stock-export.timer          # when is the next run?`) },
       { run: 'py', code: R`# a daily job at 03:00; the machine was off from 02:30 to 08:00 on day 2
def runs(catches_up):
    done, off = [], (24 + 2.5, 24 + 8)
    for day in range(3):
        due = day * 24 + 3
        if not off[0] <= due < off[1]: done.append(f"day {day + 1} 03:00")
        elif catches_up:               done.append(f"day {day + 1} 08:00")
    return done

print("cron:            ", runs(False))
print("Persistent=true: ", runs(True))`, out: 'cron:             [\'day 1 03:00\', \'day 3 03:00\']\nPersistent=true:  [\'day 1 03:00\', \'day 2 08:00\', \'day 3 03:00\']' }]),
    C(['اقرأ السجل قبل أن تبحث في الإنترنت', 'Read the log before you search the web'],
      ['الخادم كتب ما حدث. الترتيب: **الوقت أولاً، ثم الخدمة**.\n\n- `journalctl -u stock-export --since "1 hour ago"` يجيب عن أغلب الأسئلة.\n- `-f` يتابع مباشرة، و `-b -1` يعرض ما قبل آخر إعادة تشغيل.\n- `journalctl -p err -b` لأخطاء الجهاز كله.\n\n**فخ:** ما يطبعه سكربتك، حتى رسائل الخطأ، يُخزَّن عادة بدرجة info. فإذا أضفت `-p err` إلى خدمتك اختفى خطؤها.\n\nواقرأ **أول** خطأ لا آخره: الباقي نتائج له. المثال يجمع الرسائل المتشابهة بعد حذف الأرقام ويعرض أول ظهور لكل منها.',
       'The server wrote down what happened. The order is: **first the time, then the service**.\n\n- `journalctl -u stock-export --since "1 hour ago"` answers most questions.\n- `-f` follows it live, and `-b -1` shows what came before the last restart.\n- `journalctl -p err -b` is for errors of the whole machine.\n\n**A trap:** what your script prints, error messages included, is normally stored at level info. Add `-p err` for your own service and its error disappears.\n\nAnd read the **first** error, not the last: the others are its results. The example groups similar messages by removing the numbers, and shows when each first appeared.'],
      [{ run: 'py', code: R`import re
log = """21:30:02 db     ERROR no space left on device
21:30:04 api    ERROR cannot save order 1041
21:30:05 api    ERROR cannot save order 1042
21:30:05 proxy  ERROR upstream returned 500 for /orders/1042
21:30:09 api    ERROR cannot save order 1043
21:30:09 proxy  ERROR upstream returned 500 for /orders/1043"""

groups = {}
for line in log.splitlines():
    time, service, text = re.match(r"(\S+) (\w+)\s+ERROR (.+)", line).groups()
    first, count = groups.get((service, re.sub(r"\d+", "N", text)), (time, 0))
    groups[service, re.sub(r"\d+", "N", text)] = (first, count + 1)

for (service, text), (first, count) in sorted(groups.items(), key=lambda g: g[1][0]):
    print(f"{first}  x{count}  {service}: {text}")`, out: '21:30:02  x1  db: no space left on device\n21:30:04  x3  api: cannot save order N\n21:30:05  x2  proxy: upstream returned N for /orders/N' }]),
    C(['القرص يمتلئ بطريقتين، وأحياناً بثالثة', 'A disk fills up in two ways, and sometimes a third'],
      ['1. **المساحة:** `df -h`، ثم انزل وراء المجلد الكبير: `sudo du -xh --max-depth=1 / | sort -h | tail`.\n2. **عدد الملفات:** `df -i`. ملايين الملفات الصغيرة تنهي الأرقام والمساحة ما زالت فارغة.\n3. **ملف محذوف ما زال مفتوحاً:** `df` يقول ممتلئ و `du` لا يجد شيئاً. البرنامج يمسك سجلاً حذفته أنت. اعرفه بـ `sudo lsof +L1` ثم أعد تشغيل تلك الخدمة. لذلك السجل العامل **يُفرَّغ ولا يُحذف**: `sudo truncate -s 0 app.log`.\n\nابدأ بما هو آمن: مخزن الحزم (`apt clean`)، والسجل القديم (`journalctl --vacuum-size=200M`)، والصور غير المستخدمة (`docker image prune`). ولا تلمس ملفات قاعدة البيانات أبداً.\n\n**القاعدة:** أنذر عند 80%، وتحرّك عند 90%. والأفضل من ذلك أن تسأل: **بعد كم يوم؟**',
       '1. **Space:** `df -h`, then follow the big folder down: `sudo du -xh --max-depth=1 / | sort -h | tail`.\n2. **Number of files:** `df -i`. Millions of tiny files use up the entries while the space is still free.\n3. **A deleted file that is still open:** `df` says full and `du` finds nothing. A program is holding a log that you deleted. Find it with `sudo lsof +L1`, then restart that service. That is why a live log is **emptied, not deleted**: `sudo truncate -s 0 app.log`.\n\nStart with what is safe: the package cache (`apt clean`), the old journal (`journalctl --vacuum-size=200M`), unused images (`docker image prune`). Never touch a database’s own files.\n\n**The rule:** warn at 80%, act at 90%. Better still, ask: **in how many days?**'],
      [{ run: 'py', code: R`used = [22.0, 22.6, 23.2, 23.8]                   # GB, one reading a day
disk, act_at = 40, 0.90

per_day = (used[-1] - used[0]) / (len(used) - 1)
days = (disk * act_at - used[-1]) / per_day
print(f"grows {per_day:.1f} GB a day: act in about {days:.0f} days")

for name, space, files in [("web", 41, 38), ("mail", 35, 97), ("db", 92, 3), ("logs", 60, 55)]:
    why = "space" if space >= 90 else "too many files" if files >= 90 else ""
    print(f"{name:5} space {space}%  files {files}%  {'ALARM: ' + why if why else 'quiet'}")`, out: 'grows 0.6 GB a day: act in about 20 days\nweb   space 41%  files 38%  quiet\nmail  space 35%  files 97%  ALARM: too many files\ndb    space 92%  files 3%  ALARM: space\nlogs  space 60%  files 55%  quiet' }]),
    C(['«الخادم بطيء»: أربعة أسباب، وأربعة علاجات', '«The server is slow»: four causes, four cures'],
      ['افتح `top` (أو `htop`)، واقرأ أربعة أرقام:\n\n| ما تراه | السبب | العلاج |\n|---|---|---|\n| `available` قريبة من الصفر، و swap يتحرك باستمرار | الذاكرة | قلّل العمل المتوازي أولاً، ثم فكّر في خادم أكبر |\n| الحِمل (load) أكبر من عدد المعالجات | المعالج | أي برنامج؟ هل يحسب شيئاً يمكن حفظه؟ |\n| `wa` مرتفع | القرص | استعلام بلا فهرس، أو نسخ احتياطي وقت العمل |\n| `st` مرتفع | **جار** على الجهاز نفسه | غيّر الخطة أو المزوّد؛ لن ينفع أي ضبط |\n\n- انظر إلى `available` لا إلى `free`: Linux يستخدم الذاكرة الفارغة مخزناً مؤقتاً ويعيدها عند الحاجة، كما في المثال.\n- الحِمل يُقاس بعدد المعالجات: 2.0 على معالجين يعني ممتلئاً، لا مختنقاً.\n- برنامج اختفى برقم **137** ولا خطأ في سجله: قتله النظام، غالباً لنقص الذاكرة.',
       'Open `top` (or `htop`) and read four numbers:\n\n| What you see | The cause | The cure |\n|---|---|---|\n| `available` near zero, and swap moving all the time | memory | first do less at the same time, then think about a bigger server |\n| the load is above the number of processors | processor | which program? is it working out something that could be kept? |\n| `wa` is high | disk | a query with no index, or a backup during working hours |\n| `st` is high | a **neighbour** on the same machine | change the plan or the provider; no tuning will help |\n\n- Look at `available`, not `free`: Linux uses empty memory as a cache and gives it back when needed, as in the example.\n- Load is judged per processor: 2.0 on two processors means full, not choking.\n- A program that vanished with code **137** and no error in its log was killed by the system, usually for lack of memory.'],
      [{ run: 'py', code: R`# the first lines of /proc/meminfo on a healthy small server
meminfo = """MemTotal:        4015280 kB
MemFree:          162340 kB
MemAvailable:    2310944 kB"""

m = {k: int(v.split()[0]) for k, v in (line.split(":") for line in meminfo.splitlines())}
print(f"free:      {m['MemFree'] / m['MemTotal']:.0%}   <- looks like an emergency")
print(f"available: {m['MemAvailable'] / m['MemTotal']:.0%}  <- the honest number")

for load, cpus in ((2.0, 2), (2.0, 1), (0.6, 4)):
    print(f"load {load} on {cpus} processor(s): {load / cpus:.0%}")`, out: 'free:      4%   <- looks like an emergency\navailable: 58%  <- the honest number\nload 2.0 on 2 processor(s): 100%\nload 2.0 on 1 processor(s): 200%\nload 0.6 on 4 processor(s): 15%' }]),
    C(['ثلاثة مخازن للسجلات، ولكل منها حد', 'Three log stores, each with its own limit'],
      ['أسباب امتلاء القرص تتكرر، وأولها السجلات. وهي ثلاثة مخازن منفصلة، وضبط أحدها لا يضبط الآخر:\n\n1. **ملفات نصية** في `/var/log`: برنامج `logrotate`.\n2. **سجل النظام** (journal): سطر واحد في إعداداته.\n3. **سجلات الحاويات:** حد في ملف compose.\n\n**القاعدة:** من يضيف سجلاً يضيف حدّه معه، في اليوم نفسه.',
       'Disks fill up for the same few reasons, and logs come first. There are three separate stores, and setting one does not set the others:\n\n1. **Text files** in `/var/log`: the program `logrotate`.\n2. **The system’s journal**: one line in its settings.\n3. **Container logs:** a limit in the compose file.\n\n**The rule:** whoever adds a log adds its limit with it, on the same day.'],
      [{ code: R`# 1. /etc/logrotate.d/stock
/var/log/stock/*.log {
    weekly
    rotate 4
    compress
    missingok
    notifempty
    copytruncate
}

# 2. /etc/systemd/journald.conf.d/size.conf   (then: sudo systemctl restart systemd-journald)
[Journal]
SystemMaxUse=300M

# 3. compose.yaml, inside each service
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"` }]),
    C(['التحديث لا يكتمل إلا بإعادة تشغيل', 'An update is not finished until a restart'],
      ['`apt update` يجدّد القائمة، و `apt upgrade` يثبّت. لكن النواة القديمة تبقى في الذاكرة حتى يعاد تشغيل الجهاز، والمكتبة القديمة تبقى حتى تعاد الخدمة. لذلك يقول الفاحص «ما زال مصاباً» بعد أن حدّثت.\n\n- تحديثات الأمان: تلقائية (`unattended-upgrades`).\n- قاعدة البيانات و Docker: بيدك، وبعد snapshot.\n- إعادة تشغيل شهرية في ساعة متفق عليها. ملف `/var/run/reboot-required` يخبرك أن الجهاز ينتظرها.\n- إذا عرض التحديث ملف إعدادات جديداً فقارن، ولا تضغط Enter.\n- كل مستودع تضيفه غريب بصلاحية المسؤول على جهازك.\n\nوإعادة التشغيل الشهرية تختبر شيئاً آخر أيضاً: هل يعود كل شيء **وحده**؟',
       '`apt update` refreshes the list and `apt upgrade` installs. But the old kernel stays in memory until the machine restarts, and an old library stays until its service restarts. That is why a scanner says «still vulnerable» after you updated.\n\n- Security updates: automatic (`unattended-upgrades`).\n- The database and Docker: by hand, after a snapshot.\n- A monthly restart at an agreed hour. The file `/var/run/reboot-required` tells you that the machine is waiting for one.\n- If an update offers a new settings file, compare it; do not just press Enter.\n- Every repository you add is a stranger with administrator rights on your machine.\n\nThe monthly restart also tests something else: does everything come back **by itself**?']),
    C(['قبل أي تغيير: جهّز طريق العودة', 'Before any change: prepare the way back'],
      ['أخطر لحظة هي تعديل الجدار أو SSH: خطأ واحد يقفل عليك الباب. عادتان تكفيان:\n\n1. أبقِ **نافذة ثانية** مفتوحة على الخادم، ولا تغلقها حتى تدخل من نافذة جديدة.\n2. اضبط **تراجعاً تلقائياً**: إن لم تلغه خلال خمس دقائق، يعود كل شيء كما كان. وبعد النجاح ألغه وتأكد من الحالة، وإلا أُطفئ الجدار وأنت لا تدري.\n\nوفي SSH: لكل شخص **ولكل جهاز** مفتاح، فضياع حاسوب يعني حذف سطر واحد. وللوصول إلى خادم ثانٍ اعبر من خلال الأول (`ssh -J`)، ولا تضع عليه مفتاحاً خاصاً أبداً. ورسالة «host key changed» سؤال: هل أعدت أنت بناء الخادم؟ إن لم تفعل، **فتوقف**.',
       'The most dangerous moment is changing the firewall or SSH: one mistake locks you out. Two habits are enough:\n\n1. Keep a **second window** open on the server, and do not close it until you have logged in from a new one.\n2. Set an **automatic undo**: if you do not cancel it within five minutes, everything goes back. When it works, cancel it and check the state, or the firewall goes off without your knowing.\n\nIn SSH: one key per person **and per device**, so a lost laptop means deleting one line. To reach a second server, jump through the first (`ssh -J`), and never store a private key on it. The message «host key changed» is a question: did you rebuild the server? If you did not, **stop**.'],
      [{ code: T(R`# إن لم ألغه، يُطفأ الجدار بعد 5 دقائق وأستطيع الدخول
sudo systemd-run --unit=fw-undo --on-active=5m /usr/sbin/ufw disable
sudo ufw allow OpenSSH && sudo ufw enable
# ادخل من نافذة جديدة. نجحت؟ ألغِ التراجع، وتأكد
sudo systemctl stop fw-undo.timer
sudo ufw status

# ~/.ssh/config على جهازك أنت
Host shop
    HostName 203.0.113.10
    User deploy
    IdentityFile ~/.ssh/shop_laptop
Host shop-db
    HostName 10.0.0.5
    User deploy
    ProxyJump shop`, R`# unless I cancel it, the firewall goes off in 5 minutes and I can get in
sudo systemd-run --unit=fw-undo --on-active=5m /usr/sbin/ufw disable
sudo ufw allow OpenSSH && sudo ufw enable
# log in from a new window. Did it work? Cancel the undo, and check
sudo systemctl stop fw-undo.timer
sudo ufw status

# ~/.ssh/config on your own PC
Host shop
    HostName 203.0.113.10
    User deploy
    IdentityFile ~/.ssh/shop_laptop
Host shop-db
    HostName 10.0.0.5
    User deploy
    ProxyJump shop`) }]),
    C(['سكربت bash يثق به المسؤول', 'A bash script an administrator can trust'],
      ['ثلاثة أشياء صغيرة أفسدت خوادم كثيرة، وكلها في المثال:\n\n1. **الأنبوب يكذب:** `pg_dump | gzip` ينجح حتى لو فشل `pg_dump`، لأن bash ينظر إلى آخر أمر فقط. هكذا تصبح النسخ «ناجحة» وفارغة شهوراً. العلاج `set -o pipefail`.\n2. **متغير بلا اقتباس** ينقسم عند المسافة، فيصبح الاسم الواحد اسمين.\n3. **متغير فارغ قبل `/`:** الأمر `rm -rf "$DIR/cache"` مع `DIR` فارغ يحذف `/cache`. اكتب `${DIR:?}` فيتوقف السكربت بدل ذلك.\n\nابدأ كل سكربت بـ `set -euo pipefail`، وافحصه بـ `bash -n` ثم ShellCheck، وأضف `--dry-run` لما يحذف. وإذا زاد على 50 سطراً أو تعامل مع JSON، فاكتبه بـ Python أو Node.',
       'Three small things have ruined many servers, and all three are in the example:\n\n1. **A pipe lies:** `pg_dump | gzip` succeeds even when `pg_dump` failed, because bash looks only at the last command. That is how backups are «successful» and empty for months. The cure is `set -o pipefail`.\n2. **A variable without quotes** splits at a space, so one name becomes two.\n3. **An empty variable before `/`:** `rm -rf "$DIR/cache"` with an empty `DIR` deletes `/cache`. Write `${DIR:?}` and the script stops instead.\n\nStart every script with `set -euo pipefail`, check it with `bash -n` and then ShellCheck, and add `--dry-run` for anything that deletes. If it grows past 50 lines or deals with JSON, write it in Python or Node.'],
      [{ run: 'bash', code: R`if false | cat; then echo "without pipefail: success, says bash"; fi
set -o pipefail
if false | cat; then echo "success"; else echo "with pipefail:    the failure is seen"; fi

name="stock list.csv"
printf 'no quotes: [%s]\n' $name
printf 'quotes:    [%s]\n' "$name"

DIR=""
echo "danger:    rm -rf $DIR/cache"
( echo "rm -rf ${"$"}{DIR:?}/cache" ) 2>/dev/null || echo "with :?    the script stopped before rm"`, out: 'without pipefail: success, says bash\nwith pipefail:    the failure is seen\nno quotes: [stock]\nno quotes: [list.csv]\nquotes:    [stock list.csv]\ndanger:    rm -rf /cache\nwith :?    the script stopped before rm' }]),
    C(['قِس اليوم الجيد، ولا تنبّه بلا فعل', 'Measure a good day, and send no alert without an action'],
      ['الرقم 70% لا يعني شيئاً إن لم تعرف الرقم في يوم عادي. اكتب مرة: المعالج، والذاكرة، والقرص، وزمن الجواب، في يوم هادئ وفي يوم مزدحم. هذا هو **الأساس** (baseline).\n\nثم افصل بين اثنين: **الاتجاه** يجيب عن «متى يمتلئ القرص؟» ومكانه تقرير أسبوعي. و**التنبيه** يجيب عن «ماذا أفعل الآن؟». والتنبيه الذي لا يفعل أحد شيئاً بعده يُحذف، لأنه يغطي على الحقيقي.\n\nوعند العطل، حتى لو كنت وحدك: ثبّت الخدمة أولاً ثم ابحث عن السبب، **واحفظ السجل قبل إعادة التشغيل**، وأخبر العميل كل نصف ساعة بما تعرفه وبموعد رسالتك التالية.',
       '70% means nothing if you do not know the number on an ordinary day. Write down once: processor, memory, disk and response time, on a quiet day and on a busy one. That is the **baseline**.\n\nThen keep two things apart. A **trend** answers «when is the disk full?» and belongs in a weekly report. An **alert** answers «what do I do now?». An alert after which nobody does anything is deleted, because it hides the real one.\n\nDuring a fault, even when you are alone: first make the service work, then look for the cause; **save the log before you restart**; and every half hour tell the client what you know and when you will write again.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE alerts(kind TEXT, someone_acted INTEGER)")
db.executemany("INSERT INTO alerts VALUES(?, ?)",
               [("disk at 70%", 0)] * 6 + [("site down", 1)] * 2 + [("backup late", 1), ("backup late", 0)])

for kind, sent, acted in db.execute("SELECT kind, count(*), sum(someone_acted) FROM alerts GROUP BY kind ORDER BY kind"):
    share = acted / sent
    print(f"{kind:12} sent {sent}  acted {share:4.0%}  {'keep' if share > 0.5 else 'fix the rule' if share else 'move to the weekly report'}")`, out: 'backup late  sent 2  acted  50%  fix the rule\ndisk at 70%  sent 6  acted   0%  move to the weekly report\nsite down    sent 2  acted 100%  keep' }])
  ],
  mistakes: [
    C(['يعمل اليوم، ويختفي بعد إعادة التشغيل', 'It works today and is gone after a restart'],
      ['شُغّل بـ `start` ولم يُفعَّل بـ `enable`. استخدم `sudo systemctl enable --now NAME`، ثم أعد تشغيل الخادم **مرة واحدة عمداً** لتثبت ذلك.',
       'It was started with `start` and never enabled. Use `sudo systemctl enable --now NAME`, then restart the server **once, on purpose**, to prove it.']),
    C(['عدّلت ملف الخدمة ولم يتغير شيء', 'You edited the service file and nothing changed'],
      ['النظام يحتفظ بالنص القديم. `sudo systemctl daemon-reload` ثم `restart`. والخدمة التي جاءت مع حزمة عدّلها بـ `systemctl edit NAME`، لا في ملفها الأصلي، وإلا ضاع تعديلك مع التحديث.',
       'The system still has the old text. Run `sudo systemctl daemon-reload`, then `restart`. For a service that came with a package use `systemctl edit NAME`, not its original file, or the next update removes your change.']),
    C(['`sudo echo` لا يكتب في ملف محمي', '`sudo echo` does not write to a protected file'],
      ['في `sudo echo x > /etc/app.conf` يعمل `echo` بصلاحية المسؤول، لكن الكتابة `>` تحدث **باسمك أنت**، فتُرفض. اكتب: `echo x | sudo tee /etc/app.conf`.',
       'In `sudo echo x > /etc/app.conf` the `echo` runs as administrator, but the writing, `>`, happens **as you**, so it is refused. Write: `echo x | sudo tee /etc/app.conf`.']),
    C(['`kill -9` لقاعدة البيانات', '`kill -9` on a database'],
      ['`KILL` ينهي البرنامج دون فرصة للحفظ، و `TERM` يطلب منه أن ينهي عمله. أوقف الخدمة بـ `systemctl stop` أو `docker compose stop`، وانتظر، واجعل `-9` آخر حل.',
       '`KILL` ends the program with no chance to save; `TERM` asks it to finish. Stop the service with `systemctl stop` or `docker compose stop`, wait, and keep `-9` for the very last.']),
    C(['نسخة احتياطية للبيانات فقط', 'A backup of the data only'],
      ['ثم احترق الخادم، ولم يعرف أحد كيف كان مضبوطاً. احفظ أيضاً: `/etc`، وملفات compose والخدمات والمؤقتات، والسكربتات، ومفتاح التشفير. والـ snapshot عند المزوّد نفسه طريق سريع للعودة، لا نسخة احتياطية.',
       'Then the server burned down, and nobody knew how it had been set up. Keep these too: `/etc`, compose files, units and timers, scripts, and the encryption key. A snapshot at the same provider is a fast way back, not a backup.'])
  ],
  tasks: [
    K(['المستخدم `stockbot` لا يستطيع قراءة `/srv/stock/data/list.csv`، مع أن الملف `644`. ما الأسباب، وبأي أمر تعرفها؟', 'The user `stockbot` cannot read `/srv/stock/data/list.csv`, although the file is `644`. What are the possible causes, and which command shows them?'],
      ['الملف سليم، فالمشكلة في **الطريق إليه**: أحد المجلدات `/srv` أو `/srv/stock` أو `/srv/stock/data` لا يعطي `x` لهذا المستخدم.\n\n`namei -l /srv/stock/data/list.csv` يعرض صلاحية كل درجة في سطر. ثم أصلح المجلد المسدود وحده: `sudo chown stockbot:stockbot /srv/stock/data`، أو `sudo chmod g+x` إذا كان في المجموعة. وتأكد بـ `sudo -u stockbot cat /srv/stock/data/list.csv`.',
       'The file is fine, so the trouble is **the way to it**: one of the folders `/srv`, `/srv/stock` or `/srv/stock/data` does not give `x` to this user.\n\n`namei -l /srv/stock/data/list.csv` shows the permission of each step on its own line. Then repair only the blocked folder: `sudo chown stockbot:stockbot /srv/stock/data`, or `sudo chmod g+x` if the user is in the group. Confirm with `sudo -u stockbot cat /srv/stock/data/list.csv`.']),
    K(['اكتب بـ Python تدويراً يحتفظ بآخر ثلاثة سجلات فقط، وجرّبه على خمسة أيام.', 'Write a rotation in Python that keeps only the last three logs, and try it over five days.'],
      ['نحرّك من الأقدم إلى الأحدث، وإلا كتبنا فوق ملف لم نحفظه بعد. ثم نفرّغ الملف الحي ولا نحذفه.', 'We move from the oldest to the newest, or we would write over a file that we have not kept yet. Then we empty the live file; we do not delete it.'],
      [{ run: 'py', code: R`import pathlib, shutil, tempfile

def rotate(log, keep):
    for n in range(keep, 0, -1):                         # the oldest first
        older = log.with_name(f"{log.name}.{n}")
        newer = log.with_name(f"{log.name}.{n - 1}") if n > 1 else log
        if newer.exists(): shutil.copy2(newer, older)
    log.write_text("")                                   # emptied, not deleted

with tempfile.TemporaryDirectory() as box:
    log = pathlib.Path(box) / "app.log"
    for day in range(1, 6):
        log.write_text(f"day {day}")
        rotate(log, keep=3)
    for f in sorted(pathlib.Path(box).iterdir()): print(f.name, "->", f.read_text() or "(empty)")`, out: 'app.log -> (empty)\napp.log.1 -> day 5\napp.log.2 -> day 4\napp.log.3 -> day 3' }]),
    K(['الموقع توقف، و `docker inspect` يقول `ExitCode: 137`، والسجل ينتهي في وسط سطر. ماذا حدث؟ وما الخطوات؟', 'The site stopped, `docker inspect` says `ExitCode: 137`, and the log ends in the middle of a line. What happened, and what are the steps?'],
      ['137 = 128 + 9: قُتل البرنامج، ولم يخطئ هو. والسبب الغالب نقص الذاكرة.\n\n1. تأكد: `docker inspect -f "{{.State.OOMKilled}}" NAME`، وسجل النواة في تلك الدقيقة: `journalctl -k --since "..."`.\n2. أعد الخدمة، بعد أن تحفظ السجل.\n3. ما الذي كان يعمل وقتها؟ ملف ضخم في الذاكرة، أو عشرون مهمة معاً؟\n4. العلاج بالترتيب: قلّل المتوازي، ثم عالج الملف على دفعات، ثم زد الذاكرة.\n5. ضع حداً لذاكرة كل حاوية حتى لا يقتل برنامج جاره.',
       '137 = 128 + 9: the program was killed; it did not fail by itself. The usual cause is lack of memory.\n\n1. Confirm: `docker inspect -f "{{.State.OOMKilled}}" NAME`, and the kernel’s log for that minute: `journalctl -k --since "..."`.\n2. Bring the service back, after saving the log.\n3. What was running at the time? A huge file in memory, or twenty jobs at once?\n4. The cure, in order: do less at once, then process the file in parts, then add memory.\n5. Give each container a memory limit, so that one program does not kill its neighbour.']),
    K(['اكتب دليلاً (runbook) من صفحة واحدة: «لم تصل قائمة المساء». ثم أعطه لشخص لا يعرف النظام.', 'Write a one-page runbook: «the evening list did not arrive». Then give it to somebody who does not know the system.'],
      ['كل خطوة فيها ثلاثة أشياء: **الأمر، والنتيجة المتوقعة، وماذا تفعل إذا اختلفت**. مثال:\n\n1. `systemctl list-timers stock-export.timer`: يجب أن ترى موعداً قادماً. إن لم تر شيئاً: `sudo systemctl enable --now stock-export.timer`.\n2. `journalctl -u stock-export -n 50`: السطر الأخير «sent». إذا رأيت خطأ فاقرأ **أول** خطأ، وانتقل إلى الجدول أسفل الصفحة.\n3. شغّلها بيدك: `sudo systemctl start stock-export.service`. آمنة للتكرار؟ اكتب الجواب هنا.\n4. إن لم تنجح خلال 20 دقيقة فاتصل بـ (الاسم والرقم).\n\nكل سؤال يسأله الشخص سطر ناقص. واحفظ الدليل في مكان **غير** الخادم الذي يصفه.',
       'Each step has three things: **the command, the expected result, and what to do if it differs**. For example:\n\n1. `systemctl list-timers stock-export.timer`: you must see a next run. If you see nothing: `sudo systemctl enable --now stock-export.timer`.\n2. `journalctl -u stock-export -n 50`: the last line says «sent». If there is an error, read the **first** one and go to the table at the bottom.\n3. Run it by hand: `sudo systemctl start stock-export.service`. Is it safe to repeat? Write the answer here.\n4. If it does not work within 20 minutes, call (name and number).\n\nEvery question the person asks is a missing line. And keep the runbook somewhere **other** than the server it describes.'])
  ],
  quiz: [
    Q(['ملف صلاحيته `640`، وأنت لست مالكه ولا في مجموعته. ماذا تستطيع؟', 'A file has mode `640`; you are neither its owner nor in its group. What can you do?'],
      [['القراءة فقط', 'Only read it'], ['لا شيء', 'Nothing'], ['القراءة والكتابة', 'Read and write it']], 1,
      ['الخانة الثالثة، للآخرين، صفر.', 'The third slot, for others, is zero.']),
    Q(['خدمة حالتها `active` لكنها `disabled`. ماذا يحدث بعد إعادة تشغيل الجهاز؟', 'A service is `active` but `disabled`. What happens after the machine restarts?'],
      [['تعود وحدها', 'It comes back by itself'], ['لا تبدأ', 'It does not start'], ['تُحذف', 'It is deleted']], 1,
      ['`active` عن الآن، و `enabled` عن الإقلاع القادم.', '`active` is about now, `enabled` is about the next start.']),
    Q(['`df -h` يقول 100%، و `du` لا يجد إلا نصف المساحة. السبب الأرجح؟', '`df -h` says 100%, and `du` finds only half of the space. The most likely cause?'],
      [['القرص تالف', 'The disk is damaged'], ['ملف محذوف ما زال برنامج يفتحه', 'A deleted file that a program still holds open'], ['خطأ في `du`', 'A bug in `du`']], 1,
      ['`lsof +L1` يعرضه، وإعادة تشغيل تلك الخدمة تعيد المساحة.', '`lsof +L1` shows it, and restarting that service gives the space back.']),
    Q(['لماذا قد يخفي `journalctl -u myscript -p err` خطأ سكربتك؟', 'Why may `journalctl -u myscript -p err` hide your script’s error?'],
      [['لأن ما يطبعه السكربت يُخزَّن بدرجة info', 'Because what a script prints is stored at level info'], ['لأن السجل لا يحفظ الأخطاء', 'Because the journal keeps no errors'], ['لأن الأمر يحتاج إلى إنترنت', 'Because the command needs the internet']], 0,
      ['رشّح بالوقت والخدمة، واترك الدرجة لبحث الجهاز كله.', 'Filter by time and service, and leave the level for a search of the whole machine.']),
    Q(['الرقم `st` في `top` مرتفع طوال الوقت. ما العلاج؟', 'The `st` number in `top` is high all the time. What is the cure?'],
      [['إضافة فهرس', 'Add an index'], ['إعادة تشغيل الخدمة', 'Restart the service'], ['تغيير الخطة أو المزوّد', 'Change the plan or the provider']], 2,
      ['الوقت يأخذه جار على الجهاز نفسه، فلا ينفع ضبط من جهتك.', 'A neighbour on the same machine takes the time, so no tuning on your side helps.']),
    Q(['نسخة احتياطية بالأمر `pg_dump shop | gzip > shop.gz`، وفشل `pg_dump`. ماذا يقول رقم الخروج دون `pipefail`؟', 'A backup runs `pg_dump shop | gzip > shop.gz`, and `pg_dump` fails. What is the exit code without `pipefail`?'],
      ['0', '1', ['رقم خطأ pg_dump', 'pg_dump’s own error number']], 0,
      ['ينظر bash إلى آخر أمر فقط، و `gzip` نجح في ضغط لا شيء.', 'Bash looks only at the last command, and `gzip` succeeded in compressing nothing.'])
  ],
  weeks: [['n8n', 21, 4], ['n8n', 22, 4], ['n8n', 23, 2], ['python', 20, 5], ['js', 45, 4]],
  links: [
    { t: 'Ubuntu Server documentation', url: 'https://ubuntu.com/server/docs/' },
    { t: 'systemd.timer', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html' },
    { t: 'systemd.service', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html' },
    { t: 'GNU Bash manual', url: 'https://www.gnu.org/software/bash/manual/' },
    { t: 'ShellCheck', url: 'https://www.shellcheck.net/' },
    { t: 'Google: Site Reliability Engineering', url: 'https://sre.google/books/' }
  ]
});
})();
