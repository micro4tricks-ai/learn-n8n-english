// Python week 36 — what your programs find goes to where people work: Google Sheets, Slack and Telegram, a ledger of messages, and a program that lives alone for weeks; and the project of the month, an assistant for prices.
// Written to the full standard (docs/CONTENT.md); the days live in ./w36/. Checked 2027-01-01 with Python 3.14 here and in the page, and httpx 0.29 and 0.28. The services were played by local programs written from their documentation: no account was created, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('محترف', 'Professional'),
  title: B('تكاملات Google وSlack وTelegram ومشروع الشهر', 'Google, Slack and Telegram, and the project of the month'),
  goal: B('تخرج نتائج برنامجك إلى حيث يعمل الناس: جدول يكتبون فيه، وسؤال في الهاتف يجيبون عنه بضغطة، ورسالة واحدة للفريق. وتعرف في كل مرة هل وصل الشيء، أم لم يصل، أم أنك لا تعرف. ثم تجمع أدوات الشهر كله في مساعد يعمل وحده أسابيع.',
    'You bring what your programs find to where people work: a table in which they write, a question on the phone that takes one press, and one message for the team. Each time you know whether it arrived, or did not, or that you do not know. Then you put the tools of the whole month together into an assistant that works on its own for weeks.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w36/d' + n))
};
