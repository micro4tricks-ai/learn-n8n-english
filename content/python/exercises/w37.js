// Code exercise of Python week 37 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('قلب الاسترجاع في RAG: اكتب الدالة `top_k(query, docs, k)` حيث `query` متجه، و`docs` قاموس `اسم -> متجه`. أعد أسماء أقرب `k` وثائق حسب تشابه جيب التمام (cosine)، الأقرب أولاً.',
  'The heart of RAG retrieval: write `top_k(query, docs, k)` where `query` is a vector and `docs` a dict `name -> vector`. Return the names of the `k` closest documents by cosine similarity, closest first.'),
starter: `from math import sqrt

def top_k(query, docs, k):
    return list(docs)[:k]
`,
check: { test: `_d = {"far": [0, 1], "near": [2, 0.1], "mid": [1, 1], "opposite": [-1, 0]}
assert top_k([1, 0], _d, 2) == ["near", "mid"], str(top_k([1, 0], _d, 2))
assert top_k([0, 5], _d, 1) == ["far"], "length must not matter"` },
hints: [B('التشابه = الضرب النقطي مقسوماً على حاصل ضرب الطولين.', 'Similarity is the dot product divided by the product of the two lengths.'), B('رتّب الأسماء بـ `sorted(docs, key=..., reverse=True)` وخذ أول `k`.', 'Order the names with `sorted(docs, key=..., reverse=True)` and take the first `k`.')],
solution: `from math import sqrt

def top_k(query, docs, k):
    def cosine(v):
        dot = sum(a * b for a, b in zip(query, v))
        return dot / (sqrt(sum(a * a for a in query)) * sqrt(sum(b * b for b in v)))
    return sorted(docs, key=lambda name: cosine(docs[name]), reverse=True)[:k]
`
} ];
