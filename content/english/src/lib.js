// Short helpers for the English weeks written to the full standard (docs/CONTENT.md): those of the n8n track, and one per kind of English drill.
const base = require('../../n8n/src/lib.js');
const { B } = base;
const many = x => [].concat(x);
// hints made from the sentence itself: how many words, then the first letter of each word
const gaps = s => s.replace(/[A-Za-z][A-Za-z'’]*/g, w => w[0] + (w.length > 1 ? '_'.repeat(w.length - 1) : ''));
const auto = s => [B('عدد الكلمات: ' + s.trim().split(/\s+/).length + '.', 'Number of words: ' + s.trim().split(/\s+/).length + '.'), B('أول حرف من كل كلمة: `' + gaps(s) + '`', 'The first letter of each word: `' + gaps(s) + '`')];
module.exports = Object.assign({}, base, {
  // dictation: the browser says the sentence, the learner types it
  SAY: (say, opts) => Object.assign({ kind: 'en', task: B('اضغط **استمع** واكتب الجملة التي تسمعها. أعد الاستماع كما تشاء.', 'Press **Listen** and type the sentence you hear. Listen again as often as you like.'), say, accept: [say], solution: say, hints: auto(say) }, opts || {}),
  // correct a wrong sentence; the first accepted sentence is the solution
  FIX: (starter, accept, hints, opts) => Object.assign({ kind: 'en', task: B('في هذه الجملة خطأ واحد. صحّحها.', 'There is one mistake in this sentence. Correct it.'), starter, accept: many(accept), solution: many(accept)[0], hints: many(hints) }, opts || {}),
  // write one sentence for a described situation; the task names the words to use, so that the accepted list can be complete
  WRITE: (ar, en, accept, hints, opts) => Object.assign({ kind: 'en', task: B(ar, en), accept: many(accept), solution: many(accept)[0], hints: many(hints).concat(auto(many(accept)[0]).slice(1)) }, opts || {}),
  // free writing checked by a few rules; `bad` are samples that must not pass
  FREE: (ar, en, solution, rules, bad, hints, opts) => Object.assign({ kind: 'en', task: B(ar, en), solution, rules, bad, hints: many(hints) }, opts || {}),
  // listening for facts: the browser says a short passage, the learner writes notes, the rules look for each fact; the passage itself must pass
  HEAR: (ar, en, say, solution, rules, bad, hints, opts) => Object.assign({ kind: 'en', task: B(ar, en), say, solution, rules, bad, hints: many(hints) }, opts || {}),
  // a rule of free writing: a regex that must be found (or, with {not: 1}, must not be)
  RU: (re, ar, en, opts) => Object.assign({ re, say: B(ar, en) }, opts || {}),
  // «n sentences or more»: each ends with . ! or ? before a space or the end, so 3 p.m. inside a sentence does no harm
  SENT: n => ({ re: '(?:\\S[\\s\\S]{4,}?[.!?](?=\\s|$)\\s*){' + n + ',}', say: B(['', '', 'جملتان', 'ثلاث جمل', 'أربع جمل', 'خمس جمل', 'ست جمل', 'سبع جمل', 'ثماني جمل'][n] + ' أو أكثر، وكل جملة تنتهي بنقطة', ['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][n] + ' or more sentences, and each one ends with a full stop') }),
  // a remark shown when a usual mistake is found in the answer
  SP: (re, ar, en) => ({ re, say: B(ar, en) })
});
