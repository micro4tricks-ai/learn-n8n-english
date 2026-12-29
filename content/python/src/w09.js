// Python week 9 — files and folders: reading, writing, paths, JSON and TOML in files, moving safely, searching, duplicates, zip. Written to the
// full standard (docs/CONTENT.md); the days live in ./w09/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ ← متوسط', 'Beginner → intermediate'),
  title: B('الملفات والمجلدات', 'Files and folders'),
  goal: B('تقرأ وتكتب ملفات نصية وJSON والعربية فيها سليمة، وتنظم مجلدات كاملة دون أن تفقد ملفاً، وتجد المكرر، وتضغط النسخ الاحتياطية.',
    'Read and write text and JSON files with Arabic kept intact, organise whole folders without losing a file, find duplicates, and zip backups.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w09/d' + n))
};
