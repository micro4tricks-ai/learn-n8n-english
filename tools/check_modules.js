// Runs the examples of modules.html and compares what they print with the stored `out`.
// usage: node tools/check_modules.js [--docker] [section id …]
// Needs Python, Node, git and bash (Git Bash on Windows). --docker also runs the Docker and Compose
// examples (a running Docker daemon; it downloads images and leaves them). PYTHON / BASH_BIN / PWSH pick a program.
// `bash` examples run in Git Bash and `pwsh` examples in PowerShell 7 (skipped when it is not installed).
// Not part of npm test: CI would need Docker, and the git examples need Git Bash.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const DOCKER = process.argv.includes('--docker');
const ONLY = process.argv.slice(2).filter(a => !a.startsWith('--'));
const PYTHON = process.env.PYTHON || 'python';
const GIT_BASH = 'C:/Program Files/Git/bin/bash.exe';   // plain «bash» on Windows may be WSL
const BASH = process.env.BASH_BIN || (process.platform === 'win32' && fs.existsSync(GIT_BASH) ? GIT_BASH : 'bash');

const PWSH = process.env.PWSH || 'pwsh';
const hasPwsh = (() => { try{ cp.execFileSync(PWSH, ['-NoProfile', '-Command', '1'], { stdio: 'ignore' }); return true; }catch(e){ return false; } })();

let secs = [];
const win = { SECTIONS: { add: s => secs.push(s) } }; win.window = win;
fs.readdirSync(path.join(ROOT, 'content/sections')).filter(f => /^modules(-.*)?\.js$/.test(f)).forEach(f =>
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'content/sections', f), 'utf8'), win));

const env = Object.assign({}, process.env, {
  GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.com',
  GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', MSYS_NO_PATHCONV: '1'
});
const made = [];
const tmp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mod-')); made.push(d); return d; };
const run = (cmd, args, cwd) => new Promise((ok, fail) => cp.execFile(cmd, args, { cwd, env, encoding: 'utf8', timeout: 600000, maxBuffer: 1e7 },
  (e, out, err) => e ? fail(Object.assign(e, { stdout: out, stderr: err })) : ok(out.replace(/\r/g, '').replace(/\n+$/, ''))).stdin.end());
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

if(ONLY.length) secs = secs.filter(s => ONLY.includes(s.id));
const repos = {};
let ran = 0, skipped = 0, bad = 0;

async function example(s, it, x){
  let got;
  try{
    const dir = x.run === 'git' ? (repos[x.repo] = repos[x.repo] || tmp()) : tmp();
    const code = String(x.code);
    if(x.run === 'py'){ fs.writeFileSync(path.join(dir, 'm.py'), code); got = await run(PYTHON, ['-I', '-X', 'utf8', 'm.py'], dir); }
    else if(x.run === 'node'){ fs.writeFileSync(path.join(dir, 'm.mjs'), code); got = await run(process.execPath, ['m.mjs'], dir); }
    else if(x.run === 'pwsh'){ fs.writeFileSync(path.join(dir, 'm.ps1'), '\ufeff' + code); got = await run(PWSH, ['-NoProfile', '-NonInteractive', '-File', 'm.ps1'], dir); }
    else if(x.run === 'sql'){
      const setup = s.sqlSetup || win.MODULES_SQL_SETUP;   // a section may bring its own tables
      fs.writeFileSync(path.join(dir, 'q.sql'), setup + '\x00' + (code === setup ? '' : code));
      fs.writeFileSync(path.join(dir, 'r.py'), SQL);
      got = await run(PYTHON, ['-I', '-X', 'utf8', 'r.py'], dir);
    }
    else if(x.run === 'git' || x.run === 'bash') got = await shell(code, dir);
    else if(x.run === 'docker'){
      if(x.files){ const f = filesOf(it.ex); fs.writeFileSync(path.join(dir, 'app.py'), f[0]); fs.writeFileSync(path.join(dir, 'Dockerfile'), f[1]); }
      got = await shell(code, dir);
    }
    else if(x.run === 'compose'){
      const f = filesOf(compose.ex);
      fs.writeFileSync(path.join(dir, '.env'), f[0]); fs.writeFileSync(path.join(dir, 'compose.yaml'), f[1]);
      try{ got = await shell(code, dir); } finally{ await run('docker', ['compose', 'down', '-v'], dir); }
    }
    else got = 'unknown run type ' + x.run;
  }catch(e){ got = 'ERROR ' + (e.stderr || e.message) + (e.stdout || ''); }
  if(got !== (x.out || '')){
    bad++;
    console.log('--- ' + s.id + ' (' + x.run + ')\n' + x.code + '\n=== expected ' + JSON.stringify(x.out || '') + '\n=== got ' + JSON.stringify(got));
  }
}

// Each example is a job of its own; Git examples of one repo, and the Docker ones, keep their order inside one job.
const jobs = [], chains = {};
secs.forEach(s => [...s.items, ...s.mistakes, ...s.tasks].forEach(it => (it.ex || []).forEach(x => {
  if(!x.run) return;
  if((/^(docker|compose)$/.test(x.run) && !DOCKER) || (x.run === 'pwsh' && !hasPwsh)){ skipped++; return; }
  ran++;
  const key = x.run === 'git' ? 'git ' + x.repo : /^(docker|compose)$/.test(x.run) ? 'docker' : null;
  if(!key) return jobs.push([() => example(s, it, x)]);
  if(!chains[key]) jobs.push(chains[key] = []);
  chains[key].push(() => example(s, it, x));
})));
const worker = async () => { while(jobs.length) for(const step of jobs.shift()) await step(); };
Promise.all(Array.from({ length: 4 }, worker)).then(() => {
  made.forEach(d => { try{ fs.rmSync(d, { recursive: true, force: true }); }catch(e){} });
  console.log(ran + ' examples run, ' + bad + ' differ' + (skipped ? ', ' + skipped + ' skipped (Docker: use --docker; PowerShell 7 not installed?)' : ''));
  process.exit(bad ? 1 : 0);
});
