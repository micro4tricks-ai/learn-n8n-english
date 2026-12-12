// The «module» section type of modules.html: a topic shared by the journeys, explained once.
// Section fields: items (parts: t, body, ex), mistakes (t, body, ex), tasks (q, a, ex),
// weeks ([track, week, day]) and links ({t, url}). An example `ex` is a list of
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
    var weeks = '<div class="prose"><h3>' + esc(B('الأسابيع المرتبطة في الرحلات', 'Related journey weeks')) + '</h3></div><div class="md-links">' + sec.weeks.map(function(w){
      var t = TRACKS[w[0]];
      return '<a href="' + w[0] + '.html#journey?w=' + w[1] + '&amp;d=' + w[2] + '">' + esc(B(t[0], t[1]) + ' · ' + B('الأسبوع ', 'Week ') + w[1]) + '</a>';
    }).join('') + '</div>';
    var links = '<div class="prose"><h3>' + esc(B('التوثيق والمراجع الرسمية', 'Official documentation')) + '</h3></div><div class="md-links">' + sec.links.map(function(l){
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(L(l.t)) + ' ↗</a>';
    }).join('') + '</div>';
    el.innerHTML = parts + mistakes + tasks + weeks + links;

    el.addEventListener('click', function(e){
      var b = e.target.closest('button[data-copy]');
      if(b) S.copy(codes[b.getAttribute('data-copy')], b);
    });
  });
})();
