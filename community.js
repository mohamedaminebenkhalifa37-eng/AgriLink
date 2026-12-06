(function(){
var $=function(s,c){return (c||document).querySelector(s)};
var L=localStorage.getItem('agLang')||'fr';
var T={
fr:{h1:'Communauté AgriLink',lead:'Posez vos questions, trouvez du matériel, des terres et des emplois agricoles près de chez vous.',newb:'Publier',all:'Tout',
 kinds:{question:'Question',expert_question:'Question à un expert',buy:'Achat',rent_product:'Location matériel',rent_land:'Location de terre',job:'Emploi agricole'},
 kdesc:{question:'Posez une question aux autres agriculteurs',expert_question:'Obtenez la réponse d’un expert vérifié',buy:'Je cherche un produit à acheter',rent_product:'Je loue mon matériel ou mon produit',rent_land:'Je loue ma terre à d’autres agriculteurs',job:'Je propose un travail agricole'},
 q:'Rechercher…',allgov:'Tous les gouvernorats',near:'📍 Près de moi',nearOn:'Annonces triées par distance (rayon sélectionné).',nearOff:'Position refusée ou indisponible.',nearNo:'Votre navigateur ne permet pas la localisation.',
 pmT:'Nouvelle publication',kind:'Type de publication',title:'Titre',body:'Détails',price:'Prix / salaire (DT)',unit:'Unité',gov:'Gouvernorat',phone:'Téléphone (optionnel)',img:'Photo (optionnel, 3 Mo max)',send:'Publier',useLoc:'📍 Utiliser ma position',locOk:'Position enregistrée',
 units:{day:'/ jour',month:'/ mois',year:'/ an',ha:'/ ha',pc:'/ pièce'},none:'Aucune publication pour le moment.',km:'km',cm:'réponse(s)',exp:'Expert',closed:'Clôturé',
 login:'Connectez-vous pour participer.',loginBtn:'Se connecter',answer:'Votre réponse…',reply:'Répondre',close:'Clôturer / rouvrir',del:'Supprimer',conf:'Confirmer ?',ok:'Publié !',err:'Erreur, vérifiez les champs.',call:'Appeler',noc:'Aucune réponse pour le moment.',expAns:'Réponse d’expert',locate:'Localisation'},
en:{h1:'AgriLink Community',lead:'Ask questions, find equipment, land and farm jobs near you.',newb:'Post',all:'All',
 kinds:{question:'Question',expert_question:'Ask an expert',buy:'Wanted to buy',rent_product:'Equipment for rent',rent_land:'Land for rent',job:'Farm job'},
 kdesc:{question:'Ask other farmers a question',expert_question:'Get an answer from a verified expert',buy:'I am looking to buy a product',rent_product:'I rent out my equipment or product',rent_land:'I rent my land to other farmers',job:'I offer farm work'},
 q:'Search…',allgov:'All governorates',near:'📍 Near me',nearOn:'Listings sorted by distance (selected radius).',nearOff:'Location denied or unavailable.',nearNo:'Your browser does not support geolocation.',
 pmT:'New post',kind:'Post type',title:'Title',body:'Details',price:'Price / wage (TND)',unit:'Unit',gov:'Governorate',phone:'Phone (optional)',img:'Photo (optional, 3 MB max)',send:'Publish',useLoc:'📍 Use my location',locOk:'Location saved',
 units:{day:'/ day',month:'/ month',year:'/ year',ha:'/ ha',pc:'/ piece'},none:'No posts yet.',km:'km',cm:'answer(s)',exp:'Expert',closed:'Closed',
 login:'Log in to take part.',loginBtn:'Log in',answer:'Your answer…',reply:'Reply',close:'Close / reopen',del:'Delete',conf:'Are you sure?',ok:'Published!',err:'Error, please check the fields.',call:'Call',noc:'No answers yet.',expAns:'Expert answer',locate:'Location'},
ar:{h1:'مجتمع AgriLink',lead:'اسأل، لوّج على معدّات وأراضي وخدمات فلاحية قريبة منك.',newb:'انشر',all:'الكل',
 kinds:{question:'سؤال',expert_question:'سؤال لخبير',buy:'نحب نشري',rent_product:'كراء معدّات',rent_land:'كراء أرض',job:'خدمة فلاحية'},
 kdesc:{question:'اسأل الفلاّحة الآخرين',expert_question:'خُذ جواب من خبير موثوق',buy:'نلوّج على منتوج نشريه',rent_product:'نكري معدّاتي ولا منتوجي',rent_land:'نكري أرضي لفلاّحة آخرين',job:'نعرض خدمة فلاحية'},
 q:'لوّج…',allgov:'كل الولايات',near:'📍 قريب مني',nearOn:'الإعلانات مرتّبة حسب المسافة.',nearOff:'الموقع مرفوض ولا غير متوفّر.',nearNo:'المتصفّح ما يدعمش تحديد الموقع.',
 pmT:'نشر جديد',kind:'نوع النشر',title:'العنوان',body:'التفاصيل',price:'الثمن / الأجر (د.ت)',unit:'الوحدة',gov:'الولاية',phone:'الهاتف (اختياري)',img:'صورة (اختياري، 3 م.ب)',send:'انشر',useLoc:'📍 استعمل موقعي',locOk:'الموقع تسجّل',
 units:{day:'/ نهار',month:'/ شهر',year:'/ عام',ha:'/ هكتار',pc:'/ قطعة'},none:'ما فماش نشريات.',km:'كم',cm:'جواب',exp:'خبير',closed:'مغلق',
 login:'ادخل باش تشارك.',loginBtn:'ادخل',answer:'جوابك…',reply:'جاوب',close:'سكّر / افتح',del:'احذف',conf:'متأكد؟',ok:'تنشر!',err:'خطأ، ثبّت في الحقول.',call:'اتصل',noc:'ما فماش أجوبة.',expAns:'جواب خبير',locate:'الموقع'}};
var KINDS=['question','expert_question','buy','rent_product','rent_land','job'];
var GOV=['Ariana','Béja','Ben Arous','Bizerte','Gabès','Gafsa','Jendouba','Kairouan','Kasserine','Kébili','Le Kef','Mahdia','La Manouba','Médenine','Monastir','Nabeul','Sfax','Sidi Bouzid','Siliana','Sousse','Tataouine','Tozeur','Tunis','Zaghouan'];
var GOVAR=['أريانة','باجة','بن عروس','بنزرت','قابس','قفصة','جندوبة','القيروان','القصرين','قبلي','الكاف','المهدية','منوبة','مدنين','المنستير','نابل','صفاقس','سيدي بوزيد','سليانة','سوسة','تطاوين','توزر','تونس','زغوان'];
var kind='',me=null,pos=null,nearOn=false,t=function(){return T[L]};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function gname(g){var i=GOV.indexOf(g);return i>-1&&L==='ar'?GOVAR[i]:g}
function priceTxt(p){if(p.price==null||p.price==='')return '';var n=parseFloat(p.price);return '<span class="price">'+n+' '+(L==='ar'?'د.ت':L==='en'?'TND':'DT')+(p.price_unit?' <small>'+t().units[p.price_unit]+'</small>':'')+'</span>'}
function ago(s){var d=new Date(s.replace(' ','T'));return isNaN(d)?'':d.toLocaleDateString(L==='ar'?'ar-TN':L==='en'?'en-GB':'fr-FR')}
function author(p){return esc(p.author)+(p.author_expert==1?' <span class="xp">✔ '+esc(p.expert_title||t().exp)+'</span>':'')}

function buildStatic(){
 document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
 var x=t();$('#t_h1').textContent=x.h1;$('#t_lead').textContent=x.lead;$('#newBtn').textContent='+ '+x.newb;
 $('#tabs').innerHTML=['<button data-k="" class="'+(kind===''?'on':'')+'">'+x.all+'</button>'].concat(KINDS.map(function(k){return '<button data-k="'+k+'" class="'+(kind===k?'on':'')+'">'+x.kinds[k]+'</button>'})).join('');
 $('#fq').placeholder=x.q;$('#near').textContent=x.near;$('#near').classList.toggle('on',nearOn);
 var gv=$('#fg').value;$('#fg').innerHTML='<option value="">'+x.allgov+'</option>'+GOV.map(function(g){return '<option value="'+g+'">'+gname(g)+'</option>'}).join('');$('#fg').value=gv;
 $('#fr').style.display=nearOn?'':'none';
 $('#pmT').textContent=x.pmT;$('#l_kind').textContent=x.kind;$('#l_title').textContent=x.title;$('#l_body').textContent=x.body;$('#l_price').textContent=x.price;$('#l_unit').textContent=x.unit;$('#l_gov').textContent=x.gov;$('#l_phone').textContent=x.phone;$('#l_img').textContent=x.img;$('#pSend').textContent=x.send;$('#useLoc').textContent=x.useLoc;
 var pk=$('#pk').value||'question';$('#pk').innerHTML=KINDS.map(function(k){return '<option value="'+k+'">'+x.kinds[k]+' — '+x.kdesc[k]+'</option>'}).join('');$('#pk').value=pk;
 $('#pu').innerHTML=Object.keys(x.units).map(function(u){return '<option value="'+u+'">'+x.units[u].replace('/ ','')+'</option>'}).join('');
 var pg=$('#pg').value;$('#pg').innerHTML='<option value="">—</option>'+GOV.map(function(g){return '<option value="'+g+'">'+gname(g)+'</option>'}).join('');$('#pg').value=pg;
 togglePrice();
 var lb=$('#lang');if(lb)lb.textContent=L==='fr'?'EN':L==='en'?'عربي':'FR';
}
function togglePrice(){$('#priceRow').style.display=['buy','rent_product','rent_land','job'].indexOf($('#pk').value)>-1?'':'none'}

function load(){
 var qs=new URLSearchParams();if(kind)qs.set('kind',kind);if($('#fq').value)qs.set('q',$('#fq').value);if($('#fg').value)qs.set('gov',$('#fg').value);
 if(nearOn&&pos){qs.set('lat',pos.lat);qs.set('lng',pos.lng);qs.set('radius',$('#fr').value)}
 fetch('api/community.php?'+qs).then(function(r){return r.json()}).then(function(a){
  if(!Array.isArray(a)||!a.length){$('#feed').innerHTML='<p style="padding:24px;text-align:center">'+t().none+'</p>';return}
  $('#feed').innerHTML=a.map(function(p){
   return '<article class="cm-post'+(p.is_closed==1?' closed':'')+'" data-id="'+p.id+'" tabindex="0">'
   +'<div><span class="tag '+p.kind+'">'+t().kinds[p.kind]+'</span>'+(p.is_closed==1?' <span class="tag">'+t().closed+'</span>':'')+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.body)+(p.body.length>=260?'…':'')+'</p></div>'
   +(p.image?'<div class="thumb" style="background-image:url(images/'+encodeURI(p.image)+')"></div>':'')
   +'<div class="cm-meta">'+author(p)+'<span>'+ago(p.created_at)+'</span>'+(p.governorate?'<span>📍 '+esc(gname(p.governorate))+'</span>':'')
   +(p.dist!=null?'<span>≈ '+Math.round(p.dist)+' '+t().km+'</span>':'')+priceTxt(p)
   +'<span>💬 '+p.comments+(p.expert_answers>0?' · <b class="xp">✔ '+t().exp+'</b>':'')+'</span></div></article>'}).join('')})}

function openDetail(id){
 fetch('api/community.php?id='+id).then(function(r){return r.json()}).then(function(p){
  if(p.error)return;var x=t();
  var h='<span class="tag '+p.kind+'">'+x.kinds[p.kind]+'</span><h2 style="margin:8px 0">'+esc(p.title)+'</h2><div class="cm-meta" style="margin:0 0 10px">'+author(p)+'<span>'+ago(p.created_at)+'</span>'+(p.governorate?'<span>📍 '+esc(gname(p.governorate))+'</span>':'')+priceTxt(p)+'</div>'
   +(p.image?'<img class="cm-img" alt="" src="images/'+encodeURI(p.image)+'">':'')+'<p style="white-space:pre-wrap">'+esc(p.body)+'</p>';
  h+='<div class="cm-acts">';
  if(p.contact_phone)h+='<a class="btn" href="tel:'+esc(p.contact_phone.replace(/[^+0-9]/g,''))+'">📞 '+x.call+' '+esc(p.contact_phone)+'</a>';
  if(p.lat!=null&&p.lng!=null)h+='<a class="btn o" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat='+p.lat+'&mlon='+p.lng+'#map=13/'+p.lat+'/'+p.lng+'">🗺 '+x.locate+'</a>';
  if(p.mine||(me&&me.role==='admin'))h+='<button class="btn o" data-act="close" data-id="'+p.id+'">'+x.close+'</button><button class="btn" style="background:#c0392b" data-act="del" data-id="'+p.id+'">'+x.del+'</button>';
  h+='</div><h3>💬 '+p.comments.length+' '+x.cm+'</h3>';
  h+=p.comments.length?p.comments.map(function(c){return '<div class="cm-cm'+(c.is_expert_answer==1?' exp':'')+'"><b>'+author(c)+'</b> <small>'+ago(c.created_at)+'</small>'+(c.is_expert_answer==1?' <span class="tag expert_question">'+x.expAns+'</span>':'')+'<p style="margin:6px 0 0;white-space:pre-wrap">'+esc(c.body)+'</p>'+((c.mine==1||(me&&me.role==='admin'))?'<button class="btn s o" style="margin-top:6px;padding:3px 10px;font-size:12px" data-act="dc" data-id="'+c.id+'">'+x.del+'</button>':'')+'</div>'}).join(''):'<p>'+x.noc+'</p>';
  h+=me?'<form class="f" id="cf" data-id="'+p.id+'" style="margin-top:12px"><textarea required minlength="2" maxlength="2000" placeholder="'+x.answer+'"></textarea><button class="btn" type="submit">'+x.reply+'</button></form>'
       :'<div class="cm-login">'+x.login+' <a class="btn s" href="connexion.html">'+x.loginBtn+'</a></div>';
  $('#detail').innerHTML=h;$('#dm').classList.add('open');$('#dm').dataset.id=id})}

function post(a,data){return fetch('api/community.php?a='+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),credentials:'same-origin'}).then(function(r){return r.json()})}
function getPos(cb,fail){if(!navigator.geolocation){fail(t().nearNo);return}navigator.geolocation.getCurrentPosition(function(p){cb({lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6)})},function(){fail(t().nearOff)},{enableHighAccuracy:false,timeout:10000,maximumAge:300000})}

