// JavaScript week 28 — code quality and the project of month 7: ESLint, Prettier and one command for all checks, Git, branches and reviews and hooks, code and papers that others understand; an old program handed over to a team.
// Written to the full standard (docs/CONTENT.md); the days live in ./w28/. Facts checked 2027-01-02 with ESLint 10.17, typescript-eslint 8.79, Prettier 3.10, husky 9.1, lint-staged 17.7, TypeScript 6.0 and Git 2.56.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('محترف', 'Professional'),
  title: B('جودة الكود ومشروع الشهر السابع', 'Code quality, and the project of month seven'),
  goal: B('تحرس كودك بأدوات تعمل وحدها، وتكتب تاريخاً يُقرأ، وتراجع كود غيرك ويراجع كودك. ثم تسلّم مشروعاً يشغّله شخص آخر دون أن يسألك.',
    'You guard your code with tools that run by themselves, write a history that can be read, review the code of others and let yours be reviewed. Then you hand over a project that somebody else can run without asking you.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w28/d' + n))
};
