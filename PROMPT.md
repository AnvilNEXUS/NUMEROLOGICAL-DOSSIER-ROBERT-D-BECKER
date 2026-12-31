# PROMPT — Project Specification & Architectural Decision Record

> **Purpose:** Clean historical record of the original brief, iterative refinements, GitHub Pages zero-build hosting constraints, and a ready-to-paste Subject-Swap Prompt for generating a new subject's dossier from this Master Static Template.

---

## 1. Original Prompt & Core Intent

- **Goal:** Build a complete, production-grade, interactive bilingual (**English / Vietnamese**) web application titled *"The Illuminated Numerological Dossier & Life Compass"* backed strictly by an audited Modern Pythagorean (Hans Decoz, Matthew Oliver Goodwin, David A. Phillips) and Chaldean (Cheiro, Linda Goodman) numerological report (plus optional Lo Shu / Eight Mansions Kua Feng Shui & Sino-Vietnamese etymology) and a curated scholarship glossary.
- **Mathematical Integrity:** Treat the attached audited report as the single mathematical source of truth—never hallucinate, round away, or silently alter compound numbers, Master Numbers, Karmic Debts, or methodological differences (e.g., Horizontal vs. Component Life Path reduction; Cultural vs. Literal letter transit mapping).
- **Target Audience & Tone:** Designed as a deeply personal, dignified heirloom keepsake—warm, serene, contemplative, and analytical ("Illuminated Manuscript meets Modern Analytical Studio"). High readability for mature readers with crisp hierarchy, generous spacing, and zero generic "dashboard" or "mystical neon" clichés.
- **Visual Direction:**
  - **Sunlit Vellum (Light Default):** Warm antique parchment (`#F4E7CC` / `#F6EBD4` / `#FBF5E8`) with subtle inline-SVG `feTurbulence` paper grain and editorial ink accents (Antique Gold, Deep Jade, Indigo, Terracotta).
  - **Candlelit Obsidian (Dark Mode):** Warm charcoal obsidian (`#17130F` / `#231C16`) with illuminated gold and ivory typography.
  - **Typography:** Pinned Google Fonts (`Playfair Display` for display headings, `Be Vietnam Pro` for body text with full Vietnamese diacritics, `JetBrains Mono` for formulas and tabular numbers).
- **Deliverable Format:** Pure zero-build static HTML/CSS/vanilla JS web application with custom inline SVG charts/diagrams (zero external chart CDNs, zero bundler required), 3D bilingual flip cards, interactive calculators, `.ics` calendar export, searchable glossary, calculation audit drawer, and `localStorage` journal persistence with JSON backup/restore.

---

## 2. Iterative Refinements Log

1. **Initial Full Dossier Build:**
   - Implemented the complete bilingual Sunlit Vellum & Candlelit Obsidian design system (`css/styles.css`), real-time date/Essence/ICS engine (`js/engine.js`), custom inline SVG visualizations (`js/visuals.js`), 28-term bilingual scholarship glossary (`js/glossary.js`), and interactive controller (`js/app.js`).
   - Added 3D EN/VI card flip physics with global staggered wave flip, Calculation Audit slide-over drawer, Searchable Glossary drawer, Master Voltage Dial, 3×3 Pythagorean Grid with vector arrows, Lifespan Multi-Lane Timeline with age scrubber, Real-Time Cosmic Calendar, Chaldean Comparison Matrix, and Playbook Journal with JSON Export/Import and `@media print` heirloom styles.
2. **Conversion to Individual Hash-Routed Pages:**
   - Replaced the single-page vertical scroll layout with **9 dedicated individual pages** (`#overview`, `#blueprint`, `#name-shift`, `#grid`, `#karmic-masters`, `#timeline`, `#calendar`, `#chaldean`, `#playbook`) for a focused book/folio reading experience.
   - Added an **8-chapter Folio Directory** on the Overview cover page and a **Previous / Page X of 9 / Next** chapter pagination bar at the bottom of every page, updating reading progress by chapter index (`1/9` to `9/9`) while keeping `@media print` printing all 9 chapters cleanly.
3. **Hover-Aware Auto-Dismissing Popovers & Optional Enrichment Panels:**
   - Enhanced floating glossary term popovers (`#term-popover`) to fade out and dismiss automatically after `3000ms` (`3500ms` on touch/tap) via `.is-fading`, pausing dismissal whenever the pointer hovers over either the popover or its `.term-link` anchor.
   - Added four optional subject-driven enrichment panels that render automatically when present in `REPORT_DATA` and omit gracefully when absent: **Sino-Vietnamese Etymology**, **5-Signature Identity Comparator**, **Lo Shu Magic Square & Eight Mansions Kua Compass**, and **Trajectory Age Digits**.
4. **Master Static Template Refactor (Zero-Build GitHub Pages Architecture):**
   - Split monolithic `js/data.js` into two standalone deferred static files loaded from `index.html` with relative `./` paths and `.nojekyll` at the repository root:
     - `js/report-data.js` (**SWAPPABLE**) — strictly `window.REPORT_DATA`, the single file replaced when generating a dossier for a new subject.
     - `js/ui-strings.js` (**LOCKED**) — strictly `window.UI_STRINGS`, `document.title` / `<meta>` sync, and `dossier:data-ready` event dispatch.
   - Refactored `renderLoShuGridSVG` and `renderKuaCompassSVG` in `js/visuals.js` (and the Lo Shu panel in `js/app.js`) to be 100% data-driven from `REPORT_DATA.grid.loShu` with zero hardcoded Kua or plane labels, and graceful omission when `grid.loShu` is absent.
   - Added zero-dependency Node validation script `scripts/validate-dossier.mjs` wired to `npm run lint` to syntax-check all `js/*.js` files (`node --check`) and verify `window.REPORT_DATA` structural, mathematical, `auditId`, and `data-term` integrity.
   - Cleaned out previous subject attachments under `public/assets/` so future remixes stay lightweight and subject-clean.

