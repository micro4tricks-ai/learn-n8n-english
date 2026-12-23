// n8n week 11 — branching, merging and looping: If and Switch in depth, how n8n runs branches, looping, waiting, and
// fan-out / fan-in patterns. Written to the full standard (docs/CONTENT.md); the days live in ./w11/.
// Checked against n8n 2.42.5 (If 2.3, Switch 3.4, Merge 3.2, Loop Over Items 3, Wait, Split Out, Aggregate).
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('التفرع والدمج والتكرار', 'Branching, merging and looping'),
  goal: B('تتحكم في مسار الـ Workflow بثقة: شروط مركبة، وفروع تعرف ترتيبها وكيف تجمعها، وتكرار له نهاية، وانتظار لموعد أو لإنسان، وأنماط التفريع والجمع.',
    'Control a workflow’s path with confidence: compound conditions, branches whose order you know and can gather, loops that end, waiting for a time or a person, and fan-out and fan-in patterns.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w11/' + d + '.js'); delete require.cache[f]; return require(f); })
};
