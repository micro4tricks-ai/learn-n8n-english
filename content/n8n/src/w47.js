// n8n week 47 — leading, teaching and templates: standards and review, teaching the client's people, the
// template library, governance, the community and your name.
// Written to the full standard (docs/CONTENT.md); the days live in ./w47/.
// HONESTY NOTE. This week is about work with people; nothing in it measures a product beyond what its drills
// and project run on a real n8n. No study, no "people remember X %", no number of followers or clients is
// quoted: we have no source for one, and the lessons say so. Read on 2026-12-28 in n8n's own pages: the
// rules of the template library (creator account, one template at a time for new creators, notes, testing on
// a clean import), "Convert to sub-workflow", which plans have team projects and roles, the License FAQ on
// workshops, and the repository's contributing guide. These pages change: the lessons send the learner to
// them. NOT DONE by us: no template was submitted, no report opened, nothing posted, because each needs an
// account and is the learner's own act. The page of standards, the kinds of remark, the five levels of
// handing over, the four questions, the three circles, the ninety days and the year's rhythm are this
// week's DESIGN. An internal level at a company is never called an accredited certificate. Not legal advice.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('القيادة والتعليم والقوالب', 'Leading, teaching and templates'),
  goal: B('تجعل عملك أكبر من يديك: تقود فريقاً بمعايير لها أسباب، وتعلّم أناساً ليسوا مبرمجين أن يبنوا بأمان، وتصنع قوالب تعمل عند غريب، وتضع قواعد لا يلتف حولها أحد، وتعطي المجتمع شيئاً نافعاً.',
    'Make your work larger than your hands: lead a team with standards that have reasons, teach people who are not programmers to build safely, make templates working at a stranger’s, set rules nobody goes around, and give the community a useful thing.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w47/' + d)]; return require('./w47/' + d); })
};
