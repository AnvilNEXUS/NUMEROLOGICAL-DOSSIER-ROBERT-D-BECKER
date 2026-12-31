# BLUEPRINT — Illuminated Numerological Dossier & Life Compass (Master Static Template)

> **Purpose:** Technical and template specification for cloning this zero-build, pure HTML/CSS/vanilla JS bilingual (English / Vietnamese) numerological dossier for a new subject and hosting it directly from a repository root on GitHub Pages (**Deploy from a branch → root**, no build step) while preserving 100% of the visual design, layout ergonomics, SVG visualizations, and interactive behavior.

---

## 1. App Overview & Core Features

This application renders a museum-grade, editorial, **9-chapter hash-routed bilingual (EN / VI) Modern Pythagorean & Chaldean Numerological Dossier & Life Compass** for a single subject (comparing their **Birth Certificate Name** against their **Daily Operating Name** alongside their **Natal Birthdate**).

### 9 Individual Pages (Hash-Routed SPA)
1. `#overview` — **Executive Portrait & Signature Hero**: Bilingual hero narrative card, live "Today's Alignment" banner (real-time Personal Day / Month / Year + birthday-aware Active Essence), Signature Resonance Connector SVG, Signature Numbers Matrix (with clickable formula audit badges), and the 8-chapter Folio Directory.
2. `#blueprint` — **The Big Six Core Blueprint**: Six interactive 3D flip cards (Life Path, Expression, Soul Urge, Personality, Birthday & Sun, Maturity) with per-card controls (Horizontal vs. Component Life Path toggle, Talent spectrum slider, Vowel strip highlight, Resonance link, Pair pill, and Activation progress meter).
3. `#name-shift` — **Deep Name Architecture & Letter Workbench**: Interactive letter-by-letter Pythagorean & Chaldean tile inspector with filter chips (`All`, `Vowels`, `Consonants`, `Cornerstone / Capstone / 1st Vowel`, `Chaldean Divergences`), 3-way Cultural Naming Lens toggle, Inclusion Table & Karmic Lessons SVG, Planes of Expression / Modes of Expression switcher SVG, optional **Sino-Vietnamese Etymology** and **5-Signature Identity Comparator** panels, and Bridges / Balance / Rational Thought cards.
4. `#grid` — **3×3 Pythagorean Birth Grid & Arrows of Individuality**: Interactive 3×3 Pythagorean Birth Chart SVG (strict David A. Phillips orientation) with Natal + Birth Name + Daily Name overlay toggle (`Natal Only` / `+ Birth Name` / `+ Daily Name`), vector Arrows of Individuality, clickable cell spotlight card (digits `1`–`9`), Name Load-Relief Gauge SVG, and optional data-driven **Lo Shu Magic Square & Eight Mansions Kua Compass** panel.
5. `#karmic-masters` — **Master Voltage Dial & Karmic Audit**: Interactive semicircular Master Voltage Dial SVG with segmented Master Number selector and live 0–100% intensity slider showing Low / Balanced / High-Octave guidance, paired with Natal Audit summary and Karmic Debt cards.
6. `#timeline` — **Lifespan Timeline & Interactive Age Scrubber**: Four-lane Lifespan Timeline SVG (Life Path Periods, Pinnacles, Challenges, and Letter Transit Essence Band), interactive age scrubber slider + milestone presets, Cultural vs. Literal letter transit mapping toggle, active chapter spotlight flip card, and progressive Essence Window table.
7. `#calendar` — **Real-Time Calendar, Monthly Navigator & Multi-Year Trajectory**: Interactive multi-year wave trajectory SVG (Personal Year vs. Universal Year, with optional **Age Digits** per trajectory year), live monthly calendar grid with clickable days calculating real-time Personal Day / Month / Year + Universal Day + birthday-aware Essence + personalized daily affirmation/prompt, focus-year 12-month filterable navigator cards, and one-click `.ics` calendar milestone export.
8. `#chaldean` — **East-Meets-West Chaldean Lens**: Side-by-side Pythagorean vs. Chaldean 1–8 Comparison Matrix SVG, Cheiro vs. Linda Goodman interpretive lens toggle, and compound symbolism cards.
9. `#playbook` — **Integrative Playbook, Core Paradoxes & Private Journal**: Core Paradoxes flip cards, Domain Action Playbooks with persistent checkboxes, and private per-domain reflection journal stored in `localStorage` with one-click JSON Backup Export, JSON Import/Restore, and Heirloom Print (`window.print()`).

