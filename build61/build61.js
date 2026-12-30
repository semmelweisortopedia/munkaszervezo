// node build61.js <alap> <kimenet> : csak a felület változik
const fs=require('fs'),path=require('path'),s=fs.readFileSync(process.argv[2],'utf8');
const k='var INDEX_HTML = ',i=s.lastIndexOf(k);let e=s.indexOf('\n',i);if(e<0)e=s.length;
let h=JSON.parse(s.slice(i+k.length,e).trimEnd().replace(/;$/,''));
function rep(a,b){const n=h.split(a).length-1;if(n!==1)throw new Error(n+' találat: '+a.slice(0,80));h=h.split(a).join(b);}
rep("if(cur&&pl.length)sub.push('Részleg: '+esc(rUnitL(cur.s.unit)));","if(!ab&&P)pl.forEach(function(x){var o=r61Ops(P,cm,d,x.code);if(o)sub.push(esc(o));});if(!pl.length&&!ab&&cur&&P&&dd&&!dd.off&&Object.keys(P.res||{}).some(function(z){return z.indexOf(d+'|')===0;}))sub.push(cur.s.unit==='Gyermek'?'A mai feladataidat a gyerekosztály osztja be':'Ma nincs külön beosztásod');if(cur&&pl.length&&!pl.some(function(x){return x.ward;}))sub.push('Részleg: '+esc(rUnitL(cur.s.unit)));");
rep("(sub.length?'<span class=\"hms\">'+sub.join(' · ')+'</span>':'')+'</button>';\n  if(I.month&&I.open&&I.segUnit","(sub.length?'<span class=\"hms\">'+sub.join(' · ')+'</span>':'')+'</button>';\n  if(!I.wait)h+=r61NextCard(P)+r61Tut();\n  if(I.month&&I.open&&I.segUnit");
rep("/* ---------- v48: Oktatás ---------- */",fs.readFileSync(path.join(__dirname,'cli61.js'),'utf8')+"/* ---------- v48: Oktatás ---------- */");
const c=h.lastIndexOf('.trcard .hmrow{');if(c<0)throw new Error('css');h=h.slice(0,c)+".r61n .r45row{font-size:14px}.r61n .r45row:first-of-type{margin-top:4px}\n"+h.slice(c);
rep("doc.internal.pageSize.getWidth()>200?' (fekvő)'","doc.internal.pageSize.getWidth()>220?' (fekvő)'");
const out=s.slice(0,i)+k+JSON.stringify(h)+';'+s.slice(e);fs.writeFileSync(process.argv[3],out);
console.log('kész',require('crypto').createHash('sha256').update(out).digest('hex'));
