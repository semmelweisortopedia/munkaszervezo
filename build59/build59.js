// node build59.js <v58 alap> <kimenet>
const fs=require('fs'),path=require('path'),rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
let s=fs.readFileSync(process.argv[2],'utf8');
const sha=require('crypto').createHash('sha256').update(fs.readFileSync(process.argv[2])).digest('hex');
if(!sha.startsWith('bb4848eade8e9b39'))throw new Error('Az alap nem a v58: '+sha);
const k='var INDEX_HTML = ',i=s.lastIndexOf(k);let e=s.indexOf('\n',i);if(e<0)e=s.length;
let srv=s.slice(0,i),h=JSON.parse(s.slice(i+k.length,e).trimEnd().replace(/;$/,'')),tail=s.slice(e);
function rep(a,b){const n=h.split(a).length-1;if(n!==1)throw new Error(n+' találat: '+a.slice(0,80));h=h.split(a).join(b);}
function last(a,b){const j=srv.lastIndexOf(a);if(j<0)throw new Error('nincs: '+a.slice(0,80));srv=srv.slice(0,j)+b+srv.slice(j+a.length);}
/* szerver: mindig az utolsó, érvényes példány */
last('function adminXres(pw, month) {','function adminXres58_(pw, month) {');
last("  xresAll_().forEach(function (o) {\n    var inMonth = xresOverlap_(o, new Date(first), new Date(last));\n    var q = R[o.name]; if (!inMonth && !q) return;","  var OFFM = xoutAll_();\n  xresAll_().forEach(function (o) {\n    var inMonth = xresOverlap_(o, new Date(first), new Date(last));\n    var q = R[o.name]; if ((!inMonth && !q) || OFFM[o.key + '|' + month]) return;");
last("  sh.clear();\n  sh.getRange(1, 1, 1, hdr.length).setValues([dw]);","  sh.clear(); sh.showRows(1, sh.getMaxRows());\n  sh.getRange(1, 1, 1, hdr.length).setValues([dw]);");
last("var L = tutAll_().filter(function (x) { return x.status === 'jóváhagyott' && x.m >= cm && xresKey_(x.tutor) === k; });","var L = tutAll_().filter(function (x) { return x.status === 'jóváhagyott' && x.m >= cm && xresKey_(x.tutor) === k; }), OFFM = L.length ? xoutAll_() : {};\n  L = L.filter(function (x) { return !OFFM[x.key + '|' + x.m]; });");
last("r.tutRes = tutMine_(r.me.name); }","r.isTut = tutIs_(r.me.name); r.tutRes = tutMine_(r.me.name); }");
srv+=rd('srv59.js')+'\n';
/* felület */
rep(".xnm.v,.xoff{color:#d01919",".xnm.v,b.xoff{color:#d01919");rep(".xnm.v,.xnm.v i,.xoff{color:#ff6b6b",".xnm.v,.xnm.v i,b.xoff{color:#ff6b6b");
const c=h.lastIndexOf('.trcard .hmrow{');if(c<0)throw new Error('css');h=h.slice(0,c)+rd('css59.css')+h.slice(c);
rep("var h=renderHome46(),L=trList();if(!L.length)return h;","var h=renderHome46(),L=trList();if(!L.length&&!(st.I&&st.I.isTut&&!isRes()))return h;");
rep("cur.length+' szakorvosjelölt</p>'","cur.length+' rezidens tartozik hozzád</p>'");
rep("Ebben a hónapban nincs hozzád rendelt szakorvosjelölt.</p>'","'+esc(trMon(cm).replace(/^./,function(z){return z.toUpperCase();}))+' · ebben a hónapban nincs hozzád rendelt rezidens.</p>'");
const a="if(nxt.length)c+='<p class=\"trnext\">",b=h.indexOf(a),z=h.indexOf("\n",b);if(b<0||h.indexOf(a,b+5)>=0)throw new Error('trnext');
h=h.slice(0,b)+"if(nxt.length)c+='<p class=\"muted\" style=\"margin-top:12px\">'+esc(trMon(nm).replace(/^./,function(z){return z.toUpperCase();}))+' · '+nxt.length+' rezidens tartozik hozzád</p>'+nxt.map(trRow).join('');"+h.slice(z);
rep("/* ---------- v48: Oktatás ---------- */",rd('cli59.js')+"/* ---------- v48: Oktatás ---------- */");
const out=srv+k+JSON.stringify(h)+';'+tail;fs.writeFileSync(process.argv[3],out);
console.log('kész',require('crypto').createHash('sha256').update(out).digest('hex'));
