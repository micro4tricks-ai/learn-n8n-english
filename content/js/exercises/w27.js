// Code exercise of JavaScript week 27 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('ابنِ دالة وهمية للاختبارات مثل `vi.fn()`. اكتب `createSpy(impl)` التي تعيد دالة تسجّل وسائط كل استدعاء في `spy.calls`، وتعيد ناتج `impl` إن أُعطيت، وإلا `undefined`.',
  'Build a test double like `vi.fn()`. Write `createSpy(impl)` returning a function that records the arguments of every call in `spy.calls` and returns what `impl` returns when given, otherwise `undefined`.'),
starter: `function createSpy(impl) {
  const spy = () => {};
  spy.calls = [];
  return spy;
}
`,
check: { test: `const add = createSpy((a, b) => a + b);
expect(add(1, 2), 3, 'returns the result')
add(3, 4);
expect(add.calls, [[1, 2], [3, 4]], 'calls')
const empty = createSpy();
expect(empty('x'), undefined, 'no impl')
expect(empty.calls, [['x']], 'still recorded')
expect(createSpy().calls, [], 'each spy has its own list')` },
hints: [B('استخدم `(...args)` لالتقاط كل الوسائط.', 'Use `(...args)` to catch all the arguments.'), B('`spy.calls.push(args)` ثم `return impl?.(...args)`.', '`spy.calls.push(args)`, then `return impl?.(...args)`.')],
solution: `function createSpy(impl) {
  const spy = (...args) => {
    spy.calls.push(args);
    return impl?.(...args);
  };
  spy.calls = [];
  return spy;
}
`
} ];
