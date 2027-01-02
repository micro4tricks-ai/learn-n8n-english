// The page's small copy of Vitest (assets/js/vtrun.js) against what the real one answered: every test of tools/vitest-cases must have the same
// result and the same message (with its comparison, unless the real one shortened it) as in recorded.json, which was written by Vitest 5.0.3.
// usage: node tools/test_vtrun.js
//        node tools/test_vtrun.js --record <folder that has vitest in its node_modules>   (writes recorded.json again)
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const DIR = path.join(__dirname, 'vitest-cases'), REC = path.join(DIR, 'recorded.json');
const files = fs.readdirSync(DIR).filter(f => /\.js$/.test(f)).map(f => [f, fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\r/g, '')]);
const at = process.argv.indexOf('--record');
if(at !== -1){
  const lab = path.resolve(process.argv[at + 1]), work = fs.mkdtempSync(path.join(lab, 'record-')), out = path.join(work, 'out.json').replace(/\\/g, '/');
  files.forEach(f => fs.writeFileSync(path.join(work, f[0]), f[1]));
  fs.writeFileSync(path.join(work, 'rep.mjs'), `import { writeFileSync } from 'node:fs'; import { basename } from 'node:path'; import { stripVTControlCharacters as bare } from 'node:util';
export default class { onTestRunEnd(mods){ const all = {}; for(const m of mods){ const list = all[basename(m.moduleId)] = [];
  const walk = (s, up) => { for(const t of s.children){ const n = [...up, t.name]; if(t.type === 'suite'){ walk(t, n); continue; } const r = t.result(), state = r.state === 'pending' || (r.state === 'skipped' && t.options.mode !== 'todo') ? 'skipped' : r.state === 'skipped' ? 'todo' : r.state;
    list.push([n.join(' > '), state].concat(state === 'failed' ? [r.errors.map(e => [bare(String(e.message)).trim(), e.diff && !/@@/.test(e.diff) ? bare(e.diff).trim() : e.diff ? 0 : ''])] : [])); } }; walk(m, []); }
  writeFileSync(${JSON.stringify(out)}, '{\\n' + Object.keys(all).sort().map(k => JSON.stringify(k) + ': [\\n' + all[k].map(t => JSON.stringify(t)).join(',\\n') + '\\n]').join(',\\n') + '\\n}\\n'); } }`);
  const r = spawnSync(process.execPath, [path.join(lab, 'node_modules/vitest/vitest.mjs'), 'run', '--dir', path.basename(work), '--allowOnly', '--reporter=./' + path.basename(work) + '/rep.mjs'], { cwd: lab, encoding: 'utf8' });
  if(!fs.existsSync(out)){ console.log(r.stdout, r.stderr); process.exit(1); }
  fs.copyFileSync(out, REC);
  fs.rmSync(work, { recursive: true, force: true });
  console.log('recorded ' + Object.values(JSON.parse(fs.readFileSync(REC, 'utf8'))).flat().length + ' tests');
  process.exit(0);
}
const runVt = require('./vt_env.js'), V = window.VTRUN, problems = [];
const same = (got, want, what) => { if(JSON.stringify(got) !== JSON.stringify(want)) problems.push(what + '\n  wanted ' + JSON.stringify(want) + '\n  got    ' + JSON.stringify(got)); };
(async () => {
  const rec = JSON.parse(fs.readFileSync(REC, 'utf8')), mods = files.filter(f => !/\.test\.js$/.test(f[0]));
  let n = 0;
  for(const f of files.filter(f => /\.test\.js$/.test(f[0]))){
    const r = await runVt({ files: mods.concat([f]), list: true }), want = rec[f[0]] || [];
    same(r.list.map(t => t.name), want.map(t => t[0]), f[0] + ': the names of its tests');
    r.list.forEach((t, i) => {
      const w = want[i]; n++;
      if(!w || w[0] !== t.name) return;
      same(t.state, w[1], f[0] + ' › ' + t.name);
      if(w[2]) same(t.errors.map((e, k) => [e.m.trim(), (w[2][k] || [])[1] === 0 ? 0 : (e.d || '').trim()]), w[2], f[0] + ' › ' + t.name);
    });
  }
  // what belongs to the page alone
  const one = (code, more) => runVt(Object.assign({ files: V.split(code, 'main.test.js') }, more));
  const IMP = 'import { expect, it, vi } from "vitest";\n';
  let r = await one(IMP + 'it("a", () => { expect(1).toBe(1); });');
  same([r.ok, r.out], [true, ' ✓ main.test.js (1 test)\n   ✓ a\n\n Test Files  1 passed (1)\n      Tests  1 passed (1)'], 'the report of a test that passes');
  r = await one('// price.js\nexport const total = (a, b) => a + b;\n\n// price.test.js\n' + IMP + 'import { total } from "./price.js";\nit("adds", () => { console.log("hi"); expect(total(1, 2)).toBe(4); });');
  same([r.ok, r.out], [false, 'stdout | price.test.js > adds\nhi\n\n ❯ price.test.js (1 test | 1 failed)\n   × adds\n\n FAIL  price.test.js > adds\nAssertionError: expected 3 to be 4 // Object.is equality\n\n- Expected\n+ Received\n\n- 4\n+ 3\n\n Test Files  1 failed (1)\n      Tests  1 failed (1)'], 'the report of a test that fails');
  r = await one('const a = 1;'); same([r.ok, /No test suite found/.test(r.out)], [false, true], 'a file without tests');
  r = await one('import { expect, it } from "vitest";'); same([r.ok, /No test suite found/.test(r.out)], [false, true], 'a file that only imports');
  r = await one(IMP + 'it("a", () => {});\nthrow new Error("at the top");'); same([r.ok, /Error: at the top/.test(r.out)], [false, true], 'an error at the top of the file');
  r = await one(IMP + 'it("a", () => { Promise.reject(new Error("lost")); });'); same([r.ok, r.tests, /Errors {2}1 error/.test(r.out)], [false, 1, true], 'a promise that fails and is not awaited');
  for(const [code, name] of [['vi.mock("./x.js")', 'vi.mock'], ['it("a", () => { expect(1).toMatchSnapshot(); })', 'toMatchSnapshot'], ['it("a", () => { expect.poll(() => 1); })', 'expect.poll'], ['it.concurrent("a", () => {})', 'it.concurrent']]){
    r = await one(IMP + code); same([r.ok, r.out.includes('does not know') && r.out.includes(name)], [false, true], 'an unknown name is told: ' + name);
  }
  r = await one('import { readFileSync } from "node:fs";\n' + IMP + 'it("a", () => {});'); same([r.ok, r.out.includes('no module node:fs')], [false, true], 'a module the page does not have');
  r = await one(IMP + 'it("a", () => { vi.useFakeTimers(); vi.stubGlobal("x1", 5); });', {}); same([r.ok, typeof setTimeout], [true, 'function'], 'fake timers that are left on');
  // the files of a run do not share their modules, and nothing of one run stays for the next
  r = await one('// count.js\nexport const box = { n: 0 };\n// a.test.js\n' + IMP + 'import { box } from "./count.js";\nit("a", () => { box.n++; vi.useFakeTimers(); expect(box.n).toBe(1); });\n// b.test.js\n' + IMP + 'import { box } from "./count.js";\nit("b", () => { box.n++; expect(vi.isFakeTimers()).toBe(false); expect(box.n).toBe(1); });');
  same([r.ok, r.tests], [true, 2], 'two files');
  // a drill: which broken versions do the tests notice?
  const right = 'export const late = (n) => n >= 3;\n', T = b => IMP + 'import { late } from "./late.js";\nit("late", () => { ' + b + ' });';
  const drill = b => runVt({ files: [['late.js', right], ['late.test.js', T(b)]], broken: ['n > 3', 'n >= 2', 'true'].map(x => [['late.js', right.replace('n >= 3', x)], ['late.test.js', T(b)]]), timeout: 300 });
  same((await drill('expect(late(3)).toBe(true); expect(late(2)).toBe(false);')).missed, [], 'good tests notice every mistake');
  same((await drill('expect(late(9)).toBe(true);')).missed, [0, 1, 2], 'a weak test notices nothing');
  same((await drill('expect(late(1)).toBe(false);')).missed, [0, 1], 'a test of one side notices one mistake');
  if(problems.length){ console.log(problems.join('\n')); process.exit(1); }
  console.log('vtrun OK (' + n + ' tests answer as in Vitest 5.0.3)');
})();
