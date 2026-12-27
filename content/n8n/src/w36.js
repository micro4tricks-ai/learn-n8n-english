// n8n week 36 — voice, images and the month 9 project: from speech to text, replying with voice, phone
// agents, understanding images, generating images safely, the month review.
// Written to the full standard (docs/CONTENT.md); the days live in ./w36/.
// HONESTY NOTE: this week was measured on 2026-12-28 on one PC with NO download and NO account anywhere.
// RUN FOR REAL: test speech made with the Windows voices already installed (Microsoft David and Zira en-US,
// Microsoft Naayf ar-SA), variants made with ffmpeg 9.1, transcribed offline with a Whisper model already on
// the machine (faster-whisper 1.2.1, GPU): file sizes per format; the same number coming back as "4471",
// "4,471" and words; a phone number gaining a digit in English and losing two in Arabic; a forced wrong
// language returning a shortened translation; fixed 20 s chunks splitting a number and an amount; what a
// voice said for written dates, times and currencies (transcribed back); n8n 2.42.5 posting a file as
// multipart to a local endpoint shaped like the usual transcription API; n8n describing a file by its NAME
// (an HTML page named .jpg called image/jpeg), fileSize being a formatted text, the first bytes telling the
// truth in a Code node, the file-access restriction; a published Webhook answering in 0.025 to 0.037 s, in
// 2.03 s with a 2 s wait, in 0.015 s when responding immediately. These are SYNTHETIC, clean voices: no
// real customer, no dialect, no street noise; loopback timings are a floor.
// NOT RUN, and each lesson says so: any cloud speech service or price; WhatsApp or Telegram media; any voice
// or telephony platform, any call; ANY model reading an image (none on the machine) and ANY image
// generation (days 4 and 5 make no claim about accuracy, quality, price or speed); image moderation; photo
// metadata; SSML; a custom voice. The number normalising, the round-trip check, the time budget, the call
// tool, the receipt cross-check, the image request built by code, the approval rules and the month
// project's assistant desk are this week's DESIGN, tried on a real n8n with fixed cases, and stated as such.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('محترف', 'Professional'),
  title: B('الصوت والصور ومشروع الشهر', 'Voice, images and the month project'),
  goal: B('توسّع مساعدك إلى ما بعد النص المكتوب: رسالة صوتية تصير نصاً يدخل المسار نفسه، ورد يُكتب للأذن، وأداة تصلح لمكالمة، وصورة تُعامل ملفاً وادعاءً، وصورة مولَّدة لا تُنشر بلا إنسان. وتختم الشهر التاسع بمدخل واحد لكل ما يرسله الزبون.',
    'Extend your assistant beyond typed text: a voice message becoming a text entering the same path, a reply written for the ear, a tool fit for a call, an image treated as a file and a claim, and a generated image not published without a person. You close month 9 with one entry for everything the customer sends.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w36/' + d)]; return require('./w36/' + d); })
};
