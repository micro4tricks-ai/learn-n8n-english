// Code exercise of JavaScript week 6 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `makeNumberer(prefix)` التي تعيد دالة، وكل استدعاء لها يعيد رقم الفاتورة التالي: `INV-001` ثم `INV-002`. ولكل مرقّم عدّاده الخاص.',
  'Write `makeNumberer(prefix)` returning a function that gives the next invoice number on each call: `INV-001`, then `INV-002`. Each numberer has its own counter.'),
starter: `function makeNumberer(prefix) {
  return function () {
    let count = 0;
    count++;
    return prefix + '-' + count;
  };
}
`,
check: { test: `const a = makeNumberer('INV'), b = makeNumberer('PO');
expect([a(), a()], ['INV-001', 'INV-002'], 'first numberer')
expect(b(), 'PO-001', 'its own counter')` },
hints: [B('ضع `let count = 0` خارج الدالة الداخلية حتى تتذكره (closure).', 'Put `let count = 0` outside the inner function so it is remembered (a closure).'), B('`String(count).padStart(3, \'0\')` تضيف الأصفار.', '`String(count).padStart(3, \'0\')` adds the zeros.')],
solution: `function makeNumberer(prefix) {
  let count = 0;
  return function () {
    count++;
    return prefix + '-' + String(count).padStart(3, '0');
  };
}
`
} ];
