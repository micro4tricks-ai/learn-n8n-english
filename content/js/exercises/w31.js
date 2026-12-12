// Code exercise of JavaScript week 31 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `createStore(initial)` تعيد `get()` و`set(patch)` و`subscribe(fn)`. تدمج `set` التعديل في حالة جديدة ثم تستدعي كل المشتركين بها، وتعيد `subscribe` دالة تلغي الاشتراك.',
  'Write `createStore(initial)` returning `get()`, `set(patch)` and `subscribe(fn)`. `set` merges the patch into a new state and then calls every subscriber with it; `subscribe` returns a function that unsubscribes.'),
starter: `function createStore(initial) {
  let state = initial;
  return {
    get: () => state,
    set: patch => {},
    subscribe: fn => {},
  };
}
`,
check: { test: `const first = { count: 0, name: 'x' };
const store = createStore(first), seen = [];
const off = store.subscribe(s => seen.push(s.count));
store.set({ count: 1 });
expect(store.get(), { count: 1, name: 'x' }, 'merged')
expect(first.count, 0, 'the old state is not changed')
off();
store.set({ count: 2 });
expect(seen, [1], 'called once, then unsubscribed')` },
hints: [B('الحالة الجديدة: `state = { ...state, ...patch }`.', 'The new state: `state = { ...state, ...patch }`.'), B('احفظ المشتركين في `Set`، وتعيد `subscribe` دالة `() => listeners.delete(fn)`.', 'Keep subscribers in a `Set`; `subscribe` returns `() => listeners.delete(fn)`.')],
solution: `function createStore(initial) {
  let state = initial;
  const listeners = new Set();
  return {
    get: () => state,
    set: patch => {
      state = { ...state, ...patch };
      listeners.forEach(fn => fn(state));
    },
    subscribe: fn => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
`
} ];
