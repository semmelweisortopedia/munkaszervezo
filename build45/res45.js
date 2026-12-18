/* ---------- v45: rezidens felület – Ma, jelenlét naptárral, Beosztásom, Profil ---------- */
NSHORT.rreq='Jelenlét';
var navTabs44=navTabs;
navTabs=function(t){t=navTabs44(t);if(!isRes()||isApp())return t;var lab={home:'Ma',rreq:'Jelenlét leadása',sched:'Beosztásom',notif:'Értesítések',rprof:'Profil'},o=['home','rreq','sched','notif','rprof'];
  return o.filter(function(k){return t.some(function(x){return x[0]===k;});}).map(function(k){return[k,lab[k]];});};
var navPrimary44=navPrimary;navPrimary=function(tabs){if(isRes()&&!isApp())return tabs.map(function(t){return t[0];}).slice(0,5);return navPrimary44(tabs);};
function rUnitL(u){return segL(u||'');}
function rSegOn(ds){var S=(st.I&&st.I.segs)||[];for(var i=0;i<S.length;i++)if(S[i].f<=ds&&ds<=S[i].t)return{i:i,s:S[i]};return null;}
function rYmd(y,m,d){return y+'-'+('0'+m).slice(-2)+'-'+('0'+d).slice(-2);}
var RMS=['jan.','febr.','márc.','ápr.','máj.','jún.','júl.','aug.','szept.','okt.','nov.','dec.'];
function rHuShort(s){var m=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?RMS[+m[2]-1]+' '+(+m[3])+'.':s;}
dlLeft=function(s){s=String(s||'');var m=s.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/),y,mo,d;if(m){y=+m[1];mo=+m[2];d=+m[3];}else{m=s.toLowerCase().match(/(\d{4})\.?\s*([a-záéíóöőúüű]+)\.?\s*(\d{1,2})/);if(!m)return null;var i=MONTHS.findIndex(function(x){return x.indexOf(m[2].replace(/\.$/,''))===0;});if(i<0)return null;y=+m[1];mo=i+1;d=+m[3];}var t=new Date(y,mo-1,d),n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5);};
function rPlaceOn(P,d,name){var R=(P&&P.res)||{},out=[];Object.keys(R).forEach(function(k){var p=k.split('|');if(+p[0]!==d||(R[k]||[]).indexOf(name)<0)return;var w=WARDS.filter(function(x){return x[0]===p[1];})[0],pl=PL(p[1]);
  out.push({code:p[1],label:w?w[1]+' osztály':(pl?pl.name:p[1]),others:R[k].filter(function(n){return n!==name;})});});return out;}
