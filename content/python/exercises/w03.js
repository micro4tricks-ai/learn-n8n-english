// Code exercise of Python week 3 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اطبع الأرقام من 1 إلى 15، كل رقم في سطر. إذا كان الرقم يقبل القسمة على 3 فاطبع `Fizz` بدلاً منه، وعلى 5 اطبع `Buzz`، وعليهما معاً `FizzBuzz`.',
  'Print the numbers 1 to 15, one per line. Print `Fizz` instead of a number divisible by 3, `Buzz` if divisible by 5, and `FizzBuzz` if divisible by both.'),
starter: `for n in range(1, 16):
    print(n)
`,
check: { out: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz` },
hints: [B('الرقم يقبل القسمة على 3 إذا كان `n % 3 == 0`.', 'A number is divisible by 3 when `n % 3 == 0`.'), B('اختبر حالة القسمة على 15 أولاً، ثم 3، ثم 5.', 'Test the 15 case first, then 3, then 5.')],
solution: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
`
} ];
