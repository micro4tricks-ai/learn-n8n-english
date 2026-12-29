// Python week 16 — collecting data from websites: may I, the hidden API, Beautiful Soup, many pages, Playwright, watching for changes, and the month 4 project (a price watcher).
// Written to the full standard (docs/CONTENT.md); the days live in ./w16/. The practice site of the week is shop_site.py, on the learner's own computer (port 8200): no real site is needed to learn.
// The examples with bs4 run in the page (Pyodide has Beautiful Soup); the ones that use requests or Playwright are for the learner's computer.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('جمع البيانات من المواقع ومشروع الشهر', 'Collecting data from websites, and the month project'),
  goal: B('تجمع بيانات من صفحات الويب باحترام وبطريقة تصمد، وتعرف متى لا تفعل، ثم تبني مراقب أسعار يخبرك بما تغير.',
    'Collect data from web pages with respect and in a way that lasts, know when not to, and then build a price watcher that tells you what has changed.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w16/d' + n))
};
