// n8n week 46 — running an automation agency: maintenance plans, the SLA, documentation per client, the
// delivery process, and the agency's numbers.
// Written to the full standard (docs/CONTENT.md); the days live in ./w46/.
// HONESTY NOTE. This week is about work with people; nothing in it measures a product beyond what its drills
// and project run on a real n8n. NO market price, "healthy" margin or utilisation, standard reply time,
// typical overrun or renewal rate is given: the old version of the week quoted such ranges, we could not
// find a source we trust, and they were removed; the lessons say so. Every amount is an example of
// arithmetic and every scene is invented. Not legal, tax or financial advice: contracts go to a lawyer,
// numbers to an accountant. The tasks' rhythm, the grades, the eight pages, the six stages with their exit
// conditions, ten calm days, the invoice steps and the support desk's rules are this week's DESIGN, built on
// weeks 22, 24, 28, 38, 40, 42 and 43. Week 24 taught one project's handover and support; this week keeps
// many clients alive for years and does not repeat it.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('إدارة وكالة أتمتة: الصيانة والـ SLA والتوثيق', 'Running an automation agency: maintenance, SLAs and documentation'),
  goal: B('تحوّل مشاريع متفرقة إلى عمل يستمر: باقة صيانة من مهام تُعدّ، ووعد بالرد تستطيع أن تفي به، وملف يخدم منه أي زميل أي عميل، وتسليم بالمراحل نفسها كل مرة، وأرقام تراها كل أسبوع.',
    'Turn scattered projects into work that lasts: a maintenance plan of counted tasks, a promise to reply that you can keep, a file from which any colleague serves any client, delivery by the same stages each time, and numbers you see each week.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w46/' + d)]; return require('./w46/' + d); })
};
