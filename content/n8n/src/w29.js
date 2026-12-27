// n8n week 29 — CRMs and sales systems (the start of month 8): the CRM data model, capturing leads, scoring
// and assignment, pipeline automation, syncing and reporting.
// Written to the full standard (docs/CONTENT.md); the days live in ./w29/.
// HONESTY NOTE: no CRM account was used in preparing this week (creating one needs the owner). What was run
// for real on 2026-12-27: a small CRM model on postgres:16 (a unique index on lower(email) with an upsert, a
// keeping upsert with COALESCE, a company created once, foreign keys and a CHECK on the stages, a one-statement
// round robin, a guarded stage move written with its history, the quiet-deals query, the funnel and the win
// rate with and without NULLIF, a last-write-wins guard), and n8n 2.42.5's own descriptions of the HubSpot,
// Pipedrive, Salesforce and Zoho nodes and triggers (their resources, operations and events). NOT run: any
// call to a real CRM, its stage ids, its payloads, its rate limits. Each lesson says so and sends the learner
// to their CRM's documentation.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('أنظمة الـ CRM والمبيعات', 'CRMs and sales systems'),
  goal: B('تبني نظام مبيعات مؤتمتاً حول CRM: تلتقط الـ leads من كل مكان، وتنظّفها، وتقيّمها بأسباب، وتسندها بعدل، وتتابع الصفقات فلا تُنسى واحدة، وتزامن وتقدّم أرقاماً صادقة.',
    'Build an automated sales system around a CRM: capture leads from everywhere, clean them, score them with reasons, assign them fairly, follow the deals so none is forgotten, and sync and present honest numbers.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w29/' + d + '.js'); delete require.cache[f]; return require(f); })
};
