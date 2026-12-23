// n8n week 19 — RAG and vector stores: the idea (embeddings, searching by meaning, scores), ingesting documents
// (chunks, overlap, metadata), vector stores, retrieval and answering, keeping it fresh and evaluating.
// Written to the full standard (docs/CONTENT.md); the days live in ./w19/.
// Run on a real n8n 2.42.5 with the Simple Vector Store, nomic-embed-text and a local 3B chat model through Ollama
// (2026-12-23), six FAQ texts: a search item is { document: { pageContent, metadata }, score }; top scores were
// 0.777 and 0.710 for two answerable questions and 0.479 and 0.408 for two unanswerable ones (a search always
// returns something); the same question in Arabic against English texts kept the right chunk first with a small
// gap (0.453 against 0.418); a 903-character text was one chunk with Text Splitting = Simple and six chunks with a
// Recursive Character Text Splitter (200, overlap 40), the second starting mid-sentence; an agent with the store as
// a tool and a strict "I do not know" rule never called the tool, and told to always search it answered an
// unrelated question from an unrelated chunk; a grounded chain refused an answerable question.
// PGVector, Qdrant and the hosted stores were not run: what is said about them comes from the n8n documentation.
// The drills need no model.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متقدم', 'Advanced'),
  title: B('الـ RAG والـ Vector databases', 'RAG and vector databases'),
  goal: B('تجعل النموذج يجيب من مستنداتك أنت: تخزّن المستندات مقاطع بمتجهاتها ومصادرها، وتبحث بالمعنى وتقرأ الدرجات، وتمنع الجواب حين لا يوجد مقطع قريب، وتعيد المصدر مع كل جواب، وتبقي المعرفة محدَّثة وتقيسها بأرقام.',
    'Make the model answer from your own documents: store the documents as chunks with their vectors and sources, search by meaning and read the scores, block the answer when no chunk is near, return the source with every answer, and keep the knowledge updated and measured with figures.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w19/' + d + '.js'); delete require.cache[f]; return require(f); })
};
