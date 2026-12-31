// modules.html: computer science for people who automate (type «module», assets/js/modules.js):
// algorithms and data structures, and how a computer stores and calculates. Every `out` is what the example printed.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'algo', order: 6, kind: 'ls', type: 'module',
  title: T('الخوارزميات وهياكل البيانات', 'Algorithms and data structures'),
  nav: T('الخوارزميات', 'Algorithms'),
  desc: T('لماذا يعمل السكربت على 200 صف ويتوقف على 50 ألفاً، وكيف تختار مكان البيانات من العمليات التي تحتاج إليها. دون رياضيات صعبة: نعدّ الخطوات فقط.',
    'Why a script is fine on 200 rows and hangs on 50,000, and how to choose where data lives from the operations you need. No hard maths: we only count steps.'),
  items: [
    C(['عُدّ الخطوات قبل أن تكتب', 'Count the steps before you write'],
      ['السؤال الأهم ليس «كم ثانية؟» بل **«ماذا يحدث لو تضاعف عدد الصفوف؟»**. الخادم الأسرع ينزل بالمنحنى قليلاً، لكنه لا يغيّر شكله.\n\n| إذا تضاعف العدد | يصبح العمل | الاسم |\n|---|---|---|\n| بحث بالمفتاح في `dict` | كما هو | `O(1)` |\n| بحث في قائمة مرتبة بالتنصيف | خطوة إضافية | `O(log n)` |\n| مرور واحد على الصفوف | الضعف | `O(n)` |\n| ترتيب | أكثر من الضعف بقليل | `O(n log n)` |\n| حلقة داخل حلقة | **أربعة أضعاف** | `O(n²)` |\n\nمليون صف بسرعة مليون خطوة في الثانية: ثانية واحدة للمرور، ونحو 20 ثانية للترتيب، و**أكثر من 11 يوماً** للحلقة داخل الحلقة. ولعدد أقل من بضع مئات كل شيء سريع، فاختر الأوضح.',
       'The question that matters is not «how many seconds?» but **«what happens if the rows double?»**. A faster server lowers the curve a little; it does not change its shape.\n\n| When the count doubles | the work becomes | Name |\n|---|---|---|\n| look up a key in a `dict` | the same | `O(1)` |\n| halving search in a sorted list | one more step | `O(log n)` |\n| one pass over the rows | twice | `O(n)` |\n| sorting | a little over twice | `O(n log n)` |\n| a loop inside a loop | **four times** | `O(n²)` |\n\nA million rows at a million steps a second: one second for a pass, about 20 seconds for a sort, and **more than 11 days** for a loop inside a loop. Below a few hundred items everything is fast, so choose what is clearest.'],
      [{ run: 'py', code: R`orders = [f"C{i}" for i in range(1000)]
blocked = [f"X{i}" for i in range(1000)]

steps = 0
for o in orders:                 # a list inside the loop
    for b in blocked:
        steps += 1
        if o == b:
            break
print("list:", steps)

steps = 0
seen = set()
for b in blocked:                # prepare once
    seen.add(b); steps += 1
for o in orders:                 # then ask
    o in seen; steps += 1
print("set: ", steps)`, out: 'list: 1000000\nset:  2000' }]),
    C(['اختر الهيكل من العمليات', 'Choose the structure from the operations'],
      ['كل هيكل **وعد**: يجعل عمليات قليلة رخيصة والباقي غالياً. فلا تسأل «ما شكل بياناتي؟» بل «ماذا سأفعل بها كثيراً؟».\n\n| ما تحتاج إليه | Python | JavaScript |\n|---|---|---|\n| المرور على الكل، أو القراءة بالترتيب | `list` | `Array` |\n| إيجاد سجل برقمه | `dict` | `Map` |\n| «هل رأيت هذا من قبل؟» | `set` | `Set` |\n| الأحدث أولاً (تراجع، أقواس) | `list` | `push` / `pop` |\n| الأقدم أولاً (طابور عمل) | `deque` | array + رقم البداية |\n| الأكثر استعجالاً أولاً | `heapq` | مصفوفة صغيرة مرتبة |\n| نطاق أو شريحة سعر | قائمة مرتبة + `bisect` | مصفوفة مرتبة + بحث بالتنصيف |\n| يبقى بعد إعادة التشغيل | جدول SQLite وفهرس | الشيء نفسه |\n\n**القاعدة التي توفر معظم الوقت:** إذا سألت حلقةٌ «أي سجل له هذا الرقم؟» فابنِ الـ `dict` قبلها.',
       'Each structure is a **promise**: it makes a few operations cheap and the rest expensive. So do not ask «what does my data look like?» but «what will I do with it many times?».\n\n| What you need | Python | JavaScript |\n|---|---|---|\n| go through everything, or read by position | `list` | `Array` |\n| find a record by its id | `dict` | `Map` |\n| «have I seen this before?» | `set` | `Set` |\n| newest first (undo, brackets) | `list` | `push` / `pop` |\n| oldest first (a work queue) | `deque` | array + a head index |\n| most urgent first | `heapq` | a small sorted array |\n| a range or a price tier | sorted list + `bisect` | sorted array + halving search |\n| must survive a restart | an SQLite table and an index | the same |\n\n**The rule that saves most of the time:** when a loop asks «which record has this id?», build the `dict` before the loop.'],
      [{ run: 'node', code: R`const customers = [{ id: "c1", name: "Mona" }, { id: "c2", name: "Omar" }];
const orders = [{ no: 1, customer: "c2" }, { no: 2, customer: "c1" }, { no: 3, customer: "c9" }];

const byId = new Map(customers.map(c => [c.id, c]));          // one pass
for (const o of orders) {
  console.log(o.no, byId.get(o.customer)?.name ?? "unknown customer");
}`, out: '1 Omar\n2 Mona\n3 unknown customer' }]),
    C(['الأكثر استعجالاً أولاً: heap', 'Most urgent first: the heap'],
      ['الـ heap يعد بشيء واحد: **الأصغر في القمة دائماً**. الإضافة والسحب رخيصان حتى مع مليون عنصر. استخدمه لطابور فيه أولويات، أو لأخذ «أعلى 10» دون ترتيب الكل (`heapq.nlargest`). ولعرض القائمة كلها مرتبة استخدم `sorted`.\n\nلاحظ العدّاد في الوسط: دونه، إذا تساوت أولويتان، قارن Python المهمتين نفسيهما، وهذا خطأ إذا كانت المهمة `dict`. والعدّاد يحفظ أيضاً ترتيب الوصول.',
       'A heap promises one thing: **the smallest is always on top**. Adding and taking are cheap even with a million items. Use it for a queue with priorities, or to get a «top 10» without sorting everything (`heapq.nlargest`). To show the whole list in order, use `sorted`.\n\nNotice the counter in the middle: without it, when two priorities are equal Python compares the two jobs themselves, which fails if a job is a `dict`. The counter also keeps the order of arrival.'],
      [{ run: 'py', code: R`import heapq
from itertools import count

arrival, heap = count(), []
def add(priority, job):
    heapq.heappush(heap, (priority, next(arrival), job))

add(2, {"do": "monthly report"})
add(1, {"do": "failed payment"})
add(2, {"do": "backup"})
add(1, {"do": "refund"})
while heap:
    priority, _, job = heapq.heappop(heap)
    print(priority, job["do"])`, out: '1 failed payment\n1 refund\n2 monthly report\n2 backup' }]),
    C(['البحث بالتنصيف', 'Binary search'],
      ['في قائمة **مرتبة**، كل سؤال يحذف النصف: مليون عنصر تحتاج إلى نحو 20 سؤالاً، ومليار إلى نحو 30. والفكرة أوسع من القوائم: تصلح لكل شيء ينقلب مرة واحدة من «لا» إلى «نعم»، مثل أول إصدار فيه الخطأ، أو أول صف يُفسد الملف.\n\nومن أفضل استخداماتها شرائح الأسعار. الخطأ يقع دائماً عند الحد نفسه، فاختبر 9 و10 و49 و50.',
       'In a **sorted** list each question removes half: a million items need about 20 questions, a billion about 30. The idea is wider than lists. It works for anything that flips once from «no» to «yes», such as the first version with the bug, or the first row that breaks the file.\n\nPrice tiers are one of its best uses. Mistakes always sit on the boundary itself, so test 9, 10, 49 and 50.'],
      [{ run: 'py', code: R`from bisect import bisect_right

starts = [0, 10, 50, 100]        # must be sorted
prices = [20, 18, 15, 12]

for quantity in [9, 10, 49, 50, 100]:
    print(quantity, "->", prices[bisect_right(starts, quantity) - 1])`, out: '9 -> 20\n10 -> 18\n49 -> 18\n50 -> 15\n100 -> 12' }]),
    C(['الترتيب', 'Sorting'],
      ['لا تكتب خوارزمية ترتيب بنفسك؛ أعطِ الدالة الجاهزة **المفتاح** الذي ترتب به. وتذكّر أمرين:\n- `sort()` في JavaScript تقارن **كنص** ما لم تعطها دالة مقارنة.\n- الترتيب في اللغتين **ثابت** (stable): المتساويان يبقيان بترتيبهما السابق. لذلك إذا رتبت بالاسم ثم بالمدينة، حصلت على ترتيب بالمدينة وداخلها بالاسم.',
       'Do not write a sorting algorithm; give the built-in one the **key** to sort by. Remember two things:\n- `sort()` in JavaScript compares **as text** unless you give it a comparison function.\n- Sorting in both languages is **stable**: equal items keep their earlier order. So sorting by name and then by city gives cities in order, and names in order inside each city.'],
      [{ run: 'node', code: R`console.log([100, 20, 3].sort());
console.log([100, 20, 3].sort((a, b) => a - b));

const people = [["Sara", "Giza"], ["Adam", "Cairo"], ["Mona", "Giza"], ["Badr", "Cairo"]];
people.sort((a, b) => a[0].localeCompare(b[0]));   // by name first
people.sort((a, b) => a[1].localeCompare(b[1]));   // then by city
console.log(people.map(p => p.join("/")).join("  "));`, out: '[ 100, 20, 3 ]\n[ 3, 20, 100 ]\nAdam/Cairo  Badr/Cairo  Mona/Giza  Sara/Giza' }]),
    C(['الرسم البياني: من يعتمد على من؟', 'Graphs: what depends on what?'],
      ['أي شيء تقول عنه «يعتمد على» أو «يؤدي إلى» هو **graph**: خطوات workflow، وصفحات موقع، ومهام مشروع. خزّنه كـ `dict` من كل عنصر إلى ما بعده.\n\nلترتيب التنفيذ: خذ ما لا ينتظر شيئاً، ثم احذف أثره، وكرر. وإذا بقيت عناصر لا يمكن أخذها، ففي الرسم **دائرة**. نفّذ هذا الفحص قبل تشغيل أي خطوات متتابعة. في Python وحدة جاهزة لذلك اسمها `graphlib`.\n\nوللتجول في رسم أو في مجلدات: طابور يعطيك الأقرب أولاً (breadth first)، ومكدّس ينزل إلى العمق (depth first)، وفي الحالتين لا بد من `set` لما زُرته.',
       'Anything you describe with «depends on» or «leads to» is a **graph**: the steps of a workflow, the pages of a site, the tasks of a project. Store it as a `dict` from each item to what follows it.\n\nTo find an order of work: take whatever waits for nothing, remove its effect, repeat. If items remain that you can never take, the graph has a **cycle**. Run this check before you execute any set of dependent steps. Python has a ready module for it, `graphlib`.\n\nTo walk through a graph or folders: a queue gives you the nearest first (breadth first), a stack goes deep (depth first), and both need a `set` of what you have visited.'],
      [{ run: 'py', code: R`from collections import deque

def order(steps):
    waits = {s: 0 for s in steps}
    for nexts in steps.values():
        for n in nexts:
            waits[n] += 1
    free, done = deque(s for s in steps if waits[s] == 0), []
    while free:
        s = free.popleft()
        done.append(s)
        for n in steps[s]:
            waits[n] -= 1
            if waits[n] == 0:
                free.append(n)
    return done if len(done) == len(steps) else f"cycle: only {done} can run"

flow = {"fetch": ["clean", "rates"], "clean": ["invoice"], "rates": ["invoice"], "invoice": ["send"], "send": []}
print(order(flow))
flow["send"] = ["clean"]          # a mistake: a step that goes back
print(order(flow))`, out: '[\'fetch\', \'clean\', \'rates\', \'invoice\', \'send\']\ncycle: only [\'fetch\', \'rates\'] can run' }]),
    C(['التكرار الذاتي وحفظ النتائج', 'Recursion and memo'],
      ['دالة تنادي نفسها على جزء أصغر تحتاج إلى **شرط توقف**. تناسب البيانات المتداخلة قليلة العمق: JSON ومجلدات وتعليقات. وللخطوات المتتابعة تكفي حلقة.\n\nوإذا تكرر السؤال نفسه بالمدخلات نفسها، فاحفظ الجواب (memo). في هذا المثال عدد الطرق في شبكة 8×8: أكثر من 25 ألف نداء تصبح 80. احفظ فقط ما يعتمد على المدخلات وحدها، لا «المخزون الحالي».',
       'A function that calls itself on a smaller part needs a **stopping case**. It suits nested data that is not very deep: JSON, folders, comments. For a line of steps a loop is enough.\n\nAnd when the same question returns with the same inputs, keep the answer (memo). This example counts the routes through an 8×8 grid: more than 25,000 calls become 80. Keep only what depends on the inputs alone, never «the current stock».'],
      [{ run: 'py', code: R`from functools import lru_cache

calls = 0
def routes(r, c):
    global calls
    calls += 1
    return 1 if r == 0 or c == 0 else routes(r - 1, c) + routes(r, c - 1)

print(routes(8, 8), "routes,", calls, "calls")

calls = 0
fast = lru_cache(maxsize=None)(routes)
routes = fast                     # the inner calls now go through the memo too
print(routes(8, 8), "routes,", calls, "calls")`, out: '12870 routes, 25739 calls\n12870 routes, 80 calls' }]),
    C(['الأقرب للأفضل الآن قد يخسر', 'The best step now can lose'],
      ['الخوارزمية **الجشعة** (greedy) تأخذ أفضل خطوة الآن ولا ترجع عنها: بسيطة وسريعة وأحياناً مخطئة. و**البرمجة الديناميكية** تحل كل حجم أصغر مرة واحدة ثم تركّب منه الحل.\n\nمثال: باقات رسائل من 1 و5 و8، وتريد 10 رسائل بالضبط. الجشعة تأخذ 8 ثم 1 ثم 1، أي ثلاث باقات، والأفضل باقتان من 5. استخدم الجشعة حين تستطيع أن تثبت أن الاختيار المبكر لا يضر، أو حين يكفي حل جيد.',
       'A **greedy** algorithm takes the best step now and never goes back: simple, fast and sometimes wrong. **Dynamic programming** solves every smaller size once and builds the answer from them.\n\nExample: message packs of 1, 5 and 8, and you want exactly 10 messages. Greedy takes 8, then 1, then 1, three packs; the best is two packs of 5. Use greedy when you can show that an early choice never hurts, or when a good answer is enough.'],
      [{ run: 'py', code: R`packs, need = [8, 5, 1], 10

left, greedy = need, []
for p in packs:
    while left >= p:
        greedy.append(p); left -= p
print("greedy:", greedy)

best = {0: []}                    # the best way to reach every smaller amount
for amount in range(1, need + 1):
    best[amount] = min((best[amount - p] + [p] for p in packs if p <= amount), key=len)
print("table: ", best[need])`, out: 'greedy: [8, 1, 1]\ntable:  [5, 5]' }]),
    C(['الذاكرة المؤقتة وما يخرج منها', 'Caches, and what leaves them'],
      ['الـ cache نسخة صغيرة سريعة من شيء بطيء، وفيه ثلاثة قرارات: **المفتاح**، و**الحجم**، و**من يخرج** حين يمتلئ. أشهر سياسة هي LRU: يخرج ما لم يُطلب منذ أطول مدة. وأضف دائماً **عمراً** (TTL)، لأنه يحدد كم يمكن أن تكون الإجابة قديمة.\n\nثم قِس **نسبة الإصابة**: إذا كانت الطلبات لا تتكرر، فالـ cache تعقيد بلا فائدة. وفي JavaScript يحفظ `Map` ترتيب الإضافة، فيكفي لبناء LRU صغير. لاحظ كيف تغيّرت النتيجة حين زاد الحجم بواحد.',
       'A cache is a small fast copy of something slow, with three decisions: the **key**, the **size**, and **what leaves** when it is full. The best-known policy is LRU: out goes whatever was not asked for longest. Always add an **age limit** (TTL) too, because it decides how old an answer may be.\n\nThen measure the **hit rate**: when requests do not repeat, the cache is complication for nothing. In JavaScript a `Map` keeps the order of insertion, which is enough for a small LRU. See how the result changes when the size grows by one.'],
      [{ run: 'node', code: R`function lru(size, requests) {
  const cache = new Map();
  let hits = 0;
  for (const key of requests) {
    if (cache.has(key)) { hits++; cache.delete(key); }         // take it out, to put it back as the newest
    else if (cache.size === size) cache.delete(cache.keys().next().value);   // the oldest leaves
    cache.set(key, true);
  }
  return size + " places: " + hits + " hits of " + requests.length + ", inside " + [...cache.keys()];
}
const asked = ["A", "B", "A", "C", "B"];
console.log(lru(2, asked));
console.log(lru(3, asked));`, out: '2 places: 1 hits of 5, inside C,B\n3 places: 2 hits of 5, inside A,C,B' }]),
    C(['«بالتأكيد لا» و«ربما»: مرشّح Bloom', '«Certainly not» and «maybe»: the Bloom filter'],
      ['صف من البتات وعدة دوال hash. إذا قال **«لا»** فهو متأكد، وإذا قال «نعم» فالمعنى **«ربما، تحقق»**. لا يخزن العناصر نفسها، فيكفيه نحو 10 بتات لكل عنصر ليخطئ في نحو 1%. مكانه بوابة أمام بحث غالٍ في ملايين المفاتيح (روابط زرتها، رسائل عالجتها). وتحت ذلك فالـ `set` أبسط وأدق.',
       'A row of bits and several hash functions. When it says **«no»** it is certain; when it says «yes» it means **«maybe, go and check»**. It does not store the items themselves, so about 10 bits per item are enough for about 1% false answers. Its place is a gate in front of an expensive lookup over millions of keys (links visited, messages handled). Below that a `set` is simpler and exact.'],
      [{ run: 'py', code: R`import hashlib

SIZE = 1024
def places(text):                 # three places cut from one hash
    h = hashlib.sha256(text.encode()).digest()
    return [int.from_bytes(h[i:i + 4], "big") % SIZE for i in (0, 4, 8)]

bits = 0
for i in range(100):
    for p in places(f"order-{i}"):
        bits |= 1 << p

maybe = lambda text: all(bits >> p & 1 for p in places(text))
print("known ids answered maybe:", sum(maybe(f"order-{i}") for i in range(100)), "of 100")
print("new ids answered maybe:  ", sum(maybe(f"new-{i}") for i in range(1000)), "of 1000")`, out: 'known ids answered maybe: 100 of 100\nnew ids answered maybe:   12 of 1000' }])
  ],
  mistakes: [
    C(['حلقة تربيعية مخفية', 'A hidden squared loop'],
      ['لا ترى حلقتين، لكنهما موجودتان: `.find` أو `.filter` أو `.includes` داخل `.map`، و`x in my_list` داخل `for`، و`insert(0, …)` في حلقة، و`{...acc}` داخل `reduce`، و**استعلام أو طلب API لكل صف**. الاختبار: شغّل على n ثم على 2n وعُدّ. إذا صار العمل أربعة أضعاف فقد وجدتها.',
       'You do not see two loops, but they are there: `.find`, `.filter` or `.includes` inside `.map`; `x in my_list` inside a `for`; `insert(0, …)` in a loop; `{...acc}` inside `reduce`; and **one query or API call per row**. The test: run with n and then 2n, and count. If the work becomes four times larger, you have found it.'],
      [{ run: 'node', code: R`let steps = 0;
const unique = list => {                 // looks like one loop
  const out = [];
  for (const x of list) {
    let found = false;
    for (const y of out) { steps++; if (y === x) { found = true; break; } }   // what out.includes(x) does
    if (!found) out.push(x);
  }
  return out;
};
for (const n of [500, 1000, 2000]) {
  steps = 0;
  unique(Array.from({ length: n }, (_, i) => i));
  console.log(n, "rows:", steps, "steps");
}
console.log("with a Set: one step per row");`, out: '500 rows: 124750 steps\n1000 rows: 499500 steps\n2000 rows: 1999000 steps\nwith a Set: one step per row' }]),
    C(['زاحف لا ينتهي', 'A crawler that never ends'],
      ['لا توجد `set` للصفحات المزارة، أو حُفظ العنوان قبل تنظيفه فبدا كل شكل منه جديداً. نظّف العنوان أولاً، ثم علّمه **لحظة إضافته إلى الطابور**، لا عند زيارته.',
       'There is no `set` of visited pages, or the address was stored before cleaning, so every variant looked new. Clean the address first, then mark it **at the moment you add it to the queue**, not when you visit it.']),
    C(['بحث بالتنصيف في قائمة غير مرتبة', 'Binary search in an unsorted list'],
      ['لا يظهر خطأ، بل يقول «غير موجود» عن عنصر موجود. رتّب بالمفتاح نفسه الذي تبحث به.',
       'There is no error; it says «not found» about an item that is there. Sort by exactly the key you search.'],
      [{ run: 'py', code: R`from bisect import bisect_left

def has(items, x):
    i = bisect_left(items, x)
    return i < len(items) and items[i] == x

ids = [40, 10, 30, 20]
print(has(ids, 10), has(sorted(ids), 10))`, out: 'False True' }]),
    C(['حفظ ناتج hash()', 'Saving the result of hash()'],
      ['دالة `hash()` في Python تعطي للنص رقماً مختلفاً في كل تشغيل. للبصمة التي ستُحفظ استخدم `hashlib.sha256`.',
       'Python’s `hash()` gives text a different number on every run. For a fingerprint you will store, use `hashlib.sha256`.']),
    C(['ذاكرة تكبر أياماً ثم يتوقف البرنامج', 'Memory that grows for days, then the program stops'],
      ['السبب غالباً cache دون حجم أقصى ودون عمر. حدد الاثنين، وسجّل نسبة الإصابة.',
       'It is usually a cache with no maximum size and no age limit. Set both, and log the hit rate.'])
  ],
  tasks: [
    K(['معك 3 قوائم أرقام طلبات: من المتجر ومن المستودع ومن الشحن. اطبع ما وصل إلى المتجر ولم يصل إلى المستودع، وما هو في الشحن دون أن يكون في المتجر.', 'You have 3 lists of order numbers: from the shop, the warehouse and shipping. Print what is in the shop but not in the warehouse, and what is in shipping but not in the shop.'], null,
      [{ run: 'py', code: R`shop = [101, 102, 103, 104, 102]
warehouse = [101, 103]
shipping = [101, 999]

print("missing in warehouse:", sorted(set(shop) - set(warehouse)))
print("unknown in shipping: ", sorted(set(shipping) - set(shop)))`, out: 'missing in warehouse: [102, 104]\nunknown in shipping:  [999]' }]),
    K(['ملف سجل فيه مليون سطر. تريد أكثر 3 عناوين تكراراً. ما التكلفة، وهل تحتاج إلى ترتيب الكل؟', 'A log has a million lines and you want the 3 most frequent addresses. What does it cost, and do you need to sort everything?'],
      ['مرور واحد للعد، ثم heap صغير بثلاثة أماكن على العناوين المختلفة فقط. لا حاجة إلى ترتيب، ولا إلى تحميل الملف كله في الذاكرة.', 'One pass to count, then a small heap of three places over the distinct addresses only. No full sort, and no need to load the whole file into memory.'],
      [{ run: 'py', code: R`from collections import Counter

lines = ["10.0.0.5 /", "10.0.0.7 /buy", "10.0.0.5 /buy", "10.0.0.9 /", "10.0.0.5 /", "10.0.0.7 /"]
count = Counter(line.split()[0] for line in lines)      # works on an open file too
print(count.most_common(2))                             # uses a heap inside`, out: '[(\'10.0.0.5\', 3), (\'10.0.0.7\', 2)]' }]),
    K(['دالة تتحقق من أن الأقواس `()[]{}` في نص مغلقة بالترتيب الصحيح. أي هيكل يناسبها؟', 'Check that the brackets `()[]{}` in a text close in the right order. Which structure fits?'],
      ['المكدّس (stack): آخر قوس فُتح هو أول قوس يجب أن يُغلق.', 'A stack: the bracket opened last must close first.'],
      [{ run: 'node', code: R`function balanced(text) {
  const close = { ")": "(", "]": "[", "}": "{" }, open = [];
  for (const ch of text) {
    if ("([{".includes(ch)) open.push(ch);
    else if (close[ch] && open.pop() !== close[ch]) return false;
  }
  return open.length === 0;
}
for (const t of ["{{ $json.items[0] }}", "f(a[1)]", "(("]) console.log(balanced(t), t);`, out: 'true {{ $json.items[0] }}\nfalse f(a[1)]\nfalse ((' }]),
    K(['قال زميلك: «سنضع Redis cache لأن التقرير بطيء». التقرير يُطلب مرة في اليوم بفلتر مختلف كل مرة. ما رأيك؟', 'A colleague says: «let us add a Redis cache, the report is slow». The report is asked for once a day, with a different filter each time. What do you say?'],
      ['الطلبات لا تتكرر، فنسبة الإصابة قريبة من الصفر. الأولى أن تقرأ خطة الاستعلام وتضيف فهرساً، أو تحسب التقرير مسبقاً في الليل.', 'The requests do not repeat, so the hit rate would be close to zero. Read the query plan and add an index first, or prepare the report at night.'])
  ],
  quiz: [
    Q(['سكربت يأخذ ثانيتين مع 1000 صف، و8 ثوانٍ مع 2000. كم تتوقع مع 4000؟', 'A script takes 2 seconds with 1,000 rows and 8 seconds with 2,000. What do you expect with 4,000?'],
      [['نحو 14 ثانية', 'about 14 seconds'], ['نحو 16 ثانية', 'about 16 seconds'], ['نحو 32 ثانية', 'about 32 seconds'], ['نحو 64 ثانية', 'about 64 seconds']], 2,
      ['التضاعف جعل العمل أربعة أضعاف، فهو تربيعي، والتضاعف التالي يضربه في أربعة أيضاً.', 'Doubling made it four times longer, so it is squared, and the next doubling multiplies by four again.']),
    Q(['تحتاج داخل حلقة إلى معرفة هل الرقم موجود في قائمة ممنوعين من 20 ألفاً. ما الأفضل؟', 'Inside a loop you must know whether an id is in a block list of 20,000. What is best?'],
      [['ترتيب القائمة داخل الحلقة ثم البحث بالتنصيف', 'Sort the list inside the loop, then use binary search'], ['تحويل القائمة إلى `set` قبل الحلقة', 'Turn the list into a `set` before the loop'], ['استعلام قاعدة البيانات عن كل رقم على حدة', 'Ask the database about each id separately'], ['استخدام `heapq` لأن أصغر رقم في القمة', 'Use `heapq`, since the smallest id is on top']], 1,
      ['التحضير مرة واحدة، ثم كل سؤال بتكلفة ثابتة مهما كبرت القائمة.', 'You prepare once, and then each question costs the same however long the list is.']),
    Q(['مرشّح Bloom قال «نعم» عن رسالة. ماذا تفعل؟', 'A Bloom filter says «yes» about a message. What do you do?'],
      [['أعدّها مكررة وأتجاهلها مباشرة', 'Treat it as a duplicate and drop it'], ['أتحقق منها في قاعدة البيانات', 'Check it in the database'], ['أحذفها من المرشّح ثم أعالجها', 'Delete it from the filter and handle it'], ['أزيد عدد البتات وأسأله ثانية', 'Add more bits and ask again']], 1,
      ['«نعم» معناها «ربما». الجواب المؤكد هو «لا» فقط.', '«Yes» means «maybe». Only «no» is certain.']),
    Q(['خطوات workflow يعتمد بعضها على بعض. بعد أخذ كل ما لا ينتظر شيئاً بقيت ثلاث خطوات. ما المعنى؟', 'Workflow steps depend on each other. After taking everything that waits for nothing, three steps are left. What does it mean?'],
      [['هذه الخطوات اختيارية ويمكن تجاهلها', 'These steps are optional and can be ignored'], ['يجب تشغيلها بالتوازي في النهاية', 'They should run in parallel at the end'], ['ترتيب الخطوات في الملف غير صحيح', 'The steps are written in the wrong order in the file'], ['توجد دائرة: كل منها ينتظر الأخرى', 'There is a cycle: they wait for one another']], 3,
      ['لو لم توجد دائرة لوُجد دائماً عنصر لا ينتظر شيئاً.', 'Without a cycle there would always be a step that waits for nothing.']),
    Q(['ما ناتج `[5, 10, 1].sort()` في JavaScript؟', 'What does `[5, 10, 1].sort()` give in JavaScript?'],
      ['[1, 5, 10]', '[10, 5, 1]', '[1, 10, 5]', '[5, 10, 1]'], 2,
      ['دون دالة مقارنة تُقارَن القيم كنص، و"10" تأتي قبل "5".', 'Without a comparison function values are compared as text, and "10" comes before "5".'])
  ],
  weeks: [['python', 5, 4], ['python', 41, 3], ['js', 4, 4], ['js', 7, 4]],
  links: [
    { t: 'Python: heapq', url: 'https://docs.python.org/3/library/heapq.html' },
    { t: 'Python: bisect', url: 'https://docs.python.org/3/library/bisect.html' },
    { t: 'Python: graphlib', url: 'https://docs.python.org/3/library/graphlib.html' },
    { t: 'Python wiki: Time complexity', url: 'https://wiki.python.org/moin/TimeComplexity' },
    { t: 'MDN: Map', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map' },
    { t: 'MDN: Array.prototype.sort()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort' }
  ]
});

