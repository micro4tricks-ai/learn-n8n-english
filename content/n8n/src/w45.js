// n8n week 45 — selling automation: discovery and return, packaged offers, the pipeline, calls and
// objections, enterprise deals.
// Written to the full standard (docs/CONTENT.md); the days live in ./w45/.
// HONESTY NOTE. This week is about work with people; nothing in it measures a product beyond what its drills
// and project run on a real n8n. NO market price, success rate, income, "usual" duration or client story
// presented as real is given: we have no source for one, and the lessons say so. Every amount is an example
// of arithmetic; every scene is invented. Two outside facts were read on 2026-12-28 on their owners' pages:
// what n8n's licence lets you sell (the Community license page and its License FAQ; an engineer's reading,
// not legal advice, and the page may change), and the size of the Cloud Security Alliance's matrix (207
// control objectives, 17 domains). Nothing here is legal, tax or financial advice. The careful case (half
// of the hours), the scoring table, five days and two follow-ups, "about twenty cases" and the deal desk's
// order are this week's DESIGN. Week 24 taught the first client, hourly and fixed prices, the contract's
// checklist and the handover; week 29 built the CRM: this week builds on both and does not repeat them.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('بيع الأتمتة: الاكتشاف والتسعير والعروض', 'Selling automation: discovery, pricing and proposals'),
  goal: B('تبيع الأتمتة بصدق: تقيس قبل أن تعد، وتعرض باقة لها حدود، وتدير كل فرصة بخطوة تالية، وتسأل أكثر مما تتكلم، وتجيب شركة كبيرة بأدلة. وكل رقم في عرضك تستطيع أن تثبته.',
    'Sell automation honestly: measure before you promise, offer a package with limits, run each opportunity with a next step, ask more than you talk, and answer a large company with proofs. Every number in your offer being one you can prove.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w45/' + d)]; return require('./w45/' + d); })
};
