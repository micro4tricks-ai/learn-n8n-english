// Code exercise of JavaScript week 36 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `processQueue(jobs, handler, maxAttempts)`: عالج المهام بالترتيب، وأعد كل مهمة فاشلة حتى `maxAttempts` محاولات. أعد `{ done, dead }`: معرفات الناجحة، وقائمة الميتة `{ id, error }` برسالة آخر خطأ.',
  'Write `processQueue(jobs, handler, maxAttempts)`: handle the jobs in order, retrying a failing one up to `maxAttempts` attempts. Return `{ done, dead }`: the ids that succeeded, and a dead-letter list of `{ id, error }` with the last error message.'),
starter: `async function processQueue(jobs, handler, maxAttempts) {
  const done = [], dead = [];
  for (const job of jobs) {
    await handler(job);
    done.push(job.id);
  }
  return { done, dead };
}
`,
check: { test: `const tries = {};
const handler = async job => { tries[job.id] = (tries[job.id] || 0) + 1; if (tries[job.id] <= job.failures) throw new Error('fail ' + tries[job.id]); };
expect(await processQueue([{ id: 'a', failures: 0 }, { id: 'b', failures: 2 }, { id: 'c', failures: 9 }, { id: 'd', failures: 0 }], handler, 3),
  { done: ['a', 'b', 'd'], dead: [{ id: 'c', error: 'fail 3' }] }, 'result')
expect(tries, { a: 1, b: 3, c: 3, d: 1 }, 'attempts')` },
hints: [B('داخل حلقة المهام ضع حلقة للمحاولات فيها `try`.', 'Inside the job loop put an attempt loop with `try`.'), B('عند النجاح `break`، وعند فشل المحاولة الأخيرة أضف إلى `dead`.', '`break` on success; when the last attempt fails, add to `dead`.')],
solution: `async function processQueue(jobs, handler, maxAttempts) {
  const done = [], dead = [];
  for (const job of jobs) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await handler(job);
        done.push(job.id);
        break;
      } catch (e) {
        if (attempt === maxAttempts) dead.push({ id: job.id, error: e.message });
      }
    }
  }
  return { done, dead };
}
`
} ];
