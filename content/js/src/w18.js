// JavaScript week 18 — HTTP servers and webhooks: a server without any package, Express, checking what comes in, signed events, and a server that stands in front of people.
// Written to the full standard (docs/CONTENT.md); the days live in ./w18/. Checked 2027-01-02 in Node 24 on Windows 11 with Express 5.1.0; the proxy with Caddy 2.10 in a container.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('خوادم HTTP والـ Webhooks بـ Express', 'HTTP servers and webhooks with Express'),
  goal: B('تنتقل إلى الجهة الأخرى: أنت الآن من يجيب. تبني خادماً يفهم الطلب ويفحصه، ويجيب برقم صادق، ويصدّق الأحداث الموقّعة وحدها، ولا يعمل الشيء مرتين، ويقف أمام الناس خلف بواب. والمشروع بوابة طلبات لا تفقد طلباً أجابت عنه، حتى إن قُتلت في الوسط.',
    'You move to the other side: now you are the one who answers. You build a server that understands a request and checks it, answers with an honest status, believes only signed events, does nothing twice, and stands in front of people behind a doorkeeper. The project is a gateway for orders that never loses an order it has answered, even when it is killed in the middle.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w18/d' + n))
};
