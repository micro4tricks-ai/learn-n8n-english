// English week 47 — being seen in public: a talk proposal, a first contribution, your own small project, short posts with one lesson, and a pace that you can keep, written to the full standard.
// People, projects, events and all of the numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('حضورك أمام الناس', 'Your work in public'),
  goal: B('تقدّم عرضاً لمؤتمر، وتساهم في مشروع مفتوح بأدب، وتنشر مشروعاً صغيراً يفهمه غريب، وتكتب عمّا تعلمته بصدق، وبسرعة تستطيع أن تستمر عليها.',
    'Offer a talk to an event, help an open project politely, publish a small project that a stranger understands, write honestly about what you learned, and do it at a pace that you can keep.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w47/d' + n))
};
