/* ---------- v59: Leadott jelenlét – kivétel, havi tutor, összes igen nap ---------- */
SZKF.push('adminXresOff','adminXresTut');
function xrU(p){return p.mu||(p.req&&p.req.unit)||p.unit||'';}
function xrSel(X){if(!st.xrs||st.xrs.m!==X.month)st.xrs={m:X.month,s:{}};return st.xrs.s;}
function xrMon(m){return MONTHS[+m.split('-')[1]-1];}
function xrTut(p,R){var u=xrU(p),own=R[u]||[],cur=p.tutor||'',seen={};
  function op(t){seen[t]=1;return'<option value="'+esc(t)+'"'+(t===cur?' selected':'')+'>'+esc(t)+'</option>';}
  var h=own.length?'<optgroup label="'+esc(segL(u))+'">'+own.map(op).join('')+'</optgroup>':'';
  Object.keys(R).forEach(function(k){if(k===u||!R[k].length)return;h+='<optgroup label="'+(own.length?'Más részleg: ':'')+esc(segL(k))+'">'+R[k].map(function(t){return seen[t]?'':op(t);}).join('')+'</optgroup>';});
  if(cur&&!seen[cur])h='<option value="'+esc(cur)+'" selected>'+esc(cur)+'</option>'+h;
  return'<select class="xrt'+(cur?'':' xrno')+'" data-xrt="'+esc(p.name)+'" aria-label="'+esc(p.name)+' havi tutora"><option value="">– válassz –</option>'+h+'</select>';}
aResReq=function(X){var D=days(X.month),P=X.people.filter(function(p){return p.inMonth||p.req;}),U=X.units||[],R=X.ranks||{},S=xrSel(X),mn=xrMon(X.month);
  P.sort(function(a,b){var ua=xrU(a),ub=xrU(b),x=U.indexOf(ua),y=U.indexOf(ub);x=x<0?(ua?98:99):x;y=y<0?(ub?98:99):y;return x-y||ua.localeCompare(ub,'hu')||a.name.localeCompare(b.name,'hu');});
  var O=P.filter(function(p){return p.off;});P=P.filter(function(p){return!p.off;});
  var sent=P.filter(function(p){return p.req;}).length,n=P.filter(function(p){return S[p.name];}).length,nt=P.filter(function(p){return!p.tutor&&(R[xrU(p)]||[]).length;}).length,dis=st.xrb?' disabled':'';
  var h='<div class="bar"><label class="field" style="flex-direction:row;align-items:center;gap:8px">Hónap<select id="xam">'+X.months.slice().reverse().map(function(m){return'<option value="'+m+'"'+(m===X.month?' selected':'')+'>'+mLabel(m)+'</option>';}).join('')+'</select></label><span class="pill'+(sent<P.length?' neu':'')+'">'+sent+' / '+P.length+' leadta</span>'+(nt?'<span class="pill neu">'+nt+' rezidensnek nincs még tutora</span>':'')+'</div>';
  if(n)h+='<div class="xrbar"><b>'+n+' rezidens kijelölve</b><button class="btn" data-xr="off"'+dis+'>Kivétel a '+esc(mn)+'i listából</button><button class="link" data-xr="clr">Kijelölés törlése</button></div>';
  h+='<div class="card"><div class="tablewrap xagrid xrg"><table class="form"><thead><tr><th>Részleg</th><th class="xrn"><label><input type="checkbox" data-xrc="*" aria-label="Mindenki kijelölése"'+(n&&n===P.length?' checked':'')+'>Név</label></th><th>Havi tutor</th><th>Leadva</th>'+D.map(function(d){return'<th class="'+(d.off?'xoff':'')+'">'+d.d+'<br><small>'+DOW[d.dow]+'</small></th>';}).join('')+'<th class="xrs">Összes<br><small>igen nap</small></th></tr></thead><tbody>';
  P.forEach(function(p,i){var q=p.req,u=xrU(p),c=!!S[p.name],s=0,r='';
    D.forEach(function(d){var v=q&&q.days[d.d];if(v&&v!=='jelen')r+='<td class="xout" title="'+esc(v)+'">'+esc(xaShort(v))+'</td>';else if(q&&(!d.off||v==='jelen')){s++;r+='<td class="xin">1</td>';}else r+='<td class="'+(d.off?'xoff':'')+'"></td>';});
    h+='<tr class="'+(c?'xrsel':'')+(i&&xrU(P[i-1])!==u?' xrnew':'')+'"><td>'+esc(u?segL(u):'–')+'</td><td class="xrn"><label><input type="checkbox" data-xrc="'+esc(p.name)+'"'+(c?' checked':'')+'><span><b>'+esc(p.name)+'</b>'+(q&&q.note?'<small title="'+esc(q.note)+'">'+esc(q.note)+'</small>':'')+'</span></label></td><td>'+xrTut(p,R)+'</td><td'+(q?' title="'+esc(fmt(q.at))+'">'+esc(fmt(q.at).replace(/\s*\d{1,2}:\d\d.*$/,'')):'><span class="no-t">még nem</span>')+'</td>'+r+'<td class="xrs">'+(q?'<b>'+s+'</b>':'–')+'</td></tr>';});
  if(!P.length)h+='<tr><td colspan="'+(D.length+5)+'" class="muted">Ebben a hónapban nincs rezidens a listán.</td></tr>';
  h+='</tbody></table></div><div class="legend"><span><i class="xlg in"></i> 1 = jelen van</span>'+Object.keys(AREASON).map(function(k){return'<span><b>'+AREASON[k]+'</b> = '+esc(k)+'</span>';}).join('')+'</div><p class="muted">Ugyanez a táblázatban: „Rezidens jelenlét '+esc(X.month)+'” lap (onnan átmásolható a jelenléti táblázatba). A tutor a választáskor értesítést kap, és a rezidens megjelenik a Ma oldalán.</p></div>';
  if(O.length)h+='<div class="card"><h2>Kivéve a '+esc(mn)+'i listából ('+O.length+')</h2><p class="hint">Csak erre a hónapra szól. A leadott igényük, a részleg-beosztásuk és a tutoruk megmarad, de amíg itt vannak, a tutor nem látja őket erre a hónapra.</p>'+O.map(function(p){return'<div class="xrrow"><span><b>'+esc(p.name)+'</b><small>'+esc(xrU(p)?segL(xrU(p))+' · ':'')+(p.req?'igényt leadott':'nem adott le igényt')+(p.off.by?' · kivette: '+esc(p.off.by):'')+'</small></span><button class="btn sec" data-xr="on" data-v="'+esc(p.name)+'"'+dis+'>Visszatétel</button></div>';}).join('')+'</div>';
  return h;};
