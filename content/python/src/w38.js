// Python week 38 — agents: a loop with six endings, tools that code can trust, a door in front of them, a journal that survives a power cut, a yes that is bound to what was read, what the model reads and remembers, plans, helpers and skills; and a project, an invoice desk that works at night.
// Written to the full standard (docs/CONTENT.md); the days live in ./w38/. Checked 2027-01-01 with Python 3.14 here and in the page. The measurements are our own, with Ollama 0.40 and qwen2.5:3b on a desktop computer; the facts on the Claude API were read in its documents on 2027-01-01, the API was not called, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('الوكلاء (agents): الحلقة والباب والسجل', 'Agents: the loop, the door and the journal'),
  goal: B('الوكيل برنامج يقرر فيه النموذج ما هي الخطوة التالية. تبنيه بيدك لفواتير الموردين: حلقة لها ست نهايات، وأدوات يبقى معها الخطأ صغيراً، وباب لا يملكه الوكيل، وسجل لا يضيع فيه شيء إذا انقطع التيار، وإنسان قبل المال. وتتعلم متى لا تحتاج إلى وكيل أصلاً، وكم يكلف، وكيف يقف. قسنا ذلك مع نموذج صغير على حاسوبنا، ونعرض الأرقام كما جاءت، حتى حين كانت ضدنا.',
    'An agent is a program in which the model decides what comes next. You build one by hand, for the invoices of suppliers: a loop with six endings, tools with which a mistake stays small, a door that the agent does not own, a journal that loses nothing when the power fails, and a person before the money. You learn when you need no agent at all, what it costs, and how it is stopped. We measured this with a small model on our own computer, and we show the numbers as they came, also when they went against us.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w38/d' + n))
};
