// Screenshots of every main page at 1440 and 390, for the art-director gate. Usage: node tests/shot.cjs [baseUrl] [routes...]
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:4173';
const routes = process.argv.length > 3 ? process.argv.slice(3) : ['', 'open', 'city', 'need', 'p/23', 'mine', 'how', 'works', 'sources'];
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    for (const r of routes) {
      await p.goto(`${base}/#/${r}`); await p.reload(); await p.waitForTimeout(1800);
      const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight }));
      await p.screenshot({ path: `tests/shots/${(r || 'cover').replace('/', '-')}-${w}.png` });
      console.log(w, r || 'cover', 'scrollW', m.sw, 'ratio', (m.sh / h).toFixed(2));
    }
    await p.close();
  }
  await b.close();
})();
