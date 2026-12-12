// Runs the examples of modules.html and compares what they print with the stored `out`.
// usage: node tools/check_modules.js [--docker]
// Needs Python, Node, git and bash (Git Bash on Windows). --docker also runs the Docker and Compose
// examples (a running Docker daemon; it downloads images and leaves them). PYTHON / BASH_BIN pick a program.
// Not part of npm test: CI would need Docker, and the git examples need Git Bash.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const DOCKER = process.argv.includes('--docker');
const PYTHON = process.env.PYTHON || 'python';
const GIT_BASH = 'C:/Program Files/Git/bin/bash.exe';   // plain «bash» on Windows may be WSL
const BASH = process.env.BASH_BIN || (process.platform === 'win32' && fs.existsSync(GIT_BASH) ? GIT_BASH : 'bash');

const secs = [];
const win = { SECTIONS: { add: s => secs.push(s) } }; win.window = win;
['modules', 'modules-ops', 'modules-work'].forEach(f =>
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'content/sections', f + '.js'), 'utf8'), win));

const env = Object.assign({}, process.env, {
  GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.com',
  GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', MSYS_NO_PATHCONV: '1'
});
const made = [];
const tmp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mod-')); made.push(d); return d; };
const run = (cmd, args, cwd) => cp.execFileSync(cmd, args, { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 600000 })
  .replace(/\r/g, '').replace(/\n+$/, '');
const shell = (code, cwd) => run(BASH, ['-c', 'set -e\n' + code], cwd);

const SQL = `import sqlite3
db = sqlite3.connect(':memory:')
setup, query = open('q.sql', encoding='utf-8').read().split('\\x00')
db.executescript(setup)
buf = ''
for ch in query:
    buf += ch
    if ch == ';' and sqlite3.complete_statement(buf):
        for row in db.execute(buf):
            print('|'.join('NULL' if v is None else str(v) for v in row))
        buf = ''
`;

const docker = secs.find(s => s.id === 'docker');
// the files the Docker examples need are the code-only examples of the same card
const filesOf = list => list.filter(x => !x.run).map(x => x.code + '\n');
const compose = docker.items.find(it => (it.ex || []).some(x => x.run === 'compose'));

const repos = {};
let ran = 0, skipped = 0, bad = 0;
secs.forEach(s => [...s.items, ...s.mistakes, ...s.tasks].forEach(it => (it.ex || []).forEach(x => {
  if(!x.run) return;
  if(/^(docker|compose)$/.test(x.run) && !DOCKER){ skipped++; return; }
  ran++;
  let got;
  try{
    const dir = x.run === 'git' ? (repos[x.repo] = repos[x.repo] || tmp()) : tmp();
    const code = String(x.code);
    if(x.run === 'py'){ fs.writeFileSync(path.join(dir, 'm.py'), code); got = run(PYTHON, ['-I', 'm.py'], dir); }
    else if(x.run === 'node'){ fs.writeFileSync(path.join(dir, 'm.mjs'), code); got = run(process.execPath, ['m.mjs'], dir); }
    else if(x.run === 'sql'){
      const setup = win.MODULES_SQL_SETUP;
      fs.writeFileSync(path.join(dir, 'q.sql'), setup + '\x00' + (code === setup ? '' : code));
      fs.writeFileSync(path.join(dir, 'r.py'), SQL);
      got = run(PYTHON, ['-I', 'r.py'], dir);
    }
    else if(x.run === 'git') got = shell(code, dir);
    else if(x.run === 'docker'){
      if(x.files){ const f = filesOf(it.ex); fs.writeFileSync(path.join(dir, 'app.py'), f[0]); fs.writeFileSync(path.join(dir, 'Dockerfile'), f[1]); }
      got = shell(code, dir);
    }
    else if(x.run === 'compose'){
      const f = filesOf(compose.ex);
      fs.writeFileSync(path.join(dir, '.env'), f[0]); fs.writeFileSync(path.join(dir, 'compose.yaml'), f[1]);
      try{ got = shell(code, dir); } finally{ run('docker', ['compose', 'down', '-v'], dir); }
    }
    else got = 'unknown run type ' + x.run;
  }catch(e){ got = 'ERROR ' + (e.stderr || e.message) + (e.stdout || ''); }
  if(got !== (x.out || '')){
    bad++;
    console.log('--- ' + s.id + ' (' + x.run + ')\n' + x.code + '\n=== expected ' + JSON.stringify(x.out || '') + '\n=== got ' + JSON.stringify(got));
  }
})));
made.forEach(d => { try{ fs.rmSync(d, { recursive: true, force: true }); }catch(e){} });
console.log(ran + ' examples run, ' + bad + ' differ' + (skipped ? ', ' + skipped + ' Docker examples skipped (use --docker)' : ''));
process.exit(bad ? 1 : 0);
