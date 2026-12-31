import fs from 'fs';
import path from 'path';

const outDir = path.resolve('out');
const rootDir = path.resolve('.');
const deployDir = path.resolve('dist-deploy');

// 1. Clean and prepare dist-deploy directory
if (fs.existsSync(deployDir)) {
  fs.rmSync(deployDir, { recursive: true, force: true });
}
fs.mkdirSync(deployDir, { recursive: true });

// 2. Files to include in clean production deployment
const staticExtensions = ['.html', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.pdf', '.xml', '.txt', '.webmanifest'];
const specificFiles = ['CNAME', 'style.css', 'site-v3.css', 'site-chrome.css', 'analytics.js', 'effects.js', 'site.js'];

// Insert the shared header and footer (partials/) into every static page.
const year = String(new Date().getFullYear());
const header = fs.readFileSync(path.join(rootDir, 'partials', 'header.html'), 'utf8').replaceAll('{{year}}', year);
const footer = fs.readFileSync(path.join(rootDir, 'partials', 'footer.html'), 'utf8').replaceAll('{{year}}', year);

function renderPage(name, html) {
  const current = name.startsWith('essay-') ? 'ideas.html' : name;
  const activeHeader = header.replace(`<li><a href="/${current}">`, `<li><a href="/${current}" class="active" aria-current="page">`);
  return html.replace('<!-- emg:header -->', () => activeHeader).replace('<!-- emg:footer -->', () => footer);
}

for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
  if (!entry.isFile() || /^tech.*\.html$/.test(entry.name)) continue;
  const ext = path.extname(entry.name).toLowerCase();
  if (!staticExtensions.includes(ext) && !specificFiles.includes(entry.name)) continue;
  const source = path.join(rootDir, entry.name);
  const target = path.join(deployDir, entry.name);
  if (ext === '.html') fs.writeFileSync(target, renderPage(entry.name, fs.readFileSync(source, 'utf8')));
  else fs.copyFileSync(source, target);
}

// 3. Copy Next.js pre-rendered tech.html (from out/index.html)
const srcHtml = path.join(outDir, 'index.html');
const destHtml = path.join(deployDir, 'tech.html');

if (fs.existsSync(srcHtml)) {
  fs.copyFileSync(srcHtml, destHtml);
  console.log('✓ Successfully copied tech.html to clean deploy directory');
} else {
  console.error('✗ out/index.html not found!');
  process.exit(1);
}

// 3a. Publish AutoPaginate at extensionless directory routes for Chrome Web Store URLs.
const exportedRoutes = [
  { name: 'autopaginate', source: path.join(outDir, 'autopaginate.html') },
  { name: 'autopaginate/support', source: path.join(outDir, 'autopaginate', 'support.html') },
  { name: 'autopaginate/privacy', source: path.join(outDir, 'autopaginate', 'privacy.html') },
  { name: 'autopaginate/pricing', source: path.join(outDir, 'autopaginate', 'pricing.html') },
  { name: 'autopaginate/checkout/success', source: path.join(outDir, 'autopaginate', 'checkout', 'success.html') },
];

for (const route of exportedRoutes) {
  if (!fs.existsSync(route.source)) {
    console.error(`✗ Exported route not found: ${route.source}`);
    process.exit(1);
  }
  const routeDir = path.join(deployDir, route.name);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.copyFileSync(route.source, path.join(routeDir, 'index.html'));
  console.log(`✓ Published extensionless route /${route.name}`);
}

// 4. Copy _next asset directory
const srcNext = path.join(outDir, '_next');
const destNext = path.join(deployDir, '_next');

if (fs.existsSync(srcNext)) {
  fs.cpSync(srcNext, destNext, { recursive: true, force: true });
  console.log('✓ Successfully copied _next assets to clean deploy directory');
} else {
  console.error('✗ out/_next not found!');
  process.exit(1);
}

// 5. Copy public assets emitted by the Next.js static export.
const srcAssets = path.join(outDir, 'assets');
const destAssets = path.join(deployDir, 'assets');
if (fs.existsSync(srcAssets)) {
  fs.cpSync(srcAssets, destAssets, { recursive: true, force: true });
  console.log('✓ Successfully copied public assets to clean deploy directory');
} else {
  console.error('✗ out/assets not found!');
  process.exit(1);
}

console.log('✓ Clean deployment bundle assembled in dist-deploy/');
