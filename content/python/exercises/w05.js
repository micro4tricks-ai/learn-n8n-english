// Code exercise of Python week 5 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('احسب في القاموس `totals` مجموع مبالغ كل مدينة من قائمة الطلبات `orders`.',
  'In the dict `totals`, add up the amounts of each city in the list `orders`.'),
starter: `orders = [
    {"city": "Cairo", "amount": 100},
    {"city": "Giza", "amount": 50},
    {"city": "Cairo", "amount": 25},
]
totals = {}
`,
check: { test: `assert totals == {"Cairo": 125, "Giza": 50}, "totals = " + str(totals)` },
hints: [B('مرّ على الطلبات بحلقة `for`.', 'Loop over the orders with `for`.'), B('`totals.get(city, 0)` تعطيك المجموع الحالي أو صفراً.', '`totals.get(city, 0)` gives the current sum, or zero.')],
solution: `orders = [
    {"city": "Cairo", "amount": 100},
    {"city": "Giza", "amount": 50},
    {"city": "Cairo", "amount": 25},
]
totals = {}
for order in orders:
    city = order["city"]
    totals[city] = totals.get(city, 0) + order["amount"]
`
} ];
