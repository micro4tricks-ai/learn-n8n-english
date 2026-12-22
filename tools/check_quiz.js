// Quiz quality over the built weeks. Usage: node tools/check_quiz.js [track…] [--strict] [--list]
// --strict exits 1 on any problem; --list prints every problem question (week, id).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const strict = args.includes('--strict'), list = args.includes('--list');
const tracks = args.filter(a => !a.startsWith('--'));
const TRIVIAL = ['خطأ', 'كل حاجة', 'ولا حاجة', 'تشفير', 'Error', 'Everything', 'Nothing', 'Encryption'];
const MAX_LONGEST = 0.35;   // share of a week's questions where the right option is the single longest (chance: 0.25)
const BANK = 24;            // weekly test bank: the learner gets 12 of these each attempt
const txt = (o, l) => String(typeof o === 'string' ? o : o[l]);
let failed = 0;
for (const t of tracks.length ? tracks : ['n8n', 'python', 'js', 'english']) {
  const dir = path.join(ROOT, 'content', t, 'weeks');
  const sum = { weeks: 0, q: 0, few: 0, longWeeks: 0, trivial: 0, dup: 0, same: 0, smallBank: 0, longest: 0 };
  const seen = new Map(), lines = [];
  for (const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()) {
    let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
    const qs = [];
    wk.days.forEach((d, i) => {
      (d.quiz || []).forEach((q, j) => qs.push(['d' + (i + 1) + 'q' + j, q]));
      (d.test || []).forEach((q, j) => qs.push(['t' + j, q]));
    });
    sum.weeks++; sum.q += qs.length;
    const test = (wk.days[5] && wk.days[5].test) || [];
    if (test.length < BANK) { sum.smallBank++; lines.push(f + ' test bank ' + test.length + ' < ' + BANK); }
    const long = { ar: 0, en: 0 };
    for (const [id, q] of qs) {
      const at = f.slice(0, 3) + ' ' + id;
      if (q.k) {   // typed or order: only a repeated question can be wrong here
        const k2 = txt(q.q, 'en') + '|' + q.k + '|' + JSON.stringify(q.accept || q.o) + '|' + txt(q.q, 'ar');
        if (seen.has(k2)) { sum.dup++; lines.push(at + ' duplicate of ' + seen.get(k2)); } else seen.set(k2, at);
        continue;
      }
      if (q.o.length < 4) { sum.few++; lines.push(at + ' fewer than 4 options'); }
      for (const l of ['ar', 'en']) {
        const L = q.o.map(o => txt(o, l).length);
        if (L.every((v, i) => i === q.a || v < L[q.a])) { long[l]++; if (L[q.a] > 1.3 * Math.max(...L.filter((_, i) => i !== q.a)) && L[q.a] > 12) lines.push(at + ' right option much longer (' + l + ')'); }
        if (new Set(q.o.map(o => txt(o, l).trim())).size !== q.o.length) { sum.same++; lines.push(at + ' two identical options (' + l + ')'); break; }
      }
      if (q.o.some((o, i) => i !== q.a && (TRIVIAL.includes(txt(o, 'ar').trim()) || TRIVIAL.includes(txt(o, 'en').trim())))) { sum.trivial++; lines.push(at + ' trivial option'); }
      const key = txt(q.q, 'en') + '|' + q.o.map(o => txt(o, 'en')).sort().join('|') + '|' + txt(q.q, 'ar');
      if (seen.has(key)) { sum.dup++; lines.push(at + ' duplicate of ' + seen.get(key)); } else seen.set(key, at);
    }
    const worst = Math.max(long.ar, long.en) / qs.length;
    sum.longest += Math.max(long.ar, long.en);
    if (worst > MAX_LONGEST) { sum.longWeeks++; lines.push(f + ' right option longest in ' + Math.round(worst * 100) + '%'); }
  }
  const bad = sum.few + sum.longWeeks + sum.trivial + sum.dup + sum.same + sum.smallBank;
  failed += bad;
  console.log(t + ': ' + sum.q + ' questions | <4 options ' + sum.few + ' | right is longest ' + Math.round(100 * sum.longest / sum.q) + '% (weeks over 35%: ' + sum.longWeeks + ') | trivial ' + sum.trivial +
    ' | duplicates ' + sum.dup + ' | identical options ' + sum.same + ' | weeks with bank < ' + BANK + ': ' + sum.smallBank);
  if (list) console.log(lines.join('\n'));
}
if (strict && failed) process.exit(1);
