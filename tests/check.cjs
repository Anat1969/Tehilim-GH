// Delivery gate. Usage: node tests/check.cjs [baseUrl]
// Checks: top bar and logo button, cover on one screen, 150 houses, a chapter page, choosing a verse,
// and that a second, clean device sees what the first one saved (cloud, no login).
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:4173';
let fail = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));

  await p.goto(base + '/#/'); await p.waitForTimeout(2500);
  ok(await p.locator('ai-menu .logo').first().isVisible().catch(() => false), 'כפתור הלוגו בסרגל');
  ok(await p.locator('app-cover').count() === 1, 'כריכה משותפת');
  ok(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight * 1.06), 'הכריכה במסך אחד');
  ok(await p.locator('.sky .b').count() === 150, '150 בתים בקו הרקיע');

  await p.goto(base + '/#/open'); await p.waitForTimeout(600);
  ok(await p.locator('h1').isVisible(), 'דף הפתיחה');

  for (const w of [1440, 390]) {
    await p.setViewportSize({ width: w, height: 844 });
    for (const r of ['open', 'city', 'need', 'mine', 'how', 'works', 'sources', 'p/119']) {
      await p.goto(base + '/#/' + r); await p.waitForTimeout(500);
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      ok(sw <= w + 1, `בלי גלילה אופקית: ${r} ברוחב ${w}`);
      ok((await p.locator('main').innerText()).trim().length > 40, `יש תוכן: ${r} ברוחב ${w}`);
    }
  }
  await p.setViewportSize({ width: 1440, height: 900 });

  await p.goto(base + '/#/p/150'); await p.waitForTimeout(1200);
  ok(await p.locator('.psalm .v').count() === 6, 'פרק ק״נ: שישה פסוקים');
  const was = await p.locator('.psalm .v.mine').count();
  // A verse the owner already chose on this chapter is never touched by the test.
  if (!was) { await p.locator('.psalm .v').nth(5).click(); await p.waitForTimeout(2500); }
  ok(await p.locator('.psalm .v.mine').count() === 1, 'בחירת פסוק מסמנת אותו');

  const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p2 = await ctx2.newPage();
  await p2.goto(base + '/#/p/150'); await p2.waitForTimeout(3000);
  ok(await p2.locator('.psalm .v.mine').count() === 1, 'מכשיר שני ונקי רואה את הפסוק שנשמר');

  if (!was) { await p.locator('.psalm .v.mine').click(); await p.waitForTimeout(2000); } // clean up the test mark
  ok(errs.length === 0, 'בלי שגיאות בדף' + (errs[0] ? ': ' + errs[0] : ''));
  await b.close();
  console.log(fail ? `נכשלו ${fail} בדיקות` : 'הכול עבר');
  process.exit(fail ? 1 : 0);
})();
