// node applyFest.js <Kód.js> <fest.html> <kimenet.js>  — az utolsó INDEX_HTML </body> elé beilleszti az ünnepi blokkot
const fs=require('fs');const [,,inp,fp,out]=process.argv;
const s=fs.readFileSync(inp,'utf8'),fest=fs.readFileSync(fp,'utf8');
const i=s.lastIndexOf('var INDEX_HTML = ');if(i<0)throw 'nincs INDEX_HTML';
const e=s.indexOf('\n',i);const end=e<0?s.length:e;let line=s.slice(i+17,end);const semi=/;\s*$/.test(line);line=line.replace(/;\s*$/,'');
let h=JSON.parse(line);if(h.includes('v-unnep'))throw 'már benne van';
const b=h.lastIndexOf('</body>');if(b<0)throw 'nincs </body>';
h=h.slice(0,b)+fest+h.slice(b);
fs.writeFileSync(out,s.slice(0,i+17)+JSON.stringify(h)+(semi?';':'')+s.slice(end));
console.log('OK',out,fs.statSync(out).size);