### Global Interactive Features
- **3D Bilingual Card Flip Wave (`EN | VI`)**: Every major insight card has English on the front and Vietnamese on the back. Individual cards flip on click/keyboard; the header `EN | VI` toggle triggers a staggered 3D wave flip across all visible cards and switches all UI chrome and SVG labels.
- **Global Perspective Toggle**: `All Layers` | `Birth Name` | `Daily Name` in the control ribbon dynamically highlights/filters relevant columns, overlays, and card emphasis.
- **Global Life Path Method Toggle**: `Horizontal` | `Component` transparently compares summation traditions without mutating audited math.
- **Theme Toggle**: `Sunlit Vellum` (Light default) ↔ `Candlelit Obsidian` (Dark) persisted in `localStorage`.
- **Hover-Aware Auto-Dismissing Term Popovers**: Clicking or hovering inline `.term-link` buttons opens a floating definition + subject cross-reference popover that automatically fades out after `3000ms` (`3500ms` on touch/tap) unless the pointer remains over the popover or its anchor term.
- **Slide-Over Drawers**: Calculation Audit Drawer (`∑ Math Audit`, opened from any numeric formula badge with step-by-step math + letter breakdown) and Searchable Bilingual Glossary Drawer (`Glossary`, with instant EN/VI search and category chips).
- **Chapter Pagination & Reading Progress**: Sticky hairline progress indicator across chapters 1–9 plus Previous / Page X of 9 / Next chapter pager at the bottom of every page.

---

## 2. Design System Contract (LOCKED)

All visual tokens live in `css/styles.css`. **Do not alter any color value, font family, spacing scale, border radius, shadow, or animation curve when swapping subjects.**

### Color Tokens

#### Light Mode — "Sunlit Vellum" (`html[data-theme="light"]`, Default)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4E7CC` | Primary parchment canvas |
| `--bg-canvas-glow` | `#F6EBD4` | Top radial sunlit highlight |
| `--bg-canvas-edge` | `#E5CD9B` | Outer radial edge depth |
| `--bg-surface` | `#FBF5E8` | Card & panel surface |
| `--bg-surface-alt` | `#F2E3C2` | Secondary inset panels & table headers |
| `--bg-elevated` | `#FFFBF2` | Hover states, popovers, drawers |
| `--bg-bar` | `rgba(251, 245, 232, 0.92)` | Translucent sticky command bar |
| `--border-hairline` | `rgba(154, 114, 62, 0.24)` | Subtle borders & rules |
| `--border-strong` | `rgba(154, 114, 62, 0.45)` | Active/focused borders & popovers |
| `--ink-primary` | `#2B2118` | Headings & primary text |
| `--ink-secondary` | `#5E4B39` | Body copy & descriptions |
| `--ink-muted` | `#856F59` | Metadata, kickers, muted captions |
| `--accent-gold` / `-soft` | `#9B6B2F` / `rgba(155, 107, 47, 0.12)` | Primary editorial accent |
| `--accent-jade` / `-soft` | `#2B685C` / `rgba(43, 104, 92, 0.12)` | Growth, periods, light states |
| `--accent-indigo` / `-soft` | `#324B66` / `rgba(50, 75, 102, 0.12)` | Master numbers & intuition |
| `--accent-terracotta` / `-soft` | `#A64830` / `rgba(166, 72, 48, 0.12)` | Karmic debts, shadows, watch-outs |
| `--grain-opacity` | `0.04` | Inline SVG `feTurbulence` parchment texture |

#### Dark Mode — "Candlelit Obsidian" (`html[data-theme="dark"]`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#17130F` | Primary obsidian canvas |
| `--bg-canvas-glow` | `#211A13` | Warm top radial candlelit glow |
| `--bg-canvas-edge` | `#110E0B` | Deep outer vignette |
| `--bg-surface` | `#231C16` | Card & panel surface |
| `--bg-surface-alt` | `#2C231B` | Inset panels & table headers |
| `--bg-elevated` | `#2F251D` | Popovers, drawers, hovered cards |
| `--bg-bar` | `rgba(29, 23, 18, 0.92)` | Sticky command bar |
| `--border-hairline` | `rgba(226, 198, 144, 0.18)` | Hairline borders |
| `--border-strong` | `rgba(226, 198, 144, 0.38)` | Emphasized borders |
| `--ink-primary` | `#F3E6CE` | Primary warm ivory text |
| `--ink-secondary` | `#C0AC8C` | Secondary body copy |
| `--ink-muted` | `#938065` | Muted labels |
| `--accent-gold` / `-soft` | `#E2B76A` / `rgba(226, 183, 106, 0.15)` | Illuminated gold accent |
| `--accent-jade` / `-soft` | `#5BB8A5` / `rgba(91, 184, 165, 0.15)` | Luminous jade accent |
| `--accent-indigo` / `-soft` | `#7FA8D4` / `rgba(127, 168, 212, 0.15)` | Master indigo accent |
| `--accent-terracotta` / `-soft` | `#E07A5F` / `rgba(224, 122, 95, 0.15)` | Warm terracotta accent |
| `--grain-opacity` | `0.032` | Subtle dark paper grain |

