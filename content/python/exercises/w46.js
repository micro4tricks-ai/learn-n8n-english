// Code exercise of Python week 46 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('الطوابير السحابية قد تسلّم الرسالة أكثر من مرة. اكتب المعالج `handler(event, seen, charge)`: لكل سجل في `event["records"]` استدعِ `charge(amount)` مرة واحدة فقط لكل `id`، وأعد `{"processed": n, "skipped": m}`. إذا فشلت `charge` فلا تسجل المعرف.',
  'Cloud queues may deliver a message more than once. Write the handler `handler(event, seen, charge)`: for each record in `event["records"]` call `charge(amount)` only once per `id` and return `{"processed": n, "skipped": m}`. When `charge` fails, do not record the id.'),
starter: `def handler(event, seen, charge):
    for record in event["records"]:
        charge(record["amount"])
    return {"processed": len(event["records"]), "skipped": 0}
`,
check: { test: `_paid, _seen = [], set()
_e = {"records": [{"id": "a", "amount": 5}, {"id": "a", "amount": 5}, {"id": "b", "amount": 7}]}
assert handler(_e, _seen, _paid.append) == {"processed": 2, "skipped": 1}, "duplicates skipped"
assert handler(_e, _seen, _paid.append) == {"processed": 0, "skipped": 3} and _paid == [5, 7], "redelivery"
def _fail(amount):
    raise RuntimeError("down")
try:
    handler({"records": [{"id": "c", "amount": 1}]}, _seen, _fail)
except RuntimeError:
    pass
assert "c" not in _seen, "a failed charge can be retried"` },
hints: [B('افحص `record["id"] in seen` قبل الاستدعاء.', 'Check `record["id"] in seen` before the call.'), B('أضف المعرف إلى `seen` بعد نجاح `charge` لا قبله.', 'Add the id to `seen` after `charge` succeeds, not before.')],
solution: `def handler(event, seen, charge):
    processed = skipped = 0
    for record in event["records"]:
        if record["id"] in seen:
            skipped += 1
            continue
        charge(record["amount"])
        seen.add(record["id"])
        processed += 1
    return {"processed": processed, "skipped": skipped}
`
} ];
