#!/usr/bin/env node
/**
 * Deterministik visual comparison script for Velora-new (T0006).
 * Compares reference vs local PNG screenshots, checks dimensions,
 * computes pixel diff via pixelmatch, and emits diff/overlay PNGs + JSON/MD reports.
 */

import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

function printHelp() {
  console.log(`Usage: node scripts/clone-compare.mjs [options]

Single-pair mode:
  --ref <file>                Reference PNG path
  --local <file>              Local PNG path
  --diff <file>               Output diff PNG path (optional)
  --overlay <file>            Output side-by-side + diff composite PNG (optional)

Batch-directory mode:
  --dir <dir>                 Directory containing <name>.reference.<rest>.png & <name>.local.<rest>.png
  --ref-dir <dir>             Reference PNG directory (matched by basename with --local-dir)
  --local-dir <dir>           Local PNG directory

Comparison & output options:
  --out-dir <dir>             Directory for diff/overlay outputs in batch mode
  --threshold <0..1>          Pixelmatch color sensitivity threshold (default: 0.1)
  --max-mismatch <percent>    Allowed mismatch percentage before failing (default: 1.0)
  --fail-on-mismatch          Exit with code 1 if any pair fails threshold or dimension check
  --json <file>               Write structured JSON report
  --md <file>                 Write structured Markdown report
  --overlay                   Generate composite [ref | local | diff] image in batch mode
  --help                      Show this help message
`);
}

