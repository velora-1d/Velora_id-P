import fs from 'node:fs';
import path from 'node:path';

export interface AuditedPage {
  title: string;
  description: string;
  mainHtml: string;
}

const STATIC_DIR = path.resolve(process.cwd(), 'audit/kaffagency/static');

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
}

function rewriteMediaPaths(html: string): string {
  return html
    .replace(/(src|poster)="\/assets\/([^"]+)"/g, (_m, attr: string, file: string) => {
      const decoded = decodeURIComponent(file);
      return `${attr}="/uploads/media/home/${encodeURIComponent(decoded)}"`;
    })
    .replace(/(src|poster)="\/blog\/images\/([^"]+)"/g, (_m, attr: string, file: string) => {
      const decoded = decodeURIComponent(file);
      return `${attr}="/uploads/media/home/${encodeURIComponent(decoded)}"`;
    })
    .replace(/\/cdn-cgi\/l\/email-protection#[a-f0-9]+/gi, 'mailto:business@kaffagency.com')
    .replace(/<span class="__cf_email__"[^>]*>\[email&#160;protected\]<\/span>/gi, 'business@kaffagency.com')
    .replace(/\sdata-discover="true"/g, '')
    .replace(/animation-play-state:\s*paused;?/gi, '');
}

export function loadAuditedPage(staticHtmlFilename: string): AuditedPage {
  const fullPath = path.join(STATIC_DIR, staticHtmlFilename);
  const raw = fs.readFileSync(fullPath, 'utf8');

  const titleMatch = raw.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = raw.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const mainMatch = raw.match(/<main[^>]*>([\s\S]*?)<\/main>/i);

  const title = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : 'Kaff Agency';
  const description = descMatch ? decodeHtmlEntities(descMatch[1].trim()) : '';
  const mainHtml = mainMatch ? rewriteMediaPaths(mainMatch[1]) : '';

  return { title, description, mainHtml };
}