### Typography Contract (Pinned Google Fonts in `index.html`)
- `--font-display`: `'Playfair Display', Georgia, 'Times New Roman', serif` (headings, hero titles, card titles, SVG medallions)
- `--font-body`: `'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (body prose, UI controls — full Vietnamese diacritic support)
- `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` (numeric formulas, badges, tabular tables, timelines)
- Base body size: `0.96875rem` (`15.5px`), line-height `1.66`, `text-wrap: balance` on headings, `font-variant-numeric: tabular-nums` on `.tabular` numeric elements.

### Layout, Grid, Radii & Motion Rules
- **Container**: `.dossier-main` max-width `1320px`, centered, padding `1.65rem 1.25rem 3.5rem` (`1.25rem 0.9rem 3rem` on `<= 720px`).
- **Header Height**: `--header-height: 58px` (`54px` on `<= 720px`), sticky with backdrop blur.
- **Grids**: `.grid-2`, `.grid-3`, `.grid-4`, `.grid-asym`, `.grid-asym-rev`, `.folio-index-grid` (4 columns desktop → 2 columns `<= 720px` → 1 column `<= 480px`), `.chapter-pager` (3-column `1fr auto 1fr` desktop → 1 column `<= 720px`).
- **Responsive Breakpoints**: `1080px` (collapses desktop nav into mobile drawer; 3/4-col grids → 2-col; asymmetric grids → 1-col), `720px` (single-column cards, touch targets `>= 40–44px`), `480px` (single-column folio directory).
- **Radii**: `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 16px`.
- **Shadows**: Light `--shadow-card: 0 8px 26px rgba(68, 47, 22, 0.07), 0 1px 2px rgba(68, 47, 22, 0.05)`; Dark `--shadow-card: 0 10px 30px rgba(0, 0, 0, 0.38), 0 1px 2px rgba(0, 0, 0, 0.3)`.
- **Motion Curves**: `--ease-flip: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-ui: cubic-bezier(0.16, 1, 0.3, 1)`. Full `@media (prefers-reduced-motion: reduce)` fallback disables 3D rotations and animations.
- **Heirloom Print (`@media print`)**: Automatically prints all 9 sections in clean white ink-on-paper layout with page breaks between chapters, showing whichever language face (`EN` or `VI`) is currently active.

---

## 3. Zero-Build Static Architecture & File Map

### Runtime Loading Order (GitHub Pages Root Ready)
`index.html` loads six classic deferred static scripts via relative `./` paths (with `.nojekyll` at the repository root so GitHub Pages serves everything directly from the branch root with zero build step):
1. `./js/report-data.js` (**SWAPPABLE**) — publishes `window.REPORT_DATA` (all subject-specific calculations, narratives, SVG configs, calendar/ICS data, audit entries, and `glossarySubjectNotes`).
2. `./js/ui-strings.js` (**LOCKED**) — publishes `window.UI_STRINGS`, syncs `document.title` and `<meta>` tags from `window.REPORT_DATA.documentMeta`, and dispatches `dossier:data-ready`.
3. `./js/glossary.js` (**LOCKED**) — publishes `window.DOSSIER_GLOSSARY` (28 bilingual scholarship terms).
4. `./js/engine.js` (**LOCKED**) — publishes `window.DOSSIER_ENGINE` (real-time date/Essence/ICS calculator).
5. `./js/visuals.js` (**LOCKED**) — publishes `window.DOSSIER_VISUALS` (10 native inline SVG generators, 100% data-driven).
6. `./js/app.js` (**LOCKED**) — waits deterministically for both `DOMContentLoaded` and `dossier:data-ready` before booting the hash-routed 9-page interface.

### LOCKED Files (Do Not Modify When Swapping Subjects)
| File | Responsibility |
| :--- | :--- |
| `css/styles.css` | Complete Sunlit Vellum & Candlelit Obsidian design system, 3D card flip physics, popovers, drawers, responsive rules, print styles |
| `js/ui-strings.js` | Reusable bilingual EN/VI UI chrome labels, `document.title`/`<meta>` sync, and `dossier:data-ready` event bridge |
| `js/app.js` | Hash-routed 9-page renderer, optional panel guards, state management, flip-wave controller, hover-aware popover timers, drawers, `localStorage` journal & JSON backup/import |
| `js/engine.js` | Real-time Personal/Universal Day-Month-Year calculator, dynamic birthday-aware Essence Cycle engine, and `.ics` generator |
| `js/visuals.js` | All 10 custom inline SVG generators (Resonance Connector, Inclusion Bar Chart, Planes/Modes Chart, 3×3 Grid + Arrows, Load-Relief Gauge, Master Voltage Dial, Lifespan Timeline, Multi-Year Trajectory Wave, Chaldean Matrix, Lo Shu Magic Square, and Eight Mansions Kua Compass Rose) |
| `js/glossary.js` | Universal bilingual EN/VI Pythagorean & Chaldean scholarship dictionary (28 terms, zero subject data) |
| `scripts/validate-dossier.mjs` | Zero-dependency Node validation script wired to `npm run lint` (checks JS syntax for all `js/*.js` files and validates `window.REPORT_DATA` structural, mathematical, `auditId`, and `data-term` integrity) |
| `.nojekyll` | Ensures GitHub Pages serves static files directly from the branch root without Jekyll processing |
| `vite.config.js`, `package.json` | Minimal local preview server and static asset copy helper for AI Studio previews (not required for GitHub Pages root hosting) |
| `metadata.json` | AI Studio applet registration metadata (never rename) |

### SWAPPABLE Files (Update for Each New Subject)
| File | What to Replace |
| :--- | :--- |
| `js/report-data.js` | **Primary (and typically only) file to swap.** Replace `window.REPORT_DATA` with the new subject's audited numerological calculations, narratives, SVG configs, optional panels, calendar/ICS data, audit entries, and `glossarySubjectNotes`. |
| `index.html` *(Optional)* | Only update lines 6–18 (`<title>`, `<meta name="description">`, `og:title`, `og:description`) if you need non-JS SEO / social preview scrapers to display the new subject's title before `js/ui-strings.js` executes. Keep all script tags, IDs, and markup identical. |

---

## 4. Data Schema Guide (`js/report-data.js`)

`js/report-data.js` assigns a single object to `window.REPORT_DATA` (validated automatically by `npm run lint` → `scripts/validate-dossier.mjs`). Every bilingual text object uses `{ en: string, vi: string }`, and accent colors use `'gold' | 'jade' | 'indigo' | 'terracotta'`.

### Core Required Sections
| Top-Level Section | Required Fields & Data Types | Cardinality & Overflow Guardrails |
| :--- | :--- | :--- |
| **`documentMeta`** | `pageTitle`, `metaDescription`, `brandTitle`, `brandAriaLabel`, `shortTitleSuffix` (all `string`) | `brandTitle` **<= 24 chars** (fits sticky header lockup); `pageTitle` <= 90 chars |
| **`meta`** | `schemaVersion`, `referenceDate` (`YYYY-MM-DD`), `forecastWindow`, `primarySystem`, `secondarySystem`, `gridOrientation`, `normalizationRule`, `storageKey`, `exportAppName`, `backupFilename` (`.json`), `disclaimer: { en, vi }` | **CRITICAL:** Set a unique alphanumeric `storageKey` per subject (e.g., `'nguyen_minh_an_dossier_v1'`) so browser `localStorage` never collides across subjects. `disclaimer` <= 260 chars/lang |
| **`subject`** | `birthName`, `dailyName`, `dailyShortTag`, `birthDate` (`YYYY-MM-DD`), `birthDateVi` (`DD/MM/YYYY`), `birthMonth` (`1–12`), `birthDay` (`1–31`), `birthYear`, `birthYearReduced`, `birthdayShort: { en, vi }`, `gender`, `currentAge`, `lifePathHorizontal`, `lifePathComponent`, `chartLabelShort`, `chartLabelLong`, `lifeStageIntegrationLabel` | `birthName` & `dailyName` UPPERCASE unaccented Latin A–Z; `dailyShortTag` **<= 6 chars** (fits inside 3×3 grid cells); `chartLabelShort` <= 22 chars; `chartLabelLong` <= 34 chars |
| **`defaults`** | `selectedGridDigit` (`1–9`), `selectedMaster` (key in `mastersAndKarmic.masters`), `selectedAge` (`0..temporal.maxAge`), `selectedTrajYear` (year in `forecast.rollingTrajectory`) | Must reference valid existing keys/ranges so initial render never falls back to blank states |
| **`pages`** | Array of **exactly 9** objects matching fixed page IDs: `overview`, `blueprint`, `name-shift`, `grid`, `karmic-masters`, `timeline`, `calendar`, `chaldean`, `playbook` | `navEn` / `navVi` **<= 14 chars** (single-row desktop nav); `en` / `vi` <= 34 chars; `descEn` / `descVi` <= 90 chars (2-line folio cards) |
| **`letterTables`** | `{ birthName: [], dailyName: [] }` with `position` (1-based), `wordIndex`, `word`, `letter` (A–Z), `type` (`'Vowel' \| 'Consonant'`), `pythagorean` (`1–9`), `chaldean` (`1–8`), `plane` (`'Physical' \| 'Mental' \| 'Emotional' \| 'Intuitive'`), `mode` (`'Creative' \| 'Vacillating' \| 'Grounded'`) | Every letter of `subject.birthName` and `subject.dailyName` (excluding spaces) must appear in exact order; drives Letter Workbench, Audit Drawer letter strips, and Chaldean Matrix SVG |
| **`hero`** | `{ en, vi }` — each has `kicker`, `title`, `subtitle`, `p1`, `p2`, `p3` | `kicker` <= 72 chars; `title` <= 56 chars; `subtitle` <= 110 chars. Inline `<button type="button" class="term-link" data-term="...">` allowed in `p1`–`p3` |
| **`overview`** | `{ resonanceConnector }` (`ariaLabel`, `bannerTitle`, `bannerBody`, `leftLabel`, `leftValue`, `centerBadge`, `rightLabel`, `rightValue`) | `leftLabel` / `rightLabel` **<= 26 chars** (196px SVG boxes); `leftValue` / `rightValue` <= 14 chars; `centerBadge` **<= 4 chars** |
| **`signatureMatrix`** | Array of rows (`id`, `metricEn/Vi`, `natal`, `birth`, `daily`, optional `resonance: boolean`, `synthesisEn/Vi`) | Recommended **7–10 rows**; cell badge `label` **<= 24 chars**; `auditId` must exist in `auditEntries`; `synthesisEn/Vi` <= 110 chars |
| **`bigSix`** | Array of **6** items (`id`, `auditId`, optional `auditIdAlt`, `tone`, `interactiveType`, values/strip configs, `en` & `vi` copy) | Keep all 6 `interactiveType` variants (`lifepath-toggle`, `talent-slider`, `vowel-highlight`, `resonance-link`, `pair-pill`, `activated-meter`); `title` <= 38 chars; `light`/`shadow`/`integration` <= 180 chars each |
| **`deepName`** | `subtitle`, `divergentFilterLabel`, `birthRowSummary`, `birthRowBadge`, `dailyRowSummary`, `dailyRowBadge`, `inclusionMetaLine`, `inclusionLegendBirth/Daily`, `planesTakeaway`, `karmicLessonsHeading`, `baseline`/`birthInclusion`/`dailyInclusion` (keys `1..9`), hidden passion/elevated arrays, `karmicLessons[]`, `planes[]` (4 rows), `modes[]` (3 rows), `culturalLenses` (`cultural`, `literal`, `daily`), `subCards[]` (3 cards) + optional `etymology` & `nameVariants` | `planes[].labelEn/Vi` & `modes[].labelEn/Vi` **<= 26 chars** (SVG left gutter); `culturalLenses.*.btnEn/Vi` <= 30 chars; `specialPositions` are 1-based indices into `letterTables[targetName]` |
| **`grid`** | `subtitle`, `svgFooter`, `arrowsCardHeading`, `arrowsAbsenceBadge`, `loadGaugeHeading`, `loadGaugeSummary`, `loadReliefMetrics[]`, `cells` (keys `1..9`), `arrows[]` + optional `loShu` | `cells` must include **all 9 digits (`1..9`)**; each `arrows[]` item must specify exact 3 collinear cells (e.g., `[1, 5, 9]`) for SVG vector drawing; `loadReliefMetrics` recommended 2–4 rows, `label` <= 38 chars |
| **`mastersAndKarmic`** | `subtitle`, `masterOrder: string[]`, `masters: Record<string, ...>`, `natalAuditHeading`, `natalAuditBody`, `karmicDebts[]` | Every key in `masterOrder` must exist in `masters`; `defaults.selectedMaster` must be in `masterOrder`; `shortLabel` <= 16 chars; `karmicDebts` recommended 2–4 cards |
| **`temporal`** | `kicker`, `subtitle`, `maxAge`, `ageTicks[]`, `essenceBandStartAge`, `essenceBandEndAge`, `essenceBandLabel`, `preEssenceBarLabel`, `essenceTableHeading/Note`, `presets[]`, `transitConfig` (`cultural` + `literal` `{ label, physical[], mental[], spiritual[] }`), `periods[]` (3), `pinnacles[]` (4), `challenges[]` (4), `essenceWindow[]` | `periods`/`pinnacles`/`challenges` must cover `0` to `maxAge` continuously with `num` **<= 10 chars**; `essenceBandLabel` <= 12 chars; `transitConfig` arrays must be non-empty with integer `value` `1–9` |
| **`forecast`** | `kicker`, `title`, `windowStartYear`, `windowEndYear`, `focusYear`, trajectory headings/legends, `focusMonthsHeading`, `focusMonthFilters[]`, `calendarPresets[]`, ICS fields (`icsButtonLabel`, `icsFilename`, `icsProdId`, `icsCalendarName`, `icsUidPrefix`, `icsMilestones[]`), `rollingTrajectory[]` (with optional `ageDigit`/`ageDigitFormula`), `monthlyFocus[]` (12 months `m: 1..12`), `dailyGuidance` (keys `1..9`, `11`, `22`) | `rollingTrajectory` recommended **5–7 consecutive years** matching `windowStartYear..windowEndYear`; `monthlyFocus` must have **all 12 months** (`1..12`); `dailyGuidance` must provide keys `1–9`, `11`, and `22` |
| **`chaldean`** | `subtitle`, `comparisonBanner` (`birthBannerSuffix`, `dailyBannerSuffix`, `summaryHeader`, `summaryValue`, `summarySubtext`, optional `dailyWordBreakIndex`), `compounds[]` | `summaryValue` **<= 18 chars** (214px SVG summary card); `compounds` recommended 3–6 cards |
| **`playbook`** | `paradoxMasteryLabel`, `journalPlaceholder`, `paradoxes[]`, `domains[]` | Recommended **4 paradoxes** (2×2 grid) and **4 domains** (2×2 grid, 3 checklist items each) |
| **`auditEntries`** | `Record<string, { titleEn, titleVi, showLetters?, steps[], noteEn, noteVi }>` | **Required core keys:** `'life-path'`, `'expression-birth'`, `'expression-daily'`, `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`, plus every `auditId` / `auditIdAlt` referenced anywhere in `REPORT_DATA` |
| **`glossarySubjectNotes`** | `Record<string, { formula?, en, vi }>` | Keys must match valid term IDs in `js/glossary.js` (`horizontal-vs-component`, `birth-vs-daily`, `light-shadow`, `life-path`, `expression`, `soul-urge`, `personality`, `birthday`, `maturity`, `sun-attitude`, `cornerstone`, `bridges`, `balance`, `rational-thought`, `hidden-passion`, `karmic-lessons`, `subconscious-self`, `planes-of-expression`, `pythagorean-grid`, `arrows-of-individuality`, `master-numbers`, `karmic-debts`, `life-path-periods`, `pinnacles`, `essence-cycle`, `personal-year`, `chaldean-system`, `cross-system-invariance`) |

---

### Optional Panels (Automatically Rendered When Present, Gracefully Omitted When Absent)

Four optional enrichment modules are built directly into `js/app.js` and `js/visuals.js`. Include them in `js/report-data.js` only when the subject's audited source report covers them—otherwise omit the key and the UI collapses seamlessly with zero empty frames:

1. **Sino-Vietnamese Etymology (`#name-shift`)**
   - **Keys on `REPORT_DATA.deepName`:** `etymology[]` (each item: `{ word, hanViet, rawRoot, letters, en, vi }`), plus optional `etymologyHeading: { en, vi }` and `etymologySubtitle: { en, vi }`.
   - **Omission:** Omit `deepName.etymology` (or set `[]`) to hide the etymology card.

2. **5-Signature Identity Comparator (`#name-shift`)**
   - **Keys on `REPORT_DATA.deepName`:** `nameVariants[]` (each item: `{ signature, roleEn, roleVi, pythExpr, pythSu, pythPers, chaldean, effectEn, effectVi, highlight?: boolean }`), plus optional `variantsHeading: { en, vi }`, `variantsSubtitle: { en, vi }`, and `variantsWarning: { en, vi }`.
   - **Omission:** Omit `deepName.nameVariants` (or set `[]`) to hide the comparator table.

3. **Lo Shu Magic Square & Eight Mansions Kua Compass (`#grid`)**
   - **Key on `REPORT_DATA.grid`:** `loShu` object (100% data-driven in `renderLoShuGridSVG` and `renderKuaCompassSVG`):
     - `heading: { en, vi }`, optional `subtitle: { en, vi }`, `auditId` (defaults to `'chaldean-audit'`), `auditBtnLabel: { en, vi }`
     - `mulankLabel`, `bhagyankLabel`, `kuaNumber` (e.g., `1`–`9`), `kuaBadge`, `kuaFormula`, `birthPillarLabel`, `synergySummary`, `completePlaneLabel`, `emptyPlaneLabel`, `spatialNote`
     - `cells`: map of digits `1..9` → `{ cell, display, noteEn, noteVi }`
     - `colHeaders: { en: [3], vi: [3] }` & `rowLabels: { en: [3], vi: [3] }` *(optional; defaults to standard Lo Shu plane axes)*
     - `planeHighlights`: array of `{ type: 'col' | 'row' | 'diag', index: 0 | 1 | 2, status: 'complete' | 'empty', tone: 'jade' | 'gold' | 'indigo' | 'terracotta' }` *(optional; auto-detected from `loShu.cells` if omitted)*
     - `svgFooter: { en, vi }` *(optional; falls back to `completePlaneLabel` · `emptyPlaneLabel`)*
     - `kuaCenter`: `{ trigram, trigramVi?, kuaTitle, elementGroup: { en, vi }, ariaLabel, tone? }` (renders the center compass medallion dynamically)
     - `directions[]`: 8 sectors (`code`: `'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW'`, `dirEn/Vi`, `star`, `starSubEn/Vi`, `useEn/Vi`, `auspicious: boolean`, optional `rank: 1..4`)
   - **Omission:** Omit `grid.loShu` (or set `null`) to hide the entire Lo Shu & Kua Compass panel and both SVGs cleanly.

4. **Age Digits (`#calendar` Trajectory Spotlight)**
   - **Keys on each `REPORT_DATA.forecast.rollingTrajectory[]` item:** optional `ageDigit` (e.g., `"32/5"`) and `ageDigitFormula` (e.g., `"3+2=5"`).
   - **Omission:** Omit `ageDigit` on any trajectory row to display only Personal Year and Universal Year.

---

## 5. Subject-Swap Guardrails

### DO
- **Do** validate every calculation against the new subject's audited source report before writing `js/report-data.js` (never invent or alter compound numbers).
- **Do** supply complete, natural, idiomatic **English (`en`) AND Vietnamese (`vi`)** text for every single field—never leave English fallbacks in Vietnamese slots or vice versa.
- **Do** update `meta.storageKey`, `meta.backupFilename`, `meta.exportAppName`, and `forecast.icsFilename` / `icsProdId` / `icsUidPrefix` to match the new subject.
- **Do** ensure every `auditId` / `auditIdAlt` used anywhere in `js/report-data.js`—plus the core runtime keys `'life-path'`, `'expression-birth'`, `'expression-daily'`, `'temporal-cycles'`, `'essence-cycle'`, `'forecast-cycles'`, `'inclusion-audit'`, `'chaldean-audit'`—has a matching entry in `auditEntries`.
- **Do** ensure every `data-term="..."` attribute inside HTML prose strings matches one of the 28 valid IDs in `js/glossary.js`.
- **Do** keep `letterTables.birthName` and `letterTables.dailyName` strictly synchronized with `deepName.birthInclusion` / `dailyInclusion`, `deepName.planes`, `deepName.modes`, and `chaldean.comparisonBanner`.
- **Do** run `npm run lint` (`node scripts/validate-dossier.mjs`) after every edit to verify syntax and full data integrity.

### DO NOT
- **Do not** edit LOCKED files (`css/styles.css`, `js/ui-strings.js`, `js/app.js`, `js/engine.js`, `js/visuals.js`, `js/glossary.js`, `scripts/validate-dossier.mjs`, `.nojekyll`, `vite.config.js`, `package.json`, `metadata.json`) during a standard subject swap.
- **Do not** introduce React, TypeScript, Tailwind, or a bundler build step—keep the template 100% pure zero-build HTML/CSS/vanilla JS for direct GitHub Pages root hosting.
- **Do not** leave any names, birthdates, ages, or narratives from a previous subject anywhere in `js/report-data.js` (especially inside `dailyGuidance`, `playbook.journalPlaceholder`, `icsMilestones`, `auditEntries`, or `glossarySubjectNotes`).
- **Do not** omit any of the 9 `pages` entries, 9 `grid.cells` keys (`1..9`), 12 `forecast.monthlyFocus` entries, or `dailyGuidance` keys (`1–9`, `11`, `22`).
- **Do not** leave `temporal.transitConfig` arrays empty (the Essence Cycle engine divides by total loop duration and requires non-empty arrays).

---

## 6. Post-Swap Verification Checklist

After replacing `js/report-data.js` for a new subject, verify all items below:

1. **Zero Leftover References Audit**
   - Run a case-insensitive `grep` across `js/report-data.js` (and `index.html` if edited) for the *previous* subject's name, surname, birthdate, and unique compounds—confirm **0 matches**.
2. **Automated Syntax, Integrity & Static Build Verification**
   - Run `npm run lint` (`node scripts/validate-dossier.mjs`) — confirms JS syntax (`node --check`) on every `js/*.js` file, all 9 pages, 9 grid cells, 12 focus months, 11 daily guidance keys, non-empty `transitConfig`, unique `storageKey`, and 100% resolution of every `auditId` and inline `data-term` with **0 errors**.
   - Run `npm run build` — confirms clean static bundle output with `.nojekyll`, `css/`, and `js/` intact.
3. **Header, Metadata & Navigation**
   - Browser tab `<title>` and sticky top-left brand lockup display the new subject's name.
   - Control ribbon displays the new subject's Birth Name, Daily Name, and Horizontal / Component Life Path values.
   - All 9 hash routes (`#overview` through `#playbook`) render cleanly and browser refresh never 404s.
4. **Global Controls & Bilingual Parity**
   - Toggle `EN | VI` wave flip on each page: every card flips cleanly and all headings, tables, SVGs, and drawers switch languages with zero untranslated fragments.
   - Toggle Light (`Sunlit Vellum`) ↔ Dark (`Candlelit Obsidian`) theme: contrast and SVG strokes remain crisp in both modes.
   - Toggle Perspective (`All Layers` / `Birth Name` / `Daily Name`) and Life Path Method (`Horizontal` / `Component`): matrix, Big Six cards, and 3×3 Grid respond accurately.
5. **Interactive Visuals, Optional Panels & Engines**
   - **Name Shift:** Click letter tiles, filter chips (including Chaldean Divergences), Cultural Naming lenses, Planes/Modes tabs, and verify optional Etymology / 5-Signature panels render or omit cleanly.
   - **3×3 Grid & Lo Shu:** Click digits `1`–`9`, verify vector arrows align with active cells, and confirm Lo Shu plane highlights & Kua compass medallion render from `grid.loShu` (or omit cleanly when absent).
   - **Masters:** Switch Master Number buttons and drag the Voltage slider from `0%` to `100%`.
   - **Timeline:** Drag age scrubber from `0` to `maxAge`, click presets, toggle Cultural/Literal transit mapping, and verify Essence sums match the audited report.
   - **Calendar:** Click trajectory years (verifying optional Age Digits if present), jump to birthday/preset dates, verify birthday-eve vs. birthday Essence transition, filter the 12 focus months, and test `.ics` download.
   - **Playbook:** Toggle checklist items, enter a reflection note, refresh the page to confirm `localStorage` persistence under the new `storageKey`, and test JSON Export / Import.
6. **Drawers, Popovers & Print**
   - Click multiple numeric formula badges → Calculation Audit Drawer opens with accurate steps.
   - Hover/click inline `.term-link` buttons → floating popover shows both universal definition and the new subject's cross-reference, stays open while hovered, and auto-fades ~3s after leaving.
   - Open Glossary Drawer → search in both EN and VI; confirm subject notes reflect the new subject.
   - Preview `Print Dossier` → all 9 chapters lay out cleanly on white paper without broken SVGs or overlapping cards.