function xrOff(names,off){var X=st.XA;if(!X||st.xrb||!names.length)return;st.xrb=true;st.xrq=(st.xrq||0)+1;render();
  run('adminXresOff',[st.pw,{month:X.month,names:names,off:off}],function(r){st.xrb=false;if(st.XA&&st.XA.month===r.month)st.XA=r;st.xrs=null;say(off?names.length+' rezidens kikerült a listából: '+mLabel(r.month)+'.':names[0]+' újra a listán van: '+mLabel(r.month)+'.');render();},
    function(e){st.xrb=false;say(e,true);render();});}
app.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-xr]');if(!b)return;var a=b.dataset.xr;
  if(a==='clr'){st.xrs=null;render();}else if(a==='on')xrOff([b.dataset.v],false);
  else if(a==='off'&&st.XA){var S=xrSel(st.XA);xrOff(st.XA.people.filter(function(p){return S[p.name]&&!p.off;}).map(function(p){return p.name;}),true);}});
app.addEventListener('change',function(e){var t=e.target,X=st.XA;if(!X||!t.dataset)return;
  if(t.dataset.xrc!=null){var S=xrSel(X),v=t.dataset.xrc;if(v==='*')X.people.forEach(function(p){if((p.inMonth||p.req)&&!p.off){if(t.checked)S[p.name]=1;else delete S[p.name];}});else if(t.checked)S[v]=1;else delete S[v];render();return;}
  if(t.dataset.xrt!=null){var p=X.people.filter(function(x){return x.name===t.dataset.xrt;})[0];if(!p)return;var old=p.tutor;p.tutor=t.value;var id=st.xrq=(st.xrq||0)+1;render();
    run('adminXresTut',[st.pw,{month:X.month,name:p.name,tutor:p.tutor}],function(r){if(id===st.xrq&&st.XA&&st.XA.month===r.month)st.XA=r;say(p.name+(p.tutor?' tutora: Dr. '+p.tutor+' ('+mLabel(X.month)+').':': a tutor törölve ('+mLabel(X.month)+').'));render();},
      function(er){p.tutor=old;if(st.XA&&st.XA.month===X.month)st.XA.people.forEach(function(x){if(x.name===p.name)x.tutor=old;});say(er,true);render();});}});
/* a táblázat vízszintes helyzete az újrarajzolás után is megmarad */
var render58=render;render=function(){var g=document.querySelector('.xrg'),x=g?g.scrollLeft:0;render58();if(x){g=document.querySelector('.xrg');if(g)g.scrollLeft=x;}};

