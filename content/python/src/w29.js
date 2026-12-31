// Python week 29 — tables beyond the basics: what pandas does silently, tables of different shapes, time windows and cohorts, speed and memory, Polars and DuckDB, and a report of a year with three engines.
// Written to the full standard (docs/CONTENT.md); the days live in ./w29/. Checked 2026-12-30 with pandas 3.0.6, Polars 2.2.0 and DuckDB 2.0.1 here, pandas 3.0.2 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('محترف', 'Professional'),
  title: B('جداول كبيرة وأسئلة صعبة: pandas وPolars وDuckDB', 'Large tables and hard questions: pandas, Polars and DuckDB'),
  goal: B('تعرف ما تفعله pandas بصمت، وتجمع جداول بأشكال مختلفة، وتجيب عن أسئلة الزمن، وتسرّع تقريراً بالقياس، وتنقله إلى أداة أخرى وأنت تثبت أن الأرقام لم تتغير.',
    'You know what pandas does silently, bring tables of different shapes together, answer the questions of time, make a report faster by measuring, and move it to another tool while proving that the numbers stay the same.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w29/d' + n))
};
