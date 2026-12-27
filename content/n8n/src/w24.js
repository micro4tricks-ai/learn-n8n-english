// n8n week 24 — freelancing and the capstone project (the end of month 6): the portfolio, finding clients and
// proposals, pricing and contracts, handover and support, the capstone project. Written to the full standard
// (docs/CONTENT.md); the days live in ./w24/.
// This week is about work with people. Nothing in it is a measurement of a product beyond what its drills and
// the capstone check run on a real n8n. No market price, income figure, success rate or client review is given
// or invented: every number is the learner's own or an example of arithmetic that says so; the contract part
// is a list to review with someone qualified, not legal advice; a progress record on this site is called a
// training record, never an accredited certificate.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('متقدم', 'Advanced'),
  title: B('العمل الحر ومشروع التخرج', 'Freelancing and the capstone project'),
  goal: B('تحوّل ما تعلمته إلى عمل مع الناس بصدق: تعرض عملك بدراسات حالة لا تدّعي ما لا يُثبت، وتفهم المشكلة قبل أن تعرض، وتسعّر من تقدير مكتوب، وتسلّم ما يعيش به العميل من دونك، وتبني مشروعاً نهائياً من brief إلى تسليم.',
    'Turn what you learnt into work with people, honestly: show your work with case studies claiming nothing that cannot be proved, understand the problem before proposing, price from a written estimate, hand over what the client lives with without you, and build a capstone from a brief to a handover.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w24/' + d + '.js'); delete require.cache[f]; return require(f); })
};
