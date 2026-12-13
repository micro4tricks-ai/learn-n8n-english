// Code exercise of JavaScript week 24 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `crawlQueue(base, links)` للزاحف: حوّل كل رابط إلى رابط كامل بـ `new URL`، واحذف ما بعد `#`، واستبعد المواقع الأخرى والمكرر، وحافظ على الترتيب.',
  'Write `crawlQueue(base, links)` for a crawler: make each link absolute with `new URL`, drop what follows `#`, leave out other sites and duplicates, and keep the order.'),
starter: `function crawlQueue(base, links) {
  return links;
}
`,
check: { test: `expect(crawlQueue('https://shop.example/items/', ['a', 'a#top', '/b', 'https://other.example/c', 'https://shop.example/items/a', 'mailto:x@shop.example']),
  ['https://shop.example/items/a', 'https://shop.example/b'], 'queue')` },
hints: [B('`const url = new URL(link, base)` ثم `url.hash = \'\'`.', '`const url = new URL(link, base)`, then `url.hash = \'\'`.'), B('قارن `url.host` بموقع `base`، واجمع النتائج في `Set` لمنع التكرار.', 'Compare `url.host` with that of `base`, and collect into a `Set` to drop repeats.')],
solution: `function crawlQueue(base, links) {
  const host = new URL(base).host;
  const seen = new Set();
  for (const link of links) {
    const url = new URL(link, base);
    url.hash = '';
    if (url.host === host) seen.add(url.href);
  }
  return [...seen];
}
`
} ];
