#!/usr/bin/env node
/* ==========================================================================
   scripts/validate-dossier.mjs — Zero-Dependency Static Dossier Validator
   Wired to `npm run lint` in package.json.
   1. Runs `node --check` on every `js/*.js` file.
   2. Validates `window.REPORT_DATA` structural, mathematical, and link
      integrity against `js/ui-strings.js`, `js/glossary.js`, `js/engine.js`,
      and `js/visuals.js`.
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const JS_DIR = path.join(ROOT, 'js');

const REQUIRED_JS_FILES = [
  'report-data.js',
  'ui-strings.js',
  'glossary.js',
  'engine.js',
  'visuals.js',
  'app.js',
];

const EXPECTED_PAGE_IDS = [
  'overview',
  'blueprint',
  'name-shift',
  'grid',
  'karmic-masters',
  'timeline',
  'calendar',
  'chaldean',
  'playbook',
];

const REQUIRED_DAILY_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22];

const CORE_AUDIT_IDS = [
  'life-path',
  'expression-birth',
  'expression-daily',
  'temporal-cycles',
  'essence-cycle',
  'forecast-cycles',
  'inclusion-audit',
  'chaldean-audit',
];

const VALID_COMPASS_CODES = new Set(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']);

const PLACEHOLDER_STORAGE_KEYS = new Set([
  'illuminated_dossier_v1',
  'subject_slug_dossier_v1',
  'template_dossier_v1',
  'dossier_v1',
  'changeme',
  'todo',
]);

const errors = [];

function fail(message) {
  errors.push(message);
}

/* --------------------------------------------------------------------------
   1. Static File Structure & JS Syntax Check (`node --check`)
   -------------------------------------------------------------------------- */
if (!fs.existsSync(path.join(ROOT, '.nojekyll'))) {
  fail('Missing `.nojekyll` at repository root (required for GitHub Pages zero-build hosting).');
}

const jsFiles = fs.existsSync(JS_DIR)
  ? fs.readdirSync(JS_DIR).filter((f) => f.endsWith('.js')).sort()
  : [];

if (jsFiles.length === 0) {
  fail('No `.js` files found in `js/`.');
}

for (const reqFile of REQUIRED_JS_FILES) {
  if (!jsFiles.includes(reqFile)) {
    fail(`Missing required static script: js/${reqFile}`);
  }
}

if (jsFiles.includes('data.js')) {
  fail('Legacy `js/data.js` still exists; split data must live in `js/report-data.js` and `js/ui-strings.js`.');
}

for (const file of jsFiles) {
  const absPath = path.join(JS_DIR, file);
  try {
    execFileSync(process.execPath, ['--check', absPath], { stdio: 'pipe' });
  } catch (err) {
    const stderr = err && err.stderr ? String(err.stderr).trim() : String(err);
    fail(`Syntax error in js/${file}:\n${stderr}`);
  }
}

/* --------------------------------------------------------------------------
   2. Verify `index.html` Script Wiring & Relative Paths
   -------------------------------------------------------------------------- */
const indexPath = path.join(ROOT, 'index.html');
const indexHtml = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, 'utf8') : '';
if (!indexHtml) {
  fail('Missing `index.html` at repository root.');
} else {
  for (const reqFile of REQUIRED_JS_FILES) {
    const expectedTag = `./js/${reqFile}`;
    if (!indexHtml.includes(expectedTag)) {
      fail(`index.html does not load expected relative script path: ${expectedTag}`);
    }
  }
  if (indexHtml.includes('./js/data.js')) {
    fail('index.html still references legacy `./js/data.js`.');
  }
}

/* --------------------------------------------------------------------------
   3. Sandboxed Evaluation of Static Scripts
   -------------------------------------------------------------------------- */
