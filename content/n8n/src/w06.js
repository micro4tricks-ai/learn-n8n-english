// n8n week 6 — APIs and authentication: from the docs to the request, API keys and credentials, OAuth2, errors and
// rate limits, body types and pagination. Written to the full standard (docs/CONTENT.md); the days live in ./w06/.
// Checked on n8n 2.42.5 against jsonplaceholder.typicode.com and httpbin.org.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('الـ APIs والمصادقة: API keys وOAuth2', 'APIs and authentication: API keys and OAuth2'),
  goal: B('تربط أي API ليس له عقدة جاهزة: تقرأ وثائقه، وتحفظ مفتاحه في credential من النوع الصحيح، وتفهم OAuth2، وتتعامل مع الأخطاء وحدود الطلبات، وترسل أي نوع body، وتجلب القوائم الطويلة صفحة بعد صفحة.',
    'Connect any API that has no ready node: read its docs, keep its key in the right kind of credential, understand OAuth2, handle errors and rate limits, send any kind of body, and fetch long lists page after page.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w06/' + d + '.js'); delete require.cache[f]; return require(f); })
};
