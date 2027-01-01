// Unit tests for the journey engine core (no DOM needed).
const assert = require('assert');
global.window = { LANG: 'en' };
require('../assets/js/journey.js');
const J = window.JOURNEY;

assert.strictEqual(J.L('plain'), 'plain');
assert.strictEqual(J.L({ ar: 'أ', en: 'A' }), 'A');
window.LANG = 'ar'; assert.strictEqual(J.L({ ar: 'أ', en: 'A' }), 'أ');
window.LANG = 'en'; assert.strictEqual(J.L({ ar: 'أ' }), 'أ');           // falls back to Arabic
assert.strictEqual(J.L(null), '');

assert.strictEqual(J.rules.testId(1), 'w01-test');
assert.strictEqual(J.rules.testId(12), 'w12-test');
assert.strictEqual(J.drawTest(30, [], 1).length, 12);
assert.strictEqual(new Set(J.drawTest(30, [], 1)).size, 12);
assert.ok(J.drawTest(24, [{ qs: J.drawTest(24, [], 5) }], 9).every(i => !J.drawTest(24, [], 5).includes(i)));   // unseen first
assert.strictEqual(J.rules.retryAt([{ score: 1, total: 12, at: 5 }]), 0);
assert.strictEqual(J.rules.retryAt([{ score: 1, total: 12, at: 5 }, { score: 2, total: 12, at: 9 }]), 9 + J.rules.WAIT);
assert.strictEqual(J.rules.retryAt([{ score: 12, total: 12, at: 5 }, { score: 2, total: 12, at: 9 }]), 0);
assert.strictEqual(J.rules.weekPassed([{ score: 6, total: 10 }, { score: 7, total: 10 }]), true);
assert.strictEqual(J.rules.weekPassed([{ score: 69, total: 100 }]), false);
assert.strictEqual(J.rules.weekPassed([]), false);
assert.strictEqual(J.rules.weekPassed(undefined), false);

const p = { tests: { 'w01-test': [{ score: 8, total: 10 }] } };
assert.strictEqual(J.rules.weekUnlocked('english', 1, {}), true);
assert.strictEqual(J.rules.weekUnlocked('english', 2, p), true);
assert.strictEqual(J.rules.weekUnlocked('english', 3, p), false);

// a study day needs every practice task checked and at least 60% of its quiz right
const day = { key: 'w01d1', practice: ['a', 'b'], quiz: [{ a: 1 }, { a: 0 }, { a: 2 }] };
const allDone = { pw01d1_0: true, pw01d1_1: true };
assert.strictEqual(J.rules.dayDone(day, {}, {}), false);
assert.strictEqual(J.rules.dayDone(day, allDone, { qw01d1_0: 1 }), false);
assert.strictEqual(J.rules.dayDone(day, allDone, { qw01d1_0: 1, qw01d1_1: 1, qw01d1_2: 1 }), false);
assert.strictEqual(J.rules.dayDone(day, allDone, { qw01d1_0: 1, qw01d1_1: 0, qw01d1_2: 1 }), true);
assert.strictEqual(J.rules.dayDone(day, { pw01d1_0: true }, { qw01d1_0: 1, qw01d1_1: 0, qw01d1_2: 2 }), false);

const m = J.mergeProgress(
  { done: { a: true }, answers: { q1: 0 }, tests: { t: [{ score: 5, total: 10, at: 1 }] }, updatedAt: 1 },
  { done: { b: true }, answers: { q1: 2, q2: 1 }, tests: { t: [{ score: 9, total: 10, at: 2 }, { score: 5, total: 10, at: 1 }] }, updatedAt: 2 });
assert.deepStrictEqual(Object.keys(m.done).sort(), ['a', 'b']);
assert.strictEqual(m.answers.q1, 0);                 // first (local) answer kept
assert.strictEqual(m.answers.q2, 1);
assert.strictEqual(m.tests.t.length, 2);             // identical attempt not duplicated
assert.strictEqual(m.updatedAt, 2);
const e = J.mergeProgress({ done: { a: true } }, null);
assert.deepStrictEqual(e.done, { a: true });
assert.deepStrictEqual(e.tests, {});

// exams: months 1-11 cover their 4 weeks, month 12 is the final on all 48; each opens after its weekly tests are passed
assert.strictEqual(J.rules.examId(2), 'm2-exam');
assert.strictEqual(J.rules.examId(12), 'final-exam');
assert.strictEqual(J.rules.examId(6), 'm6-exam');
assert.strictEqual(J.rules.examId(6, 6), 'final-exam');   // a 6-month plan still works
assert.deepStrictEqual(J.rules.examWeeks(3), [9, 12]);
assert.deepStrictEqual(J.rules.examWeeks(12), [1, 48]);
assert.deepStrictEqual(J.rules.examWeeks(6), [21, 24]);
const passed = n => ({ tests: Object.fromEntries(Array.from({ length: n }, (_, i) => [J.rules.testId(i + 1), [{ score: 7, total: 10 }]])) });
assert.strictEqual(J.rules.examOpen(1, passed(3)), false);
assert.strictEqual(J.rules.examOpen(1, passed(4)), true);
assert.strictEqual(J.rules.examOpen(2, passed(4)), false);
assert.strictEqual(J.rules.examOpen(12, passed(47)), false);
assert.strictEqual(J.rules.examOpen(12, passed(48)), true);

