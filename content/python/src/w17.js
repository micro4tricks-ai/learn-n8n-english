// Python week 17 — classes: when a class is worth it, special methods, dataclasses and Enum, inheritance and composition, and an order system that cannot hold a wrong order.
// Written to the full standard (docs/CONTENT.md); the days live in ./w17/. Every example runs in the page: this week needs no library.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('البرمجة الكائنية', 'Object-oriented programming'),
  goal: B('تجمع البيانات والأفعال التي تعمل عليها في صنف واحد يحرس قواعده بنفسه، وتعرف متى تكفي الدالة ولا تحتاج إلى صنف.',
    'Bring data and the actions that work on it together in one class that guards its own rules, and know when a function is enough and no class is needed.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w17/d' + n))
};
