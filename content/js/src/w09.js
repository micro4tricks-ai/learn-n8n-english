// JavaScript week 9 — HTML: a page that says what it is. Elements and the skeleton, parts with a meaning, links and addresses, pictures and tables, forms, a page for everyone; a page for the shop, in HTML only, as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w09/. Checked 2027-01-02 in Edge. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('HTML: صفحة تقول ما هي', 'HTML: a page that says what it is'),
  goal: B('تكتب صفحة ويب كاملة يفهمها الإنسان والمتصفح ومحرك البحث وقارئ الشاشة: هيكل صحيح، وأقسام لها معنى، وروابط وعناوين لا تنكسر بعد النشر، وصور وجداول تُسمع كما تُرى، ونموذج يملؤه الناس حتى النهاية. والمشروع صفحة متجر كاملة من رسائل صاحبته، بـHTML وحدها.',
    'You write a whole web page that is understood by people, by the browser, by a search engine and by a screen reader: a right skeleton, parts with a meaning, links and addresses that do not break when you publish, pictures and tables that can be heard as well as seen, and a form that people fill in to the end. The project is the whole page of a shop, made from its owner\'s messages, in HTML alone.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w09/d' + n))
};