SECTIONS.add({
  page: 'modules', id: 'machine', order: 7, kind: 'ls', type: 'module',
  title: T('كيف يخزّن الحاسب ويحسب', 'How a computer stores and calculates'),
  nav: T('الأرقام والنصوص', 'Numbers and text'),
  desc: T('لماذا `0.1 + 0.2` ليست `0.3`، ولماذا تتغير آخر أرقام الـ id الطويل، ولماذا لا يجد البحث اسماً تراه أمامك. الأخطاء هنا هادئة: لا رسالة، فقط نتيجة غير صحيحة.',
    'Why `0.1 + 0.2` is not `0.3`, why the last digits of a long id change, and why a search misses a name you can see. These faults are quiet: no message, just a wrong result.'),
  items: [
    C(['البتات: كل صندوق له حجم', 'Bits: every box has a size'],
      ['كل شيء في الحاسب **بتات واتفاق على معناها**. البت حالتان، و`n` من البتات تعطي 2 أس n شكلاً. الـ byte ثماني بتات، أي 256 شكلاً. لذلك إذا قابلت حداً غريباً مثل 255 أو 65,535 أو 2,147,483,647 فهو **حجم صندوق** لا رقم عشوائي.\n\nوللاختصار نكتب البتات بطريقتين: **hex** (كل خانة 4 بتات) في الألوان والبصمات، و**octal** (كل خانة 3 بتات) في صلاحيات لينكس. اكتب البادئة دائماً (`0x` و`0o`) لأن 755 و`0o755` رقمان مختلفان.',
       'Everything in a computer is **bits plus an agreement about their meaning**. A bit has two states, and `n` bits give 2 to the power n patterns. A byte is eight bits, 256 patterns. So when you meet a strange limit such as 255, 65,535 or 2,147,483,647, it is **the size of a box**, not a random number.\n\nWe write bits in two short forms: **hex** (4 bits per digit) in colours and hashes, and **octal** (3 bits per digit) in Linux permissions. Always write the prefix (`0x`, `0o`), because 755 and `0o755` are different numbers.'],
      [{ run: 'py', code: R`print(2 ** 8 - 1, 2 ** 16 - 1, 2 ** 31 - 1)
print(0xFF, 0o755, bin(0o755))
print("#1e88e5 ->", [int("1e88e5"[i:i + 2], 16) for i in (0, 2, 4)])`, out: '255 65535 2147483647\n255 493 0b111101101\n#1e88e5 -> [30, 136, 229]' }]),
    C(['الأرقام الصحيحة والـ id الطويل', 'Whole numbers and the long id'],
      ['Python يكبّر الرقم الصحيح كما يحتاج. أما JavaScript (ومعها n8n وExcel) فرقمها دقيق حتى 9,007,199,254,740,991 فقط (Excel يحفظ 15 خانة). بعد ذلك **تتغير الخانات الأخيرة دون خطأ**.\n\n**القاعدة:** الـ id القادم من الخارج **نص**، لأنك لن تجمعه أبداً. وعمود العدّاد الذي قد يكبر في قاعدة البيانات يكون 64 بت.',
       'Python grows a whole number as far as it needs. JavaScript (and with it n8n) is exact only up to 9,007,199,254,740,991, and Excel keeps 15 digits. Beyond that **the last digits change without any error**.\n\n**Rule:** an id that comes from outside is **text**, because you will never add to it. And a database column for a counter that can grow gets 64 bits.'],
      [{ run: 'node', code: R`const reply = '{"id": 1234567890123456789, "id_str": "1234567890123456789"}';
const data = JSON.parse(reply);
console.log(data.id);
console.log(data.id_str);
console.log(Number.isSafeInteger(data.id), Number.MAX_SAFE_INTEGER);`, out: '1234567890123456800\n1234567890123456789\nfalse 9007199254740991' }]),
    C(['الكسور والمال', 'Fractions and money'],
      ['كما لا تنتهي 1/3 في النظام العشري، لا تنتهي 1/10 في الثنائي، فيُحفظ أقرب جار لها. لذلك لا تقارن الكسور بـ `==`، بل بسماحية لها معنى في موضوعك، أو بـ `math.isclose`.\n\n**وللمال** لا تعتمد على الحظ:\n- بين الأنظمة، وفي JSON وJavaScript: أصغر وحدة كرقم صحيح (قرش، هللة).\n- داخل Python: `Decimal` من **نص** لا من كسر.\n- في قاعدة البيانات: `NUMERIC`.\n- احفظ العملة بجانب المبلغ: بعض العملات ثلاث خانات، وبعضها دون كسور.',
       'Just as 1/3 never ends in decimal, 1/10 never ends in binary, so the nearest neighbour is stored. That is why you never compare fractions with `==`, but with a tolerance that means something in your subject, or with `math.isclose`.\n\n**For money**, do not trust luck:\n- between systems, in JSON and in JavaScript: the smallest unit as a whole number (cents, halalas);\n- inside Python: `Decimal` made from **text**, not from a fraction;\n- in the database: `NUMERIC`;\n- keep the currency beside the amount: some have three decimal places and some none.'],
      [{ run: 'py', code: R`from decimal import Decimal
import math

print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"), Decimal(0.1))
print(10 + 20 == 30, "(the same sum in the smallest unit)")`, out: '0.30000000000000004 False True\n0.3 0.1000000000000000055511151231257827021181583404541015625\nTrue (the same sum in the smallest unit)' }]),
    C(['التقريب: النصف إلى أين يذهب؟', 'Rounding: where does a half go?'],
      ['`round` في Python ترسل النصف إلى **الرقم الزوجي** الأقرب، و`Math.round` ترسله إلى الأعلى، و`toFixed` تقرّب الجار المخزّن لا الرقم الذي كتبته، وتعيد **نصاً**. إذا قرّب نظام كل سطر وقرّب الآخر المجموع فقط، اختلفت الفاتورة بقرش.\n\n**القاعدة:** اكتب قاعدة التقريب في المواصفات: أي نصف، ولكل سطر أم للفاتورة كلها.',
       '`round` in Python sends a half to the nearest **even** number, `Math.round` sends it up, and `toFixed` rounds the stored neighbour, not the number you typed, and returns **text**. When one system rounds each line and the other rounds only the total, the invoice differs by one cent.\n\n**Rule:** write the rounding rule in the specification: which half, and per line or per invoice.'],
      [{ run: 'py', code: R`from decimal import Decimal, ROUND_HALF_UP

print(round(2.5), round(3.5), round(2.675, 2))
print(Decimal("2.675").quantize(Decimal("0.01"), ROUND_HALF_UP))

lines = [Decimal("0.335")] * 3
cent = Decimal("0.01")
print("each line:", sum(x.quantize(cent, ROUND_HALF_UP) for x in lines), " total only:", sum(lines).quantize(cent, ROUND_HALF_UP))`, out: '2 4 2.67\n2.68\neach line: 1.02  total only: 1.01' },
       { run: 'node', code: R`console.log(Math.round(2.5), Math.round(3.5), (1.005).toFixed(2), typeof (1.5).toFixed(2));`, out: '3 4 1.00 string' }]),
    C(['للنص ثلاثة أطوال', 'A text has three lengths'],
      ['Unicode يعطي كل حرف رقماً، والترميز (UTF-8) يحوّل الرقم إلى bytes. الحرف الإنجليزي byte واحد، والعربي اثنان، والرمز التعبيري أربعة. لذلك «الطول» ثلاثة أشياء: ما يراه القارئ، وما تعدّه اللغة، وعدد الـ bytes.\n\n**القاعدة:** اسأل أي حد تفحص. مثال من الواقع: جزء الرسالة النصية (SMS) 160 حرفاً بالأبجدية الأساسية، و**70 فقط** إذا دخل حرف عربي واحد، فيتغير السعر.\n\nوعند فتح أي ملف نصي اكتب `encoding="utf-8"` صراحةً.',
       'Unicode gives every character a number, and an encoding (UTF-8) turns the number into bytes. An English letter takes one byte, an Arabic one two, an emoji four. So «length» is three things: what the reader sees, what the language counts, and the number of bytes.\n\n**Rule:** ask which limit you are checking. A real case: one part of an SMS holds 160 characters of the basic alphabet, but **only 70** as soon as one Arabic letter appears, and the price changes.\n\nAnd when you open any text file, write `encoding="utf-8"` explicitly.'],
      [{ run: 'py', code: R`for text in ["salam", "سلام", "\U0001F600"]:
    print(ascii(text), "Python:", len(text), " JavaScript:", len(text.encode("utf-16-le")) // 2, " bytes:", len(text.encode("utf-8")))`, out: '\'salam\' Python: 5  JavaScript: 5  bytes: 5\n\'\\u0633\\u0644\\u0627\\u0645\' Python: 4  JavaScript: 4  bytes: 8\n\'\\U0001f600\' Python: 1  JavaScript: 2  bytes: 4' }]),
    C(['حرفان متشابهان لا يتساويان', 'Two letters that look alike and are not equal'],
      ['حرف «أ» قد يُخزَّن رمزاً واحداً، وقد يُخزَّن ألفاً ثم همزة منفصلة. العين لا ترى فرقاً، والمقارنة تقول: مختلفان. وهناك أيضاً المسافة الخفية وعلامات الاتجاه التي تأتي مع النسخ من ملفات PDF وWhatsApp.\n\n**القاعدة:** عند **الدخول** وحّد الشكل بـ NFC واحذف الأطراف. وللبحث اصنع **نسخة ثانية** تُحذف منها الحركات وتُوحَّد الألفات، واترك الأصل كما كتبه صاحبه. وحين لا تفهم سبب عدم التطابق، اطبع `ascii(text)`.',
       'The letter `أ` may be stored as one code, or as an alef followed by a separate hamza. The eye sees no difference, and the comparison says: different. There are also hidden spaces and direction marks that arrive when text is copied from PDF files and WhatsApp.\n\n**Rule:** on **entry**, unify the form with NFC and trim the ends. For searching, make a **second copy** without diacritics and with one form of alef, and leave the original as its owner wrote it. When you cannot see why two texts do not match, print `ascii(text)`.'],
      [{ run: 'py', code: R`import re, unicodedata

one, two = "\u0623حمد", "\u0627\u0654حمد"          # both look like the same name
print(one == two, len(one), len(two))
print(unicodedata.normalize("NFC", two) == one)

def search_form(text):
    text = unicodedata.normalize("NFC", text)
    text = re.sub("[\u064B-\u0652\u0640\u200e\u200f]", "", text)     # diacritics, tatweel, direction marks
    return re.sub("[\u0622\u0623\u0625]", "\u0627", text).strip()

print(ascii("احمد\u200f "), search_form("احمد\u200f ") == search_form("أَحمد"))`, out: 'False 4 5\nTrue\n\'\\u0627\\u062d\\u0645\\u062f\\u200f \' True' }]),
    C(['اللحظة والتاريخ شيئان مختلفان', 'A moment and a date are different things'],
      ['الحاسب يعدّ الوقت من 1 يناير 1970 بتوقيت UTC: Python **بالثواني**، وJavaScript **بالميلي ثانية**. اليوم عشر خانات معناها ثوانٍ، وثلاث عشرة معناها ميلي ثانية.\n\n- **اللحظة** (وقت الدفع): خزّنها UTC، وحوّلها عند العرض فقط.\n- **التاريخ** (تاريخ الفاتورة، يوم الميلاد): نص مثل `2026-03-01` لا يمر على أي توقيت. إذا حوّلته إلى لحظة فقد يظهر اليوم السابق.',
       'Computers count time from 1 January 1970 UTC: Python in **seconds**, JavaScript in **milliseconds**. Today ten digits mean seconds and thirteen mean milliseconds.\n\n- **A moment** (the time of a payment): store it in UTC and convert it only when you show it.\n- **A date** (invoice date, birthday): text such as `2026-03-01` that never passes through a time zone. Turn it into a moment and it may show the day before.'],
      [{ run: 'node', code: R`const fromApi = 1700000000;                       // ten digits: seconds
console.log(new Date(fromApi).toISOString());
console.log(new Date(fromApi * 1000).toISOString());

const due = new Date("2026-03-01");               // a date became midnight UTC
console.log(due.toLocaleDateString("en-CA", { timeZone: "America/New_York" }));`, out: '1970-01-20T16:13:20.000Z\n2023-11-14T22:13:20.000Z\n2026-02-28' }]),
    C(['الملفات والبصمات', 'Files and fingerprints'],
      ['الملف صف من الـ bytes، والامتداد مجرد تلميح. الوضع النصي يترجم نهايات السطور (Windows يكتب byte-ين ولينكس واحداً) ويفك الترميز، والوضع الثنائي لا يلمس شيئاً.\n\n**القاعدة:** النص بترميز مكتوب، والصور وPDF و**كل ما ستحسب له بصمة أو توقيعاً** بالوضع الثنائي. توقيع الـ webhook يُحسب على الـ bytes كما وصلت، لا على JSON أعدت كتابته.',
       'A file is a row of bytes, and the extension is only a hint. Text mode translates line endings (Windows writes two bytes, Linux one) and decodes; binary mode touches nothing.\n\n**Rule:** text with a written encoding; images, PDFs and **anything you will hash or sign** in binary. A webhook signature is computed over the bytes as they arrived, not over JSON that you wrote again.'],
      [{ run: 'py', code: R`import hashlib, json

received = b'{"total": 100.0,  "ok": true}'
rewritten = json.dumps(json.loads(received)).encode()
print(received == rewritten, json.loads(received) == json.loads(rewritten))
for b in (received, rewritten):
    print(len(b), hashlib.sha256(b).hexdigest()[:12])`, out: 'False True\n29 a98a202629c3\n28 ce218dd91243' }]),
    C(['المسافة تقرر السرعة', 'Distance decides speed'],
      ['بين المعالج والبيانات طبقات: ذاكرة صغيرة سريعة، ثم الذاكرة الرئيسية، ثم القرص، ثم الشبكة. كل طبقة أبعد من سابقتها **بعشرات أو مئات المرات أو أكثر**. لو كانت قراءة من الذاكرة ثانية واحدة، لكان الطلب عبر الشبكة أياماً.\n\n**القاعدة:** قلّل عدد الرحلات قبل أن تسرّع الكود. استعلام واحد يعيد 500 صف أفضل من 500 استعلام، وافتح الملف مرة واحدة، وما لا تسعه الذاكرة اقرأه سطراً سطراً.',
       'Between the processor and the data there are layers: a small fast memory, then main memory, then the disk, then the network. Each is **tens, hundreds of times or more** further away than the last. If reading from memory took one second, a request over the network would take days.\n\n**Rule:** cut the number of trips before you speed up the code. One query that returns 500 rows beats 500 queries, open a file once, and read line by line what does not fit in memory.']),
    C(['ماذا يحدث حين تضغط Run؟', 'What happens when you press Run?'],
      ['الكود نص. يقسّمه المفسّر إلى كلمات، ثم إلى شجرة، ثم إلى تعليمات صغيرة، ثم ينفّذها. لذلك **خطأ الصياغة يوقف الملف كله قبل السطر الأول**، أما خطأ التنفيذ فيقع عند سطره بعد أن تكون السطور السابقة قد نُفّذت فعلاً، ومنها ما أرسل بريداً أو كتب في قاعدة بيانات.',
       'Code is text. The interpreter cuts it into words, then a tree, then small instructions, and then runs them. That is why a **syntax error stops the whole file before line one**, while a runtime error happens at its own line, after the lines above have really run, including the one that sent an email or wrote to a database.'],
      [{ run: 'py', code: R`good_then_bad = 'print("email sent")\nprint(1 / 0)'
never_starts = 'print("email sent")\nprint(1 / '

for source in (good_then_bad, never_starts):
    try:
        exec(compile(source, "job.py", "exec"))
    except Exception as e:
        print("->", type(e).__name__)`, out: 'email sent\n-> ZeroDivisionError\n-> SyntaxError' }]),
    C(['العمليات والخيوط في صفحة', 'Processes and threads on one page'],
      ['**العملية** (process) برنامج يعمل بذاكرته الخاصة، وإذا سقطت بقي غيرها. **الخيط** (thread) خط عمل داخل العملية، والخيوط ترى الذاكرة نفسها، فإذا قرأ اثنان 5 وكتب كلاهما 6 ضاعت زيادة.\n\nاسأل أولاً: **لماذا** أريد أكثر من عامل؟\n- انتظار شبكة أو قرص: `asyncio` أو خيوط.\n- حساب ثقيل: عمليات، بعدد أنوية المعالج لا أكثر.\n- عزل، أو إيقاف إجباري بعد مدة: عملية مستقلة.\n\nوNode ينفّذ كودك على خيط واحد، فحلقة طويلة فيه تجمّد كل الطلبات.',
       'A **process** is a running program with its own memory; when it falls, the others live on. A **thread** is a line of work inside a process, and threads see the same memory: when two read 5 and both write 6, one addition is lost.\n\nAsk first: **why** do I want more than one worker?\n- Waiting for a network or a disk: `asyncio` or threads.\n- Heavy calculation: processes, no more than the number of cores.\n- Isolation, or a hard stop after a time limit: a separate process.\n\nNode runs your code on one thread, so one long loop freezes every request.']),
    C(['الرياضيات التي تحتاج إليها فعلاً', 'The maths you really need'],
      ['- **باقي القسمة** `%`: كل رابع عنصر، والتناوب على ورديات. مع الأرقام السالبة تختلف اللغتان، انظر المثال.\n- **النسبة** دائماً من شيء. من 10% إلى 12% هي «نقطتان» وهي أيضاً زيادة 20%. وزيادة 10% ثم خصم 10% لا تعيدك إلى البداية.\n- **الإحداثيات في صفحة الويب:** `x` يكبر إلى اليمين و`y` يكبر **إلى الأسفل**.\n- **اللوغاريتم:** كم مرة تستطيع أن تقسم على 2.',
       '- **The remainder** `%`: every fourth item, and taking turns on a rota. With negative numbers the two languages differ, see the example.\n- **A percentage** is always of something. From 10% to 12% is «two points» and also a rise of 20%. Up 10% and then down 10% does not bring you back.\n- **Coordinates on a web page:** `x` grows to the right and `y` grows **down**.\n- **A logarithm:** how many times you can divide by 2.'],
      [{ run: 'node', code: R`const team = ["Mona", "Omar", "Sara"];
const today = 0;
console.log((today - 1) % 3, team[(today - 1) % 3]);
const mod = (a, n) => ((a % n) + n) % n;           // what Python's % gives
console.log(mod(today - 1, 3), team[mod(today - 1, 3)]);
console.log((100 * 1.1 * 0.9).toFixed(2));`, out: '-1 undefined\n2 Sara\n99.00' }])
  ],
  mistakes: [
    C(['إخراج الضريبة بطرح 15%', 'Removing tax by subtracting 15%'],
      ['المبلغ الشامل هو 115% من الأصل، فخصم 15% منه يعطي رقماً أقل من الصحيح. اقسم على 1.15.',
       'The total with tax is 115% of the original, so taking 15% off it gives too little. Divide by 1.15.'],
      [{ run: 'py', code: R`from decimal import Decimal

total = Decimal("230.00")
net = (total / Decimal("1.15")).quantize(Decimal("0.01"))
print("right:", net, "tax", total - net)
print("wrong:", total - total * Decimal("0.15"))`, out: 'right: 200.00 tax 30.00\nwrong: 195.5000' }]),
    C(['رقم الهاتف أو الـ id في Excel', 'A phone number or an id in Excel'],
      ['فتح CSV في Excel يحوّل `0501234567` إلى رقم فيضيع الصفر، ويصفّر آخر خانات الأرقام الطويلة. استورده من قائمة Data مع تحديد العمود كنص، ولا تحفظ الملف الأصلي بعد فتحه مباشرة.',
       'Opening a CSV in Excel turns `0501234567` into a number, so the zero is lost, and it puts zeros in the last digits of long ids. Import it from the Data menu with the column set to text, and do not save the original file after opening it directly.']),
    C(['الصلاحيات بالرقم العشري', 'Permissions in decimal'],
      ['`os.chmod(path, 755)` في Python رقم عشري، ويعني صلاحيات أخرى تماماً. اكتب `0o755`.',
       '`os.chmod(path, 755)` in Python is a decimal number and means quite different permissions. Write `0o755`.'],
      [{ run: 'py', code: R`print(oct(755), 0o755)`, out: '0o1363 493' }]),
    C(['تواريخ في 1970', 'Dates in 1970'],
      ['ثوانٍ عوملت كأنها ميلي ثانية. وإذا ظهر عام بعد عشرات الآلاف من السنين فالعكس هو الصحيح. عُدّ الخانات.',
       'Seconds were treated as milliseconds. A year tens of thousands of years ahead is the opposite mistake. Count the digits.']),
    C(['أحرف مثل Ø§Ù„ بدل العربية', 'Marks like Ø§Ù„ in place of Arabic'],
      ['الـ bytes سليمة، لكنها فُتحت بترميز غير الذي كُتبت به. لا تصلح النص يدوياً، بل افتح الأصل من جديد بـ UTF-8. أما `????` فمعناها أن الحروف ضاعت عند الحفظ، ولا بد من مصدر آخر.',
       'The bytes are fine, but they were opened with a different encoding from the one they were written in. Do not repair the text by hand; open the original again as UTF-8. But `????` means the letters were lost when the file was saved, and you need another source.'],
      [{ run: 'py', code: R`data = "مرحبا".encode("utf-8")
wrong = data.decode("cp1252", errors="replace")
print(ascii(wrong[:4]))
print(data.decode("utf-8") == "مرحبا")
print("مرحبا".encode("ascii", errors="replace"))`, out: '\'\\xd9\\u2026\\xd8\\xb1\'\nTrue\nb\'?????\'' }])
  ],
  tasks: [
    K(['وزّع 100.00 على 3 شركاء بحيث يكون المجموع 100.00 بالضبط.', 'Share 100.00 between 3 partners so that the parts add up to exactly 100.00.'],
      ['اعمل بأصغر وحدة، ووزّع الباقي وحدة وحدة. لا تقرّب ثم تأمل.', 'Work in the smallest unit and hand out the remainder one unit at a time. Do not round and hope.'],
      [{ run: 'py', code: R`def split(cents, n):
    share, rest = divmod(cents, n)
    return [share + (1 if i < rest else 0) for i in range(n)]

parts = split(10000, 3)
print([f"{p / 100:.2f}" for p in parts], sum(parts) == 10000)`, out: '[\'33.34\', \'33.33\', \'33.33\'] True' }]),
    K(['الاسم «منى» موجود في الجدول والبحث لا يجده. ما أول أمر تكتبه؟', 'The name `منى` is in the table and the search does not find it. What is the first thing you run?'],
      ['اطبع الشكل الحقيقي للنصين. ستظهر المسافة الخفية أو علامة الاتجاه أو حرف مختلف (ى وي).', 'Print the true form of both texts. The hidden space, direction mark or different letter (`ى` and `ي`) will show.'],
      [{ run: 'py', code: R`stored, typed = "منى\u200f", "منى"
print(stored == typed)
print(ascii(stored))
print(ascii(typed))`, out: 'False\n\'\\u0645\\u0646\\u0649\\u200f\'\n\'\\u0645\\u0646\\u0649\'' }]),
    K(['وصلك من خدمة: `"created": 1767225600000`. ما التاريخ؟ وكيف تعرف الوحدة دون التوثيق؟', 'A service sends `"created": 1767225600000`. What date is it, and how do you know the unit without the documentation?'],
      ['ثلاث عشرة خانة، فهي ميلي ثانية.', 'Thirteen digits, so milliseconds.'],
      [{ run: 'py', code: R`from datetime import datetime, timezone

n = 1767225600000
seconds = n / 1000 if n > 10 ** 11 else n
print(datetime.fromtimestamp(seconds, timezone.utc).isoformat())`, out: '2026-01-01T00:00:00+00:00' }]),
    K(['عمود `views` في قاعدة البيانات من نوع 32 بت، ويزيد مليوناً كل يوم. متى يتوقف؟', 'A `views` column is 32-bit and grows by a million a day. When does it stop working?'],
      ['بعد 2,147 يوماً تقريباً، أي نحو ست سنوات. غيّر النوع الآن والجدول صغير، لأن تغييره في جدول ضخم قد يوقف الموقع.', 'After about 2,147 days, close to six years. Change the type now while the table is small; doing it on a huge table can stop the site.'])
  ],
  quiz: [
    Q(['كيف ترسل مبلغ 19.99 في JSON بين نظامين؟', 'How do you send the amount 19.99 in JSON between two systems?'],
      [['كسراً: `19.99`', 'as a fraction: `19.99`'], ['رقماً صحيحاً بأصغر وحدة مع العملة', 'as a whole number in the smallest unit, with the currency'], ['نصاً فيه رمز العملة: `"$19.99"`', 'as text with the symbol: `"$19.99"`'], ['كسراً بعد `toFixed(2)`', 'as a fraction after `toFixed(2)`']], 1,
      ['1999 مع `"USD"` لا يحتمل أي تقريب ولا يحتاج إلى تحليل نص.', '1999 with `"USD"` leaves nothing to round and no text to parse.']),
    Q(['رقم الطلب 9007199254740993 وصل إلى Code node في n8n ثم ظهر منتهياً بـ 992. أين الحل؟', 'Order number 9007199254740993 reaches a Code node in n8n and shows up ending in 992. Where is the fix?'],
      [['`BigInt($json.id)` في الـ Code node', '`BigInt($json.id)` in the Code node'], ['`$json.id.toString()` قبل الحفظ', '`$json.id.toString()` before saving'], ['طلب الـ id كنص من الخدمة أو قراءة الرد الخام', 'ask the service for the id as text, or read the raw reply'], ['تقريب الرقم بـ `Math.round`', 'round the number with `Math.round`']], 2,
      ['الخانات ضاعت لحظة تحليل JSON، فأي تحويل بعدها متأخر.', 'The digits were lost the moment the JSON was parsed, so any conversion afterwards is too late.']),
    Q(['لماذا قد تقبل خانة «100 حرف» اسماً عربياً ثم ترفضه قاعدة بيانات تعدّ الـ bytes؟', 'Why might a «100 characters» field accept an Arabic name that a database counting bytes then refuses?'],
      [['لأن الحرف العربي في UTF-8 يأخذ اثنين', 'because an Arabic letter takes two in UTF-8'], ['لأن العربية تُكتب من اليمين إلى اليسار', 'because Arabic is written from right to left'], ['لأن قاعدة البيانات لا تدعم Unicode', 'because the database does not support Unicode'], ['لأن الحركات تُحذف عند الحفظ', 'because diacritics are removed on saving']], 0,
      ['الطول بالحروف والطول بالـ bytes رقمان مختلفان. اسأل دائماً أيهما الحد.', 'The length in characters and the length in bytes are two numbers. Always ask which one the limit means.']),
    Q(['سكربت يرسل 50 بريداً ثم فيه خطأ في السطر الأخير. متى لا يُرسل أي بريد؟', 'A script sends 50 emails and has an error in its last line. When is no email sent?'],
      [['إذا كان الخطأ `NameError`', 'when the error is a `NameError`'], ['إذا كان الخطأ في الصياغة `SyntaxError`', 'when it is a `SyntaxError`'], ['في كل الحالات، لأن البرنامج فشل', 'always, because the program failed'], ['إذا كان الخطأ `KeyError`', 'when the error is a `KeyError`']], 1,
      ['خطأ الصياغة يُكتشف قبل تنفيذ أي سطر. أما الباقي فيقع بعد أن أُرسل البريد.', 'A syntax error is found before any line runs. The others happen after the emails have gone.']),
    Q(['زاد السعر 10% ثم خُفّض 10%. أين يقف؟', 'A price goes up 10% and then down 10%. Where does it end?'],
      [['عند السعر الأصلي تماماً', 'exactly at the original price'], ['أعلى من الأصل بـ 1%', '1% above the original'], ['أقل من الأصل بـ 1%', '1% below the original'], ['يتوقف على السعر', 'it depends on the price']], 2,
      ['1.10 × 0.90 = 0.99. الخصم حُسب من رقم أكبر.', '1.10 × 0.90 = 0.99. The reduction was taken from a larger number.'])
  ],
  weeks: [['python', 2, 5], ['python', 9, 1], ['python', 10, 1], ['js', 2, 3], ['js', 5, 4]],
  links: [
    { t: 'Python: Floating-point arithmetic', url: 'https://docs.python.org/3/tutorial/floatingpoint.html' },
    { t: 'Python: decimal', url: 'https://docs.python.org/3/library/decimal.html' },
    { t: 'Python: Unicode HOWTO', url: 'https://docs.python.org/3/howto/unicode.html' },
    { t: 'MDN: Number.MAX_SAFE_INTEGER', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER' },
    { t: 'MDN: Date', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date' }
  ]
});
})();
