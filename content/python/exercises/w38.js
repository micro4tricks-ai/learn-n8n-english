// Code exercise of Python week 38 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب حلقة الوكيل `run_agent(model, tools, max_steps)`. الدالة `model(history)` تعيد إما `{"tool": name, "args": {...}}` أو `{"answer": text}`. نفّذ الأداة وأضف نتيجتها إلى `history`، وإن كانت الأداة غير موجودة فأضف النص `unknown tool`. أعد الجواب، أو `None` إذا انتهت الخطوات.',
  'Write the agent loop `run_agent(model, tools, max_steps)`. `model(history)` returns either `{"tool": name, "args": {...}}` or `{"answer": text}`. Run the tool and append its result to `history`; for a tool that does not exist append `unknown tool`. Return the answer, or `None` when the steps run out.'),
starter: `def run_agent(model, tools, max_steps):
    history = []
    step = model(history)
    return step.get("answer")
`,
check: { test: `def _model(h):
    if not h:
        return {"tool": "add", "args": {"a": 2, "b": 3}}
    if len(h) == 1:
        return {"tool": "nope", "args": {}}
    return {"answer": "%s, %s" % (h[0], h[1])}
assert run_agent(_model, {"add": lambda a, b: a + b}, 5) == "5, unknown tool", "full loop"
_n = []
def _stuck(h):
    _n.append(1)
    return {"tool": "add", "args": {"a": 1, "b": 1}}
assert run_agent(_stuck, {"add": lambda a, b: a + b}, 4) is None and len(_n) == 4, "stop after max_steps"` },
hints: [B('حلقة `for` على `range(max_steps)` تستدعي `model(history)` كل مرة.', 'A `for` loop over `range(max_steps)` calls `model(history)` each time.'), B('نفّذ الأداة هكذا: `tools[name](**step["args"])`.', 'Run a tool with `tools[name](**step["args"])`.')],
solution: `def run_agent(model, tools, max_steps):
    history = []
    for _ in range(max_steps):
        step = model(history)
        if "answer" in step:
            return step["answer"]
        tool = tools.get(step["tool"])
        history.append(tool(**step["args"]) if tool else "unknown tool")
    return None
`
} ];