document.addEventListener('DOMContentLoaded',function(){
 fetch('api/auth.php?a=me',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){me=j.user;var b=$('#loginBtn');if(me&&b){b.href='compte.html';b.textContent=me.full_name}}).catch(function(){});
 buildStatic();load();
 $('#tabs').onclick=function(e){var b=e.target.closest('button');if(!b)return;kind=b.dataset.k;buildStatic();load()};
 var tm;$('#fq').oninput=function(){clearTimeout(tm);tm=setTimeout(load,300)};$('#fg').onchange=load;$('#fr').onchange=load;
 $('#flt').onsubmit=function(e){e.preventDefault();load()};
 $('#near').onclick=function(){var n=$('#locNote');
  if(nearOn){nearOn=false;n.hidden=true;buildStatic();load();return}
  getPos(function(p){pos=p;nearOn=true;n.textContent=t().nearOn;n.hidden=false;buildStatic();load()},function(m){n.textContent=m;n.hidden=false})};
 $('#newBtn').onclick=function(){if(!me){location.href='connexion.html';return}$('#pNote').style.display='none';$('#pm').classList.add('open')};
 $('#pmX').onclick=function(){$('#pm').classList.remove('open')};$('#dmX').onclick=function(){$('#dm').classList.remove('open')};
 ['pm','dm'].forEach(function(i){$('#'+i).addEventListener('click',function(e){if(e.target===this)this.classList.remove('open')})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){$('#pm').classList.remove('open');$('#dm').classList.remove('open')}});
 $('#pk').onchange=togglePrice;
 $('#useLoc').onclick=function(){getPos(function(p){$('#plat').value=p.lat;$('#plng').value=p.lng;$('#locState').textContent='✔ '+t().locOk},function(m){$('#locState').textContent=m})};
 $('#pf').onsubmit=function(e){e.preventDefault();var f=this,n=$('#pNote');
  fetch('api/community.php?a=post',{method:'POST',body:new FormData(f),credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){
   if(j.ok){n.textContent=t().ok;n.style.display='block';f.reset();$('#locState').textContent='';togglePrice();setTimeout(function(){$('#pm').classList.remove('open');load()},700)}else{n.textContent=t().err;n.style.display='block'}})};
 $('#feed').onclick=function(e){var a=e.target.closest('.cm-post');if(a)openDetail(a.dataset.id)};
 $('#feed').onkeydown=function(e){if(e.key==='Enter'){var a=e.target.closest('.cm-post');if(a)openDetail(a.dataset.id)}};
 $('#detail').addEventListener('submit',function(e){if(e.target.id!=='cf')return;e.preventDefault();
  post('comment',{post_id:e.target.dataset.id,body:e.target.querySelector('textarea').value}).then(function(j){if(j.ok){openDetail(e.target.dataset.id);load()}})});
 $('#detail').addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var id=$('#dm').dataset.id,act=b.dataset.act;
  if(act==='close')post('close',{post_id:b.dataset.id}).then(function(){openDetail(id);load()});
  else if(confirm(t().conf)){if(act==='del')post('delete',{post_id:b.dataset.id}).then(function(){$('#dm').classList.remove('open');load()});else post('delcomment',{comment_id:b.dataset.id}).then(function(){openDetail(id);load()})}});
 document.addEventListener('aglang',function(){L=localStorage.getItem('agLang')||'fr';buildStatic();load()});
});
})();
