// Code exercise of Python week 2 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('الاسم في `raw` مليء بالمسافات الزائدة وحروفه غير منتظمة. اجعل `name` يساوي `Sara Ali`، ثم اطبعه.',
  'The name in `raw` has extra spaces and messy letter case. Make `name` equal to `Sara Ali`, then print it.'),
starter: `raw = "   sARA aLI  "
name = raw
print(name)
`,
check: { out: `Sara Ali` },
hints: [B('الدالة `strip()` تحذف المسافات من الطرفين.', '`strip()` removes the spaces at both ends.'), B('الدالة `title()` تجعل أول حرف من كل كلمة كبيراً.', '`title()` capitalises the first letter of each word.')],
solution: `raw = "   sARA aLI  "
name = raw.strip().title()
print(name)
`
} ];
