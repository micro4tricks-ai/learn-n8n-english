/* Backup of everything the learner created: export, import and the reminder. Loaded after store.js. */
(function(){
  var S = window.SITE;
  var PREFIX = 'site_';

  // learners without an account: remind them to back up if the last export (or the first study day) is 14 days old
  S.backupDue = function(){
    try{
      if(localStorage.getItem('journey-auth')) return false;
      var last = Number(localStorage.getItem(PREFIX + 'last_export')) || 0;
      var first = Object.keys(S.activity()).sort()[0];
      if(!first) return false;
      var from = last || new Date(first + 'T00:00:00').getTime();
      return Date.now() - from > 14 * 864e5 && Number(localStorage.getItem(PREFIX + 'backup_later') || 0) < Date.now();
    }catch(e){ return false; }
  };
  S.backupReminder = function(){
    if(!/(^|\/)(index\.html|review\.html)?$/.test(location.pathname) || !S.backupDue()) return;
    var bar = document.createElement('div');
    bar.className = 'site-banner'; bar.id = 'backupDue'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>💾 ' + S.esc(S.B('تقدمك محفوظ في هذا المتصفح فقط، وقد يمسحه المتصفح. خذ نسخة احتياطية.', 'Your progress lives only in this browser, which may clear it. Take a backup.')) + '</span>' +
      '<button type="button" class="link-btn" data-bk>' + S.esc(S.B('نزّل نسخة احتياطية', 'Download a backup')) + '</button>' +
      '<button type="button" class="ghost-btn" data-x>' + S.esc(S.B('ذكّرني لاحقاً', 'Remind me later')) + '</button>';
    bar.addEventListener('click', function(e){
      if(e.target.closest('[data-bk]')){ S.exportBackup(); bar.remove(); }
      if(e.target.closest('[data-x]')){ S.write(PREFIX + 'backup_later', String(Date.now() + 7 * 864e5)); bar.remove(); }
    });
    document.body.appendChild(bar);
  };
  document.addEventListener('DOMContentLoaded', function(){ S.backupReminder(); });

  // ---------- backup ----------
  var BACKUP = /^(site_|journey_|eng_|n8n_)/;
  S.exportBackup = function(){
    var data = {};
    for(var i = 0; i < localStorage.length; i++){
      var k = localStorage.key(i);
      if(BACKUP.test(k) && k.indexOf('journey_logged_') !== 0) data[k] = localStorage.getItem(k);
    }
    S.write(PREFIX + 'last_export', String(Date.now()));
    S.download('my-progress-' + S.today() + '.json', JSON.stringify({ app: 'learn-n8n-english', v: 1, at: new Date().toISOString(), data: data }, null, 1), 'application/json');
  };
  // returns the number of keys restored; throws on a file that is not a backup of this site
  S.importBackup = function(text){
    var b = JSON.parse(text);
    if(!b || b.app !== 'learn-n8n-english' || !b.data) throw new Error(S.B('هذا الملف ليس نسخة احتياطية من الموقع.', 'This file is not a backup of this site.'));
    var n = 0;
    Object.keys(b.data).forEach(function(k){
      if(!BACKUP.test(k) || typeof b.data[k] !== 'string') return;
      localStorage.setItem(k, b.data[k]); n++;
    });
    return n;
  };
})();
