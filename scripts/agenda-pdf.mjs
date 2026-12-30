// PDF аналізу зі сторінки дня. Потрібен Playwright з Chromium (у залежності сайту не входить).
// Запуск: npm run build && node scripts/agenda-pdf.mjs 2026-12-08, потім ще раз npm run build.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const date = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) throw new Error('Вкажіть дату: РРРР-ММ-ДД');
const server = spawn('npx', ['astro', 'preview', '--port', '4399'], { stdio: 'ignore', detached: true });
try {
  const url = `http://localhost:4399/poriadok-dennyi/${date}/`;
  for (let i = 0; i < 40; i++) {
    if (await fetch(url).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const res = await page.goto(url);
  if (!res.ok()) throw new Error(`Немає сторінки ${url}`);
  await page.evaluate(() => document.fonts.ready);
  const path = `public/docs/agenda/analiz-VRU-${date}.pdf`;
  await page.pdf({ path, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log(path);
} finally {
  process.kill(-server.pid);
}
