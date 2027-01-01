// Python week 34 — collecting at scale: what it costs and whether we may, gentle speed with many sites at once, a list that survives a power cut, reading that knows when it is wrong, history of prices and coming back at the right time; and a price watch over three practice shops.
// Written to the full standard (docs/CONTENT.md); the days live in ./w34/. Checked 2027-01-01 with Python 3.14 here and in the page, and Scrapy 2.20.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('محترف', 'Professional'),
  title: B('جمع البيانات على نطاق واسع', 'Collecting data at scale'),
  goal: B('تجمع آلاف الصفحات من مواقع كثيرة بأدب: كل موقع بسرعته، وكل صفحة مرة، ولا يضيع شيء حين ينقطع التيار، وتعرف في الليلة نفسها أن موقعاً غيّر شكله. وقبل كل ذلك تسأل: هل أحتاج إليها، وهل يحق لي؟',
    'You collect thousands of pages from many sites, with good manners: each site at its own speed, each page once, nothing lost when the power fails, and you know on the same night that a site has a new look. And before all of that you ask: do I need them, and may I?'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w34/d' + n))
};
