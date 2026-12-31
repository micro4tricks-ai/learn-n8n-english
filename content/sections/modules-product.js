// modules.html: a site or a small product that people find, understand and use (type «module», assets/js/modules.js).
// Every business and every number in the examples is invented.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'product', order: 21, kind: 'ls', type: 'module',
  title: T('موقع يجده الناس ويفهمونه ويستعملونه', 'A site people find, understand and use'),
  nav: T('موقع ومنتج', 'Site and product'),
  desc: T('برنامجك يعمل. لكن هل يجده أحد؟ وهل يفهمه من أول مرة؟ وهل يعود؟ أربعة أجزاء: أن **يُوجد** (البحث)، وأن **يُفهم** (الواجهة)، وأن **يُستعمل** (الفكرة والتجربة)، وأن يكون **أميناً**. الجزء الأول أسرعها تغيّراً، فراجع الروابط الرسمية قبل أن تعتمد عليه.',
    'Your program works. But does anybody find it? Do they understand it the first time? Do they come back? Four parts: to be **found** (search), to be **understood** (the interface), to be **used** (the idea and the trial), and to be **honest**. The first part changes fastest, so check the official links before you rely on it.'),
  items: [
    C(['البحث مهمة، لا كلمة', 'A search is a task, not a word'],
      ['ماذا يريد الشخص أن **ينتهي منه**؟ أربعة مقاصد، ولكل منها صفحة:\n\n| المقصد | مثال | الصفحة |\n|---|---|---|\n| يتعلم | «كيف أنظف مكيفاً» | دليل |\n| يصل إلى موقع يعرفه | «بنك … تسجيل الدخول» | الرئيسية |\n| يقارن | «أفضل نظام فواتير لمحل» | مقارنة |\n| يفعل الآن | «نسخ مفاتيح قريب مني» | خدمة، هاتف، سعر |\n\nمقال ممتاز لا يفوز بكلمة يريد كل أصحابها صفحة حجز.\n\n**قبل أن تكتب، افتح صفحة النتائج** واقرأها: ما نوع الصفحات؟ وهل هناك خريطة، أو جواب مكتوب في الأعلى؟ هي أفضل دليل مجاني على ما يرضي الناس.',
       'What does the person want to **finish**? Four aims, and each has its page:\n\n| Aim | Example | The page |\n|---|---|---|\n| to learn | «how to clean an air conditioner» | a guide |\n| to reach a known site | «… bank sign in» | the home page |\n| to compare | «best invoice system for a shop» | a comparison |\n| to act now | «key cutting near me» | a service, phone, price |\n\nAn excellent article does not win a query whose people all want a booking page.\n\n**Before you write, open the results page** and read it: what kind of pages are there? Is there a map, or an answer printed on top? It is the best free evidence of what satisfies people.']),
    C(['حاجة واحدة، صفحة واحدة', 'One need, one page'],
      ['صفحتان ضعيفتان عن حاجة واحدة **تتنافسان**، وتتبادلان مكانيهما كل أسبوع. كيف تعرف أن عبارتين حاجة واحدة؟ إذا اشتركتا في عدة نتائج من الأوائل فهما موضوع واحد. المثال يجمع بهذا الشرط.\n\nوالعنوان **وعد** بكلمات الباحث: ضع ما يميّز الصفحة في أوله. وإذا أمكن تبديل عنواني صفحتين دون أن يلاحظ أحد، فهما صفحة واحدة.\n\nوعند الدمج: انقل المفيد، ثم حوّل العنوان القديم إلى الجديد (redirect).',
       'Two weak pages about one need **compete**, and swap places every week. How do you know that two phrases are one need? If they share several of the top results, they are one topic. The example groups by that condition.\n\nA title is a **promise** in the searcher’s words: put what is special about the page first. If the titles of two pages could be swapped and nobody would notice, they are one page.\n\nWhen you merge: carry over what is useful, then redirect the old address to the new one.'],
      [{ run: 'py', code: R`top = {"copy a key":            {1, 2, 3, 4, 5},              # page numbers of the first five results
       "key cutting service":   {1, 2, 3, 6, 7},
       "how do locks work":     {8, 9, 10, 11, 12},
       "key duplication price": {1, 2, 6, 7, 13}}

def groups(shared):
    out = []
    for query, pages in top.items():
        home = next((g for g in out if any(len(pages & top[q]) >= shared for q in g)), None)
        if home is not None: home.append(query)
        else: out.append([query])
    return out
for shared in (3, 5): print(f"{shared} shared results = one page:", *groups(shared), sep="\n  ")`, out: '3 shared results = one page:\n  [\'copy a key\', \'key cutting service\', \'key duplication price\']\n  [\'how do locks work\']\n5 shared results = one page:\n  [\'copy a key\']\n  [\'key cutting service\']\n  [\'how do locks work\']\n  [\'key duplication price\']' }]),
    C(['Search Console: ماذا أفعل بهذه الصفحة؟', 'Search Console: what do I do with this page?'],
      ['اعمل بهذا الترتيب:\n\n1. هل الصفحة مفهرسة أصلاً؟\n2. مرات ظهور كثيرة ومكان بين 5 و15: حسّن **الجواب** والروابط الداخلية.\n3. مكان جيد ونقرات قليلة: العنوان والوصف، أو جواب مطبوع في صفحة النتائج.\n4. نقرات بلا فعل: الصفحة أو العرض.\n5. لا ظهور: موضوع لا يبحث عنه أحد.\n\nغيّر **شيئاً واحداً** في الصفحة، وسجّل التاريخ، وقارن فترتين متساويتين من عدة أسابيع. وتحت خمسين ظهوراً: انتظر. الأرقام الصغيرة تكذب. والحدود هنا نقطة بداية من عندنا، لا قاعدة من Google.',
       'Work in this order:\n\n1. Is the page indexed at all?\n2. Many impressions and a position between 5 and 15: improve the **answer** and the internal links.\n3. A good position and few clicks: the title and description, or an answer printed on the results page.\n4. Clicks and no action: the page or the offer.\n5. No impressions: a topic nobody searches for.\n\nChange **one thing** on a page, note the date, and compare two equal periods of several weeks. Below fifty impressions: wait. Small numbers lie. The limits here are our starting point, not a rule from Google.'],
      [{ run: 'py', code: R`pages = [  # page, indexed, impressions, clicks, position, orders
    ("/key-cutting", True, 2400, 40, 8.2, 6), ("/prices", True, 1800, 9, 2.1, 1), ("/door-guide", True, 900, 80, 3.0, 0),
    ("/safe-opening", False, 0, 0, 0, 0), ("/new-page", True, 31, 1, 6.0, 0)]

def next_step(indexed, shown, clicks, position, orders):
    if not indexed:                                  return "find out why it is not indexed"
    if shown < 50:                                   return "wait"
    if 5 <= position <= 15:                          return "improve the answer and the links to it"
    if position < 5 and clicks / shown < 0.02:       return "look at the title and the results page"
    if clicks >= 50 and orders == 0:                 return "the page or the offer"
    return "leave it"
for name, *numbers in pages: print(f"{name:14} {next_step(*numbers)}")`, out: '/key-cutting   improve the answer and the links to it\n/prices        look at the title and the results page\n/door-guide    the page or the offer\n/safe-opening  find out why it is not indexed\n/new-page      wait' }]),
    C(['متوسط ساء ولم يسؤ شيء', 'An average got worse, and nothing got worse'],
      ['«مكاننا المتوسط نزل من 3 إلى 15!» والنقرات زادت. ماذا حدث؟ بدأت الصفحة تظهر لعبارة **جديدة** بعيدة، ودخلت في المتوسط.\n\nقارن دائماً **العبارات نفسها** بين الفترتين. وهذه قاعدة لكل متوسط في حياتك، لا للبحث فقط: قبل أن تفرح أو تحزن، اسأل هل تغيّر **من** يدخل فيه.',
       '«Our average position fell from 3 to 15!» And clicks went up. What happened? The page began to appear for a **new**, distant phrase, and it entered the average.\n\nAlways compare **the same phrases** between the two periods. This is a rule for every average in your life, not only for search: before you are glad or sad, ask whether **who** is in it has changed.'],
      [{ run: 'py', code: R`before = {"copy a key": (100, 3)}                          # phrase: (impressions, position)
after  = {"copy a key": (100, 3), "door repair ideas": (300, 19)}
average = lambda month: sum(n * p for n, p in month.values()) / sum(n for n, _ in month.values())

print("all phrases: ", average(before), "->", average(after))
same = before.keys() & after.keys()
print("same phrases:", average({q: before[q] for q in same}), "->", average({q: after[q] for q in same}))`, out: 'all phrases:  3.0 -> 15.0\nsame phrases: 3.0 -> 3.0' }]),
    C(['بيانات منظمة تساوي ما يراه الناس', 'Structured data equals what people see'],
      ['JSON-LD نسخة يقرؤها البرنامج من حقائق **ظاهرة** في الصفحة: المنتج، والسعر، والمقال، والمنظمة. تساعد على الفهم، ولا تشتري مكاناً، ولا تضمن شكلاً خاصاً في النتائج.\n\nالخطر أن تكذب دون قصد: تغيّر السعر في الصفحة وبقي القديم في البيانات. لذلك ولّد الاثنين من **مصدر واحد**، وافحصهما في البناء. ولا تكتب فيها تقييمات أو أسعاراً لا يراها الزائر.',
       'JSON-LD is a copy, for a program to read, of facts that are **visible** on the page: the product, the price, the article, the organisation. It helps understanding; it does not buy a position and does not guarantee a special look in the results.\n\nThe danger is lying without meaning to: the price changed on the page and the old one stayed in the data. So produce both from **one source** and check them in the build. And never write reviews or prices in it that a visitor cannot see.'],
      [{ run: 'py', code: R`import json, re
page = """<h1>Desk lamp</h1> <p class="price">120 SAR</p>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "Product", "name": "Desk lamp",
 "offers": {"@type": "Offer", "price": "100", "priceCurrency": "SAR"}}</script>"""

data = json.loads(re.search(r'ld\+json">(.*?)</script>', page, re.S)[1])
seen = {"name": re.search(r"<h1>(.*?)</h1>", page)[1], "price": re.search(r'class="price">(\d+)', page)[1]}
said = {"name": data["name"], "price": data["offers"]["price"]}
wrong = [f"MISMATCH {k}: page {seen[k]}, data {said[k]}" for k in seen if seen[k] != said[k]]
print("\n".join(wrong) or "same", "| the build", "stops" if wrong else "goes on")`, out: 'MISMATCH price: page 120, data 100 | the build stops' }]),
    C(['البحث القريب، وملف نشاط أمين', 'Local search, and an honest business profile'],
      ['ثلاث قوى: الصلة، والمسافة، والشهرة. والمسافة لا تملكها.\n\n- اختر التصنيف الرئيسي **الأضيق الصحيح**، واكتب الخدمات التي تقدمها فعلاً فقط.\n- الساعات صحيحة في الأعياد أيضاً، وصورك أنت.\n- تذهب إلى الناس؟ أخفِ العنوان واكتب مناطق الخدمة.\n- الاسم والعنوان والهاتف متطابقة في كل مكان.\n- اطلب التقييم من **كل** عميل حقيقي، بلا هدية ولا تصفية. وأجب عن السيئ بهدوء.\n\n**لا تفعل:** عنواناً لا يعمل فيه أحد، أو كلمات زائدة في اسم النشاط، أو تقييمات مشتراة. الثمن إيقاف الملف وثقة الناس.\n\nوصفحة لكل مدينة؟ إذا بدّلت اسم المدينة وبقيت الصفحة صحيحة، فلا تنشرها.',
       'Three forces: relevance, distance and prominence. You do not own distance.\n\n- Choose the **narrowest true** main category, and list only services you really give.\n- Hours are right on holidays too, and the photographs are yours.\n- Do you go to people? Hide the address and write the areas you serve.\n- Name, address and phone are identical everywhere.\n- Ask **every** real customer for a review, with no gift and no filtering. Answer the bad ones calmly.\n\n**Do not:** use an address where nobody works, extra words in the business name, or bought reviews. The price is a suspended profile and people’s trust.\n\nA page for each city? If you swap the city’s name and the page stays true, do not publish it.']),
    C(['صفحات كُتبت بمساعدة نموذج', 'Pages written with a model’s help'],
      ['النموذج يكتب ما يعرفه الجميع. الذي يجعل الصفحة تستحق مكانها هو ما **لا يملكه**: قياساتك، وصورك، وأسعارك، وأخطاؤك، وقراراتك.\n\nقاعدة النشر: شخص **له اسم** راجع كل حقيقة، وفي الصفحة شيء من تجربتك. وإلا فلا تنشر. خمسون صفحة دون ذلك تضر الموقع كله.\n\nوالخطر يختلف: إعادة صياغة حقائقك خطرها قليل. الأرقام والاقتباسات والقوانين والمصادر خطرها كبير، فافحصها واحداً واحداً. ولا بيانات عملاء في أداة عامة.\n\nو**لا تعد بمكان في النتائج أبداً**: لا أحد خارج محرك البحث يملكه. عِد بقائمة العمل، وبالقياس قبله وبعده.',
       'A model writes what everybody knows. What makes a page deserve its place is what the model does **not have**: your measurements, photographs, prices, mistakes and decisions.\n\nThe rule for publishing: a person **with a name** checked every fact, and the page holds something from your own experience. Otherwise do not publish. Fifty pages without that harm the whole site.\n\nThe risk differs: rewording your own facts carries little. Numbers, quotations, laws and sources carry a lot, so check them one by one. And no customer data in a public tool.\n\n**Never promise a position in the results**: nobody outside the search engine owns it. Promise a list of work, and a measurement before and after.']),
    C(['العين تذهب إلى شيء واحد', 'The eye goes to one thing'],
      ['ترتيب ما تراه العين: الحجم، ثم السُّمك، ثم اللون، ثم الفراغ. لكل شاشة **فعل رئيسي واحد** عالي الصوت.\n\n- لتبرز شيئاً، **أسكت جيرانه** أولاً. واللون آخر حل.\n- سلّم مسافات قصير (4، 8، 16، 24، 40). والأشياء المرتبطة أقرب إلى بعضها من غيرها.\n- نص 16 بكسل أو أكثر، وسطر عربي أعلى قليلاً لأن للحروف نقاطاً وحركات.\n- والتباين **يُحسب، ولا يُقدَّر بالعين**: 4.5 للنص العادي، و3 للكبير وللأزرار.\n\nانظر إلى الرمادي في المثال: لونان لا تفرق العين بينهما، أحدهما ينجح والآخر يرسب.',
       'The order in which the eye sees: size, then weight, then colour, then space. Each screen has **one main action** that is loud.\n\n- To make something stand out, first **quieten its neighbours**. Colour is the last resort.\n- A short scale of spaces (4, 8, 16, 24, 40). Related things sit closer to each other than to the rest.\n- Text of 16 pixels or more, and a slightly taller line in Arabic, whose letters carry dots and marks.\n- Contrast is **calculated, not judged by eye**: 4.5 for normal text, 3 for large text and for controls.\n\nLook at the grey in the example: two colours the eye cannot tell apart, and one passes while the other fails.'],
      [{ run: 'node', code: R`const light = hex => {
  const [r, g, b] = hex.match(/\w\w/g).map(h => parseInt(h, 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [low, high] = [light(a), light(b)].sort((x, y) => x - y); return (high + 0.05) / (low + 0.05); };
for (const colour of ["#000000", "#767676", "#777777"]) {
  const c = contrast(colour, "#ffffff");
  console.log(colour, "on white", c.toFixed(2), c >= 4.5 ? "pass" : "FAIL");
}`, out: '#000000 on white 21.00 pass\n#767676 on white 4.54 pass\n#777777 on white 4.48 FAIL' }]),
    C(['خمسة وجوه لكل شاشة', 'Five faces for every screen'],
      ['نصمّم الشاشة **المليئة**، ويرى الزائر الأول شاشة فارغة فيقول «الموقع معطل». صمّم الخمسة قبل أن تجمّل الأخيرة:\n\n- **تحميل:** ماذا ننتظر؟\n- **لا شيء بعد:** الفعل الأول، بزر.\n- **لا نتيجة:** ما المرشح، وكيف أزيله.\n- **فشل:** ما الذي حُفظ، وماذا أفعل.\n- **مليئة.**\n\nوإذا كان في الشاشة ذكاء اصطناعي فأضف وجهاً سادساً: **غير متأكد**، مع تعديل ورفض وتراجع.',
       'We design the **full** screen, and the first visitor sees an empty one and says «the site is broken». Design all five before you polish the last:\n\n- **Loading:** what are we waiting for?\n- **Nothing yet:** the first action, with a button.\n- **Nothing found:** what the filter is, and how to remove it.\n- **Failed:** what was kept, and what to do.\n- **Full.**\n\nIf there is AI in the screen, add a sixth face: **not sure**, with edit, reject and undo.'],
      [{ run: 'node', code: R`function view({ loading, error, items = [], filter = "" }) {
  if (loading) return ["Loading your orders…", null];
  if (error)   return ["We could not load your orders. What you typed is saved.", "Try again"];
  const shown = items.filter(x => x.includes(filter));
  if (!items.length) return ["No orders yet. The first one will appear here.", "Add an order"];
  if (!shown.length) return ["No order matches “" + filter + "”.", "Clear the search"];
  return [shown.length + " orders", null];
}
for (const state of [{ loading: true }, { error: 500 }, { items: [] }, { items: ["lamp", "desk"], filter: "sofa" }, { items: ["lamp", "desk"] }]) {
  const [text, button] = view(state);
  console.log(button ? text + "  [" + button + "]" : text);
}`, out: 'Loading your orders…\nWe could not load your orders. What you typed is saved.  [Try again]\nNo orders yet. The first one will appear here.  [Add an order]\nNo order matches “sofa”.  [Clear the search]\n2 orders' }]),
    C(['نموذج يكمله الناس، وصفحة تُفحص', 'A form people finish, and a page that is checked'],
      ['- اطلب الآن ما تحتاجه الخطوة **التالية** فقط.\n- عنوان الحقل ظاهر دائماً. النص داخل الحقل يختفي عندما يبدأ الشخص الكتابة.\n- الخطأ **بجانب** حقله، ويقول كيف يُصلَح. وما كتبه يبقى.\n- لوحة المفاتيح المناسبة على الهاتف: `inputmode="numeric"` للأرقام.\n- لا تعتمد على اللون وحده.\n\nوكثير من هذا يفحصه برنامج صغير في البناء، كما في المثال. لكنه لا يعرف هل وصف الصورة **صادق**. هذا عملك.',
       '- Ask now only for what the **next** step needs.\n- The field’s label is always visible. Text inside the field disappears when a person starts typing.\n- The error is **beside** its field and says how to fix it. What was typed stays.\n- The right keyboard on a phone: `inputmode="numeric"` for numbers.\n- Do not depend on colour alone.\n\nA small program in the build can check much of this, as in the example. But it does not know whether the description of a picture is **true**. That is your job.'],
      [{ run: 'py', code: R`from html.parser import HTMLParser
class Check(HTMLParser):
    def __init__(self):
        super().__init__(); self.found, self.labels, self.inputs, self.level, self.h1, self.link = [], set(), [], 0, 0, None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html" and "lang" not in a: self.found.append("html has no lang")
        if tag == "img" and "alt" not in a: self.found.append(f"image without alt: {a.get('src')}")
        if tag == "label": self.labels.add(a.get("for"))
        if tag == "input": self.inputs.append(a.get("id"))
        if tag == "a": self.link = ""
        if tag[0] == "h" and tag[1:].isdigit():
            n = int(tag[1:]); self.h1 += n == 1
            if n > self.level + 1: self.found.append(f"h{self.level} is followed by h{n}")
            self.level = n
    def handle_data(self, text):
        if self.link is not None: self.link += text
    def handle_endtag(self, tag):
        if tag == "a":
            if self.link.strip().lower() in ("click here", "here", "more"): self.found.append(f"link says only «{self.link}»")
            self.link = None
    def report(self):
        return self.found + [f"input without a label: {i}" for i in self.inputs if i not in self.labels] + ([f"{self.h1} h1 headings"] if self.h1 != 1 else [])

page = """<html><h1>Keys</h1><h1>Prices</h1><h2>Doors</h2><h4>Wood</h4><img src="key.jpg">
<input id="phone" placeholder="Phone"><a href="/p">click here</a></html>"""
c = Check(); c.feed(page); print(*c.report(), sep="\n")`, out: 'html has no lang\nh2 is followed by h4\nimage without alt: key.jpg\nlink says only «click here»\ninput without a label: phone\n2 h1 headings' }]),
    C(['العربية ليست الإنجليزية مقلوبة', 'Arabic is not English turned round'],
      ['- استعمل الخصائص **المنطقية** في كل مكان، لا `left` و `right`.\n- اقلب السهم الذي يعني «التالي»، ولا تقلب الساعة ولا الشعار ولا أزرار الفيديو.\n- اعزل رقم الهاتف والرمز والسعر داخل النص، وإلا انقلب ترتيبها.\n- لا `letter-spacing` مع العربية: يكسر اتصال الحروف.\n- وللعربية **ست** صيغ للعدد. `n + " طلبات"` خطأ مع 1 و2 و11. اللغة نفسها تعرف الصيغة، كما في المثال.\n\nثم اختبر بلوحة المفاتيح: التركيز يسير من اليمين كما ترى العين.',
       '- Use **logical** properties everywhere, not `left` and `right`.\n- Mirror the arrow that means «next»; do not mirror a clock, a logo or video buttons.\n- Isolate a phone number, a code or a price inside text, or its order flips.\n- No `letter-spacing` with Arabic: it breaks the joining of letters.\n- Arabic has **six** plural forms. `n + " orders"` is wrong for 1, 2 and 11. The language itself knows the form, as in the example.\n\nThen test with the keyboard: focus moves from the right, as the eye sees it.'],
      [{ run: 'node', code: R`const forms = { zero: "لا طلبات", one: "طلب واحد", two: "طلبان", few: "# طلبات", many: "# طلباً", other: "# طلب" };
const rule = new Intl.PluralRules("ar");
for (const n of [0, 1, 2, 3, 11, 100]) console.log(n, rule.select(n).padEnd(5), forms[rule.select(n)].replace("#", n));`, out: '0 zero  لا طلبات\n1 one   طلب واحد\n2 two   طلبان\n3 few   3 طلبات\n11 many  11 طلباً\n100 other 100 طلب' },
       { code: R`.card  { margin-inline-start: 16px; padding-inline: 12px; text-align: start; line-height: 1.8; }
.next  { transform: scaleX(var(--dir, 1)); }      /* :root[dir="rtl"] { --dir: -1 } */
.phone { unicode-bidi: isolate; direction: ltr; }` }]),
    C(['اللون له معنى قبل أن يكون له رقم', 'A colour has a meaning before it has a number'],
      ['ثلاث طبقات: قيمة خام `teal-700`، ثم **معنى** `confirm`، ثم استعمال `button-fill`. والوضع الداكن يغيّر الطبقة الوسطى فقط. من يكتب اللون الخام في كل زر يدفع أسابيع يوم يُطلب الوضع الداكن.\n\nوكلمات أدوات التصميم هي CSS بأسماء أخرى: Auto layout هو flexbox، و gap هو `gap`، و Fill هو `flex: 1`، و Hug هو حجم المحتوى.\n\nسمِّ القيمة عندما يكون لها معنى أو تظهر للمرة الثالثة. والكود المنشور هو **الحقيقة**، وملف التصميم يتبعه.',
       'Three layers: a raw value `teal-700`, then a **meaning** `confirm`, then a use `button-fill`. Dark mode changes only the middle layer. Whoever writes the raw colour in every button pays with weeks on the day dark mode is asked for.\n\nThe words of design tools are CSS with other names: Auto layout is flexbox, gap is `gap`, Fill is `flex: 1`, and Hug is the size of the content.\n\nName a value when it has a meaning or appears for the third time. And the published code is the **truth**; the design file follows it.'],
      [{ run: 'node', code: R`const base = { "teal-700": "#0f766e", "teal-300": "#5eead4", confirm: "{teal-700}", "button-fill": "{confirm}" };
const dark = { ...base, confirm: "{teal-300}" };                    // the theme changes one line

function value(tokens, name, road = []) {
  if (road.includes(name)) throw new Error("cycle: " + [...road, name].join(" > "));
  const link = /^\{(.+)\}$/.exec(tokens[name]);
  return link ? value(tokens, link[1], [...road, name]) : tokens[name];
}
console.log("light:", value(base, "button-fill"), "| dark:", value(dark, "button-fill"));
try { value({ a: "{b}", b: "{a}" }, "a"); } catch (e) { console.log(e.message); }`, out: 'light: #0f766e | dark: #5eead4\ncycle: a > b > a' }]),
    C(['خمسة أشخاص، وأنت ساكت', 'Five people, and you keep quiet'],
      ['أعطِ **هدفاً** لا تعليمات: «احجز موعداً يوم الخميس». ثم اسكت. سجّل أول نقرة، والتوقف، والطريق الخطأ، وهل انتهى.\n\nورتّب ما وجدته: يمنع المهمة، ثم يبطئها، ثم ذوق. أصلح، ثم خمسة **آخرون**. جولتان من خمسة أفضل من جولة واحدة من عشرة.\n\nالحساب يقول متى لا تكفي الخمسة: مشكلة يقابلها واحد من كل عشرة تحتاج السجلات، لا مقابلات أكثر. وشخصيات يصنعها نموذج **تخمين** تختبره، وليست مشاركين.',
       'Give a **goal**, not instructions: «book an appointment on Thursday». Then keep quiet. Note the first click, the pauses, the wrong turns, and whether they finished.\n\nSort what you found: it blocks the task, it slows it, it is taste. Fix, then five **others**. Two rounds of five are better than one round of ten.\n\nThe sum tells you when five are not enough: a problem that one person in ten meets needs logs, not more interviews. And characters made by a model are **guesses** to test, not participants.'],
      [{ run: 'py', code: R`print("a problem met by   5 people  10 people")
for share in (0.31, 0.10, 0.03):
    print(f"{share:.0%} of people".ljust(20), f"{1 - (1 - share) ** 5:5.0%}     {1 - (1 - share) ** 10:5.0%}")`, out: 'a problem met by   5 people  10 people\n31% of people          84%       98%\n10% of people          41%       65%\n3% of people           14%       26%' }]),
    C(['الدليل على الفكرة: ماذا يفعلون اليوم؟', 'The proof of an idea: what do they do today?'],
      ['اكتب جملة واحدة: من، وفي أي لحظة، ويفعل ماذا **مراراً**، وماذا يفعل اليوم بدلاً منه. إذا لم يكن هناك بديل (ورقة، أو Excel، أو رسائل)، فغالباً لا يوجد ألم.\n\nثلاثة مرشحات: كم مرة؟ وهل ينفق عليها وقتاً أو مالاً الآن؟ وهل تفوز على البديل **بوضوح**؟ وإذا كانت محادثة عادية مع نموذج تكفي، فلا منتج بعد.\n\n- **أصغر نسخة:** حلقة واحدة من البداية إلى نتيجة مفيدة. ثم الأخطاء والخصوصية. ثم سبب للعودة.\n- شاهد ثلاثة يستعملونها.\n- قِس شيئين: هل وصل الجديد إلى النتيجة مرة؟ وهل **عاد في الأسبوع الثاني**؟\n- اكتب شرط التوقف **قبل** أن تبدأ. «ستة أسابيع من التعديل دون أن يعود أحد» حد معقول من الخبرة، لا قانون.',
       'Write one sentence: who, at what moment, does what **repeatedly**, and what they do today instead. If there is no substitute (paper, Excel, messages), there is usually no pain.\n\nThree filters: how often? do they spend time or money on it now? do you beat the substitute **clearly**? And if an ordinary chat with a model is enough, there is no product yet.\n\n- **The smallest version:** one loop from the start to a useful result. Then errors and privacy. Then a reason to return.\n- Watch three people use it.\n- Measure two things: did the newcomer reach the result once? And did they **return in the second week**?\n- Write the condition for stopping **before** you start. «Six weeks of changes and nobody returns» is a sensible limit from experience, not a law.']),
    C(['المستعمل الذي يأكل ربحك', 'The user who eats your profit'],
      ['السعر من **ثمن البديل** عند العميل، لا من تعبك. ثم احسب تكلفة العميل **النشط**، ومعها نداءات النموذج.\n\nعميل متوسط يربحك، وعميل واحد نشط جداً قد يخسّرك. احسب نقطة التعادل قبل أن تكتب كلمة «غير محدود»، وضع حداً عادلاً تشرحه في جملة. الأرقام في المثال مخترعة.',
       'The price comes from **what the substitute costs** the customer, not from your effort. Then work out the cost of an **active** customer, including calls to the model.\n\nAn average customer earns you money, and one very active customer may lose it. Work out the break-even point before you write the word «unlimited», and set a fair limit that you can explain in one sentence. The numbers in the example are invented.'],
      [{ run: 'py', code: R`price, payment_fee, support, per_run = 60, 2.80, 10, 0.03          # a month
left = lambda runs: price - payment_fee - support - per_run * runs
for runs in (400, 2000): print(f"{runs} runs: {left(runs):+.2f}")
print("break-even:", int((price - payment_fee - support) / per_run), "runs")`, out: '400 runs: +35.20\n2000 runs: -12.80\nbreak-even: 1573 runs' }]),
    C(['الناس خلف كلمة «آلي»', 'The people behind the word «automatic»'],
      ['خلف كثير من «الذكاء» أشخاص يصنّفون ويراجعون، وأحياناً يقومون بعمل الآلة سراً. إذا طلبت تصنيف بيانات:\n\n- **جرّب المهمة بنفسك** مع قراءة التعليمات، ثم احسب الأجر **بالساعة**.\n- ادفع عن عمل بُذل بصدق ولو رفضته.\n- اسمح بالرفض، وحدّ من المحتوى المؤذي وادعم من يراه.\n- أخبر المستخدم إذا كان شخص يستطيع رؤية بياناته.\n\nالمثال: طالب المهمة ظن أنه يدفع 3.20 في الساعة، والحقيقة 2.16.',
       'Behind much «intelligence» are people who label and review, and who sometimes secretly do the machine’s work. If you ask for data to be labelled:\n\n- **Do the task yourself**, including reading the instructions, then work out the pay **per hour**.\n- Pay for work done in good faith, even if you reject it.\n- Allow people to refuse, limit harmful content, and support those who see it.\n- Tell users when a person can see their data.\n\nThe example: the one who asked thought they paid 3.20 an hour, and the truth is 2.16.'],
      [{ run: 'py', code: R`pay, work, reading, rejected = 0.04, 45, 15, 0.10           # per task, seconds, seconds, share not paid
print(f"imagined:                {pay * 3600 / work:.2f} an hour")
print(f"with the instructions:   {pay * 3600 / (work + reading):.2f}")
print(f"and with rejected work:  {pay * 3600 / (work + reading) * (1 - rejected):.2f}")`, out: 'imagined:                3.20 an hour\nwith the instructions:   2.40\nand with rejected work:  2.16' }])
  ],
  mistakes: [
    C(['مقال جيد ولا زيارات', 'A good article and no visits'],
      ['العبارة تريد أداة أو متجراً أو خريطة. قارن بالنتائج العشر الأولى، ثم غيّر **نوع** الصفحة أو العبارة، لا طول المقال. Google لا تنشر عدد كلمات مثالياً.',
       'The phrase wants a tool, a shop or a map. Compare with the first ten results, then change the **kind** of page or the phrase, not the length of the article. Google publishes no ideal number of words.']),
    C(['«أعجبهم جميعاً» ولم يشترِ أحد', '«They all liked it», and nobody bought'],
      ['سألت عن الرأي، والأصدقاء مهذبون. أعطِ مهمة واسكت، ثم اطلب التزاماً صغيراً حقيقياً: موعداً، أو عربوناً، أو ملفاً حقيقياً من عملهم.',
       'You asked for an opinion, and friends are polite. Give a task and keep quiet, then ask for one small, real commitment: a date, a deposit, or a real file from their work.']),
    C(['جاهز بنسبة 80% منذ أشهر', '80% finished for months'],
      ['ميزات أُضيفت قبل أن تعمل الحلقة الأولى. ارجع إلى الجملة الواحدة، واحذف ما ليس فيها، واعرضه على ثلاثة هذا الأسبوع.',
       'Features were added before the first loop worked. Go back to the one sentence, cut what is not in it, and show it to three people this week.']),
    C(['«ضمان المركز الأول»', '«First place guaranteed»'],
      ['وعد لا يملكه أحد. إذا أصرّ العميل عليه فاعتذر: ستُحاسَب على شيء لا تتحكم فيه. واعرض ما تملكه: الصفحات، والإصلاحات، والقياس.',
       'A promise nobody owns. If a client insists on it, decline: you will be judged on something you do not control. Offer what you do own: the pages, the repairs, the measurement.'])
  ],
  tasks: [
    K(['صنّف المقصد، واختر الصفحة: «سعر تركيب كاميرا»، «الفرق بين كاميرا سلكية ولاسلكية»، «كيف أضبط كاميرا المتجر»، «فني كاميرات الآن».', 'Name the aim and choose the page: «camera installation price», «wired or wireless camera difference», «how to set up a shop camera», «camera technician now».'],
      ['1. **يقارن أو يفعل:** غامضة. افتح النتائج. غالباً صفحة خدمة فيها مدى أسعار وما يغيّره.\n2. **يقارن:** جدول من سطرين لكل فرق، ثم «متى تختار أيهما».\n3. **يتعلم:** دليل بصورك أنت، من تركيب حقيقي.\n4. **يفعل:** هاتف كبير، وساعات، ومنطقة. لا مقدمة.\n\nأربع حاجات فأربع صفحات. ولو وجدت الأولى والرابعة تشتركان في أغلب النتائج فصفحة واحدة تكفيهما.',
       '1. **Compare or act:** unclear. Open the results. Usually a service page with a price range and what changes it.\n2. **Compare:** a table with two lines for each difference, then «when to choose which».\n3. **Learn:** a guide with your own photographs, from a real installation.\n4. **Act:** a big phone number, hours, area. No introduction.\n\nFour needs, so four pages. If you find that the first and the fourth share most of their results, one page is enough for both.']),
    K(['اكتب الوجوه الخمسة لشاشة «مواعيدي» في تطبيق عيادة.', 'Write the five faces of the screen «My appointments» in a clinic’s app.'],
      ['- تحميل: «نجلب مواعيدك…»\n- لا شيء بعد: «لا مواعيد لديك. يظهر هنا موعدك القادم.» [احجز موعداً]\n- لا نتيجة: «لا مواعيد في مارس.» [أظهر كل الأشهر]\n- فشل: «تعذّر الاتصال. موعدك المحجوز **لم يتأثر**.» [أعد المحاولة] وتحته هاتف العيادة.\n- مليئة: القادم أولاً، بيوم وساعة واسم الطبيب.\n\nالوجه الرابع أهمها هنا: خوف المريض أن موعده ضاع.',
       '- Loading: «Getting your appointments…»\n- Nothing yet: «You have no appointments. Your next one will appear here.» [Book an appointment]\n- Nothing found: «No appointments in March.» [Show all months]\n- Failed: «We could not connect. The appointment you booked is **not affected**.» [Try again], and the clinic’s phone below.\n- Full: the next one first, with day, time and the doctor’s name.\n\nThe fourth face matters most here: the patient’s fear is that the appointment was lost.']),
    K(['عندك 12 مشكلة من اختبار مع خمسة أشخاص ووقت لثلاث. كيف تختار؟', 'A test with five people gave you 12 problems, and you have time for three. How do you choose?'],
      ['بهذا الترتيب: ما **منع** أحداً من إكمال المهمة، ولو كان واحداً؛ ثم ما أبطأ ثلاثة أو أكثر؛ ثم الرخيص جداً. والذوق («لا أحب الأزرق») آخرها.\n\nثم أصلح الثلاث واختبر مع خمسة آخرين: قد تختفي مشكلات أخرى كانت نتيجة الأولى.',
       'In this order: what **blocked** somebody from finishing, even one person; then what slowed three or more; then what is very cheap. Taste («I do not like blue») comes last.\n\nThen fix the three and test with five others: other problems may disappear, because they came from the first.']),
    K(['عميل يريد 40 صفحة «خدمتنا في مدينة …». اكتب جوابك وبديلاً.', 'A client wants 40 pages «our service in the city of …». Write your answer, and an alternative.'],
      ['«أربعون نسخة تختلف في اسم المدينة تدخل فيما تسميه سياسات Google محتوى مكرراً بالجملة، وقد تضر الموقع كله. ولن أكتبها.\n\nالبديل: صفحة خدمة قوية واحدة فيها قائمة المدن، وملف نشاط صحيح لكل **فرع حقيقي**، وصفحة لمدينة فقط عندما يكون لدينا شيء عنها: مشروع نُفذ هناك بصوره، أو فريق، أو سعر توصيل مختلف. أبدأ بثلاث.»',
       '«Forty copies that differ in the city’s name are what Google’s policies call content made in bulk, and may harm the whole site. I will not write them.\n\nThe alternative: one strong service page with the list of cities, a correct business profile for each **real branch**, and a page for a city only when we have something about it: a project done there with its photographs, a team, or a different delivery price. I would start with three.»'])
  ],
  quiz: [
    Q(['ما أول شيء تفعله قبل كتابة صفحة؟', 'What do you do first, before writing a page?'],
      [['تحسب عدد الكلمات', 'Count the words'], ['تقرأ صفحة النتائج لتلك العبارة', 'Read the results page for that phrase'], ['تكتب العنوان', 'Write the title']], 1,
      ['تخبرك أي نوع من الصفحات يرضي الباحثين.', 'It tells you which kind of page satisfies searchers.']),
    Q(['صفحتان لحاجة واحدة. ماذا تفعل؟', 'Two pages for one need. What do you do?'],
      [['تكتب ثالثة', 'Write a third'], ['تدمجهما وتحوّل العنوان القديم', 'Merge them and redirect the old address'], ['تتركهما', 'Leave them']], 1,
      ['وإلا تنافستا فضعفتا معاً.', 'Otherwise they compete, and both get weaker.']),
    Q(['سعر في JSON-LD يختلف عن السعر الظاهر. ما الحل الدائم؟', 'The price in JSON-LD differs from the visible one. What is the lasting cure?'],
      [['حذف السعر الظاهر', 'Remove the visible price'], ['توليد الاثنين من مصدر واحد', 'Produce both from one source'], ['تغييره باليد كل شهر', 'Change it by hand each month']], 1,
      ['وفحص في البناء يوقفه إذا اختلفا.', 'With a check in the build that stops when they differ.']),
    Q(['ما أهم شيء في شاشة «لا شيء بعد»؟', 'What matters most on a «nothing yet» screen?'],
      [['رسم جميل', 'A pretty drawing'], ['زر الفعل الأول', 'The button for the first action'], ['اعتذار', 'An apology']], 1,
      ['الزائر الجديد يحتاج أن يعرف ماذا يفعل الآن.', 'A new visitor needs to know what to do now.']),
    Q(['مشكلة يقابلها 10% من الناس. هل تكفي خمس مقابلات لتراها؟', 'A problem met by 10% of people. Are five interviews enough to see it?'],
      [['نعم غالباً', 'Yes, usually'], ['لا، أقل من النصف', 'No, less than half the time'], ['دائماً', 'Always']], 1,
      ['الحساب يعطي 41%. السجلات أفضل لها.', 'The sum gives 41%. Logs are better for it.']),
    Q(['أقوى علامة على أن الفكرة تستحق؟', 'The strongest sign that an idea is worth it?'],
      [['أصدقاؤك أعجبوا بها', 'Your friends like it'], ['الناس يحلونها اليوم بطريقة متعبة', 'People solve it today in a tiring way'], ['لا يوجد منافس', 'There is no competitor']], 1,
      ['البديل المتعب هو الدليل على الألم.', 'The tiring substitute is the proof of the pain.'])
  ],
  weeks: [['js', 9, 5], ['js', 10, 1], ['js', 29, 1], ['js', 30, 1], ['n8n', 45, 1]],
  links: [
    { t: 'Google Search: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { t: 'Google Search: Structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    { t: 'Google Search: Spam policies', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
    { t: 'W3C: WCAG 2.2 quick reference', url: 'https://www.w3.org/WAI/WCAG22/quickref/' },
    { t: 'MDN: Intl.PluralRules', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules' },
    { t: 'web.dev: Learn accessibility', url: 'https://web.dev/learn/accessibility' }
  ]
});
})();
