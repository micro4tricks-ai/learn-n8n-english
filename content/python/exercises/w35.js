// Code exercise of Python week 35 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `sign(user, secret)` و`verify(token, secret)`: الرمز بالشكل `user.signature` حيث التوقيع HMAC-SHA256 بصيغة hex. تعيد `verify` اسم المستخدم إن كان التوقيع صحيحاً، وإلا `None`. قارن بـ `hmac.compare_digest`.',
  'Write `sign(user, secret)` and `verify(token, secret)`: the token is `user.signature`, the signature being HMAC-SHA256 in hex. `verify` returns the user when the signature is right, otherwise `None`. Compare with `hmac.compare_digest`.'),
starter: `import hashlib, hmac

def sign(user, secret):
    return user

def verify(token, secret):
    return token
`,
check: { test: `import hmac, hashlib
_t = sign("mona", "example-secret")
assert _t == "mona." + hmac.new(b"example-secret", b"mona", hashlib.sha256).hexdigest(), "token shape"
assert verify(_t, "example-secret") == "mona", "valid"
assert verify(_t, "other") is None, "wrong secret"
assert verify("admin." + _t.split(".")[1], "example-secret") is None, "changed user"
assert verify("garbage", "example-secret") is None, "no signature"` },
hints: [B('`hmac.new(secret.encode(), user.encode(), hashlib.sha256).hexdigest()`.', '`hmac.new(secret.encode(), user.encode(), hashlib.sha256).hexdigest()`.'), B('اقسم الرمز بـ `rpartition(".")` ثم أعد توقيع الاسم وقارن.', 'Split the token with `rpartition(".")`, sign the name again and compare.')],
solution: `import hashlib, hmac

def sign(user, secret):
    mac = hmac.new(secret.encode(), user.encode(), hashlib.sha256).hexdigest()
    return user + "." + mac

def verify(token, secret):
    user, dot, _ = token.rpartition(".")
    if dot and hmac.compare_digest(sign(user, secret), token):
        return user
    return None
`
} ];