function parseArgs(argv) {
  const opts = {
    ref: '',
    local: '',
    diff: '',
    overlayPath: '',
    overlay: false,
    dir: '',
    refDir: '',
    localDir: '',
    outDir: '',
    threshold: 0.1,
    maxMismatch: 1.0,
    failOnMismatch: false,
    json: '',
    md: '',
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
      case '--ref':
        opts.ref = next();
        break;
      case '--local':
        opts.local = next();
        break;
      case '--diff':
        opts.diff = next();
        break;
      case '--overlay':
        if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) {
          opts.overlayPath = next();
        }
        opts.overlay = true;
        break;
      case '--dir':
        opts.dir = next();
        break;
      case '--ref-dir':
        opts.refDir = next();
        break;
      case '--local-dir':
        opts.localDir = next();
        break;
      case '--out-dir':
        opts.outDir = next();
        break;
      case '--threshold':
        opts.threshold = Number(next());
        break;
      case '--max-mismatch':
        opts.maxMismatch = Number(next());
        break;
      case '--fail-on-mismatch':
        opts.failOnMismatch = true;
        break;
      case '--json':
        opts.json = next();
        break;
      case '--md':
        opts.md = next();
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

function padPngToCanvas(src, width, height) {
  if (src.width === width && src.height === height) {
    return src;
  }
  const padded = new PNG({ width, height, fill: true });
  padded.data.fill(0);
  PNG.bitblt(src, padded, 0, 0, src.width, src.height, 0, 0);
  return padded;
}

function buildComposite(refPng, localPng, diffPng) {
  const w = refPng.width;
  const h = refPng.height;
  const composite = new PNG({ width: w * 3, height: h });
  PNG.bitblt(refPng, composite, 0, 0, w, h, 0, 0);
  PNG.bitblt(localPng, composite, 0, 0, w, h, w, 0);
  PNG.bitblt(diffPng, composite, 0, 0, w, h, w * 2, 0);
  return composite;
}

function comparePair({ refPath, localPath, diffPath, overlayPath, threshold, maxMismatch }) {
  const refPng = PNG.sync.read(fs.readFileSync(refPath));
  const localPng = PNG.sync.read(fs.readFileSync(localPath));

  const dimensionMismatch = refPng.width !== localPng.width || refPng.height !== localPng.height;
  const width = Math.max(refPng.width, localPng.width);
  const height = Math.max(refPng.height, localPng.height);

  const normRef = padPngToCanvas(refPng, width, height);
  const normLocal = padPngToCanvas(localPng, width, height);
  const diffPng = new PNG({ width, height });

  const diffPixels = pixelmatch(normRef.data, normLocal.data, diffPng.data, width, height, {
    threshold,
    includeAA: false,
  });

  const totalPixels = width * height;
  const mismatchPercent = Number(((diffPixels / totalPixels) * 100).toFixed(4));
  const passed = !dimensionMismatch && mismatchPercent <= maxMismatch;

  if (diffPath) {
    fs.mkdirSync(path.dirname(diffPath), { recursive: true });
    fs.writeFileSync(diffPath, PNG.sync.write(diffPng));
  }

  if (overlayPath) {
    fs.mkdirSync(path.dirname(overlayPath), { recursive: true });
    const composite = buildComposite(normRef, normLocal, diffPng);
    fs.writeFileSync(overlayPath, PNG.sync.write(composite));
  }

  return {
    refPath,
    localPath,
    diffPath: diffPath || null,
    overlayPath: overlayPath || null,
    refSize: { width: refPng.width, height: refPng.height },
    localSize: { width: localPng.width, height: localPng.height },
    dimensionMismatch,
    diffPixels,
    totalPixels,
    mismatchPercent,
    passed,
  };
}

function collectPairs(opts) {
  const pairs = [];
  if (opts.ref && opts.local) {
    const outDir = opts.outDir ? path.resolve(opts.outDir) : path.dirname(path.resolve(opts.local));
    const base = path.basename(opts.local, '.png');
    pairs.push({
      refPath: path.resolve(opts.ref),
      localPath: path.resolve(opts.local),
      diffPath: opts.diff ? path.resolve(opts.diff) : path.join(outDir, `${base}.diff.png`),
      overlayPath: opts.overlayPath
        ? path.resolve(opts.overlayPath)
        : (opts.overlay ? path.join(outDir, `${base}.overlay.png`) : ''),
    });
    return pairs;
  }

  if (opts.dir) {
    const dir = path.resolve(opts.dir);
    const outDir = opts.outDir ? path.resolve(opts.outDir) : dir;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.png') && !f.endsWith('.diff.png') && !f.endsWith('.overlay.png'));
    for (const file of files) {
      if (!file.includes('.reference.')) continue;
      const localName = file.replace('.reference.', '.local.');
      if (!files.includes(localName)) continue;
      const diffName = file.replace('.reference.', '.diff.');
      const overlayName = file.replace('.reference.', '.overlay.');
      pairs.push({
        refPath: path.join(dir, file),
        localPath: path.join(dir, localName),
        diffPath: path.join(outDir, diffName),
        overlayPath: opts.overlay ? path.join(outDir, overlayName) : '',
      });
    }
    return pairs;
  }

  if (opts.refDir && opts.localDir) {
    const refDir = path.resolve(opts.refDir);
    const localDir = path.resolve(opts.localDir);
    const outDir = opts.outDir ? path.resolve(opts.outDir) : localDir;
    const refFiles = fs.readdirSync(refDir).filter((f) => f.endsWith('.png'));
    for (const file of refFiles) {
      const localPath = path.join(localDir, file);
      if (!fs.existsSync(localPath)) continue;
      const base = path.basename(file, '.png');
      pairs.push({
        refPath: path.join(refDir, file),
        localPath,
        diffPath: path.join(outDir, `${base}.diff.png`),
        overlayPath: opts.overlay ? path.join(outDir, `${base}.overlay.png`) : '',
      });
    }
    return pairs;
  }

  throw new Error('Provide either (--ref & --local), --dir, or (--ref-dir & --local-dir). Use --help for usage.');
}

function renderMarkdown(report) {
  const lines = [
    '# Visual Comparison Report',
    '',
    `- Generated: \`${report.generatedAt}\``,
    `- Threshold: \`${report.threshold}\` · Max Mismatch: \`${report.maxMismatch}%\``,
    `- Summary: **${report.passedCount}/${report.totalCount} passed**`,
    '',
    '| Pair | Ref Size | Local Size | Diff Pixels | Mismatch % | Status |',
    '|---|---|---|---|---|---|',
  ];

  for (const r of report.results) {
    const name = path.basename(r.localPath);
    const refSize = `${r.refSize.width}×${r.refSize.height}`;
    const localSize = `${r.localSize.width}×${r.localSize.height}`;
    const status = r.passed ? 'PASS' : (r.dimensionMismatch ? 'FAIL (size)' : 'FAIL (diff)');
    lines.push(`| \`${name}\` | ${refSize} | ${localSize} | ${r.diffPixels} | ${r.mismatchPercent}% | ${status} |`);
  }
  lines.push('');
  return lines.join('\n');
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const pairs = collectPairs(opts);
  if (pairs.length === 0) {
    throw new Error('No matching reference/local PNG pairs found.');
  }

  const results = pairs.map((pair) =>
    comparePair({
      ...pair,
      threshold: opts.threshold,
      maxMismatch: opts.maxMismatch,
    }),
  );

  const passedCount = results.filter((r) => r.passed).length;
  const report = {
    generatedAt: new Date().toISOString(),
    threshold: opts.threshold,
    maxMismatch: opts.maxMismatch,
    totalCount: results.length,
    passedCount,
    failedCount: results.length - passedCount,
    results,
  };

  if (opts.json) {
    const jsonPath = path.resolve(opts.json);
    fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
    fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
  }

  if (opts.md) {
    const mdPath = path.resolve(opts.md);
    fs.mkdirSync(path.dirname(mdPath), { recursive: true });
    fs.writeFileSync(mdPath, renderMarkdown(report), 'utf8');
  }

  console.log(`Compared ${results.length} pair(s): ${passedCount} passed, ${results.length - passedCount} failed`);
  for (const r of results) {
    const label = path.basename(r.localPath);
    const sizeNote = r.dimensionMismatch
      ? ` [SIZE MISMATCH ref=${r.refSize.width}x${r.refSize.height} local=${r.localSize.width}x${r.localSize.height}]`
      : '';
    console.log(`  [${r.passed ? 'PASS' : 'FAIL'}] ${label}: ${r.mismatchPercent}% (${r.diffPixels} px)${sizeNote}`);
  }

  if (opts.failOnMismatch && passedCount < results.length) {
    process.exit(1);
  }
}

main();
