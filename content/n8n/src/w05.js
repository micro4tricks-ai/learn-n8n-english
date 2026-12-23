// n8n week 5 — Google Sheets, Gmail and Telegram in depth. Written to the full standard (docs/CONTENT.md); the days
// live in ./w05/. Labels checked against the node definitions of n8n 2.42.5. The graded drills check the data each
// workflow prepares; connecting the real Google and Telegram accounts is guided practice.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('Google Sheets وGmail وTelegram بعمق', 'Google Sheets, Gmail and Telegram in depth'),
  goal: B('تربط حساب Google وبوت Telegram بـ n8n في حاسوبك، وتستخدم Google Sheets قاعدة بيانات صغيرة دون تكرار، وترسل رسائل HTML بمرفقات وتقرأ البريد الوارد، وتبني بوتاً يرسل ويطلب موافقتك بزر.',
    'Connect a Google account and a Telegram bot to the n8n on your computer, use Google Sheets as a small database without duplicates, send HTML emails with attachments and read incoming mail, and build a bot that sends messages and asks for your approval with a button.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w05/' + d + '.js'); delete require.cache[f]; return require(f); })
};
