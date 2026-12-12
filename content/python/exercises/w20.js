// Code exercise of Python week 20 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `parse_report_args(args)` باستخدام `argparse`: الخيار `--month` إلزامي وقيمته عدد صحيح من 1 إلى 12، و`--format` إما `csv` أو `html` وافتراضيه `csv`. أعد الكائن الناتج من `parse_args`.',
  'Write `parse_report_args(args)` with `argparse`: `--month` is a required whole number from 1 to 12, and `--format` is `csv` or `html`, `csv` by default. Return what `parse_args` gives.'),
starter: `import argparse

def parse_report_args(args):
    parser = argparse.ArgumentParser(prog="report")
    return parser.parse_args(args)
`,
check: { test: `_a = parse_report_args(["--month", "3"])
assert _a.month == 3 and _a.format == "csv", "defaults"
assert parse_report_args(["--month", "12", "--format", "html"]).format == "html", "html"
for _bad in ([], ["--month", "13"], ["--month", "1", "--format", "pdf"]):
    try:
        parse_report_args(_bad)
    except SystemExit:
        pass
    else:
        raise AssertionError("should be rejected: " + str(_bad))` },
hints: [B('`add_argument("--month", type=int, required=True, ...)`.', '`add_argument("--month", type=int, required=True, ...)`.'), B('الوسيط `choices` يحدد القيم المسموحة: `range(1, 13)` و`["csv", "html"]`.', '`choices` limits the allowed values: `range(1, 13)` and `["csv", "html"]`.')],
solution: `import argparse

def parse_report_args(args):
    parser = argparse.ArgumentParser(prog="report")
    parser.add_argument("--month", type=int, required=True, choices=range(1, 13))
    parser.add_argument("--format", choices=["csv", "html"], default="csv")
    return parser.parse_args(args)
`
} ];
