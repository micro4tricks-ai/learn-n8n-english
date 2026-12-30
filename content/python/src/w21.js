// Python week 21 — a web API of your own with FastAPI: endpoints, checked data, errors and keys, working with n8n in both directions, a database and tests, and a tools service.
// Written to the full standard (docs/CONTENT.md); the days live in ./w21/. Checked with FastAPI 0.165.0 on Python 3.14 here; the page loads 0.136.1.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('بناء API بـ FastAPI وربطها بـ n8n', 'Building an API with FastAPI, and joining it to n8n'),
  goal: B('تحول أدواتك إلى خدمة يناديها n8n أو أي برنامج: عناوين واضحة، وبيانات تُفحص عند الباب، ومفتاح يحميها، وقاعدة بيانات واختبارات.',
    'You turn your tools into a service that n8n or any program can call: clear addresses, data that is checked at the door, a key that protects it, a database and tests.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w21/d' + n))
};
