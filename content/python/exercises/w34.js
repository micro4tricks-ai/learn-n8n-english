// Code exercise of Python week 34 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `crawl_queue(base, links)` للزاحف: حوّل كل رابط إلى رابط كامل بالنسبة إلى `base`، واحذف الجزء بعد `#`، واستبعد المواقع الأخرى والمكرر، وحافظ على الترتيب.',
  'Write `crawl_queue(base, links)` for a crawler: make each link absolute against `base`, drop the part after `#`, leave out other sites and duplicates, and keep the order.'),
starter: `from urllib.parse import urljoin, urldefrag, urlparse

def crawl_queue(base, links):
    return links
`,
check: { test: `_r = crawl_queue("https://shop.example/items/", ["a", "a#top", "/b", "https://other.example/c", "https://shop.example/items/a", "mailto:x@shop.example"])
assert _r == ["https://shop.example/items/a", "https://shop.example/b"], str(_r)` },
hints: [B('`urldefrag(urljoin(base, link)).url` يعطي الرابط الكامل بلا `#`.', '`urldefrag(urljoin(base, link)).url` gives the full link without `#`.'), B('قارن `urlparse(url).netloc` بموقع `base`، واحتفظ بمجموعة لما أضفته.', 'Compare `urlparse(url).netloc` with that of `base`, and keep a set of what you added.')],
solution: `from urllib.parse import urljoin, urldefrag, urlparse

def crawl_queue(base, links):
    host, seen, queue = urlparse(base).netloc, set(), []
    for link in links:
        url = urldefrag(urljoin(base, link)).url
        if urlparse(url).netloc == host and url not in seen:
            seen.add(url)
            queue.append(url)
    return queue
`
} ];
