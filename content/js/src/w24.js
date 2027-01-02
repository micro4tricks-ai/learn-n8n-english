// JavaScript week 24 — Scraping with Node and the month project: permission and easier doors, from a page to a row with cheerio, a whole website without getting lost, a light guest, and data that one can trust; the market watch as the project of month 6.
// Written to the full standard (docs/CONTENT.md); the days live in ./w24/. Facts checked 2027-01-02 in RFC 9309, the sitemaps protocol, MDN and the documentation of cheerio 1.2. The examples ran in Node 24 with cheerio 1.1.0 against guide.mjs, a small practice website of our own, and against no real one.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02', files: require('./w24/files'),
  level: B('متوسط', 'Intermediate'),
  title: B('الـ Scraping بـ Node ومشروع الشهر', 'Scraping with Node and the month project'),
  goal: B('تجمع بيانات عامة من المواقع بإذن وأدب: تقرأ الشروط و`robots.txt`، وتختار أسهل باب، وتحوّل الصفحة إلى صف، وتمشي في موقع كامل بلا ضياع ولا إزعاج، ولا تصدّق رقماً قبل فحصه. والمشروع مراقب سوق يعمل كل ليلة ويخبر n8n بما تغيّر.',
    'You collect public data from websites with permission and good manners: you read the terms and the `robots.txt`, choose the easiest door, turn a page into a row, walk through a whole website without getting lost and without being a burden, and believe no number before it is checked. The project is a market watch that works each night and tells n8n what has changed.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w24/d' + n))
};
