// Python week 7 — modules, the standard library, pip, environments, project layout and secrets. Written to the full standard
// (docs/CONTENT.md); the days live in ./w07/. Checked on Python 3.14, the official docs (3.15.3), pypi.org and docs.astral.sh/uv.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الوحدات والمكتبات وبيئة المشروع', 'Modules, packages and the project environment'),
  goal: B('تقسّم مشروعك إلى ملفات، وتستعمل ما يأتي مع بايثون، وتثبّت حزم الآخرين بأمان في بيئة معزولة، وتحمي أسرارك.',
    'Split your project into files, use what comes with Python, install other people\'s packages safely in an isolated environment, and protect your secrets.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w07/d' + n))
};
