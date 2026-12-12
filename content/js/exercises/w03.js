// Code exercise of JavaScript week 3 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اطبع الأرقام من 1 إلى 15، كل رقم في سطر. اطبع `Fizz` بدلاً من الرقم الذي يقبل القسمة على 3، و`Buzz` على 5، و`FizzBuzz` على كليهما.',
  'Print the numbers 1 to 15, one per line. Print `Fizz` for a number divisible by 3, `Buzz` for 5, and `FizzBuzz` for both.'),
starter: `for (let n = 1; n <= 15; n++) {
  console.log(n);
}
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
hints: [B('الرقم يقبل القسمة على 3 إذا كان `n % 3 === 0`.', 'A number is divisible by 3 when `n % 3 === 0`.'), B('اختبر 15 أولاً، ثم 3، ثم 5.', 'Test 15 first, then 3, then 5.')],
solution: `for (let n = 1; n <= 15; n++) {
  if (n % 15 === 0) console.log('FizzBuzz');
  else if (n % 3 === 0) console.log('Fizz');
  else if (n % 5 === 0) console.log('Buzz');
  else console.log(n);
}
`
} ];
