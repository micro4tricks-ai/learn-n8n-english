// n8n week 19 — RAG and vector databases.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متقدم', 'Advanced'),
  title: B('الـ RAG وقواعد الـ vectors', 'RAG and vector databases'),
  goal: B('تبني مساعداً يجيب من مستندات عميلك فقط (وليس من خياله): تقسّم المستندات وتحوّلها إلى embeddings وتخزّنها في vector store، وتسترجع الأجزاء المناسبة، وترد بمصادر، وتحدّث البيانات وتقيس الجودة.',
          'Build an assistant that answers only from your client\'s documents, not from imagination: split documents, turn them into embeddings stored in a vector store, retrieve the right parts, answer with sources, keep the data fresh and measure quality.'),
  days: [
    { title: B('فكرة الـ RAG', 'The idea of RAG'),
      goal: B('تفهم كيف يجعل الـ RAG الموديل يجيب من بياناتك.', 'Understand how RAG makes the model answer from your data.'),
      learn: [
        { h: B('لماذا RAG', 'Why RAG'),
          p: B('الموديل لا يعرف سياسات عميلك ولا منتجاته، وملفاته أكبر من الـ context. RAG = قبل أن يجيب، ابحث في المستندات عن الأجزاء المرتبطة بالسؤال وضعها في الـ prompt.', 'The model doesn\'t know your client\'s policies or products, and the files are bigger than the context. RAG = before answering, search the documents for the parts related to the question and put them in the prompt.'),
          ex: 'Question → search docs → top 4 chunks → prompt: "Answer only from <docs>…</docs>"' },
        { h: B('الـ embeddings', 'Embeddings'),
          p: B('embedding = نص محوَّل إلى قائمة أرقام (vector) تمثّل معناه. النصان المتقاربان في المعنى = vectors متقاربة، حتى لو اختلفت الكلمات. هذا ما يتيح البحث بالمعنى.', 'An embedding = text turned into a list of numbers (a vector) representing its meaning. Two texts with close meanings = close vectors, even with different words. That\'s what enables search by meaning.'),
          ex: '"refund policy" ≈ "how do I get my money back?"' },
        { h: B('semantic search', 'Semantic search'),
          p: B('بدلاً من البحث بالكلمة، تبحث بالمعنى: يتحوّل السؤال إلى embedding، ويُرجع الـ vector store أقرب الأجزاء بـ similarity score.', 'Instead of keyword search, you search by meaning: the question becomes an embedding, and the vector store returns the nearest chunks with a similarity score.'),
          ex: 'score 0.89 → very relevant\nscore 0.42 → probably not' }
      ],
      practice: [
        B('ارسم مسار RAG على ورقة: ingestion وretrieval.', 'Draw the RAG flow on paper: ingestion and retrieval.'),
        B('اكتب 5 أسئلة وأجزاء مستندات يمكن أن تجيبها، وقارن في ذهنك بين البحث بالكلمة والبحث بالمعنى.', 'Write 5 questions and document parts that answer them, and compare keyword vs. meaning search mentally.'),
        B('أنشئ credential لنموذج embeddings.', 'Create a credential for an embeddings model.'),
        B('اقرأ عن RAG في توثيق n8n واكتب ملخصاً من 5 جمل.', 'Read about RAG in the n8n docs and write a 5-sentence summary.')
      ],
      words: ['RAG', 'embeddings', 'vector store',
        { t: 'semantic search', m: B('بحث بالمعنى لا بالكلمات', 'search by meaning, not by words'), ex: '"money back" finds "refund policy"' },
        { t: 'similarity score', m: B('رقم يبيّن مدى قرب الجزء من السؤال', 'a number showing how close a chunk is to the question'), ex: '0.89' }],
      read: ['lib:n8n Docs: Advanced AI', 'lib:Hugging Face LLM Course'],
      challenge: B('اكتب «RAG design doc» من صفحة واحدة لمساعد لعميل متخيَّل: المستندات، والأسئلة المتوقعة، ومكان التخزين، وكيف ستقيس الجودة.', 'Write a one-page "RAG design doc" for an imagined client assistant: the documents, expected questions, storage and how you\'ll measure quality.'),
      quiz: [
        { q: B('ماذا يفعل RAG قبل الإجابة؟', 'What does RAG do before answering?'), o: [B('يبحث في المستندات ويضع الأجزاء في الـ prompt', 'searches the documents and puts parts in the prompt'), B('يدرّب النموذج', 'trains the model'), B('يمسح الذاكرة', 'clears memory')], a: 0, why: B('retrieval.', 'retrieval.') },
        { q: B('embedding هو:', 'An embedding is:'), o: [B('أرقام تمثّل معنى النص', 'numbers representing the text\'s meaning'), B('ملف PDF', 'a PDF file'), B('كلمة المرور', 'a password')], a: 0, why: B('vector.', 'A vector.') },
        { q: B('semantic search تجد:', 'Semantic search finds:'), o: [B('المعنى القريب حتى بكلمات مختلفة', 'close meaning even with different words'), B('الكلمة نفسها فقط', 'only the exact word'), B('الملفات الكبيرة', 'large files')], a: 0, why: B('بالمعنى.', 'By meaning.') }
      ] },

    { title: B('إدخال المستندات', 'Ingesting documents'),
      goal: B('تقسّم المستندات إلى أجزاء مع معلومات وصفية وتخزّنها.', 'Split documents into chunks with metadata and store them.'),
      learn: [
        { h: B('التقسيم', 'Splitting'),
          p: B('المستند الكبير يُقسَّم إلى chunks (500–1000 حرف مثلاً) مع overlap صغير (100) حتى لا تنقطع الفكرة. يقسّم Recursive Character Text Splitter عند الفقرات والجمل.', 'A large document is split into chunks (say 500–1,000 characters) with a small overlap (100) so ideas aren\'t cut off. The Recursive Character Text Splitter splits at paragraphs and sentences.'),
          ex: 'Chunk size: 800 · Overlap: 100' },
        { h: B('الـ metadata', 'Metadata'),
          p: B('خزّن مع كل chunk: اسم المستند، والقسم، والتاريخ، والرابط. ستحتاجها لذكر المصادر في الرد وللفلترة (سياسات 2026 فقط).', 'With each chunk store the document name, section, date and link. You\'ll need them for sources in replies and for filtering (2026 policies only).'),
          ex: '{ source: "refund-policy.pdf", section: "Returns", updated: "2026-09-01" }' },
        { h: B('مسار الإدخال', 'The ingestion flow'),
          p: B('ملفات (Drive أو رفع) ← Default Data Loader (يقرأ PDF/نصاً) ← Text Splitter ← Embeddings ← Vector Store (Insert). وهذا workflow منفصل عن الذي يجيب.', 'Files (Drive or upload) → Default Data Loader (reads PDF/text) → Text Splitter → Embeddings → Vector Store (Insert). A separate workflow from the answering one.'),
          ex: 'Drive folder "KB" → loader → splitter → embeddings → vector store' }
      ],
      practice: [
        B('جهّز 3 مستندات (سياسة، FAQ، دليل منتج).', 'Prepare 3 documents (a policy, an FAQ, a product guide).'),
        B('أنشئ ingestion workflow بـ Default Data Loader وText Splitter.', 'Build an ingestion workflow with the Default Data Loader and a Text Splitter.'),
        B('جرّب chunk size 300 و1000 وانظر إلى عدد الأجزاء.', 'Try chunk sizes of 300 and 1,000 and see the chunk count.'),
        B('أضف metadata لكل chunk.', 'Add metadata to every chunk.')
      ],
      words: [
        { t: 'Default Data Loader', m: B('node يقرأ المستندات ويجهّزها للـ vector store', 'a node that reads documents and prepares them for the vector store'), ex: 'PDF, text, JSON' },
        { t: 'text splitter', m: B('يقسّم النص الطويل إلى أجزاء', 'splits long text into chunks'), ex: 'Recursive Character Text Splitter' },
        { t: 'chunk size / overlap', m: B('حجم كل جزء والتداخل بين الأجزاء', 'the size of each chunk and the overlap between them'), ex: '800 / 100' },
        { t: 'metadata (chunk)', m: B('معلومات عن الجزء: المصدر والقسم والتاريخ', 'information about a chunk: source, section, date'), ex: 'source: refund-policy.pdf' },
        { t: 'ingestion', m: B('إدخال المستندات في الـ vector store', 'loading documents into the vector store'), ex: 'A separate ingestion workflow' }],
      read: [{ lib: 'n8n Docs: Advanced AI', what: B('اقرأ عن Document Loaders وText Splitters.', 'Read about document loaders and text splitters.') }],
      challenge: B('أنشئ ingestion يراقب مجلد Drive: أي ملف جديد يُقسَّم ويُخزَّن مع metadata، ويرسل لك عدد الأجزاء.', 'Build ingestion that watches a Drive folder: any new file is split and stored with metadata, and you get the chunk count.'),
      quiz: [
        { q: B('لماذا overlap بين الأجزاء؟', 'Why overlap between chunks?'), o: [B('حتى لا تنقطع الفكرة', 'so ideas aren\'t cut off'), B('للسرعة', 'for speed'), B('إجباري', 'required')], a: 0, why: B('سياق.', 'Context.') },
        { q: B('metadata بتفيد في:', 'Metadata helps with:'), o: [B('المصادر والفلترة', 'sources and filtering'), B('التشفير', 'encryption'), B('التصميم', 'design')], a: 0, why: B('معلومات عن الجزء.', 'Information about the chunk.') },
        { q: B('ingestion والإجابة:', 'Ingestion and answering:'), o: [B('workflows منفصلة', 'separate workflows'), B('يجب أن تكون معاً', 'must be together'), B('غير مهم', 'doesn\'t matter')], a: 0, why: B('وظائف مختلفة.', 'Different jobs.') }
      ] },

    { title: B('الـ vector stores', 'Vector stores'),
      goal: B('تختار vector store مناسباً للتجربة وللإنتاج.', 'Choose a suitable vector store for testing and for production.'),
      learn: [
        { h: B('للتجربة', 'For testing'),
          p: B('Simple Vector Store يخزّن في ذاكرة n8n: سريع للتجربة، لكنه يضيع مع الـ restart ولا يناسب البيانات الكثيرة.', 'The Simple Vector Store keeps data in n8n\'s memory: quick for testing, but lost on restart and unsuitable for lots of data.'),
          ex: 'Prototype with Simple Vector Store, then switch.' },
        { h: B('للإنتاج', 'For production'),
          p: B('PGVector (امتداد Postgres، وPostgres موجود لديك أصلاً)، وSupabase Vector Store، وQdrant (مفتوح المصدر، Docker)، وPinecone (خدمة سحابية). اختر حسب ما لدى العميل والتكلفة.', 'PGVector (a Postgres extension — you already have Postgres), Supabase Vector Store, Qdrant (open source, Docker) and Pinecone (a cloud service). Choose by what the client has and by cost.'),
          ex: 'Already on Postgres → PGVector\nNeed a managed service → Pinecone' },
        { h: B('نفس الـ embeddings', 'The same embeddings'),
          p: B('يجب استخدام نموذج الـ embeddings نفسه في الإدخال والبحث، وإلا فلن تصحّ مقارنة الأرقام. إذا غيّرت النموذج، أعد إدخال كل شيء.', 'You must use the same embeddings model for ingestion and search, or the numbers won\'t compare. If you change the model, re-ingest everything.'),
          ex: 'Ingest with model A → search with model A (never B)' }
      ],
      practice: [
        B('خزّن في Simple Vector Store وجرّب البحث.', 'Store in the Simple Vector Store and try a search.'),
        B('فعّل pgvector في Postgres (أو Supabase) وانقل التخزين.', 'Enable pgvector in Postgres (or Supabase) and move storage there.'),
        B('أو شغّل Qdrant في Docker وجرّبه.', 'Or run Qdrant in Docker and try it.'),
        B('اكتب مقارنة: Simple مقابل PGVector مقابل Qdrant مقابل Pinecone.', 'Write a comparison: Simple vs. PGVector vs. Qdrant vs. Pinecone.')
      ],
      words: [
        { t: 'Simple Vector Store', m: B('vector store في ذاكرة n8n للتجربة', 'an in-memory vector store for testing'), ex: 'Lost on restart.' },
        { t: 'PGVector', m: B('امتداد Postgres لتخزين الـ vectors', 'a Postgres extension for storing vectors'), ex: 'CREATE EXTENSION vector;' },
        { t: 'Qdrant', m: B('قاعدة vectors مفتوحة المصدر', 'an open-source vector database'), ex: 'Run it with Docker.' },
        { t: 'Pinecone', m: B('خدمة vectors سحابية مُدارة', 'a managed cloud vector service'), ex: 'No server to run.' },
        { t: 'embedding model', m: B('النموذج الذي يحوّل النص إلى vectors', 'the model that turns text into vectors'), ex: 'Use the same one to ingest and search.' }],
      read: ['lib:Self-hosted AI Starter Kit', { t: 'pgvector on GitHub', url: 'https://github.com/pgvector/pgvector', what: B('اقرأ Getting Started.', 'Read Getting Started.') }],
      challenge: B('انقل الـ ingestion الخاص بك من Simple إلى PGVector (أو Qdrant)، وتأكد أن البحث يُرجع النتائج نفسها بعد restart.', 'Move your ingestion from Simple to PGVector (or Qdrant) and confirm search returns the same results after a restart.'),
      quiz: [
        { q: B('لديك Postgres أصلاً:', 'You already run Postgres:'), o: ['PGVector', 'a new service always', 'Simple Vector Store in production'], a: 0, why: B('امتداد.', 'An extension.') },
        { q: B('غيّرت نموذج الـ embeddings:', 'You changed the embeddings model:'), o: [B('أعد إدخال كل المستندات', 're-ingest every document'), B('لا شيء', 'nothing'), B('غيّر الـ chunk size فقط', 'only change chunk size')], a: 0, why: B('لن تصحّ مقارنة الأرقام.', 'The numbers won\'t compare.') },
        { q: B('Simple Vector Store:', 'The Simple Vector Store is:'), o: [B('للتجربة؛ يضيع مع restart', 'for testing; lost on restart'), B('للإنتاج', 'for production'), B('الأسرع دائماً', 'always fastest')], a: 0, why: B('في الذاكرة.', 'In memory.') }
      ] },

    { title: B('الاسترجاع والإجابة', 'Retrieval and answering'),
      goal: B('تسترجع أنسب الأجزاء وترد بإجابة مبنية عليها مع المصادر.', 'Retrieve the best chunks and give an answer based on them, with sources.'),
      learn: [
        { h: B('الـ agent بأداة بحث', 'An agent with a search tool'),
          p: B('أسهل طريقة: AI Agent + Vector Store Tool (أو vector store كأداة retrieve). الـ agent يقرر متى يبحث، ويرد من النتائج. حدد top K (كم جزءاً يُرجع، 4–6 غالباً).', 'The easiest way: an AI Agent + a Vector Store Tool (or a vector store used as a retrieve tool). The agent decides to search and answers from the results. Set top K (how many chunks to return, usually 4–6).'),
          ex: 'Tool: search_kb — "Search the company knowledge base for policies and product info." Top K: 5' },
        { h: B('إجابة مبنية على المصادر', 'A grounded answer'),
          p: B('في الـ system message: «أجب من نتائج search_kb فقط. إذا لم تجد، فقل إنك لا تعرف واعرض التحويل إلى موظف. واذكر اسم المستند.» هذا يقلل الهلوسة كثيراً.', 'In the system message: "Answer only from search_kb results. If nothing is found, say you don\'t know and offer a human. Name the source document." This greatly reduces hallucination.'),
          ex: 'Answer: "You can return items within 14 days (source: refund-policy.pdf, Returns)."' },
        { h: B('الجودة', 'Quality'),
          p: B('إذا كانت النتائج غير مناسبة: chunks أصغر أو أكبر، أو metadata filter، أو reranking (ترتيب ثانٍ بنموذج أدق). وأحياناً يكون hybrid search (كلمات + معنى) أفضل للأكواد والأسماء.', 'If results are poor: smaller or larger chunks, a metadata filter, or reranking (re-ordering with a more precise model). Hybrid search (keywords + meaning) is sometimes better for codes and names.'),
          ex: 'Product code "X-200" → keyword search wins' }
      ],
      practice: [
        B('أنشئ AI Agent بـ Vector Store Tool على مستنداتك.', 'Build an AI Agent with a Vector Store Tool over your documents.'),
        B('اكتب system message يلزمه بالمصادر وبقول «لا أعرف».', 'Write a system message requiring sources and "I don\'t know".'),
        B('اسأل 10 أسئلة (منها 3 لا إجابة لها في المستندات).', 'Ask 10 questions (3 with no answer in the documents).'),
        B('جرّب top K 2 و8 وقارن.', 'Try top K of 2 and 8 and compare.')
      ],
      words: [
        { t: 'top K', m: B('عدد الأجزاء التي يُرجعها البحث', 'how many chunks a search returns'), ex: 'Top K: 5' },
        { t: 'Vector Store Tool', m: B('أداة تتيح للـ agent البحث في الـ vector store', 'a tool letting the agent search the vector store'), ex: 'search_kb' },
        { t: 'grounded answer', m: B('إجابة مبنية على المستندات لا من خيال النموذج', 'an answer based on documents, not the model\'s imagination'), ex: 'With a source name.' },
        { t: 'reranking', m: B('إعادة ترتيب النتائج بطريقة أدق', 're-ordering results more precisely'), ex: 'Top 20 → rerank → best 5' },
        { t: 'hybrid search', m: B('بحث بالكلمات والمعنى معاً', 'search by keywords and meaning together'), ex: 'Good for product codes.' }],
      read: ['lib:n8n Docs: AI Agent node', 'lib:Anthropic Courses'],
      challenge: B('أنشئ «policy assistant» لعميل متخيَّل: 5 مستندات، يجيب مع المصدر، ويقول إنه لا يعرف إذا لم يكن الجواب موجوداً، ويعمل على Telegram مع ذاكرة.', 'Build a "policy assistant" for an imagined client: 5 documents, answers with sources, says "I don\'t know" when the answer isn\'t there, on Telegram with memory.'),
      quiz: [
        { q: B('حتى لا تكون الإجابة مختلَقة:', 'So the answer isn\'t invented:'), o: [B('أجب من نتائج البحث فقط + المصدر', 'answer only from search results + source'), B('temperature أعلى', 'a higher temperature'), B('top K = 100', 'top K = 100')], a: 0, why: B('grounded.', 'grounded.') },
        { q: B('top K معناها:', 'top K means:'), o: [B('كم جزءاً يُرجَع', 'how many chunks come back'), B('عدد الأدوات', 'the number of tools'), B('حجم الملف', 'the file size')], a: 0, why: B('أقرب K.', 'The K nearest.') },
        { q: B('كود منتج مثل X-200 لا يُعثر عليه بالمعنى:', 'A product code like X-200 isn\'t found by meaning:'), o: ['hybrid search', 'more temperature', 'longer chunks only'], a: 0, why: B('الكلمات تساعد.', 'Keywords help.') }
      ] },

    { title: B('التحديث والتقييم', 'Keeping it fresh and evaluating'),
      goal: B('تحدّث البيانات عندما تتغيّر المستندات، وتقيس جودة البحث والإجابات.', 'Update the data when documents change, and measure search and answer quality.'),
      learn: [
        { h: B('البيانات القديمة', 'Stale data'),
          p: B('إذا تغيّرت سياسة وبقيت النسخة القديمة في الـ vector store، فسيجيب المساعد إجابة خاطئة. عند تعديل مستند: امسح أجزاءه القديمة (بالـ metadata source) وأدخل الجديد.', 'If a policy changed and the old version is still in the vector store, the assistant answers wrongly. When a document is edited, delete its old chunks (by source metadata) and ingest the new one.'),
          ex: 'On file update → delete where source = "refund-policy.pdf" → insert new chunks' },
        { h: B('إعادة البناء', 'Reindexing'),
          p: B('أحياناً يكون الأسهل إعادة بناء الكل: workflow يمسح الـ collection ويدخل كل المستندات من البداية (مثلاً كل أسبوع أو عندما تغيّر الإعدادات).', 'Sometimes it\'s easier to rebuild everything: a workflow that clears the collection and re-ingests every document (weekly, say, or when settings change).'),
          ex: 'Weekly: clear → ingest all → report chunk count' },
        { h: B('التقييم', 'Evaluation'),
          p: B('مجموعة أسئلة مع إجاباتها والمستند الصحيح. قس: هل أرجع البحث الجزء الصحيح؟ (retrieval) وهل الإجابة صحيحة ومن دون اختلاق؟ (answer). حسّن شيئاً واحداً وقس مرة أخرى.', 'A set of questions with answers and the right document. Measure: did the search return the right chunk? (retrieval) Is the answer correct and not invented? (answer). Improve one thing and measure again.'),
          ex: 'Retrieval hit rate: 18/20 · Answer correct: 16/20' }
      ],
      practice: [
        B('عدّل مستنداً وحدّث أجزاءه من دون أن تبقى منه نسختان.', 'Edit a document and update its chunks without leaving two versions.'),
        B('أنشئ workflow للـ reindex الكامل.', 'Build a full reindex workflow.'),
        B('أنشئ evaluation set من 15 سؤالاً مع المصدر الصحيح.', 'Build a 15-question evaluation set with the right source.'),
        B('قس retrieval وanswer قبل تغيير chunk size وبعده.', 'Measure retrieval and answers before and after changing the chunk size.')
      ],
      words: [
        { t: 'stale data', m: B('بيانات قديمة ما زالت موجودة بعد تغيّر المصدر', 'old data still present after the source changed'), ex: 'Last year\'s price list' },
        { t: 'reindexing', m: B('إعادة بناء الـ vector store من البداية', 'rebuilding the vector store from scratch'), ex: 'Weekly full reindex' },
        { t: 'upsert (vectors)', m: B('تحديث أجزاء مستند أو إضافتها', 'updating or adding a document\'s chunks'), ex: 'Replace chunks by source' },
        { t: 'retrieval hit rate', m: B('نسبة الأسئلة التي أرجع فيها البحث الجزء الصحيح', 'the share of questions where search returned the right chunk'), ex: '18/20' },
        { t: 'collection', m: B('مجموعة vectors في الـ vector store', 'a group of vectors in the vector store'), ex: 'kb_client_x' }],
      read: ['lib:Google Machine Learning Crash Course', 'lib:Prompt Engineering Guide'],
      challenge: B('اجعل «policy assistant» يتحدّث تلقائياً عند تعديل ملف في Drive، وأضف تقريراً أسبوعياً بنتيجة الـ evaluation set.', 'Make the "policy assistant" update itself when a Drive file changes, and add a weekly report of the evaluation-set score.'),
      quiz: [
        { q: B('تعدّلت سياسة:', 'A policy was edited:'), o: [B('امسح أجزاءها القديمة وأدخل الجديد', 'delete its old chunks and ingest the new one'), B('أضف الجديد فقط', 'just add the new one'), B('لا شيء', 'do nothing')], a: 0, why: B('منع البيانات القديمة.', 'Prevent stale data.') },
        { q: B('retrieval hit rate بيقيس:', 'Retrieval hit rate measures:'), o: [B('أرجع البحث الجزء الصحيح', 'whether search returned the right chunk'), B('سرعة الرد', 'reply speed'), B('التكلفة', 'cost')], a: 0, why: B('جودة البحث.', 'Search quality.') },
        { q: B('إعادة بناء كاملة:', 'A full rebuild:'), o: ['reindexing', 'rollback', 'retry'], a: 0, why: B('من البداية.', 'From scratch.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. يُفتح الأسبوع 20 عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 20 opens when you score 70% or more.'),
      review: [
        B('RAG وembeddings وsemantic search.', 'RAG, embeddings and semantic search.'),
        B('Data Loader وText Splitter وchunk/overlap وmetadata.', 'Data Loader, Text Splitter, chunk/overlap and metadata.'),
        B('Simple مقابل PGVector/Qdrant/Pinecone، ونموذج الـ embeddings نفسه.', 'Simple vs. PGVector/Qdrant/Pinecone, and the same embeddings model.'),
        B('top K وVector Store Tool وإجابة بمصادر وhybrid.', 'top K, the Vector Store Tool, answers with sources, and hybrid search.'),
        B('stale data وreindex وتقييم retrieval والإجابات.', 'Stale data, reindexing and evaluating retrieval and answers.')
      ],
      project: B('ابنِ «company knowledge assistant» كاملاً: ingestion من مجلد Drive إلى PGVector (أو Qdrant) مع metadata وتحديث تلقائي، وagent يجيب مع المصادر ويقول إنه لا يعرف ويحوّل إلى موظف، على Telegram والويب، مع ذاكرة، وevaluation set من 20 سؤالاً بنسبة retrieval والإجابات، وتقدير للتكلفة.',
                 'Build a complete "company knowledge assistant": ingestion from a Drive folder into PGVector (or Qdrant) with metadata and automatic updates, an agent that answers with sources, says "I don\'t know" and hands off to staff, on Telegram and the web with memory, plus a 20-question evaluation set with retrieval and answer scores and a cost estimate.'),
      test: [
        { q: B('RAG يحل مشكلة:', 'RAG solves the problem that:'), o: [B('النموذج لا يعرف بيانات عميلك', 'the model doesn\'t know your client\'s data'), B('بطء الإنترنت', 'the internet is slow'), B('التصميم', 'design')], a: 0, why: B('يحضر المعلومة.', 'It fetches the information.') },
        { q: B('النصان المتقاربان في المعنى:', 'Two texts with close meanings:'), o: [B('embeddings قريبة', 'have close embeddings'), B('يجب استخدام الكلمات نفسها', 'must share words'), B('لا توجد علاقة', 'are unrelated')], a: 0, why: B('بالمعنى.', 'By meaning.') },
        { q: B('chunk size 800 وoverlap 100 معناها:', 'Chunk size 800 and overlap 100 means:'), o: [B('أجزاء من 800 حرف تتداخل بـ 100', '800-character chunks overlapping by 100'), B('800 ملف', '800 files'), B('100 سؤال', '100 questions')], a: 0, why: B('تقسيم.', 'Splitting.') },
        { q: B('المصدر في الرد يأتي من:', 'The source in a reply comes from:'), o: ['chunk metadata', 'the temperature', 'the memory'], a: 0, why: B('source.', 'source.') },
        { q: B('vector store يضيع بعد restart:', 'A vector store lost after restart:'), o: ['Simple Vector Store', 'PGVector', 'Qdrant'], a: 0, why: B('في الذاكرة.', 'In memory.') },
        { q: B('يجب في الإدخال والبحث:', 'Both ingestion and search must use:'), o: [B('نموذج الـ embeddings نفسه', 'the same embeddings model'), B('الـ prompt نفسه', 'the same prompt'), B('الـ temperature نفسها', 'the same temperature')], a: 0, why: B('أرقام متوافقة.', 'Compatible numbers.') },
        { q: B('top K = 5:', 'top K = 5:'), o: [B('إرجاع 5 أجزاء', '5 chunks are returned'), B('5 أسئلة', '5 questions'), B('5 مستندات فقط في القاعدة', 'only 5 documents stored')], a: 0, why: B('الأقرب.', 'The nearest.') },
        { q: B('حتى لا يختلق المساعد:', 'So the assistant doesn\'t invent:'), o: [B('أجب من النتائج فقط، وإلا «لا أعرف»', 'answer only from results, else "I don\'t know"'), B('ذاكرة أكبر', 'more memory'), B('chunks أكبر فقط', 'only bigger chunks')], a: 0, why: B('grounded.', 'grounded.') },
        { q: B('reranking:', 'Reranking:'), o: [B('إعادة ترتيب النتائج بدقة', 're-ordering results more precisely'), B('إعادة الإدخال', 're-ingesting'), B('حذف', 'deleting')], a: 0, why: B('جودة.', 'Quality.') },
        { q: B('تعدّل مستند ونسخته القديمة ما زالت موجودة:', 'An edited document\'s old version is still stored:'), o: ['stale data', 'reranking', 'overlap'], a: 0, why: B('قديمة.', 'Outdated.') },
        { q: B('تقيس البحث بـ:', 'Measure search with:'), o: ['retrieval hit rate', 'the number of nodes', 'workflow name'], a: 0, why: B('هل رجع الجزء الصحيح؟', 'Did the right chunk come back?') },
        { q: B('ingestion workflow:', 'The ingestion workflow:'), o: [B('منفصل عن الذي يجيب', 'is separate from the answering one'), B('يجب أن يكون الـ workflow نفسه', 'must be the same workflow'), B('لا يحتاج إليه', 'is unnecessary')], a: 0, why: B('وظيفة مختلفة.', 'A different job.') }
      ] }
  ]
};
