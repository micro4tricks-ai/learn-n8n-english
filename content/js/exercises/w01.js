// Code exercise of JavaScript week 1 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('السعر والكمية وصلا من نموذج كنصوص. اجعل `total` يساوي حاصل ضربهما كرقم، ثم اطبع بالضبط: `Total: 360`.',
  'The price and the quantity arrived from a form as text. Make `total` their product as a number, then print exactly: `Total: 360`.'),
starter: `const priceText = '120';
const qtyText = '3';
const total = priceText + qtyText;
console.log('Total: ' + total);
`,
check: { test: `expect(total, 360, 'total')
assert(typeof total === 'number', 'total should be a number')` },
hints: [B('الرمز `+` مع النصوص يلصقها ببعضها ولا يجمعها.', 'With text, `+` glues the strings instead of adding.'), B('حوّل كل قيمة بـ `Number(...)` قبل الضرب.', 'Convert each value with `Number(...)` before multiplying.')],
solution: `const priceText = '120';
const qtyText = '3';
const total = Number(priceText) * Number(qtyText);
console.log('Total: ' + total);
`
} ];
