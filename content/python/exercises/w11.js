// Code exercise of Python week 11 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `total_by_product(csv_text)`: تقرأ نص CSV أعمدته `product,qty,price` وتعيد قاموساً فيه مجموع (الكمية × السعر) لكل منتج.',
  'Write `total_by_product(csv_text)`: read CSV text with the columns `product,qty,price` and return a dict with the sum of qty × price for each product.'),
starter: `import csv, io

def total_by_product(csv_text):
    return {}
`,
check: { test: `_t = "product,qty,price\\npen,2,5\\nbook,1,40\\npen,3,5\\n"
assert total_by_product(_t) == {"pen": 25, "book": 40}, "pen 25, book 40"
assert total_by_product("product,qty,price\\n") == {}, "header only"` },
hints: [B('`csv.DictReader(io.StringIO(csv_text))` يعطيك كل صف قاموساً.', '`csv.DictReader(io.StringIO(csv_text))` gives each row as a dict.'), B('كل القيم نصوص: حوّلها بـ `float` قبل الضرب.', 'Every value is text: convert with `float` before multiplying.')],
solution: `import csv, io

def total_by_product(csv_text):
    totals = {}
    for row in csv.DictReader(io.StringIO(csv_text)):
        name = row["product"]
        totals[name] = totals.get(name, 0) + float(row["qty"]) * float(row["price"])
    return totals
`
} ];
