#!/usr/bin/env node
/**
 * Deterministik visual capture script for Velora-new (T0006).
 * Supports desktop (1440x1000), mobile (390x844), custom viewports,
 * fullPage, section selector crop, scroll positions/frames,
 * prefers-reduced-motion, deterministic clock fixture, and documented masks.
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const VIEWPORT_PRESETS = {
  desktop: { width: 1440, height: 1000 },
  mobile: { width: 390, height: 844 },
  'desktop-1920': { width: 1920, height: 1080 },
  'tablet-landscape': { width: 1440, height: 1080 },
  'tablet-portrait': { width: 1080, height: 1440 },
  'mobile-1080': { width: 1080, height: 2160 },
};

const DEFAULT_CLOCK = '2026-12-12T10:00:00+07:00';

function printHelp() {
  console.log(`Usage: node scripts/clone-capture.mjs [options]

Options:
  --url <url>                 Local URL to capture (e.g. http://localhost:4321/)
  --ref-url <url>             Optional reference URL to capture alongside local
  --route <path>              Route path appended to base URL (e.g. /en/portfolio)
  --out <dir>                 Output directory (default: tasks/verification/captures/default)
  --name <label>              Base filename prefix (default: capture)
  --viewports <list>          Comma-separated presets or WxH (default: desktop,mobile)
  --full-page                 Capture fullPage screenshot
  --selector <css>            Capture cropped element matching CSS selector
  --scroll <list>             Comma-separated Y offsets in px (e.g. 0,600,1200)
  --reduced-motion <mode>     no-preference | reduce | both (default: no-preference)
  --clock <iso>               Deterministic Date fixture (default: ${DEFAULT_CLOCK})
  --freeze-css                Pause infinite CSS animations/transitions for static diff
  --mask <selectors>          Comma-separated CSS selectors to mask (nondeterministic areas)
  --wait <ms>                 Settle wait after load/scroll in ms (default: 400)
  --timeout <ms>              Navigation timeout in ms (default: 30000)
  --executable <path>         Path to Chromium/Chrome executable
  --help                      Show this help message
`);
}

function parseArgs(argv) {
  const opts = {
    url: '',
    refUrl: '',
    route: '',
    out: 'tasks/verification/captures/default',
    name: 'capture',
    viewports: ['desktop', 'mobile'],
    fullPage: false,
    selector: '',
    scroll: [],
    reducedMotion: 'no-preference',
    clock: DEFAULT_CLOCK,
    freezeCss: false,
    mask: [],
    wait: 400,
    timeout: 30000,
    executable: '',
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) {
        throw new Error(`Missing value for ${arg}`);
      }
      i += 1;
      return argv[i];
    };

    switch (arg) {
      case '--help':
      case '-h':
        opts.help = true;
        break;
      case '--url':
        opts.url = next();
        break;
      case '--ref-url':
        opts.refUrl = next();
        break;
      case '--route':
        opts.route = next();
        break;
      case '--out':
        opts.out = next();
        break;
      case '--name':
        opts.name = next();
        break;
      case '--viewports':
        opts.viewports = next().split(',').map((s) => s.trim()).filter(Boolean);
        break;
      case '--full-page':
        opts.fullPage = true;
        break;
      case '--selector':
        opts.selector = next();
        break;
      case '--scroll':
        opts.scroll = next().split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
        break;
      case '--reduced-motion':
        opts.reducedMotion = next();
        break;
      case '--clock':
        opts.clock = next();
        break;
      case '--freeze-css':
        opts.freezeCss = true;
        break;
      case '--mask':
        opts.mask = next().split(',').map((s) => s.trim()).filter(Boolean);
        break;
      case '--wait':
        opts.wait = Number(next());
        break;
      case '--timeout':
        opts.timeout = Number(next());
        break;
      case '--executable':
        opts.executable = next();
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

function resolveViewport(spec) {
  if (VIEWPORT_PRESETS[spec]) {
    return { label: spec, ...VIEWPORT_PRESETS[spec] };
  }
  const match = /^(\d+)x(\d+)$/i.exec(spec);
  if (!match) {
    throw new Error(`Invalid viewport "${spec}". Use preset (${Object.keys(VIEWPORT_PRESETS).join(', ')}) or WxH.`);
  }
  return { label: spec, width: Number(match[1]), height: Number(match[2]) };
}

function findChromiumExecutable(explicitPath) {
  if (explicitPath) {
    if (!fs.existsSync(explicitPath)) {
      throw new Error(`Chromium executable not found at: ${explicitPath}`);
    }
    return explicitPath;
  }
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('No Chromium/Chrome executable found. Pass --executable <path> or set CHROME_PATH.');
}

function joinUrl(base, route) {
  if (!route) return base;
  const cleanBase = base.replace(/\/+$/, '');
  const cleanRoute = route.startsWith('/') ? route : `/${route}`;
  return `${cleanBase}${cleanRoute}`;
}

function buildClockInitScript(isoString) {
  const fixedMs = Date.parse(isoString);
  if (Number.isNaN(fixedMs)) {
    throw new Error(`Invalid --clock ISO date: ${isoString}`);
  }
  return `(() => {
    const fixedTime = ${fixedMs};
    const OrigDate = Date;
    class FixedDate extends OrigDate {
      constructor(...args) {
        if (args.length === 0) {
          super(fixedTime);
        } else {
          super(...args);
        }
      }
      static now() {
        return fixedTime;
      }
    }
    FixedDate.parse = OrigDate.parse;
    FixedDate.UTC = OrigDate.UTC;
    window.Date = FixedDate;
  })();`;
}

async function captureTarget({
  browser,
  targetLabel,
  targetUrl,
  outDir,
  opts,
  viewport,
  motionMode,
}) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    reducedMotion: motionMode,
    deviceScaleFactor: 1,
  });

  if (opts.clock) {
    await context.addInitScript(buildClockInitScript(opts.clock));
  }

  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });
  page.on('requestfailed', (req) => {
    failedRequests.push({ url: req.url(), failure: req.failure()?.errorText || 'failed' });
  });

  await page.goto(targetUrl, { waitUntil: 'load', timeout: opts.timeout });
  await page.evaluate(() => document.fonts?.ready);

  if (opts.freezeCss) {
    await page.addStyleTag({
      content: `*, *::before, *::after {
        animation-play-state: paused !important;
        transition-duration: 0s !important;
      }`,
    });
  }

  await page.waitForTimeout(opts.wait);

  const maskLocators = opts.mask.map((sel) => page.locator(sel));
  const motionSuffix = opts.reducedMotion === 'both' ? `.${motionMode}` : '';
  const scrollPositions = opts.scroll.length > 0 ? opts.scroll : [0];
  const captures = [];

  for (const scrollY of scrollPositions) {
    if (scrollY > 0 || opts.scroll.length > 0) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrollY);
      await page.waitForTimeout(opts.wait);
    }

    const scrollSuffix = opts.scroll.length > 0 ? `.y${scrollY}` : '';
    const baseName = `${opts.name}.${targetLabel}.${viewport.label}${motionSuffix}${scrollSuffix}`;

    if (opts.selector) {
      const target = page.locator(opts.selector).first();
      await target.waitFor({ state: 'visible', timeout: opts.timeout });
      const filePath = path.join(outDir, `${baseName}.section.png`);
      await target.screenshot({
        path: filePath,
        mask: maskLocators,
        animations: opts.freezeCss ? 'disabled' : 'allow',
      });
      captures.push({ kind: 'section', selector: opts.selector, scrollY, file: filePath });
    } else {
      const filePath = path.join(
        outDir,
        `${baseName}.${opts.fullPage ? 'full' : 'viewport'}.png`,
      );
      await page.screenshot({
        path: filePath,
        fullPage: opts.fullPage,
        mask: maskLocators,
        animations: opts.freezeCss ? 'disabled' : 'allow',
      });
      captures.push({
        kind: opts.fullPage ? 'fullPage' : 'viewport',
        scrollY,
        file: filePath,
      });
    }
  }

  const docMetrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    title: document.title,
  }));

  await context.close();

  return {
    targetLabel,
    targetUrl,
    viewport,
    reducedMotion: motionMode,
    docMetrics,
    consoleErrors,
    pageErrors,
    failedRequests,
    captures,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }
  if (!opts.url && !opts.refUrl) {
    throw new Error('Provide at least --url <localUrl> or --ref-url <referenceUrl>. Use --help for usage.');
  }

  const executablePath = findChromiumExecutable(opts.executable);
  const outDir = path.resolve(opts.out);
  fs.mkdirSync(outDir, { recursive: true });

  const viewports = opts.viewports.map(resolveViewport);
  const motionModes = opts.reducedMotion === 'both'
    ? ['no-preference', 'reduce']
    : [opts.reducedMotion];

  const targets = [];
  if (opts.refUrl) {
    targets.push({ label: 'reference', url: joinUrl(opts.refUrl, opts.route) });
  }
  if (opts.url) {
    targets.push({ label: 'local', url: joinUrl(opts.url, opts.route) });
  }

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const results = [];
  try {
    for (const target of targets) {
      for (const viewport of viewports) {
        for (const motionMode of motionModes) {
          const entry = await captureTarget({
            browser,
            targetLabel: target.label,
            targetUrl: target.url,
            outDir,
            opts,
            viewport,
            motionMode,
          });
          results.push(entry);
        }
      }
    }
  } finally {
    await browser.close();
  }

  const metaPath = path.join(outDir, `${opts.name}.capture-meta.json`);
  const meta = {
    generatedAt: new Date().toISOString(),
    executablePath,
    clockFixture: opts.clock,
    freezeCss: opts.freezeCss,
    maskSelectors: opts.mask,
    results,
  };
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log(`Captured ${results.reduce((acc, r) => acc + r.captures.length, 0)} image(s) -> ${outDir}`);
  for (const r of results) {
    const errCount = r.consoleErrors.length + r.pageErrors.length;
    for (const c of r.captures) {
      console.log(
        `  [${r.targetLabel}] ${r.viewport.label} (${r.reducedMotion}) y=${c.scrollY} -> ${path.basename(c.file)} (errors=${errCount})`,
      );
    }
  }
  console.log(`Metadata: ${metaPath}`);
}

main().catch((err) => {
  console.error(`[clone-capture] Error: ${err.message}`);
  process.exit(1);
});
