// Code exercise of JavaScript week 11 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('حاكِ `repeat(auto-fill, minmax(min, 1fr))` في Grid. اكتب `columns(width, min, gap)` التي تعيد `{ count, size }`: أكبر عدد أعمدة لا يقل عرض كل منها عن `min` مع فاصل `gap` بينها (عمود واحد على الأقل)، وعرض العمود بالبكسل.',
  'Imitate Grid’s `repeat(auto-fill, minmax(min, 1fr))`. Write `columns(width, min, gap)` returning `{ count, size }`: the most columns of at least `min` wide with `gap` between them (at least one), and the width of each in pixels.'),
starter: `function columns(width, min, gap) {
  const count = Math.floor(width / min);
  return { count: count, size: width / count };
}
`,
check: { test: `expect(columns(620, 200, 10), { count: 3, size: 200 }, 'exact fit')
expect(columns(619, 200, 10), { count: 2, size: 304.5 }, 'one pixel short')
expect(columns(150, 200, 10), { count: 1, size: 150 }, 'narrow screen')` },
hints: [B('بين `n` أعمدة يوجد `n - 1` فاصلاً، فالعدد `Math.floor((width + gap) / (min + gap))`.', '`n` columns have `n - 1` gaps, so the count is `Math.floor((width + gap) / (min + gap))`.'), B('العرض: `(width - gap * (count - 1)) / count`، واستخدم `Math.max(1, ...)`.', 'The size is `(width - gap * (count - 1)) / count`; use `Math.max(1, ...)`.')],
solution: `function columns(width, min, gap) {
  const count = Math.max(1, Math.floor((width + gap) / (min + gap)));
  return { count, size: (width - gap * (count - 1)) / count };
}
`
} ];
