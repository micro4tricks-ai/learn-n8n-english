// English week 42 — how sure and how strong you sound, how direct you are with people from different places, reading between the lines, and a warm professional tone, written to the full standard.
// Names, projects and messages in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('النبرة والتحفظ والفروق بين الناس', 'Tone, hedging and differences between people'),
  goal: B('تختار درجة اليقين والقوة التي تقصدها، وتغيّر مباشرتك حسب القارئ من دون أحكام مسبقة، وتفهم ما وراء السطور، وتكتب بدفء ومهنية معاً.',
    'Choose how sure and how strong you want to sound, change how direct you are for the reader and do not judge people by their country, understand what is between the lines, and write in a way that is warm and professional.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w42/d' + n))
};
