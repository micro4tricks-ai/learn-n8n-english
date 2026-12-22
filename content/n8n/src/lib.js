// Short helpers for the week sources written to the full standard (docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = {
  B,
  // an explanation: heading, text, example, and a common mistake
  L: (h, p, ex, trap) => Object.assign({ h, p }, ex != null ? { ex } : {}, trap ? { trap } : {}),
  // a practice task with what the learner should see
  P: (ar, en, seeAr, seeEn, out) => Object.assign({ ar, en, see: B(seeAr, seeEn) }, out ? { out } : {}),
  // a word: term, meaning, example
  W: (t, ar, en, ex) => ({ t, m: B(ar, en), ex }),
  // a multiple-choice question (the right option first; the page shuffles them)
  Q: (q, o, why) => ({ q, o, a: 0, why }),
  // a typed question: the accepted answers; opts {sp: 0} ignores spaces, {cs: 1} keeps the case
  T: (q, accept, why, opts) => Object.assign({ k: 'text', q, accept: [].concat(accept), why }, opts || {}),
  // an order question: the steps in the right order
  O: (q, steps, why) => ({ k: 'order', q, o: steps, why }),
  // a link to read
  R: (t, url, ar, en) => ({ t, url, what: B(ar, en) })
};
