// Code exercise of Python week 9 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `sort_files(folder)`: تنقل كل ملف في المجلد إلى مجلد فرعي باسم امتداده بحروف صغيرة (مثل `txt`)، وتعيد عدد الملفات المنقولة. الملف الذي لا امتداد له يذهب إلى `other`.',
  'Write `sort_files(folder)`: move every file in the folder into a subfolder named after its extension in lowercase (such as `txt`) and return how many files were moved. A file with no extension goes to `other`.'),
starter: `from pathlib import Path

def sort_files(folder):
    folder = Path(folder)
    return 0
`,
check: { test: `from pathlib import Path
import tempfile
_d = Path(tempfile.mkdtemp())
for _n in ("a.txt", "b.TXT", "c.jpg", "README"):
    (_d / _n).write_text("x")
assert sort_files(_d) == 4, "4 files moved"
assert (_d / "txt" / "a.txt").exists() and (_d / "txt" / "b.TXT").exists(), "txt folder"
assert (_d / "jpg" / "c.jpg").exists(), "jpg folder"
assert (_d / "other" / "README").exists(), "other folder"` },
hints: [B('خذ قائمة الملفات أولاً: `[p for p in folder.iterdir() if p.is_file()]`.', 'List the files first: `[p for p in folder.iterdir() if p.is_file()]`.'), B('`p.suffix.lower().lstrip(".")` يعطي الامتداد، ثم `mkdir(exist_ok=True)` و`p.rename(...)`.', '`p.suffix.lower().lstrip(".")` gives the extension, then `mkdir(exist_ok=True)` and `p.rename(...)`.')],
solution: `from pathlib import Path

def sort_files(folder):
    folder = Path(folder)
    files = [p for p in folder.iterdir() if p.is_file()]
    for p in files:
        target = folder / (p.suffix.lower().lstrip(".") or "other")
        target.mkdir(exist_ok=True)
        p.rename(target / p.name)
    return len(files)
`
} ];
