const fs=require('fs');const src=process.argv[2],out=process.argv[3];
const L=fs.readFileSync(src,'utf8').split('\n');let last=L.length-1;while(!L[last].trim())last--;
if(!L[last].startsWith('var INDEX_HTML = '))throw 'nincs';
let h=JSON.parse(L[last].slice('var INDEX_HTML = '.length).replace(/;\s*$/,''));
function rep(a,b){const n=h.split(a).length-1;if(n!==1)throw new Error('találat '+n+': '+a.slice(0,90));h=h.replace(a,()=>b);}
// CSS
rep('</style>\n</head>',fs.readFileSync(__dirname+'/css44.css','utf8')+'</style>\n</head>');
// render: fejléc + menü + Ma
rep("st.tabList=tabs;\n","tabs=navTabs(tabs);st.tabList=tabs;h=hdr44();\n");
{const a="  h+='<nav class=\"navband\">",i=h.indexOf(a);if(i<0||h.indexOf(a,i+1)>=0)throw 'navband';const j=h.indexOf("</div></nav>';\n",i);if(j<0)throw 'navend';h=h.slice(0,i)+"  h+=navHtml(tabs);\n"+h.slice(j+"</div></nav>';\n".length);}
rep("if(st.tab==='rapp')h+=renderXApp();","if(st.tab==='home')h+=renderHome();else if(st.tab==='rapp')h+=renderXApp();");
rep("app.className='app'+((st.tab==='rapp'||","app.className='app'+((st.tab==='home'||st.tab==='rapp'||");
// Beosztás fejléc
rep(`h+='<div class="bar"><label class="field" style="flex-direction:row;align-items:center;gap:8px">Hónap<select id="pubm">'+I.pubMonths.slice().reverse().map(function(m){return'<option value="'+m+'"'+(m===st.pubMonth?' selected':'')+'>'+mLabel(m)+'</option>';}).join('')+'</select></label>';`,`h+=pvHead();`);
rep(`h+='<span class="seg" style="flex-wrap:wrap">'+[['otab','Ügyelet+osztály'],['or','Műtő'],['person','Személy'],['grid','Táblázat'],['who','Ki hol van'],['day','Nap'],['month','Hónap']].filter(function(x){return PV_HIDDEN.indexOf(x[0])<0&&(!isRes()||x[0]==='otab'||x[0]==='or');}).map(function(x){return'<button data-pv="'+x[0]+'" aria-pressed="'+(st.pubView===x[0])+'">'+x[1]+'</button>';}).join('')+'</span></div>';`,`h+=pvSeg('');`);
// Admin alnavigáció
const seg=`h+='<div class="seg" style="align-self:flex-start;flex-wrap:wrap;border-radius:12px">'+at.map(function(x){return'<button data-at="'+x[0]+'" aria-pressed="'+(st.atab===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';`;
rep(seg,`if(agOf(st.agrp))h+=agSubnav(at);else `+seg);
rep("var h=renderAdmin0();if(keep){I.list=keep;I.fresh=kf;}return sel+h;}","var h=renderAdmin0();if(keep){I.list=keep;I.fresh=kf;}return(st.agrp?'':sel)+h;}");
rep("return sel+aRes();};","return(st.agrp?'':sel)+aRes();};");
// új kód a végére
rep("\n\nif(st.tok)boot();else render();\n})();","\n"+fs.readFileSync(__dirname+'/nav44.js','utf8')+"\nif(st.tok)boot();else render();\n})();");
L[last]='var INDEX_HTML = '+JSON.stringify(h)+';';
fs.writeFileSync(out,L.join('\n'));fs.writeFileSync(out.replace(/\.js$/,'.html'),h);console.log('ok',h.length);
