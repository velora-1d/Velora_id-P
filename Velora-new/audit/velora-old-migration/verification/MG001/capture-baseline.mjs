import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
const output = path.dirname(new URL(import.meta.url).pathname);
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const records = [];
try {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, reducedMotion: 'no-preference', locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const route of ['/', '/en', '/jasa-kelola-sosial-media', '/en/social-media-management', '/portfolio', '/en/portfolio', '/blog', '/tentang-kami', '/kontak']) {
      const response = await page.goto('http://127.0.0.1:4329' + route, { waitUntil: 'networkidle', timeout: 30000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(650);
      const slug = route.replace(/^\/$/, 'home').replaceAll('/', '_');
      const prefix = `${slug}-${viewport.width}`;
      await page.screenshot({ path: path.join(output, prefix + '.png'), fullPage: true });
      const metrics = await page.evaluate(() => ({
        title: document.title, width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        headings: [...document.querySelectorAll('main h1,main h2')].map(e => e.textContent.trim()),
        sections: [...document.querySelectorAll('main section')].map(e => ({ heading: e.querySelector('h1,h2')?.textContent.trim(), height: e.getBoundingClientRect().height })),
        header: document.querySelector('header')?.getBoundingClientRect().toJSON(),
      }));
      records.push({ route, viewport, status: response.status(), metrics, errors: [...errors] });
      if (route !== '/') continue;
      const hero = await page.locator('main section').first().boundingBox();
      for (const frame of [0, 100, 180, 270, 350, 430, 449]) {
        await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), hero.y + frame / 449 * (hero.height - viewport.height));
        await page.waitForTimeout(800);
        await page.screenshot({ path: path.join(output, `hero-${viewport.width}-${frame}.png`) });
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(650);
      if (viewport.width < 700) await page.getByRole('button', { name: 'Buka menu', exact: true }).click();
      else await page.getByRole('button', { name: 'Services', exact: true }).hover();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(output, `navigation-${viewport.width}.png`) });
    }
    await context.close();
  }
  fs.writeFileSync(path.join(output, 'browser-baseline.json'), JSON.stringify({ date: '2026-12-13', browser: browser.version(), records, limitations: ['Snapshots capture existing manual new design, not a new external reference.', 'Animated media and clock are not frozen; geometry and motion checkpoints supplement fullpage pixels.'] }, null, 2));
  console.log(`Saved ${records.length} route/viewport captures and hero/navigation states.`);
} finally { await browser.close(); }
