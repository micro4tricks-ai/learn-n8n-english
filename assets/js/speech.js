/* English speech through the browser's voices. Loaded after site.js. */
(function(){
  var S = window.SITE;

  // ---------- speech (English, male voices as on the English page) ----------
  var MALE = /\b(male|man|david|mark|guy|ryan|george|james|daniel|alex|fred|tom|thomas|aaron|arthur|oliver|rishi|eric|christopher|roger|steffan|brian|andrew|william|liam|connor|mitchell|reed|evan|nathan|ralph|bruce|albert|lee|gordon|jacob|kyle|sam|matthew|noah|luke)\b/i;
  var FEMALE = /\b(female|woman|zira|aria|jenny|samantha|susan|hazel|libby|sonia|emma|ava|allison|karen|moira|tessa|fiona|victoria|kate|serena|michelle|nancy|sara|ana|clara|natasha|catherine|linda|heather|elizabeth|mia|joanna|salli|kimberly|ivy|kendra|amy|olivia|nicole|shelley|flo|sandy|martha|isla|jane|lily|maisie|ruth)\b/i;
  S.canSpeak = (function(){ try{ return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }catch(e){ return false; } })();
  S.speak = function(text, opts){
    if(!S.canSpeak) return false;
    opts = opts || {};
    try{
      var synth = window.speechSynthesis;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      var all = synth.getVoices().filter(function(v){ return /^en[-_]/i.test(v.lang) || v.lang === 'en'; });
      var male = all.filter(function(v){ return MALE.test(v.name) && !FEMALE.test(v.name); });
      var name = ''; try{ name = localStorage.getItem('eng_voice') || ''; }catch(e){}
      var v = male.filter(function(x){ return x.name === name; })[0] || male[0];
      if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = opts.rate || 0.95;
      if(opts.onend) u.onend = opts.onend;
      synth.speak(u);
      return true;
    }catch(e){ return false; }
  };
  S.stopSpeak = function(){ try{ window.speechSynthesis.cancel(); }catch(e){} };
})();
