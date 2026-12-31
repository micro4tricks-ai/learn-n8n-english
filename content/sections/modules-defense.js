// modules.html: keeping what you built standing (type «module», assets/js/modules.js): threat model, layers,
// choosing cryptography, containers, which hole first, the first hour, and payment fraud. Defensive only.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'defense', order: 11, kind: 'ls', type: 'module',
  title: T('حماية ما تبنيه', 'Protecting what you build'),
  nav: T('الحماية', 'Defence'),
  desc: T('كيف تفكر في الخطر قبل أن تشتري أداة: ماذا تحمي، وأي تشفير لأي حاجة، وما الذي يكسر جدار الحاوية، وأي ثغرة تصلحها أولاً، وماذا تفعل في الساعة الأولى بعد الاختراق. كله من جهة المدافع.',
    'How to think about risk before you buy a tool: what you protect, which cryptography for which need, what breaks the wall of a container, which hole to fix first, and what to do in the first hour after a break-in. All of it from the defender’s side.'),
  items: [
    C(['نموذج تهديد في ساعة واحدة', 'A threat model in one hour'],
      ['«النظام آمن» جملة لا يمكن اختبارها. «موظف الفرع A لا يحصل على شيء من الفرع B» جملة يمكن اختبارها. والهدف من نموذج التهديد أن تخرج بقائمة من النوع الثاني.\n\n1. **ارسم** صناديق للأشخاص والخدمات والمخازن، وأسهماً لحركة البيانات.\n2. **ضع خطاً** حيث تتغير الثقة: من المتصفح إلى الخادم، ومن الإنترنت إلى الـ webhook، ومن نص البريد إلى نموذج الذكاء الاصطناعي.\n3. **اسأل عند كل سهم يعبر خطاً** ستة أسئلة (تُعرف باسم STRIDE):\n\n| هل يستطيع أحد أن... | مثال | الوعد |\n|---|---|---|\n| ينتحل شخصية؟ | طلب يدّعي أنه من بوابة الدفع | نقبل الموقَّع فقط |\n| يغيّر البيانات؟ | تعديل المبلغ في الطريق | نقرأ المبلغ من قاعدتنا |\n| ينكر ما فعل؟ | «لم أوافق على الخصم» | لكل موافقة سطر في السجل |\n| يقرأ ما ليس له؟ | تغيير رقم الفاتورة | نفحص صاحب السجل |\n| يوقف الخدمة؟ | ألف طلب في الدقيقة | حد لكل عميل |\n| يأخذ صلاحية أعلى؟ | مستخدم يضيف نفسه مديراً | الدور يغيّره المدير فقط |\n\n4. حوّل كل «نعم» إلى **وعد واختبار**. ولا تضف حماية لا تعرف ماذا تحمي. وأعد الرسم عندما تضيف سهماً.',
       '«The system is secure» cannot be tested. «A user of branch A gets nothing from branch B» can. The aim of a threat model is a list of sentences of the second kind.\n\n1. **Draw** boxes for people, services and stores, and arrows for moving data.\n2. **Put a line** where trust changes: browser to server, internet to webhook, email text to an AI model.\n3. **At every arrow that crosses a line** ask six questions (known as STRIDE):\n\n| Could somebody... | Example | The promise |\n|---|---|---|\n| pretend to be someone else? | a request that claims to come from the payment company | we accept only signed ones |\n| change the data? | the amount is edited on the way | we read the amount from our own database |\n| deny what they did? | «I never approved that discount» | every approval has a line in the log |\n| read what is not theirs? | changing the invoice number | we check the owner of the record |\n| stop the service? | a thousand requests a minute | a limit for each client |\n| gain more power? | a user makes themselves an administrator | only an administrator changes a role |\n\n4. Turn each «yes» into **a promise and a test**. Add no protection when you cannot say what it protects. Draw it again whenever you add an arrow.']),
    C(['أربعة أجوبة لكل خطر', 'Four answers to every risk'],
      ['لن تصلح كل شيء، ولا يجب. لكل خطر أربعة أجوبة:\n\n- **ألغِه:** لا تخزّن رقم البطاقة أصلاً، ودع شركة الدفع تفعل.\n- **قلّله:** نسخة احتياطية، تحديث، حد للطلبات.\n- **انقله:** تأمين، أو خدمة مُدارة يتحمل غيرك تحديثها.\n- **اقبله:** قرار مكتوب، له صاحب وسبب وموعد مراجعة.\n\nوالقبول دون كتابة ليس قراراً، بل نسيان. **القاعدة:** أصلح الرخيص المكشوف للإنترنت الآن، واكتب الباقي، وراجعه كل ثلاثة أشهر.',
       'You will not fix everything, and you should not. Every risk has four answers:\n\n- **Remove it:** do not store card numbers at all; let the payment company do it.\n- **Reduce it:** a backup, an update, a limit on requests.\n- **Pass it on:** insurance, or a managed service that somebody else keeps up to date.\n- **Accept it:** a written decision, with an owner, a reason and a review date.\n\nAcceptance that is not written down is not a decision; it is forgetting. **The rule:** fix now what is cheap and open to the internet, write down the rest, and review it every three months.']),
    C(['الطبقات تنفع إذا فشلت لأسباب مختلفة', 'Layers help when they fail for different reasons'],
      ['افترض أن كل حماية ستفشل مرة، واسأل: ما الذي يوقف الضرر بعدها؟ حارسان يوقف كل منهما 90% يتركان 1% فقط، **بشرط أن يكونا مستقلين**. أما إذا كانا يعتمدان على كلمة السر نفسها، أو على الخادم نفسه، فهما حارس واحد له اسمان.\n\nأمثلة على طبقات مزيفة: نسخة احتياطية على الجهاز نفسه وبالحساب نفسه؛ ورمز تحقق يصل إلى البريد الذي سُرق؛ وجدار ناري وقاعدة بيانات بلا كلمة سر «لأن الجدار موجود».',
       'Assume that each protection will fail once, and ask what stops the damage next. Two guards that each stop 90% let through only 1%, **if they are independent**. If both depend on the same password or the same server, they are one guard with two names.\n\nExamples of false layers: a backup on the same machine with the same account; a login code sent to the mailbox that was stolen; a firewall in front of a database with no password «because there is a firewall».'],
      [{ run: 'py', code: R`attacks = range(100)

def firewall(n):      return n % 10 == 0            # lets 1 in 10 through
def login(n):         return (n // 10) % 10 == 0    # lets 1 in 10 through, for another reason
def second_name(n):   return firewall(n)            # looks like a second guard, but it is the same one

print("one guard:           ", sum(firewall(n) for n in attacks), "of 100 get in")
print("two different guards:", sum(firewall(n) and login(n) for n in attacks), "of 100 get in")
print("the same one twice:  ", sum(firewall(n) and second_name(n) for n in attacks), "of 100 get in")`, out: 'one guard:            10 of 100 get in\ntwo different guards: 1 of 100 get in\nthe same one twice:   10 of 100 get in' }]),
    C(['سلّم الدخول، وأضعف باب خلفي', 'The login ladder, and its weakest side door'],
      ['من الأضعف إلى الأقوى:\n\n1. كلمة سر وحدها.\n2. رمز في رسالة SMS: أفضل من لا شيء، لكن الرقم قد يُسرق.\n3. رمز من تطبيق.\n4. **passkey** أو مفتاح مادي.\n\nوالفرق الحقيقي في الدرجة الأخيرة: الـ passkey مربوط بعنوان الموقع الحقيقي، فلا يعمل على صفحة دخول مزيفة مهما كانت متقنة. أما الرمز فيكتبه الشخص بيده في الصفحة المزيفة.\n\nلكن السلسلة بقوة أضعف حلقة: إذا كان زر «جرّب طريقة أخرى» يقود إلى SMS، فأنت عند SMS.\n\n**القاعدة:** passkey للبريد والاستضافة والنطاق و Git وحساب مالك n8n، لأن من يملك بريدك يملك زر «نسيت كلمة السر» في كل مكان. وكلمة سر عشوائية مختلفة لكل موقع، من مدير كلمات السر. ولا تفرض تغييرها كل ثلاثة أشهر: غيّرها عند وجود سبب، وهذا أيضاً رأي معيار NIST.',
       'From the weakest to the strongest:\n\n1. A password alone.\n2. A code by SMS: better than nothing, but a phone number can be stolen.\n3. A code from an app.\n4. A **passkey** or a hardware key.\n\nThe real difference is in the last step: a passkey is tied to the address of the real site, so it does not work on a fake login page, however good the copy is. A code is something a person types into the fake page by hand.\n\nBut the chain is as strong as its weakest link: if the «try another way» button leads to SMS, you are at the SMS step.\n\n**The rule:** a passkey for email, hosting, the domain, Git and the owner account of n8n, because whoever has your mailbox has the «forgot password» button everywhere. A different random password for each site, from a password manager. Do not force a change every three months: change it when there is a reason, which is also what the NIST standard says.']),
    C(['أي تشفير لأي حاجة؟', 'Which cryptography for which need?'],
      ['لا تخترع شيئاً هنا. المهارة كلها هي **اختيار الأداة المناسبة للحاجة**:\n\n| الحاجة | استخدم | لا تستخدم |\n|---|---|---|\n| هل تغيّر الملف بالخطأ؟ | SHA-256 | التشفير |\n| هل غيّره أحد عمداً؟ | HMAC أو توقيع | hash مكتوب بجانب الملف |\n| حفظ كلمة سر | Argon2id أو scrypt أو bcrypt | SHA-256: سريع، فيُجرَّب بالمليارات |\n| حفظ مفتاح API طويل وعشوائي | ‏SHA-256 له | الخوارزمية البطيئة: تكلفة بلا فائدة |\n| سرّية ومنع التعديل | AES-GCM من مكتبة معروفة | Base64: ليس تشفيراً أصلاً |\n| قيمة لا تُخمَّن | `secrets` في Python، و `crypto` في Node | `random` و `Math.random` والوقت |\n\nفي المثال: شخص من الداخل غيّر الملف والـ hash معاً، فنجح الفحص. ومع HMAC لا يستطيع، لأنه لا يملك المفتاح.\n\n**القاعدة:** مفتاح واحد لغرض واحد. وتشفير القرص يحمي من سرقة القرص، لا من سرقة كلمة سر قاعدة البيانات.',
       'Invent nothing here. The whole skill is **matching the need to the right tool**:\n\n| The need | Use | Not |\n|---|---|---|\n| did the file change by accident? | SHA-256 | encryption |\n| did somebody change it on purpose? | HMAC or a signature | a hash written next to the file |\n| store a password | Argon2id, scrypt or bcrypt | SHA-256: it is fast, so billions can be tried |\n| store a long random API key | its SHA-256 | the slow kind: cost with no benefit |\n| keep data secret and unaltered | AES-GCM from a well-known library | Base64: that is not encryption at all |\n| a value nobody can guess | `secrets` in Python, `crypto` in Node | `random`, `Math.random`, the time |\n\nIn the example, somebody inside changed both the file and its hash, so the check passed. With HMAC they cannot, because they do not have the key.\n\n**The rule:** one key for one purpose. And disk encryption protects from a stolen disk, not from a stolen database password.'],
      [{ run: 'py', code: R`import hashlib, hmac, os

report, KEY = b"total: 900", b"example-key-kept-elsewhere"
stored_hash = hashlib.sha256(report).hexdigest()
stored_mac  = hmac.new(KEY, report, hashlib.sha256).hexdigest()

report = b"total: 100"                                   # somebody inside edits the file...
stored_hash = hashlib.sha256(report).hexdigest()         # ...and the hash beside it
stored_mac  = hmac.new(b"a guess", report, hashlib.sha256).hexdigest()   # but has no key

print("hash says fine:", hashlib.sha256(report).hexdigest() == stored_hash)
print("HMAC says fine:", hmac.compare_digest(hmac.new(KEY, report, hashlib.sha256).hexdigest(), stored_mac))

def slow(password, salt): return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
salt = os.urandom(16)
saved = slow("correct horse", salt)                      # what the database keeps: salt + result
print("password check:", hmac.compare_digest(slow("correct horse", salt), saved),
      hmac.compare_digest(slow("Correct horse", salt), saved))`, out: 'hash says fine: True\nHMAC says fine: False\npassword check: True False' }]),
    C(['للسر حياة كاملة', 'A secret has a whole life'],
      ['السر لا «يُحفظ» فقط: يُنشأ، ويُسلَّم، ويُستخدم، ويُبدَّل، ويُلغى. احكم على أي طريقة بأربعة أسئلة: كم أحتاج من الوقت لتغييره؟ من يستطيع قراءته؟ ماذا يستطيع أن يفعل؟ وهل سألاحظ إذا قرأه أحد؟\n\nوللتبديل دون توقف تقبل الخدمة **مفتاحين** لفترة قصيرة: الجديد والقديم. ثم يُحذف القديم.\n\n**القاعدة:** إذا كان تبديل سر يحتاج إلى أكثر من عشر دقائق، فتدرّب عليه اليوم، قبل أن يتسرب. وما تسرّب إلى Git أو إلى رسالة **يُلغى أولاً**، ثم تنظّف المكان.',
       'A secret is not only «stored»: it is created, delivered, used, replaced and cancelled. Judge any method by four questions: how long do I need to change it? Who can read it? What can it do? Would I notice if somebody read it?\n\nTo replace one without stopping, the service accepts **two keys** for a short time: the new one and the old one. Then the old one is removed.\n\n**The rule:** if replacing a secret takes more than ten minutes, practise today, before it leaks. And a secret that reached Git or a message is **cancelled first**; cleaning the place comes after.'],
      [{ run: 'node', code: R`import { createHmac } from "node:crypto";
const mac = (key, text) => createHmac("sha256", key).update(text).digest("hex");

let accepted = ["example-old"];
const check = (text, sig) => accepted.some(key => mac(key, text) === sig);

const oldClient = mac("example-old", "order 91"), newClient = mac("example-new", "order 91");
const show = step => console.log(step.padEnd(22), "old client:", check("order 91", oldClient), " new client:", check("order 91", newClient));

show("before");
accepted = ["example-new", "example-old"];   show("both, for one day");
accepted = ["example-new"];                  show("old key removed");`, out: 'before                 old client: true  new client: false\nboth, for one day      old client: true  new client: true\nold key removed        old client: false  new client: true' }]),
    C(['الحاوية جدار يسهل هدمه', 'A container is a wall that is easy to take down'],
      ['الحاويات تشترك في نواة الجهاز نفسه، والمستخدم `root` داخلها هو `root` خارجها ما لم تغيّر ذلك. وأربعة إعدادات تهدم معظم الجدار:\n\n- `privileged: true`.\n- ربط ملف Docker نفسه: `/var/run/docker.sock`. من يكتب فيه يملك الجهاز كله.\n- ربط مجلدات النظام مثل `/` أو `/etc`.\n- مشاركة شبكة الجهاز أو عملياته: `network_mode: host` و `pid: host`.\n\nوبعض الأدوات المفيدة تطلب `docker.sock` فعلاً. إذا وافقت، فأنت تثق بها كما تثق بمن يملك الجهاز.\n\nالبداية الجيدة لكل خدمة: مستخدم عادي، و `no-new-privileges`، وإسقاط كل القدرات (`cap_drop: ALL`)، ونظام ملفات للقراءة فقط إن أمكن. والمثال فاحص صغير يقرأ ملف compose كنص؛ أضف إليه قواعدك.',
       'Containers share the kernel of the same machine, and `root` inside is `root` outside unless you change that. Four settings take down most of the wall:\n\n- `privileged: true`.\n- mounting Docker’s own socket: `/var/run/docker.sock`. Whoever can write to it owns the whole machine.\n- mounting system folders such as `/` or `/etc`.\n- sharing the machine’s network or processes: `network_mode: host`, `pid: host`.\n\nSome useful tools really do ask for `docker.sock`. If you agree, you trust that tool as much as the owner of the machine.\n\nA good start for every service: an ordinary user, `no-new-privileges`, all capabilities dropped (`cap_drop: ALL`), and a read-only file system where possible. The example is a small checker that reads a compose file as text; add your own rules to it.'],
      [{ run: 'node', code: R`const before = [
  "services:",
  "  app:",
  "    image: shop:1.4",
  "    privileged: true",
  "    volumes:",
  "      - /var/run/docker.sock:/var/run/docker.sock",
  "  db:",
  "    image: postgres:17",
  "    ports:",
  "      - \"5432:5432\"",
].join("\n");

const after = [
  "services:",
  "  app:",
  "    image: shop:1.4",
  "    user: \"1000:1000\"",
  "    read_only: true",
  "    cap_drop: [ALL]",
  "    security_opt: [\"no-new-privileges:true\"]",
  "  db:",
  "    image: postgres:17",
  "    user: \"999:999\"",
  "    # no ports: only the app reaches it, inside the compose network",
].join("\n");

function check(text) {
  const found = [];
  for (const part of text.split(/\n(?=  \w+:)/).slice(1)) {
    const name = part.trim().split(":")[0], say = why => found.push(name + ": " + why);
    if (/privileged:\s*true/.test(part)) say("privileged, so the wall is gone");
    if (/docker\.sock/.test(part)) say("holds the Docker socket, which is root on the machine");
    if (/-\s*"?(5432|3306|6379|27017):/.test(part)) say("database port open on every address");
    if (!/\n\s+user:/.test(part)) say("no user set, so check that the image does not run as root");
  }
  return found;
}
console.log(check(before).join("\n"));
console.log("after the fix:", check(after).length, "findings");`, out: 'app: privileged, so the wall is gone\napp: holds the Docker socket, which is root on the machine\napp: no user set, so check that the image does not run as root\ndb: database port open on every address\ndb: no user set, so check that the image does not run as root\nafter the fix: 0 findings' }]),
    C(['الصورة تتذكر ما حذفته', 'An image remembers what you deleted'],
      ['صورة Docker طبقات فوق بعضها. وحذف ملف في خطوة لاحقة لا يحذفه، بل يضيف طبقة تقول «لا تعرض هذا». الحاوية العاملة لا تراه، ومن ينزّل الصورة يفتح الطبقة الأولى ويقرؤه.\n\nالمثال يبني «طبقتين» في الذاكرة بـ Python، دون Docker، لترى ذلك بعينك.\n\n**القاعدة:** السر الذي دخل أي طبقة **تسرّب**: بدّله، ثم أعد البناء. ولتمرير سر وقت البناء استخدم `RUN --mount=type=secret`، فهو لا يُكتب في أي طبقة. وثبّت الصورة الأساسية، لكن جدول إعادة بنائها أيضاً، وإلا ثبّت الثغرات القديمة معها.',
       'A Docker image is a pile of layers. Deleting a file in a later step does not delete it; it adds a layer that says «do not show this». The running container does not see it, but anyone who downloads the image can open the first layer and read it.\n\nThe example builds two «layers» in memory with Python, without Docker, so that you can see it for yourself.\n\n**The rule:** a secret that entered any layer **has leaked**: replace it, then rebuild. To pass a secret at build time use `RUN --mount=type=secret`, which is not written to any layer. Pin the base image, but also put its rebuild on a schedule, or you pin the old holes with it.'],
      [{ run: 'py', code: R`import io, tarfile

def layer(files):
    box = io.BytesIO()
    with tarfile.open(fileobj=box, mode="w") as tar:
        for name, text in files.items():
            info = tarfile.TarInfo(name); info.size = len(text)
            tar.addfile(info, io.BytesIO(text.encode()))
    return box

image = [layer({"app.py": "print('hi')", "key.txt": "example-key"}),
         layer({".wh.key.txt": ""})]                      # how a layer says «deleted»

shown, found = set(), []
for number, box in enumerate(image, 1):
    box.seek(0)
    with tarfile.open(fileobj=box) as tar:
        for item in tar:
            if item.name.startswith(".wh."): shown.discard(item.name[4:]); continue
            shown.add(item.name)
            if "key" in item.name: found.append((f"layer {number}", tar.extractfile(item).read().decode()))
print("the container shows:", sorted(shown))
print("a download contains:", found)`, out: 'the container shows: [\'app.py\']\na download contains: [(\'layer 1\', \'example-key\')]' }]),
    C(['أي ثغرة تصلح أولاً؟', 'Which hole do you fix first?'],
      ['تقرير الفحص يقول 400 ثغرة، فلا يفعل أحد شيئاً. والخطأ هو الترتيب بالدرجة وحدها: الدرجة (CVSS، من 0 إلى 10) تصف الثغرة، لا وضعك أنت.\n\nاسأل بالترتيب:\n\n1. هل يستغلها أحد **الآن**؟ قائمة KEV من الهيئة الأمريكية CISA مجانية، وتذكر ما استُغل فعلاً.\n2. هل نسختي **مكشوفة للإنترنت**؟\n3. هل الجزء المصاب **مشغَّل** عندي؟\n4. ماذا خلفه؟\n5. ثم الدرجة. ويفيدك هنا أيضاً EPSS من FIRST: احتمال أن تُستغل خلال 30 يوماً.\n\nوالتحديث جواب واحد من عدة: قد تغلق المنفذ، أو تطفئ الميزة، أو تحصر العناوين. ثم **اختبر** أن الإصلاح يعمل. والتحديثات الصغيرة اجعلها تلقائية مع اختبار وطريق للرجوع، وفكّر فقط فيما بقي.',
       'The scan report says 400 holes, so nobody does anything. The mistake is ranking by score alone: the score (CVSS, from 0 to 10) describes the hole, not your situation.\n\nAsk in this order:\n\n1. Is somebody exploiting it **now**? The KEV list from the US agency CISA is free and names what has really been exploited.\n2. Is my copy **open to the internet**?\n3. Is the affected part **switched on** here?\n4. What is behind it?\n5. Only then the score. EPSS, from FIRST, also helps here: the chance that it is exploited within 30 days.\n\nAn update is one answer of several: you may close the port, switch the feature off, or limit the addresses. Then **test** that the fix works. Let small updates happen by themselves, with a test and a way back, and think only about what is left.'],
      [{ run: 'py', code: R`#        name  score  exploited  public  switched_on
holes = [("A", 9.8, False, False, True),
         ("B", 7.5, True,  True,  True),
         ("C", 9.1, False, True,  True),
         ("D", 5.3, True,  True,  True),
         ("E", 8.8, False, False, False),
         ("F", 4.0, False, False, True)]

print("by score alone:   ", *[h[0] for h in sorted(holes, key=lambda h: -h[1])])
print("by your situation:", *[h[0] for h in sorted(holes, key=lambda h: (not h[2], not h[3], not h[4], -h[1]))])`, out: 'by score alone:    A C E B D F\nby your situation: B D C A F E' }]),
    C(['الساعة الأولى بعد الاختراق', 'The first hour after a break-in'],
      ['اطبع هذه القائمة قبل أن تحتاج إليها:\n\n1. **اكتب الوقت**، وسجّل كل ما تفعله على ورق أو جهاز نظيف.\n2. **اختراق أم عطل؟** اسأل قبل أن تهدم شيئاً.\n3. **اعزل:** افصل الشبكة، وأبطل المفاتيح والجلسات. لا تطفئ الجهاز ولا تحذف: ما في الذاكرة يضيع مع الكهرباء، وهو أول ما يفيد في معرفة الذي حدث.\n4. **خذ نسخة** من الخادم كما هو (snapshot) قبل أي إصلاح.\n5. **بدّل الأسرار من جهاز نظيف**، وابدأ بالبريد.\n6. **اعرف طريق الدخول.** من يمسح الخادم فوراً يُخترق من الباب نفسه بعد أسبوع.\n7. **أعد البناء، ولا تنظّف.** خادم جديد، وبيانات من نسخة أقدم من الاختراق.\n8. **أبلغ:** المدير، ثم من تأثرت بياناتهم. وفي السعودية يُلزم نظام حماية البيانات الشخصية بالإشعار عند تسرب يضر بأصحاب البيانات؛ راجع موقع سدايا للمدة والطريقة.',
       'Print this list before you need it:\n\n1. **Write the time**, and note everything you do on paper or on a clean device.\n2. **A break-in or a fault?** Ask before you take anything apart.\n3. **Isolate:** cut the network, cancel keys and sessions. Do not switch off and do not delete: what is in memory disappears with the power, and it is the first thing that helps you learn what happened.\n4. **Take a copy** of the server as it is (a snapshot) before any repair.\n5. **Replace the secrets from a clean device**, starting with email.\n6. **Find the way in.** Whoever wipes the server at once is broken into through the same door a week later.\n7. **Rebuild; do not clean.** A new server, and data from a backup older than the break-in.\n8. **Tell people:** the manager, then those whose data was affected. In Saudi Arabia the Personal Data Protection Law requires a notice when a leak harms the people the data is about; see the SDAIA site for how and how soon.']),
    C(['«تغيّر حسابنا البنكي»: الاحتيال الهادئ', '«Our bank account has changed»: the quiet fraud'],
      ['أغلى احتيال على المكاتب بلا فيروس: رسالة هادئة من المورّد تقول إن الحساب تغيّر. وقد تأتي أحياناً **من بريده الحقيقي** لأنه سُرق. فحوص البريد (SPF و DKIM و DMARC) تقلل المرسل المزيف، ولا تكشف بريداً حقيقياً مسروقاً، ولا نطاقاً يشبه الأصلي بحرف.\n\n- اتصل **برقم محفوظ عندك من قبل**، لا بالرقم المكتوب في الرسالة.\n- شخص ثانٍ يوافق، غير الذي استلم الطلب.\n- صوت مألوف أو وجه في مكالمة لم يعد دليلاً: كلاهما يُقلَّد اليوم.\n- العجلة علامة خطر: «اليوم قبل الثالثة» جملة تستحق التوقف.\n\nوهذه خطوات يستطيع workflow أن يفرضها. المثال آلة حالات صغيرة ترفض أن يوافق مقدّم الطلب على طلبه.',
       'The costliest office fraud has no virus in it: a calm message from a supplier saying the account has changed. Sometimes it comes **from the real mailbox**, because that was stolen. Email checks (SPF, DKIM, DMARC) reduce forged senders; they do not reveal a real mailbox that was stolen, or a domain that differs by one letter.\n\n- Call **a number you already had on file**, not the one in the message.\n- A second person approves, not the one who received the request.\n- A familiar voice or a face on a call is no longer proof: both can be imitated today.\n- Hurry is a warning sign: «today, before three» is a sentence that deserves a pause.\n\nA workflow can enforce these steps. The example is a small state machine that refuses to let the person who made the request approve it.'],
      [{ run: 'py', code: R`on_file = {"supplier-12": "phone-from-the-contract"}

class Change:
    def __init__(self, supplier, asked_by): self.supplier, self.asked_by, self.state = supplier, asked_by, "requested"

    def confirm(self, phone_used):
        if phone_used != on_file[self.supplier]: return "no: that number is not the one on file"
        self.state = "confirmed"; return "ok: confirmed by phone"

    def approve(self, by):
        if self.state != "confirmed": return "no: not confirmed yet"
        if by == self.asked_by:       return "no: you made this request"
        self.state = "approved"; return "ok: approved by " + by

c = Change("supplier-12", asked_by="mona")
print(c.approve("huda"))
print(c.confirm("phone-from-the-email"))
print(c.confirm("phone-from-the-contract"))
print(c.approve("mona"))
print(c.approve("huda"))`, out: 'no: not confirmed yet\nno: that number is not the one on file\nok: confirmed by phone\nno: you made this request\nok: approved by huda' }])
  ],
  mistakes: [
    C(['النسخة الاحتياطية شُفّرت مع البيانات', 'The backup was encrypted together with the data'],
      ['كانت على الجهاز نفسه أو مفتوحة بالحساب نفسه، فوصل إليها برنامج الفدية. القاعدة 3-2-1-1-0: ثلاث نسخ، على نوعين من التخزين، واحدة خارج المكان، وواحدة منفصلة أو لا تقبل التعديل، وصفر أخطاء في **تجربة الاسترجاع**. والرقم الأخير هو الذي ينساه الناس.',
       'It was on the same machine or open to the same account, so the ransomware reached it. The 3-2-1-1-0 rule: three copies, on two kinds of storage, one somewhere else, one offline or unchangeable, and zero errors in the **restore test**. The last number is the one people forget.']),
    C(['حذف المفتاح من Git بدل إلغائه', 'Deleting the key from Git instead of cancelling it'],
      ['التاريخ يحفظه، ونسخ الآخرين تحفظه، وبرامج تبحث عنه خلال دقائق من النشر. ألغِ المفتاح عند الخدمة أولاً، ثم أنشئ جديداً، ثم نظّف.',
       'The history keeps it, other people’s copies keep it, and programs search for it within minutes of a push. First cancel the key at the service, then create a new one, then clean up.']),
    C(['قيمة «عشوائية» يمكن تخمينها', 'A «random» value that can be guessed'],
      ['`random` في Python يعطي السلسلة نفسها لمن يعرف البداية، وهو مصمم للمحاكاة لا للأسرار. لرابط أو رمز أو مفتاح استخدم `secrets`.',
       'Python’s `random` gives the same series to anyone who knows where it started; it is made for simulation, not for secrets. For a link, a code or a key use `secrets`.'],
      [{ run: 'py', code: R`import random, secrets

random.seed(1767139200)                 # the server started at a time that anybody can guess
token = random.getrandbits(64)
random.seed(1767139200)                 # so an outsider starts from the same second
print("guessed by an outsider:", random.getrandbits(64) == token)

print("from secrets:", len(secrets.token_urlsafe(32)), "characters, and no starting point to guess")`, out: 'guessed by an outsider: True\nfrom secrets: 43 characters, and no starting point to guess' }]),
    C(['أداة أمان دون أن تعرف ماذا تحمي', 'A security tool, without knowing what it protects'],
      ['اشترى المكتب جداراً نارياً غالياً، وبقي بريد المدير بكلمة سر واحدة يعرفها ثلاثة. ابدأ بسؤال: ما الذي يؤلم لو ضاع أو تسرب أو توقف؟ ثم امشِ في الطرق المؤدية إليه، والبريد أولها غالباً.',
       'The office bought an expensive firewall, and the manager’s mailbox still had one password known to three people. Start with the question: what would hurt if it were lost, leaked or stopped? Then walk the roads that lead to it; email is usually the first.'])
  ],
  tasks: [
    K(['ارسم نموذج تهديد لـ workflow يستقبل طلبات من نموذج على موقعك، ويحفظها، ويرسل ملخصاً بالذكاء الاصطناعي. أين خطوط الثقة؟', 'Draw a threat model for a workflow that takes orders from a form on your site, stores them, and sends a summary written by AI. Where are the trust lines?'],
      ['ثلاثة خطوط على الأقل:\n\n1. **المتصفح ← الـ webhook:** أي شخص يستطيع الإرسال. الوعود: حد للحجم والعدد، وفحص الحقول، وحساب السعر من قاعدتك لا من النموذج.\n2. **نص العميل ← نموذج الذكاء الاصطناعي:** قد يحمل أوامر. الوعود: النموذج يلخّص فقط ولا يملك أدوات، والناتج يُعامَل كنص لا كـ HTML.\n3. **الـ workflow ← قاعدة البيانات:** بأي مستخدم؟ الوعد: يضيف طلبات ولا يحذف جداول.\n\nوالاختبار لكل وعد جملة: «أرسلت سعراً صفراً فحُسب السعر الصحيح».',
       'At least three lines:\n\n1. **Browser → webhook:** anyone can send. Promises: a limit on size and number, checked fields, and a price that comes from your database, not from the form.\n2. **Customer’s text → AI model:** it may carry orders. Promises: the model only summarises and has no tools, and its output is treated as text, not as HTML.\n3. **Workflow → database:** as which user? Promise: it adds orders and cannot drop tables.\n\nThe test for each promise is a sentence: «I sent a price of zero and the right price was calculated».']),
    K(['اختر الأداة المناسبة: (أ) كلمات سر المستخدمين. (ب) التأكد من أن طلب الـ webhook من بوابة الدفع. (ج) ملف نزّلته، وتريد أن تعرف هل اكتمل. (د) مفتاح API تعطيه لعميل وتحفظ نسخة للمقارنة.', 'Choose the right tool: (a) users’ passwords. (b) making sure that a webhook request came from the payment company. (c) a file you downloaded, to see whether it arrived whole. (d) an API key that you give to a client and keep for comparison.'],
      ['(أ) Argon2id أو scrypt أو bcrypt، لأن كلمات السر قصيرة ويجب أن تكون التجربة بطيئة.\n(ب) HMAC بالمفتاح المشترك، على بايتات الطلب نفسها.\n(ج) SHA-256 ومقارنته بالمكتوب في موقع الناشر.\n(د) SHA-256 للمفتاح: طويل وعشوائي، فلا يُخمَّن، ولا داعي للبطء في كل طلب.',
       '(a) Argon2id, scrypt or bcrypt, because passwords are short and each try must be slow.\n(b) HMAC with the shared key, over the exact bytes of the request.\n(c) SHA-256, compared with the one on the publisher’s site.\n(d) SHA-256 of the key: it is long and random, so it cannot be guessed, and there is no need to be slow on every request.']),
    K(['رتّب ثلاث ثغرات: مكتبة صور درجتها 9.8 في أداة داخلية لا يصل إليها الإنترنت؛ ولوحة تحكم مكشوفة درجتها 6.5 وموجودة في قائمة KEV؛ وميزة غير مشغّلة درجتها 8.1. ما الإجراء السريع لكل واحدة؟', 'Rank three holes: an image library scored 9.8 in an internal tool that the internet cannot reach; a public admin panel scored 6.5 that is on the KEV list; a feature that is switched off, scored 8.1. What is the quick action for each?'],
      ['1. **اللوحة المكشوفة:** تُستغل الآن والوصول إليها مفتوح. أغلقها عن الإنترنت اليوم (VPN أو عناوين محددة)، ثم حدّثها، ثم راجع السجل: هل دخل أحد قبل ذلك؟\n2. **مكتبة الصور:** هذا الأسبوع. واسأل: هل تعالج صوراً تأتي من الخارج؟ إن كان نعم، فهي أقرب إلى الإنترنت مما تظن.\n3. **الميزة المطفأة:** مع التحديث العادي، وسطر في الملف يقول إنها مطفأة ولا تُشغَّل قبله.',
       '1. **The public panel:** it is being exploited now and anyone can reach it. Close it to the internet today (a VPN or fixed addresses), then update it, then read the log: did anyone get in before that?\n2. **The image library:** this week. And ask: does it process images that come from outside? If so, it is closer to the internet than it looks.\n3. **The feature that is off:** with the normal update, plus a line in the notes saying that it is off and must stay off until then.']),
    K(['اكتب بطاقة «الساعة الأولى» لنظامك أنت: خمسة أسطر فيها أسماء وأرقام حقيقية.', 'Write a «first hour» card for your own system: five lines with real names and numbers.'],
      ['مثال للشكل:\n\n1. من يقرر العزل؟ الاسم والهاتف، واسم البديل.\n2. كيف نفصل الخادم؟ اسم لوحة الاستضافة، والزر.\n3. أي الأسرار تُبدَّل أولاً؟ البريد، ثم الاستضافة، ثم مفاتيح الدفع.\n4. أين آخر نسخة جُرّب استرجاعها؟ وتاريخ التجربة.\n5. من نبلغه، وبأي ترتيب؟\n\nاطبعها. فقد لا تستطيع فتح الملف وقتها.',
       'The shape, as an example:\n\n1. Who decides to isolate? Name and phone, and a stand-in.\n2. How do we cut the server off? The name of the hosting panel, and the button.\n3. Which secrets are replaced first? Email, then hosting, then payment keys.\n4. Where is the last backup that was restored as a test? With the date of the test.\n5. Whom do we tell, and in what order?\n\nPrint it. You may not be able to open the file at the time.'])
  ],
  quiz: [
    Q(['ما الذي يحميك من صفحة دخول مزيفة متقنة؟', 'What protects you from a very good fake login page?'],
      [['رمز SMS', 'An SMS code'], ['كلمة سر طويلة', 'A long password'], ['passkey', 'A passkey']], 2,
      ['الـ passkey مربوط بعنوان الموقع الحقيقي. الرمز وكلمة السر يكتبهما الشخص بيده في الصفحة المزيفة.', 'A passkey is tied to the real address. A code and a password are typed into the fake page by the person.']),
    Q(['لماذا لا نحفظ كلمات السر بـ SHA-256؟', 'Why do we not store passwords with SHA-256?'],
      [['لأنه مكسور', 'Because it is broken'], ['لأنه سريع، فتُجرَّب مليارات الاحتمالات', 'Because it is fast, so billions of guesses can be tried'], ['لأن ناتجه طويل', 'Because its result is long']], 1,
      ['هو ممتاز لفحص الملفات. لكن كلمات السر تحتاج إلى خوارزمية بطيئة عمداً.', 'It is excellent for checking files. Passwords need something slow on purpose.']),
    Q(['أداة مراقبة تطلب ربط `/var/run/docker.sock`. ماذا يعني ذلك؟', 'A monitoring tool asks you to mount `/var/run/docker.sock`. What does that mean?'],
      [['تقرأ أسماء الحاويات فقط', 'It can only read container names'], ['تملك فعلياً صلاحية root على الجهاز', 'It effectively has root on the machine'], ['لا أثر له داخل حاوية', 'Nothing, inside a container']], 1,
      ['من يكتب في هذا الملف يستطيع أن يشغّل حاوية تربط قرص الجهاز كله.', 'Whoever can write to it can start a container that mounts the whole disk of the machine.']),
    Q(['حذفت `key.txt` في الخطوة الأخيرة من Dockerfile. هل اختفى المفتاح؟', 'You deleted `key.txt` in the last step of the Dockerfile. Is the key gone?'],
      [['نعم', 'Yes'], ['لا، بقي في طبقة سابقة، فبدّله', 'No, it is still in an earlier layer, so replace it'], ['نعم، إذا ضغطت الصورة', 'Yes, if you compress the image']], 1,
      ['الحذف طبقة جديدة تخفيه فقط.', 'The deletion is a new layer that only hides it.']),
    Q(['خادمك اختُرق الآن. ما الخطوة الأولى الصحيحة؟', 'Your server has just been broken into. What is the right first step?'],
      [['مسحه وتثبيت النظام من جديد', 'Wipe it and install again'], ['إطفاؤه بسرعة', 'Switch it off quickly'], ['عزله عن الشبكة وأخذ نسخة منه', 'Cut it off the network and take a snapshot']], 2,
      ['المسح والإطفاء يضيعان الدليل على طريق الدخول، فيعود المهاجم منه.', 'Wiping and switching off destroy the evidence of the way in, and the attacker comes back through it.']),
    Q(['رسالة من بريد المورّد الحقيقي تطلب الدفع إلى حساب جديد. ما الفحص الكافي؟', 'A message from the supplier’s real mailbox asks you to pay into a new account. Which check is enough?'],
      [['الرد على الرسالة وسؤاله', 'Reply to the message and ask'], ['فحص عنوان المرسل', 'Check the sender’s address'], ['الاتصال بالرقم المحفوظ في العقد', 'Call the number in the contract']], 2,
      ['إذا سُرق البريد فالمحتال هو من يرد. استخدم طريقاً آخر تعرفه من قبل.', 'If the mailbox was stolen, the fraudster is the one who answers. Use another route that you already knew.'])
  ],
  weeks: [['n8n', 41, 1], ['n8n', 22, 3], ['python', 44, 3], ['js', 43, 5], ['js', 45, 5]],
  links: [
    { t: 'OWASP: Threat Modeling Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html' },
    { t: 'OWASP: Password Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
    { t: 'NIST SP 800-63B', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
    { t: 'Docker: Security', url: 'https://docs.docker.com/engine/security/' },
    { t: 'CISA: Known Exploited Vulnerabilities', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
    { t: 'FIRST: EPSS', url: 'https://www.first.org/epss/' }
  ]
});
})();
