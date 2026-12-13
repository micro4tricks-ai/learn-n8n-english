// Code exercise of n8n week 10 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('نظّف أرقام الهواتف. لكل عنصر أضف `mobile` بالشكل `+201XXXXXXXXX` إذا كان `phone` رقماً مصرياً محمولاً بعد حذف كل ما ليس رقماً (يبدأ بـ `01` أو `201` أو `00201`)، وإلا `null`.',
  'Clean phone numbers. To every item add `mobile` as `+201XXXXXXXXX` when `phone`, with every non-digit removed, is an Egyptian mobile (starting `01`, `201` or `00201`), otherwise `null`.'),
starter: `return $input.all().map(item => ({ json: { ...item.json, mobile: item.json.phone } }));
`,
input: [{ json: { phone: '010 1234-5678' } }, { json: { phone: '+20 112 345 6789' } }, { json: { phone: '00201234567890' } }, { json: { phone: '0223456789' } }],
check: { test: `expect(result.map(i => i.json.mobile), ['+201012345678', '+201123456789', '+201234567890', null], 'mobile')
expect(result[0].json.phone, '010 1234-5678', 'keep the original')` },
hints: [B('احذف غير الأرقام: `phone.replace(/\\D/g, \'\')`.', 'Remove non-digits: `phone.replace(/\\D/g, \'\')`.'), B('النمط: `/^(?:0|20|0020)(1[0125]\\d{8})$/`.', 'The pattern: `/^(?:0|20|0020)(1[0125]\\d{8})$/`.')],
solution: `return $input.all().map(item => {
  const digits = String(item.json.phone).replace(/\\D/g, '');
  const match = digits.match(/^(?:0|20|0020)(1[0125]\\d{8})$/);
  return { json: { ...item.json, mobile: match ? '+20' + match[1] : null } };
});
`
} ];
