// n8n week 25 — design patterns and workflow architecture (the start of month 7): the core patterns,
// sub-workflows as services, configuration and state, queues and decoupling, documenting the architecture.
// Written to the full standard (docs/CONTENT.md); the days live in ./w25/.
// Run for real on 2026-12-27 in throw-away containers (official image 2.42.5, postgres:16): a sub-workflow
// called while unpublished, with extra fields, with a wrong input type, in both calling modes, throwing, and
// with Wait For Sub-Workflow Completion off; $vars on a Community instance; workflow static data from a
// published Webhook and under 20 calls at once (18 updates lost); and a jobs table claimed by two sessions with
// and without FOR UPDATE SKIP LOCKED. NOT run: the setting limiting which workflows may call a workflow, test
// executions in the editor for static data, the Data table node, a message broker. Each says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('أنماط التصميم ومعمارية الـ Workflows', 'Design patterns and workflow architecture'),
  goal: B('تتوقف عن بناء Workflow واحد عملاق وتصمّم نظاماً من أجزاء صغيرة واضحة: أنماط لها أسماء، وخدمات خلف عقود، وإعدادات في مكان واحد وحالة في مخزن يناسبها، وطابور بين ما لا يجب أن ينتظر، وخريطة وقرارات مكتوبة.',
    'Stop building one giant workflow and design a system of small, clear parts: named patterns, services behind contracts, settings in one place and state in a store fitting it, a queue between what must not wait, and a written map and decisions.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w25/' + d + '.js'); delete require.cache[f]; return require(f); })
};
