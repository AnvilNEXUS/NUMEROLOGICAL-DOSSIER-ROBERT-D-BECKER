/* ==========================================================================
   js/app.js — Subject-Agnostic Interactive Dossier Controller
   Reads all subject content from window.REPORT_DATA and generic chrome from
   window.UI_STRINGS. Hash-routed 9-page architecture · 3D Flip Wave ·
   Hover-Aware Popovers · LocalStorage Journal Persistence
   ========================================================================== */

(function (global) {
  'use strict';

  var D = null;
  var U = null;
  var G = null;
  var E = null;
  var V = null;
  var STORAGE_KEY = 'illuminated_dossier_v1';
  var PAGES = [];

  var NOW = new Date();
  var INIT_YEAR = NOW.getFullYear();
  var INIT_MONTH = NOW.getMonth() + 1;
  var INIT_DAY = NOW.getDate();

  var state = {
    activePage: 'overview',
    theme: 'light',
    lang: 'en',
    perspective: 'all',
    method: 'horizontal',
    talentSlider: 55,
    workbenchFilter: 'all',
    culturalLens: 'cultural',
    selectedTile: { name: 'birth', idx: 0 },
    planesTab: 'planes',
    gridLayer: 'birth',
    selectedGridDigit: 1,
    selectedMaster: '',
    masterVoltage: 50,
    selectedAge: 0,
    transitMapping: 'cultural',
    selectedTrajYear: INIT_YEAR,
    calYear: INIT_YEAR,
    calMonth: INIT_MONTH,
    calDay: INIT_DAY,
    monthFilterFocus: 'all',
    chaldeanLens: 'goodman',
    glossaryCat: 'all',
    glossaryQuery: '',
    journal: {
      checks: {},
      notes: {}
    }
  };

  /* -------------------- Persistence & Toast Helpers -------------------- */
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved.theme === 'dark' || saved.theme === 'light') state.theme = saved.theme;
      if (saved.lang === 'vi' || saved.lang === 'en') state.lang = saved.lang;
      if (saved.method === 'horizontal' || saved.method === 'component') state.method = saved.method;
      if (saved.perspective === 'all' || saved.perspective === 'birth' || saved.perspective === 'daily') state.perspective = saved.perspective;
      if (saved.journal && typeof saved.journal === 'object') {
        state.journal.checks = saved.journal.checks || {};
        state.journal.notes = saved.journal.notes || {};
      }
    } catch (_err) {
      // Ignore malformed localStorage gracefully
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        lang: state.lang,
        method: state.method,
        perspective: state.perspective,
        journal: state.journal
      }));
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function showToast(msg) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    var el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3000);
  }

  function t(en, vi) {
    return state.lang === 'vi' ? vi : en;
  }

  function loc(pair, langOverride) {
    var lng = langOverride || state.lang;
    return lng === 'vi' ? pair.vi : pair.en;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formulaBtn(label, auditId, tone) {
    var cls = 'formula-trigger' + (tone ? ' tone-' + tone : '');
    return '<button type="button" class="' + cls + '" data-audit="' + auditId + '" title="' + loc(U.common.inspectCalculationTitle) + '">' +
      escapeHtml(label) + '<span class="formula-sigma" aria-hidden="true">∑</span></button>';
  }

  var FLIP_ICON_SVG =
    '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2.5 7.5a5.5 5.5 0 0 1 9.6-3.6L13.5 5.3M13.5 2.5v2.8h-2.8M13.5 8.5a5.5 5.5 0 0 1-9.6 3.6L2.5 10.7M2.5 13.5v-2.8h2.8" />' +
    '</svg>';

  function buildFlipCard(opts) {
    var flipped = state.lang === 'vi' ? ' is-flipped' : '';
    var cls = 'flip-card' + flipped + (opts.extraClass ? ' ' + opts.extraClass : '');
    return (
      '<article class="' + cls + '" tabindex="0" role="region" aria-label="' + escapeHtml(opts.ariaLabel || U.common.bilingualCardAria) + '"' + (opts.id ? ' id="' + opts.id + '"' : '') + '>' +
        '<div class="flip-card-inner">' +
          '<div class="flip-face flip-face-front">' +
            '<span class="flip-cue" aria-hidden="true"><span class="active-lang-mark">EN</span> · VI ' + FLIP_ICON_SVG + '</span>' +
            opts.frontHtml +
          '</div>' +
          '<div class="flip-face flip-face-back">' +
            '<span class="flip-cue" aria-hidden="true">EN · <span class="active-lang-mark">VI</span> ' + FLIP_ICON_SVG + '</span>' +
            opts.backHtml +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function hydrateStaticChrome() {
    var brandLink = document.getElementById('brand-lockup');
    var brandTitle = document.getElementById('brand-title');
    if (brandLink) brandLink.setAttribute('aria-label', D.documentMeta.brandAriaLabel);
    if (brandTitle) brandTitle.textContent = D.documentMeta.brandTitle;

    PAGES.forEach(function (pg) {
      var navEl = document.querySelector('.nav-link[data-nav="' + pg.id + '"]');
      if (navEl) {
        navEl.setAttribute('data-en', pg.navEn);
        navEl.setAttribute('data-vi', pg.navVi);
      }
    });

    var pBirth = document.getElementById('btn-perspective-birth');
    if (pBirth) {
      pBirth.setAttribute('data-en', U.controlRibbon.birthPrefix.en + ' ' + D.subject.birthName);
      pBirth.setAttribute('data-vi', U.controlRibbon.birthPrefix.vi + ' ' + D.subject.birthName);
    }

    var pDaily = document.getElementById('btn-perspective-daily');
    if (pDaily) {
      pDaily.setAttribute('data-en', U.controlRibbon.dailyPrefix.en + ' ' + D.subject.dailyName);
      pDaily.setAttribute('data-vi', U.controlRibbon.dailyPrefix.vi + ' ' + D.subject.dailyName);
    }

    var mHoriz = document.getElementById('btn-method-horizontal');
    if (mHoriz) {
      mHoriz.setAttribute('data-en', U.controlRibbon.horizontalPrefix.en + ' (' + D.subject.lifePathHorizontal + ')');
      mHoriz.setAttribute('data-vi', U.controlRibbon.horizontalPrefix.vi + ' (' + D.subject.lifePathHorizontal + ')');
    }

    var mComp = document.getElementById('btn-method-component');
    if (mComp) {
      mComp.setAttribute('data-en', U.controlRibbon.componentPrefix.en + ' (' + D.subject.lifePathComponent + ')');
      mComp.setAttribute('data-vi', U.controlRibbon.componentPrefix.vi + ' (' + D.subject.lifePathComponent + ')');
    }
  }

  /* -------------------- Section 1: Overview & Signature Hero -------------------- */
  function renderOverview() {
    var container = document.getElementById('overview');
    if (!container) return;

    var todayCalc = E.getPersonalDay(NOW.getFullYear(), NOW.getMonth() + 1, NOW.getDate());
    var todayLabelEn = NOW.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    var todayLabelVi = NOW.toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });

    var heroCard = buildFlipCard({
      id: 'hero-flip-card',
      ariaLabel: 'Executive Archetype Portrait',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + D.hero.en.kicker + '</div>' +
          '<h1 id="heading-overview" class="hero-headline">' + D.hero.en.title + '</h1>' +
          '<p class="hero-subline">' + D.hero.en.subtitle + '</p>' +
        '</div>' +
        '<p class="card-body-prose">' + D.hero.en.p1 + '</p>' +
        '<p class="card-body-prose">' + D.hero.en.p2 + '</p>' +
        '<p class="card-body-prose">' + D.hero.en.p3 + '</p>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + D.hero.vi.kicker + '</div>' +
          '<h2 class="hero-headline">' + D.hero.vi.title + '</h2>' +
          '<p class="hero-subline">' + D.hero.vi.subtitle + '</p>' +
        '</div>' +
        '<p class="card-body-prose">' + D.hero.vi.p1 + '</p>' +
        '<p class="card-body-prose">' + D.hero.vi.p2 + '</p>' +
        '<p class="card-body-prose">' + D.hero.vi.p3 + '</p>'
    });

    var dimBirth = state.perspective === 'daily' ? ' col-dimmed' : '';
    var dimDaily = state.perspective === 'birth' ? ' col-dimmed' : '';

    var rowsHtml = D.signatureMatrix.map(function (row) {
      return (
        '<tr class="' + (row.resonance ? 'is-resonance-row' : '') + '">' +
          '<td><strong>' + t(row.metricEn, row.metricVi) + '</strong></td>' +
          '<td>' + (row.natal ? formulaBtn(row.natal.label, row.natal.auditId, row.natal.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td class="' + dimBirth + '">' + (row.birth ? formulaBtn(row.birth.label, row.birth.auditId, row.birth.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td class="' + dimDaily + '">' + (row.daily ? formulaBtn(row.daily.label, row.daily.auditId, row.daily.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td>' + t(row.synthesisEn, row.synthesisVi) + '</td>' +
        '</tr>'
      );
    }).join('');

    var rc = D.overview.resonanceConnector;

    container.innerHTML =
      heroCard +
      '<div class="today-bar">' +
        '<div class="today-metrics">' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + loc(U.overview.todayAlignment) + ' · ' + t(todayLabelEn, todayLabelVi) + '</span>' +
            '<span class="today-metric-value">' + loc(U.overview.personalDay) + todayCalc.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + loc(U.overview.personalMonth) + '</span>' +
            '<span class="today-metric-value">' + todayCalc.pm.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + loc(U.overview.personalYear) + ' (' + todayCalc.year + ')</span>' +
            '<span class="today-metric-value">' + todayCalc.py.component.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + loc(U.overview.activeEssence) + ' (' + loc(U.common.ageWord) + todayCalc.age + ')</span>' +
            '<span class="today-metric-value" style="color:var(--accent-indigo)">' + todayCalc.essence.display + '</span>' +
          '</div>' +
        '</div>' +
        '<a href="#calendar" class="today-cta">' + loc(U.overview.openDailyCompass) + '</a>' +
      '</div>' +

      '<div class="surface-card" style="margin-top:1.35rem">' +
        '<div class="surface-card-header">' +
          '<div>' +
            '<h2 class="surface-card-title">' + loc(U.overview.matrixTitle) + '</h2>' +
            '<div class="meta-line">' +
              '<span>' + loc(U.overview.natalPrefix) + ' ' + t(D.subject.birthDate, D.subject.birthDateVi) + '</span><span class="meta-sep">·</span>' +
              '<span>' + loc(U.overview.matrixHint) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="matrix-table-wrap">' +
          '<table class="editorial-table">' +
            '<thead>' +
              '<tr>' +
                '<th>' + loc(U.overview.colMetric) + '</th>' +
                '<th>' + t(U.overview.colNatal.en + ' (' + D.subject.birthDate + ')', U.overview.colNatal.vi) + '</th>' +
                '<th class="' + dimBirth + '">' + escapeHtml(D.subject.birthName) + '</th>' +
                '<th class="' + dimDaily + '">' + escapeHtml(D.subject.dailyName) + '</th>' +
                '<th>' + loc(U.overview.colSynthesis) + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="resonance-banner">' +
          '<div><strong>' + loc(rc.bannerTitle) + '</strong> ' + loc(rc.bannerBody) + '</div>' +
          '<div class="svg-frame" style="max-width:460px">' + V.renderResonanceConnectorSVG(state.lang) + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="folio-index-wrap">' +
        '<div class="surface-card-header" style="border-bottom:0;padding-bottom:.4rem">' +
          '<div>' +
            '<span class="section-kicker">' + loc(U.overview.folioKicker) + '</span>' +
            '<h2 class="surface-card-title">' + loc(U.overview.folioTitle) + '</h2>' +
          '</div>' +
        '</div>' +
        '<div class="folio-index-grid">' +
          PAGES.slice(1).map(function (pg) {
            return (
              '<a href="#' + pg.id + '" class="folio-index-card">' +
                '<span class="folio-index-num">' + loc(U.common.pageWord) + pg.num + '</span>' +
                '<span class="folio-index-title">' + t(pg.en, pg.vi) + '</span>' +
                '<span class="folio-index-desc">' + t(pg.descEn, pg.descVi) + '</span>' +
              '</a>'
            );
          }).join('') +
        '</div>' +
      '</div>';
  }

  /* -------------------- Section 2: The Big Six Core Blueprint -------------------- */
  function getTalentReadout(sliderCfg, value, faceLang) {
    if (!sliderCfg) return '';
    if (value < 38) return loc(sliderCfg.lowReadout, faceLang);
    if (value > 64) return loc(sliderCfg.highReadout, faceLang);
    return loc(sliderCfg.midReadout, faceLang);
  }

  function buildBigSixMiniVisual(item, faceLang) {
    if (item.interactiveType === 'lifepath-toggle') {
      var activeVal = state.method === 'horizontal' ? item.displayHoriz : item.displayComp;
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap">' +
            '<span class="meta-line"><strong>' + loc(U.blueprint.activeMethod, faceLang) + '</strong> ' + activeVal + ' (' + loc(U.blueprint.verticalPrefix, faceLang) + ' ' + item.displayVert + ')</span>' +
            '<div class="segmented-control">' +
              '<button type="button" class="seg-btn ' + (state.method === 'horizontal' ? 'is-active' : '') + '" data-method="horizontal">' + item.displayHoriz + '</button>' +
              '<button type="button" class="seg-btn ' + (state.method === 'component' ? 'is-active' : '') + '" data-method="component">' + item.displayComp + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'talent-slider' && item.sliderConfig) {
      var v = state.talentSlider;
      var sc = item.sliderConfig;
      var readout = getTalentReadout(sc, v, faceLang);
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--ink-muted)">' +
            '<span>' + escapeHtml(sc.leftLabel) + '</span><span>' + escapeHtml(sc.rightLabel) + '</span>' +
          '</div>' +
          '<input type="range" class="spectrum-range" min="0" max="100" value="' + v + '" data-talent-slider aria-label="' + escapeHtml(sc.ariaLabel) + '" />' +
          '<div style="font-size:.79rem;color:var(--accent-jade);font-weight:500" data-talent-readout>' + escapeHtml(readout) + '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'vowel-highlight') {
      var birthChips = D.letterTables.birthName.map(function (c) {
        return '<span class="letter-mini-chip ' + (c.type === 'Vowel' ? 'is-vowel' : '') + '">' + c.letter + '</span>';
      }).join('');
      var dailyChips = D.letterTables.dailyName.map(function (c) {
        return '<span class="letter-mini-chip ' + (c.type === 'Vowel' ? 'is-vowel' : '') + '">' + c.letter + '</span>';
      }).join('');
      return (
        '<div class="mini-interactive-strip no-flip">' +
          (item.vowelStripLabel ? '<div style="font-size:.75rem;color:var(--ink-muted)">' + loc(item.vowelStripLabel, faceLang) + '</div>' : '') +
          '<div class="vowel-chip-row">' + birthChips + ' <span class="bigsix-shift-arrow">→</span> ' + dailyChips + '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'resonance-link' && item.resonanceStripText) {
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="font-size:.8rem;color:var(--accent-indigo);font-weight:600">' +
            loc(item.resonanceStripText, faceLang) +
          '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'activated-meter') {
      var actPct = typeof item.activationPct === 'number' ? item.activationPct : 100;
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--accent-indigo);font-weight:600">' +
            '<span>' + (item.activationStripLeft ? loc(item.activationStripLeft, faceLang) : '') + '</span><span>' + (item.activationStripRight ? loc(item.activationStripRight, faceLang) : '') + '</span>' +
          '</div>' +
          '<div style="height:6px;border-radius:99px;background:var(--border-hairline);overflow:hidden">' +
            '<div style="width:' + actPct + '%;height:100%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-indigo))"></div>' +
          '</div>' +
        '</div>'
      );
    }
    return '';
  }

  function renderBlueprint() {
    var container = document.getElementById('blueprint');
    if (!container) return;

    var cardsHtml = D.bigSix.map(function (item) {
      function buildFace(faceLang) {
        var copy = item[faceLang];
        var valRow = '';
        if (item.id === 'life-path') {
          var mainVal = state.method === 'horizontal' ? item.displayHoriz : item.displayComp;
          var altVal = state.method === 'horizontal' ? item.displayComp : item.displayHoriz;
          valRow = '<div class="bigsix-number-row">' +
            '<span class="bigsix-primary-val" style="color:var(--accent-indigo)">' + formulaBtn(mainVal, item.auditId, 'indigo') + '</span>' +
            '<span class="meta-line">' + formulaBtn(altVal, item.auditId, 'gold') + ' · ' + formulaBtn(item.displayVert, item.auditId, 'gold') + '</span>' +
          '</div>';
        } else {
          valRow = '<div class="bigsix-number-row">' +
            '<span class="bigsix-primary-val">' + formulaBtn(item.birthVal, item.auditId, item.tone) + '</span>' +
            '<span class="bigsix-shift-arrow">→</span>' +
            '<span class="bigsix-primary-val">' + formulaBtn(item.dailyVal, item.auditIdAlt || item.auditId, 'jade') + '</span>' +
          '</div>';
        }

        return (
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + copy.kicker + '</div>' +
            '<h3 class="card-title">' + copy.title + '</h3>' +
          '</div>' +
          valRow +
          buildBigSixMiniVisual(item, faceLang) +
          '<p class="card-body-prose">' + copy.summary + '</p>' +
          '<div class="card-split-notes">' +
            '<div><span class="note-block-label note-light">' + loc(U.blueprint.lightExpression, faceLang) + '</span><div class="note-block-text">' + copy.light + '</div></div>' +
            '<div><span class="note-block-label note-shadow">' + loc(U.blueprint.shadowWatchOuts, faceLang) + '</span><div class="note-block-text">' + copy.shadow + '</div></div>' +
          '</div>' +
          '<div class="card-integration"><strong>' + loc(D.subject.lifeStageIntegrationLabel, faceLang) + '</strong> ' + copy.integration + '</div>'
        );
      }

      return buildFlipCard({
        id: 'bigsix-' + item.id,
        ariaLabel: item.en.title,
        frontHtml: buildFace('en'),
        backHtml: buildFace('vi')
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.blueprint.kicker) + '</span>' +
          '<h2 id="heading-blueprint" class="section-title">' + loc(U.blueprint.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(U.blueprint.subtitle) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="grid-2">' + cardsHtml + '</div>';
  }

  /* -------------------- Section 3: Deep Name Architecture -------------------- */
  function isTileSpecial(nameKey, pos) {
    var lens = D.deepName.culturalLenses[state.culturalLens];
    if (!lens) return false;
    return nameKey === lens.targetName && lens.specialPositions.indexOf(pos) !== -1;
  }

  function tileMatchesFilter(item, nameKey) {
    if (state.workbenchFilter === 'all') return true;
    if (state.workbenchFilter === 'vowels') return item.type === 'Vowel';
    if (state.workbenchFilter === 'consonants') return item.type === 'Consonant';
    if (state.workbenchFilter === 'divergent') return item.pythagorean !== item.chaldean;
    if (state.workbenchFilter === 'special') return isTileSpecial(nameKey, item.position);
    return true;
  }

  function renderNameShift() {
    var container = document.getElementById('name-shift');
    if (!container) return;

    function buildTileRow(list, nameKey) {
      var html = '';
      var prevWord = null;
      list.forEach(function (item, idx) {
        if (prevWord !== null && prevWord !== item.word) {
          html += '<span class="word-divider" aria-hidden="true"></span>';
        }
        prevWord = item.word;
        var matched = tileMatchesFilter(item, nameKey);
        var isSel = state.selectedTile.name === nameKey && state.selectedTile.idx === idx;
        var isDiv = item.pythagorean !== item.chaldean;
        var isSpec = isTileSpecial(nameKey, item.position);
        var cls = 'letter-tile' +
          (isSel ? ' is-selected' : '') +
          (!matched ? ' is-dimmed' : '') +
          (isDiv && state.workbenchFilter === 'divergent' ? ' is-divergent' : '') +
          (isSpec && state.workbenchFilter === 'special' ? ' is-special' : '');

        html += '<button type="button" class="' + cls + '" data-tile-name="' + nameKey + '" data-tile-idx="' + idx + '">' +
          '<span class="tile-char">' + item.letter + '</span>' +
          '<span class="tile-vals">P' + item.pythagorean + '·C' + item.chaldean + '</span>' +
          '<span class="tile-role-dot">' + (item.type === 'Vowel' ? 'V' : 'C') + (isDiv ? ' ≠' : '') + '</span>' +
        '</button>';
      });
      return html;
    }

    var selList = state.selectedTile.name === 'daily' ? D.letterTables.dailyName : D.letterTables.birthName;
    var selItem = selList[state.selectedTile.idx] || selList[0];
    var lenses = D.deepName.culturalLenses;
    var lens = lenses[state.culturalLens];

    var lessonsHtml = D.deepName.karmicLessons.map(function (ls) {
      var copy = ls[state.lang];
      return (
        '<div class="lesson-comp-item">' +
          '<strong>' + copy.title + '</strong>' +
          '<p style="font-size:.83rem;margin:.35rem 0 0">' + copy.desc + '</p>' +
          '<span class="comp-status-text">✓ ' + copy.comp + '</span>' +
        '</div>'
      );
    }).join('');

    var subCardsHtml = D.deepName.subCards.map(function (sc) {
      return buildFlipCard({
        id: 'deep-' + sc.id,
        ariaLabel: sc.en.title,
        frontHtml:
          '<div class="flip-face-header"><div class="card-kicker">' + sc.en.kicker + '</div><h3 class="card-title">' + sc.en.title + '</h3></div>' +
          '<p class="card-body-prose">' + sc.en.body + '</p>' +
          '<div>' + formulaBtn(U.common.inspectCalculationBtn.en, sc.auditId, 'gold') + '</div>',
        backHtml:
          '<div class="flip-face-header"><div class="card-kicker">' + sc.vi.kicker + '</div><h3 class="card-title">' + sc.vi.title + '</h3></div>' +
          '<p class="card-body-prose">' + sc.vi.body + '</p>' +
          '<div>' + formulaBtn(U.common.inspectCalculationBtn.vi, sc.auditId, 'gold') + '</div>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.nameShift.kicker) + '</span>' +
          '<h2 id="heading-name-shift" class="section-title">' + loc(U.nameShift.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(D.deepName.subtitle) + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card stack-md">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.85rem">' +
          '<div class="segmented-control" role="group" aria-label="Letter Filter">' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'all' ? 'is-active' : '') + '" data-wb-filter="all">' + loc(U.nameShift.filterAll) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'vowels' ? 'is-active' : '') + '" data-wb-filter="vowels">' + loc(U.nameShift.filterVowels) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'consonants' ? 'is-active' : '') + '" data-wb-filter="consonants">' + loc(U.nameShift.filterConsonants) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'special' ? 'is-active' : '') + '" data-wb-filter="special">' + loc(U.nameShift.filterSpecial) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'divergent' ? 'is-active' : '') + '" data-wb-filter="divergent">' + loc(D.deepName.divergentFilterLabel) + '</button>' +
          '</div>' +

          '<div class="segmented-control" role="group" aria-label="Cultural Lens">' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'cultural' ? 'is-active' : '') + '" data-cultural-lens="cultural">' + t(lenses.cultural.btnEn, lenses.cultural.btnVi) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'literal' ? 'is-active' : '') + '" data-cultural-lens="literal">' + t(lenses.literal.btnEn, lenses.literal.btnVi) + '</button>' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'daily' ? 'is-active' : '') + '" data-cultural-lens="daily">' + t(lenses.daily.btnEn, lenses.daily.btnVi) + '</button>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="meta-line" style="margin-bottom:.5rem"><strong>' + escapeHtml(D.subject.birthName) + '</strong><span class="meta-sep">·</span><span>' + loc(D.deepName.birthRowSummary) + '</span><span class="meta-sep">·</span>' + formulaBtn(D.deepName.birthRowBadge, 'expression-birth', 'gold') + '</div>' +
          '<div class="workbench-tiles-row">' + buildTileRow(D.letterTables.birthName, 'birth') + '</div>' +
        '</div>' +

        '<div>' +
          '<div class="meta-line" style="margin-bottom:.5rem"><strong>' + escapeHtml(D.subject.dailyName) + '</strong><span class="meta-sep">·</span><span>' + loc(D.deepName.dailyRowSummary) + '</span><span class="meta-sep">·</span>' + formulaBtn(D.deepName.dailyRowBadge, 'expression-daily', 'jade') + '</div>' +
          '<div class="workbench-tiles-row">' + buildTileRow(D.letterTables.dailyName, 'daily') + '</div>' +
        '</div>' +

        '<div class="tile-inspector-readout">' +
          '<div><strong>' + loc(U.nameShift.selectedTile) + '</strong> <span class="tabular">' + selItem.letter + '</span> (' + selItem.word + ' #' + selItem.position + ') · ' + selItem.type + ' · Pyth <strong>' + selItem.pythagorean + '</strong> · Chald <strong>' + selItem.chaldean + '</strong> · ' + selItem.plane + ' / ' + selItem.mode + '</div>' +
          '<div style="color:var(--accent-gold);font-family:var(--font-mono);font-size:.78rem">' + loc(U.nameShift.cornerstone) + ': ' + lens.cornerstone + ' · ' + loc(U.nameShift.firstVowel) + ': ' + lens.firstVowel + ' · ' + loc(U.nameShift.capstone) + ': ' + lens.capstone + '</div>' +
        '</div>' +
        '<p class="card-body-prose" style="margin:0">' + lens[state.lang] + '</p>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:1.35rem">' +
        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<div>' +
              '<h3 class="surface-card-title">' + loc(U.nameShift.inclusionTitle) + '</h3>' +
              '<div class="meta-line"><span>' + loc(D.deepName.inclusionMetaLine) + '</span><span class="meta-sep">·</span>' + formulaBtn(U.nameShift.inclusionAuditBtn, 'inclusion-audit', 'gold') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderInclusionChartSVG(state.lang) + '</div>' +
        '</div>' +

        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<div>' +
              '<h3 class="surface-card-title">' + loc(U.nameShift.planesModesTitle) + '</h3>' +
              '<div class="meta-line"><span>' + loc(U.nameShift.planesModesSub) + '</span></div>' +
            '</div>' +
            '<div class="segmented-control">' +
              '<button type="button" class="seg-btn ' + (state.planesTab === 'planes' ? 'is-active' : '') + '" data-planes-tab="planes">' + loc(U.nameShift.tabPlanes) + '</button>' +
              '<button type="button" class="seg-btn ' + (state.planesTab === 'modes' ? 'is-active' : '') + '" data-planes-tab="modes">' + loc(U.nameShift.tabModes) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderPlanesModesSVG(state.planesTab, state.lang) + '</div>' +
          '<p class="card-body-prose" style="margin-top:.85rem;font-size:.86rem">' + loc(D.deepName.planesTakeaway) + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card" style="margin-top:1.35rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + loc(D.deepName.karmicLessonsHeading) + '</h3>' +
        '</div>' +
        '<div class="lesson-comp-list">' + lessonsHtml + '</div>' +
      '</div>' +

      (D.deepName.etymology && D.deepName.etymology.length
        ? '<div class="surface-card" style="margin-top:1.35rem">' +
            '<div class="surface-card-header">' +
              '<div>' +
                '<h3 class="surface-card-title">' + (D.deepName.etymologyHeading ? loc(D.deepName.etymologyHeading) : t('Sino-Vietnamese Etymology & Symbolic Architecture', 'Ngữ Nghĩa Hán-Việt & Biểu Tượng Họ Tên')) + '</h3>' +
                (D.deepName.etymologySubtitle ? '<p class="card-body-prose" style="margin:.35rem 0 0;font-size:.86rem">' + loc(D.deepName.etymologySubtitle) + '</p>' : '') +
              '</div>' +
            '</div>' +
            '<div class="grid-2">' +
              D.deepName.etymology.map(function (et) {
                return (
                  '<div style="padding:.85rem 1rem;border-radius:10px;background:var(--bg-surface-alt);border:1px solid var(--border-hairline)">' +
                    '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:.5rem;flex-wrap:wrap">' +
                      '<strong style="font-family:var(--font-display);font-size:1.05rem;color:var(--ink-primary)">' + escapeHtml(et.word) + ' <span style="color:var(--accent-gold);font-weight:500">· ' + escapeHtml(et.hanViet) + '</span></strong>' +
                      '<span class="tabular" style="font-size:.78rem;color:var(--ink-muted)">' + escapeHtml(et.rawRoot) + '</span>' +
                    '</div>' +
                    '<div class="tabular" style="font-size:.74rem;color:var(--accent-indigo);margin:.25rem 0 .45rem">' + escapeHtml(et.letters) + '</div>' +
                    '<p style="font-size:.85rem;margin:0;line-height:1.58">' + escapeHtml(et[state.lang]) + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        : '') +

      (D.deepName.nameVariants && D.deepName.nameVariants.length
        ? '<div class="surface-card" style="margin-top:1.35rem">' +
            '<div class="surface-card-header">' +
              '<div>' +
                '<h3 class="surface-card-title">' + (D.deepName.variantsHeading ? loc(D.deepName.variantsHeading) : t('Five-Signature Identity Comparator', 'Bảng Đối Chiếu 5 Phiên Bản Chữ Ký')) + '</h3>' +
                (D.deepName.variantsSubtitle ? '<p class="card-body-prose" style="margin:.35rem 0 0;font-size:.86rem">' + loc(D.deepName.variantsSubtitle) + '</p>' : '') +
              '</div>' +
            '</div>' +
            '<div class="matrix-table-wrap">' +
              '<table class="editorial-table">' +
                '<thead><tr>' +
                  '<th>' + t('Signature', 'Chữ Ký') + '</th>' +
                  '<th>' + t('Context', 'Ngữ Cảnh') + '</th>' +
                  '<th>' + t('Pyth Expr', 'SM Pyth') + '</th>' +
                  '<th>' + t('Soul Urge', 'Linh Hồn') + '</th>' +
                  '<th>' + t('Personality', 'Nhân Cách') + '</th>' +
                  '<th>' + t('Chaldean', 'Chaldean') + '</th>' +
                  '<th>' + t('Strategic Effect', 'Hiệu Ứng Ứng Dụng') + '</th>' +
                '</tr></thead>' +
                '<tbody>' +
                  D.deepName.nameVariants.map(function (nv) {
                    return (
                      '<tr class="' + (nv.highlight ? 'is-resonance-row' : '') + '">' +
                        '<td><strong>' + escapeHtml(nv.signature) + '</strong></td>' +
                        '<td>' + escapeHtml(t(nv.roleEn, nv.roleVi)) + '</td>' +
                        '<td class="tabular"><strong>' + escapeHtml(nv.pythExpr) + '</strong></td>' +
                        '<td class="tabular">' + escapeHtml(nv.pythSu) + '</td>' +
                        '<td class="tabular">' + escapeHtml(nv.pythPers) + '</td>' +
                        '<td class="tabular"><strong>' + escapeHtml(nv.chaldean) + '</strong></td>' +
                        '<td style="font-size:.84rem">' + escapeHtml(t(nv.effectEn, nv.effectVi)) + '</td>' +
                      '</tr>'
                    );
                  }).join('') +
                '</tbody>' +
              '</table>' +
            '</div>' +
            (D.deepName.variantsWarning ? '<div class="card-integration" style="margin-top:.85rem">' + loc(D.deepName.variantsWarning) + '</div>' : '') +
          '</div>'
        : '') +

      '<div class="grid-2" style="margin-top:1.35rem">' + subCardsHtml + '</div>';
  }

  /* -------------------- Section 4: 3x3 Pythagorean Birth Grid -------------------- */
  function renderGridSection() {
    var container = document.getElementById('grid');
    if (!container) return;

    var d = state.selectedGridDigit;
    var cell = D.grid.cells[d];

    var cellCard = buildFlipCard({
      id: 'grid-cell-card',
      ariaLabel: 'Pythagorean Grid Cell ' + d,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + U.grid.cellKickerPrefix.en + d + ' · ' + cell.plane + ' ' + U.grid.planeWord.en + '</div>' +
          '<h3 class="card-title">' + cell.en.title + '</h3>' +
        '</div>' +
        '<div class="meta-line"><span>' + U.grid.natalCountLabel.en + ' <strong>' + cell.natal + '×</strong></span><span class="meta-sep">·</span><span>' + U.grid.plusBirthLabel.en + ' <strong>' + (cell.natal + cell.birthAdded) + '×</strong></span><span class="meta-sep">·</span><span>+ ' + escapeHtml(D.subject.dailyName) + ': <strong>' + (cell.natal + cell.dailyAdded) + '×</strong></span></div>' +
        '<p class="card-body-prose">' + cell.en.natalDesc + '</p>' +
        '<div class="card-integration"><strong>' + U.grid.overlayEffectLabel.en + '</strong> ' + cell.en.overlayDesc + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + U.grid.cellKickerPrefix.vi + d + ' · ' + U.grid.planeWord.vi + ' ' + cell.plane + '</div>' +
          '<h3 class="card-title">' + cell.vi.title + '</h3>' +
        '</div>' +
        '<div class="meta-line"><span>' + U.grid.natalCountLabel.vi + ' <strong>' + cell.natal + '×</strong></span><span class="meta-sep">·</span><span>' + U.grid.plusBirthLabel.vi + ' <strong>' + (cell.natal + cell.birthAdded) + '×</strong></span><span class="meta-sep">·</span><span>+ ' + escapeHtml(D.subject.dailyName) + ': <strong>' + (cell.natal + cell.dailyAdded) + '×</strong></span></div>' +
        '<p class="card-body-prose">' + cell.vi.natalDesc + '</p>' +
        '<div class="card-integration"><strong>' + U.grid.overlayEffectLabel.vi + '</strong> ' + cell.vi.overlayDesc + '</div>'
    });

    var arrowsHtml = D.grid.arrows.map(function (ar) {
      var active = ar.cells.every(function (digit) {
        var c = D.grid.cells[digit];
        var add = state.gridLayer === 'birth' ? c.birthAdded : (state.gridLayer === 'daily' ? c.dailyAdded : 0);
        return (c.natal + add) > 0;
      });
      return (
        '<div style="padding:.7rem .85rem;border-radius:8px;background:var(--bg-surface-alt);border:1px solid ' + (active ? 'var(--accent-jade)' : 'var(--border-hairline)') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:.5rem">' +
            '<strong>' + ar.id + ' · ' + (state.lang === 'vi' ? ar.vi.name : ar.en.name) + '</strong>' +
            '<span class="tabular" style="font-size:.74rem;color:' + (active ? 'var(--accent-jade)' : 'var(--ink-muted)') + '">' + (active ? loc(U.grid.activeBadge) : loc(U.grid.unlockViaNameBadge)) + '</span>' +
          '</div>' +
          '<p style="font-size:.83rem;margin:.3rem 0 0">' + (state.lang === 'vi' ? ar.vi.desc : ar.en.desc) + '</p>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.grid.kicker) + '</span>' +
          '<h2 id="heading-grid" class="section-title">' + loc(U.grid.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(D.grid.subtitle) + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Grid Layer Switch">' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'natal' ? 'is-active' : '') + '" data-grid-layer="natal">' + t(U.grid.natalOnlyPrefix.en + ' (' + D.subject.birthDate + ')', U.grid.natalOnlyPrefix.vi) + '</button>' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'birth' ? 'is-active' : '') + '" data-grid-layer="birth">+ ' + escapeHtml(D.subject.birthName) + '</button>' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'daily' ? 'is-active' : '') + '" data-grid-layer="daily">+ ' + escapeHtml(D.subject.dailyName) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid-asym">' +
        '<div class="surface-card">' +
          '<div class="svg-frame">' + V.renderPythagoreanGridSVG(state.gridLayer, state.selectedGridDigit, state.lang) + '</div>' +
        '</div>' +

        '<div class="stack-md">' +
          cellCard +
          '<div class="surface-card stack-sm">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.5rem">' +
              '<h3 class="surface-card-title">' + loc(D.grid.arrowsCardHeading) + '</h3>' +
              '<span style="font-size:.77rem;font-weight:600;color:var(--accent-jade)">✓ ' + loc(D.grid.arrowsAbsenceBadge) + '</span>' +
            '</div>' +
            arrowsHtml +
          '</div>' +
          '<div class="surface-card">' +
            '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + loc(D.grid.loadGaugeHeading) + '</h3>' +
            '<p style="font-size:.84rem;margin-bottom:.6rem">' + loc(D.grid.loadGaugeSummary) + '</p>' +
            '<div class="svg-frame">' + V.renderGridLoadGaugeSVG(state.lang) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      (D.grid.loShu
        ? (function () {
            var ls = D.grid.loShu;
            var directions = Array.isArray(ls.directions) ? ls.directions : [];
            var dirRows = directions.map(function (dir) {
              var badgeColor = dir.auspicious ? (dir.rank === 1 ? 'var(--accent-gold)' : 'var(--accent-jade)') : 'var(--ink-muted)';
              var statusText = dir.auspicious
                ? (dir.rank === 1 ? t('★ #1 Best', '★ #1 Tốt Nhất') : t('✓ Auspicious #' + dir.rank, '✓ Cát #' + dir.rank))
                : t('· Minimize', '· Hạn Chế');
              return (
                '<tr class="' + (dir.rank === 1 ? 'is-resonance-row' : '') + '">' +
                  '<td class="tabular"><strong>' + escapeHtml(dir.code) + '</strong> · ' + escapeHtml(t(dir.dirEn, dir.dirVi)) + '</td>' +
                  '<td><strong>' + escapeHtml(dir.star) + '</strong> <span style="color:var(--ink-muted);font-size:.8rem">(' + escapeHtml(t(dir.starSubEn, dir.starSubVi)) + ')</span></td>' +
                  '<td style="font-size:.84rem">' + escapeHtml(t(dir.useEn, dir.useVi)) + '</td>' +
                  '<td class="tabular" style="font-weight:600;color:' + badgeColor + '">' + statusText + '</td>' +
                '</tr>'
              );
            }).join('');

            var metaItems = [
              ls.mulankLabel ? '<span><strong>' + loc(ls.mulankLabel) + '</strong></span>' : '',
              ls.bhagyankLabel ? '<span><strong>' + loc(ls.bhagyankLabel) + '</strong></span>' : '',
              ls.kuaBadge ? '<span style="color:var(--accent-jade)"><strong>' + loc(ls.kuaBadge) + '</strong></span>' : '',
              ls.birthPillarLabel ? '<span style="color:var(--accent-gold)"><strong>' + loc(ls.birthPillarLabel) + '</strong></span>' : ''
            ].filter(Boolean).join('<span class="meta-sep">·</span>');

            var loShuSvg = V.renderLoShuGridSVG(state.lang);
            var kuaSvg = V.renderKuaCompassSVG(state.lang);
            var planeCaptions = [
              ls.completePlaneLabel ? '<span style="color:var(--accent-jade)">✓ ' + loc(ls.completePlaneLabel) + '</span>' : '',
              ls.emptyPlaneLabel ? '<span style="color:var(--accent-terracotta)">○ ' + loc(ls.emptyPlaneLabel) + '</span>' : ''
            ].filter(Boolean).join('<span class="meta-sep">·</span>');

            var auditLabel = ls.auditBtnLabel ? loc(ls.auditBtnLabel) : loc(U.grid.loShuAuditBtn);

            return (
              '<div class="surface-card stack-md" style="margin-top:1.35rem">' +
                '<div class="surface-card-header">' +
                  '<div>' +
                    '<h3 class="surface-card-title">' + loc(ls.heading) + '</h3>' +
                    (ls.subtitle ? '<p class="card-body-prose" style="margin:.35rem 0 0;font-size:.86rem">' + loc(ls.subtitle) + '</p>' : '') +
                  '</div>' +
                  formulaBtn(auditLabel, ls.auditId || 'chaldean-audit', 'jade') +
                '</div>' +

                (metaItems ? '<div class="meta-line" style="flex-wrap:wrap">' + metaItems + '</div>' : '') +

                (ls.synergySummary ? '<div class="card-integration" style="margin:0">' + loc(ls.synergySummary) + '</div>' : '') +

                '<div class="grid-2">' +
                  (loShuSvg
                    ? '<div class="stack-sm">' +
                        '<div class="svg-frame">' + loShuSvg + '</div>' +
                        (planeCaptions ? '<div class="meta-line" style="justify-content:center;font-size:.78rem">' + planeCaptions + '</div>' : '') +
                      '</div>'
                    : '') +
                  (kuaSvg
                    ? '<div class="stack-sm">' +
                        '<div class="svg-frame">' + kuaSvg + '</div>' +
                        (ls.kuaFormula ? '<div class="meta-line" style="justify-content:center;font-size:.78rem"><span class="tabular">' + escapeHtml(ls.kuaFormula) + '</span></div>' : '') +
                      '</div>'
                    : '') +
                '</div>' +

                (dirRows
                  ? '<div class="matrix-table-wrap">' +
                      '<table class="editorial-table">' +
                        '<thead><tr>' +
                          '<th>' + t('Sector', 'Hướng') + '</th>' +
                          '<th>' + t('Eight Mansions Star', 'Cung Bát Trạch') + '</th>' +
                          '<th>' + t('Recommended Application', 'Ứng Dụng Không Gian') + '</th>' +
                          '<th>' + t('Alignment', 'Đánh Giá') + '</th>' +
                        '</tr></thead>' +
                        '<tbody>' + dirRows + '</tbody>' +
                      '</table>' +
                    '</div>'
                  : '') +

                (ls.spatialNote ? '<p class="card-body-prose" style="margin:0;font-size:.85rem">' + loc(ls.spatialNote) + '</p>' : '') +
              '</div>'
            );
          })()
        : '');
  }

  /* -------------------- Section 5: Master Voltage Dial & Karmic Audit -------------------- */
  function renderKarmicMasters() {
    var container = document.getElementById('karmic-masters');
    if (!container) return;

    var mKey = state.selectedMaster;
    var mInfo = D.mastersAndKarmic.masters[mKey] || D.mastersAndKarmic.masters[D.mastersAndKarmic.masterOrder[0]];
    var pct = state.masterVoltage;

    function getVoltageCopy(faceLang) {
      var c = mInfo[faceLang];
      if (pct < 35) return { title: c.lowTitle, text: c.lowGuidance };
      if (pct > 68) return { title: c.highTitle, text: c.highGuidance };
      return { title: c.midTitle, text: c.midGuidance };
    }

    var vEn = getVoltageCopy('en');
    var vVi = getVoltageCopy('vi');

    var voltageCard = buildFlipCard({
      id: 'master-voltage-guidance',
      ariaLabel: 'Master Voltage Live Guidance',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + mInfo.en.name + ' · ' + pct + '% ' + U.karmicMasters.voltageWord.en + '</div>' +
          '<h3 class="card-title">' + vEn.title + '</h3>' +
        '</div>' +
        '<p class="card-body-prose">' + vEn.text + '</p>' +
        '<div class="card-integration"><strong>' + U.karmicMasters.activeChartLocations.en + '</strong> ' + mInfo.en.locations + ' · ' + formulaBtn(U.common.auditMathBtn.en, mInfo.auditId, 'indigo') + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + mInfo.vi.name + ' · ' + U.karmicMasters.voltageWord.vi + ' ' + pct + '%</div>' +
          '<h3 class="card-title">' + vVi.title + '</h3>' +
        '</div>' +
        '<p class="card-body-prose">' + vVi.text + '</p>' +
        '<div class="card-integration"><strong>' + U.karmicMasters.activeChartLocations.vi + '</strong> ' + mInfo.vi.locations + ' · ' + formulaBtn(U.common.auditMathBtn.vi, mInfo.auditId, 'indigo') + '</div>'
    });

    var karmicCards = D.mastersAndKarmic.karmicDebts.map(function (kd) {
      return buildFlipCard({
        id: 'kd-' + kd.compound.replace('/', '-'),
        ariaLabel: 'Karmic Debt ' + kd.compound,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + kd.tierEn + ' · ' + U.karmicMasters.psychologicalMastery.en + '</div>' +
            '<h3 class="card-title">' + formulaBtn(kd.compound, kd.auditId, 'terracotta') + ' · ' + kd.en.archetype + '</h3>' +
          '</div>' +
          '<div class="meta-line"><span>' + kd.en.locations + '</span></div>' +
          '<p class="card-body-prose">' + kd.en.body + '</p>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + kd.tierVi + ' · ' + U.karmicMasters.psychologicalMastery.vi + '</div>' +
            '<h3 class="card-title">' + formulaBtn(kd.compound, kd.auditId, 'terracotta') + ' · ' + kd.vi.archetype + '</h3>' +
          '</div>' +
          '<div class="meta-line"><span>' + kd.vi.locations + '</span></div>' +
          '<p class="card-body-prose">' + kd.vi.body + '</p>'
      });
    }).join('');

    var masterSelectorHtml = D.mastersAndKarmic.masterOrder.map(function (key) {
      var item = D.mastersAndKarmic.masters[key];
      return '<button type="button" class="seg-btn ' + (mKey === key ? 'is-active' : '') + '" data-master-select="' + key + '">' + item.compound + ' ' + loc(item.shortLabel) + '</button>';
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.karmicMasters.kicker) + '</span>' +
          '<h2 id="heading-karmic-masters" class="section-title">' + loc(U.karmicMasters.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(D.mastersAndKarmic.subtitle) + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="grid-asym-rev">' +
        '<div class="surface-card">' +
          '<div style="display:flex;justify-content:center;margin-bottom:.75rem">' +
            '<div class="segmented-control" role="group" aria-label="Select Master Number">' + masterSelectorHtml + '</div>' +
          '</div>' +
          '<div class="svg-frame" id="voltage-svg-host" style="max-width:340px;margin:0 auto">' + V.renderMasterVoltageSVG(mKey, pct, state.lang) + '</div>' +
          '<div class="voltage-slider-wrap">' +
            '<input type="range" class="spectrum-range" id="master-voltage-slider" min="0" max="100" value="' + pct + '" aria-label="Master Voltage Slider" />' +
            '<div class="voltage-marks"><span>0% · Root ' + mInfo.root + '</span><span>50% · ' + loc(U.karmicMasters.balancedMark) + '</span><span>100% · Master ' + mKey + '</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="stack-md">' +
          voltageCard +
          '<div class="surface-card">' +
            '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + loc(D.mastersAndKarmic.natalAuditHeading) + '</h3>' +
            '<p style="font-size:.86rem;margin:0">' + loc(D.mastersAndKarmic.natalAuditBody) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:1.35rem">' + karmicCards + '</div>';
  }

  /* -------------------- Section 6: Lifespan Timeline & Age Scrubber -------------------- */
  function renderTimeline() {
    var container = document.getElementById('timeline');
    if (!container) return;

    var summary = E.getActiveTimelineSummary(state.selectedAge, state.transitMapping);
    var ess = summary.essence;
    var essDetail = D.temporal.essenceWindow.find(function (x) { return x.age === state.selectedAge; });
    var tCfg = D.temporal.transitConfig;
    var activeTransitLabelEn = state.transitMapping === 'cultural' ? tCfg.cultural.label.en : tCfg.literal.label.en;
    var activeTransitLabelVi = state.transitMapping === 'cultural' ? tCfg.cultural.label.vi : tCfg.literal.label.vi;

    var spotlightCard = buildFlipCard({
      id: 'timeline-spotlight-card',
      ariaLabel: 'Active Chapter Spotlight Age ' + state.selectedAge,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + U.common.ageWord.en + summary.age + ' (' + ess.spanEn + ') · ' + U.timeline.activeChapterKicker.en + '</div>' +
          '<h3 class="card-title">' + (essDetail ? essDetail.titleEn : (U.timeline.periodLabel.en + ' ' + summary.period.num + ' · ' + U.timeline.pinnacleLabel.en + ' ' + summary.pinnacle.num + ' · ' + U.timeline.essenceLabel.en + ' ' + ess.display)) + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>' + U.timeline.periodLabel.en + ': ' + formulaBtn(summary.period.num, 'temporal-cycles', 'jade') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.pinnacleLabel.en + ': ' + formulaBtn(summary.pinnacle.num, 'temporal-cycles', 'terracotta') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.challengeLabel.en + ': <strong>' + summary.challenge.num + '</strong></span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.essenceLabel.en + ': ' + formulaBtn(ess.display, 'essence-cycle', 'indigo') + '</span>' +
        '</div>' +
        '<p class="card-body-prose">' + (essDetail ? essDetail.descEn : (summary.period.descEn + ' ' + summary.pinnacle.descEn)) + '</p>' +
        '<div class="card-integration"><strong>' + U.timeline.activeLetterTransits.en + ' (' + activeTransitLabelEn + '):</strong> ' +
          '<span class="tabular">' + U.timeline.physShort.en + ' ' + ess.physical.letter + '(' + ess.physical.value + ', ' + U.timeline.yrShort.en + ' ' + ess.physical.yearInLetter + '/' + ess.physical.duration + ') + ' + U.timeline.mentShort.en + ' ' + ess.mental.letter + '(' + ess.mental.value + ', ' + U.timeline.yrShort.en + ' ' + ess.mental.yearInLetter + '/' + ess.mental.duration + ') + ' + U.timeline.spirShort.en + ' ' + ess.spiritual.letter + '(' + ess.spiritual.value + ', ' + U.timeline.yrShort.en + ' ' + ess.spiritual.yearInLetter + '/' + ess.spiritual.duration + ') = ' + ess.raw + ' → ' + ess.display + '</span>' +
        '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + U.common.ageWord.vi + summary.age + ' (' + ess.spanVi + ') · ' + U.timeline.activeChapterKicker.vi + '</div>' +
          '<h3 class="card-title">' + (essDetail ? essDetail.titleVi : (U.timeline.periodLabel.vi + ' ' + summary.period.num + ' · ' + U.timeline.pinnacleLabel.vi + ' ' + summary.pinnacle.num + ' · ' + U.timeline.essenceLabel.vi + ' ' + ess.display)) + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>' + U.timeline.periodLabel.vi + ': ' + formulaBtn(summary.period.num, 'temporal-cycles', 'jade') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.pinnacleLabel.vi + ': ' + formulaBtn(summary.pinnacle.num, 'temporal-cycles', 'terracotta') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.challengeLabel.vi + ': <strong>' + summary.challenge.num + '</strong></span><span class="meta-sep">·</span>' +
          '<span>' + U.timeline.essenceLabel.vi + ': ' + formulaBtn(ess.display, 'essence-cycle', 'indigo') + '</span>' +
        '</div>' +
        '<p class="card-body-prose">' + (essDetail ? essDetail.descVi : (summary.period.descVi + ' ' + summary.pinnacle.descVi)) + '</p>' +
        '<div class="card-integration"><strong>' + U.timeline.activeLetterTransits.vi + ' (' + activeTransitLabelVi + '):</strong> ' +
          '<span class="tabular">' + U.timeline.physShort.vi + ' ' + ess.physical.letter + '(' + ess.physical.value + ', ' + U.timeline.yrShort.vi + ' ' + ess.physical.yearInLetter + '/' + ess.physical.duration + ') + ' + U.timeline.mentShort.vi + ' ' + ess.mental.letter + '(' + ess.mental.value + ', ' + U.timeline.yrShort.vi + ' ' + ess.mental.yearInLetter + '/' + ess.mental.duration + ') + ' + U.timeline.spirShort.vi + ' ' + ess.spiritual.letter + '(' + ess.spiritual.value + ', ' + U.timeline.yrShort.vi + ' ' + ess.spiritual.yearInLetter + '/' + ess.spiritual.duration + ') = ' + ess.raw + ' → ' + ess.display + '</span>' +
        '</div>'
    });

    var essRows = D.temporal.essenceWindow.map(function (row) {
      var eCalc = E.getEssenceForAge(row.age, state.transitMapping);
      var isSel = row.age === state.selectedAge;
      return (
        '<tr class="' + (isSel ? 'is-resonance-row' : '') + '" data-preset-age="' + row.age + '" style="cursor:pointer">' +
          '<td class="tabular"><strong>' + row.age + '</strong></td>' +
          '<td class="tabular">' + row.span + '</td>' +
          '<td class="tabular">' + eCalc.physical.letter + '(' + eCalc.physical.value + ') · ' + eCalc.physical.yearInLetter + '/' + eCalc.physical.duration + '</td>' +
          '<td class="tabular">' + eCalc.mental.letter + '(' + eCalc.mental.value + ') · ' + eCalc.mental.yearInLetter + '/' + eCalc.mental.duration + '</td>' +
          '<td class="tabular">' + eCalc.spiritual.letter + '(' + eCalc.spiritual.value + ') · ' + eCalc.spiritual.yearInLetter + '/' + eCalc.spiritual.duration + '</td>' +
          '<td>' + formulaBtn(eCalc.display, 'essence-cycle', row.isMaster ? 'indigo' : (row.isKarmic ? 'terracotta' : 'gold')) + '</td>' +
          '<td>' + t(row.titleEn, row.titleVi) + '</td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(D.temporal.kicker) + '</span>' +
          '<h2 id="heading-timeline" class="section-title">' + loc(U.timeline.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(D.temporal.subtitle) + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Transit Mapping Toggle">' +
          '<button type="button" class="seg-btn ' + (state.transitMapping === 'cultural' ? 'is-active' : '') + '" data-transit-map="cultural">' + loc(tCfg.cultural.label) + '</button>' +
          '<button type="button" class="seg-btn ' + (state.transitMapping === 'literal' ? 'is-active' : '') + '" data-transit-map="literal">' + loc(tCfg.literal.label) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="scrubber-bar">' +
        '<div class="scrubber-top">' +
          '<div class="age-readout">' + loc(U.common.ageWord) + state.selectedAge + ' <span style="font-size:.9rem;color:var(--ink-muted);font-family:var(--font-mono)">(' + (D.subject.birthYear + state.selectedAge) + ')</span></div>' +
          '<div class="preset-btn-row">' +
            D.temporal.presets.map(function (p) {
              return '<button type="button" class="preset-btn ' + (state.selectedAge === p.age ? 'is-active' : '') + '" data-preset-age="' + p.age + '">' + t(p.en, p.vi) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<input type="range" class="spectrum-range" id="age-scrubber-input" min="0" max="' + D.temporal.maxAge + '" value="' + state.selectedAge + '" aria-label="Lifespan Age Scrubber" />' +
      '</div>' +

      '<div class="surface-card" style="margin-bottom:1.25rem">' +
        '<div class="svg-frame">' + V.renderLifespanTimelineSVG(state.selectedAge, state.lang) + '</div>' +
      '</div>' +

      spotlightCard +

      '<div class="surface-card" style="margin-top:1.25rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + loc(D.temporal.essenceTableHeading) + '</h3>' +
          '<span class="meta-line">' + loc(D.temporal.essenceTableNote) + '</span>' +
        '</div>' +
        '<div class="matrix-table-wrap">' +
          '<table class="editorial-table">' +
            '<thead><tr>' +
              '<th>' + loc(U.timeline.colAge) + '</th>' +
              '<th>' + loc(U.timeline.colSpan) + '</th>' +
              '<th>' + loc(U.timeline.colPhysical) + '</th>' +
              '<th>' + loc(U.timeline.colMental) + '</th>' +
              '<th>' + loc(U.timeline.colSpiritual) + '</th>' +
              '<th>' + loc(U.timeline.colEssence) + '</th>' +
              '<th>' + loc(U.timeline.colTheme) + '</th>' +
            '</tr></thead>' +
            '<tbody>' + essRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
  }

  /* -------------------- Section 7: Real-Time Calendar & Multi-Year Navigator -------------------- */
  function renderCalendarSection() {
    var container = document.getElementById('calendar');
    if (!container) return;

    var fc = D.forecast;
    var trajRow = fc.rollingTrajectory.find(function (r) { return r.year === state.selectedTrajYear; }) || fc.rollingTrajectory[0];
    var trajCard = buildFlipCard({
      id: 'traj-year-card',
      ariaLabel: 'Annual Strategy ' + trajRow.year,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + trajRow.year + ' · ' + U.common.turningAge.en + trajRow.ageTurning + ' · ' + U.timeline.essenceLabel.en + ' ' + trajRow.essence + '</div>' +
          '<h3 class="card-title">' + trajRow.en.theme + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>' + U.overview.personalYear.en + ': ' + formulaBtn(trajRow.pyComp + ' / ' + trajRow.pyHoriz, 'forecast-cycles', 'gold') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.calendar.universalYear.en + ': <strong>' + trajRow.uy + '</strong></span>' +
          (trajRow.ageDigit ? '<span class="meta-sep">·</span><span>Age Digit: <strong class="tabular">' + escapeHtml(trajRow.ageDigit) + '</strong>' + (trajRow.ageDigitFormula ? ' <span class="tabular" style="font-size:.76rem;color:var(--ink-muted)">(' + escapeHtml(trajRow.ageDigitFormula) + ')</span>' : '') + '</span>' : '') +
        '</div>' +
        '<div class="card-split-notes">' +
          '<div><span class="note-block-label note-light">' + U.calendar.strategicFocus.en + '</span><div class="note-block-text">' + trajRow.en.focus + '</div></div>' +
          '<div><span class="note-block-label note-shadow">' + U.calendar.primaryWatchOut.en + '</span><div class="note-block-text">' + trajRow.en.watchOut + '</div></div>' +
        '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + U.common.yearWord.vi + trajRow.year + ' · ' + U.common.turningAge.vi + trajRow.ageTurning + ' · ' + U.timeline.essenceLabel.vi + ' ' + trajRow.essence + '</div>' +
          '<h3 class="card-title">' + trajRow.vi.theme + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>' + U.overview.personalYear.vi + ': ' + formulaBtn(trajRow.pyComp + ' / ' + trajRow.pyHoriz, 'forecast-cycles', 'gold') + '</span><span class="meta-sep">·</span>' +
          '<span>' + U.calendar.universalYear.vi + ': <strong>' + trajRow.uy + '</strong></span>' +
          (trajRow.ageDigit ? '<span class="meta-sep">·</span><span>Chỉ số Tuổi: <strong class="tabular">' + escapeHtml(trajRow.ageDigit) + '</strong>' + (trajRow.ageDigitFormula ? ' <span class="tabular" style="font-size:.76rem;color:var(--ink-muted)">(' + escapeHtml(trajRow.ageDigitFormula) + ')</span>' : '') + '</span>' : '') +
        '</div>' +
        '<div class="card-split-notes">' +
          '<div><span class="note-block-label note-light">' + U.calendar.strategicFocus.vi + '</span><div class="note-block-text">' + trajRow.vi.focus + '</div></div>' +
          '<div><span class="note-block-label note-shadow">' + U.calendar.primaryWatchOut.vi + '</span><div class="note-block-text">' + trajRow.vi.watchOut + '</div></div>' +
        '</div>'
    });

    var firstDow = new Date(state.calYear, state.calMonth - 1, 1).getDay();
    var daysInMonth = new Date(state.calYear, state.calMonth, 0).getDate();
    if (state.calDay > daysInMonth) state.calDay = daysInMonth;

    var weekdays = state.lang === 'vi' ? U.calendar.weekdays.vi : U.calendar.weekdays.en;

    var calCells = weekdays.map(function (w) {
      return '<div class="cal-weekday">' + w + '</div>';
    }).join('');

    for (var b = 0; b < firstDow; b++) {
      calCells += '<div class="cal-day-cell is-empty" aria-hidden="true"></div>';
    }

    for (var day = 1; day <= daysInMonth; day++) {
      var info = E.getPersonalDay(state.calYear, state.calMonth, day);
      var isToday = state.calYear === NOW.getFullYear() && state.calMonth === (NOW.getMonth() + 1) && day === NOW.getDate();
      var isSel = day === state.calDay;
      var cls = 'cal-day-cell' +
        (isToday ? ' is-today' : '') +
        (isSel ? ' is-selected' : '') +
        (info.isMaster ? ' is-master-day' : '') +
        (info.isBirthday ? ' is-birthday' : '');

      calCells += '<button type="button" class="' + cls + '" data-cal-day="' + day + '">' +
        '<span class="cal-day-num">' + day + (info.isBirthday ? ' ★' : '') + '</span>' +
        '<span class="cal-pd-val">' + info.shortDisplay + '</span>' +
      '</button>';
    }

    var selDayInfo = E.getPersonalDay(state.calYear, state.calMonth, state.calDay);
    var selDateObj = new Date(state.calYear, state.calMonth - 1, state.calDay);
    var dateStrEn = selDateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    var dateStrVi = selDateObj.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });

    var dailyWeatherCard = buildFlipCard({
      id: 'daily-weather-card',
      ariaLabel: 'Live Daily Cosmic Weather',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + dateStrEn + (selDayInfo.isBirthday ? U.calendar.birthdayPortalSuffix.en : '') + '</div>' +
          '<h3 class="card-title">' + U.overview.personalDay.en + selDayInfo.display + ' · ' + selDayInfo.guidance.en.title + '</h3>' +
        '</div>' +
        '<div class="audit-formula-box">' +
          U.calendar.pyShort.en + ' (' + selDayInfo.year + '): ' + selDayInfo.py.formulaComp + '<br/>' +
          U.calendar.pmShort.en + ': ' + selDayInfo.pm.formula + '<br/>' +
          U.calendar.pdShort.en + ': ' + selDayInfo.formula + '<br/>' +
          U.calendar.udShort.en + ': ' + selDayInfo.udFormula + '<br/>' +
          U.overview.activeEssence.en + ' (' + U.common.ageWord.en + selDayInfo.age + '): ' + selDayInfo.essence.display + ' (' + selDayInfo.essence.spanEn + ')' +
        '</div>' +
        '<p class="card-body-prose"><em>“' + selDayInfo.guidance.en.aff + '”</em></p>' +
        '<div class="card-integration"><strong>' + U.calendar.dailyReflectionPrompt.en + '</strong> ' + selDayInfo.guidance.en.prompt + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + dateStrVi + (selDayInfo.isBirthday ? U.calendar.birthdayPortalSuffix.vi : '') + '</div>' +
          '<h3 class="card-title">' + U.overview.personalDay.vi + selDayInfo.display + ' · ' + selDayInfo.guidance.vi.title + '</h3>' +
        '</div>' +
        '<div class="audit-formula-box">' +
          U.calendar.pyShort.vi + ' (' + selDayInfo.year + '): ' + selDayInfo.py.component.display + ' (' + U.calendar.horizontalShort.vi + ' ' + selDayInfo.py.horizontal.display + ')<br/>' +
          U.calendar.pmShort.vi + ': ' + selDayInfo.pm.formula + '<br/>' +
          U.calendar.pdShort.vi + ': ' + selDayInfo.formula + '<br/>' +
          U.calendar.udShort.vi + ': ' + selDayInfo.ud.display + '<br/>' +
          U.timeline.essenceLabel.vi + ' (' + U.common.ageWord.vi + selDayInfo.age + '): ' + selDayInfo.essence.display + ' (' + selDayInfo.essence.spanVi + ')' +
        '</div>' +
        '<p class="card-body-prose"><em>“' + selDayInfo.guidance.vi.aff + '”</em></p>' +
        '<div class="card-integration"><strong>' + U.calendar.dailyReflectionPrompt.vi + '</strong> ' + selDayInfo.guidance.vi.prompt + '</div>'
    });

    var monthOpts = U.calendar.monthsEn.map(function (mn, idx) {
      var num = idx + 1;
      var label = state.lang === 'vi' ? (U.calendar.monthPrefixVi + num) : mn;
      return '<option value="' + num + '"' + (state.calMonth === num ? ' selected' : '') + '>' + label + '</option>';
    }).join('');

    var yearOpts = '';
    for (var yr = fc.windowStartYear; yr <= fc.windowEndYear; yr++) {
      yearOpts += '<option value="' + yr + '"' + (state.calYear === yr ? ' selected' : '') + '>' + yr + '</option>';
    }

    var filteredMonths = fc.monthlyFocus.filter(function (m) {
      if (state.monthFilterFocus === 'all') return true;
      return m.tags.indexOf(state.monthFilterFocus) !== -1;
    });

    var monthsGridHtml = filteredMonths.map(function (m) {
      var tone = m.isMaster ? 'indigo' : (m.isKarmic ? 'terracotta' : (m.tags.indexOf('rest') !== -1 ? 'jade' : 'gold'));
      return buildFlipCard({
        id: 'mfocus-' + m.m,
        ariaLabel: fc.focusYear + ' ' + m.nameEn,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + m.nameEn + ' ' + fc.focusYear + ' · ' + U.calendar.universalMonthShort.en + ' ' + m.um11 + ' / ' + m.um2 + '</div>' +
            '<h3 class="card-title">' + formulaBtn(U.calendar.pmShort.en + ' ' + m.pm, 'forecast-cycles', tone) + ' · ' + m.themeEn + '</h3>' +
          '</div>' +
          '<div class="meta-line tabular">' + m.formula + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + m.actionEn + '</p>' +
          '<div class="card-integration" style="font-size:.82rem"><span class="note-shadow"><strong>' + U.calendar.watchOutLabel.en + '</strong></span> ' + m.watchEn + '</div>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + m.nameVi + '/' + fc.focusYear + ' · ' + U.calendar.universalMonthShort.vi + ' ' + m.um11 + ' / ' + m.um2 + '</div>' +
            '<h3 class="card-title">' + formulaBtn(U.calendar.pmShort.vi + ' ' + m.pm, 'forecast-cycles', tone) + ' · ' + m.themeVi + '</h3>' +
          '</div>' +
          '<div class="meta-line tabular">' + m.formula + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + m.actionVi + '</p>' +
          '<div class="card-integration" style="font-size:.82rem"><span class="note-shadow"><strong>' + U.calendar.watchOutLabel.vi + '</strong></span> ' + m.watchVi + '</div>'
      });
    }).join('');

    var presetsHtml = fc.calendarPresets.map(function (p) {
      return '<button type="button" class="preset-btn" data-cal-jump="' + p.value + '">' + loc(p.label) + '</button>';
    }).join('');

    var filtersHtml = fc.focusMonthFilters.map(function (f) {
      return '<button type="button" class="seg-btn ' + (state.monthFilterFocus === f.id ? 'is-active' : '') + '" data-mfocus-filter="' + f.id + '">' + loc(f.label) + '</button>';
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(fc.kicker) + '</span>' +
          '<h2 id="heading-calendar" class="section-title">' + loc(fc.title) + '</h2>' +
        '</div>' +
        '<button type="button" class="ics-btn" id="btn-export-ics">' +
          '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 15.5h12" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          loc(fc.icsButtonLabel) +
        '</button>' +
      '</div>' +

      '<div class="grid-asym" style="margin-bottom:1.35rem">' +
        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<h3 class="surface-card-title">' + loc(fc.trajectoryHeading) + '</h3>' +
            '<span class="meta-line">' + loc(U.calendar.clickYearHint) + '</span>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderTrajectoryChartSVG(state.selectedTrajYear, state.lang) + '</div>' +
        '</div>' +
        trajCard +
      '</div>' +

      '<div class="grid-asym" style="margin-bottom:1.5rem">' +
        '<div class="surface-card">' +
          '<div class="calendar-controls">' +
            '<div class="calendar-nav-group">' +
              '<select id="cal-month-select" class="cal-select" aria-label="Calendar Month">' + monthOpts + '</select>' +
              '<select id="cal-year-select" class="cal-select" aria-label="Calendar Year">' + yearOpts + '</select>' +
            '</div>' +
            '<div class="preset-btn-row">' + presetsHtml + '</div>' +
          '</div>' +
          '<div class="calendar-grid">' + calCells + '</div>' +
          '<div class="meta-line" style="margin-top:.75rem">' +
            '<span>★ ' + t(D.subject.birthdayShort.en + ' ' + U.calendar.birthdayLegendSuffix.en, U.calendar.birthdayLegendSuffix.vi + ' ' + D.subject.birthdayShort.vi) + '</span><span class="meta-sep">·</span>' +
            '<span style="color:var(--accent-indigo)">' + loc(U.calendar.masterDayLegend) + '</span>' +
          '</div>' +
        '</div>' +
        dailyWeatherCard +
      '</div>' +

      '<div class="surface-card-header" style="margin-top:1.5rem;border-bottom:0;padding-bottom:0">' +
        '<h3 class="surface-card-title">' + loc(fc.focusMonthsHeading) + '</h3>' +
        '<div class="segmented-control" role="group" aria-label="Focus Month Filter">' + filtersHtml + '</div>' +
      '</div>' +
      '<div class="grid-3">' + monthsGridHtml + '</div>';
  }

  /* -------------------- Section 8: East-Meets-West Chaldean Lens -------------------- */
  function renderChaldean() {
    var container = document.getElementById('chaldean');
    if (!container) return;

    var medallionsHtml = D.chaldean.compounds.map(function (c) {
      var bodyEn = state.chaldeanLens === 'cheiro' ? c.cheiroEn : c.goodmanEn;
      var bodyVi = state.chaldeanLens === 'cheiro' ? c.cheiroVi : c.goodmanVi;
      return buildFlipCard({
        id: 'chald-' + c.num.replace(/\s|\//g, ''),
        ariaLabel: 'Chaldean Compound ' + c.num,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + c.whereEn + '</div>' +
            '<div class="medallion-num">' + c.num + '</div>' +
            '<h3 class="card-title">' + c.nameEn + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + bodyEn + '</p>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + c.whereVi + '</div>' +
            '<div class="medallion-num">' + c.num + '</div>' +
            '<h3 class="card-title">' + c.nameVi + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + bodyVi + '</p>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.chaldean.kicker) + '</span>' +
          '<h2 id="heading-chaldean" class="section-title">' + loc(U.chaldean.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(D.chaldean.subtitle) + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Chaldean Interpretive Lens">' +
          '<button type="button" class="seg-btn ' + (state.chaldeanLens === 'goodman' ? 'is-active' : '') + '" data-chaldean-lens="goodman">' + loc(U.chaldean.lensGoodman) + '</button>' +
          '<button type="button" class="seg-btn ' + (state.chaldeanLens === 'cheiro' ? 'is-active' : '') + '" data-chaldean-lens="cheiro">' + loc(U.chaldean.lensCheiro) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card" style="margin-bottom:1.25rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + loc(U.chaldean.matrixTitle) + '</h3>' +
          formulaBtn(loc(U.chaldean.inspectAuditBtn), 'chaldean-audit', 'indigo') +
        '</div>' +
        '<div class="svg-frame">' + V.renderChaldeanComparisonSVG(state.lang) + '</div>' +
      '</div>' +

      '<div class="grid-3">' + medallionsHtml + '</div>';
  }

  /* -------------------- Section 9: Playbook, Paradoxes & Journal -------------------- */
  function renderPlaybook() {
    var container = document.getElementById('playbook');
    if (!container) return;

    var paradoxCards = D.playbook.paradoxes.map(function (px) {
      return buildFlipCard({
        id: 'paradox-' + px.id,
        ariaLabel: px.en.title,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker tabular">' + px.numbers + '</div>' +
            '<h3 class="card-title">' + px.en.title + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.87rem"><strong>' + U.playbook.creativeTension.en + '</strong> ' + px.en.friction + '</p>' +
          '<div class="card-integration"><strong>' + D.playbook.paradoxMasteryLabel.en + '</strong> ' + px.en.strategy + '</div>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker tabular">' + px.numbers + '</div>' +
            '<h3 class="card-title">' + px.vi.title + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.87rem"><strong>' + U.playbook.creativeTension.vi + '</strong> ' + px.vi.friction + '</p>' +
          '<div class="card-integration"><strong>' + D.playbook.paradoxMasteryLabel.vi + '</strong> ' + px.vi.strategy + '</div>'
      });
    }).join('');

    var domainCards = D.playbook.domains.map(function (dom) {
      var copy = dom[state.lang];
      var noteVal = state.journal.notes[dom.id] || '';
      var checksHtml = copy.checks.map(function (label, idx) {
        var cid = dom.id + '-' + idx;
        var checked = !!state.journal.checks[cid];
        return (
          '<label class="checklist-item ' + (checked ? 'is-checked' : '') + '">' +
            '<input type="checkbox" data-check-id="' + cid + '"' + (checked ? ' checked' : '') + ' />' +
            '<span>' + escapeHtml(label) + '</span>' +
          '</label>'
        );
      }).join('');

      return (
        '<div class="surface-card">' +
          '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + copy.title + '</h3>' +
          '<p style="font-size:.87rem;margin-bottom:.75rem">' + copy.summary + '</p>' +
          '<div>' + checksHtml + '</div>' +
          '<details class="journal-details"' + (noteVal ? ' open' : '') + '>' +
            '<summary>' + loc(U.playbook.reflectionSummary) + '</summary>' +
            '<textarea class="journal-textarea" data-note-id="' + dom.id + '" placeholder="' + escapeHtml(loc(D.playbook.journalPlaceholder)) + '">' + escapeHtml(noteVal) + '</textarea>' +
          '</details>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + loc(U.playbook.kicker) + '</span>' +
          '<h2 id="heading-playbook" class="section-title">' + loc(U.playbook.title) + '</h2>' +
          '<p class="section-subtitle">' + loc(U.playbook.subtitle) + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:1.5rem">' + paradoxCards + '</div>' +
      '<div class="grid-2">' + domainCards + '</div>';
  }

  /* -------------------- Footer -------------------- */
  function renderFooter() {
    var footer = document.getElementById('dossier-footer');
    if (!footer) return;
    footer.innerHTML =
      '<div class="footer-actions">' +
        '<button type="button" class="footer-btn" id="btn-export-json">' + loc(U.footer.exportJson) + '</button>' +
        '<button type="button" class="footer-btn" id="btn-import-json">' + loc(U.footer.importJson) + '</button>' +
        '<button type="button" class="footer-btn" id="btn-print-dossier">' + loc(U.footer.printDossier) + '</button>' +
      '</div>' +
      '<p class="footer-disclaimer">' +
        '<strong>EN:</strong> ' + escapeHtml(D.meta.disclaimer.en) + '<br/>' +
        '<strong>VI:</strong> ' + escapeHtml(D.meta.disclaimer.vi) +
      '</p>';
  }

  /* -------------------- Drawers: Audit, Glossary & Mobile Nav -------------------- */
  function openDrawer(drawerId) {
    closeAllDrawers();
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById(drawerId);
    if (backdrop) backdrop.hidden = false;
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    hidePopover();
  }

  function closeAllDrawers() {
    var backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.querySelectorAll('.side-drawer').forEach(function (d) {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
  }

  function openAuditDrawer(auditId) {
    var keys = Object.keys(D.auditEntries);
    var entry = D.auditEntries[auditId] || D.auditEntries[keys[0]];
    var titleEl = document.getElementById('audit-drawer-title');
    var bodyEl = document.getElementById('audit-drawer-body');
    if (!bodyEl || !entry) return;

    if (titleEl) titleEl.textContent = t(entry.titleEn, entry.titleVi);

    var quickNav = keys.map(function (k) {
      var e = D.auditEntries[k];
      return '<button type="button" class="preset-btn ' + (k === auditId ? 'is-active' : '') + '" data-audit="' + k + '">' + escapeHtml(t(e.titleEn, e.titleVi).split('·')[0].trim()) + '</button>';
    }).join('');

    var letterBlock = '';
    if (entry.showLetters === 'birth' || entry.showLetters === 'both') {
      letterBlock += '<div><div class="meta-line" style="margin-bottom:.4rem"><strong>' + escapeHtml(D.subject.birthName) + ' (' + D.letterTables.birthName.length + ')</strong></div><div class="workbench-tiles-row">' +
        D.letterTables.birthName.map(function (c) {
          return '<div class="letter-tile" style="min-width:44px;min-height:54px;cursor:default"><span class="tile-char" style="font-size:1.05rem">' + c.letter + '</span><span class="tile-vals">P' + c.pythagorean + '·C' + c.chaldean + '</span></div>';
        }).join('') +
      '</div></div>';
    }
    if (entry.showLetters === 'daily' || entry.showLetters === 'both') {
      letterBlock += '<div><div class="meta-line" style="margin-bottom:.4rem"><strong>' + escapeHtml(D.subject.dailyName) + ' (' + D.letterTables.dailyName.length + ')</strong></div><div class="workbench-tiles-row">' +
        D.letterTables.dailyName.map(function (c) {
          return '<div class="letter-tile" style="min-width:44px;min-height:54px;cursor:default"><span class="tile-char" style="font-size:1.05rem">' + c.letter + '</span><span class="tile-vals">P' + c.pythagorean + '·C' + c.chaldean + '</span></div>';
        }).join('') +
      '</div></div>';
    }

    bodyEl.innerHTML =
      '<div class="preset-btn-row">' + quickNav + '</div>' +
      '<div class="audit-formula-box">' + entry.steps.map(escapeHtml).join('<br/><br/>') + '</div>' +
      letterBlock +
      '<p class="card-body-prose" style="font-size:.88rem"><strong>' + loc(U.drawers.methodTransparency) + '</strong> ' + escapeHtml(t(entry.noteEn, entry.noteVi)) + '</p>';

    openDrawer('audit-drawer');
  }

  function getGlossarySubjectNote(termId) {
    return (D.glossarySubjectNotes && D.glossarySubjectNotes[termId]) || null;
  }

  function renderGlossaryDrawer(highlightTermId) {
    var catBar = document.getElementById('glossary-category-bar');
    var bodyEl = document.getElementById('glossary-drawer-body');
    var inputEl = document.getElementById('glossary-search-input');
    if (!catBar || !bodyEl) return;

    if (inputEl) {
      inputEl.placeholder = loc(U.drawers.glossarySearchPlaceholder);
    }

    catBar.innerHTML = G.categories.map(function (cat) {
      return '<button type="button" class="preset-btn ' + (state.glossaryCat === cat.id ? 'is-active' : '') + '" data-g-cat="' + cat.id + '">' + t(cat.en, cat.vi) + '</button>';
    }).join('');

    var q = state.glossaryQuery.trim().toLowerCase();
    var matches = G.terms.filter(function (term) {
      if (state.glossaryCat !== 'all' && term.category !== state.glossaryCat) return false;
      if (!q) return true;
      var subNote = getGlossarySubjectNote(term.id);
      var subHay = subNote ? (subNote.en + ' ' + subNote.vi) : '';
      var hay = (term.termEn + ' ' + term.termVi + ' ' + term.defEn + ' ' + term.defVi + ' ' + subHay).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      bodyEl.innerHTML = '<p class="card-body-prose">' + loc(U.drawers.glossaryEmpty) + '</p>';
      return;
    }

    bodyEl.innerHTML = matches.map(function (term) {
      var isHi = highlightTermId && term.id === highlightTermId;
      var subNote = getGlossarySubjectNote(term.id);
      var formulaLine = (subNote && subNote.formula) ? subNote.formula : term.formula;
      var subjectBlock = subNote
        ? '<div class="glossary-subject-manifest"><strong>' + escapeHtml(loc(D.subject.chartLabelLong)) + '</strong> ' + escapeHtml(loc(subNote)) + '</div>'
        : '';

      return (
        '<div class="glossary-entry ' + (isHi ? 'is-highlighted' : '') + '" id="gloss-' + term.id + '">' +
          '<div class="glossary-term-head">' +
            '<span class="glossary-term-name">' + escapeHtml(term.termEn) + ' · ' + escapeHtml(term.termVi) + '</span>' +
          '</div>' +
          '<div class="glossary-formula">' + escapeHtml(formulaLine) + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem;margin-bottom:.4rem">' + escapeHtml(t(term.defEn, term.defVi)) + '</p>' +
          subjectBlock +
        '</div>'
      );
    }).join('');

    if (highlightTermId) {
      setTimeout(function () {
        var el = document.getElementById('gloss-' + highlightTermId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }

  function renderMobileDrawer() {
    var body = document.getElementById('mobile-drawer-body');
    if (!body) return;
    body.innerHTML =
      '<div class="stack-sm">' +
        PAGES.map(function (pg) {
          return '<a href="#' + pg.id + '" class="footer-btn" data-close-drawer style="justify-content:flex-start">' + t(pg.en, pg.vi) + '</a>';
        }).join('') +
      '</div>' +
      '<div style="padding-top:.85rem;border-top:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:.6rem">' +
        '<button type="button" class="footer-btn" id="mobile-open-audit">∑ ' + loc(U.drawers.mobileOpenAudit) + '</button>' +
        '<button type="button" class="footer-btn" id="mobile-open-glossary">' + loc(U.drawers.mobileOpenGlossary) + '</button>' +
      '</div>';
  }

  /* -------------------- Floating Glossary Term Popover -------------------- */
  var POPOVER_HIDE_DELAY_MS = 3000;
  var POPOVER_TAP_HIDE_DELAY_MS = 3500;
  var popoverHideTimer = null;
  var popoverFadeTimer = null;
  var isPointerOverPopover = false;
  var isPointerOverTermAnchor = false;
  var activePopoverAnchor = null;

  function clearPopoverTimers() {
    if (popoverHideTimer) {
      clearTimeout(popoverHideTimer);
      popoverHideTimer = null;
    }
    if (popoverFadeTimer) {
      clearTimeout(popoverFadeTimer);
      popoverFadeTimer = null;
    }
  }

  function isPopoverActivelyHovered() {
    return isPointerOverPopover || isPointerOverTermAnchor;
  }

  function fadeOutAndHidePopover() {
    var pop = document.getElementById('term-popover');
    if (!pop || pop.hidden || isPopoverActivelyHovered()) return;
    pop.classList.add('is-fading');
    popoverFadeTimer = setTimeout(function () {
      popoverFadeTimer = null;
      if (isPopoverActivelyHovered()) {
        pop.classList.remove('is-fading');
        return;
      }
      pop.hidden = true;
      pop.classList.remove('is-fading');
      activePopoverAnchor = null;
    }, 220);
  }

  function schedulePopoverAutoHide(delayMs) {
    clearPopoverTimers();
    var pop = document.getElementById('term-popover');
    if (!pop || pop.hidden) return;
    if (isPopoverActivelyHovered()) return;
    var wait = typeof delayMs === 'number' ? delayMs : POPOVER_HIDE_DELAY_MS;
    popoverHideTimer = setTimeout(function () {
      popoverHideTimer = null;
      fadeOutAndHidePopover();
    }, wait);
  }

  function showTermPopover(termId, anchorEl, openedByHover) {
    var term = G.terms.find(function (x) { return x.id === termId; });
    var pop = document.getElementById('term-popover');
    if (!term || !pop || !anchorEl) return;

    clearPopoverTimers();
    pop.classList.remove('is-fading');
    activePopoverAnchor = anchorEl;

    var canHover = !(window.matchMedia && window.matchMedia('(hover: none)').matches);
    if (openedByHover) {
      isPointerOverTermAnchor = true;
    } else {
      isPointerOverTermAnchor = Boolean(canHover && anchorEl.matches && anchorEl.matches(':hover'));
    }

    var subNote = getGlossarySubjectNote(term.id);
    var subjectHtml = subNote
      ? '<div class="popover-subject"><strong>' + escapeHtml(loc(D.subject.chartLabelShort)) + '</strong> ' + escapeHtml(loc(subNote)) + '</div>'
      : '';

    pop.innerHTML =
      '<div class="popover-head">' +
        '<div class="popover-title">' + escapeHtml(t(term.termEn, term.termVi)) + '</div>' +
        '<button type="button" class="popover-close" id="btn-close-popover" aria-label="Close">&times;</button>' +
      '</div>' +
      '<div class="popover-def">' + escapeHtml(t(term.defEn, term.defVi)) + '</div>' +
      subjectHtml +
      '<button type="button" class="popover-deep-btn" data-deep-term="' + term.id + '">' + loc(U.drawers.deepDiveBtn) + '</button>';

    pop.hidden = false;
    var rect = anchorEl.getBoundingClientRect();
    var popW = pop.offsetWidth || 340;
    var popH = pop.offsetHeight || 190;
    var left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    var top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';

    if (!isPopoverActivelyHovered()) {
      schedulePopoverAutoHide(POPOVER_TAP_HIDE_DELAY_MS);
    }
  }

  function hidePopover() {
    clearPopoverTimers();
    isPointerOverPopover = false;
    isPointerOverTermAnchor = false;
    activePopoverAnchor = null;
    var pop = document.getElementById('term-popover');
    if (pop) {
      pop.classList.remove('is-fading');
      pop.hidden = true;
    }
  }

  /* -------------------- Global Language Wave Flip & Static Chrome Sync -------------------- */
  function syncChromeLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-en][data-vi]').forEach(function (el) {
      var labelSpan = el.querySelector('.btn-label');
      var txt = state.lang === 'vi' ? el.getAttribute('data-vi') : el.getAttribute('data-en');
      if (labelSpan) labelSpan.textContent = txt;
      else el.textContent = txt;
    });

    document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-set') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-perspective]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-perspective') === state.perspective);
    });

    document.querySelectorAll('[data-method]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-method') === state.method);
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function triggerGlobalLanguageWave(newLang) {
    if (state.lang === newLang) return;
    state.lang = newLang;
    saveState();
    syncChromeLanguage();

    renderAll();
    applyActivePage(false);

    var activeSec = document.getElementById(state.activePage);
    var cards = activeSec ? activeSec.querySelectorAll('.flip-card') : document.querySelectorAll('.flip-card');
    var targetFlip = state.lang === 'vi';
    cards.forEach(function (card, idx) {
      var inner = card.querySelector('.flip-card-inner');
      if (!inner) return;
      card.classList.toggle('is-flipped', !targetFlip);
      inner.style.transitionDelay = Math.min(idx * 28, 300) + 'ms';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.classList.toggle('is-flipped', targetFlip);
        });
      });
      setTimeout(function () {
        inner.style.transitionDelay = '';
      }, 950);
    });
  }

  function renderChapterPager() {
    var pager = document.getElementById('chapter-pager');
    if (!pager) return;
    var idx = PAGES.findIndex(function (p) { return p.id === state.activePage; });
    if (idx < 0) idx = 0;
    var prev = idx > 0 ? PAGES[idx - 1] : null;
    var next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

    var prevHtml = prev
      ? '<a href="#' + prev.id + '" class="pager-link"><span class="pager-dir">← ' + loc(U.common.previousPage) + ' · ' + prev.num + '</span><span class="pager-title">' + t(prev.en, prev.vi) + '</span></a>'
      : '<div></div>';

    var centerHtml = '<div class="pager-status">' + (state.lang === 'vi'
      ? (U.common.pageOf.viPrefix + (idx + 1) + U.common.pageOf.viSep + PAGES.length)
      : (U.common.pageOf.enPrefix + (idx + 1) + U.common.pageOf.enSep + PAGES.length)) + '</div>';

    var nextHtml = next
      ? '<a href="#' + next.id + '" class="pager-link is-next"><span class="pager-dir">' + loc(U.common.nextPage) + ' · ' + next.num + ' →</span><span class="pager-title">' + t(next.en, next.vi) + '</span></a>'
      : '<a href="#overview" class="pager-link is-next"><span class="pager-dir">' + loc(U.common.returnToCover) + ' · ' + PAGES[0].num + ' ↺</span><span class="pager-title">' + t(PAGES[0].en, PAGES[0].vi) + '</span></a>';

    pager.innerHTML = prevHtml + centerHtml + nextHtml;
  }

  function renderAll() {
    renderOverview();
    renderBlueprint();
    renderNameShift();
    renderGridSection();
    renderKarmicMasters();
    renderTimeline();
    renderCalendarSection();
    renderChaldean();
    renderPlaybook();
    renderChapterPager();
    renderFooter();
    renderMobileDrawer();
    syncChromeLanguage();
  }

  /* -------------------- Multi-Page Hash Router & Folio Progress -------------------- */
  function resolveHashPage() {
    var raw = (window.location.hash || '').replace(/^#/, '').trim();
    var found = PAGES.find(function (p) { return p.id === raw; });
    return found ? found.id : 'overview';
  }

  function applyActivePage(shouldScrollTop) {
    var idx = PAGES.findIndex(function (p) { return p.id === state.activePage; });
    if (idx < 0) {
      idx = 0;
      state.activePage = 'overview';
    }
    var activeMeta = PAGES[idx];

    document.querySelectorAll('.dossier-section').forEach(function (sec) {
      sec.classList.toggle('is-active-page', sec.id === state.activePage);
    });

    document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
      var isAct = link.getAttribute('data-nav') === state.activePage;
      link.classList.toggle('is-active', isAct);
      if (isAct) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    var bar = document.getElementById('reading-progress-fill');
    if (bar) {
      bar.style.width = (((idx + 1) / PAGES.length) * 100).toFixed(1) + '%';
    }

    document.title = t(activeMeta.en, activeMeta.vi) + ' · ' + D.documentMeta.shortTitleSuffix;
    renderChapterPager();

    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function handleRouteChange() {
    var nextId = resolveHashPage();
    var changed = nextId !== state.activePage;
    state.activePage = nextId;
    hidePopover();
    closeAllDrawers();
    applyActivePage(changed);
  }

  /* -------------------- Export / Import Handlers -------------------- */
  function downloadFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* -------------------- Unified Event Delegation -------------------- */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;

      var pop = document.getElementById('term-popover');
      if (pop && !pop.hidden && !pop.contains(target) && !target.closest('.term-link')) {
        hidePopover();
      }

      if (target.closest('#btn-close-popover')) {
        e.stopPropagation();
        hidePopover();
        return;
      }

      var deepBtn = target.closest('[data-deep-term]');
      if (deepBtn) {
        e.stopPropagation();
        var tid = deepBtn.getAttribute('data-deep-term');
        state.glossaryCat = 'all';
        state.glossaryQuery = '';
        var sInput = document.getElementById('glossary-search-input');
        if (sInput) sInput.value = '';
        renderGlossaryDrawer(tid);
        openDrawer('glossary-drawer');
        return;
      }

      var termBtn = target.closest('.term-link');
      if (termBtn) {
        e.stopPropagation();
        showTermPopover(termBtn.getAttribute('data-term'), termBtn, false);
        return;
      }

      var auditBtn = target.closest('[data-audit]');
      if (auditBtn) {
        e.stopPropagation();
        openAuditDrawer(auditBtn.getAttribute('data-audit'));
        return;
      }

      var langBtn = target.closest('[data-lang-set]');
      if (langBtn) {
        triggerGlobalLanguageWave(langBtn.getAttribute('data-lang-set'));
        return;
      }

      if (target.closest('#btn-theme-toggle')) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        saveState();
        return;
      }

      if (target.closest('#btn-open-audit') || target.closest('#mobile-open-audit')) {
        openAuditDrawer('life-path');
        return;
      }
      if (target.closest('#btn-open-glossary') || target.closest('#mobile-open-glossary')) {
        renderGlossaryDrawer();
        openDrawer('glossary-drawer');
        return;
      }
      if (target.closest('#btn-mobile-menu')) {
        renderMobileDrawer();
        openDrawer('mobile-drawer');
        return;
      }
      if (target.closest('[data-close-drawer]') || target.id === 'drawer-backdrop') {
        closeAllDrawers();
        return;
      }

      var perspBtn = target.closest('[data-perspective]');
      if (perspBtn) {
        state.perspective = perspBtn.getAttribute('data-perspective');
        saveState();
        syncChromeLanguage();
        renderOverview();
        return;
      }

      var methBtn = target.closest('[data-method]');
      if (methBtn) {
        state.method = methBtn.getAttribute('data-method');
        saveState();
        syncChromeLanguage();
        renderBlueprint();
        return;
      }

      var wbBtn = target.closest('[data-wb-filter]');
      if (wbBtn) {
        state.workbenchFilter = wbBtn.getAttribute('data-wb-filter');
        renderNameShift();
        return;
      }

      var lensBtn = target.closest('[data-cultural-lens]');
      if (lensBtn) {
        state.culturalLens = lensBtn.getAttribute('data-cultural-lens');
        renderNameShift();
        return;
      }

      var tileBtn = target.closest('[data-tile-name]');
      if (tileBtn) {
        state.selectedTile = {
          name: tileBtn.getAttribute('data-tile-name'),
          idx: Number(tileBtn.getAttribute('data-tile-idx'))
        };
        renderNameShift();
        return;
      }

      var planesBtn = target.closest('[data-planes-tab]');
      if (planesBtn) {
        state.planesTab = planesBtn.getAttribute('data-planes-tab');
        renderNameShift();
        return;
      }

      var gridLayerBtn = target.closest('[data-grid-layer]');
      if (gridLayerBtn) {
        state.gridLayer = gridLayerBtn.getAttribute('data-grid-layer');
        renderGridSection();
        return;
      }

      var gridCell = target.closest('[data-grid-digit]');
      if (gridCell) {
        state.selectedGridDigit = Number(gridCell.getAttribute('data-grid-digit'));
        renderGridSection();
        return;
      }

      var masterBtn = target.closest('[data-master-select]');
      if (masterBtn) {
        state.selectedMaster = masterBtn.getAttribute('data-master-select');
        renderKarmicMasters();
        return;
      }

      var agePreset = target.closest('[data-preset-age]');
      if (agePreset && !target.closest('[data-audit]')) {
        state.selectedAge = Number(agePreset.getAttribute('data-preset-age'));
        renderTimeline();
        return;
      }

      var tMap = target.closest('[data-transit-map]');
      if (tMap) {
        state.transitMapping = tMap.getAttribute('data-transit-map');
        renderTimeline();
        return;
      }

      var trajNode = target.closest('[data-traj-year]');
      if (trajNode) {
        state.selectedTrajYear = Number(trajNode.getAttribute('data-traj-year'));
        renderCalendarSection();
        return;
      }

      var calDayBtn = target.closest('[data-cal-day]');
      if (calDayBtn) {
        state.calDay = Number(calDayBtn.getAttribute('data-cal-day'));
        renderCalendarSection();
        return;
      }

      var calJump = target.closest('[data-cal-jump]');
      if (calJump) {
        var val = calJump.getAttribute('data-cal-jump');
        if (val === 'today') {
          state.calYear = INIT_YEAR;
          state.calMonth = INIT_MONTH;
          state.calDay = INIT_DAY;
        } else {
          var parts = val.split('-');
          state.calYear = Number(parts[0]);
          state.calMonth = Number(parts[1]);
          state.calDay = Number(parts[2]);
        }
        renderCalendarSection();
        return;
      }

      var mFocus = target.closest('[data-mfocus-filter]');
      if (mFocus) {
        state.monthFilterFocus = mFocus.getAttribute('data-mfocus-filter');
        renderCalendarSection();
        return;
      }

      if (target.closest('#btn-export-ics')) {
        var ics = E.generateForecastICS(state.lang);
        downloadFile(D.forecast.icsFilename, ics, 'text/calendar;charset=utf-8');
        showToast(loc(U.calendar.icsToast));
        return;
      }

      var chBtn = target.closest('[data-chaldean-lens]');
      if (chBtn) {
        state.chaldeanLens = chBtn.getAttribute('data-chaldean-lens');
        renderChaldean();
        return;
      }

      var gCat = target.closest('[data-g-cat]');
      if (gCat) {
        state.glossaryCat = gCat.getAttribute('data-g-cat');
        renderGlossaryDrawer();
        return;
      }

      if (target.closest('#btn-export-json')) {
        var payload = JSON.stringify({
          app: D.meta.exportAppName,
          exportedAt: new Date().toISOString(),
          theme: state.theme,
          lang: state.lang,
          method: state.method,
          journal: state.journal
        }, null, 2);
        downloadFile(D.meta.backupFilename, payload, 'application/json;charset=utf-8');
        showToast(loc(U.footer.exportToast));
        return;
      }
      if (target.closest('#btn-import-json')) {
        var fileIn = document.getElementById('json-import-input');
        if (fileIn) fileIn.click();
        return;
      }
      if (target.closest('#btn-print-dossier')) {
        window.print();
        return;
      }

      var flipCard = target.closest('.flip-card');
      if (flipCard && !target.closest('button, a, input, select, textarea, label, summary, .no-flip')) {
        flipCard.classList.toggle('is-flipped');
      }
    });

    // Desktop hover popover for glossary terms (auto-hides after a few seconds unless hovered)
    document.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var termBtn = e.target.closest('.term-link');
      if (termBtn) {
        showTermPopover(termBtn.getAttribute('data-term'), termBtn, true);
      }
    });

    document.addEventListener('pointerout', function (e) {
      if (e.pointerType !== 'mouse') return;
      var termBtn = e.target.closest('.term-link');
      if (termBtn && (!e.relatedTarget || !termBtn.contains(e.relatedTarget))) {
        isPointerOverTermAnchor = false;
        var pop = document.getElementById('term-popover');
        if (!pop || !e.relatedTarget || !pop.contains(e.relatedTarget)) {
          schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
        }
      }
    });

    var termPopoverEl = document.getElementById('term-popover');
    if (termPopoverEl) {
      termPopoverEl.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        isPointerOverPopover = true;
        clearPopoverTimers();
        termPopoverEl.classList.remove('is-fading');
      });
      termPopoverEl.addEventListener('pointerleave', function (e) {
        if (e.pointerType !== 'mouse') return;
        isPointerOverPopover = false;
        if (!e.relatedTarget || !activePopoverAnchor || !activePopoverAnchor.contains(e.relatedTarget)) {
          isPointerOverTermAnchor = false;
          schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
        }
      });
    }

    document.documentElement.addEventListener('mouseleave', function () {
      isPointerOverPopover = false;
      isPointerOverTermAnchor = false;
      schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
    });

    window.addEventListener('scroll', function () {
      var pop = document.getElementById('term-popover');
      if (pop && !pop.hidden && !isPointerOverPopover) {
        hidePopover();
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDrawers();
        hidePopover();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('flip-card')) {
        e.preventDefault();
        e.target.classList.toggle('is-flipped');
      }
    });

    document.addEventListener('input', function (e) {
      var el = e.target;

      if (el.hasAttribute('data-talent-slider')) {
        state.talentSlider = Number(el.value);
        document.querySelectorAll('[data-talent-slider]').forEach(function (s) { s.value = state.talentSlider; });
        var exprItem = D.bigSix.find(function (b) { return b.interactiveType === 'talent-slider'; });
        if (exprItem && exprItem.sliderConfig) {
          var v = state.talentSlider;
          document.querySelectorAll('#bigsix-expression .flip-face-front [data-talent-readout]').forEach(function (r) {
            r.textContent = getTalentReadout(exprItem.sliderConfig, v, 'en');
          });
          document.querySelectorAll('#bigsix-expression .flip-face-back [data-talent-readout]').forEach(function (r) {
            r.textContent = getTalentReadout(exprItem.sliderConfig, v, 'vi');
          });
        }
        return;
      }

      if (el.id === 'master-voltage-slider') {
        state.masterVoltage = Number(el.value);
        var host = document.getElementById('voltage-svg-host');
        if (host) host.innerHTML = V.renderMasterVoltageSVG(state.selectedMaster, state.masterVoltage, state.lang);

        var mInfo = D.mastersAndKarmic.masters[state.selectedMaster];
        var pct = state.masterVoltage;
        var card = document.getElementById('master-voltage-guidance');
        if (card && mInfo) {
          var cEn = pct < 35 ? { t: mInfo.en.lowTitle, g: mInfo.en.lowGuidance } : (pct > 68 ? { t: mInfo.en.highTitle, g: mInfo.en.highGuidance } : { t: mInfo.en.midTitle, g: mInfo.en.midGuidance });
          var cVi = pct < 35 ? { t: mInfo.vi.lowTitle, g: mInfo.vi.lowGuidance } : (pct > 68 ? { t: mInfo.vi.highTitle, g: mInfo.vi.highGuidance } : { t: mInfo.vi.midTitle, g: mInfo.vi.midGuidance });
          var f = card.querySelector('.flip-face-front');
          var b = card.querySelector('.flip-face-back');
          if (f) {
            f.querySelector('.card-kicker').textContent = mInfo.en.name + ' · ' + pct + '% ' + U.karmicMasters.voltageWord.en;
            f.querySelector('.card-title').textContent = cEn.t;
            f.querySelector('.card-body-prose').textContent = cEn.g;
          }
          if (b) {
            b.querySelector('.card-kicker').textContent = mInfo.vi.name + ' · ' + U.karmicMasters.voltageWord.vi + ' ' + pct + '%';
            b.querySelector('.card-title').textContent = cVi.t;
            b.querySelector('.card-body-prose').textContent = cVi.g;
          }
        }
        return;
      }

      if (el.id === 'age-scrubber-input') {
        state.selectedAge = Number(el.value);
        renderTimeline();
        var renewed = document.getElementById('age-scrubber-input');
        if (renewed) renewed.focus();
        return;
      }

      if (el.id === 'glossary-search-input') {
        state.glossaryQuery = el.value;
        renderGlossaryDrawer();
        return;
      }

      if (el.hasAttribute('data-note-id')) {
        state.journal.notes[el.getAttribute('data-note-id')] = el.value;
        saveState();
      }
    });

    document.addEventListener('change', function (e) {
      var el = e.target;
      if (el.id === 'cal-month-select') {
        state.calMonth = Number(el.value);
        renderCalendarSection();
        return;
      }
      if (el.id === 'cal-year-select') {
        state.calYear = Number(el.value);
        renderCalendarSection();
        return;
      }
      if (el.hasAttribute('data-check-id')) {
        var cid = el.getAttribute('data-check-id');
        state.journal.checks[cid] = el.checked;
        if (el.parentElement) el.parentElement.classList.toggle('is-checked', el.checked);
        saveState();
        return;
      }
      if (el.id === 'json-import-input' && el.files && el.files[0]) {
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result));
            if (parsed.journal) {
              state.journal.checks = parsed.journal.checks || {};
              state.journal.notes = parsed.journal.notes || {};
            }
            if (parsed.theme === 'dark' || parsed.theme === 'light') state.theme = parsed.theme;
            if (parsed.lang === 'vi' || parsed.lang === 'en') state.lang = parsed.lang;
            applyTheme();
            saveState();
            renderAll();
            showToast(loc(U.footer.importSuccessToast));
          } catch (_err) {
            showToast(loc(U.footer.importErrorToast));
          }
          el.value = '';
        };
        reader.readAsText(el.files[0]);
      }
    });

    window.addEventListener('hashchange', handleRouteChange);
  }

  /* -------------------- Deterministic Boot (Waits for DOM + Typed Data Module) -------------------- */
  var booted = false;

  function init() {
    D = global.REPORT_DATA;
    U = global.UI_STRINGS;
    G = global.DOSSIER_GLOSSARY;
    E = global.DOSSIER_ENGINE;
    V = global.DOSSIER_VISUALS;

    STORAGE_KEY = D.meta.storageKey;
    PAGES = D.pages;

    var wStart = D.forecast.windowStartYear;
    var wEnd = D.forecast.windowEndYear;
    INIT_YEAR = Math.min(wEnd, Math.max(wStart, NOW.getFullYear()));
    INIT_MONTH = (NOW.getFullYear() >= wStart && NOW.getFullYear() <= wEnd) ? (NOW.getMonth() + 1) : 1;
    INIT_DAY = (NOW.getFullYear() >= wStart && NOW.getFullYear() <= wEnd) ? NOW.getDate() : 1;

    state.selectedGridDigit = D.defaults.selectedGridDigit;
    state.selectedMaster = D.defaults.selectedMaster;
    state.selectedAge = D.defaults.selectedAge;
    state.selectedTrajYear = D.defaults.selectedTrajYear;
    state.calYear = INIT_YEAR;
    state.calMonth = INIT_MONTH;
    state.calDay = INIT_DAY;

    loadState();
    hydrateStaticChrome();
    state.activePage = resolveHashPage();
    applyTheme();
    renderAll();
    applyActivePage(false);
    bindEvents();
  }

  function tryBoot() {
    if (booted) return;
    if (document.readyState === 'loading') return;
    if (!global.REPORT_DATA || !global.UI_STRINGS || !global.DOSSIER_GLOSSARY || !global.DOSSIER_ENGINE || !global.DOSSIER_VISUALS) {
      return;
    }
    booted = true;
    init();
  }

  document.addEventListener('DOMContentLoaded', tryBoot);
  global.addEventListener('dossier:data-ready', tryBoot);
  tryBoot();
})(window);
