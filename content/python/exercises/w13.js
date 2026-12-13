// Code exercise of Python week 13 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `fetch_all(get_page)`: الدالة `get_page(n)` تعيد قاموساً فيه `items` و`has_more`. اجمع عناصر كل الصفحات بدءاً من الصفحة 1.',
  'Write `fetch_all(get_page)`: `get_page(n)` returns a dict with `items` and `has_more`. Collect the items of all pages, starting at page 1.'),
starter: `def fetch_all(get_page):
    return get_page(1)["items"]
`,
check: { test: `_pages = {1: ([1, 2], True), 2: ([3], True), 3: ([4], False)}
_calls = []
def _get(n):
    _calls.append(n)
    items, more = _pages[n]
    return {"items": items, "has_more": more}
assert fetch_all(_get) == [1, 2, 3, 4], "all pages"
assert _calls == [1, 2, 3], "each page once, stop when has_more is False"` },
hints: [B('استخدم `while True` وزد رقم الصفحة في كل دورة.', 'Use `while True` and increase the page number each turn.'), B('أضف العناصر بـ `extend`، وأنهِ الحلقة بـ `break` عندما تكون `has_more` خاطئة.', 'Add the items with `extend` and `break` when `has_more` is false.')],
solution: `def fetch_all(get_page):
    items, page = [], 1
    while True:
        data = get_page(page)
        items.extend(data["items"])
        if not data["has_more"]:
            return items
        page += 1
`
} ];
