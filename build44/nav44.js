/* ---------- v44: új elrendezés – oldalsáv (gép), alsó menüsor (telefon), „Ma” kezdőlap, csoportosított Admin ---------- */
var NI={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',req:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',rreq:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',rapp:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 chg:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',sched:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',notif:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
 staff:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.5 4 2.5 4 6"/>',amb:'<path d="M6 3v6a5 5 0 0010 0V3"/><path d="M11 14v2a4 4 0 008 0v-2"/><circle cx="19" cy="12" r="2"/>',
 gyer:'<circle cx="12" cy="5" r="2.5"/><path d="M8 22l1-8-3-4h12l-3 4 1 8"/>',idea:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>',
 admin:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',rprof:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 make:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l2 2 4-4"/>',kerj:'<path d="M4 12l5 5L20 6"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.5 4 2.5 4 6"/>',
 res:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',push:'<path d="M3 11l18-8-8 18-2-8z"/>',cfg:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',chev:'<path d="M9 6l6 6-6 6"/>'};
function nic(k){return'<svg class="nic" viewBox="0 0 24 24" aria-hidden="true">'+(NI[k]||NI.more)+'</svg>';}
var NSHORT={home:'Ma',req:'Igénylés',rreq:'Igénylés',rapp:'Jelentkezés',chg:'Módosítás',sched:'Beosztás',notif:'Értesítés',staff:'Munkatársak',amb:'Ambulancia',gyer:'Gyerekműtők',idea:'Javaslat',admin:'Admin',rprof:'Profil'};
var AG=[['make','Beosztás készítése',['reqs','plan','build','or','day'],'Igények → Ügyeletszámok → Ügyeleti beosztás → Műtő → Napi beosztás, közzététel'],
  ['kerj','Kérések, javaslatok',['chg','ideas'],'Módosítási kérelmek elbírálása, fejlesztési javaslatok megválaszolása'],
  ['people','Munkatársak',['astaff'],'Orvosok, vállalt ügyelettípusok, heti ambulancia és KBE-keretek'],
  ['res','Szakképzés',null,'Jelentkezők, profilok, részleg-beosztás, leadott jelenlét, beállítások'],
  ['push','Értesítés küldése',['push'],'Telefonos értesítés, határidő-emlékeztető'],
  ['cfg','Beállítások',['orq','atypes'],'Műtői keretek, ügyelettípusok, helyszínek, igényleadás megnyitása']];
function agOf(k){for(var i=0;i<AG.length;i++)if(AG[i][0]===k)return AG[i];return null;}
function navTabs(t){t=t.slice();if(!isApp()&&!t.some(function(x){return x[0]==='home';}))t.unshift(['home','Ma']);return t;}
function navPrimary(tabs){var keys=tabs.map(function(t){return t[0];}),pref=['home'];
  if(isDoc())pref.push('req');else if(isRes())pref.push('rreq');else if(st.I&&st.I.gyerEd)pref.push('gyer');else if(isAmb())pref.push('amb');
  pref=pref.concat(['sched','notif','rapp']);var p=pref.filter(function(k){return keys.indexOf(k)>=0;}).slice(0,4);
  if(tabs.length<=5)return keys.slice();return p;}
