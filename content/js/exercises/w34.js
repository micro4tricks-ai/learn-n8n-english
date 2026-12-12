// Code exercise of JavaScript week 34 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('احمِ تسجيل الدخول من التخمين. اكتب `createLimiter(max, windowMs)` تعيد دالة `allow(key, now)`: تسمح بما لا يزيد على `max` محاولة لكل مفتاح خلال آخر `windowMs`. المحاولة المرفوضة لا تُحسب.',
  'Protect sign-in from guessing. Write `createLimiter(max, windowMs)` returning `allow(key, now)`: at most `max` attempts per key within the last `windowMs`. A refused attempt is not counted.'),
starter: `function createLimiter(max, windowMs) {
  return function allow(key, now) {
    return true;
  };
}
`,
check: { test: `const allow = createLimiter(3, 1000);
expect([0, 100, 200, 300].map(t => allow('a', t)), [true, true, true, false], 'the fourth is refused')
expect(allow('b', 300), true, 'keys are separate')
expect(allow('a', 999), false, 'still inside the window')
expect(allow('a', 1001), true, 'the first attempt has left the window')
expect(allow('a', 1002), false, 'full again')` },
hints: [B('احتفظ بـ `Map` من المفتاح إلى أوقات المحاولات المقبولة.', 'Keep a `Map` from key to the times of accepted attempts.'), B('قبل القرار احذف الأوقات القديمة: `filter(t => now - t < windowMs)`.', 'Before deciding, drop old times: `filter(t => now - t < windowMs)`.')],
solution: `function createLimiter(max, windowMs) {
  const hits = new Map();
  return function allow(key, now) {
    const recent = (hits.get(key) || []).filter(t => now - t < windowMs);
    const ok = recent.length < max;
    if (ok) recent.push(now);
    hits.set(key, recent);
    return ok;
  };
}
`
} ];