---

## 3. Technical & Hosting Constraints

- **Zero-Build GitHub Pages Deployment:** Deploy directly via **GitHub Pages → Deploy from a branch → root** with `.nojekyll` present and relative `./` paths (`./css/styles.css`, `./js/*.js`). No React, TypeScript, Tailwind, bundler, or CI build workflow is required.
- **Hash-Based Routing:** Uses `#overview` through `#playbook` so direct links, back/forward navigation, and page refreshes never return HTTP 404 on static hosts or subdirectory URLs (`https://username.github.io/repo-name/`).
- **Zero Backend & Zero Secrets:** No Node.js runtime backend, no `/api/*` endpoints, no API keys, and no external database dependencies.
- **Offline-Resilient Native Visuals:** All 10 charts/diagrams, parchment grain, and icons are native inline SVG/CSS; the only external network asset is Google Fonts (`Playfair Display`, `Be Vietnam Pro`, `JetBrains Mono`) with graceful system font fallbacks.
- **Client-Side Persistence Only:** Theme, language, calculation method, playbook checklists, and private journal reflections persist exclusively in browser `localStorage` under a subject-specific `meta.storageKey`, paired with manual JSON Export and Import.
- **Bilingual Parity (EN / VI):** Every narrative, label, SVG annotation, glossary entry, and `.ics` event supports full English and Vietnamese (with complete diacritic rendering via `Be Vietnam Pro`).
- **Zero-Dependency Validation:** `npm run lint` executes `node scripts/validate-dossier.mjs` using only built-in Node modules (`fs`, `path`, `vm`, `child_process`) to guarantee valid JS syntax and complete `window.REPORT_DATA` integrity before pushing to GitHub Pages.

---

## 4. Ready-to-Use Subject-Swap Prompt

Copy and paste the prompt below into a fresh AI Studio session (alongside your new subject's audited numerological report attachment) to generate a complete dossier using this Master Static Template:

```text
Read `BLUEPRINT.md` first, then generate a complete bilingual (English / Vietnamese) Illuminated Numerological Dossier for the new subject in the attached report file by replacing ONLY `js/report-data.js` (and optionally the static fallback SEO `<title>` / `<meta>` tags in `index.html`).

NEW SUBJECT BRIEF:
- Full Birth Name (unaccented UPPERCASE): [e.g., NGUYEN MINH AN]
- Daily Operating Name (unaccented UPPERCASE): [e.g., MINA NGUYEN]
- Birth Date (YYYY-MM-DD): [e.g., 1984-05-14]
- Forecast Window & Focus Year: [e.g., 2026–2031, Focus Year 2027]
- Optional Panels to Include (only if present in attached report): [e.g., Sino-Vietnamese Etymology, 5-Signature Comparator, Lo Shu & Kua Compass, Age Digits — omit any not in the report]
- Attached Source of Truth: [Attach the audited numerological report markdown/JSON file]

STRICT RULES (FROM BLUEPRINT.md):
1. Treat the attached report as the strict mathematical single source of truth. Do not invent or alter any calculation, compound number, Master Number, Karmic Debt, Letter Transit, Lo Shu / Kua value, or Chaldean value.
2. Keep the app 100% pure zero-build static HTML/CSS/vanilla JS (GitHub Pages: Deploy from a branch -> root). DO NOT reintroduce React, TypeScript, Tailwind, or a bundler, and DO NOT install any packages.
3. DO NOT modify any LOCKED files (`css/styles.css`, `js/ui-strings.js`, `js/app.js`, `js/engine.js`, `js/visuals.js`, `js/glossary.js`, `scripts/validate-dossier.mjs`, `.nojekyll`, `vite.config.js`, `package.json`, `metadata.json`).
4. Preserve 100% of the visual design, layout, animations, and interactive behavior. Follow every field requirement, cardinality rule, optional-panel schema, and character-length limit documented in `BLUEPRINT.md`.
5. Provide complete, natural, idiomatic English (`en`) and Vietnamese (`vi`) prose for every single field—zero untranslated placeholders.
6. Set a unique `meta.storageKey`, `meta.backupFilename`, `meta.exportAppName`, and `forecast.icsFilename` / `icsProdId` / `icsUidPrefix` for this subject.
7. Ensure every `auditId` / `auditIdAlt` referenced anywhere in `js/report-data.js` (plus core keys `'life-path'`, `'expression-birth'`, `'expression-daily'`, `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`) exists in `auditEntries`, and every inline `data-term` matches a valid term ID in `js/glossary.js`.
8. If the report includes Lo Shu & Kua Feng Shui, populate `grid.loShu` completely (including `cells`, `planeHighlights`, `svgFooter`, `kuaNumber`, `kuaCenter`, and `directions`); otherwise omit `grid.loShu` so the panel hides cleanly.
9. After updating `js/report-data.js`, run the Post-Swap Verification Checklist from `BLUEPRINT.md`:
   - Confirm zero references to the previous subject remain anywhere in `js/report-data.js` or `index.html`.
   - Run `npm run lint` (`node scripts/validate-dossier.mjs`) and `npm run build` and verify zero errors.
```
