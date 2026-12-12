// Code exercise of JavaScript week 46 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `logLine(level, message, context)` التي تعيد سطر JSON واحداً فيه `level` و`message` وحقول `context`، مع استبدال قيمة أي مفتاح اسمه `password` أو `token` أو `authorization` (بأي حالة أحرف وفي أي عمق) بـ `[redacted]`.',
  'Write `logLine(level, message, context)` returning one line of JSON with `level`, `message` and the fields of `context`, replacing the value of any key named `password`, `token` or `authorization` (any case, at any depth) with `[redacted]`.'),
starter: `function logLine(level, message, context) {
  return level + ' ' + message + ' ' + context;
}
`,
check: { test: `const context = { user: 'mona', password: 'example-pass', request: { headers: { Authorization: 'example-token' }, ids: [1, 2] } };
const line = logLine('error', 'login failed', context);
assert(!line.includes('\\n'), 'one line')
expect(JSON.parse(line), { level: 'error', message: 'login failed', user: 'mona', password: '[redacted]', request: { headers: { Authorization: '[redacted]' }, ids: [1, 2] } }, 'fields')
expect(context.password, 'example-pass', 'the input is not changed')` },
hints: [B('الوسيط الثاني في `JSON.stringify` دالة تمرّ على كل مفتاح في كل عمق.', 'The second argument of `JSON.stringify` is a function visiting every key at every depth.'), B('افحص `[\'password\', \'token\', \'authorization\'].includes(key.toLowerCase())`.', 'Test `[\'password\', \'token\', \'authorization\'].includes(key.toLowerCase())`.')],
solution: `function logLine(level, message, context) {
  const secret = ['password', 'token', 'authorization'];
  return JSON.stringify({ level, message, ...context }, (key, value) => (secret.includes(key.toLowerCase()) ? '[redacted]' : value));
}
`
} ];
