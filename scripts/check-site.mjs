// Checks the built site in dist-deploy/ before release:
// broken links, anchors and assets, then accessibility and layout in a real browser.
import fs from 'fs';
import http from 'http';
import path from 'path';
import { createRequire } from 'module';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const root = path.resolve('dist-deploy');
const problems = [];

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === '_next' ? [] : walk(path.join(dir, e.name))) : [path.join(dir, e.name)]);
const pages = walk(root).filter((f) => f.endsWith('.html'));

function resolve(urlPath) {
  const file = path.join(root, decodeURIComponent(urlPath));
  if (!file.startsWith(root)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  const index = path.join(file, 'index.html');
  return fs.existsSync(index) ? index : null;
}

/* ── Links and assets ── */
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const name = path.relative(root, page);
  if (/<!-- emg:|\{\{year\}\}/.test(html)) problems.push(`${name}: shared header or footer was not inserted`);
  const base = `http://site/${path.dirname(name) === '.' ? '' : `${path.dirname(name)}/`}`;
  for (const [, raw] of html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(raw)) continue;
    if (!raw || raw === '#') { problems.push(`${name}: empty link`); continue; }
    const url = new URL(raw.replaceAll('&amp;', '&'), raw.startsWith('#') ? `http://site/${name}` : base);
    const target = resolve(url.pathname);
    if (!target) { problems.push(`${name}: broken link ${raw}`); continue; }
    if (url.hash && target.endsWith('.html') && !fs.readFileSync(target, 'utf8').includes(`id="${url.hash.slice(1)}"`)) {
      problems.push(`${name}: missing anchor ${raw}`);
    }
  }
}

/* ── Accessibility and layout ── */
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  const file = resolve(new URL(req.url, 'http://site').pathname);
  if (!file) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

for (const width of [1440, 390]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await context.route((url) => url.origin !== origin, (route) => route.abort());
  for (const file of pages) {
    const name = path.relative(root, file).split(path.sep).join('/');
    if (['training.html', 'work.html'].includes(name)) continue; // redirects
    const page = await context.newPage();
    page.on('pageerror', (e) => problems.push(`${name} at ${width}px: script error: ${e.message}`));
    await page.goto(`${origin}/${name}`);
    await page.evaluate(axeSource);
    const { violations, overflow } = await page.evaluate(async () => ({
      violations: (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations
        .map((v) => `${v.id}: ${v.nodes[0].target.join(' ')}`),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }));
    for (const v of violations) problems.push(`${name} at ${width}px: ${v}`);
    if (overflow > 1) problems.push(`${name} at ${width}px: page is ${overflow}px too wide`);
    await page.close();
  }
  await context.close();
}
await browser.close();
server.close();

if (problems.length) {
  console.error(`${problems.length} problem(s) found:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: links, accessibility and layout are clean.`);
