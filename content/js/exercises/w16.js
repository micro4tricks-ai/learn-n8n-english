// Code exercise of JavaScript week 16 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `splitPath(path)` بلا مكتبات، تعيد `{ dir, name, ext }` لمسار بفواصل `/`. مثلاً `a/b/file.tar.gz` تعطي `dir: \'a/b\'` و`name: \'file.tar\'` و`ext: \'.gz\'`. الملف `.env` اسمه `.env` بلا امتداد.',
  'Without libraries, write `splitPath(path)` returning `{ dir, name, ext }` for a `/` path. For example `a/b/file.tar.gz` gives `dir: \'a/b\'`, `name: \'file.tar\'`, `ext: \'.gz\'`. The file `.env` is named `.env` and has no extension.'),
starter: `function splitPath(path) {
  const [name, ext] = path.split('.');
  return { dir: '', name, ext };
}
`,
check: { test: `expect(splitPath('a/b/file.tar.gz'), { dir: 'a/b', name: 'file.tar', ext: '.gz' }, 'nested')
expect(splitPath('notes.txt'), { dir: '', name: 'notes', ext: '.txt' }, 'no folder')
expect(splitPath('app/.env'), { dir: 'app', name: '.env', ext: '' }, 'dot file')
expect(splitPath('v1.2/readme'), { dir: 'v1.2', name: 'readme', ext: '' }, 'dot in folder')` },
hints: [B('`lastIndexOf(\'/\')` يفصل المجلد عن اسم الملف.', '`lastIndexOf(\'/\')` separates the folder from the file name.'), B('الامتداد يبدأ عند آخر نقطة في اسم الملف، بشرط ألا تكون أول حرف.', 'The extension starts at the last dot of the file name, unless that dot is its first character.')],
solution: `function splitPath(path) {
  const slash = path.lastIndexOf('/');
  const dir = slash === -1 ? '' : path.slice(0, slash);
  const file = path.slice(slash + 1);
  const dot = file.lastIndexOf('.');
  return dot > 0 ? { dir, name: file.slice(0, dot), ext: file.slice(dot) } : { dir, name: file, ext: '' };
}
`
} ];
