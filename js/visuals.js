/* ==========================================================================
   js/visuals.js — Subject-Agnostic Interactive Inline SVG Generators
   Reads all datasets, labels, and chart dimensions dynamically from
   window.REPORT_DATA and window.UI_STRINGS.
   Zero external chart dependencies · Crisp at 375px mobile & 1440px desktop
   ========================================================================== */

(function (global) {
  'use strict';

  function getD() { return global.REPORT_DATA; }
  function getU() { return global.UI_STRINGS; }

  function pick(pair, lang) {
    return lang === 'vi' ? pair.vi : pair.en;
  }

  function toneColor(tone) {
    switch (tone) {
      case 'jade': return 'var(--accent-jade)';
      case 'indigo': return 'var(--accent-indigo)';
      case 'terracotta': return 'var(--accent-terracotta)';
      default: return 'var(--accent-gold)';
    }
  }

  /* 1. Signature Resonance Connector SVG */
  function renderResonanceConnectorSVG(lang) {
    var rc = getD().overview.resonanceConnector;
    return (
      '<svg viewBox="0 0 640 84" role="img" aria-label="' + rc.ariaLabel + '">' +
        '<defs>' +
          '<linearGradient id="resGrad" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="var(--accent-indigo)" />' +
            '<stop offset="50%" stop-color="var(--accent-gold)" />' +
            '<stop offset="100%" stop-color="var(--accent-jade)" />' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="10" y="14" width="196" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--accent-indigo)" stroke-width="1.3" />' +
        '<text x="108" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + pick(rc.leftLabel, lang) + '</text>' +
        '<text x="108" y="57" text-anchor="middle" font-family="var(--font-display)" font-size="17" font-weight="700" fill="var(--accent-indigo)">' + rc.leftValue + '</text>' +

        '<path d="M 206 42 C 265 10, 375 74, 434 42" fill="none" stroke="url(#resGrad)" stroke-width="2.6" stroke-dasharray="6 4" />' +
        '<circle cx="320" cy="42" r="14" fill="var(--bg-surface)" stroke="var(--accent-gold)" stroke-width="1.4" />' +
        '<text x="320" y="46" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--accent-gold)">' + rc.centerBadge + '</text>' +

        '<rect x="434" y="14" width="196" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--accent-jade)" stroke-width="1.3" />' +
        '<text x="532" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + pick(rc.rightLabel, lang) + '</text>' +
        '<text x="532" y="57" text-anchor="middle" font-family="var(--font-display)" font-size="17" font-weight="700" fill="var(--accent-jade)">' + rc.rightValue + '</text>' +
      '</svg>'
    );
  }

  /* 2. Interactive Inclusion Bar Chart (Digits 1-9 vs Short-Name Baseline) */
  function renderInclusionChartSVG(lang) {
    var data = getD().deepName;
    var u = getU().nameShift;
    var W = 680;
    var H = 290;
    var padL = 42;
    var padR = 20;
    var padT = 36;
    var padB = 56;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    var peak = 3;
    for (var k = 1; k <= 9; k++) {
      peak = Math.max(peak, data.birthInclusion[k] || 0, data.dailyInclusion[k] || 0, data.baseline[k] || 0);
    }
    var maxVal = peak + 0.6;
    var groupW = plotW / 9;

    var gridLines = '';
    for (var v = 0; v <= peak; v++) {
      var y = padT + plotH - (v / maxVal) * plotH;
      gridLines += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-hairline)" stroke-dasharray="' + (v === 0 ? '' : '3 3') + '" />';
      gridLines += '<text x="' + (padL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + v + '</text>';
    }

    var bars = '';
    for (var d = 1; d <= 9; d++) {
      var bCount = data.birthInclusion[d];
      var dCount = data.dailyInclusion[d];
      var base = data.baseline[d];
      var gx = padL + (d - 1) * groupW;
      var cx = gx + groupW / 2;

      var bw = 18;
      var bH = (bCount / maxVal) * plotH;
      var dH = (dCount / maxVal) * plotH;
      var bY = padT + plotH - bH;
      var dY = padT + plotH - dH;
      var baseY = padT + plotH - (base / maxVal) * plotH;

      var isMissing = bCount === 0;
      var isElevated = bCount > base;
      var isHP = data.birthHiddenPassion.indexOf(d) !== -1;

      bars += '<rect x="' + (cx - bw - 2).toFixed(1) + '" y="' + bY.toFixed(1) + '" width="' + bw + '" height="' + Math.max(bH, 2).toFixed(1) + '" rx="3" fill="' + (isMissing ? 'var(--border-hairline)' : (isElevated ? 'var(--accent-gold)' : 'var(--accent-indigo)')) + '" opacity="' + (isMissing ? '0.45' : '0.92') + '" />';
      bars += '<rect x="' + (cx + 2).toFixed(1) + '" y="' + dY.toFixed(1) + '" width="' + bw + '" height="' + Math.max(dH, 2).toFixed(1) + '" rx="3" fill="' + (dCount === 0 ? 'var(--border-hairline)' : 'var(--accent-jade)') + '" opacity="' + (dCount === 0 ? '0.35' : '0.92') + '" />';

      bars += '<line x1="' + (cx - bw - 6).toFixed(1) + '" y1="' + baseY.toFixed(1) + '" x2="' + (cx + bw + 6).toFixed(1) + '" y2="' + baseY.toFixed(1) + '" stroke="var(--ink-primary)" stroke-width="1.6" stroke-dasharray="2 2" opacity="0.65" />';

      if (bCount > 0) {
        bars += '<text x="' + (cx - bw / 2 - 2).toFixed(1) + '" y="' + (bY - 5).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--ink-primary)">' + bCount + '</text>';
      }
      if (dCount > 0) {
        bars += '<text x="' + (cx + bw / 2 + 2).toFixed(1) + '" y="' + (dY - 5).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--accent-jade)">' + dCount + '</text>';
      }

      bars += '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 20) + '" text-anchor="middle" font-family="var(--font-display)" font-size="15" font-weight="700" fill="' + (isMissing ? 'var(--accent-terracotta)' : 'var(--ink-primary)') + '">' + d + '</text>';
      var sub = '';
      if (isHP && isElevated) sub = 'HP · +' + (bCount - base);
      else if (isHP) sub = 'HP';
      else if (isElevated) sub = '+' + (bCount - base);
      else if (isMissing) sub = pick(u.lessonMicroTag, lang);
      if (sub) {
        bars += '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 37) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="' + (isMissing ? 'var(--accent-terracotta)' : 'var(--accent-gold)') + '">' + sub + '</text>';
      }
    }

    var legend =
      '<g transform="translate(' + padL + ', 16)">' +
        '<rect x="0" y="-9" width="11" height="11" rx="2" fill="var(--accent-gold)" />' +
        '<text x="16" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + pick(data.inclusionLegendBirth, lang) + '</text>' +
        '<rect x="215" y="-9" width="11" height="11" rx="2" fill="var(--accent-jade)" />' +
        '<text x="231" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + pick(data.inclusionLegendDaily, lang) + '</text>' +
        '<line x1="418" y1="-3" x2="438" y2="-3" stroke="var(--ink-primary)" stroke-width="1.6" stroke-dasharray="2 2" />' +
        '<text x="444" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + pick(u.shortNameBaseline, lang) + '</text>' +
      '</g>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Inclusion Table 1-9 Comparison">' + legend + gridLines + bars + '</svg>';
  }

  /* 3. Planes of Expression & Behavioral Modes Stacked Horizontal SVG Bars */
  function renderPlanesModesSVG(mode, lang) {
    var d = getD();
    var isVi = lang === 'vi';
    var items = mode === 'modes' ? d.deepName.modes : d.deepName.planes;
    var rowH = 62;
    var padT = 26;
    var W = 640;
    var H = padT + items.length * rowH + 16;
    var labelW = 165;
    var barMaxW = 340;

    var out = '<g transform="translate(' + labelW + ', 14)">' +
      '<rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent-indigo)" />' +
      '<text x="15" y="1" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + d.subject.birthName + ' (' + d.letterTables.birthName.length + ')</text>' +
      '<rect x="170" y="-8" width="10" height="10" rx="2" fill="var(--accent-jade)" />' +
      '<text x="185" y="1" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + d.subject.dailyName + ' (' + d.letterTables.dailyName.length + ')</text>' +
    '</g>';

    items.forEach(function (it, idx) {
      var y = padT + idx * rowH;
      var label = isVi ? it.labelVi : it.labelEn;
      var bw1 = (it.birthPct / 100) * barMaxW;
      var bw2 = (it.dailyPct / 100) * barMaxW;

      out += '<text x="4" y="' + (y + 20) + '" font-family="var(--font-body)" font-size="12.5" font-weight="600" fill="var(--ink-primary)">' + label + '</text>';

      out += '<rect x="' + labelW + '" y="' + (y + 5) + '" width="' + barMaxW + '" height="14" rx="4" fill="var(--bg-surface-alt)" />';
      if (bw1 > 0) {
        out += '<rect x="' + labelW + '" y="' + (y + 5) + '" width="' + Math.max(bw1, 6).toFixed(1) + '" height="14" rx="4" fill="var(--accent-indigo)" opacity="0.9" />';
      }
      out += '<text x="' + (labelW + barMaxW + 10) + '" y="' + (y + 16) + '" font-family="var(--font-mono)" font-size="11" fill="var(--ink-secondary)">' + it.birthPct.toFixed(1) + '% (' + it.birthSum + ')</text>';

      out += '<rect x="' + labelW + '" y="' + (y + 25) + '" width="' + barMaxW + '" height="14" rx="4" fill="var(--bg-surface-alt)" />';
      if (bw2 > 0) {
        out += '<rect x="' + labelW + '" y="' + (y + 25) + '" width="' + Math.max(bw2, 6).toFixed(1) + '" height="14" rx="4" fill="var(--accent-jade)" opacity="0.9" />';
      }
      out += '<text x="' + (labelW + barMaxW + 10) + '" y="' + (y + 36) + '" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--accent-jade)">' + it.dailyPct.toFixed(1) + '% (' + it.dailySum + ')</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Planes of Expression and Behavioral Modes">' + out + '</svg>';
  }

  /* 4. Pythagorean 3x3 Birth Grid SVG (Strict David A. Phillips Orientation) */
  function renderPythagoreanGridSVG(layer, selectedDigit, lang) {
    var d = getD();
    var u = getU().grid;
    var cells = d.grid.cells;
    var layout = [
      [3, 6, 9],
      [2, 5, 8],
      [1, 4, 7]
    ];
    var planeLabels = lang === 'vi' ? u.planeAxisLabels.vi : u.planeAxisLabels.en;

    var cellW = 112;
    var cellH = 98;
    var gap = 12;
    var ox = 72;
    var oy = 32;
    var W = ox + 3 * cellW + 2 * gap + 24;
    var H = oy + 3 * cellH + 2 * gap + 36;

    function centerOf(digit) {
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          if (layout[r][c] === digit) {
            return {
              x: ox + c * (cellW + gap) + cellW / 2,
              y: oy + r * (cellH + gap) + cellH / 2
            };
          }
        }
      }
      return { x: 0, y: 0 };
    }

    var svg = '';
    for (var r = 0; r < 3; r++) {
      var py = oy + r * (cellH + gap) + cellH / 2 + 4;
      svg += '<text x="60" y="' + py + '" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + planeLabels[r] + '</text>';
    }

    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 3; col++) {
        var digit = layout[row][col];
        var info = cells[digit];
        var natalCount = info.natal;
        var added = layer === 'birth' ? info.birthAdded : (layer === 'daily' ? info.dailyAdded : 0);
        var total = natalCount + added;
        var x = ox + col * (cellW + gap);
        var y = oy + row * (cellH + gap);
        var isSel = Number(selectedDigit) === digit;
        var isEmpty = total === 0;
        var isHeavy = total >= 4;

        var fill = isSel
          ? 'var(--accent-gold-soft)'
          : (isEmpty ? 'var(--bg-surface-alt)' : 'var(--bg-elevated)');
        var stroke = isSel
          ? 'var(--accent-gold)'
          : (isHeavy ? 'var(--accent-terracotta)' : (added > 0 && natalCount === 0 ? 'var(--accent-jade)' : 'var(--border-strong)'));

        var digitStr = natalCount > 0 ? Array(natalCount + 1).join(String(digit)) : '';
        var addedStr = added > 0 ? Array(added + 1).join(String(digit)) : '';

        svg += '<g class="grid-cell-hit" data-grid-digit="' + digit + '" tabindex="0" role="button" aria-label="Digit ' + digit + ' count ' + total + '">';
        svg += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isSel ? '2.2' : '1.3') + '" />';
        svg += '<text x="' + (x + 11) + '" y="' + (y + 20) + '" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + digit + '</text>';
        if (total > 0) {
          svg += '<text x="' + (x + cellW - 11) + '" y="' + (y + 20) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="' + (isHeavy ? 'var(--accent-terracotta)' : 'var(--accent-gold)') + '">' + total + '×</text>';
        } else {
          svg += '<text x="' + (x + cellW - 11) + '" y="' + (y + 20) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">0×</text>';
        }

        if (isEmpty) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 58) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--ink-muted)" opacity="0.65">—</text>';
        } else {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 58) + '" text-anchor="middle" font-family="var(--font-display)" font-size="24" font-weight="700" fill="var(--ink-primary)">' +
            digitStr + (addedStr ? '<tspan fill="var(--accent-jade)">' + addedStr + '</tspan>' : '') +
          '</text>';
        }

        if (added > 0) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 82) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-jade)">+' + added + ' ' + (layer === 'birth' ? u.birthAddedTag : d.subject.dailyShortTag) + '</text>';
        }
        svg += '</g>';
      }
    }

    // Dynamic Vector Arrows Overlay driven from REPORT_DATA.grid.arrows
    d.grid.arrows.forEach(function (ar) {
      var pStart = centerOf(ar.cells[0]);
      var pEnd = centerOf(ar.cells[2]);
      var dx = pEnd.x - pStart.x;
      var dy = pEnd.y - pStart.y;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ext = 23;
      var ux = (dx / len) * ext;
      var uy = (dy / len) * ext;
      var isUnlocked = ar.cells.every(function (digit) {
        var c = cells[digit];
        var add = layer === 'birth' ? c.birthAdded : (layer === 'daily' ? c.dailyAdded : 0);
        return (c.natal + add) > 0;
      });
      var strokeWidth = ar.alwaysActive ? '3.2' : (isUnlocked ? '3.6' : '1.5');
      var dash = isUnlocked ? '' : '4 5';
      var opacity = ar.alwaysActive ? '0.47' : (isUnlocked ? '0.68' : '0.24');

      svg += '<line class="arrow-glow-path" x1="' + (pStart.x - ux).toFixed(1) + '" y1="' + (pStart.y - uy).toFixed(1) + '" x2="' + (pEnd.x + ux).toFixed(1) + '" y2="' + (pEnd.y + uy).toFixed(1) + '" stroke="' + toneColor(ar.tone) + '" stroke-width="' + strokeWidth + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round" opacity="' + opacity + '" pointer-events="none" />';
    });

    svg += '<text x="' + ox + '" y="' + (H - 8) + '" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' +
      pick(d.grid.svgFooter, lang) +
    '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pythagorean 3x3 Birth Chart">' + svg + '</svg>';
  }

  /* 4b. Grid Load Relief Gauge SVG */
  function renderGridLoadGaugeSVG(lang) {
    var metrics = getD().grid.loadReliefMetrics;
    var W = 440;
    var rowStep = 60;
    var H = Math.max(70, metrics.length * rowStep + 8);
    var barW = 280;
    var out = '';

    metrics.forEach(function (m, idx) {
      var yBase = idx * rowStep;
      var maxC = Math.max(1, m.maxCount);
      var fromW = Math.min(barW, (m.fromCount / maxC) * barW);
      var toW = Math.min(barW, (m.toCount / maxC) * barW);
      out += '<text x="4" y="' + (yBase + 24) + '" font-family="var(--font-body)" font-size="12" font-weight="600" fill="var(--ink-primary)">' + pick(m.label, lang) + '</text>';
      out += '<rect x="4" y="' + (yBase + 34) + '" width="' + barW + '" height="14" rx="4" fill="var(--bg-surface-alt)" />';
      out += '<rect x="4" y="' + (yBase + 34) + '" width="' + fromW.toFixed(1) + '" height="14" rx="4" fill="' + toneColor(m.fromTone) + '" opacity="0.35" />';
      out += '<rect x="4" y="' + (yBase + 34) + '" width="' + toW.toFixed(1) + '" height="14" rx="4" fill="' + toneColor(m.toTone) + '" />';
      out += '<text x="294" y="' + (yBase + 45) + '" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="' + toneColor(m.toTone) + '">' + pick(m.readout, lang) + '</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grid Load Relief Gauge">' + out + '</svg>';
  }

  /* 5. Master Voltage Dial & Harmonic Sine-Wave SVG */
  function renderMasterVoltageSVG(masterKey, voltagePct, lang) {
    var d = getD();
    var u = getU().karmicMasters;
    var info = d.mastersAndKarmic.masters[masterKey];
    var pct = Math.max(0, Math.min(100, Number(voltagePct)));
    var cx = 170, cy = 148, r = 104;
    var angleRad = Math.PI - (pct / 100) * Math.PI;
    var nx = cx + r * Math.cos(angleRad);
    var ny = cy - r * Math.sin(angleRad);

    var amp = 7 + (pct / 100) * 19;
    var freq = 1.5 + (pct / 100) * 2.5;
    var wavePts = [];
    for (var i = 0; i <= 60; i++) {
      var t = i / 60;
      var wx = 40 + t * 260;
      var wy = 196 + Math.sin(t * Math.PI * 2 * freq) * amp;
      wavePts.push((i === 0 ? 'M ' : 'L ') + wx.toFixed(1) + ' ' + wy.toFixed(1));
    }

    var activeColor = pct < 35 ? 'var(--accent-jade)' : (pct > 68 ? 'var(--accent-indigo)' : 'var(--accent-gold)');
    var statusLabel = pct < 35
      ? (pick(u.rootAnchorPrefix, lang) + info.root + (lang === 'en' ? ' Anchor' : ''))
      : (pct > 68 ? (pick(u.highOctavePrefix, lang) + masterKey) : pick(u.balancedSynthesis, lang));

    return (
      '<svg viewBox="0 0 340 232" role="img" aria-label="Master Number Voltage Dial">' +
        '<defs>' +
          '<linearGradient id="voltArc" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="var(--accent-jade)" />' +
            '<stop offset="50%" stop-color="var(--accent-gold)" />' +
            '<stop offset="100%" stop-color="var(--accent-indigo)" />' +
          '</linearGradient>' +
        '</defs>' +
        '<path d="M 66 148 A 104 104 0 0 1 274 148" fill="none" stroke="var(--border-hairline)" stroke-width="14" stroke-linecap="round" />' +
        '<path d="M 66 148 A 104 104 0 0 1 ' + nx.toFixed(1) + ' ' + ny.toFixed(1) + '" fill="none" stroke="url(#voltArc)" stroke-width="14" stroke-linecap="round" />' +
        '<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="8" fill="var(--bg-surface)" stroke="' + activeColor + '" stroke-width="3" />' +
        '<text x="170" y="108" text-anchor="middle" font-family="var(--font-display)" font-size="34" font-weight="700" fill="' + activeColor + '">' + info.compound + '</text>' +
        '<text x="170" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink-secondary)">' + pct + '% · ' + statusLabel + '</text>' +
        '<text x="64" y="166" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--accent-jade)">Root ' + info.root + '</text>' +
        '<text x="276" y="166" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--accent-indigo)">Master ' + masterKey + '</text>' +
        '<line x1="40" y1="196" x2="300" y2="196" stroke="var(--border-hairline)" stroke-dasharray="3 3" />' +
        '<path d="' + wavePts.join(' ') + '" fill="none" stroke="' + activeColor + '" stroke-width="2.2" stroke-linecap="round" />' +
      '</svg>'
    );
  }

  /* 6. Multi-Lane Lifespan Timeline SVG */
  function renderLifespanTimelineSVG(selectedAge, lang) {
    var temp = getD().temporal;
    var u = getU();
    var W = 900, H = 258;
    var padL = 128, padR = 24, maxAge = temp.maxAge;
    var trackW = W - padL - padR;

    function ax(age) {
      return padL + (Math.max(0, Math.min(maxAge, age)) / maxAge) * trackW;
    }

    var svg = '';
    temp.ageTicks.forEach(function (tick) {
      var x = ax(tick);
      svg += '<line x1="' + x.toFixed(1) + '" y1="22" x2="' + x.toFixed(1) + '" y2="232" stroke="var(--border-hairline)" stroke-dasharray="2 3" />';
      svg += '<text x="' + x.toFixed(1) + '" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + tick + '</text>';
    });

    svg += '<text x="10" y="54" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + pick(u.timeline.lanePeriods, lang) + '</text>';
    temp.periods.forEach(function (p) {
      var x1 = ax(p.start), x2 = ax(p.end);
      var hi = Boolean(p.isHighlight);
      var fill = hi ? 'var(--accent-jade)' : 'var(--accent-gold)';
      svg += '<rect x="' + x1.toFixed(1) + '" y="34" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + fill + '" opacity="' + (hi ? '0.88' : '0.32') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (hi ? '#FFFBF2' : 'var(--ink-primary)') + '">' + p.num + ' (' + p.start + '–' + (p.end >= maxAge ? (maxAge + '+') : p.end) + ')</text>';
    });

    svg += '<text x="10" y="106" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + pick(u.timeline.lanePinnacles, lang) + '</text>';
    temp.pinnacles.forEach(function (p) {
      var x1 = ax(p.start), x2 = ax(p.end);
      var hi = Boolean(p.isHighlight);
      var fill = hi ? 'var(--accent-terracotta)' : 'var(--accent-indigo)';
      svg += '<rect x="' + x1.toFixed(1) + '" y="86" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + fill + '" opacity="' + (hi ? '0.86' : '0.32') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (hi ? '#FFFBF2' : 'var(--ink-primary)') + '">' + p.num + '</text>';
    });

    svg += '<text x="10" y="158" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + pick(u.timeline.laneChallenges, lang) + '</text>';
    temp.challenges.forEach(function (c) {
      var x1 = ax(c.start), x2 = ax(c.end);
      var hi = Boolean(c.isHighlight);
      svg += '<rect x="' + x1.toFixed(1) + '" y="138" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + (hi ? 'var(--accent-gold)' : 'var(--bg-surface-alt)') + '" stroke="var(--border-strong)" opacity="' + (hi ? '0.78' : '0.8') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="156" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (hi ? '#FFFBF2' : 'var(--ink-primary)') + '">' + c.num + '</text>';
    });

    svg += '<text x="10" y="210" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + pick(u.timeline.laneEssence, lang) + '</text>';
    svg += '<rect x="' + ax(0).toFixed(1) + '" y="190" width="' + Math.max(10, ax(temp.essenceBandStartAge) - ax(0) - 4).toFixed(1) + '" height="28" rx="6" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />';
    svg += '<text x="' + ((ax(0) + ax(temp.essenceBandStartAge)) / 2).toFixed(1) + '" y="208" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + pick(temp.preEssenceBarLabel, lang) + '</text>';

    var essX1 = ax(temp.essenceBandStartAge), essX2 = ax(temp.essenceBandEndAge);
    svg += '<rect x="' + essX1.toFixed(1) + '" y="190" width="' + Math.max(12, essX2 - essX1).toFixed(1) + '" height="28" rx="6" fill="var(--accent-indigo)" opacity="0.92" />';
    svg += '<text x="' + ((essX1 + essX2) / 2).toFixed(1) + '" y="208" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#FFFBF2">' + temp.essenceBandLabel + '</text>';

    var cx = ax(selectedAge);
    svg += '<line x1="' + cx.toFixed(1) + '" y1="20" x2="' + cx.toFixed(1) + '" y2="236" stroke="var(--accent-terracotta)" stroke-width="2.6" />';
    svg += '<circle cx="' + cx.toFixed(1) + '" cy="22" r="5.5" fill="var(--accent-terracotta)" />';
    svg += '<rect x="' + Math.min(W - 86, Math.max(padL, cx - 34)).toFixed(1) + '" y="234" width="70" height="20" rx="5" fill="var(--accent-terracotta)" />';
    svg += '<text x="' + Math.min(W - 51, Math.max(padL + 35, cx + 1)).toFixed(1) + '" y="248" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="#FFFBF2">' + pick(u.common.ageWord, lang) + selectedAge + '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Multi-Lane Lifespan Timeline">' + svg + '</svg>';
  }

  /* 7. Multi-Year Strategic Trajectory SVG (Personal Year vs Universal Year) */
  function renderTrajectoryChartSVG(selectedYear, lang) {
    var fc = getD().forecast;
    var rows = fc.rollingTrajectory;
    var W = 680, H = 250;
    var padL = 44, padR = 32, padT = 38, padB = 46;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    var maxY = 7;
    rows.forEach(function (r) {
      maxY = Math.max(maxY, r.pyRoot, r.uyRoot);
    });

    function xPos(idx) {
      return rows.length > 1 ? padL + (idx / (rows.length - 1)) * plotW : padL + plotW / 2;
    }
    function yPos(val) {
      return padT + plotH - ((val - 0.5) / (maxY + 0.2)) * plotH;
    }

    var grid = '';
    for (var v = 1; v <= maxY; v++) {
      var y = yPos(v);
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-hairline)" stroke-dasharray="3 3" />';
      grid += '<text x="' + (padL - 12) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + v + '</text>';
    }

    var pyPts = rows.map(function (r, i) { return (i === 0 ? 'M ' : 'L ') + xPos(i).toFixed(1) + ' ' + yPos(r.pyRoot).toFixed(1); }).join(' ');
    var uyPts = rows.map(function (r, i) { return (i === 0 ? 'M ' : 'L ') + xPos(i).toFixed(1) + ' ' + yPos(r.uyRoot).toFixed(1); }).join(' ');

    var nodes = '';
    rows.forEach(function (r, i) {
      var x = xPos(i);
      var yPY = yPos(r.pyRoot);
      var yUY = yPos(r.uyRoot);
      var isSel = Number(selectedYear) === r.year;

      nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yUY.toFixed(1) + '" r="4.5" fill="var(--bg-surface)" stroke="var(--accent-indigo)" stroke-width="2" />';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (yUY + 16).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-indigo)">UY ' + r.uy + '</text>';

      nodes += '<g class="traj-node" data-traj-year="' + r.year + '" tabindex="0" role="button" style="cursor:pointer" aria-label="Year ' + r.year + '">';
      if (isSel) {
        nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yPY.toFixed(1) + '" r="13" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.5" />';
      }
      nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yPY.toFixed(1) + '" r="7" fill="' + (isSel ? 'var(--accent-gold)' : 'var(--bg-surface)') + '" stroke="var(--accent-gold)" stroke-width="2.4" />';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (yPY - 14).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--accent-gold)">PY ' + r.pyComp + '</text>';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="' + (isSel ? '700' : '500') + '" fill="' + (isSel ? 'var(--accent-gold)' : 'var(--ink-primary)') + '">' + r.year + '</text>';
      nodes += '</g>';
    });

    var legend =
      '<g transform="translate(' + padL + ', 16)">' +
        '<line x1="0" y1="-4" x2="22" y2="-4" stroke="var(--accent-gold)" stroke-width="2.6" />' +
        '<text x="28" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + pick(fc.trajectoryLegendPY, lang) + '</text>' +
        '<line x1="365" y1="-4" x2="387" y2="-4" stroke="var(--accent-indigo)" stroke-width="2" stroke-dasharray="4 3" />' +
        '<text x="393" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + pick(fc.trajectoryLegendUY, lang) + '</text>' +
      '</g>';

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Multi-Year Strategic Trajectory">' +
        legend + grid +
        '<path d="' + uyPts + '" fill="none" stroke="var(--accent-indigo)" stroke-width="2" stroke-dasharray="5 4" />' +
        '<path d="' + pyPts + '" fill="none" stroke="var(--accent-gold)" stroke-width="2.8" />' +
        nodes +
      '</svg>'
    );
  }

  /* 8. Chaldean Split Comparison SVG */
  function renderChaldeanComparisonSVG(lang) {
    var d = getD();
    var u = getU();
    var birth = d.letterTables.birthName;
    var daily = d.letterTables.dailyName;
    var banner = d.chaldean.comparisonBanner;
    var W = 720, H = 266;

    var birthStep = birth.length > 0 ? Math.min(63, Math.floor(692 / birth.length)) : 63;
    var birthTileW = Math.min(54, birthStep - 6);

    var out = '';
    out += '<text x="12" y="20" font-family="var(--font-display)" font-size="14" font-weight="600" fill="var(--ink-primary)">' + d.subject.birthName + ' · ' + pick(banner.birthBannerSuffix, lang) + '</text>';
    birth.forEach(function (item, idx) {
      var x = 14 + idx * birthStep;
      var div = item.pythagorean !== item.chaldean;
      var midX = x + birthTileW / 2;
      out += '<rect x="' + x + '" y="32" width="' + birthTileW + '" height="74" rx="8" fill="' + (div ? 'var(--accent-terracotta-soft)' : 'var(--bg-elevated)') + '" stroke="' + (div ? 'var(--accent-terracotta)' : 'var(--border-hairline)') + '" stroke-width="' + (div ? '1.6' : '1') + '" />';
      out += '<text x="' + midX + '" y="56" text-anchor="middle" font-family="var(--font-display)" font-size="18" font-weight="700" fill="var(--ink-primary)">' + item.letter + '</text>';
      out += '<text x="' + midX + '" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">P:' + item.pythagorean + '</text>';
      out += '<text x="' + midX + '" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="' + (div ? 'var(--accent-terracotta)' : 'var(--accent-jade)') + '">C:' + item.chaldean + '</text>';
    });

    out += '<line x1="12" y1="128" x2="708" y2="128" stroke="var(--border-hairline)" />';

    out += '<text x="12" y="156" font-family="var(--font-display)" font-size="14" font-weight="600" fill="var(--accent-jade)">' + d.subject.dailyName + ' · ' + pick(banner.dailyBannerSuffix, lang) + '</text>';
    var breakIdx = typeof banner.dailyWordBreakIndex === 'number' ? banner.dailyWordBreakIndex : -1;
    var dailyAvail = breakIdx >= 0 ? 438 : 456;
    var dailyStep = daily.length > 0 ? Math.min(72, Math.floor(dailyAvail / daily.length)) : 72;
    var dailyTileW = Math.min(60, dailyStep - 6);
    var compactDaily = dailyTileW < 48;

    daily.forEach(function (item, idx) {
      var extraGap = (breakIdx >= 0 && idx >= breakIdx) ? 18 : 0;
      var x = 14 + idx * dailyStep + extraGap;
      var div = item.pythagorean !== item.chaldean;
      var midX = x + dailyTileW / 2;
      out += '<rect x="' + x + '" y="168" width="' + dailyTileW + '" height="78" rx="8" fill="' + (div ? 'var(--accent-terracotta-soft)' : 'var(--accent-jade-soft)') + '" stroke="' + (div ? 'var(--accent-terracotta)' : 'var(--accent-jade)') + '" stroke-width="1.4" />';
      out += '<text x="' + midX + '" y="193" text-anchor="middle" font-family="var(--font-display)" font-size="' + (compactDaily ? '17' : '19') + '" font-weight="700" fill="var(--ink-primary)">' + item.letter + '</text>';
      if (compactDaily) {
        out += '<text x="' + midX + '" y="213" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">P:' + item.pythagorean + '</text>';
        out += '<text x="' + midX + '" y="232" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="' + (div ? 'var(--accent-terracotta)' : 'var(--accent-jade)') + '">C:' + item.chaldean + '</text>';
      } else {
        out += '<text x="' + midX + '" y="216" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (div ? 'var(--accent-terracotta)' : 'var(--accent-jade)') + '">P:' + item.pythagorean + (div ? ' ≠ ' : ' = ') + 'C:' + item.chaldean + '</text>';
        out += '<text x="' + midX + '" y="234" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">' + (div ? 'Δ' : pick(u.common.exactMatch, lang)) + '</text>';
      }
    });

    out += '<rect x="492" y="168" width="214" height="78" rx="10" fill="var(--bg-surface-alt)" stroke="var(--accent-jade)" stroke-width="1.2" />';
    out += '<text x="599" y="194" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + pick(banner.summaryHeader, lang) + '</text>';
    out += '<text x="599" y="218" text-anchor="middle" font-family="var(--font-display)" font-size="22" font-weight="700" fill="var(--accent-jade)">' + banner.summaryValue + '</text>';
    out += '<text x="599" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-secondary)">' + pick(banner.summarySubtext, lang) + '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pythagorean vs Chaldean Comparison Matrix">' + out + '</svg>';
  }

  function toneSoftColor(tone) {
    switch (tone) {
      case 'jade': return 'var(--accent-jade-soft)';
      case 'indigo': return 'var(--accent-indigo-soft)';
      case 'terracotta': return 'var(--accent-terracotta-soft)';
      default: return 'var(--accent-gold-soft)';
    }
  }

  /* 9. Lo Shu Magic Square 3x3 SVG (100% Data-Driven from REPORT_DATA.grid.loShu) */
  function renderLoShuGridSVG(lang) {
    var grid = getD().grid;
    var lo = grid && grid.loShu;
    if (!lo || !lo.cells) return '';
    var isVi = lang === 'vi';
    var layout = [
      [4, 9, 2],
      [3, 5, 7],
      [8, 1, 6]
    ];
    var defaultColsEn = ['Wood · Thought', 'Fire · Will', 'Earth · Action'];
    var defaultColsVi = ['Mộc · Kế hoạch', 'Hỏa · Ý chí', 'Thổ · Hành động'];
    var defaultRowsEn = ['Mental', 'Emotional', 'Practical'];
    var defaultRowsVi = ['Trí tuệ', 'Cảm xúc', 'Thực tiễn'];

    var colHeaders = (lo.colHeaders && (isVi ? lo.colHeaders.vi : lo.colHeaders.en)) || (isVi ? defaultColsVi : defaultColsEn);
    var rowLabels = (lo.rowLabels && (isVi ? lo.rowLabels.vi : lo.rowLabels.en)) || (isVi ? defaultRowsVi : defaultRowsEn);

    function cellFilled(digit) {
      var item = lo.cells[digit];
      return Boolean(item && item.display && String(item.display).trim() !== '');
    }

    // Read explicit planeHighlights or auto-detect complete/empty planes from lo.cells
    var highlights = Array.isArray(lo.planeHighlights) ? lo.planeHighlights : null;
    if (!highlights) {
      highlights = [];
      for (var ci = 0; ci < 3; ci++) {
        var colDigits = [layout[0][ci], layout[1][ci], layout[2][ci]];
        if (colDigits.every(cellFilled)) {
          highlights.push({ type: 'col', index: ci, status: 'complete', tone: 'jade' });
        } else if (colDigits.every(function (d) { return !cellFilled(d); })) {
          highlights.push({ type: 'col', index: ci, status: 'empty', tone: 'terracotta' });
        }
      }
      for (var ri = 0; ri < 3; ri++) {
        var rowDigits = layout[ri];
        if (rowDigits.every(cellFilled)) {
          highlights.push({ type: 'row', index: ri, status: 'complete', tone: 'jade' });
        } else if (rowDigits.every(function (d) { return !cellFilled(d); })) {
          highlights.push({ type: 'row', index: ri, status: 'empty', tone: 'terracotta' });
        }
      }
    }

    var colHighlightMap = {};
    var rowHighlightMap = {};
    var completeDigitTone = {};
    highlights.forEach(function (h) {
      if (h.type === 'col' && h.index >= 0 && h.index <= 2) {
        colHighlightMap[h.index] = h;
        if (h.status === 'complete') {
          for (var rr = 0; rr < 3; rr++) {
            completeDigitTone[layout[rr][h.index]] = h.tone || 'jade';
          }
        }
      } else if (h.type === 'row' && h.index >= 0 && h.index <= 2) {
        rowHighlightMap[h.index] = h;
        if (h.status === 'complete') {
          for (var cc = 0; cc < 3; cc++) {
            completeDigitTone[layout[h.index][cc]] = h.tone || 'jade';
          }
        }
      } else if (h.type === 'diag' && (h.index === 0 || h.index === 1) && h.status === 'complete') {
        var diagDigits = h.index === 0 ? [4, 5, 6] : [2, 5, 8];
        diagDigits.forEach(function (dg) {
          completeDigitTone[dg] = h.tone || 'gold';
        });
      }
    });

    var cellW = 104;
    var cellH = 84;
    var gap = 10;
    var ox = 72;
    var oy = 36;
    var gridW = 3 * cellW + 2 * gap;
    var gridH = 3 * cellH + 2 * gap;
    var W = ox + gridW + 18;
    var H = oy + gridH + 30;
    var svg = '';

    // Render data-driven plane highlights (columns, rows, or diagonals)
    highlights.forEach(function (h) {
      var isEmpty = h.status === 'empty';
      var tone = h.tone || (isEmpty ? 'terracotta' : 'jade');
      var stroke = toneColor(tone);
      var fill = toneSoftColor(tone);
      var dash = isEmpty ? ' stroke-dasharray="5 4"' : '';
      var sw = isEmpty ? '1.2' : '1.5';
      var op = isEmpty ? '0.55' : '0.7';

      if (h.type === 'col' && h.index >= 0 && h.index <= 2) {
        var cxBox = ox + h.index * (cellW + gap) - 4;
        svg += '<rect x="' + cxBox + '" y="' + (oy - 4) + '" width="' + (cellW + 8) + '" height="' + (gridH + 8) + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + dash + ' opacity="' + op + '" />';
      } else if (h.type === 'row' && h.index >= 0 && h.index <= 2) {
        var ryBox = oy + h.index * (cellH + gap) - 4;
        svg += '<rect x="' + (ox - 4) + '" y="' + ryBox + '" width="' + (gridW + 8) + '" height="' + (cellH + 8) + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + dash + ' opacity="' + op + '" />';
      } else if (h.type === 'diag' && (h.index === 0 || h.index === 1)) {
        var x1 = h.index === 0 ? (ox + cellW / 2) : (ox + 2 * (cellW + gap) + cellW / 2);
        var y1 = oy + cellH / 2;
        var x2 = h.index === 0 ? (ox + 2 * (cellW + gap) + cellW / 2) : (ox + cellW / 2);
        var y2 = oy + 2 * (cellH + gap) + cellH / 2;
        svg += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + stroke + '" stroke-width="4" stroke-linecap="round"' + dash + ' opacity="0.55" />';
      }
    });

    for (var ch = 0; ch < 3; ch++) {
      var hx = ox + ch * (cellW + gap) + cellW / 2;
      var cHi = colHighlightMap[ch];
      var colText = colHeaders[ch] || '';
      if (cHi && cHi.status === 'complete' && colText.indexOf('★') === -1) {
        colText += ' ★';
      }
      var colFill = cHi ? toneColor(cHi.tone || (cHi.status === 'empty' ? 'terracotta' : 'jade')) : 'var(--ink-muted)';
      svg += '<text x="' + hx + '" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="' + colFill + '">' + colText + '</text>';
    }
    for (var rl = 0; rl < 3; rl++) {
      var ry = oy + rl * (cellH + gap) + cellH / 2 + 4;
      var rHi = rowHighlightMap[rl];
      var rowFill = rHi ? toneColor(rHi.tone || (rHi.status === 'empty' ? 'terracotta' : 'jade')) : 'var(--ink-muted)';
      svg += '<text x="60" y="' + ry + '" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="' + (rHi ? '600' : '400') + '" fill="' + rowFill + '">' + (rowLabels[rl] || '') + '</text>';
    }

    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        var digit = layout[r][c];
        var item = lo.cells[digit];
        var val = item ? (item.display || '') : '';
        var empty = !val;
        var hasStar = val.indexOf('*') !== -1;
        var x = ox + c * (cellW + gap);
        var y = oy + r * (cellH + gap);

        var fill = empty ? 'var(--bg-surface-alt)' : 'var(--bg-elevated)';
        var completeTone = completeDigitTone[digit];
        var stroke = completeTone ? toneColor(completeTone) : (empty ? 'var(--border-hairline)' : 'var(--accent-gold)');

        svg += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (completeTone ? '1.6' : '1.1') + '" />';
        svg += '<text x="' + (x + 10) + '" y="' + (y + 18) + '" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">' + digit + '</text>';
        if (empty) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 50) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--ink-muted)" opacity="0.55">—</text>';
        } else {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 49) + '" text-anchor="middle" font-family="var(--font-display)" font-size="' + (val.length >= 5 ? '20' : '22') + '" font-weight="700" fill="' + (hasStar ? 'var(--accent-indigo)' : 'var(--ink-primary)') + '">' + val + '</text>';
        }
        var note = item ? (isVi ? item.noteVi : item.noteEn) : '';
        if (note) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 72) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="' + (hasStar ? 'var(--accent-jade)' : 'var(--ink-muted)') + '">' + note + '</text>';
        }
      }
    }

    var footerText = lo.svgFooter
      ? pick(lo.svgFooter, lang)
      : [lo.completePlaneLabel ? pick(lo.completePlaneLabel, lang) : '', lo.emptyPlaneLabel ? pick(lo.emptyPlaneLabel, lang) : ''].filter(Boolean).join(' · ');
    if (footerText) {
      svg += '<text x="' + ox + '" y="' + (H - 8) + '" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">' + footerText + '</text>';
    }

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Lo Shu Magic Square 3x3">' + svg + '</svg>';
  }

  /* 10. Eight Mansions Kua Compass Rose SVG (100% Data-Driven from REPORT_DATA.grid.loShu) */
  function renderKuaCompassSVG(lang) {
    var grid = getD().grid;
    var lo = grid && grid.loShu;
    if (!lo || !Array.isArray(lo.directions) || lo.directions.length === 0) return '';
    var isVi = lang === 'vi';
    var W = 380;
    var H = 320;
    var cx = 190;
    var cy = 160;
    var rOuter = 116;
    var rInner = 46;

    // 8 Compass angles in degrees (-90 = North top, clockwise)
    var angleMap = { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: 225 };
    var svg = '';

    // Subtle outer compass halo
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rOuter + 24) + '" fill="none" stroke="var(--border-hairline)" stroke-dasharray="3 4" />';

    lo.directions.forEach(function (item) {
      var deg = angleMap[item.code];
      if (deg === undefined) return;
      var a1 = (deg - 22.5) * Math.PI / 180;
      var a2 = (deg + 22.5) * Math.PI / 180;
      var aMid = deg * Math.PI / 180;

      var x1o = cx + rOuter * Math.cos(a1);
      var y1o = cy + rOuter * Math.sin(a1);
      var x2o = cx + rOuter * Math.cos(a2);
      var y2o = cy + rOuter * Math.sin(a2);
      var x2i = cx + rInner * Math.cos(a2);
      var y2i = cy + rInner * Math.sin(a2);
      var x1i = cx + rInner * Math.cos(a1);
      var y1i = cy + rInner * Math.sin(a1);

      var path =
        'M ' + x1o.toFixed(1) + ' ' + y1o.toFixed(1) +
        ' A ' + rOuter + ' ' + rOuter + ' 0 0 1 ' + x2o.toFixed(1) + ' ' + y2o.toFixed(1) +
        ' L ' + x2i.toFixed(1) + ' ' + y2i.toFixed(1) +
        ' A ' + rInner + ' ' + rInner + ' 0 0 0 ' + x1i.toFixed(1) + ' ' + y1i.toFixed(1) + ' Z';

      var isPrimary = Boolean(item.auspicious && item.rank === 1);
      var fill = isPrimary
        ? 'var(--accent-gold-soft)'
        : (item.auspicious ? 'var(--accent-jade-soft)' : 'var(--bg-surface-alt)');
      var stroke = isPrimary
        ? 'var(--accent-gold)'
        : (item.auspicious ? 'var(--accent-jade)' : 'var(--border-hairline)');

      svg += '<path d="' + path + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (item.auspicious ? '1.5' : '0.9') + '" />';

      // Label inside wedge
      var rMid = (rInner + rOuter) * 0.54;
      var lx = cx + rMid * Math.cos(aMid);
      var ly = cy + rMid * Math.sin(aMid);
      svg += '<text x="' + lx.toFixed(1) + '" y="' + (ly - 3).toFixed(1) + '" text-anchor="middle" font-family="var(--font-display)" font-size="12.5" font-weight="700" fill="' + (isPrimary ? 'var(--accent-gold)' : (item.auspicious ? 'var(--accent-jade)' : 'var(--ink-muted)')) + '">' + item.code + (isPrimary ? ' ★' : '') + '</text>';
      svg += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 10).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="' + (item.auspicious ? 'var(--ink-secondary)' : 'var(--ink-muted)') + '" opacity="' + (item.auspicious ? '1' : '0.72') + '">' + item.star + '</text>';

      // Outer role tag for auspicious sectors
      if (item.auspicious) {
        var rTag = rOuter + 14;
        var tx = cx + rTag * Math.cos(aMid);
        var ty = cy + rTag * Math.sin(aMid) + 3;
        var anchor = Math.cos(aMid) > 0.35 ? 'start' : (Math.cos(aMid) < -0.35 ? 'end' : 'middle');
        svg += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="' + anchor + '" font-family="var(--font-mono)" font-size="8.8" font-weight="600" fill="' + (isPrimary ? 'var(--accent-gold)' : 'var(--accent-jade)') + '">' + (isVi ? item.starSubVi : item.starSubEn) + '</text>';
      }
    });

    // Data-Driven Center Kua Medallion
    var kc = lo.kuaCenter || {};
    var centerColor = toneColor(kc.tone || 'indigo');
    var trigramText = (isVi && kc.trigramVi) ? kc.trigramVi : (kc.trigram || '');
    var kuaTitle = kc.kuaTitle || (lo.kuaNumber !== undefined && lo.kuaNumber !== null ? ('KUA ' + lo.kuaNumber) : 'KUA');
    var elementGroupText = kc.elementGroup ? pick(kc.elementGroup, lang) : '';
    var ariaLabel = kc.ariaLabel || (kuaTitle + ' Eight Mansions Compass Rose');

    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rInner - 2) + '" fill="var(--bg-elevated)" stroke="' + centerColor + '" stroke-width="1.8" />';
    if (trigramText) {
      svg += '<text x="' + cx + '" y="' + (cy - 10) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">' + trigramText + '</text>';
    }
    svg += '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-family="var(--font-display)" font-size="16" font-weight="700" fill="' + centerColor + '">' + kuaTitle + '</text>';
    if (elementGroupText) {
      svg += '<text x="' + cx + '" y="' + (cy + 23) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--accent-jade)">' + elementGroupText + '</text>';
    }

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + ariaLabel + '">' + svg + '</svg>';
  }

  global.DOSSIER_VISUALS = {
    toneColor: toneColor,
    renderResonanceConnectorSVG: renderResonanceConnectorSVG,
    renderInclusionChartSVG: renderInclusionChartSVG,
    renderPlanesModesSVG: renderPlanesModesSVG,
    renderPythagoreanGridSVG: renderPythagoreanGridSVG,
    renderGridLoadGaugeSVG: renderGridLoadGaugeSVG,
    renderMasterVoltageSVG: renderMasterVoltageSVG,
    renderLifespanTimelineSVG: renderLifespanTimelineSVG,
    renderTrajectoryChartSVG: renderTrajectoryChartSVG,
    renderChaldeanComparisonSVG: renderChaldeanComparisonSVG,
    renderLoShuGridSVG: renderLoShuGridSVG,
    renderKuaCompassSVG: renderKuaCompassSVG
  };
})(window);
