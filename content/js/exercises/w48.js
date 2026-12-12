// Code exercise of JavaScript week 48 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('مشروع صغير كامل: اكتب `runPipeline(rows, save)`: تجاهل الصفوف بلا `email` صالح (فيه `@`)، ووحّد البريد بحروف صغيرة بلا مسافات، واحذف المكرر (يبقى الأول)، ثم استدعِ `save` غير المتزامنة لكل صف. أعد `{ saved, invalid, duplicates, failed }` أعداداً، ولا يوقف فشلُ صف البقية.',
  'A small complete project: write `runPipeline(rows, save)`: skip rows without a valid `email` (containing `@`), make emails lowercase and trimmed, drop duplicates (the first stays), then call the async `save` for each row. Return the counts `{ saved, invalid, duplicates, failed }`; one failing row does not stop the rest.'),
starter: `async function runPipeline(rows, save) {
  for (const row of rows) await save(row);
  return { saved: rows.length, invalid: 0, duplicates: 0, failed: 0 };
}
`,
check: { test: `const stored = [];
const save = async row => { if (row.email === 'bad@x.com') throw new Error('rejected'); stored.push(row); };
const rows = [{ email: ' Mona@X.com ', n: 1 }, { email: 'mona@x.com', n: 2 }, { email: 'nope' }, {}, { email: 'bad@x.com' }, { email: 'ali@x.com', n: 3 }];
expect(await runPipeline(rows, save), { saved: 2, invalid: 2, duplicates: 1, failed: 1 }, 'report')
expect(stored, [{ email: 'mona@x.com', n: 1 }, { email: 'ali@x.com', n: 3 }], 'what was stored')` },
hints: [B('`String(row.email || \'\').trim().toLowerCase()`.', '`String(row.email || \'\').trim().toLowerCase()`.'), B('مجموعة `Set` للبريد الذي مرّ، و`try ... catch` حول `save` وحدها.', 'A `Set` of emails already seen, and `try ... catch` around `save` only.')],
solution: `async function runPipeline(rows, save) {
  const report = { saved: 0, invalid: 0, duplicates: 0, failed: 0 };
  const seen = new Set();
  for (const row of rows) {
    const email = String(row.email || '').trim().toLowerCase();
    if (!email.includes('@')) { report.invalid++; continue; }
    if (seen.has(email)) { report.duplicates++; continue; }
    seen.add(email);
    try {
      await save({ ...row, email });
      report.saved++;
    } catch {
      report.failed++;
    }
  }
  return report;
}
`
} ];
