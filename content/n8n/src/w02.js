// n8n week 2 — the terminal, HTTP and APIs, the HTTP Request node, curl, and Git. Written to the full standard
// (docs/CONTENT.md); the days live in ./w02/. Checked on n8n 2.42.5, curl 8, Git 2.56 and jsonplaceholder.typicode.com.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-22',
  level: B('مبتدئ', 'Beginner'),
  title: B('الطرفية وHTTP وGit: أدوات من يعمل في الأتمتة', 'Terminal, HTTP and Git: the automator’s tools'),
  goal: B('تعمل من الطرفية دون خوف، وتفهم كيف يكلّم برنامج برنامجاً آخر عبر HTTP، وتستدعي أي API من n8n ومن curl، وتحفظ عملك في Git.',
    'Work from the terminal without fear, understand how one program talks to another over HTTP, call any API from n8n and from curl, and keep your work in Git.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w02/' + d + '.js'); delete require.cache[f]; return require(f); })
};
