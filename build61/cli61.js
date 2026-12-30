/* ---------- v61: rezidens Ma oldal – mai feladat, tutor, következő feladatok ---------- */
var R61W={OGY:'Gyermekosztály',OTU:'Tumor osztály',OFE:'Felnőtt részleg'},R61L={K7:'KBE VII. műtő',K8:'KBE VIII. műtő',K9:'KBE IX. műtő',GY:'Tűzoltó utca, gyerekműtő',EGY:'Rókus, egynapos műtő',BAR:'Baross utca'};
function r61Key(n){return String(n||'').replace(/^\s*dr\.?\s+/i,'').trim().toLowerCase().replace(/\s+/g,' ');}
rPlaceOn=function(P,d,name){var R=(P&&P.res)||{},out=[],k0=r61Key(name);Object.keys(R).forEach(function(k){var p=k.split('|'),L=R[k]||[];if(+p[0]!==d||!L.some(function(n){return r61Key(n)===k0;}))return;var c=p[1],pl=PL(c);
  out.push({code:c,ward:!!R61W[c],label:R61W[c]?'Osztályos orvos · '+R61W[c]:R61L[c]||(pl?pl.name:c),others:L.filter(function(n){return r61Key(n)!==k0;})});});return out;};
function r61Ops(P,month,d,c){if(R61W[c])return'';var a=c==='BAR'?otBaross(P,month,d).ops:otPlace(P,month,d,c);a=(a||[]).filter(function(x){return x&&x!=='PUFFER';});return a.length?'Operatőr: '+a.map(function(x){return ORL[x]||x;}).join(', '):'';}
function r61NextM(m){var k=m.split('-'),d=new Date(+k[0],+k[1],1);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2);}
function r61Pub(m){if(st.pubMonth===m&&st.pub)return st.pub;if(st.ownP&&st.ownP.m===m)return st.ownP.p;if(st.r61P&&st.r61P.m===m)return st.r61P.p;
  if((st.I.pubMonths||[]).indexOf(m)>=0&&!st.r61B){st.r61B=true;run('getPublished',[m],function(p){st.r61B=false;st.r61P={m:m,p:p};if(st.tab==='home')render();},function(){st.r61B=false;st.r61P={m:m,p:null};});}return null;}
function r61Next(P){var cm=curMonth(),d0=new Date().getDate(),nm=r61NextM(cm),out=[];
  function add(m,Q,from){if(Q)days(m,Q.ov).forEach(function(x){if(x.d<=from||out.length>=4)return;var pl=rPlaceOn(Q,x.d,st.me.name);if(pl.length)out.push({m:m,d:x.d,dow:x.dow,pl:pl});});}
  add(cm,P,d0);if(out.length<4)add(nm,r61Pub(nm),0);return out;}
function r61Tut(){var T=((st.I&&st.I.tutors)||[]).filter(function(x){return x.tutor;}),cm=curMonth(),nm=r61NextM(cm),has=!!rSegOn(rYmd(+cm.slice(0,4),+cm.slice(5),new Date().getDate()));
  var a=T.filter(function(x){return x.m===cm;}),b=T.filter(function(x){return x.m===nm;});if(!a.length&&!b.length&&!has)return'';
  function row(x){return'<div class="trrow"><div><b>Dr. '+esc(x.tutor)+'</b><span class="muted">'+esc(MONTHS[+x.m.slice(5)-1])+' · '+esc(segL(x.unit))+'</span></div></div>';}
  return'<div class="hmc trcard r61t"><div class="hmrow"><b>Tutorom</b><button class="link" data-tab="rprof">Összes</button></div>'+(a.length?a.map(row).join(''):has?'<p class="muted">Erre a hónapra még nincs kijelölt tutorod.</p>':'')+b.map(row).join('')+'</div>';}
function r61NextCard(P){var L=r61Next(P);if(!L.length)return'';
  return'<button class="hmc r61n" data-tab="sched"><div class="hmrow"><b>Következő feladataim</b>'+nic('chev')+'</div>'+L.map(function(x){return'<div class="r45row"><b>'+esc(RMS[+x.m.slice(5)-1])+' '+x.d+'. <span class="muted">'+DOW[x.dow]+'</span></b><span class="r45v">'+x.pl.map(function(p){return esc(p.label);}).join('<br>')+'</span></div>';}).join('')+'</button>';}

