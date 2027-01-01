// Python week 40 — MCP servers in depth: the wire, tools that a model understands, a server that remembers nothing, work that takes longer than a message, and the door to the network; and the project of the month, one server for three assistants.
// Written to the full standard (docs/CONTENT.md); the days live in ./w40/. Checked 2027-01-01 with Python 3.14 here and in the page, with the specification of 2026-07-28 and mcp 2.4.1. The measurements are our own, with Ollama 0.40 and qwen2.5:3b on a desktop computer; the trials of day 6 are played by a program, and the lesson says so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('خوادم MCP بعمق ومشروع الشهر', 'MCP servers in depth and the month project'),
  goal: B('في الأسبوع 23 كتبت خادم MCP في خمسة أسطر. في هذا الأسبوع تعرف ما الذي يحدث تحتها، وتكتب خادماً يعتمد عليه متجر: أدوات يفهمها النموذج وأخطاء تساعده، وسؤال لا يجيب عنه إلا إنسان، وتقرير يعيش أطول من المحادثة، وباب يعرف من يطرقه. ثم تجمع ذلك في مشروع الشهر: خادم واحد لثلاثة مساعدين، يبقى صحيحاً حين تضيع الأجوبة وتنقطع الكهرباء.',
    'In week 23 you wrote an MCP server in five lines. In this week you learn what happens below them, and write a server that a shop can lean on: tools that a model understands and errors that help it, a question that only a person can answer, a report that lives longer than the conversation, and a door that knows who is knocking. Then you put this together in the project of the month: one server for three assistants that stays right when answers get lost and the power fails.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w40/d' + n))
};
