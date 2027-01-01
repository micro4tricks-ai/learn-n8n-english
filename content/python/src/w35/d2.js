// Python week 35, day 2 — who are you, and what may you do: slow hashes for passwords, a short pass that anybody can read, a long one that works once, what is not yours is not there, and a cookie in the browser.
// Checked 2027-01-01 with Python 3.14.10, argon2-cffi 25.1.0 (defaults: 64 MiB, 3 passes, 4 lanes), PyJWT 2.15.1 and FastAPI 0.165.0 and 0.170.9. Length of passwords: NIST SP 800-63B-4 asks for 15 characters if the password is the only factor, and forbids rules about kinds of characters. In the page argon2 runs and PyJWT is not there, so the pass is made by hand in the example.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من أنت، وماذا يحق لك؟', 'Who are you, and what may you do?'),
  goal: B('تحفظ كلمة السر بحيث لا ينفع من يسرقها، وتعطي تصريحاً قصيراً وآخر طويلاً يُستعمل مرة، وتكشف السرقة حين يعود المستعمل، وتجعل طرد غيرك كأنه غير موجود.',
    'You keep a password in a way that is of no use to whoever steals it, give a short pass and a long one that works once, notice a theft when a used one comes back, and make the parcel of somebody else look as if it did not exist.'),
  learn: [
    L(B('كلمة السر لا تُحفظ', 'A password is never kept'),
      B('لا تحفظ كلمة السر نصاً، ولا مشفّرة. احفظ **بصمة بطيئة** لها (password hashing):\n\n- ما يُشفّر يُفك. ومن سرق القاعدة قد يسرق المفتاح معها.\n- أما البصمة فلا تعود إلى أصلها. من يسرقها ليس أمامه إلا التخمين: يجرّب كلمة، ويحسب بصمتها، ويقارن.\n\nإذن السؤال المهم: **كم تخميناً في الثانية؟** في المثال `sha256` تحسب مئات الآلاف على نواة واحدة، وبطاقة رسوم تحسب المليارات. السرعة التي تحبها في الملفات عيب هنا. و**argon2** بطيئة عن قصد، وتطلب 64 ميغابايت من الذاكرة كل مرة، فلا تنفع معها آلاف الأنوية الصغيرة.\n\nو**الملح** (salt) قيمة عشوائية لكل كلمة، مكتوبة داخل النص الناتج. بدونه تعطي الكلمة نفسها البصمة نفسها، فيُحسب القاموس مرة واحدة ويفتح كل الحسابات. المكتبة تضعه وحدها.\n\nوثلاثة أشياء يفعلها `auth.py`:\n\n- **يعيد الحساب عند الدخول** إن صارت المكتبة تطلب جهداً أكبر (`check_needs_rehash`). هذه هي اللحظة الوحيدة التي تكون فيها الكلمة عندك.\n- **يتعب للبريد الغريب أيضاً.** لو أجاب فوراً عن بريد غير موجود، وبعد عُشر ثانية عن بريد موجود، لقال الزمن ما أخفاه النص.\n- **جواب واحد للخطأين:** «البريد أو كلمة السر غير صحيحة».\n\nوما الكلمة الجيدة؟ الطول. معيار NIST يطلب 15 حرفاً إن كانت وحدها، ويمنع قواعد مثل «رمز ورقم وحرف كبير».',
        'Do not keep a password as text, and do not keep it encrypted. Keep a **slow fingerprint** of it (password hashing):\n\n- What was encrypted can be decrypted. Whoever steals the database may steal the key with it.\n- A hash does not lead back. Whoever steals it can only guess: try a word, take its hash, and compare.\n\nSo the question that matters: **how many guesses in a second?** In the example, `sha256` does hundreds of thousands on one core, and a graphics card does billions. The speed that you like for files is a fault here. **argon2** is slow on purpose, and needs 64 megabytes of memory each time, so thousands of small cores are no help.\n\nA **salt** is a random value for each password, and it is written inside the resulting text. Without it the same password gives the same hash, so a dictionary is worked out once and opens every account. The library adds it by itself.\n\nThree things that `auth.py` does:\n\n- **It hashes again at a sign-in** if the library asks for more work by now (`check_needs_rehash`). That is the only moment in which you have the password.\n- **It works just as hard for a strange email.** If it answered at once for an email that is not ours, and after a tenth of a second for one that is, the time would say what the text hides.\n- **One answer for both mistakes:** “The email or the password is not right.”\n\nAnd what is a good password? A long one. NIST asks for 15 characters if it stands alone, and forbids rules such as “a sign, a digit and a capital letter”.'),
      `import hashlib
import time
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

def a_second_of(work):
    count, end = 0, time.perf_counter() + 0.4
    while time.perf_counter() < end:
        work()
        count += 1
    return round(count / 0.4)

hasher = PasswordHasher()                             # slow on purpose, and it needs 64 MB each time
fast = a_second_of(lambda: hashlib.sha256(b"Riyadh2027").hexdigest())
slow = a_second_of(lambda: hasher.hash("Riyadh2027"))
print(f"guesses in one second on one core:  sha256 {fast:,}   argon2 {slow:,}")

one, two = hasher.hash("Riyadh2027"), hasher.hash("Riyadh2027")
print(one[:60], "…")
print("the same password, the same text in the table:", one == two)

for password in ("Riyadh2027", "riyadh2027"):
    try:
        hasher.verify(one, password)
        print(password, "is right")
    except VerifyMismatchError:
        print(password, "is not")`,
      B('سُرقت قاعدة متجر فيها 20,000 حساب، وبصماتها `md5` بلا ملح. في ليلة واحدة عُرف أكثرها. والضرر لم يقع في المتجر: كان أصحابها يستعملون الكلمة نفسها لبريدهم.', 'The database of a shop with 20,000 accounts was stolen. Its hashes were `md5` without a salt, and most of them were known after one night. The harm was not done in the shop: people were using the same password for their mail.'), { run: 1 }),
    L(B('تصريح قصير يقرؤه الجميع', 'A short pass that anybody can read'),
      B('بعد الدخول لا نطلب كلمة السر مع كل طلب. نعطي **تصريحاً موقّعاً**، ونفحصه بلا سؤال القاعدة. أشهر أشكاله **JWT**، وهو ثلاث قطع تفصل بينها نقطة:\n\n1. رأس: كيف وُقّع.\n2. **ادعاءات** (claims): من أنت (`sub`)، ودورك، ومتى ينتهي (`exp`).\n3. توقيع: HMAC للقطعتين بسرّ الخادم.\n\nصنعناه في المثال باليد لترى شيئين:\n\n- **ليس سراً.** القطعة الوسطى base64، يقرؤها أي أحد. فلا رقم هوية فيها، ولا راتب.\n- **ولا يمكن تغييره.** جعلنا الدور `desk` فلم يعد التوقيع يطابق.\n\nوفي العمل استعمل مكتبة: `auth.py` يستعمل **PyJWT**. وسطر `jwt.decode` فيه يغلق ثلاثة أبواب مشهورة:\n\n- `algorithms=["HS256"]`: نحن نختار طريقة الفحص، لا التصريح. هناك من يكتب في الرأس `"alg": "none"`.\n- `options={"require": ["exp", …]}`: لا تصريح بلا نهاية.\n- `issuer=…`: لا نقبل تصريحاً صنعه برنامج آخر بالسر نفسه.\n\n**والثمن: لا تستطيع سحبه.** من أُوقف حسابه يبقى تصريحه صالحاً حتى `exp`. لذلك عمره 15 دقيقة، لا أسبوع. وتغيير السر يُخرج الجميع دفعة واحدة: هذا مكبح الطوارئ.',
        'After the sign-in we do not ask for the password with each request. We give a **signed pass**, and check it without asking the database. Its best known form is the **JWT**, three parts with a dot between them:\n\n1. A head: how it was signed.\n2. The **claims**: who you are (`sub`), your role, and when it ends (`exp`).\n3. A signature: an HMAC of the two parts with the secret of the server.\n\nIn the example we made one by hand, so that you see two things:\n\n- **It is no secret.** The middle part is base64, and anybody can read it. So there is no ID number in it, and no salary.\n- **And it cannot be changed.** We made the role `desk`, and the signature did not fit any more.\n\nAt work, use a library: `auth.py` uses **PyJWT**. Its line with `jwt.decode` closes three well-known doors:\n\n- `algorithms=["HS256"]`: we choose how it is checked, and not the pass. There are people who write `"alg": "none"` into the head.\n- `options={"require": ["exp", …]}`: no pass without an end.\n- `issuer=…`: we do not take a pass that another program made with the same secret.\n\n**The price: you cannot take it back.** If an account is stopped, its pass is good until `exp`. That is why it lasts 15 minutes, and not a week. A new secret throws everybody out at once: that is the emergency brake.'),
      `import hashlib, hmac, json, time
from base64 import urlsafe_b64decode, urlsafe_b64encode

SECRET = b"a-long-secret-that-only-the-server-has"

def pack(data):
    return urlsafe_b64encode(data).decode().rstrip("=")

def unpack(text):
    return urlsafe_b64decode(text + "=" * (-len(text) % 4))

def sign(text):
    return pack(hmac.new(SECRET, text.encode(), hashlib.sha256).digest())

def make(claims):
    text = pack(json.dumps({"alg": "HS256", "typ": "JWT"}).encode()) + "." + pack(json.dumps(claims).encode())
    return f"{text}.{sign(text)}"

def read(token, now):
    head, body, signature = token.split(".")
    if not hmac.compare_digest(signature, sign(f"{head}.{body}")):      # we never ask the note how to check it
        return "refused: somebody has changed it"
    claims = json.loads(unpack(body))
    return claims if claims["exp"] > now else "refused: it has run out"

now = int(time.time())
token = make({"sub": "17", "role": "shop", "shop": "amal", "exp": now + 900})
print(token[:70], "…")
print("anybody can read it:", unpack(token.split(".")[1]).decode())
print("now:        ", read(token, now))
print("in an hour: ", read(token, now + 3600))

head, body, signature = token.split(".")
body = pack(unpack(body).replace(b'"shop", "shop"', b'"desk", "shop"'))
print("role = desk:", read(f"{head}.{body}.{signature}", now))`,
      B('وضع المبرمج رقم الهوية الوطنية في التصريح «لأنه موقّع». كان التصريح في رابط كل صورة، فوصل إلى سجل كل خادم في الطريق. التوقيع يمنع التغيير، ولا يخفي شيئاً.', 'A programmer put the national ID number into the pass, “as it is signed”. The pass was in the link of each picture, so it got into the log of every server on the way. A signature stops changes, and hides nothing.'), { run: 1 }),
    L(B('تصريح طويل يُستعمل مرة واحدة', 'A long pass that works once'),
      B('هل يكتب المستخدم كلمة سره كل ربع ساعة؟ لا. نعطيه مع القصير **تصريح تجديد** (refresh token): قيمة عشوائية تعيش 30 يوماً، ولا تفتح إلا باباً واحداً، `/renew`. يعطيها، فيأخذ تصريحاً قصيراً جديداً **وتصريح تجديد جديداً**، ويموت القديم.\n\n- القصير: يُفحص بالتوقيع بلا قاعدة، ويُرسل مع كل طلب، ولا يُسحب.\n- الطويل: صف في جدول، ويُرسل كل ربع ساعة إلى مسار واحد، ويُسحب في لحظة.\n\n**ولماذا مرة واحدة؟** انظر إلى القسم الثاني من المثال. سُرقت نسخة، وسبق السارق إلى التجديد. ثم جاءت أمل بالتصريح نفسه، **فرآه الخادم مرتين**: إذن يحمله اثنان. لا نعرف أيهما السارق، فنلغي العائلة كلها، ويدخل صاحب الحساب بكلمة سره. وحاسوب أمل عائلة أخرى، فلم يتأثر.\n\nونحفظ **بصمته** لا نصه، و`sha256` تكفي هنا: لا أحد يخمّن 32 بايت عشوائية، فلا حاجة إلى البطء.\n\nوانتبه في الواجهة: طلبان معاً بتصريح التجديد نفسه يبدوان كالسرقة تماماً. فليكن للتجديد مكان واحد في الكود، وينتظره الباقون.',
        'Does somebody have to type a password each quarter of an hour? No. With the short pass we give a **refresh token**: a random value that lives for 30 days and opens a single door, `/renew`. You hand it in, and get a new short pass **and a new refresh token**, and the old one is dead.\n\n- The short one: checked by its signature without the database, sent with each request, and it cannot be taken back.\n- The long one: a row in a table, sent to one route each quarter of an hour, and taken back in a moment.\n\n**Why only once?** Look at the second half of the example. A copy was stolen, and the thief was the first to renew. Then Amal came with the same token, **so the server saw it twice**: two people have it. We cannot know which of them is the thief, so we end the whole family, and the owner signs in with the password. The laptop of Amal is another family, and nothing happened to it.\n\nWe keep the **hash** of it and not the text, and `sha256` is good enough here: nobody guesses 32 random bytes, so it need not be slow.\n\nBe careful in the front end: two requests at once with the same refresh token look just like a theft. So let there be one place in the code that renews, and let the others wait for it.'),
      `import secrets
from hashlib import sha256

passes = {}                                           # hash: [family, used?]. In auth.py this is a table

def give(family):
    token = secrets.token_urlsafe(32)
    passes[sha256(token.encode()).hexdigest()] = [family, False]
    return token

def renew(who, token):
    row = passes.get(sha256(token.encode()).hexdigest())
    if row is None:
        print(f"  {who}: sign in again")
        return None
    family, used = row
    if used:                                          # two people have this pass. We cannot know which of them is the thief
        for key in [key for key, (other, _) in passes.items() if other == family]:
            del passes[key]
        print(f"  {who}: this pass was used before. All passes of {family} are gone")
        return None
    row[1] = True
    print(f"  {who}: a new pass")
    return give(family)

print("an ordinary week")
token = give("the phone of Amal")
for day in range(3):
    token = renew(f"Amal, day {day + 1}", token)

print("a copy of the pass is stolen")
laptop = give("the laptop of Amal")
stolen = token
theirs = renew("the thief", stolen)
renew("Amal", token)
renew("the thief", theirs)
renew("Amal on the laptop", laptop)`,
      B('تطبيق هاتف بتصريح واحد عمره سنة، لا صف له في أي جدول. ضاع هاتف، وطلب صاحبه إيقافه. كان الجواب الصادق: «نستطيع تغيير سر الخادم، فيخرج معك 40,000 زبون».', 'A phone app had one pass that lasted a year, and no row in any table. A phone was lost, and its owner asked us to stop it. The honest answer was: “we can change the secret of the server, and then 40,000 customers are signed out with you”.'), { run: 1 }),
    L(B('ليس لك، إذن ليس هنا', 'Not yours, so it is not here'),
      B('هذان سؤالان مختلفان:\n\n- **من أنت؟** يجيب التصريح. والخطأ `401`.\n- **وهل هذا الطرد لك؟** لا يجيب التصريح. يجيب صف الطرد.\n\nونسيان الثاني هو البند الأول في قائمة OWASP لأخطار واجهات API. اسم الفحص **object-level authorization**. في المثال يعرف المسار القديم أن المنادي بدر، ثم يعطيه عنوان زبون أمل: يكفي أن يغيّر الرقم في الرابط.\n\n**كيف لا تنساه؟** لا تعتمد على ذاكرة من يكتب المسار. اجعل البحث نفسه يسأل: `find(db, who, number)` فيها `WHERE id = ? AND shop = ?`. ولا توجد في `desk.py` دالة تأتي بطرد بلا `who`، فمن يكتب مساراً جديداً لا يجد طريقاً غيرها.\n\n**ولماذا `404` لا `403`؟** لأن `403` تقول: «موجود، وليس لك»، فيعدّ المنافس طرودك. ومكان `403` حين يكون الباب معروفاً والدور لا يسمح: متجر يحاول أن يرسل سيارة.\n\n**وانتبه إلى الفراغ.** في مكتبنا من لا متجر له يرى الكل، لأنه من المكتب. فماذا لو أُضيف عامل متجر ونُسي متجره؟ يرى كل شيء. لذلك في جدول `person` قيد `CHECK` يرفض ذلك الصف. اجعل النسيان يغلق الباب، لا يفتحه.\n\nوالأرقام العشوائية بدل 1 و2 و3 تصعّب التخمين، ولا تغني عن السؤال: الروابط تُنسخ وتُرسل.',
        'These are two different questions:\n\n- **Who are you?** The pass answers it. The error is a `401`.\n- **And is this parcel yours?** The pass does not answer that. The row of the parcel does.\n\nTo forget the second one is the first item on the OWASP list of dangers for APIs. The check is called **object-level authorization**. In the example, the old route knows that Badr is calling, and then hands over the address of a customer of Amal: it is enough to change the number in the link.\n\n**How do you not forget it?** Do not count on the memory of whoever writes the route. Let the search itself ask: `find(db, who, number)` has a `WHERE id = ? AND shop = ?`. In `desk.py` there is no function that fetches a parcel without a `who`, so whoever writes a new route finds no other way.\n\n**Why a `404`, and not a `403`?** Because a `403` says: “it exists, and it is not yours”, and a competitor counts your parcels. The place of a `403` is where the door is known and the role is not enough: a shop that tries to send out a van.\n\n**Take care with what is empty.** At our desk, a person without a shop sees everything, because they belong to the desk. What if somebody of a shop is added, and the shop is forgotten? They see everything. That is why the table `person` has a `CHECK` that refuses such a row. Let something forgotten close the door, and not open it.\n\nRandom numbers in place of 1, 2 and 3 are harder to guess, and do not replace the question: links are copied and sent on.'),
      `from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

PARCELS = {1: ("amal", "Jeddah, Al Rawdah, 0500000001"), 2: ("badr", "Abha, Al Mansak, 0500000002"), 3: ("amal", "Taif, Shubra, 0500000003")}
PASSES = {"pass-of-amal": ("shop", "amal"), "pass-of-badr": ("shop", "badr"), "pass-of-the-desk": ("desk", None)}

def who(authorization: Annotated[str, Header()] = ""):
    found = PASSES.get(authorization.removeprefix("Bearer "))
    if found is None:
        raise HTTPException(401, "sign in first")
    return found

Me = Annotated[tuple, Depends(who)]
app = FastAPI()

@app.get("/old/parcels/{number}")
def old(number: int, me: Me):                         # it knows who you are, and does not use it
    if number not in PARCELS:
        raise HTTPException(404, "no such parcel")
    return PARCELS[number]

def find(number, me):
    role, shop = me
    owner, address = PARCELS.get(number, (None, None))
    if owner is None or (role != "desk" and owner != shop):
        raise HTTPException(404, "no such parcel")    # the same answer for “not there” and for “not yours”
    return owner, address

@app.get("/parcels/{number}")
def new(number: int, me: Me):
    return find(number, me)

web = TestClient(app)
badr = {"Authorization": "Bearer pass-of-badr"}
print("old:", [web.get(f"/old/parcels/{n}", headers=badr).json()[1] for n in (1, 2, 3)])
print("new:", [web.get(f"/parcels/{n}", headers=badr).status_code for n in (1, 2, 3, 4)])
print("the desk:", [web.get(f"/parcels/{n}", headers={"Authorization": "Bearer pass-of-the-desk"}).status_code for n in (1, 2, 3)])
print("nobody:", web.get("/parcels/1").status_code)`,
      B('غيّر زبون في شركة شحن رقماً واحداً في رابط شحنته، فظهر اسم جاره وهاتفه وعنوانه. كان المسار يتأكد أن المنادي «مسجّل الدخول»، وهذا كل شيء.', 'A customer of a shipping company changed one digit in the link of a parcel, and saw the name, the phone number and the address of a neighbour. The route made sure that the caller was “signed in”, and that was all.'), { run: 1 }),
    L(B('في المتصفح: كوكي، ومن أين جاء الطلب', 'In a browser: a cookie, and where the request comes from'),
      B('ترويسة `Authorization` تناسب هاتفاً أو برنامجاً. وفي صفحة ويب، أين تحفظ التصريح؟ إن وضعته في `localStorage` قرأه أي سكربت يعمل في صفحتك، ومنه سكربت إعلان مخترق. الأنسب لموقعك **كوكي** لا يراه JavaScript:\n\n- `HttpOnly`: لا يقرؤه سكربت.\n- `Secure`: لا يُرسل إلا عبر HTTPS.\n- `SameSite=Lax`: لا يُرسل مع `POST` يأتي من موقع آخر.\n- `Max-Age`: متى ينتهي.\n\nوقيمته رقم عشوائي له صف عندك. فالخروج حذف صف، ويعمل فوراً.\n\n**والثمن:** المتصفح يرسل الكوكي وحده، ولو جاء الطلب من صفحة غير صفحتك (CSRF). ‏`SameSite` يمنع أكثر هذا، وفحص `Origin` يكمله: سطر يكتبه المتصفح، ولا تستطيع صفحة أن تزوّره. في المثال رُفضت صفحة الجوائز وهي تحمل كوكي صحيحاً.\n\n**فكيف تختار؟**\n\n- صفحات موقعك من خادمك: كوكي.\n- تطبيق هاتف أو برنامج شريك: تصريح في ترويسة.\n- موظفون في شركة: لا تبنِ الدخول أصلاً. مزوّد هوية (Google أو Microsoft أو Keycloak) يعطيك الدخول بخطوتين جاهزاً. ويبقى لك السؤال الثاني: هل هذا له؟',
        'The header `Authorization` suits a phone or a program. Where do you keep the pass in a web page? If you put it into `localStorage`, every script that runs in your page can read it, also the one of a hacked advertisement. Better for your own site is a **cookie** that JavaScript never sees:\n\n- `HttpOnly`: no script can read it.\n- `Secure`: it is sent only over HTTPS.\n- `SameSite=Lax`: it is not sent with a `POST` that comes from another site.\n- `Max-Age`: when it ends.\n\nIts value is a random number that has a row on your side. So to sign out is to delete a row, and it works at once.\n\n**The price:** the browser sends a cookie by itself, even if the request comes from a page that is not yours (CSRF). `SameSite` stops most of that, and a look at the `Origin` does the rest: a line that the browser writes, and that no page can forge. In the example the page with the prizes was refused, though it came with a good cookie.\n\n**So how do you choose?**\n\n- The pages of your own site, from your own server: a cookie.\n- A phone app, or the program of a partner: a pass in a header.\n- The staff of a company: do not build the sign-in at all. An identity provider (Google, Microsoft or Keycloak) gives you two-step sign-in ready to use. The second question is still yours: does this belong to them?'),
      `import secrets
from typing import Annotated
from fastapi import Cookie, Depends, FastAPI, Header, HTTPException, Response
from fastapi.testclient import TestClient

OURS = "https://desk.example"
visits = {}                                           # in real life a table: {hash of the number: person}
app = FastAPI()

@app.post("/sign-in")
def sign_in(response: Response):
    number = secrets.token_urlsafe(32)
    visits[number] = "amal"
    response.set_cookie("visit", number, max_age=8 * 3600, httponly=True, secure=True, samesite="lax")
    return {"hello": "amal"}

def who(visit: Annotated[str, Cookie()] = ""):
    if visit not in visits:
        raise HTTPException(401, "sign in first")
    return visits[visit]

def from_our_page(origin: Annotated[str, Header()] = ""):
    if origin != OURS:                                # the browser writes this line, and a page cannot change it
        raise HTTPException(403, "this did not come from our page")

@app.post("/parcels/{number}/cancel", dependencies=[Depends(from_our_page)])
def cancel(number: int, me: Annotated[str, Depends(who)]):
    return f"{me} has cancelled {number}"

@app.post("/sign-out")
def sign_out(response: Response, visit: Annotated[str, Cookie()] = ""):
    visits.pop(visit, None)
    response.delete_cookie("visit")

web = TestClient(app, base_url=OURS)
answer = web.post("/sign-in")
name, *rest = answer.headers["set-cookie"].split("; ")
print("the cookie has a number of", len(name.removeprefix("visit=")), "letters, and:", ", ".join(rest))
print("our page:    ", web.post("/parcels/7/cancel", headers={"Origin": OURS}).json())
print("a bad page:  ", web.post("/parcels/7/cancel", headers={"Origin": "https://prizes.example"}).json())
web.post("/sign-out")
print("after leaving:", web.post("/parcels/7/cancel", headers={"Origin": OURS}).status_code, "and", len(visits), "visits are open")`,
      B('في صفحة «اربح هاتفاً» نموذج مخفي يرسل `POST` إلى `/parcels/7/cancel`. من فتحها وهو داخل مكتب التوصيل ألغى طرداً، ولم يضغط شيئاً. كان الكوكي `SameSite=None` «لأن شيئاً لم يعمل بدونها».', 'The page “win a phone” has a hidden form that sends a `POST` to `/parcels/7/cancel`. Whoever opened it while signed in at the delivery desk cancelled a parcel, and had not pressed anything. The cookie was `SameSite=None`, “because something did not work without it”.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول صغ `hasher = PasswordHasher(time_cost=1, memory_cost=8192)`، وقارن عدد التخمينات.', 'In the first example, write `hasher = PasswordHasher(time_cost=1, memory_cost=8192)`, and compare the number of guesses.', 'صار أسرع عدة مرات. من يخفض الأرقام «ليسرع الدخول» يسرّع السارق بالقدر نفسه.', 'It is several times faster. Whoever lowers the numbers “to speed up the sign-in” speeds up the thief just as much.'),
    P('في المثال الثاني غيّر `SECRET` بعد صنع التصريح، ثم اقرأه.', 'In the second example, change `SECRET` after the pass was made, and then read it.', '`refused: somebody has changed it`. لم يغيّره أحد، لكن كل تصريح قديم صار غريباً. هذا مكبح الطوارئ: الجميع يدخل من جديد.', '`refused: somebody has changed it`. Nobody has, but every old pass is a stranger now. This is the emergency brake: everybody has to sign in again.'),
    P('في المثال الثالث أضف `leave(token)` تحذف عائلة واحدة. جرّبها على الهاتف ثم جدّد من الحاسوب.', 'In the third example, add a `leave(token)` that deletes one family. Try it on the phone, and then renew on the laptop.', 'الهاتف: `sign in again`. والحاسوب: `a new pass`. ولزر «الخروج من كل الأجهزة» تحتاج إلى اسم صاحب العائلة في الصف.', 'The phone: `sign in again`. The laptop: `a new pass`. For a button “sign out everywhere” you need the owner of the family in the row.'),
    P('في المثال الرابع أضف مساراً جديداً: `GET /parcels/{number}/label`.', 'In the fourth example, add a new route: `GET /parcels/{number}/label`.', 'ناديت `find(number, me)`، فجاءت القاعدة معها. جرّب بدراً مع الطرد 1: ‏`404` دون أن تفكر فيه.', 'You called `find(number, me)`, and the rule came with it. Try Badr with parcel 1: a `404`, without thinking about it.'),
    P('في المثال الخامس احذف `dependencies=[Depends(from_our_page)]`، وشغّل.', 'In the fifth example, delete `dependencies=[Depends(from_our_page)]`, and run it.', 'صفحة الجوائز ألغت الطرد. الكوكي كان صحيحاً، وهذه هي المشكلة: المتصفح أرسله وحده.', 'The page with the prizes has cancelled the parcel. The cookie was right, and that is the trouble: the browser sent it by itself.'),
    P('ضع `auth.py` و`people.py` مع ملفات الأمس، وثبّت `uv add pyjwt argon2-cffi`، وأضف نفسك شخصاً من المكتب.', 'Put `auth.py` and `people.py` next to the files of yesterday, run `uv add pyjwt argon2-cffi`, and add yourself as a person of the desk.', '`python people.py you@desk.test desk`. ثم افتح القاعدة: العمود `password` يبدأ بـ `$argon2id$`. وجرّب `shop` بلا اسم متجر: القاعدة ترفض.', '`python people.py you@desk.test desk`. Then open the database: the column `password` begins with `$argon2id$`. Now try `shop` without the name of a shop: the database refuses.')
  ],
  drills: [
    D(B('الدالة `slow` جاهزة. اكتب `store(password, rounds=1000)`: تعيد نصاً واحداً بالشكل `slow$rounds$salt$hash` بملح عشوائي جديد (16 بايت، hex). و`check(stored, password)`: تقرأ الأرقام **من النص نفسه**، وتعيد `True` أو `False`، ولا تنكسر مع نص تالف.', 'The function `slow` is ready. Write `store(password, rounds=1000)`: it returns one text of the form `slow$rounds$salt$hash`, with a new random salt (16 bytes, hex). And `check(stored, password)`: it takes the numbers **from the text itself**, returns `True` or `False`, and does not break on a damaged text.'),
      `import hashlib

def slow(password, salt, rounds):
    value = (salt + password).encode()
    for _ in range(rounds):
        value = hashlib.sha256(value).digest()
    return value.hex()

def store(password, rounds=1000):
    return slow(password, "", rounds)

def check(stored, password):
    return stored == slow(password, "", 1000)`,
      { test: `one, two = store("Riyadh2027"), store("Riyadh2027")
assert one != two, "the same password, and two texts"
assert one.split("$")[:2] == ["slow", "1000"] and len(one.split("$")[2]) == 32 and "Riyadh2027" not in one
assert check(one, "Riyadh2027") and check(two, "Riyadh2027") and not check(one, "riyadh2027") and not check(one, "")
old = store("Riyadh2027", rounds=50)
assert check(old, "Riyadh2027"), "the text of last year says how it was made"
assert one.split("$")[3] == slow("Riyadh2027", one.split("$")[2], 1000)
for bad in ("", "slow$1000$ab", "slow$many$ab$cd", "other$1000$ab$cd", "plain"):
    assert check(bad, "plain") is False, bad` },
      [B('`secrets.token_hex(16)` يعطي 32 حرفاً.', '`secrets.token_hex(16)` gives 32 characters.'), B('`kind, rounds, salt, wanted = stored.split("$")` و`int(rounds)` داخل `try` واحد مع `ValueError`. وقارن بـ `hmac.compare_digest`.', '`kind, rounds, salt, wanted = stored.split("$")` and `int(rounds)` inside one `try` with `ValueError`. Compare with `hmac.compare_digest`.')],
      `import hashlib
import hmac
import secrets

def slow(password, salt, rounds):
    value = (salt + password).encode()
    for _ in range(rounds):
        value = hashlib.sha256(value).digest()
    return value.hex()

def store(password, rounds=1000):
    salt = secrets.token_hex(16)
    return f"slow\${rounds}\${salt}\${slow(password, salt, rounds)}"

def check(stored, password):
    try:
        kind, rounds, salt, wanted = stored.split("$")
        rounds = int(rounds)
    except ValueError:
        return False
    return kind == "slow" and hmac.compare_digest(slow(password, salt, rounds), wanted)`),
    D(B('اكتب `read(token, secret, now)`: تعيد الادعاءات إن كان التصريح سليماً، وإلا `None`. ترفض: توقيعاً لا يطابق، ورأساً ليس `HS256`، وتصريحاً بلا `exp` أو انتهى (`exp <= now`)، وأي نص ليس تصريحاً. والدالة `make` جاهزة للتجربة.', 'Write `read(token, secret, now)`: it returns the claims if the pass is good, and else `None`. It refuses a signature that does not fit, a head that is not `HS256`, a pass without an `exp` or one that has run out (`exp <= now`), and any text that is no pass. The function `make` is there for you to try it.'),
      `import hashlib, hmac, json
from base64 import urlsafe_b64decode, urlsafe_b64encode

def pack(data):
    return urlsafe_b64encode(data).decode().rstrip("=")

def unpack(text):
    return urlsafe_b64decode(text + "=" * (-len(text) % 4))

def make(claims, secret, alg="HS256"):
    text = pack(json.dumps({"alg": alg}).encode()) + "." + pack(json.dumps(claims).encode())
    return text + "." + pack(hmac.new(secret, text.encode(), hashlib.sha256).digest())

def read(token, secret, now):
    return json.loads(unpack(token.split(".")[1]))`,
      { test: `good = make({"sub": "17", "exp": 1000}, b"s1")
assert read(good, b"s1", 999) == {"sub": "17", "exp": 1000}
assert read(good, b"s1", 1000) is None and read(good, b"s2", 1) is None
head, body, signature = good.split(".")
changed = pack(json.dumps({"sub": "1", "exp": 1000}).encode())
assert read(f"{head}.{changed}.{signature}", b"s1", 1) is None, "somebody has changed it"
assert read(make({"sub": "17"}, b"s1"), b"s1", 1) is None, "no end"
assert read(make({"sub": "17", "exp": 1000}, b"s1", alg="none"), b"s1", 1) is None
assert read(f"{pack(b'{}')}.{body}.", b"s1", 1) is None
for nonsense in ("", "a", "a.b", "a.b.c", "....", good + ".x", "é.é.é"):
    assert read(nonsense, b"s1", 1) is None, nonsense
text = pack(b'{"alg": "HS256"}') + "." + pack(b'["exp"]')
assert read(text + "." + pack(hmac.new(b"s1", text.encode(), hashlib.sha256).digest()), b"s1", 1) is None, "signed, and still no claims"` },
      [B('احسب التوقيع من القطعتين كما وصلتا، وقارنه **قبل** أن تفتح أي شيء.', 'Work out the signature from the two parts as they came, and compare it **before** you open anything.'), B('`compare_digest` مع نصين يقبل ASCII فقط، فقارن بايتات: `signature.encode()`. و`isinstance(claims, dict)`.', '`compare_digest` takes only ASCII if you give it texts, so compare bytes: `signature.encode()`. And `isinstance(claims, dict)`.')],
      `import hashlib, hmac, json
from base64 import urlsafe_b64decode, urlsafe_b64encode

def pack(data):
    return urlsafe_b64encode(data).decode().rstrip("=")

def unpack(text):
    return urlsafe_b64decode(text + "=" * (-len(text) % 4))

def make(claims, secret, alg="HS256"):
    text = pack(json.dumps({"alg": alg}).encode()) + "." + pack(json.dumps(claims).encode())
    return text + "." + pack(hmac.new(secret, text.encode(), hashlib.sha256).digest())

def read(token, secret, now):
    parts = token.split(".")
    if len(parts) != 3:
        return None
    head, body, signature = parts
    wanted = pack(hmac.new(secret, f"{head}.{body}".encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(signature.encode(), wanted.encode()):
        return None
    try:
        kind, claims = json.loads(unpack(head)), json.loads(unpack(body))
    except ValueError:
        return None
    if not isinstance(claims, dict) or not isinstance(kind, dict) or kind.get("alg") != "HS256":
        return None
    return claims if claims.get("exp", 0) > now else None`),
    D(B('هذه جهة البرنامج الذي ينادينا. اكتب `class Caller`: ‏`get(path)` ترسل بـ `send(path, token)` وتعيد `(الرمز، الجسم)`. عند `401` جدّد مرة واحدة بـ `renew()` (تعيد تصريحاً، أو `None` إن فشلت) وأعد الإرسال **مرة واحدة**. وإن كان التجديد فاشلاً فأعد `401` كما هو. ولا تجديد بلا سبب: التصريح الجديد يُحفظ للمرات التالية.', 'This is the side of a program that calls us. Write a `class Caller`: `get(path)` sends with `send(path, token)`, and returns `(status, body)`. At a `401` it renews once with `renew()` (which returns a pass, or `None` if it has failed), and sends **once more**. If the renewal has failed, it returns the `401` as it is. And it does not renew without a reason: the new pass is kept for the next times.'),
      `class Caller:
    def __init__(self, send, renew, token=None):
        self.send, self.renew, self.token = send, renew, token

    def get(self, path):
        while True:
            status, body = self.send(path, self.renew())
            if status != 401:
                return status, body`,
      { test: `sent, renewed = [], []
def send(path, token):
    sent.append(token)
    assert len(sent) < 50, "it never stops"
    return (403, "no") if path == "/audit" else (200, path) if token in good else (401, "who?")
def renew():
    renewed.append(1)
    return next(passes, None)
good, passes = {"p1"}, iter(["p1", "p2", "p3"])
caller = Caller(send, renew, "p0")
assert caller.get("/a") == (200, "/a") and sent == ["p0", "p1"] and len(renewed) == 1
assert caller.get("/b") == (200, "/b") and sent[2:] == ["p1"] and len(renewed) == 1, "the new pass is kept"
assert caller.get("/audit") == (403, "no") and len(renewed) == 1, "a 403 is no reason to renew"
good.clear()
assert caller.get("/c") == (401, "who?") and sent[4:] == ["p1", "p2"] and len(renewed) == 2, "once, and not for ever"
passes = iter([])
assert caller.get("/d") == (401, "who?") and sent[6:] == ["p2"], "no new pass, so nothing to send again"` },
      [B('أرسل أولاً بالتصريح الذي عندك. لا تجدد إلا بعد `401`.', 'First send with the pass that you have. Renew only after a `401`.'), B('لا تحتاج إلى حلقة: إرسال، ثم `if`، ثم إرسال ثانٍ.', 'You do not need a loop: send, then an `if`, and then send a second time.')],
      `class Caller:
    def __init__(self, send, renew, token=None):
        self.send, self.renew, self.token = send, renew, token

    def get(self, path):
        status, body = self.send(path, self.token)
        if status == 401:
            new = self.renew()
            if new is not None:
                self.token = new
                status, body = self.send(path, self.token)
        return status, body`),
    D(B('اكتب `find(db, who, number)` و`count(db, who)`. ‏`who` هو `(role, shop)`. من دوره `"desk"` يرى كل الطرود، ومن دوره `"shop"` يرى طرود متجره. طرد غيرك وطرد لا وجود له يرفعان الخطأ نفسه بالنص نفسه. وعامل متجر **نُسي متجره** (`None`) لا يرى شيئاً.', 'Write `find(db, who, number)` and `count(db, who)`. The `who` is `(role, shop)`. The role `"desk"` sees all parcels, and the role `"shop"` sees those of its shop. A parcel of somebody else and one that does not exist raise the same error with the same text. And a person of a shop whose **shop was forgotten** (`None`) sees nothing.'),
      `class NotThere(Exception): ...

def find(db, who, number):
    row = db.execute("SELECT id, city FROM parcel WHERE id = ?", (number,)).fetchone()
    if row is None:
        raise NotThere("There is no such parcel.")
    return row

def count(db, who):
    role, shop = who
    return db.execute("SELECT count(*) FROM parcel WHERE ? IS NULL OR shop = ?", (shop, shop)).fetchone()[0]`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE parcel (id INTEGER PRIMARY KEY, shop TEXT, city TEXT); INSERT INTO parcel VALUES (1, 'amal', 'Jeddah'), (2, 'badr', 'Abha'), (3, 'amal', 'Taif')")
amal, badr, desk, forgotten = ("shop", "amal"), ("shop", "badr"), ("desk", None), ("shop", None)
assert find(db, amal, 1) == (1, "Jeddah") and find(db, desk, 2) == (2, "Abha")
assert [count(db, who) for who in (amal, badr, desk, forgotten)] == [2, 1, 3, 0], "forgotten must mean: nothing"
said = set()
for who, number in ((badr, 1), (amal, 2), (amal, 99), (desk, 99), (forgotten, 1)):
    try:
        found = find(db, who, number)
        raise AssertionError(f"{who} sees {found}")
    except NotThere as error:
        said.add(str(error).replace(str(number), "N"))
assert len(said) == 1, "one text for all of them"
assert count(db, ("guest", "amal")) == 0, "a role that we do not know sees nothing"` },
      [B('السؤال عن **الدور**، لا عن الفراغ: `(? = \'desk\' OR (? = \'shop\' AND shop = ?))`', 'Ask for the **role**, and not for what is empty: `(? = \'desk\' OR (? = \'shop\' AND shop = ?))`'), B('في SQL، `shop = NULL` ليست صحيحة أبداً. وهذا ما نريده هنا.', 'In SQL, `shop = NULL` is never true. Here that is what we want.')],
      `class NotThere(Exception): ...

MINE = "(? = 'desk' OR (? = 'shop' AND shop = ?))"

def find(db, who, number):
    role, shop = who
    row = db.execute(f"SELECT id, city FROM parcel WHERE id = ? AND {MINE}", (number, role, role, shop)).fetchone()
    if row is None:
        raise NotThere("There is no such parcel.")
    return row

def count(db, who):
    role, shop = who
    return db.execute(f"SELECT count(*) FROM parcel WHERE {MINE}", (role, role, shop)).fetchone()[0]`),
    D(B('اكتب `may(who, action, parcel)`: ‏`who` هو `(role, shop)`، و`parcel` قاموس فيه `shop` و`state`. المكتب: `"see"` و`"send out"` و`"cancel"`. والمتجر: `"see"` لطروده، و`"cancel"` لطروده وهي `"waiting"` فقط. وكل ما لم يُذكر **ممنوع**: دور غريب، أو فعل مكتوب خطأ، بلا أن ينكسر البرنامج.', 'Write `may(who, action, parcel)`: the `who` is `(role, shop)`, and the `parcel` is a dictionary with a `shop` and a `state`. The desk may `"see"`, `"send out"` and `"cancel"`. A shop may `"see"` its own parcels, and `"cancel"` its own as long as they are `"waiting"`. All that is not listed is **forbidden**: a strange role, or an action with a typing error, and the program does not break.'),
      `def may(who, action, parcel):
    role, shop = who
    if role == "shop" and action == "send out":
        return False
    return True`,
      { test: `waiting, gone = {"shop": "amal", "state": "waiting"}, {"shop": "amal", "state": "delivered"}
amal, badr, desk = ("shop", "amal"), ("shop", "badr"), ("desk", None)
assert may(amal, "see", gone) and may(amal, "cancel", waiting) and may(desk, "send out", waiting) and may(desk, "cancel", gone)
assert not may(amal, "cancel", gone), "it has left"
assert not may(badr, "see", waiting) and not may(badr, "cancel", waiting)
assert not may(amal, "send out", waiting)
for who, action in ((desk, "delete"), (desk, "Cancel"), (amal, "sea"), (("admin", None), "see"), ((None, "amal"), "see"), (("shop", None), "see")):
    assert may(who, action, waiting) is False, (who, action)
assert may(("shop", None), "see", {"shop": None, "state": "waiting"}) is False, "two forgotten shops are not the same shop"` },
      [B('اكتب المسموح فقط، وليكن آخر سطر `return False`.', 'Write only what is allowed, and let the last line be `return False`.'), B('للمتجر: `shop is not None and parcel["shop"] == shop` قبل أي شيء.', 'For a shop: `shop is not None and parcel["shop"] == shop` before anything else.')],
      `def may(who, action, parcel):
    role, shop = who
    if role == "desk":
        return action in ("see", "send out", "cancel")
    if role == "shop" and shop is not None and parcel["shop"] == shop:
        return action == "see" or (action == "cancel" and parcel["state"] == "waiting")
    return False`)
  ],
  code: [
    C(B('`auth.py`: كلمات السر، والتصريحان، وكشف السرقة', '`auth.py`: passwords, the two passes, and how a theft is noticed'), `"""auth.py: who are you, and is it still you? Passwords, short passes, and long ones that are used once."""
import hashlib
import secrets
import sqlite3
from dataclasses import dataclass
from functools import cache

import jwt                                                         # uv add pyjwt argon2-cffi
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError

from database import transaction
from problems import NotKnown
from settings import Settings

SCHEMA = """
CREATE TABLE IF NOT EXISTS person (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('shop', 'desk')), shop TEXT,
    CHECK ((role = 'shop') = (shop IS NOT NULL))) STRICT;              -- a person without a shop sees all shops, so this must never happen by mistake
CREATE TABLE IF NOT EXISTS refresh (                               -- only the hash: whoever reads this table cannot get in with it
    hash TEXT PRIMARY KEY, family TEXT NOT NULL, person INTEGER NOT NULL REFERENCES person (id), until REAL NOT NULL, used_at REAL) STRICT;
"""
HASHER, ISSUER = PasswordHasher(), "delivery-desk"


@dataclass(frozen=True)
class Who:
    id: int
    role: str
    shop: str | None                                               # a person of the desk belongs to no shop, and sees all of them
    until: float = 0                                               # when the pass ends


@cache
def nobody() -> str:
    return HASHER.hash(secrets.token_urlsafe(16))


def add_person(db: sqlite3.Connection, email: str, password: str, role: str, shop: str | None = None) -> None:
    db.execute("INSERT INTO person (email, password, role, shop) VALUES (?, ?, ?, ?)", (email.strip().lower(), HASHER.hash(password), role, shop))


def about(db: sqlite3.Connection, email: str) -> str:
    """For the audit. Never the text itself: some day, somebody types the password into the field of the email."""
    row = db.execute("SELECT id FROM person WHERE email = ?", (email.strip().lower(),)).fetchone()
    return f"person {row['id']}" if row else "an email that we do not know"


def sign_in(db: sqlite3.Connection, email: str, password: str) -> Who:
    """One answer for both mistakes, and one length of time: nobody learns which emails are ours."""
    row = db.execute("SELECT * FROM person WHERE email = ?", (email.strip().lower(),)).fetchone()
    try:
        HASHER.verify(row["password"] if row else nobody(), password)
    except VerificationError:
        row = None
    if row is None:
        raise NotKnown("The email or the password is not right.")
    if HASHER.check_needs_rehash(row["password"]):                 # the library asks for more work than it did years ago
        db.execute("UPDATE person SET password = ? WHERE id = ?", (HASHER.hash(password), row["id"]))
    return Who(row["id"], row["role"], row["shop"])


def make_pass(who: Who, settings: Settings, now: float) -> str:
    """A signed note that is good for some minutes. Anybody can read it, and only we can write it."""
    claims = {"iss": ISSUER, "sub": str(who.id), "role": who.role, "shop": who.shop, "iat": int(now), "exp": int(now) + settings.access_seconds}
    return jwt.encode(claims, settings.token_secret.get_secret_value(), algorithm="HS256")


def read_pass(token: str, settings: Settings) -> Who:
    try:
        claims = jwt.decode(token, settings.token_secret.get_secret_value(), algorithms=["HS256"], issuer=ISSUER, options={"require": ["exp", "sub", "iss"]})
    except jwt.InvalidTokenError as error:
        raise NotKnown(f"Sign in again: {error}") from None
    return Who(int(claims["sub"]), claims["role"], claims["shop"], claims["exp"])


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()              # fast is fine here: nobody can guess 32 random bytes


def _refresh(db: sqlite3.Connection, person: int, family: str, settings: Settings, now: float) -> str:
    token = secrets.token_urlsafe(32)
    db.execute("INSERT INTO refresh VALUES (?, ?, ?, ?, NULL)", (_hash(token), family, person, now + settings.refresh_days * 86400))
    return token


def start(db: sqlite3.Connection, who: Who, settings: Settings, now: float) -> str:
    return _refresh(db, who.id, secrets.token_hex(8), settings, now)


def renew(db: sqlite3.Connection, token: str, settings: Settings, now: float) -> tuple[Who, str]:
    """Each long pass works once. If it comes a second time, two people have it, and both have to sign in again."""
    with transaction(db):
        row = db.execute("SELECT * FROM refresh JOIN person ON person.id = refresh.person WHERE hash = ?", (_hash(token),)).fetchone()
        if row and row["used_at"] is None and row["until"] > now:
            db.execute("UPDATE refresh SET used_at = ? WHERE hash = ?", (now, row["hash"]))
            return Who(row["person"], row["role"], row["shop"]), _refresh(db, row["person"], row["family"], settings, now)
        if row and row["used_at"] is not None:
            db.execute("DELETE FROM refresh WHERE family = ?", (row["family"],))
    raise NotKnown("Sign in again.")


def end(db: sqlite3.Connection, token: str) -> None:
    db.execute("DELETE FROM refresh WHERE family = (SELECT family FROM refresh WHERE hash = ?)", (_hash(token),))`, { show: 1 }),
    C(B('`people.py`: كيف يدخل أول شخص', '`people.py`: how the first person gets in'), `"""people.py: puts a person into the database: python people.py amal@shop.test shop amal"""
import getpass
import sys

import auth
from database import connect
from settings import load_or_stop

if __name__ == "__main__":
    email, role, *shop = sys.argv[1:]
    password = getpass.getpass("A password (you will not see it): ")       # not in the command: commands are kept in a history
    if len(password) < 15:                                         # length, and no rules about signs: NIST SP 800-63B-4
        raise SystemExit("At least 15 characters, please. Four words that do not belong together are fine.")
    db = connect(load_or_stop().database)
    db.executescript(auth.SCHEMA)
    auth.add_person(db, email, password, role, *shop)
    print(f"{email} can sign in now.")`, { show: 1 })
  ],
  words: [
    W('password hashing', 'بصمة بطيئة لكلمة السر، لا طريق منها إلى الأصل', 'a slow fingerprint of a password, with no way back', 'Good password hashing is slow on purpose.'),
    W('salt', 'قيمة عشوائية تجعل كلمتين متساويتين ببصمتين مختلفتين', 'a random value that gives two equal passwords different hashes', 'Each row has a salt of its own.'),
    W('JWT', 'تصريح موقّع يقرؤه الجميع ولا يغيّره أحد', 'a signed pass that anybody can read and nobody can change', 'The JWT ends after fifteen minutes.'),
    W('claim', 'معلومة واحدة داخل التصريح، مثل الدور', 'one piece of information inside a pass, such as the role', 'The claim exp says when the pass ends.'),
    W('refresh token', 'تصريح طويل يُستعمل مرة واحدة ليجدد القصير', 'a long pass that is used once to get a new short one', 'The phone sends its refresh token and gets a new one.'),
    W('object-level authorization', 'السؤال: هل هذا الشيء بالذات لك؟', 'the question whether this very thing is yours', 'Object-level authorization is a part of the search.')
  ],
  read: [
    R('OWASP API1:2023 Broken Object Level Authorization', 'https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/', 'ثلاث قصص قصيرة لنسيان السؤال الثاني، وطرق منعه.', 'Three short stories of forgetting the second question, and how to prevent it.'),
    R('PyJWT: Usage Examples', 'https://pyjwt.readthedocs.io/en/stable/usage.html', 'اقرأ عن `exp` و`iss` و`require`. ثم قارنها بسطر `jwt.decode` في `auth.py`.', 'Read about `exp`, `iss` and `require`. Then compare them with the line `jwt.decode` in `auth.py`.')
  ],
  challenge: B('اكتب «الخروج من كل الأجهزة»: دالة `end_all(db, person)` في `auth.py`. ثم اسأل: من ضغط الزر وعنده تصريح قصير مسروق، كم دقيقة يبقى السارق في الداخل؟ وكيف تجعلها صفراً، وما ثمن ذلك في كل طلب؟',
    'Write “sign out everywhere”: a function `end_all(db, person)` in `auth.py`. Then ask yourself: somebody presses that button because a short pass was stolen. For how many minutes is the thief still in? How would you make it zero, and what does that cost with each request?'),
  quiz: [
    Q(B('سُرق جدول الحسابات كله. في أي حال يكون الضرر أقل؟', 'The whole table of accounts was stolen. In which case is the harm smallest?'), [B('بصمات بطيئة، ولكل واحدة ملح', 'Slow hashes, each with a salt'), B('كلمات مشفّرة، والمفتاح في الخادم', 'Encrypted, with the key on the server'), B('بصمات `sha256` حُسبت بسرعة', 'Hashes by `sha256`, which is fast'), B('نصوص في جدول اسمه غير مفهوم', 'Plain text, in a table with a strange name')], B('مع argon2 يجرّب السارق كلمات قليلة في الثانية، ولكل حساب من جديد. ومن أخذ القاعدة من الخادم قد يأخذ المفتاح منه أيضاً.', 'With argon2 the thief tries a few words in a second, and begins anew for each account. And whoever took the database from a server may take the key from it as well.')),
    Q(B('ماذا يمنع الملح؟', 'What does a salt prevent?'), [B('حساب قاموس واحد لكل الحسابات', 'One dictionary for all accounts'), B('تخمين كلمة ضعيفة لحساب واحد', 'Guessing a weak word for one account'), B('قراءة الجدول بعد سرقته', 'Reading the table after a theft'), B('الدخول بكلمة سر مسروقة', 'Signing in with a stolen password')], B('الكلمة الضعيفة تُخمّن مع الملح أيضاً، لكن العمل يبدأ من الصفر لكل حساب. لذلك نحتاج إلى البطء معه.', 'A weak word is guessed with a salt as well, but the work begins from zero for each account. That is why it has to be slow, too.')),
    Q(B('أي معلومة يصح أن تضعها في JWT؟', 'What may you put into a JWT?'), [B('رقم المستخدم ودوره', 'The number of the user, and the role'), B('رقم الهوية الوطنية', 'The national ID number'), B('كلمة السر بعد بصمتها', 'The hash of the password'), B('مفتاح بوابة الدفع', 'The key of the payment service')], B('من يحمله يقرؤه، وكل سجل في الطريق يحفظه. التوقيع يمنع التغيير فقط.', 'Whoever holds it can read it, and every log on the way keeps it. The signature only prevents changes.')),
    Q(B('عاد تصريح تجديد سبق استعماله. ماذا يفعل الخادم؟', 'A refresh token comes back that was used before. What does the server do?'), [B('يلغي كل تصاريح هذه العائلة', 'It ends every pass of this family'), B('يعطيه واحداً جديداً كالعادة', 'It gives a new one, as always'), B('يرفض هذا التصريح وحده', 'It refuses only this one'), B('يوقف الحساب حتى يتصل صاحبه', 'It stops the account until somebody calls')], B('يحمله اثنان، ولا نعرف أيهما السارق. إن رفضت هذا وحده فقد يبقى السارق ومعه الجديد.', 'Two people have it, and we do not know which is the thief. If you refuse only this one, the thief may go on with the newer one.')),
    Q(B('أين تضع السؤال «هل هذا الطرد له؟»', 'Where do you put the question “is this parcel theirs?”'), [B('داخل الدالة التي تبحث عنه', 'Inside the function that looks for it'), B('في أول كل دالة مسار', 'At the top of each route'), B('في الواجهة: لا تعرض الرابط', 'In the page: do not show the link'), B('في التصريح، بقائمة أرقام طرودهم', 'In the pass, with a list of their parcels')], B('ما يعتمد على الذاكرة يُنسى في المسار الرابع عشر. ومع `find(db, who, number)` لا طريق آخر إلى الطرد.', 'What depends on memory is forgotten in the fourteenth route. With `find(db, who, number)` there is no other way to a parcel.')),
    Q(B('سكربت إعلان مخترق يعمل في صفحتك. أي إعداد يمنعه من قراءة كوكي الدخول؟', 'The script of a hacked advertisement runs in your page. Which setting keeps it from reading the cookie of the sign-in?'), [B('`HttpOnly`', '`HttpOnly`'), B('`Secure`', '`Secure`'), B('`SameSite=Lax`', '`SameSite=Lax`'), B('`Max-Age=900`', '`Max-Age=900`')], B('`HttpOnly` تخفيه عن JavaScript. و`Secure` للطريق، و`SameSite` للطلبات القادمة من مواقع أخرى.', '`HttpOnly` hides it from JavaScript. `Secure` is about the way, and `SameSite` about requests that come from other sites.')),
    T(B('بدر يطلب `/parcels/1`، وهو لأمل. أي رمز نعيد حتى لا يعرف أن الطرد موجود؟', 'Badr asks for `/parcels/1`, which belongs to Amal. Which code do we send, so that Badr does not learn that it exists?'), ['404', '404 Not Found'], B('وبالنص نفسه الذي يراه من يطلب رقماً لا وجود له. اختلاف كلمة واحدة يكفي ليعرف.', 'And with the same text as for a number that does not exist. One word of difference is enough to tell.')),
    T(B('أُوقف حساب موظف، وحُذفت تصاريح تجديده. مدة التصريح القصير 900 ثانية. كم دقيقة يبقى في الداخل على الأكثر؟', 'The account of an employee was stopped, and the refresh tokens were deleted. A short pass lasts 900 seconds. For how many minutes can they still be in, at most?'), ['15', '15 minutes'], B('القصير لا يُسأل عنه أحد، فيعيش حتى `exp`. من يحتاج إلى صفر يسأل القاعدة في كل طلب، ويدفع ثمن السؤال.', 'Nobody is asked about a short pass, so it lives until `exp`. Whoever needs zero has to ask the database with each request, and pays for that.'), null, 'print(900 // 60)'),
    O(B('رتّب ما يفعله `/renew`.', 'Put what `/renew` does in order.'), [B('يحسب بصمة التصريح الذي وصل', 'It takes the hash of the token that came'), B('يبحث عن صفه: لم يُستعمل، ولم ينته', 'It looks for its row: not used, and not too old'), B('يكتب في الصف أنه استُعمل', 'It writes into the row that it was used'), B('يعطي تصريحاً قصيراً وآخر طويلاً جديدين', 'It gives a new short pass and a new long one')], B('البحث والكتابة في معاملة واحدة تبدأ بالقفل. وإلا نجح طلبان معاً بالتصريح نفسه.', 'The look and the writing are in one transaction that begins with the lock. Else two requests succeed with the same token.'))
  ]
};
