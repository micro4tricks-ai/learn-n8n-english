/* english.html: what goes inside its sections (their titles and texts: content/sections/english.js; the data:
 * assets/js/english-data.js) and the code behind them, run once all the sections are in place. */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L;
  X.type('journey', function(el, sec){
    el.innerHTML = '<div class="sprint-intro">' + S.md(sec.intro) + '<div class="rhythm" aria-label="' + S.esc(B('تقسيم اليوم', 'Daily breakdown')) + '">' +
      sec.rhythm.map(function(r){ return '<span>' + S.esc(L(r)) + '</span>'; }).join('') + '</div><p class="honest">' + S.esc(L(sec.note)) + '</p></div><div id="journeyApp"></div>';
  });
  X.type('quiz', function(el){
    el.innerHTML = '<div class="cat-tabs" id="quizTabs"></div><div class="quiz-score" id="quizScore"></div><div class="quiz-list" id="quizList"></div>';
  });
  X.type('reading', function(el){
    el.innerHTML = '<div class="cat-tabs" id="rdTabs"></div><div class="ex-grid" id="rdGrid"></div>';
  });
  X.type('terms', function(el){
    el.innerHTML = '<p class="section-desc" id="termsDesc"></p><div class="mode-row" id="modeRow"></div>' +
      '<div id="flashBox" class="flash-wrap" hidden><button type="button" class="flash" id="flashCard" aria-live="polite"></button><div class="flash-ctl">' +
      '<button type="button" class="cat-tab" id="flashPrev">' + B('السابق', 'Previous') + '</button><button type="button" class="cat-tab" id="flashSpeak">' + B('انطق', 'Say it') + '</button>' +
      '<button type="button" class="cat-tab know" id="flashKnow"></button><button type="button" class="cat-tab" id="flashNext"></button>' +
      '<button type="button" class="cat-tab" id="flashShuffle">' + B('اخلط الترتيب', 'Shuffle') + '</button></div><div class="flash-meta" id="flashMeta"></div></div>' +
      '<div id="listBox"><h3 class="sub-h">' + B('كلمات اليوم المفتوح في الأسبوع المكثّف', 'Words for the day you have open in the intensive week') + '</h3><p class="sub-note" id="focusLabel"></p>' +
      '<div class="vocab-grid" id="focusGrid" style="margin-bottom:22px;"></div></div>' +
      '<div class="progress-bar"><div class="progress-fill" id="vocabFill"></div></div><div class="progress-txt" id="vocabTxt"></div>' +
      '<div class="lib-tools" style="margin-top:12px;"><label class="lib-search" for="termSearch"><span>' + B('ابحث:', 'Search:') + '</span>' +
      '<input type="search" id="termSearch" placeholder="' + S.esc(B('loop، merge، استثناء…', 'loop, merge, exception…')) + '" autocomplete="off"></label></div>' +
      '<div class="cat-tabs" id="catTabs"></div><div class="vocab-grid" id="vocabGrid"></div>';
  });
  X.type('phrases', function(el){
    el.innerHTML = '<div class="cat-tabs" id="phTabs"></div><div class="phrase-grid" id="phraseGrid"></div>';
  });
  X.type('grammar', function(el){
    el.innerHTML = '<div class="cat-tabs" id="gTabs"></div><div class="grammar-grid" id="grammarGrid"></div>' +
      '<button type="button" class="link-btn" id="goGrammarQuiz">' + B('اختبر نفسك في القواعد (64 سؤال) ←', 'Test yourself on grammar (64 questions) →') + '</button>';
  });
  X.type('refs', function(el){
    el.innerHTML = '<div id="refList"></div>';
  });

  // everything below needs the sections in the page
  X.ready(function(){
  var card = function(cls, id, label){ return '<div class="streak-card"><div class="num' + cls + '" id="' + id + '"></div><div class="lbl">' + label + '</div></div>'; };
  document.getElementById('pageStats').innerHTML = card('', 'streakNum', B('يوم متتالي 🔥', 'day streak 🔥')) + card(' alt', 'journeyPct', B('الرحلة', 'Journey')) + card('', 'weeksNum', B('أسابيع اجتزتها', 'Weeks passed')) +
    card('', 'quizPct', B('اختبارات القواعد', 'Grammar quizzes')) + card('', 'vocabPct', B('كلمات محفوظة', 'Words memorized'));
  var page = document.getElementById('page'), snav = document.getElementById('snav');
  snav.querySelector('a[href="#tracks"]').setAttribute('data-journeys-link', '');
  snav.insertAdjacentHTML('beforeend', '<a href="work.html">' + B('حوارات العمل A2 وB1', 'Workplace dialogues A2 and B1') + '</a>');
  page.insertAdjacentHTML('afterbegin', '<div class="wow-card" id="wowCard" style="margin-top:18px"></div>');
  var tip = document.createElement('section');
  tip.innerHTML = '<div class="tip">' + B('<b>نصيحة:</b> لا تحاول حفظ «الإنجليزية العامة» أولاً. ابدأ بالكلمة التقنية، وشاهدها في كود حقيقي أو في رسالة خطأ ظهرت لك فعلاً، ثم احفظها. الكلمة التي تراها في سياقها تثبت أسرع من كلمة وحدها في قائمة. وانطق كل كلمة بصوت عالٍ مرة على الأقل.',
    '<b>Tip:</b> Don\'t try to learn “general English” first. Start with the technical word, see it in real code or in an error message you actually got, then memorize it. Words you meet in context stick faster than words from a list. And say every word out loud at least once.') + '</div>';
  page.insertBefore(tip, page.querySelector('.page-talk'));

  var STORE_KEY = 'eng_plan_v1';
  function freshState(){ return {tasks:{}, vocab:{}, sprint:{}, quiz:{}, lib:{}, plan:{}, skills:{}, proj:{}, cap:{}, lastDate:null, streak:0}; }
  function loadState(){
    try{
      var raw = localStorage.getItem(STORE_KEY);
      var s = raw ? JSON.parse(raw) : freshState();
      ['tasks','vocab','sprint','quiz','lib','plan','skills','proj','cap'].forEach(function(k){ s[k] = s[k] || {}; });
      return s;
    }catch(e){ return freshState(); }
  }
  // the «read» marks of the library belong to library.html (and so may today's study day): a page left open in
  // another tab must not write its older copy over them
  function keepStored(){
    try{
      var cur = JSON.parse(localStorage.getItem(STORE_KEY));
      if(!cur) return;
      state.lib = cur.lib || {};
      if(cur.lastDate === new Date().toDateString() && state.lastDate !== cur.lastDate){ state.lastDate = cur.lastDate; state.streak = cur.streak; }
    }catch(e){}
  }
  function saveState(){ keepStored(); SITE.write(STORE_KEY, JSON.stringify(state)); if(window.SITE && SITE.touch) SITE.touch(); }
  var state = loadState();
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  // `text` in backticks becomes inline code
  function fmt(s){ return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }

  var D = TDEEP(window.EN_DATA);
  var VOCAB = D.VOCAB, READINGS = D.READINGS, PHRASES = D.PHRASES, GRAMMAR = D.GRAMMAR, GRAMMAR_QUIZ = D.GRAMMAR_QUIZ, EXTRA_QUIZ = D.EXTRA_QUIZ, REFS = D.REFS, LIBRARY = D.LIBRARY;
  // words introduced in the journey join the vocabulary bank
  ((window.JOURNEY_TERMS || {}).english || []).forEach(function(v){
    VOCAB.push({cat:SITE.B('من الرحلة', 'From the journey'), term:v.t, mean:JOURNEY.L(v.m), ex:JOURNEY.L(v.ex)});
  });

  // ================= helpers =================
  function $(id){ return document.getElementById(id); }
  function pct(d, t){ return t ? Math.round(d / t * 100) : 0; }
  function dayStr(d){ return d.toDateString(); }
  function markToday(){
    var now = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
    if(state.lastDate === dayStr(now)) return;
    state.streak = (state.lastDate === dayStr(y)) ? (state.streak || 0) + 1 : 1;
    state.lastDate = dayStr(now);
  }
  function streakShown(){
    var now = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
    return (state.lastDate === dayStr(now) || state.lastDate === dayStr(y)) ? (state.streak || 0) : 0;
  }
  function copyText(txt, btn){
    function done(){ btn.textContent = SITE.B('تم ✓', 'Done ✓'); setTimeout(function(){ btn.textContent = SITE.B('نسخ', 'Copy'); }, 1400); }
    function fallback(){
      try{
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        done();
      }catch(e){}
    }
    try{ navigator.clipboard.writeText(txt).then(done, fallback); }catch(e){ fallback(); }
  }
  // pronunciation through the browser's built-in voices
  var canSpeak = false;
  try{ canSpeak = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }catch(e){}
  // Male English voices only. Browsers don't report a voice's gender, so it is read from the voice name.
  var MALE = /\b(male|man|david|mark|guy|ryan|george|james|daniel|alex|fred|tom|thomas|aaron|arthur|oliver|rishi|eric|christopher|roger|steffan|brian|andrew|william|liam|connor|mitchell|reed|evan|nathan|ralph|bruce|albert|rocko|grandpa|junior|lee|gordon|jacob|kyle|sam|matthew|noah|luke)\b/i;
  var FEMALE = /\b(female|woman|zira|aria|jenny|samantha|susan|hazel|libby|sonia|emma|ava|allison|karen|moira|tessa|fiona|victoria|kate|serena|michelle|nancy|sara|ana|clara|natasha|catherine|linda|heather|elizabeth|mia|joanna|salli|kimberly|ivy|kendra|amy|olivia|nicole|grandma|shelley|flo|sandy|martha|isla|jane|lily|maisie|ruth)\b/i;
  var VOICE_KEY = 'eng_voice';
  var voices = [], voiceName = '';
  try{ voiceName = localStorage.getItem(VOICE_KEY) || ''; }catch(e){}
  function loadVoices(){
    if(!canSpeak) return;
    var all = window.speechSynthesis.getVoices().filter(function(v){ return /^en[-_]/i.test(v.lang) || v.lang === 'en'; });
    voices = all.filter(function(v){ return MALE.test(v.name) && !FEMALE.test(v.name); });
    var sel = $('voiceSel');
    if(!sel) return;
    sel.innerHTML = voices.length
      ? voices.map(function(v){ return '<option value="' + esc(v.name) + '"' + (v.name === voiceName ? ' selected' : '') + '>' +
          esc(v.name.replace(/^(Microsoft|Google)\s+/, '').replace(/\s+Online.*$/, '').replace(/\s*-\s*English.*$/, '')) + ' · ' + esc(v.lang) + '</option>'; }).join('')
      : '<option value="">' + esc(SITE.B('لا يوجد صوت رجالي في هذا المتصفح', 'No male voice in this browser')) + '</option>';
    sel.disabled = !voices.length;
    if(voices.length && !voices.some(function(v){ return v.name === voiceName; })) voiceName = voices[0].name;
  }
  var playingBtn = null;
  function setPlaying(btn){
    if(playingBtn) playingBtn.classList.remove('playing');
    playingBtn = btn || null;
    if(playingBtn) playingBtn.classList.add('playing');
    var stop = $('stopSpeak');
    if(stop) stop.hidden = !btn && !window.speechSynthesis.speaking;
  }
  function stopSpeaking(){
    try{ window.speechSynthesis.cancel(); }catch(e){}
    setPlaying(null);
    var stop = $('stopSpeak'); if(stop) stop.hidden = true;
  }
  function speak(text, btn){
    if(!canSpeak) return;
    try{
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text).replace(/\s*\/\s*/g, ', ').replace(/[()\[\]{}]/g, ' '));
      var v = voices.filter(function(x){ return x.name === voiceName; })[0] || voices[0];
      if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = 0.9;
      var mine = btn || null;
      u.onend = u.onerror = function(){ if(playingBtn === mine) stopSpeaking(); };
      window.speechSynthesis.speak(u);
      setPlaying(btn || null);
      var stop = $('stopSpeak'); if(stop) stop.hidden = false;
    }catch(e){}
  }
  function speakBtn(text){
    return canSpeak ? '<button type="button" class="speak" data-say="' + esc(text) + '" aria-label="' + esc(TF(SITE.B('انطق {w}', 'Pronounce {w}'), {w:text})) + '">🔊</button>' : '';
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-say]') : null;
    if(!b) return;
    e.preventDefault();
    if(b === playingBtn){ stopSpeaking(); return; }   // pressing the same button again stops it
    speak(b.getAttribute('data-say'), b);
  });
  // voice picker + stop button live in the header
  (function(){
    var lb = document.querySelector('.links .lang-btn');
    if(!canSpeak || !lb) return;
    var box = document.createElement('span');
    box.className = 'voice-ctl';
    box.innerHTML = '<label class="sr-only" for="voiceSel">' + esc(SITE.B('صوت النطق', 'Pronunciation voice')) + '</label>' +
      '<select id="voiceSel" title="' + esc(SITE.B('صوت النطق', 'Pronunciation voice')) + '"></select>' +
      '<button type="button" class="stop-btn" id="stopSpeak" hidden>' + esc(SITE.B('إيقاف الصوت', 'Stop audio')) + '</button>';
    lb.parentNode.insertBefore(box, lb);
    $('voiceSel').addEventListener('change', function(){
      voiceName = this.value;
      try{ localStorage.setItem(VOICE_KEY, voiceName); }catch(e){}
      speak('Hello, this is my voice.');
    });
    $('stopSpeak').addEventListener('click', stopSpeaking);
    loadVoices();
    try{ window.speechSynthesis.addEventListener('voiceschanged', loadVoices); }catch(e){ window.speechSynthesis.onvoiceschanged = loadVoices; }
  })();

  // ================= word of the week (kept) =================
  var daysSinceEpoch = Math.floor(Date.now() / 86400000);
  var realWeekNum = Math.floor(daysSinceEpoch / 7);
  var wordOfWeekList = TDEEP([
    {term: 'variable', mean: {ar: 'متغيّر — مكان تُخزَّن فيه قيمة', en: 'A place where a value is stored'}, ex: 'A variable stores a value you can use later.', exAr: 'المتغيّر يخزّن قيمة يمكنك استخدامها لاحقاً.'},
    {term: 'function', mean: {ar: 'دالة — كتلة كود تنفّذ مهمة', en: 'A block of code that performs a task'}, ex: 'This function takes a number and returns its square.', exAr: 'هذه الدالة تأخذ رقماً وتُرجع مربعه.'},
    {term: 'loop', mean: {ar: 'حلقة تكرار', en: 'A loop that repeats'}, ex: 'The loop repeats until the list is empty.', exAr: 'الحلقة تتكرر حتى تفرغ القائمة.'},
    {term: 'error', mean: {ar: 'خطأ', en: 'An error'}, ex: 'Read the error message carefully before fixing the code.', exAr: 'اقرأ رسالة الخطأ جيداً قبل أن تصلح الكود.'},
    {term: 'debug', mean: {ar: 'تصحيح الأخطاء', en: 'Finding and fixing errors'}, ex: 'I spent an hour debugging this script.', exAr: 'قضيت ساعة في تصحيح أخطاء هذا السكريبت.'},
    {term: 'module', mean: {ar: 'وحدة — ملف بايثون يمكنك استيراده', en: 'A Python file you can import'}, ex: 'You need to import the os module first.', exAr: 'يجب أن تستورد وحدة os أولاً.'},
    {term: 'argument', mean: {ar: 'وسيط — القيمة التي ترسلها إلى الدالة', en: 'The value you pass to a function'}, ex: 'Pass the filename as an argument to the function.', exAr: 'أرسل اسم الملف كوسيط إلى الدالة.'},
    {term: 'exception', mean: {ar: 'استثناء — خطأ وقت التشغيل', en: 'An error at run time'}, ex: 'Use try/except to catch the exception.', exAr: 'استخدم try/except لكي تلتقط الاستثناء.'},
    {term: 'index', mean: {ar: 'فهرس — رقم موقع العنصر', en: 'The position number of an element'}, ex: '"list index out of range" means you asked for an item that does not exist.', exAr: 'هذه الرسالة معناها أنك طلبت عنصراً غير موجود في القائمة.'},
    {term: 'dictionary', mean: {ar: 'قاموس', en: 'A dictionary'}, ex: 'A dictionary maps keys to values.', exAr: 'القاموس يربط كل مفتاح بقيمة.'},
    {term: 'path', mean: {ar: 'مسار الملف', en: 'The location of a file'}, ex: 'Make sure the file path is correct.', exAr: 'تأكد من أن مسار الملف صحيح.'},
    {term: 'deprecated', mean: {ar: 'قديم وسيُزال', en: 'Old and going away'}, ex: 'This method is deprecated. Use the new one instead.', exAr: 'هذا التابع قديم، استخدم الجديد بدلاً منه.'},
    {term: 'request', mean: {ar: 'طلب (من متصفح إلى سيرفر)', en: 'A request (from a browser to a server)'}, ex: 'The script sends a request to the server.', exAr: 'السكريبت يرسل طلباً إلى السيرفر.'},
    {term: 'default value', mean: {ar: 'القيمة الافتراضية', en: 'The default value'}, ex: 'If you do not pass a value, it uses the default.', exAr: 'إذا لم ترسل قيمة، يستخدم القيمة الافتراضية.'},
    {term: 'scope', mean: {ar: 'نطاق — أين يكون المتغيّر متاحاً', en: 'Where a variable is available'}, ex: 'A local variable is only visible inside its function\'s scope.', exAr: 'المتغيّر المحلي متاح فقط داخل نطاق دالته.'},
    {term: 'workaround', mean: {ar: 'حل مؤقت', en: 'A temporary fix'}, ex: 'Until the fix is released, use this workaround.', exAr: 'إلى أن يصدر الإصلاح، استخدم هذا الحل المؤقت.'},
    {term: 'method', mean: {ar: 'تابع — دالة تخص كائناً معيناً', en: 'A function that belongs to an object'}, ex: 'Call the .append() method to add an item.', exAr: 'استدعِ append() لكي تضيف عنصراً.'},
    {term: 'regex', mean: {ar: 'التعبير النمطي', en: 'A regular expression'}, ex: 'Use a regex pattern to find all phone numbers.', exAr: 'استخدم نمط regex لكي تجد كل أرقام التليفونات.'},
    {term: 'terminal', mean: {ar: 'الطرفية — نافذة تنفيذ الأوامر', en: 'The window where you run commands'}, ex: 'Open the terminal and type the command.', exAr: 'افتح الطرفية واكتب الأمر.'},
    {term: 'automation', mean: {ar: 'أتمتة', en: 'Automation'}, ex: 'This is a simple example of automation with Python.', exAr: 'هذا مثال بسيط على الأتمتة باستخدام بايثون.'},
    {term: 'schedule', mean: {ar: 'جدولة مهمة لوقت معين', en: 'Scheduling a task for a certain time'}, ex: 'You can schedule this script to run every morning.', exAr: 'يمكنك جدولة هذا السكريبت ليعمل كل صباح.'},
    {term: 'attachment', mean: {ar: 'مرفق في الإيميل', en: 'A file attached to an email'}, ex: 'The email includes a PDF attachment.', exAr: 'الإيميل فيه مرفق PDF.'},
    {term: 'traceback', mean: {ar: 'تتبع مسار الخطأ', en: 'Tracing the error\'s path'}, ex: 'The traceback shows exactly where the error happened.', exAr: 'الـ traceback يُظهر لك بالضبط أين حدث الخطأ.'},
    {term: 'follow up', mean: {ar: 'يتابع', en: 'To check back later'}, ex: 'I will follow up with the client tomorrow.', exAr: 'سأتابع مع العميل غداً.'}
  ]);
  (function(){
    var w = wordOfWeekList[realWeekNum % wordOfWeekList.length];
    $('wowCard').innerHTML =
      '<div class="wow-row"><div>' +
        '<div class="wow-eyebrow">' + SITE.B('كلمة الأسبوع', 'Word of the week') + '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;justify-content:flex-end;flex-direction:row-reverse"><div class="wow-term">' + esc(w.term) + '</div>' + speakBtn(w.term) + '</div>' +
        '<div class="wow-mean">' + esc(w.mean) + '</div>' +
      '</div><div>' +
        '<div class="wow-example" style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span>' + esc(w.ex) + '</span>' + speakBtn(w.ex) + '</div>' +
        (LANG === 'ar' ? '<div class="wow-example-ar">' + esc(w.exAr) + '</div>' : '') +
      '</div></div>';
  })();

  // ================= quiz =================
  var quizTab = 'g';
  function quizId(d, i){ return 'q' + d + '_' + i; }
  function renderQuiz(){
    var tabs = $('quizTabs');
    tabs.innerHTML = '';
    [['g',SITE.B('اختبار القواعد', 'Grammar quiz')],['x',SITE.B('مراجعة شاملة', 'Full review')],['all',SITE.B('كل الأسئلة', 'All questions')],['wrong',SITE.B('أسئلة أخطأت فيها', 'The ones I got wrong')]].forEach(function(t){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (quizTab === t[0] ? ' active' : '');
      b.textContent = t[1];
      b.addEventListener('click', function(){ quizTab = t[0]; renderQuiz(); });
      tabs.appendChild(b);
    });
    var qs = [];
    [{d:'g', quiz:GRAMMAR_QUIZ}, {d:'x', quiz:EXTRA_QUIZ}].forEach(function(day){
      day.quiz.forEach(function(q, i){
        var id = quizId(day.d, i), ans = state.quiz[id];
        if(quizTab === 'all' || quizTab === day.d || (quizTab === 'wrong' && ans !== undefined && ans !== q.a)) qs.push({q:q, id:id, d:day.d, i:i});
      });
    });
    var answered = qs.filter(function(x){ return state.quiz[x.id] !== undefined; }).length;
    var right = qs.filter(function(x){ return state.quiz[x.id] === x.q.a; }).length;
    var sc = $('quizScore');
    sc.innerHTML = SITE.B('النتيجة:', 'Score:') + ' <b>' + right + ' / ' + qs.length + '</b> <span>(' + TF(SITE.B('أجبت عن {n}', '{n} answered'), {n:answered}) + ')</span>';
    if(answered){
      var rb = document.createElement('button');
      rb.type = 'button'; rb.className = 'ghost-btn'; rb.textContent = SITE.B('احذف هذه الإجابات وابدأ من جديد', 'Clear these answers and start over');
      rb.addEventListener('click', function(){
        qs.forEach(function(x){ delete state.quiz[x.id]; });
        saveState(); renderQuiz(); updateTotals();
      });
      sc.appendChild(rb);
    }
    var list = $('quizList');
    list.innerHTML = '';
    if(!qs.length){ list.innerHTML = '<p class="sub-note">' + SITE.B('لا توجد أسئلة هنا الآن.', 'No questions here right now.') + '</p>'; return; }
    qs.forEach(function(x){
      var ans = state.quiz[x.id];
      var card = document.createElement('div');
      card.className = 'q-card';
      var h = '<div class="qn">' + (x.d === 'g' ? 'GRAMMAR' : 'REVIEW') + ' · Q' + (x.i + 1) + '</div><div class="qq">' + SITE.codeText(x.q.q, fmt) + '</div><div class="q-opts">';
      SITE.order(x.q.o.length, 'english:' + x.id).forEach(function(oi){ var o = x.q.o[oi];
        var cls = '';
        if(ans !== undefined){ if(oi === x.q.a) cls = ' right'; else if(oi === ans) cls = ' wrong'; }
        h += '<button type="button" class="q-opt' + cls + '" data-q="' + x.id + '" data-o="' + oi + '">' + SITE.codeText(o, fmt) + '</button>';
      });
      h += '</div>';
      if(ans !== undefined) h += '<div class="q-why">' + (ans === x.q.a ? '✓ ' + SITE.B('صحيح.', 'Correct.') + ' ' : '✗ ' + SITE.B('الإجابة الصحيحة مظلَّلة بالأخضر.', 'The right answer is highlighted in green.') + ' ') + fmt(x.q.why) + '</div>';
      card.innerHTML = h;
      list.appendChild(card);
    });
  }
  $('quizList').addEventListener('click', function(e){
    var b = e.target.closest('.q-opt');
    if(!b) return;
    var id = b.dataset.q;
    if(state.quiz[id] !== undefined) return;
    state.quiz[id] = Number(b.dataset.o);
    // a wrong answer goes to the mistakes notebook, kept in both languages from the Arabic source
    var src = /^qg/.test(id) ? window.EN_DATA.GRAMMAR_QUIZ : window.EN_DATA.EXTRA_QUIZ, raw = src[Number(id.replace(/\D+/g, ''))];
    if(raw && state.quiz[id] !== raw.a && window.SITE && window.I18N){
      var bi = I18N.bi;
      SITE.mistake('english', 'english:quiz-' + id, { q: bi(raw.q), o: raw.o.map(bi), a: raw.a, why: bi(raw.why) }, state.quiz[id],
        /^qg/.test(id) ? { ar: 'اختبار القواعد', en: 'Grammar quiz' } : { ar: 'اختبار المراجعة', en: 'Review quiz' });
    }
    markToday(); saveState();
    renderQuiz(); updateTotals();
  });

  // ================= readings =================
  var LV = {1:[SITE.B('مبتدئ', 'Beginner'),'l1'], 2:[SITE.B('متوسط', 'Intermediate'),'l2'], 3:[SITE.B('متقدم', 'Advanced'),'l3']};
  var rdCats = [SITE.B('الكل', 'All')].concat(Array.from(new Set(READINGS.map(function(r){ return r.cat; }))));
  var activeRd = SITE.B('الكل', 'All');
  function renderReadings(){
    var tabs = $('rdTabs');
    tabs.innerHTML = '';
    rdCats.forEach(function(c){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (c === activeRd ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function(){ activeRd = c; renderReadings(); });
      tabs.appendChild(b);
    });
    var g = $('rdGrid');
    g.innerHTML = '';
    READINGS.filter(function(r){ return activeRd === SITE.B('الكل', 'All') || r.cat === activeRd; }).forEach(function(r){
      var d = document.createElement('details');
      d.className = 'ex-card';
      d.innerHTML =
        '<summary><div class="ex-top"><span class="ex-t">' + esc(r.t) + '</span><span class="ex-lvl ' + LV[r.lvl][1] + '">' + LV[r.lvl][0] + '</span></div>' +
        '<div class="ex-use">' + esc(r.cat) + ' · ' + TF(SITE.B('{k} كلمات مهمة · {q} أسئلة', '{k} key words · {q} questions'), {k:r.kw.length, q:r.qs.length}) + '</div><div class="ex-more">' + SITE.B('افتح النص', 'Open the text') + ' ⌄</div></summary>' +
        '<div class="ex-body">' +
          '<div class="passage' + (r.code ? ' code' : '') + '">' + esc(r.text) + '</div>' +
          (canSpeak && !r.code ? '<div><button type="button" class="cat-tab" data-say="' + esc(r.text.replace(/[#*`]/g, '')) + '">' + SITE.B('استمع إلى النص', 'Listen to the text') + '</button></div>' : '') +
          '<h4 class="proj-h">' + SITE.B('الكلمات المهمة', 'Key words') + '</h4><div class="kw-list">' +
            r.kw.map(function(k){ return '<div class="kw"><b>' + esc(k[0]) + '</b> = ' + esc(k[1]) + '</div>'; }).join('') + '</div>' +
          '<details class="ans"><summary>' + SITE.B('المعنى بالعربية', 'What it means') + '</summary><p class="tr">' + esc(r.tr) + '</p></details>' +
          r.qs.map(function(q, i){ return '<details class="ans"><summary>' + TF(SITE.B('سؤال {n}', 'Question {n}'), {n:i + 1}) + ': ' + esc(q[0]) + '</summary><p class="tr">' + esc(q[1]) + '</p></details>'; }).join('') +
        '</div>';
      g.appendChild(d);
    });
  }

  // ================= vocabulary + flashcards =================
  function vocabKey(term){ return 'vocab_' + term.replace(/[^a-zA-Z]/g, ''); }
  function vocabCard(v, prefix){
    var key = vocabKey(v.term);
    var card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML =
      '<div><div class="term">' + esc(v.term) + '</div><div class="mean">' + esc(v.mean) + '</div>' +
        (v.ex ? '<div class="tex">' + esc(v.ex) + '</div>' : '') + '</div>' +
      '<div class="acts">' + speakBtn(v.term) +
      '<input type="checkbox" id="' + prefix + '_' + key + '" data-vocab="' + key + '"' + (state.vocab[key] ? ' checked' : '') + ' aria-label="' + esc(TF(SITE.B('حفظت {t}', 'I know {t}'), {t:v.term})) + '"></div>';
    return card;
  }
  var cats = [SITE.B('الكل', 'All')].concat(Array.from(new Set(VOCAB.map(function(v){ return v.cat; }))));
  var activeCat = SITE.B('الكل', 'All');
  function renderCatTabs(){
    var el = $('catTabs');
    el.innerHTML = '';
    cats.forEach(function(c){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (c === activeCat ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function(){ activeCat = c; renderCatTabs(); renderVocab(); if(flashOn && flashScope === 'all') buildDeck(); });
      el.appendChild(b);
    });
  }
  function renderVocab(){
    var g = $('vocabGrid');
    g.innerHTML = '';
    var q = ($('termSearch').value || '').trim().toLowerCase();
    VOCAB.filter(function(v){
      if(activeCat !== SITE.B('الكل', 'All') && v.cat !== activeCat) return false;
      return !q || (v.term + ' ' + v.mean + ' ' + (v.ex || '')).toLowerCase().indexOf(q) !== -1;
    }).forEach(function(v){ g.appendChild(vocabCard(v, 'main')); });
    updateVocabProgress();
  }
  // focus = the words of the journey day the viewer has open
  var focusDay = null, focusWeek = 1;
  function focusList(){
    if(!focusDay) return [];
    return focusDay.words.map(function(w){
      return VOCAB.filter(function(v){ return v.term === w.t; })[0] || {term:w.t, mean:JOURNEY.L(w.m), ex:w.ex, cat:''};
    });
  }
  function renderFocus(){
    var g = $('focusGrid');
    g.innerHTML = '';
    var list = focusList();
    list.forEach(function(v){ g.appendChild(vocabCard(v, 'focus')); });
    $('focusLabel').textContent = focusDay
      ? TF(SITE.B('الأسبوع {w} · اليوم {d}: {n} كلمة. تتغيّر مع اليوم المفتوح في الرحلة.', 'Week {w} · Day {d}: {n} words. They change with the day you have open in the journey.'), {w:focusWeek, d:focusDay.d, n:list.length})
      : SITE.B('افتح يوماً في الرحلة لتجد كلماته هنا.', 'Open a day in the journey and its words will appear here.');
    if(flashOn) buildDeck();
  }
  function updateVocabProgress(){
    var known = VOCAB.filter(function(v){ return !!state.vocab[vocabKey(v.term)]; }).length;
    $('vocabFill').style.width = pct(known, VOCAB.length) + '%';
    $('vocabTxt').textContent = TF(SITE.B('{k} من {n} كلمة محفوظة', '{k} of {n} words memorized'), {k:known, n:VOCAB.length});
    $('vocabPct').textContent = pct(known, VOCAB.length) + '%';
  }
  function onVocabChange(e){
    if(!e.target.matches('input[data-vocab]')) return;
    var key = e.target.dataset.vocab;
    state.vocab[key] = e.target.checked;
    if(e.target.checked) markToday();
    saveState();
    document.querySelectorAll('input[data-vocab="' + key + '"]').forEach(function(cb){ cb.checked = e.target.checked; });
    updateVocabProgress(); updateTotals();
  }
  $('vocabGrid').addEventListener('change', onVocabChange);
  $('focusGrid').addEventListener('change', onVocabChange);
  $('termSearch').addEventListener('input', renderVocab);

  var flashOn = false, deck = [], deckPos = 0, flipped = false, flashScope = 'focus';
  function buildDeck(){
    var src = flashScope === 'focus' ? focusList()
      : VOCAB.filter(function(v){ return activeCat === SITE.B('الكل', 'All') || v.cat === activeCat; });
    deck = src.slice();
    deckPos = 0; flipped = false;
    renderFlash();
  }
  function curCard(){ return deck.length ? deck[deckPos % deck.length] : null; }
  function renderFlash(){
    var card = $('flashCard'), v = curCard();
    if(!v){ card.innerHTML = '<div class="f-mean">' + SITE.B('لا توجد كلمات هنا', 'No words here') + '</div>'; $('flashMeta').textContent = ''; return; }
    card.innerHTML = '<div class="f-cat">' + esc(v.cat) + '</div><div class="f-term">' + esc(v.term) + '</div>' +
      (flipped
        ? '<div class="f-mean">' + esc(v.mean) + '</div>' + (v.ex ? '<div class="f-ex">' + esc(v.ex) + '</div>' : '')
        : '<div class="f-hint">' + SITE.B('تذكّر المعنى، ثم اضغط لقلب البطاقة', 'Recall the meaning, then click to flip the card') + '</div>');
    var i = (deckPos % deck.length) + 1;
    $('flashMeta').textContent = SITE.B('بطاقة ' + i + ' من ' + deck.length, 'Card ' + i + ' of ' + deck.length);
  }
  function renderModeRow(){
    var row = $('modeRow');
    row.innerHTML = '';
    [['list',SITE.B('عرض القائمة', 'List view')],['focus',SITE.B('بطاقات: كلمات اليوم', 'Flashcards: today\'s words')],['all',SITE.B('بطاقات: التصنيف المختار', 'Flashcards: selected category')]].forEach(function(m){
      var on = (m[0] === 'list' && !flashOn) || (flashOn && flashScope === m[0]);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (on ? ' active' : '');
      b.textContent = m[1];
      b.addEventListener('click', function(){
        flashOn = m[0] !== 'list';
        if(flashOn) flashScope = m[0];
        $('flashBox').hidden = !flashOn;
        $('listBox').hidden = flashOn;
        renderModeRow();
        if(flashOn) buildDeck();
      });
      row.appendChild(b);
    });
  }
  $('flashCard').addEventListener('click', function(){ flipped = !flipped; renderFlash(); });
  $('flashNext').addEventListener('click', function(){ deckPos++; flipped = false; renderFlash(); });
  $('flashPrev').addEventListener('click', function(){ deckPos = (deckPos - 1 + deck.length) % Math.max(deck.length, 1); flipped = false; renderFlash(); });
  $('flashShuffle').addEventListener('click', function(){
    for(var i = deck.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    deckPos = 0; flipped = false; renderFlash();
  });
  $('flashSpeak').hidden = !canSpeak;
  $('flashSpeak').addEventListener('click', function(){ var v = curCard(); if(v) speak(flipped && v.ex ? v.ex : v.term); });
  $('flashNext').textContent = SITE.B('التالي', 'Next');
  $('flashKnow').textContent = SITE.B('أضفها إلى المراجعة 🔁', 'Add to review 🔁');
  $('flashKnow').addEventListener('click', function(){
    var v = curCard();
    if(!v) return;
    var added = SITE.addCard('e:' + v.term.toLowerCase());
    SITE.toast(added ? SITE.B('أُضيفت إلى صفحة «مراجعتي».', 'Added to «My review».') : SITE.B('هي في مراجعتك من قبل.', 'It is already in your review.'));
    deckPos++; flipped = false; renderFlash();
  });
  $('termsDesc').textContent = SITE.B('كل كلمة معها معناها بالعربية، وجملة إنجليزية توضّح استعمالها، وزر 🔊 يُسمعك نطقها. في البطاقات: انظر إلى الكلمة وتذكّر معناها ثم اقلب البطاقة، وزر «أضفها إلى المراجعة» يضعها في صفحة «مراجعتي» لتعود إليك في موعدها.',
    'Every word comes with its meaning, an example sentence and a 🔊 button. In the flashcards: look at the word, recall the meaning, then flip; «Add to review» puts it in «My review» so it comes back on schedule.');

  // ================= phrases =================
  var phCats = [SITE.B('الكل', 'All')].concat(Array.from(new Set(PHRASES.map(function(p){ return p.c; }))));
  var activePh = SITE.B('الكل', 'All');
  function renderPhrases(){
    var tabs = $('phTabs');
    tabs.innerHTML = '';
    phCats.forEach(function(c){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (c === activePh ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function(){ activePh = c; renderPhrases(); });
      tabs.appendChild(b);
    });
    var g = $('phraseGrid');
    g.innerHTML = '';
    PHRASES.filter(function(p){ return activePh === SITE.B('الكل', 'All') || p.c === activePh; }).forEach(function(ph){
      var card = document.createElement('div');
      card.className = 'phrase-card';
      card.innerHTML = '<div class="row"><div class="u">' + esc(ph.u) + '</div><div style="display:flex;gap:6px">' +
        speakBtn(ph.p.replace(/_+/g, 'blank')) + '<button type="button" class="copy-btn">' + SITE.B('نسخ', 'Copy') + '</button></div></div>' +
        '<div class="p" style="margin-top:8px">' + esc(ph.p) + '</div>';
      card.querySelector('.copy-btn').addEventListener('click', function(e){ copyText(ph.p, e.currentTarget); });
      g.appendChild(card);
    });
  }

  // ================= grammar =================
  var gTopic = SITE.B('الكل', 'All');
  function renderGrammar(){
    var ALL = SITE.B('الكل', 'All');
    var topics = [ALL].concat(Array.from(new Set(GRAMMAR.map(function(g){ return g.c; }))));
    var tabs = $('gTabs');
    if(tabs){
      tabs.innerHTML = '';
      topics.forEach(function(c){
        var n = c === ALL ? GRAMMAR.length : GRAMMAR.filter(function(g){ return g.c === c; }).length;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'cat-tab' + (c === gTopic ? ' active' : '');
        b.innerHTML = esc(c) + ' <span class="cnt">' + n + '</span>';
        b.addEventListener('click', function(){ gTopic = c; renderGrammar(); });
        tabs.appendChild(b);
      });
    }
    $('grammarGrid').innerHTML = GRAMMAR.filter(function(g){ return gTopic === ALL || g.c === gTopic; }).map(function(g){
      return '<div class="g-card"><span class="badge">' + esc(g.c) + '</span><h3>' + esc(g.h) + '</h3><p>' + fmt(g.p) + '</p>' +
        '<div class="g-ex"><span class="bad">✗ ' + esc(g.bad) + '</span><span class="good">✓ ' + esc(g.good) + '</span></div></div>';
    }).join('');
  }
  (function(){
    var b = $('goGrammarQuiz');
    if(b) b.addEventListener('click', function(){
      quizTab = 'g'; renderQuiz();
      if(window.openSection) openSection('quiz');
      $('quiz').scrollIntoView({behavior:'smooth', block:'start'});
    });
  })();

  // ================= references =================
  function renderRefs(){
    var n = 0;
    $('refList').innerHTML = REFS.map(function(g){
      return '<div class="ref-group"><h3 class="sub-h">' + esc(g[0]) + '</h3><ol class="ref-list" start="' + (n + 1) + '">' +
        g[1].map(function(r){ n++;
          return '<li><a href="' + esc(r[2]) + '" target="_blank" rel="noopener">' + esc(r[0]) + '</a> — <span class="mono" style="font-size:13px">' + esc(r[1]) + '</span><span class="rs">' + esc(r[3]) + '</span></li>';
        }).join('') + '</ol></div>';
    }).join('') + '<p class="sub-note">' + TF(SITE.B('في المكتبة {n} مصدر إضافي. أسماء المنصات والأدوات ملك لأصحابها، وهذه الصفحة غير تابعة لأي جهة منها.', 'The library has {n} more resources. Platform and tool names belong to their owners, and this page isn\'t affiliated with any of them.'), {n:LIBRARY.length}) + '</p>';
  }
  renderRefs();

  // ================= totals =================
  function updateTotals(){
    $('streakNum').textContent = streakShown();
    var st = JOURNEY.stats();
    $('journeyPct').textContent = st.pct + '%';
    $('weeksNum').textContent = st.weeks + '/' + (st.totalWeeks || 48);
    var qs = GRAMMAR_QUIZ.map(function(q, i){ return [q, quizId('g', i)]; }).concat(EXTRA_QUIZ.map(function(q, i){ return [q, quizId('x', i)]; }));
    $('quizPct').textContent = pct(qs.filter(function(x){ return state.quiz[x[1]] === x[0].a; }).length, qs.length) + '%';
  }

  // ================= nav scroll-spy =================
  try{
    var links = Array.prototype.slice.call(document.querySelectorAll('#snav a'));
    var secs = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting) links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, {rootMargin:'-20% 0px -70% 0px'});
    secs.forEach(function(s){ if(s) io.observe(s); });
    links.forEach(function(a){ a.addEventListener('click', function(){ links.forEach(function(x){ x.classList.toggle('on', x === a); }); }); });
  }catch(e){}

  // ---------- days with a matching dialogue (work.html) or speaking situation (speak.html) ----------
  // Links only: progress stays where it already is (the «done» store of those pages).
  var PRACTICE_T = {
    'a2:workday': ['تصف يوم عملك ومهامك', 'Talking about a typical workday'], 'a2:clarify': ['توضّح المعلومة', 'Clarifying information'],
    'a2:ask-code': ['تطلب توضيحاً لكي تفهم الكود', 'Asking for clarification on code'], 'a2:project': ['تصف المشروع الذي تعمل عليه', 'Describing your current project'],
    'a2:read-docs': ['تقرأ التوثيق وتفهمه', 'Reading documentation'], 'a2:analyze-docs': ['تحلّل توثيق API', 'Analyzing API documentation'],
    'a2:doc-code': ['توثّق الكود في مشروع', 'Documenting code'], 'a2:accomplish': ['تشارك تقدّمك وإنجازاتك', 'Sharing progress and accomplishments'],
    'a2:github-help': ['تساعد زميل على GitHub', 'Helping a coworker on GitHub'], 'a2:support': ['تقدّم الدعم الفني والإرشاد', 'Offering technical support'],
    'a2:standup': ['تشارك تقدّمك في الـ stand-up', 'Sharing progress in the stand-up'], 'a2:intro-online': ['تعرّف بنفسك في اجتماع أونلاين', 'Introductions in an online meeting'],
    'a2:background': ['تحكي عن دراستك وخبرتك', 'Educational and professional background'], 'a2:break-room': ['تبدأ حديثاً في الاستراحة', 'Conversation starters in the break room'],
    'a2:hobbies': ['الهوايات والاهتمامات', 'Hobbies and interests'],
    'b1:past-act': ['تحكي أنشطة قمت بها', 'Talking about past activities'], 'b1:future-plan': ['تخطط لأحداث قادمة', 'Planning future events'],
    'b1:present-perfect': ['المضارع التام في العمل', 'The present perfect at work'], 'b1:agree-b1': ['تعبّر عن الموافقة', 'Expressing agreement'],
    'b1:disagree': ['تعبّر عن الاعتراض', 'Expressing disagreement'], 'b1:feedback': ['تقدّم وتتلقى feedback', 'Sharing feedback'],
    'b1:concerns': ['تعبّر عن مخاوفك', 'Expressing concerns'], 'b1:past-exp': ['تحكي تجارب حدثت سابقاً', 'Talking about past experiences'],
    'b1:manage-conv': ['تدير محادثة أو اجتماعاً', 'Managing a conversation'], 'b1:compare': ['تقرر بناءً على المقارنات', 'Decisions based on comparisons'],
    'b1:phrasal': ['Phrasal verbs في العمل', 'Phrasal verbs at work'], 'b1:speculate': ['التخمين والطلبات', 'Speculation and requests'],
    's:help': ['تطلب المساعدة بشكل صحيح', 'Asking for help the right way'], 's:bug': ['تكتب bug report', 'Writing a bug report'],
    's:email': ['إيميل تحديث للعميل', 'A status email to a client'], 's:standup': ['الـ Daily standup', 'The daily standup'],
    's:review': ['تعليقات مراجعة الكود', 'Code review comments'], 's:estimate': ['تقدير الوقت والتأخير', 'Estimates and delays'],
    's:demo': ['تعرض عملك (Demo)', 'Presenting your work (a demo)'], 's:interview': ['مقابلة عمل: عرّف نفسك', 'A job interview: tell me about yourself'],
    's:disagree': ['تختلف بأدب', 'Disagreeing politely'], 's:client': ['مكالمة مع عميل', 'A call with a client']
  };
  // 'week:day' → the matching exercises
  var PRACTICE = {
    '1:4': 'a2:workday', '1:5': 'a2:clarify s:help', '2:4': 'a2:ask-code', '3:3': 'b1:past-act', '3:4': 'b1:future-plan', '3:5': 'a2:project',
    '5:1': 'a2:read-docs', '5:2': 'a2:analyze-docs', '6:4': 'a2:doc-code', '7:2': 'b1:present-perfect', '7:5': 'a2:accomplish', '9:3': 'a2:github-help',
    '11:1': 's:bug', '12:4': 's:email', '13:4': 's:help a2:support', '14:2': 'a2:standup s:standup', '14:3': 'a2:intro-online', '14:4': 'b1:agree-b1 b1:disagree',
    '15:2': 's:review b1:feedback', '16:4': 's:estimate b1:concerns', '20:1': 's:demo', '20:4': 's:demo', '21:1': 'a2:background',
    '21:3': 's:interview b1:past-exp', '23:3': 'a2:break-room a2:hobbies', '33:2': 'b1:manage-conv', '33:4': 'b1:compare', '34:3': 's:disagree',
    '37:2': 's:client', '41:1': 'b1:phrasal', '42:1': 'b1:speculate'
  };
  function practiceLinks(week, d){
    var refs = PRACTICE[week + ':' + d];
    if(!refs) return '';
    var done = SITE.get('done');
    return '<div class="read-list">' + refs.split(' ').map(function(ref){
      var x = ref.split(':'), talk = x[0] !== 's', id = x[1], t = PRACTICE_T[ref];
      var key = (talk ? x[0] : 'situations') + ':' + id, ok = done[key] && !done[key].del;
      var href = talk ? 'work.html#' + x[0] + '?m=' + id : 'speak.html#situations?m=' + id;
      return '<div class="read-row practice-row"><a href="' + href + '">' + (talk ? '' : '') + esc(SITE.B(t[0], t[1])) + (ok ? ' ✓' : '') + ' ' + SITE.B('←', '→') + '</a><span>' +
        esc(talk ? SITE.B('حوار من صفحة «إنجليزية العمل» مع اختبار قصير', 'A dialogue on the Work English page, with a short quiz')
          : SITE.B('موقف من صفحة «تدريب الكلام»: جمل ونموذج وتمرين', 'A situation on the Speaking page: phrases, a sample and an exercise')) + '</span></div>';
    }).join('') + '</div>';
  }
  SITE.dayPractice = { table: PRACTICE, html: practiceLinks };

  // ================= boot =================
  JOURNEY.mount({
    track:'english', dayPractice: practiceLinks, el:$('journeyApp'), storeKey:'journey_english_v1', legacyKey:STORE_KEY,
    copy: copyText,
    wordActions: function(w){ return speakBtn(w.t); },
    onActivity: function(){ markToday(); saveState(); },
    onChange: updateTotals,
    onExternal: updateTotals,
    onDay: function(w, day){ focusDay = day; focusWeek = w.n; renderFocus(); }
  });
  renderQuiz();
  // the long lists are drawn when their section first opens (assets/js/shell.js: whenOpen)
  SITE.whenOpen('reading', renderReadings);
  renderModeRow();
  renderFocus();
  renderCatTabs();
  SITE.whenOpen('terms', renderVocab);
  updateVocabProgress();
  SITE.whenOpen('phrases', renderPhrases);
  SITE.whenOpen('grammar', renderGrammar);
  updateTotals();

  // jump to #section links now that the page content exists
  try{ if(location.hash){ var target = document.getElementById(location.hash.slice(1)); if(target) target.scrollIntoView(); } }catch(e){}
  });
})();
