// Code exercise of JavaScript week 25 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في TypeScript تضيّق النوع قبل استعماله. اكتب `describe(value)`: للنص `text:` ثم النص، وللرقم المحدود `number:` ثم الرقم بمنزلتين، وللمصفوفة `list:` ثم طولها، و`empty` لـ `null` و`undefined`، و`unknown` لما سوى ذلك (ومنه `NaN`).',
  'In TypeScript you narrow a type before using it. Write `describe(value)`: `text:` and the string; `number:` and a finite number with 2 decimals; `list:` and the length of an array; `empty` for `null` and `undefined`; `unknown` for anything else (including `NaN`).'),
starter: `function describe(value) {
  return typeof value + ':' + value;
}
`,
check: { test: `expect(describe('hi'), 'text:hi', 'string')
expect(describe(3), 'number:3.00', 'number')
expect(describe([1, 2]), 'list:2', 'array')
expect([describe(null), describe(undefined)], ['empty', 'empty'], 'empty')
expect([describe(NaN), describe({}), describe(true)], ['unknown', 'unknown', 'unknown'], 'others')` },
hints: [B('ابدأ بـ `value == null` لأنها تشمل `undefined` أيضاً.', 'Start with `value == null`, which covers `undefined` too.'), B('`Array.isArray` للمصفوفات، و`Number.isFinite` للأرقام المحدودة.', '`Array.isArray` for arrays, `Number.isFinite` for finite numbers.')],
solution: `function describe(value) {
  if (value == null) return 'empty';
  if (typeof value === 'string') return 'text:' + value;
  if (Number.isFinite(value)) return 'number:' + value.toFixed(2);
  if (Array.isArray(value)) return 'list:' + value.length;
  return 'unknown';
}
`
} ];
