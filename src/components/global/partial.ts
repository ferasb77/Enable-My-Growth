import fs from 'fs';
import path from 'path';

/* The header and footer live once, in /partials. Static pages receive them in
   scripts/sync-export.mjs; the Next.js pages read the same files here. */
export function readPartial(name: 'header' | 'footer', currentPath?: string) {
  const html = fs
    .readFileSync(path.join(process.cwd(), 'partials', `${name}.html`), 'utf8')
    .replaceAll('{{year}}', String(new Date().getFullYear()));
  return currentPath
    ? html.replace(`href="/${currentPath}" class="v3-nav-tech v3-nav-tech-desktop"`, `href="/${currentPath}" class="v3-nav-tech v3-nav-tech-desktop active" aria-current="page"`)
    : html;
}
