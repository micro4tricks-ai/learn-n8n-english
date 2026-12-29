// Python week 13 — HTTP and web APIs with requests: requests and responses, errors, authentication, HMAC, pages, limits, n8n and Telegram. Written to the
// full standard (docs/CONTENT.md); the days live in ./w13/. The examples that need a server use shop_api.py (day 1), a practice API on the learner's own computer:
// start it before running tools/run_week_examples.js 13. Checked on Python 3.14 with requests 2.34.2 and urllib3 2.7.0.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('خدمات الويب: HTTP و API', 'Web services: HTTP and APIs'),
  goal: B('تفهم ما يحدث بين برنامجك وأي خدمة على الإنترنت، وتأخذ منها البيانات وترسلها إليها بأمان، وتعرف ماذا تفعل عندما ترفض أو تتأخر أو تنقطع.',
    'Understand what goes on between your program and any service on the internet, take data from it and send data to it safely, and know what to do when it refuses, is late or breaks off.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w13/d' + n))
};
