import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const root = new URL('.', import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const results = [];
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://127.0.0.1:4329/en/portfolio', { waitUntil: 'networkidle' });
    const filters = page.locator('main div[role="group"] button');
    if (await filters.count() > 1) {
      await filters.nth(1).click();
      await page.screenshot({ path: root + `portfolio-filter-${width}.png`, fullPage: true });
      await filters.first().click();
    }
    const triggers = page.locator('main button').filter({ has: page.locator('img') });
    let opened = false;
    for (let i = 0; i < await triggers.count(); i++) {
      if (!await triggers.nth(i).isVisible()) continue;
      await triggers.nth(i).click();
      opened = await page.locator('[data-portfolio-lightbox]').isVisible();
      if (opened) break;
    }
    if (opened) {
      await page.screenshot({ path: root + `portfolio-modal-${width}.png` });
      await page.keyboard.press('Escape');
    }
    results.push({ width, filters: await filters.count(), modalOpened: opened });
    await page.close();
  }
  fs.writeFileSync(root + 'state-baseline.json', JSON.stringify(results, null, 2));
  console.log(results);
} finally { await browser.close(); }
