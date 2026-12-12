// Code exercise of JavaScript week 33 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `buildQuery(filters)` التي تبني استعلاماً بمعاملات: `SELECT * FROM orders WHERE city = $1 AND status = $2` مع `values`. الأعمدة المسموحة `city` و`status` فقط، وغيرها يرمي خطأً. بلا فلاتر لا يوجد `WHERE`.',
  'Write `buildQuery(filters)` building a parameterised query: `SELECT * FROM orders WHERE city = $1 AND status = $2` with its `values`. Only the columns `city` and `status` are allowed; any other throws. With no filters there is no `WHERE`.'),
starter: `function buildQuery(filters) {
  const where = Object.entries(filters).map(([k, v]) => k + " = '" + v + "'");
  return { text: 'SELECT * FROM orders WHERE ' + where.join(' AND '), values: [] };
}
`,
check: { test: `expect(buildQuery({ city: 'Cairo', status: 'paid' }), { text: 'SELECT * FROM orders WHERE city = $1 AND status = $2', values: ['Cairo', 'paid'] }, 'two filters')
expect(buildQuery({}), { text: 'SELECT * FROM orders', values: [] }, 'no filters')
expect(buildQuery({ city: "x' OR 1=1 --" }).text, 'SELECT * FROM orders WHERE city = $1', 'values never enter the text')
let threw = false;
try { buildQuery({ 'id; DROP TABLE orders': 1 }); } catch { threw = true; }
assert(threw, 'an unknown column must throw')` },
hints: [B('القيم تذهب إلى `values`، وفي النص `$` ثم رقم الموضع.', 'Values go into `values`; the text holds `$` and the position number.'), B('أسماء الأعمدة لا تُمرَّر بمعاملات، فقارنها بقائمة مسموحة.', 'Column names cannot be parameters, so check them against an allow list.')],
solution: `function buildQuery(filters) {
  const allowed = ['city', 'status'];
  const values = [];
  const where = Object.entries(filters).map(([column, value]) => {
    if (!allowed.includes(column)) throw new Error('unknown column');
    values.push(value);
    return column + ' = $' + values.length;
  });
  return { text: 'SELECT * FROM orders' + (where.length ? ' WHERE ' + where.join(' AND ') : ''), values };
}
`
} ];
