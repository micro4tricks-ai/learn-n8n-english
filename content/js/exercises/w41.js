// Code exercise of JavaScript week 41 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب المولّد غير المتزامن `batches(source, size)`: يقرأ من `source` (مصفوفة أو مولّد غير متزامن) ويُخرج مصفوفات طولها `size`، والأخيرة قد تكون أقصر. لا تقرأ المصدر كله قبل إخراج أول دفعة.',
  'Write the async generator `batches(source, size)`: read from `source` (an array or async generator) and yield arrays of length `size`, the last possibly shorter. Do not read the whole source before yielding the first batch.'),
starter: `async function* batches(source, size) {
  for await (const item of source) yield [item];
}
`,
check: { test: `let read = 0;
async function* numbers() { for (let i = 1; i <= 5; i++) { read++; yield i; } }
const it = batches(numbers(), 2);
expect((await it.next()).value, [1, 2], 'first batch')
expect(read, 2, 'reads only what it needs')
expect((await it.next()).value, [3, 4])
expect((await it.next()).value, [5], 'the rest')
expect((await it.next()).done, true)
const all = [];
for await (const b of batches([], 3)) all.push(b);
expect(all, [], 'empty source')` },
hints: [B('اجمع العناصر في `batch`، وأخرجها بـ `yield` عندما يبلغ طولها `size`.', 'Gather items into `batch` and `yield` it when it reaches `size`.'), B('بعد الحلقة أخرج الباقي إن وُجد.', 'After the loop, yield what is left, if any.')],
solution: `async function* batches(source, size) {
  let batch = [];
  for await (const item of source) {
    batch.push(item);
    if (batch.length === size) {
      yield batch;
      batch = [];
    }
  }
  if (batch.length) yield batch;
}
`
} ];
