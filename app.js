(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var L=localStorage.getItem('agLang')||'fr';
var D=[];
var CAT={location:['Location','Rental','كراء'],service:['Service','Service','خدمة'],chimie:['Chimique','Chemical','كيميائي'],engrais:['Engrais','Fertiliser','سماد'],semences:['Semences','Seeds','بذور'],outils:['Outils','Tools','أدوات']};
var UN={day:['/ jour','/ day','/ نهار'],ha:['/ ha','/ ha','/ هكتار'],trip:['/ trajet','/ trip','/ سفرة'],from:['','',''],pc:['','','']};
var LI={fr:0,en:1,ar:2};
var GOV=['Ariana','Béja','Ben Arous','Bizerte','Gabès','Gafsa','Jendouba','Kairouan','Kasserine','Kébili','Le Kef','Mahdia','La Manouba','Médenine','Monastir','Nabeul','Sfax','Sidi Bouzid','Siliana','Sousse','Tataouine','Tozeur','Tunis','Zaghouan'];
var GOVAR=['أريانة','باجة','بن عروس','بنزرت','قابس','قفصة','جندوبة','القيروان','القصرين','قبلي','الكاف','المهدية','منوبة','مدنين','المنستير','نابل','صفاقس','سيدي بوزيد','سليانة','سوسة','تطاوين','توزر','تونس','زغوان'];
var isAr=function(){return L==='ar'};
var X={fr:{book:'Réserver',ask:'Demander',order:'Commander',dt:'DT',from:'dès ',choose:'Choisir…',pw:'Les mots de passe ne correspondent pas.',bad:'Email ou mot de passe incorrect.',exists:'Cet email est déjà utilisé.',err:'Une erreur est survenue, réessayez.',nodb:'Impossible de charger le catalogue. Ouvrez le site via le serveur (http://localhost/…).',rec_chimie:'Utile pour compléter votre traitement',rec_engrais:'Pour nourrir vos cultures',rec_semences:'Pour démarrer une nouvelle plantation',rec_outils:'Pratique pour appliquer vos produits'},
 en:{book:'Book',ask:'Request',order:'Order',dt:'TND',from:'from ',choose:'Choose…',pw:'Passwords do not match.',bad:'Wrong email or password.',exists:'This email is already registered.',err:'Something went wrong, please retry.',nodb:'Cannot load the catalogue. Open the site through the server (http://localhost/…).',rec_chimie:'Useful for completing your treatment',rec_engrais:'To feed your crops',rec_semences:'To start a new planting',rec_outils:'Practical for applying your products'},
 ar:{book:'احجز',ask:'اطلب',order:'اطلب',dt:'د.ت',from:'من ',choose:'اختار…',pw:'كلمتين السر مش كيف كيف.',bad:'البريد أو كلمة السر غالطة.',exists:'البريد هذا مستعمل.',err:'صار مشكل، عاود.',nodb:'ما نجمش نحمّل الكاتالوغ. افتح الموقع عبر السيرفر (http://localhost/…).',rec_chimie:'ينجم يفيدك في المكاملة',rec_engrais:'باش تغذي المحاصيل',rec_semences:'باش تبدا غرس جديد',rec_outils:'عملي لتطبيق المنتوجات'}};
var x=function(k){return X[L][k]};
function money(it){var pre=it.u==='from'?x('from'):'';var u=UN[it.u][LI[L]];return '<b>'+pre+it.p+' '+x('dt')+'</b>'+(u?' <small>'+u+'</small>':'')}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function card(it,i){var tr=it[L],cat=CAT[it.c]?CAT[it.c][LI[L]]:it.c;
  var act=it.t==='location'?x('book'):it.t==='service'?x('ask'):x('order');
  return '<article class="card rv" style="transition-delay:'+(i%6*60)+'ms"><div class="imw"><div class="im" style="background-image:url(images/'+encodeURI(it.img)+')"></div><span class="tg">'+esc(cat)+'</span></div><div class="bd"><h3>'+esc(tr[0])+'</h3><p>'+esc(tr[1])+'</p><div class="pr"><span>'+money(it)+'</span><button class="btn" data-req="'+esc(it.id)+'">'+act+'</button></div></div></article>'}
var cat='all',q='',activeCategory='all',activeId='';
function render(){$$('[data-list]').forEach(function(box){var k=box.dataset.list,arr;
  if(k==='home'){arr=D.filter(function(p){return p.f}).slice(0,6);if(!arr.length)arr=D.slice(0,6)}
  else if(k==='market')arr=D.filter(function(p){return p.t==='market'&&(cat==='all'||p.c===cat)&&(!q||((p.fr[0]+p.en[0]+p.ar[0]+p.fr[1]).toLowerCase().indexOf(q)>-1))});
  else arr=D.filter(function(p){return p.t===k});
  box.innerHTML=arr.map(card).join('');
  var em=$('#empty');if(em&&k==='market')em.style.display=arr.length?'none':'block';
  if(k==='market')renderRecommendations(arr)});
  var w=$('#warn');if(w)w.style.display=(cat==='all'||cat==='chimie'||cat==='engrais')?'flex':'none';
  reveal();bindReq()}
var OV={fr:{nav_comm:'Communauté',rq_ok:'Merci ! Votre demande a bien été envoyée.',ct_ok:'Merci ! Votre message a bien été envoyé.',auth_ok:'Connexion…',auth_up:'Création du compte…'},ar:{nav_comm:'المجتمع',rq_ok:'يعطيك الصحّة! الطلب تبعث.',ct_ok:'يعطيك الصحّة! الرسالة تبعثت.',auth_ok:'ندخل…',auth_up:'نعمل الحساب…'},en:{nav_comm:'Community',auth_ok:'Logging in…',auth_up:'Creating account…'}};
function dict(){var b=L==='ar'?window.AR:L==='en'?window.EN:{};var o=OV[L]||{},r={};for(var k in b)r[k]=b[k];for(k in o)r[k]=o[k];return r}
function applyLang(){var ar=L==='ar',d=dict();document.documentElement.lang=L;document.documentElement.dir=ar?'rtl':'ltr';
  $$('[data-i]').forEach(function(e){if(e.dataset.fr===undefined)e.dataset.fr=e.innerHTML;var k=e.dataset.i;e.innerHTML=(d&&d[k]!==undefined)?d[k]:e.dataset.fr});
  $$('[data-ip]').forEach(function(e){if(e.dataset.fr===undefined)e.dataset.fr=e.placeholder;e.placeholder=(d&&d[e.dataset.ip])?d[e.dataset.ip]:e.dataset.fr});
  var b=$('#lang');if(b)b.textContent=L==='fr'?'EN':L==='en'?'عربي':'FR';
  var g=$('#rq_g');if(g){var v=g.value;g.innerHTML='<option value="">'+x('choose')+'</option>'+GOV.map(function(n,i){return '<option value="'+n+'">'+(ar?GOVAR[i]:n)+'</option>'}).join('');g.value=v}
  if($('[data-list]'))render();document.dispatchEvent(new Event('aglang'))}
function setLang(n){L=n;localStorage.setItem('agLang',L);if(L==='en'&&!window.EN){var s=document.createElement('script');s.src='i18n-en.js';s.onload=applyLang;document.head.appendChild(s)}else applyLang()}
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
function reveal(){$$('.rv:not(.in)').forEach(function(e){io?io.observe(e):e.classList.add('in')})}
function renderRecommendations(current){var panel=$('#recommendations');if(!panel)return;
  var base=activeCategory&&activeCategory!=='all'?activeCategory:cat;
  var priorities={chimie:['engrais','outils','semences'],engrais:['semences','outils','chimie'],semences:['engrais','outils','chimie'],outils:['engrais','chimie','semences'],all:['engrais','semences','outils','chimie']};
  var picks=[],seen={};
  (priorities[base]||priorities.all).forEach(function(c){D.filter(function(p){return p.t==='market'&&p.c===c&&p.id!==activeId&&!seen[p.id]}).forEach(function(p){seen[p.id]=1;picks.push(p)})});
  if(picks.length<3){D.filter(function(p){return p.t==='market'&&p.id!==activeId&&!seen[p.id]}).forEach(function(p){seen[p.id]=1;picks.push(p)})}
  picks=picks.slice(0,3);
  panel.hidden=!picks.length;
  var list=$('#recommendationList');if(!list)return;
  list.innerHTML=picks.map(function(p){var tr=p[L],reason=x('rec_'+p.c);return '<article class="recommendation-card"><div class="rec-im" style="background-image:url(images/'+encodeURI(p.img)+')"></div><div class="rec-bd"><h3>'+esc(tr[0])+'</h3><span class="rec-reason">'+esc(reason||tr[1])+'</span><div class="rec-pr"><span>'+money(p)+'</span><button class="btn" data-req="'+esc(p.id)+'">'+x('order')+'</button></div></div></article>'}).join('');
  bindReq()}
function post(url,data){return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),credentials:'same-origin'}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){j._s=r.status;return j})})}
var md=$('#md');
function bindReq(){$$('[data-req]').forEach(function(b){if(b._b)return;b._b=1;b.addEventListener('click',function(){var id=b.dataset.req,p=D.filter(function(z){return z.id===id})[0];if(p){activeCategory=p.c;activeId=p.id}$('#mdS').textContent=p?p[L][0]:'';$('#rqNote').style.display='none';md.dataset.item=id;md.classList.add('open');var d=$('#rq_d');d.min=new Date().toISOString().slice(0,10);setTimeout(function(){$('#rq_n').focus()},50)})})}
if(md){$('#mdX').onclick=function(){md.classList.remove('open')};md.addEventListener('click',function(e){if(e.target===md)md.classList.remove('open')});document.addEventListener('keydown',function(e){if(e.key==='Escape')md.classList.remove('open')});
  $('#rqForm').addEventListener('submit',function(e){e.preventDefault();var f=this;
   post('api/request.php',{item:md.dataset.item,name:$('#rq_n').value,phone:$('#rq_t').value,gov:$('#rq_g').value,date:$('#rq_d').value,msg:$('#rq_m').value}).then(function(j){
    if(j.ok){$('#rqNote').style.display='block';f.reset()}else alert(x('err'))}).catch(function(){alert(x('err'))})})}
function note(f,msg){var n=$('.note',f);if(n){n.textContent=msg;n.style.display='block'}else alert(msg)}
document.addEventListener('DOMContentLoaded',function(){
  var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
  var nv=$('#nav');if(nv&&!$('a[href="community.html"]',nv)){var ca=document.createElement('a');ca.href='community.html';ca.innerHTML='<span data-i="nav_comm">Communauté</span>';if(/community\.html/.test(location.pathname))ca.className='on';var ct=$('a[href="index.html#contact"]',nv);nv.insertBefore(ca,ct||null)}
  fetch('api/settings.php').then(function(r){return r.json()}).then(function(s){
    var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];while(n=tw.nextNode())list.push(n);
    list.forEach(function(t){var v=t.nodeValue;if(s.email)v=v.split('contact@agrilink.example').join(s.email);if(s.phone)v=v.split('+216 00 000 000').join(s.phone);if(v!==t.nodeValue)t.nodeValue=v});
    $$('a[href^="mailto:"]').forEach(function(a){if(s.email)a.href='mailto:'+s.email});
    $$('a[href^="tel:"]').forEach(function(a){if(s.phone)a.href='tel:'+s.phone.replace(/[^+0-9]/g,'')});
    if(s.address)$$('[data-i="f_tn"]').forEach(function(e){e.removeAttribute('data-i');e.textContent=s.address});
    if(s.site_name&&s.site_name!=='AgriLink')document.title=document.title.replace('AgriLink',s.site_name);
  }).catch(function(){});
  var lb=$('#lang');if(lb)lb.onclick=function(){setLang(L==='fr'?'en':L==='en'?'ar':'fr')};
  var bg=$('#burger');if(bg)bg.onclick=function(){$('#nav').classList.toggle('open')};
  var u=new URLSearchParams(location.search);if(u.get('cat'))cat=u.get('cat');if(u.get('q')){q=u.get('q').toLowerCase()}
  $$('.chip').forEach(function(c){c.classList.toggle('on',c.dataset.c===cat);c.onclick=function(){cat=c.dataset.c;activeCategory='all';activeId='';$$('.chip').forEach(function(z){z.classList.toggle('on',z===c)});render()}});
  var hs=$('#heroSearch');if(hs)hs.addEventListener('submit',function(e){e.preventDefault();var v=$('#heroQ').value.trim();location.href='marketplace.html'+(v?'?q='+encodeURIComponent(v):'')});
  var cf=$('#ctForm');if(cf)cf.addEventListener('submit',function(e){e.preventDefault();var i=cf.querySelectorAll('input'),t=cf.querySelector('textarea');
    post('api/contact.php',{name:i[0].value,email:i[1].value,message:t.value}).then(function(j){if(j.ok){$('#ctNote').style.display='block';cf.reset()}else alert(x('err'))}).catch(function(){alert(x('err'))})});
  var tb=$$('.tabs button');tb.forEach(function(b){b.onclick=function(){tb.forEach(function(z){z.classList.toggle('on',z===b)});$('#fIn').style.display=b.dataset.t==='in'?'grid':'none';$('#fUp').style.display=b.dataset.t==='up'?'grid':'none'}});
  if(location.hash==='#inscription'&&tb[1])tb[1].click();
  var fi=$('#fIn'),fu=$('#fUp');
  if(fi){fetch('api/auth.php?a=me',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){if(j.user)location.href='compte.html'}).catch(function(){});
   fi.addEventListener('submit',function(e){e.preventDefault();var i=fi.querySelectorAll('input');
    post('api/auth.php?a=login',{email:i[0].value,password:i[1].value}).then(function(j){if(j.ok)location.href='compte.html';else note(fi,j._s===401?x('bad'):x('err'))}).catch(function(){note(fi,x('err'))})})}
  if(fu)fu.addEventListener('submit',function(e){e.preventDefault();if($('#p1').value!==$('#p2').value){note(fu,x('pw'));return}
    var i=fu.querySelectorAll('input');
    post('api/auth.php?a=register',{name:i[0].value,email:i[1].value,password:$('#p1').value}).then(function(j){if(j.ok)location.href='compte.html';else note(fu,j._s===409?x('exists'):x('err'))}).catch(function(){note(fu,x('err'))})});
  if($('[data-list]')||$('#rqForm')){fetch('api/products.php').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=j;if($('[data-list]'))render()}).catch(function(){$$('[data-list]').forEach(function(b){b.innerHTML='<p style="padding:20px">'+x('nodb')+'</p>'})})}
  if(L==='en'&&!window.EN){var s=document.createElement('script');s.src='i18n-en.js';s.onload=function(){applyLang();reveal();bindReq()};document.head.appendChild(s)}else{applyLang();reveal();bindReq()}
});
})();
/* AgriLink AI Assistant — ai-agent.js
 * Floating chat agent for the AgriLink website (EN / FR / AR).
 * - Understands typos (fuzzy matching) and informal wording
 * - Detects frustration, urgency, requests for detail / brevity and adapts the answer
 * - Answers directly and briefly, asks at most ONE question, only when needed
 * - Replies in the language of the farmer's message
 * - Never invents prices, stock or links: prices come only from api/products.php
 * Usage: <link rel="stylesheet" href="ai-agent.css"> + <script src="ai-agent.js" defer></script>
 * Optional: window.AGRILINK_AI_CONFIG = { endpoint: 'api/ai.php', logo: 'AI%20AGENT.svg' }
 */
