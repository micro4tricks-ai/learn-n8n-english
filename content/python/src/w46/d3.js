// Python week 46, day 3 — files that do not pass through you: a store without folders, a slip for one upload, events that come twice and out of order, the bill of old versions and of what goes out, and names that others guess.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. files.py ran with boto3 1.45 against moto 5.2, a stand-in for S3 on this computer: upload, look and refusals worked. moto does not check signatures, so that a changed slip is refused was read in the documents and seen only in the model of lesson 2. Prices: the public price lists of AWS (1 December 2026, N. Virginia) and the page of Cloudflare R2 (1 January 2027).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملفات لا تمر عليك', 'Files that do not pass through you'),
  goal: B('تحفظ الملفات في مخزن بأسماء تجيب عن أسئلتك، وتعطي العميل ورقة إذن بدل أن تحمل ملفه، وتتعامل مع أحداث تأتي مرتين ومقلوبة، وتحسب ثمن الخروج والنسخ القديمة، وتغلق المخزن دون أن تعتمد على أسماء سرية.',
        'You keep files in a store under names that answer your questions, give a customer a slip in place of carrying the file, deal with events that come twice and out of order, calculate the price of what goes out and of old versions, and close the store without depending on secret names.'),
  learn: [
    L(B('مخزن بلا مجلدات', 'A store without folders'),
      B('صور المرتجعات لا تبقى على قرص النسخة (أمس)، ولا تليق بها قاعدة البيانات. مكانها **مخزن ملفات** (object storage): ‏S3 عند Amazon، وCloud Storage عند Google، وR2 عند Cloudflare. ثلاثتها تشبه قاموساً كبيراً: اسم، وملف.\n\nويبدو كقرص، وهو ليس قرصاً. أربعة فروق تكلّف من لا يعرفها:\n\n| على القرص | في المخزن |\n|---|---|\n| مجلد يحوي ملفات | لا مجلدات. `/` حرف في الاسم، والقائمة «كل ما يبدأ بـ…» |\n| تغيير اسم المجلد لحظة | نسخ كل ملف وحذفه: في المثال **1001 نداء** |\n| `open(…, "a")` يضيف سطراً | الملف كله من جديد كل مرة |\n| برنامجان يكتبان: تلاحظ أحياناً | الأخير يفوز، في صمت |\n\n**فاختر الاسم وأنت تفكر في السؤال.** من يسأل «فواتير ديسمبر» يريد `invoices/2026-12/…`. والاسم الذي يبدأ برقم العميل لا يجيب عن هذا السؤال إلا بقراءة كل الأسماء. وما يتغيّر كثيراً، كحالة الطلب، لا يدخل الاسم أبداً: مكانه قاعدة البيانات.\n\n**والكتابة المشروطة** تحل مشكلة سامي وسارة: «اكتب فقط إن لم يكن هناك ملف بهذا الاسم» (`If-None-Match: *`). الثاني يسمع «لا» بدل أن يمحو عمل الأول. وهي أيضاً طريقة سهلة ليعمل شيء مرة واحدة فقط.\n\n**وما الجيد فيه؟** لا يمتلئ، ولا يضيع منه ملف حين يتعطل جهاز، وبعد الكتابة مباشرة يقرأ الجميع الجديد. وهو أرخص كثيراً من قرص خادم.\n\n**وأين هو؟** كل مخزن في منطقة تختارها أنت، ولا تُغيَّر بعدها. وفي صور العملاء أسماء وعناوين، فاختر المنطقة قبل الملف الأول، واسأل هدى ماذا يقول عقدها والقانون.',
        'The photos of the returns do not stay on the disk of a copy (yesterday), and a database is not the place for them either. They belong into a **store for files** (object storage): S3 at Amazon, Cloud Storage at Google, R2 at Cloudflare. All three are like one large dictionary: a name, and a file.\n\nIt looks like a disk, and it is none. Four differences cost money if you do not know them:\n\n| On a disk | In the store |\n|---|---|\n| a folder has files in it | there are no folders. `/` is a letter of the name, and a list is “all that begins with …” |\n| to rename a folder takes a moment | each file is copied and deleted: **1001 calls** in the example |\n| `open(…, "a")` adds a line | the whole file again, each time |\n| two programs write: sometimes you notice | the last one wins, without a word |\n\n**So choose a name while you think of the question.** Whoever asks for “the invoices of December” wants `invoices/2026-12/…`. A name that begins with the number of the customer only answers this after reading all names. And what changes often, such as the state of an order, never goes into the name: its place is the database.\n\n**Writing with a condition** solves the problem of Sami and Sara: “only write if there is no file with this name” (`If-None-Match: *`). The second one hears a no, and does not wipe out the work of the first. It is also an easy way to do something only once.\n\n**And what is good about it?** It is never full, no file is lost when a machine breaks, and right after writing, everybody reads the new file. And it is much cheaper than the disk of a server.\n\n**And where is it?** Each store is in a region that you choose, and that cannot be changed later. In the photos of customers there are names and addresses. So choose the region before the first file, and ask Huda what the contract and the law say.'),
      `class Exists(Exception):
    pass

class Store:
    """A store for files in the cloud: one large dictionary. A key is a text, and "/" is a letter like all others."""
    def __init__(self):
        self.files, self.calls = {}, 0

    def put(self, key, data, only_if_new=False):
        self.calls += 1
        if only_if_new and key in self.files:
            raise Exists(key)
        self.files[key] = data                  # the whole file, each time. There is no "add a line"

    def copy(self, old, new):
        self.calls += 1
        self.files[new] = self.files[old]

    def delete(self, key):
        self.files.pop(key, None)               # no error if it was not there

    def list(self, begins_with=""):
        self.calls += 1
        return sorted(key for key in self.files if key.startswith(begins_with))

store = Store()
for month in (11, 12):
    for number in range(1, 501):
        store.put(f"invoices/2026-{month}/{number:04}.pdf", b"%PDF")
print("files that begin with invoices/2026-12/:", len(store.list("invoices/2026-12/")))

before = store.calls
for key in store.list("invoices/"):             # "rename the folder": there is no folder
    store.copy(key, key.replace("invoices/", "bills/", 1))
    store.delete(key)
print("calls to rename one folder:", store.calls - before)

store.put("report.csv", "written by Sami")
store.put("report.csv", "written by Sara")      # two people at the same moment. Nobody hears of it
print("what is left:", store.files["report.csv"])
try:
    store.put("report.csv", "written by Omar", only_if_new=True)
except Exists as key:
    print("somebody was faster, and Omar knows it:", key)`,
      B('كتبت السجل في المخزن: اقرأ الملف، أضف سطراً، واكتبه. مع نسختين معاً يضيع نصف الأسطر، والملف يكبر فيصير كل سطر أبطأ. ملف لكل دقيقة، أو اترك السجل لمن يجمع stdout.', 'You kept a log in the store: read the file, add a line, write it. With two copies at once half of the lines get lost, and as the file grows, each line gets slower. Write one file for each minute, or leave the log to what collects stdout.'), { run: 1 }),
    L(B('ورقة إذن، لا ملف', 'A slip, and not the file'),
      B('ريم ترسل صورة من ثلاثة ميغابايت. الطريق القديم: من جوالها إلى برنامجك، ومن برنامجك إلى المخزن. نسختك مشغولة أربعين ثانية مع شبكة بطيئة، وأنت تدفع لها، والذاكرة تحمل الصورة كلها.\n\nالطريق الجديد: **يعطي برنامجك ورقة إذن، والصورة تذهب مباشرة إلى المخزن.**\n\n1. يقول المتصفح: «أريد أن أرسل JPEG حجمها 2,400,000».\n2. يفحص برنامجك: هل هي ريم؟ هل الطلب لها؟ هل النوع والحجم مقبولان؟ ثم **يختار الاسم**.\n3. يوقّع ورقة: هذا الاسم، وهذا النوع، وهذا الحجم، خمس دقائق. اسمها **رابط موقّع** (presigned URL).\n4. يرسل المتصفح الصورة إلى الرابط. والمخزن يفحص التوقيع وحده، ولا يسألك.\n\nعرفت التوقيع في الأسبوع 44. الجديد أن **الذي يفحص ليس برنامجك**، فكل ما لم تكتبه في الورقة مسموح:\n\n```\nanother name:             403 this is not what was signed\na page in place of it:    403 this is not what was signed\na film of 4 GB:           403 this is not what was signed\nthe link, one hour later: 403 too late\n```\n\nبلا النوع في الورقة يرسل أحدهم صفحة HTML ويفتحها الناس من عنوانك. وبلا الحجم يرسل فيلماً، وأنت تدفع ثمن حفظه.\n\n**والورقة ليست الصورة.** قد تُعطى ولا يُستعمل الرابط أبداً: أغلق العميل الهاتف. لذلك لا تكتب «وصلت الصورة» في القاعدة عند الخطوة 3، ولا حين يقول المتصفح «تم». **اسأل المخزن** (`arrived` في القالب).\n\nوللقراءة الفكرة نفسها: المخزن مغلق، ومن يحق له يأخذ رابطاً لخمس دقائق.\n\n**عمر الرابط من عمر المفتاح.** طلبت سبعة أيام ووقّعت بمفتاح مؤقت عمره ساعة، فيموت الرابط بعد ساعة.',
        'Reem sends a photo of three megabytes. The old way: from the phone to your program, and from your program to the store. Your copy is busy with a slow network for forty seconds, you pay for it, and its memory holds the whole photo.\n\nThe new way: **your program hands out a slip, and the photo goes right to the store.**\n\n1. The browser says: “I want to send a JPEG of 2,400,000 bytes”.\n2. Your program checks: is this Reem? Is it an order of hers? Are the kind and the size all right? And then it **chooses the name**.\n3. It signs a slip: this name, this kind, this size, five minutes. It is called a **presigned URL**.\n4. The browser sends the photo to this address. The store checks the signature by itself, and does not ask you.\n\nYou know the signature from week 44. What is new: **it is not your program that checks**. So all that you did not write on the slip is allowed:\n\n```\nanother name:             403 this is not what was signed\na page in place of it:    403 this is not what was signed\na film of 4 GB:           403 this is not what was signed\nthe link, one hour later: 403 too late\n```\n\nWithout the kind on the slip, somebody sends a page of HTML, and people open it from your address. Without the size, somebody sends a film, and you pay for keeping it.\n\n**And the slip is not the photo.** It may be handed out and never used: the customer has put the phone away. So do not write “the photo is here” into the database at step 3, and not when the browser says “done” either. **Ask the store** (`arrived` in the template).\n\nFor reading it is the same idea: the store is closed, and whoever has the right gets a link for five minutes.\n\n**A link lives no longer than its key.** You asked for seven days, and signed with a temporary key that lives for an hour: after an hour the link is dead.'),
      `import hashlib
import hmac
import json

KEY = b"only-the-shop-and-the-store-know-this"
MINUTE, TODAY = 60, 1_798_800_000

def sign(slip):
    return hmac.new(KEY, json.dumps(slip, sort_keys=True).encode(), hashlib.sha256).hexdigest()[:16]

def ask_the_shop(customer, kind, size, now):
    """Our program: a short answer. It decides the name, the kind and the time, and sees no photo."""
    if kind not in ("image/jpeg", "image/png") or not 0 < size <= 5_000_000:
        return None
    slip = {"method": "PUT", "key": f"returns/{customer}/7f3a91.jpg", "type": kind, "size": size, "until": now + 5 * MINUTE}
    return slip, sign(slip)

def the_store(slip, signature, key, kind, body_size, now):
    """Somebody else's server. It knows the key, and asks nobody."""
    if not hmac.compare_digest(sign(slip), signature):
        return "403 the signature does not fit"
    if now > slip["until"]:
        return "403 too late"
    if (key, kind, body_size) != (slip["key"], slip["type"], slip["size"]):
        return "403 this is not what was signed"
    return "200 stored"

slip, signature = ask_the_shop("reem", "image/jpeg", 2_400_000, TODAY)
mine = (slip["key"], "image/jpeg", 2_400_000)
print("the photo of Reem:       ", the_store(slip, signature, *mine, TODAY + 20))
print("another name:            ", the_store(slip, signature, "returns/fahad/1.jpg", *mine[1:], TODAY + 20))
print("a page in place of it:   ", the_store(slip, signature, mine[0], "text/html", 2_400_000, TODAY + 20))
print("a film of 4 GB:          ", the_store(slip, signature, *mine[:2], 4_000_000_000, TODAY + 20))
print("the link, one hour later:", the_store(slip, signature, *mine, TODAY + 3600))
print("with a longer time in it:", the_store(slip | {"until": TODAY + 99_999}, signature, *mine, TODAY + 3600))
print("asked for an .exe:       ", ask_the_shop("reem", "application/x-msdownload", 90_000, TODAY))`,
      B('أعطيت المتصفح مفتاح المخزن نفسه «لأن الرابط معقد». الآن عند كل زائر مفتاح لكل الصور، ولا تستطيع أن تغيّره دون أن تكسر الموقع.', 'You gave the key of the store itself to the browser, “as the link is complicated”. Now each visitor has a key to all photos, and you cannot change it without breaking the site.'), { run: 1 }),
    L(B('الحدث يأتي مرتين، ومقلوباً', 'An event comes twice, and out of order'),
      B('وصلت صورة، فنريد أن نصغّرها. لا نسأل كل دقيقة: **المخزن ينادينا** بحدث: «أُنشئ الملف كذا». وهذا الذي يشغّل الدوال في السحابة كلها.\n\nوالوثائق تقول جملة صغيرة يقفز فوقها الجميع: «مرة واحدة على الأقل، وعادةً خلال ثوانٍ». وترجمتها:\n\n- **قد يأتي الحدث نفسه مرتين.**\n- **قد يأتي القديم بعد الجديد.**\n- **قد يتأخر دقيقة أو أكثر.**\n\nفي المثال رُفعت قائمة الأسعار ثم عُدّلت ثم حُذفت، ووصل التعديل متأخراً، بعد الحذف:\n\n```\nreally there:        [\'gifts.csv\']\nbelieves_everything  [\'gifts.csv\', \'prices.csv\'] and 4 mails\ncareful              [\'gifts.csv\'] and 2 mails\n```\n\nالقارئ الأول يعرض قائمة **محذوفة**، وأرسل البريد مرتين عن ملف واحد.\n\n**ثلاث طرق، من الأسهل:**\n\n1. **اسأل المخزن ماذا يوجد الآن.** الحدث يقول «انظر إلى هذا الملف»، ولا يقول لك ما فيه. من ينظر لا يهمه الترتيب.\n2. **قارن رقم الترتيب** (`sequencer` في S3) لكل ملف، واترك الأقدم والمكرر. هذا ما يفعله `careful`. ويجب أن يعيش `newest` في قاعدة البيانات، لا في الذاكرة (أمس).\n3. **اجعل العمل بلا ضرر مرتين:** صورة صغيرة باسم ثابت تُكتب فوق نفسها. والبريد ليس كذلك، فيحتاج إلى دفتر (غداً).\n\n**والحلقة التي تأكل المال.** الدالة تقرأ من المخزن، وتكتب الصورة الصغيرة **في المخزن نفسه**. الكتابة حدث، فتعمل الدالة، فتكتب. مليون مرة قبل الصباح. اجعل الناتج في مخزن آخر، أو لا تسمع إلا أسماء تبدأ بـ`uploads/`، واكتب في `small/`.',
        'A photo has arrived, and we want to make a small one from it. We do not ask each minute: **the store calls us** with an event: “this file was created”. This is what sets functions going everywhere in the cloud.\n\nIn the documents there is a short sentence that everybody jumps over: “at least once, and typically within seconds”. This means:\n\n- **The same event may come twice.**\n- **An old one may come after a new one.**\n- **It may be a minute late, or more.**\n\nIn the example the list of prices was uploaded, changed and deleted, and the change arrived late, after the deleting:\n\n```\nreally there:        [\'gifts.csv\']\nbelieves_everything  [\'gifts.csv\', \'prices.csv\'] and 4 mails\ncareful              [\'gifts.csv\'] and 2 mails\n```\n\nThe first reader shows a list that was **deleted**, and has sent two mails about a single file.\n\n**Three ways, the easiest one first:**\n\n1. **Ask the store what is there now.** The event says “look at this file”, and not what is in it. Whoever looks does not care about the order.\n2. **Compare the number of the order** (`sequencer` at S3) for each file, and leave out what is older or the same. This is what `careful` does. And `newest` has to live in the database, and not in memory (yesterday).\n3. **Make work that does no harm when it is done twice:** a small photo with a fixed name is written over itself. A mail is not like that, and needs a book (tomorrow).\n\n**And a loop that eats money.** The function reads from the store, and writes the small photo **into the same store**. To write is an event, so the function runs, and writes. A million times before the morning. Put the result into another store, or listen only to names that begin with `uploads/`, and write to `small/`.'),
      `# the list of prices was uploaded, uploaded again, and deleted. This is what reached us
ARRIVED = [
    {"key": "prices.csv", "what": "created", "order": "0055B3"},
    {"key": "prices.csv", "what": "deleted", "order": "0055D9"},
    {"key": "prices.csv", "what": "created", "order": "0055C1"},        # late: it happened before the deleting
    {"key": "gifts.csv", "what": "created", "order": "0055C4"},
    {"key": "gifts.csv", "what": "created", "order": "0055C4"},         # the same one again
]
IN_THE_STORE = {"gifts.csv"}                                            # what is really there now

def believes_everything(events):
    shown, mails = set(), 0
    for event in events:
        if event["what"] == "created":
            shown.add(event["key"])
            mails += 1                                                  # "a new list is there", to everybody
        else:
            shown.discard(event["key"])
    return shown, mails

def careful(events):
    shown, mails, newest = set(), 0, {}
    for event in events:
        key = event["key"]
        if event["order"] <= newest.get(key, ""):                       # old, or seen before
            continue
        newest[key] = event["order"]
        if event["what"] == "created":
            shown.add(key)
            mails += 1
        else:
            shown.discard(key)
    return shown, mails

print("really there:       ", sorted(IN_THE_STORE))
for reader in (believes_everything, careful):
    shown, mails = reader(ARRIVED)
    print(f"{reader.__name__:20}", sorted(shown), f"and {mails} mails")`,
      B('جرّبت عشر مرات، ووصل كل حدث مرة وبالترتيب، فقلت «الوثائق تبالغ». هو يحدث مرة من آلاف، أي كل أسبوع، وفي يوم لا تنظر فيه.', 'You tried it ten times, each event came once and in order, and you said that the documents exaggerate. It happens once in many thousands: that is each week, on a day when you are not looking.'), { run: 1 }),
    L(B('فاتورة ما خرج، وما لم يُحذف', 'The bill for what goes out, and what stays'),
      B('مئتا غيغابايت من الصور تكلف نحو خمسة دولارات في الشهر. لا أحد يقلق من ذلك. ثم تصل فاتورة بـ446.\n\n**المفاجأة الأولى: الخروج.** الدخول مجاني، والحفظ رخيص، و**إخراج الملفات إلى الإنترنت** هو الغالي عند أكثر الشركات: نحو 9 سنتات للغيغابايت بعد أول مئة. صفحة نجحت، فنظر الناس إلى 5,000 غيغابايت:\n\n```\npays for what goes out           4.60     441.00    445.60   5,000 GB were looked at\ngoing out is free                3.70       0.00      3.70   5,000 GB were looked at\n```\n\nالعلاج: صور أصغر (صورة الجوال 3 ميغابايت، والصفحة تحتاج إلى 80 كيلوبايت)، وذاكرة أمام المخزن (CDN)، أو مخزن لا يأخذ ثمن الخروج. والخروج أيضاً هو ثمن الرحيل: من عنده 50 تيرابايت يدفع نحو أربعة آلاف دولار ليخرج بها.\n\n**المفاجأة الثانية: ما حُذف وبقي.** الحفظ بالإصدارات (versioning) إعداد ممتاز: من كتب فوق ملف أو حذفه يستطيع أن يرجع. لكن كل نسخة قديمة تبقى وتُدفع. نسخة احتياطية من 20 غيغابايت كل ليلة تصير بعد سنة **7,220 غيغابايت**. والقائمة تريك ملفاً واحداً!\n\n**لذلك الاثنان معاً دائماً:** الإصدارات، وقاعدة عمر (lifecycle): «ارمِ النسخ القديمة بعد 30 يوماً، وارمِ الرفع غير المكتمل بعد يوم». المخزن ينفذها وحده.\n\n**والمفاجأة الثالثة في الاتجاه الآخر:** طلب عميل حذف صوره. حذفتها، وهي ما زالت في النسخ القديمة شهراً. اكتب هذا في صفحة الخصوصية، أو احذف النسخ كذلك.\n\n**من يحمي النسخة الاحتياطية؟** من عنده مفتاحك يحذف الملفات والإصدارات معاً. لذلك للاحتياط حساب آخر، أو قفل يمنع الحذف مدة محددة (object lock)، حتى عليك.',
        'Two hundred gigabytes of photos cost about five dollars a month. Nobody worries about that. Then a bill of 446 arrives.\n\n**The first surprise: going out.** To bring files in is free, and to keep them is cheap. What costs money at most companies is **letting them out to the internet**: about 9 cents for a gigabyte, after the first hundred. A page was a success, and people looked at 5,000 gigabytes:\n\n```\npays for what goes out           4.60     441.00    445.60   5,000 GB were looked at\ngoing out is free                3.70       0.00      3.70   5,000 GB were looked at\n```\n\nThe cure: smaller photos (a phone makes 3 megabytes, and the page needs 80 kilobytes), a memory in front of the store (a CDN), or a store that takes nothing for going out. This is also the price of moving away: whoever has 50 terabytes pays about four thousand dollars to leave with them.\n\n**The second surprise: what was deleted, and stayed.** To keep versions (versioning) is a very good setting: whoever wrote over a file, or deleted it, can go back. But each old version stays, and is paid for. A backup of 20 gigabytes each night is **7,220 gigabytes** after a year. And the list shows you a single file!\n\n**So always set both together:** versions, and a rule about age (lifecycle): “throw old versions away after 30 days, and uploads that were never finished after one day”. The store does it by itself.\n\n**And the third surprise goes the other way:** a customer asked you to delete some photos. You did, and they are still there for a month among the old versions. Say so on your page about privacy, or delete the versions too.\n\n**Who protects the backup?** Whoever has your key deletes the files and the versions together. So a backup has an account of its own, or a lock that forbids deleting for some time (object lock), even to you.'),
      `# dollars, seen on 1 January 2027. One kind of store takes money for what goes out to the internet, and another kind does not
STORES = {
    "pays for what goes out": {"keep": 0.023, "out": 0.09, "out_free": 100},
    "going out is free": {"keep": 0.0185, "out": 0.0, "out_free": 0},
}

def month(store, kept_gb, out_gb):
    prices = STORES[store]
    return kept_gb * prices["keep"], max(0, out_gb - prices["out_free"]) * prices["out"]

print(f"{'200 GB of photos':28}{'keeping':>9}{'going out':>11}{'together':>10}")
for store in STORES:
    for out in (50, 5_000):
        keep, leave = month(store, 200, out)
        print(f"{store:28}{keep:9.2f}{leave:11.2f}{keep + leave:10.2f}   {out:,} GB were looked at")

def kept(months, new_gb, changed_gb, old_versions_for=None):
    """Old versions stay as well when \`versioning\` is on. After how many months are they thrown away?"""
    old = changed_gb * (months if old_versions_for is None else min(months, old_versions_for))
    return new_gb * months + old

print("\\na backup of 20 GB, written again each night, after a year:")
print(f"   old versions stay for ever:  {20 + kept(12, 0, 600):7,.0f} GB = {(20 + kept(12, 0, 600)) * 0.023:6.2f} dollars a month")
print(f"   thrown away after one month: {20 + kept(12, 0, 600, 1):7,.0f} GB = {(20 + kept(12, 0, 600, 1)) * 0.023:6.2f} dollars a month")`,
      B('شغّلت قاعدة العمر على المخزن كله لتوفّر: «احذف بعد 90 يوماً». وكانت فواتير العملاء فيه، وعليك أن تحفظها سنوات. اكتب القاعدة لبداية اسم واحدة، وجرّبها على مخزن تجربة.', 'You set the rule about age for the whole store, to save money: “delete after 90 days”. The invoices of the customers were in it, and you have to keep those for years. Write the rule for one beginning of a name, and try it with a store for trials.'), { run: 1 }),
    L(B('مغلق، إلا لمن معه رابط', 'Closed, except for a link'),
      B('أكثر ما تسرّب من السحابة لم يسرقه أحد. كان **مخزناً مفتوحاً**، فتحه صاحبه يوماً ليجرّب شيئاً.\n\nعند هدى فواتير أسماؤها `invoices/1008.pdf`. ومن عنده رابط واحد يجرّب 1009:\n\n```\npublic, names with numbers:          40 of 40\npublic, names that nobody guesses:  0 of 40\n... and everybody may ask for a list: 40 of 40\nprivate, and a link for each look:  0 of 40\n```\n\n- **الأسماء الصعبة وحدها لا تكفي.** إذن واحد زائد، «يستطيع الجميع أن يطلب القائمة»، يعيد كل شيء إلى أربعين. والرابط يبقى صالحاً إلى الأبد في بريد قديم وفي سجل.\n- **المغلق مع رابط لكل نظرة** لا يهمه كيف تبدو الأسماء.\n\nومع ذلك استعمل الاثنين: المخزن مغلق، والأسماء صعبة. من يخطئ في إعداد واحد لا يخسر كل شيء.\n\n**أربعة أسئلة لكل مخزن عندك:**\n\n1. هل «منع الوصول العام» مشغّل للحساب كله، لا لهذا المخزن وحده؟ في المخازن الجديدة عند Amazon هو مشغّل من البداية.\n2. من يستطيع أن **يطلب القائمة**؟ برنامج يقرأ ملفاً يعرف اسمه لا يحتاج إليها.\n3. من يستطيع أن **يحذف**؟ البرنامج الذي يرفع الصور لا يحتاج إلى ذلك أبداً.\n4. من أي عنوان تظهر الملفات؟ ضع ما يرفعه الناس على عنوان آخر غير عنوان المتجر، مع `attachment`: فملف ماكر لا يعمل داخل صفحتك.\n\n**وما هو عام حقاً؟** شعار المتجر، وصور المنتجات. ضعها في مخزن **آخر**، اسمه يقول ذلك: `desk-public`. فمن يضع ملفاً فيه يعرف ماذا يفعل.',
        'Most of what has leaked from the cloud was not stolen. It was an **open store**, which its owner had opened one day to try something.\n\nHuda\'s invoices have names such as `invoices/1008.pdf`. Whoever has one link tries 1009:\n\n```\npublic, names with numbers:          40 of 40\npublic, names that nobody guesses:  0 of 40\n... and everybody may ask for a list: 40 of 40\nprivate, and a link for each look:  0 of 40\n```\n\n- **Hard names alone are not enough.** One right too many, “everybody may ask for a list”, and we are back at forty. And such a link is good for ever, in an old mail and in a log.\n- **Closed, with a link for each look,** does not care what the names are like.\n\nStill, use both: the store is closed, and the names are hard. Then a mistake in one setting does not lose everything.\n\n**Four questions for each of your stores:**\n\n1. Is “block public access” on for the whole account, and not only for this store? In new stores at Amazon it is on from the beginning.\n2. Who may **ask for a list**? A program that reads a file whose name it knows does not need it.\n3. Who may **delete**? The program that takes photos never needs to.\n4. From which address do people see the files? Put what people send you at another address than the shop, with `attachment`. So a tricky file does not run inside of your page.\n\n**And what is really public?** The sign of the shop, and the photos of the products. Put them into **another** store with a name that says so: `desk-public`. Whoever puts a file there knows what that means.'),
      `import secrets

FILES = {f"invoices/{number}.pdf": f"invoice of customer {number % 7}" for number in range(1001, 1041)}

def stranger(files, public, may_list, tries=range(1000, 1060)):
    """Somebody has one link, invoices/1008.pdf, and tries the others. How many do they get?"""
    names = list(files) if may_list else [f"invoices/{number}.pdf" for number in tries]
    return sum(public and name in files for name in names)

hard_names = {f"invoices/{secrets.token_urlsafe(16)}.pdf": text for text in FILES.values()}
print("public, names with numbers:         ", stranger(FILES, public=True, may_list=False), "of 40")
print("public, names that nobody guesses: ", stranger(hard_names, public=True, may_list=False), "of 40")
print("... and everybody may ask for a list:", stranger(hard_names, public=True, may_list=True), "of 40")
print("private, and a link for each look: ", stranger(FILES, public=False, may_list=False), "of 40")`,
      B('فتحت المخزن «لعشر دقائق» لتجرّب الصفحة، ثم رنّ الهاتف. هناك برامج تبحث عن المخازن المفتوحة ليلاً ونهاراً، وعشر دقائق تكفيها. جرّب برابط موقّع من البداية.', 'You opened the store “for ten minutes”, to try the page, and then the phone rang. There are programs that look for open stores day and night, and ten minutes are enough for them. Try it with a signed link from the beginning.'), { run: 1 })
  ],
  practice: [
    P('في `c1.py` اكتب أسماء تبدأ بالعميل: `reem/2026-12/0001.pdf`. كم نداءً تحتاج الآن لفواتير ديسمبر كلها؟', 'In `c1.py` write names that begin with the customer: `reem/2026-12/0001.pdf`. How many calls do you need now for all invoices of December?', 'قائمة لكل عميل، أو قراءة كل الأسماء. الاسم يجيب عن سؤال واحد بسرعة، فاختره جيداً.', 'A list for each customer, or reading all names. A name answers one question quickly, so choose it well.'),
    P('في `c2.py` احذف `"size"` من الورقة ومن الفحص. ماذا يرسل شخص ماكر الآن؟', 'In `c2.py` take `"size"` out of the slip and out of the check. What does somebody tricky send now?', 'فيلماً من 4 غيغابايت باسم صورة، بتوقيع صحيح. كل ما لا تكتبه في الورقة مسموح.', 'A film of 4 GB with the name of a photo, and a correct signature. All that you do not write on the slip is allowed.'),
    P('في `c3.py` اخلط `ARRIVED` بـ`random.shuffle` عشرين مرة. هل يتغيّر ما يعرضه `careful`؟', 'In `c3.py` mix `ARRIVED` with `random.shuffle` twenty times. Does what `careful` shows ever change?', 'ما يعرضه لا يتغيّر أبداً. وعدد البريد يتغيّر: من رأى الأحدث أولاً لا يرسل عن القديم.', 'What it shows never changes. The number of mails does: if the newest one comes first, there is no mail about the old one.'),
    P('في `c4.py` ضع أرقام مشروعك: كم غيغابايت تحفظ، وكم يخرج في الشهر؟', 'In `c4.py` put in the numbers of your own project: how many gigabytes do you keep, and how many go out in a month?', 'عدد الزوار في حجم الصفحة يعطيك الخروج. غالباً هو أكبر من الحفظ عشرات المرات.', 'The visitors times the size of a page is what goes out. Mostly that is many times more than what you keep.'),
    P('في القالب `files.py` اكتب دالة `tidy(days)` تعطي أسماء الصور التي رُفعت ولا يوجد لها مرتجع في القاعدة.', 'In the template `files.py` write a function `tidy(days)` that gives the names of photos that were uploaded and that have no return in the database.', 'اكتب القائمة فقط أول أسبوع، ولا تحذف شيئاً. ثم احذف ما عمره أكثر من يوم.', 'For the first week only print the list, and delete nothing. Then delete what is older than a day.'),
    P('اكتب قاعدة العمر لمخزن المتجر بثلاثة أسطر من الكلام، لكل بداية اسم سطر.', 'Write the rules about age for the store of the shop in three sentences, one for each beginning of a name.', 'مثلاً: `uploads/` بعد سبعة أيام، والنسخ القديمة بعد 30، و`invoices/` لا تُحذف وحدها أبداً.', 'For example: `uploads/` after seven days, old versions after 30, and `invoices/` are never deleted by a rule.')
  ],
  drills: [
    D(B('اكتب `folders(keys, begins_with="")`. المخزن يعطي أسماء فقط، وهدى تريد أن ترى مجلدات. أعط `(folders, files)`: «المجلدات» مباشرة بعد البداية، كل واحد مرة وينتهي بـ`/`، ثم الملفات التي لا `/` بعدها. كلاهما مرتب، وبلا البداية.', 'Write `folders(keys, begins_with="")`. The store only gives names, and Huda wants to see folders. Give `(folders, files)`: the “folders” right after the beginning, each one once and ending in `/`, and then the files with no `/` after it. Both in order, and without the beginning.'),
      `def folders(keys, begins_with=""):
    found = [key for key in keys if begins_with in key]
    return [key.split("/")[0] + "/" for key in found], found`,
      { test: `K = ["a.txt", "inv/2026-11/1.pdf", "inv/2026-12/1.pdf", "inv/2026-12/2.pdf", "inv/all.csv", "old/inv/x.pdf"]
assert folders(K) == (["inv/", "old/"], ["a.txt"]), folders(K)
assert folders(K, "inv/") == (["2026-11/", "2026-12/"], ["all.csv"]), folders(K, "inv/")
assert folders(K, "inv/2026-12/") == ([], ["1.pdf", "2.pdf"])
assert folders(K, "inv/2026-1") == (["1/", "2/"], []), "the beginning may end in the middle of a name"
assert folders(K, "nothing/") == ([], []) and folders([]) == ([], [])` },
      [B('‏`startswith`، ثم اقطع البداية: `key[len(begins_with):]`.', '`startswith`, and then cut off the beginning: `key[len(begins_with):]`.'), B('‏`rest.partition("/")` تقول هل بقي `/` بعدها.', '`rest.partition("/")` tells you if there is a `/` left.')],
      `def folders(keys, begins_with=""):
    inside, files = set(), []
    for key in keys:
        if not key.startswith(begins_with):
            continue
        name, slash, _ = key[len(begins_with):].partition("/")
        if slash:
            inside.add(name + "/")
        else:
            files.append(name)
    return sorted(inside), sorted(files)`),
    D(B('اكتب `slip(order, kind, size, mine, name)`. ‏`mine` أرقام طلبات هذا العميل، و`name` نص عشوائي. أعط `{"key": "returns/1042/NAME.jpg", "type": …, "size": …, "seconds": 300}`. ارمِ `PermissionError` إن لم يكن الطلب له، و`ValueError` إن لم يكن النوع `image/jpeg` أو `image/png`، أو لم يكن الحجم من 1 إلى 5,000,000. افحص الصلاحية أولاً.', 'Write `slip(order, kind, size, mine, name)`. `mine` are the numbers of this customer\'s orders, and `name` is a text by chance. Give `{"key": "returns/1042/NAME.jpg", "type": …, "size": …, "seconds": 300}`. Raise `PermissionError` if the order is not theirs, and `ValueError` if the kind is not `image/jpeg` or `image/png`, or the size is not from 1 to 5,000,000. Check the right first.'),
      `def slip(order, kind, size, mine, name):
    ending = kind.split("/")[1]
    return {"key": f"returns/{order}/{name}.{ending}", "type": kind, "size": size, "seconds": 3600}`,
      { test: `assert slip(1042, "image/jpeg", 2_400_000, {1042, 1050}, "x7") == {"key": "returns/1042/x7.jpg", "type": "image/jpeg", "size": 2_400_000, "seconds": 300}
assert slip(1050, "image/png", 1, [1050], "q")["key"] == "returns/1050/q.png"
def no(error, *args):
    try:
        slip(*args)
    except error:
        return True
    return False
assert no(PermissionError, 7, "image/jpeg", 10, {1042}, "x"), "an order of somebody else"
assert no(PermissionError, 7, "text/html", 10, {1042}, "x"), "first the right, and then the rest"
for kind, size in (("text/html", 10), ("image/svg+xml", 10), ("image/jpeg", 0), ("image/jpeg", 5_000_001), ("image/jpeg", -4)):
    assert no(ValueError, 1042, kind, size, {1042}, "x"), (kind, size)
assert not no(ValueError, 1042, "image/png", 5_000_000, {1042}, "x")` },
      [B('قاموس `{"image/jpeg": "jpg", …}` يعطي النهاية، ويقول أيضاً ما المسموح.', 'A dictionary `{"image/jpeg": "jpg", …}` gives the ending, and also says what is allowed.'), B('‏SVG صورة يمكن أن يكون فيها كود، فلا تدخل القائمة.', 'An SVG is a picture that may have code inside, so it is not on the list.')],
      `def slip(order, kind, size, mine, name):
    endings = {"image/jpeg": "jpg", "image/png": "png"}
    if order not in mine:
        raise PermissionError("not your order")
    if kind not in endings or not 1 <= size <= 5_000_000:
        raise ValueError("a JPEG or PNG of at most 5 MB")
    return {"key": f"returns/{order}/{name}.{endings[kind]}", "type": kind, "size": size, "seconds": 300}`),
    D(B('اكتب `what_to_do(events, newest)`. كل حدث `{"key", "what", "order"}`، و`newest` قاموس من الاسم إلى آخر ترتيب رأيناه، فغيّره في مكانه. أعط قائمة من `("make", key)` أو `("remove", key)`، واحدة لكل اسم على الأكثر: بحسب أحدث حدث **جديد** له. الترتيب في الناتج كترتيب أول ظهور للاسم. ونصوص الترتيب قد تختلف في الطول: أكمل الأقصر بأصفار **من اليمين** قبل المقارنة.', 'Write `what_to_do(events, newest)`. Each event is `{"key", "what", "order"}`, and `newest` is a dictionary from a name to the last order that we have seen: change it in place. Give a list of `("make", key)` or `("remove", key)`, at most one for each name: by the newest event that is **new** for it. They come in the order in which the names appeared first. The texts of the order may differ in length: fill the shorter one with zeros **on the right** before you compare.'),
      `def what_to_do(events, newest):
    todo = []
    for event in events:
        todo.append(("make" if event["what"] == "created" else "remove", event["key"]))
        newest[event["key"]] = event["order"]
    return todo`,
      { test: `def e(key, what, order): return {"key": key, "what": what, "order": order}
seen = {}
assert what_to_do([e("p", "created", "0A"), e("g", "created", "0B"), e("p", "deleted", "0D"), e("p", "created", "0C")], seen) == [("remove", "p"), ("make", "g")], seen
assert seen == {"p": "0D", "g": "0B"}, seen
assert what_to_do([e("p", "created", "0C"), e("g", "created", "0B")], seen) == [], "old, and the same again"
assert what_to_do([e("g", "deleted", "0B1")], seen) == [("remove", "g")], "0B1 comes after 0B, that is 0B0"
assert what_to_do([e("g", "created", "0B10")], seen) == [], "0B10 and 0B1 are the same moment"
assert what_to_do([], seen) == []` },
      [B('دالة صغيرة `later(a, b)`: ‏`size = max(len(a), len(b))`، ثم `a.ljust(size, "0") > b.ljust(size, "0")`.', 'A small function `later(a, b)`: `size = max(len(a), len(b))`, and then `a.ljust(size, "0") > b.ljust(size, "0")`.'), B('اجمع في قاموس من الاسم إلى العمل. مفتاح موجود يحفظ مكانه حين تكتب فوقه.', 'Collect in a dictionary from the name to the work. A key that is there keeps its place when you write over it.')],
      `def what_to_do(events, newest):
    def later(a, b):
        size = max(len(a), len(b))
        return a.ljust(size, "0") > b.ljust(size, "0")
    todo = {}
    for event in events:
        key, order = event["key"], event["order"]
        if key in newest and not later(order, newest[key]):
            continue
        newest[key] = order
        todo[key] = "make" if event["what"] == "created" else "remove"
    return [(what, key) for key, what in todo.items()]`),
    D(B('اكتب `bill(kept_gb, looks, mb_each, keep=0.023, out=0.09, free=100)`. ‏`looks` عدد مرات النظر إلى صورة، وكل واحدة `mb_each` ميغابايت، والغيغابايت هنا 1000. أعط `(kept, going_out)` بالدولار مقرّبين إلى منزلتين.', 'Write `bill(kept_gb, looks, mb_each, keep=0.023, out=0.09, free=100)`. `looks` is how often somebody looks at a photo, each of `mb_each` megabytes, with 1000 of them in a gigabyte here. Give `(kept, going_out)` in dollars, rounded to two places.'),
      `def bill(kept_gb, looks, mb_each, keep=0.023, out=0.09, free=100):
    return round(kept_gb * keep, 2), round(looks * mb_each * out, 2)`,
      { test: `assert bill(200, 1_700_000, 3) == (4.6, 450.0), bill(200, 1_700_000, 3)
assert bill(200, 1_700_000, 0.08) == (4.6, 3.24), "small photos"
assert bill(200, 10_000, 3) == (4.6, 0.0), "less than what is free"
assert bill(200, 1_700_000, 3, keep=0.0185, out=0) == (3.7, 0.0)
assert bill(0, 0, 3) == (0.0, 0.0)` },
      [B('من ميغابايت إلى غيغابايت: اقسم على 1000.', 'From megabytes to gigabytes: divide by 1000.'), B('‏`max(0, gb - free)` قبل الضرب في السعر.', '`max(0, gb - free)` before you multiply by the price.')],
      `def bill(kept_gb, looks, mb_each, keep=0.023, out=0.09, free=100):
    gb = looks * mb_each / 1000
    return round(kept_gb * keep, 2), round(max(0, gb - free) * out, 2)`),
    D(B('اكتب `too_open(stores)`. كل مخزن `{"name", "public", "list", "delete", "versions"}`: ‏`public` صواب أو خطأ، و`list` و`delete` قوائم من يستطيع ذلك، و`"*"` تعني الجميع. أعط قائمة من `(name, problem)` بالترتيب: `"public"` إن كان عاماً واسمه لا ينتهي بـ`-public`، و`"everybody may list"`، و`"everybody may delete"`، و`"no versions"` إن كان `versions` خطأ والمخزن ليس عاماً.', 'Write `too_open(stores)`. Each store is `{"name", "public", "list", "delete", "versions"}`: `public` is true or false, `list` and `delete` say who may do that, and `"*"` means everybody. Give a list of `(name, problem)`, in this order: `"public"` if it is public and its name does not end in `-public`, `"everybody may list"`, `"everybody may delete"`, and `"no versions"` if `versions` is false and the store is not public.'),
      `def too_open(stores):
    return [(store["name"], "public") for store in stores if store["public"]]`,
      { test: `def s(name, public=False, list=(), delete=(), versions=True):
    return {"name": name, "public": public, "list": list, "delete": delete, "versions": versions}
assert too_open([s("desk-photos"), s("desk-public", True, versions=False)]) == []
assert too_open([s("desk-backup", True, ["*"], ["app", "*"], False)]) == [("desk-backup", "public"), ("desk-backup", "everybody may list"), ("desk-backup", "everybody may delete")]
assert too_open([s("desk-public", True, ["*"])]) == [("desk-public", "everybody may list")]
assert too_open([s("a", versions=False), s("b", list=["app"])]) == [("a", "no versions")]
assert too_open([s("public-desk", True)]) == [("public-desk", "public")]` },
      [B('حلقة واحدة على المخازن، وأربعة شروط داخلها بالترتيب.', 'One loop over the stores, with four conditions inside, in this order.'), B('الاسم الذي يقول الحقيقة: `endswith("-public")`.', 'A name that tells the truth: `endswith("-public")`.')],
      `def too_open(stores):
    found = []
    for store in stores:
        problems = [
            ("public", store["public"] and not store["name"].endswith("-public")),
            ("everybody may list", "*" in store["list"]),
            ("everybody may delete", "*" in store["delete"]),
            ("no versions", not store["versions"] and not store["public"]),
        ]
        found += [(store["name"], text) for text, wrong in problems if wrong]
    return found`)
  ],
  code: [
    C(B('`files.py`: ورقة للرفع، وسؤال المخزن، ورابط للنظر (`uv add boto3`)', '`files.py`: a slip for an upload, asking the store, and a link to look (`uv add boto3`)'), `"""files.py: photos go from the phone of a customer right to the store, and back, without passing through your program.

Before: uv add boto3.  Settings from outside: BUCKET, and FILES_URL for a store that is not Amazon (R2, your computer).
The keys of the account come from outside as well (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY), or from the role of the program.
"""
import os
import secrets

import boto3
from botocore.config import Config
from botocore.exceptions import ClientError

BUCKET = os.environ["BUCKET"]
KINDS = {"image/jpeg": "jpg", "image/png": "png"}
LARGEST, MINUTES = 5_000_000, 5
s3 = boto3.client("s3", endpoint_url=os.environ.get("FILES_URL"), region_name=os.environ.get("FILES_REGION", "auto"),
                  config=Config(signature_version="s3v4", connect_timeout=3, read_timeout=10, retries={"max_attempts": 3}))


def ask_to_upload(order, kind, size):
    """A slip for one photo: this name, this kind, this size, five minutes. The browser sends it with PUT, and with these headers."""
    if kind not in KINDS or not isinstance(size, int) or not 0 < size <= LARGEST:
        raise ValueError("a JPEG or PNG of at most 5 MB")
    key = f"returns/{int(order)}/{secrets.token_urlsafe(12)}.{KINDS[kind]}"            # the name is ours
    url = s3.generate_presigned_url("put_object", ExpiresIn=MINUTES * 60,
                                    Params={"Bucket": BUCKET, "Key": key, "ContentType": kind, "ContentLength": size})
    return {"key": key, "url": url, "headers": {"Content-Type": kind}}


def arrived(key):
    """Ask the store, and not the browser. Gives the size, or None if nothing is there."""
    try:
        head = s3.head_object(Bucket=BUCKET, Key=key)
    except ClientError as error:
        if error.response["Error"]["Code"] in ("404", "NoSuchKey"):
            return None
        raise
    return head["ContentLength"] if head["ContentLength"] <= LARGEST and head["ContentType"] in KINDS else None


def link_to_look(key, minutes=MINUTES):
    """For somebody who may see it: ask your own rules first. The link works for whoever has it."""
    return s3.generate_presigned_url("get_object", ExpiresIn=minutes * 60,
                                     Params={"Bucket": BUCKET, "Key": key, "ResponseContentDisposition": "attachment"})`, { show: 1 })
  ],
  words: [
    W('object storage', 'مخزن ملفات في السحابة: اسم وملف، بلا مجلدات', 'a store for files in the cloud: a name and a file, without folders', 'Photos of the returns are kept in object storage.'),
    W('bucket', 'مخزن واحد له اسم ومنطقة وقواعد', 'one such store, with a name, a region and rules', 'The bucket for backups is in another account.'),
    W('presigned URL', 'رابط موقّع يسمح بعمل واحد لمدة قصيرة', 'a signed link that allows one thing for a short time', 'The browser sends the photo to a presigned URL.'),
    W('egress', 'ما يخرج من السحابة إلى الإنترنت، وله ثمن غالباً', 'what goes out from the cloud to the internet, mostly for money', 'Egress was 441 of the 446 dollars.'),
    W('lifecycle rule', 'قاعدة تحذف الملفات أو تنقلها بحسب عمرها', 'a rule that deletes or moves files by their age', 'A lifecycle rule throws old versions away after a month.'),
    W('versioning', 'حفظ النسخ القديمة من الملف حين يتغيّر أو يُحذف', 'keeping the old versions of a file when it is changed or deleted', 'Versioning saved us when Sami deleted the list.')
  ],
  read: [
    R('Cloudflare R2: presigned URLs', 'https://developers.cloudflare.com/r2/api/s3/presigned-urls/', 'صفحة قصيرة بأمثلة Python. ابحث عن الجملة عن `Content-Type`.', 'A short page with examples in Python. Look for the sentence about `Content-Type`.'),
    R('Amazon S3 event notifications', 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html', 'ابحث عن جملة «at least once»، وعن التحذير من الحلقة.', 'Look for the sentence with “at least once”, and for the warning about the loop.')
  ],
  challenge: B('أضف الصور إلى مشروعك بالطريق الجديد، على حاسوبك وبلا حساب: `uv add --dev "moto[server,s3]"` يعطيك مخزناً يشبه S3 (‏`moto_server -p 5055`، و`FILES_URL=http://127.0.0.1:5055`). اكتب المسار الذي يعطي الورقة، وصفحة صغيرة ترسل الصورة بـ`fetch`، والمسار الذي يسأل المخزن ثم يكتب في القاعدة. ثم جرّب خمسة أشياء سيئة واكتب من رفض كل واحد: برنامجك، أم المخزن، أم لا أحد. وتذكّر أن هذا البديل **لا يفحص التوقيع**، فاكتب ما لم تستطع تجربته.',
        'Add photos to your project in the new way, on your computer and without an account: `uv add --dev "moto[server,s3]"` gives you a store that is like S3 (`moto_server -p 5055`, and `FILES_URL=http://127.0.0.1:5055`). Write the route that hands out the slip, a small page that sends the photo with `fetch`, and the route that asks the store and then writes into the database. Then try five bad things, and write down who refused each: your program, the store, or nobody. And keep in mind that this stand-in **does not check signatures**, so write down what you could not try.'),
  quiz: [
    Q(B('تريد تغيير اسم «مجلد» فيه عشرة آلاف ملف في المخزن. ماذا يحدث فعلاً؟', 'You want to rename a “folder” with ten thousand files in the store. What really happens?'), [
      B('يُنسخ كل ملف ثم يُحذف القديم', 'each file is copied, and the old one deleted'),
      B('يتغيّر سطر واحد في فهرس المخزن', 'one line in the index of the store changes'),
      B('يُقفل المخزن حتى ينتهي التغيير', 'the store is locked until it is done'),
      B('لا شيء، فالأسماء لا تتغيّر أبداً', 'nothing, as names never change')
    ], B('لا يوجد مجلد، بل عشرة آلاف اسم تبدأ بالحروف نفسها. فاختر الأسماء قبل الملف الأول.', 'There is no folder, only ten thousand names that begin with the same letters. So choose the names before the first file.')),
    T(B('كم ملفاً في القائمة؟ اكتب ما يطبعه الكود.\n\n```python\nkeys = ["inv/12/1.pdf", "inv/12/2.pdf", "inv/11/1.pdf", "old/inv/12/1.pdf"]\nprint(sum(key.startswith("inv/12/") for key in keys))\n```', 'How many files are on the list? Write what the code prints.\n\n```python\nkeys = ["inv/12/1.pdf", "inv/12/2.pdf", "inv/11/1.pdf", "old/inv/12/1.pdf"]\nprint(sum(key.startswith("inv/12/") for key in keys))\n```'), ['2'], B('البداية تُقارن من أول حرف. والملف في `old/` يحتوي على النص نفسه، لكنه لا يبدأ به.', 'The beginning is compared from the first letter. The file in `old/` has the same text in it, but does not begin with it.'), {}, `keys = ["inv/12/1.pdf", "inv/12/2.pdf", "inv/11/1.pdf", "old/inv/12/1.pdf"]
print(sum(key.startswith("inv/12/") for key in keys))`),
    Q(B('ورقة الرفع فيها الاسم والوقت فقط. ماذا يستطيع شخص ماكر؟', 'The slip for an upload only has a name and a time. What can somebody tricky do?'), [
      B('يرسل صفحة HTML باسم الصورة', 'send a page of HTML under the name of the photo'),
      B('يكتب فوق صور العملاء الآخرين', 'write over the photos of other customers'),
      B('يقرأ كل ما في المخزن', 'read all that is in the store'),
      B('يستعملها بعد سنة كاملة', 'use it a whole year later')
    ], B('الاسم والوقت محميان بالتوقيع. والنوع والحجم لم يُكتبا، فكل نوع وكل حجم مقبول.', 'The signature protects the name and the time. The kind and the size are not on it, so any kind and any size will do.')),
    Q(B('قال المتصفح «تم الرفع». متى تكتب في القاعدة أن الصورة موجودة؟', 'The browser says “upload done”. When do you write into the database that the photo is there?'), [
      B('بعد أن أسأل المخزن عنها', 'once I have asked the store for it'),
      B('فوراً، لأن المتصفح يعرف', 'at once, as the browser knows it'),
      B('حين أعطي الرابط الموقّع', 'when I hand out the signed link'),
      B('بعد دقيقة من الانتظار', 'after I have waited for a minute')
    ], B('المتصفح عند شخص لا تعرفه، وقد يقول أي شيء. والمخزن يعرف الحجم والنوع الحقيقيين.', 'The browser is in the hands of somebody you do not know, and can say anything. The store knows the true size and kind.')),
    T(B('وصل حدث متأخر. اكتب ما يطبعه الكود.\n\n```python\nnewest = "0055D9"            # the deleting\nlate = "0055C1"              # a change that arrives after it\nprint("use it" if late > newest else "leave it")\n```', 'An event arrives late. Write what the code prints.\n\n```python\nnewest = "0055D9"            # the deleting\nlate = "0055C1"              # a change that arrives after it\nprint("use it" if late > newest else "leave it")\n```'), ['leave it'], B('الحذف أحدث منه. من يتبع ترتيب الوصول يعرض ملفاً غير موجود.', 'The deleting is newer. If you follow the order of arrival, you show a file that is not there.'), { sp: 0 }, `newest = "0055D9"            # the deleting
late = "0055C1"              # a change that arrives after it
print("use it" if late > newest else "leave it")`),
    Q(B('دالة تصغّر كل صورة تصل إلى المخزن، وتحفظ الصغيرة بجانبها. في الصباح كانت هناك مليون دالة. لماذا؟', 'A function makes each photo in the store smaller, and keeps the small one next to it. In the morning it had run a million times. Why?'), [
      B('الصورة الصغيرة حدث جديد', 'the small photo is a new event'),
      B('أرسل العملاء صوراً كثيرة في الليل', 'customers sent many photos at night'),
      B('أعاد المخزن كل حدث مرتين', 'the store sent each event twice'),
      B('الصور كبيرة على ذاكرة الدالة', 'the photos are too large for its memory')
    ], B('الكتابة في المكان الذي تسمع منه حلقة بلا نهاية. اسمع من `uploads/` واكتب في `small/`.', 'To write where you listen is a loop without an end. Listen to `uploads/`, and write to `small/`.')),
    T(B('كم يشغل شهر من النسخ الاحتياطية؟ اكتب ما يطبعه الكود.\n\n```python\ndays, gb = 30, 20            # a backup each night, and versioning is on\nprint(days * gb, "GB")\n```', 'How much room does a month of backups take? Write what the code prints.\n\n```python\ndays, gb = 30, 20            # a backup each night, and versioning is on\nprint(days * gb, "GB")\n```'), ['600 GB', '600GB'], B('والقائمة تعرض ملفاً واحداً من 20. قاعدة العمر هي التي ترمي القديم.', 'And the list shows a single file of 20. It is the rule about age that throws the old ones away.'), { sp: 0 }, `days, gb = 30, 20            # a backup each night, and versioning is on
print(days * gb, "GB")`),
    Q(B('أسماء الملفات طويلة وعشوائية، والمخزن عام. ما الذي يجعلها كلها مكشوفة فجأة؟', 'The names of the files are long and random, and the store is public. What suddenly gives all of them away?'), [
      B('السماح للجميع بطلب القائمة', 'the right of everybody to ask for a list'),
      B('رفع صورة أكبر من المعتاد', 'the upload of a photo that is larger than usual'),
      B('تغيير منطقة المخزن', 'another region for the store'),
      B('حذف ملف قديم', 'the deleting of an old file')
    ], B('الاسم الصعب سر، والقائمة تقرأ كل الأسرار. أغلق المخزن، فلا تعتمد على الأسماء.', 'A hard name is a secret, and a list reads out all secrets. Close the store, and you do not depend on names.')),
    O(B('رتّب رفع صورة بالطريق الجديد:', 'Put in order how a photo is uploaded in the new way.'), [
      B('يسأل المتصفح برنامجك عن إذن', 'the browser asks your program for leave'),
      B('تفحص العميل والنوع والحجم وتختار الاسم', 'you check the customer, kind and size, and choose the name'),
      B('تعطيه رابطاً موقّعاً لخمس دقائق', 'you hand out a signed link for five minutes'),
      B('يرسل الصورة إلى المخزن', 'it sends the photo to the store'),
      B('تسأل المخزن وتكتب في القاعدة', 'you ask the store, and write into the database')
    ], B('برنامجك في البداية وفي النهاية، والملف لا يمر عليه أبداً.', 'Your program is there at the beginning and at the end, and the file never passes through it.'))
  ]
};
