// modules.html: from one server to the cloud, described in files (type «module», assets/js/modules.js).
// Terraform, Ansible and Kubernetes ideas shown as small programs that run on any PC, with no cloud account.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'cloud', order: 16, kind: 'ls', type: 'module',
  title: T('السحابة والبنية المكتوبة في ملفات', 'The cloud, and infrastructure written in files'),
  nav: T('السحابة', 'The cloud'),
  desc: T('ماذا تستأجر حقاً عندما تقول «السحابة»؟ وأي درجة تكفيك؟ ولماذا تفاجئك الفاتورة؟ ثم الفكرة التي تجمع Terraform و Ansible و Kubernetes: اكتب النتيجة، ودع الأداة تجد الخطوات. نبني نسخة صغيرة من كل واحدة لتفهمها، بلا حساب سحابي.',
    'What do you really rent when you say «the cloud»? Which step is enough for you? Why does the bill surprise you? Then the idea behind Terraform, Ansible and Kubernetes: write the result and let the tool find the steps. We build a tiny version of each so that you understand it, with no cloud account.'),
  items: [
    C(['ماذا تستأجر فعلاً؟', 'What do you really rent?'],
      ['كل منتج سحابي، مهما كان اسمه، هو حوسبة أو تخزين أو شبكة، ومعه **عمل التشغيل** الذي يقوم به غيرك. لذلك هو أغلى للوحدة وأرخص لوقتك.\n\n| النوع | ما هو | لماذا |\n|---|---|---|\n| قرص (block) | قرص لجهاز واحد | قاعدة البيانات |\n| كائنات (object) | ملفات كاملة تصل إليها بعنوان HTTP | صور المستخدمين، النسخ الاحتياطية |\n| مجلد مشترك (file) | مجلد لعدة أجهزة | برنامج قديم يصرّ على مجلد |\n| قرص مؤقت | يختفي مع الجهاز | ملفات العمل فقط |\n\n**المسؤولية المشتركة:** قبل أي خدمة اكتب قائمتين: «عليهم» و«علينا». بياناتك ومن يصل إليها **عليك دائماً**. والنسخ الاحتياطي عليك حتى تجرّب الاسترجاع. واتفاقية الخدمة (SLA) تعيد لك رصيداً، ولا تعيد بياناتك ولا مبيعاتك.',
       'Every cloud product, whatever its name, is compute, storage or network, plus the **work of running it**, done by somebody else. That is why it costs more per unit and less of your time.\n\n| Kind | What it is | For |\n|---|---|---|\n| disk (block) | a disk for one machine | a database |\n| objects | whole files reached by an HTTP address | users’ pictures, backups |\n| shared folder (file) | a folder for several machines | old software that insists on a folder |\n| temporary disk | disappears with its machine | working files only |\n\n**Shared responsibility:** before any service write two lists, «theirs» and «ours». Your data and who may reach it are **always yours**. Backups are yours until you have tried a restore. And a service agreement (SLA) pays you credit; it does not bring back data or sales.']),
    C(['اختر أدنى درجة تكفي', 'Choose the lowest step that is enough'],
      ['| الدرجة | اخترها عندما | ويبقى عليك |\n|---|---|---|\n| خادم VPS مع compose | حمل ثابت، وتوقف قصير مقبول | التحديث، النسخ، المراقبة |\n| حاوية مُدارة | طلبات HTTP بحمل متقلب | الصورة، الإعدادات، الحدود، القاعدة |\n| دالة (function) | مهمة قصيرة يوقظها حدث | الكود، حد الوقت، الصلاحيات |\n| Kubernetes مُدار | خدمات كثيرة **وشخص يديره** | كل ما في داخله تقريباً |\n\nالخطأ الشائع هو البدء من الأسفل «لنكون جاهزين». وصورة الحاوية نفسها تنتقل بين الثلاثة الأخرى (الدالة وحدها مختلفة)، فالبداية المتواضعة آمنة.\n\n**القاعدة:** أدنى درجة تحقق الأرقام **المكتوبة**: كم توقفاً، وكم حملاً، وكم ميزانية.',
       '| Step | Choose it when | You still look after |\n|---|---|---|\n| a VPS with compose | steady load, a short stop is acceptable | updates, backups, monitoring |\n| a managed container | HTTP requests with an uneven load | the image, settings, limits, the database |\n| a function | a short job woken by an event | the code, the time limit, permissions |\n| managed Kubernetes | many services **and a person to run it** | nearly everything inside it |\n\nThe common mistake is to start at the bottom «to be ready». The same container image moves between the other three (only a function is different), so a modest start is safe.\n\n**The rule:** the lowest step that meets the **written** numbers: how much stopping, how much load, how much budget.']),
    C(['للعطل حجم، وللنجاة ثمن', 'A failure has a size, and surviving it has a price'],
      ['يتعطل برنامج، أو جهاز، أو **zone** (مبنى له كهرباؤه)، أو **region** (مدينة كاملة). وكل حجم تريد أن تنجو منه له ثمن.\n\nوحسابان يغيّران النقاش:\n\n- خدمتان **لا بد** أن تعملا معاً: اضرب النسبتين، فتنزل. كل خدمة تضيفها إلى الطريق تخفض المجموع.\n- نسختان تكفي **إحداهما**: تصعد كثيراً، **بشرط** ألا يوقفهما حدث واحد. جهازان في المبنى نفسه ليسا كذلك.\n\n**القاعدة:** اختر المنطقة بالقانون أولاً (أين يجوز أن تكون البيانات؟)، ثم القرب من الناس، ثم السعر. ووزّع على مناطق فرعية قبل أن تفكر في منطقة ثانية.',
       'A program fails, or a machine, or a **zone** (a building with its own power), or a **region** (a whole city). Each size that you want to survive has a price.\n\nTwo sums change the discussion:\n\n- Two services that **must both** work: multiply the shares, and the result goes down. Every service you add to the road lowers the total.\n- Two copies of which **one is enough**: it goes up a lot, **provided** that no single event stops both. Two machines in one building do not count.\n\n**The rule:** choose the region by law first (where may the data be?), then by distance to people, then by price. Spread over zones before you think of a second region.'],
      [{ run: 'py', code: R`def minutes(share): return f"{share:.4%} -> {30 * 24 * 60 * (1 - share):6.2f} minutes a month"
one = 0.999
print("one service:             ", minutes(one))
print("app + database + payment:", minutes(one ** 3))
print("two copies, one enough:  ", minutes(1 - (1 - one) ** 2))`, out: 'one service:              99.9000% ->  43.20 minutes a month\napp + database + payment: 99.7003% -> 129.47 minutes a month\ntwo copies, one enough:   99.9999% ->   0.04 minutes a month' }]),
    C(['كيف تكبر الفاتورة وأنت نائم', 'How the bill grows while you sleep'],
      ['تدفع مقابل ما **حجزته** لا ما استخدمته، ولا شيء يُطفئ نفسه. ومع الجهاز رفاق لا يلاحظهم أحد: موزّع الأحمال، والعنوان العام، والنسخ (snapshots)، والسجلات، والبيانات الخارجة.\n\nقبل أول جهاز:\n\n- **ميزانية بعدة حدود**، وتنبيه على التوقع لا على الماضي. والتنبيه يصل متأخراً ساعات، **ولا يوقف شيئاً**.\n- حد أقصى لكل توسّع تلقائي. الهجوم أيضاً «حمل».\n- وسم على كل شيء: المالك، وتاريخ الانتهاء.\n- سكربت للحذف الكامل، ثم انظر بعينك أن الحساب فارغ.\n\nوجهاز أطفأته من داخله قد يبقى محسوباً عند بعض المزوّدين حتى تلغي حجزه، وقرصه محسوب دائماً. الأرقام في المثال للتعلم، لا أسعار مزوّد.',
       'You pay for what you **reserved**, not for what you used, and nothing switches itself off. A machine has companions nobody notices: a load balancer, a public address, snapshots, logs, data going out.\n\nBefore the first machine:\n\n- **A budget with several limits**, and an alert on the forecast, not on the past. The alert arrives hours late and **stops nothing**.\n- A maximum on every automatic scaling. An attack is «load» too.\n- A tag on everything: the owner, and an end date.\n- A script that deletes it all, and then look with your own eyes that the account is empty.\n\nA machine switched off from inside may still be charged by some providers until you release it, and its disk always is. The numbers in the example are for learning; they are not a provider’s prices.'],
      [{ run: 'py', code: R`hours = 730                                                       # in a month
bill = {"2 small machines": 2 * 0.02 * hours, "load balancer": 0.03 * hours,
        "3 public addresses": 3 * 0.005 * hours, "test machine left on": 0.08 * hours,
        "snapshots, 30 days x 20 GB": 30 * 20 * 0.05, "data out, 200 GB": 200 * 0.09}

total = sum(bill.values())
for name, price in sorted(bill.items(), key=lambda b: -b[1]): print(f"{name:27} {price:6.2f}  {price / total:4.0%}")
print(f"{'total':27} {total:6.2f}")`, out: 'test machine left on         58.40   35%\nsnapshots, 30 days x 20 GB   30.00   18%\n2 small machines             29.20   17%\nload balancer                21.90   13%\ndata out, 200 GB             18.00   11%\n3 public addresses           10.95    7%\ntotal                       168.45' }]),
    C(['من يصل إلى ماذا؟', 'Who can reach what?'],
      ['**الشبكة:** نطاق خاص مقسّم. لا يظهر للعامة إلا موزّع الأحمال. قاعدة البيانات بلا عنوان عام، و SSH ليس مفتوحاً للعالم. وابدأ بـ security group: على الجهاز، يسمح فقط، ويتذكر الاتصال فتمر الأجوبة وحدها.\n\n**الهوية:** حساب المالك يأخذ passkey ثم يُترك. الأشخاص حسابات بأسمائهم، والبرامج لها **دور** خاص. لا يستعير برنامج حساب شخص: يتوقف يوم يرحل صاحبه. وفي CI استخدم رموزاً قصيرة العمر (OIDC) بدل مفتاح محفوظ.\n\n**الصلاحية** جملة: من، أي فعل، على أي مورد. والحساب في أغلب السحابات: لا قاعدة = **ممنوع**، والمنع الصريح يغلب أي سماح. جرّب أن تتوقع الأجوبة قبل أن تنظر.',
       '**The network:** a private range cut into parts. Only the load balancer is public. The database has no public address, and SSH is not open to the world. Start with a security group: it sits on the machine, only allows, and remembers the conversation so that replies pass by themselves.\n\n**Identity:** the owner account gets a passkey and is then left alone. People have accounts in their own names; programs have a **role** of their own. A program does not borrow a person’s account: it stops on the day that person leaves. In CI use short-lived tokens (OIDC) instead of a stored key.\n\n**A permission** is a sentence: who, which action, on which resource. In most clouds it works like this: no rule = **denied**, and an explicit deny beats any allow. Try to predict the answers before you look.'],
      [{ run: 'node', code: R`const rules = [
  { effect: "allow", action: "read",  on: "backups/*" },
  { effect: "allow", action: "write", on: "backups/daily/*" },
  { effect: "deny",  action: "*",     on: "backups/legal/*" },
];
const fits = (pattern, value) => pattern.endsWith("*") ? value.startsWith(pattern.slice(0, -1)) : pattern === value;
function may(action, on) {
  const found = rules.filter(r => fits(r.action, action) && fits(r.on, on)).map(r => r.effect);
  return found.includes("deny") ? "no (denied)" : found.includes("allow") ? "yes" : "no (no rule)";
}
for (const [action, on] of [["read", "backups/daily/1.gz"], ["write", "backups/daily/1.gz"], ["write", "backups/monthly/1.gz"],
                            ["read", "backups/legal/7.pdf"], ["read", "photos/1.jpg"]])
  console.log(action.padEnd(5), on.padEnd(22), may(action, on));`, out: 'read  backups/daily/1.gz     yes\nwrite backups/daily/1.gz     yes\nwrite backups/monthly/1.gz   no (no rule)\nread  backups/legal/7.pdf    no (denied)\nread  photos/1.jpg           no (no rule)' }]),
    C(['Terraform في عشرة أسطر: المطلوب والموجود', 'Terraform in ten lines: wanted and actual'],
      ['لا تكتب «أنشئ خادماً»، بل «**يوجد** خادم بهذه المواصفات». والأداة تقارن المكتوب بالموجود وتعرض **خطة**: ما الذي سيُنشأ، ويُغيَّر، ويُحذف. هذه هي فكرة Terraform و OpenTofu (نسخة مجتمعية بالأوامر واللغة نفسها).\n\nاقرأ الخطة من الأخطر:\n\n1. `destroy`: لماذا يُحذف شيء؟\n2. `replace` (`-/+`): بعض الخصائص لا تتغير في مكانها، فيُحذف الشيء ويُبنى من جديد. ولقاعدة بيانات هذا يعني **بياناتك**.\n3. ثم الباقي.\n\nوإعادة التسمية تبدو حذفاً وإنشاءً: أخبر الأداة بها في قالب `moved`. واحمِ مخازن البيانات بـ `prevent_destroy`. وطبّق الخطة **المحفوظة** التي قرأها شخص، لا خطة جديدة.',
       'You do not write «create a server»; you write «**there is** a server like this». The tool compares what is written with what exists and shows a **plan**: what will be created, changed, destroyed. That is the idea of Terraform and of OpenTofu (a community version with the same language and commands).\n\nRead the plan from the most dangerous part:\n\n1. `destroy`: why is something being deleted?\n2. `replace` (`-/+`): some properties cannot change in place, so the thing is deleted and built again. For a database that means **your data**.\n3. Then the rest.\n\nA rename looks like a delete and a create: tell the tool about it with a `moved` block. Protect data stores with `prevent_destroy`. And apply the **saved** plan that a person has read, not a new one.'],
      [{ run: 'py', code: R`want  = {"web": {"size": "small", "disk": 20}, "db": {"size": "medium", "disk": 50}, "cache": {"size": "small", "disk": 10}}
exist = {"web": {"size": "tiny",  "disk": 20}, "db": {"size": "medium", "disk": 20}, "old-web": {"size": "small", "disk": 20}}
cannot_change = {"disk"}                 # in this pretend cloud a new disk means a new machine
protected = {"db"}

for name in sorted(want.keys() | exist.keys()):
    if name not in exist:  print("+   create ", name); continue
    if name not in want:   print("-   destroy", name); continue
    changed = {k for k in want[name] if want[name][k] != exist[name][k]}
    if changed & cannot_change: print("-/+ replace", name, "<- STOP: protected, it holds data" if name in protected else "")
    elif changed:               print("~   change ", name, sorted(changed))`, out: '+   create  cache\n-/+ replace db <- STOP: protected, it holds data\n-   destroy old-web\n~   change  web [\'size\']' },
       { code: R`# the same two safety belts in real Terraform / OpenTofu
resource "aws_s3_bucket" "shop_backups" {
  bucket = "example-shop-backups"
  lifecycle {
    prevent_destroy = true
  }
}

moved {                                   # it was renamed, not replaced
  from = aws_s3_bucket.backups
  to   = aws_s3_bucket.shop_backups
}

# terraform plan -out=tonight.tfplan      (a person reads it)
# terraform apply tonight.tfplan          (exactly what was read)` }]),
    C(['دفتر الحالة، والتغيير باليد', 'The state notebook, and changes made by hand'],
      ['الأداة تحتفظ بدفتر اسمه **state** يربط الاسم في ملفك بالشيء الحقيقي. دونه لا تعرف «هذا لي» من «هذا لغيري»، فتريد أن تنشئ كل شيء من جديد.\n\n- **لا تضعه في Git أبداً**: قد يحوي كلمات سر واضحة.\n- من الشخص الثاني: مخزن بعيد، مشفّر، له نسخ، وله **قفل** كي لا يعمل اثنان معاً.\n- إذا أرادت الخطة إنشاء كل شيء فجأة: **لا تطبّق**. الدفتر ضاع أو أنت في المكان الخطأ.\n\n**الانجراف** (drift): أصلح شخص شيئاً بيده وقت العطل. التطبيق القادم يلغي إصلاحه في صمت. لذلك الحادث لا يُغلق حتى يدخل التغيير في الملف، وشغّل الخطة كل ليلة لترى الانجراف مبكراً.',
       'The tool keeps a notebook called **state** that links the name in your file to the real thing. Without it, it cannot tell «mine» from «somebody else’s», and wants to create everything again.\n\n- **Never put it in Git**: it may hold passwords in clear text.\n- From the second person on: a remote store, encrypted, versioned, with a **lock** so that two people do not work at once.\n- If the plan suddenly wants to create everything: **do not apply**. The notebook is lost, or you are in the wrong place.\n\n**Drift**: somebody fixed something by hand during a fault. The next apply removes the fix in silence. So an incident is not closed until the change is in the file; and run the plan every night to see drift early.'],
      [{ run: 'py', code: R`file_  = {"web": 2, "db": 1, "mail": 1}                  # what we wrote (number of machines)
state  = {"web": 2, "db": 1, "old": 1}                   # what the tool remembers
real   = {"web": 3, "old": 1, "someone-elses": 1}        # what is really there

for name in sorted(file_.keys() | state.keys() | real.keys()):
    if name not in state and name not in file_:  verdict = "not ours: leave it alone"
    elif name not in state:                      verdict = "new in the file"
    elif name not in real:                       verdict = "deleted by hand: ask who and why"
    elif real[name] != state[name]:              verdict = f"changed by hand, {state[name]} -> {real[name]}: put it in the file, or undo it"
    elif name not in file_:                      verdict = "removed from the file: will be destroyed"
    else:                                        verdict = "fine"
    print(f"{name:14} {verdict}")`, out: 'db             deleted by hand: ask who and why\nmail           new in the file\nold            removed from the file: will be destroyed\nsomeone-elses  not ours: leave it alone\nweb            changed by hand, 2 -> 3: put it in the file, or undo it' }]),
    C(['Ansible: المرة الثانية لا تغيّر شيئاً', 'Ansible: the second run changes nothing'],
      ['Terraform يصنع الجهاز، و Ansible يجهّز **داخله** عبر SSH. وكل مهمة تصف حالة: «هذا المجلد موجود»، «هذا السطر في الملف». تفحص أولاً، وتعمل عند الحاجة فقط. وهذا اسمه **idempotent**.\n\nو**handler** (مثل «أعد تشغيل خادم الويب») يعمل مرة واحدة في النهاية، وفقط إذا تغيّر شيء فعلاً.\n\n**الاختبار:** شغّله مرتين. الثانية يجب أن تقول `changed=0`. إذا لم تفعل فعندك أمر shell خام يقول «غيّرت» دائماً، ويعيد تشغيل خدمتك كل مرة.\n\nالمثال نسخة صغيرة تعمل على مجلد مؤقت.',
       'Terraform makes the machine; Ansible sets up its **inside**, over SSH. Each task describes a state: «this folder exists», «this line is in the file». It checks first, and acts only when needed. That is called **idempotent**.\n\nA **handler** (such as «restart the web server») runs once at the end, and only if something really changed.\n\n**The test:** run it twice. The second run must say `changed=0`. If it does not, you have a raw shell command that always says «changed», and it restarts your service every time.\n\nThe example is a tiny version that works on a temporary folder.'],
      [{ run: 'py', code: R`import pathlib, tempfile

def folder(path):
    if path.is_dir(): return False
    path.mkdir(); return True
def line(path, text):
    old = path.read_text() if path.exists() else ""
    if text in old.splitlines(): return False
    path.write_text(old + text + "\n"); return True

def play(root):
    tasks = [("site folder", lambda: folder(root / "site")),
             ("listen on 8080", lambda: line(root / "web.conf", "listen 8080")),
             ("hide the version", lambda: line(root / "web.conf", "server_tokens off"))]
    changed = [name for name, task in tasks if task()]
    if changed: print("  handler: restart the web server, once")
    print(f"  ok={len(tasks)} changed={len(changed)}")

with tempfile.TemporaryDirectory() as box:
    print("first run");  play(pathlib.Path(box))
    print("second run"); play(pathlib.Path(box))`, out: 'first run\n  handler: restart the web server, once\n  ok=3 changed=3\nsecond run\n  ok=3 changed=0' }]),
    C(['Kubernetes: حلقة لا تتوقف', 'Kubernetes: a loop that never stops'],
      ['Terraform يقارن عندما تشغّله. و Kubernetes يقارن **طوال الوقت**: أريد نسختين، عندي واحدة، شغّل أخرى. لذلك لا ترى رسالة خطأ واحدة، بل **فجوة لا تُغلق**. اعرف في أي مرحلة وقفت:\n\n| ما تراه | المرحلة | انظر إلى |\n|---|---|---|\n| `Pending` | لا مكان له | أحداث `kubectl describe pod` |\n| `ImagePullBackOff` | اسم الصورة أو الصلاحية | الأحداث |\n| `CrashLoopBackOff` | البرنامج يخرج | رقم الخروج، ثم `kubectl logs --previous` |\n| `Running` و `0/1` | غير جاهز | فحص الجاهزية |\n\nوالمحاولات تتباعد حتى خمس دقائق، فقد يبدو الإصلاح الصحيح بلا أثر لفترة.\n\nلاحظ في المثال أن البديل **له اسم جديد**: الجهاز يُستبدل ولا يُعالَج. فلا تحفظ شيئاً مهماً داخله.',
       'Terraform compares when you run it. Kubernetes compares **all the time**: I want two copies, I have one, start another. So you do not see one error message; you see **a gap that does not close**. Find out at which stage it stopped:\n\n| What you see | The stage | Look at |\n|---|---|---|\n| `Pending` | there is no room for it | events in `kubectl describe pod` |\n| `ImagePullBackOff` | the image’s name, or permission | events |\n| `CrashLoopBackOff` | the program exits | the exit code, then `kubectl logs --previous` |\n| `Running` and `0/1` | not ready | the readiness check |\n\nThe tries get further apart, up to five minutes, so a correct fix may seem to do nothing for a while.\n\nNotice in the example that the replacement **has a new name**: a machine is replaced, not repaired. So keep nothing important inside it.'],
      [{ run: 'py', code: R`want, running, made = 2, [], 0
for tick in range(1, 7):
    if tick == 4: running.remove("web-1")               # a machine dies
    if tick == 6: want = 1                              # you change the file
    if len(running) < want:   made += 1; running.append(f"web-{made}"); did = f"start web-{made}"
    elif len(running) > want: did = f"stop {running.pop()}"
    else:                     did = "nothing to do"
    print(f"look {tick}: want {want}, {did:15} -> {', '.join(running)}")`, out: 'look 1: want 2, start web-1     -> web-1\nlook 2: want 2, start web-2     -> web-1, web-2\nlook 3: want 2, nothing to do   -> web-1, web-2\nlook 4: want 2, start web-3     -> web-2, web-3\nlook 5: want 2, nothing to do   -> web-2, web-3\nlook 6: want 1, stop web-3      -> web-2' }]),
    C(['ثلاثة فحوص، وحدّان', 'Three checks and two limits'],
      ['ثلاثة أسئلة مختلفة لكل حاوية:\n\n- **startup:** هل انتهيت من الاستيقاظ؟\n- **readiness:** هل أرسل إليك الناس الآن؟ الفشل يبعدها عن الطلبات فقط.\n- **liveness:** هل علقت ولا ينفعك إلا إعادة التشغيل؟ الفشل **يعيد تشغيلها**.\n\nابدأ بـ readiness. ولا تجعل liveness تفحص قاعدة البيانات أبداً: بطء دقيقة في القاعدة يعيد تشغيل كل النسخ معاً، فيصبح العطل الصغير كبيراً.\n\nورقمان لكل حاوية: **request** يحجز مكاناً، و **limit** سقف. تجاوز حد الذاكرة **يقتل** (الرقم 137)، وتجاوز حد المعالج يبطئ فقط. وعند ضيق الذاكرة يُقتل أولاً من لم يحدد شيئاً.\n\nو`Secret` في Kubernetes **مرمّز لا مشفّر** في الوضع الافتراضي، كما يبيّن المثال.',
       'Three different questions for each container:\n\n- **startup:** have you finished waking up?\n- **readiness:** shall I send people to you now? Failing only takes it out of traffic.\n- **liveness:** are you so stuck that only a restart helps? Failing **restarts it**.\n\nBegin with readiness. Never let liveness test the database: one slow minute there restarts all the copies together, and a small fault becomes a big one.\n\nTwo numbers for each container: a **request** reserves room, a **limit** is a ceiling. Passing the memory limit **kills** (number 137); passing the processor limit only slows. When memory runs short, those who declared nothing are killed first.\n\nAnd a `Secret` in Kubernetes is **encoded, not encrypted**, by default, as the example shows.'],
      [{ run: 'node', code: R`const secret = { data: { password: "ZXhhbXBsZS1wYXNzd29yZA==" } };      // what kubectl get secret -o json shows
console.log("anyone who can read it sees:", Buffer.from(secret.data.password, "base64").toString());

const check = db => ({ readiness: db === "ok" ? "gets traffic" : "waits, no traffic", badLiveness: db === "ok" ? "alive" : "RESTARTED" });
console.log("database slow for a minute, 3 copies:");
for (const copy of [1, 2, 3]) console.log("  copy", copy, "| good:", check("slow").readiness, "| liveness tests the database:", check("slow").badLiveness);`, out: 'anyone who can read it sees: example-password\ndatabase slow for a minute, 3 copies:\n  copy 1 | good: waits, no traffic | liveness tests the database: RESTARTED\n  copy 2 | good: waits, no traffic | liveness tests the database: RESTARTED\n  copy 3 | good: waits, no traffic | liveness tests the database: RESTARTED' }]),
    C(['ابنِ مرة، وارفع الصورة نفسها', 'Build once, and promote the same image'],
      ['«نجحت في التجربة وانكسرت في الإنتاج» سببها غالباً أنك **بنيتها مرتين**: بين البناءين تغيّرت الصورة الأساسية أو مكتبة. ابنِ مرة، واختبر، ثم أعطِ **البصمة نفسها** (digest) اسم الإصدار. الذي يتغير بين البيئات هو الإعدادات فقط.\n\nوفي Dockerfile ضع ما يتغير **قليلاً** أولاً: كل خطوة لها مفتاح مبني على ما قبلها، فإذا تغيرت خطوة أُعيد كل ما بعدها. المثال يحسب ذلك: نسخ ملف القفل وتثبيت المكتبات قبل نسخ الكود يوفّر أبطأ خطوة عند كل تعديل.\n\nوللبنية التحتية الشكل نفسه: خطة على الـ PR، وشخص يقرؤها، ثم تطبيق الخطة المحفوظة بعد الدمج.',
       '«It worked in the trial and broke in production» usually means that you **built it twice**: between the two builds the base image or a library moved. Build once, test, then give **the same digest** the release name. Only the settings change between environments.\n\nIn a Dockerfile put what changes **rarely** first: each step has a key built on the one before, so when one step changes, everything after it is done again. The example works it out: copying the lock file and installing before copying the code saves the slowest step on every edit.\n\nInfrastructure has the same shape: a plan on the pull request, a person who reads it, then the saved plan applied after the merge.'],
      [{ run: 'py', code: R`import hashlib
def keys(steps):
    key, out = "", []
    for name, content in steps:
        key = hashlib.sha256((key + name + content).encode()).hexdigest()
        out.append(key)
    return out
def reused(order, before, after):
    pairs = zip(keys([(s, before[s]) for s in order]), keys([(s, after[s]) for s in order]))
    return " ".join(f"{s}:{'cached' if a == b else 'AGAIN'}" for s, (a, b) in zip(order, pairs))

before = {"base": "python:3.13", "lock file": "v1", "code": "v1", "install": "", "everything": "v1 v1"}
after  = {**before, "code": "v2", "everything": "v1 v2"}               # you edited one line of code
print("good order:", reused(["base", "lock file", "install", "code"], before, after))
print("bad order: ", reused(["base", "everything", "install"], before, after))`, out: 'good order: base:cached lock file:cached install:cached code:AGAIN\nbad order:  base:cached everything:AGAIN install:AGAIN' }])
  ],
  mistakes: [
    C(['فاتورة لجهاز «مطفأ»', 'A bill for a machine that is «off»'],
      ['أُطفئ من داخله، وبقي حجزه وقرصه وعنوانه. ابحث كل شهر عن الأيتام: أقراص بلا جهاز، وعناوين بلا استخدام، وكل ما ليس له وسم مالك.',
       'It was switched off from inside, and its reservation, disk and address stayed. Look for orphans every month: disks with no machine, unused addresses, and anything without an owner tag.']),
    C(['التطبيق ألغى إصلاح ليلة العطل', 'The apply undid the repair made on the night of the fault'],
      ['غيّر المناوب الحجم بيده، ولم يكتبه أحد. أضف سطراً إلى قائمة إغلاق الحادث: «هل دخل كل تغيير يدوي في الملفات؟».',
       'The person on duty changed the size by hand and nobody wrote it down. Add a line to the list for closing an incident: «is every change by hand now in the files?».']),
    C(['مكتوب latest في كل مكان', '«latest» everywhere'],
      ['خادمان بُنيا في يومين مختلفين فأصبحا مختلفين. ثبّت الإصدارات، وارفعها **بقرار**، في PR له اختبارات.',
       'Two servers built on different days are different. Pin the versions, and raise them **on purpose**, in a pull request with tests.']),
    C(['الإعداد تغيّر والبرنامج لم يعرف', 'The setting changed and the program did not notice'],
      ['متغيرات البيئة تُقرأ عند البداية فقط. بعد تغيير الإعداد أعد نشر الحاويات. وفي Kubernetes ضع بصمة الإعدادات في القالب، فيصبح تغييرها نشراً له طريق رجوع.',
       'Environment variables are read only at the start. After changing a setting, roll the containers. In Kubernetes put a hash of the settings in the template, so that changing them is a release with a way back.'])
  ],
  tasks: [
    K(['متجر صغير: 300 طلب في اليوم، ويقبل توقف نصف ساعة، وميزانية محدودة. يقترح عليه أحدهم Kubernetes. ماذا تقول؟', 'A small shop: 300 orders a day, half an hour of stop is acceptable, and the budget is limited. Somebody suggests Kubernetes. What do you say?'],
      ['300 طلب في اليوم أقل من طلب كل أربع دقائق. **VPS مع compose**، ونسخ احتياطي خارجه، واسترجاع مجرَّب في أقل من نصف ساعة. هذا يحقق الأرقام المكتوبة.\n\nما الذي يغيّر رأينا؟ توقف مسموح أقل من خمس دقائق، أو حمل متقلب جداً في المواسم (حاوية مُدارة)، أو عشر خدمات وفريق يديرها (Kubernetes). ولأن البرنامج في حاوية من اليوم الأول، فالانتقال لاحقاً ممكن.',
       '300 orders a day is fewer than one every four minutes. **A VPS with compose**, a backup somewhere else, and a restore that was tried and takes less than half an hour. That meets the written numbers.\n\nWhat would change our mind? An allowed stop of less than five minutes, a very uneven load in high season (a managed container), or ten services and a team to run them (Kubernetes). Because the program is in a container from day one, moving later is possible.']),
    K(['اقرأ هذه الخطة: `-/+ aws_db_instance.main (engine_version forces replacement)`. ماذا تفعل؟', 'Read this plan: `-/+ aws_db_instance.main (engine_version forces replacement)`. What do you do?'],
      ['**لا تطبّق.** هذا حذف القاعدة وبناؤها فارغة.\n\n1. لماذا يُفرَض الاستبدال؟ راجع التوثيق: ربما توجد خاصية تسمح بالترقية في المكان.\n2. نسخة احتياطية الآن، وتجربة استرجاعها.\n3. إذا كان الاستبدال لا بد منه: قاعدة جديدة بجانب القديمة، ثم نقل البيانات، ثم التحويل.\n4. أضف `prevent_destroy = true`، فلا يعتمد الأمر على من يقرأ الخطة وهو متعب.',
       '**Do not apply.** This deletes the database and builds an empty one.\n\n1. Why is a replacement forced? Check the documentation: there may be a property that allows an upgrade in place.\n2. Take a backup now, and try restoring it.\n3. If replacing is unavoidable: a new database beside the old one, then move the data, then switch.\n4. Add `prevent_destroy = true`, so that it does not depend on whoever reads the plan while tired.']),
    K(['شغّلت playbook مرتين، والثانية قالت `changed=1` وأعادت تشغيل الخادم. أين تبحث؟', 'You ran a playbook twice; the second run said `changed=1` and restarted the server. Where do you look?'],
      ['في مهمة تستخدم `shell` أو `command`. هي لا تعرف إن كان الشيء موجوداً، فتقول «غيّرت» دائماً. الحل بالترتيب: وحدة مخصصة (`file`، `lineinfile`، `template`، `apt`)، وإلا `creates:` لتتخطى العمل إذا وُجد الملف، وإلا `changed_when:` لتخبرها متى يُعدّ تغييراً. وللاختبار دون تنفيذ: `--check --diff`.',
       'In a task that uses `shell` or `command`. It cannot know whether the thing is already there, so it always says «changed». The cure, in order: a proper module (`file`, `lineinfile`, `template`, `apt`); otherwise `creates:`, to skip the work when the file exists; otherwise `changed_when:`, to say when it counts as a change. To test without doing it: `--check --diff`.']),
    K(['pod حالته `CrashLoopBackOff` ورقم الخروج 137. ثم آخر حالته `Pending` والأجهزة شبه فارغة. ما السبب الأرجح لكل منهما؟', 'One pod is in `CrashLoopBackOff` with exit code 137. Another is `Pending` while the nodes are almost idle. The most likely cause of each?'],
      ['**الأول:** 137 يعني قُتل، والغالب أنه تجاوز حد الذاكرة. انظر `Last State: OOMKilled` في `describe`، ثم ارفع الحد أو قلّل ما يحمله دفعة واحدة.\n\n**الثاني:** المكان يُحسب بما **حُجز** (requests) لا بما يُستخدم. الأجهزة محجوزة بأرقام مبالغ فيها. اضبط الحجز من قياس حقيقي.',
       '**The first:** 137 means killed, usually for passing the memory limit. Look for `Last State: OOMKilled` in `describe`, then raise the limit or load less at once.\n\n**The second:** room is counted by what was **reserved** (requests), not by what is used. The nodes are reserved with exaggerated numbers. Set the requests from real measurements.'])
  ],
  quiz: [
    Q(['أين تحفظ صور المستخدمين؟', 'Where do you keep users’ pictures?'],
      [['قرص الحاوية', 'On the container’s disk'], ['تخزين كائنات', 'In object storage'], ['قاعدة البيانات', 'In the database']], 1,
      ['قرص الحاوية يختفي معها، والقاعدة تكبر وتبطئ نسخها الاحتياطي.', 'The container’s disk disappears with it, and the database grows and its backup slows down.']),
    Q(['وصلك تنبيه الميزانية. هل توقف الإنفاق؟', 'The budget alert has arrived. Has the spending stopped?'],
      [['نعم', 'Yes'], ['لا، التنبيه رسالة فقط، وقد تأخر ساعات', 'No: an alert is only a message, and it may be hours late'], ['نعم بعد ساعة', 'Yes, after an hour']], 1,
      ['ما يوقف هو الحد الأقصى للتوسع والحصص المنخفضة.', 'What stops it is a maximum on scaling, and low quotas.']),
    Q(['خطة Terraform تريد فجأة إنشاء كل شيء من جديد. ماذا تفعل؟', 'A Terraform plan suddenly wants to create everything again. What do you do?'],
      [['تطبّقها', 'Apply it'], ['تتوقف وتبحث عن ملف الحالة', 'Stop, and look for the state file'], ['تحذف المشروع', 'Delete the project']], 1,
      ['الأداة فقدت دفترها أو تنظر إلى بيئة أخرى.', 'The tool has lost its notebook, or is looking at another environment.']),
    Q(['ما الدليل على أن playbook سليم؟', 'What proves that a playbook is sound?'],
      [['المرة الأولى بلا أخطاء', 'No errors on the first run'], ['المرة الثانية `changed=0`', 'The second run says `changed=0`'], ['أنه قصير', 'That it is short']], 1,
      ['أي أنه يصف حالة، ولا يكرر عملاً.', 'It means that it describes a state and does not repeat work.']),
    Q(['ما الذي يجب ألا يفحصه liveness؟', 'What must liveness not test?'],
      [['أن البرنامج يجيب', 'That the program answers'], ['قاعدة البيانات', 'The database'], ['الصفحة `/healthz`', 'The page `/healthz`']], 1,
      ['وإلا أعاد عطل القاعدة تشغيل كل النسخ معاً.', 'Otherwise a database fault restarts all the copies together.']),
    Q(['خدمتان في الطريق نفسه، وكل منهما 99%. ما نسبة عمل الطريق؟', 'Two services on the same road, each up 99% of the time. How often does the road work?'],
      ['99%', '98%', '99.99%'], 1,
      ['0.99 × 0.99 = 0.98. لا بد أن تعمل الاثنتان.', '0.99 × 0.99 = 0.98. Both must work.'])
  ],
  weeks: [['n8n', 44, 1], ['python', 45, 1], ['python', 46, 5], ['js', 45, 3]],
  links: [
    { t: 'OpenTofu: Documentation', url: 'https://opentofu.org/docs/' },
    { t: 'Terraform: Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
    { t: 'Ansible: Getting started', url: 'https://docs.ansible.com/projects/ansible/latest/getting_started/index.html' },
    { t: 'Kubernetes: Concepts', url: 'https://kubernetes.io/docs/concepts/' },
    { t: 'Docker: Build cache', url: 'https://docs.docker.com/build/cache/' },
    { t: 'AWS: Shared responsibility model', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' }
  ]
});
})();
