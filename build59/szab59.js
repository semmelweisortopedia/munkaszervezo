// node szab59.js <SZAKKEPZES_SZABALYOK.md>  - helyben frissíti
const fs=require('fs'),f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(s.includes('### Leadott jelenlét: kivétel'))throw new Error('már frissítve');
s=s.replace(/^Állapot: .*$/m,'Állapot: 2026. december 29., v59');
const a='## 8. Adatok';if(s.split(a).length!==2)throw new Error('nem 1 találat: '+a);
s=s.replace(a,()=>`### Leadott jelenlét: kivétel, havi tutor, összes igen nap
- A Szakképzés, „Leadott jelenlét” táblázatban Maysam doktor, a szakképzési postafiók és Imre a nevek előtti jelölőnégyzettel **egy hónapra kivehet** rezidenseket a listából (pl. gerincsebészeti gyakorlat), és bármikor visszateheti őket. A leadott igény, a részleg-beosztás és a tutor megmarad. A kivett rezidens nem számít a „leadta” számlálóba, és arra a hónapra a tutora sem látja.
- A név után **havi tutor** választható: elöl a saját részleg tutorai, utánuk a többi részlegé, részlegenként csoportosítva (forrás: Tutor-rangsor a Beállításokban). A választás csak azt a hónapot érinti, a rezidens profiljában is megjelenik, és az új tutor értesítést kap.
- A sor végén az **összes igen nap** látszik, a kért hétvégi jelenléttel együtt.
- Minden tutor **Ma oldalán** látszik, kik tartoznak hozzá a folyó hónapban, és kik a legközelebbi hónapban, amelyre már van rezidense.
- A kivételek a „Rezidens hónap-kivételek” lapon, a tutorok a „Rezidens tutorok” lapon vannak.

`+a);
s=s.trimEnd()+'\n| 2026-12-29 | Leadott jelenlét: rezidens kivétele egy hónapból, havi tutor választása, összes igen nap; tutorok rezidensei a Ma oldalon. |\n';
fs.writeFileSync(f,s);console.log('szabályfájl kész');
