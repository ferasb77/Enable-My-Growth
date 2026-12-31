# Enable My Growth website

Pushing to `main` builds, checks and publishes the site to GitHub Pages (`.github/workflows/deploy.yml`). If a check fails, nothing is published.

## Commands

- `npm ci` installs the locked dependencies
- `npm run build` builds the full site into `dist-deploy/`
- `npm test` checks the built site for broken links, accessibility failures and pages that are too wide (run `npx playwright install chromium` once first)

Preview `dist-deploy/` with any static server. Opening a source `.html` file directly shows it without its header and footer.

## Where things live

- `*.html`: one file per static page
- `partials/header.html`, `partials/footer.html`: the only copy of the header and footer, inserted into every page by the build
- `site-chrome.css`: header, footer, cookie panel, light sections and the text sizes (`--fs-*`) used by the whole site
- `site.js`: mobile menu, email signups and tracked actions
- `analytics.js`: Google Analytics and Microsoft Clarity, loaded only after the visitor accepts
- `src/`: EMG Technology (`tech.html`) and the AutoPaginate pages, built with Next.js
- `archive/`: earlier versions and unused artwork; never published

## Forms

The contact form and email signups go to Formspree. After changing either, send a test and confirm that the email arrives.
