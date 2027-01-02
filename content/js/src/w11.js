// JavaScript week 11 — layout: flexbox, grid, things that stick or lie on top, one page for every screen, and the way from a drawing to a page; the shop's board of today's orders as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w11/. Checked 2027-01-02 in Edge and Chrome. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('التخطيط: كل شيء في مكانه', 'Layout: everything in its place'),
  goal: B('ترتّب أي صفحة وتعرف أي أداة تختار: فلِكس لصف، وشبكة لصفوف وأعمدة، والتصاق لما يجب أن يبقى ظاهراً. وصفحة واحدة تعمل على هاتف ضيق وشاشة واسعة وورقة، وتصمد أمام أطول اسم وأمام يوم بلا طلبات. والمشروع لوحة طلبات اليوم في المتجر، من رسم بالقلم إلى صفحة يقيسها فاحص بأربعة مقاسات.',
    'You arrange any page and know which tool to choose: flexbox for a row, a grid for rows and columns, and sticking for what has to stay in view. One page works on a narrow phone, on a wide screen and on paper, and holds the longest name and a day without orders. The project is the shop\'s board of today\'s orders, from a drawing in pencil to a page that a checker measures at four widths.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w11/d' + n))
};
