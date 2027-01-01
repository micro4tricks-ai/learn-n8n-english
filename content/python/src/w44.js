// Python week 44 — Security of your program: with the eyes of somebody who means harm, a text that becomes a command, files and links from outside, a secret and who sees it, code that somebody else has written; and a returns desk with its door open as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w44/. Checked 2027-01-01 with Python 3.14 here and in the page, fastapi 0.170, pydantic 2.14, cryptography 51, Pillow 13, httpx 0.29, pytest 9.0, ruff 0.17 and uv 0.12. Only programs of our own were attacked, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('أمان برنامجك', 'The security of your program'),
  goal: B('برنامجك يعمل مع كل من يستعمله كما أردت. وهذا الأسبوع عمن لا يفعل. تكتب قائمة بما قد يريده أحد وكيف يصل إليه، وتجعل النصوص تبقى نصوصاً، وتستقبل الملفات والروابط دون أن تصدقها، وتعرف أين يتسرب سر وماذا تفعل في الساعة الأولى، وتنظر في كود غيرك قبل أن تثبته. وفي المشروع تصلح مكتب مرتجعات حتى يرد 75 هجوماً ولا يخذل عميلاً صادقاً.',
    'Your program works for all who use it as you meant. This week is about those who do not. You write a list of what somebody could want and how they would get there, make texts stay texts, take files and links without believing them, know where a secret leaks and what to do in the first hour, and look into the code of others before you install it. In the project you repair a returns desk until it refuses 75 attacks, and lets down no honest customer.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w44/d' + n))
};