(function (root) {
'use strict';

var LI = { en: 0, fr: 1, ar: 2 };

/* ------------------------------------------------------------------ text utils */
function norm(s) {
  s = String(s == null ? '' : s).toLowerCase();
  try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
  return s.replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/œ/g, 'oe')
    .replace(/[’'`´]/g, ' ');
}
function stem(t) { return (t.length >= 4 && t.indexOf('ال') === 0) ? t.slice(2) : t; }
function split(s) { return norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
function prep(raw) {
  var rawTok = split(raw);
  return { raw: raw, n: norm(raw), tok: rawTok.map(stem), txt: ' ' + rawTok.join(' ') + ' ' };
}
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var prev = [], cur, i, j, min;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur = [i]; min = i;
    for (j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      if (cur[j] < min) min = cur[j];
    }
    if (min > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
/* token vs keyword similarity: 1 exact, .85 prefix/plural, .7 typo */
function tm(t, k) {
  if (t === k) return 1;
  var lt = t.length, lk = k.length;
  if (Math.min(lt, lk) >= 4 && Math.abs(lt - lk) <= 3 && (t.indexOf(k) === 0 || k.indexOf(t) === 0)) return 0.85;
  if (lk >= 5 && lt >= 4 && Math.abs(lt - lk) <= 2) {
    var m = lk >= 8 ? 2 : 1;
    if (lev(t, k, m) <= m) return 0.7;
  }
  return 0;
}
function compile(list) {
  return list.map(function (k) {
    var n = split(k);
    return n.length > 1 ? { m: n.join(' ') } : { w: stem(n[0] || '') };
  });
}
function score(P, kws) {
  var s = 0, best = P.tok.map(function () { return 0; });
  kws.forEach(function (k) {
    if (k.m) { if (P.txt.indexOf(' ' + k.m + ' ') > -1) s += 2; return; }
    for (var i = 0; i < P.tok.length; i++) { var v = tm(P.tok[i], k.w); if (v > best[i]) best[i] = v; }
  });
  best.forEach(function (v) { s += v; });
  return s;
}
function hit(P, kws, th) { return score(P, kws) >= (th || 0.7); }
function words(s) { return s.split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
var MATCH_STOP = {};
words('a,an,the,and,or,but,for,to,of,in,on,at,by,with,from,about,what,when,where,which,who,how,do,does,did,is,are,was,were,can,could,should,would,i,me,my,we,you,your,it,this,that,please,need,want,have,has,had,help,small,big,good,farm,farmer,field,crop,crops,land,le,la,les,un,une,des,du,de,et,ou,mais,pour,avec,sans,est,sont,que,quoi,quand,comment,pourquoi,quel,quelle,quels,qui,je,tu,il,elle,nous,vous,mon,ma,mes,ce,cette,ces,mettre,faire,في,من,على,عن,الى,إلى,هل,ما,ماذا,كيف,متى,وقتاش,شنوة,شنو,علاش,أنا,هو,هي,هذا,هذه,اللي,مع,و').forEach(function (w) { MATCH_STOP[norm(w)] = 1; });
delete MATCH_STOP.when; delete MATCH_STOP.quand; delete MATCH_STOP['متى']; delete MATCH_STOP['وقتاش'];
function isContextToken(t) {
  var slots = typeof SLOT === 'undefined' ? [] : (SLOT.crop || []).concat(SLOT.region || []);
  return slots.some(function (k) {
    return k.w ? tm(t, k.w) >= 0.85 : split(k.m).some(function (w) { return tm(t, w) >= 0.85; });
  });
}
function contentTokens(tokens) {
  var seen = {};
  return tokens.filter(function (t) {
    if (MATCH_STOP[t] || isContextToken(t) || (t.length < 3 && !/[\u0600-\u06FF]/.test(t)) || seen[t]) return false;
    seen[t] = 1;
    return true;
  });
}
function intentMatch(P, e) {
  var meta = INTENT_MAP[e.id], q = contentTokens(P.tok);
  if (!meta || !q.length) return { confidence: 0, hits: 0 };
  if (e.id === 'planting_date') P.tok.forEach(function (t) {
    if (/^(when|quand|متى|وقتاش|timing|calendar)$/.test(t) && q.indexOf(t) < 0) q.push(t);
  });
  var kws = e.kw.concat(meta.kw), candidates = [];
  function addCandidate(w) {
    w = stem(w);
    if (w && !MATCH_STOP[w] && candidates.indexOf(w) < 0) candidates.push(w);
  }
  kws.forEach(function (k) {
    (k.w ? [k.w] : split(k.m)).forEach(addCandidate);
  });
  meta.phraseTokens.forEach(function (phrase) { contentTokens(phrase).forEach(addCandidate); });
  if (e.id === 'planting_date') SLOT.crop.concat(SLOT.region).forEach(function (k) {
    (k.w ? [k.w] : split(k.m)).forEach(addCandidate);
  });
  if (e.id === 'planting_date') ['when', 'quand', 'متى', 'وقتاش', 'timing', 'calendar'].forEach(function (w) { candidates.push(w); });
  var cap = Math.min(q.length, 4), hits = 0, legacy = score(P, kws);
  q.forEach(function (t) {
    var best = 0;
    candidates.forEach(function (w) { best = Math.max(best, tm(t, w)); });
    if (best >= 0.7) hits++;
  });
  var coverage = Math.min(1, hits / cap), phraseBest = 0;
  meta.phraseTokens.forEach(function (rawPhrase) {
    var phrase = contentTokens(rawPhrase);
    if (e.id === 'planting_date') rawPhrase.forEach(function (t) {
      if (/^(when|quand|متى|وقتاش|timing|calendar)$/.test(t) && phrase.indexOf(t) < 0) phrase.push(t);
    });
    if (!phrase.length) return;
    var phraseHits = 0, queryHits = 0;
    phrase.forEach(function (w) {
      var best = 0;
      q.forEach(function (t) { best = Math.max(best, tm(w, t)); });
      if (best >= 0.7) phraseHits++;
    });
    q.forEach(function (t) {
      var best = 0;
      phrase.forEach(function (w) { best = Math.max(best, tm(t, w)); });
      if (best >= 0.7) queryHits++;
    });
    var pCoverage = phraseHits / phrase.length;
    var qCoverage = queryHits / Math.min(q.length, 4);
    phraseBest = Math.max(phraseBest, (pCoverage + qCoverage) / 2);
  });
  var legacyScore = Math.min(1, legacy / (cap * 1.5));
  return {
    confidence: Math.min(1, 0.7 * coverage + 0.18 * phraseBest + 0.12 * legacyScore),
    hits: hits
  };
}
var SOCIAL_EMOJI = {
  greet: ['👋', '🌱', '🚜'],
  thanks: ['🙏', '👏', '✨'],
  bye: ['👋', '🌾', '🌱'],
  topic: ['🌱', '🚜', '💧'],
  empty: ['❔', '🌱', '🚜'],
  unknown: ['🌱', '🧭', '📞'],
  links: ['🔗', '🌱', '📚'],
  product_price: ['🛒', '🌱', '📋'],
  general: ['🌱', '🚜', '💧']
};
function responseEmojis(intent, urgent) {
  if (urgent) return ['🛑', '⚠️', '☎️'];
  return (INTENT_MAP[intent] && INTENT_MAP[intent].emojis) || SOCIAL_EMOJI[intent] || SOCIAL_EMOJI.general;
}
function addResponseEmojis(text, intent, urgent) {
  text = String(text || '').trim();
  var missing = responseEmojis(intent, urgent).filter(function (emoji) { return text.indexOf(emoji) < 0; });
  return missing.length ? text + (text ? '\n' : '') + missing.join(' ') : text;
}
function emojiOnlyIntent(raw) {
  var compact = String(raw || '').replace(/[\s\u200D\uFE0E\uFE0F\u{1F3FB}-\u{1F3FF}]/gu, '');
  if (/^(🙏|👏|👍|👌|🙌|✨|💚|❤️|❤)+$/u.test(compact)) return 'thanks';
  if (/^(👋|🤝)+$/u.test(compact)) return 'greet';
  return null;
}

/* ------------------------------------------------------------------ signal lists */
var SIG = {
  greet: compile(words('hello,hi,hey,bonjour,salut,bonsoir,salam,salem,aslema,مرحبا,السلام عليكم,سلام,اهلا,صباح الخير,مساء الخير,عسلامة')),
  thanks: compile(words('thanks,thank you,thx,merci,شكرا,يعطيك الصحة,بارك الله فيك,جزاك الله')),
  bye: compile(words('bye,goodbye,see you,au revoir,a bientot,مع السلامة,بالسلامة')),
  yes: compile(words('yes,yeah,yep,ok,okay,sure,please do,oui,d accord,volontiers,نعم,ايه,اه,اوكي,موافق,واه')),
  urgent: compile(words('urgent,emergency,danger,dangerous,fire,smoke,injured,accident,help now,urgence,feu,fumee,blesse,vite,au secours,عاجل,خطر,حريق,دخان,مصاب,حادث,النجدة')),
  frus: compile(words('again,still,not working,doesn\'t work,does not work,won\'t start,wont,useless,stupid,annoying,wrong,nothing works,fed up,encore,toujours,marche pas,fonctionne pas,ne marche pas,nul,enerve,marre,مازال,عاود,ما يخدمش,ما تخدمش,مايخدمش,فشل,غلط,تعبت,ما فادش')),
  detail: compile(words('step by step,in detail,details,detailed,explain,explanation,steps,more info,tell me more,etape par etape,etapes,en detail,detail,details,explique,expliquer,plus d infos,بالتفصيل,تفصيل,اشرح,شرح,خطوات,زيدني,اكثر')),
  brief: compile(words('short,brief,briefly,quickly,in short,court,bref,rapidement,en bref,باختصار,مختصر,بسرعة')),
  price: compile(words('price,prices,cost,costs,how much,stock,available,availability,delivery,tariff,prix,combien,cout,coute,tarif,disponible,disponibilite,livraison,ثمن,سعر,اسعار,بقداش,قداش,كم,مخزون,متوفر,توصيل,بكم')),
  link: compile(words('link,links,url,website,websites,site,sites,youtube,channel,channels,video,videos,guide,guides,lien,liens,chaine,chaines,video,site web,رابط,روابط,قناة,قنوات,موقع,مواقع,فيديو,دليل')),
  chan: compile(words('youtube,channel,channels,video,videos,chaine,chaines,قناة,قنوات,فيديو')),
  site: compile(words('website,websites,site,sites,guide,guides,site web,موقع,مواقع,دليل')),
  gen: compile(words('the,for,how,much,what,is,are,does,have,you,and,with,can,pour,les,des,une,est,quel,quelle,quels,sur,avec,dans,هل,ما,ماهو,عن,في,على'))
};
var PRICE_SPECIFIC = compile(words('price,prices,cost,costs,tariff,tariffs,stock,availability,available,delivery,prix,cout,coût,tarif,tarifs,disponible,livraison,ثمن,سعر,اسعار,مخزون,متوفر,توصيل'));
var SLOT = {
  crop: compile(words('wheat,ble,قمح,barley,orge,شعير,tomato,tomatoes,tomate,tomates,طماطم,potato,potatoes,pomme de terre,patate,بطاطا,olive,olives,olivier,زيتون,citrus,orange,oranges,agrumes,برتقال,قارص,dattes,palm,palmier,نخيل,تمر,دقلة,grape,grapes,vigne,raisin,عنب,pepper,piment,poivron,فلفل,onion,onions,oignon,بصل,almond,amande,لوز,apple,pomme,تفاح,peach,peche,خوخ,fig,figue,تين,cucumber,concombre,خيار,lettuce,laitue,خس,carrot,carotte,جزر,corn,mais,ذرة,vegetables,vegetable,legumes,legume,خضر,خضروات,cereal,cereals,cereales,حبوب,strawberry,fraise,فراولة,field crops,grandes cultures')),
  water: compile(words('well,puits,بئر,بير,canal,قناة,tank,cuve,خزان,river,oued,وادي,borehole,forage,dam,barrage,sonede,tap,robinet')),
  irrig: compile(words('drip,goutte,تنقيط,قطرة,sprinkler,aspersion,manual,manuel,يدوي,يدويا,by hand,a la main')),
  machine: compile(words('tractor,tracteur,جرار,seeder,semoir,sprayer,pulverisateur,رشاشة,harvester,moissonneuse,حصادة,pump,pompe,مضخة,tiller,motoculteur,plow,plough,charrue,محراث')),
  region: compile(words('Ariana,Beja,Ben Arous,Bizerte,Gabes,Gafsa,Jendouba,Kairouan,Kasserine,Kebili,Le Kef,Kef,Mahdia,Manouba,Medenine,Monastir,Nabeul,Sfax,Sidi Bouzid,Siliana,Sousse,Tataouine,Tozeur,Tunis,Zaghouan,أريانة,باجة,بن عروس,بنزرت,قابس,قفصة,جندوبة,القيروان,القصرين,قبلي,الكاف,المهدية,منوبة,مدنين,المنستير,نابل,صفاقس,سيدي بوزيد,سليانة,سوسة,تطاوين,توزر,تونس,زغوان'))
};
var RE_AREA = /\d+([.,]\d+)?\s*(ha|hectare|hectares|m2|acre|acres|هكتار|دونم)\b/;
var RE_DUR = /\d+\s*(day|days|week|weeks|month|months|jour|jours|semaine|semaines|mois|يوم|ايام|اسبوع|اسابيع|شهر)/;

var FR_W = {}, EN_W = {};
words('le,la,les,un,une,des,du,de,est,et,je,tu,il,nous,vous,mon,ma,mes,ton,ta,pour,avec,sans,comment,pourquoi,quand,quel,quelle,quels,quelles,ou,que,qui,dans,sur,sous,pas,ne,ce,cette,ces,bonjour,salut,merci,svp,quoi,combien,prix,engrais,semence,semences,arrosage,materiel,tracteur,recolte,arbre,arbres,eau,panne,reparation,louer,location,sol,culture,cultures,terrain,parcelle,ai,besoin,veux,voudrais,mauvaises,herbes,pluie,stockage,fruits,legumes').forEach(function (w) { FR_W[norm(w)] = 1; });
words('the,is,are,an,of,and,to,for,my,your,how,what,when,where,why,which,do,does,can,i,you,it,with,not,need,want,price,seeds,seed,fertilizer,water,tractor,harvest,soil,crop,crops,tree,trees,rent,repair,please,hello,thanks,help,should,get,have,there,this,that,rain,storage,weeds,pests').forEach(function (w) { EN_W[w] = 1; });

function detectLang(P, prev) {
  var ar = (P.raw.match(/[\u0600-\u06FF]/g) || []).length;
  var la = (P.raw.match(/[A-Za-z\u00C0-\u017F]/g) || []).length;
  if (ar > la) return 'ar';
  if (!ar && !la) return prev || 'en';
  var f = 0, e = 0;
  P.tok.forEach(function (t) { if (FR_W[t]) f++; if (EN_W[t]) e++; });
  if (/[àâçéèêëîïôùûüÿœ]/i.test(P.raw)) f += 1.5;
  if (f > e) return 'fr';
  if (e > f) return 'en';
  return prev || 'en';
}

/* ------------------------------------------------------------------ texts */
var PAGES = {
  loc: ['location.html', ['Equipment rental', 'Location de matériel', 'كراء المعدات']],
  srv: ['services.html', ['Agricultural services', 'Services agricoles', 'الخدمات الفلاحية']],
  mkt: ['marketplace.html', ['Marketplace', 'Marketplace', 'السوق الفلاحي']],
  com: ['community.html', ['AgriLink Community', 'Communauté AgriLink', 'مجتمع AgriLink']],
  ctc: ['index.html#contact', ['Contact the AgriLink team', 'Contacter l’équipe AgriLink', 'تواصل مع فريق AgriLink']]
};
var RES = {
  bigtractor: ['c', 'Big Tractor Power', 'https://www.youtube.com/bigtractorpower'],
  grassmen: ['c', 'Grassmen', 'https://www.youtube.com/@Grassmen'],
  olly: ['c', 'Olly’s Farm', 'https://www.youtube.com/@OllysFarm'],
  millennial: ['c', 'Millennial Farmer', 'https://www.youtube.com/@MillennialFarmer'],
  phil: ['c', 'Farmer Phil', 'https://www.youtube.com/@FarmerPhil'],
  farmonaut: ['w', 'Farmonaut Farming Guides', 'https://farmonaut.com/farming-guides'],
  altaleb: ['w', 'AltaLeb Fertilization Guide', 'https://altalebagri.com/en/blog/Agricultural%20fertilization%20methods/a-767321008'],
  seedco: ['w', 'Seed Co Agronomy Manual', 'https://seedcogroup.com/wp-content/uploads/2022/11/Agronomy-Manual.pdf'],
  kekkila: ['w', 'Kekkilä Growing Tips', 'https://www.kekkilaprofessional.com/growing-tips/5-tips-for-beginners-planning-the-fertilisation-strategy-for-a-soft-fruit-farm/'],
  fw: ['w', 'Farmers Weekly', 'https://www.fwi.co.uk/']
};
var GROUPS = {
  eq: ['bigtractor', 'grassmen', 'phil', 'fw'],
  seed: ['millennial', 'seedco', 'olly'],
  fert: ['altaleb', 'seedco', 'farmonaut'],
  irr: ['farmonaut', 'kekkila'],
  fruit: ['kekkila'],
  gen: ['olly', 'farmonaut', 'fw']
};
var TXT = {
  greet: ['Hello! How can I help you today?', 'Bonjour ! Comment puis-je vous aider aujourd’hui ?', 'مرحباً! كيف يمكنني مساعدتك اليوم؟'],
  thanks: ['You’re welcome! Ask me anything else about your farm.', 'Avec plaisir ! Posez-moi d’autres questions sur votre exploitation.', 'عفواً! اسألني عن أي شيء آخر في فلاحتك.'],
  bye: ['Goodbye, and good harvest!', 'Au revoir, et bonne récolte !', 'مع السلامة وصابة موفقة!'],
  empty: ['Please type a short question, for example about equipment, seeds, fertilizer, irrigation, rental or repair.', 'Écrivez une courte question, par exemple sur le matériel, les semences, l’engrais, l’irrigation, la location ou la réparation.', 'اكتب سؤالاً قصيراً، مثلاً عن المعدات أو البذور أو الأسمدة أو الري أو الكراء أو التصليح.'],
  ack: ['Sorry about that, let’s fix it.', 'Désolé, on règle ça.', 'آسف على هذا، لنحلّها.'],
  safe: ['Safety first: stop the machine or activity, keep people away, and call emergency services if anyone is hurt (SAMU 190 / Civil Protection 198).', 'Sécurité d’abord : arrêtez la machine ou l’activité, éloignez les personnes et appelez les secours en cas de blessé (SAMU 190 / Protection civile 198).', 'السلامة أولاً: أوقف الآلة أو العمل، أبعد الناس، واتصل بالطوارئ إذا كان هناك مصاب (الإسعاف 190 / الحماية المدنية 198).'],
  thx2: ['Thanks.', 'Merci.', 'شكراً.'],
  local: ['For crop- and region-specific details, please confirm with your local agricultural advisor.', 'Pour des détails propres à la culture et à la région, confirmez avec votre conseiller agricole local.', 'للتفاصيل الخاصة بالمحصول والجهة، تأكد من مرشدك الفلاحي المحلي.'],
  unknown: ['I’m not sure about that and I won’t guess. Contact the AgriLink team, or ask about equipment, seeds, fertilizer, irrigation, rental, repair, soil, pests or harvest.', 'Je ne suis pas sûr de ce sujet et je ne devine pas. Contactez l’équipe AgriLink, ou posez une question sur le matériel, les semences, l’engrais, l’irrigation, la location, la réparation, le sol, les ravageurs ou la récolte.', 'لست متأكداً من هذا الموضوع ولن أخمّن. تواصل مع فريق AgriLink، أو اسأل عن المعدات أو البذور أو الأسمدة أو الري أو الكراء أو التصليح أو التربة أو الآفات أو الحصاد.'],
  topic: ['Which topic do you mean?', 'Quel sujet vous intéresse ?', 'أي موضوع تقصد؟'],
  links: ['Here are some useful links:', 'Voici quelques liens utiles :', 'إليك بعض الروابط المفيدة:'],
  pFound: ['These are the prices listed on AgriLink. I can’t confirm stock or delivery, so please check the listing or contact the team.', 'Voici les prix affichés sur AgriLink. Je ne peux pas confirmer le stock ni la livraison : vérifiez la fiche ou contactez l’équipe.', 'هذه الأسعار المعروضة في AgriLink. لا يمكنني تأكيد المخزون أو التوصيل، راجع الإعلان أو تواصل مع الفريق.'],
  pNone: ['I never guess prices or stock. Please check the product page or contact the AgriLink team for an exact quote.', 'Je n’invente jamais de prix ni de stock. Consultez la fiche produit ou contactez l’équipe AgriLink pour un tarif exact.', 'لا أخمّن الأسعار ولا المخزون. راجع صفحة المنتج أو تواصل مع فريق AgriLink لمعرفة السعر بدقة.'],
  pAsk: ['Which product or equipment do you mean?', 'Quel produit ou matériel voulez-vous ?', 'أي منتج أو معدة تقصد؟'],
  onSite: ['Also on AgriLink:', 'Aussi sur AgriLink :', 'متوفر أيضاً في AgriLink:'],
  sheet: [
    'Simple record sheet (one per plot):\n• Plot / crop / variety\n• Planting date\n• Field work and dates\n• Irrigation\n• Inputs used and cost\n• Pests observed\n• Harvest amount\n• Total costs',
    'Fiche de suivi simple (une par parcelle) :\n• Parcelle / culture / variété\n• Date de plantation\n• Travaux et dates\n• Irrigation\n• Intrants utilisés et coût\n• Ravageurs observés\n• Quantité récoltée\n• Coûts totaux',
    'جدول متابعة بسيط (واحد لكل قطعة):\n• القطعة / المحصول / الصنف\n• تاريخ الزراعة\n• الأعمال وتواريخها\n• الري\n• المدخلات المستعملة وتكلفتها\n• الآفات الملاحظة\n• كمية الحصاد\n• مجموع التكاليف']
};
var CHIPS = [
  ['Equipment', 'Seeds', 'Fertilizer', 'Irrigation', 'Rental', 'Repair'],
  ['Matériel', 'Semences', 'Engrais', 'Irrigation', 'Location', 'Réparation'],
  ['المعدات', 'البذور', 'الأسمدة', 'الري', 'الكراء', 'التصليح']
];
var DT = ['TND', 'DT', 'د.ت'];
var UNIT = { day: ['/ day', '/ jour', '/ نهار'], ha: ['/ ha', '/ ha', '/ هكتار'], trip: ['/ trip', '/ trajet', '/ سفرة'], from: ['', '', ''], pc: ['', '', ''] };
var FROM = ['from ', 'dès ', 'من '];

/* ------------------------------------------------------------------ knowledge base (Q1–Q26) */
/* E(id, need, page, resources, keywords, [en: answer, detail, question], [fr], [ar]) */
function E(id, need, pg, res, kw, en, fr, ar) {
  return { id: id, need: need, pg: pg, res: res, kw: compile(words(kw)), t: [en, fr, ar] };
}
var KB = [
E('equip_choose', 'area', 'loc', 'eq',
 'equipment,equipement,materiel,machine,machines,tractor,tracteur,tiller,motoculteur,معدات,معدة,جرار,آلة,آلات',
 ['Match the machine size to your plot and soil: compact tools for small plots, heavier tractors for wide fields.', '1) Measure your area. 2) List the main task (plowing, sowing, spraying). 3) Check your soil type. 4) Compare buying with renting for occasional jobs.', 'What is your land size and main task?'],
 ['Adaptez la taille de la machine à votre parcelle et à votre sol : outils compacts pour les petites surfaces, tracteurs plus puissants pour les grands champs.', '1) Mesurez votre surface. 2) Notez le travail principal (labour, semis, traitement). 3) Vérifiez votre type de sol. 4) Comparez achat et location pour les travaux ponctuels.', 'Quelle est votre surface et le travail à faire ?'],
 ['اختر حجم الآلة حسب مساحة أرضك ونوع التربة: أدوات خفيفة للمساحات الصغيرة وجرارات أقوى للحقول الكبيرة.', '1) قِس المساحة. 2) حدّد العمل الأساسي (حرث، بذر، رش). 3) اعرف نوع التربة. 4) قارن بين الشراء والكراء للأعمال الموسمية.', 'ما مساحة أرضك وما العمل المطلوب؟']),
E('equip_care', 'machine', 'srv', 'eq',
 'care,maintain,maintenance,clean,cleaning,oil,tire,tires,entretien,nettoyer,huile,pneus,صيانة,تنظيف,زيت,اطارات',
 ['Clean off mud and crop residue after work, check oil and tire pressure often, and store machines under cover away from rain.', '1) Wash and dry after each use. 2) Check oil, filters and tire pressure weekly in season. 3) Grease moving parts. 4) Store sheltered and dry.', 'Which machine do you use?'],
 ['Nettoyez la terre et les résidus après le travail, vérifiez souvent l’huile et la pression des pneus, et rangez le matériel à l’abri de la pluie.', '1) Lavez et séchez après chaque usage. 2) Contrôlez huile, filtres et pneus chaque semaine en saison. 3) Graissez les pièces mobiles. 4) Rangez à l’abri et au sec.', 'Quelle machine utilisez-vous ?'],
 ['نظّف الطين وبقايا النبات بعد العمل، وافحص الزيت وضغط الإطارات باستمرار، واحفظ الآلات بعيداً عن المطر.', '1) اغسل وجفّف بعد كل استعمال. 2) افحص الزيت والفلاتر والإطارات أسبوعياً في الموسم. 3) شحّم الأجزاء المتحركة. 4) خزّنها في مكان مغطى وجاف.', 'أي آلة تستعمل؟']),
E('seeds_choose', 'crop', 'mkt', 'seed',
 'seed,seeds,semence,semences,certified,certifie,بذور,بذرة,بذور معتمدة',
 ['Pick healthy, certified seeds suited to your local climate, soil and planting season for strong germination.', '1) Buy from a trusted supplier with a certified label. 2) Check the packing date. 3) Choose a variety adapted to your region. 4) Store unused seed cool and dry.', 'Which crop do you want to plant?'],
 ['Choisissez des semences saines et certifiées, adaptées à votre climat, votre sol et la saison, pour une bonne levée.', '1) Achetez chez un fournisseur fiable avec étiquette certifiée. 2) Vérifiez la date d’emballage. 3) Prenez une variété adaptée à votre région. 4) Conservez les semences restantes au frais et au sec.', 'Quelle culture voulez-vous semer ?'],
 ['اختر بذوراً سليمة ومعتمدة تناسب مناخ منطقتك وتربتك وموسم الزراعة لضمان إنبات جيد.', '1) اشترِ من مورّد موثوق مع علامة اعتماد. 2) تأكد من تاريخ التعبئة. 3) اختر صنفاً يناسب جهتك. 4) احفظ البذور المتبقية في مكان بارد وجاف.', 'أي محصول تريد زراعته؟']),
E('seeds_spacing', 'crop', null, 'seed',
 'spacing,depth,sowing,sow,espacement,profondeur,semis,semer,مسافة,عمق,بذر',
 ['Good spacing gives each plant light, air and root room, and the right depth helps seedlings come up evenly.', '1) Follow the spacing on the seed packet or local advice. 2) Sow small seeds shallow and large seeds deeper. 3) Firm the soil and water gently. 4) Thin crowded seedlings early.', 'Are you planting vegetables or field crops?'],
 ['Un bon espacement donne lumière, air et place aux racines, et la bonne profondeur aide à une levée régulière.', '1) Suivez l’espacement indiqué sur le sachet ou par les conseils locaux. 2) Semez les petites graines peu profond et les grosses plus profond. 3) Tassez légèrement et arrosez doucement. 4) Éclaircissez tôt les semis trop serrés.', 'Semez-vous des légumes ou des grandes cultures ?'],
 ['المسافة الجيدة تعطي كل نبتة ضوءاً وهواءً ومساحة للجذور، والعمق المناسب يساعد على إنبات متساوٍ.', '1) اتبع المسافة المكتوبة على الكيس أو نصيحة المرشد المحلي. 2) ازرع البذور الصغيرة سطحياً والكبيرة أعمق. 3) اضغط التربة بخفة واسقِ بلطف. 4) خفّف الشتلات المزدحمة مبكراً.', 'هل تزرع خضراوات أم محاصيل حقلية؟']),
E('fert_timing', 'crop', 'mkt', 'fert',
 'fertilizer,fertilizers,fertiliser,feed,feeding,fertilize,engrais,fertiliser,fertilisation,سماد,اسمدة,تسميد',
 ['Apply base fertilizer at or before planting, then feed during active growth on moist soil, never on dry, stressed roots.', '1) Base fertilizer at planting. 2) Split top-ups during active growth. 3) Water after applying. 4) Follow the product label for amounts.', 'What crop are you feeding?'],
 ['Apportez l’engrais de base au semis ou avant, puis nourrissez pendant la croissance sur sol humide, jamais sur racines sèches et stressées.', '1) Engrais de fond à la plantation. 2) Apports fractionnés en croissance active. 3) Arrosez après l’apport. 4) Respectez les quantités de l’étiquette.', 'Quelle culture fertilisez-vous ?'],
 ['أضف السماد الأساسي عند الزراعة أو قبلها، ثم غذّ النبات أثناء النمو النشط على تربة رطبة، وليس على جذور جافة مجهدة.', '1) سماد أساسي عند الزراعة. 2) دفعات تكميلية أثناء النمو. 3) اسقِ بعد التسميد. 4) التزم بالكميات المكتوبة على المنتج.', 'ما نوع محصولك؟']),
E('fert_types', 'irrig', 'mkt', 'fert',
 'compost,organic,mineral,npk,manure,organique,mineral,fumier,كمبوست,عضوي,معدني,سماد عضوي',
 ['Compost improves soil structure and holds moisture slowly; mineral fertilizer gives nutrients faster when plants need a boost.', '1) Use compost to build soil over time. 2) Use mineral fertilizer for a quick, targeted boost. 3) A soil test shows what is really missing. 4) Follow the label for amounts.', 'Do you water by drip or by hand?'],
 ['Le compost améliore la structure du sol et garde l’humidité doucement ; l’engrais minéral agit plus vite quand la plante a besoin d’un coup de pouce.', '1) Utilisez le compost pour enrichir le sol dans la durée. 2) Utilisez l’engrais minéral pour un apport rapide et ciblé. 3) Une analyse de sol montre ce qui manque vraiment. 4) Respectez l’étiquette.', 'Arrosez-vous au goutte-à-goutte ou à la main ?'],
 ['السماد العضوي يحسّن بنية التربة ويحفظ الرطوبة تدريجياً، والمعدني يمدّ النبات بالعناصر أسرع عند الحاجة.', '1) استعمل الكمبوست لتحسين التربة مع الوقت. 2) استعمل المعدني لدفعة سريعة ومحددة. 3) تحليل التربة يبيّن ما ينقصها فعلاً. 4) التزم بالكميات المكتوبة على المنتج.', 'هل تسقي بالتنقيط أم يدوياً؟']),
E('irrig_save', 'water', 'srv', 'irr',
 'irrigation,irrigate,drip,sprinkler,pump,water,save water,arrosage,goutte,pompe,eau,economiser,ري,تنقيط,مضخة,قطرة,ماء',
 ['Drip lines and clean filters bring water straight to the roots with far less waste from evaporation.', '1) Use drip where possible. 2) Water early morning or evening. 3) Clean filters regularly. 4) Fix leaks and mulch to keep moisture.', 'What is your water source and the area to irrigate?'],
 ['Le goutte-à-goutte et des filtres propres amènent l’eau directement aux racines avec beaucoup moins de pertes par évaporation.', '1) Privilégiez le goutte-à-goutte. 2) Arrosez tôt le matin ou le soir. 3) Nettoyez les filtres régulièrement. 4) Réparez les fuites et paillez pour garder l’humidité.', 'Quelle est votre source d’eau et la surface à irriguer ?'],
 ['أنابيب التنقيط والفلاتر النظيفة توصل الماء مباشرة للجذور وتقلل الفاقد بالتبخر.', '1) استعمل التنقيط كلما أمكن. 2) اسقِ في الصباح الباكر أو المساء. 3) نظّف الفلاتر باستمرار. 4) أصلح التسربات وغطِّ التربة لحفظ الرطوبة.', 'ما مصدر الماء وما مساحة الري؟']),
E('irrig_clog', 'water', 'srv', 'irr',
 'clog,clogged,blocked,block,blocage,filter,emitter,emitters,bouche,bouchee,bouchage,filtre,goutteur,drip blocked,انسداد,مسدود,فلتر,تنسد,انسد,نقاط الري',
 ['Sand, algae or undissolved fertilizer can block emitters. Flush the lines, clean the filter and use fully soluble products.', '1) Open the line ends and flush. 2) Take out and rinse the filter screen. 3) Dissolve fertilizer fully before injecting. 4) Repeat flushing regularly.', 'Is your water from a well, canal or tank?'],
 ['Le sable, les algues ou un engrais mal dissous bouchent les goutteurs. Rincez les lignes, nettoyez le filtre et utilisez des produits bien solubles.', '1) Ouvrez les fins de ligne et rincez. 2) Sortez et nettoyez le filtre. 3) Dissolvez bien l’engrais avant injection. 4) Rincez régulièrement.', 'Votre eau vient d’un puits, d’un canal ou d’une cuve ?'],
 ['الرمل أو الطحالب أو السماد غير الذائب تسدّ النقاط. اغسل الخطوط ونظّف الفلتر واستعمل أسمدة ذائبة جيداً.', '1) افتح نهايات الخطوط واغسلها. 2) أخرج الفلتر وانظّفه. 3) أذب السماد جيداً قبل الحقن. 4) كرّر الغسل بانتظام.', 'هل ماؤك من بئر أم قناة أم خزان؟']),
E('rental', 'duration', 'loc', 'eq',
 'rent,rental,renting,hire,louer,location,loyer,كراء,ايجار,تاجير,اكري,نكري,كري',
 ['Renting suits seasonal jobs like harvesting or deep plowing, when you need a machine only for a few days or weeks.', '1) List the machine and dates. 2) Compare the daily price with the purchase cost. 3) Check the machine’s condition before taking it. 4) Ask who covers fuel and the operator.', 'How long do you need it?'],
 ['La location convient aux travaux saisonniers comme la récolte ou le labour profond, quand la machine ne sert que quelques jours ou semaines.', '1) Listez la machine et les dates. 2) Comparez le prix journalier au coût d’achat. 3) Vérifiez l’état avant de la prendre. 4) Demandez qui paie le carburant et le chauffeur.', 'Pour combien de temps en avez-vous besoin ?'],
 ['الكراء مناسب للأعمال الموسمية مثل الحصاد أو الحرث العميق عندما تحتاج الآلة لأيام أو أسابيع فقط.', '1) حدّد الآلة والتواريخ. 2) قارن السعر اليومي بكلفة الشراء. 3) افحص حالة الآلة قبل الاستلام. 4) اسأل من يتحمل الوقود والسائق.', 'كم مدة حاجتك للآلة؟']),
E('repair', 'text', 'srv', 'eq',
 'repair,broken,breakdown,fix,noise,panne,reparer,reparation,depannage,casse,تصليح,اصلاح,عطل,تعطل,معطل,خربت',
 ['Stop the machine safely so the damage doesn’t spread, note the symptom or noise, and contact a repair technician or an AgriLink service.', '1) Switch off and let the engine cool. 2) Don’t open hot or pressurized parts. 3) Note the sound, smell or warning light. 4) Take photos and call a qualified mechanic.', 'What problem is it showing?'],
 ['Arrêtez la machine en sécurité pour ne pas aggraver la panne, notez le symptôme ou le bruit, et contactez un réparateur ou un service AgriLink.', '1) Coupez le moteur et laissez refroidir. 2) N’ouvrez pas de pièces chaudes ou sous pression. 3) Notez le bruit, l’odeur ou le voyant. 4) Prenez des photos et appelez un mécanicien qualifié.', 'Quel problème constatez-vous ?'],
 ['أوقف الآلة بأمان حتى لا يزيد العطل، سجّل العرض أو الصوت، وتواصل مع فني إصلاح أو خدمة من AgriLink.', '1) أطفئ المحرك واتركه يبرد. 2) لا تفتح أجزاء ساخنة أو تحت ضغط. 3) دوّن الصوت أو الرائحة أو لمبة التحذير. 4) صوّر العطل واتصل بميكانيكي مختص.', 'ما المشكلة التي تظهر؟']),
E('fruit', 'crop', null, 'fruit',
 'fruit,fruits,tree,trees,prune,pruning,orchard,arbre,arbres,taille,tailler,verger,فاكهة,اشجار,تقليم,شجرة,بستان',
 ['Remove dead or damaged branches with clean tools; the best pruning time depends on the species and your region. Feed before flowering and keep moisture steady.', '1) Use clean, sharp tools. 2) Remove dead, damaged and crossing branches. 3) Check local advice for the right timing. 4) Feed before flowering and mulch.', 'Which tree and which region?'],
 ['Retirez le bois mort ou abîmé avec des outils propres ; la meilleure période de taille dépend de l’espèce et de votre région. Fertilisez avant la floraison et gardez une humidité régulière.', '1) Outils propres et bien affûtés. 2) Retirez branches mortes, abîmées ou croisées. 3) Vérifiez les conseils locaux pour la période. 4) Fertilisez avant floraison et paillez.', 'Quel arbre et quelle région ?'],
 ['أزل الأغصان الميتة أو المتضررة بأدوات نظيفة؛ وقت التقليم المناسب يختلف حسب النوع والجهة. سمّد قبل الإزهار وحافظ على رطوبة منتظمة.', '1) استعمل أدوات نظيفة وحادة. 2) أزل الأغصان الميتة والمتضررة والمتقاطعة. 3) راجع نصيحة محلية للتوقيت. 4) سمّد قبل الإزهار وغطِّ التربة.', 'أي شجرة وفي أي جهة؟']),
E('season', 'text', null, 'fruit',
 'heat,hot,cold,frost,mulch,season,seasonal,chaleur,froid,gel,paillage,saison,حر,برد,صقيع,تغطية,موسم',
 ['Mulch keeps soil cool and moist in hot spells; cover or shelter young plants and blossoms during cold snaps.', '1) Spread mulch around plants. 2) In heat, water early or late in the day. 3) Cover young plants on frost nights. 4) Watch the weather forecast.', 'What season or weather problem are you facing?'],
 ['Le paillage garde le sol frais et humide pendant les fortes chaleurs ; protégez jeunes plants et fleurs lors des coups de froid.', '1) Étalez du paillage autour des plants. 2) En cas de chaleur, arrosez tôt ou tard. 3) Couvrez les jeunes plants les nuits de gel. 4) Surveillez la météo.', 'Quel problème de saison ou de météo rencontrez-vous ?'],
 ['التغطية (المالش) تحفظ برودة ورطوبة التربة في الحر؛ احمِ الشتلات والأزهار عند موجات البرد.', '1) انشر الغطاء حول النباتات. 2) في الحر اسقِ باكراً أو متأخراً. 3) غطِّ الشتلات في ليالي الصقيع. 4) تابع النشرة الجوية.', 'ما المشكلة الموسمية أو الجوية التي تواجهها؟']),
E('soil', 'crop', 'srv', 'fert',
 'soil,ph,analysis,soil test,sol,analyse,terre,تربة,تحليل,تحليل التربة',
 ['A soil test shows pH and nutrient levels before you add anything. Take a representative sample and follow your lab’s instructions.', '1) Take several small samples across the field. 2) Mix them in a clean bucket. 3) Fill the sample bag as the lab asks. 4) Use the result to plan fertilizer.', 'Which crop and field are you testing?'],
 ['Une analyse de sol indique le pH et les éléments nutritifs avant tout apport. Prélevez un échantillon représentatif selon les consignes du laboratoire.', '1) Prélevez plusieurs petits échantillons dans la parcelle. 2) Mélangez-les dans un seau propre. 3) Remplissez le sachet comme le demande le labo. 4) Utilisez le résultat pour planifier l’engrais.', 'Quelle culture et quelle parcelle ?'],
 ['تحليل التربة يبيّن درجة الحموضة والعناصر قبل إضافة أي شيء. خذ عينة ممثلة واتبع تعليمات المخبر.', '1) خذ عدة عينات صغيرة من أنحاء الحقل. 2) اخلطها في دلو نظيف. 3) املأ كيس العينة كما يطلب المخبر. 4) استعمل النتيجة لتخطيط التسميد.', 'ما المحصول وما القطعة المراد تحليلها؟']),
E('leaf', 'crop', null, 'gen',
 'spots,spot,leaf,leaves,disease,yellow,yellowing,damage,tache,taches,feuille,feuilles,maladie,jaune,jaunissement,بقع,ورق,اوراق,ورقة,مرض,اصفرار',
 ['Check several plants, note which leaves are affected and take clear photos. Don’t spray a pesticide before the cause is identified.', '1) Compare affected and healthy plants. 2) Check the underside of leaves. 3) Note when it started and the weather. 4) Show photos to an agronomist or plant-protection advisor.', 'Which crop is affected, and since when?'],
 ['Observez plusieurs plants, notez quelles feuilles sont touchées et prenez des photos nettes. N’appliquez aucun pesticide avant d’identifier la cause.', '1) Comparez plants atteints et sains. 2) Regardez sous les feuilles. 3) Notez quand cela a commencé et la météo. 4) Montrez les photos à un agronome ou conseiller phytosanitaire.', 'Quelle culture est touchée, et depuis quand ?'],
 ['افحص عدة نباتات، دوّن الأوراق المصابة وصوّرها بوضوح. لا ترشّ أي مبيد قبل معرفة السبب.', '1) قارن بين النباتات المصابة والسليمة. 2) افحص الجهة السفلى للأوراق. 3) دوّن متى بدأ العرض والطقس. 4) اعرض الصور على مهندس زراعي أو مرشد وقاية النباتات.', 'ما المحصول المصاب ومنذ متى؟']),
E('weeds', 'crop', null, 'gen',
 'weed,weeds,mauvaises herbes,herbes,desherbage,adventices,اعشاب,عشب,حشائش,اعشاب ضارة',
 ['Remove weeds early, before they set seed, with a method suited to your crop. Mulch also helps.', '1) Weed small and often. 2) Hoe by hand or machine between rows. 3) Mulch to block new weeds. 4) If you use a herbicide, follow the label and local advice.', 'Which crop, and how much area is affected?'],
 ['Éliminez les mauvaises herbes tôt, avant la montée en graines, avec une méthode adaptée à la culture. Le paillage aide aussi.', '1) Désherbez petit et souvent. 2) Binez à la main ou à la machine entre les rangs. 3) Paillez pour bloquer les nouvelles herbes. 4) Si vous utilisez un herbicide, suivez l’étiquette et les conseils locaux.', 'Quelle culture et quelle surface est touchée ?'],
 ['أزل الأعشاب مبكراً قبل أن تُكوّن بذوراً، بطريقة تناسب محصولك. وتغطية التربة تساعد أيضاً.', '1) انزع الأعشاب وهي صغيرة وباستمرار. 2) عزق يدوياً أو بالآلة بين الصفوف. 3) غطِّ التربة لمنع نمو جديد. 4) إن استعملت مبيد أعشاب فاتبع الملصق ونصيحة المختص.', 'ما المحصول وما المساحة المتضررة؟']),
E('rotation', 'crop', null, 'gen',
 'rotation,rotate,rotating,crop rotation,rotation des cultures,تناوب,دورة زراعية,تناوب المحاصيل',
 ['Changing crop families between seasons can break some pest and disease cycles and balance nutrient use.', '1) Don’t plant the same family in the same plot two seasons in a row. 2) Alternate deep- and shallow-rooted crops. 3) Include a legume when you can. 4) Keep simple records for each plot.', 'What did you grow there last season?'],
 ['Alterner les familles de cultures d’une saison à l’autre peut interrompre certains cycles de ravageurs et maladies et mieux répartir les besoins en nutriments.', '1) Ne replantez pas la même famille deux saisons de suite. 2) Alternez racines profondes et superficielles. 3) Intégrez une légumineuse si possible. 4) Tenez des notes simples par parcelle.', 'Qu’avez-vous cultivé là la saison dernière ?'],
 ['تغيير عائلة المحصول بين المواسم قد يكسر بعض دورات الآفات والأمراض ويوازن استهلاك العناصر.', '1) لا تزرع نفس العائلة في نفس القطعة موسمين متتاليين. 2) بدّل بين جذور عميقة وسطحية. 3) أدخل بقولية إن أمكن. 4) احتفظ بسجل بسيط لكل قطعة.', 'ماذا زرعت هناك الموسم الماضي؟']),
E('harvest', 'crop', null, 'gen',
 'harvest,harvesting,ripe,ready,mature,maturity,recolte,recolter,mur,maturite,حصاد,جني,نضج,صابة,جاهز',
 ['Check crop-specific signs of maturity — color, size, firmness or moisture — in several parts of the field. Timing depends on variety and use.', '1) Sample in different spots. 2) Compare with your variety’s maturity signs. 3) Harvest in dry weather when possible. 4) Handle gently to avoid damage.', 'Which crop and variety?'],
 ['Observez les signes de maturité propres à la culture — couleur, taille, fermeté ou humidité — à plusieurs endroits. Le moment dépend de la variété et de l’usage.', '1) Échantillonnez à différents endroits. 2) Comparez aux signes de maturité de la variété. 3) Récoltez par temps sec si possible. 4) Manipulez avec soin.', 'Quelle culture et quelle variété ?'],
 ['راقب علامات النضج الخاصة بالمحصول — اللون والحجم والصلابة أو الرطوبة — في عدة أماكن من الحقل. التوقيت يختلف حسب الصنف والاستعمال.', '1) خذ عينات من أماكن مختلفة. 2) قارن بعلامات نضج صنفك. 3) احصد في طقس جاف إن أمكن. 4) تعامل بلطف لتفادي الضرر.', 'ما المحصول وما الصنف؟']),
E('storage', 'text', null, 'gen',
 'storage,store,storing,stockage,stocker,conservation,تخزين,خزن,حفظ',
 ['Store clean, sound produce in a dry, ventilated place suited to the crop; remove damaged items and check regularly.', '1) Sort and discard damaged produce. 2) Dry before storing. 3) Keep air moving and avoid moisture. 4) Check weekly for rot or pests.', 'What are you storing, and for how long?'],
 ['Stockez des produits sains et propres dans un endroit sec et ventilé adapté à la culture ; retirez les produits abîmés et contrôlez régulièrement.', '1) Triez et écartez les produits abîmés. 2) Séchez avant de stocker. 3) Gardez une bonne ventilation, évitez l’humidité. 4) Contrôlez chaque semaine pourriture et ravageurs.', 'Que stockez-vous et pour combien de temps ?'],
 ['خزّن المنتوج النظيف والسليم في مكان جاف وجيد التهوية يناسب المحصول؛ أزل التالف وافحص باستمرار.', '1) افرز وتخلّص من التالف. 2) جفّف قبل التخزين. 3) حافظ على التهوية وتجنب الرطوبة. 4) افحص أسبوعياً للعفن أو الآفات.', 'ماذا تخزّن ولكم من الوقت؟']),
E('water_quality', 'water', 'srv', 'irr',
 'water quality,salinity,salt,salty,qualite de l eau,salinite,sel,ملوحة,جودة الماء,مالح,نوعية الماء',
 ['Yes, it matters: salinity and sediment can harm crops and clog irrigation equipment. If you can, test the water and compare it with your crop’s needs.', '1) Take a clean water sample. 2) Ask a lab to test salinity and pH. 3) Use filters against sediment. 4) If salinity is high, ask an advisor about tolerant crops.', 'What is your water source?'],
 ['Oui, c’est important : salinité et sédiments peuvent abîmer les cultures et le matériel d’irrigation. Si possible, faites analyser l’eau selon les besoins de la culture.', '1) Prélevez un échantillon d’eau propre. 2) Faites mesurer salinité et pH par un laboratoire. 3) Utilisez des filtres contre les sédiments. 4) Si la salinité est forte, demandez conseil sur des cultures tolérantes.', 'Quelle est votre source d’eau ?'],
 ['نعم، يهم: الملوحة والرواسب قد تضر المحصول وتسدّ معدات الري. إن أمكن حلّل الماء وقارن النتيجة بحاجة محصولك.', '1) خذ عينة ماء نظيفة. 2) اطلب من مخبر قياس الملوحة والحموضة. 3) استعمل فلاتر ضد الرواسب. 4) إن كانت الملوحة عالية اسأل مرشداً عن محاصيل متحملة.', 'ما مصدر مائك؟']),
E('rain', 'text', null, 'gen',
 'rain,rainfall,storm,flood,flooding,drainage,pluie,pluies,orage,inondation,مطر,امطار,عاصفة,فيضان,صرف',
 ['Before heavy rain, check field drainage, safely clear water channels and secure loose equipment. Avoid working saturated soil because it compacts.', '1) Clear ditches and drains. 2) Move machines and inputs to higher, covered places. 3) Protect young plants if possible. 4) Wait until the soil drains before field work.', 'Which field or crop may be affected?'],
 ['Avant de fortes pluies, vérifiez le drainage, dégagez sans danger les passages d’eau et sécurisez le matériel. Évitez de travailler un sol saturé : il se tasse.', '1) Dégagez fossés et drains. 2) Mettez machines et intrants en hauteur et à l’abri. 3) Protégez les jeunes plants si possible. 4) Attendez que le sol ressuie avant de travailler.', 'Quelle parcelle ou culture risque d’être touchée ?'],
 ['قبل الأمطار الغزيرة افحص تصريف الحقل، نظّف مجاري الماء بأمان وثبّت المعدات السائبة. تجنب العمل في تربة مشبعة لأنها تتراص.', '1) نظّف القنوات والمصارف. 2) انقل الآلات والمدخلات لمكان مرتفع ومغطى. 3) احمِ الشتلات إن أمكن. 4) انتظر تصريف التربة قبل العمل.', 'أي قطعة أو محصول قد يتأثر؟']),
E('pests', 'crop', null, 'gen',
 'pest,pests,insect,insects,scouting,monitor,monitoring,ravageur,ravageurs,insecte,insectes,surveillance,حشرة,حشرات,آفات,افات,مراقبة',
 ['Inspect plants regularly, including the underside of leaves, and look for insects, eggs or fresh damage. Note where you find them.', '1) Walk the field in a zig-zag. 2) Check several plants in different spots. 3) Log the place and date in a notebook or phone. 4) Get advice before any treatment.', 'Which crop are you monitoring?'],
 ['Inspectez régulièrement les plants, surtout sous les feuilles : insectes, œufs ou dégâts récents. Notez où vous les trouvez.', '1) Parcourez la parcelle en zigzag. 2) Contrôlez plusieurs plants à différents endroits. 3) Notez lieu et date sur un carnet ou téléphone. 4) Demandez conseil avant tout traitement.', 'Quelle culture surveillez-vous ?'],
 ['افحص النباتات بانتظام، خاصة الجهة السفلى للأوراق، وابحث عن حشرات أو بيض أو ضرر حديث وسجّل مكانها.', '1) امشِ في الحقل بشكل متعرج. 2) افحص عدة نباتات في أماكن مختلفة. 3) دوّن المكان والتاريخ. 4) استشر مختصاً قبل أي معالجة.', 'أي محصول تراقب؟']),
E('planting_date', ['crop', 'region'], null, 'seed',
 'planting date,when to plant,best time to plant,sowing date,date de plantation,quand planter,quand semer,date de semis,موعد الزراعة,وقت الزراعة,وقتاش نزرع,متى ازرع',
 ['Use your area’s recommended planting window, then check temperature, soil moisture and frost or heat risk.', '1) Ask your local agricultural office for the window. 2) Check soil temperature and moisture. 3) Avoid planting just before frost or extreme heat. 4) Adjust to the variety.', 'Which crop and governorate?'],
 ['Suivez la période de plantation recommandée dans votre zone, puis vérifiez température, humidité du sol et risque de gel ou de chaleur.', '1) Demandez la période à votre office agricole local. 2) Vérifiez température et humidité du sol. 3) Évitez de planter juste avant un gel ou une forte chaleur. 4) Adaptez à la variété.', 'Quelle culture et quel gouvernorat ?'],
 ['اعتمد موعد الزراعة الموصى به في منطقتك، ثم تحقق من الحرارة ورطوبة التربة وخطر الصقيع أو الحر.', '1) اسأل مصلحة الإرشاد الفلاحي المحلية عن الموعد. 2) افحص حرارة ورطوبة التربة. 3) تجنب الزراعة قبل الصقيع أو الحر الشديد. 4) عدّل حسب الصنف.', 'أي محصول وفي أي ولاية؟']),
E('residues', 'text', null, 'fert',
 'residues,residue,crop residue,stubble,straw,residus,residu,paille,بقايا,تبن,مخلفات',
 ['Some healthy residues can be composted or used as mulch, depending on the crop and whether they carried pests or disease.', '1) Separate healthy residues from diseased ones. 2) Chop them small. 3) Compost them or use as mulch. 4) Don’t reuse residues that had pests or disease.', 'What type of residue do you have?'],
 ['Certains résidus sains peuvent être compostés ou utilisés en paillage, selon la culture et l’absence de ravageurs ou de maladies.', '1) Séparez résidus sains et malades. 2) Broyez-les en petits morceaux. 3) Compostez ou utilisez en paillage. 4) Ne réutilisez pas ceux qui portaient ravageurs ou maladies.', 'De quels résidus disposez-vous ?'],
 ['بعض البقايا السليمة يمكن تحويلها إلى كمبوست أو استعمالها كغطاء، حسب المحصول وخلوها من الآفات والأمراض.', '1) افصل البقايا السليمة عن المريضة. 2) قطّعها صغيراً. 3) حوّلها لكمبوست أو غطاء. 4) لا تعيد استعمال بقايا فيها آفات أو أمراض.', 'ما نوع البقايا لديك؟']),
E('records', null, null, 'gen',
 'record,records,notebook,log,farm records,registre,suivi,cahier,enregistrer,سجل,تسجيل,دفتر,متابعة',
 ['Record planting dates, varieties, field work, irrigation, inputs, pests, harvest amounts and costs each season; it helps you compare seasons.', '1) One page per plot. 2) Date every action. 3) Note inputs used and cost. 4) Write the harvest amount at the end.', 'Would you like a simple record sheet?'],
 ['Notez à chaque saison les dates de plantation, variétés, travaux, irrigation, intrants, ravageurs, récoltes et coûts : cela aide à comparer les saisons.', '1) Une page par parcelle. 2) Datez chaque action. 3) Notez intrants et coûts. 4) Inscrivez la récolte à la fin.', 'Souhaitez-vous une fiche de suivi simple ?'],
 ['سجّل كل موسم تواريخ الزراعة والأصناف والأعمال والري والمدخلات والآفات وكميات الحصاد والتكاليف؛ فهذا يساعد على مقارنة المواسم.', '1) صفحة لكل قطعة. 2) أرّخ كل عمل. 3) دوّن المدخلات وتكلفتها. 4) اكتب كمية الحصاد في النهاية.', 'هل تريد جدول متابعة بسيط؟']),
E('chem', null, 'srv', 'gen',
 'pesticide,pesticides,herbicide,insecticide,fungicide,chemical,chemicals,dose,dosage,spray rate,produit chimique,produits chimiques,traitement,مبيد,مبيدات,جرعة,كيميائي,رش',
 ['I can’t give pesticide doses safely. Follow the product label, wear gloves and a mask, keep products away from children, and ask a qualified agronomist or the AgriLink team about your case.', '1) Identify the problem first. 2) Read the label for dose and waiting period. 3) Wear protective gear. 4) Never mix products without professional advice.', null],
 ['Je ne peux pas donner de doses de pesticides en toute sécurité. Suivez l’étiquette, portez gants et masque, gardez les produits hors de portée des enfants et demandez conseil à un agronome ou à l’équipe AgriLink.', '1) Identifiez d’abord le problème. 2) Lisez l’étiquette : dose et délai d’attente. 3) Portez un équipement de protection. 4) Ne mélangez jamais des produits sans avis professionnel.', null],
 ['لا أستطيع إعطاء جرعات المبيدات بأمان. اتبع ملصق المنتج، البس قفازات وكمامة، أبعده عن الأطفال، واسأل مهندساً زراعياً أو فريق AgriLink عن حالتك.', '1) حدّد المشكلة أولاً. 2) اقرأ الملصق: الجرعة ومدة الانتظار. 3) البس معدات الحماية. 4) لا تخلط منتجات دون استشارة مختص.', null])
];

/* Add aliases and emojis here for an existing KB id; keep its Q&A in KB only. */
var INTENT_MAP = {
  equip_choose: { terms: 'machine size,choose equipment,which tractor,field machine,outil agricole,choisir matériel,quelle machine,اختيار آلة,شنوة الجرار', phrases: ['which machine fits my land', 'quel matériel pour ma parcelle', 'شنوة المعدة المناسبة لأرضي'], emojis: ['🚜', '🌾', '📏'] },
  equip_care: { terms: 'service machine,oil change,filter cleaning,tire pressure,preventive maintenance,entretien matériel,vidange,pression pneus,صيانة الآلات,تبديل الزيت', phrases: ['how do I maintain my tractor', 'comment entretenir mon matériel', 'كيفاش نصين الجرار'], emojis: ['🚜', '🔧', '🛢️'] },
  seeds_choose: { terms: 'seed variety,germination,seed quality,certified seed,variété semence,qualité des graines,germination,بذور مناسبة,صنف البذور,إنبات', phrases: ['which seeds should I buy', 'quelles semences choisir', 'شنوة البذور اللي نشري'], emojis: ['🌱', '🫘', '🌾'] },
  seeds_spacing: { terms: 'plant distance,seed depth,row spacing,spacing seedlings,écartement,profondeur semis,distance entre plants,مسافة الغراسة,عمق البذور,تباعد الشتلات', phrases: ['how far apart should I plant', 'quelle distance entre les plants', 'قداش نخلي بين الشتلات'], emojis: ['🌱', '📏', '💧'] },
  fert_timing: { terms: 'when to fertilize,feeding schedule,nutrient timing,apply fertilizer,apply manure,apport engrais,période fertilisation,وقت التسميد,متى نسمّد,نحط السماد', phrases: ['when should I feed my crop', 'when to apply fertilizer', 'à quel moment mettre de l’engrais', 'وقتاش نحط السماد', 'وقتاش نزيد السماد للمحصول'], emojis: ['🌱', '🧪', '📋'] },
  fert_types: { terms: 'compost vs mineral,organic feed,soil amendment,type engrais,compost ou minéral,engrais organique,سماد عضوي,كمبوست أو معدني', phrases: ['which fertilizer type is right', 'quel type de fertilisant choisir', 'شنوة نوع السماد المناسب'], emojis: ['🌱', '♻️', '🧪'] },
  irrig_save: { terms: 'water efficiently,watering method,reduce water use,drip system,économiser eau,méthode arrosage,توفير الماء,طريقة السقي,نقص استهلاك الماء', phrases: ['how can I water with less waste', 'comment arroser en économisant l’eau', 'كيفاش نوفر في ماء الري'], emojis: ['💧', '🌧️', '🌱'] },
  irrig_clog: { terms: 'blocked drip line,clogged emitter,clean irrigation filter,dripper blockage,goutteur bouché,filtre irrigation,انسداد التنقيط,نقاط الري مسكرة,فلتر مسدود', phrases: ['why is my drip line blocked', 'pourquoi mes goutteurs sont bouchés', 'علاش التنقيط مسكر'], emojis: ['💧', '🧰', '🧹'] },
  rental: { terms: 'hire equipment,rent a tractor,short term machine,lease farm equipment,louer un tracteur,location courte durée,كراء جرار,نكري معدة,تأجير آلة', phrases: ['should I rent or buy equipment', 'est-ce que je loue ou j’achète', 'نكري ولا نشري المعدة'], emojis: ['🚜', '📅', '🤝'] },
  repair: { terms: 'mechanic,machine failure,engine problem,fix tractor,tractor noise,strange noise,engine noise,technician,panne moteur,réparateur,bruit machine,bruit moteur,عطل الجرار,ميكانيكي,تصليح آلة', phrases: ['my machine has stopped working', 'my tractor is making a strange noise', 'ma machine est tombée en panne', 'mon tracteur fait un bruit bizarre', 'الآلة بطلت تخدم'], emojis: ['🚜', '🔧', '🛠️'] },
  fruit: { terms: 'fruit tree pruning,orchard care,trim branches,taille arbre fruitier,soin verger,تقليم الأشجار,تقليم الزيتون,العناية بالغراسة', phrases: ['how should I prune my fruit trees', 'comment tailler mes arbres fruitiers', 'كيفاش نقص أغصان الشجر المثمر'], emojis: ['🍎', '🌳', '✂️'] },
  season: { terms: 'weather protection,heat stress,cold snap,frost protection,protéger du gel,coup de chaleur,موجة برد,حماية من الصقيع,حر شديد', phrases: ['what should I do in extreme heat', 'comment protéger les plants du froid', 'كيف نحمي الزرع من البرد والحر'], emojis: ['☀️', '❄️', '🌱'] },
  soil: { terms: 'soil pH,test my soil,soil sample,soil nutrients,analyse terre,analyse du sol,فحص التربة,تحليل الأرض,حموضة التربة', phrases: ['how do I test my field soil', 'comment faire analyser mon sol', 'كيفاش نحلل التربة'], emojis: ['🪴', '🧪', '🌱'] },
  leaf: { terms: 'yellow leaves,leaf spots,plant symptoms,foliage damage,feuilles jaunes,taches feuilles,maladie plante,اصفرار الورق,بقع على الأوراق,مرض النبات', phrases: ['why are my crop leaves turning yellow', 'pourquoi les feuilles jaunissent', 'علاش ورق الزرع يصفر'], emojis: ['🍃', '🔍', '🌱'] },
  weeds: { terms: 'weed control,remove weeds,unwanted plants,herbicide advice,désherbage,mauvaises herbes,نحي الأعشاب,مقاومة الأعشاب,حشيشة ضارة', phrases: ['how can I control weeds safely', 'comment enlever les mauvaises herbes', 'كيفاش نقضي على الأعشاب'], emojis: ['🌿', '🧹', '🌱'] },
  rotation: { terms: 'rotate crops,change crop family,field rotation,rotation parcelle,alterner cultures,تناوب زراعي,نبدل المحاصيل,دورة المحاصيل', phrases: ['what should I plant after this crop', 'quelle culture planter ensuite', 'شنوة نزرع بعد المحصول هذا'], emojis: ['🌱', '🔄', '🌾'] },
  harvest: { terms: 'pick produce,harvest time,ready to pick,fruit maturity,récolter,récolte prête,وقت الجني,موعد الحصاد,نضج المحصول', phrases: ['how do I know it is ready to harvest', 'comment savoir si je peux récolter', 'كيف نعرف المحصول نضج'], emojis: ['🌾', '🧺', '☀️'] },
  storage: { terms: 'keep produce fresh,post harvest storage,prevent spoilage,conserver récolte,stockage légumes,حفظ المحصول,تخزين الغلة,منع التعفن', phrases: ['how should I store my harvest', 'comment conserver ma récolte', 'كيفاش نخزن الصابة'], emojis: ['📦', '🌾', '🌬️'] },
  water_quality: { terms: 'salty irrigation water,water test,salt in water,water contamination,eau salée,analyse eau,qualité irrigation,ملوحة ماء الري,تحليل الماء,ماء مالح', phrases: ['is this water safe for my crops', 'mon eau convient-elle aux cultures', 'هل الماء هذا يصلح للزرع'], emojis: ['💧', '🧪', '🌱'] },
  rain: { terms: 'heavy rainfall,storm damage,field drainage,waterlogged field,fortes pluies,drainage parcelle,inondation,أمطار غزيرة,تصريف الحقل,فيضانات', phrases: ['how do I prepare my field for heavy rain', 'que faire avant de fortes pluies', 'كيف نجهز الأرض للأمطار الغزيرة'], emojis: ['🌧️', '💧', '🌱'] },
  pests: { terms: 'insect damage,bugs on plants,field scouting,pest monitoring,insectes ravageurs,surveillance cultures,حشرات على الزرع,مراقبة الآفات,ضرر الحشرات', phrases: ['how do I check for crop pests', 'comment repérer les insectes nuisibles', 'كيفاش نراقب الحشرات في الزرع'], emojis: ['🐛', '🔍', '🍃'] },
  planting_date: { terms: 'planting calendar,sowing season,plant now,planting window,calendrier semis,période plantation,موعد الغراسة,وقت البذر,وقتاش نزرع', phrases: ['when is the best time to plant here', 'quand planter dans ma région', 'وقتاش نزرع في ولايتي'], emojis: ['📅', '🌱', '🌡️'] },
  residues: { terms: 'reuse straw,compost stalks,field leftovers,plant waste,valoriser résidus,paille compost,بقايا الزرع,استعمال التبن,مخلفات المحصول', phrases: ['what can I do with crop leftovers', 'que faire des résidus de culture', 'شنوة نعمل ببقايا الزرع'], emojis: ['♻️', '🌾', '🌱'] },
  records: { terms: 'farm diary,field notebook,track farm costs,plot log,carnet de culture,suivi parcelle,دفتر الفلاحة,نسجل مصاريفي,متابعة القطعة', phrases: ['what should I write down on my farm', 'comment suivre mes travaux agricoles', 'شنوة نسجل على خدمتي في الفلاحة'], emojis: ['📝', '📅', '🌱'] },
  chem: { terms: 'spray chemical,chemical dosage,pesticide safety,poison crop product,produit phytosanitaire,dose pesticide,traitement chimique,جرعة مبيد,سلامة المبيدات,مادة كيميائية', phrases: ['how much pesticide should I apply', 'quelle dose de pesticide utiliser', 'قداش نحط مبيد'], emojis: ['⚠️', '🧤', '🧪'] }
};
Object.keys(INTENT_MAP).forEach(function (id) {
  INTENT_MAP[id].kw = compile(words(INTENT_MAP[id].terms));
  INTENT_MAP[id].phraseTokens = INTENT_MAP[id].phrases.map(function (p) { return split(p).map(stem); });
});

/* ------------------------------------------------------------------ engine */
function createEngine(opts) {
  opts = opts || {};
  var cfg = opts.config || {};
  var ctx = { lang: opts.lang || 'en', slots: {}, pending: null, hist: [] };
  var pcache = null;

  function loadProducts() {
    if (pcache) return pcache;
    var f = opts.fetchProducts || function () {
      return fetch('api/products.php', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
    };
    pcache = Promise.resolve().then(f).then(function (j) { return Array.isArray(j) ? j : []; }).catch(function () { pcache = null; return []; });
    return pcache;
  }
  function pageFor(t) { return t === 'location' ? 'loc' : t === 'service' ? 'srv' : 'mkt'; }
  function money(p, L) {
    var u = (UNIT[p.u] || ['', '', ''])[L];
    return (p.u === 'from' ? FROM[L] : '') + p.p + ' ' + DT[L] + (u ? ' ' + u : '');
  }
  function searchProducts(list, P, L, th) {
    var q = P.tok.filter(function (t) { return t.length >= 3 && !hit({ tok: [t], txt: ' ' + t + ' ' }, SIG.price.concat(SIG.gen), 0.85); });
    if (!q.length) return { q: q, res: [] };
    var res = [];
    list.forEach(function (p) {
      var h = split([p.fr && p.fr[0], p.en && p.en[0], p.ar && p.ar[0], p.c].join(' ')).map(stem);
      var s = 0;
      q.forEach(function (t) { var b = 0; h.forEach(function (w) { var v = tm(t, w); if (v > b) b = v; }); s += b >= th ? b : 0; });
      if (s >= th) res.push({ p: p, s: s });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    return { q: q, res: res.slice(0, 3).map(function (x) { return x.p; }) };
  }
  function productLinks(items, L) {
    var lang = ['en', 'fr', 'ar'][L];
    return items.map(function (p) {
      var name = (p[lang] && p[lang][0]) || (p.fr && p.fr[0]) || '';
      return { t: name + ' — ' + money(p, L), h: PAGES[pageFor(p.t)][0] };
    });
  }
  function pageLink(key, L) { return { t: PAGES[key][1][L], h: PAGES[key][0] }; }
  function chips(L) { return CHIPS[L].slice(); }

  function updateSlots(P) {
    var got = false;
    ['crop', 'water', 'irrig', 'machine', 'region'].forEach(function (k) { if (hit(P, SLOT[k], 0.85)) { ctx.slots[k] = 1; got = true; } });
    if (RE_AREA.test(P.n)) { ctx.slots.area = 1; got = true; }
    if (RE_DUR.test(P.n) || /\b(season|saison)\b/.test(P.n)) { ctx.slots.duration = 1; got = true; }
    return got;
  }
  function slotKnown(need, P) {
    if (!need) return true;
    if (need === 'text') return P.tok.length >= 7;
    var arr = Array.isArray(need) ? need : [need];
    return arr.every(function (k) { return !!ctx.slots[k]; });
  }
  function style(P) {
    var detail = hit(P, SIG.detail) || P.tok.length >= 18;
    var brief = hit(P, SIG.brief);
    return { urgent: hit(P, SIG.urgent, 0.85), frus: hit(P, SIG.frus), detail: detail && !brief, brief: brief };
  }
  function bestEntry(P) {
    var ranked = KB.map(function (e) {
      var m = intentMatch(P, e);
      return { entry: e, confidence: m.confidence, hits: m.hits };
    }).sort(function (a, b) { return b.confidence - a.confidence; });
    var best = ranked[0], next = ranked[1], margin = best ? best.confidence - (next ? next.confidence : 0) : 0;
    var accepted = best && best.confidence >= 0.42 && margin >= 0.07;
    return {
      entry: accepted ? best.entry : null,
      candidate: best && best.entry,
      confidence: best ? best.confidence : 0,
      margin: margin,
      candidates: ranked.slice(0, 3).map(function (x) { return { id: x.entry.id, confidence: x.confidence }; })
    };
  }
  function resLinks(group, P, L) {
    var ids = GROUPS[group] || GROUPS.gen, wantC = hit(P, SIG.chan), wantW = hit(P, SIG.site);
    var out = ids.filter(function (id) { var t = RES[id][0]; return wantC && !wantW ? t === 'c' : wantW && !wantC ? t === 'w' : true; });
    if (!out.length) out = GROUPS.gen.filter(function (id) { var t = RES[id][0]; return wantC && !wantW ? t === 'c' : wantW && !wantC ? t === 'w' : true; });
    return out.slice(0, 4).map(function (id) { return { t: RES[id][1], h: RES[id][2], ext: 1 }; });
  }
  function compose(parts) { return parts.filter(Boolean).join('\n'); }
  function out(text, links, L, extra) {
    var r = { text: text, links: links || [], lang: ['en', 'fr', 'ar'][L], chips: [] };
    if (extra) for (var k in extra) r[k] = extra[k];
    r.intent = r.intent || r.entry || 'general';
    r.emojiIntent = r.emojiIntent || r.intent;
    r.emojis = responseEmojis(r.emojiIntent, r.urgent);
    r.text = addResponseEmojis(r.text, r.emojiIntent, r.urgent);
    if (r.confidence == null) r.confidence = 1;
    return r;
  }

  function priceFlow(P, L, st, matched) {
    return loadProducts().then(function (list) {
      var s = searchProducts(list, P, L, 0.85), pre = st.frus ? TXT.ack[L] : '';
      var emojiIntent = matched ? matched.id : 'product_price';
      if (s.res.length) return out(compose([pre, TXT.pFound[L]]), productLinks(s.res, L).concat([pageLink('ctc', L)]), L, { intent: 'product_price', emojiIntent: emojiIntent, confidence: 1, noRemote: true });
      var ask = !s.q.length ? TXT.pAsk[L] : '';
      ctx.pending = ask ? 'price' : null;
      return out(compose([pre, TXT.pNone[L], ask]), [pageLink('mkt', L), pageLink('ctc', L)], L, { intent: 'product_price', emojiIntent: emojiIntent, confidence: 1, noRemote: true });
    });
  }

  function entryFlow(e, P, L, st, confidence) {
    var t = e.t[L], parts = [];
    if (st.frus) parts.push(TXT.ack[L]);
    if (st.urgent) parts.push(TXT.safe[L]);
    parts.push(t[0]);
    if (st.detail && t[1]) parts.push(t[1]);
    var ask = t[2] && !slotKnown(e.need, P) ? t[2] : null;
    if (ask) parts.push(ask);
    ctx.pending = ask || e.id === 'records' ? e.id : null;
    if (e.id === 'records' && !ask) ctx.pending = 'records';
    var links = [];
    if (e.pg) links.push(pageLink(e.pg, L));
    var resp = out(compose(parts), links, L, { entry: e.id, intent: e.id, confidence: confidence, urgent: st.urgent, noRemote: e.id === 'chem' });
    if (e.id === 'chem') { resp.links.push(pageLink('ctc', L)); return Promise.resolve(resp); }
    /* real listings, only on strong matches */
    var prod = ['equip_choose', 'rental', 'repair', 'seeds_choose', 'fert_timing', 'fert_types', 'irrig_save', 'soil'].indexOf(e.id) > -1;
    if (!prod) { if (st.detail || P.tok.length > 3) resp.links = resp.links.concat(resLinks(e.res, P, L).slice(0, 2)); return Promise.resolve(resp); }
    return loadProducts().then(function (list) {
      var s = searchProducts(list, P, L, 0.85);
      if (s.res.length) { resp.text += '\n' + TXT.onSite[L]; resp.links = productLinks(s.res, L).concat(resp.links); }
      return resp;
    });
  }

  function respondLocal(raw) {
    var P = prep(raw), L = LI[ctx.lang = detectLang(P, ctx.lang)], st;
    var gotSlot = updateSlots(P);
    st = style(P);
    var match = bestEntry(P), e = match.entry, n = P.tok.length;
    var chemEntry = KB.filter(function (entry) { return entry.id === 'chem'; })[0];
    if (hit(P, chemEntry.kw.concat(INTENT_MAP.chem.kw), 0.7)) {
      e = chemEntry;
      match.entry = chemEntry;
      match.confidence = Math.max(match.confidence, intentMatch(P, chemEntry).confidence);
      match.candidates = [{ id: chemEntry.id, confidence: match.confidence }];
    }
    var isPrice = hit(P, SIG.price), isLink = hit(P, SIG.link);
    if (isPrice && e && e.id === 'seeds_spacing' && !hit(P, PRICE_SPECIFIC)) isPrice = false;
    var pend = ctx.pending;

    var emojiIntent = emojiOnlyIntent(raw);
    if (emojiIntent === 'thanks') { ctx.pending = null; return Promise.resolve(out(TXT.thanks[L], [], L, { intent: 'thanks', confidence: 1 })); }
    if (emojiIntent === 'greet') { ctx.pending = null; return Promise.resolve(out(TXT.greet[L], [], L, { intent: 'greet', confidence: 1, chips: chips(L) })); }
    /* pending yes/no (record sheet) */
    if (pend === 'records' && n <= 3 && hit(P, SIG.yes)) { ctx.pending = null; return Promise.resolve(out(TXT.sheet[L], [], L, { intent: 'records', confidence: 1 })); }
    /* social */
    if (!e && !isPrice && n <= 5) {
      if (hit(P, SIG.thanks)) { ctx.pending = null; return Promise.resolve(out(TXT.thanks[L], [], L, { intent: 'thanks', confidence: 1 })); }
      if (hit(P, SIG.bye)) { ctx.pending = null; return Promise.resolve(out(TXT.bye[L], [], L, { intent: 'bye', confidence: 1 })); }
      if (hit(P, SIG.greet, 0.85)) { ctx.pending = null; return Promise.resolve(out(TXT.greet[L], [], L, { intent: 'greet', confidence: 1, chips: chips(L) })); }
    }
    if (isPrice && !(e && e.id === 'chem' && !hit(P, [{ w: 'price' }, { w: 'prix' }, { w: 'سعر' }, { w: 'ثمن' }], 0.85))) {
      ctx.pending = null; return priceFlow(P, L, st, e);
    }
    if (isLink && n <= 8 || (isLink && hit(P, SIG.chan))) {
      ctx.pending = null;
      var g = e ? e.res : 'gen';
      return Promise.resolve(out(compose([st.frus ? TXT.ack[L] : '', TXT.links[L]]), resLinks(g, P, L), L, { intent: e ? e.id : 'links', confidence: e ? match.confidence : 1 }));
    }
    if (e) return entryFlow(e, P, L, st, match.confidence);

    /* follow-up answer to the question we just asked */
    if (pend && n <= 10 && (gotSlot || n <= 2) && match.confidence < 0.42) {
      var pe = KB.filter(function (k) { return k.id === pend; })[0];
      ctx.pending = null;
      if (pe) {
        var t = pe.t[L];
        return Promise.resolve(out(compose([TXT.thx2[L], t[1] || t[0], TXT.local[L]]), pe.pg ? [pageLink(pe.pg, L)] : [], L, { intent: pe.id, confidence: 1 }));
      }
    }
    /* fallback */
    ctx.pending = null;
    var candidateContext = match.candidates.filter(function (c) { return c.confidence >= 0.25; }).map(function (c) { return { id: c.id, confidence: c.confidence }; });
    if (n <= 2) return Promise.resolve(out(TXT.topic[L], [], L, { intent: 'topic', confidence: match.confidence, candidates: candidateContext, chips: chips(L) }));
    return Promise.resolve(out(compose([st.urgent ? TXT.safe[L] : '', TXT.unknown[L]]), [pageLink('ctc', L), pageLink('com', L)], L, { intent: 'unknown', confidence: match.confidence, urgent: st.urgent, candidates: candidateContext, chips: chips(L) }));
  }

  function remote(msg, local) {
    if (!cfg.endpoint || local.noRemote || (local.confidence >= 0.74 && local.intent !== 'unknown' && local.intent !== 'topic')) return Promise.resolve(local);
    var langIndex = LI[ctx.lang] == null ? 0 : LI[ctx.lang];
    var candidateContext = (local.candidates || []).map(function (c) {
      var e = KB.filter(function (entry) { return entry.id === c.id; })[0];
      return e ? { intent: e.id, confidence: c.confidence, answer: e.t[langIndex][0], detail: e.t[langIndex][1] } : null;
    }).filter(Boolean);
    var context = candidateContext.length ? candidateContext : (local.intent && INTENT_MAP[local.intent] ? [{
      intent: local.intent, confidence: local.confidence,
      answer: (KB.filter(function (entry) { return entry.id === local.intent; })[0] || {}).t[langIndex][0]
    }] : [{
      scope: 'AgriLink agricultural advice, equipment rental, services and marketplace.',
      pages: Object.keys(PAGES).map(function (key) { return PAGES[key][0]; }),
      catalog_endpoint: 'api/products.php'
    }]);
    var req = fetch(cfg.endpoint, {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: msg, lang: ctx.lang, fallback: local.text, history: ctx.hist.slice(-6),
        intent: local.intent, confidence: local.confidence, context: context,
        instructions: 'Answer concisely in the requested language, grounded only in supplied AgriLink context. Include at least three topic-relevant emojis. Never invent product prices, stock, delivery, or links; use api/products.php data only. Never provide pesticide or chemical dosage; follow the product label and qualified local advice. Preserve urgent safety guidance.'
      })
    }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { if (!j || !j.reply) throw 0; local.text = String(j.reply); return local; });
    var to = new Promise(function (_, rej) { setTimeout(rej, 12000); });
    return Promise.race([req, to]).catch(function () { return local; });
  }

  function ask(msg) {
    var raw = String(msg == null ? '' : msg).trim();
    if (!raw) { var L0 = LI[ctx.lang]; return Promise.resolve(out(TXT.empty[L0], [], L0, { intent: 'empty', confidence: 1, chips: chips(L0) })); }
    return respondLocal(raw).then(function (r) {
      return remote(raw, r).then(function (res) {
        res.text = addResponseEmojis(res.text, res.emojiIntent || res.intent, res.urgent);
        ctx.hist.push({ u: raw, b: res.text });
        if (ctx.hist.length > 12) ctx.hist.shift();
        return res;
      });
    });
  }
  function rebuildContext(turns) {
    ctx.lang = opts.lang || 'en';
    ctx.slots = {};
    ctx.pending = null;
    ctx.hist = [];
    return (turns || []).reduce(function (chain, turn) {
      return chain.then(function () {
        var raw = String(turn.u || '').trim();
        if (!raw) return;
        return respondLocal(raw).then(function (local) {
          ctx.hist.push({ u: raw, b: String(turn.b || local.text) });
          if (ctx.hist.length > 12) ctx.hist.shift();
        });
      });
    }, Promise.resolve());
  }
  return {
    ask: ask,
    rebuildContext: rebuildContext,
    ctx: ctx,
    texts: TXT,
    chips: CHIPS,
    detectLang: function (s) { return detectLang(prep(s), ctx.lang); }
  };
}

/* ------------------------------------------------------------------ UI */
function buildUI() {
  if (document.getElementById('ala-root')) return;
  var cfg = root.AGRILINK_AI_CONFIG || {};
  var siteLang = function () { var l = localStorage.getItem('agLang'); return l === 'en' || l === 'ar' ? l : 'fr'; };
  var UI = {
    title: 'AgriLink AI Assistant',
    online: ['Online', 'En ligne', 'متصل'],
    ph: ['Ask in English, French or Arabic…', 'Posez votre question en français, anglais ou arabe…', 'اكتب سؤالك بالعربية أو الفرنسية أو الإنجليزية…'],
    send: ['Send', 'Envoyer', 'إرسال'],
    copy: 'Copy',
    copied: ['Copied!', 'Copié !', 'تم النسخ'],
    copyFailed: ['Copy failed', 'Échec de copie', 'تعذر النسخ'],
    edit: 'Edit',
    saveSend: ['Save & Send', 'Enregistrer et envoyer', 'حفظ وإرسال'],
    cancel: ['Cancel', 'Annuler', 'إلغاء'],
    editFailed: ['Could not rebuild the conversation. Please try again.', 'Impossible de restaurer la conversation. Réessayez.', 'تعذر استعادة المحادثة. حاول مرة أخرى.'],
    open: ['Open AgriLink AI Assistant', 'Ouvrir l’assistant AgriLink AI', 'افتح مساعد AgriLink AI'],
    close: ['Close chat', 'Fermer le chat', 'إغلاق المحادثة'],
    reset: ['New chat', 'Nouvelle conversation', 'محادثة جديدة']
  };
  var engine = createEngine({ lang: siteLang(), config: cfg });
  var logo = cfg.logo || 'AI%20AGENT.svg';
  var store = {
    get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    remove: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  var historySeq = 0;
  function newHistoryId() { return 'ala-' + Date.now().toString(36) + '-' + (++historySeq).toString(36); }
  function readHistory() { var h = store.get('ala_h'); return Array.isArray(h) ? h : []; }
  function safeLinks(links) {
    return (links || []).filter(function (link) {
      return link.t !== 'Justin Rhodes' && !/@JustinRhodes(?:$|[/?#])/i.test(String(link.h || ''));
    });
  }
  function historyPairs(entries) {
    var pairs = [], pending = null;
    entries.forEach(function (item) {
      if (item.r === 'user') pending = item.t;
      else if (item.r === 'bot' && pending != null) { pairs.push({ u: pending, b: item.t }); pending = null; }
    });
    return pairs;
  }

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function icon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '17'); svg.setAttribute('height', '17');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
    var paths = name === 'copy'
      ? ['M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3', 'M5 8h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z']
      : name === 'edit'
        ? ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z']
        : ['m5 12 4 4L19 6'];
    paths.forEach(function (d) {
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); svg.appendChild(p);
    });
    return svg;
  }
  function copyText(text) {
    var clipboard = root.navigator && root.navigator.clipboard;
    if (clipboard && typeof clipboard.writeText === 'function') {
      try { return Promise.resolve(clipboard.writeText(text)).catch(function () { return fallbackCopy(text); }); }
      catch (e) { return fallbackCopy(text); }
    }
    return fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var area = el('textarea');
    area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.left = '-9999px';
    var copied = false;
    try { document.body.appendChild(area); area.select(); copied = document.execCommand('copy'); }
    catch (e) { copied = false; }
    finally { if (area.parentNode) area.remove(); }
    return copied ? Promise.resolve() : Promise.reject(new Error('Clipboard copy was not available'));
  }
  function actionButton(name, lang, handler) {
    var b = el('button', 'ala-msg-action'); b.type = 'button';
    b.setAttribute('aria-label', UI[name]); b.title = UI[name]; b.appendChild(icon(name));
    b.onclick = handler; return b;
  }
  function avatar(cls) {
    var i = el('img', cls); i.alt = ''; i.src = logo;
    i.onerror = function () { i.onerror = null; i.src = 'logo-mark.svg'; };
    return i;
  }
  var rootEl = el('div'); rootEl.id = 'ala-root';
  var fab = el('button', 'ala-fab'); fab.type = 'button'; fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'ala-panel');
  fab.appendChild(avatar('ala-fab-img'));
  var panel = el('section', 'ala-panel'); panel.id = 'ala-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', UI.title); panel.hidden = true;
  var head = el('header', 'ala-head');
  head.appendChild(avatar('ala-av'));
  var ttl = el('div', 'ala-ttl'); ttl.appendChild(el('strong', null, UI.title)); var sub = el('span', 'ala-sub'); ttl.appendChild(sub); head.appendChild(ttl);
  var rst = el('button', 'ala-hb', '↺'); rst.type = 'button';
  var cls = el('button', 'ala-hb', '×'); cls.type = 'button';
  head.appendChild(rst); head.appendChild(cls);
  var log = el('div', 'ala-log'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite');
  var form = el('form', 'ala-form');
  var inp = el('input', 'ala-in'); inp.type = 'text'; inp.autocomplete = 'off'; inp.maxLength = 500; inp.setAttribute('dir', 'auto');
  var snd = el('button', 'ala-send'); snd.type = 'submit';
  form.appendChild(inp); form.appendChild(snd);
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(form);
  rootEl.appendChild(panel); rootEl.appendChild(fab); document.body.appendChild(rootEl);

  function L() { return LI[engine.ctx.lang] || 0; }
  function labels(i) {
    i = i == null ? L() : i;
    sub.textContent = UI.online[i]; inp.placeholder = UI.ph[i]; snd.textContent = UI.send[i];
    fab.setAttribute('aria-label', UI.open[i]); cls.setAttribute('aria-label', UI.close[i]); rst.setAttribute('aria-label', UI.reset[i]); rst.title = UI.reset[i];
  }
  function clearChips() { [].forEach.call(log.querySelectorAll('.ala-chips'), function (c) { c.remove(); }); }
  function pruneDisplayedHistory(history) {
    var keep = {};
    history.forEach(function (item) { keep[item.id] = true; });
    [].forEach.call(log.querySelectorAll('.ala-user-turn[data-history-id],.ala-msg.ala-bot[data-history-id]'), function (m) {
      if (!keep[m.getAttribute('data-history-id')]) m.remove();
    });
  }
  function addUserActions(m, tx, lang, id, container) {
    var actions = el('div', 'ala-msg-actions');
    var cp = actionButton('copy', lang, function () {
      copyText(tx.textContent).then(function () {
        if (cp._alaTimer) clearTimeout(cp._alaTimer);
        cp.classList.remove('ala-copy-error'); cp.classList.add('ala-copied');
        cp.setAttribute('aria-label', UI.copied[LI[lang] || 0]); cp.title = UI.copied[LI[lang] || 0];
        while (cp.firstChild) cp.removeChild(cp.firstChild);
        cp.appendChild(icon('check'));
        cp._alaTimer = setTimeout(function () {
          cp.classList.remove('ala-copied');
          cp.setAttribute('aria-label', UI.copy); cp.title = UI.copy;
          while (cp.firstChild) cp.removeChild(cp.firstChild);
          cp.appendChild(icon('copy'));
        }, 1500);
      }).catch(function () {
        cp.classList.remove('ala-copied'); cp.classList.add('ala-copy-error');
        cp.setAttribute('aria-label', UI.copyFailed[LI[lang] || 0]); cp.title = UI.copyFailed[LI[lang] || 0];
        if (cp._alaTimer) clearTimeout(cp._alaTimer);
        while (cp.firstChild) cp.removeChild(cp.firstChild);
        cp.appendChild(icon('copy'));
        cp._alaTimer = setTimeout(function () {
          cp.classList.remove('ala-copy-error');
          cp.setAttribute('aria-label', UI.copy); cp.title = UI.copy;
        }, 1500);
      });
    });
    var edit = actionButton('edit', lang, function () { beginEdit(m, tx, actions, lang, id); });
    actions.appendChild(cp); actions.appendChild(edit); container.appendChild(actions);
    return actions;
  }
  function addMsg(role, text, lang, links, chips, save, historyId) {
    clearChips();
    var persistedHistory = null;
    var m = el('div', 'ala-msg ala-' + role + (lang === 'ar' ? ' ala-rtl' : ''));
    if (lang === 'ar') m.setAttribute('dir', 'rtl');
    var tx = el('div', 'ala-tx', text); m.appendChild(tx);
    if (links && links.length) {
      var w = el('div', 'ala-links');
      links.forEach(function (k) {
        var a = el('a', 'ala-link', k.t); a.href = k.h;
        if (k.ext || /^https?:/.test(k.h)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        w.appendChild(a);
      });
      m.appendChild(w);
    }
    if (save !== false) {
      historyId = historyId || newHistoryId();
      var h = readHistory();
      h.push({ id: historyId, r: role, t: text, l: lang, k: links || [] });
      persistedHistory = h.slice(-30);
      store.set('ala_h', persistedHistory);
    }
    if (role === 'user' && historyId) {
      var turn = el('div', 'ala-user-turn'); turn.setAttribute('data-history-id', historyId);
      turn.appendChild(m); addUserActions(m, tx, lang, historyId, turn); log.appendChild(turn);
    } else {
      if (historyId) m.setAttribute('data-history-id', historyId);
      log.appendChild(m);
    }
    if (persistedHistory) pruneDisplayedHistory(persistedHistory);
    if (chips && chips.length) {
      var c = el('div', 'ala-chips'); if (lang === 'ar') c.setAttribute('dir', 'rtl');
      chips.forEach(function (t) { var b = el('button', 'ala-chip', t); b.type = 'button'; b.onclick = function () { send(t); }; c.appendChild(b); });
      log.appendChild(c);
    }
    log.scrollTop = log.scrollHeight;
    return m;
  }
  function typing() {
    var m = el('div', 'ala-msg ala-bot ala-typing'); m.setAttribute('aria-label', '…');
    m.appendChild(el('span')); m.appendChild(el('span')); m.appendChild(el('span'));
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  var busy = false;
  function send(text, existingMessage) {
    text = String(text || '').trim();
    if (busy) return;
    if (!text) { engine.ask('').then(function (r) { addMsg('bot', r.text, r.lang, r.links, r.chips); }); return; }
    busy = true;
    var ul = engine.detectLang(text);
    if (existingMessage) {
      var existingText = existingMessage.querySelector('.ala-tx');
      if (existingText) existingText.textContent = text;
    } else addMsg('user', text, ul);
    inp.value = '';
    var t = typing(), t0 = Date.now();
    engine.ask(text).then(function (r) {
      var wait = Math.max(0, 450 - (Date.now() - t0));
      setTimeout(function () { t.remove(); labels(LI[r.lang]); addMsg('bot', r.text, r.lang, r.links, r.chips); store.set('ala_c', { lang: engine.ctx.lang, slots: engine.ctx.slots, pending: engine.ctx.pending }); busy = false; }, wait);
    }).catch(function () { t.remove(); busy = false; addMsg('bot', addResponseEmojis(engine.texts.unknown[L()], 'unknown'), engine.ctx.lang); });
  }
  function beginEdit(m, tx, actions, lang, id) {
    if (busy || m.querySelector('.ala-edit')) return;
    tx.hidden = true; actions.hidden = true;
    var formEdit = el('form', 'ala-edit');
    var area = el('textarea', 'ala-edit-area'); area.value = tx.textContent; area.maxLength = 500; area.setAttribute('dir', 'auto');
    var error = el('span', 'ala-edit-error'); error.setAttribute('aria-live', 'polite');
    var buttons = el('div', 'ala-edit-buttons');
    var save = el('button', 'ala-edit-button ala-edit-save', UI.saveSend[LI[lang] || 0]); save.type = 'submit';
    var cancel = el('button', 'ala-edit-button ala-edit-cancel', UI.cancel[LI[lang] || 0]); cancel.type = 'button';
    buttons.appendChild(save); buttons.appendChild(cancel);
    formEdit.appendChild(area); formEdit.appendChild(error); formEdit.appendChild(buttons); m.appendChild(formEdit);
    function cancelEdit() {
      formEdit.remove(); tx.hidden = false; actions.hidden = false;
      var edit = actions.querySelector('[aria-label="' + UI.edit + '"]');
      if (edit) edit.focus();
    }
    cancel.onclick = cancelEdit;
    area.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancelEdit(); }
    });
    formEdit.onsubmit = function (e) {
      e.preventDefault();
      var value = area.value.trim();
      if (!value) { area.focus(); return; }
      var h = readHistory(), index = -1;
      for (var i = 0; i < h.length; i++) if (h[i].id === id) { index = i; break; }
      if (index < 0) { error.textContent = UI.editFailed[LI[lang] || 0]; return; }
      var prefix = h.slice(0, index), edited = h[index];
      busy = true; save.disabled = true; cancel.disabled = true; area.disabled = true;
      engine.rebuildContext(historyPairs(prefix)).then(function () {
        var newLang = engine.detectLang(value);
        edited.t = value; edited.l = newLang; edited.k = [];
        store.set('ala_h', prefix.concat([edited]));
        var turn = m.parentNode;
        var next = turn.nextSibling;
        while (next) { var remove = next; next = next.nextSibling; remove.remove(); }
        m.classList.toggle('ala-rtl', newLang === 'ar');
        if (newLang === 'ar') m.setAttribute('dir', 'rtl'); else m.removeAttribute('dir');
        tx.textContent = value; tx.hidden = false; formEdit.remove(); actions.hidden = false;
        busy = false; labels(LI[newLang]); send(value, m);
      }).catch(function () {
        busy = false; save.disabled = false; cancel.disabled = false; area.disabled = false;
        error.textContent = UI.editFailed[LI[lang] || 0];
      });
    };
    area.focus(); area.setSelectionRange(area.value.length, area.value.length);
  }
  function greet() {
    var i = LI[siteLang()];
    labels(i);
    addMsg('bot', addResponseEmojis(engine.texts.greet[i], 'greet'), siteLang(), [], engine.chips[i], false);
  }
  function restore() {
    var h = store.get('ala_h'), c = store.get('ala_c');
    if (c) { engine.ctx.lang = c.lang || engine.ctx.lang; engine.ctx.slots = c.slots || {}; engine.ctx.pending = c.pending || null; }
    if (h && h.length) {
      var previousUser = null;
      var migrated = false;
      h.forEach(function (x) {
        if (!x.id) { x.id = newHistoryId(); migrated = true; }
        var links = safeLinks(x.k);
        if (links.length !== (x.k || []).length) { x.k = links; migrated = true; }
        addMsg(x.r, x.t, x.l, links, null, false, x.id);
        if (x.r === 'user') previousUser = x.t;
        else if (x.r === 'bot' && previousUser) {
          engine.ctx.hist.push({ u: previousUser, b: x.t });
          previousUser = null;
        }
      });
      engine.ctx.hist = engine.ctx.hist.slice(-12);
      if (migrated) store.set('ala_h', h);
      labels();
    }
    else { greet(); }
  }
  function open() { panel.hidden = false; panel.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); fab.classList.add('ala-hide'); setTimeout(function () { inp.focus(); }, 60); }
  function close() { panel.classList.remove('open'); panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('ala-hide'); fab.focus(); }
  fab.onclick = open; cls.onclick = close;
  rst.onclick = function () { store.remove('ala_h'); store.remove('ala_c'); engine.ctx.slots = {}; engine.ctx.pending = null; engine.ctx.hist = []; log.innerHTML = ''; engine.ctx.lang = siteLang(); greet(); };
  form.onsubmit = function (e) { e.preventDefault(); send(inp.value); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });
  document.addEventListener('aglang', function () { if (!(store.get('ala_h') || []).length) { log.innerHTML = ''; engine.ctx.lang = siteLang(); greet(); } });
  restore(); labels();
  root.AgriLinkAI = { open: open, close: close, ask: send };
}

function loadCss() {
  if (document.querySelector('link[href*="ai-agent.css"]')) return;
  var s = document.currentScript, href = 'ai-agent.css';
  if (s && s.src) href = s.src.replace(/ai-agent\.js(\?.*)?$/, 'ai-agent.css');
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
}

if (typeof document !== 'undefined') {
  loadCss();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI); else buildUI();
}
if (typeof module !== 'undefined' && module.exports) module.exports = { createEngine: createEngine };
})(typeof window !== 'undefined' ? window : globalThis);
