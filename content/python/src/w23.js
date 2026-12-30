// Python week 23 — language models in your programs: a call and its reply, instructions and checked data, tools, MCP, measuring and paying, and an assistant for an inbox.
// Written to the full standard (docs/CONTENT.md); the days live in ./w23/. Checked with anthropic 1.0.0 against Ollama 0.40.19 (qwen2.5:3b), mcp 2.4.1 and n8n 2.42.5; prices and API details from platform.claude.com. In the page a stand-in plays the model.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('بايثون والذكاء الاصطناعي: النماذج والأدوات وMCP', 'Python and AI: models, tools and MCP'),
  goal: B('تستعمل نموذجاً لغوياً في عمل حقيقي: تأخذ منه بيانات تفحصها، وتعطيه أدوات آمنة، وتعرضها لكل مساعد بـ MCP، وتعرف جودته وكلفته بالأرقام.',
    'You use a language model for real work: you take data from it and check it, give it safe tools, offer them to every assistant with MCP, and know its quality and its cost in numbers.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w23/d' + n))
};
