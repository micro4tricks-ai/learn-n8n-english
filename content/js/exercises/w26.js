// Code exercise of JavaScript week 26 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة العامة `groupBy(items, keyOf)` التي تعيد `Map` من المفتاح إلى مصفوفة عناصره بترتيبها. يعمل المفتاح من أي نوع (رقم أو منطقي).',
  'Write the generic `groupBy(items, keyOf)` returning a `Map` from each key to the array of its items, in order. A key of any type works (a number, a boolean).'),
starter: `function groupBy(items, keyOf) {
  return new Map();
}
`,
check: { test: `const g = groupBy([1, 2, 3, 4, 5], n => n % 2 === 0);
assert(g instanceof Map, 'return a Map')
expect([...g], [[false, [1, 3, 5]], [true, [2, 4]]], 'groups')
expect([...groupBy(['aa', 'b', 'cc'], s => s.length)], [[2, ['aa', 'cc']], [1, ['b']]], 'number keys')` },
hints: [B('`map.has(key)` ثم `map.set(key, [])` عند الغياب.', '`map.has(key)`, and `map.set(key, [])` when missing.'), B('بعدها `map.get(key).push(item)`.', 'Then `map.get(key).push(item)`.')],
solution: `function groupBy(items, keyOf) {
  const map = new Map();
  for (const item of items) {
    const key = keyOf(item);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  return map;
}
`
} ];
