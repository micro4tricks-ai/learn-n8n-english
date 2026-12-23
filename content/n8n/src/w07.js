// n8n week 7 — webhooks and building small APIs: designing routes and one reply shape, validation and status codes,
// keys and HMAC signatures, receiving service events once, and testing and documenting. Written to the full
// standard (docs/CONTENT.md); the days live in ./w07/. Checked against n8n 2.42.5 (node definitions and webhook code).
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('الـ Webhooks وبناء APIs صغيرة', 'Webhooks and building small APIs'),
  goal: B('تبني API صغيراً بـ n8n بمسارات واضحة، وتتحقق من المدخلات وترد بأخطاء مفهومة وأرقام حالة صحيحة، وتحميه بمفتاح أو توقيع، وتستقبل webhooks من الخدمات دون تكرار، وتختبره وتوثّقه.',
    'Build a small API with n8n with clear routes, validate input and answer with understandable errors and the right status codes, protect it with a key or a signature, receive webhooks from services without duplicates, and test and document it.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w07/' + d + '.js'); delete require.cache[f]; return require(f); })
};