function myInit(){var n=(st.me&&st.me.name)||'',w=n.replace(/^dr\.?\s+/i,'').split(/\s+/).filter(Boolean);return((w[0]||'')[0]||'')+((w[1]||'')[0]||'');}
function hdr44(){return'<header class="hdr44"><img class="h44i" alt="" src="'+ICON_SRC+'"><div class="h44t"><b>Munkaszervező</b><span>Ortopédiai Klinika</span></div><button class="h44a" data-n44="more" aria-label="Továbbiak">'+esc(myInit().toUpperCase())+'</button></header>';}
function navHtml(tabs){var prim=navPrimary(tabs),ab=adminBadge(),cur=st.tab,h='';
  function lab(t){return t[0]==='rreq'?'Igényleadás':t[1];}
  function bdg(k){return k==='admin'&&ab?'<span class="badge">'+ab+'</span>':'';}
  /* oldalsáv */
  h+='<aside class="snav"><div class="sbrand"><img alt="" src="'+ICON_SRC+'"><div><b>Munkaszervező</b><span>Ortopédiai Klinika</span></div></div><div class="sitems">';
  tabs.forEach(function(t){if(t[0]==='admin')return;h+='<button class="sit'+(cur===t[0]?' on':'')+'" data-tab="'+t[0]+'">'+nic(t[0])+'<span>'+esc(lab(t))+'</span></button>';});
  if(tabs.some(function(t){return t[0]==='admin';})){h+='<div class="sgrp">Beosztó</div><button class="sit'+(cur==='admin'&&!st.agrp?' on':'')+'" data-tab="admin">'+nic('admin')+'<span>Admin</span>'+bdg('admin')+'</button>';
    if(st.pw&&st.A)AG.forEach(function(g){var b=agBadge(g[0]);h+='<button class="sit sub'+(cur==='admin'&&st.agrp===g[0]?' on':'')+'" data-ag="'+g[0]+'">'+nic(g[0])+'<span>'+esc(g[1])+'</span>'+(b?'<span class="badge">'+b+'</span>':'')+'</button>';});}
  h+='</div><div class="sme"><span class="h44a">'+esc(myInit().toUpperCase())+'</span><div><b>'+esc(st.me.name)+'</b><button class="link" data-act="lgout">Kilépés</button></div></div></aside>';
  /* alsó menüsor */
  var rest=tabs.filter(function(t){return prim.indexOf(t[0])<0;});
  h+='<nav class="bnav" role="tablist">'+prim.map(function(k){var t=tabs.filter(function(x){return x[0]===k;})[0];return'<button class="bit'+(cur===k?' on':'')+'" data-tab="'+k+'">'+nic(k)+bdg(k)+'<span>'+esc(NSHORT[k]||t[1])+'</span></button>';}).join('')+
    (rest.length?'<button class="bit'+(st.sheet||rest.some(function(t){return t[0]===cur;})?' on':'')+'" data-n44="more">'+nic('more')+(ab&&rest.some(function(t){return t[0]==='admin';})?'<span class="badge">'+ab+'</span>':'')+'<span>Továbbiak</span></button>':'')+'</nav>';
  if(st.sheet){h+='<div class="shbg" data-n44="close"></div><div class="sheet" role="dialog" aria-label="Továbbiak"><div class="grab"></div>';
    var work=rest.filter(function(t){return['admin','idea'].indexOf(t[0])<0;}),oth=rest.filter(function(t){return['admin','idea'].indexOf(t[0])>=0;});
    function li(t){return'<button class="shi'+(cur===t[0]?' on':'')+'" data-tab="'+t[0]+'"><span class="shic">'+nic(t[0])+'</span>'+esc(lab(t))+bdg(t[0])+'<span class="shar">'+nic('chev')+'</span></button>';}
    if(work.length)h+='<div class="shg">Munka</div>'+work.map(li).join('');
    h+='<div class="shg">Egyéb</div>'+oth.map(li).join('')+'<button class="shi" data-act="lgout"><span class="shic">'+nic('out')+'</span>Kilépés<span class="shme">'+esc(st.me.name)+'</span></button></div>';}
  return h;}
