// Code exercise of Python week 6 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `final_price(price, discount=0, tax=0.14)`: تطرح نسبة الخصم من السعر، ثم تضيف الضريبة، وتعيد الناتج مقرباً إلى منزلتين.',
  'Write `final_price(price, discount=0, tax=0.14)`: take the discount rate off the price, then add the tax, and return the result rounded to 2 places.'),
starter: `def final_price(price, discount=0, tax=0.14):
    pass
`,
check: { test: `assert final_price(100) == 114.0, "final_price(100) -> 114.0"
assert final_price(200, discount=0.1) == 205.2, "final_price(200, discount=0.1) -> 205.2"
assert final_price(80, 0.5, 0) == 40.0, "final_price(80, 0.5, 0) -> 40.0"` },
hints: [B('بعد الخصم يكون السعر `price * (1 - discount)`.', 'After the discount the price is `price * (1 - discount)`.'), B('استخدم `return` مع `round(value, 2)`.', 'Use `return` with `round(value, 2)`.')],
solution: `def final_price(price, discount=0, tax=0.14):
    after = price * (1 - discount)
    return round(after * (1 + tax), 2)
`
} ];
