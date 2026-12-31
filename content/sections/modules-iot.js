// modules.html: sensors and small devices, from the wire to n8n (type «module», assets/js/modules.js).
// Every example runs on a PC with invented readings: no board is needed to learn the ideas.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'iot', order: 20, kind: 'ls', type: 'module',
  title: T('إنترنت الأشياء: من الحساس إلى n8n', 'Internet of things: from the sensor to n8n'),
  nav: T('إنترنت الأشياء', 'Internet of things'),
  desc: T('حساس حرارة في غرفة تبريد، يرسل كل عشر دقائق، ويوقظك عند الخطر. يبدو سهلاً حتى تنقطع الشبكة، وتنفد البطارية، ويقول الحساس 85 درجة. تتعلم هنا الأفكار والحساب بأمثلة تعمل على حاسوبك دون شراء أي شيء، مع حدود السلامة بوضوح.',
    'A temperature sensor in a cold room reports every ten minutes and wakes you when there is danger. It looks easy until the network drops, the battery dies and the sensor says 85 degrees. Here you learn the ideas and the sums with examples that run on your PC, without buying anything, and with clear safety limits.'),
  items: [
    C(['السلامة أولاً، بلا استثناء', 'Safety first, with no exceptions'],
      ['- **كهرباء الحائط:** لا تفتح ولا توصّل ولا تبنِ شيئاً متصلاً بها، ولو كانت لوحة relay جاهزة. استعمل مقبساً ذكياً مغلقاً ومعتمداً، أو كهربائياً.\n- **الجهد:** 24 فولت أو أقل، من مصدر معتمد فيه حماية.\n- **بطاريات الليثيوم:** لا شحن دون شاحنها الصحيح ولا دون مراقبة، ولا خلية منتفخة. ابدأ ببطاريات AA.\n- **الحرارة:** لا تشغّل سخاناً من لوحتك.\n- **الناس:** لا إنذار حريق، ولا غاز، ولا جهاز طبي، ولا رافعة تعتمد على مشروع هواية.\n- غيّر الأسلاك والكهرباء **مفصولة** دائماً.\n\nوالقاعدة الأعم: السلامة تبقى **في المكان نفسه**. لا يكون سير عمل في السحابة هو الشيء الوحيد الذي يوقف الخطر.',
       '- **Wall electricity:** do not open, wire or build anything connected to it, even a ready relay board. Use a closed, certified smart plug, or an electrician.\n- **Voltage:** 24 volts or less, from a certified supply with protection.\n- **Lithium batteries:** no charging without the right charger or without watching, and never a swollen cell. Start with AA batteries.\n- **Heat:** do not switch a heater from your board.\n- **People:** no fire alarm, gas, medical device or hoist depends on a hobby project.\n- Always change wires with the power **disconnected**.\n\nThe wider rule: safety stays **on the spot**. A workflow in the cloud is never the only thing that stops a danger.']),
    C(['شريحة صغيرة أم حاسوب صغير؟', 'A small chip or a small computer?'],
      ['| | متحكم (ESP32, Pico) | حاسوب صغير (Raspberry Pi) |\n|---|---|---|\n| يشغّل | برنامجاً واحداً، فوراً | نظام Linux كاملاً |\n| بطارية | أشهر | ساعات |\n| حساس تماثلي | نعم | يحتاج شريحة إضافية |\n| كاميرا، قاعدة بيانات، Docker | لا | نعم |\n| انقطاع الكهرباء | لا يضره | قد يفسد بطاقة الذاكرة |\n\n**القاعدة:** حساس أو اثنان، أو بطارية: متحكم. كاميرا أو قاعدة أو وسيط رسائل: Raspberry Pi. وكثيراً **الاثنان**: عدة متحكمات ترسل إلى حاسوب صغير واحد في المكان، اسمه البوابة (gateway).',
       '| | Microcontroller (ESP32, Pico) | Small computer (Raspberry Pi) |\n|---|---|---|\n| Runs | one program, at once | a complete Linux |\n| Battery | months | hours |\n| Analogue sensor | yes | needs an extra chip |\n| Camera, database, Docker | no | yes |\n| Power cut | does no harm | may damage the memory card |\n\n**The rule:** one or two sensors, or a battery: a microcontroller. A camera, a database or a message broker: a Raspberry Pi. Often **both**: several microcontrollers report to one small computer on the spot, called the gateway.']),
    C(['ثلاثة حسابات قبل أول سلك', 'Three sums before the first wire'],
      ['الأطراف (pins) تحمل **إشارات لا طاقة**. واللوحات الشائعة تعمل على 3.3 فولت، و5 فولت على مدخل قد تقتلها.\n\n1. مقاومة المصباح: `R = (المصدر − جهد المصباح) / التيار`. ثم خذ القيمة القياسية الأعلى.\n2. تقليل 5 فولت إلى مدخل 3.3: مقاومتان.\n3. مجموع التيار على المصدر الواحد.\n\nوقبل كل سلك اسأل: كم فولتاً؟ وكم تياراً؟ وأين **الأرضي المشترك**؟ لوحتان لا تفهمان بعضهما دونه. والمحرك والمضخة لا يعلَّقان على طرف أبداً: لهما مصدر مستقل وترانزستور.',
       'Pins carry **signals, not power**. Common boards work at 3.3 volts, and 5 volts on an input may kill them.\n\n1. The LED’s resistor: `R = (supply − LED voltage) / current`. Then take the next higher standard value.\n2. Bringing 5 volts down for a 3.3 input: two resistors.\n3. The total current on one supply.\n\nBefore each wire ask: how many volts? how much current? where is the **shared ground**? Two boards do not understand each other without it. A motor or a pump never hangs on a pin: it has its own supply and a transistor.'],
      [{ run: 'py', code: R`STANDARD = [220, 270, 330, 390, 470, 560, 680, 820, 1000]

def led(supply, led_volts, amps):
    exact = (supply - led_volts) / amps
    r = next(s for s in STANDARD if s >= exact)
    return f"{exact:.0f} ohm -> use {r}, real current {(supply - led_volts) / r * 1000:.1f} mA"
def divider(volts, top, bottom):
    out = volts * bottom / (top + bottom)
    return f"{out:.2f} V {'safe' if out <= 3.3 else 'TOO HIGH for a 3.3 V pin'}"

print("red LED at 3 mA:  ", led(3.3, 2.0, 0.003))
print("5 V, 10k and 18k: ", divider(5, 10_000, 18_000))
print("5 V, 10k and 20k: ", divider(5, 10_000, 20_000))`, out: 'red LED at 3 mA:   433 ohm -> use 470, real current 2.8 mA\n5 V, 10k and 18k:  3.21 V safe\n5 V, 10k and 20k:  3.33 V TOO HIGH for a 3.3 V pin' }]),
    C(['من رقم إلى درجة حرارة', 'From a number to a temperature'],
      ['الحساس التماثلي يعطي **جهداً**، والمحوّل (ADC) يجعله رقماً من 0 إلى 4095. والمعادلة في ورقة بيانات الحساس.\n\nثم المعايرة: كل حساس يكذب قليلاً **بالطريقة نفسها** كل مرة. قِسه عند نقطتين معروفتين (ماء بثلج، وماء دافئ مع ميزان موثوق)، وصحح بمعادلة خط. رقم أدق على الشاشة ليس حقيقة أكثر.\n\nاحفظ الرقم الخام مع المصحّح: قد تكتشف بعد شهر أن المعايرة خطأ.',
       'An analogue sensor gives a **voltage**, and the converter (ADC) makes it a number from 0 to 4095. The formula is in the sensor’s datasheet.\n\nThen calibration: every sensor lies a little, **in the same way** each time. Measure it at two known points (water with ice, and warm water beside a trusted thermometer), and correct it with the equation of a line. More digits on the screen are not more truth.\n\nKeep the raw number with the corrected one: a month later you may find that the calibration was wrong.'],
      [{ run: 'py', code: R`def tmp36(reading, reference=3.3):                       # a common analogue temperature sensor
    volts = reading / 4095 * reference
    return volts * 100 - 50
print(f"reading 931 -> {tmp36(931):.1f} C")

def line(shown_low, true_low, shown_high, true_high):
    factor = (true_high - true_low) / (shown_high - shown_low)
    return lambda shown: true_low + (shown - shown_low) * factor
fix = line(2.0, 0.0, 42.0, 50.0)                         # it showed 2 in ice water, and 42 when the truth was 50
for shown in (2.0, 22.0, 42.0): print(f"shown {shown} -> really {fix(shown):.1f}")`, out: 'reading 931 -> 25.0 C\nshown 2.0 -> really 0.0\nshown 22.0 -> really 25.0\nshown 42.0 -> really 50.0' }]),
    C(['قفزة واحدة تفسد المتوسط', 'One jump spoils the average'],
      ['ثلاثة أنواع من الخطأ، ولكل منها علاج:\n\n- **ضجيج** عشوائي: عدة قراءات.\n- **انحراف** ثابت: معايرة.\n- **قفزة** كاذبة: **الوسيط** (median) يرميها، والمتوسط يوزعها على جيرانها.\n\nوبعض القيم **رسائل عطل** لا درجات: حساس DS18B20 المشهور يعطي 85 عند البداية، و127− عندما ينقطع سلكه. ارفضها واكتب «لا قراءة».\n\nكم مرة تقيس؟ غرفة تكفيها مرة كل دقيقة، لا خمسون في الثانية.',
       'Three kinds of error, and each has its cure:\n\n- random **noise**: several readings.\n- a steady **offset**: calibration.\n- a false **jump**: the **median** throws it away, the average spreads it over its neighbours.\n\nSome values are **fault messages**, not degrees: the well-known DS18B20 gives 85 when it starts, and −127 when its wire is broken. Refuse them and write «no reading».\n\nHow often do you measure? A room needs one reading a minute, not fifty a second.'],
      [{ run: 'py', code: R`from statistics import mean, median
seen = [21.0, 21.2, 85.0, 21.1, 21.3]
windows = [seen[i:i + 3] for i in range(3)]
print("mean:  ", [round(mean(w), 1) for w in windows])
print("median:", [median(w) for w in windows])

FAULTS = {85.0: "just started", -127.0: "wire broken"}
for value in (21.1, 85.0, -127.0): print(value, "->", f"no reading ({FAULTS[value]})" if value in FAULTS else "ok")`, out: 'mean:   [42.4, 42.4, 42.5]\nmedian: [21.2, 21.2, 21.3]\n21.1 -> ok\n85.0 -> no reading (just started)\n-127.0 -> no reading (wire broken)' }]),
    C(['زر واحد يُحسب ثلاثاً، ومروحة لا تهدأ', 'One press counts as three, and a restless fan'],
      ['الزر **يرتد**: يفتح ويغلق عدة مرات في أجزاء من الثانية. اقبل التغيير بعد ثلاث قراءات متساوية (20 إلى 50 مللي ثانية).\n\nوالمروحة عند حد **واحد** تعمل وتقف مع كل تذبذب. ضع حدين: تعمل فوق 25.5 وتقف تحت 24.5. اسمه hysteresis، والمبدأ نفسه يفيدك في أي **تنبيه** في n8n: حد للبدء وحد آخر للانتهاء، وإلا وصلتك عشرون رسالة.',
       'A button **bounces**: it opens and closes several times within a fraction of a second. Accept a change after three equal readings (20 to 50 milliseconds).\n\nA fan with **one** limit starts and stops with every small wobble. Give it two: on above 25.5 and off below 24.5. This is called hysteresis, and the same idea helps with any **alert** in n8n: one limit to start and another to end, or twenty messages reach you.'],
      [{ run: 'py', code: R`def debounce(samples, need=3):                            # one sample every 10 ms, 0 = pressed
    state, count, out = samples[0], 0, []
    for i, s in enumerate(samples):
        count = count + 1 if s != state else 0
        if count == need: state, count = s, 0; out.append(f"{i * 10} ms {'pressed' if s == 0 else 'released'}")
    return out
samples = [1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1]
print("naive presses:", sum(a == 1 and b == 0 for a, b in zip(samples, samples[1:])), "| real:", debounce(samples))

def switches(temps, on, off):
    fan, count = False, 0
    for t in temps:
        new = True if t > on else False if t < off else fan
        count += new != fan; fan = new
    return count
temps = [24.8, 25.1, 24.9, 25.2, 24.9, 25.6, 25.1, 24.9, 25.2, 24.4]
print("fan switches, one limit:", switches(temps, 25, 25), "| two limits:", switches(temps, 25.5, 24.5))`, out: 'naive presses: 3 | real: [\'60 ms pressed\', \'140 ms released\']\nfan switches, one limit: 8 | two limits: 2' }]),
    C(['لا تنتظر، بل انظر', 'Do not wait; look'],
      ['`sleep(60)` داخل البرنامج يجعل الجهاز **أصم** ستين ثانية: لا زر، ولا شبكة. بدلاً منه حلقة سريعة تسأل: هل مضى الوقت؟\n\nوعندما يصبح في البرنامج انتظاران أو كلمة «إلا إذا»، ارسم جدولاً قبل الكود: **في هذه الحالة، عند هذا الحدث، اذهب إلى هناك**. الخانات الفارغة هي الحالات التي نسيتها.\n\nوعدّاد المللي ثانية في اللوحة يعود إلى الصفر بعد 49.7 يوماً. اطرح بالباقي، كما في السطر الأخير، وإلا تعطل جهازك مرة كل سبعة أسابيع دون سبب واضح.',
       '`sleep(60)` inside the program makes the device **deaf** for sixty seconds: no button, no network. Use a fast loop instead that asks: has the time passed?\n\nOnce a program has two waits, or the word «unless», draw a table before the code: **in this state, on this event, go there**. The empty cells are the cases you forgot.\n\nThe millisecond counter on a board returns to zero after 49.7 days. Subtract with a remainder, as in the last line, or your device fails once every seven weeks with no clear reason.'],
      [{ run: 'py', code: R`GO = {("closed", "open"): "open", ("open", "close"): "closed",
      ("open", "60 s passed"): "ALARM", ("ALARM", "close"): "closed"}        # the door of a cold room

state, since = "closed", 0
for now, event in [(0, "open"), (40, "close"), (100, "open"), (130, "tick"), (160, "tick"), (175, "close")]:
    if event == "tick": event = "60 s passed" if now - since >= 60 else None
    new = GO.get((state, event))
    if new: state, since = new, now; print(f"{now:3} s -> {state}")

start, now = 4_294_967_290, 10                            # the counter went round
print("plain:", now - start, "| with a remainder:", (now - start) % 2**32, "ms")`, out: '  0 s -> open\n 40 s -> closed\n100 s -> open\n160 s -> ALARM\n175 s -> closed\nplain: -4294967280 | with a remainder: 16 ms' }]),
    C(['كم تعيش البطارية؟', 'How long does the battery live?'],
      ['التيار المتوسط = (تيار اليقظة × مدتها + تيار النوم × مدته) ÷ الدورة كلها. والعمر = السعة ÷ المتوسط.\n\nانظر إلى الأرقام: الإرسال كل دقيقة بدل كل ربع ساعة يحوّل أربعة أشهر إلى أسبوع. وتيار النوم مهم مثله، ولوحات التجربة تضيّع كثيراً في المصباح الصغير وشريحة USB.\n\n- أرسل عدة قراءات في اتصال واحد.\n- حدد وقتاً أقصى لمحاولة الاتصال، ثم نم. شبكة منقطعة تستهلك بطارية كاملة.\n\n**احسب، ثم قِس، ثم عِد العميل.**',
       'Average current = (awake current × awake time + sleep current × sleep time) ÷ the whole cycle. Life = capacity ÷ average.\n\nLook at the numbers: sending every minute instead of every quarter of an hour turns four months into a week. The sleep current matters as much, and development boards waste a lot in the small light and the USB chip.\n\n- Send several readings in one connection.\n- Set a maximum time for trying to connect, then sleep. A network that is down eats a whole battery.\n\n**Calculate, then measure, then promise the client.**'],
      [{ run: 'py', code: R`def days(every_s, asleep_ma=0.02, awake_ma=100, awake_s=6, capacity=2000):
    average = (awake_ma * awake_s + asleep_ma * (every_s - awake_s)) / every_s
    return average, capacity / average / 24
for name, args in {"every 15 minutes": (900,), "every minute": (60,), "every 15 minutes, board light on": (900, 2)}.items():
    average, life = days(*args)
    print(f"{name:32} {average:6.2f} mA  {life:4.0f} days")`, out: 'every 15 minutes                   0.69 mA   121 days\nevery minute                      10.02 mA     8 days\nevery 15 minutes, board light on   2.65 mA    31 days' }]),
    C(['صمّم الرسالة قبل الكود', 'Design the message before the code'],
      ['أقل رسالة مفيدة:\n\n- رقم الجهاز، و**رقم متسلسل**. الاثنان معاً يعرّفان الرسالة، لا الوقت.\n- وقت القياس بتوقيت UTC، وهل كانت الساعة مضبوطة. الجهاز يستيقظ أحياناً في سنة 2000.\n- القيمة **ووحدتها**.\n- إصدار الرسالة وإصدار البرنامج.\n\nوالخادم يضيف وقت وصولها. الفرق بين الوقتين يخبرك أن الشبكة كانت مقطوعة.\n\nوإن كان العدّاد يعود إلى الصفر عند إعادة التشغيل، فأضف رقم التشغيل (`boot`).',
       'The smallest useful message:\n\n- the device’s id and a **sequence number**. The two together identify a message; the time does not.\n- the time of measuring in UTC, and whether the clock was set. A device sometimes wakes up in the year 2000.\n- the value **and its unit**.\n- the version of the message and of the program.\n\nThe server adds the time of arrival. The difference between the two tells you that the network was down.\n\nIf the counter returns to zero at a restart, add the number of the start (`boot`).'],
      [{ code: R`{ "v": 1, "device": "cold-room-1", "boot": 14, "seq": 2087,
  "measured_at": "2026-12-20T03:10:00Z", "clock_ok": true,
  "measure": "temperature", "value": 4.6, "unit": "C", "fw": "1.3.0" }` }]),
    C(['MQTT أم webhook؟', 'MQTT or a webhook?'],
      ['**MQTT:** الأجهزة تنشر إلى وسيط (broker)، وغيرها يشترك. والعنوان مسار من العام إلى الخاص: `site/room1/temperature`. الرمز `+` مكان مستوى واحد، و `#` لكل ما تحته.\n\n- **QoS:** مستوى 0 قد يضيع، ومستوى 1 قد يتكرر. استعمل 1 وتجاهل المكرر.\n- **Retained:** الوسيط يحفظ آخر قيمة لمن يصل متأخراً. جيد للحالة، **وخطير للأوامر**: مضخة تعمل من جديد مع كل اتصال.\n- **Last will:** رسالة يتركها الجهاز عند الوسيط ليرسلها إذا اختفى. هذه إشارة «انقطع».\n\n**القاعدة:** أجهزة قليلة ترسل كل عدة دقائق: webhook بـ HTTPS يكفي. أجهزة كثيرة، أو أوامر عائدة، أو حالة حية: MQTT. وفي n8n عقدة `MQTT Trigger`.',
       '**MQTT:** devices publish to a broker and others subscribe. A topic is a path from general to specific: `site/room1/temperature`. The sign `+` stands for one level, and `#` for everything below.\n\n- **QoS:** level 0 may be lost, level 1 may be repeated. Use 1 and ignore repeats.\n- **Retained:** the broker keeps the last value for late arrivals. Good for a state, **dangerous for commands**: a pump starts again at every connection.\n- **Last will:** a message the device leaves with the broker, to be sent if it disappears. That is your «offline» signal.\n\n**The rule:** a few devices sending every few minutes: an HTTPS webhook is enough. Many devices, commands going back, or a live state: MQTT. n8n has an `MQTT Trigger` node.'],
      [{ run: 'py', code: R`def match(pattern, topic):
    p, t = pattern.split("/"), topic.split("/")
    for i, part in enumerate(p):
        if part == "#": return True
        if i >= len(t) or part not in ("+", t[i]): return False
    return len(p) == len(t)
for pattern in ("site/+/temperature", "site/#"):
    for topic in ("site/room1/temperature", "site/room1/rack2/temperature"):
        print(f"{pattern:19} {topic:29} {match(pattern, topic)}")

class Broker:
    def __init__(self): self.kept, self.subs = {}, []
    def subscribe(self, name, pattern):
        self.subs.append((name, pattern))
        for topic, m in self.kept.items():
            if match(pattern, topic): print(f"  {name} got (kept) {topic} = {m}")
    def publish(self, topic, m, retain=False):
        if retain: self.kept[topic] = m
        for name, pattern in self.subs:
            if match(pattern, topic): print(f"  {name} got {topic} = {m}")
b = Broker()
b.publish("site/room1/temperature", 4.6, retain=True)      # nobody is listening yet
b.publish("site/pump/command", "ON")                       # a command is never kept
b.subscribe("screen", "site/#")
b.publish("site/room1/state", "offline")                   # the last will of a device that vanished`, out: 'site/+/temperature  site/room1/temperature        True\nsite/+/temperature  site/room1/rack2/temperature  False\nsite/#              site/room1/temperature        True\nsite/#              site/room1/rack2/temperature  True\n  screen got (kept) site/room1/temperature = 4.6\n  screen got site/room1/state = offline' }]),
    C(['خزّن ثم أرسل ثم احذف', 'Store, then send, then delete'],
      ['اكتب القراءة على الجهاز أولاً، ثم أرسلها، واحذفها **بعد** جواب النجاح فقط.\n\nوإذا ضاع **الجواب** لا الرسالة، فسيرسلها الجهاز مرة أخرى، وهذا صحيح. لذلك يحتاج المستقبل مفتاحاً فريداً `(device, seq)` ويتجاهل المكرر. أربع رسائل وصلت، وثلاثة صفوف.\n\nوقرر الآن ماذا يحدث عندما تمتلئ الذاكرة: احذف الأقدم (شاشة حية)، أو ارفض الأحدث (دليل). وبعد انقطاع الكهرباء تعود كل الأجهزة معاً، فأضف وقتاً **عشوائياً** قبل المحاولة.',
       'Write the reading on the device first, then send it, and delete it only **after** a success answer.\n\nIf the **answer** is lost and not the message, the device sends it again, and that is right. So the receiver needs a unique key `(device, seq)` and ignores repeats. Four messages arrive, and there are three rows.\n\nDecide now what happens when the memory is full: drop the oldest (a live screen) or refuse the newest (evidence). After a power cut all the devices come back together, so add a **random** wait before trying.'],
      [{ run: 'py', code: R`import sqlite3
device, server = sqlite3.connect(":memory:"), sqlite3.connect(":memory:")
device.execute("CREATE TABLE outbox(seq INTEGER PRIMARY KEY, value REAL)")
server.execute("CREATE TABLE readings(device TEXT, seq INT, value REAL, PRIMARY KEY(device, seq))")
device.executemany("INSERT INTO outbox VALUES (?, ?)", [(1, 4.4), (2, 4.6), (3, 4.5)])
arrived, answers_to_lose = [], {2}

def send(seq, value):
    arrived.append(seq)
    server.execute("INSERT OR IGNORE INTO readings VALUES ('cold-room-1', ?, ?)", (seq, value))
    if seq in answers_to_lose: answers_to_lose.discard(seq); return False      # saved, but the answer was lost
    return True

for attempt in (1, 2):
    for seq, value in device.execute("SELECT * FROM outbox ORDER BY seq").fetchall():
        if not send(seq, value): break
        device.execute("DELETE FROM outbox WHERE seq = ?", (seq,))
count = lambda db, table: db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
print("arrived:", arrived, "| rows:", count(server, "readings"), "| still on the device:", count(device, "outbox"))`, out: 'arrived: [1, 2, 2, 3] | rows: 3 | still on the device: 0' }]),
    C(['المستقبل: وقّع، وافحص، ولا تكرر', 'The receiver: signed, checked, once'],
      ['لكل جهاز **مفتاحه**. يوقّع نص الرسالة، والخادم يحسب التوقيع نفسه ويقارن. ثم يفحص الشكل، ثم المكرر، ثم يجيب بسرعة ويعمل بعد ذلك.\n\nوفي n8n هذه هي الفروع نفسها: Webhook، ثم Code للتوقيع، ثم IF للشكل، ثم إدخال يتجاهل الموجود، ثم الرد.\n\n**اختبار الجهاز المسروق:** أي مفتاح تلغي؟ وهل يستمر الباقي؟ إن كان المفتاح واحداً للجميع فالجواب مؤلم.',
       'Each device has **its own key**. It signs the text of the message; the server works out the same signature and compares. Then it checks the shape, then repeats, then answers quickly and works afterwards.\n\nIn n8n these are the same branches: Webhook, then Code for the signature, then IF for the shape, then an insert that ignores what exists, then the reply.\n\n**The stolen device test:** which key do you cancel? Does the rest go on working? If everybody shares one key, the answer hurts.'],
      [{ run: 'node', code: R`import { createHmac, timingSafeEqual } from "node:crypto";
const keys = { "cold-room-1": "example-key-1", "cold-room-2": "example-key-2" };
const sign = (body, key) => createHmac("sha256", key).update(body).digest("hex");
const seen = new Set();

function receive(device, body, signature) {
  const key = keys[device];
  if (!key || signature.length !== 64 || !timingSafeEqual(Buffer.from(sign(body, key)), Buffer.from(signature))) return "401 bad signature";
  const m = JSON.parse(body);
  if (m.device !== device || !Number.isInteger(m.seq) || typeof m.value !== "number") return "400 bad shape";
  const id = m.device + "/" + m.seq;
  if (seen.has(id)) return "200 already have it";
  seen.add(id); return "201 saved";
}
const body = JSON.stringify({ device: "cold-room-1", seq: 7, value: 4.6 }), s = sign(body, "example-key-1");
console.log(receive("cold-room-1", body, s));
console.log(receive("cold-room-1", body, s));
console.log(receive("cold-room-1", body.replace("4.6", "9.9"), s));
delete keys["cold-room-1"];                                          // it was stolen
console.log(receive("cold-room-1", body, s));
const other = JSON.stringify({ device: "cold-room-2", seq: 1, value: 5 });
console.log(receive("cold-room-2", other, sign(other, "example-key-2")));`, out: '201 saved\n200 already have it\n401 bad signature\n401 bad signature\n201 saved' }]),
    C(['ماذا تحفظ؟ والصمت حدث أيضاً', 'What do you keep? And silence is an event too'],
      ['جدول ضيق واحد: `device, seq, measure, measured_at, received_at, value`. و`measure` جزء من المفتاح، وإلا أضاعت رسالة فيها حرارة ورطوبة إحداهما في صمت.\n\n- الخام لأسابيع، وملخص كل ساعة (أقل، متوسط، أكبر) لسنوات. **المتوسط وحده يخفي الحدث.**\n- ابدأ من قائمة الساعات **المتوقعة**: الساعة 12 غائبة، وهذا هو الخبر.\n- اعرض مع كل قيمة عمرها. شاشة تقول «4.5 درجة» والجهاز مات قبل أسبوع أسوأ من شاشة فارغة.\n- أرسل إلى n8n الأحداث والملخصات («الباب مفتوح منذ دقيقة»)، لا كل قراءة.\n\nو SQLite أو Postgres يكفي مبنى كاملاً.',
       'One narrow table: `device, seq, measure, measured_at, received_at, value`. `measure` is part of the key; otherwise a message with temperature and humidity silently loses one of them.\n\n- Raw values for weeks, and an hourly summary (lowest, mean, highest) for years. **The mean alone hides the event.**\n- Start from the list of **expected** hours: hour 12 is missing, and that is the news.\n- Show the age of each value. A screen that says «4.5 degrees» while the device died last week is worse than an empty screen.\n- Send n8n events and summaries («the door has been open for a minute»), not every reading.\n\nSQLite or Postgres is enough for a whole building.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE r(at TEXT, value REAL)")
db.executemany("INSERT INTO r VALUES (?, ?)", [("10:05", 4.0), ("10:20", 4.4), ("10:50", 13.0), ("11:10", 4.2), ("13:05", 4.6)])
for hour, n, low, middle, high in db.execute("""
    WITH RECURSIVE h(hour) AS (SELECT 10 UNION ALL SELECT hour + 1 FROM h WHERE hour < 13)
    SELECT h.hour, COUNT(value), MIN(value), ROUND(AVG(value), 1), MAX(value)
    FROM h LEFT JOIN r ON CAST(substr(at, 1, 2) AS INT) = h.hour GROUP BY h.hour"""):
    print(hour, "SILENT: ask why" if n == 0 else f"n={n} low={low} mean={middle} high={high}" + ("  <- event" if high > 8 else ""))`, out: '10 n=3 low=4.0 mean=7.1 high=13.0  <- event\n11 n=1 low=4.2 mean=4.2 high=4.2\n12 SILENT: ask why\n13 n=1 low=4.6 mean=4.6 high=4.6' }]),
    C(['من الطاولة إلى جهاز يعيش سنة', 'From the desk to a device that lives a year'],
      ['- **ثبّت** ما يجب أن يبقى: لحام أو براغٍ. وأبعد الحساس عن حرارة اللوحة، واختبره داخل العلبة **مغلقة**. والعلبة المعدنية تحجب Wi-Fi.\n- **Watchdog:** مؤقت يعيد تشغيل اللوحة إذا لم يصله «أنا بخير» من البرنامج. أرسل «بخير» من مكان واحد، بعد فحص كل شيء. وأرسل سبب إعادة التشغيل.\n- **الشبكة:** شبكة Wi-Fi منفصلة للأجهزة لا تصل إلى حواسيب المكتب. والأجهزة تتصل إلى الخارج، ولا تفتح منفذاً.\n- **التحديث** خُطّط له قبل التركيب: بجانب النسخة العاملة، بتوقيع مفحوص، ورجوع تلقائي إن لم تقل «أنا بخير». جهاز واحد أولاً، ثم بعضها، ثم الكل.\n\nوقبل التركيب: **افصل الكهرباء عشر مرات** وشاهده يعود.',
       '- **Fix** what must last: solder or screws. Keep the sensor away from the board’s heat, and test it in the box, **closed**. A metal box blocks Wi-Fi.\n- **Watchdog:** a timer that restarts the board if the program does not tell it «I am well». Say «well» from one place, after checking everything. And send the reason for each restart.\n- **Network:** a separate Wi-Fi for devices that cannot reach office computers. Devices call out; they open no port.\n- **Updating** is planned before installing: beside the working version, with a checked signature, and an automatic return if it does not say «I am well». One device first, then some, then all.\n\nBefore installing: **pull the plug ten times** and watch it come back.'])
  ],
  mistakes: [
    C(['اللوحة تعيد التشغيل كلما عملت المضخة', 'The board restarts whenever the pump starts'],
      ['مصدر واحد للاثنين، فيهبط الجهد لحظة البداية. مصدران منفصلان، والأرضي مشترك.',
       'One supply for both, so the voltage dips at the start. Two separate supplies, with a shared ground.']),
    C(['صحيح على الطاولة، خطأ في العلبة', 'Right on the desk, wrong in the box'],
      ['حرارة اللوحة نفسها، أو سلك طويل، أو وصلة مرتخية. غيّر شيئاً واحداً في كل مرة، وسجّل ما غيّرته.',
       'The board’s own heat, a long wire, or a loose contact. Change one thing at a time, and note what you changed.']),
    C(['البطارية عاشت أربعة أيام لا أربعة أشهر', 'The battery lived four days, not four months'],
      ['لم يُقس تيار النوم، أو كان الجهاز يحاول الاتصال دقيقة كاملة كلما غابت الشبكة. قِس وهو نائم، وحدد زمن المحاولة.',
       'Nobody measured the sleep current, or the device tried to connect for a full minute whenever the network was away. Measure it asleep, and limit the time of a try.']),
    C(['Raspberry Pi لا يبدأ بعد انقطاع الكهرباء', 'The Raspberry Pi does not start after a power cut'],
      ['كانت البطاقة تُكتب لحظة الانقطاع. كتابة أقل، وإيقاف نظيف أو UPS صغير، ونسخة من البطاقة **جرّبتها** فعلاً.',
       'The card was being written at that moment. Write less, shut down cleanly or use a small UPS, and keep a copy of the card that you have really **tried**.'])
  ],
  tasks: [
    K(['صيدلية تريد مراقبة ثلاجتين: تنبيه إذا زادت الحرارة عن 8 درجات لعشر دقائق، وتقرير شهري. ارسم الأجزاء.', 'A pharmacy wants to watch two fridges: an alert above 8 degrees for ten minutes, and a monthly report. Draw the parts.'],
      ['**في كل ثلاجة:** متحكم وحساس رقمي بسلك، قراءة كل دقيقة، وتخزين محلي عند الانقطاع. وصافرة **محلية** لا تحتاج شبكة.\n\n**الإرسال:** جهازان فقط، فيكفي webhook بـ HTTPS، ومفتاح لكل جهاز.\n\n**في n8n:** تحقق، خزّن في Postgres، ثم قاعدة: فوق 8 لعشر دقائق متصلة. ينتهي التنبيه تحت 7، لا تحت 8. وسير عمل ثانٍ كل ربع ساعة يسأل: من **صمت**؟\n\n**التقرير:** لكل ساعة أقل ومتوسط وأكبر، والساعات الناقصة ظاهرة.\n\n**وتقول للصيدلية كتابةً:** هذا تنبيه مساعد. إن كانت الجهة المنظِّمة تطلب ميزاناً معتمداً ومُعايراً فهو يبقى المرجع.',
       '**In each fridge:** a microcontroller and a digital sensor on a cable, one reading a minute, local storage when the network is down. And a **local** buzzer that needs no network.\n\n**Sending:** only two devices, so an HTTPS webhook is enough, with a key for each.\n\n**In n8n:** verify, store in Postgres, then a rule: above 8 for ten minutes without a break. The alert ends below 7, not below 8. A second workflow every quarter of an hour asks: who went **silent**?\n\n**The report:** lowest, mean and highest for each hour, with missing hours visible.\n\n**And you tell the pharmacy in writing:** this is a helping alert. If the regulator asks for a certified, calibrated thermometer, that remains the reference.']),
    K(['عندك 100,000 عملية كتابة لكل كتلة في ذاكرة اللوحة. كم تعيش إذا كتبت كل 10 ثوانٍ؟ وكل ربع ساعة؟', 'Each block of the board’s memory survives 100,000 writes. How long does it live if you write every 10 seconds? Every quarter of an hour?'],
      ['كل 10 ثوانٍ: 11.6 يوماً. كل ربع ساعة: 2.9 سنة. لذلك اجمع القراءات في الذاكرة العاملة، واكتبها دفعة، ووزّعها على كتل مختلفة.',
       'Every 10 seconds: 11.6 days. Every quarter of an hour: 2.9 years. So gather readings in working memory, write them together, and spread them over different blocks.'],
      [{ run: 'py', code: R`for name, seconds in (("every 10 s", 10), ("every 15 min", 900)):
    days = 100_000 * seconds / 86_400
    print(f"{name:13} {days:7.1f} days = {days / 365:.1f} years")`, out: 'every 10 s       11.6 days = 0.0 years\nevery 15 min   1041.7 days = 2.9 years' }]),
    K(['في مثال الإرسال، ماذا يحدث لو حذفت القراءة **قبل** إرسالها، وضاعت الرسالة نفسها؟', 'In the sending example, what happens if you delete the reading **before** sending it, and the message itself is lost?'],
      ['تضيع إلى الأبد، ولا يعرف أحد: الجهاز يظن أنه أرسل، والخادم لا يعرف أنه كان هناك شيء. يكشفها الرقم المتسلسل فقط: وصل 1 ثم 3، فأين 2؟\n\nلهذا الترتيب واحد: خزّن، أرسل، تأكد، احذف. والتكرار مقبول لأن له علاجاً (مفتاح فريد)، والضياع لا علاج له.',
       'It is lost for ever and nobody knows: the device believes that it sent, and the server does not know there was anything. Only the sequence number uncovers it: 1 arrived and then 3, so where is 2?\n\nThat is why there is one order: store, send, confirm, delete. Repeats are acceptable because they have a cure (a unique key); a loss has none.']),
    K(['أي هذه الرسائل تجعلها retained: درجة الحرارة، «شغّل المضخة»، حالة الجهاز (متصل أو منقطع)، «فُتح الباب»؟', 'Which of these do you publish as retained: temperature, «start the pump», the device’s state (online or offline), «the door opened»?'],
      ['**نعم:** الحرارة (مع وقت قياسها) وحالة الجهاز. كلاهما **حالة**، ومن يصل متأخراً يريد آخرها.\n\n**لا:** «شغّل المضخة» أمر، وسيتكرر مع كل اتصال. و«فُتح الباب» حدث وقع مرة، ولا معنى لأن يسمعه من وصل بعد ساعة كأنه الآن.\n\nأعطِ الأوامر رقماً ووقت انتهاء، ليرفض الجهاز أمراً قديماً.',
       '**Yes:** the temperature (with its time) and the device’s state. Both are a **state**, and a late arrival wants the last one.\n\n**No:** «start the pump» is a command and would repeat at every connection. «The door opened» is an event that happened once; it makes no sense for somebody who arrives an hour later to hear it as if it were now.\n\nGive commands an id and an expiry time, so that the device refuses an old one.'])
  ],
  quiz: [
    Q(['تريد التحكم في مكيف متصل بكهرباء الحائط. ما الصحيح لمبتدئ؟', 'You want to control an air conditioner on wall electricity. What is right for a beginner?'],
      [['لوحة relay رخيصة وأسلاك', 'A cheap relay board and wires'], ['جهاز مغلق معتمد، أو كهربائي', 'A closed, certified device, or an electrician'], ['ترانزستور', 'A transistor']], 1,
      ['كهرباء الحائط تقتل. لا استثناء للمشاريع الصغيرة.', 'Wall electricity kills. Small projects are no exception.']),
    Q(['قراءة واحدة تقول 85 بين قراءات 21. ما الأفضل؟', 'One reading says 85 among readings of 21. What is best?'],
      [['المتوسط', 'The mean'], ['الوسيط', 'The median'], ['إعادة التشغيل', 'A restart']], 1,
      ['الوسيط يرمي القفزة، والمتوسط يوزعها.', 'The median throws the jump away; the mean spreads it.']),
    Q(['ما الذي يعرّف الرسالة؟', 'What identifies a message?'],
      [['وقت القياس', 'The time of measuring'], ['رقم الجهاز مع الرقم المتسلسل', 'The device id with the sequence number'], ['القيمة', 'The value']], 1,
      ['ساعة الجهاز قد تكون خاطئة أو متكررة.', 'A device’s clock may be wrong or may repeat.']),
    Q(['متى تحذف القراءة من الجهاز؟', 'When do you delete the reading from the device?'],
      [['قبل الإرسال', 'Before sending'], ['مع الإرسال', 'While sending'], ['بعد جواب النجاح', 'After a success answer']], 2,
      ['وإلا ضاعت مع أول انقطاع.', 'Otherwise it is lost at the first break.']),
    Q(['جهازان يرسلان كل عشر دقائق إلى n8n. ما الأبسط؟', 'Two devices send to n8n every ten minutes. What is simplest?'],
      ['MQTT', 'HTTPS webhook', 'Kafka'], 1,
      ['الوسيط برنامج إضافي تشغّله وتحميه. ابدأ دونه.', 'A broker is one more program to run and protect. Start without it.']),
    Q(['حد واحد للمروحة عند 25 درجة. ما المشكلة؟', 'A fan has one limit at 25 degrees. What is the problem?'],
      [['تعمل وتقف مع كل تذبذب صغير', 'It starts and stops with every small wobble'], ['لا تعمل أبداً', 'It never runs'], ['تستهلك ذاكرة', 'It uses memory']], 0,
      ['حدان مختلفان للتشغيل والإيقاف يحلان ذلك.', 'Two different limits, for on and for off, solve it.'])
  ],
  weeks: [['n8n', 7, 1], ['n8n', 27, 2], ['n8n', 40, 1], ['python', 32, 1], ['js', 31, 1]],
  links: [
    { t: 'MicroPython: Documentation', url: 'https://docs.micropython.org/en/latest/' },
    { t: 'Raspberry Pi: Documentation', url: 'https://www.raspberrypi.com/documentation/' },
    { t: 'ESP-IDF: Get started', url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/index.html' },
    { t: 'MQTT', url: 'https://mqtt.org/' },
    { t: 'Eclipse Mosquitto: Documentation', url: 'https://mosquitto.org/documentation/' },
    { t: 'n8n: MQTT Trigger', url: 'https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.mqtttrigger/' }
  ]
});
})();
