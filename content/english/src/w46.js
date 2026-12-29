// English week 46 — senior job interviews: your career as one story, a system design talk, failure and conflict stories, your own questions, and the whole offer, written to the full standard.
// Companies, people, salaries and all of the numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('مقابلات الوظائف العليا', 'Interviews for senior jobs'),
  goal: B('تحكي مسيرتك كقصة واحدة، وتقود نقاش تصميم نظام بصوت عالٍ، وتتكلم عن فشل حقيقي بنضج، وتسأل أسئلة ذكية، وتقارن عرضين كاملين لا راتبين.',
    'Tell your career as one story, lead a system design talk aloud, speak about a real failure in a mature way, ask smart questions, and compare two full offers and not only two salaries.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w46/d' + n))
};
