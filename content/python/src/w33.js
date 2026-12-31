// Python week 33 — a browser that Python drives, with Playwright: finding elements as people do, signing in once, forms without doubles, the network behind the page, evidence of a failure; and a robot for the portal of a supplier.
// Written to the full standard (docs/CONTENT.md); the days live in ./w33/. Checked 2026-12-31 with Playwright 1.63.0 and Microsoft Edge here, and Python 3.14 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-31',
  level: B('محترف', 'Professional'),
  title: B('أتمتة المتصفح مع Playwright', 'Browser automation with Playwright'),
  goal: B('تجعل Python يعمل في موقع لا API له كما يعمل إنسان متأنٍّ: يدخل مرة، ويجد الزر باسمه، ولا يُدخل طلباً مرتين مهما انقطع الخط، ويترك دليلاً حين يفشل. وقبل كل ذلك تسأل: هل يحق لي؟',
    'You let Python work on a site that has no API, as a careful person would: it signs in once, finds a button by its name, never enters an order twice whatever breaks, and leaves evidence when it fails. And before all of that you ask: may I?'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w33/d' + n))
};
