// Code exercise of JavaScript week 13 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `mapLimit(items, limit, fn)`: تنفذ الدالة غير المتزامنة `fn` على كل العناصر، مع ما لا يزيد عن `limit` في الوقت نفسه، وتعيد النتائج بترتيب العناصر.',
  'Write `mapLimit(items, limit, fn)`: run the async `fn` on every item with at most `limit` at a time, and return the results in the order of the items.'),
starter: `async function mapLimit(items, limit, fn) {
  return Promise.all(items.map(fn));
}
`,
check: { test: `let active = 0, most = 0;
const slow = async n => { active++; most = Math.max(most, active); await new Promise(r => setTimeout(r, n)); active--; return n * 2; };
expect(await mapLimit([30, 5, 20, 1, 10], 2, slow), [60, 10, 40, 2, 20], 'results in order')
expect(most, 2, 'at most 2 at once, and really in parallel')
expect(await mapLimit([], 3, slow), [], 'empty')` },
hints: [B('شغّل `limit` «عمال»، وكل عامل يأخذ الفهرس التالي في حلقة `while`.', 'Start `limit` «workers», each taking the next index in a `while` loop.'), B('ضع النتيجة في `results[i]`، ثم `await Promise.all(workers)`.', 'Put each result in `results[i]`, then `await Promise.all(workers)`.')],
solution: `async function mapLimit(items, limit, fn) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}
`
} ];
