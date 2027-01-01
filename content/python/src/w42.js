// Python week 42 — Software that stays easy to change: old code and its photo, what varies, the words of others, data behind a door, one program with clear borders; and a second courier for an old program as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w42/. Checked 2027-01-01 with Python 3.14 here and in the page, SQLite and pytest 9.0. No real scale, printer or delivery company was used, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('كود يسهل تغييره: الأنماط والحدود', 'Code that is easy to change: patterns and borders'),
  goal: B('البرنامج يعمل، لكن كل تغيير فيه يكلف أسبوعاً ويكسر شيئاً آخر. في هذا الأسبوع تجد أين يؤلم، وتصوّر السلوك قبل أن تلمسه، وتسأل ما الذي يتغير قبل أن تختار نمطاً. ثم تقف كلمات الشركات الأخرى عند الباب، وتختبئ قاعدة البيانات خلف كلمات العمل، ويحرس اختبار من يعرف من. وفي المشروع تفكك برنامجاً قديماً دون أن يتغير حرف، وتضيف إليه شركة توصيل ثانية.',
    'The program works, but each change costs a week and breaks something else. In this week you find out where it hurts, take a photo of the behaviour before you touch it, and ask what varies before you choose a pattern. Then the words of other companies stop at the door, the database hides behind the words of the work, and a test guards who knows whom. In the project you take an old program apart without changing a letter of what it does, and give it a second delivery company.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w42/d' + n))
};
