// Builds src/data/psalms.json from Sefaria API responses (Miqra according to the Masorah, CC-BY-SA).
// Usage: node scripts/build-psalms.mjs <dir with 1.json..150.json>   (fetches from the API when no dir is given)
import fs from 'node:fs';
const dir = process.argv[2];
const clean = (s) => s
  .replace(/<span class="mam-kq-k">.*?<\/span>/g, '')        // drop ketiv, keep qere
  .replace(/<span class="mam-spi-(pe|samekh|invnun)">.*?<\/span>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&thinsp;|&nbsp;/g, ' ')
  .replace(/\{[^}]*\}/g, '')
  .replace(/[\[\]()]/g, '')
  .replace(/[֑-ֽ֯͏‍]/g, '')             // cantillation, meteg, joiners
  .replace(/׀/g, ' ')                                        // paseq
  .replace(/\s+/g, ' ').replace(/\s+׃/g, '׃').trim();
const out = [];
for (let n = 1; n <= 150; n++) {
  const d = dir
    ? JSON.parse(fs.readFileSync(`${dir}/${n}.json`, 'utf8'))
    : await (await fetch(`https://www.sefaria.org/api/texts/Psalms.${n}?context=0&commentary=0`)).json();
  out.push(d.he.map(clean));
}
fs.writeFileSync('src/data/psalms.json', JSON.stringify(out));
console.log('chapters', out.length, 'verses', out.flat().length);
