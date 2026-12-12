// Code exercise of Python week 16 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `get_links(page)` باستخدام `HTMLParser` من المكتبة القياسية: تعيد قائمة قيم `href` لكل وسم `<a>` بترتيب ظهورها.',
  'Write `get_links(page)` with the standard library’s `HTMLParser`: return the `href` of every `<a>` tag, in order.'),
starter: `from html.parser import HTMLParser

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

def get_links(page):
    parser = LinkParser()
    parser.feed(page)
    return parser.links
`,
check: { test: `assert get_links('<p><a href="/a">A</a> <a name="x">no</a> <a class="c" href="/b">B</a></p>') == ["/a", "/b"], "two links"
assert get_links("<img src='x.png'>") == [], "no links"` },
hints: [B('أضف إلى الصنف الدالة `handle_starttag(self, tag, attrs)`.', 'Add the method `handle_starttag(self, tag, attrs)` to the class.'), B('`dict(attrs).get("href")` تعطيك الرابط إن وُجد.', '`dict(attrs).get("href")` gives the link when there is one.')],
solution: `from html.parser import HTMLParser

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        href = dict(attrs).get("href")
        if tag == "a" and href:
            self.links.append(href)

def get_links(page):
    parser = LinkParser()
    parser.feed(page)
    return parser.links
`
} ];
