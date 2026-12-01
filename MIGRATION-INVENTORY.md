# Enable My Growth — Migration Inventory

Phase 0 output of the repositioning plan. Generated 2026-12-01 from the repository, not the live site.
Merge the Codex audit findings into this file rather than keeping two lists.

## Positioning decisions so far

| # | Decision | Answer |
| --- | --- | --- |
| D1 | Voice | **Founder-led practice.** First person and "Feras" stay. The repositioning is about leading with training, not removing the founder. |
| D2 | Nav labels | **Assumed, pending confirmation:** Capabilities · How I Work · About · Insights, CTA "Discuss a Program", small "EMG Technology ↗" link. |
| D3 | Capabilities vs Programs | **One page.** `capabilities.html` holds the six areas, each with its programs, plus the Hogan workshops. |
| D4 | AutoPaginate and Technology | **All technology on tech.enablemygrowth.com**, AutoPaginate included, presented together on the tech site. |
| D5 | Publishable proof | **All client names and logos may be published.** Needed from Feras: client list, logo files (SVG/PNG), credentials held. |
| D6 | Speaking and Books | **Keynote page.** Rebuild `speaking.html` to promote Feras as a keynote speaker. Books and Conditions Before Conviction stay live, linked from About and Insights. |

## Public pages (deployed by `scripts/sync-export.mjs`)

Inbound = number of other pages linking to it. Nav source: `nav.js` (shared), `inline` (hard-coded in the page), `Next` (GlobalNav.tsx).

| URL | Nav source | Primary nav | Footer | Sitemap | Inbound | Proposed role | Action | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `index.html` | inline | yes | — | 1.0 | 5 | Homepage, training-first | Rebuild hero and section order | 4 |
| `training.html` | inline | yes (Workshops) | yes | 0.9 | 4 | Capabilities (one page, D3) | Content moves to `capabilities.html`; redirect stub here | 4 |
| `work.html` | nav.js | yes (Services) | yes | 0.9 | 6 | How I Work | Rework; `work-v2.html` is the frozen draft | 4 |
| `about.html` | nav.js | yes | yes | 0.8 | 6 | Founder + practice credibility | Add proof, book, speaking | 4 |
| `contact.html` | nav.js | CTA | yes | 0.8 | 21 | Discuss a Program | Add program fields, keep Formspree | 4 |
| `philosophy.html` | inline | yes | yes | 0.9 | 4 | Thinking behind the approach | Out of primary nav; link from How I Work | 5 |
| `ideas.html` | inline (own `emg-nav`) | yes | yes | 0.9 | 15 | Insights library | Last nav item or footer | 5 |
| `essay-*.html` (8) | nav.js | — | — | 0.8 | 2–4 each | Insights articles | Keep | 5 |
| `conditions-before-conviction.html` | nav.js | — | yes | 0.95 | 8 | Founder authorship | Link from About / Insights; lower priority | 5 |
| `books.html` | nav.js | — | yes | 0.7 | 1 | Founder authorship | Link from About | 5 |
| `speaking.html` | nav.js | — | inline footer only | 0.8 | 5 | Keynote speaker page (D6) | Rebuild; add to footer and About | 4 |
| `tech.html` | Next | yes | yes | 0.95 | 9 | EMG Technology | Move to subdomain | 6 |
| `capability-os.html` | nav.js | via Tech | yes | 0.9 | 5 | EMG Technology | Move to subdomain | 6 |
| `ai-thinking-studio.html` | nav.js | via Tech | yes | 0.9 | 5 | EMG Technology | Move to subdomain | 6 |
| `contextual.html` | nav.js | via Tech | yes | 0.9 | 5 | EMG Technology | Move to subdomain | 6 |
| `phys-valid.html` | nav.js | via Tech | yes | 0.9 | 5 | EMG Technology | Move to subdomain | 6 |
| `/autopaginate/` + `/support`, `/privacy`, `/pricing`, `/checkout/success` | Next | — | — | not listed | Chrome Web Store | EMG Technology (D4) | Move to subdomain; redirect stubs until store listing changes | 6 |
| `privacy.html`, `terms.html` | nav.js | — | yes | 0.3 | 4–5 | Legal | Keep; titles say "Feras Banna" | — |
| `404.html` | nav.js | — | — | — | — | Utility | Update links after nav change | 3 |

## Navigation and footer variants (consolidate in Phase 3)

| Variant | Where | Notes |
| --- | --- | --- |
| `nav.js` nav + footer | about, contact, work, speaking, books, essays, tech product pages, legal, 404 | Footer: Explore / Tech & Platforms / Engage / More |
| Inline `#site-nav` | index, training, philosophy | Same links as nav.js; differs only in active state |
| Inline `.emg-nav` | ideas | Separate markup and class names |
| Inline `.emg-footer` | index, training, philosophy, ideas | Identical across the four; links include speaking.html, unlike nav.js footer |
| `GlobalNav.tsx` / `GlobalFooter.tsx` | tech.html (Next.js) | Third copy of the same link list |

## Non-page files

| File | Status | Action |
| --- | --- | --- |
| `article screenshot.png`, `webpage screenshot.png`, `Feras Banna Profile Pic.jpg` | Not linked anywhere; were being published | Excluded from deploy (done, 2026-12-01) |
| `feras-banna-capability-statement.pdf` | Not linked from any page; still published | Keep published until confirmed it isn't shared externally |
| `enable-my-growth-capability-statement.pdf` | Linked from training | Review content in Phase 1 |
| `home-v2.html`, `philosophy-v2.html`, `training-v2.html` | Byte-identical to live pages | Safe to delete (not deployed) |
| `ideas-v2.html` | Older than live `ideas.html` (series anchors differ) | Safe to delete (not deployed) |
| `work-v2.html` | Frozen Services redesign | Keep as reference for Phase 4 |
| `tech-v2.html`, `tech-hero-lab.html`, `tech-hero-3d.html` | Prototypes, not deployed | Move with tech repo in Phase 6 |

## Sitemap issues

- Book (0.95) and Tech (0.95) outrank Training (0.9). Reverse in Phase 5.
- AutoPaginate routes absent.
- `speaking.html` listed but missing from the `nav.js` footer.
