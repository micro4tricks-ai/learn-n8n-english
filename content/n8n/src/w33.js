// n8n week 33 — multi-agent systems and memory (the start of month 9): when several agents, kinds of
// memory, designing specialists, cost and speed, observing agents.
// Written to the full standard (docs/CONTENT.md); the days live in ./w33/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 with ONE small local model
// (qwen2.5:3b through Ollama 0.40.19, temperature 0) on a handful of questions, on n8n 2.42.5 (AI Agent 3.1,
// AI Agent Tool 3, Code Tool 1.3, Simple Memory and Postgres Chat Memory 1.3) and postgres:16. They are
// observations that show where to look, not rates, and each lesson says so. Run for real: the prompt size
// with 0, 2, 6 and 20 tool definitions as Ollama counts it (53, 246, 471, 1307) against n8n's own estimate
// (41); one agent, a fixed router and an orchestrator with two AI Agent Tool specialists on the same
// questions (2, 3 and 4 model calls; a dropped detail and a mis-sent two-part question at the orchestrator);
// a tool without an input schema failing inside a green execution; memory windows of 1, 2, 3 and 5; Simple
// Memory against Postgres Chat Memory across two executions; facts placed in the system message; a refusal
// with the history present. NOT run: any cloud model or provider price, Redis / MongoDB / Zep / Xata memory,
// a vector-store memory, streaming, an outside tracing service, alerts on real traffic; and the cures the
// week proposes for what failed (agent cards, an output contract, checks on the trace) are design rules to
// be tried on the learner's own model, stated as such. The prices in the drills are example numbers.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('محترف', 'Professional'),
  title: B('أنظمة الوكلاء المتعددين والذاكرة', 'Multi-agent systems and memory'),
  goal: B('تبني أنظمة agents تعرف متى تقسّمها ومتى لا: أبسط شكل يعمل، وذاكرة بقدر الحاجة، ومتخصصون ببطاقات وعقود، وتكلفة تحسبها وتحدّها، ومراقبة ترى ما يخفيه التنفيذ الأخضر.',
    'Build agent systems knowing when to split them and when not: the simplest shape that works, memory sized to the need, specialists with cards and contracts, a cost you compute and limit, and monitoring seeing what the green execution hides.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w33/' + d + '.js'); delete require.cache[f]; return require(f); })
};
