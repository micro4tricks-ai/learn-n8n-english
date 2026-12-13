// Code exercise of Python week 12 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `build_email(sender, to, subject, body)` التي تعيد كائن `EmailMessage` جاهزاً للإرسال، حيث `to` قائمة عناوين. لا ترسل شيئاً.',
  'Write `build_email(sender, to, subject, body)` that returns an `EmailMessage` ready to send, where `to` is a list of addresses. Do not send anything.'),
starter: `from email.message import EmailMessage

def build_email(sender, to, subject, body):
    msg = EmailMessage()
    return msg
`,
check: { test: `_m = build_email("me@example.com", ["a@example.com", "b@example.com"], "Report", "Hello")
assert _m["From"] == "me@example.com", "From"
assert _m["To"] == "a@example.com, b@example.com", "To = " + str(_m["To"])
assert _m["Subject"] == "Report", "Subject"
assert _m.get_content().strip() == "Hello", "body"` },
hints: [B('الرؤوس تُملأ مثل القاموس: `msg["Subject"] = subject`.', 'Headers are set like dict keys: `msg["Subject"] = subject`.'), B('العناوين تُجمع بـ `", ".join(to)`، ونص الرسالة بـ `msg.set_content(body)`.', 'Join the addresses with `", ".join(to)` and set the text with `msg.set_content(body)`.')],
solution: `from email.message import EmailMessage

def build_email(sender, to, subject, body):
    msg = EmailMessage()
    msg["From"] = sender
    msg["To"] = ", ".join(to)
    msg["Subject"] = subject
    msg.set_content(body)
    return msg
`
} ];
