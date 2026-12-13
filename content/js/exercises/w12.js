// Code exercise of JavaScript week 12 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `renderTasks(tasks)` التي تعيد نص HTML لقائمة المهام: `<ul><li class="done">a</li><li>b</li></ul>`. نظّف العنوان من `&` و`<` و`>` حتى لا يصير وسوماً.',
  'Write `renderTasks(tasks)` returning the HTML of a task list: `<ul><li class="done">a</li><li>b</li></ul>`. Escape `&`, `<` and `>` in the title so it cannot become a tag.'),
starter: `function renderTasks(tasks) {
  return '<ul>' + tasks.map(t => '<li>' + t.title + '</li>') + '</ul>';
}
`,
check: { test: `expect(renderTasks([{ title: 'a', done: true }, { title: 'b', done: false }]), '<ul><li class="done">a</li><li>b</li></ul>', 'classes')
expect(renderTasks([{ title: '<img> & more', done: false }]), '<ul><li>&lt;img&gt; &amp; more</li></ul>', 'escaping')
expect(renderTasks([]), '<ul></ul>', 'empty')` },
hints: [B('لا تنسَ `join(\'\')` بعد `map`، وإلا ظهرت فواصل.', 'Add `join(\'\')` after `map`, or commas appear.'), B('نظّف `&` أولاً ثم `<` و`>`.', 'Escape `&` first, then `<` and `>`.')],
solution: `function renderTasks(tasks) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<ul>' + tasks.map(t => '<li' + (t.done ? ' class="done"' : '') + '>' + esc(t.title) + '</li>').join('') + '</ul>';
}
`
} ];
