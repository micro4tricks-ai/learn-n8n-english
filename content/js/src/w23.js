// JavaScript week 23 — Browser automation with Playwright: a real browser that obeys your code, finding elements the way people do, forms and downloads, the kept sign-in and the network under the page, and a visit that runs every night; the night visit to a supplier as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w23/. Facts checked 2027-01-02 in the documentation of Playwright 1.66. The examples ran with Playwright 1.64.0 and its own Chromium on Windows against portal.mjs, a small practice website of our own, and against no real one.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02', files: require('./w23/files'),
  level: B('متوسط', 'Intermediate'),
  title: B('أتمتة المتصفح بـ Playwright', 'Browser automation with Playwright'),
  goal: B('تجعل متصفحاً حقيقياً يعمل مكانك في موقع لا باب آخر له: يجد العناصر كما يراها الناس، ويملأ النماذج وينزّل الملفات، ويدخل مرة ويحفظ المفتاح، ويعرف الليلة الغريبة، ولا يرسل طلباً مرتين. والمشروع زيارة ليلية كاملة إلى موقع مورّد تشغّله على جهازك.',
    'You make a real browser work in your place on a website that has no other door: it finds elements the way people see them, fills in forms and downloads files, signs in once and keeps the key, knows a strange night, and never sends an order twice. The project is a whole night visit to the website of a supplier that you run on your computer.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w23/d' + n))
};
