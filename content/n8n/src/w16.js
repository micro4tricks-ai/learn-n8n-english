// n8n week 16 — Python, pagination and large jobs (the end of month 4): Python for someone who writes JavaScript,
// functions and errors, Python next to n8n, a small FastAPI service, and large jobs (a sure stop, a checkpoint,
// batches). Written to the full standard (docs/CONTENT.md); the days live in ./w16/.
// Read off a real n8n 2.42.5 installed with npm on Windows (2026-12-23): a Code node in Python fails with "Python
// runner unavailable: Virtual environment is missing from this system"; a workflow holding Execute Command fails
// with "Unrecognized node type"; http://localhost:<port> to a uvicorn service fails with ECONNREFUSED ::1 while
// http://127.0.0.1:<port> works; the built-in pagination gives one item per page and "Response Is Empty" does not
// stop on {"quotes": []}; Loop Over Items (5 items, batches of 2) runs its body three times.
// The FastAPI service of day 4 was run for real (FastAPI 0.168, uvicorn 0.58, Pydantic 2, Python 3.12).
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('Python والـ Pagination والشغل الكبير', 'Python, pagination and large jobs'),
  goal: B('تستخدم Python إلى جانب n8n: تقرأ اللغة وتكتب دوالاً تتحمل الخطأ، وتبني خدمة FastAPI صغيرة يستدعيها n8n، وتحضر آلاف السجلات دفعات مع نقطة استئناف، دون أن تنهار الذاكرة أو يضيع العمل.',
    'Use Python next to n8n: read the language and write functions that withstand errors, build a small FastAPI service that n8n calls, and fetch thousands of records in batches with a point to resume from, without memory collapsing or work being lost.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w16/' + d + '.js'); delete require.cache[f]; return require(f); })
};