function rAbsOn(month,d){var I=st.I,q=I.xreq;var X=(I.month===month)?(st.xd||(q&&q.days)||{}):null;if(!X)return undefined;var v=X[d];return v&&v!=='jelen'?v:'';}
function rCounts(){var I=st.I,D=xDays(I.month),X=st.xd||{},jin=0,out=0;D.forEach(function(d){var s=xState(d,X[d.d]);if(s==='in')jin++;else if(s==='out')out++;});return{jin:jin,out:out};}
/* ---- Ma ---- */
var renderHome44=renderHome;
renderHome=function(){if(!isRes()||isApp())return renderHome44();
  var I=st.I,now=new Date(),cm=curMonth(),d=now.getDate(),hr=now.getHours(),P=hmPub(),h='',ds=rYmd(now.getFullYear(),now.getMonth()+1,d);
  var nm=(st.me.name||'').split(/\s+/);h+='<div class="hmhi"><h2>'+(hr<9?'Jó reggelt':hr<18?'Jó napot':'Jó estét')+', '+esc(nm[nm.length-1])+'!</h2><span class="muted">'+esc(longDate(cm,d).replace(/^\d{4}\. /,''))+'</span></div>';
  var cur=rSegOn(ds),S=I.segs||[],pl=P?rPlaceOn(P,d,st.me.name):[],dd=days(cm)[d-1],ab=rAbsOn(cm,d);
  var big=pl.length?pl.map(function(x){return esc(x.label);}).join(' + '):cur?esc(rUnitL(cur.s.unit)):'Nincs megadott részleg',sub=[];
  if(ab)sub.push('Távol · '+esc(XLAB[ab]||ab));else if(dd&&dd.off)sub.push('Hétvége / ünnep');
  if(cur&&pl.length)sub.push('Részleg: '+esc(rUnitL(cur.s.unit)));
  if(cur)sub.push(esc(rHuShort(cur.s.f))+' – '+esc(rHuShort(cur.s.t)));
  h+='<button class="hmc hmmain" data-tab="sched"><span class="hml">MA</span><div class="hmb">'+big+'</div>'+(sub.length?'<span class="hms">'+sub.join(' · ')+'</span>':'')+'</button>';
  if(I.month&&I.open&&I.segUnit!=='Gerinc (OGK)'){var left=dlLeft(I.deadline),q=I.xreq,c=rCounts();
    h+='<div class="hmc hmdl'+(q?' ok':left!=null&&left<=3?' bad':'')+'"><div class="hmrow"><b>'+esc(MONTHS[+I.month.split('-')[1]-1].replace(/^./,function(x){return x.toUpperCase();}))+'i jelenlét</b>'+(q?'<span class="pill44 ok">Leadva ✓</span>':left!=null?'<span class="pill44 '+(left<=3?'bad':'warn')+'">'+(left<0?'lejárt':left===0?'ma':left+' nap')+'</span>':'')+'</div><p class="muted">'+(q?c.jin+' nap jelen · '+c.out+' nap távol. Leadva: '+esc(fmt(q.at))+'. A határidőig módosíthatod.':'Még nem adtad le.'+(I.deadline?' Határidő: '+esc(String(I.deadline).replace(/\.\s*$/,''))+'.':'')+'<br>Minden hétköznap alapból „jelen”, csak a távollétet kell jelölnöd.')+'</p><button class="btn'+(q?' sec':'')+'" data-tab="rreq">'+(q?'Megnézem':'Leadom most')+'</button></div>';}
  if(cur&&S[cur.i+1]){var nx=S[cur.i+1];h+='<button class="hmc" data-tab="rprof"><div class="hmrow"><b>Részlegváltás</b>'+nic('chev')+'</div><p>'+esc(rHuShort(cur.s.t))+'-ig <b>'+esc(rUnitL(cur.s.unit))+'</b>, '+esc(rHuShort(nx.f))+'-tól <b>'+esc(rUnitL(nx.unit))+'</b></p></button>';}
  if(!st.nt&&!st.hmNt){st.hmNt=1;run('myNotifs',[],function(a){st.nt={items:a||[],loading:false,at:Date.now()};if(st.tab==='home'||st.tab==='notif')render();},function(){});}var N=st.nt&&st.nt.items;
  if(N&&N.length)h+='<button class="hmc" data-tab="notif"><div class="hmrow"><b>Legutóbbi értesítések</b>'+nic('chev')+'</div>'+N.slice(0,2).map(function(x){return'<p class="hmn"><span>'+esc(x.title||'Munkaszervező')+'</span><span class="muted">'+esc(ntWhen(x.at))+'</span></p>';}).join('')+'</button>';
  if(P&&dd){var who=pl.filter(function(x){return x.others.length;});var duty=types().map(function(t){var w=staff().filter(function(p){var c=P.cells[p.name+'|'+d];return c&&c.v===t.code;}).map(function(p){return esc(p.name);});return w.length?'<span><code class="'+cls(t.code)+'">'+esc(t.code)+'</code> '+w.join(', ')+'</span>':'';}).filter(Boolean);
    h+='<button class="hmc" data-tab="sched"><div class="hmrow"><b>Ki van ma veled?</b>'+nic('chev')+'</div><div class="hmwho">'+(who.length?who.map(function(x){return'<span><b>'+esc(x.label)+':</b> '+x.others.map(esc).join(', ')+'</span>';}).join(''):'')+(duty.length?'<span class="muted" style="flex-basis:100%;margin-top:2px">Ügyeletesek:</span>'+duty.join(''):'')+(!who.length&&!duty.length?'<span class="muted">Nincs bejegyzés</span>':'')+'</div></button>';}
  return'<div class="hm">'+h+'</div>';};
