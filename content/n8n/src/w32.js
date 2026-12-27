// n8n week 32 — documents, OCR and the month 8 project: the document pipeline, text or scanned PDFs,
// extraction with a model, human review, generating and signing documents, and the month project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w32/.
// HONESTY NOTE: there is no OCR program and no vision model on the machine this week was prepared on
// (a download needs the owner), so NO OCR and NO vision model was run, and the lessons quote no accuracy,
// speed or price for them. No HTML-to-PDF converter and no e-signature provider was run either. What was
// run for real on 2026-12-27 and 28, on n8n 2.42.5, postgres:16 and a local Ollama with the text model
// qwen2.5:3b, on sample PDFs made locally with PyMuPDF: a file uploaded to a Webhook (the binary property
// `file`); the Crypto node's SHA256 of a file (and that its output carries no binary); Extract From PDF on a
// text, a scanned, a mixed, a locked, a fake and an Arabic file, with Join Pages on and off, Max Pages and
// Keep Source; field extraction from the extracted text through HTTP Request with a JSON schema in `format`
// (three identical right answers, a wrong printed total copied and caught by a rule, and two invented lines
// on an empty text); a Wait node resumed through its signed URL (once, 409 the second time, 401 without the
// signature, still working after a restart); the HTML node not escaping values, Convert to File making an
// .html file with the type text/plain, the same input giving the same fingerprint; and in Postgres: a
// fingerprint key and a business key against duplicates, guarded statuses, a corrections table read with
// FILTER and IS DISTINCT FROM, and an archive with a unique path and a keep-until date. The review sample
// and the retention periods are examples for the queries, not measured rates and not law; each lesson says
// so and sends the learner to their client's documents and legal adviser.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('محترف', 'Professional'),
  title: B('المستندات والـ OCR ومشروع الشهر', 'Documents, OCR and the month project'),
  goal: B('تحوّل أكوام الورق والـ PDF إلى بيانات يوثق بها: تستقبل المستندات وتمنع تكرارها، وتعرف النصي من الممسوح، وتستخرج الحقول بموديل تتحقق منه قواعد، ويراجع إنسان ما لا تثق به، وتولّد مستنداتك وتؤرشفها.',
    'Turn piles of paper and PDFs into data that is trusted: receive documents and stop their duplicates, tell the text one from the scanned, extract the fields with a model rules verify, have a person review what you do not trust, and generate and archive your own documents.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w32/' + d + '.js'); delete require.cache[f]; return require(f); })
};
