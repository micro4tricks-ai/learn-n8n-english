// n8n week 35 — custom tools and MCP for agents: a tool as a workflow, tool inputs, API tools safely,
// n8n as an MCP server, using outside MCP servers.
// Written to the full standard (docs/CONTENT.md); the days live in ./w35/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 with ONE small local model
// (qwen2.5:3b through Ollama, temperature 0) on a handful of messages, on n8n 2.42.5 (AI Agent 3.1, Call n8n
// Workflow Tool 2.2, the HTTP Request node as a tool 4.2, MCP Server Trigger 2, MCP Client Tool 1.2), against
// a tiny API of ours on 127.0.0.1 and a second local n8n instance. They are observations that show where to
// look, not rates, and each lesson says so. Run for real: an unpublished sub-workflow called as a tool (its
// internal message reaching the customer inside a green execution); a trimmed result against a raw 44-field
// one (114 against 636 estimated prompt tokens; 111 against 634 with the HTTP tool's Optimize Response); a
// thrown error and an error returned as data; $fromAI with and without a description; a workflow-bound
// customer id against a model-filled one; a model-filled `confirmed` flag (set to true at once, the order
// cancelled); the legacy HTTP Request Tool node failing under AI Agent 3.1; a generic fetch_url tool
// fetching the loopback address; instructions inside an API reply (not obeyed in 3 tries, repeated to the
// customer in 2) and inside a tool description (not obeyed in 2 tries); an MCP server called with curl
// (403 without the token, initialize, tools/list, tools/call, a schema mismatch, an unknown tool); an agent
// using it through the MCP Client Tool (the tool's name, a wrong token failing the whole execution,
// Tools to Include All against Selected). NOT run: Claude Desktop or any other outside MCP client, any
// third-party MCP server or real outside API, OAuth, the SSE transport, credentials on an HTTP tool, a
// redirect to a private address, a server that is down. "Not obeyed here" is never written as "safe". The
// error codes, the two-step confirmation, the host allow-list, the per-client tool lists, the review of a
// server before connecting and the project's tool desk are this week's DESIGN, tried on a real n8n with
// fixed cases, and stated as such.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('محترف', 'Professional'),
  title: B('أدوات مخصصة و MCP للوكلاء', 'Custom tools and MCP for agents'),
  goal: B('تصمم أدوات الـ agents كما تصمم API: اسم ووصف ومدخلات يقرؤها الموديل، ونتيجة صغيرة، وأخطاء تعود بيانات، وهوية وتأكيد ليسا بيد الموديل. ثم تعرض أدواتك عبر MCP، وتستعمل أدوات غيرك دون أن تسلّمهم الـ agent.',
    'Design agents’ tools as you design an API: a name, a description and inputs the model reads, a small result, errors coming back as data, and identity and confirmation not in the model’s hand. Then expose your tools over MCP, using others’ tools without handing them the agent.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w35/' + d)]; return require('./w35/' + d); })
};