/* ---- Jelenlét leadása ---- */
var renderXReq44=renderXReq;
renderXReq=function(){var I=st.I;if(!I||!I.month||!I.open)return renderXReq44();
  if(st.xunit==null&&I.segUnit&&!(I.xreq&&I.xreq.unit)&&(I.units||[]).indexOf(I.segUnit)>=0)st.xunit=I.segUnit;
  var q=I.xreq,U=I.units||[];if(st.xunit==null)st.xunit=(q&&q.unit)||'';
  var left=dlLeft(I.deadline),h='';
  if(I.segUnit==='Gerinc (OGK)')h+='<div class="msg ok">Ebben a hónapban gerincsebészeti gyakorlaton vagy, ezért a havi jelenlétet nem kell leadnod.</div>';
  h+='<div class="r45h"><h2>Jelenlét · '+esc(mLabel(I.month))+'</h2>'+(left!=null?'<span class="pill44 '+(q?'ok':left<=3?'bad':'warn')+'">'+(q?'Leadva ✓':left<0?'lejárt':left===0?'ma a határidő':left+' nap')+'</span>':'')+'</div>';
  if(I.deadline)h+='<p class="muted r45p">Határidő: '+esc(String(I.deadline).replace(/\.\s*$/,''))+'.</p>';
  if(st.xunit&&!st.xunitEdit)h+='<div class="card r45unit"><span><span class="muted">Részleg:</span> <b>'+esc(st.xunit)+'</b></span><button class="link" data-r45="unitedit">Módosít</button></div>';
  else h+='<div class="card r45unit"><label class="field" style="flex:1;margin:0">Melyik részlegen vagy '+esc(mLabel(I.month))+' hónapban?<select id="xunit"><option value="">– válaszd ki –</option>'+U.map(function(u){return'<option'+(u===st.xunit?' selected':'')+'>'+esc(u)+'</option>';}).join('')+'</select></label></div>';
  h+='<p class="muted r45p">Minden hétköznap <b class="tin">jelen</b>. Koppints arra a napra, amikor <b class="tout">távol</b> vagy, és válaszd ki az okát.</p>';
  var D=xDays(I.month),X=st.xd||{};
  h+='<div class="card r45cal"><div class="xcal"><div class="xh">H</div><div class="xh">K</div><div class="xh">Sze</div><div class="xh">Cs</div><div class="xh">P</div><div class="xh">Szo</div><div class="xh">V</div>';
  for(var i=0;i<D[0].wd;i++)h+='<div class="xe"></div>';
  D.forEach(function(d){var v=X[d.d],s=xState(d,v);h+='<button class="xd'+(d.off?' off':'')+(s?' '+s:'')+(st.xsheet===d.d?' sel':'')+'" data-r45="day" data-v="'+d.d+'"><b>'+d.d+'</b><span>'+(s==='out'?esc(XSH[v]||XLAB[v]||v):s==='in'?'jelen':'')+'</span></button>';});
  h+='</div></div>';
  h+='<label class="field">Megjegyzés a beosztónak (nem kötelező)<textarea id="xnote" rows="2" maxlength="500">'+esc(st.xnote||'')+'</textarea></label>';
  var c=rCounts();
  h+='<div class="r45bar"><div><b>'+c.jin+' nap jelen · '+c.out+' távol</b><span class="muted">'+(st.xdirty?'Nincs elmentve':(q&&q.at?'Leadva: '+esc(fmt(q.at)):'Még nincs leadva'))+'</span></div><button class="btn" data-x="xsave"'+(st.xbusy?' disabled':'')+'>'+(st.xbusy?'Mentés…':(q?'Mentés':'Leadás'))+'</button></div>';
  if(st.xsheet){var dd=D[st.xsheet-1],cv=X[st.xsheet]||'',isIn=xState(dd,cv)==='in';
    h+='<div class="shbg r45bg" data-r45="close"></div><div class="sheet r45sh" role="dialog"><div class="grab"></div><h3>'+esc(longDate(I.month,st.xsheet).replace(/^\d{4}\. /,''))+'</h3><p class="muted">Hol leszel ezen a napon?</p>'+
      '<div class="xgt">Jelen</div><button class="xchip xin" data-r45="set" data-v="jelen" aria-pressed="'+isIn+'">✓ Jelen vagyok</button>'+
      '<div class="xgt" style="margin-top:10px">Távol – az oka</div><div>'+xLabels().map(function(v){return'<button class="xchip xout" data-r45="set" data-v="'+esc(v)+'" aria-pressed="'+(cv===v)+'">'+esc(XLAB[v]||v)+'</button>';}).join('')+'</div>'+
      '<div class="r45oth"><input id="x45o" maxlength="40" placeholder="Egyéb ok (pl. pihenő, táppénz)" value="'+esc(cv&&cv!=='jelen'&&xLabels().indexOf(cv)<0?cv:'')+'"><button class="btn sec" data-r45="other">Mentés</button></div>'+
      '<div class="actions"><button class="btn" data-r45="close" style="flex:1">Kész</button>'+(cv?'<button class="btn sec" data-r45="set" data-v="">Jelölés törlése</button>':'')+'</div></div>';}
  return h;};
