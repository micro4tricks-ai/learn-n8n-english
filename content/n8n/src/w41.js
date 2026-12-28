// n8n week 41 — security in depth (the start of month 11): the threat model, secrets, identity and
// permissions, hardening the application, the server and auditing.
// Written to the full standard (docs/CONTENT.md); the days live in ./w41/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 on one PC on an ISOLATED local
// n8n 2.42.5 (its own data folder, port 5699, stopped afterwards), with NO owner account created and NO
// download. RUN FOR REAL: what an unsigned visitor gets (/rest/workflows 401; /rest/settings public, with
// showSetupOnFirstLoad true on an instance that has no owner, passwordMinLength 8, authCookie.secure true,
// single sign-on off); five things closed by default in a workflow (require('fs') and require('crypto')
// in a Code node, $env, the process object, the Execute Command node, reading a system file) and the ONE
// environment variable that opened each; the master key's file (.n8n/config: 56 bytes of plain JSON), a
// key mismatch refusing to start, N8N_ENCRYPTION_KEY_FILE, and a Code node reading that file once the fs
// lock was open; a webhook with Header Auth (403 with the same text for a missing and a wrong header, 200
// for the right one); the replies to a wrong method and an unknown path (they carry a stack trace or a
// hint); a signed webhook checked on the raw bytes with the Raw Body option and the Crypto node (the same
// bytes match, a changed amount does not, one added space does not); the payload limit (15 MB accepted,
// 17 MB refused); what a Code node can call; the editor page's security headers. NOT RUN, and each lesson
// says so: anything that needs an account or a licence (roles, projects and role-based access, two-factor
// set-up, single sign-on, external secret stores, audit-log and log-streaming events), Basic and JWT
// webhook authentication, a reverse proxy with TLS, limits and error pages, a firewall, a scan from
// outside, community packages, a penetration test, a real attack. Day 3 (identity and permissions) is
// almost wholly from n8n's documentation and says so in its first line. The risk ranking, the secret
// scanner, the access review, the webhook gate, the posture report and the project's exposure gate are
// this week's DESIGN, tried on a real n8n with fixed cases. Week 22 secured the instance with a list;
// this week builds the model behind the list.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('الأمن بعمق: الأسرار والصلاحيات والتدقيق', 'Security in depth: secrets, access and audit'),
  goal: B('تحمي n8n على أنه حلقة مفاتيح العميل: تكتب نموذج التهديد، وتعرف أين يعيش كل سر ومن يقرؤه، وتجعل كل واحد يصل إلى ما يخصه فقط، وتغلق الـ Webhooks والكود والعقد، وتنظر إلى نسختك من الخارج وتعرف من غيّر ماذا.',
    'Guard n8n as the client’s key ring: write the threat model, know where every secret lives and who reads it, make each reach only what concerns them, close the Webhooks, the code and the nodes, and look at your instance from outside, knowing who changed what.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w41/' + d)]; return require('./w41/' + d); })
};
