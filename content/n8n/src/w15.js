// n8n week 15 — scraping and HTML: HTML in a hurry, CSS selectors and the HTML node, ethics and legality, dynamic
// sites, and monitoring pages and prices. Written to the full standard (docs/CONTENT.md); the days live in ./w15/,
// and ./w15/page.js holds the snippets the css drills search. The HTML node's behaviour was read off a real n8n
// 2.42.5 (first match only without Return Array, "" for no match, Text wrapping at about 80 characters, JSON-LD
// through Return Value HTML, rows in two passes; and no URL object in the Code node or in expressions).
// The practice sites (books.toscrape.com, quotes.toscrape.com) are made for scraping practice; checked 2026-12-23.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('الـ Scraping وHTML', 'Scraping and HTML'),
  goal: B('تقرأ صفحات الويب بـ n8n باحترام وبما يسمح به أصحابها: تفهم HTML، وتستخرج البيانات بـ CSS selectors، وتجد الـ API المخفي في المواقع الديناميكية، وتبني مراقباً لا ينبّه إلا عند تغير حقيقي.',
    'Read web pages with n8n respectfully and within what their owners allow: understand HTML, extract data with CSS selectors, find the hidden API of dynamic sites, and build a monitor alerting only on a real change.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w15/' + d + '.js'); delete require.cache[f]; return require(f); })
};
