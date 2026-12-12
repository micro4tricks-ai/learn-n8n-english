// Code exercise of Python week 36 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('Slack يوقّع كل طلب. اكتب الدالة `is_from_slack(secret, timestamp, body, signature, now)`: التوقيع هو `v0=` ثم HMAC-SHA256 (hex) للنص `v0:{timestamp}:{body}`. ارفض أيضاً الطلب الأقدم من 300 ثانية.',
  'Slack signs every request. Write `is_from_slack(secret, timestamp, body, signature, now)`: the signature is `v0=` followed by the HMAC-SHA256 (hex) of `v0:{timestamp}:{body}`. Also refuse a request older than 300 seconds.'),
starter: `import hashlib, hmac

def is_from_slack(secret, timestamp, body, signature, now):
    return True
`,
check: { test: `import hmac, hashlib
_sig = "v0=" + hmac.new(b"example-secret", b"v0:1000:text=hi", hashlib.sha256).hexdigest()
assert is_from_slack("example-secret", 1000, "text=hi", _sig, 1100) is True, "valid"
assert is_from_slack("example-secret", 1000, "text=bye", _sig, 1100) is False, "changed body"
assert is_from_slack("example-secret", 1000, "text=hi", _sig, 2000) is False, "too old"` },
hints: [B('ابدأ بفحص العمر: `abs(now - timestamp) > 300`.', 'Check the age first: `abs(now - timestamp) > 300`.'), B('ابنِ النص `f"v0:{timestamp}:{body}"` ووقّعه، ثم `hmac.compare_digest`.', 'Build `f"v0:{timestamp}:{body}"`, sign it, then `hmac.compare_digest`.')],
solution: `import hashlib, hmac

def is_from_slack(secret, timestamp, body, signature, now):
    if abs(now - timestamp) > 300:
        return False
    base = f"v0:{timestamp}:{body}".encode()
    expected = "v0=" + hmac.new(secret.encode(), base, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)
`
} ];
