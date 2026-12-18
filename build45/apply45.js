const fs=require('fs');const src=process.argv[2],out=process.argv[3];
const L=fs.readFileSync(src,'utf8').split('\n');let last=L.length-1;while(!L[last].trim())last--;
if(!L[last].startsWith('var INDEX_HTML = '))throw 'nincs';
let h=JSON.parse(L[last].slice('var INDEX_HTML = '.length).replace(/;\s*$/,''));
function rep(a,b){const n=h.split(a).length-1;if(n!==1)throw new Error('találat '+n+': '+a.slice(0,90));h=h.replace(a,()=>b);}
if(h.indexOf('v44: új elrendezés')<0)throw 'nem v44 alap';
rep("function lab(t){return t[0]==='rreq'?'Igényleadás':t[1];}","function lab(t){return t[0]==='rreq'?(isRes()?'Jelenlét leadása':'Igényleadás'):t[1];}");
rep('</style>\n</head>',fs.readFileSync(__dirname+'/css45.css','utf8')+'</style>\n</head>');
rep("\nif(st.tok)boot();else render();\n})();","\n"+fs.readFileSync(__dirname+'/res45.js','utf8')+"\nif(st.tok)boot();else render();\n})();");
L[last]='var INDEX_HTML = '+JSON.stringify(h)+';';
fs.writeFileSync(out,L.join('\n'));fs.writeFileSync(out.replace(/\.js$/,'.html'),h);console.log('ok',h.length);
