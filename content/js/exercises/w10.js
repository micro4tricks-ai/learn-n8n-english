// Code exercise of JavaScript week 10 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('احسب أولوية محدد CSS بسيط. اكتب `specificity(selector)` التي تعيد `[ids, classes, elements]` لمحدد مكوّن من عناصر و`.class` و`#id` تفصلها مسافات أو متلاصقة، مثل `ul#menu li.item a`.',
  'Work out the specificity of a simple CSS selector. Write `specificity(selector)` returning `[ids, classes, elements]` for a selector made of elements, `.class` and `#id`, joined or separated by spaces, such as `ul#menu li.item a`.'),
starter: `function specificity(selector) {
  return [0, 0, 0];
}
`,
check: { test: `expect(specificity('p'), [0, 0, 1], 'element')
expect(specificity('.card'), [0, 1, 0], 'class')
expect(specificity('ul#menu li.item a'), [1, 1, 3], 'mixed')
expect(specificity('#a #b .c.d'), [2, 2, 0], 'ids and classes')
expect(specificity('h1.big-title'), [0, 1, 1], 'digits and dashes')` },
hints: [B('`selector.match(/#[\\w-]+/g) || []` يعطي كل المعرفات.', '`selector.match(/#[\\w-]+/g) || []` gives all the ids.'), B('بعد حذف المعرفات والأصناف بـ `replace` تبقى أسماء العناصر فقط.', 'After removing ids and classes with `replace`, only element names are left.')],
solution: `function specificity(selector) {
  const count = re => (selector.match(re) || []).length;
  const rest = selector.replace(/[#.][\\w-]+/g, ' ');
  return [count(/#[\\w-]+/g), count(/\\.[\\w-]+/g), rest.split(' ').filter(Boolean).length];
}
`
} ];
