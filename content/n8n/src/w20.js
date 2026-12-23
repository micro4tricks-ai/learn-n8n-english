// n8n week 20 — MCP and a complete AI project (the end of month 5): what MCP is, n8n as an MCP client, n8n as
// an MCP server, several agents, delivering an AI project. Written to the full standard (docs/CONTENT.md); the
// days live in ./w20/.
// Run on a real n8n 2.42.5 (2026-12-23): raw JSON-RPC against a published MCP Server Trigger at POST /mcp/<path>
// (initialize → text/event-stream with an mcp-session-id header; notifications/initialized → 202; tools/list;
// tools/call; a wrong argument type → a result with isError; an unknown tool → error -32603 "Tool not found"; no
// session → 400 "Server not initialized"; Bearer Auth with no or a wrong token → 403 "Authorization data is
// wrong!"); and an AI Agent with an MCP Client Tool (HTTP Streamable) against that server with a local 3B model:
// the tools appeared as <node name>_<tool>, both questions were answered, and Tools to Include = Selected hid the
// other tool. A nested orchestrator and a desktop assistant as a client were not run: those parts follow the
// documentation and say so. The drills need no model.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متقدم', 'Advanced'),
  title: B('الـ MCP ومشروع AI كامل', 'MCP and a complete AI project'),
  goal: B('تربط مساعداتك بالعالم بمعيار واحد: تفهم رسائل MCP، وتستخدم خوادم خارجية بأدوات مختارة، وتعرض Workflows أدواتٍ بخادم محمي، وتعرف متى يلزم أكثر من agent، وتسلّم مشروعاً بنطاق مكتوب وسجل تكلفة وخطة تعطل.',
    'Connect your assistants to the world by one standard: understand MCP’s messages, use outside servers with chosen tools, offer workflows as tools through a protected server, know when more than one agent is needed, and hand over a project with a written scope, a cost log and an outage plan.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w20/' + d + '.js'); delete require.cache[f]; return require(f); })
};
