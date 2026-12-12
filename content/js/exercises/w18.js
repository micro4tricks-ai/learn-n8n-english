// Code exercise of JavaScript week 18 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `matchRoute(pattern, path)` كما يفعل Express: `/users/:id/orders/:order` مع `/users/7/orders/12` تعيد `{ id: \'7\', order: \'12\' }`. إذا لم يتطابق المسار أعد `null`.',
  'Write `matchRoute(pattern, path)` as Express does: `/users/:id/orders/:order` with `/users/7/orders/12` returns `{ id: \'7\', order: \'12\' }`. Return `null` when the path does not match.'),
starter: `function matchRoute(pattern, path) {
  return pattern === path ? {} : null;
}
`,
check: { test: `expect(matchRoute('/users/:id/orders/:order', '/users/7/orders/12'), { id: '7', order: '12' }, 'two params')
expect(matchRoute('/health', '/health'), {}, 'static route')
expect(matchRoute('/users/:id', '/users/7/orders'), null, 'too long')
expect(matchRoute('/users/:id', '/posts/7'), null, 'different word')
expect(matchRoute('/users/:id', '/users/'), null, 'empty param')` },
hints: [B('اقسم النمط والمسار بـ `split(\'/\')`، ويجب أن يتساوى عدد الأجزاء.', 'Split both with `split(\'/\')`; the number of parts must be equal.'), B('الجزء الذي يبدأ بـ `:` يقبل أي قيمة غير فارغة، وغيره يجب أن يتطابق.', 'A part starting with `:` accepts any non-empty value; other parts must be equal.')],
solution: `function matchRoute(pattern, path) {
  const want = pattern.split('/'), got = path.split('/');
  if (want.length !== got.length) return null;
  const params = {};
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(':') && got[i]) params[want[i].slice(1)] = got[i];
    else if (want[i] !== got[i]) return null;
  }
  return params;
}
`
} ];
