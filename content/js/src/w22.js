// JavaScript week 22 — Google Apps Script: reading and writing a sheet, triggers and limits, the sheet and n8n, mail, files and the calendar, and code that others depend on; an orders sheet as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w22/. Facts checked 2027-01-02 in the official Apps Script documentation. Nothing here was run in a Google account: the examples run in google.mjs, a small model of the services written from that documentation, and the text says so to the learner.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02', files: require('./w22/files'),
  level: B('متوسط', 'Intermediate'),
  title: B('أتمتة Google بـ Apps Script', 'Automating Google with Apps Script'),
  goal: B('تجعل جدول Google يعمل وحده: يقرأ الصفوف ويكتبها دفعة واحدة، ويعمل في موعده داخل حدود Google، ويتبادل الطلبات مع n8n بتوقيع، ويرسل البريد ويحفظ الملفات، ولا يكرر ما أرسله. والمشروع جدول طلبات كامل تجربه على جهازك قبل أن تضعه في Google.',
    'You make a Google sheet work by itself: it reads and writes rows in one go, runs at its time within the limits of Google, exchanges orders with n8n with a signature, sends mail and keeps files, and does not repeat what it sent. The project is a whole orders sheet that you try on your computer before you put it in Google.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w22/d' + n))
};
