// Code exercise of JavaScript week 45 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `parseEnv(text)` لملف `.env`: سطر لكل `KEY=value`، وتجاهل الأسطر الفارغة والتعليقات التي تبدأ بـ `#`، واحذف المسافات حول الاسم والقيمة، واحذف علامتي التنصيص المحيطتين بالقيمة.',
  'Write `parseEnv(text)` for a `.env` file: one `KEY=value` per line; ignore blank lines and comments starting with `#`, trim the name and the value, and remove quotes around the value.'),
starter: `function parseEnv(text) {
  return Object.fromEntries(text.split('\\n').map(line => line.split('=')));
}
`,
check: { test: `expect(parseEnv('# settings\\nPORT=3000\\n\\n NAME = "My App" \\nURL=postgres://u:p@db/x?a=1\\nEMPTY=\\nQ=\\'single\\'\\r\\n'),
  { PORT: '3000', NAME: 'My App', URL: 'postgres://u:p@db/x?a=1', EMPTY: '', Q: 'single' }, 'env')` },
hints: [B('اقسم عند أول `=` فقط، فالقيمة قد تحوي `=`.', 'Split at the first `=` only; the value may contain `=`.'), B('نمط التنصيص: `/^(["\'])(.*)\\1$/`.', 'The quote pattern: `/^(["\'])(.*)\\1$/`.')],
solution: `function parseEnv(text) {
  const env = {};
  for (const raw of text.split('\\n')) {
    const line = raw.trim();
    const eq = line.indexOf('=');
    if (!line || line.startsWith('#') || eq === -1) continue;
    env[line.slice(0, eq).trim()] = line.slice(eq + 1).trim().replace(/^(["'])(.*)\\1$/, '$2');
  }
  return env;
}
`
} ];
