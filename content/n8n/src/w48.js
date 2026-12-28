// n8n week 48 — the final capstone: choosing and designing, building, quality and running, delivery,
// presenting and the year ahead, and the journey's review.
// Written to the full standard (docs/CONTENT.md); the days live in ./w48/.
// HONESTY NOTE. "The repair shop" that runs through the week is INVENTED (three branches, devices, quotes),
// and every number about it is invented and said to be. The questions for choosing, the four-part requirement,
// the table of states, the limits of waiting, the rules for going on or back and the year's quarters are OUR
// design. Named ideas belong to others and are linked under "read": decision records (Michael Nygard), the C4
// model, the four kinds of documentation (Diátaxis), launches and canaries (Google's SRE books). Nothing here
// says how good a model is at pricing a repair, how long a capstone takes, or what work or income follows it:
// we measured none of it. Finishing the journey is not an accredited certificate and gives no title; the old
// version called this level "expert", and the lessons now say plainly not to write that.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('مشروع التخرج الأخير', 'The final capstone project'),
  goal: B('تجمع السنة كلها في نظام واحد له عمر: تختاره وتصممه، وتبنيه شرائح، وتثبت جودته بأدلة وتجارب كسر، وتسلّمه لمن يعيش معه، وتعرضه بأمانة، وتخطط لسنتك القادمة من ساعاتك الحقيقية.',
    'Gather the whole year into one system with a life: choose and design it, build it in slices, prove its quality by evidence and failure drills, hand it to whoever lives with it, present it honestly, and plan your coming year from your real hours.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w48/' + d)]; return require('./w48/' + d); })
};
