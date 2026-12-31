/* ==========================================================================
   js/engine.js — Subject-Agnostic Real-Time Numerological Cycle Engine & .ICS Generator
   Reads all birth date anchors, transit sequences, daily guidance, and milestones
   dynamically from window.REPORT_DATA.
   ========================================================================== */

(function (global) {
  'use strict';

  var MONTHS_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function getData() {
    return global.REPORT_DATA;
  }

  function digitSum(n) {
    return String(Math.abs(Math.floor(n)))
      .split('')
      .reduce(function (acc, ch) { return acc + Number(ch); }, 0);
  }

  function reduceToRoot(n) {
    var v = Math.abs(Math.floor(n));
    while (v > 9) {
      v = digitSum(v);
    }
    return v;
  }

  function formatCompound(raw, keepMasters) {
    if (keepMasters === undefined) keepMasters = true;
    var root = reduceToRoot(raw);
    if (raw < 10) {
      return { raw: raw, display: String(raw), root: root, isMaster: false, isKarmic: false };
    }
    var isMaster = keepMasters && (raw === 11 || raw === 22 || raw === 33);
    var isKarmic = (raw === 13 || raw === 14 || raw === 16 || raw === 19);
    var mid = digitSum(raw);
    if (keepMasters && !isMaster && (mid === 11 || mid === 22)) {
      return {
        raw: raw,
        display: raw + '/' + mid + '/' + root,
        shortDisplay: mid + '/' + root,
        root: root,
        isMaster: true,
        isKarmic: isKarmic
      };
    }
    return {
      raw: raw,
      display: raw + '/' + root,
      shortDisplay: isMaster ? (raw + '/' + root) : String(root),
      root: root,
      isMaster: isMaster,
      isKarmic: isKarmic
    };
  }

  function getLoopLetter(sequence, age) {
    var totalYears = sequence.reduce(function (s, item) { return s + item.value; }, 0);
    var safeAge = Math.max(0, Math.floor(age));
    var offset = safeAge % totalYears;
    var cursor = 0;
    for (var i = 0; i < sequence.length; i++) {
      var item = sequence[i];
      if (offset < cursor + item.value) {
        return {
          letter: item.letter,
          value: item.value,
          yearInLetter: offset - cursor + 1,
          duration: item.value
        };
      }
      cursor += item.value;
    }
    return { letter: sequence[0].letter, value: sequence[0].value, yearInLetter: 1, duration: sequence[0].value };
  }

  function getAgeOnDate(year, month, day) {
    var s = getData().subject;
    var age = year - s.birthYear;
    if (month < s.birthMonth || (month === s.birthMonth && day < s.birthDay)) {
      age -= 1;
    }
    return Math.max(0, age);
  }

  function formatBirthdaySpan(birthYear, birthMonth, birthDay, age) {
    var startYear = birthYear + age;
    var endYear = startYear + 1;
    var eve = new Date(endYear, birthMonth - 1, birthDay - 1);
    var eveMonth = eve.getMonth() + 1;
    var eveDay = eve.getDate();
    var eveYear = eve.getFullYear();

    var pad = function (n) { return String(n).padStart(2, '0'); };
    return {
      en: MONTHS_SHORT_EN[birthMonth - 1] + ' ' + birthDay + ', ' + startYear + ' – ' + MONTHS_SHORT_EN[eveMonth - 1] + ' ' + eveDay + ', ' + eveYear,
      vi: pad(birthDay) + '/' + pad(birthMonth) + '/' + startYear + ' – ' + pad(eveDay) + '/' + pad(eveMonth) + '/' + eveYear
    };
  }

  function getEssenceForAge(age, mappingMode) {
    var d = getData();
    var s = d.subject;
    var mode = mappingMode === 'literal' ? 'literal' : 'cultural';
    var cfg = d.temporal.transitConfig[mode];

    var physical = getLoopLetter(cfg.physical, age);
    var mental = getLoopLetter(cfg.mental, age);
    var spiritual = getLoopLetter(cfg.spiritual, age);

    var raw = physical.value + mental.value + spiritual.value;
    var root = reduceToRoot(raw);
    var display = String(raw);
    var isMaster = raw === 11 || raw === 22 || raw === 33;
    var isKarmic = raw === 13 || raw === 14 || raw === 16 || raw === 19;

    if (raw === 19) {
      display = '19/10/1';
    } else if (raw > 9) {
      display = raw + '/' + root;
    }

    var span = formatBirthdaySpan(s.birthYear, s.birthMonth, s.birthDay, age);

    return {
      age: age,
      spanEn: span.en,
      spanVi: span.vi,
      physical: physical,
      mental: mental,
      spiritual: spiritual,
      raw: raw,
      root: root,
      display: display,
      isMaster: isMaster,
      isKarmic: isKarmic,
      formula: physical.letter + '(' + physical.value + ') + ' + mental.letter + '(' + mental.value + ') + ' + spiritual.letter + '(' + spiritual.value + ') = ' + raw + ' → ' + display
    };
  }

  function getUniversalYear(year) {
    var sum = digitSum(year);
    return formatCompound(sum, true);
  }

  function getPersonalYear(year) {
    var s = getData().subject;
    var uy = getUniversalYear(year);
    var sunRaw = s.birthMonth + s.birthDay;
    var sunRoot = reduceToRoot(sunRaw);
    var compRaw = sunRoot + uy.root;
    var horizRaw = sunRaw + (uy.isMaster ? uy.raw : uy.root);
    var comp = formatCompound(compRaw, true);
    var horiz = formatCompound(horizRaw, true);
    return {
      year: year,
      uy: uy,
      component: comp,
      horizontal: horiz,
      root: comp.root,
      formulaComp: 'Sun(' + s.birthMonth + '+' + s.birthDay + '→' + sunRoot + ') + UY(' + uy.root + ') = ' + compRaw + (compRaw > 9 ? ' → ' + comp.display : ''),
      formulaHoriz: s.birthMonth + ' + ' + s.birthDay + ' + ' + (uy.isMaster ? uy.raw : uy.root) + ' = ' + horizRaw + ' → ' + horiz.display
    };
  }

  function getPersonalMonth(year, month) {
    var py = getPersonalYear(year);
    var raw = py.root + month;
    var res = formatCompound(raw, true);
    var altRaw = py.root + reduceToRoot(month);
    var umKeep11Raw = (py.uy.isMaster ? py.uy.raw : py.uy.root) + month;
    var umRoot2Raw = py.uy.root + month;
    return {
      year: year,
      month: month,
      py: py,
      raw: raw,
      display: res.display,
      root: res.root,
      isMaster: res.isMaster,
      isKarmic: res.isKarmic,
      formula: 'PY(' + py.root + ') + M(' + month + ') = ' + raw + (raw > 9 ? ' → ' + res.display : '') + (month >= 10 ? ' (alt ' + py.root + '+' + reduceToRoot(month) + '=' + altRaw + ')' : ''),
      umKeep11: formatCompound(umKeep11Raw, true).display,
      umRoot: formatCompound(umRoot2Raw, true).display
    };
  }

  function getDailyGuidance(code) {
    var table = getData().forecast.dailyGuidance;
    return table[code] || table[reduceToRoot(code)] || table[1];
  }

  function getPersonalDay(year, month, day) {
    var s = getData().subject;
    var pm = getPersonalMonth(year, month);
    var raw = pm.root + day;
    var res = formatCompound(raw, true);
    var udRaw = pm.py.uy.root + month + day;
    var ud = formatCompound(udRaw, true);
    var age = getAgeOnDate(year, month, day);
    var essence = getEssenceForAge(age, 'cultural');

    return {
      year: year,
      month: month,
      day: day,
      dateKey: year + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0'),
      age: age,
      isBirthday: month === s.birthMonth && day === s.birthDay,
      py: pm.py,
      pm: pm,
      raw: raw,
      display: res.display,
      shortDisplay: res.isMaster ? (res.shortDisplay || res.display) : String(res.root),
      root: res.root,
      isMaster: res.isMaster,
      isKarmic: res.isKarmic,
      formula: 'PM(' + pm.root + ') + Day(' + day + ') = ' + raw + (raw > 9 ? ' → ' + res.display : ''),
      ud: ud,
      udFormula: 'UY(' + pm.py.uy.root + ') + M(' + month + ') + D(' + day + ') = ' + udRaw + ' → ' + ud.display,
      essence: essence,
      guidance: getDailyGuidance(res.isMaster ? (res.raw === 22 || digitSum(res.raw) === 22 ? 22 : 11) : res.root)
    };
  }

  function getActiveTimelineSummary(age, mappingMode) {
    var d = getData();
    var periods = d.temporal.periods;
    var pinnacles = d.temporal.pinnacles;
    var challenges = d.temporal.challenges;

    var period = periods.find(function (p) { return age >= p.start && age <= p.end; }) || periods[periods.length - 1];
    var pinnacle = pinnacles.find(function (p) { return age >= p.start && age <= p.end; }) || pinnacles[pinnacles.length - 1];
    var challenge = challenges.find(function (c) { return age >= c.start && age <= c.end; }) || challenges[challenges.length - 1];
    var essence = getEssenceForAge(age, mappingMode);

    return {
      age: age,
      calendarYear: d.subject.birthYear + age,
      period: period,
      pinnacle: pinnacle,
      challenge: challenge,
      essence: essence
    };
  }

  function escapeICS(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function generateForecastICS(lang) {
    var isVi = lang === 'vi';
    var fc = getData().forecast;
    var months = fc.monthlyFocus;
    var focusYr = String(fc.focusYear);
    var nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:' + fc.icsProdId,
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:' + (isVi ? fc.icsCalendarName.vi : fc.icsCalendarName.en)
    ];

    months.forEach(function (m) {
      var mm = String(m.m).padStart(2, '0');
      var dtStart = focusYr + mm + '01';
      var dtEnd = focusYr + mm + '02';
      var summary = isVi
        ? ('Thang Ca Nhan ' + m.pm + ': ' + m.themeVi)
        : ('Personal Month ' + m.pm + ': ' + m.themeEn);
      var desc = isVi
        ? ('Cong thuc: ' + m.formula + '\\nHanh dong: ' + m.actionVi + '\\nLuu y: ' + m.watchVi)
        : ('Formula: ' + m.formula + '\\nFocus: ' + m.actionEn + '\\nWatch-out: ' + m.watchEn);

      lines.push(
        'BEGIN:VEVENT',
        'UID:' + fc.icsUidPrefix + '-' + focusYr + '-m' + mm + '@illuminated-dossier',
        'DTSTAMP:' + nowStamp,
        'DTSTART;VALUE=DATE:' + dtStart,
        'DTEND;VALUE=DATE:' + dtEnd,
        'SUMMARY:' + escapeICS(summary),
        'DESCRIPTION:' + escapeICS(desc),
        'END:VEVENT'
      );
    });

    (fc.icsMilestones || []).forEach(function (ev) {
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + ev.uid,
        'DTSTAMP:' + nowStamp,
        'DTSTART;VALUE=DATE:' + ev.dtStart,
        'DTEND;VALUE=DATE:' + ev.dtEnd,
        'SUMMARY:' + escapeICS(isVi ? ev.summary.vi : ev.summary.en),
        'DESCRIPTION:' + escapeICS(isVi ? ev.description.vi : ev.description.en),
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  global.DOSSIER_ENGINE = {
    digitSum: digitSum,
    reduceToRoot: reduceToRoot,
    getAgeOnDate: getAgeOnDate,
    getEssenceForAge: getEssenceForAge,
    getUniversalYear: getUniversalYear,
    getPersonalYear: getPersonalYear,
    getPersonalMonth: getPersonalMonth,
    getPersonalDay: getPersonalDay,
    getActiveTimelineSummary: getActiveTimelineSummary,
    generateForecastICS: generateForecastICS
  };
})(window);
