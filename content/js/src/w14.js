// JavaScript week 14 — asking other programs: fetch, addresses, status numbers, sending, keys and CORS, long lists and limits; one API client as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w14/. Checked 2027-01-02 in Node 24 and Edge. Everything runs against a small practice server on your own computer: no account, no key and no paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02', files: require('./w14/files'),
  level: B('متوسط', 'Intermediate'),
  title: B('fetch والـAPIs باحتراف', 'fetch and APIs, done well'),
  goal: B('تسأل أي خدمة من برنامجك وتفهم جوابها: تبني العنوان، وتقرأ الرقم قبل الجسم، وترسل دون تكرار، وتحمي المفتاح، وتقرأ قائمة طويلة بسرعة مسموحة. والمشروع عميل واحد تستعمله بعد ذلك مع كل خدمة.',
    'You ask any service from your program and understand its answer: you build the address, read the number before the body, send without doing it twice, keep the key safe, and read a long list at a pace that is allowed. The project is one client that you then use with every service.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w14/d' + n))
};
