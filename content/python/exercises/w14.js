// Code exercise of Python week 14 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `html_table(rows)` التي تحوّل قائمة صفوف إلى جدول HTML بهذا الشكل بلا مسافات: `<table><tr><td>a</td></tr></table>`. نظّف كل قيمة حتى لا تصير وسوماً (مثلاً `<` تصبح `&lt;`).',
  'Write `html_table(rows)` that turns a list of rows into an HTML table written without spaces: `<table><tr><td>a</td></tr></table>`. Escape every value so it cannot become a tag (`<` becomes `&lt;`).'),
starter: `import html

def html_table(rows):
    return "<table></table>"
`,
check: { test: `assert html_table([["a", 1]]) == "<table><tr><td>a</td><td>1</td></tr></table>", "one row"
assert html_table([["<b>"], ["x & y"]]) == "<table><tr><td>&lt;b&gt;</td></tr><tr><td>x &amp; y</td></tr></table>", "escaping"
assert html_table([]) == "<table></table>", "empty"` },
hints: [B('الدالة `html.escape` تنظّف النص، لكنها تحتاج نصاً: `str(value)`.', '`html.escape` cleans the text, but it needs a string: `str(value)`.'), B('ابنِ كل صف بـ `"".join(...)` ثم ضع الصفوف داخل `<table>`.', 'Build each row with `"".join(...)`, then wrap the rows in `<table>`.')],
solution: `import html

def html_table(rows):
    body = ""
    for row in rows:
        cells = "".join("<td>" + html.escape(str(value)) + "</td>" for value in row)
        body += "<tr>" + cells + "</tr>"
    return "<table>" + body + "</table>"
`
} ];