let sandbox = null;
if (errors.length === 0) {
  const dispatchedEvents = [];
  const metaMap = {
    'meta[name="description"]': { content: '' },
    'meta[property="og:title"]': { content: '' },
    'meta[property="og:description"]': { content: '' },
  };

  class MockCustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init && init.detail;
    }
  }

  const mockDocument = {
    title: '',
    readyState: 'complete',
    querySelector(sel) {
      const target = metaMap[sel];
      if (!target) return null;
      return {
        setAttribute(_k, v) {
          target.content = String(v);
        },
      };
    },
    addEventListener() {},
  };

  const mockWindow = {
    document: mockDocument,
    CustomEvent: MockCustomEvent,
    dispatchEvent(evt) {
      dispatchedEvents.push(evt && evt.type);
      return true;
    },
    addEventListener() {},
  };

  sandbox = {
    window: mockWindow,
    document: mockDocument,
    CustomEvent: MockCustomEvent,
    Date,
    Math,
    Number,
    String,
    Array,
    Object,
    Boolean,
    RegExp,
    JSON,
    console,
  };
  vm.createContext(sandbox);

  const loadOrder = ['report-data.js', 'ui-strings.js', 'glossary.js', 'engine.js', 'visuals.js'];
  for (const file of loadOrder) {
    const absPath = path.join(JS_DIR, file);
    try {
      vm.runInContext(fs.readFileSync(absPath, 'utf8'), sandbox, { filename: `js/${file}` });
    } catch (err) {
      fail(`Runtime error while evaluating js/${file}: ${err.message}`);
    }
  }

  if (!dispatchedEvents.includes('dossier:data-ready')) {
    fail('js/ui-strings.js did not dispatch `dossier:data-ready` event after loading REPORT_DATA.');
  }
}

/* --------------------------------------------------------------------------
   4. Validate `window.REPORT_DATA`, `window.UI_STRINGS` & Cross-References
   -------------------------------------------------------------------------- */
let stats = null;