function r45set(d,b){var I=st.I,dd=xDays(I.month)[d-1];st.xd=st.xd||{};
  if(b===''){delete st.xd[d];}else if(b==='jelen'){if(dd.off)st.xd[d]='jelen';else delete st.xd[d];}else st.xd[d]=b;st.xdirty=true;}
/* ---- Beosztásom ---- */
var pvSeg44=pvSeg;pvSeg=function(cur){if(!isRes())return pvSeg44(cur);var v=[['own','Saját'],['otab','Ügyelet+osztály'],['or','Műtő']];
  return'<div class="pvseg" role="tablist">'+v.map(function(x){return'<button data-pv="'+x[0]+'" aria-pressed="'+(st.pubView===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';};
function rOwnMonths(){var a=(st.I.pubMonths||[]).slice();[curMonth(),st.I.month].forEach(function(m){if(m&&a.indexOf(m)<0)a.push(m);});return a.sort();}
var renderPub44=renderPub;
renderPub=function(){if(!isRes()||st.pubView!=='own')return renderPub44();
  var ms=rOwnMonths();if(!st.ownMonth||ms.indexOf(st.ownMonth)<0)st.ownMonth=ms.indexOf(curMonth())>=0?curMonth():ms[ms.length-1];
  var mo=st.ownMonth,i=ms.indexOf(mo),h='<div class="pvhead"><button class="btn sec" data-r45="oprev"'+(i<=0?' disabled':'')+'>‹</button><span class="pmlab">'+esc(mLabel(mo))+'</span><button class="btn sec" data-r45="onext"'+(i>=ms.length-1?' disabled':'')+'>›</button></div>'+pvSeg('own');
  var P=null;if(st.pubMonth===mo&&st.pub)P=st.pub;else if(st.hmP&&st.hmP.m===mo)P=st.hmP.p;else if(st.ownP&&st.ownP.m===mo)P=st.ownP.p;
  else if((st.I.pubMonths||[]).indexOf(mo)>=0){if(!st.ownBusy){st.ownBusy=true;run('getPublished',[mo],function(p){st.ownBusy=false;st.ownP={m:mo,p:p};render();},function(){st.ownBusy=false;st.ownP={m:mo,p:null};render();});}return h+'<div class="card"><p class="muted">Betöltés…</p></div>';}
  var k=mo.split('-'),D=days(mo,P?P.ov:{}),now=new Date(),td=(now.getFullYear()===+k[0]&&now.getMonth()+1===+k[1])?now.getDate():0,rows='';
  D.forEach(function(dd){if(dd.off)return;var seg=rSegOn(rYmd(+k[0],+k[1],dd.d)),pl=P?rPlaceOn(P,dd.d,st.me.name):[],ab=rAbsOn(mo,dd.d);
    var lab=ab?'<span class="pill44 bad">Távol · '+esc(XLAB[ab]||ab)+'</span>':pl.length?pl.map(function(x){return'<span class="pill44">'+esc(x.label)+'</span>';}).join(' '):seg?'<span class="pill44">'+esc(rUnitL(seg.s.unit))+'</span>':'<span class="muted">–</span>';
    rows+='<div class="r45row'+(dd.d===td?' today':'')+'"><b>'+dd.d+'. '+DOW[dd.dow]+(dd.d===td?' <span class="muted">(ma)</span>':'')+'</b><span>'+lab+'</span></div>';});
  h+='<div class="card r45own">'+(rows||'<p class="muted">Nincs munkanap.</p>')+'</div>';
  h+='<p class="hint">A részleg a gyakorlati beosztásodból jön'+(P?', a műtő / osztály a közzétett beosztásból':'')+(st.I.month===mo?'; a távollét a leadott jelenlétedből':'')+'.</p>';
  return h;};
/* ---- Profil ---- */
var renderXProf44=renderXProf;
renderXProf=function(){var S=(st.I&&st.I.segs)||[],p=st.I.profile||{},h='',now=new Date(),ds=rYmd(now.getFullYear(),now.getMonth()+1,now.getDate()),cur=rSegOn(ds);
  if(st.xpedit&&st.I.profile!==st.xpRef)st.xpedit=false;
  if(S.length){var tot=0;S.forEach(function(x){tot+=(new Date(x.t)-new Date(x.f))/864e5+1;});var C=['#5f9bd9','#24306b','#2c7a4b','#b9410e','#7a4bb0','#0e6b78'],U=[];
    h+='<div class="card"><h2>Gyakorlati beosztásom</h2><div class="xtl r45tl">'+S.map(function(x,i){if(U.indexOf(x.unit)<0)U.push(x.unit);var w=Math.max(8,((new Date(x.t)-new Date(x.f))/864e5+1)/tot*100),on=cur&&cur.i===i;return'<div class="'+(on?'on':'')+'" style="flex:'+w+';background:'+C[U.indexOf(x.unit)%C.length]+'" title="'+esc(segL(x.unit))+'">'+esc(on?segL(x.unit)+' · most':segL(x.unit))+'</div>';}).join('')+'</div>';
    if(cur){h+='<div class="r45row"><span><b>Most:</b> '+esc(rUnitL(cur.s.unit))+'</span><span class="muted">'+esc(rHuShort(cur.s.f))+' – '+esc(rHuShort(cur.s.t))+'</span></div>';if(S[cur.i+1])h+='<div class="r45row"><span><b>Következő:</b> '+esc(rUnitL(S[cur.i+1].unit))+'</span><span class="muted">'+esc(rHuShort(S[cur.i+1].f))+'-tól</span></div>';}
    h+='<details class="r45det"><summary>Teljes beosztás</summary><table class="xkv">'+S.map(function(x){return'<tr><th>'+esc(ymdHu(x.f))+' – '+esc(ymdHu(x.t))+'</th><td><b>'+esc(segL(x.unit))+'</b></td></tr>';}).join('')+'</table></details><p class="hint">A havi jelenléti leadásnál a részleg ebből magától kitöltődik.</p></div>';}
  if(st.xpedit)h+=renderXProf44().replace(/^[\s\S]*?(<div class="card"><h2>Saját profil)/,'$1').replace('<div class="actions"><button class="btn" data-x="xprof"','<div class="actions"><button class="btn sec" data-r45="pcancel">Mégse</button><button class="btn" data-x="xprof"');
  else h+='<div class="card"><div class="hmrow"><h2 style="margin:0">Adataim</h2><button class="link" data-r45="pedit">Szerkesztés</button></div>'+[['Név',st.me.name],['E-mail',p.email],['Telefon',p.tel],['Anyaintézet',p.inst],['Kontakt',p.contact]].map(function(r){return'<div class="r45row"><span class="muted">'+r[0]+'</span><span class="r45v">'+(r[1]?esc(r[1]):'<span class="muted">–</span>')+'</span></div>';}).join('')+'<p class="hint">Ezeket az adatokat a klinika beosztói látják; a telefonszámod a beosztás buborékjában a kollégáknak is megjelenik.</p></div>';
  h+='<button class="hmc r45lnk" data-tab="idea"><span class="shic">'+nic('idea')+'</span><b>Fejlesztési javaslat</b>'+nic('chev')+'</button><button class="hmc r45lnk" data-act="lgout"><span class="shic">'+nic('out')+'</span><b>Kilépés</b><span class="muted">'+esc(st.me.name)+'</span></button>';
  return h;};
/* ---- kattintások ---- */
app.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-r45]');if(!t)return;e.preventDefault();e.stopPropagation();var a=t.dataset.r45,v=t.dataset.v;
  if(a==='day'){st.xsheet=+v;render();return;}
  if(a==='close'){st.xsheet=0;render();return;}
  if(a==='set'){r45set(st.xsheet,v);st.xsheet=0;say('');render();return;}
  if(a==='other'){var o=((document.getElementById('x45o')||{}).value||'').trim();if(!o)return;r45set(st.xsheet,o);st.xsheet=0;render();return;}
  if(a==='unitedit'){st.xunitEdit=true;render();return;}
  if(a==='oprev'||a==='onext'){var ms=rOwnMonths(),i=ms.indexOf(st.ownMonth)+(a==='oprev'?-1:1);if(ms[i])st.ownMonth=ms[i];render();return;}
  if(a==='pedit'){st.xpedit=true;st.xpRef=st.I.profile;render();return;}
  if(a==='pcancel'){st.xpedit=false;render();return;}
},true);
var startApp45=startApp;startApp=function(r){var first=!st.started45;st.started45=true;startApp45(r);if(first&&isRes()&&!isApp()){st.pubView='own';}};
