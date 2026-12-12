// Code exercise of Python week 17 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الصنف `Account`: يبدأ برصيد `balance` (صفر افتراضياً)، وله `deposit(amount)` و`withdraw(amount)`. السحب الأكبر من الرصيد أو المبلغ غير الموجب يرفع `ValueError`.',
  'Write the class `Account`: it starts with a `balance` (zero by default) and has `deposit(amount)` and `withdraw(amount)`. Withdrawing more than the balance, or an amount that is not positive, raises `ValueError`.'),
starter: `class Account:
    def __init__(self, balance=0):
        self.balance = balance

    def deposit(self, amount):
        pass

    def withdraw(self, amount):
        pass
`,
check: { test: `_a = Account()
_a.deposit(100)
_a.withdraw(30)
assert _a.balance == 70, "balance = " + str(_a.balance)
for _bad in (lambda: _a.withdraw(1000), lambda: _a.deposit(-5), lambda: _a.withdraw(0)):
    try:
        _bad()
    except ValueError:
        pass
    else:
        raise AssertionError("a ValueError was expected")
assert _a.balance == 70 and Account(5).balance == 5, "balance must not change after an error"` },
hints: [B('غيّر الرصيد عن طريق `self.balance`.', 'Change the balance through `self.balance`.'), B('تحقق من الشرط أولاً ثم `raise ValueError("...")` قبل أي تعديل.', 'Check the condition first and `raise ValueError("...")` before changing anything.')],
solution: `class Account:
    def __init__(self, balance=0):
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def withdraw(self, amount):
        if amount <= 0 or amount > self.balance:
            raise ValueError("bad amount")
        self.balance -= amount
`
} ];
