// English week 18 — pronunciation, written to the full standard: word stress, sounds that get mixed up, symbols and technical names,
// sentence stress and intonation, linked speech and rest. The site cannot hear the learner in a drill, so practice points to speak.html.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1 → B2',
  title: B('النطق والتنغيم', 'Pronunciation and intonation'),
  goal: B('تنطق مصطلحات العمل فتُفهم من أول مرة: المقطع القوي، والأصوات التي نخلط بينها، والرموز التقنية، ونغمة الجملة، والكلام المتصل.',
    'Say the words of your work so that people understand you the first time: the strong syllable, the sounds that we mix up, technical symbols, the music of a sentence, and linked speech.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w18/d' + n))
};
