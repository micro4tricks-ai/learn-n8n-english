// Code exercise of JavaScript week 9 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('هذا تحقق نموذج التسجيل. اكتب `validate(form)` التي تعيد كائن الأخطاء (فارغاً إن كان كل شيء صحيحاً): `name: \'required\'` إذا كان فارغاً أو مسافات، و`email: \'invalid\'` إذا لم يكن بالشكل `a@b.c`، و`age: \'range\'` إذا لم يكن عدداً صحيحاً من 16 إلى 99. القيم كلها نصوص.',
  'This is a sign-up form’s checking. Write `validate(form)` returning an object of errors (empty when all is well): `name: \'required\'` when empty or only spaces, `email: \'invalid\'` when not shaped like `a@b.c`, `age: \'range\'` when not a whole number from 16 to 99. Every value is text.'),
starter: `function validate(form) {
  const errors = {};
  if (form.name === '') errors.name = 'required';
  return errors;
}
`,
check: { test: `expect(validate({ name: 'Mona', email: 'mona@example.com', age: '30' }), {}, 'valid form')
expect(validate({ name: '   ', email: 'mona@example', age: '15' }), { name: 'required', email: 'invalid', age: 'range' }, 'all wrong')
expect(validate({ name: 'A', email: 'a b@c.d', age: '20.5' }), { email: 'invalid', age: 'range' }, 'space and fraction')
expect(validate({ name: 'A', email: 'a@c.d', age: '' }), { age: 'range' }, 'no age')` },
hints: [B('نمط بسيط للبريد: `/^[^@ ]+@[^@ ]+\\.[^@ ]+$/`.', 'A simple email pattern: `/^[^@ ]+@[^@ ]+\\.[^@ ]+$/`.'), B('`Number.isInteger(Number(form.age))` مع حدود 16 و99.', '`Number.isInteger(Number(form.age))` with the limits 16 and 99.')],
solution: `function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'required';
  if (!/^[^@ ]+@[^@ ]+\\.[^@ ]+$/.test(form.email)) errors.email = 'invalid';
  const age = Number(form.age);
  if (!Number.isInteger(age) || age < 16 || age > 99) errors.age = 'range';
  return errors;
}
`
} ];
