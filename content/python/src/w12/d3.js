// Python week 12, day 3 — images with Pillow: size and mode, thumbnail, fit, pad, formats and quality, transparency, EXIF rotation, watermark, batch.
// Checked 2026-12-29 on Python 3.14 with Pillow 12.3.0 (the release notes of 13.0 change none of the calls used here). Pillow runs in the page too.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('معالجة الصور بالجملة', 'Processing images in bulk'),
  goal: B('تصغر مئات الصور دون أن تتمدد، وتختار الصيغة والجودة، وتصحح الصور المائلة، وتضع علامة مائية، والأصول لا تُمس.',
    'Shrink hundreds of images without stretching them, choose the format and quality, mend photos that lie on their side, add a watermark, and never touch the originals.'),
  learn: [
    L(B('الصورة: عرض وارتفاع ووضع ألوان', 'An image: width, height and colour mode'),
      B('`Pillow` هي مكتبة الصور في بايثون، وتُستورد باسم `PIL`. وهي تعمل في هذه الصفحة: كل صورة يحفظها المثال تظهر تحته.\n\n- `Image.open("photo.jpg")` تفتح صورة.\n- `img.size` زوج: العرض ثم الارتفاع بالبكسل.\n- `img.mode` وضع الألوان: `RGB` عادي، و`RGBA` فيه شفافية، و`L` رمادي.\n- `img.save("out.png")` الامتداد يحدد الصيغة.\n\nوالنقطة `(0, 0)` في الزاوية العليا اليسرى، وتزيد `y` إلى **الأسفل**.\n\nوليس عندنا صور هنا، فيرسم المثال «صورة منتج» بـ `ImageDraw`. وهي مفيدة أيضاً لصنع صور تجربة، فلا تجرب على صور العمل.',
        '`Pillow` is the image library of Python, imported under the name `PIL`. It works in this page: every image that an example saves shows below it.\n\n- `Image.open("photo.jpg")` opens an image.\n- `img.size` is a pair: the width and then the height, in pixels.\n- `img.mode` is the colour mode: `RGB` is ordinary, `RGBA` has transparency, `L` is grey.\n- `img.save("out.png")`: the ending decides the format.\n\nThe point `(0, 0)` is the top left corner, and `y` grows **downwards**.\n\nWe have no photos here, so the example draws a “product photo” with `ImageDraw`. It is also useful for making trial images, so that you do not try things on the work photos.'),
      `from PIL import Image, ImageDraw

def fake_photo(path, size=(1200, 800), colour="#1F6F54"):
    """Stands for a product photo: a bag on a light background."""
    w, h = size
    img = Image.new("RGB", size, "#EDEBE6")
    d = ImageDraw.Draw(img)
    d.arc((w * 0.40, h * 0.12, w * 0.60, h * 0.55), 180, 360, fill="#333333", width=h // 40)
    d.rounded_rectangle((w * 0.28, h * 0.32, w * 0.72, h * 0.86), radius=h // 14, fill=colour)
    d.rectangle((w * 0.28, h * 0.50, w * 0.72, h * 0.53), fill="#FFFFFF")
    img.save(path)
    return img

fake_photo("bag.jpg")
img = Image.open("bag.jpg")
print(img.size, img.mode, img.format)
print("ratio:", img.width / img.height)
print("colour of the first pixel:", img.getpixel((0, 0)))`, null, { run: 1 }),
    L(B('تصغير دون تمدد', 'Shrinking without stretching'),
      B('إذا أعطيت `resize((400, 400))` لصورة عرضها أكبر من ارتفاعها، انضغطت الصورة. الذي تريده واحد من ثلاثة:\n\n| تريد | الدالة | النتيجة |\n|---|---|---|\n| تدخل في مربع، والنسبة كما هي | `img.thumbnail((400, 400))` | 400×267 |\n| مربع كامل، ويُقص الزائد | `ImageOps.fit(img, (400, 400))` | 400×400 |\n| مربع كامل دون قص، وحوله لون | `ImageOps.pad(img, (400, 400), color="white")` | 400×400 |\n\nو`thumbnail` تختلف عن غيرها في أمرين: **تغير الصورة نفسها** وتعيد `None`، ولا تكبر صورة صغيرة أبداً. والتكبير لا يضيف تفاصيل، بل يجعل الصورة ضبابية.\n\nوالحساب خلفها سطر واحد: `scale = min(400 / w, 400 / h, 1)`. ستكتبه في التدريب.',
        'If you give `resize((400, 400))` to an image that is wider than it is tall, it is squeezed. What you want is one of three:\n\n| You want | The function | The result |\n|---|---|---|\n| it to fit in a square, with its ratio | `img.thumbnail((400, 400))` | 400×267 |\n| a full square, with the extra cut off | `ImageOps.fit(img, (400, 400))` | 400×400 |\n| a full square, nothing cut, colour around | `ImageOps.pad(img, (400, 400), color="white")` | 400×400 |\n\n`thumbnail` differs from the others in two ways: it **changes the image itself** and returns `None`, and it never makes a small image bigger. Enlarging adds no detail; it only makes the image blurred.\n\nThe sum behind it is one line: `scale = min(400 / w, 400 / h, 1)`. You will write it in the drills.'),
      `from PIL import Image, ImageDraw, ImageOps

img = Image.new("RGB", (1200, 800), "#EDEBE6")
d = ImageDraw.Draw(img)
d.ellipse((350, 150, 850, 650), fill="#1F6F54")           # a circle: stretching is easy to see
d.rectangle((0, 0, 1199, 799), outline="#C0392B", width=16)

squeezed = img.resize((300, 300))
small = img.copy()
small.thumbnail((300, 300))
cut = ImageOps.fit(img, (300, 300))
padded = ImageOps.pad(img, (300, 300), color="white")

sheet = Image.new("RGB", (4 * 320 + 20, 340), "#BFC5C3")
for i, (name, im) in enumerate([("resize", squeezed), ("thumbnail", small), ("fit", cut), ("pad", padded)]):
    sheet.paste(im, (20 + i * 320, 20))
    print(f"{name:<10} {im.size}")
sheet.save("compare.png")

tiny = Image.new("RGB", (100, 50))
print("thumbnail returns", tiny.thumbnail((300, 300)), "and leaves a small image at", tiny.size)`, null, { run: 1 }),
    L(B('الصيغة والجودة والشفافية', 'Format, quality and transparency'),
      B('| الصيغة | لماذا | انتبه |\n|---|---|---|\n| JPEG | صور الكاميرا | يفقد قليلاً مع كل حفظ، ولا شفافية فيه |\n| PNG | شعارات ورسوم ونصوص | كبير مع صور الكاميرا |\n| WebP | المواقع | أصغر غالباً، وفيه شفافية |\n\n- `img.save("a.jpg", quality=85, optimize=True)`: فوق 90 يزيد الحجم كثيراً دون فرق تراه، وتحت 60 تظهر العيوب.\n- احفظ من **الأصل** دائماً. حفظ JPEG من JPEG من JPEG يخسر في كل مرة.\n\n**الشفافية.** حفظ `RGBA` بصيغة JPEG يرفع `OSError`. و`convert("RGB")` وحدها لا تكفي: ما كان شفافاً يأخذ لونه المخفي، وغالباً أسود. ضع الصورة على خلفية بيضاء أولاً باستعمال الشفافية قناعاً (mask).',
        '| Format | What for | Take care |\n|---|---|---|\n| JPEG | camera photos | loses a little with each save; no transparency |\n| PNG | logos, drawings and text | big for camera photos |\n| WebP | websites | mostly smaller, with transparency |\n\n- `img.save("a.jpg", quality=85, optimize=True)`: above 90 the size grows a lot with no difference that you see, and below 60 faults begin to show.\n- Always save from **the original**. A JPEG saved from a JPEG saved from a JPEG loses each time.\n\n**Transparency.** Saving an `RGBA` as JPEG raises an `OSError`. `convert("RGB")` alone is not enough: what was transparent takes its hidden colour, mostly black. First put the image on a white background, using its transparency as a mask.'),
      `import io
from PIL import Image, ImageDraw

logo = Image.new("RGBA", (300, 120), (0, 0, 0, 0))                      # wholly transparent
ImageDraw.Draw(logo).rounded_rectangle((10, 10, 290, 110), radius=30, fill=(31, 111, 84, 255))
logo.save("logo.png")

try:
    logo.save("logo.jpg")
except OSError as e:
    print("OSError:", e)

def flatten(img, background="white"):
    """RGB, with the transparent parts on a background."""
    if img.mode != "RGBA":
        return img.convert("RGB")
    out = Image.new("RGB", img.size, background)
    out.paste(img, mask=img.getchannel("A"))
    return out

print("convert only:", logo.convert("RGB").getpixel((0, 0)), "| flatten:", flatten(logo).getpixel((0, 0)))
flatten(logo).save("logo_white.jpg", quality=90)

photo = Image.effect_noise((800, 600), 40).convert("RGB")               # full of detail, like a real photo
for name, options in [("PNG", {}), ("JPEG", {"quality": 95}), ("JPEG", {"quality": 85}), ("JPEG", {"quality": 60}),
                      ("WEBP", {"quality": 80})]:
    f = io.BytesIO()                                                     # a file in memory, to weigh it
    photo.save(f, name, **options)
    print(f"{name:<5} {options.get('quality', ''):>3} {len(f.getvalue()) / 1024:>7.0f} KB")`, null, { run: 1 }),
    L(B('صورة الهاتف المائلة، وعلامة مائية', 'The phone photo on its side, and a watermark'),
      B('**EXIF** بيانات تضعها الكاميرا داخل الصورة، ومنها رقم الاتجاه. الهاتف يحفظ الصورة كما خرجت من الحساس ويكتب «أدرها 90 درجة». برامج العرض تطيع، وبرنامجك لا يفعل إلا إذا طلبت، فتخرج الصور المصغرة مائلة.\n\nالحل سطر واحد، **أول شيء** بعد الفتح: `img = ImageOps.exif_transpose(img)`.\n\nوفي EXIF أيضاً مكان التصوير (GPS) غالباً. قبل نشر صورة في موقع، احفظها دون EXIF: الحفظ العادي في Pillow لا ينقله إلى ملف JPEG جديد إلا إذا مررت `exif=`.\n\n**العلامة المائية:** ارسم على طبقة شفافة بحجم الصورة، ثم `Image.alpha_composite`. والرقم الرابع في اللون هو الشفافية من 0 إلى 255. والنص العربي على الصور يحتاج إلى خط وتشكيل للحروف، وستراه في اليوم الخامس.',
        '**EXIF** is data that the camera puts inside a photo, one item of which is a number for the direction. The phone saves the photo as it came from the sensor and writes “turn it 90 degrees”. Viewers obey, and your program does not unless you ask, so the small copies come out on their side.\n\nThe cure is one line, **the first thing** after opening: `img = ImageOps.exif_transpose(img)`.\n\nEXIF mostly has the place of the photo (GPS) too. Before you put a photo on a site, save it without EXIF: an ordinary save in Pillow does not carry it into a new JPEG file unless you pass `exif=`.\n\n**A watermark:** draw on a transparent layer as big as the image, then `Image.alpha_composite`. The fourth number in a colour is how solid it is, from 0 to 255. Arabic text on an image needs a font and a shaping of the letters, which you will see on day 5.'),
      `from PIL import Image, ImageDraw, ImageFont, ImageOps

exif = Image.Exif()
exif[274] = 6                                     # 274 is the direction; 6 means "turn it to the right"
shot = Image.new("RGB", (640, 400), "#EDEBE6")
ImageDraw.Draw(shot).polygon([(60, 200), (300, 60), (300, 340)], fill="#1F6F54")      # an arrow to the left
shot.save("phone.jpg", exif=exif)

img = Image.open("phone.jpg")
print("stored:", img.size, "| direction:", img.getexif().get(274))
img = ImageOps.exif_transpose(img)
print("after :", img.size, "| direction:", img.getexif().get(274))

def watermark(img, text, opacity=110):
    base = img.convert("RGBA")
    layer = Image.new("RGBA", base.size, (255, 255, 255, 0))
    d = ImageDraw.Draw(layer)
    font = ImageFont.load_default(size=base.width // 14)
    left, top, right, bottom = d.textbbox((0, 0), text, font=font)
    margin = base.width // 30
    at = (base.width - (right - left) - margin, base.height - (bottom - top) - 2 * margin)
    d.text(at, text, font=font, fill=(0, 0, 0, opacity))
    return Image.alpha_composite(base, layer).convert("RGB")

watermark(img, "example.com").save("marked.jpg", quality=88)
print("EXIF in the new file:", dict(Image.open("marked.jpg").getexif()))`, null, { run: 1 }),
    L(B('مجلد كامل، وملف خاطئ في وسطه', 'A whole folder, with a wrong file in the middle'),
      B('التشغيل على 500 صورة يختلف عن صورة واحدة:\n\n- **الناتج في مجلد آخر.** لا تحفظ فوق الأصل أبداً: التصغير لا رجعة فيه.\n- **ملف واحد تالف لا يوقف الباقي.** `UnidentifiedImageError` لما ليس صورة، و`OSError` لصورة مقطوعة. والأول نوع من الثاني.\n- **`with Image.open(...)`** يغلق الملف. ودونه قد تمتلئ الملفات المفتوحة، ولا تستطيع نقل الصورة على Windows.\n- **صورة ضخمة عمداً:** ملف صغير يصبح بعد فتحه مليارات البكسل ويملأ الذاكرة. Pillow تحذر ثم ترفض مع الأحجام غير المعقولة. إذا كانت الصور من مستخدمين، فافحص `img.size` قبل أي عمل: القياس يُقرأ دون فك الصورة كلها.\n\nوالتقرير في النهاية: كم صورة، وكم كان الحجم وكم أصبح، وما فشل.',
        'Running on 500 images is not the same as one:\n\n- **The result goes to another folder.** Never save over the original: shrinking has no way back.\n- **One damaged file does not stop the rest.** `UnidentifiedImageError` is for what is not an image, and `OSError` for an image that was cut. The first is a kind of the second.\n- **`with Image.open(...)`** closes the file. Without it there may be too many open files, and on Windows you cannot move the photo.\n- **An image made huge on purpose:** a small file becomes billions of pixels when opened and fills the memory. Pillow warns, and then refuses sizes that make no sense. If images come from users, check `img.size` before any work: the size is read without unpacking the whole image.\n\nThe report at the end: how many images, the size before and after, and what failed.'),
      `from pathlib import Path
from PIL import Image, ImageOps

src, out = Path("photos"), Path("web")
src.mkdir(exist_ok=True)
out.mkdir(exist_ok=True)
for i, size in enumerate([(1600, 1000), (900, 1400), (300, 200)], start=1):          # trial photos
    Image.effect_noise(size, 30).convert("RGB").save(src / f"item {i}.jpg", quality=95)
(src / "broken.jpg").write_bytes(b"this is not a photo")
cut = (src / "item 1.jpg").read_bytes()
(src / "cut.jpg").write_bytes(cut[: len(cut) // 2])

MAX_PIXELS = 50_000_000
done, failed = [], []
for path in sorted(src.iterdir()):
    try:
        with Image.open(path) as img:
            if img.width * img.height > MAX_PIXELS:
                raise ValueError(f"too big: {img.size}")
            img = ImageOps.exif_transpose(img).convert("RGB")
            img.thumbnail((800, 800))
            target = out / (path.stem.replace(" ", "-") + ".webp")
            img.save(target, quality=80)
    except (OSError, ValueError) as e:
        failed.append((path.name, type(e).__name__))
        continue
    done.append((path.name, target.name, img.size, path.stat().st_size, target.stat().st_size))

for name, new, size, before, after in done:
    print(f"{name} -> {new} {size} {'smaller' if after < before else 'BIGGER'}")
print("failed:", failed)
print("originals still there:", len(list(src.iterdir())))`, null, { run: 1 })
  ],
  practice: [
    P('غيّر لون الحقيبة وحجم الصورة في المثال الأول.', 'Change the colour of the bag and the size of the image in the first example.', 'الرسم يتبع الحجم، لأن كل الأماكن نسب من العرض والارتفاع.', 'The drawing follows the size, as every place is a share of the width and height.'),
    P('ثبّت `Pillow` على جهازك، وافتح صورة من هاتفك، واطبع `size` و`getexif()`.', 'Install `Pillow` on your computer, open a photo from your phone, and print `size` and `getexif()`.', 'قد ترى الرقم 274، وهو الاتجاه.', 'You may see the number 274, the direction.'),
    P('احفظ صورة من هاتفك بجودة 95 و85 و60 و30، وافتحها كلها.', 'Save a photo from your phone at quality 95, 85, 60 and 30, and open them all.', 'قارن الحجم والشكل، ثم اختر أقل جودة لا ترى فيها فرقاً.', 'Compare the size and the look, then choose the lowest quality at which you see no difference.'),
    P('جرّب `ImageOps.fit` مع `centering=(0.5, 0.0)` على صورة شخص واقف.', 'Try `ImageOps.fit` with `centering=(0.5, 0.0)` on a photo of a standing person.', 'القص من الأسفل، والرأس يبقى.', 'The bottom is cut, and the head stays.'),
    P('احذف سطر `exif_transpose` من برنامج المجلد، وشغّله على صور هاتف رأسية.', 'Remove the `exif_transpose` line from the folder program and run it on upright phone photos.', 'الصور الناتجة مائلة على جنبها. أعد السطر.', 'The results lie on their side. Put the line back.'),
    P('ضع شعاراً شفافاً على صورة بـ `img.paste(logo, (20, 20), logo)`.', 'Put a transparent logo on a photo with `img.paste(logo, (20, 20), logo)`.', 'المدخل الثالث هو القناع. ودونه يظهر مربع أسود حول الشعار.', 'The third input is the mask. Without it a black box shows around the logo.')
  ],
  drills: [
    D(B('اكتب `new_size(w, h, box)`: القياس الذي يدخل في مربع ضلعه `box` بالنسبة نفسها، ولا تكبر صورة صغيرة. قرّب بـ `round`، وأقل بُعد هو 1.', 'Write `new_size(w, h, box)`: the size that fits in a square with side `box`, in the same ratio, and never enlarge a small image. Use `round`, and the least side is 1.'),
      'def new_size(w, h, box):\n    return box, box\n', { test: 'for args, want in [((1200, 800, 400), (400, 267)), ((800, 1200, 400), (267, 400)), ((100, 50, 400), (100, 50)), ((400, 400, 400), (400, 400)), ((9000, 2, 300), (300, 1))]:\n    assert new_size(*args) == want, f"{args} -> {new_size(*args)}"' },
      [B('`scale = min(box / w, box / h, 1)`', '`scale = min(box / w, box / h, 1)`'), B('`max(round(w * scale), 1)`', '`max(round(w * scale), 1)`')],
      'def new_size(w, h, box):\n    scale = min(box / w, box / h, 1)\n    return max(round(w * scale), 1), max(round(h * scale), 1)\n'),
    D(B('اكتب `centre_crop(w, h, tw, th)`: أكبر مستطيل في وسط الصورة بنسبة `tw:th`، بشكل `(left, top, right, bottom)` بأعداد صحيحة (قسمة `//`).', 'Write `centre_crop(w, h, tw, th)`: the biggest rectangle in the middle of the image with the ratio `tw:th`, as `(left, top, right, bottom)` in whole numbers (with `//`).'),
      'def centre_crop(w, h, tw, th):\n    return 0, 0, tw, th\n', { test: 'assert centre_crop(1200, 800, 1, 1) == (200, 0, 1000, 800), str(centre_crop(1200, 800, 1, 1))\nassert centre_crop(800, 1200, 1, 1) == (0, 200, 800, 1000)\nassert centre_crop(1600, 1200, 16, 9) == (0, 150, 1600, 1050)\nassert centre_crop(500, 500, 1, 1) == (0, 0, 500, 500)' },
      [B('الصورة أعرض من المطلوب إذا كان `w * th > h * tw`. عندها الارتفاع كله، والعرض `h * tw // th`.', 'The image is wider than asked if `w * th > h * tw`. Then take the full height, with the width `h * tw // th`.'), B('`left = (w - new_w) // 2`، ومثلها `top`.', '`left = (w - new_w) // 2`, and `top` the same way.')],
      'def centre_crop(w, h, tw, th):\n    if w * th > h * tw:\n        nw, nh = h * tw // th, h\n    else:\n        nw, nh = w, w * th // tw\n    left, top = (w - nw) // 2, (h - nh) // 2\n    return left, top, left + nw, top + nh\n'),
    D(B('اكتب `blend(top, bottom, alpha)`: لون `(r, g, b)` فوق لون، و`alpha` من 0 إلى 255. لكل قناة: `(top*alpha + bottom*(255-alpha)) / 255` مقربة.', 'Write `blend(top, bottom, alpha)`: a colour `(r, g, b)` over another, with `alpha` from 0 to 255. For each channel: `(top*alpha + bottom*(255-alpha)) / 255`, rounded.'),
      'def blend(top, bottom, alpha):\n    return top\n', { test: 'assert blend((0, 0, 0), (255, 255, 255), 255) == (0, 0, 0)\nassert blend((0, 0, 0), (255, 255, 255), 0) == (255, 255, 255)\nassert blend((0, 0, 0), (255, 200, 100), 51) == (204, 160, 80), str(blend((0, 0, 0), (255, 200, 100), 51))' },
      [B('هذا ما تفعله `alpha_composite` فوق خلفية غير شفافة.', 'This is what `alpha_composite` does over a solid background.'), B('`tuple(round((t * alpha + b * (255 - alpha)) / 255) for t, b in zip(top, bottom))`', '`tuple(round((t * alpha + b * (255 - alpha)) / 255) for t, b in zip(top, bottom))`')],
      'def blend(top, bottom, alpha):\n    return tuple(round((t * alpha + b * (255 - alpha)) / 255) for t, b in zip(top, bottom))\n'),
    D(B('اكتب `web_names(names)`: قاموس من اسم الصورة إلى اسمها في الموقع: حروف صغيرة، وكل ما ليس حرفاً إنجليزياً أو رقماً يصبح `-` واحدة دون شرطة في الطرفين، والامتداد `.webp`. الاسم الفارغ `image`، والمتكرر يأخذ `-2` ثم `-3`.', 'Write `web_names(names)`: a dictionary from the name of a photo to its name on the site: small letters, each run of what is not an English letter or digit becomes one `-` with none at the ends, and the ending is `.webp`. An empty name is `image`, and a repeat takes `-2`, then `-3`.'),
      'def web_names(names):\n    return {n: n.lower() for n in names}\n', { test: 'got = web_names(["Bag (Red).JPG", "bag red.png", "BAG_red.jpeg", "صورة.jpg", "a.b.jpg"])\nassert got == {"Bag (Red).JPG": "bag-red.webp", "bag red.png": "bag-red-2.webp", "BAG_red.jpeg": "bag-red-3.webp", "صورة.jpg": "image.webp", "a.b.jpg": "a-b.webp"}, str(got)' },
      [B('`Path(name).stem` تحذف الامتداد الأخير فقط.', '`Path(name).stem` removes only the last ending.'), B('`re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-") or "image"`، ثم مجموعة للأسماء المستعملة.', '`re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-") or "image"`, then a set of the names in use.')],
      'import re\nfrom pathlib import Path\n\ndef web_names(names):\n    out, used = {}, set()\n    for name in names:\n        base = re.sub(r"[^a-z0-9]+", "-", Path(name).stem.lower()).strip("-") or "image"\n        new, n = base, 1\n        while new in used:\n            n += 1\n            new = f"{base}-{n}"\n        used.add(new)\n        out[name] = new + ".webp"\n    return out\n'),
    D(B('اكتب `choose_format(mode, kind, target)`: الصيغة المناسبة. `target` هو `"web"` فالناتج `"WEBP"`. وإلا: إذا كان `mode` هو `"RGBA"` أو `kind` هو `"logo"` فالناتج `"PNG"`، والباقي `"JPEG"`.', 'Write `choose_format(mode, kind, target)`: the right format. If `target` is `"web"`, the result is `"WEBP"`. Otherwise, if `mode` is `"RGBA"` or `kind` is `"logo"`, it is `"PNG"`, and `"JPEG"` for the rest.'),
      'def choose_format(mode, kind, target):\n    return "JPEG"\n', { test: 'for args, want in [(("RGB", "photo", "web"), "WEBP"), (("RGBA", "logo", "web"), "WEBP"), (("RGBA", "photo", "print"), "PNG"), (("RGB", "logo", "print"), "PNG"), (("RGB", "photo", "print"), "JPEG")]:\n    assert choose_format(*args) == want, f"{args} -> {choose_format(*args)}"' },
      [B('ابدأ بالحالة التي تغلب غيرها.', 'Start with the case that beats the others.'), B('`if mode == "RGBA" or kind == "logo": return "PNG"`', '`if mode == "RGBA" or kind == "logo": return "PNG"`')],
      'def choose_format(mode, kind, target):\n    if target == "web":\n        return "WEBP"\n    if mode == "RGBA" or kind == "logo":\n        return "PNG"\n    return "JPEG"\n')
  ],
  code: [
    C(B('أصغر ملف تحت حجم محدد', 'The smallest file under a set size'),
      `import io
from PIL import Image

def save_under(img, limit_kb, low=40, high=92):
    """JPEG bytes at the best quality that fits; tries about six times, by halving."""
    best = None
    while low <= high:
        q = (low + high) // 2
        f = io.BytesIO()
        img.save(f, "JPEG", quality=q, optimize=True)
        if len(f.getvalue()) <= limit_kb * 1024:
            best, low = (q, f.getvalue()), q + 1          # it fits: try better
        else:
            high = q - 1
    if best is None:
        raise ValueError(f"cannot go under {limit_kb} KB: make the image smaller first")
    return best

img = Image.effect_noise((900, 600), 35).convert("RGB")
quality, data = save_under(img, 200)
print("fits:", len(data) <= 200 * 1024, "| quality between 40 and 92:", 40 <= quality <= 92)
try:
    save_under(img, 5)
except ValueError as e:
    print(e)`),
    C(B('ورقة معاينة: كل صور المجلد في صورة واحدة', 'A contact sheet: every image of a folder in one'),
      `import math
from PIL import Image, ImageDraw, ImageFont, ImageOps

def contact_sheet(images, columns=3, cell=220, gap=16):
    """images: [(name, image)]"""
    rows = math.ceil(len(images) / columns)
    sheet = Image.new("RGB", (columns * (cell + gap) + gap, rows * (cell + 30 + gap) + gap), "white")
    d = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=16)
    for i, (name, img) in enumerate(images):
        x = gap + (i % columns) * (cell + gap)
        y = gap + (i // columns) * (cell + 30 + gap)
        sheet.paste(ImageOps.pad(img.convert("RGB"), (cell, cell), color="#F0F0F0"), (x, y))
        d.text((x, y + cell + 6), name, font=font, fill="#333333")
    return sheet

colours = ["#1F6F54", "#C0392B", "#2C3E50", "#B7791F", "#6B4E9B"]
images = [(f"item-{i}.jpg", Image.new("RGB", (300 + 90 * i, 300), c)) for i, c in enumerate(colours, start=1)]
sheet = contact_sheet(images)
sheet.save("sheet.png")
print(sheet.size)`)
  ],
  words: [
    W('Pillow', 'مكتبة الصور في بايثون، وتُستورد باسم `PIL`', 'the image library of Python, imported as `PIL`', 'from PIL import Image'),
    W('thumbnail', 'نسخة صغيرة بالنسبة نفسها', 'a small copy in the same ratio', 'img.thumbnail((400, 400))'),
    W('aspect ratio', 'العرض مقسوماً على الارتفاع', 'the width divided by the height', '16:9'),
    W('RGBA', 'أحمر وأخضر وأزرق وشفافية', 'red, green, blue and transparency', '(31, 111, 84, 255)'),
    W('EXIF', 'بيانات الكاميرا داخل الصورة: الاتجاه والوقت والمكان', 'camera data inside a photo: direction, time, place', 'img.getexif()'),
    W('watermark', 'نص أو شعار نصف شفاف فوق الصورة', 'a half-transparent text or logo over an image', 'watermark(img, "example.com")'),
    W('WebP', 'صيغة صور للمواقع، أصغر غالباً من JPEG', 'an image format for websites, mostly smaller than JPEG', 'img.save("a.webp", quality=80)'),
    W('image mask', 'صورة رمادية تحدد أين يظهر اللصق', 'a grey image that decides where the paste shows', 'out.paste(img, mask=alpha)')
  ],
  read: [
    R('Pillow: Tutorial', 'https://pillow.readthedocs.io/en/stable/handbook/tutorial.html', 'الفتح والقص واللصق والحفظ، مع صور.', 'Opening, cropping, pasting and saving, with pictures.'),
    R('Pillow: ImageOps', 'https://pillow.readthedocs.io/en/stable/reference/ImageOps.html', 'رسم يقارن `contain` و`cover` و`fit` و`pad`.', 'A drawing that compares `contain`, `cover`, `fit` and `pad`.')
  ],
  challenge: B('اكتب `shop_images.py photos/`: لكل صورة منتج ثلاث نسخ WebP (1200 و600 و200)، والصغيرة مربعة، وعلامة مائية على الكبيرة فقط، وملف `images.json` فيه اسم كل نسخة وقياسها. والتشغيل الثاني يتجاوز ما لم يتغير.',
    'Write `shop_images.py photos/`: for each product photo, three WebP copies (1200, 600 and 200), the small one square, a watermark only on the big one, and a file `images.json` with the name and size of each copy. A second run skips what has not changed.'),
  quiz: [
    Q(B('`img.size` تعيد `(1200, 800)`. ما الارتفاع؟', '`img.size` returns `(1200, 800)`. What is the height?'), ['800', '1200', '2000', '960000'], B('العرض أولاً ثم الارتفاع، في كل دوال Pillow.', 'The width comes first and then the height, in every function of Pillow.')),
    Q(B('كتبت `small = img.thumbnail((400, 400))` وأصبحت `small` هي `None`. لماذا؟', 'You wrote `small = img.thumbnail((400, 400))` and `small` is `None`. Why?'), [B('تغير الصورة نفسها ولا تعيدها', 'It changes the image and returns nothing'), B('الصورة أصغر من 400 في البعدين', 'The image is under 400 on both sides'), B('تحتاج إلى `save` قبلها أولاً', 'It needs a `save` before it'), B('المدخل يجب أن يكون عدداً واحداً', 'Its input must be a single number')], B('خذ نسخة بـ `img.copy()` إذا كنت تحتاج إلى الأصل.', 'Take a copy with `img.copy()` if you still need the original.')),
    Q(B('تريد مربعاً كاملاً للموقع، ولا مانع من قص الأطراف. أي دالة؟', 'You want a full square for the site, and cutting the edges is fine. Which function?'), ['ImageOps.fit', 'img.thumbnail', 'ImageOps.pad', 'img.resize'], B('`pad` تضيف لوناً بدلاً من القص، و`resize` تضغط الصورة.', '`pad` adds a colour in place of cutting, and `resize` squeezes the image.')),
    T(B('صورة 1000×500 أدخلتها في مربع 200 بـ `thumbnail`. ما الارتفاع الناتج؟', 'A 1000×500 image goes into a square of 200 with `thumbnail`. What is the resulting height?'), '100', B('العرض يصغر خمس مرات فيصبح 200، والارتفاع معه.', 'The width becomes five times smaller, 200, and the height goes with it.')),
    Q(B('`logo.save("logo.jpg")` رفعت `OSError: cannot write mode RGBA as JPEG`. ما الحل السليم؟', '`logo.save("logo.jpg")` raised `OSError: cannot write mode RGBA as JPEG`. What is the right cure?'), [B('تضعها على خلفية بيضاء أولاً', 'Put it on a white background first'), B('تغير الاسم إلى `logo.jpeg` فقط', 'Only change the name to `logo.jpeg`'), B('تزيد `quality` إلى 100', 'Raise `quality` to 100'), B('تكتب `convert("L")` قبل الحفظ', 'Write `convert("L")` before saving')], B('`convert("RGB")` وحدها تجعل الأجزاء الشفافة سوداء غالباً.', '`convert("RGB")` alone mostly turns the transparent parts black.')),
    Q(B('الصور المصغرة من الهاتف خرجت مائلة. ما الناقص؟', 'The small copies of phone photos came out on their side. What is missing?'), ['ImageOps.exif_transpose(img)', 'img.rotate(90)', 'ImageOps.mirror(img).rotate(90)', 'img.convert("RGB")'], B('`rotate(90)` على كل الصور تفسد السليمة. والاتجاه مكتوب في كل صورة.', '`rotate(90)` on every photo spoils the good ones. The direction is written in each photo.')),
    Q(B('لماذا تحفظ صور العملاء دون EXIF قبل نشرها؟', 'Why do you save customers’ photos without EXIF before publishing them?'), [B('قد يكون فيها مكان التصوير', 'It may hold the place of the photo'), B('لأن المتصفح لا يعرض صوراً فيها EXIF', 'Browsers do not show images with EXIF'), B('لأن EXIF يضاعف حجم الصورة', 'EXIF doubles the size of the image'), B('لأن EXIF يغير الألوان', 'EXIF changes the colours')], B('إحداثيات البيت في صورة منتج صُورت في البيت.', 'The position of a home, in a product photo that was taken at home.')),
    T(B('أي خطأ يظهر عند فتح ملف ليس صورة؟ اكتب اسمه.', 'Which error shows when you open a file that is not an image? Write its name.'), ['UnidentifiedImageError', 'PIL.UnidentifiedImageError'], B('وهو نوع من `OSError`، فتكفي `except OSError` في الحلقة.', 'It is a kind of `OSError`, so `except OSError` is enough in the loop.')),
    O(B('رتّب معالجة صورة واحدة داخل الحلقة.', 'Put in order the processing of one image in the loop.'), [B('افتحها بـ `with`', 'Open it using `with`'), B('افحص القياس', 'Check the size'), B('صحح الاتجاه', 'Mend the direction'), B('صغّرها', 'Shrink it'), B('ضع العلامة المائية', 'Add the watermark'), B('احفظها في مجلد آخر', 'Save it in another folder')], B('العلامة بعد التصغير، وإلا صغرت معها وأصبحت لا تُقرأ.', 'The mark comes after shrinking, or it would shrink too and become unreadable.'))
  ]
};
