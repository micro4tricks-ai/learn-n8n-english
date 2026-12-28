// n8n week 42 — privacy and personal data: the laws, privacy by design, people's rights, data in logs
// and AI, agreements and breaches.
// Written to the full standard (docs/CONTENT.md); the days live in ./w42/.
// HONESTY NOTE: this week is written by an engineer for engineers and is NOT legal advice. Every legal
// statement in it was checked on 2026-12-28 against the official texts, and nothing legal is said from
// memory: GDPR (Regulation (EU) 2016/679, the Official Journal text on EUR-Lex), the Saudi Personal Data
// Protection Law and its Implementing Regulation (the Bureau of Experts' Arabic text, SDAIA's English
// editions), and Egypt's Law No. 151 of 2020 with its Executive Regulations (the Official Gazette scans,
// the Personal Data Protection Center's site). One thing we first believed was wrong and was corrected
// from the text (Egypt: a breach touching national security is notified "immediately", not within a
// number of hours). One thing is in motion: a signed EU amendment that raises the 250-person exemption
// for the record of processing to 1000 persons was, on 2026-12-28, still awaiting publication in the
// Official Journal, so it is not in force. NOT verified, and the lessons say so: the scope articles of
// the Saudi and the Egyptian laws, the Egyptian penalties, the GDPR chapter on transfers, how each law
// wants identity checked, which records another law obliges you to keep, and the 2026 draft amendments
// to the Saudi Implementing Regulation. Two dates of the Saudi law are our calculation from its text.
// RUN FOR REAL on 2026-12-28 on an isolated local n8n 2.42.5 (its own data folder, no account, an
// invented person): what one webhook execution stores (the whole request, body and headers, whatever
// later nodes keep); "do not save successful executions" still writing the row and marking it deleted;
// the saving and pruning defaults read from the installed n8n's own configuration code; pruning by count
// really deleting rows and their data; a text search of execution_data finding one person; a non-JSON
// body answered 422 with no execution. NOT RUN: deleting one execution from the editor or the API (both
// need an account), pruning by age, the redaction feature that exists in the code, any AI provider, any
// real incident, any real request from a person. The purpose table, the minimiser, the token function
// (not cryptography), the masking functions, the due-date and breach clocks, the registers and the
// project's request desk are this week's DESIGN; the clocks take their periods from the request, because
// a period is a legal fact read from the text. Week 22 introduced the data map and the retention
// settings; this week builds the practice around them.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('الخصوصية والبيانات الشخصية', 'Privacy and personal data'),
  goal: B('تبني Workflows تحترم بيانات الناس: تعرف ما هي البيانات الشخصية وأي قانون تفتحه، وتأخذ أقل وتعرف كم يبقى كل شيء، وتجيب طلب شخص في موعده، وتمنع البيانات من التسرّب إلى السجلات والنماذج، وتعرف ما تفعله في الساعات التي تلي تسرّباً. كمهندس، لا كمحامٍ.',
    'Build workflows that respect people’s data: know what personal data is and which law to open, take less and know how long everything stays, answer a person’s request on its date, keep data from leaking into logs and models, and know what to do in the hours after a leak. As an engineer, not as a lawyer.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w42/' + d)]; return require('./w42/' + d); })
};
