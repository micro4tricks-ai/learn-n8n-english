// Code exercise of JavaScript week 38 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('تحقق من وسائط أداة MCP. اكتب `checkArgs(schema, args)` حيث `schema` فيه `properties` (اسم ونوع `string` أو `number` أو `boolean`) و`required`. أعد قائمة أخطاء بالترتيب: `missing X` لكل مطلوب غائب، ثم لكل وسيط `unknown X` أو `X must be TYPE`.',
  'Check the arguments of an MCP tool. Write `checkArgs(schema, args)` where `schema` has `properties` (name and type `string`, `number` or `boolean`) and `required`. Return a list of errors in order: `missing X` for each absent required one, then for each argument `unknown X` or `X must be TYPE`.'),
starter: `function checkArgs(schema, args) {
  return [];
}
`,
check: { test: `const schema = { properties: { city: { type: 'string' }, days: { type: 'number' }, metric: { type: 'boolean' } }, required: ['city', 'days'] };
expect(checkArgs(schema, { city: 'Cairo', days: 3 }), [], 'valid')
expect(checkArgs(schema, {}), ['missing city', 'missing days'], 'missing')
expect(checkArgs(schema, { city: 5, days: 3, x: 1 }), ['city must be string', 'unknown x'], 'wrong and unknown')
expect(checkArgs(schema, { city: 'a', days: 0, metric: 'no' }), ['metric must be boolean'], 'zero is present')` },
hints: [B('الغياب يُفحص بـ `!(name in args)` لا بقيمة خاطئة.', 'Check absence with `!(name in args)`, not by falsiness.'), B('`typeof value` يعطي `string` أو `number` أو `boolean`.', '`typeof value` gives `string`, `number` or `boolean`.')],
solution: `function checkArgs(schema, args) {
  const errors = schema.required.filter(name => !(name in args)).map(name => 'missing ' + name);
  for (const [name, value] of Object.entries(args)) {
    const prop = schema.properties[name];
    if (!prop) errors.push('unknown ' + name);
    else if (typeof value !== prop.type) errors.push(name + ' must be ' + prop.type);
  }
  return errors;
}
`
} ];
