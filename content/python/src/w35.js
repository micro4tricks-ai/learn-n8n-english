// Python week 35 — FastAPI for real: an app in layers, sign-in and passes, a job queue on one table, live news, and what stands in front of the routes; and a delivery desk with two servers and two workers.
// Written to the full standard (docs/CONTENT.md); the days live in ./w35/. Checked 2027-01-01 with Python 3.14 here and in the page, and FastAPI 0.170.9, 0.165 and (in the page) 0.136.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('محترف', 'Professional'),
  title: B('FastAPI المتقدم', 'Advanced FastAPI'),
  goal: B('تبني خدمة يعتمد عليها غيرك: كل طلب له صاحب يرى ما هو له فقط، والعمل الطويل ينتظر في الخلف ولا يضيع، والشاشة تعرف الخبر في لحظته، وتعرف بعد شهر من فعل ماذا. ثم تشغّل منها نسختين معاً وتحاول كسرها.',
    'You build a service that others rely on: each request has an owner who sees only what is theirs, long work waits behind it and is not lost, the screen hears the news at once, and a month later you still know who did what. Then you run two copies of it side by side, and try to break them.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w35/d' + n))
};
