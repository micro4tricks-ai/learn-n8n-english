// JavaScript week 10 — CSS: a look from one file. Rules and selectors, who wins when rules disagree, the box, colours and variables, type in two languages; the look of last week's page as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w10/. Checked 2027-01-02 in Edge. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('CSS: الشكل من ملف واحد', 'CSS: the look from one file'),
  goal: B('تكتب شكل صفحة كاملة وتعرف لماذا ظهر كل شيء كما ظهر: محدِّدات بسيطة، وقواعد لا تتعارك، ومسافات من سلّم واحد، وألوان في متغيرات تُقرأ في الشمس وفي الليل، وكلام مريح بالعربية والإنجليزية. والمشروع شكل صفحة المتجر من الأسبوع الماضي، دون تغيير كلمة فيها.',
    'You write the look of a whole page, and know why each thing shows as it does: simple selectors, rules that do not fight, spaces from one scale, colours in variables that can be read in the sun and at night, and words that are easy to read in Arabic and English. The project is the look of last week\'s page of the shop, without changing a word of it.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w10/d' + n))
};
