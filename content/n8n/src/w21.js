// n8n week 21 — Docker and a VPS (the start of month 6): Cloud or self-hosted, Docker basics, docker compose,
// preparing the server, a reverse proxy and HTTPS. Written to the full standard (docs/CONTENT.md); the days
// live in ./w21/.
// Run for real on 2026-12-27 with Docker 29.10.1 and the official image: one container with and without a
// volume, the tag latest (n8n 3.7.6) against the pinned 2.42.5, a busy port, the time zone variables, a key
// differing from the volume's; a compose project of n8n 2.42.5 + postgres:16 (names, health order, 148 tables,
// down against down -v, the restart policy, readiness with the database away); and Caddy 2.10 in front of it
// with the site name localhost (a 308 redirect, a local certificate curl refused, Via: 1.1 Caddy, no direct
// port, the address n8n printed after WEBHOOK_URL). NOT run: a rented server (day 4 follows the documentation
// of Ubuntu, OpenSSH, ufw and Docker), a real domain with a public certificate, and postgres:17. Each of these
// says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('متقدم', 'Advanced'),
  title: B('Docker والـ VPS', 'Docker and a VPS'),
  goal: B('تشغّل n8n للإنتاج على خادم تملكه: تقرر بين Cloud وself-hosted بأسباب مكتوبة، وتشغّله في Docker بنسخة محددة وبيانات محفوظة، وتجمعه مع Postgres في ملف compose واحد، وتجهّز خادماً آمناً، وتضعه خلف HTTPS وتتحقق من الخارج.',
    'Run n8n for production on a server you own: decide between Cloud and self-hosted with written reasons, run it in Docker with a fixed version and kept data, join it with Postgres in one compose file, prepare a secure server, and put it behind HTTPS, verifying from outside.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w21/' + d + '.js'); delete require.cache[f]; return require(f); })
};
