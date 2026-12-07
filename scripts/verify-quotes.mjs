// Verbatim check: every quote in src/data/segulot.json must appear, word for word, in the page it cites.
// Usage: node scripts/verify-quotes.mjs      exits 1 when a quote is not found in its source.
import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync('src/data/segulot.json', 'utf8'));
// Footnote markers are dropped, and the comparison ignores spacing, vowels and punctuation.
const norm = (s) => s.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/[֑-ׇ]/g, '')
  .replace(/[^א-ת0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
const pages = new Map();
async function page(url) {
  if (!pages.has(url)) {
    const r = await fetch(url, { headers: { 'User-Agent': 'quote-check/1.0' } });
    pages.set(url, r.ok ? norm(await r.text()) : '');
    if (!r.ok) console.log('לא נפתח:', url, r.status);
  }
  return pages.get(url);
}
let bad = 0, checked = 0;
for (const x of data) {
  const items = [{ q: x.quote, url: x.url }, ...(x.letters ?? []).map((l) => ({ q: l.quote, url: x.url }))];
  for (const { q, url } of items) {
    if (!q || !url) continue;
    checked++;
    const text = await page(encodeURI(decodeURI(url)));
    const body = norm(q.replace(/^תהילים פרק \S+ - /, ''));
    if (!text.includes(body)) { bad++; console.log(`פרק ${x.n}: הציטוט לא נמצא במקור: ${q.slice(0, 60)}`); }
  }
}
console.log(`נבדקו ${checked} ציטוטים, ${bad} לא נמצאו`);
process.exit(bad ? 1 : 0);
