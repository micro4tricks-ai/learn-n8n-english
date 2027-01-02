// JavaScript week 13 — waiting: one thread, promises, async and await, many jobs at once with a limit, and what to do when no answer comes; labels for forty parcels as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w13/. Checked 2027-01-02 in Node 24. Nothing needs the network, an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('الانتظار: الوعود وasync/await', 'Waiting: promises and async/await'),
  goal: B('تكتب برنامجاً ينتظر دون أن يتجمد: تفهم الخيط الواحد والوعود و`await`، وتشغّل أعمالاً كثيرة معاً بحدّ، وتتصرف حين يتأخر الجواب أو يضيع. والمشروع يصنع أربعين بوليصة عند ثلاث شركات لا يُعتمد عليها، ويقول بصدق ما نجح وما رُفض وما لا نعرف عنه.',
    'You write a program that waits without freezing: you understand the one thread, promises and `await`, run many jobs at once with a limit, and know what to do when an answer is late or gets lost. The project makes forty labels at three companies that you cannot rely on, and says honestly what worked, what was refused, and what we do not know.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w13/d' + n))
};
