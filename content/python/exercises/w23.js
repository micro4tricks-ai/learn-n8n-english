// Code exercise of Python week 23 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('النماذج اللغوية تعيد أحياناً JSON داخل كلام. اكتب الدالة `read_reply(text)`: تأخذ ما بين أول `{` وآخر `}` وتحوّله إلى قاموس، وتقبله فقط إذا كان `category` واحداً من `bug` أو `question` أو `other`، وإلا تعيد `None`.',
  'Language models sometimes return JSON inside prose. Write `read_reply(text)`: take what lies between the first `{` and the last `}`, parse it, and accept it only when `category` is `bug`, `question` or `other`; otherwise return `None`.'),
starter: `import json

def read_reply(text):
    return json.loads(text)
`,
check: { test: `assert read_reply('{"category": "bug"}') == {"category": "bug"}, "plain JSON"
assert read_reply('Sure! Here it is: {"category": "question", "n": 1} Bye.') == {"category": "question", "n": 1}, "JSON inside text"
assert read_reply('{"category": "spam"}') is None, "unknown category"
assert read_reply("no json here") is None, "no JSON"
assert read_reply("{broken}") is None, "broken JSON"` },
hints: [B('`text.find("{")` و`text.rfind("}")` يعطيان الموضعين.', '`text.find("{")` and `text.rfind("}")` give the two positions.'), B('`json.loads` ترفع `ValueError` عند النص المعطوب.', '`json.loads` raises `ValueError` on broken text.')],
solution: `import json

def read_reply(text):
    start, end = text.find("{"), text.rfind("}")
    if start == -1 or end < start:
        return None
    try:
        data = json.loads(text[start:end + 1])
    except ValueError:
        return None
    return data if data.get("category") in ("bug", "question", "other") else None
`
} ];
