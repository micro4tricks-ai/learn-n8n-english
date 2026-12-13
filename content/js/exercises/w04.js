// Code exercise of JavaScript week 4 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('من المصفوفة `scores` أنشئ `passed` بالدرجات التي لا تقل عن 50، مرتبة من الأكبر إلى الأصغر، دون تغيير `scores`.',
  'From the array `scores`, make `passed` with the scores of 50 or more, sorted from high to low, without changing `scores`.'),
starter: `const scores = [72, 45, 100, 50, 9, 66];
const passed = scores.sort();
`,
check: { test: `expect(passed, [100, 72, 66, 50], 'passed')
expect(scores, [72, 45, 100, 50, 9, 66], 'scores must stay unchanged')` },
hints: [B('`sort()` بلا دالة يقارن كنصوص ويغيّر المصفوفة نفسها.', '`sort()` with no function compares as text and changes the array itself.'), B('`filter` تعيد مصفوفة جديدة، فرتّبها بـ `sort((a, b) => b - a)`.', '`filter` returns a new array; sort that with `sort((a, b) => b - a)`.')],
solution: `const scores = [72, 45, 100, 50, 9, 66];
const passed = scores.filter(s => s >= 50).sort((a, b) => b - a);
`
} ];
