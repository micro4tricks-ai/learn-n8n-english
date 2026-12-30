// Python week 27 — many things at once: waiting or computing, threads, processes, asyncio, limits and queues, and the project "the morning check".
// Written to the full standard (docs/CONTENT.md); the days live in ./w27/. Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('محترف', 'Professional'),
  title: B('أعمال كثيرة معاً: الخيوط والعمليات وasyncio', 'Many things at once: threads, processes and asyncio'),
  goal: B('تعرف هل ينتظر برنامجك أم يحسب، وتختار الأداة المناسبة، وتجعله أسرع مرات كثيرة دون أن يضيع عمل أو يُزعج خدمة.',
    'You know whether your program waits or computes, choose the right tool, and make it many times as fast without losing work or upsetting a service.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w27/d' + n))
};