if (sandbox && errors.length === 0) {
  const D = sandbox.window.REPORT_DATA;
  const U = sandbox.window.UI_STRINGS;
  const G = sandbox.window.DOSSIER_GLOSSARY;
  const E = sandbox.window.DOSSIER_ENGINE;
  const V = sandbox.window.DOSSIER_VISUALS;

  if (!D || typeof D !== 'object') fail('window.REPORT_DATA is missing or not an object.');
  if (!U || typeof U !== 'object') fail('window.UI_STRINGS is missing or not an object.');
  if (!G || !Array.isArray(G.terms)) fail('window.DOSSIER_GLOSSARY.terms is missing or not an array.');
  if (!E || typeof E.getPersonalDay !== 'function') fail('window.DOSSIER_ENGINE failed to initialize.');
  if (!V || typeof V.renderLoShuGridSVG !== 'function') fail('window.DOSSIER_VISUALS failed to initialize.');

  if (D && G && Array.isArray(G.terms)) {
    // 4a. Unique non-placeholder storageKey
    const storageKey = D.meta && D.meta.storageKey;
    if (typeof storageKey !== 'string' || storageKey.trim().length < 5) {
      fail('REPORT_DATA.meta.storageKey must be a non-empty subject-specific string (>= 5 chars).');
    } else {
      const normalized = storageKey.trim().toLowerCase();
      if (PLACEHOLDER_STORAGE_KEYS.has(normalized)) {
        fail(`REPORT_DATA.meta.storageKey ("${storageKey}") is a generic placeholder; use a unique per-subject key.`);
      }
      if (!/^[a-z0-9][a-z0-9_-]+$/i.test(storageKey)) {
        fail(`REPORT_DATA.meta.storageKey ("${storageKey}") should contain only alphanumeric characters, underscores, or hyphens.`);
      }
    }

    // 4b. All 9 pages
    if (!Array.isArray(D.pages) || D.pages.length !== EXPECTED_PAGE_IDS.length) {
      fail(`REPORT_DATA.pages must contain exactly ${EXPECTED_PAGE_IDS.length} pages (found ${Array.isArray(D.pages) ? D.pages.length : 'none'}).`);
    } else {
      const actualIds = D.pages.map((p) => p && p.id);
      for (const expectedId of EXPECTED_PAGE_IDS) {
        if (!actualIds.includes(expectedId)) {
          fail(`REPORT_DATA.pages is missing required page id "${expectedId}".`);
        }
      }
      const uniqueIds = new Set(actualIds);
      if (uniqueIds.size !== actualIds.length) {
        fail('REPORT_DATA.pages contains duplicate page IDs.');
      }
    }

    // 4c. Letter tables non-empty
    if (!D.letterTables || !Array.isArray(D.letterTables.birthName) || D.letterTables.birthName.length === 0) {
      fail('REPORT_DATA.letterTables.birthName must be a non-empty array.');
    }
    if (!D.letterTables || !Array.isArray(D.letterTables.dailyName) || D.letterTables.dailyName.length === 0) {
      fail('REPORT_DATA.letterTables.dailyName must be a non-empty array.');
    }

    // 4d. 9 grid cells (1-9)
    const cells = D.grid && D.grid.cells;
    if (!cells || typeof cells !== 'object') {
      fail('REPORT_DATA.grid.cells is missing.');
    } else {
      for (let digit = 1; digit <= 9; digit++) {
        const cell = cells[digit] || cells[String(digit)];
        if (!cell) {
          fail(`REPORT_DATA.grid.cells is missing digit ${digit}.`);
        } else {
          if (typeof cell.natal !== 'number' || typeof cell.birthAdded !== 'number' || typeof cell.dailyAdded !== 'number') {
            fail(`REPORT_DATA.grid.cells[${digit}] must define numeric natal, birthAdded, and dailyAdded counts.`);
          }
          if (!cell.en || !cell.vi || !cell.en.title || !cell.vi.title) {
            fail(`REPORT_DATA.grid.cells[${digit}] must include bilingual en/vi narratives.`);
          }
        }
      }
    }

    // 4e. Optional Lo Shu & Kua Compass validation + graceful omission smoke test
    if (D.grid && D.grid.loShu) {
      const lo = D.grid.loShu;
      if (!lo.heading || !lo.heading.en || !lo.heading.vi) {
        fail('REPORT_DATA.grid.loShu.heading must provide bilingual en/vi text.');
      }
      if (!lo.cells || typeof lo.cells !== 'object') {
        fail('REPORT_DATA.grid.loShu.cells is missing.');
      } else {
        for (let d = 1; d <= 9; d++) {
          if (!(lo.cells[d] || lo.cells[String(d)])) {
            fail(`REPORT_DATA.grid.loShu.cells is missing digit ${d}.`);
          }
        }
      }
      if (Array.isArray(lo.directions)) {
        for (const dir of lo.directions) {
          if (!dir || !VALID_COMPASS_CODES.has(dir.code)) {
            fail(`REPORT_DATA.grid.loShu.directions contains invalid compass code: ${dir && dir.code}`);
          }
        }
      }
      const loEn = V.renderLoShuGridSVG('en');
      const loVi = V.renderLoShuGridSVG('vi');
      const kuaEn = V.renderKuaCompassSVG('en');
      const kuaVi = V.renderKuaCompassSVG('vi');
      if (!loEn.startsWith('<svg') || !loVi.startsWith('<svg')) {
        fail('DOSSIER_VISUALS.renderLoShuGridSVG failed to render valid SVG.');
      }
      if (Array.isArray(lo.directions) && lo.directions.length > 0 && (!kuaEn.startsWith('<svg') || !kuaVi.startsWith('<svg'))) {
        fail('DOSSIER_VISUALS.renderKuaCompassSVG failed to render valid SVG.');
      }
    }

    // Verify graceful omission when grid.loShu is absent
    const savedLoShu = D.grid ? D.grid.loShu : undefined;
    if (D.grid) {
      D.grid.loShu = null;
      const omittedLo = V.renderLoShuGridSVG('en');
      const omittedKua = V.renderKuaCompassSVG('en');
      D.grid.loShu = savedLoShu;
      if (omittedLo !== '' || omittedKua !== '') {
        fail('renderLoShuGridSVG / renderKuaCompassSVG must return empty string when grid.loShu is absent.');
      }
    }

    // 4f. 12 focus months (1-12)
    const months = D.forecast && D.forecast.monthlyFocus;
    if (!Array.isArray(months) || months.length !== 12) {
      fail(`REPORT_DATA.forecast.monthlyFocus must contain exactly 12 months (found ${Array.isArray(months) ? months.length : 'none'}).`);
    } else {
      const seenMonths = new Set();
      for (const m of months) {
        if (!m || typeof m.m !== 'number' || m.m < 1 || m.m > 12) {
          fail(`REPORT_DATA.forecast.monthlyFocus contains invalid month number: ${m && m.m}`);
        } else {
          seenMonths.add(m.m);
        }
      }
      for (let num = 1; num <= 12; num++) {
        if (!seenMonths.has(num)) {
          fail(`REPORT_DATA.forecast.monthlyFocus is missing month ${num}.`);
        }
      }
    }

    // 4g. Daily guidance keys (1-9, 11, 22)
    const dg = D.forecast && D.forecast.dailyGuidance;
    if (!dg || typeof dg !== 'object') {
      fail('REPORT_DATA.forecast.dailyGuidance is missing.');
    } else {
      for (const key of REQUIRED_DAILY_KEYS) {
        const entry = dg[key] || dg[String(key)];
        if (!entry || !entry.en || !entry.vi || !entry.en.title || !entry.vi.title || !entry.en.aff || !entry.vi.aff || !entry.en.prompt || !entry.vi.prompt) {
          fail(`REPORT_DATA.forecast.dailyGuidance is missing complete bilingual en/vi entry for key ${key}.`);
        }
      }
    }

    // 4h. Non-empty transitConfig (cultural & literal: physical, mental, spiritual)
    const tc = D.temporal && D.temporal.transitConfig;
    if (!tc || typeof tc !== 'object') {
      fail('REPORT_DATA.temporal.transitConfig is missing.');
    } else {
      for (const mode of ['cultural', 'literal']) {
        const cfg = tc[mode];
        if (!cfg || typeof cfg !== 'object') {
          fail(`REPORT_DATA.temporal.transitConfig.${mode} is missing.`);
          continue;
        }
        for (const lane of ['physical', 'mental', 'spiritual']) {
          const seq = cfg[lane];
          if (!Array.isArray(seq) || seq.length === 0) {
            fail(`REPORT_DATA.temporal.transitConfig.${mode}.${lane} must be a non-empty array.`);
          } else {
            let total = 0;
            for (const unit of seq) {
              if (!unit || typeof unit.letter !== 'string' || !unit.letter.trim() || typeof unit.value !== 'number' || unit.value < 1 || unit.value > 9) {
                fail(`Invalid transit letter unit in transitConfig.${mode}.${lane}: ${JSON.stringify(unit)}`);
              } else {
                total += unit.value;
              }
            }
            if (total <= 0) {
              fail(`Total transit duration for transitConfig.${mode}.${lane} must be > 0.`);
            }
          }
        }
      }
    }

    // 4i. Defaults & Masters cross-checks
    if (D.defaults) {
      if (typeof D.defaults.selectedGridDigit !== 'number' || D.defaults.selectedGridDigit < 1 || D.defaults.selectedGridDigit > 9) {
        fail(`REPORT_DATA.defaults.selectedGridDigit must be 1–9 (got ${D.defaults.selectedGridDigit}).`);
      }
      if (!D.mastersAndKarmic || !D.mastersAndKarmic.masters || !D.mastersAndKarmic.masters[D.defaults.selectedMaster]) {
        fail(`REPORT_DATA.defaults.selectedMaster ("${D.defaults.selectedMaster}") does not exist in mastersAndKarmic.masters.`);
      }
      if (!D.temporal || typeof D.defaults.selectedAge !== 'number' || D.defaults.selectedAge < 0 || D.defaults.selectedAge > D.temporal.maxAge) {
        fail(`REPORT_DATA.defaults.selectedAge (${D.defaults.selectedAge}) is outside 0..${D.temporal && D.temporal.maxAge}.`);
      }
      const trajYears = (D.forecast && Array.isArray(D.forecast.rollingTrajectory))
        ? D.forecast.rollingTrajectory.map((r) => r.year)
        : [];
      if (!trajYears.includes(D.defaults.selectedTrajYear)) {
        fail(`REPORT_DATA.defaults.selectedTrajYear (${D.defaults.selectedTrajYear}) is not present in forecast.rollingTrajectory.`);
      }
    } else {
      fail('REPORT_DATA.defaults is missing.');
    }

    if (D.mastersAndKarmic && Array.isArray(D.mastersAndKarmic.masterOrder)) {
      for (const mk of D.mastersAndKarmic.masterOrder) {
        if (!D.mastersAndKarmic.masters || !D.mastersAndKarmic.masters[mk]) {
          fail(`REPORT_DATA.mastersAndKarmic.masterOrder references missing master key "${mk}".`);
        }
      }
    } else {
      fail('REPORT_DATA.mastersAndKarmic.masterOrder must be an array.');
    }

    // 4j. Resolve every auditId & auditIdAlt across REPORT_DATA + core runtime audit IDs
    const auditEntries = D.auditEntries || {};
    const auditIdsFound = new Set(CORE_AUDIT_IDS);

    function collectAuditIds(node, trail) {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        node.forEach((item, idx) => collectAuditIds(item, `${trail}[${idx}]`));
        return;
      }
      for (const [k, v] of Object.entries(node)) {
        if ((k === 'auditId' || k === 'auditIdAlt') && typeof v === 'string' && v.trim()) {
          auditIdsFound.add(v.trim());
        } else if (v && typeof v === 'object') {
          collectAuditIds(v, `${trail}.${k}`);
        }
      }
    }
    collectAuditIds(D, 'REPORT_DATA');

    for (const id of auditIdsFound) {
      const entry = auditEntries[id];
      if (!entry) {
        fail(`Unresolved auditId "${id}": no matching entry found in REPORT_DATA.auditEntries.`);
      } else if (!Array.isArray(entry.steps) || entry.steps.length === 0 || !entry.titleEn || !entry.titleVi) {
        fail(`REPORT_DATA.auditEntries["${id}"] must include titleEn, titleVi, and non-empty steps[].`);
      }
    }

    // 4k. Resolve every inline data-term="..." in REPORT_DATA and index.html + glossarySubjectNotes keys
    const validTermIds = new Set(G.terms.map((t) => t.id));
    const foundTerms = new Set();
    const termRegex = /data-term\s*=\s*["']([^"']+)["']/g;

    function scanStringsForTerms(node, trail) {
      if (typeof node === 'string') {
        let match;
        while ((match = termRegex.exec(node)) !== null) {
          const termId = match[1].trim();
          foundTerms.add(termId);
          if (!validTermIds.has(termId)) {
            fail(`Unresolved inline data-term="${termId}" at ${trail} (not found in js/glossary.js).`);
          }
        }
        return;
      }
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        node.forEach((item, idx) => scanStringsForTerms(item, `${trail}[${idx}]`));
        return;
      }
      for (const [k, v] of Object.entries(node)) {
        scanStringsForTerms(v, `${trail}.${k}`);
      }
    }
    scanStringsForTerms(D, 'REPORT_DATA');
    scanStringsForTerms(indexHtml, 'index.html');

    if (D.glossarySubjectNotes && typeof D.glossarySubjectNotes === 'object') {
      for (const noteKey of Object.keys(D.glossarySubjectNotes)) {
        if (!validTermIds.has(noteKey)) {
          fail(`REPORT_DATA.glossarySubjectNotes contains unknown glossary term key "${noteKey}".`);
        }
      }
    }

    // 4l. Runtime smoke test of DOSSIER_ENGINE
    try {
      const sampleDay = E.getPersonalDay(D.forecast.focusYear, D.subject.birthMonth, D.subject.birthDay);
      if (!sampleDay || !sampleDay.display || !sampleDay.guidance) {
        fail('DOSSIER_ENGINE.getPersonalDay returned an incomplete result.');
      }
      const sampleEssCult = E.getEssenceForAge(D.defaults.selectedAge, 'cultural');
      const sampleEssLit = E.getEssenceForAge(D.defaults.selectedAge, 'literal');
      if (!sampleEssCult.display || !sampleEssLit.display) {
        fail('DOSSIER_ENGINE.getEssenceForAge returned an incomplete result.');
      }
    } catch (err) {
      fail(`DOSSIER_ENGINE smoke test threw an error: ${err.message}`);
    }

    stats = {
      jsChecked: jsFiles.length,
      pages: D.pages.length,
      gridCells: Object.keys(cells || {}).length,
      focusMonths: Array.isArray(months) ? months.length : 0,
      dailyKeys: REQUIRED_DAILY_KEYS.length,
      auditIds: auditIdsFound.size,
      inlineTerms: foundTerms.size,
      hasLoShu: Boolean(D.grid && D.grid.loShu),
      storageKey,
    };
  }
}

/* --------------------------------------------------------------------------
   5. Report Result
   -------------------------------------------------------------------------- */
if (errors.length > 0) {
  console.error(`\n[validate-dossier] FAILED with ${errors.length} error(s):\n`);
  errors.forEach((msg, idx) => {
    console.error(`  ${idx + 1}. ${msg}`);
  });
  console.error('');
  process.exit(1);
}

console.log(
  `[validate-dossier] OK — ${stats.jsChecked} JS files syntax-checked · ` +
  `${stats.pages} pages · ${stats.gridCells} grid cells · ${stats.focusMonths} focus months · ` +
  `${stats.dailyKeys} daily guidance keys · ${stats.auditIds} auditIds & ${stats.inlineTerms} data-term refs resolved · ` +
  `Lo Shu ${stats.hasLoShu ? 'active (omission verified)' : 'omitted cleanly'} · storageKey="${stats.storageKey}"`
);
