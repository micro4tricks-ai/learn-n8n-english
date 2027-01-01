// Python week 37 — questions about your own documents (RAG): meaning in numbers, pieces, a search by words and by meaning with rights and dates in it, answers with the words of the page below them, and measuring before you change; and a project, a desk that answers from a handbook.
// Written to the full standard (docs/CONTENT.md); the days live in ./w37/. Checked 2027-01-01 with Python 3.14 here and in the page. The measurements are our own, with Ollama 0.40, nomic-embed-text and qwen2.5:3b on a desktop computer; Claude and Voyage AI were read about and not called, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('اسأل مستنداتك: المعنى والبحث وRAG', 'Ask your documents: meaning, search and RAG'),
  goal: B('يسأل الناس دليل المتجر بكلماتهم، بالعربية أو بالإنجليزية. فيجد برنامجك الصفحة بالكلمات وبالمعنى، ويقرؤها نموذج صغير على حاسوبك، وتظهر تحت كل جملة كلمات الصفحة نفسها. لا يصل إلى أحد ما لا يحق له، ويقول البرنامج «لا أعرف» حين لا يعرف. وكل رقم في الأسبوع قسناه بأنفسنا، وتتعلم كيف تقيس أنت.',
    'People ask the handbook of a shop in their own words, in Arabic or in English. Your program finds the page by its words and by its meaning, a small model on your own computer reads it, and below each sentence stand the words of the page. Nobody gets what they may not read, and the program says “I do not know” when it does not know. We measured each number of this week ourselves, and you learn how to measure your own.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w37/d' + n))
};
