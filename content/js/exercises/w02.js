// Code exercise of JavaScript week 2 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اجعل `name` يساوي `Sara Ali` انطلاقاً من `raw`: بلا مسافات زائدة، وأول حرف من كل اسم كبير والباقي صغير.',
  'Make `name` equal `Sara Ali` from `raw`: no extra spaces, the first letter of each name in capitals and the rest small.'),
starter: `const raw = '   sARA    aLI  ';
const name = raw;
console.log(name);
`,
check: { out: `Sara Ali` },
hints: [B('`trim()` ثم `toLowerCase()` ثم `split(/ +/)`.', '`trim()`, then `toLowerCase()`, then `split(/ +/)`.'), B('لكل كلمة: `w[0].toUpperCase() + w.slice(1)`، ثم اجمعها بـ `join(\' \')`.', 'For each word: `w[0].toUpperCase() + w.slice(1)`, then `join(\' \')`.')],
solution: `const raw = '   sARA    aLI  ';
const name = raw.trim().toLowerCase().split(/ +/).map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
console.log(name);
`
} ];
