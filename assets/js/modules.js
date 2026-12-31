// The «module» section type of modules.html: a topic shared by the journeys, explained once.
// Section fields: items (parts: t, body, ex), mistakes (t, body, ex), tasks (q, a, ex),
// quiz (optional: {q, o: [options], a: index, why}), weeks ([track, week, day]) and links ({t, url}). An example `ex` is a list of
// { code, out?, run? }: `run` says how it was checked (see docs/ARCHITECTURE.md), the page shows code and out.
(function(){
  var S = window.SITE, B = S.B, L = S.L, esc = S.esc;
  var TRACKS = { n8n: ['n8n', 'n8n'], python: ['بايثون', 'Python'], js: ['جافاسكريبت', 'JavaScript'], english: ['الإنجليزية', 'English'] };

  SECTIONS.type('module', function(el, sec){
    var codes = [];
    function pre(text){ return '<pre tabindex="0" class="md-code" dir="ltr"><code>' + esc(text) + '</code></pre>'; }
    function examples(list){
      return (list || []).map(function(x){
        var code = String(L(x.code));
        codes.push(code);
        return pre(code) + '<div class="jr-actions"><button type="button" class="copy-btn" data-copy="' + (codes.length - 1) + '">' + esc(B('نسخ', 'Copy')) + '</button></div>' +
          (x.out ? '<p class="sub-note">' + esc(B('الناتج:', 'Output:')) + '</p>' + pre(x.out) : '');
      }).join('');
    }
    function stack(html){ return '<div style="display:grid;grid-template-columns:minmax(0,1fr);gap:14px">' + html + '</div>'; }
    function card(title, html){ return '<article class="md-card"><div class="md-top"><h4>' + esc(title) + '</h4></div>' + html + '</article>'; }
    function group(title, cards){ return '<div class="prose"><h3>' + esc(title) + '</h3></div>' + stack(cards); }

    var parts = stack(sec.items.map(function(it){
      return card(L(it.t), '<div class="md-body">' + S.md(it.body) + '</div>' + examples(it.ex));
    }).join(''));
    var mistakes = group(B('أخطاء شائعة', 'Common mistakes'), sec.mistakes.map(function(m){
      return card(L(m.t), '<div class="md-body">' + S.md(m.body) + '</div>' + examples(m.ex));
    }).join(''));
    var tasks = group(B('تمارين مع الحلول', 'Practice tasks with answers'), sec.tasks.map(function(t, i){
      return card(B('تمرين ', 'Task ') + (i + 1), '<div class="md-body">' + S.md(t.q) + '</div>' +
        '<details class="ans"><summary>' + esc(B('اعرض الحل', 'Show the answer')) + '</summary>' + (t.a ? '<div class="md-body">' + S.md(t.a) + '</div>' : '') + examples(t.ex) + '</details>');
    }).join(''));
    var qs = sec.quiz || [], picked = {};
    function quizHtml(){
      var n = Object.keys(picked).length, right = qs.filter(function(q, k){ return picked[k] === q.a; }).length;
      return qs.map(function(q, k){
        var a = picked[k];
        return '<div class="q-card"><div class="qn">' + (k + 1) + ' / ' + qs.length + '</div><div class="qq">' + S.md(q.q) + '</div><div class="q-opts">' +
          S.order(q.o.length, sec.id + '-mq' + k).map(function(i){
            var cls = a == null ? '' : i === q.a ? ' right' : i === a ? ' wrong' : '';
            return '<button type="button" class="q-opt' + cls + '" data-k="' + k + '" data-o="' + i + '"' + (a != null ? ' disabled' : '') + '>' + S.codeText(L(q.o[i]), S.inline) + '</button>';
          }).join('') + '</div>' +
          (a != null ? '<div class="q-why">' + esc(a === q.a ? B('✓ صحيح.', '✓ Right.') : B('✗ الإجابة الصحيحة مظلَّلة بالأخضر.', '✗ The right answer is in green.')) + ' ' + S.md(q.why) + '</div>' : '') + '</div>';
      }).join('') + (qs.length && n === qs.length ? '<p class="sub-note" role="status">' + esc(B('نتيجتك: ' + right + ' من ' + qs.length, 'Your score: ' + right + ' of ' + qs.length)) +
        ' <button type="button" class="link-btn" data-again>' + esc(B('أعد الاختبار', 'Try again')) + '</button></p>' : '');
    }
    var quiz = qs.length ? '<div class="prose"><h3>' + esc(B('اختبر فهمك', 'Check yourself')) + '</h3></div><div class="wk-quiz">' + quizHtml() + '</div>' : '';
    var weeks = '<div class="prose"><h3>' + esc(B('الأسابيع المرتبطة في الرحلات', 'Related journey weeks')) + '</h3></div><div class="md-links">' + sec.weeks.map(function(w){
      var t = TRACKS[w[0]];
      return '<a href="' + w[0] + '.html#journey?w=' + w[1] + '&amp;d=' + w[2] + '">' + esc(B(t[0], t[1]) + ' · ' + B('الأسبوع ', 'Week ') + w[1]) + '</a>';
    }).join('') + '</div>';
    var links = '<div class="prose"><h3>' + esc(B('التوثيق والمراجع الرسمية', 'Official documentation')) + '</h3></div><div class="md-links">' + sec.links.map(function(l){
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(L(l.t)) + ' ↗</a>';
    }).join('') + '</div>';
    el.innerHTML = parts + mistakes + tasks + quiz + weeks + links;

    el.addEventListener('click', function(e){
      var b = e.target.closest('button[data-copy]');
      if(b) return S.copy(codes[b.getAttribute('data-copy')], b);
      var o = e.target.closest('button[data-o]'), again = e.target.closest('button[data-again]');
      if(!o && !again) return;
      if(again) picked = {}; else picked[o.getAttribute('data-k')] = +o.getAttribute('data-o');
      var box = el.querySelector('.wk-quiz');
      box.innerHTML = quizHtml();
      // the pressed button is gone: keep the keyboard focus on the same question
      var card = box.children[again ? 0 : +o.getAttribute('data-k')];
      card.setAttribute('tabindex', '-1'); card.focus({ preventScroll: true });
    });
  });
})();
