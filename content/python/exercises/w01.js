// Code exercise of Python week 1 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('لديك سعر القطعة في `price` والكمية في `qty`. احسب الإجمالي في متغير اسمه `total`، ثم اطبع سطراً واحداً بالضبط: `Total: 360`.',
  'You have the unit price in `price` and the quantity in `qty`. Put the total in a variable called `total`, then print exactly one line: `Total: 360`.'),
starter: `price = 120
qty = 3
total = 0
`,
check: { test: `assert total == price * qty, "total should be price * qty"` },
hints: [B('الضرب في بايثون يُكتب بالرمز `*`.', 'Multiplication in Python is written `*`.'), B('للطباعة: `print("Total:", total)`.', 'To print: `print("Total:", total)`.')],
solution: `price = 120
qty = 3
total = price * qty
print("Total:", total)
`
} ];
