/* Optional account: sign in with an email link or code (Supabase), then the journey progress, every
 * test attempt and the site stores (review, mistakes, lab, prompts…) are kept online and merged across devices. Without an account (or offline) the
 * site keeps working from localStorage; sync retries when the connection comes back. */
(function(){
  var cfg = window.JOURNEY_SUPABASE || {};
  var links = document.querySelector('.topbar .links');
  if(!cfg.url || !cfg.anonKey || !links) return;
  var J = window.JOURNEY;

  function T(s){ return window.T ? window.T(s) : s; }
  function TF(s, v){ return window.TF ? window.TF(s, v) : s; }
  function B(ar, en){ return window.LANG === 'en' ? en : ar; }
  function privacyLink(){ return '<a href="privacy.html">' + esc(B('سياسة الخصوصية', 'privacy policy')) + '</a>'; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

  // The Supabase library (about 200 KB) loads only when it is needed: a saved session, an email link being
  // opened, or the account window. Everyone else never downloads it.
  var client = null, loading = null;
  function ready(){
    if(client) return Promise.resolve(client);
    if(!loading) loading = (window.supabase ? Promise.resolve() : window.SITE.loadScript('assets/js/vendor/supabase.js' + (window.SITE.version ? '?v=' + window.SITE.version : ''))).then(function(){
      client = window.supabase.createClient(cfg.url, cfg.anonKey, {
        // "implicit" lets the email link open on a different device from the one that asked for it.
        auth: { flowType: 'implicit', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'journey-auth' }
      });
      client.auth.onAuthStateChange(onAuth);
      return client;
    }, function(e){ loading = null; throw e; });
    return loading;
  }
  function hasSession(){
    if(/access_token=|error_description=/.test(location.hash)) return true;
    try{ return !!localStorage.getItem('journey-auth'); }catch(e){ return false; }
  }
  var user = null, pendingEmail = '', status = 'idle', lastSync = 0, lastError = '';
  var del = 0, wipe = false;   // account deletion: 0 idle, 1 asked, 2 asked again

  // ---------------- UI ----------------
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'acct-btn';
  links.insertBefore(btn, links.querySelector('.lang-btn'));
  var dlg = document.createElement('dialog');
  dlg.className = 'acct-dlg';
  dlg.setAttribute('aria-labelledby', 'acctTitle');
  document.body.appendChild(dlg);

  function renderBtn(){
    btn.innerHTML = '<span class="acct-dot ' + (user ? (status === 'error' ? 'err' : 'on') : '') + '" aria-hidden="true"></span>' + (user ? T('حسابي') : T('سجّل الدخول'));
    btn.title = user ? TF('مسجّل الدخول بـ {e}', { e: user.email }) : T('احفظ تقدمك على الإنترنت');
  }
  function statusLine(){
    if(status === 'syncing') return T('تجري المزامنة…');
    if(status === 'error') return T('تعذّر الوصول إلى الخادم الآن. تقدمك محفوظ على هذا الجهاز، وسنزامن مرة أخرى عند عودة الاتصال.');
    if(lastSync) return TF('آخر مزامنة: {t}', { t: new Date(lastSync).toLocaleTimeString(window.LANG === 'en' ? 'en-US' : 'ar-EG', { hour: '2-digit', minute: '2-digit' }) });
    return T('لم تتم المزامنة بعد.');
  }
  function render(){
    renderBtn();
    var h = '<button type="button" class="acct-x" data-a="close" aria-label="' + esc(T('إغلاق')) + '">✕</button><h3 id="acctTitle">' + T('حسابك') + '</h3>';
    if(user){
      h += '<p>' + TF('مسجّل الدخول بـ {e}', { e: '<b>' + esc(user.email) + '</b>' }) + '</p>' +
        '<p class="acct-status" role="status">' + esc(statusLine()) + '</p>' +
        '<div class="acct-row"><button type="button" class="link-btn" data-a="sync">' + T('زامن الآن') + '</button>' +
        '<button type="button" class="ghost-btn" data-a="out">' + T('تسجيل الخروج') + '</button></div>' +
        '<p class="sub-note">' + T('عند تسجيل الخروج يبقى تقدمك على هذا الجهاز، وتظل نسخته على الإنترنت محفوظة في حسابك.') + '</p>' + deleteBox() + '<p class="sub-note">' + privacyLink() + '</p>';
    }else if(pendingEmail){
      h += '<p>' + TF('أرسلنا رابط دخول إلى {e}. افتح البريد واضغط على الرابط لتدخل مباشرة. وإن وجدت في الرسالة رمزاً من أرقام فاكتبه هنا.', { e: '<b>' + esc(pendingEmail) + '</b>' }) + '</p>' +
        '<form data-f="code"><label for="acctCode">' + T('الرمز (إن وصلك)') + '</label>' +
        '<input id="acctCode" class="acct-in mono" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required>' +
        '<div class="acct-row"><button type="submit" class="link-btn">' + T('ادخل') + '</button>' +
        '<button type="button" class="ghost-btn" data-a="back">' + T('غيّر البريد') + '</button></div></form>';
    }else{
      h += '<p>' + T('سجّل بالبريد الإلكتروني ليُحفظ تقدمك ونتائج اختباراتك على الإنترنت وتتابع من أي جهاز. لا توجد كلمة سر: سيصلك رابط دخول على بريدك.') + '</p>' +
        '<form data-f="email"><label for="acctEmail">' + T('البريد الإلكتروني') + '</label>' +
        '<input id="acctEmail" class="acct-in" type="email" autocomplete="email" dir="ltr" required>' +
        '<div class="acct-row"><button type="submit" class="link-btn">' + T('أرسل رابط الدخول') + '</button></div></form>' +
        '<p class="sub-note">' + esc(B('بإرسال الرابط توافق على حفظ بريدك وتقدمك كما تشرح ', 'By sending the link you agree that your email and progress are stored as described in the ')) + privacyLink() + '.</p>' +
        '<p class="sub-note">' + T('الحساب اختياري. من دونه يُحفظ تقدمك في المتصفح فقط.') + '</p>';
    }
    h += '<p class="acct-msg" role="alert">' + esc(lastError) + '</p>';
    dlg.innerHTML = h;
  }
  function deleteBox(){
    if(!del) return '<div class="acct-row"><button type="button" class="ghost-btn" data-a="del">' + esc(B('احذف حسابي وبياناتي', 'Delete my account and data')) + '</button></div>';
    return '<div class="acct-del" role="group"><p class="lock-note">' + esc(del === 1
        ? B('سيُحذف حسابك وكل ما حُفظ أونلاين نهائياً. هل أنت متأكد؟', 'Your account and everything saved online will be deleted for good. Are you sure?')
        : B('تأكيد أخير: لا يمكن التراجع بعد الضغط.', 'Last check: this cannot be undone.')) + '</p>' +
      '<label><input type="checkbox" data-wipe' + (wipe ? ' checked' : '') + '> ' + esc(B('امسح أيضاً التقدم المحفوظ على هذا الجهاز', 'Also clear the progress saved on this device')) + '</label>' +
      '<div class="acct-row"><button type="button" class="link-btn" data-a="del">' + esc(del === 1 ? B('نعم، احذف', 'Yes, delete') : B('احذف نهائياً', 'Delete for good')) + '</button>' +
      '<button type="button" class="ghost-btn" data-a="nodel">' + esc(B('إلغاء', 'Cancel')) + '</button></div></div>';
  }
  function clearDevice(){
    var keys = [];
    for(var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if(/^(site_(?!lang|theme|zoom)|journey_|eng_plan|n8n_plan)/.test(k)) keys.push(k); }
    keys.forEach(function(k){ localStorage.removeItem(k); });
  }
  function deleteAccount(){
    clearTimeout(timer);
    ready().then(function(c){
      return c.rpc('delete_my_account').then(function(r){
        if(r.error) throw r.error;
        return c.auth.signOut({ scope: 'local' });
      });
    }).then(function(){
      if(wipe) clearDevice();
      user = null; del = 0; lastSync = 0; status = 'idle';
      window.SITE.toast(B('حُذف حسابك وبياناته.', 'Your account and its data were deleted.'));
      if(wipe) setTimeout(function(){ location.reload(); }, 900); else render();
    }, function(e){
      del = 0;
      lastError = B('تعذّر الحذف الآن. راسلنا عبر صفحة المشروع على GitHub لنحذفه يدوياً. ', 'Deleting failed for now. Ask through the project page on GitHub and we will delete it by hand. ') + ((e && e.message) || '');
      render();
    });
  }
  function open(){
    del = 0; wipe = false;
    lastError = '';
    ready().catch(function(e){ fail(e); });
    render();
    if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var f = dlg.querySelector('input'); if(f) f.focus();
  }
  function close(){ if(dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  function fail(e){ lastError = T('حدثت مشكلة:') + ' ' + ((e && e.message) || e); render(); }

  btn.addEventListener('click', open);
  dlg.addEventListener('click', function(e){
    if(e.target === dlg){ close(); return; }
    var a = e.target.closest && e.target.closest('[data-a]');
    if(!a) return;
    var act = a.getAttribute('data-a');
    if(act === 'close') close();
    if(act === 'back'){ pendingEmail = ''; lastError = ''; render(); }
    if(act === 'sync') syncNow();
    if(act === 'del'){ if(del < 2){ del++; render(); } else deleteAccount(); }
    if(act === 'nodel'){ del = 0; render(); }
    if(act === 'out') ready().then(function(c){ return c.auth.signOut(); }).then(function(){ user = null; lastSync = 0; status = 'idle'; render(); }, fail);
  });
  dlg.addEventListener('change', function(e){ if(e.target.hasAttribute && e.target.hasAttribute('data-wipe')) wipe = e.target.checked; });
  dlg.addEventListener('submit', function(e){
    e.preventDefault();
    var f = e.target.getAttribute('data-f');
    lastError = '';
    if(f === 'email'){
      var email = dlg.querySelector('#acctEmail').value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ lastError = T('اكتب بريداً إلكترونياً صحيحاً.'); render(); return; }
      ready().then(function(c){ return c.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.href.split('#')[0] } }); }).then(function(r){
        if(r.error) return fail(r.error);
        pendingEmail = email; render();
        var c = dlg.querySelector('#acctCode'); if(c) c.focus();
      }, fail);
    }
    if(f === 'code'){
      var code = dlg.querySelector('#acctCode').value.replace(/\D/g, '');
      ready().then(function(c){ return c.auth.verifyOtp({ email: pendingEmail, token: code, type: 'email' }); }).then(function(r){
        if(r.error){ lastError = T('الرمز غير صحيح أو انتهت صلاحيته. جرّب مرة أخرى أو اطلب رمزاً جديداً.'); render(); return; }
        pendingEmail = '';
      }, fail);
    }
  });

  // ---------------- sync ----------------
  function canon(o){
    if(Array.isArray(o)) return '[' + o.map(canon).join(',') + ']';
    if(o && typeof o === 'object') return '{' + Object.keys(o).filter(function(k){ return k !== 'updatedAt'; }).sort().map(function(k){ return JSON.stringify(k) + ':' + canon(o[k]); }).join(',') + '}';
    return JSON.stringify(o);
  }
  var LOG_KEY = function(){ return 'journey_logged_' + user.id; };
  function loggedSet(){ try{ return JSON.parse(localStorage.getItem(LOG_KEY())) || {}; }catch(e){ return {}; } }
  // Every attempt in the progress also goes to the test_attempts log, once.
  function uploadAttempts(track, progress){
    var logged = loggedSet(), rows = [], ids = [];
    Object.keys(progress.tests || {}).forEach(function(testId){
      (progress.tests[testId] || []).forEach(function(t){
        var id = track + ':' + testId + ':' + t.at;
        if(logged[id] || !t.total) return;
        ids.push(id);
        rows.push({ user_id: user.id, track: track, test_id: testId, score: t.score, total: t.total, answers: t.answers || [], taken_at: new Date(t.at).toISOString() });
      });
    });
    if(!rows.length) return Promise.resolve();
    return client.from('test_attempts').upsert(rows, { onConflict: 'user_id,track,test_id,taken_at', ignoreDuplicates: true }).then(function(r){
      if(r.error) throw r.error;
      ids.forEach(function(id){ logged[id] = 1; });
      try{ localStorage.setItem(LOG_KEY(), JSON.stringify(logged)); }catch(e){}
    });
  }
  // The site's other stores (store.js: review cards, mistakes, lab, prompts…): one user_store row per key,
  // merged item by item with the local copy; only the rows that changed are written back.
  function syncStores(){
    var S = window.SITE;
    if(!S || !S.SYNC_KEYS) return Promise.resolve();
    return client.from('user_store').select('key,data').then(function(r){
      if(r.error){
        // the table is added by supabase/schema.sql; until it exists the journey still syncs
        if(/user_store|relation|schema cache/i.test(r.error.message || '')) return;
        throw r.error;
      }
      var cloud = {};
      (r.data || []).forEach(function(row){ cloud[row.key] = row.data || {}; });
      var up = [];
      S.SYNC_KEYS.forEach(function(k){
        var local = S.get(k), merged = S.merge(local, cloud[k]);
        if(canon(merged) !== canon(local)){ S.put(k, merged, true); S.emit('site:store', { key: k, remote: true }); }
        if(!cloud[k] ? Object.keys(merged).length : canon(merged) !== canon(cloud[k])) up.push({ user_id: user.id, key: k, data: merged, updated_at: new Date().toISOString() });
      });
      if(!up.length) return;
      return client.from('user_store').upsert(up).then(function(u){ if(u.error) throw u.error; });
    });
  }
  var busy = false, again = false, timer = null;
  function syncNow(){
    if(!user) { render(); return; }
    if(busy){ again = true; return; }
    busy = true; status = 'syncing'; render();
    var track = J && J.track(), local = track && J.getProgress();
    (!track ? Promise.resolve() : client.from('progress').select('data').eq('track', track).maybeSingle().then(function(r){
      if(r.error) throw r.error;
      var cloud = r.data ? r.data.data : null;
      var merged = J.mergeProgress(local, cloud);
      if(canon(merged) !== canon(J.getProgress())) J.setProgress(merged);
      var push = !cloud || canon(merged) !== canon(cloud)
        ? client.from('progress').upsert({ user_id: user.id, track: track, data: merged, updated_at: new Date().toISOString() }).then(function(u){ if(u.error) throw u.error; })
        : Promise.resolve();
      return push.then(function(){ return uploadAttempts(track, merged); });
    })).then(syncStores).then(function(){
      status = 'ok'; lastSync = Date.now(); lastError = '';
    }, function(e){
      status = 'error';
      if(e && e.message && navigator.onLine !== false) lastError = T('حدثت مشكلة:') + ' ' + e.message;
    }).then(function(){
      busy = false;
      if(dlg.open) render(); else renderBtn();
      if(again){ again = false; schedule(1000); }
    });
  }
  function schedule(ms){
    clearTimeout(timer);
    timer = setTimeout(syncNow, ms);
  }
  document.addEventListener('journey:change', function(){ if(user) schedule(2000); });
  document.addEventListener('journey:attempt', function(){ if(user) schedule(300); });
  document.addEventListener('site:store', function(e){ if(user && !(e.detail && e.detail.remote)) schedule(2500); });
  window.addEventListener('online', function(){ if(user) schedule(500); });
  document.addEventListener('visibilitychange', function(){ if(user && document.visibilityState === 'visible') schedule(500); });

  function onAuth(event, session){
    var was = user && user.id;
    user = session ? session.user : null;
    if(user && user.id !== was){
      if(dlg.open) render(); else renderBtn();
      schedule(50);
    }
    if(!user) renderBtn();
  }
  renderBtn();
  if(hasSession()) ready().catch(function(){});
})();
