// Python week 24 — at work for others: a Python program in Docker, several services with compose, HTTPS and a release that goes back by itself, GitHub Actions, offers and hand-over, and the project of the first six months.
// Written to the full standard (docs/CONTENT.md); the days live in ./w24/. Checked 2026-12-30 with Docker 29.10.1, Compose 5.8.1, python:3.14-slim, n8n 2.42.5 and Caddy 2.10 on our own computer; no server was rented and nothing was pushed to a registry, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('النشر ومشروع الأشهر الستة', 'Deployment, and the project of six months'),
  goal: B('تضع برنامجك عند غيرك: صورة Docker، وخدمات تعمل معاً، وHTTPS، ونشر يعود وحده، وفحوص عند كل رفع، وتسليم واضح. ثم تجمع ستة أشهر في مشروع واحد.',
    'You bring your program to others: a Docker image, services that work together, HTTPS, a release that goes back by itself, checks at each push, and a clear hand-over. Then you put six months into one project.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w24/d' + n))
};