// the question draw: 5 per week for a month exam, 1 per week for the 48-week final, stable for a seed, ids resolve back
const mk = n => ({ track: 'n8n', n, days: [1, 2, 3, 4, 5].map(d => ({ d, quiz: [0, 1, 2].map(i => ({ q: n + '-' + d + '-' + i, o: ['a', 'b'], a: 0 })) }))
  .concat([{ d: 6, test: Array.from({ length: 12 }, (_, i) => ({ q: n + '-t-' + i, o: ['a', 'b'], a: 1 })) }]) });
for (let n = 1; n <= 48; n++) J.week(mk(n));
assert.strictEqual(J.pool(J.weeks.n8n[1]).length, 27);
const a1 = J.drawExam('n8n', 1, 42), a2 = J.drawExam('n8n', 1, 42), b1 = J.drawExam('n8n', 1, 43);
assert.strictEqual(a1.length, 20);
assert.deepStrictEqual(a1, a2);
assert.notDeepStrictEqual(a1, b1);
assert.strictEqual(new Set(a1).size, 20);
[1, 2, 3, 4].forEach(n => assert.strictEqual(a1.filter(id => id.startsWith('w0' + n)).length, 5));
assert.strictEqual(J.drawExam('n8n', 12, 7).length, 48);
// questions already met come last, so an exam is made of new ones while a week has enough of them
{ const seen = J.seenQuestions({ answers: { qw01d1_0: 0 }, tests: { 'w01-test': [{ qs: [0, 1] }], 'm1-exam': [{ qs: ['w02t3'] }] } });
  assert.deepStrictEqual(Object.keys(seen).sort(), ['w01d1q0', 'w01t0', 'w01t1', 'w02t3']);
  const first = J.drawExam('n8n', 1, 42), all = {}; first.forEach(i => all[i] = 1);
  assert.ok(J.drawExam('n8n', 1, 42, all).every(i => !all[i])); }
assert.strictEqual(J.drawExam('n8n', 6, 7).length, 20);
assert.deepStrictEqual(J.span('n8n'), { weeks: 48, months: 12, days: 288 });
assert.strictEqual(J.question('n8n', 'w03t5').q, '3-t-5');
assert.strictEqual(J.question('n8n', 'w12d4q2').q, '12-4-2');
assert.strictEqual(J.question('n8n', 'w60t1'), null);
a1.forEach(id => assert.ok(J.question('n8n', id), id));

// the console of the examples and drills prints what Node.js prints
{ const util = require('util'), { Console } = require('console'), { Writable } = require('stream');
  const make = new Function('send', J.exercise.consoleSource() + 'return makeConsole(send);');
  const print = use => { let mine = [], real = ''; const sink = () => new Writable({ write(c, e, f){ real += c; f(); } });
    use(make((kind, text) => mine.push(text))); use(new Console({ stdout: sink(), stderr: sink() })); return [mine.join('\n'), real.replace(/\n$/, '')]; };
  const loop = { name: 'a' }; loop.self = loop;
  [0, -0, 1.5, NaN, 10n, 'text', "it's", null, undefined, true, [], {}, [1, 'a', null, undefined], ['it\'s'], { a: 1, 'b-c': 'x', d: { e: { f: { g: 1 } } } }, new Map([['k', { v: 1 }]]), new Set([1, 2]),
    [1, , 3], Array.from({ length: 30 }, (_, i) => i), Array.from({ length: 120 }, (_, i) => i), Array.from({ length: 8 }, (_, i) => 'item ' + i), { s: Symbol('q'), f(){}, n: null },
    Array.from({ length: 3 }, (_, i) => ({ id: i, name: 'House blend', grams: 250, price: 23.5 })), new Date(0), /a+/g, class A{}, { get x(){ return 1; } }, [[1, [2, [3, [4]]]]]
  ].forEach(v => { const [mine, real] = print(c => c.log(v, 'end')); assert.strictEqual(mine, real, util.inspect(v)); });
  [c => c.table([{ n: 1, t: 'x' }, { n: 2, ok: true }]), c => c.table([{ n: 1, t: 'x' }], ['t']), c => c.table([1, 'two']), c => { c.group('G'); c.log('in'); c.groupEnd(); c.log('out'); },
    c => { c.count('x'); c.count('x'); c.count(); }, c => c.assert(1 === 2, 'no'), c => c.log('%s is %d', 'Reem', 30), c => c.log('100%', 5)
  ].forEach(use => { const [mine, real] = print(use); assert.strictEqual(mine, real, String(use)); });
  assert.ok(/^\{ name: 'a', self: \[Circular \*1\] \}$/.test(print(c => c.log(loop))[0]));   // Node also marks the start with <ref *1>
}

console.log('journey core OK');