function agBadge(k){var A=st.A;if(!A)return 0;if(k==='kerj')return(+A.pending||0)+((st.aIdea&&st.aIdea.fresh)||0)-((st.aIdea&&st.aIdea.freshRes)||0);if(k==='res')return((st.aIdea&&st.aIdea.freshRes)||0)+(st.XAP&&st.XAP.list?st.XAP.list.length:0);return 0;}
function agSubnav(at){var g=agOf(st.agrp);if(!g||!g[2])return'';var L=at.filter(function(x){return g[2].indexOf(x[0])>=0;});if(g[0]==='make'){
    return'<div class="steps44">'+L.map(function(x,i){return'<button data-at="'+x[0]+'" aria-pressed="'+(st.atab===x[0])+'"><em>'+(i+1)+'</em>'+x[1]+'</button>';}).join('')+'</div>';}
  if(L.length<2)return'';return'<div class="seg" style="align-self:flex-start;flex-wrap:wrap;border-radius:12px">'+L.map(function(x){return'<button data-at="'+x[0]+'" aria-pressed="'+(st.atab===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';}
var renderAdmin44=renderAdmin;
renderAdmin=function(){if(!st.pw||!st.A)return renderAdmin44();
  var g=agOf(st.agrp);if(!g)return adminHome();
  if(g[0]==='res')st.aside='res';else{st.aside='';if(g[2].indexOf(st.atab)<0)st.atab=g[2][0];}
  var h='<div class="agh"><button class="link" data-ag="">‹ Admin</button><h2>'+nic(g[0])+esc(g[1])+'</h2></div>'+renderAdmin44();
  if(g[0]==='make'){var i=g[2].indexOf(st.atab),nx=g[2][i+1],nm={plan:'Ügyeletszámok',build:'Ügyeleti beosztás',or:'Műtői beosztás',day:'Napi beosztás'};if(nx)h+='<div class="actions" style="justify-content:flex-end"><button class="btn" data-at="'+nx+'" data-n44="top">Tovább: '+nm[nx]+' →</button></div>';}
  return h;};
function adminHome(){var A=st.A,I=st.aIdea,h='<div class="bar"><h2 style="margin:0">Admin</h2><span class="muted">'+esc(mLabel(A.month))+' · '+(A.published?'közzétéve':'piszkozat')+' · igényleadás: '+(A.settings.open?'nyitva':'lezárva')+' ('+esc(mLabel(A.settings.month))+')</span><button class="link" data-act="logout" style="margin-left:auto">Kilépés a beosztóból</button></div>';
  var info={make:[(A.published?'Közzétéve':'Piszkozat')+' · '+mLabel(A.month),A.published?'ok':'warn'],kerj:[(+A.pending||0)+' kérelem vár'+((I&&I.fresh-(I.freshRes||0))>0?', '+(I.fresh-(I.freshRes||0))+' új javaslat':''),(+A.pending||0)?'bad':'neu'],people:[staff().length+' orvos','neu'],
    res:[(I&&I.freshRes?I.freshRes+' új javaslat':'')+(st.XAP&&st.XAP.list&&st.XAP.list.length?(I&&I.freshRes?', ':'')+st.XAP.list.length+' új jelentkező':'')||'Rezidensek','neu'],push:['Üzenet, emlékeztető','neu'],cfg:['Igényleadás: '+(A.settings.open?'nyitva':'lezárva'),A.settings.open?'ok':'neu']};
  h+='<div class="agrid">'+AG.map(function(g){var f=info[g[0]];return'<button class="agc" data-ag="'+g[0]+'"><div class="agt"><span class="agi">'+nic(g[0])+'</span><b>'+esc(g[1])+'</b></div><p>'+esc(g[3])+'</p><span class="pill44 '+f[1]+'">'+esc(f[0])+'</span></button>';}).join('')+'</div>';
  return h;}
/* ---------- Ma ---------- */
function dlLeft(s){var m=String(s||'').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);if(!m)return null;var t=new Date(+m[1],+m[2]-1,+m[3]),n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5);}
function hmPub(){var cm=curMonth();if(st.pubMonth===cm&&st.pub)return st.pub;if(st.I.pubMonth===cm&&st.I.pub)return st.I.pub;if(st.hmP&&st.hmP.m===cm)return st.hmP.p;
  if((st.I.pubMonths||[]).indexOf(cm)>=0&&!st.hmBusy){st.hmBusy=true;run('getPublished',[cm],function(p){st.hmBusy=false;st.hmP={m:cm,p:p};if(st.tab==='home')render();},function(){st.hmBusy=false;st.hmP={m:cm,p:null};});}return null;}
function renderHome(){var I=st.I,now=new Date(),cm=curMonth(),d=now.getDate(),hr=now.getHours(),P=hmPub(),h='';
  var nm=(st.me.name||'').replace(/^dr\.?\s+/i,'').split(/\s+/),first=isRes()?nm[nm.length-1]:(nm[1]||nm[0]);
  h+='<div class="hmhi"><h2>'+(hr<9?'Jó reggelt':hr<18?'Jó napot':'Jó estét')+', '+esc(first)+'!</h2><span class="muted">'+esc(longDate(cm,d).replace(/^\d{4}\. /,''))+'</span></div>';
  var D=P?days(cm,P.ov):null,dd=D&&D[d-1];
  /* saját nap */
  if(isDoc()&&person(st.name)){var big='',sub='';
    if(P&&dd){var L=statusOf(P,cm,st.name,dd).list.filter(function(x){return x.g!=='Megjegyzés';});big=L.length?L.map(function(x){return esc(x.t);}).join('<br>'):(dd.off?'Szabadnap / hétvége':'Nincs bejegyzés');
      if(D[d]){var L2=statusOf(P,cm,st.name,D[d]).list.filter(function(x){return x.g!=='Megjegyzés';});sub='Holnap: '+(L2.length?L2.map(function(x){return esc(x.t);}).join(', '):(D[d].off?'szabadnap':'nincs bejegyzés'));}}
    else big=(I.pubMonths||[]).indexOf(cm)>=0?'Betöltés…':'A(z) '+esc(MONTHS[now.getMonth()])+'i beosztás még nincs közzétéve';
    h+='<button class="hmc hmmain" data-tab="sched"><span class="hml">MA</span><div class="hmb">'+big+'</div>'+(sub?'<span class="hms">'+sub+'</span>':'')+'</button>';}
  /* határidő */
  var dl=[];if(I.month&&I.open&&!(isDoc()&&reqDone())){var left=dlLeft(I.deadline),done=isRes()?!!I.xreq:(st.reqMonth===I.month&&!!st.at);
    if(isDoc()&&st.reqMonth!==I.month&&!st.hmReq){st.hmReq=1;setTimeout(function(){loadName(st.name);},0);}
    if(isDoc()||isRes())h+='<div class="hmc hmdl'+(done?' ok':left!=null&&left<=3?' bad':'')+'"><div class="hmrow"><b>'+(isRes()?'Jelenlét leadása':'Igényleadás')+' · '+esc(mLabel(I.month))+'</b>'+(left!=null?'<span class="pill44 '+(done?'ok':left<=3?'bad':'warn')+'">'+(left<0?'lejárt':left===0?'ma':left+' nap')+'</span>':'')+'</div><p class="muted">'+(done?'Leadva'+(st.at&&isDoc()?': '+esc(fmt(st.at)):'')+'. Módosíthatod a határidőig.':'Még nem adtad le.')+(I.deadline?' Határidő: '+esc(String(I.deadline).replace(/\.\s*$/,''))+'.':'')+'</p><button class="btn" data-tab="'+(isRes()?'rreq':'req')+'">'+(done?'Megnézem':'Leadom most')+'</button></div>';}
  /* admin teendők */
  if(st.A&&st.pw){var pa=+st.A.pending||0,fi=st.aIdea?(st.aIdea.fresh||0):0,ap=st.XAP&&st.XAP.list?st.XAP.list.length:0;
    if(pa||fi||ap)h+='<div class="hmc"><b>Beosztói teendők</b><div class="hmtodo">'+(pa?'<button data-ag="kerj" class="link">'+pa+' módosítási kérelem vár</button>':'')+(fi?'<button data-ag="kerj" class="link">'+fi+' új fejlesztési javaslat</button>':'')+(ap?'<button data-ag="res" class="link">'+ap+' új rezidens jelentkező</button>':'')+'</div></div>';}
  /* értesítések */
  if(!st.nt&&!st.hmNt){st.hmNt=1;run('myNotifs',[],function(a){st.nt={items:a||[],loading:false,at:Date.now()};if(st.tab==='home'||st.tab==='notif')render();},function(){});}var N=st.nt&&st.nt.items;
  if(N&&N.length)h+='<button class="hmc" data-tab="notif"><div class="hmrow"><b>Legutóbbi értesítések</b>'+nic('chev')+'</div>'+N.slice(0,2).map(function(x){return'<p class="hmn"><span>'+esc(x.title||'Munkaszervező')+'</span><span class="muted">'+esc(ntWhen(x.at))+'</span></p>';}).join('')+'</button>';
  /* ki van bent ma */
  if(P&&dd){var rows=types().map(function(t){var w=staff().filter(function(p){var c=P.cells[p.name+'|'+d];return c&&c.v===t.code;}).map(function(p){return nameHtml(p.name);});return w.length?'<span><code class="'+cls(t.code)+'">'+esc(t.code)+'</code> '+w.join(', ')+'</span>':'';}).filter(Boolean);
    var fr=dd.off?[]:freeOn(P,cm,dd);
    h+='<button class="hmc" data-tab="sched"><div class="hmrow"><b>Ki van bent ma?</b>'+nic('chev')+'</div><div class="hmwho">'+(rows.join('')||'<span class="muted">Nincs ügyeleti bejegyzés</span>')+(fr.length?'<span><b>Osztályon:</b> '+fr.length+' fő</span>':'')+'</div></button>';}
  if(I.gyerEd)h+='<button class="hmc" data-tab="gyer"><div class="hmrow"><b>Gyerekműtők</b>'+nic('chev')+'</div><p class="muted">A gyerekosztály fix műtéti napjainak megadása</p></button>';
  return'<div class="hm">'+h+'</div>';}
/* ---------- Beosztás fejléc: hónap-léptető ---------- */
function pubStep(dir){var a=(st.I.pubMonths||[]).slice().sort(),i=a.indexOf(st.pubMonth),j=i+dir;if(j<0||j>=a.length)return;st.pubDay=0;loadPub(a[j]);}
/* ---------- kattintások (a régi kezelő előtt fut) ---------- */
app.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-n44],[data-ag],[data-tab],[data-pv],[data-act="pmprev"],[data-act="pmnext"]');if(!t)return;
  var n=t.getAttribute('data-n44');
  if(n==='more'){e.stopPropagation();e.preventDefault();st.sheet=!st.sheet;render();return;}
  if(n==='close'){e.stopPropagation();st.sheet=false;render();return;}
  if(n==='top')setTimeout(function(){window.scrollTo(0,0);},0);
  if(t.hasAttribute('data-ag')){e.stopPropagation();st.sheet=false;st.agrp=t.getAttribute('data-ag');st.tab='admin';say('');if(st.agrp==='push'){st.P=null;st.pMsg='';st.pMsg2='';st.pConfirm='';}render();window.scrollTo(0,0);return;}
  if(t.dataset.act==='pmprev'||t.dataset.act==='pmnext'){e.stopPropagation();pubStep(t.dataset.act==='pmprev'?-1:1);return;}
  if(t.hasAttribute('data-pv')&&st.tab!=='sched'){st.tab='sched';if(!st.pub&&st.I.pubMonths.length){st.pubMonth=st.I.pubMonth;st.pub=st.I.pub;}}
  if(t.hasAttribute('data-tab')){st.sheet=false;if(t.dataset.tab==='admin')st.agrp='';}
},true);
var startApp44=startApp;startApp=function(r){var first=!st.started;startApp44(r);if(first&&!isApp()&&!isAmb()){st.tab='home';render();}};
function pvSeg(cur){var v=[['otab','Ügyelet+osztály'],['or','Műtő'],['amb','Ambulancia'],['person','Személy'],['who','Ki hol van'],['grid','Táblázat'],['day','Nap'],['month','Hónap']].filter(function(x){if(x[0]==='amb')return!isRes()&&(st.tabList||[]).some(function(t){return t[0]==='amb';});return PV_HIDDEN.indexOf(x[0])<0&&(!isRes()||x[0]==='otab'||x[0]==='or');});
  return'<div class="pvseg" role="tablist">'+v.map(function(x){return x[0]==='amb'?'<button data-tab="amb" aria-pressed="'+(cur==='amb')+'">'+x[1]+'</button>':'<button data-pv="'+x[0]+'" aria-pressed="'+(cur!=='amb'&&st.pubView===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';}
function pvHead(){var a=(st.I.pubMonths||[]).slice().sort(),i=a.indexOf(st.pubMonth);return'<div class="pvhead"><button class="btn sec" data-act="pmprev" aria-label="Előző hónap"'+(i<=0?' disabled':'')+'>‹</button><span class="pmlab">'+esc(mLabel(st.pubMonth))+'</span><button class="btn sec" data-act="pmnext" aria-label="Következő hónap"'+(i<0||i>=a.length-1?' disabled':'')+'>›</button></div>';}
var renderAmb44=renderAmb;renderAmb=function(){return(isRes()||!(st.I.pubMonths||[]).length?'':pvSeg('amb'))+renderAmb44();};
