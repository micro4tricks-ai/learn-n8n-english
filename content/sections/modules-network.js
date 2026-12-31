// modules.html: networks for people who build automations (type «module», assets/js/modules.js):
// where a connection stops, addresses, NAT, DNS, certificates, firewalls, proxies and tunnels.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'network', order: 10, kind: 'ls', type: 'module',
  title: T('الشبكات لمن يبني الأتمتة', 'Networks for people who build automations'),
  nav: T('الشبكات', 'Networks'),
  desc: T('«لا يتصل» ليست رسالة خطأ واحدة، بل خمس مسافات مختلفة. هذه الوحدة تعطيك طريقة واحدة لكل عطل اتصال، وما يكفيك من العناوين و DNS والشهادات والجدار الناري لتفهم ما يحدث.',
    '«It does not connect» is not one error; it is five different distances. This module gives you one method for every connection fault, and just enough about addresses, DNS, certificates and firewalls to understand what is happening.'),
  items: [
    C(['الخطأ يخبرك إلى أين وصلت', 'The error tells you how far you got'],
      ['الاتصال رحلة: اسم، ثم جهاز، ثم منفذ، ثم شهادة، ثم جواب من البرنامج. ونوع الخطأ يحدد أين توقفت الرحلة، فلا تبحث في مكان آخر.\n\n| ما تراه | ما يثبته | السؤال التالي |\n|---|---|---|\n| الاسم غير موجود | لم نصل إلى أي جهاز | خطأ إملائي؟ سجل DNS ناقص؟ |\n| رفض **فوري** (refused) | وصلنا إلى الجهاز، ولا أحد يستمع هناك | هل البرنامج يعمل؟ على أي منفذ؟ |\n| **صمت** أثناء الاتصال | الحزم تضيع | جدار ناري؟ عنوان خاطئ؟ جهاز مطفأ؟ |\n| اتصل ثم صمت | البرنامج موجود لكنه مشغول | سجل البرنامج، قاعدة بياناته |\n| خطأ شهادة | الشبكة سليمة | منتهية؟ اسم آخر؟ سلسلة ناقصة؟ |\n| `502` | الوكيل أجاب، والبرنامج خلفه لا | هل هو يعمل؟ |\n| `504` | البرنامج خلفه أبطأ من صبر الوكيل | أجب أولاً، واعمل بعد ذلك |\n| `401` `403` `404` | الشبكة كلها سليمة | المفتاح، الصلاحية، المسار |\n\nفي المثال أربع مسافات على جهازك وحده. والجواب الأخير خطأ من الخادم (501)، لكنه **جواب**، أي أن الشبكة تعمل.',
       'A connection is a journey: a name, then a machine, then a port, then a certificate, then an answer from the program. The kind of error says where the journey stopped, so you do not search anywhere else.\n\n| What you see | What it proves | The next question |\n|---|---|---|\n| name not found | no machine was reached | a typo? a missing DNS record? |\n| refused **at once** | the machine was reached; nobody listens there | is the program running? on which port? |\n| **silence** while connecting | the packets disappear | a firewall? a wrong address? switched off? |\n| connected, then silence | the program is there but busy | its log, its database |\n| certificate error | the network is fine | expired? another name? an incomplete chain? |\n| `502` | the proxy answered; the program behind it did not | is it running? |\n| `504` | the program is slower than the proxy’s patience | answer first, work afterwards |\n| `401` `403` `404` | the whole network is fine | key, permission, path |\n\nThe example shows four distances on your own PC. The last answer is an error from the server (501), but it is an **answer**, so the network works.'],
      [{ run: 'py', code: R`import http.server, socket, threading

def probe(host, port):
    try: s = socket.create_connection((host, port), timeout=5)
    except socket.gaierror:         return "name not found"
    except ConnectionRefusedError:  return "refused: nobody listens there"
    except TimeoutError:            return "silence while connecting"
    with s:
        s.settimeout(1)
        s.sendall(b"GET / HTTP/1.0\r\n\r\n")
        try: return "answered: " + s.recv(100).split(b"\r\n")[0].decode()
        except TimeoutError: return "connected, then silence"

quiet = socket.create_server(("127.0.0.1", 0))              # listens, never answers
web = http.server.HTTPServer(("127.0.0.1", 0), http.server.BaseHTTPRequestHandler)
web.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=web.serve_forever, daemon=True).start()
with socket.socket() as s: s.bind(("127.0.0.1", 0)); closed = s.getsockname()[1]

print(probe("shop.invalid", 443))
print(probe("127.0.0.1", closed))
print(probe("127.0.0.1", quiet.getsockname()[1]))
print(probe("127.0.0.1", web.server_port))`, out: 'name not found\nrefused: nobody listens there\nconnected, then silence\nanswered: HTTP/1.0 501 Unsupported method (\'GET\')' }]),
    C(['العنوان والبادئة: داخل أم خارج؟', 'Address and prefix: inside or outside?'],
      ['عنوان IPv4 مثل `192.168.10.20/24`. الرقم `/24` يقول إن أول 24 بت هي اسم الشبكة، والباقي رقم الجهاز فيها. ويستخدمه جهازك لقرار واحد: هل الطرف الآخر على شبكتي فأرسل إليه مباشرة، أم أسلّم الحزمة إلى **البوابة** (الراوتر)؟\n\nاحفظ ثلاثة فقط: `/24` فيها 254 جهازاً، و `/16` فيها نحو 65 ألفاً، و `/32` جهاز واحد. والباقي احسبه بأداة.\n\nوعناوين لا تسافر على الإنترنت أبداً:\n\n- `10.x` و `192.168.x` و `172.16` إلى `172.31`: شبكات داخلية.\n- `127.x`: هذا الجهاز نفسه.\n- `169.254.x`: طلبت عنواناً ولم يجبني أحد.\n\n**القاعدة:** إذا أرسل إليك شريك رابط webhook بعنوان داخلي، فلن يعمل من الخارج. اطلب الاسم العام.',
       'An IPv4 address looks like `192.168.10.20/24`. The `/24` says that the first 24 bits name the network and the rest name the machine. Your computer uses it for one decision: is the other side on my network, so that I send directly, or do I hand the packet to the **gateway** (the router)?\n\nLearn only three: a `/24` has 254 machines, a `/16` about 65 thousand, a `/32` is a single machine. Let a tool work out the rest.\n\nSome addresses never travel on the internet:\n\n- `10.x`, `192.168.x`, and `172.16` to `172.31`: inside networks.\n- `127.x`: this machine itself.\n- `169.254.x`: I asked for an address and nobody answered.\n\n**The rule:** if a partner sends you a webhook address from an inside range, it cannot work from outside. Ask for the public name.'],
      [{ run: 'py', code: R`from ipaddress import ip_address, ip_interface

me = ip_interface("192.168.10.20/24")
print("my network:", me.network, "with", me.network.num_addresses - 2, "machines")

for other in ("192.168.10.77", "192.168.11.5", "172.20.0.4", "172.32.0.5", "127.0.0.1"):
    a = ip_address(other)
    way = "myself" if a.is_loopback else "direct" if a in me.network else "through the gateway"
    print(f"{other:14} {way:20} {'inside address' if a.is_private else 'public address'}")`, out: 'my network: 192.168.10.0/24 with 254 machines\n192.168.10.77  direct               inside address\n192.168.11.5   through the gateway  inside address\n172.20.0.4     through the gateway  inside address\n172.32.0.5     through the gateway  public address\n127.0.0.1      myself               inside address' }]),
    C(['لماذا لا يصل webhook إلى جهازك؟', 'Why does a webhook not reach your PC?'],
      ['الراوتر يعطي أجهزة البيت كلها عنواناً عاماً واحداً، ويحتفظ بجدول: «هذا الجواب لذلك الجهاز». هذا هو **NAT**. فأنت تستطيع أن تتصل بالجميع، ولا يستطيع أحد أن يبدأ الاتصال بك، لأن الجدول ليس فيه سطر له. وشركات الجوال تفعل الشيء نفسه لآلاف المشتركين معاً.\n\nوينتج عن ذلك أمران:\n\n1. webhook من خدمة خارجية لا يصل إلى n8n على جهازك، مع أنه يعمل في متصفحك أنت.\n2. الحد «لكل عنوان IP» تشترك فيه مع غرباء، فقد تُرفض بسبب غيرك.\n\n**القاعدة:** أثناء التجربة استخدم نفقاً (tunnel)، وللعمل الحقيقي خادماً له عنوان عام. و NAT ليس جداراً نارياً: هو لا يمنع شيئاً يخرج من الداخل.',
       'The router gives all the machines at home one public address and keeps a table: «this reply belongs to that machine». That is **NAT**. So you can call everybody, and nobody can start a call to you, because the table has no line for it. Mobile operators do the same for thousands of customers together.\n\nTwo things follow:\n\n1. A webhook from an outside service does not reach n8n on your PC, even though it works in your own browser.\n2. A limit «per IP address» is shared with strangers, so you may be refused because of somebody else.\n\n**The rule:** use a tunnel while you are trying things, and a server with a public address for real work. NAT is not a firewall: it stops nothing that starts from inside.']),
    C(['أين يستمع البرنامج؟ ومن أين تنظر أنت؟', 'Where does the program listen, and where do you stand?'],
      ['البرنامج لا يختار منفذاً فقط، بل يختار **أين** يستمع: `127.0.0.1` لهذا الجهاز وحده، أو `0.0.0.0` لكل بطاقات الشبكة. وكلمة `localhost` تعني «أنا»، ومعناها يتغير بحسب من يقولها:\n\n| من يسأل | `localhost` عنده |\n|---|---|\n| المتصفح على جهازك | جهازك |\n| أمر على الخادم | الخادم |\n| برنامج داخل حاوية | **الحاوية نفسها** |\n\nلذلك n8n داخل Docker لا يجد برنامجاً على `localhost:3000`. استخدم اسم الخدمة في compose، أو `host.docker.internal` للجهاز المضيف في Docker Desktop.\n\nوداخل الحاوية يجب أن يستمع البرنامج على `0.0.0.0`، ثم تضيّق أنت عند النشر: `"127.0.0.1:5678:5678"`.\n\n**القاعدة:** اختبر من المكان الذي يعمل فيه البرنامج، لا من جهازك.',
       'A program chooses not only a port but also **where** it listens: `127.0.0.1` for this machine only, or `0.0.0.0` for every network card. And the word `localhost` means «me», so its meaning depends on who says it:\n\n| Who asks | Their `localhost` |\n|---|---|\n| the browser on your PC | your PC |\n| a command on the server | the server |\n| a program inside a container | **the container itself** |\n\nThat is why n8n in Docker does not find a program on `localhost:3000`. Use the name of the service in compose, or `host.docker.internal` for the host machine in Docker Desktop.\n\nInside a container the program must listen on `0.0.0.0`, and you narrow it down when you publish the port: `"127.0.0.1:5678:5678"`.\n\n**The rule:** test from the place where the program runs, not from your PC.'],
      [{ run: 'py', code: R`import socket

def open_to(host, port):
    try: socket.create_connection((host, port), timeout=5).close(); return "open"
    except OSError: return "refused"

# 127.0.0.2 is another address of this same machine: it stands here for «the network card»
for listen_on in ("127.0.0.1", "0.0.0.0"):
    with socket.create_server((listen_on, 0)) as server:
        port = server.getsockname()[1]
        print(f"listening on {listen_on:9} | by 127.0.0.1: {open_to('127.0.0.1', port):7} | by the other address: {open_to('127.0.0.2', port)}")`, out: 'listening on 127.0.0.1 | by 127.0.0.1: open    | by the other address: refused\nlistening on 0.0.0.0   | by 127.0.0.1: open    | by the other address: open' }]),
    C(['الأسماء: ما يكفيك من DNS', 'Names: just enough DNS'],
      ['| السجل | يقول | متى؟ |\n|---|---|---|\n| `A` / `AAAA` | عنوان IPv4 / IPv6 | خادم بعنوان ثابت |\n| `CNAME` | «أنا اسم آخر لذلك الاسم» | خدمة مستضافة قد يتغير عنوانها |\n| `MX` | خادم البريد | استقبال البريد |\n| `TXT` | نص | إثبات الملكية، وقواعد البريد |\n\n- `CNAME` **ليس تحويلاً**: العنوان في المتصفح لا يتغير. لتحويل `www` إلى الاسم القصير تحتاج إلى تحويل HTTP أيضاً. ولا يوضع `CNAME` على النطاق الأساسي نفسه.\n- الشركة التي باعتك الاسم والشركة التي تحمل سجلاته قد تكونان مختلفتين. عدّل السجل عند الثانية.\n- لا تنشر سجل `AAAA` إلا إذا كان الخادم يجيب فعلاً على IPv6؛ وإلا فشل عند بعض الزوار فقط، وهو أصعب عطل تبحث عنه.\n- البرنامج يقرأ ملف `hosts` على الجهاز **قبل** أن يسأل DNS. فإذا قال `nslookup` شيئاً وفعل البرنامج غيره، فابحث عن سطر منسي هناك.',
       '| Record | It says | When? |\n|---|---|---|\n| `A` / `AAAA` | an IPv4 / IPv6 address | a server with a fixed address |\n| `CNAME` | «I am another name for that name» | a hosted service whose address may change |\n| `MX` | the mail server | receiving mail |\n| `TXT` | text | proof of ownership, mail rules |\n\n- A `CNAME` is **not a redirect**: the address in the browser does not change. To send `www` to the short name you also need an HTTP redirect. And a `CNAME` does not go on the bare domain itself.\n- The company that sold you the name and the one that holds its records may be different. Change the record at the second one.\n- Publish an `AAAA` record only if the server really answers on IPv6; otherwise it fails for some visitors only, which is the hardest fault to find.\n- A program reads the `hosts` file on the machine **before** it asks DNS. If `nslookup` says one thing and the program does another, look for a forgotten line there.']),
    C(['نقل الموقع إلى خادم جديد: قوة TTL', 'Moving to a new server: the power of TTL'],
      ['لكل سجل DNS عمر اسمه **TTL**، بالثواني. وحتى ينتهي يحتفظ الآخرون بالجواب القديم، ولا تستطيع أن تجبرهم على نسيانه. لذلك يبدأ النقل **قبل يوم**:\n\n1. اخفض TTL إلى 300، وانتظر حتى يمضي العمر **القديم** كله.\n2. انقل البيانات، وجرّب الخادم الجديد بعنوانه مباشرة.\n3. غيّر العنوان، واترك الخادم القديم يجيب بضع ساعات.\n4. بعد أن يستقر كل شيء، ارفع TTL.\n\nالمثال ذاكرة DNS صغيرة بساعة وهمية: السجل يتغير عند الثانية 100، والنتيجة تختلف بحسب TTL.',
       'Every DNS record has a lifetime called **TTL**, in seconds. Until it ends other machines keep the old answer, and you cannot make them forget it. So a move starts **a day early**:\n\n1. Lower the TTL to 300, and wait until the whole **old** lifetime has passed.\n2. Move the data, and try the new server directly by its address.\n3. Change the address, and leave the old server answering for a few hours.\n4. When everything has settled, raise the TTL again.\n\nThe example is a small DNS cache with a pretend clock: the record changes at second 100, and the result depends on the TTL.'],
      [{ run: 'py', code: R`def visitors_see(ttl, change_at=100):
    kept, until, seen = None, -1, []
    for now in (0, 150, 400, 3500, 3700):
        if now >= until:                                    # too old: ask again
            kept = "new" if now >= change_at else "old"
            until = now + ttl
        seen.append(f"{now}s:{kept}")
    return "  ".join(seen)

print("TTL 3600:", visitors_see(3600))
print("TTL 300: ", visitors_see(300))`, out: 'TTL 3600: 0s:old  150s:old  400s:old  3500s:old  3700s:new\nTTL 300:  0s:old  150s:old  400s:new  3500s:new  3700s:new' }]),
    C(['الشهادة: أربعة أعطال، وتجديد لا يعتمد على الذاكرة', 'The certificate: four faults, and a renewal nobody has to remember'],
      ['TLS يعد بشيئين: لا أحد يقرأ، **و**هذا هو الخادم الحقيقي. وإيقاف الفحص («تجاهل خطأ الشهادة») يضيّع الوعد الثاني، فلا تفعله عند عميل أبداً. اقرأ أي الأربعة هو:\n\n- **منتهية:** التجديد معطّل.\n- **اسم آخر:** الشهادة لـ `www` وأنت تنادي الاسم القصير.\n- **سلسلة ناقصة:** المتصفح راضٍ والسكربت يشتكي. الخادم لا يرسل الشهادة الوسيطة؛ ركّب السلسلة كاملة.\n- **جهة لا تثق بها:** شهادة داخلية تحتاج إلى إضافة جهتها إلى الجهاز.\n\nوأعمار الشهادات المجانية تقصر: أعلنت Let’s Encrypt النزول من 90 يوماً إلى 64 في فبراير 2027، ثم 45 في 2028. فأي مهمة مكتوب فيها «كل 60 يوماً» ستتعطل.\n\n**القاعدة:** دع الوكيل (مثل Caddy) يجدّد وحده عند ثلثي العمر، ونبّه نفسك عندما يبقى **أقل من ربع العمر**. وهذا التنبيه معناه «التجديد معطّل»، لا «جدّد الآن».',
       'TLS promises two things: nobody can read this, **and** this is the real server. Switching the check off («ignore certificate errors») throws the second promise away, so never do it for a client. Read which of the four it is:\n\n- **Expired:** the renewal is broken.\n- **Another name:** the certificate is for `www` and you call the short name.\n- **Incomplete chain:** the browser is happy and the script complains. The server does not send the middle certificate; install the full chain.\n- **An issuer you do not trust:** an inside certificate, whose issuer must be added to the machine.\n\nFree certificates are getting shorter lives: Let’s Encrypt has announced a step from 90 days to 64 in February 2027, then to 45 in 2028. Any job that says «every 60 days» will break.\n\n**The rule:** let the proxy (such as Caddy) renew by itself at two thirds of the life, and warn yourself when **less than a quarter** is left. That warning means «the renewal is broken», not «renew now».'],
      [{ run: 'py', code: R`for life in (90, 64, 45, 6):
    renew, warn = life * 2 // 3, life - life // 4
    fixed = "still fine" if 60 < life else "EXPIRED before the job runs"
    print(f"life {life:2} days: renew on day {renew:2}, warn after day {warn:2} | a job every 60 days: {fixed}")`, out: 'life 90 days: renew on day 60, warn after day 68 | a job every 60 days: still fine\nlife 64 days: renew on day 42, warn after day 48 | a job every 60 days: still fine\nlife 45 days: renew on day 30, warn after day 34 | a job every 60 days: EXPIRED before the job runs\nlife  6 days: renew on day  4, warn after day  5 | a job every 60 days: EXPIRED before the job runs' }]),
    C(['الجدار الناري: أول قاعدة تطابق تفوز', 'A firewall: the first rule that matches wins'],
      ['الجدار يقرأ القواعد بالترتيب ويقف عند أول تطابق. فالقواعد الثلاث نفسها بترتيب آخر تعطي جواباً آخر.\n\n- الأصل: **امنع القادم**، ثم افتح منافذ محددة بأسمائها.\n- الجدران الحديثة تتذكر الاتصالات المفتوحة، فلا تحتاج إلى قاعدة للأجوبة.\n- المنع بصمت (drop) يظهر عند الطرف الآخر كانتظار طويل، والرفض (reject) يظهر فوراً. لهذا يدلّك الصمت على الجدار.\n- فكّر في **الخارج** أيضاً: خادم مخترق يتصل بأي مكان يستطيع أن يرسل بياناتك إلى أي مكان.\n- على خادم Docker انتبه: المنافذ المنشورة قد تتجاوز `ufw` (شرحناه في n8n، الأسبوع 21).',
       'A firewall reads its rules in order and stops at the first match. The same three rules in another order give another answer.\n\n- Start from **deny incoming**, then open named ports.\n- Modern firewalls remember open conversations, so replies need no rule.\n- A silent block (drop) looks like a long wait on the other side; a refusal (reject) shows at once. That is why silence points to a firewall.\n- Think about **outgoing** too: a broken-into server that can call anywhere can send your data anywhere.\n- On a Docker server take care: published ports can go past `ufw` (explained in n8n, week 21).'],
      [{ run: 'node', code: R`const decide = (rules, packet) => {
  for (const [action, test, name] of rules) if (test(packet)) return action + "  (" + name + ")";
  return "block  (nothing matched)";
};
const web    = ["allow", p => p.port === 443, "web for everybody"];
const office = ["allow", p => p.port === 22 && p.from.startsWith("203.0.113."), "SSH from the office"];
const rest   = ["block", () => true, "block the rest"];

const visitor = { from: "198.51.100.7", port: 443 }, stranger = { from: "198.51.100.7", port: 22 };
console.log("right order, web:", decide([web, office, rest], visitor));
console.log("right order, SSH:", decide([web, office, rest], stranger));
console.log("wrong order, web:", decide([rest, web, office], visitor));`, out: 'right order, web: allow  (web for everybody)\nright order, SSH: block  (block the rest)\nwrong order, web: block  (block the rest)' }]),
    C(['الوكيل العكسي: الفرق بين 502 و504', 'A reverse proxy: the difference between 502 and 504'],
      ['الوكيل العكسي يقف أمام برامجك: يحمل الشهادة، ويختار الخدمة، ويضيف عنوان الزائر في ترويسة. وله **صبر محدود**.\n\n- `502`: ناديت البرنامج فلم أجد أحداً. ابحث في البرنامج: هل يعمل؟ هل المنفذ الداخلي صحيح؟\n- `504`: وجدته، لكنه تأخر. والأخطر أن **العمل قد يكتمل** بعد أن يئس الزائر، فيعيد المحاولة ويُنفَّذ مرتين.\n\n**القاعدة:** أجب على webhook فوراً بـ `202`، واعمل بعد ذلك، واجعل العمل يحتمل التكرار. ولا ترفع صبر الوكيل إلى دقائق.\n\nالمثال وكيل كامل في عشرة أسطر، وخلفه برنامج نبطئه ثم نوقفه.',
       'A reverse proxy stands in front of your programs: it holds the certificate, picks the service, and adds the visitor’s address in a header. It also has **limited patience**.\n\n- `502`: I called the program and found nobody. Look at the program: is it running? Is the inner port right?\n- `504`: I found it, but it took too long. The danger is that **the work may still finish** after the visitor gave up, so they try again and it is done twice.\n\n**The rule:** answer a webhook at once with `202`, do the work afterwards, and make the work safe to repeat. Do not raise the proxy’s patience to minutes.\n\nThe example is a whole proxy in ten lines, with a program behind it that we slow down and then stop.'],
      [{ run: 'node', code: R`import http from "node:http";
const start = server => new Promise(ok => server.listen(0, "127.0.0.1", () => ok(server.address().port)));

let delay = 0;
const app = http.createServer((ask, answer) => setTimeout(() => answer.end("done"), delay));
const appPort = await start(app);

const proxy = http.createServer((ask, answer) => {
  const inner = http.request({ host: "127.0.0.1", port: appPort, path: ask.url, agent: false }, reply => {
    answer.writeHead(reply.statusCode); reply.pipe(answer);
  });
  inner.setTimeout(200, () => { answer.writeHead(504).end(); inner.destroy(); });   // out of patience
  inner.on("error", () => { if (!answer.headersSent) answer.writeHead(502).end(); });   // nobody there
  inner.end();
});
const url = "http://127.0.0.1:" + await start(proxy);

console.log("the program is fine:    ", (await fetch(url)).status);
delay = 700;
console.log("the program is slow:    ", (await fetch(url)).status);
app.close(); app.closeAllConnections();
console.log("the program is stopped: ", (await fetch(url)).status);
proxy.close(); proxy.closeAllConnections();`, out: 'the program is fine:     200\nthe program is slow:     504\nthe program is stopped:  502' }]),
    C(['المسافة، والصبر، وإعادة استخدام الاتصال', 'Distance, patience and reusing a connection'],
      ['السرعة (bandwidth) هي الكمية، أما **التأخير** (latency) فهو المسافة، وخط أوسع لا يقصّرها. وكل اتصال HTTPS جديد يدفع ثلاث رحلات ذهاباً وإياباً قبل أول حرف؛ والاتصال المفتوح يدفع رحلة واحدة. فخمسون نداء إلى خادم يبعد 80 ميلي ثانية: 12 ثانية باتصالات جديدة، ونحو 4 ثوانٍ باتصال واحد.\n\n- افتح الاتصال مرة واستخدمه في الحلقة: `Agent` مع `keepAlive` في Node، و `Session` في مكتبة `requests` في Python.\n- ضع **مهلتين**: قصيرة للاتصال (5 ثوانٍ)، وأطول للجواب.\n- «أُرسل» لا تعني «نُفِّذ»: تأكيد TCP يعني أن الجهاز استلم البايتات، لا أن البرنامج عمل. انتظر جواب البرنامج نفسه.\n\n**القاعدة:** كل شيء بطيء؟ المشكلة عندك. خدمة واحدة بطيئة؟ عندهم، أو في الطريق إليهم.',
       'Bandwidth is how much; **latency** is how far, and a wider line does not shorten the distance. Every new HTTPS connection pays three round trips before the first letter; an open one pays a single trip. So fifty calls to a server 80 milliseconds away take 12 seconds with new connections and about 4 with one connection.\n\n- Open the connection once and use it in the loop: an `Agent` with `keepAlive` in Node, a `Session` in Python’s `requests` library.\n- Set **two time limits**: a short one for connecting (5 seconds), a longer one for the answer.\n- «Sent» does not mean «done»: a TCP confirmation says the machine received the bytes, not that the program did the work. Wait for the program’s own answer.\n\n**The rule:** everything is slow? The problem is on your side. One service is slow? It is theirs, or on the way to them.'],
      [{ run: 'node', code: R`import http from "node:http";
let connections = 0;
const server = http.createServer((ask, answer) => answer.end("ok"));
server.on("connection", () => connections++);
await new Promise(ok => server.listen(0, "127.0.0.1", ok));

const call = agent => new Promise((ok, no) =>
  http.get({ port: server.address().port, host: "127.0.0.1", agent }, r => r.resume().on("end", () => setImmediate(ok))).on("error", no));

for (const keepAlive of [false, true]) {
  connections = 0;
  const agent = new http.Agent({ keepAlive });
  for (let i = 0; i < 20; i++) await call(agent);
  console.log("20 calls, keepAlive " + keepAlive + ": " + connections + " connections");
  agent.destroy();
}
server.close();`, out: '20 calls, keepAlive false: 20 connections\n20 calls, keepAlive true: 1 connections' }]),
    C(['نفق أم VPN؟ وأي الشبكات تتصادم؟', 'A tunnel or a VPN, and which networks collide?'],
      ['كلها تضع محادثة داخل محادثة أخرى. والاختيار بحسب الحاجة:\n\n| الحاجة | استخدم |\n|---|---|\n| فتح لوحة أو قاعدة خاصة من جهازك | `ssh -L` |\n| استقبال webhook في البيت أثناء التجربة | خدمة أنفاق، أو `ssh -R` إلى خادمك |\n| عدة أشخاص يصلون إلى خدمات خاصة كل يوم | WireGuard: زوج مفاتيح لكل جهاز |\n| شبكة مكتب عميل لها قواعدها | الـ VPN الخاص بهم، بحساب باسمك وحدك |\n\nوأشهر عطل بعد الاتصال: «VPN متصل ولا شيء يجيب». السبب أن شبكة البيت وشبكة المكتب تستخدمان العناوين نفسها، فيظن جهازك أن الطرف الآخر بجانبه. اختر للمكتب نطاقاً غير مألوف من البداية، مثل `10.83.4.0/24`، بدل `192.168.1.0/24`.',
       'All of them put one conversation inside another. Choose by the need:\n\n| The need | Use |\n|---|---|\n| open a private panel or database from your PC | `ssh -L` |\n| receive a webhook at home while trying things | a tunnel service, or `ssh -R` to your server |\n| several people reach private services every day | WireGuard: one pair of keys per device |\n| a client’s office network with its own rules | their VPN, with an account in your name only |\n\nThe usual fault after connecting: «the VPN is connected and nothing answers». The home network and the office network use the same addresses, so your PC believes the other side is next to it. Choose an unusual range for the office from the start, such as `10.83.4.0/24`, instead of `192.168.1.0/24`.'],
      [{ run: 'py', code: R`from ipaddress import ip_network
from itertools import combinations

networks = {"home": "192.168.1.0/24", "office": "192.168.0.0/16", "containers": "172.18.0.0/16", "new office": "10.83.4.0/24"}
for (a, x), (b, y) in combinations(networks.items(), 2):
    if ip_network(x).overlaps(ip_network(y)): print(f"collision: {a} {x} with {b} {y}")
print("checked", len(list(combinations(networks, 2))), "pairs")`, out: 'collision: home 192.168.1.0/24 with office 192.168.0.0/16\nchecked 6 pairs' }]),
    C(['الطريقة: اصعد السلّم وقف عند أول درجة تفشل', 'The method: climb the ladder and stop at the first step that fails'],
      ['اكتب أولاً النداء بدقة: **من أين، إلى أي اسم، أي منفذ، منذ متى، وما الذي تغيّر؟** ثم:\n\n| الدرجة | Linux | Windows (PowerShell) |\n|---|---|---|\n| عندي عنوان وطريق؟ | `ip a` ثم `ip route` | `ipconfig /all` |\n| الاسم يعطي العنوان الصحيح؟ | `getent hosts NAME` | `Resolve-DnsName NAME` |\n| المنفذ يفتح؟ | `nc -vz NAME 443` | `Test-NetConnection NAME -Port 443` |\n| الشهادة مقبولة؟ | `curl -v https://NAME` | `curl.exe -v https://NAME` |\n| ماذا يقول HTTP؟ | `curl -i https://NAME` | `curl.exe -i https://NAME` |\n\nوإذا كان الخادم لك فابدأ من الطرف الآخر: هل البرنامج يعمل؟ هل يظهر في `ss -tlnp` بالعنوان والمنفذ الصحيحين؟ هل يجيب `curl` **من الخادم نفسه**؟ ثم عبر الوكيل، ثم من الخارج. يعمل من الداخل ويفشل من الخارج يعني: جدار، أو عنوان استماع، أو وكيل.\n\nوثلاث عادات: غيّر شيئاً واحداً في كل مرة، وأعد ما لم ينفع إلى أصله، واكتب الحل حيث سيبحث من بعدك. وفشل `ping` لا يثبت شيئاً، لأن أجهزة كثيرة تتجاهله عمداً.',
       'First write the call exactly: **from where, to which name, which port, since when, and what changed?** Then:\n\n| The step | Linux | Windows (PowerShell) |\n|---|---|---|\n| do I have an address and a route? | `ip a`, then `ip route` | `ipconfig /all` |\n| does the name give the right address? | `getent hosts NAME` | `Resolve-DnsName NAME` |\n| does the port open? | `nc -vz NAME 443` | `Test-NetConnection NAME -Port 443` |\n| is the certificate accepted? | `curl -v https://NAME` | `curl.exe -v https://NAME` |\n| what does HTTP say? | `curl -i https://NAME` | `curl.exe -i https://NAME` |\n\nIf the server is yours, start from the other end: is the program running? Does `ss -tlnp` show it on the right address and port? Does `curl` answer **on the server itself**? Then through the proxy, then from outside. Works inside and fails outside means a firewall, a listening address or the proxy.\n\nThree habits: change one thing at a time, put back whatever did not help, and write the solution where the next person will look. A failed `ping` proves nothing, because many machines ignore it on purpose.'])
  ],
  mistakes: [
    C(['ساعات على الجدار الناري بسبب «refused»', 'Hours on the firewall because of «refused»'],
      ['الرفض الفوري يعني أنك **وصلت** إلى الجهاز. لا أحد يستمع على ذلك المنفذ. ابدأ بـ `ss -tlnp` على الخادم: هل البرنامج يعمل؟ على `127.0.0.1` فقط؟ على منفذ آخر؟',
       'An immediate refusal means that you **did reach** the machine. Nobody is listening on that port. Start with `ss -tlnp` on the server: is the program running? Only on `127.0.0.1`? On another port?']),
    C(['العمل نُفِّذ مرتين بعد 504', 'The work was done twice after a 504'],
      ['انتظر الوكيل 60 ثانية ثم أجاب 504، فأعاد المرسل المحاولة، والمحاولة الأولى كانت ما زالت تعمل. أجب بـ `202` فوراً، وتحقق من رقم الطلب قبل التنفيذ.',
       'The proxy waited 60 seconds and answered 504, so the sender tried again while the first try was still working. Answer `202` at once, and check the order number before you do the work.']),
    C(['API يعمل من جهازك ويعطي 403 من الخادم', 'The API works from your PC and gives 403 from the server'],
      ['الشريك يسمح بعناوين محددة، أو يمنع عناوين شركات الاستضافة. المفتاح سليم. أعطهم عنوان خادمك الثابت، ولا تبحث عن طريق للالتفاف.',
       'The partner allows only listed addresses, or blocks the ranges of hosting companies. The key is fine. Give them the fixed address of your server; do not look for a way around it.']),
    C(['إيقاف فحص الشهادة «مؤقتاً»', 'Switching off the certificate check «for now»'],
      ['المؤقت يبقى سنة. ومن تلك اللحظة يستطيع أي وسيط أن يقرأ مفاتيحك. اعرف أي الأعطال الأربعة هو: أغلبها سلسلة ناقصة تُصلَح في خمس دقائق عند صاحب الخادم.',
       '«For now» lasts a year. From that moment anyone in the middle can read your keys. Find out which of the four faults it is: most are an incomplete chain, which the owner of the server fixes in five minutes.'])
  ],
  tasks: [
    K(['متجر يقول: «webhook الدفع يفشل دائماً»، ورابطه `http://192.168.1.15:5678/webhook/pay`. ما السبب، وما الحل للتجربة وللعمل الحقيقي؟', 'A shop says «the payment webhook always fails», and its address is `http://192.168.1.15:5678/webhook/pay`. What is the cause, and what is the fix for a trial and for real work?'],
      ['العنوان داخلي، فلا تصل إليه بوابة الدفع من الإنترنت أبداً، مع أنه يفتح في متصفح المتجر.\n\n- **للتجربة:** نفق يعطيك اسماً عاماً مؤقتاً.\n- **للعمل:** خادم بعنوان عام، واسم، وشهادة. ولا تفتح المنفذ 5678 على الراوتر: لوحة n8n نفسها ستصبح مكشوفة، و HTTP بلا تشفير.',
       'It is an inside address, so the payment company can never reach it from the internet, even though it opens in the shop’s own browser.\n\n- **For a trial:** a tunnel, which gives you a temporary public name.\n- **For real work:** a server with a public address, a name and a certificate. Do not open port 5678 on the router: the n8n panel itself would be exposed, over HTTP with no encryption.']),
    K(['اكتب دالة تأخذ ما نعرفه عن العطل وتعيد الفحص التالي.', 'Write a function that takes what we know about the fault and returns the next check.'],
      ['هذه هي طريقة السلّم مكتوبة ككود: أول درجة فاشلة هي الجواب. جرّب أن تضيف حالة «اتصل ثم صمت».', 'This is the ladder written as code: the first step that fails is the answer. Try adding the case «connected, then silence».'],
      [{ run: 'py', code: R`def next_check(name=True, port="open", tls=True, status=200):
    if not name:            return "the DNS record, then the hosts file"
    if port == "refused":   return "ss -tlnp on the server: running? right port?"
    if port == "silence":   return "firewall, address, is the machine on?"
    if not tls:             return "the certificate: expired, name, chain or issuer?"
    if status == 502:       return "is the program behind the proxy running?"
    if status == 504:       return "answer first, work later"
    if status in (401, 403, 404): return "key, permission, path: the network is fine"
    return "nothing: it works"

print(next_check(name=False))
print(next_check(port="refused"))
print(next_check(port="silence"))
print(next_check(tls=False))
print(next_check(status=504))
print(next_check())`, out: 'the DNS record, then the hosts file\nss -tlnp on the server: running? right port?\nfirewall, address, is the machine on?\nthe certificate: expired, name, chain or issuer?\nanswer first, work later\nnothing: it works' }]),
    K(['ستنقل موقعاً إلى خادم جديد مساء الجمعة، و TTL الحالي 86400. اكتب الجدول الزمني.', 'You will move a site to a new server on Friday evening, and the TTL is now 86400. Write the timetable.'],
      ['1. **الخميس ظهراً على الأكثر:** اخفض TTL إلى 300. الرقم 86400 ثانية يعني يوماً كاملاً، فمن قرأ السجل قبل التغيير بدقيقة يحتفظ به حتى الجمعة ظهراً.\n2. **الجمعة عصراً:** الخادم الجديد جاهز ومجرَّب بعنوانه، والبيانات منسوخة.\n3. **الجمعة مساءً:** أوقف الكتابة على القديم، وانسخ آخر البيانات، ثم غيّر السجل. بعد خمس دقائق يرى الجميع الجديد.\n4. **السبت:** راقب سجل القديم حتى يهدأ، ثم أوقفه. وبعد أسبوع ارفع TTL.',
       '1. **Thursday noon at the latest:** lower the TTL to 300. 86400 seconds is a whole day, so anyone who read the record a minute before your change keeps it until Friday noon.\n2. **Friday afternoon:** the new server is ready and tried by its address, and the data is copied.\n3. **Friday evening:** stop writing on the old one, copy the last data, then change the record. Five minutes later everybody sees the new one.\n4. **Saturday:** watch the old server’s log until it goes quiet, then stop it. A week later raise the TTL.']),
    K(['من داخل حاوية n8n: `connect ECONNREFUSED 127.0.0.1:5432`، مع أن Postgres يعمل في حاوية أخرى. لماذا؟ وما التغيير؟', 'From inside the n8n container: `connect ECONNREFUSED 127.0.0.1:5432`, although Postgres is running in another container. Why, and what do you change?'],
      ['`127.0.0.1` داخل الحاوية هو الحاوية نفسها، ولا أحد يستمع فيها على 5432. اكتب **اسم الخدمة** من ملف compose، مثل `db`، ولا حاجة إلى نشر المنفذ على الجهاز أصلاً: الحاويتان على شبكة compose نفسها.',
       '`127.0.0.1` inside the container is the container itself, and nobody listens there on 5432. Write the **name of the service** from the compose file, such as `db`. There is no need to publish the port on the machine at all: both containers are on the same compose network.'])
  ],
  quiz: [
    Q(['رفض الاتصال فوراً (connection refused). ماذا يثبت؟', 'The connection was refused at once. What does it prove?'],
      [['الاسم خاطئ', 'The name is wrong'], ['وصلت إلى الجهاز ولا أحد يستمع على المنفذ', 'You reached the machine and nobody listens on that port'], ['الجهاز مطفأ', 'The machine is off']], 1,
      ['الجهاز المطفأ لا يرفض، بل يصمت.', 'A machine that is off does not refuse; it stays silent.']),
    Q(['أي عنوان من هذه **عام**؟', 'Which of these is a **public** address?'],
      ['172.20.0.4', '192.168.50.9', '172.32.0.5'], 2,
      ['النطاق الداخلي ينتهي عند 172.31، و172.32 بعده.', 'The inside range ends at 172.31, and 172.32 comes after it.']),
    Q(['غيّرت سجل DNS قبل دقيقة وTTL يوم كامل. من يرى الجديد الآن؟', 'You changed a DNS record a minute ago and the TTL is a whole day. Who sees the new one now?'],
      [['الجميع', 'Everybody'], ['من لم يسأل عن الاسم خلال اليوم الماضي', 'Those who had not asked for the name during the last day'], ['لا أحد قبل أسبوع', 'Nobody for a week']], 1,
      ['من سأل سابقاً يحتفظ بالجواب القديم حتى ينتهي عمره.', 'Whoever asked before keeps the old answer until its lifetime ends.']),
    Q(['المتصفح يفتح الموقع، والسكربت يقول «unable to verify the first certificate». السبب الأرجح؟', 'The browser opens the site, and the script says «unable to verify the first certificate». The most likely cause?'],
      [['الخادم لا يرسل الشهادة الوسيطة', 'The server does not send the middle certificate'], ['الشهادة منتهية', 'The certificate has expired'], ['كلمة السر خاطئة', 'The password is wrong']], 0,
      ['المتصفحات تحاول إكمال السلسلة بنفسها، والسكربتات لا تفعل. لو كانت منتهية لاشتكى الاثنان.', 'Browsers try to complete the chain themselves; scripts do not. If it had expired, both would complain.']),
    Q(['الفرق بين 502 و504؟', 'The difference between 502 and 504?'],
      [['502 من الشبكة و504 من المتصفح', '502 comes from the network and 504 from the browser'], ['502 البرنامج غير موجود، و504 البرنامج بطيء', '502: the program is not there; 504: the program is slow'], ['لا فرق', 'None']], 1,
      ['وفي حالة 504 قد يكتمل العمل بعد الرد، فاحذر التكرار.', 'With a 504 the work may still finish after the reply, so beware of doing it twice.']),
    Q(['تنبيه: «بقي أقل من ربع عمر الشهادة». ماذا يعني؟', 'A warning: «less than a quarter of the certificate’s life is left». What does it mean?'],
      [['كل شيء طبيعي', 'All is normal'], ['التجديد الآلي معطّل', 'The automatic renewal is broken'], ['اشترِ شهادة مدفوعة', 'Buy a paid certificate']], 1,
      ['كان يجب أن تتجدد عند ثلثي العمر. ابحث عن سبب توقف التجديد.', 'It should have renewed at two thirds of its life. Find out why the renewal stopped.'])
  ],
  weeks: [['n8n', 21, 4], ['n8n', 21, 5], ['n8n', 2, 2], ['python', 24, 3], ['js', 14, 1]],
  links: [
    { t: 'MDN: How the web works', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works' },
    { t: 'Cloudflare Learning: What is DNS?', url: 'https://www.cloudflare.com/learning/dns/what-is-dns/' },
    { t: 'Let’s Encrypt: shorter certificate lifetimes', url: 'https://letsencrypt.org/2025/12/02/from-90-to-45' },
    { t: 'Docker: Networking', url: 'https://docs.docker.com/engine/network/' },
    { t: 'WireGuard: Quick start', url: 'https://www.wireguard.com/quickstart/' },
    { t: 'Python: ipaddress', url: 'https://docs.python.org/3/howto/ipaddress.html' }
  ]
});
})();
