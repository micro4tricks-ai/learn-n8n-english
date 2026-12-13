// Code exercise of JavaScript week 23 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('ينتظر Playwright حتى يتحقق الشرط. اكتب `waitFor(check, timeout, interval)`: تستدعي `check` (قد تكون غير متزامنة) كل `interval` ملي ثانية حتى تعيد قيمة صادقة فتعيدها، وترمي `Error` رسالتها `timeout` بعد `timeout` ملي ثانية.',
  'Playwright waits until a condition holds. Write `waitFor(check, timeout, interval)`: call `check` (it may be async) every `interval` milliseconds until it returns a truthy value and return it, and throw an `Error` with the message `timeout` after `timeout` milliseconds.'),
starter: `async function waitFor(check, timeout, interval) {
  return check();
}
`,
check: { test: `let n = 0;
expect(await waitFor(async () => (++n === 3 ? 'ready' : null), 1000, 5), 'ready', 'third try')
expect(n, 3, 'stops when ready')
let message = 'no error';
try { await waitFor(() => false, 40, 5); } catch (e) { message = e.message; }
expect(message, 'timeout')` },
hints: [B('احسب الموعد النهائي: `const end = Date.now() + timeout`.', 'Work out the deadline: `const end = Date.now() + timeout`.'), B('حلقة `while`، وبين المحاولات `await new Promise(r => setTimeout(r, interval))`.', 'A `while` loop, with `await new Promise(r => setTimeout(r, interval))` between tries.')],
solution: `async function waitFor(check, timeout, interval) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await check();
    if (value) return value;
    await new Promise(r => setTimeout(r, interval));
  }
  throw new Error('timeout');
}
`
} ];
