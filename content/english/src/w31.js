// English week 31 — tutorials and articles that people finish: planning, steps and sample code, the story, titles and openings, editing and publishing, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('كتابة الدروس والمقالات', 'Writing tutorials and articles'),
  goal: B('تكتب درساً يصل فيه القارئ إلى نتيجة تعمل، ومقالاً يُقرأ إلى آخره: خطة، وخطوات مجرّبة، وقصة، وعنوان صادق، ومراجعة، ثم نشر صحيح.',
    'Write a tutorial that takes the reader to a working result, and an article that people read to the end: a plan, tested steps, a story, an honest title, careful editing, and the right way to publish.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w31/d' + n))
};
