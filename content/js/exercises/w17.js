// Code exercise of JavaScript week 17 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `parseArgs(argv)` لسطر الأوامر: `--key=value` يصير `options.key = \'value\'`، و`--flag` يصير `true`، وغير ذلك يُضاف إلى `files`. أعد `{ options, files }`.',
  'Write `parseArgs(argv)` for a command line: `--key=value` becomes `options.key = \'value\'`, `--flag` becomes `true`, anything else goes into `files`. Return `{ options, files }`.'),
starter: `function parseArgs(argv) {
  return { options: {}, files: argv };
}
`,
check: { test: `expect(parseArgs(['--out=report.csv', '--dry-run', 'a.csv', 'b.csv']), { options: { out: 'report.csv', 'dry-run': true }, files: ['a.csv', 'b.csv'] }, 'mixed')
expect(parseArgs(['--filter=a=b', '--empty=']), { options: { filter: 'a=b', empty: '' }, files: [] }, 'values with =')
expect(parseArgs([]), { options: {}, files: [] }, 'nothing')` },
hints: [B('`arg.startsWith(\'--\')` يميز الخيارات.', '`arg.startsWith(\'--\')` tells options apart.'), B('اقسم عند أول `=` فقط باستخدام `indexOf`.', 'Split at the first `=` only, using `indexOf`.')],
solution: `function parseArgs(argv) {
  const options = {}, files = [];
  for (const arg of argv) {
    if (!arg.startsWith('--')) { files.push(arg); continue; }
    const eq = arg.indexOf('=');
    if (eq === -1) options[arg.slice(2)] = true;
    else options[arg.slice(2, eq)] = arg.slice(eq + 1);
  }
  return { options, files };
}
`
} ];
