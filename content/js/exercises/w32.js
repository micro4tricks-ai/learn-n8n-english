// Code exercise of JavaScript week 32 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب مختزل React اسمه `reducer(todos, action)` بلا تعديل المصفوفة أو عناصرها: `add` (مع `action.text`، و`id` = أكبر معرف + 1)، و`toggle` (مع `action.id`)، و`remove` (مع `action.id`). أي نوع آخر يعيد المصفوفة نفسها.',
  'Write a React reducer `reducer(todos, action)` that changes neither the array nor its items: `add` (with `action.text`; `id` is the highest id + 1), `toggle` (with `action.id`), `remove` (with `action.id`). Any other type returns the same array.'),
starter: `function reducer(todos, action) {
  if (action.type === 'add') todos.push({ id: todos.length, text: action.text, done: false });
  return todos;
}
`,
check: { test: `const freeze = list => Object.freeze(list.map(Object.freeze));
const start = freeze([{ id: 1, text: 'a', done: false }, { id: 3, text: 'b', done: true }]);
expect(reducer(start, { type: 'add', text: 'c' })[2], { id: 4, text: 'c', done: false }, 'add')
expect(reducer(freeze([]), { type: 'add', text: 'c' }), [{ id: 1, text: 'c', done: false }], 'first item')
expect(reducer(start, { type: 'toggle', id: 3 }).map(t => t.done), [false, false], 'toggle')
expect(reducer(start, { type: 'remove', id: 1 }).map(t => t.id), [3], 'remove')
assert(reducer(start, { type: 'x' }) === start, 'unknown action returns the same array')` },
hints: [B('استخدم `[...todos, item]` و`map` و`filter` فهي تعيد مصفوفات جديدة.', 'Use `[...todos, item]`, `map` and `filter`; they return new arrays.'), B('أكبر معرف: `Math.max(0, ...todos.map(t => t.id))`.', 'The highest id: `Math.max(0, ...todos.map(t => t.id))`.')],
solution: `function reducer(todos, action) {
  switch (action.type) {
    case 'add':
      return [...todos, { id: Math.max(0, ...todos.map(t => t.id)) + 1, text: action.text, done: false }];
    case 'toggle':
      return todos.map(t => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'remove':
      return todos.filter(t => t.id !== action.id);
    default:
      return todos;
  }
}
`
} ];
