// The hidden check of a drill where the learner writes tests: they must pass on the right module, and at least one must fail on each broken copy.
// mut('shop', source of the right module, [[what is broken, old text, new text], …], more Python checks on `text` of the learner's file)
module.exports = (mod, good, bads, more) => ({
  file: `test_${mod}.py`,
  test: `import contextlib, io, pathlib, sys, pytest
sys.dont_write_bytecode = True
GOOD = ${JSON.stringify(good)}
BROKEN = ${JSON.stringify(bads)}
def _run(source):
    pathlib.Path("${mod}.py").write_text(source, encoding="utf-8")
    for name in ("${mod}", "test_${mod}"):
        sys.modules.pop(name, None)
    said = io.StringIO()
    with contextlib.redirect_stdout(said):
        code = int(pytest.main(["-q", "--no-header", "-p", "no:cacheprovider", "test_${mod}.py"]))
    return code, said.getvalue()
code, said = _run(GOOD)
assert code != 5, "pytest found no tests: their names start with test_"
assert code == 0, "your tests must pass on the right code:\\n" + said[-700:]
text = pathlib.Path("test_${mod}.py").read_text(encoding="utf-8")
${more || ''}
for what, old, new in BROKEN:
    assert GOOD.count(old) >= 1, old
    assert _run(GOOD.replace(old, new))[0] == 1, "no test of yours notices this mistake: " + what
`
});
