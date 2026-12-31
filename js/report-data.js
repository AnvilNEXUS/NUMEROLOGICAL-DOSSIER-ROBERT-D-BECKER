/* ==========================================================================
   js/report-data.js — SWAPPABLE Subject Dossier Data (Zero-Build Static)
   Replace ONLY this file when generating a dossier for a new subject.
   Current reference subject: NGUYEN THI KIEU AN (AN) · Born 1995-06-11.
   Validated automatically by npm run lint (scripts/validate-dossier.mjs).
   ========================================================================== */

(function (global) {
  "use strict";
  var REPORT_DATA = {
    documentMeta: {
      pageTitle: "NGUYEN THI KIEU AN · AN — The Illuminated Numerological Dossier & Life Compass",
      metaDescription: "An interactive bilingual (English / Vietnamese) Modern Pythagorean and Chaldean numerological dossier, real-time cosmic calendar, and life compass for Nguyen Thi Kieu An (An).",
      brandTitle: "Kieu An · AN",
      brandAriaLabel: "Nguyen Thi Kieu An Numerological Dossier Home",
      shortTitleSuffix: "KIEU AN — Numerological Dossier"
    },
    meta: {
      schemaVersion: "1.0.0",
      referenceDate: "2026-12-31",
      forecastWindow: "2025-2030",
      primarySystem: "Modern Pythagorean (Hans Decoz / Matthew Oliver Goodwin)",
      secondarySystem: "Chaldean (Cheiro / Linda Goodman) & Lo Shu / Kua 1 Feng Shui",
      gridOrientation: "Pythagorean Birth Chart (David A. Phillips: Top 3-6-9, Mid 2-5-8, Bottom 1-4-7)",
      normalizationRule: "Vietnamese diacritics stripped; Y in NGUYEN treated as Vowel (uyê diphthong) with Y=Consonant variant audited.",
      storageKey: "nguyen_thi_kieu_an_illuminated_dossier_v1",
      exportAppName: "Nguyen Thi Kieu An Illuminated Numerological Dossier",
      backupFilename: "Nguyen_Thi_Kieu_An_Reflections_Backup.json",
      disclaimer: {
        en: "This illuminated numerological dossier is crafted as a structured symbolic framework for self-reflection, creative strategy, and rhythmic pacing—never deterministic fortune-telling, medical, or financial advice.",
        vi: "Hồ sơ Thần số học này được biên soạn như một hệ khung biểu tượng phục vụ sự tự chiêm nghiệm, chiến lược sự nghiệp và cân bằng nhịp sống cho Kiều An—không mang tính bói toán định mệnh, y khoa hay tư vấn tài chính."
      }
    },
    subject: {
      birthName: "NGUYEN THI KIEU AN",
      dailyName: "AN",
      dailyShortTag: "AN",
      birthDate: "1995-06-11",
      birthDateVi: "11/06/1995",
      birthMonth: 6,
      birthDay: 11,
      birthYear: 1995,
      birthYearReduced: "24/6",
      birthdayShort: { en: "Jun 11", vi: "11/06" },
      gender: "Female",
      currentAge: 31,
      lifePathHorizontal: "32/5",
      lifePathComponent: "23/5",
      chartLabelShort: { en: "Kieu An’s Chart:", vi: "Hồ sơ Kiều An:" },
      chartLabelLong: { en: "In Nguyen Thi Kieu An’s Chart:", vi: "Trong Hồ Sơ Kiều An:" },
      lifeStageIntegrationLabel: { en: "2027 Inflection (Age 31+):", vi: "Bước Ngoặt 2027 (Tuổi 31+):" }
    },
    defaults: {
      selectedGridDigit: 4,
      selectedMaster: "11",
      selectedAge: 31,
      selectedTrajYear: 2027
    },
    pages: [
      {
        id: "overview",
        num: "01",
        navEn: "Overview",
        navVi: "Tổng quan",
        en: "Overview & Signature",
        vi: "Tổng Quan & Chữ Ký",
        descEn: "Executive portrait, live daily alignment & Signature Matrix.",
        descVi: "Chân dung tổng quan, nhịp hôm nay & Ma trận Chữ ký."
      },
      {
        id: "blueprint",
        num: "02",
        navEn: "Big Six",
        navVi: "Lục Trụ",
        en: "The Big Six Blueprint",
        vi: "Lục Trụ Cốt Lõi",
        descEn: "Life Path 23/5, Master 11/2 Birthday, Expression 13/4 & Maturity 9.",
        descVi: "Đường Đời 23/5, Ngày Sinh 11/2, Sứ Mệnh 13/4 & Trưởng Thành 9."
      },
      {
        id: "name-shift",
        num: "03",
        navEn: "Name Shift",
        navVi: "Cấu trúc Tên",
        en: "Deep Name Architecture",
        vi: "Cấu Trúc Tên Chuyên Sâu",
        descEn: "15-letter workbench, Inclusion 1–9, Planes, AN/KIEU AN/NGUYEN AN.",
        descVi: "Bàn soi 15 chữ cái, Tần suất 1–9, Mặt phẳng & AN / KIEU AN / NGUYEN AN."
      },
      {
        id: "grid",
        num: "04",
        navEn: "3×3 Grid",
        navVi: "Biểu đồ 3×3",
        en: "Pythagorean 3×3 & Lo Shu",
        vi: "Lưới 3×3 & Lo Shu Kua 1",
        descEn: "Phillips 3×3 Determination Arrow, lone missing 4 & Kua 1 Feng Shui.",
        descVi: "Mũi tên Quyết tâm 1–5–9, ô khuyết duy nhất số 4 & Phong thủy Kua 1."
      },
      {
        id: "karmic-masters",
        num: "05",
        navEn: "Masters",
        navVi: "Số Chủ đạo",
        en: "Master Dial & Karmic Audit",
        vi: "Bậc Thầy & Nợ Nghiệp",
        descEn: "Master 11/2 & 22/4 Voltage Dial and 13/4 · 16/7 · 14/5 growth keys.",
        descVi: "Đồng hồ điện áp 11/2 · 22/4 & chìa khóa chuyển hóa 13/4 · 16/7 · 14/5."
      },
      {
        id: "timeline",
        num: "06",
        navEn: "Timeline",
        navVi: "Vận trình",
        en: "Lifespan Timeline",
        vi: "Dòng Thời Gian Cuộc Đời",
        descEn: "Age 0–72 scrubber, 2027 Productive 11/2 pivot & Letter Transits.",
        descVi: "Thanh tuổi 0–72, bước ngoặt 2027 vào chu kỳ 11/2 & Chuyển vận chữ cái."
      },
      {
        id: "calendar",
        num: "07",
        navEn: "Calendar",
        navVi: "Lịch 2027",
        en: "Calendar & 2027 Compass",
        vi: "Lịch Vận Trình & 2027",
        descEn: "Real-time 2025–2030 calendar, PY 9→1 launch & .ics milestone export.",
        descVi: "Lịch thực tế 2025–2030, cú hích Năm Cá Nhân 9→1 & xuất lịch mốc .ics."
      },
      {
        id: "chaldean",
        num: "08",
        navEn: "Chaldean",
        navVi: "Chaldean",
        en: "East-Meets-West Chaldean",
        vi: "Lăng Kính Chaldean",
        descEn: "55→10/1 Wheel of Fortune, AN Venus 6 invariance & NGUYEN AN contrast.",
        descVi: "Số hợp 55→10/1, tính bất biến AN (6) & đối chiếu NGUYEN AN 31/4."
      },
      {
        id: "playbook",
        num: "09",
        navEn: "Playbook",
        navVi: "Cẩm nang",
        en: "Playbook & Private Journal",
        vi: "Cẩm Nang & Nhật Ký",
        descEn: "Four creative paradoxes, grounding the 4 & 2027 quarterly roadmap.",
        descVi: "Bốn nghịch lý sáng tạo, neo vững số 4 & lộ trình 4 quý năm 2027."
      }
    ],
    letterTables: {
      birthName: [
        { position: 1, wordIndex: 1, word: "NGUYEN", letter: "N", type: "Consonant", pythagorean: 5, chaldean: 5, plane: "Mental", mode: "Vacillating" },
        { position: 2, wordIndex: 1, word: "NGUYEN", letter: "G", type: "Consonant", pythagorean: 7, chaldean: 3, plane: "Mental", mode: "Grounded" },
        { position: 3, wordIndex: 1, word: "NGUYEN", letter: "U", type: "Vowel", pythagorean: 3, chaldean: 6, plane: "Intuitive", mode: "Vacillating" },
        { position: 4, wordIndex: 1, word: "NGUYEN", letter: "Y", type: "Vowel", pythagorean: 7, chaldean: 1, plane: "Intuitive", mode: "Vacillating" },
        { position: 5, wordIndex: 1, word: "NGUYEN", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 6, wordIndex: 1, word: "NGUYEN", letter: "N", type: "Consonant", pythagorean: 5, chaldean: 5, plane: "Mental", mode: "Vacillating" },
        { position: 7, wordIndex: 2, word: "THI", letter: "T", type: "Consonant", pythagorean: 2, chaldean: 4, plane: "Emotional", mode: "Vacillating" },
        { position: 8, wordIndex: 2, word: "THI", letter: "H", type: "Consonant", pythagorean: 8, chaldean: 5, plane: "Mental", mode: "Vacillating" },
        { position: 9, wordIndex: 2, word: "THI", letter: "I", type: "Vowel", pythagorean: 9, chaldean: 1, plane: "Emotional", mode: "Creative" },
        { position: 10, wordIndex: 3, word: "KIEU", letter: "K", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Intuitive", mode: "Creative" },
        { position: 11, wordIndex: 3, word: "KIEU", letter: "I", type: "Vowel", pythagorean: 9, chaldean: 1, plane: "Emotional", mode: "Creative" },
        { position: 12, wordIndex: 3, word: "KIEU", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 13, wordIndex: 3, word: "KIEU", letter: "U", type: "Vowel", pythagorean: 3, chaldean: 6, plane: "Intuitive", mode: "Vacillating" },
        { position: 14, wordIndex: 4, word: "AN", letter: "A", type: "Vowel", pythagorean: 1, chaldean: 1, plane: "Mental", mode: "Creative" },
        { position: 15, wordIndex: 4, word: "AN", letter: "N", type: "Consonant", pythagorean: 5, chaldean: 5, plane: "Mental", mode: "Vacillating" }
      ],
      dailyName: [
        { position: 1, wordIndex: 1, word: "AN", letter: "A", type: "Vowel", pythagorean: 1, chaldean: 1, plane: "Mental", mode: "Creative" },
        { position: 2, wordIndex: 1, word: "AN", letter: "N", type: "Consonant", pythagorean: 5, chaldean: 5, plane: "Mental", mode: "Vacillating" }
      ]
    },
    hero: {
      en: {
        kicker: "The Lightning Architect · Born Sunday, June 11, 1995 (Yin Wood Pig)",
        title: "The Lightning Architect Building Stone Foundations",
        subtitle: "Age 31 yrs, 203 days on Dec 31, 2026 · Modern Pythagorean, Chaldean, Phillips & Lo Shu Kua 1 Compass",
        p1: 'Born on a solar Sunday (June 11, 1995 · <strong>Yin Wood Pig, Ất Hợi</strong>), <strong>NGUYEN THI KIEU AN</strong> carries a high-voltage paradox: an intensely freedom-loving <button type="button" class="term-link" data-term="life-path">Life Path 23/5</button> electrified by a <button type="button" class="term-link" data-term="birthday">Master 11/2 Birthday</button> and five-fold <button type="button" class="term-link" data-term="hidden-passion">Hidden Passion 5</button> (`33.3%` of her name)—anchored by a legal birth-name <button type="button" class="term-link" data-term="expression">Expression 13/4</button> and doubled <strong>Challenge 4</strong> demanding methodical craft without shortcuts, even though digit <strong>4</strong> appears zero times in both her birthdate and her 15 letters.',
        p2: 'Her everyday name <strong>An</strong> (<em>安</em>—an ideograph of a woman sheltered beneath a roof, signifying peace and stillness) acts as a remarkable organic counterweight: `AN` vibrates to <strong>6</strong> across both Pythagorean and Chaldean systems (<button type="button" class="term-link" data-term="cross-system-invariance">100% invariant</button>), directly filling <button type="button" class="term-link" data-term="karmic-lessons">Karmic Lesson 6</button>, warming her composed <strong>16/7</strong> outer aura, and resonating with her <strong>Female Kua 1 (Water)</strong> nourishing her <strong>1995 Wood</strong> birth element.',
        p3: 'On <strong>December 31, 2026</strong>, four clocks pivot simultaneously: exiting her <strong>Formative Cycle 6</strong> (`1995–2026`) into a 27-year <strong>Master 11/2 Productive Cycle (`2027–2053`)</strong>, renewing her executive <strong>Doubled Pinnacle 8 (`2027–2035`)</strong>, and stepping from <strong>Personal Year 9</strong> into a pioneering <strong>Personal Year 1 (2027)</strong> inside a collective <strong>Master Universal Year 11/2</strong>—cradled by a four-year <button type="button" class="term-link" data-term="essence-cycle">Essence 15/6 plateau (Ages 31–34)</button> and emerging <strong>Maturity 36/9</strong>.'
      },
      vi: {
        kicker: "Kiến Trúc Sư Ánh Chớp · Sinh Chủ Nhật 11/06/1995 (Ất Hợi · Mộc)",
        title: "Kiến Trúc Sư Ánh Chớp Dựng Nền Móng Đá Vững Chãi",
        subtitle: "31 tuổi 203 ngày tại mốc 31/12/2026 · La bàn Pythagoras, Chaldean, Phillips & Lo Shu Kua 1",
        p1: 'Sinh vào Chủ Nhật rạng rỡ ánh dương (11/06/1995 · <strong>Ất Hợi, hành Mộc</strong>), <strong>Nguyễn Thị Kiều An</strong> sở hữu nghịch lý cao áp đầy cuốn hút: tinh thần tự do, nhanh nhạy của <button type="button" class="term-link" data-term="life-path">Số Đường Đời 23/5</button> được tiếp điện bởi <button type="button" class="term-link" data-term="birthday">Ngày Sinh Bậc Thầy 11/2</button> và <button type="button" class="term-link" data-term="hidden-passion">Đam Mê Ẩn Giấu 5</button> (`33,3%` tên)—nhưng neo chặt bởi <button type="button" class="term-link" data-term="expression">Sứ Mệnh 13/4</button> và hai lần <strong>Thử Thách 4</strong> đòi hỏi nền móng bài bản không đi đường tắt, dù cả ngày sinh lẫn 15 chữ cái đều hoàn toàn khuyết số <strong>4</strong>.',
        p2: 'Tên gọi hằng ngày <strong>An</strong> (<em>安</em>—chữ tượng hình người phụ nữ bình yên dưới mái nhà, hàm ý tĩnh tại và che chở) là đối trọng cực kỳ tinh tế: `AN` rung động ở số <strong>6</strong> trên cả hai hệ Pythagoras và Chaldean (<button type="button" class="term-link" data-term="cross-system-invariance">bất biến 100%</button>), bù trực tiếp <button type="button" class="term-link" data-term="karmic-lessons">Bài Học Nghiệp Quả 6</button>, làm mềm vẻ kín đáo <strong>16/7</strong> và hòa quyện cùng <strong>Nữ Kua 1 (Thủy)</strong> tương sinh nuôi dưỡng hành <strong>Mộc (1995)</strong>.',
        p3: 'Tại mốc <strong>31/12/2026</strong>, bốn bánh răng thời gian cùng chuyển nhịp: khép lại <strong>Giai Đoạn Hình Thành 6</strong> (`1995–2026`) để bước vào 27 năm <strong>Giai Đoạn Kiến Tạo 11/2 (`2027–2053`)</strong>, mở tiếp <strong>Đỉnh Cao 8 thứ hai liên tiếp (`2027–2035`)</strong>, và chuyển từ <strong>Năm Cá Nhân 9</strong> sang <strong>Năm Cá Nhân 1 (2027)</strong> trong lòng <strong>Năm Thế Giới Bậc Thầy 11/2</strong>—được nâng đỡ êm ấm bởi 4 năm <button type="button" class="term-link" data-term="essence-cycle">Tinh Chất 15/6 (Tuổi 31–34)</button> và <strong>Trưởng Thành 36/9</strong>.'
      }
    },
    overview: {
      resonanceConnector: {
        ariaLabel: "AN Daily Name Resonances: Filling Karmic Lesson 6 and Activating Master 11/2",
        bannerTitle: {
          en: "Dual Resonance of Daily Name AN:",
          vi: "Cộng Hưởng Kép Của Tên Gọi AN:"
        },
        bannerBody: {
          en: "AN (A=1, N=5 → 6) directly fills the missing 6 in NGUYEN THI KIEU AN across both Pythagorean & Chaldean systems, while Life Path 5 + AN (6) activates Master 11/2—mirroring her Birthday 11/2 and 2027 Productive Cycle 11/2!",
          vi: "Tên AN (A=1, N=5 → 6) bù đắp trực tiếp con số 6 bị khuyết trong NGUYEN THI KIEU AN ở cả hai hệ Đông–Tây, đồng thời Đường Đời 5 + AN (6) kích hoạt Bậc Thầy 11/2—đồng điệu hoàn toàn với Ngày Sinh 11/2 và Giai Đoạn 11/2 bắt đầu từ 2027!"
        },
        leftLabel: { en: "DAILY OVERLAY · AN", vi: "TÊN THƯỜNG GỌI · AN" },
        leftValue: "Venus 6 · 100%",
        centerBadge: "11",
        rightLabel: { en: "BIRTHDAY & 2027 CYCLE", vi: "NGÀY SINH & CHU KỲ 2027" },
        rightValue: "Master 11/2"
      }
    },
    signatureMatrix: [
      {
        id: "lifepath",
        metricEn: "Life Path",
        metricVi: "Số Đường Đời",
        natal: { label: "23/5 · 32/5 · 14/5", auditId: "life-path", tone: "indigo" },
        birth: null,
        daily: null,
        synthesisEn: "Royal Star 23/5 catalyst (Master 11 kept); consensus Root 5 across all 4 methods",
        synthesisVi: "Ngôi sao 23/5 lôi cuốn (giữ Bậc Thầy 11); cả 4 cách tính đều quy về gốc 5"
      },
      {
        id: "birthday",
        metricEn: "Birthday / Attitude",
        metricVi: "Ngày Sinh / Thái Độ",
        natal: { label: "11/2 Master · Sun 17/8", auditId: "birthday-sun", tone: "indigo" },
        birth: null,
        daily: null,
        resonance: true,
        synthesisEn: "High-voltage intuitive radar (11/2) paired with executive Sun Attitude (17/8)",
        synthesisVi: "Trực giác nhạy bén Bậc Thầy 11/2 song hành cùng khí chất bản lĩnh 17/8"
      },
      {
        id: "expression",
        metricEn: "Expression (Destiny)",
        metricVi: "Số Sứ Mệnh",
        natal: null,
        birth: { label: "76/13/4 (KD 13)", auditId: "expression-birth", tone: "terracotta" },
        daily: { label: "6 (Venus · Pure)", auditId: "expression-daily", tone: "jade" },
        resonance: true,
        synthesisEn: "Builder’s no-shortcuts mandate (13/4); daily AN supplies missing Karmic Lesson 6",
        synthesisVi: "Sứ mệnh kiến tạo bền bỉ không đi đường tắt (13/4); tên AN bù khuyết số 6"
      },
      {
        id: "soulurge",
        metricEn: "Soul Urge (Vowels)",
        metricVi: "Số Linh Hồn",
        natal: null,
        birth: { label: "24/6 (Y=V) · 26/8", auditId: "soul-birth", tone: "gold" },
        daily: { label: "1 (A · Decisive)", auditId: "soul-daily", tone: "jade" },
        synthesisEn: "Warm aesthetic sanctuary (24/6; Y=C yields 26/8); AN adds bold 1 initiative",
        synthesisVi: "Nội tâm yêu cái đẹp và hòa hợp (24/6; Y=Phụ âm ra 26/8); AN thêm xung lực số 1"
      },
      {
        id: "personality",
        metricEn: "Personality (Consonants)",
        metricVi: "Số Nhân Cách",
        natal: null,
        birth: { label: "16/7 (34/7) · 14/5", auditId: "personality-birth", tone: "terracotta" },
        daily: { label: "5 (N · Magnetic)", auditId: "personality-daily", tone: "jade" },
        synthesisEn: "Poised, observant 16/7 first impression softened into breezy, approachable 5 via AN",
        synthesisVi: "Vẻ ngoài điềm tĩnh kín đáo 16/7 được tên AN làm mềm thành nét duyên số 5 cởi mở"
      },
      {
        id: "maturity",
        metricEn: "Maturity Number",
        metricVi: "Số Trưởng Thành",
        natal: null,
        birth: { label: "36/9 (Surfacing)", auditId: "maturity-birth", tone: "gold" },
        daily: { label: "11/2 Activation", auditId: "maturity-daily", tone: "indigo" },
        resonance: true,
        synthesisEn: "Freedom (5) + Craft (4) ripens into humanitarian 9; LP 5 + AN 6 echoes Master 11/2",
        synthesisVi: "Tự do (5) + Kỷ luật (4) chín thành tầm nhìn số 9; 5 + AN (6) cộng hưởng Bậc Thầy 11/2"
      },
      {
        id: "balance",
        metricEn: "Balance / Rational Thought",
        metricVi: "Cân Bằng / Tư Duy Lý Trí",
        natal: null,
        birth: { label: "Bal 10/1 · Habit 15/6", auditId: "balance-rt", tone: "gold" },
        daily: { label: "RT 17/8 (AN) · 18/9", auditId: "balance-rt", tone: "jade" },
        synthesisEn: "Independent crisis focus (10/1); strategic 17/8 reasoning (AN) & 18/9 (KIEU AN)",
        synthesisVi: "Ứng biến tự chủ (10/1); tư duy chiến lược 17/8 (AN) & tầm nhìn rộng 18/9 (KIEU AN)"
      },
      {
        id: "cycles",
        metricEn: "2026–2027 Inflection",
        metricVi: "Bước Ngoặt 2026–2027",
        natal: { label: "Prod 11/2 · Pin 8 · Ch 4", auditId: "temporal-cycles", tone: "indigo" },
        birth: { label: "Essence 15/6 (31–34)", auditId: "essence-cycle", tone: "gold" },
        daily: { label: "2026 PY 9 → 2027 PY 1", auditId: "forecast-cycles", tone: "jade" },
        synthesisEn: "Major multi-cycle pivot: PY 1 in Master UY 11/2 launching 27-yr 11/2 Productive era",
        synthesisVi: "Bước ngoặt lớn: Năm CN 1 trong Năm TG 11/2, mở đầu 27 năm Giai đoạn Kiến tạo 11/2"
      },
      {
        id: "chaldean",
        metricEn: "Chaldean & Feng Shui",
        metricVi: "Chaldean & Kua 1",
        natal: { label: "Kua 1 (Water · East)", auditId: "chaldean-audit", tone: "indigo" },
        birth: { label: "55 → 10/1 (46/37)", auditId: "chaldean-audit", tone: "gold" },
        daily: { label: "AN 6 (100% Match)", auditId: "chaldean-audit", tone: "jade" },
        synthesisEn: "Birth 55→10/1 Wheel of Fortune; AN invariant Venus 6; KIEU AN 20/2; NGUYEN AN 31/4",
        synthesisVi: "Tên khai sinh 55→10/1 Bánh Xe Vận Mệnh; AN bất biến số 6; NGUYEN AN 31/4 vs 11/2"
      }
    ],
    bigSix: [
      {
        id: "life-path",
        auditId: "life-path",
        tone: "indigo",
        interactiveType: "lifepath-toggle",
        displayHoriz: "32/5",
        displayComp: "23/5",
        displayVert: "2012/5",
        en: {
          kicker: "01 · Natal Axis · 1995-06-11",
          title: "Life Path Number",
          summary: 'Preserving her Master 11 day in <button type="button" class="term-link" data-term="horizontal-vs-component">component reduction</button> (`6 + 11 + 6`) yields <strong>23/5</strong>—the charismatic Royal Star of the Lion—while straight horizontal summation yields <strong>32/5</strong> and vertical addition gives <strong>2012/5</strong> (note: reducing day 11→2 before summing yields a <strong>14/5</strong> methodological artifact). All four methods converge on Root <strong>5</strong>.',
          light: "Electrifying curiosity, verbal poise, rapid learning through direct experience, cultural agility, and doors opening through authentic charm and networking.",
          shadow: "Restlessness, allergy to micromanagement, shiny-object scattering across too many exciting starts, or slipping into impatience when routines drag.",
          integration: "Entering 2027 (PY 1), treat structure not as a cage but as the launchpad that protects your 5 freedom and multiplies your reach."
        },
        vi: {
          kicker: "01 · Trục Ngày Sinh · 11/06/1995",
          title: "Số Đường Đời",
          summary: 'Khi giữ nguyên Ngày Sinh Bậc Thầy 11 theo <button type="button" class="term-link" data-term="horizontal-vs-component">rút gọn từng phần</button> (`6 + 11 + 6`), Kiều An nhận số <strong>23/5</strong>—Ngôi sao Hoàng gia đầy duyên giao tiếp—còn cộng ngang ra <strong>32/5</strong> và cộng dọc ra <strong>2012/5</strong> (lưu ý: nếu rút gọn 11→2 trước khi cộng sẽ hiện biến thể <strong>14/5</strong>). Cả bốn cách đều hội tụ về Số Gốc <strong>5</strong>.',
          light: "Trí tò mò sống động, giao tiếp cuốn hút, học cực nhanh qua trải nghiệm thực chiến, thích nghi xuất sắc và dễ mở cánh cửa cơ hội nhờ mạng lưới quan hệ.",
          shadow: "Dễ chán việc lặp lại, dị ứng với sự kiểm soát vi mô, dễ ôm quá nhiều khởi đầu thú vị nhưng thiếu kiên nhẫn ở chặng hoàn thiện.",
          integration: "Bước vào 2027 (Năm Cá Nhân 1), hãy xem kỷ luật là bệ phóng bảo vệ tự do số 5 chứ không phải chiếc lồng gò bó."
        }
      },
      {
        id: "expression",
        auditId: "expression-birth",
        auditIdAlt: "expression-daily",
        tone: "terracotta",
        interactiveType: "talent-slider",
        birthVal: "76/13/4",
        dailyVal: "6 (AN)",
        sliderConfig: {
          leftLabel: "13/4 · NGUYEN THI KIEU AN",
          rightLabel: "6 · Daily Name AN",
          ariaLabel: "Expression Spectrum 13/4 Craft to 6 Warmth",
          lowReadout: {
            en: "Leaning 13/4 (Deep systems, craft & durable execution)",
            vi: "Ưu tiên 13/4 (Hệ thống chắc chắn, thi công bền bỉ)"
          },
          midReadout: {
            en: "Balanced 13/4 ↔ 6 (Structured craft delivered with warm human grace)",
            vi: "Giao hòa 13/4 ↔ 6 (Nền móng vững vàng kết hợp sự ấm áp tinh tế)"
          },
          highReadout: {
            en: "Leaning 6 (Relational trust, beauty & approachable magnetism)",
            vi: "Ưu tiên số 6 (Gắn kết tin cậy, thẩm mỹ và sức hút gần gũi)"
          }
        },
        en: {
          kicker: "02 · Innate Toolkit · Full Name",
          title: "Expression (Destiny) Number",
          summary: 'Both component (`5+1+1+6`) and straight addition (`76`) lock onto <button type="button" class="term-link" data-term="karmic-debts">Karmic Debt 13/4</button>: a strict rule against shortcuts that turns methodical daily craft into extraordinary, durable outcomes. Daily name <strong>AN</strong> (`6`) injects her missing <strong>6</strong> vibration—softening 4’s grit with Venusian warmth.',
          light: "Systems architecture, practical problem-solving, dependable follow-through (13/4), paired with aesthetic warmth, client trust, and hospitality (AN 6).",
          shadow: "Whenever 13/4 tries to wing it or cut corners, progress stalls and forces a redo; meanwhile AN’s 6 makes her magnetic but adds no 4 structure on its own.",
          integration: "Use AN’s 6 grace to open doors and build loyal teams, then rely on deliberate checklists and weekly sprints to fulfill 13/4 craftsmanship."
        },
        vi: {
          kicker: "02 · Bộ Công Cụ Bẩm Sinh · Họ Tên Đầy Đủ",
          title: "Số Sứ Mệnh",
          summary: 'Cả cộng từng phần (`5+1+1+6`) lẫn cộng thẳng (`76`) đều chỉ đúng <button type="button" class="term-link" data-term="karmic-debts">Nợ Nghiệp 13/4</button>: quy luật nghiêm ngặt nói không với đường tắt, nhưng sẽ đền đáp bằng thành quả bền vững phi thường khi đi từng bước chắc chắn. Tên thường gọi <strong>AN</strong> (`6`) bơm trực tiếp năng lượng số <strong>6</strong> ấm áp đang thiếu trong tên khai sinh.',
          light: "Tư duy hệ thống, năng lực biến ý tưởng thành sản phẩm thực tế bền vững (13/4), hòa quyện cùng gu thẩm mỹ tinh tế và sự tin cậy ấm áp (AN 6).",
          shadow: "Mỗi khi 13/4 muốn làm nhanh hoặc đốt cháy giai đoạn, việc thường bị chững lại phải làm lại từ đầu; trong khi tên AN (6) tăng duyên nhưng không tự tạo kỷ luật số 4.",
          integration: "Dùng sự ấm áp của AN (6) để kết nối khách hàng và cộng sự, còn lịch trình cố định và checklist ngắn là công cụ chinh phục 13/4."
        }
      },
      {
        id: "soul-urge",
        auditId: "soul-birth",
        auditIdAlt: "soul-daily",
        tone: "gold",
        interactiveType: "vowel-highlight",
        birthVal: "24/6 (42/6)",
        dailyVal: "1 (AN)",
        vowelStripLabel: {
          en: "Birth Vowels (U·Y·E·I·I·E·U·A = 24/6 | Y=C: 26/8) → Daily Vowel (A = 1):",
          vi: "Nguyên âm Khai sinh (U·Y·E·I·I·E·U·A = 24/6 | Y=PÂ: 26/8) → AN (A = 1):"
        },
        en: {
          kicker: "03 · Heart’s Desire · Vowels (Y = Vowel)",
          title: "Soul Urge Number",
          summary: 'Under Vietnamese phonology (`Y` in `uyê`), her <button type="button" class="term-link" data-term="soul-urge">Soul Urge</button> is <strong>24/6</strong> (`42/6` raw)—a tender longing for sanctuary, loyalty, and beauty echoing <strong>An (安)</strong>. Under Decoz’s `Y=Consonant` toggle, it pivots to executive <strong>26/8</strong> (which Decoz flags as brilliant in business strategy yet prone to disorganized personal affairs—mirroring missing `4`). Daily vowel <strong>A (1)</strong> adds decisive spark.',
          light: "Warmth, tasteful hospitality, loyal devotion (`24/6`), paired with courageous financial stewardship and strategic mastery (`26/8`).",
          shadow: "Perfectionist expectations or guilt-driven over-giving (`24/6`), or emotional guardedness and neglecting domestic order (`26/8`).",
          integration: "Synthesize both poles: pursue financial sovereignty (`8`) specifically to protect a peaceful, unhurried sanctuary (`6`)."
        },
        vi: {
          kicker: "03 · Khát Vọng Nội Tâm · Nguyên Âm (Y = Nguyên Âm)",
          title: "Số Linh Hồn",
          summary: 'Theo ngữ âm tiếng Việt (`Y` trong vần `uyê`), <button type="button" class="term-link" data-term="soul-urge">Số Linh Hồn</button> là <strong>24/6</strong> (`42/6`)—khao khát tổ ấm an yên, thủy chung và thẩm mỹ đồng điệu chữ <strong>An (安)</strong>. Ở biến thể Decoz `Y=Phụ âm`, chỉ số chuyển sang <strong>26/8</strong> (Decoz lưu ý `26` rất mạnh chiến lược kinh doanh nhưng dễ xuề xòa việc cá nhân—phản chiếu đúng số `4` khuyết). Nguyên âm <strong>A (1)</strong> thêm nét quyết đoán.',
          light: "Ấm áp, hiếu khách tinh tế, thủy chung (`24/6`) hòa quyện cùng bản lĩnh quản trị tài chính và tầm vóc độc lập (`26/8`).",
          shadow: "Kỳ vọng cầu toàn hay ôm đồm vì cả nể (`24/6`), hoặc phòng thủ cảm xúc và để đời sống cá nhân thiếu ngăn nắp (`26/8`).",
          integration: "Hợp nhất hai cực: xây dựng tự chủ tài chính (`8`) để bảo vệ một tổ ấm thư thái (`6`), không đánh đổi bình an lấy hào quang."
        }
      },
      {
        id: "personality",
        auditId: "personality-birth",
        auditIdAlt: "personality-daily",
        tone: "terracotta",
        interactiveType: "resonance-link",
        birthVal: "16/7 (34/7)",
        dailyVal: "5 (AN)",
        resonanceStripText: {
          en: "Outer Shift: Composed Birth Aura (16/7 | Y=C: 14/5) → Approachable Daily Charm AN (5)",
          vi: "Chuyển Dịch Diện Mạo: Vẻ Điềm Tĩnh Kín Đáo (16/7 | Y=PÂ: 14/5) → Sức Hút Linh Hoạt AN (5)"
        },
        en: {
          kicker: "04 · Outer Persona · Consonants",
          title: "Personality Number",
          summary: 'Before people know her well, birth consonants project poised, private, analytical <strong>16/7</strong> (`34/7`, carrying Karmic Debt `16`—"The Tower" ego-renovation; or cosmopolitan <strong>14/5</strong> under `Y=Consonant`). Going daily by <strong>AN</strong> places consonant <strong>N (5)</strong> at the front threshold—projecting immediate warmth and conversational agility.',
          light: "Dignified poise, refined aesthetic discernment, serene depth (`16/7`), effortlessly warmed by AN’s cosmopolitan sparkle (`5`).",
          shadow: "Building an emotional moat behind cool analytical skepticism (`16/7`), or appearing restless and elusive when commitments narrow (`14/5`).",
          integration: "Practice transparent warmth: voice one honest feeling or boundary early instead of withdrawing into silence or changing the subject."
        },
        vi: {
          kicker: "04 · Diện Mạo Bên Ngoài · Phụ Âm",
          title: "Số Nhân Cách",
          summary: "Trước khi thân thiết, phụ âm khai sinh tạo ấn tượng <strong>16/7</strong> điềm đạm, kín đáo, sâu sắc (mang Nợ Nghiệp `16`—sự làm mới bản ngã; hoặc <strong>14/5</strong> linh hoạt nếu `Y=Phụ âm`). Tên gọi hằng ngày <strong>AN</strong> đưa phụ âm <strong>N (5)</strong> ra mặt tiền—tạo ngay thiện cảm cởi mở, hoạt bát.",
          light: "Phong thái chững chạc, gu thẩm mỹ tinh tế, chiều sâu quan sát (`16/7`), được làm mềm duyên dáng bởi nét hiện đại của số `5`.",
          shadow: "Dựng hào chắn cảm xúc sau vẻ lạnh lùng phân tích (`16/7`), hoặc dễ tạo cảm giác khó nắm bắt khi cam kết siết chặt (`14/5`).",
          integration: "Thực hành sự ấm áp minh bạch: nói sớm một cảm xúc hoặc ranh giới thật thay vì rút lui im lặng hay chuyển chủ đề."
        }
      },
      {
        id: "birthday",
        auditId: "birthday-sun",
        tone: "indigo",
        interactiveType: "pair-pill",
        birthVal: "11/2 Master",
        dailyVal: "Sun 17/8",
        en: {
          kicker: "05 · Innate Sub-Talent · Born 11th (Sunday · Sun)",
          title: "Master 11/2 Birthday & Sun 17/8",
          summary: 'Born on the <strong>11th</strong> on a <strong>Sunday</strong>, she merges a <button type="button" class="term-link" data-term="master-numbers">Master 11/2</button> intuitive conduit with solar weekday warmth and visible confidence—backed by an executive <button type="button" class="term-link" data-term="sun-attitude">Sun Attitude 17/8</button> (`6+11`) that instinctively scans for leverage and practical control during disruption.',
          light: "Catalytic inspiration, perceptive room-reading, diplomatic grace (`11/2`), plus solar presence, commercial acumen, and fierce resilience (`17/8`).",
          shadow: "Nervous-system static, deep sensitivity to harsh critique, or blunt `17/8` impatience when events defy control.",
          integration: "Pair every intuitive flash with one factual check—and pause five full seconds before delivering a pointed critique."
        },
        vi: {
          kicker: "05 · Thiên Phú Bẩm Sinh · Sinh Ngày 11 (Chủ Nhật · Thái Dương)",
          title: "Ngày Sinh Bậc Thầy 11/2 & Thái Độ 17/8",
          summary: 'Sinh ngày <strong>11</strong> vào <strong>Chủ Nhật</strong> giúp Kiều An kết hợp trực giác <button type="button" class="term-link" data-term="master-numbers">Bậc Thầy 11/2</button> cùng sự ấm áp, rạng rỡ muốn tỏa sáng bằng thực lực của ngày Thái Dương—đi kèm <button type="button" class="term-link" data-term="sun-attitude">Thái Độ 17/8</button> (`6+11`) nhanh chóng quét đòn bẩy và giải pháp thực tế khi gặp biến cố.',
          light: "Nguồn cảm hứng dẫn lối, đọc vị tinh tế, ngoại giao duyên dáng (`11/2`) cùng hào quang tự tin, nhạy bén thương mại (`17/8`).",
          shadow: "Nhiễu loạn thần kinh, dễ tổn thương sâu trước lời phê bình gắt, hoặc sự nóng ruột thẳng thắn của `17/8` khi mất kiểm soát.",
          integration: "Kiểm chứng mỗi tia trực giác bằng một dữ kiện thực tế—và hít thở chậm 5 giây trước khi đưa ra lời góp ý sắc bén."
        }
      },
      {
        id: "maturity",
        auditId: "maturity-birth",
        auditIdAlt: "maturity-daily",
        tone: "gold",
        interactiveType: "activated-meter",
        birthVal: "36/9",
        dailyVal: "11/2 (AN)",
        activationPct: 55,
        activationStripLeft: {
          en: "Age 31 · Emerging (30–35 Window)",
          vi: "Tuổi 31 · Đang Khởi Mở (Ngưỡng 30–35)"
        },
        activationStripRight: {
          en: "Peak 40s+ · 36/9 Vision",
          vi: "Độ Chín 40+ · Tầm Nhìn 36/9"
        },
        en: {
          kicker: "06 · Emerging Horizon · LP 5 + Expr 4 = 36/9",
          title: "Maturity Number (Surfacing Now)",
          summary: 'Summing Life Path (`23/5`) + Expression (`13/4`) yields <button type="button" class="term-link" data-term="maturity">Maturity 36/9</button> (`3` creative voice + `6` compassionate stewardship)—awakening right across ages 30–35 to widen personal freedom and craft into mentorship, artistry, and enduring legacy. Meanwhile, LP `5` + Daily `AN` (`6`) locks onto <strong>Master 11/2</strong>.',
          light: "Clear-eyed compassion, global perspective, creative generosity, and effortless dignity uplifting circles beyond self-interest.",
          shadow: "Disillusionment when institutions fall short of high ideals, or emotional exhaustion from over-giving without receiving.",
          integration: "From 2027 onward, weave a deliberate mentorship, publishing, or community-impact layer into your core vocation."
        },
        vi: {
          kicker: "06 · Chân Trời Trưởng Thành · ĐĐ 5 + SM 4 = 36/9",
          title: "Số Trưởng Thành (Đang Khởi Mở)",
          summary: 'Cộng Đường Đời (`23/5`) + Sứ Mệnh (`13/4`) tạo nên <button type="button" class="term-link" data-term="maturity">Số Trưởng Thành 36/9</button> (`3` tiếng nói sáng tạo + `6` sự chăm lo nhân hậu)—đang trỗi dậy ngay ngưỡng tuổi 30–35 để nâng tầm tự do và tay nghề thành cố vấn, nghệ thuật và di sản cộng đồng. Đồng thời ĐĐ `5` + `AN` (`6`) cộng hưởng <strong>Bậc Thầy 11/2</strong>.',
          light: "Lòng nhân ái sáng suốt, tầm nhìn rộng mở, sự hào phóng sáng tạo và cốt cách vững vàng lan tỏa giá trị vượt khỏi cái tôi.",
          shadow: "Dễ hụt hẫng khi thực tế chưa đạt lý tưởng cao đẹp, hoặc kiệt sức cảm xúc nếu cho đi quá nhiều mà quên đón nhận.",
          integration: "Từ năm 2027, hãy đan cài thêm một lớp cố vấn, viết lách hoặc đóng góp cộng đồng ngay trong sự nghiệp cốt lõi."
        }
      }
    ],
    deepName: {
      subtitle: {
        en: "Click any letter tile to inspect its Pythagorean, Chaldean, Plane & Mode signature—plus compare AN, KIEU AN, and NGUYEN AN.",
        vi: "Nhấn vào từng ô chữ cái để xem giá trị Pythagoras, Chaldean, Mặt phẳng & Hành vi—đồng thời đối chiếu AN, KIEU AN và NGUYEN AN."
      },
      divergentFilterLabel: {
        en: "Chaldean Divergences (G·H·I·T·U·Y)",
        vi: "Chữ Khác Chaldean (G·H·I·T·U·Y)"
      },
      birthRowSummary: {
        en: "15 letters (8V · 7C with Y=Vowel)",
        vi: "15 chữ cái (8 NÂ · 7 PÂ với Y=Nguyên âm)"
      },
      birthRowBadge: "Expr 76/13/4 · SU 24/6 · Pers 16/7",
      dailyRowSummary: {
        en: "2 letters (1V · 1C · 50/50 Symmetry)",
        vi: "2 chữ cái (1 NÂ · 1 PÂ · Cân đối 50/50)"
      },
      dailyRowBadge: "Expr 6 · SU 1 · Pers 5 · 100% Match",
      inclusionMetaLine: {
        en: "Hidden Passion 5 (5× = 33.3%!) · Karmic Lessons: 4 & 6 · Subconscious Self: 7",
        vi: "Đam mê Ẩn giấu 5 (5× = 33,3%!) · Bài học Nghiệp quả: 4 & 6 · Tiềm thức: 7"
      },
      inclusionLegendBirth: {
        en: "NGUYEN THI KIEU AN (5× Peak!)",
        vi: "NGUYEN THI KIEU AN (Đỉnh 5×!)"
      },
      inclusionLegendDaily: {
        en: "AN (1 · 5 Crisp Overlay)",
        vi: "AN (Lớp phủ 1 · 5 gọn sáng)"
      },
      planesTakeaway: {
        en: "Strong Mental (40.0%, 31/4) + Strong Intuitive (26.7%, 15/6 — more than double the 11.6% ToolFortune 1M-name benchmark!). Crucially, 93.3% of her name sits in Vacillating (53.3%, Master 38/11) + Creative (40.0%, 31/4) modes, while her lone Grounded letter G (7, 6.7%, Mental Grounded) reveals her native stabilizer: calm solitude, deliberate research, and written framing.",
        vi: "Nổi trội Trí tuệ (40,0%, 31/4) + Trực giác (26,7%, 15/6 — cao hơn gấp đôi mức trung bình 11,6% của bộ dữ liệu 1 triệu tên ToolFortune!). Đặc biệt, 93,3% tên thuộc nhóm Dao động (53,3%, Bậc Thầy 38/11) + Sáng tạo (40,0%, 31/4), còn chữ Vững chãi duy nhất G (7, 6,7% · Trí tuệ) hé lộ điểm neo bẩm sinh: tĩnh lặng nghiên cứu và viết khung kế hoạch rõ ràng."
      },
      karmicLessonsHeading: {
        en: "Karmic Lessons (4, 6) — Structural Compensation & Paradox Audit",
        vi: "Bài Học Nghiệp Quả (4, 6) — Đối Chiếu Nghịch Lý & Bù Đắp"
      },
      baseline: { 1: 2, 2: 1, 3: 1, 4: 1, 5: 2, 6: 1, 7: 1, 8: 1, 9: 2 },
      birthInclusion: { 1: 1, 2: 2, 3: 2, 4: 0, 5: 5, 6: 0, 7: 2, 8: 1, 9: 2 },
      dailyInclusion: { 1: 1, 2: 0, 3: 0, 4: 0, 5: 1, 6: 0, 7: 0, 8: 0, 9: 0 },
      birthHiddenPassion: [5],
      dailyHiddenPassion: [1, 5],
      birthElevated: [2, 3, 5, 7],
      dailyElevated: [],
      karmicLessons: [
        {
          digit: 4,
          en: {
            title: "Lesson 4 · The Master-Builder Paradox",
            desc: "Zero 4s in BOTH her birthdate (1995-06-11) and 15-letter birth name—making budgets, rigid admin, and repetition feel draining early on, until she learns that reliable systems are what actually protect her 5 freedom.",
            comp: "Directly trained by Expression 13/4, Doubled Challenge 4 (Ages 0–40), Mental Plane Sum 31/4 & 2030 PY 13/4 (22/4)"
          },
          vi: {
            title: "Bài học 4 · Nghịch Lý Nhà Kiến Tạo",
            desc: "Khuyết số 4 ở CẢ ngày sinh (11/06/1995) lẫn 15 chữ cái tên khai sinh—khiến quy trình lặp lại ban đầu dễ gây ngột ngạt, cho tới khi nhận ra hệ thống gọn gàng chính là thứ bảo vệ tự do số 5.",
            comp: "Được rèn trực tiếp qua Sứ Mệnh 13/4, Thử Thách kép 4 (Tuổi 0–40), Tổng Trí tuệ 31/4 & Năm 2030 (13/4 · 22/4)"
          }
        },
        {
          digit: 6,
          en: {
            title: "Lesson 6 · Boundaries in Devotion",
            desc: "Zero 6 letters in NGUYEN THI KIEU AN alongside a warm 24/6 Soul Urge—teaching clean boundaries between generous care and over-responsibility so love feels spacious rather than heavy.",
            comp: "Directly supplied daily by AN (Expression 6), Birth Month 6, Birth Year 24/6, Habit Challenge 15/6 & Essence 15/6 (Ages 31–34)"
          },
          vi: {
            title: "Bài học 6 · Ranh Giới Trong Yêu Thương",
            desc: "Khuyết chữ số 6 trong tên khai sinh nhưng lại mang Linh Hồn 24/6 ấm áp—dạy kỹ năng đặt ranh giới sáng rõ giữa quan tâm chân thành và ôm đồm quá sức.",
            comp: "Được bù đắp trực tiếp mỗi ngày bởi tên AN (Sứ Mệnh 6), Tháng sinh 6, Năm sinh 24/6 & Tinh Chất 15/6 (Tuổi 31–34)"
          }
        }
      ],
      planes: [
        { key: "mental", labelEn: "Mental Plane (Strong)", labelVi: "Mặt phẳng Trí tuệ (Mạnh)", birthPct: 40, birthSum: "31/4", birthCount: 6, dailyPct: 100, dailySum: "6", dailyCount: 2, color: "indigo" },
        { key: "intuitive", labelEn: "Intuitive Plane (Strong)", labelVi: "Mặt phẳng Trực giác (Mạnh)", birthPct: 26.7, birthSum: "15/6", birthCount: 4, dailyPct: 0, dailySum: "0", dailyCount: 0, color: "gold" },
        { key: "emotional", labelEn: "Emotional Plane (Avg)", labelVi: "Mặt phẳng Cảm xúc (TB)", birthPct: 20, birthSum: "20/2", birthCount: 3, dailyPct: 0, dailySum: "0", dailyCount: 0, color: "terracotta" },
        { key: "physical", labelEn: "Physical Plane (Avg)", labelVi: "Mặt phẳng Thể chất (TB)", birthPct: 13.3, birthSum: "10/1", birthCount: 2, dailyPct: 0, dailySum: "0", dailyCount: 0, color: "jade" }
      ],
      modes: [
        { key: "vacillating", labelEn: "Vacillating (Adaptable)", labelVi: "Dao động (Linh hoạt)", birthPct: 53.3, birthSum: "38/11", birthCount: 8, dailyPct: 50, dailySum: "5", dailyCount: 1, color: "indigo" },
        { key: "creative", labelEn: "Creative (Initiating)", labelVi: "Sáng tạo (Khởi xướng)", birthPct: 40, birthSum: "31/4", birthCount: 6, dailyPct: 50, dailySum: "1", dailyCount: 1, color: "jade" },
        { key: "grounded", labelEn: "Grounded (Steady)", labelVi: "Vững chãi (Kiên định)", birthPct: 6.7, birthSum: "7", birthCount: 1, dailyPct: 0, dailySum: "0", dailyCount: 0, color: "terracotta" }
      ],
      culturalLenses: {
        cultural: {
          labelEn: "Functional Vietnamese: AN (Primary) / KIEU AN",
          labelVi: "Tên Gọi Việt: AN (Chính) / KIEU AN",
          btnEn: "Vietnamese: AN / KIEU AN",
          btnVi: "Tên Việt: AN / KIEU AN",
          targetName: "birth",
          specialPositions: [10, 11, 14, 15],
          cornerstone: "A (1) / K (2)",
          firstVowel: "A (1) / I (9)",
          capstone: "N (5)",
          en: "Respecting Vietnamese Surname–Middle–Given order, given name <strong>AN</strong> opens with bold, independent Cornerstone & First Vowel <strong>A (1)</strong> (Growth <strong>6</strong>, Rational Thought <strong>17/8</strong>), while compound <strong>KIEU AN</strong> opens with intuitive Master-flavored <strong>K (2)</strong> and humanitarian First Vowel <strong>I (9)</strong> (Growth <strong>25/7</strong>, RT <strong>18/9</strong>). Both close on adaptable Capstone <strong>N (5)</strong>—finishing projects cleanly when variety and clear deadlines stay visible.",
          vi: "Theo đúng cấu trúc Họ–Đệm–Tên Việt Nam, tên chính <strong>AN</strong> mở đầu bằng chữ đầu & nguyên âm đầu <strong>A (1)</strong> độc lập, chủ động (Tăng trưởng <strong>6</strong>, Tư duy Lý trí <strong>17/8</strong>); còn tên ghép <strong>KIEU AN</strong> mở bằng <strong>K (2)</strong> giàu trực giác và nguyên âm đầu <strong>I (9)</strong> nhân văn (Tăng trưởng <strong>25/7</strong>, Tư duy <strong>18/9</strong>). Cả hai đều khép lại bằng chữ cuối <strong>N (5)</strong> linh hoạt—hoàn tất xuất sắc nhất khi có mốc hạn rõ ràng."
        },
        literal: {
          labelEn: "Western Literal Parser Caveat: NGUYEN…AN",
          labelVi: "Lưu Ý Máy Tính Phương Tây: NGUYEN…AN",
          btnEn: "Literal: NGUYEN…AN",
          btnVi: "Văn bản: NGUYEN…AN",
          targetName: "birth",
          specialPositions: [1, 3, 15],
          cornerstone: "N (5)",
          firstVowel: "U (3)",
          capstone: "N (5)",
          en: "Naive Western calculators misread surname <strong>NGUYEN</strong> as the first name—yielding Cornerstone <strong>N (5)</strong>, First Vowel <strong>U (3)</strong>, Growth <strong>32/5</strong>, and Rational Thought <strong>16/7</strong>. While useful as an ancestral lineage undertone (the resourceful, expressive Nguyen heritage), personal behavioral analysis belongs strictly to <strong>AN</strong> and <strong>KIEU AN</strong>.",
          vi: "Các công cụ phương Tây thường đọc nhầm họ <strong>NGUYEN</strong> thành tên chính—cho ra Chữ đầu <strong>N (5)</strong>, Nguyên âm đầu <strong>U (3)</strong>, Tăng trưởng <strong>32/5</strong> và Tư duy <strong>16/7</strong>. Đây chỉ nên xem là âm hưởng dòng tộc; phân tích cá nhân chuẩn xác cần bám sát tên gọi <strong>AN</strong> và <strong>KIEU AN</strong>."
        },
        daily: {
          labelEn: "Daily Signature: AN (vs. KIEU AN & NGUYEN AN)",
          labelVi: "Chữ Ký Hằng Ngày: AN (đối chiếu KIEU AN & NGUYEN AN)",
          btnEn: "Daily Overlay: AN",
          btnVi: "Thường gọi: AN",
          targetName: "daily",
          specialPositions: [1, 2],
          cornerstone: "A (1)",
          firstVowel: "A (1)",
          capstone: "N (5)",
          en: "In <strong>AN</strong> (`A1 + N5 = 6`), every single letter does double duty: <strong>A</strong> is both Cornerstone and First Vowel (decisive creative spark), <strong>N</strong> is Capstone (breezy finish), and their sum <strong>6</strong> fills Karmic Lesson 6! For deeper authority, <strong>KIEU AN</strong> vibrates at contemplative <strong>25/7</strong> (SU 9, Pers 7), while professional short name <strong>NGUYEN AN</strong> unlocks Pythagorean <strong>Master 11/2</strong> (`38/11`)—contrasted with Chaldean <strong>31/4</strong>.",
          vi: "Trong tên <strong>AN</strong> (`A1 + N5 = 6`), hai chữ cái vận hành vô cùng tinh gọn: <strong>A</strong> vừa là chữ đầu vừa là nguyên âm đầu (khởi xướng quyết đoán), <strong>N</strong> là chữ cuối (uyển chuyển), và tổng <strong>6</strong> lấp đầy Bài học Nghiệp quả 6! Khi cần chiều sâu học thuật, <strong>KIEU AN</strong> mang rung động <strong>25/7</strong> (LH 9, NC 7); còn chữ ký <strong>NGUYEN AN</strong> mở khóa <strong>Bậc Thầy 11/2</strong> (`38/11`) ở Pythagoras—đối lập thú vị với <strong>31/4</strong> ở Chaldean."
        }
      },
      etymologyHeading: {
        en: "Sino-Vietnamese (Hán-Việt) Cultural Etymology · Nguyễn Thị Kiều An",
        vi: "Ngữ Nghĩa Hán-Việt & Văn Hóa Tên Gọi · Nguyễn Thị Kiều An"
      },
      etymologySubtitle: {
        en: "“Graceful, refined woman of the Nguyễn lineage who dwells in and radiates peace” — 15 letters summing to 76 → 13/4.",
        vi: "“Người con gái thanh tao, yêu kiều của dòng họ Nguyễn, sống trong bình an và lan tỏa sự tĩnh tại” — 15 chữ cái tổng 76 → 13/4."
      },
      etymology: [
        {
          word: "NGUYEN",
          hanViet: "Nguyễn (阮)",
          letters: "N5 G7 U3 Y7 E5 N5",
          rawRoot: "32 → 5",
          en: "Vietnam’s largest surname (~31.5%–40% of the population); historically linked to dynastic houses and folklorically tied to nguyên / nguồn (origin, source).",
          vi: "Dòng họ lớn nhất Việt Nam (~31,5%–40% dân số); gắn với lịch sử triều đại và âm hưởng dân gian về nguyên / nguồn (cội nguồn, khởi nguyên)."
        },
        {
          word: "THI",
          hanViet: "Thị (氏)",
          letters: "T2 H8 I9",
          rawRoot: "19 → 10/1",
          en: "Archaic Sino-Vietnamese lineage marker (“clan, woman of the hereditary house”) bridging family ancestry and personal given name.",
          vi: "Chữ đệm dòng tộc cổ điển (“thị tộc, người nữ thuộc gia tộc”) nối liền cội nguồn gia đình với bản sắc tên gọi cá nhân."
        },
        {
          word: "KIEU",
          hanViet: "Kiều (嬌 / 翹)",
          letters: "K2 I9 E5 U3",
          rawRoot: "19 → 10/1",
          en: "Graceful, delicate, refined beauty (thanh tao, yêu kiều), cherished feminine elegance, poise, and quiet eminence.",
          vi: "Vẻ đẹp thanh tao, yêu kiều, dịu dàng mà nổi bật khí chất quý phái và sự tinh tế."
        },
        {
          word: "AN",
          hanViet: "An (安)",
          letters: "A1 N5",
          rawRoot: "6 → 6",
          en: "Ideograph of a woman (女) sheltered beneath a roof (宀): peace, stillness (tĩnh 靜), safety, and domestic sanctuary—mirroring Soul Urge 24/6 & Venus 6.",
          vi: "Chữ tượng hình người phụ nữ (女) bình yên dưới mái nhà (宀): an lành, tĩnh tại (靜), che chở và tổ ấm—đồng điệu tuyệt đối với Linh Hồn 24/6 & Sao Kim 6."
        }
      ],
      variantsHeading: {
        en: "Five-Signature Identity Comparator (Legal · Daily · Brand · International · Personal Core)",
        vi: "Bảng Đối Chiếu 5 Tầng Chữ Ký (Pháp Lý · Hằng Ngày · Thương Hiệu · Quốc Tế · Lõi Cá Nhân)"
      },
      variantsSubtitle: {
        en: "Compare how each spoken or written signature shifts Pythagorean Expression/Soul/Personality and Chaldean Destiny.",
        vi: "So sánh cách từng tầng tên gọi dịch chuyển tần số Sứ Mệnh / Linh Hồn / Nhân Cách (Pythagoras) và Chaldean."
      },
      variantsWarning: {
        en: "Strategic Guardrail for NGUYEN AN: Use on international stages and keynotes for its Pythagorean Master 11/2 magnetism, but never solo on commercial contracts or pricing without NGUYEN THI KIEU AN legal backing—preventing Chaldean 31/4 (The Recluse) from pulling you into isolation or underpricing.",
        vi: "Lưu ý chiến lược cho NGUYEN AN: Rất rạng rỡ trên sân khấu quốc tế và diễn thuyết nhờ Bậc Thầy 11/2 (Pythagoras), nhưng không nên dùng đơn lẻ cho hợp đồng thương mại hay định giá mà thiếu nền pháp lý NGUYEN THI KIEU AN—tránh năng lượng ẩn sĩ 31/4 (Chaldean) kéo vào sự cô độc hoặc định giá thấp."
      },
      nameVariants: [
        {
          signature: "NGUYEN THI KIEU AN",
          roleEn: "Legal Birth Blueprint (15 letters)",
          roleVi: "Họ Tên Khai Sinh Pháp Lý (15 chữ)",
          pythExpr: "13/4 (76 · KD 13)",
          pythSu: "24/6 (Y=V) · 26/8",
          pythPers: "16/7 (Y=V) · 14/5",
          chaldean: "55 → 10/1 · 46/37",
          effectEn: "Permanent foundation, no-shortcuts craft (13/4) & auspicious partnership backing (37) for deeds and equity contracts.",
          effectVi: "Nền móng vĩnh cửu, kỷ luật không đi đường tắt (13/4) & cát vận hợp tác (37) cho giấy tờ, tài sản và hợp đồng."
        },
        {
          signature: "AN",
          roleEn: "Daily Spoken Name (2 letters)",
          roleVi: "Tên Gọi Hằng Ngày (2 chữ)",
          pythExpr: "6 (Pure)",
          pythSu: "1 (A)",
          pythPers: "5 (N)",
          chaldean: "6 (Venus · 100%)",
          effectEn: "Primary balm: heals Karmic Lesson 6; wraps bold agency (1) and agile charm (5) in warm magnetic grace.",
          effectVi: "Liều thuốc cân bằng: lấp đầy Bài học 6; bọc xung lực tự chủ (1) và nét duyên linh hoạt (5) trong sự ấm áp.",
          highlight: true
        },
        {
          signature: "KIEU AN",
          roleEn: "Compound Given / Brand (6 letters)",
          roleVi: "Tên Ghép / Thương Hiệu (6 chữ)",
          pythExpr: "7 (25/7)",
          pythSu: "9 (18/9)",
          pythPers: "7",
          chaldean: "20/2 (Awakening)",
          effectEn: "Contemplative depth: double-7 specialist prestige + humanitarian 9 heart; ideal for editorial, design & advisory.",
          effectVi: "Chiều sâu chuyên gia: song thất (7–7) tinh tường + trái tim nhân văn (9); lý tưởng cho viết lách, thiết kế, cố vấn."
        },
        {
          signature: "NGUYEN AN",
          roleEn: "Short International Signature (8 letters)",
          roleVi: "Chữ Ký Ngắn Quốc Tế (8 chữ)",
          pythExpr: "11/2 (38/11 ★)",
          pythSu: "7 (16/7) · 9",
          pythPers: "13/4 (22/4) · 11/2",
          chaldean: "31/4 (The Recluse)",
          effectEn: "High-contrast trade-off: unleashes Master 11/2 charisma on stage, yet carries solitary, cautious Chaldean 31/4.",
          effectVi: "Tương phản mạnh: bùng sáng sức hút Bậc Thầy 11/2 trên sân khấu, nhưng mang năng lượng ẩn sĩ 31/4 ở Chaldean."
        },
        {
          signature: "THI KIEU AN",
          roleEn: "Middle + Given Core (9 letters)",
          roleVi: "Đệm + Tên Lõi Cá Nhân (9 chữ)",
          pythExpr: "8 (44/8)",
          pythSu: "18/9 (27/9)",
          pythPers: "8 (17/8)",
          chaldean: "30/3 (Mental Clarity)",
          effectEn: "Executive personal core: double-8 authority backed by 44 structure & 9 idealism; watch 30/3 detachment from commerce.",
          effectVi: "Lõi điều hành mạnh mẽ: song bát (8–8) thực thi kết hợp nền 44 & lý tưởng 9; tránh để 30/3 quá tách rời thương mại."
        }
      ],
      subCards: [
        {
          id: "bridges",
          auditId: "bridges-audit",
          en: {
            kicker: "Inner Harmonizers · Decoz Bridges",
            title: "Bridge Numbers: LP–Expr (1) · SU–Pers (1 | 3) · LP–Bday (3)",
            body: '<button type="button" class="term-link" data-term="bridges">LP–Expression Bridge 1</button> (`|5−4|`) is crystal clear: claim full self-ownership over your goals so `4` routines serve <em>your</em> `5` autonomy. <strong>SU–Personality Bridge 1</strong> (`|6−7|` Y=V; or <strong>3</strong> Y=C `|8−5|`) invites speaking warmth plainly instead of waiting behind `16/7` reserve. <strong>LP–Birthday Bridge 3</strong> (`|5−2|`) channels `11/2` insights into weekly publishing, speaking, and humor.'
          },
          vi: {
            kicker: "Nhịp Cầu Dung Hòa · Chỉ Số Cầu Nối",
            title: "Số Cầu Nối: ĐĐ–SM (1) · LH–NC (1 | 3) · ĐĐ–NS (3)",
            body: '<button type="button" class="term-link" data-term="bridges">Cầu Nối Đường Đời–Sứ Mệnh 1</button> (`|5−4|`) rất rõ ràng: hãy làm chủ hoàn toàn mục tiêu để nề nếp `4` phục vụ chính tự do `5` của bạn. <strong>Cầu Nối Linh Hồn–Nhân Cách 1</strong> (`|6−7|` Y=NÂ; hoặc <strong>3</strong> Y=PÂ) khuyên chủ động bày tỏ thiện cảm thay vì ẩn sau lớp vỏ `16/7`. <strong>Cầu Nối ĐĐ–NS 3</strong> (`|5−2|`) biến trực giác `11/2` thành bài viết, lời nói và sáng tạo.'
          }
        },
        {
          id: "balance",
          auditId: "balance-rt",
          en: {
            kicker: "Stress-Response & Habit Anchor · Initials N-T-K-A",
            title: "Balance 10/1 (Two-Person Council) & Habit 15/6",
            body: 'Under acute pressure, <button type="button" class="term-link" data-term="balance">Balance 10/1</button> (`N5+T2+K2+A1`) triggers intense solo self-reliance—often going silent right when trusted counsel would halve your stress. Counteract lonely martyrdom with a pre-committed <strong>“Two-Person Council”</strong> before major crisis pivots. Meanwhile, <strong>Habit Challenge 15/6</strong> (`15` letters) seeks safety via domestic beauty and appreciation—offer help within explicit boundaries.'
          },
          vi: {
            kicker: "La Bàn Ứng Biến & Neo Thói Quen · N-T-K-A",
            title: "Số Cân Bằng 10/1 (Hội Đồng 2 Người) & Thói Quen 15/6",
            body: 'Khi gặp sóng gió, <button type="button" class="term-link" data-term="balance">Số Cân Bằng 10/1</button> (`N5+T2+K2+A1`) bật phản xạ tự gánh vác một mình và dễ im lặng đúng lúc lời khuyên tin cậy có thể giảm nửa áp lực. Hãy lập sẵn một <strong>“Hội đồng 2 người tin cậy”</strong> để trao đổi trước mọi quyết định khủng hoảng. Còn <strong>Điểm Neo Thói Quen 15/6</strong> (`15` chữ) tìm bình an qua tổ ấm đẹp và sự ghi nhận—hãy giúp đỡ trong ranh giới rõ ràng.'
          }
        },
        {
          id: "rational-thought",
          auditId: "balance-rt",
          en: {
            kicker: "Cognitive Architecture · Managing Impatience (A→N + RT 8/9)",
            title: "Rational Thought: 17/8 (AN) · 18/9 (KIEU AN) · 16/7 (NGUYEN)",
            body: '<button type="button" class="term-link" data-term="rational-thought">Rational Thought 17/8</button> (`AN: 6+11`) grasps complex systems so rapidly it can feel startled—and impatient—when cautious peers slow execution down, while <strong>18/9</strong> (`KIEU AN`) waits quietly for everyone to speak before spotting overlooked loopholes by elimination. Pair this executive radar with unanimous <strong>Capstone N (5)</strong> written documentation so swift leaps become clean operational steps.'
          },
          vi: {
            kicker: "Cấu Trúc Tư Duy · Điều Tiết Nóng Ruột (A→N + TD 8/9)",
            title: "Tư Duy Lý Trí: 17/8 (AN) · 18/9 (KIEU AN) · 16/7 (NGUYEN)",
            body: '<button type="button" class="term-link" data-term="rational-thought">Tư Duy Lý Trí 17/8</button> (`AN: 6+11`) nắm bắt hệ thống phức tạp nhanh đến mức dễ mất kiên nhẫn khi đồng đội thận trọng đi chậm, còn <strong>18/9</strong> (`KIEU AN`) lặng lẽ lắng nghe mọi người phát biểu rồi chỉ ra đúng kẽ hở bằng phương pháp loại trừ. Hãy ghép bộ radar sắc bén này với năng khiếu ghi chép của <strong>Chữ cuối N (5)</strong> để bước nhảy ý tưởng hóa thành quy trình rõ ràng.'
          }
        },
        {
          id: "subconscious-self",
          auditId: "inclusion-audit",
          en: {
            kicker: "Crisis Readiness · 9 − 2 Karmic Lessons (4, 6)",
            title: "Subconscious Self: 7 (Narrate Your Quiet Resets)",
            body: 'With 7 of 9 digits active in <strong>NGUYEN THI KIEU AN</strong>, <button type="button" class="term-link" data-term="subconscious-self">Subconscious Self 7</button> brings rare cool composure in emergencies—stepping inward to scan patterns rather than panicking. Its shadow is seeming chilly during hard weeks: <strong>narrate your quiet reset aloud</strong> (“I need two hours alone to think clearly, then I’ll come back to talk”) so loved ones feel respected rather than locked out.'
          },
          vi: {
            kicker: "Bản Năng Ứng Biến · 9 − 2 Bài Học Nghiệp Quả (4, 6)",
            title: "Số Tiềm Thức: 7 (Gọi Tên Khoảng Lặng Tái Tạo)",
            body: 'Sở hữu 7 trên 9 chữ số trong tên khai sinh, <button type="button" class="term-link" data-term="subconscious-self">Số Tiềm Thức 7</button> mang lại sự điềm tĩnh hiếm có giữa biến cố—lùi vào bên trong phân tích thay vì hoảng loạn. Để tránh vô tình gây cảm giác lạnh nhạt khi căng thẳng, hãy <strong>nói rõ nhu cầu tĩnh lặng</strong> (“Mình cần hai tiếng ở một mình để nghĩ cho thông rồi sẽ quay lại trao đổi”) giúp người thân luôn thấy được tôn trọng.'
          }
        }
      ]
    },
    grid: {
      subtitle: {
        en: "Phillips 3×3 (1995-06-11) · Natal 1–5–9 Determination Arrow · Full Name fills 2, 3, 7, 8 leaving ONLY 4 empty · Plus Lo Shu & Female Kua 1 (Water / East Group).",
        vi: "Lưới Phillips 3×3 (11/06/1995) · Mũi tên Quyết tâm 1–5–9 · Tên khai sinh lấp đầy 2, 3, 7, 8 chỉ để trống duy nhất số 4 · Đối chiếu Lo Shu & Nữ Kua 1 (Thủy · Đông Tứ Mệnh)."
      },
      svgFooter: {
        en: "Tap any cell for bilingual insight · One natal zero (06) sits outside grid · Lo Shu: 9–5–1 Complete, 4–3–8 Empty",
        vi: "Nhấn từng ô để xem luận giải · Một số 0 (06) nằm ngoài lưới · Lo Shu: Đủ 9–5–1 (Ý chí), Trống 4–3–8 (Kế hoạch)"
      },
      arrowsCardHeading: {
        en: "Arrows of Individuality & Lo Shu / Kua 1 Alignment",
        vi: "Các Mũi Tên Cá Tính & Phong Thủy Lo Shu / Kua 1"
      },
      arrowsAbsenceBadge: {
        en: "0 Phillips Absence Arrows · Kua 1 (East)",
        vi: "0 Mũi Tên Trống (Phillips) · Kua 1 (Đông)"
      },
      loadGaugeHeading: {
        en: "Grid Load Relief Gauge (NGUYEN THI KIEU AN → AN)",
        vi: "Thước Giảm Tải Năng Lượng (Tên Khai Sinh → AN)"
      },
      loadGaugeSummary: {
        en: "Overlaying her full 15-letter birth name populates 8 of 9 cells (only 4 empty) but pushes digit 5 to an intense 6× and digit 9 to 4×. Daily name AN keeps 1–5–9 Determination glowing while relieving 5 back to agile 2× and 9 back to balanced 2×.",
        vi: "Chồng đủ 15 chữ cái tên khai sinh lấp đầy 8/9 ô (chỉ khuyết số 4) nhưng đẩy số 5 lên tới 6× quá tải và số 9 lên 4×. Tên thường gọi AN giữ sáng Mũi tên Quyết tâm 1–5–9 đồng thời hạ nhiệt số 5 về mức 2× linh hoạt và số 9 về 2× cân bằng."
      },
      loadReliefMetrics: [
        {
          label: { en: "Digit 5 Load (Restless Motion)", vi: "Cường độ số 5 (Tự do / Biến động)" },
          fromCount: 6,
          toCount: 2,
          maxCount: 6,
          readout: { en: "6× → 2× (Agile & Centered)", vi: "6× → 2× (Linh hoạt, vững tâm)" },
          fromTone: "terracotta",
          toTone: "jade"
        },
        {
          label: { en: "Digit 9 Load (Idealist Pressure)", vi: "Cường độ số 9 (Áp lực Lý tưởng)" },
          fromCount: 4,
          toCount: 2,
          maxCount: 6,
          readout: { en: "4× → 2× (Grounded Vision)", vi: "4× → 2× (Lý tưởng thực tế)" },
          fromTone: "gold",
          toTone: "jade"
        }
      ],
      cells: {
        1: {
          natal: 3,
          birthAdded: 1,
          dailyAdded: 1,
          plane: "Practical",
          en: { title: "Digit 1 · Triple-1 Articulate Profile (111 + Centered 5)", natalDesc: "In Phillips & Lê Đỗ Quỳnh Hương’s teaching, Triple 1 (111) splits into articulate communicators vs. reserved introverts when the Soul Plane is empty. Because your grid centers on a healthy single 5, you land decisively in the vivacious, articulate, magnetic group!", overlayDesc: "Both NGUYEN THI KIEU AN and AN add A (+1 → 4×), sharpening decisive voice—pair swift speech with calm pauses during sensitive talks." },
          vi: { title: "Số 1 · Bộ Ba 111 Hoạt Ngôn (Nhờ Trục Tâm Số 5)", natalDesc: "Theo Phillips & Lê Đỗ Quỳnh Hương, bộ ba 111 chia làm hai nhóm: hoạt ngôn cuốn hút và nội tâm khép kín (khi trục Cảm xúc trống). Nhờ có số 5 nằm ngay chính tâm, Kiều An thuộc rõ nhóm hoạt ngôn, duyên dáng và giàu sức hút!", overlayDesc: "Cả tên khai sinh và tên AN đều thêm chữ A (+1 → 4×), tăng bản lĩnh diễn đạt—chỉ cần giữ nhịp thở chậm khi tranh luận." }
        },
        2: {
          natal: 0,
          birthAdded: 2,
          dailyAdded: 0,
          plane: "Emotional",
          en: { title: "Digit 2 · Unlocked Intuitive Sensitivity", natalDesc: "Absent in raw birthdate digits (0×), yet powerfully carried by her Master 11/2 Birthday & Mulank 2 (Moon) in Lo Shu!", overlayDesc: "NGUYEN THI KIEU AN adds T, K (+2 → 2×), activating balanced intuition and unlocking both the 1–2–3 Planner and 2–5–8 Emotional Balance Arrows." },
          vi: { title: "Số 2 · Trực Giác Được Đánh Thức", natalDesc: "Không hiện trực tiếp trên chữ số rời ngày sinh (0×), nhưng được mang cực mạnh qua Ngày Sinh 11/2 và Mulank 2 (Mặt Trăng) trong Lo Shu!", overlayDesc: "Tên khai sinh thêm T, K (+2 → 2×), cân bằng cảm xúc tinh tế và mở khóa cả Mũi tên Kế hoạch 1–2–3 lẫn Cân bằng Cảm xúc 2–5–8." }
        },
        3: {
          natal: 0,
          birthAdded: 2,
          dailyAdded: 0,
          plane: "Mental",
          en: { title: "Digit 3 · Creative Ideation via Birth Name", natalDesc: "Absent in birthdate (0×) and empty inside the Lo Shu 4–3–8 Thought/Planning Plane—inviting intentional creative synthesis.", overlayDesc: "NGUYEN THI KIEU AN supplies U, U (+2 → 2×), unlocking the 3–6–9 Intellect, 1–2–3 Planner, and 3–5–7 Spirituality Arrows." },
          vi: { title: "Số 3 · Tia Sáng Ý Tưởng Từ Tên Khai Sinh", natalDesc: "Khuyết ở ngày sinh (0×) và thuộc trục trống 4–3–8 (Kế hoạch) của Lo Shu—mời gọi sự rèn luyện chủ động khả năng hệ thống hóa ý tưởng.", overlayDesc: "Tên khai sinh bổ sung hai chữ U (+2 → 2×), mở khóa liền ba mũi tên Trí tuệ (3–6–9), Kế hoạch (1–2–3) và Tâm linh (3–5–7)." }
        },
        4: {
          natal: 0,
          birthAdded: 0,
          dailyAdded: 0,
          plane: "Practical",
          en: { title: "Digit 4 · The Sole Remaining Empty Cell", natalDesc: "Zero 4s in birthdate, birth name, AND daily name (0×)! Vietnamese numerology explicitly links an unbridged empty 4 to last-minute rushing (“nước đến chân mới nhảy”)—mirroring Lo Shu’s empty 4–3–8 Planning Plane.", overlayDesc: "Mastered through Expression 13/4, Doubled Challenge 4, tidy schedules, and even incorporating D, M, or V in project names/handles as a symbolic anchor." },
          vi: { title: "Số 4 · Ô Khuyết Duy Nhất Toàn Biểu Đồ", natalDesc: "Trống số 4 ở cả ngày sinh, tên khai sinh lẫn tên gọi AN (0×)! Nhân số học Việt Nam chỉ rõ ô 4 trống dễ dẫn tới thói quen “nước đến chân mới nhảy”—khớp trục trống 4–3–8 của Lo Shu.", overlayDesc: "Hóa giải bằng Sứ Mệnh 13/4, Thử Thách kép 4, lịch trình cụ thể—thậm chí điểm thêm chữ D, M hoặc V vào tên dự án/tài khoản làm điểm neo biểu tượng." }
        },
        5: {
          natal: 1,
          birthAdded: 5,
          dailyAdded: 1,
          plane: "Emotional",
          en: { title: "Digit 5 · Centered Axis of Freedom", natalDesc: "Single 5 (1×) at the exact geometric center—anchoring warm emotional equilibrium, unlocking the articulate 111 profile, and preventing any Phillips Arrow of Absence.", overlayDesc: "NGUYEN THI KIEU AN floods cell 5 to 6× (extreme restlessness!). Daily AN adds just one N → 2×, restoring poised, focused agility." },
          vi: { title: "Số 5 · Trục Tâm Tự Do & Linh Hoạt", natalDesc: "Một số 5 (1×) tọa ngay chính tâm lưới—giữ cân bằng cảm xúc, kích hoạt nhóm 111 hoạt ngôn và hóa giải hoàn toàn mọi Mũi tên Trống theo Phillips.", overlayDesc: "Tên khai sinh đẩy ô 5 lên tận 6× (quá tải năng lượng di chuyển!). Tên AN chỉ thêm một chữ N → 2×, trả lại sự linh hoạt điềm tĩnh." }
        },
        6: {
          natal: 1,
          birthAdded: 0,
          dailyAdded: 0,
          plane: "Mental",
          en: { title: "Digit 6 · Creative Heart Anchor", natalDesc: "Single 6 (1×) from June (06): natural appreciation for beauty, loyal home life, and creative imagination without suffocating worry.", overlayDesc: "Zero 6 letters appear in either name, yet AN totals 6 (Venus)—feeding this cell’s warmth indirectly every time her name is spoken." },
          vi: { title: "Số 6 · Điểm Neo Sáng Tạo & Tổ Ấm", natalDesc: "Một số 6 (1×) từ tháng 06: khiếu thẩm mỹ tự nhiên, sự gắn kết gia đình và trí tưởng tượng sáng tạo ấm áp.", overlayDesc: "Cả hai tên không có chữ cái giá trị 6, nhưng tổng tên AN đúng bằng 6 (Sao Kim)—truyền hơi ấm nuôi dưỡng ô số 6 mỗi ngày." }
        },
        7: {
          natal: 0,
          birthAdded: 2,
          dailyAdded: 0,
          plane: "Practical",
          en: { title: "Digit 7 · Discernment Unlocked by Name", natalDesc: "Absent in natal birthdate (0×): wisdom is cultivated through conscious curiosity and direct experience rather than passive caution.", overlayDesc: "NGUYEN THI KIEU AN adds G, Y (+2 → 2×), activating sharp analytical poise and unlocking the 3–5–7 Spirituality and 7–8–9 Activity Arrows." },
          vi: { title: "Số 7 · Minh Triết Khai Mở Từ Tên Khai Sinh", natalDesc: "Khuyết ở ngày sinh (0×): trí tuệ trưởng thành từ trải nghiệm sống trực tiếp và tinh thần tự vấn tỉnh thức.", overlayDesc: "Tên khai sinh thêm G, Y (+2 → 2×), đánh thức trực quan phân tích sắc sảo và mở Mũi tên Tâm linh (3–5–7) cùng Hoạt động (7–8–9)." }
        },
        8: {
          natal: 0,
          birthAdded: 1,
          dailyAdded: 0,
          plane: "Emotional",
          en: { title: "Digit 8 · Commercial Precision via H", natalDesc: "Absent in raw birthdate digits (0×), yet vividly activated by her Attitude 17/8 and Doubled Pinnacle 8 (Ages 0–40)!", overlayDesc: "Birth name letter H (+1 → 1×) anchors executive focus and completes the 2–5–8 Emotional Balance and 7–8–9 Activity Arrows." },
          vi: { title: "Số 8 · Bản Lĩnh Thực Thi Từ Chữ H", natalDesc: "Khuyết trên lưới thô ngày sinh (0×), nhưng lại bừng sáng qua Thái Độ 17/8 và hai Đỉnh Cao 8 liên tiếp (Tuổi 0–40)!", overlayDesc: "Chữ H trong tên khai sinh (+1 → 1×) neo chặt tư duy điều hành, hoàn thiện Mũi tên Cân bằng Cảm xúc (2–5–8) và Hoạt động (7–8–9)." }
        },
        9: {
          natal: 2,
          birthAdded: 2,
          dailyAdded: 0,
          plane: "Mental",
          en: { title: "Digit 9 · Double-9 High Idealism (99)", natalDesc: "Double 9 (99 — 2×) signals fierce ethical idealism and serious thinking. Paired with 111, Lê Đỗ Quỳnh Hương cautions that lofty expectations can outrun practical reality unless tempered with warm patience for human imperfection.", overlayDesc: "NGUYEN THI KIEU AN adds I, I (+2 → 4×, perfectionist pressure); daily AN keeps natal 2× crisp and grounded alongside Maturity 9." },
          vi: { title: "Số 9 · Cặp Đôi 99 Lý Tưởng Cao (99)", natalDesc: "Hai số 9 (99 — 2×) biểu trưng cho lý tưởng đạo đức cao và tư duy nghiêm túc. Khi đi cùng 111, Lê Đỗ Quỳnh Hương lưu ý kỳ vọng quá cao có thể vượt xa thực tế nếu thiếu sự bao dung với nét chưa hoàn hảo của con người.", overlayDesc: "Tên khai sinh thêm hai chữ I (+2 → 4×, dễ tạo áp lực cầu toàn); tên AN giữ nguyên mức 2× sáng rõ, song hành cùng Số Trưởng Thành 9." }
        }
      },
      arrows: [
        {
          id: "1-5-9",
          cells: [1, 5, 9],
          alwaysActive: true,
          tone: "indigo",
          en: { name: "Arrow of Determination (Natal · Lo Shu 9–5–1 Willpower)", desc: "Natal Strength (111, 5, 99): Persistent, enterprising willpower linking self-expression (1), freedom (5), and ambitious vision (9). Reinforced across BOTH Phillips and Lo Shu!" },
          vi: { name: "Mũi Tên Quyết Tâm (Bẩm Sinh · Lo Shu 9–5–1 Ý Chí)", desc: "Sức mạnh bẩm sinh (111, 5, 99): Ý chí bền bỉ và tinh thần khởi xướng nối liền bản sắc (1), tự do (5) và lý tưởng lớn (9). Đồng nhất trên cả Phillips lẫn Lo Shu!" }
        },
        {
          id: "3-6-9",
          cells: [3, 6, 9],
          alwaysActive: false,
          tone: "gold",
          en: { name: "Arrow of the Intellect (Unlocked by Birth Name)", desc: "Unlocked via +U, U (3×2): Connects memory/creativity (3), aesthetic synthesis (6), and high idealism (9) into razor-sharp conceptual leadership." },
          vi: { name: "Mũi Tên Trí Tuệ (Mở Qua Tên Khai Sinh)", desc: "Kích hoạt nhờ hai chữ U (số 3): Kết nối trí nhớ sáng tạo (3), thẩm mỹ (6) và lý tưởng (9) thành năng lực tư duy chiến lược sắc bén." }
        },
        {
          id: "2-5-8",
          cells: [2, 5, 8],
          alwaysActive: false,
          tone: "jade",
          en: { name: "Arrow of Emotional Balance (Unlocked by Birth Name)", desc: "Unlocked via T, K (2×2) & H (8): Stabilizes 11/2 emotional sensitivity with centered 5 freedom and grounded 8 self-respect." },
          vi: { name: "Mũi Tên Cân Bằng Cảm Xúc (Mở Qua Tên Khai Sinh)", desc: "Kích hoạt nhờ T, K (số 2) & H (số 8): Điều hòa độ nhạy cảm 11/2 cùng trục tự do số 5 và bản lĩnh tự tôn số 8." }
        },
        {
          id: "1-2-3",
          cells: [1, 2, 3],
          alwaysActive: false,
          tone: "jade",
          en: { name: "Arrow of the Planner (Unlocked by Birth Name)", desc: "Unlocked via T, K (2) & U, U (3): Bridges Lo Shu’s empty 4–3–8 Planning gap by giving her conceptual order—pair with Kua 1 auspicious directions (SE, E, S, N)." },
          vi: { name: "Mũi Tên Kế Hoạch (Mở Qua Tên Khai Sinh)", desc: "Kích hoạt nhờ T, K (2) & U, U (3): Giúp bù đắp trục trống 4–3–8 trong Lo Shu bằng khả năng hoạch định—kết hợp tốt với hướng cát Kua 1 (ĐN, Đ, N, B)." }
        },
        {
          id: "7-8-9",
          cells: [7, 8, 9],
          alwaysActive: false,
          tone: "gold",
          en: { name: "Arrow of Activity (Unlocked by Birth Name)", desc: "Unlocked via G, Y (7) & H (8): Translates analytical insight (7) and executive courage (8) into visible real-world momentum (9)." },
          vi: { name: "Mũi Tên Hoạt Động (Mở Qua Tên Khai Sinh)", desc: "Kích hoạt nhờ G, Y (7) & H (8): Biến chiều sâu phân tích (7) và bản lĩnh điều hành (8) thành hành động thực tế quyết liệt (9)." }
        }
      ],
      loShu: {
        heading: {
          en: "Lo Shu Magic Square & Female Kua 1 Eight Mansions (Ba Zhai) Compass",
          vi: "Lưới Ma Phương Lo Shu & La Bàn Bát Trạch Nữ Kua 1 (Khảm Thủy)"
        },
        subtitle: {
          en: "Chinese–Vedic spatial cosmology uniting Mulank 2 (Moon), Bhagyank 5 (Mercury), 1995 Yin Wood Pig (Ất Hợi · post-Li Chun), and East-Group Female Kua 1 (Kan ☵).",
          vi: "Vũ trụ học không gian Đông–Ấn kết hợp Mulank 2 (Mặt Trăng), Bhagyank 5 (Sao Thủy), năm 1995 Ất Hợi (Âm Mộc · sau Lập Xuân) và Nữ Kua 1 (Khảm ☵ · Đông Tứ Mệnh)."
        },
        auditId: "chaldean-audit",
        auditBtnLabel: { en: "Lo Shu & Kua 1 Math", vi: "Kiểm Chứng Lo Shu & Kua 1" },
        mulankLabel: { en: "Mulank 2 (Moon · Intuition)", vi: "Mulank 2 (Mặt Trăng · Trực giác)" },
        bhagyankLabel: { en: "Bhagyank 5 (Mercury · Commerce)", vi: "Bhagyank 5 (Sao Thủy · Thương mại)" },
        kuaNumber: 1,
        kuaBadge: { en: "Female Kua 1 · Kan ☵ (Water · East Group)", vi: "Nữ Kua 1 · Quẻ Khảm ☵ (Thủy · Đông Tứ Mệnh)" },
        kuaCenter: {
          trigram: "KAN ☵",
          kuaTitle: "KUA 1",
          elementGroup: { en: "Water · East", vi: "Thủy · Đông" },
          ariaLabel: "Female Kua 1 Eight Mansions Compass Rose",
          tone: "indigo"
        },
        kuaFormula: "1995 → 9+5 = 14 → 5; 5+5 = 10 → Kua 1",
        birthPillarLabel: {
          en: "1995 Yin Wood Pig (乙亥 / Ất Hợi) · Na Yin: Mountain-Top Fire (山頭火)",
          vi: "1995 Ất Hợi (Âm Mộc · Lợn Rừng) · Nạp Âm: Sơn Đầu Hỏa (山頭火)"
        },
        synergySummary: {
          en: "Elemental Synergy: Water (Kua 1) directly nourishes Wood (1995 Birth Element), while Indian Lo Shu honors Mulank 2 + Bhagyank 5 as the auspicious “Mother & Son” alliance for intuition, advisory, banking, and real estate. In 2027, the Yin Fire Goat forms a supportive Half Wood Three-Harmony triad with her 1995 Pig!",
          vi: "Tương Sinh Ngũ Hành: Thủy (Kua 1) sinh trực tiếp Mộc (Bản mệnh 1995), còn Lo Shu Ấn Độ tôn vinh cặp Mulank 2 + Bhagyank 5 là tổ hợp cát tường “Mẹ & Con” cho trực giác, tư vấn, tài chính và bất động sản. Năm 2027 (Đinh Mùi) còn tạo Bán Tam Hợp Mộc nâng đỡ tuổi Ất Hợi 1995!"
        },
        colHeaders: {
          en: ["Wood · Thought", "Fire · Will", "Earth · Action"],
          vi: ["Mộc · Kế hoạch", "Hỏa · Ý chí", "Thổ · Hành động"]
        },
        rowLabels: {
          en: ["Mental", "Emotional", "Practical"],
          vi: ["Trí tuệ", "Cảm xúc", "Thực tiễn"]
        },
        planeHighlights: [
          { type: "col", index: 0, status: "empty", tone: "terracotta" },
          { type: "col", index: 1, status: "complete", tone: "jade" }
        ],
        svgFooter: {
          en: "* Includes Mulank 2, Bhagyank 5 & Kua 1 · 9–5–1 Will Complete · 4–3–8 Thought Empty",
          vi: "* Bao gồm Mulank 2, Bhagyank 5 & Kua 1 · Cột giữa 9–5–1 Đủ · Cột trái 4–3–8 Trống"
        },
        completePlaneLabel: {
          en: "Complete 9–5–1 Willpower Plane (99 · 55* · 1111*)",
          vi: "Hoàn Chỉnh Trục Ý Chí 9–5–1 (99 · 55* · 1111*)"
        },
        emptyPlaneLabel: {
          en: "Empty 4–3–8 Thought/Planning Plane (0/3 — Externalize onto Paper)",
          vi: "Trống Trục Kế Hoạch 4–3–8 (0/3 — Hiện Thực Hóa Lên Giấy)"
        },
        cells: {
          4: { cell: 4, display: "", noteEn: "Missing 4", noteVi: "Khuyết 4" },
          9: { cell: 9, display: "99", noteEn: "DOB Ideals", noteVi: "Lý tưởng" },
          2: { cell: 2, display: "2*", noteEn: "Mulank 2", noteVi: "Mulank 2" },
          3: { cell: 3, display: "", noteEn: "Empty 3", noteVi: "Trống 3" },
          5: { cell: 5, display: "55*", noteEn: "DOB+Bhag 5", noteVi: "NS+Bhag 5" },
          7: { cell: 7, display: "", noteEn: "Empty 7", noteVi: "Trống 7" },
          8: { cell: 8, display: "", noteEn: "Empty 8", noteVi: "Trống 8" },
          1: { cell: 1, display: "1111*", noteEn: "DOB+Kua 1", noteVi: "NS+Kua 1" },
          6: { cell: 6, display: "6", noteEn: "Helpful 6", noteVi: "Quý nhân 6" }
        },
        directions: [
          { code: "SE", dirEn: "Southeast", dirVi: "Đông Nam", star: "Sheng Qi", starSubEn: "#1 Wealth/Desk", starSubVi: "#1 Sinh Khí", useEn: "Primary Desk Facing — #1 Supreme Auspicious (Yang Wood): career momentum, mentors & income growth.", useVi: "Hướng bàn làm việc #1 — Sinh Khí (Dương Mộc): thăng tiến sự nghiệp, quý nhân và tài lộc.", auspicious: true, rank: 1 },
          { code: "E", dirEn: "East", dirVi: "Đông", star: "Tian Yi", starSubEn: "Health/Bed", starSubVi: "Thiên Y", useEn: "Primary Bed Headboard (Yang Earth): deep physical recovery, steadiness & supportive allies.", useVi: "Hướng đầu giường ngủ — Thiên Y (Dương Thổ): phục hồi sức khỏe, an tâm và gặp thầy gặp thuốc.", auspicious: true, rank: 2 },
          { code: "S", dirEn: "South", dirVi: "Nam", star: "Yan Nian", starSubEn: "Love/Poise", starSubVi: "Diên Niên", useEn: "Dining, Living & Couples Alignment (Yang Metal): long-term relational harmony & executive poise.", useVi: "Phòng khách, bàn ăn & tình cảm — Diên Niên (Dương Kim): gắn kết bền lâu và phong thái vững vàng.", auspicious: true, rank: 3 },
          { code: "N", dirEn: "North", dirVi: "Bắc", star: "Fu Wei", starSubEn: "Study/Calm", starSubVi: "Phục Vị", useEn: "Quiet Study & Meditation (Yin Wood): reading, journaling, and settling Master 11 mental static.", useVi: "Góc đọc sách & thiền định — Phục Vị (Âm Mộc): tĩnh tâm, viết lách và làm dịu nhiễu động số 11.", auspicious: true, rank: 4 },
          { code: "W", dirEn: "West", dirVi: "Tây", star: "Huo Hai", starSubEn: "Avoid", starSubVi: "Họa Hại", useEn: "Minor mishaps & friction — assign to storage, closets, or low-activity utility zones.", useVi: "Họa Hại — ưu tiên làm kho chứa đồ, tủ quần áo hoặc khu vực ít sinh hoạt.", auspicious: false },
          { code: "NE", dirEn: "Northeast", dirVi: "Đông Bắc", star: "Wu Gui", starSubEn: "Avoid", starSubVi: "Ngũ Quỷ", useEn: "Five Ghosts (mental static) — avoid facing NE at your desk or bed headboard.", useVi: "Ngũ Quỷ — tránh quay mặt bàn làm việc hoặc kê đầu giường về hướng Đông Bắc.", auspicious: false },
          { code: "NW", dirEn: "Northwest", dirVi: "Tây Bắc", star: "Liu Sha", starSubEn: "Avoid", starSubVi: "Lục Sát", useEn: "Six Killings (relational disarray) — relegate to laundry, bathroom, or utility functions.", useVi: "Lục Sát — phù hợp đặt khu vực phụ, phòng giặt hoặc nhà vệ sinh.", auspicious: false },
          { code: "SW", dirEn: "Southwest", dirVi: "Tây Nam", star: "Jue Ming", starSubEn: "Avoid", starSubVi: "Tuyệt Mệnh", useEn: "Draining sector — avoid facing SW for work or sleep; always prioritize daylight & ergonomics first.", useVi: "Tuyệt Mệnh — tránh quay bàn làm việc/đầu giường về Tây Nam; luôn ưu tiên ánh sáng và công thái học trước tiên.", auspicious: false }
        ],
        spatialNote: {
          en: "Practical Framing: Pair SE/E/S/N spatial orientation with calm Water & living Wood textures (plants, wood grain, blues, greens, whites)—always prioritizing natural daylight, fresh air, and ergonomics first.",
          vi: "Ứng dụng thực tế: Kết hợp hướng Đông Nam/Đông/Nam/Bắc cùng chất liệu Thủy & Mộc dịu mắt (cây xanh, gỗ tự nhiên, xanh lam, xanh lá, trắng)—luôn đặt ánh sáng tự nhiên, thông gió và công thái học lên hàng đầu."
        }
      }
    },
    mastersAndKarmic: {
      subtitle: {
        en: "Master 11/2 is her signature lifetime frequency—supercharged in 2027 as she enters a 27-year Master 11/2 Productive Cycle—while Master 22/4 awakens in 2030 to bridge her missing 4.",
        vi: "Bậc Thầy 11/2 là tần số chủ đạo suốt đời của Kiều An—bùng sáng từ 2027 khi bước vào 27 năm Giai đoạn Kiến tạo 11/2—còn Bậc Thầy 22/4 trỗi dậy năm 2030 để xây cầu cho số 4."
      },
      masterOrder: ["11", "22"],
      masters: {
        "11": {
          compound: "11/2",
          root: 2,
          auditId: "birthday-sun",
          tone: "indigo",
          shortLabel: { en: "Illuminator", vi: "Khai Sáng" },
          en: {
            name: "Master Illuminator (11/2)",
            locations: "Birthday 11/2 · 2nd Productive Period (2027–2053) · Vacillating Mode (38/11) · Daily AN Maturity Activation (5+6=11) · NGUYEN AN Expr (11/2) · 2027 UY · 2028 PY · Oct 2027 PM",
            lowTitle: "0% · Grounded Daily Anchor (Root 2)",
            lowGuidance: "Protect nervous-system calm: step away from constant notifications, choose unhurried 1-on-1 conversations, hydrate, and honor Root 2’s quiet diplomacy before reacting.",
            midTitle: "50% · Balanced Synthesis (2 ↔ 11)",
            midGuidance: "Channel your rapid room-reading radar into creative direction, strategy, or brand intuition—letting calm 2 listening keep 11’s lightning clear and collaborative.",
            highTitle: "100% · High-Voltage Octave (Master 11)",
            highGuidance: "Step onto the 2027 stage as an inspiring visionary and cultural bridge: your prescient sense of timing, beauty, and human truth illuminates rooms effortlessly when anchored by daily 4 habits."
          },
          vi: {
            name: "Người Khai Sáng Bậc Thầy (11/2)",
            locations: "Ngày Sinh 11/2 · Giai Đoạn Kiến Tạo 27 năm (2027–2053) · Chế độ Dao động (38/11) · Kích hoạt AN (5+6=11) · Sứ mệnh NGUYEN AN (11/2) · Năm TG 2027 · Năm CN 2028",
            lowTitle: "0% · Điểm Neo Thường Nhật (Số Gốc 2)",
            lowGuidance: "Bảo vệ sự êm dịu của hệ thần kinh: tách khỏi màn hình và tin nhắn dày đặc, ưu tiên trò chuyện sâu 1-1 và lắng nghe nhịp ngoại giao nhẹ nhàng của số 2.",
            midTitle: "50% · Nhịp Điều Hòa Cân Bằng (2 ↔ 11)",
            midGuidance: "Đưa khả năng đọc vị xu hướng và tâm lý người đối diện vào chiến lược thương hiệu, thiết kế hoặc tư vấn—dùng sự tinh tế của số 2 để làm sáng rõ tia chớp trực giác số 11.",
            highTitle: "100% · Quãng Cao Áp Khai Sáng (Bậc Thầy 11)",
            highGuidance: "Tỏa sáng từ năm 2027 trong vai trò người dẫn nhịp và truyền cảm hứng: cảm quan nhạy bén về thời điểm, cái đẹp và lòng người sẽ tạo sức hút tự nhiên khi được neo bằng thói quen số 4."
          }
        },
        "22": {
          compound: "22/4",
          root: 4,
          auditId: "forecast-cycles",
          tone: "gold",
          shortLabel: { en: "Builder", vi: "Kiến Tạo" },
          en: {
            name: "Master Builder (22/4)",
            locations: "2030 Personal Year (Age 35 · Master Day 11 kept: 6+11+5 = 22/4) · Nov 2027 Universal Month (11+11 = 22/4)",
            lowTitle: "0% · Grounded Daily Anchor (Root 4)",
            lowGuidance: "Honor simple, repeatable foundations: one clear morning checklist, clean financial tracking, and finishing one priority block before opening the next exciting idea.",
            midTitle: "50% · Balanced Synthesis (4 ↔ 22)",
            midGuidance: "Treat 2027–2029 as the architectural studio preparing for 2030: document playbooks, standardize workflows, and build repeatable craft around your best 5/11 gifts.",
            highTitle: "100% · High-Voltage Octave (Master 22)",
            highGuidance: "At age 35 (2030), Master 22/4 meets your 13/4 Expression and Essence 13/4—the golden window to scale a visionary concept into an enduring institution or flagship brand."
          },
          vi: {
            name: "Kiến Trúc Sư Bậc Thầy (22/4)",
            locations: "Năm Cá Nhân 2030 (Tuổi 35 · giữ Ngày 11: 6+11+5 = 22/4) · Tháng Thế Giới 11/2027 (11+11 = 22/4)",
            lowTitle: "0% · Điểm Neo Thường Nhật (Số Gốc 4)",
            lowGuidance: "Tôn trọng những nền nếp đơn giản mà bền: một danh sách 3 việc cốt lõi buổi sáng, sổ sách tài chính rõ ràng và hoàn tất trọn vẹn từng khối việc trước khi mở ý tưởng mới.",
            midTitle: "50% · Nhịp Điều Hòa Cân Bằng (4 ↔ 22)",
            midGuidance: "Xem giai đoạn 2027–2029 là xưởng chuẩn bị bản vẽ cho năm 2030: quy chuẩn hóa quy trình, đóng gói tri thức và xây hệ thống vận hành quanh thế mạnh 5/11.",
            highTitle: "100% · Quãng Cao Áp Kiến Tạo (Bậc Thầy 22)",
            highGuidance: "Ở tuổi 35 (năm 2030), Bậc Thầy 22/4 giao thoa cùng Sứ Mệnh 13/4 và Tinh Chất 13/4—thời khắc vàng để biến tầm nhìn sáng tạo thành thương hiệu hoặc sự nghiệp trường tồn."
          }
        }
      },
      natalAuditHeading: {
        en: "Birthdate vs. Name Karmic Audit — Clear Methodological Separation",
        vi: "Kiểm Chứng Nợ Nghiệp Ngày Sinh & Tên — Tách Bạch Rõ Ràng"
      },
      natalAuditBody: {
        en: "Her natal birthdate (1995-06-11) carries ZERO intrinsic Karmic Debts when Master 11 is preserved (23/5, 32/5, 2012/5, Day 11/2, Sun 17/8). Her primary growth arena enters through Birth Expression 13/4 and Birth Personality 16/7 (or 14/5 under Y=Consonant)—empowering invitations to trade shortcuts and armor for durable mastery and authenticity.",
        vi: "Ngày sinh 11/06/1995 hoàn toàn KHÔNG có Nợ Nghiệp gốc khi giữ nguyên Bậc Thầy 11 (23/5, 32/5, 2012/5, Ngày 11/2, Thái độ 17/8). Các điểm rèn luyện chính nằm ở Sứ Mệnh 13/4 và Nhân Cách 16/7 (hoặc 14/5 nếu Y=Phụ âm)—những lời mời gọi tích cực để đổi sự vội vàng và lớp vỏ phòng thủ lấy bản lĩnh bền vững."
      },
      karmicDebts: [
        {
          compound: "13/4",
          tierEn: "Primary Core · Expression & 2030 Convergence",
          tierVi: "Cốt Lõi Chính · Sứ Mệnh & Hội Tụ 2030",
          auditId: "expression-birth",
          en: {
            archetype: "The Builder’s Mandate (Zero Shortcuts)",
            locations: "Full Birth Name Expression (76 → 13/4) · Age 35 Essence (2030–2031) · 2030 Standard Personal Year",
            body: "Not bad luck—a high-standards rule of craft. Whenever she tries to wing it or rush an outcome, friction forces a redo. Conversely, breaking bold 5/11 ambitions into methodical daily steps transforms 13/4 into an unstoppable engine of lasting prestige."
          },
          vi: {
            archetype: "Mệnh Lệnh Kiến Tạo (Không Đi Đường Tắt)",
            locations: "Số Sứ Mệnh Khai Sinh (76 → 13/4) · Tinh Chất Tuổi 35 (2030–2031) · Năm Cá Nhân 2030",
            body: "Tuyệt đối không phải vận xui—mà là tiêu chuẩn khắt khe của người thợ bậc thầy. Hễ muốn làm tắt hay đốt cháy giai đoạn, tiến độ sẽ chững lại để đòi làm kỹ hơn. Ngược lại, khi chia mục tiêu lớn thành từng bước kỷ luật mỗi ngày, 13/4 tạo nên thành tựu cực kỳ bền vững."
          }
        },
        {
          compound: "16/7",
          tierEn: "Primary Core (Component) · Future 3rd Pinnacle",
          tierVi: "Cốt Lõi (Từng Phần) · Đỉnh Cao 3 (Tuổi 41–49)",
          auditId: "personality-birth",
          en: {
            archetype: "The Phoenix of Authentic Truth",
            locations: "Birth Personality Component (Y=Vowel: 8+1+2+5 = 16/7) · 3rd Pinnacle (Ages 41–49, 2036–2044)",
            body: "Dissolves brittle appearances and guarded pride so genuine depth can shine. Daily name AN (`5`) immediately eases social armor, while embracing candid self-reflection prepares her smoothly for the deeply transformative 2036–2044 Pinnacle 3."
          },
          vi: {
            archetype: "Phượng Hoàng Của Sự Chân Thật",
            locations: "Nhân Cách Từng Phần (Y=Nguyên âm: 16/7) · Đỉnh Cao 3 (Tuổi 41–49, 2036–2044)",
            body: "Tháo gỡ những lớp vỏ phòng thủ hay kỳ vọng hình thức để trí tuệ chân thật tỏa sáng. Tên gọi AN (`5`) làm dịu ngay sự kín kẽ ban đầu, còn thói quen tự soi chiếu trung thực giúp Kiều An bước vào Đỉnh Cao 3 (2036–2044) đầy nhẹ nhõm và thăng hoa."
          }
        },
        {
          compound: "14/5",
          tierEn: "Methodological Variant · Future Transit",
          tierVi: "Biến Thể Học Thuật · Chu Kỳ Tuổi 38–39",
          auditId: "life-path",
          en: {
            archetype: "Freedom Through Temperance",
            locations: "Single-Digit LP Variant (6+2+6 = 14/5) · Y=Consonant Personality (14/5) · Ages 38–39 Essence (2033–2035)",
            body: "Spotlights the classic 5 lesson: real liberty comes from conscious self-regulation, not restless overextension. Choosing fewer, higher-impact commitments keeps her energy vibrant, grounded, and magnetic."
          },
          vi: {
            archetype: "Tự Do Qua Sự Điều Độ",
            locations: "Biến thể Đường Đời rút gọn (14/5) · Nhân Cách Y=Phụ âm (14/5) · Tinh Chất Tuổi 38–39 (2033–2035)",
            body: "Nhấn mạnh bài học kinh điển của số 5: tự do đích thực đến từ sự tiết chế thông minh chứ không phải ôm đồm dàn trải. Chọn ít việc nhưng chất lượng cao giúp năng lượng luôn tươi mới và bứt phá."
          }
        }
      ]
    },
    temporal: {
      kicker: {
        en: "Section 06 · Macro & Micro Clocks (1995–2067)",
        vi: "Phần 06 · Dòng Thời Gian & Chu Kỳ Chữ Cái (1995–2067)"
      },
      subtitle: {
        en: "Scrub from birth through age 72 to see her 2026–2027 multi-cycle pivot: entering her 27-year Master 11/2 Productive Period & Doubled Pinnacle 8 inside a 4-year Essence 15/6 plateau.",
        vi: "Kéo thanh tuổi từ 0 đến 72 để quan sát bước ngoặt đa chu kỳ 2026–2027: mở đầu 27 năm Giai đoạn Kiến tạo 11/2 và Đỉnh Cao 8 thứ hai trên nền 4 năm Tinh Chất 15/6."
      },
      maxAge: 72,
      ageTicks: [0, 10, 20, 31, 40, 49, 58, 72],
      essenceBandStartAge: 31,
      essenceBandEndAge: 35,
      essenceBandLabel: "15/6 → 13/4",
      preEssenceBarLabel: {
        en: "Ages 0–30 · Formative 6 & Age-30 Master 11",
        vi: "Tuổi 0–30 · Hình thành 6 & Tuổi 30 Bậc Thầy 11"
      },
      essenceTableHeading: {
        en: "Progressive Letter Transits & Essence Cycles (Ages 28–42 · 2023–2038)",
        vi: "Bảng Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 28–42 · 2023–2038)"
      },
      essenceTableNote: {
        en: "Switch Cultural (AN/THIKIEU/NGUYEN) ↔ Compound (KIEUAN/THI/NGUYEN) above — watch both systems CONVERGE at Ages 38–40 (14/5 & 20/2)!",
        vi: "Chuyển đổi giữa Tên Chính (AN/THIKIEU/NGUYEN) và Tên Ghép (KIEUAN/THI/NGUYEN) phía trên — cả hai hệ HỘI TỤ tại Tuổi 38–40 (14/5 & 20/2)!"
      },
      presets: [
        { age: 30, en: "Age 30 (Master 11)", vi: "Tuổi 30 (Bậc Thầy 11)" },
        { age: 31, en: "Age 31 (Now · Dec 2026)", vi: "Tuổi 31 (Hiện tại · 12/2026)" },
        { age: 32, en: "Age 32 (2027 Pivot)", vi: "Tuổi 32 (Bước ngoặt 2027)" },
        { age: 35, en: "Age 35 (2030 · 13/4 & 22/4)", vi: "Tuổi 35 (2030 · 13/4 & 22/4)" },
        { age: 37, en: "Age 37 (G7 Grounding)", vi: "Tuổi 37 (Chuyển G7 Vững)" },
        { age: 42, en: "Age 42 (16/7 Sync)", vi: "Tuổi 42 (Khớp 16/7)" }
      ],
      transitConfig: {
        cultural: {
          label: {
            en: "Functional Vietnamese (AN / THIKIEU / NGUYEN)",
            vi: "Chuẩn Tên Việt (AN / THIKIEU / NGUYEN)"
          },
          physical: [
            { letter: "A", value: 1 },
            { letter: "N", value: 5 }
          ],
          mental: [
            { letter: "T", value: 2 },
            { letter: "H", value: 8 },
            { letter: "I", value: 9 },
            { letter: "K", value: 2 },
            { letter: "I", value: 9 },
            { letter: "E", value: 5 },
            { letter: "U", value: 3 }
          ],
          spiritual: [
            { letter: "N", value: 5 },
            { letter: "G", value: 7 },
            { letter: "U", value: 3 },
            { letter: "Y", value: 7 },
            { letter: "E", value: 5 },
            { letter: "N", value: 5 }
          ]
        },
        literal: {
          label: {
            en: "Compound Given (KIEUAN / THI / NGUYEN)",
            vi: "Tên Ghép (KIEUAN / THI / NGUYEN)"
          },
          physical: [
            { letter: "K", value: 2 },
            { letter: "I", value: 9 },
            { letter: "E", value: 5 },
            { letter: "U", value: 3 },
            { letter: "A", value: 1 },
            { letter: "N", value: 5 }
          ],
          mental: [
            { letter: "T", value: 2 },
            { letter: "H", value: 8 },
            { letter: "I", value: 9 }
          ],
          spiritual: [
            { letter: "N", value: 5 },
            { letter: "G", value: 7 },
            { letter: "U", value: 3 },
            { letter: "Y", value: 7 },
            { letter: "E", value: 5 },
            { letter: "N", value: 5 }
          ]
        }
      },
      periods: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "6",
          years: "1995–2026",
          nameEn: "Formative Period (Month 06)",
          nameVi: "Giai Đoạn Hình Thành (Tháng 06)",
          descEn: "Rooted in family expectations, aesthetic curiosity, and early lessons around balancing personal freedom (5) with loyal responsibility (6).",
          descVi: "Gắn với nền tảng gia đình, gu thẩm mỹ và những bài học đầu đời về cân bằng tự do cá nhân (5) với trách nhiệm thân tình (6)."
        },
        {
          id: 2,
          start: 31,
          end: 58,
          num: "11/2",
          years: "2027–2053",
          isHighlight: true,
          nameEn: "Productive Period (Day 11 — ENTERING NOW)",
          nameVi: "Giai Đoạn Kiến Tạo (Ngày 11 — ĐANG MỞ RA)",
          descEn: "A 27-year Master 11/2 ascent! Both the 36−LP rule (age 31) and Decoz’s PY-1 rule converge on 2027, governed by the classical principle “inspiration received, revelation owed”—channeling intuitive brilliance into visible leadership and strategic partnerships.",
          descVi: "Hành trình 27 năm mang tần số Bậc Thầy 11/2! Cả quy tắc 36−ĐĐ (tuổi 31) lẫn quy tắc Năm CN 1 của Decoz đều hội tụ ngay năm 2027, vận hành theo nguyên lý cổ điển “nhận cảm hứng thì phải trao ánh sáng”—chuyển hóa trực giác thành dẫn dắt và hợp tác đỉnh cao."
        },
        {
          id: 3,
          start: 58,
          end: 72,
          num: "24/6",
          years: "2054+",
          nameEn: "Harvest Period (Year 1995 → 24/6)",
          nameVi: "Giai Đoạn Thu Hoạch (Năm 1995 → 24/6)",
          descEn: "Warm, prosperous, family-and-community stewardship—enjoying the aesthetic beauty, harmony, and mentoring legacy built across her Master 11/2 prime.",
          descVi: "Hậu vận ấm áp, thịnh vượng và thanh tao—tận hưởng tổ ấm mỹ mãn và di sản cố vấn được vun đắp suốt giai đoạn 11/2 rực rỡ."
        }
      ],
      pinnacles: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "17/8",
          years: "1995–2026",
          formula: "M(6) + D(11) = 17 → 8",
          descEn: "Early immersion in ambition, financial competence, self-reliance, and proving practical capability under pressure.",
          descVi: "Sớm rèn bản lĩnh thực tế, năng lực tài chính, tính tự lập và khẳng định giá trị bản thân qua thành tựu cụ thể."
        },
        {
          id: 2,
          start: 32,
          end: 40,
          num: "17/8",
          years: "2027–2035",
          isHighlight: true,
          formula: "D(11) + Y(6) = 17 → 8",
          descEn: "Doubled Pinnacle 8! A powerhouse nine-year executive chapter for scaling commercial authority, brand equity, and material mastery—now backed by Master 11/2 wisdom.",
          descVi: "Đỉnh Cao 8 thứ hai liên tiếp! Chín năm vàng son để bứt phá quyền lực nghề nghiệp, xây dựng tài sản và thương hiệu—lần này được dẫn đường bởi trí tuệ Bậc Thầy 11/2."
        },
        {
          id: 3,
          start: 41,
          end: 49,
          num: "16/7",
          years: "2036–2044",
          isKarmic: true,
          formula: "P1(8) + P2(8) = 16 → 7",
          descEn: "Deep spiritual and intellectual distillation: shedding surface busyness to author original philosophy, specialist mastery, and authentic inner peace.",
          descVi: "Giai đoạn chưng cất chiều sâu trí tuệ và tâm linh: gạn lọc sự bận rộn hình thức để đạt tới chuyên môn độc bản và bình an nội tại đích thực."
        },
        {
          id: 4,
          start: 50,
          end: 72,
          num: "12/3",
          years: "2045+",
          formula: "M(6) + Y(6) = 12 → 3",
          descEn: "Joyful creative bloom: writing, speaking, cultural patronage, travel, and expressive vitality in her 50s and beyond.",
          descVi: "Mùa nở rộ sáng tạo đầy niềm vui: viết lách, diễn thuyết, nghệ thuật, du lịch và sức sống rạng rỡ từ tuổi 50 trở đi."
        }
      ],
      challenges: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "4",
          formula: "|M(6) − D(2)| = 4",
          descEn: "Early friction with rigid rules, patience, and methodical follow-through—teaching that structure empowers freedom.",
          descVi: "Cọ xát ban đầu với khuôn khổ, sự kiên nhẫn và tính quy củ—dạy bài học rằng nền nếp giúp bảo vệ tự do."
        },
        {
          id: 2,
          start: 32,
          end: 40,
          num: "4",
          isHighlight: true,
          formula: "|D(2) − Y(6)| = 4",
          descEn: "Doubled Challenge 4 (mirroring Pinnacle 2): Mastering repeatable operations, healthy work rhythms, and steady execution alongside bold 8 expansion.",
          descVi: "Thử Thách 4 lặp đôi (song hành Đỉnh Cao 8): Làm chủ quy trình bền vững, nhịp làm việc điều độ và năng lực thi công vững vàng khi mở rộng quy mô."
        },
        {
          id: 3,
          start: 41,
          end: 49,
          num: "0",
          formula: "|C1(4) − C2(4)| = 0",
          descEn: "Main Challenge 0 (The Challenge of All Challenges): Per Decoz and Goodwin, 0 never means “zero obstacles”—it is a symbolic substitute for 9 (the whole spectrum 1–9), testing conscious discernment so she chooses which mastery to refine rather than drifting.",
          descVi: "Thử Thách Chính số 0 (Thử Thách Của Mọi Thử Thách): Theo Decoz và Goodwin, số 0 không bao giờ có nghĩa là “không có trở ngại”—nó đại diện cho phổ toàn phần của số 9 (1–9), thử thách khả năng chọn lọc tỉnh thức thay vì bị phân tán."
        },
        {
          id: 4,
          start: 50,
          end: 72,
          num: "0",
          formula: "|M(6) − Y(6)| = 0",
          descEn: "Doubled Challenge 0 (Full-Spectrum Discernment): Mirrors the Main Challenge—spacious mature sovereignty across all lessons 1–9, where wisdom comes from deliberate choice rather than external friction.",
          descVi: "Thử Thách 0 thứ hai (Tự Tại Toàn Phổ): Song hành cùng Thử Thách Chính—sự tự chủ chín muồi trên cả phổ bài học 1–9, nơi trí tuệ đến từ lựa chọn có ý thức thay vì va đập ngoại cảnh."
        }
      ],
      essenceWindow: [
        {
          age: 28,
          span: "Jun 2023 – Jun 2024",
          essence: "19/1",
          isKarmic: true,
          titleEn: "Autonomous Threshold (19/1 · Alt Master 22)",
          titleVi: "Ngưỡng Tự Lập (19/1 · Tên Ghép Bậc Thầy 22)",
          descEn: "N(5)+I(9)+N(5) = 19/1 (Compound Alt: I9+H8+N5 = Master 22!): Testing self-reliance alongside large-scale ambitions; breaking out of inherited molds.",
          descVi: "N(5)+I(9)+N(5) = 19/1 (Tên Ghép: I9+H8+N5 = Bậc Thầy 22!): Tôi luyện bản lĩnh tự chủ song hành cùng khát vọng quy mô lớn; bước ra khỏi khuôn mẫu cũ."
        },
        {
          age: 29,
          span: "Jun 2024 – Jun 2025",
          essence: "19/1",
          isKarmic: true,
          titleEn: "Sovereign Reset (19/1 · Alt 23/5 Starts)",
          titleVi: "Khởi Động Tự Chủ (19/1 · Mở 23/5)",
          descEn: "N(5)+I(9)+N(5) = 19/10/1 (Compound Alt opens a 7-yr 23/5 freedom plateau): Learning self-reliance without isolation; clearing old 20s scripts.",
          descVi: "N(5)+I(9)+N(5) = 19/10/1 (Tên Ghép mở cao nguyên 7 năm 23/5): Rèn bản lĩnh độc lập mà không cô lập; khép lại kịch bản cũ của tuổi 20."
        },
        {
          age: 30,
          span: "Jun 2025 – Jun 2026",
          essence: "11/2",
          isMaster: true,
          titleEn: "Master 11/2 Awakening",
          titleVi: "Thức Tỉnh Bậc Thầy 11/2",
          descEn: "A(1)+E(5)+N(5) = 11/2 (Alt 23/5): High-voltage intuitive insights previewing her 27-year Master 11/2 Productive Cycle.",
          descVi: "A(1)+E(5)+N(5) = 11/2 (Tên Ghép 23/5): Những tia sáng trực giác mạnh mẽ báo trước Giai đoạn Kiến tạo 27 năm 11/2."
        },
        {
          age: 31,
          span: "Jun 2026 – Jun 2027",
          essence: "15/6",
          titleEn: "4-Yr Sanctuary Plateau (Yr 1/4)",
          titleVi: "Cao Nguyên Ấm Áp 15/6 (Năm 1/4)",
          descEn: "N(5)+E(5)+N(5) = 15/6 (Alt 23/5): Magnetic charm, love, aesthetic home/brand building cushioning the PY 9→1 handover.",
          descVi: "N(5)+E(5)+N(5) = 15/6 (Tên Ghép 23/5): Sức hút hài hòa, tình cảm và thẩm mỹ nâng đỡ nhịp chuyển giao Năm CN 9→1."
        },
        {
          age: 32,
          span: "Jun 2027 – Jun 2028",
          essence: "15/6",
          titleEn: "Harmonic Expansion (Yr 2/4)",
          titleVi: "Mở Rộng Hài Hòa (Năm 2/4)",
          descEn: "N(5)+E(5)+N(5) = 15/6 (Alt 23/5): Inner 6 warmth stabilizes bold PY 1 launches, Age Digit 9 travel, and Doubled Pinnacle 8 leadership.",
          descVi: "N(5)+E(5)+N(5) = 15/6 (Tên Ghép 23/5): Hơi ấm nội tại số 6 giữ thăng bằng cho cú khởi động Năm CN 1, Chỉ số Tuổi 9 và Đỉnh Cao 8."
        },
        {
          age: 33,
          span: "Jun 2028 – Jun 2029",
          essence: "15/6",
          titleEn: "Relational Craft (Yr 3/4)",
          titleVi: "Gắn Kết & Chăm Chút (Năm 3/4)",
          descEn: "N(5)+E(5)+N(5) = 15/6 (Alt 23/5): Pairs seamlessly with Master PY 11/2 & Age Digit 2 (2028) for deeply rewarding alliances.",
          descVi: "N(5)+E(5)+N(5) = 15/6 (Tên Ghép 23/5): Cộng hưởng tuyệt đẹp với Năm CN 11/2 & Chỉ số Tuổi 2 (2028) cho các hợp tác sâu sắc."
        },
        {
          age: 34,
          span: "Jun 2029 – Jun 2030",
          essence: "15/6",
          titleEn: "Aesthetic Bloom (Yr 4/4)",
          titleVi: "Thăng Hoa Thẩm Mỹ (Năm 4/4)",
          descEn: "N(5)+E(5)+N(5) = 15/6 (Alt 23/5): Meets joyful PY 3 & Age Digit 4 (2029) — peak visibility, storytelling, and creative grace.",
          descVi: "N(5)+E(5)+N(5) = 15/6 (Tên Ghép 23/5): Gặp Năm CN 3 & Chỉ số Tuổi 4 (2029) — tỏa sáng truyền thông, sáng tạo và sức hút cá nhân."
        },
        {
          age: 35,
          span: "Jun 2030 – Jun 2031",
          essence: "13/4",
          isKarmic: true,
          titleEn: "Master Builder Alignment (13/4 · Alt 23/5 Ends)",
          titleVi: "Hội Tụ Kiến Tạo Đỉnh Cao (13/4 · Hết 23/5)",
          descEn: "N(5)+U(3)+N(5) = 13/4: Locks directly into 2030 PY 13/4 (22/4) & Expression 13/4! Guardrail under Alt 23/5: a restless 5 Essence inside a 4 Personal Year chafes unless anchored by clean rituals.",
          descVi: "N(5)+U(3)+N(5) = 13/4: Khớp tuyệt đối với Năm CN 2030 (13/4 · 22/4) & Sứ Mệnh 13/4! Lưu ý Tên Ghép 23/5: Tinh chất 5 trong Năm CN 4 dễ bồn chồn nếu thiếu cấu trúc gọn gàng."
        },
        {
          age: 36,
          span: "Jun 2031 – Jun 2032",
          essence: "9",
          titleEn: "Maturity 9 Graduation (Alt 19/1)",
          titleVi: "Chín Muồi Tầm Nhìn Số 9 (Tên Ghép 19/1)",
          descEn: "A(1)+U(3)+N(5) = 9 (Alt 19/1 fresh surge): Awakens Birth Maturity 9—expanding local triumphs into broader humanitarian impact.",
          descVi: "A(1)+U(3)+N(5) = 9 (Tên Ghép 19/1 bứt phá): Đánh thức trọn vẹn Số Trưởng Thành 9—đưa thành tựu cá nhân vươn tầm ảnh hưởng rộng lớn."
        },
        {
          age: 37,
          span: "Jun 2032 – Jun 2033",
          essence: "15/6",
          titleEn: "Lone Grounded G(7) Spiritual Shift ★",
          titleVi: "Chuyển Trục G(7) Vững Chãi Duy Nhất ★",
          descEn: "N(5)+U(3)+G(7) = 15/6 (Alt 21/3): Landmark structural shift! Her Spiritual Transit leaves kinetic N(5) and enters G(7)—the ONLY Grounded letter in her entire 15-letter name—bringing seven years of deeper steadiness.",
          descVi: "N(5)+U(3)+G(7) = 15/6 (Tên Ghép 21/3): Bước ngoặt cấu trúc quý giá! Chuyển vận Tinh thần rời chữ N(5) sang G(7)—chữ cái Vững chãi DUY NHẤT trong cả họ tên 15 chữ—mở 7 năm trầm ổn sâu sắc."
        },
        {
          age: 38,
          span: "Jun 2033 – Jun 2034",
          essence: "14/5",
          isKarmic: true,
          titleEn: "Dual-System Convergence ★ (14/5 · Yr 1/2)",
          titleVi: "Hội Tụ Hai Hệ Thống ★ (14/5 · Năm 1/2)",
          descEn: "N(5)+T(2)+G(7) = 14/5: BOTH Functional Vietnamese and Compound Given conventions CONVERGE on 14/5! Dynamic reinvention, travel, and communication tempered by G(7) discernment.",
          descVi: "N(5)+T(2)+G(7) = 14/5: CẢ HAI chuẩn Tên Chính và Tên Ghép đều HỘI TỤ về 14/5! Tái định hình linh hoạt, dịch chuyển và truyền thông được cân bằng bởi độ trầm của G(7)."
        },
        {
          age: 39,
          span: "Jun 2034 – Jun 2035",
          essence: "14/5",
          isKarmic: true,
          titleEn: "Dual-System Convergence ★ (14/5 · Yr 2/2)",
          titleVi: "Hội Tụ Hai Hệ Thống ★ (14/5 · Năm 2/2)",
          descEn: "N(5)+T(2)+G(7) = 14/5 (Converged): Second year of unified 14/5 freedom-with-discipline—closing out Doubled Pinnacle 8 with agile commercial reach.",
          descVi: "N(5)+T(2)+G(7) = 14/5 (Hội tụ): Năm thứ hai của tự do-kèm-kỷ luật 14/5—khép lại Đỉnh Cao 8 thứ hai với độ phủ thương mại sắc bén."
        },
        {
          age: 40,
          span: "Jun 2035 – Jun 2036",
          essence: "20/2",
          titleEn: "Dual-System Convergence ★ (20/2 · Awakening)",
          titleVi: "Hội Tụ Hai Hệ Thống ★ (20/2 · Thức Tỉnh)",
          descEn: "N(5)+H(8)+G(7) = 20/2: BOTH conventions CONVERGE again on 20/2 (echoing Chaldean KIEU AN = 20/2)! Deep intuitive partnership, diplomacy, and spiritual ripening entering her 40s.",
          descVi: "N(5)+H(8)+G(7) = 20/2: CẢ HAI chuẩn tiếp tục HỘI TỤ tại 20/2 (đồng điệu Chaldean KIEU AN = 20/2)! Hợp tác trực giác sâu sắc và bước chuyển thanh tao vào ngưỡng tuổi 40."
        },
        {
          age: 41,
          span: "Jun 2036 – Jun 2037",
          essence: "20/2",
          titleEn: "Pinnacle 3 Entry (20/2 · Alt 18/9)",
          titleVi: "Mở Đỉnh Cao 3 (20/2 · Tên Ghép 18/9)",
          descEn: "N(5)+H(8)+G(7) = 20/2 (Alt 18/9 graceful release): Enters her 3rd Pinnacle (16/7) and Main Challenge 0—gentling executive pace toward specialist mastery.",
          descVi: "N(5)+H(8)+G(7) = 20/2 (Tên Ghép 18/9 buông bỏ): Chính thức bước vào Đỉnh Cao 3 (16/7) và Thử Thách Chính 0—chuyển nhịp điều hành sang chuyên môn sâu."
        },
        {
          age: 42,
          span: "Jun 2037 – Jun 2038",
          essence: "16/7",
          isKarmic: true,
          titleEn: "Pinnacle 3 Direct Mirror ★ (16/7 · Alt 18/9)",
          titleVi: "Cộng Hưởng Trực Tiếp Đỉnh Cao 3 ★ (16/7)",
          descEn: "A(1)+H(8)+G(7) = 16/7 (Alt 18/9): Directly mirrors both her 3rd Pinnacle (16/7) and Birth Personality (16/7)—a watershed year of authentic philosophical truth and unshakeable inner clarity.",
          descVi: "A(1)+H(8)+G(7) = 16/7 (Tên Ghép 18/9): Cộng hưởng trực tiếp với cả Đỉnh Cao 3 (16/7) lẫn Nhân Cách khai sinh (16/7)—năm bước ngoặt của trí tuệ nguyên bản và sự sáng tỏ nội tâm."
        }
      ]
    },
    forecast: {
      kicker: {
        en: "Section 07 · Live Cosmic Weather & 2026–2027 Inflection",
        vi: "Phần 07 · Lịch Vận Trình Thực Tế & Bước Ngoặt 2027"
      },
      title: {
        en: "Real-Time Calendar, 2027 Monthly Navigator & 2025–2030 Trajectory",
        vi: "Lịch Vận Trình Hằng Ngày, 12 Tháng 2027 & Quỹ Đạo 2025–2030"
      },
      windowStartYear: 2025,
      windowEndYear: 2030,
      focusYear: 2027,
      trajectoryHeading: {
        en: "2025–2030 Strategic Trajectory (Personal Year vs. Universal Year)",
        vi: "Quỹ Đạo Chiến Lược 2025–2030 (Năm Cá Nhân vs. Năm Thế Giới)"
      },
      trajectoryLegendPY: {
        en: "Personal Year (Kieu An: 8→9→1→11/2→3→13/4)",
        vi: "Năm Cá Nhân (Kiều An: 8→9→1→11/2→3→13/4)"
      },
      trajectoryLegendUY: {
        en: "Universal Year (9→1→11/2→3→4→5)",
        vi: "Năm Thế Giới (9→1→11/2→3→4→5)"
      },
      focusMonthsHeading: {
        en: "2027 Twelve-Month Navigator (Personal Year 1 · UY 11/2)",
        vi: "Bản Đồ 12 Tháng Năm 2027 (Năm Cá Nhân 1 · Năm Thế Giới 11/2)"
      },
      focusMonthFilters: [
        { id: "all", label: { en: "All 12 Months", vi: "Cả 12 Tháng" } },
        { id: "handover", label: { en: "Jan–Jun Handover", vi: "Giao thoa T1–T6" } },
        { id: "launch", label: { en: "Launch & Authority", vi: "Khởi sự & Bứt phá" } },
        { id: "grounding", label: { en: "Grounding (4)", vi: "Xây nền (4)" } },
        { id: "milestone", label: { en: "Portals & Masters", vi: "Cổng Bậc Thầy" } }
      ],
      calendarPresets: [
        { value: "today", label: { en: "Anchor: Dec 31, 2026", vi: "Mốc: 31/12/2026" } },
        { value: "2027-01-01", label: { en: "New Year PY 1 (Jan 1)", vi: "Mở Năm CN 1 (01/01)" } },
        { value: "2027-06-11", label: { en: "32nd Birthday ★ (Jun 11)", vi: "Sinh nhật 32 ★ (11/06)" } },
        { value: "2027-10-01", label: { en: "Oct Master 11/2 Month", vi: "Tháng 10 Bậc Thầy 11/2" } }
      ],
      icsButtonLabel: {
        en: "Export 2027 Milestones (.ics)",
        vi: "Tải Lịch Mốc 2027 (.ics)"
      },
      icsFilename: "Nguyen_Thi_Kieu_An_2027_Numerology_Compass.ics",
      icsProdId: "-//Nguyen Thi Kieu An Numerological Dossier//2027 Compass//EN",
      icsCalendarName: {
        en: "Nguyen Thi Kieu An — 2027 Numerological Compass",
        vi: "Nguyễn Thị Kiều An — Lịch Vận Trình 2027"
      },
      icsUidPrefix: "kieu-an",
      icsMilestones: [
        {
          uid: "kieu-an-2027-ny@illuminated-dossier",
          dtStart: "20270101",
          dtEnd: "20270102",
          summary: {
            en: "2027 Launch: Personal Year 1 (10/1) in Universal Year 11/2",
            vi: "Khởi Động 2027: Năm Cá Nhân 1 (10/1) trong Năm Thế Giới 11/2"
          },
          description: {
            en: "PY 1 · PM 2 · PD 3 · UD 4. Entering her 27-year Master 11/2 Productive Cycle and Doubled Pinnacle 8.",
            vi: "Năm CN 1 · Tháng CN 2 · Ngày CN 3 · Ngày TG 4. Khai mở Giai đoạn Kiến tạo 27 năm 11/2 và Đỉnh Cao 8."
          }
        },
        {
          uid: "kieu-an-2027-bday@illuminated-dossier",
          dtStart: "20270611",
          dtEnd: "20270612",
          summary: {
            en: "32nd Birthday Portal ★ (PM 7 · PD 9 · Full PY 1 Lock-In)",
            vi: "Cổng Sinh Nhật Tuổi 32 ★ (Tháng 7 · Ngày 9 · Khóa Trọn Năm CN 1)"
          },
          description: {
            en: "Completes the Jan 1–Jun 10 PY 9→1 handover window. Age 32 Essence 15/6 (Year 2/4).",
            vi: "Hoàn tất giai đoạn chuyển giao 01/01–10/06 từ Năm 9 sang Năm 1. Chu kỳ Tinh Chất 15/6 (Năm 2/4)."
          }
        },
        {
          uid: "kieu-an-2027-sep-launch@illuminated-dossier",
          dtStart: "20270901",
          dtEnd: "20270902",
          summary: {
            en: "Premier Double-1 Launch Month (Sep 2027 · PM 10/1 in PY 1)",
            vi: "Tháng Ra Mắt Kép Số 1 Đỉnh Cao (09/2027 · Tháng 10/1 trong Năm CN 1)"
          },
          description: {
            en: "Premier launch window of 2027: Double-1 initiative paired with aligned partner diplomacy (UM 20/2).",
            vi: "Cửa sổ khởi sự đẹp nhất năm 2027: xung lực tiên phong kép số 1 kết hợp sự đồng hành ăn ý (Tháng TG 20/2)."
          }
        },
        {
          uid: "kieu-an-2027-oct-master@illuminated-dossier",
          dtStart: "20271001",
          dtEnd: "20271002",
          summary: {
            en: "Master 11/2 Personal Month (Oct 2027) — Intuitive Breakthrough",
            vi: "Tháng Cá Nhân Bậc Thầy 11/2 (10/2027) — Đột Phá Trực Giác"
          },
          description: {
            en: "PY(1) + Oct(10) = 11/2 Master Month inside Master UY 11/2. Prime month for signature partnerships and creative visibility.",
            vi: "Năm CN(1) + Tháng 10 = Tháng Bậc Thầy 11/2 trong Năm Thế Giới 11/2. Thời điểm vàng cho hợp tác chiến lược và tỏa sáng."
          }
        }
      ],
      rollingTrajectory: [
        {
          year: 2025,
          ageTurning: 30,
          uy: "9",
          uyRoot: 9,
          pyComp: "17/8",
          pyHoriz: "26/8",
          pyRoot: 8,
          essence: "11/2",
          ageDigit: "5",
          ageDigitFormula: "29+30 = 59 → 14 → 5",
          en: {
            theme: "Executive Awakening & Age-30 Master 11 (Age Digit 5)",
            focus: "Step into tangible leadership, clarify financial standards, and channel Age Digit 5’s restless kinetic surge alongside Master 11/2 intuition.",
            watchOut: "Overworking or chasing hasty pivots under Age Digit 5 adrenaline before refining what truly aligns with your soul."
          },
          vi: {
            theme: "Thức Tỉnh Bản Lĩnh & Bậc Thầy 11 Tuổi 30 (Chỉ Số Tuổi 5)",
            focus: "Khẳng định năng lực thực thi, thiết lập chuẩn mực tài chính và điều hướng xung lực dịch chuyển của Chỉ số Tuổi 5 cùng trực giác 11/2.",
            watchOut: "Làm việc quá sức hoặc chuyển hướng vội vàng theo cơn bốc đồng của Chỉ số Tuổi 5 trước khi lọc rõ điều trái tim mong muốn."
          }
        },
        {
          year: 2026,
          ageTurning: 31,
          uy: "10/1",
          uyRoot: 1,
          pyComp: "9",
          pyHoriz: "18/9",
          pyRoot: 9,
          essence: "15/6",
          ageDigit: "7",
          ageDigitFormula: "30+31 = 61 → 7",
          en: {
            theme: "Sacred Completion & Cooling Runway (Age Digit 7)",
            focus: "Age Digit 7 deliberately cools 2025’s AD 5 adrenaline—close outgrown 20s chapters cleanly, archive lessons, and clear space for the 2027 pivot.",
            watchOut: "Forcing premature new launches during a PY 9 harvest year or clinging to commitments past their natural expiry."
          },
          vi: {
            theme: "Khép Lại Chu Kỳ Cũ & Hạ Nhiệt Đường Băng (Chỉ Số Tuổi 7)",
            focus: "Chỉ số Tuổi 7 chủ động làm dịu nhịp gấp gáp của năm 2025—gói gọn chương cũ tuổi 20, đúc kết bài học và dọn đường cho bước ngoặt 2027.",
            watchOut: "Gượng ép khởi sự quá sớm trong Năm Cá Nhân 9 hoặc níu giữ những cam kết đã hết duyên."
          }
        },
        {
          year: 2027,
          ageTurning: 32,
          uy: "11/2",
          uyRoot: 2,
          pyComp: "10/1",
          pyHoriz: "28/10/1",
          pyRoot: 1,
          essence: "15/6",
          ageDigit: "9",
          ageDigitFormula: "31+32 = 63 → 9",
          en: {
            theme: "Grand 9-Year Launch in UY 11/2 (Age Digit 9 · Half Wood Triad)",
            focus: "Age Digit 9 sits at the central dynamic pivot of the 1-3-5-7-9-2-4-6-8 cycle—bringing lively travel and surprising openings, backed by 2027 Yin Fire Goat forming a supportive Half Wood Three-Harmony triad with her 1995 Wood Pig!",
            watchOut: "Impatience during the Jan 1–Jun 10 birthday handover window or trying to sprint solo without supportive allies."
          },
          vi: {
            theme: "Khởi Đầu Chu Kỳ 9 Năm (Chỉ Số Tuổi 9 · Bán Tam Hợp Mộc)",
            focus: "Chỉ số Tuổi 9 nằm đúng điểm xoay năng động nhất của vòng 1-3-5-7-9-2-4-6-8—mang lại dịch chuyển sôi nổi và bước ngoặt bất ngờ, được năm Đinh Mùi 2027 tạo Bán Tam Hợp Mộc nâng đỡ tuổi Ất Hợi 1995!",
            watchOut: "Nóng vội trong giai đoạn giao thoa 01/01–10/06 trước sinh nhật hoặc tự gánh mọi thứ một mình."
          }
        },
        {
          year: 2028,
          ageTurning: 33,
          uy: "12/3",
          uyRoot: 3,
          pyComp: "11/2",
          pyHoriz: "20/2",
          pyRoot: 2,
          essence: "15/6",
          ageDigit: "2",
          ageDigitFormula: "32+33 = 65 → 11 → 2",
          en: {
            theme: "Master 11/2 Alliances & Double-2 Harmonic (Age Digit 2)",
            focus: "Double-2 resonance (PY 11/2 + Age Digit 11/2) deepens 2027 seeds through strategic partnerships, mentorship, and refined emotional diplomacy.",
            watchOut: "Verify facts carefully against workplace gossip or over-sensitivity, and protect restorative energy especially during May–June."
          },
          vi: {
            theme: "Hợp Tác Bậc Thầy 11/2 & Cộng Hưởng Kép Số 2 (Chỉ Số Tuổi 2)",
            focus: "Cộng hưởng kép 11/2 (Năm CN 11/2 + Chỉ số Tuổi 11/2) giúp ươm sâu hạt giống 2027 qua đối tác chiến lược, cố vấn và nghệ thuật ngoại giao tinh tế.",
            watchOut: "Kiểm chứng thông tin cẩn trọng trước tin đồn hoặc sự quá nhạy cảm, và đặc biệt bảo vệ năng lượng nghỉ ngơi vào Tháng 5–6."
          }
        },
        {
          year: 2029,
          ageTurning: 34,
          uy: "13/4",
          uyRoot: 4,
          pyComp: "12/3",
          pyHoriz: "21/3",
          pyRoot: 3,
          essence: "15/6",
          ageDigit: "4",
          ageDigitFormula: "33+34 = 67 → 13 → 4",
          en: {
            theme: "Expressive Bloom Grounded by Age Digit 4 (13/4)",
            focus: "Speak, publish, network, and expand visibility under PY 3 & 15/6 Essence—while Age Digit 4 (13/4) quietly installs patient operational foundations.",
            watchOut: "Scattering creative sparkle across too many side invitations without locking in repeatable workflows for 2030."
          },
          vi: {
            theme: "Tỏa Sáng Sáng Tạo Kèm Nền Móng Tuổi 4 (13/4)",
            focus: "Tự tin xuất hiện, kể chuyện thương hiệu và mở rộng kết nối trong Năm CN 3 & Tinh Chất 15/6—trong khi Chỉ số Tuổi 4 (13/4) lặng lẽ dựng nền vận hành vững chắc.",
            watchOut: "Dàn trải cảm hứng vào quá nhiều lời mời phụ mà quên khóa quy trình bài bản chuẩn bị cho năm 2030."
          }
        },
        {
          year: 2030,
          ageTurning: 35,
          uy: "14/5",
          uyRoot: 5,
          pyComp: "13/4",
          pyHoriz: "22/4",
          pyRoot: 4,
          essence: "13/4",
          ageDigit: "6",
          ageDigitFormula: "34+35 = 69 → 15 → 6",
          en: {
            theme: "Quadruple-4 Convergence + Career-Lift Age Digit 6 (15/6)",
            focus: "Quadruple-4 alignment (PY 13/4 · Master 22/4 + Essence 13/4 + Expression 13/4 + Challenge 4) meets career-and-financial-lift Age Digit 6 (15/6): construct legacy assets!",
            watchOut: "Cutting corners or neglecting physical stamina while constructing your most durable milestone of the decade."
          },
          vi: {
            theme: "Tứ Trụ Số 4 + Bước Nâng Sự Nghiệp Tuổi 6 (15/6)",
            focus: "Tứ trụ hội tụ số 4 (Năm CN 13/4 · 22/4 + Tinh Chất 13/4 + Sứ Mệnh 13/4 + Thử Thách 4) kết hợp Chỉ số Tuổi 6 (15/6) nâng tầm tài chính & sự nghiệp: dựng công trình để đời!",
            watchOut: "Đốt cháy giai đoạn hoặc bỏ quên sức bền thể chất khi đang xây cột mốc lớn nhất thập kỷ."
          }
        }
      ],
      monthlyFocus: [
        {
          m: 1,
          nameEn: "January",
          nameVi: "Tháng 1",
          formula: "PY(1) + 1 = 2 (Bday Conv: PM 1)",
          pm: "2",
          pmRoot: 2,
          um11: "12/3",
          um2: "3",
          tags: ["handover", "launch"],
          themeEn: "Poised Partnerships & Quiet Alignment",
          themeVi: "Đồng Hành Tinh Tế & Cân Chỉnh Nhịp Mở",
          actionEn: "Set your 2027 core theme gently; listen deeply to key allies while the Jan–Jun PY 9→1 handover begins.",
          actionVi: "Định hình mục tiêu cốt lõi 2027 một cách điềm tĩnh; lắng nghe cộng sự chủ chốt khi bước vào vùng giao thoa T1–T6.",
          watchEn: "Rushing big contracts before gathering intuitive clarity.",
          watchVi: "Vội vã chốt cam kết lớn trước khi trực giác thật sự rõ ràng."
        },
        {
          m: 2,
          nameEn: "February",
          nameVi: "Tháng 2",
          formula: "PY(1) + 2 = 3 (Bday Conv: PM 2)",
          pm: "3",
          pmRoot: 3,
          um11: "13/4",
          um2: "4",
          tags: ["handover", "creative"],
          themeEn: "Creative Spark & Social Momentum",
          themeVi: "Tia Sáng Sáng Tạo & Kết Nối Rộn Ràng",
          actionEn: "Pitch fresh concepts, refresh visual branding, and reconnect with inspiring circles.",
          actionVi: "Trình bày ý tưởng mới, làm mới hình ảnh cá nhân và tái kết nối những vòng tròn truyền cảm hứng.",
          watchEn: "Overbooking social energy and leaving follow-ups unfinished.",
          watchVi: "Lịch gặp gỡ dày đặc khiến các đầu việc hậu cần bị bỏ lửng."
        },
        {
          m: 3,
          nameEn: "March",
          nameVi: "Tháng 3",
          formula: "PY(1) + 3 = 4 (Bday Conv: PM 3)",
          pm: "4",
          pmRoot: 4,
          um11: "14/5",
          um2: "5",
          tags: ["handover", "grounding"],
          themeEn: "Spring Architecture & Missing-4 Anchor",
          themeVi: "Dựng Khung Mùa Xuân & Neo Vững Số 4",
          actionEn: "Install one clean weekly workflow, budget check, and workspace rhythm—your Q1 grounding anchor!",
          actionVi: "Thiết lập một quy trình tuần gọn gàng, rà soát ngân sách và nhịp làm việc cố định—điểm neo số 4 của Quý 1!",
          watchEn: "Resisting mundane details or feeling boxed in by checklists.",
          watchVi: "Ngại xử lý chi tiết nhỏ hoặc cảm thấy gò bó trước kế hoạch."
        },
        {
          m: 4,
          nameEn: "April",
          nameVi: "Tháng 4",
          formula: "PY(1) + 4 = 5 (Bday Conv: PM 4)",
          pm: "5",
          pmRoot: 5,
          um11: "15/6",
          um2: "6",
          tags: ["handover", "creative"],
          themeEn: "Dynamic Pivot & Fresh Horizons",
          themeVi: "Chuyển Mình Linh Hoạt & Chân Trời Mới",
          actionEn: "Welcome travel, unexpected opportunities, and agile experiments—a natural playground for Life Path 5.",
          actionVi: "Đón nhận chuyến đi, cơ hội bất ngờ và thử nghiệm mới—sân chơi cực kỳ hợp nhịp Đường Đời 5.",
          watchEn: "Impulsive detours that pull energy away from your top 2027 priority.",
          watchVi: "Rẽ ngang theo cảm hứng nhất thời làm phân tán trọng tâm 2027."
        },
        {
          m: 5,
          nameEn: "May",
          nameVi: "Tháng 5",
          formula: "PY(1) + 5 = 6 (Bday Conv: PM 5)",
          pm: "6",
          pmRoot: 6,
          um11: "16/7",
          um2: "7",
          tags: ["handover", "rest"],
          themeEn: "Heart Sanctuary & AN Resonance",
          themeVi: "Tổ Ấm Hài Hòa & Cộng Hưởng Tên AN",
          actionEn: "Beautify your living space (apply Kua 1 East/SE touches), nurture loved ones, and strengthen client trust.",
          actionVi: "Chăm chút không gian sống (ứng dụng hướng Đông/Đông Nam Kua 1), gắn kết gia đình và củng cố niềm tin đối tác.",
          watchEn: "Saying yes to emotional obligations out of guilt.",
          watchVi: "Nhận lời giúp đỡ vượt quá giới hạn chỉ vì cả nể."
        },
        {
          m: 6,
          nameEn: "June",
          nameVi: "Tháng 6",
          formula: "PY(1) + 6 = 7 (Dual-Cal Sync: Bday PM 6→7 ★)",
          pm: "7",
          pmRoot: 7,
          isBirthday: true,
          um11: "17/8",
          um2: "8",
          tags: ["milestone", "rest"],
          themeEn: "32nd Birthday Portal & Dual-Calendar Sync",
          themeVi: "Cổng Sinh Nhật 32 & Hợp Nhất Hai Hệ Lịch",
          actionEn: "Take a 48-hour strategy retreat around June 11 as Calendar PM 7 and Birthday PM 6→7 synchronize—locking in full PY 1 clarity for Q3.",
          actionVi: "Dành kỳ nghỉ chiến lược 48 giờ quanh ngày 11/06 khi Tháng Dương lịch (7) và Tháng Sinh nhật (6→7) hợp nhất—khóa trọn hướng đi Năm CN 1 cho Quý 3.",
          watchEn: "Over-analyzing or isolating when a calm strategic review is all that’s needed.",
          watchVi: "Suy nghĩ vòng vo quá mức thay vì nhìn thẳng vào dữ kiện cốt lõi."
        },
        {
          m: 7,
          nameEn: "July",
          nameVi: "Tháng 7",
          formula: "PY(1) + 7 = 8",
          pm: "8",
          pmRoot: 8,
          um11: "18/9",
          um2: "9",
          tags: ["milestone", "launch"],
          themeEn: "Executive Breakthrough & Pinnacle 8 Echo",
          themeVi: "Bứt Phá Thực Thi & Cộng Hưởng Đỉnh Cao 8",
          actionEn: "Negotiate boldly, finalize commercial agreements, and claim visible leadership—triple-8 resonance!",
          actionVi: "Đàm phán tự tin, chốt thỏa thuận thương mại và khẳng định vị thế dẫn dắt—cộng hưởng mạnh với Đỉnh Cao 8!",
          watchEn: "Power struggles or pushing team members faster than they can absorb.",
          watchVi: "Căng thẳng quyền lực hoặc thúc ép tiến độ vượt nhịp cộng sự."
        },
        {
          m: 8,
          nameEn: "August",
          nameVi: "Tháng 8",
          formula: "PY(1) + 8 = 9",
          pm: "9",
          pmRoot: 9,
          um11: "19/1",
          um2: "1",
          tags: ["rest"],
          themeEn: "Graceful Release & Big-Picture Pruning",
          themeVi: "Buông Bỏ Thanh Thoát & Tinh Gọn Tầm Nhìn",
          actionEn: "Trim non-essential tasks, wrap up Q1–Q2 loose ends, and align your work with Maturity 9 purpose.",
          actionVi: "Cắt tỉa đầu việc phụ, khép gọn tồn đọng nửa đầu năm và căn chỉnh công việc theo giá trị Số Trưởng Thành 9.",
          watchEn: "Emotional fatigue from carrying unfinished commitments.",
          watchVi: "Mệt mỏi cảm xúc do giữ lại những đầu việc không còn phù hợp."
        },
        {
          m: 9,
          nameEn: "September",
          nameVi: "Tháng 9",
          formula: "PY(1) + 9 = 10/1",
          pm: "10/1",
          pmRoot: 1,
          um11: "20/2",
          um2: "2",
          tags: ["launch", "creative"],
          themeEn: "Premier Double-1 Launch Month (PM 1 in PY 1)",
          themeVi: "Tháng Ra Mắt Kép Số 1 Đỉnh Cao (Tháng 1 · Năm 1)",
          actionEn: "Premier launch month of 2027! Pair Double-1 pioneer clarity with an aligned partner or ally (UM 20/2) to unveil your flagship initiative.",
          actionVi: "Tháng khởi chạy đẹp nhất năm 2027! Kết hợp xung lực tiên phong kép số 1 cùng một đối tác ăn ý (Tháng TG 20/2) để ra mắt dự án mũi nhọn.",
          watchEn: "Rushing past stakeholder feedback in the thrill of launch.",
          watchVi: "Quá hứng khởi khởi chạy mà bỏ qua góp ý thực tế từ cộng sự."
        },
        {
          m: 10,
          nameEn: "October",
          nameVi: "Tháng 10",
          formula: "PY(1) + 10 = 11/2 (Master)",
          pm: "11/2",
          pmRoot: 2,
          isMaster: true,
          um11: "21/3",
          um2: "3",
          tags: ["milestone", "launch"],
          themeEn: "Master 11/2 Portal — Illuminated Peak",
          themeVi: "Cổng Bậc Thầy 11/2 — Đỉnh Sáng Trực Giác",
          actionEn: "Peak intuitive month of 2027! Trust serendipitous introductions, showcase visionary craft, and protect restorative sleep.",
          actionVi: "Tháng trực giác thăng hoa nhất năm 2027! Đón nhận những kết nối hữu duyên, tỏa sáng tầm nhìn và giữ giấc ngủ sâu.",
          watchEn: "Sensory overstimulation or absorbing others’ stress.",
          watchVi: "Quá tải thần kinh hoặc hấp thụ căng thẳng từ môi trường xung quanh."
        },
        {
          m: 11,
          nameEn: "November",
          nameVi: "Tháng 11",
          formula: "PY(1) + 11 = 12/3 (UM 22/4!)",
          pm: "12/3",
          pmRoot: 3,
          um11: "22/4",
          um2: "4",
          tags: ["creative", "milestone"],
          themeEn: "Expressive PM 3 Meets Master UM 22/4",
          themeVi: "Sáng Tạo Tháng 3 Gặp Kiến Tạo 22/4",
          actionEn: "Turn visionary concepts into tangible prototypes, signed proposals, or polished media assets as joyful PM 3 meets Master Universal Month 22/4 (11+11).",
          actionVi: "Chuyển hóa ý tưởng tầm nhìn thành nguyên mẫu hữu hình, đề xuất hoàn chỉnh hoặc tài sản truyền thông sắc nét khi Tháng 3 gặp Tháng TG Bậc Thầy 22/4 (11+11).",
          watchEn: "Scattering focus before locking in Q4 deliverables.",
          watchVi: "Phân tán năng lượng trước khi chốt xong mục tiêu Quý 4."
        },
        {
          m: 12,
          nameEn: "December",
          nameVi: "Tháng 12",
          formula: "PY(1) + 12 = 13/4 (Karmic)",
          pm: "13/4",
          pmRoot: 4,
          isKarmic: true,
          um11: "23/5",
          um2: "5",
          tags: ["grounding"],
          themeEn: "Year-End Stone Foundations (13/4)",
          themeVi: "Khóa Sổ Bền Vững Cuối Năm (13/4)",
          actionEn: "Audit finances, document SOPs, and celebrate every habit that held steady—preparing cleanly for Master 2028 (PY 11/2).",
          actionVi: "Tổng kết tài chính, lưu chuẩn quy trình và ghi nhận từng thói quen đã giữ vững—tạo đà đẹp bước sang 2028 (Năm CN 11/2).",
          watchEn: "Year-end perfectionism or trying to cram a quarter’s admin into one frantic week.",
          watchVi: "Cầu toàn cuối năm hoặc dồn toàn bộ việc giấy tờ vào tuần cuối cùng."
        }
      ],
      dailyGuidance: {
        1: {
          en: {
            title: "Bold Initiation & Fresh Autonomy",
            aff: "I initiate clearly and let decisive action open new doors.",
            prompt: "What single priority deserves your first bold step today before checking other people’s agendas?"
          },
          vi: {
            title: "Khởi Xướng Tự Chủ & Tiên Phong",
            aff: "Mình khởi sự rõ ràng và để hành động quyết đoán mở ra cánh cửa mới.",
            prompt: "Việc quan trọng nào xứng đáng nhận bước đi chủ động đầu tiên của bạn hôm nay?"
          }
        },
        2: {
          en: {
            title: "Intuitive Diplomacy & Calm Listening",
            aff: "My quiet radar reads what matters without rushing.",
            prompt: "Where can gentle listening or thoughtful partnership accomplish more than pushing solo today?"
          },
          vi: {
            title: "Ngoại Giao Trực Giác & Lắng Nghe",
            aff: "Trực giác điềm tĩnh giúp mình nhìn thấu điều cốt lõi mà không cần vội vàng.",
            prompt: "Ở đâu sự lắng nghe tinh tế và hợp tác mềm mại sẽ hiệu quả hơn việc tự mình đẩy nhanh hôm nay?"
          }
        },
        3: {
          en: {
            title: "Expressive Spark & Creative Voice",
            aff: "I share ideas with warmth, wit, and effortless clarity.",
            prompt: "What story, pitch, or creative concept wants to be voiced aloud rather than kept inside?"
          },
          vi: {
            title: "Tia Sáng Sáng Tạo & Tiếng Nói Cuốn Hút",
            aff: "Mình sẻ chia ý tưởng bằng sự ấm áp, duyên dáng và rõ ràng.",
            prompt: "Ý tưởng, câu chuyện hay lời đề xuất nào hôm nay cần được cất lên thay vì giữ kín trong đầu?"
          }
        },
        4: {
          en: {
            title: "Stone Foundations & Grounded Craft",
            aff: "Simple daily systems protect my freedom and amplify my talent.",
            prompt: "Which one recurring process, checklist, or financial detail can you tidy in 30 focused minutes today?"
          },
          vi: {
            title: "Nền Móng Vững Chắc & Kỷ Luật Êm Ái",
            aff: "Những nề nếp gọn gàng mỗi ngày bảo vệ tự do và nhân đôi tài năng của mình.",
            prompt: "Quy trình, bảng việc hay chi tiết tài chính nào bạn có thể sắp xếp gọn ghẽ trong 30 phút hôm nay?"
          }
        },
        5: {
          en: {
            title: "Agile Motion & Catalytic Curiosity",
            aff: "I welcome fresh perspectives while keeping my core compass steady.",
            prompt: "How can you invite healthy variety into today’s routine without scattering your main commitment?"
          },
          vi: {
            title: "Nhịp Chuyển Động Linh Hoạt & Tò Mò",
            aff: "Mình đón nhận góc nhìn mới mẻ trong khi vẫn giữ vững trục định hướng cốt lõi.",
            prompt: "Làm sao để thêm một chút mới mẻ đầy hứng khởi hôm nay mà không làm lệch mục tiêu chính?"
          }
        },
        6: {
          en: {
            title: "Venusian Warmth & Balanced Boundaries",
            aff: "I care deeply for beauty and people while honoring my own space.",
            prompt: "How can you bring warmth to a relationship or workspace today without over-giving?"
          },
          vi: {
            title: "Hơi Ấm Sao Kim & Ranh Giới Lành Mạnh",
            aff: "Mình chăm chút cái đẹp và người thân yêu trong sự tôn trọng ranh giới của chính mình.",
            prompt: "Bạn có thể lan tỏa sự ấm áp cho một mối quan hệ hay không gian sống hôm nay theo cách nhẹ nhõm nhất như thế nào?"
          }
        },
        7: {
          en: {
            title: "Quiet Discernment & Inner Calibration",
            aff: "Solitude sharpens my clarity and recharges my nervous system.",
            prompt: "What 30-minute quiet pause will let your sharp mind filter signal from noise today?"
          },
          vi: {
            title: "Tĩnh Lặng Chiêm Nghiệm & Lọc Tín Hiệu",
            aff: "Khoảng lặng giúp trí tuệ mình sáng tỏ và tái tạo năng lượng thần kinh.",
            prompt: "30 phút tĩnh lặng nào hôm nay sẽ giúp bạn tách bạch điều thật sự quan trọng khỏi nhiễu loạn?"
          }
        },
        8: {
          en: {
            title: "Executive Leverage & Fair Value",
            aff: "I claim the true value of my craft with calm, ethical authority.",
            prompt: "What high-leverage decision, pricing standard, or strategic milestone deserves firm ownership today?"
          },
          vi: {
            title: "Bản Lĩnh Điều Hành & Giá Trị Xứng Đáng",
            aff: "Mình khẳng định giá trị xứng đáng của bản thân bằng sự điềm tĩnh và chính trực.",
            prompt: "Quyết định chiến lược hay cột mốc giá trị nào hôm nay cần sự dứt khoát rõ ràng của bạn?"
          }
        },
        9: {
          en: {
            title: "Compassionate Closure & Wide Horizon",
            aff: "Releasing what is complete creates spaciousness for what is next.",
            prompt: "What outdated task, expectation, or lingering clutter can you gracefully finish and release today?"
          },
          vi: {
            title: "Khép Lại Bao Dung & Chân Trời Rộng Mở",
            aff: "Buông nhẹ những gì đã trọn vẹn mở ra khoảng trời thênh thang cho điều mới đến.",
            prompt: "Đầu việc cũ, kỳ vọng cũ hay sự bừa bộn nào hôm nay đã sẵn sàng được khép lại nhẹ nhàng?"
          }
        },
        11: {
          en: {
            title: "Master 11/2 Day · Illuminated Radar",
            aff: "I trust my clear intuitive flash and ground it in calm, practical grace.",
            prompt: "What sudden insight or synchronicity surfaced today—and what one grounded step honors it?"
          },
          vi: {
            title: "Ngày Bậc Thầy 11/2 · Trực Giác Khai Sáng",
            aff: "Mình tin vào tia sáng trực giác trong trẻo và neo nó vào một bước đi thực tế êm ái.",
            prompt: "Tín hiệu trực giác hay sự trùng hợp tinh tế nào xuất hiện hôm nay, và một bước nhỏ nào giúp hiện thực hóa nó?"
          }
        },
        22: {
          en: {
            title: "Master 22/4 Day · Visionary Architecture",
            aff: "I turn inspired vision into tangible craft, one steady stone at a time.",
            prompt: "What long-term dream can you translate into a concrete blueprint or repeatable habit today?"
          },
          vi: {
            title: "Ngày Bậc Thầy 22/4 · Kiến Trúc Tầm Nhìn",
            aff: "Mình chuyển hóa cảm hứng lớn thành công trình thực tế bằng từng viên gạch vững chắc.",
            prompt: "Ước mơ dài hạn nào hôm nay có thể được phác thảo thành một bản kế hoạch hoặc thói quen cụ thể?"
          }
        }
      }
    },
    chaldean: {
      subtitle: {
        en: "Comparing ancient Babylonian 1–8 phonetic vibrations (9 Sacred) across NGUYEN THI KIEU AN (55→10/1), AN (6), KIEU AN (20/2), THI KIEU AN (30/3), and NGUYEN AN (31/4).",
        vi: "Đối chiếu rung động âm vị cổ Babylon 1–8 (số 9 thiêng) qua NGUYEN THI KIEU AN (55→10/1), AN (6), KIEU AN (20/2), THI KIEU AN (30/3) và NGUYEN AN (31/4)."
      },
      comparisonBanner: {
        birthBannerSuffix: {
          en: "Chaldean 55 → 10/1 (Sub-9: 46 → 37) · 8 Divergent Tiles",
          vi: "Chaldean 55 → 10/1 (Trừ 9: 46 → 37) · 8 Ô Khác Giá Trị"
        },
        dailyBannerSuffix: {
          en: "100% Cross-System Invariant (A=1, N=5)",
          vi: "Bất Biến Liên Hệ Thống 100% (A=1, N=5)"
        },
        summaryHeader: {
          en: "AN · EAST = WEST MATCH",
          vi: "AN · ĐỒNG NHẤT ĐÔNG – TÂY"
        },
        summaryValue: "6 (Venus)",
        summarySubtext: {
          en: "Expr 6 · SU 1 · Pers 5",
          vi: "SM 6 · LH 1 · NC 5"
        }
      },
      compounds: [
        {
          num: "55 → 10/1",
          nameEn: "The Wheel of Fortune (Cheiro >52 Rule: 46/37)",
          nameVi: "Bánh Xe Vận Mệnh (Quy Tắc Cheiro >52: 46/37)",
          whereEn: "Full Birth Name NGUYEN THI KIEU AN (25+10+14+6 = 55) & THI (10)",
          whereVi: "Họ Tên Khai Sinh NGUYEN THI KIEU AN (55) & Tên Đệm THI (10)",
          cheiroEn: "Because Cheiro’s classical compound lexicon spans 1–52 (matching the 52 weeks of the year), totals above 52 use two bridges: digit reduction (55 → 10, Wheel of Fortune: rise, honor, self-determined destiny) or subtracting 9 (55 − 9 = 46 → 37: extraordinary good fortune in love, friendship, and loyal partnerships).",
          cheiroVi: "Do bộ hợp số cổ điển của Cheiro chỉ đi từ 1–52 (tương ứng 52 tuần trong năm), các tổng vượt 52 đọc theo hai nhánh: cộng rút gọn (55 → 10, Bánh Xe Vận Mệnh: danh dự, thăng tiến) hoặc trừ 9 (55 − 9 = 46 → 37: phúc lộc đặc biệt trong tình yêu, tri kỷ và hợp tác bền đẹp).",
          goodmanEn: "Psychologically, both 10/1 and 37 emphasize that her name’s outer reputation rises swiftly whenever courage, ethical fairness, and generous partnerships work hand in hand.",
          goodmanVi: "Dưới góc nhìn tâm lý, cả 10/1 và 37 đều cho thấy uy tín của Kiều An tỏa sáng mạnh mẽ nhất khi bản lĩnh tiên phong đi cùng lòng chính trực và những cộng sự tin cậy."
        },
        {
          num: "6",
          nameEn: "Venus — Magnetic Harmony & Grace",
          nameVi: "Sao Kim — Sức Hút Hài Hòa & Duyên Dáng",
          whereEn: "Daily Operating Name AN (A1 + N5 = 6 — 100% Invariant)",
          whereVi: "Tên Thường Gọi AN (A1 + N5 = 6 — Bất Biến 100%)",
          cheiroEn: "Pure Venus vibration: magnetic charm, aesthetic refinement, social ease, and effortless attraction of supportive people and refined environments.",
          cheiroVi: "Rung động thuần khiết của Sao Kim: sức hút tự nhiên, gu thẩm mỹ tinh tế, dễ tạo thiện cảm và thu hút quý nhân cùng môi trường sống thanh lịch.",
          goodmanEn: "Because both A(1) and N(5) are identical in Pythagorean and Chaldean tables, AN operates with zero East–West friction—filling her missing Karmic Lesson 6 every single day.",
          goodmanVi: "Nhờ cả A(1) và N(5) đều giữ nguyên giá trị giữa hai hệ, tên AN vận hành hoàn toàn mượt mà không ma sát—bù đắp trực tiếp Bài học Nghiệp quả 6 mỗi ngày."
        },
        {
          num: "25/7",
          nameEn: "Strength Gained Through Experience",
          nameVi: "Bản Lĩnh Chín Muồi Qua Trải Nghiệm",
          whereEn: "Surname NGUYEN (N5+G3+U6+Y1+E5+N5 = 25 → 7)",
          whereVi: "Họ NGUYEN (5+3+6+1+5+5 = 25 → 7)",
          cheiroEn: "Cheiro describes 25 as discernment earned not from sheltered theory, but from real-world trials—rewarding the bearer with calm wisdom and late-blooming durability.",
          cheiroVi: "Cheiro mô tả số 25 là sự sắc sảo không đến từ lý thuyết sách vở, mà được tôi luyện qua trải nghiệm thực tế—mang lại trí tuệ vững vàng và độ bền lâu dài.",
          goodmanEn: "Echoes her Life Path 5 learning style and Subconscious Self 7: early experiments become the exact competitive moat that makes her mid-30s leadership unshakable.",
          goodmanVi: "Đồng điệu sâu sắc với Đường Đời 5 và Tiềm Thức 7: chính những trải nghiệm thực chiến tuổi 20 trở thành lợi thế cạnh tranh vững chắc ở tuổi 30+."
        },
        {
          num: "20/2",
          nameEn: "The Awakening (Spiritual Call)",
          nameVi: "Sự Thức Tỉnh (Tiếng Gọi Nội Tâm)",
          whereEn: "Compound Given Name KIEU AN (KIEU 14 + AN 6 = 20 → 2)",
          whereVi: "Tên Ghép KIEU AN (KIEU 14 + AN 6 = 20 → 2)",
          cheiroEn: "Called “The Awakening” or “Judgement” in classical symbolism: signals a fresh purpose, elevated ideals, and a focus on meaningful mission over purely materialistic striving.",
          cheiroVi: "Trong biểu tượng cổ điển mang tên “Sự Thức Tỉnh”: đánh dấu bước chuyển nhận thức mới, lý tưởng cao đẹp và hướng về ý nghĩa sâu xa thay vì chỉ chạy theo vật chất thuần túy.",
          goodmanEn: "Makes KIEU AN a lovely signature for mentoring, writing, creative direction, and purpose-led work—echoing her Master 11/2 Birthday and emerging Maturity 9.",
          goodmanVi: "Biến KIEU AN thành chữ ký tuyệt đẹp cho viết lách, sáng tạo, cố vấn và các dự án giàu giá trị nhân văn—hòa nhịp với Ngày Sinh 11/2 và Trưởng Thành 9."
        },
        {
          num: "30/3",
          nameEn: "Mental Superiority & Material Detachment",
          nameVi: "Trí Tuệ Siêu Việt & Thanh Cao Vật Chất",
          whereEn: "Middle + Given THI KIEU AN (THI 10 + KIEU 14 + AN 6 = 30 → 3 · Pyth 44/8)",
          whereVi: "Tên Đệm + Tên Chính THI KIEU AN (10 + 14 + 6 = 30 → 3 · Pyth 44/8)",
          cheiroEn: "Cheiro classifies 30 as “The Loner / Thoughtful Deduction”—sharp intellectual superiority that can put mental ideas above mundane profit unless intentionally anchored.",
          cheiroVi: "Cheiro định nghĩa số 30 là năng lượng tư duy suy luận sắc bén và trí tuệ vượt trội—có xu hướng đặt giá trị tinh thần lên trên lợi ích vật chất nếu không chủ động neo thực tế.",
          goodmanEn: "Remarkably paired with Pythagorean 44/8 (Master Architect / Executive 8): shows how THI KIEU AN bridges lofty philosophical ideas with material mastery when commercial clarity stays engaged.",
          goodmanVi: "Tạo đối trọng thú vị với tổng Pythagoras 44/8 (Kiến tạo & Điều hành): cho thấy cụm THI KIEU AN kết nối lý tưởng cao rộng với bản lĩnh thực thi khi giữ rõ mục tiêu thương mại."
        },
        {
          num: "31/4",
          nameEn: "The Recluse vs. Pythagorean Master 11/2",
          nameVi: "Ẩn Sĩ Độc Bản vs. Bậc Thầy 11/2",
          whereEn: "Short Professional Signature NGUYEN AN (Chaldean 31/4 vs. Pyth 38/11/2)",
          whereVi: "Chữ Ký Ngắn NGUYEN AN (Chaldean 31/4 đối chiếu Pythagoras 38/11/2)",
          cheiroEn: "Cheiro cautions that 31 carries brilliant, independent originality yet can feel solitary or isolated materially—standing in dramatic contrast to its Pythagorean Master 11/2 total!",
          cheiroVi: "Cheiro lưu ý số 31 mang trí tuệ độc đáo, tự lập cao nhưng có thể tạo cảm giác đơn độc về mặt vật chất—tạo nên sự tương phản cực kỳ đáng chú ý với tổng Bậc Thầy 11/2 bên Pythagoras!",
          goodmanEn: "Strategic guardrail: deploy NGUYEN AN selectively for international stages or solo visionary thought-leadership—never without commercial pricing boundaries, preferring AN (6) or full NGUYEN THI KIEU AN (55→10/1) for commerce.",
          goodmanVi: "Nguyên tắc ứng dụng: chỉ dùng NGUYEN AN có chủ đích trên diễn đàn quốc tế hoặc vai trò chuyên gia tư tưởng (kèm kỷ luật tài chính rõ ràng); ưu tiên AN (6) hoặc tên đầy đủ cho giao dịch thương mại."
        },
        {
          num: "14/5",
          nameEn: "Movement, Communication & Prudent Risk",
          nameVi: "Dịch Chuyển, Giao Tiếp & Quản Trị Rủi Ro",
          whereEn: "Middle Name KIEU (K2+I1+E5+U6 = 14 → 5)",
          whereVi: "Tên Đệm KIEU (2+1+5+6 = 14 → 5)",
          cheiroEn: "Associated with dynamic motion, commerce, media, and magnetic public reach—advising caution against speculative gambles and hasty pledges.",
          cheiroVi: "Gắn liền với truyền thông, thương mại, sự linh hoạt và sức lan tỏa—nhắc nhở quản trị rủi ro tỉnh táo và tránh đầu cơ cảm tính.",
          goodmanEn: "Reinforces her Life Path 5 vitality: verify details before signing, and channel kinetic energy into high-craft communications and adaptable ventures.",
          goodmanVi: "Cộng hưởng với sức sống Đường Đời 5: luôn kiểm chứng kỹ điều khoản trước khi ký kết và dồn năng lượng vào truyền thông tinh tế, sáng tạo."
        }
      ]
    },
    playbook: {
      paradoxMasteryLabel: {
        en: "Integration Strategy:",
        vi: "Chiến Lược Dung Hòa:"
      },
      journalPlaceholder: {
        en: "Write your private thoughts, 2027 goals, or daily reflections here (stored only in this browser)...",
        vi: "Ghi lại chiêm nghiệm riêng, mục tiêu 2027 hoặc nhật ký hằng ngày của bạn tại đây (chỉ lưu trên trình duyệt này)..."
      },
      paradoxes: [
        {
          id: "freedom-structure",
          numbers: "LP 23/5 + HP 5 ↔ Expr 13/4 + Missing 4",
          en: {
            title: "The Unchained Builder Paradox",
            friction: "Five 5s in her name plus Life Path 5 crave open horizons and rapid variety, while Expression 13/4 and Doubled Challenge 4 refuse shortcuts—yet digit 4 is absent from both birthdate and name.",
            strategy: "Build “minimum viable structure”: 2-hour protected deep-work blocks, one visual Kanban board, and automated savings—so reliable systems liberate your 5 mind to explore without chaos."
          },
          vi: {
            title: "Nghịch Lý Kiến Trúc Sư Yêu Tự Do",
            friction: "Năm chữ số 5 cùng Đường Đời 5 khao khát tự do và đổi mới liên tục, trong khi Sứ Mệnh 13/4 và Thử Thách kép 4 từ chối đường tắt—dù số 4 vắng bóng ở cả ngày sinh lẫn tên.",
            strategy: "Xây “kỷ luật tối giản thông minh”: khung 2 giờ tập trung sâu mỗi sáng, một bảng quản lý trực quan và tiết kiệm tự động—để hệ thống giải phóng tâm trí số 5 bay cao mà không rối nhịp."
          }
        },
        {
          id: "warmth-reserve",
          numbers: "Soul Urge 24/6 ↔ Pers 16/7 + Missing 6",
          en: {
            title: "The Warm Sanctuary Behind Poised Glass",
            friction: "Her inner heart (24/6) craves beauty, loyal connection, and caring community, yet strangers first meet composed, analytical 16/7 reserve—and missing 6 tests clean relational boundaries.",
            strategy: "Lead daily interactions with AN (Venus 6 · Pers 5) to invite instant warmth, then let honest boundaries protect your energy so generosity never tips into quiet resentment."
          },
          vi: {
            title: "Trái Tim Ấm Áp Sau Lớp Kính Điềm Tĩnh",
            friction: "Nội tâm (24/6) yêu cái đẹp và sự gắn kết chân thành, nhưng người mới gặp lại thấy vẻ 16/7 kín đáo, sắc sảo—còn bài học khuyết 6 thử thách ranh giới trong việc cho đi.",
            strategy: "Khởi đầu giao tiếp bằng tên AN (Sao Kim 6 · Nhân cách 5) để mở thiện cảm tự nhiên, đồng thời giữ ranh giới trung thực để lòng tốt luôn nhẹ nhõm, bền lâu."
          }
        },
        {
          id: "lightning-grounding",
          numbers: "Master 11/2 + Vacillating 53.3% ↔ Grounded 6.7%",
          en: {
            title: "High-Voltage Antenna on Fast Feet",
            friction: "Master 11/2 sensitivity plus Strong Mental/Intuitive planes (66.7%) and 53.3% Vacillating letters (Master 38/11) can trigger overstimulation and decision fatigue when moving at 5’s speed.",
            strategy: "Anchor your nervous system physically every day: Kua 1 Water/Wood sanctuary rituals (morning walks, breathwork, facing SE/E/S/N while working), and never make major calls when exhausted."
          },
          vi: {
            title: "Ăng-Ten Cao Áp Trên Đôi Chân Thần Tốc",
            friction: "Độ nhạy Bậc Thầy 11/2 cùng 66,7% Trí tuệ/Trực giác và 53,3% nhịp Dao động (38/11) dễ gây quá tải thần kinh hoặc mệt mỏi quyết định khi chạy theo tốc độ của số 5.",
            strategy: "Neo cơ thể về mặt đất mỗi ngày: đi bộ ngoài trời, hít thở sâu, bài trí góc làm việc hợp hướng Kua 1 (Đông Nam, Đông, Nam, Bắc) và không bao giờ chốt việc lớn lúc kiệt sức."
          }
        },
        {
          id: "signature-duality",
          numbers: "NGUYEN AN: Pyth 11/2 ↔ Chaldean 31/4",
          en: {
            title: "The Strategic Signature Paradox",
            friction: "Short signature NGUYEN AN illuminates Pythagorean Master 11/2 yet translates to Chaldean 31/4 (The Recluse)—brilliant originality that can feel solitary in pure commerce.",
            strategy: "Deploy your three names intentionally like precision lenses: AN (6) for daily magnetism & client trust, KIEU AN (25/7 · 20/2) for creative depth & mentoring, and full legal NGUYEN THI KIEU AN (13/4 · 55→10/1) for lasting contracts."
          },
          vi: {
            title: "Nghịch Lý Chiến Lược Chữ Ký",
            friction: "Chữ ký ngắn NGUYEN AN sáng rực Bậc Thầy 11/2 theo Pythagoras nhưng lại mang số 31/4 (Ẩn sĩ) bên Chaldean—sắc sảo độc bản nhưng dễ tạo cảm giác đơn độc trong thương mại thuần túy.",
            strategy: "Sử dụng linh hoạt bộ ba tên gọi có chủ đích: AN (6) cho giao tiếp và khách hàng, KIEU AN (25/7 · 20/2) cho sáng tạo và cố vấn, và họ tên đầy đủ NGUYEN THI KIEU AN (13/4 · 55→10/1) cho hợp đồng dài hạn."
          }
        }
      ],
      domains: [
        {
          id: "career-signature",
          en: {
            title: "Career, Leadership & 4-Signature Deployment",
            summary: "Deploy each version of her name intentionally across legal contracts, daily rapport, creative leadership, and international thought-leadership—aligned with Doubled Pinnacle 8 (2027–2035).",
            checks: [
              "NGUYEN THI KIEU AN (13/4 · Chaldean 55→10/1): Reserve for legal contracts, equity agreements, and long-horizon asset building.",
              "AN (Venus 6 · 100% East–West invariant): Lead everyday networking, client trust, and approachable team leadership.",
              "KIEU AN (Pyth 25/7 · Chaldean 20/2): Anchor editorial voice, creative direction, brand authorship, and mentoring.",
              "NGUYEN AN (Pyth 38/11/2 vs. Chaldean 31/4): Deploy selectively for international stages or solo thought-leadership—always paired with explicit commercial pricing guardrails."
            ]
          },
          vi: {
            title: "Sự Nghiệp, Lãnh Đạo & 4 Quy Tắc Dùng Tên",
            summary: "Ứng dụng có chủ đích từng phiên bản tên cho hợp đồng pháp lý, kết nối hằng ngày, dẫn dắt sáng tạo và diễn đàn quốc tế—đồng nhịp Đỉnh Cao 8 kép (2027–2035).",
            checks: [
              "NGUYEN THI KIEU AN (13/4 · Chaldean 55→10/1): Dùng cho hợp đồng pháp lý, thỏa thuận cổ phần và xây dựng tài sản dài hạn.",
              "AN (Sao Kim 6 · bất biến Đông–Tây 100%): Dùng cho kết nối hằng ngày, xây niềm tin khách hàng và phong thái lãnh đạo gần gũi.",
              "KIEU AN (Pyth 25/7 · Chaldean 20/2): Định vị cho sáng tạo nội dung, định hướng thương hiệu, diễn thuyết và cố vấn.",
              "NGUYEN AN (Pyth 38/11/2 vs. Chaldean 31/4): Chỉ dùng chọn lọc trên sân khấu quốc tế hoặc vai trò chuyên gia tư tưởng—luôn kèm ranh giới giá trị thương mại rõ ràng."
            ]
          }
        },
        {
          id: "grounding-4-kua1",
          en: {
            title: "5 Concrete Grounding-4 Rituals & Kua 1 Sanctuary",
            summary: "Bridge her empty 4 cell and Lo Shu 4–3–8 gap with five lightweight, non-restrictive practices—reinforced by Female Kua 1 (Kan Water feeding 1995 Yin Wood) spatial alignment.",
            checks: [
              "Sunday 20-Minute Trellis: Review cashflow, top 3 weekly deliverables, and calendar white space every Sunday evening.",
              "24-Hour Pause Rule: Sleep 24 hours before signing major commitments or launching impulsive 5 detours.",
              "Two-Project Cap (13/4 Focus Rule): Run at most two active flagship initiatives at once—finish or archive before adding a third.",
              "Kua 1 Environmental Anchors: Face Southeast (Sheng Qi) at your desk, orient sleep toward East/South, and bring Water/Wood textures (navy, emerald, timber) into your workspace.",
              "Daily 30-Minute Nervous-System Downshift (11/2 Hygiene): Unplugged walk, breathwork, or quiet solitude to discharge high-voltage sensory input."
            ]
          },
          vi: {
            title: "5 Nghi Thức Neo Số 4 & Không Gian Kua 1",
            summary: "Lấp đầy khoảng trống ô số 4 và trục Lo Shu 4–3–8 bằng năm thói quen gọn nhẹ không gò bó—kết hợp phong thủy Nữ Kua 1 (Khảm Thủy dưỡng Mộc 1995).",
            checks: [
              "Khung 20 Phút Tối Chủ Nhật: Rà soát dòng tiền, 3 đầu việc trọng tâm tuần mới và khoảng trống nghỉ ngơi cố định.",
              "Quy Tắc Tạm Dừng 24 Giờ: Chờ đủ 24 giờ trước khi ký cam kết lớn hoặc rẽ nhánh theo hứng khởi nhất thời của số 5.",
              "Giới Hạn Tối Đa 2 Dự Án (Quy Tắc 13/4): Chỉ chạy song song tối đa hai dự án mũi nhọn—hoàn tất hoặc đóng gọn rồi mới mở thêm.",
              "Điểm Neo Không Gian Kua 1: Quay bàn làm việc hướng Đông Nam (Sinh Khí), hướng ngủ Đông/Nam và thêm chất liệu Thủy–Mộc (xanh biển sâu, xanh ngọc, gỗ tự nhiên).",
              "30 Phút Hạ Nhiệt Thần Kinh Mỗi Ngày (Vệ Sinh 11/2): Đi bộ không màn hình, hít thở sâu hoặc tĩnh tại để giải phóng quá tải cảm giác."
            ]
          }
        },
        {
          id: "love-boundaries",
          en: {
            title: "Love, Partnership & Relational Rituals",
            summary: "Harmonize Life Path 5’s need for breathing room with Soul Urge 24/6’s craving for warm devotion, 16/7 private resets, and Master 11/2’s deep empathy.",
            checks: [
              "Narrate Your Quiet Resets (16/7 & Balance 1): Tell loved ones warmly when you need solo recharge space so composure is never misread as coldness.",
              "Separate Loving Care From Anxious Fixing (Karmic Lesson 6): Offer steady presence and honest boundaries rather than rescuing others out of guilt.",
              "Leverage the 2027–2030 Essence 15/6 Plateau Intentionally: Invest in home beauty, joyful shared rituals, and loyal, reciprocal partnerships."
            ]
          },
          vi: {
            title: "Tình Cảm, Đồng Hành & Nghi Thức Quan Hệ",
            summary: "Hòa điệu nhu cầu không gian tự do của Đường Đời 5 với khát vọng gắn bó ấm áp của Linh Hồn 24/6, nhịp lắng 16/7 và độ thấu cảm sâu của Bậc Thầy 11/2.",
            checks: [
              "Nói Rõ Khi Cần Khoảng Lặng (16/7 & Cân Bằng 1): Chia sẻ ấm áp với người thương mỗi khi bạn cần nạp pin riêng để sự điềm tĩnh không bị hiểu lầm là xa cách.",
              "Tách Bạch Yêu Thương Khỏi Ôm Đồm (Bài Học 6): Trao sự hiện diện chân thành cùng ranh giới rõ ràng thay vì gánh thay vì cả nể.",
              "Tận Dụng Chủ Đích Cao Nguyên 15/6 (2027–2030): Đầu tư vào vẻ đẹp tổ ấm, những thói quen chung vui vẻ và các mối quan hệ tương xứng."
            ]
          }
        },
        {
          id: "roadmap-2027",
          en: {
            title: "2027 Quarter-by-Quarter Launch Roadmap",
            summary: "Navigate your PY 1 launch inside Master Universal Year 11/2 and Age Digit 9 with rhythmic precision—honoring the Jan 1–Jun 10 handover before full ignition.",
            checks: [
              "Q1 (Jan–Mar · PM 2→3→4): Align key allies, pitch fresh concepts, and install your March missing-4 workflow.",
              "Q2 (Apr–Jun · PM 5→6→7): Experiment boldly in April, beautify sanctuary in May, and take a 48-hr strategy retreat on June 11 (Dual-Calendar Sync).",
              "Q3 (Jul–Sep · PM 8→9→10/1): Claim July executive authority, prune non-essentials in August, and execute your Premier Double-1 Launch in September with an aligned partner.",
              "Q4 (Oct–Dec · PM 11/2→12/3→13/4): Calibrate intuitive breakthroughs in Oct (11/2), ship concrete prototypes in Nov (UM 22/4), and lock SOPs & finances in Dec (13/4)."
            ]
          },
          vi: {
            title: "Lộ Trình Hành Động 4 Quý Năm 2027",
            summary: "Dẫn nhịp Năm Cá Nhân 1 trong Năm Thế Giới 11/2 và Chỉ số Tuổi 9 thật chuẩn xác—tôn trọng giai đoạn giao thoa T1–T6 trước khi bứt tốc toàn lực.",
            checks: [
              "Quý 1 (T1–T3 · Tháng 2→3→4): Gắn kết cộng sự chủ chốt, khởi ý sáng tạo và dựng nề nếp số 4 vào Tháng 3.",
              "Quý 2 (T4–T6 · Tháng 5→6→7): Thử nghiệm linh hoạt Tháng 4, chăm chút tổ ấm Tháng 5 và nghỉ chiến lược 48 giờ dịp 11/06 (Hợp nhất Hai Lịch).",
              "Quý 3 (T7–T9 · Tháng 8→9→10/1): Chốt vị thế Tháng 7, tinh gọn việc phụ Tháng 8 và thực hiện Cú Ra Mắt Kép Số 1 Đỉnh Cao vào Tháng 9 cùng đối tác ăn ý.",
              "Quý 4 (T10–T12 · Tháng 11/2→12/3→13/4): Bắt nhịp trực giác Tháng 10 (11/2), xuất bản nguyên mẫu cụ thể Tháng 11 (TG 22/4) và khóa SOP/tài chính Tháng 12 (13/4)."
            ]
          }
        }
      ]
    },
    auditEntries: {
      "life-path": {
        titleEn: "Life Path Number · 1995-06-11",
        titleVi: "Kiểm Chứng Số Đường Đời · 11/06/1995",
        steps: [
          "3-Cycle Component Preserving Master 11 (Primary · Decoz/Goodwin): Month 06 (6) + Day 11 (11) + Year 1995 (1+9+9+5 = 24 → 6) = 6 + 11 + 6 = 23 → 23/5 (Root 5 · Royal Star)",
          "Straight Horizontal Summation: 1 + 9 + 9 + 5 + 0 + 6 + 1 + 1 = 32 → 32/5 (Root 5)",
          "Vertical Column Addition: 1995 + 6 + 11 = 2012 → 2 + 0 + 1 + 2 = 5 (2012/5)",
          "Single-Digit 3-Cycle Variant (Day 11→2): 6 + 2 + 6 = 14 → 14/5 (Methodological KD 14 artifact)"
        ],
        noteEn: "All four reduction methods converge unanimously on Root 5. Preserving Master Day 11 per Decoz/Goodwin reveals the luminous 23/5 compound without creating the 14/5 pre-reduction artifact.",
        noteVi: "Cả bốn phương pháp đều hội tụ tuyệt đối về Số Gốc 5. Giữ nguyên Ngày Sinh Bậc Thầy 11 theo chuẩn Decoz/Goodwin cho ra hợp số 23/5 rạng rỡ thay vì biến thể 14/5."
      },
      "birthday-sun": {
        titleEn: "Master 11/2 Birthday & Sun / Attitude Number (17/8)",
        titleVi: "Ngày Sinh Bậc Thầy 11/2 & Số Thái Độ / Mặt Trời (17/8)",
        steps: [
          "Birthday Number: Calendar Day 11 → Master 11/2 (Sunday birth; single root 2; zero Karmic Debt)",
          "Sun / Attitude Number: Birth Month (6) + Birth Day (11) = 17 → 17/8 (Single-digit check: 6 + 2 = 8)",
          "Annual Personal Year Anchor: Sun Root 8 is added to each Universal Year root (with Master Day 11 tracked in horizontal checks)"
        ],
        noteEn: "Her Master 11/2 Birthday acts as a high-sensitivity intuitive antenna, balanced by crisp executive poise from Sun Attitude 17/8.",
        noteVi: "Ngày Sinh Bậc Thầy 11/2 đóng vai trò ăng-ten trực giác nhạy bén, được cân bằng bởi phong thái bản lĩnh của Số Thái Độ 17/8."
      },
      "expression-birth": {
        titleEn: "Expression (Destiny) · NGUYEN THI KIEU AN",
        titleVi: "Số Sứ Mệnh · NGUYEN THI KIEU AN (Tên Khai Sinh)",
        showLetters: "birth",
        steps: [
          "Word Totals: NGUYEN = 5+7+3+7+5+5 = 32 (5) | THI = 2+8+9 = 19 (10/1) | KIEU = 2+9+5+3 = 19 (10/1) | AN = 1+5 = 6",
          "Component Reduction: 5 + 1 + 1 + 6 = 13 → 13/4 (Karmic Debt 13 · Root 4)",
          "Straight Horizontal Summation: 32 + 19 + 19 + 6 = 76 → 7 + 6 = 13 → 13/4 (Exact agreement!)"
        ],
        noteEn: "Note: Single-word sums THI=19 and KIEU=19 are secondary sub-vibrations only, not core Karmic Debts. Both primary methods lock cleanly on Expression 13/4.",
        noteVi: "Lưu ý: Tổng từ đơn THI=19 và KIEU=19 chỉ là sắc thái phụ, không tính là Nợ Nghiệp cốt lõi. Cả hai cách cộng chính đều khớp tuyệt đối Sứ Mệnh 13/4."
      },
      "expression-daily": {
        titleEn: "Expression (Destiny) · Daily Name AN",
        titleVi: "Số Sứ Mệnh · Tên Thường Gọi AN",
        showLetters: "daily",
        steps: [
          "Daily Name Letters: A(1) + N(5) = 6 (Pure Root 6 — Venus)",
          "Cross-System Verification: Pythagorean A(1)+N(5)=6 | Chaldean A(1)+N(5)=6 (100% Invariant!)",
          "Cultural Variants: KIEU AN = 25/7 (Comp 7) | NGUYEN AN = 38/11/2 (Comp 5+6 = Master 11/2) | THI KIEU AN = 44/8 (Comp 8)"
        ],
        noteEn: "AN supplies the exact 6 energy absent from NGUYEN THI KIEU AN (Karmic Lesson 6) with zero friction between Pythagorean and Chaldean systems.",
        noteVi: "Tên AN bổ sung đúng tần số 6 đang khuyết trong tên khai sinh (Bài học Nghiệp quả 6) và đồng nhất 100% giữa hai hệ Pythagoras và Chaldean."
      },
      "soul-birth": {
        titleEn: "Soul Urge (Vowels) · NGUYEN THI KIEU AN (Dual Y Audit)",
        titleVi: "Số Linh Hồn (Nguyên Âm) · NGUYEN THI KIEU AN (Đối Chiếu Chữ Y)",
        showLetters: "birth",
        steps: [
          "Primary (Vietnamese Phonology · Y = Vowel in uyê): NGUYEN(U3+Y7+E5=15→6) + THI(I9=9) + KIEU(I9+E5+U3=17→8) + AN(A1=1) = 24 → 24/6 (Straight: 42/6)",
          "Secondary Toggle (Decoz Positional Rule · Y = Consonant): NGUYEN(U3+E5=8) + THI(9) + KIEU(8) + AN(1) = 26 → 26/8 (Straight: 35/8)",
          "Checksum Parity: Vowels(42) + Consonants(34) = 76 [Y=V]  |  Vowels(35) + Consonants(41) = 76 [Y=C]"
        ],
        noteEn: "Vietnamese phonology classifies Y in NGUYEN as a vowel (diphthong uyê), yielding warm 24/6 Soul Urge; Decoz’s English positional rule shifts it to executive 26/8.",
        noteVi: "Theo ngữ âm Việt, chữ Y trong NGUYEN là nguyên âm (vần đôi uyê), cho ra Linh Hồn 24/6 ấm áp; quy tắc tiếng Anh của Decoz chuyển sang biến thể 26/8."
      },
      "soul-daily": {
        titleEn: "Soul Urge (Vowels) · Daily Name AN",
        titleVi: "Số Linh Hồn (Nguyên Âm) · Tên Thường Gọi AN",
        showLetters: "daily",
        steps: [
          "Vowel in AN: A = 1 (Pure Root 1 — Identical in Pythagorean & Chaldean)",
          "Cultural Variants: KIEU AN Vowels = 18/9 (Comp 9) | NGUYEN AN Vowels = 16/7 (Y=V) or 9 (Y=C)"
        ],
        noteEn: "Adds bold, decisive 1 initiative directly into her inner drive, countering Master 11/2 hesitation.",
        noteVi: "Bổ sung xung lực tiên phong và quyết đoán của số 1 vào nội tâm, giúp hóa giải sự do dự của Ngày Sinh 11/2."
      },
      "personality-birth": {
        titleEn: "Personality (Consonants) · NGUYEN THI KIEU AN (Dual Y Audit)",
        titleVi: "Số Nhân Cách (Phụ Âm) · NGUYEN THI KIEU AN (Đối Chiếu Chữ Y)",
        showLetters: "birth",
        steps: [
          "Primary (Y = Vowel): NGUYEN(N5+G7+N5=17→8) + THI(T2+H8=10→1) + KIEU(K2=2) + AN(N5=5) = 16 → 16/7 (KD 16 · Straight: 34/7)",
          "Secondary Toggle (Y = Consonant): NGUYEN(N5+G7+Y7+N5=24→6) + THI(1) + KIEU(2) + AN(5) = 14 → 14/5 (KD 14 · Straight: 41/5)"
        ],
        noteEn: "Remarkable structural nuance: Straight addition (34/7 or 41/5) bypasses Karmic Debt, whereas Decoz component reduction surfaces a Personality Karmic Debt (16/7 or 14/5) under either Y rule.",
        noteVi: "Điểm học thuật tinh tế: Cộng thẳng (34/7 hoặc 41/5) không hiện Nợ Nghiệp, nhưng cộng từng phần chuẩn Decoz hiện rõ 16/7 (hoặc 14/5) ở cả hai cách phân loại chữ Y."
      },
      "personality-daily": {
        titleEn: "Personality (Consonants) · Daily Name AN",
        titleVi: "Số Nhân Cách (Phụ Âm) · Tên Thường Gọi AN",
        showLetters: "daily",
        steps: [
          "Consonant in AN: N = 5 (Pure Root 5 — Identical in Pythagorean & Chaldean)",
          "Cultural Variants: KIEU AN Consonants = K(2)+N(5) = 7 | NGUYEN AN Consonants = 13/4 (22/4 raw, Y=V) or 11/2 (29/11 raw, Y=C)"
        ],
        noteEn: "Brings her agile Life Path 5 right to the surface of first impressions—warming her poised 16/7 birth aura.",
        noteVi: "Đưa nét duyên hoạt bát của Đường Đời 5 lên thẳng ấn tượng ban đầu—làm mềm vẻ ngoài kín đáo 16/7."
      },
      "maturity-birth": {
        titleEn: "Maturity Number · NGUYEN THI KIEU AN",
        titleVi: "Số Trưởng Thành · NGUYEN THI KIEU AN",
        steps: [
          "Standard Root Addition: Life Path (5) + Birth Expression (4) = 9",
          "Compound Check: Life Path (23) + Expression (13) = 36 → 36/9 (Root 9)",
          "Activation Window: Surfaces progressively around ages 30–35 (active now at age 31!)"
        ],
        noteEn: "Synthesizes her adventurous 5 freedom and disciplined 4 craft into compassionate, broad-impact 9 leadership.",
        noteVi: "Hợp nhất tinh thần tự do số 5 và kỷ luật số 4 thành tầm nhìn nhân văn, cố vấn và lan tỏa của số 9."
      },
      "maturity-daily": {
        titleEn: "Daily Maturity Activation · AN",
        titleVi: "Kích Hoạt Trưởng Thành · Tên Thường Gọi AN",
        steps: [
          "Daily Overlay Activation: Life Path (5) + Daily Expression AN (6) = 11 → Master 11/2",
          "Resonance Lock: Mirrors Birthday 11/2 & 27-Year Productive Period 11/2 (2027–2053)"
        ],
        noteEn: "Speaking her daily name AN directly tunes her Life Path 5 into her Master 11/2 intuitive octave.",
        noteVi: "Tên gọi hằng ngày AN điều chỉnh Đường Đời 5 cộng hưởng trực tiếp với tần số trực giác Bậc Thầy 11/2."
      },
      "bridges-audit": {
        titleEn: "Bridge Numbers Reconciliation",
        titleVi: "Đối Chiếu Các Chỉ Số Cầu Nối",
        steps: [
          "LP–Expression Bridge: |LP(5) − Expr(4)| = 1 (Self-authored structure)",
          "SU–Personality Bridge (Y=Vowel): |SU(6) − Pers(7)| = 1 | (Y=Consonant): |8 − 5| = 3",
          "LP–Birthday Bridge: |LP(5) − Bday root(2)| = 3 (Creative expression)",
          "LP–Soul Urge Bridge: |5 − 6| = 1 (Y=Vowel) | |5 − 8| = 3 (Y=Consonant)"
        ],
        noteEn: "Per Hans Decoz convention, Master Numbers are reduced to single roots when calculating Bridges.",
        noteVi: "Theo quy chuẩn Hans Decoz, Số Bậc Thầy được rút về số gốc đơn khi tính Chỉ số Cầu nối."
      },
      "balance-rt": {
        titleEn: "Balance, Habit Challenge & Rational Thought Audit",
        titleVi: "Kiểm Chứng Số Cân Bằng, Thói Quen & Tư Duy Lý Trí",
        steps: [
          "Balance Number (Initials N-T-K-A): 5 + 2 + 2 + 1 = 10 → 10/1 (Root 1)",
          "Habit Challenge (Total Letters): 6 + 3 + 4 + 2 = 15 → 15/6 (Root 6)",
          "Rational Thought (Functional AN + Day 11): 6 + 11 = 17 → 17/8 (Single: 6+2 = 8)",
          "Rational Thought (Compound KIEU AN + Day 11): 7 + 11 = 18 → 18/9 (Single: 7+2 = 9)",
          "Rational Thought (Literal NGUYEN caveat): 5 + 11 = 16 → 16/7"
        ],
        noteEn: "Functional Vietnamese mapping (AN = Given Name) prevents Western left-to-right parsers from misreading surname NGUYEN as her first name.",
        noteVi: "Ánh xạ chuẩn tên Việt (AN là tên chính) tránh lỗi các phần mềm phương Tây đọc nhầm họ NGUYEN thành tên gọi."
      },
      "inclusion-audit": {
        titleEn: "Inclusion Table, Planes Checksum & Subconscious Self",
        titleVi: "Bảng Tần Suất, Kiểm Chứng Mặt Phẳng & Tiềm Thức",
        showLetters: "birth",
        steps: [
          "NGUYEN THI KIEU AN (15 letters): 1:1(A) | 2:2(T,K) | 3:2(U,U) | 4:0 | 5:5(N,E,N,E,N) | 6:0 | 7:2(G,Y) | 8:1(H) | 9:2(I,I)",
          "Hidden Passion: 5 (5 occurrences = 33.3%) | Karmic Lessons: 4 & 6 | Subconscious Self: 9 − 2 = 7",
          "Planes Checksum: Physical(10) + Mental(31) + Emotional(20) + Intuitive(15) = 76 → 13/4",
          "Modes Checksum: Grounded(7) + Vacillating(38/11) + Creative(31) = 76 → 13/4"
        ],
        noteEn: "Every horizontal and vertical sum across Letters, Vowels+Consonants, Planes, and Modes independently reproduces 76 → 13/4 with 100% parity.",
        noteVi: "Mọi tổng ngang và tổng dọc từ Chữ cái, Nguyên âm+Phụ âm, Mặt phẳng đến Hành vi đều tái lập chính xác 76 → 13/4."
      },
      "temporal-cycles": {
        titleEn: "Periods, Pinnacles & Challenges (M=6, D=11/2, Y=6)",
        titleVi: "Giai Đoạn, Đỉnh Cao & Thử Thách (T=6, N=11/2, N=6)",
        steps: [
          "Birth Components: Month 06 = 6 | Day 11 = 11/2 | Year 1995 = 24 → 6",
          "Period Cycles (36−LP 5 = Age 31; 31+27 = 58): Formative 6 (0–31) | Productive 11/2 (31–58, 2027–2053) | Harvest 24/6 (58+)",
          "Four Pinnacles: P1 17/8 (0–31) | P2 17/8 (32–40, 2027–2035) | P3 16/7 (41–49, 2036–2044) | P4 12/3 (50+)",
          "Four Challenges: C1 |6−2|=4 | C2 |2−6|=4 | Main C3 |4−4|=0 | C4 |6−6|=0"
        ],
        noteEn: "Both the 36−LP rule (age 31) and Decoz’s PY-1 rule converge on 2027—marking a rare, decisive generational pivot.",
        noteVi: "Cả quy tắc 36−ĐĐ (tuổi 31) lẫn quy tắc Năm CN 1 của Decoz đều hội tụ ngay năm 2027—tạo nên bước ngoặt chuyển giao cực kỳ rõ nét."
      },
      "essence-cycle": {
        titleEn: "Letter Transits & Essence Cycles (Ages 28–42)",
        titleVi: "Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 28–42)",
        steps: [
          "Functional Vietnamese Loops: Physical AN (6y) | Mental THIKIEU (38y) | Spiritual NGUYEN (32y)",
          "Age 28 (Jun 2023–24): N5+I9+N5 = 19/1 (Compound Alt: I9+H8+N5 = Master 22!) | Age 30: A1+E5+N5 = Master 11/2",
          "Ages 31–34 (4-yr Plateau): N5+E5+N5 = 15/6 | Age 35: N5+U3+N5 = 13/4 (Locks with 2030 PY 13/4 · 22/4; Alt 23/5 ends)",
          "Age 37 (Jun 2032–33): N5+U3+G7 = 15/6 — Spiritual Transit enters lone Grounded letter G(7)!",
          "Ages 38–40 (Dual Convergence!): BOTH conventions converge on 14/5 (Ages 38–39) & 20/2 (Age 40) | Age 42: A1+H8+G7 = 16/7 (Mirrors Pinnacle 3!)"
        ],
        noteEn: "Notice how Essence 15/6 cushions her 2027–2030 expansion, G(7) introduces rare Grounded steadiness at age 37, and both conventions converge across Ages 38–40.",
        noteVi: "Chu kỳ 15/6 nâng đỡ giai đoạn bứt phá 2027–2030, chữ G(7) mang lại độ trầm ổn hiếm có ở tuổi 37, và cả hai hệ hội tụ tuyệt đối vào tuổi 38–40."
      },
      "forecast-cycles": {
        titleEn: "2025–2030 Personal Years, Age Digits & 2027 Dual-Convention Months",
        titleVi: "Năm Cá Nhân, Chỉ Số Tuổi 2025–2030 & 12 Tháng 2027",
        steps: [
          "Sun Anchor: Month(6) + Day(11) = 17 → Root 8 | 2026-12-31 Anchor → PY 9, PM 3, PD 7, UD 8 (Age 31 yrs 203 days)",
          "2027 (UY 11/2 Master): PY = 10/1 (Keep-Master 28/10/1) | Jan 1 → PY 1, PM 2, PD 3, UD 4 | Jun 11 → PY 1, PM 7, PD 9, UD 1",
          "Age Digits (Turning Age + Prior Age): 2025 = 5 (59/14) | 2026 = 7 (61) | 2027 = 9 (63 · dynamic pivot) | 2028 = 2 (65/11) | 2029 = 4 (67/13) | 2030 = 6 (69/15)",
          "2028 (UY 3): PY 11/2 Master + AD 11/2 | 2029 (UY 4): PY 12/3 + AD 13/4 | 2030 (UY 5): PY 13/4 (22/4) + Essence 13/4 + AD 15/6",
          "Handover Window (Jan 1–Jun 10, 2027): Calendar PY 1 (PM 2→6) vs. Birthday PY 9 (PM 1→5); both synchronize on June 11!"
        ],
        noteEn: "Layering Personal Years with Age Digits (Decoz/Goodwin sequence 1-3-5-7-9-2-4-6-8) and Dual-Calendar Months clarifies why 2026 cools 2025’s pace while 2027 sparks lively movement.",
        noteVi: "Kết hợp Năm Cá Nhân cùng Chỉ số Tuổi (chuỗi 1-3-5-7-9-2-4-6-8) và hai hệ lịch tháng lý giải rõ vì sao 2026 hạ nhiệt nhịp 2025 còn 2027 mở ra nhiều chuyển động mới."
      },
      "chaldean-audit": {
        titleEn: "Chaldean 1–8 Phonetic, Lo Shu & 1995 Wood Pig / Kua 1 Audit",
        titleVi: "Kiểm Chứng Chaldean 1–8, Lo Shu & Ất Hợi 1995 / Kua 1",
        showLetters: "both",
        steps: [
          "Chaldean Word Sums: NGUYEN(25/7) + THI(10/1) + KIEU(14/5) + AN(6) = 55 → 10/1 (Cheiro >52 Sub-9: 55−9 = 46 → 37)",
          "Daily & Variant Totals: AN = 6 (100% Invariant!) | KIEU AN = 20/2 (Awakening) | THI KIEU AN = 30/3 (vs. Pyth 44/8) | NGUYEN AN = 31/4 (vs. Pyth 38/11/2)",
          "Lo Shu & East Asian BaZi (Female, 1995 Yin Wood Pig · Ất Hợi): Mulank 2 (Moon) | Bhagyank 5 (Mercury) | Kua 1 (Kan ☵ Water feeds Birth-Year Wood!)",
          "2027 Elemental Synergy & Kua 1 Sectors: 2027 Yin Fire Goat forms Half Wood Three-Harmony triad with Wood Pig | Auspicious: SE (Sheng Qi), E (Tian Yi), S (Yan Nian), N (Fu Wei)"
        ],
        noteEn: "Across all four traditions (Pythagorean, Chaldean, Phillips 3×3, and Lo Shu / Feng Shui), her chart converges on one luminous story: high willpower and intuitive charm mastering grounded structure.",
        noteVi: "Trên cả bốn hệ thống (Pythagoras, Chaldean, Lưới Phillips 3×3 và Lo Shu / Phong Thủy), hồ sơ của Kiều An hội tụ về một thông điệp nhất quán: ý chí mạnh mẽ và sức hút trực giác làm chủ nền móng bền vững."
      }
    },
    glossarySubjectNotes: {
      "horizontal-vs-component": {
        formula: "3-Cycle Master 11: 6+11+6 = 23/5  |  Horiz: 32/5  |  Single-Digit: 14/5",
        en: "In Nguyen Thi Kieu An’s birthdate (1995-06-11), all four methods resolve to Root 5; keeping Master 11 yields charismatic 23/5 instead of the 14/5 single-digit artifact.",
        vi: "Với ngày sinh 11/06/1995 của Kiều An, cả 4 cách đều về gốc 5; giữ Bậc Thầy 11 cho ra số 23/5 rạng rỡ thay vì biến thể 14/5."
      },
      "birth-vs-daily": {
        formula: "Birth: NGUYEN THI KIEU AN (13/4 · 24/6 · 16/7)  |  Daily: AN (6 · 1 · 5)",
        en: "NGUYEN THI KIEU AN sets her builder’s mandate (13/4) and poised depth (16/7); AN injects missing 6 warmth, bold 1 spark, and approachable 5 charm daily.",
        vi: "NGUYEN THI KIEU AN đặt nền móng kiến tạo (13/4) và chiều sâu (16/7); tên AN bổ sung hơi ấm số 6, xung lực số 1 và nét duyên số 5 mỗi ngày."
      },
      "light-shadow": {
        en: "For Life Path 23/5 + Expression 13/4, Light is versatile mastery that builds lasting craft; Shadow is restless scattering or cutting corners under pressure.",
        vi: "Với Đường Đời 23/5 + Sứ Mệnh 13/4, Ánh sáng là sự linh hoạt kiến tạo nên giá trị bền lâu; Bóng tối là dàn trải nóng vội hoặc đi đường tắt."
      },
      "life-path": {
        en: "23/5 (Component keeping Master 11) / 32/5 (Horizontal) / 2012/5 (Vertical): The Royal Star Catalyst and Explorer.",
        vi: "23/5 (Từng phần giữ 11) / 32/5 (Cộng ngang) / 2012/5 (Cộng dọc): Người Khám Phá và Kết Nối đầy sức hút."
      },
      expression: {
        en: "Birth Expression 76/13/4 (zero-shortcuts Builder); Daily AN shifts overlay to 6 (Venus), filling Karmic Lesson 6.",
        vi: "Sứ Mệnh khai sinh 76/13/4 (Kiến tạo bền bỉ không đi đường tắt); tên AN chuyển lớp phủ sang số 6 (Sao Kim), bù khuyết số 6."
      },
      "soul-urge": {
        en: "24/6 (42/6 raw, Vietnamese Y=Vowel) longing for beauty and loyal harmony; secondary Y=Consonant toggle shows 26/8; AN adds decisive 1.",
        vi: "24/6 (thô 42/6, Y=Nguyên âm tiếng Việt) khát khao cái đẹp và hòa hợp; biến thể Y=Phụ âm ra 26/8; tên AN thêm nét quyết đoán số 1."
      },
      personality: {
        en: "Composed, observant 16/7 (34/7 raw; or 14/5 if Y=Consonant) in birth name, softened into breezy, magnetic 5 through AN.",
        vi: "Vẻ ngoài điềm tĩnh kín đáo 16/7 (thô 34/7; hoặc 14/5 nếu Y=Phụ âm), được tên AN làm mềm thành sức hút số 5 thân thiện."
      },
      birthday: {
        en: "Born on the 11th (Sunday) → Master 11/2: High-sensitivity intuitive antenna, emotional intelligence, and artistic discernment.",
        vi: "Sinh ngày 11 (Chủ Nhật) → Bậc Thầy 11/2: Trực giác cực kỳ nhạy bén, trí tuệ cảm xúc và cảm quan nghệ thuật tinh tế."
      },
      maturity: {
        en: "36/9 (LP 5 + Expr 4), surfacing now in her early 30s—broad humanitarian vision; Daily AN + LP 5 activates Master 11/2.",
        vi: "36/9 (ĐĐ 5 + SM 4), đang trỗi dậy ngay đầu tuổi 30—tầm nhìn nhân văn rộng mở; ĐĐ 5 + AN (6) kích hoạt Bậc Thầy 11/2."
      },
      "sun-attitude": {
        en: "Month 6 + Day 11 = 17/8: Executive composure, commercial clarity, and strong personal presence.",
        vi: "Tháng 6 + Ngày 11 = 17/8: Phong thái bản lĩnh, tư duy thương mại sắc bén và sức ảnh hưởng vững vàng."
      },
      cornerstone: {
        en: "Functional Vietnamese AN (A / A / N) & KIEU AN (K / I / N) vs. Western literal caveat NGUYEN (N / U / N).",
        vi: "Tên Việt AN (A / A / N) & KIEU AN (K / I / N) đối chiếu lưu ý máy tính phương Tây NGUYEN (N / U / N)."
      },
      bridges: {
        en: "LP–Expr 1 (self-authored systems), SU–Pers 1 (Y=V) or 3 (Y=C), LP–Bday 3 (joyful expression of 11/2 intuition).",
        vi: "ĐĐ–SM 1 (tự chủ kỷ luật), LH–NC 1 (Y=NÂ) hoặc 3 (Y=PÂ), ĐĐ–NS 3 (diễn đạt sáng tạo nguồn trực giác 11/2)."
      },
      balance: {
        en: "Initials N(5)+T(2)+K(2)+A(1) = 10/1: Independent self-leadership and decisive focus during sudden turbulence.",
        vi: "Chữ đầu N(5)+T(2)+K(2)+A(1) = 10/1: Giữ thế chủ động độc lập và rõ ràng trước biến cố bất ngờ."
      },
      "rational-thought": {
        en: "Functional AN (6+11 = 17/8: strategic ROI reasoning) vs. Compound KIEU AN (7+11 = 18/9: visionary synthesis).",
        vi: "Tên chính AN (6+11 = 17/8: tư duy chiến lược hiệu quả) vs. Tên ghép KIEU AN (7+11 = 18/9: tổng hợp bao quát)."
      },
      "hidden-passion": {
        en: "Five 5s (N, E, N, E, N = 33.3% of name) double her Life Path 5 urge for autonomy, reinvention, and dynamic motion.",
        vi: "Năm chữ số 5 (N, E, N, E, N = 33,3% tên) nhân đôi khát khao tự chủ, đổi mới và dịch chuyển của Đường Đời 5."
      },
      "karmic-lessons": {
        en: "Missing 4 & 6: 4 is absent from BOTH birthdate and name (mastered via Expr 13/4 & Ch 4); 6 is directly supplied daily by AN (6).",
        vi: "Khuyết 4 & 6: số 4 trống ở cả ngày sinh lẫn tên (rèn qua SM 13/4 & TT 4); số 6 được tên AN (6) bù trực tiếp mỗi ngày."
      },
      "subconscious-self": {
        en: "9 − 2 = 7: Calm analytical poise in emergencies—steps back, reads the pattern clearly, and relies on keen discernment.",
        vi: "9 − 2 = 7: Điềm tĩnh phân tích khi gặp tình huống khẩn cấp—lùi nửa bước đọc vị vấn đề thay vì hoảng loạn."
      },
      "planes-of-expression": {
        en: "Strong Mental (40.0%, 31/4) + Strong Intuitive (26.7%, 15/6); high Vacillating flow (53.3%, Master 38/11) vs. 1 Grounded letter (G, 6.7%).",
        vi: "Mạnh Trí tuệ (40,0%, 31/4) + Trực giác (26,7%, 15/6); nhịp Dao động cao (53,3%, 38/11) so với 1 chữ Vững chãi (G, 6,7%)."
      },
      "pythagorean-grid": {
        en: "1995-06-11 plots 111, 5, 6, 99 (0 Phillips Absence Arrows). Combining full birth name fills 2, 3, 7, 8—leaving ONLY 4 empty!",
        vi: "Ngày sinh 11/06/1995 gồm 111, 5, 6, 99 (0 Mũi tên Trống). Chồng tên khai sinh lấp đầy 2, 3, 7, 8—chỉ trống duy nhất số 4!"
      },
      "arrows-of-individuality": {
        en: "Natal 1–5–9 Determination Arrow (matching Lo Shu 9–5–1 Willpower); full name unlocks 5 more arrows; AN relieves 5 (6×→2×) & 9 (4×→2×).",
        vi: "Bẩm sinh có Mũi tên Quyết tâm 1–5–9 (khớp trục Ý chí Lo Shu 9–5–1); tên khai sinh mở thêm 5 mũi tên; AN giảm tải ô 5 và 9."
      },
      "master-numbers": {
        en: "Master 11/2 anchors her Birthday, 27-yr Productive Cycle (2027–2053), 2027 UY & 2028 PY; Master 22/4 awakens in 2030 (age 35).",
        vi: "Bậc Thầy 11/2 định vị Ngày Sinh, Giai đoạn 27 năm (2027–2053), Năm TG 2027 & Năm CN 2028; Bậc Thầy 22/4 bừng sáng năm 2030."
      },
      "karmic-debts": {
        en: "Zero birthdate Karmic Debts (with Master 11 kept). Core growth keys: 13/4 Expression, 16/7 Personality (or 14/5 Y=C) & Pinnacle 3 (16/7).",
        vi: "Không có Nợ Nghiệp ngày sinh (khi giữ 11). Trọng tâm chuyển hóa: Sứ Mệnh 13/4, Nhân Cách 16/7 (hoặc 14/5) & Đỉnh Cao 3 (16/7)."
      },
      "life-path-periods": {
        en: "Formative 6 (0–31, 1995–2026) → Productive Master 11/2 (31–58, 2027–2053 — Entering Now!) → Harvest 24/6 (58+).",
        vi: "Hình thành 6 (0–31, 1995–2026) → Kiến tạo Bậc Thầy 11/2 (31–58, 2027–2053 — Đang mở ra!) → Thu hoạch 24/6 (58+)."
      },
      pinnacles: {
        en: "Doubled Pinnacle 8 (0–31 & 32–40, 2027–2035) paired with Doubled Challenge 4, followed by Pinnacle 3 (16/7) & Doubled Challenge 0.",
        vi: "Hai Đỉnh Cao 8 liên tiếp (0–31 & 32–40, 2027–2035) đi cùng Thử Thách kép 4, tiếp nối bởi Đỉnh Cao 3 (16/7) & Thử Thách kép 0."
      },
      "essence-cycle": {
        formula: "Functional AN / THIKIEU / NGUYEN (Jun 11 → Jun 10)",
        en: "Age 30 Master 11/2 → Ages 31–34 warm 4-year 15/6 plateau → Age 35 milestone 13/4 (Compound KIEUAN alt: 23/5 across ages 29–35).",
        vi: "Tuổi 30 Bậc Thầy 11/2 → Tuổi 31–34 bốn năm liền 15/6 ấm áp → Tuổi 35 cột mốc 13/4 (Tên ghép KIEUAN: 23/5 tuổi 29–35)."
      },
      "personal-year": {
        formula: "PY = Sun(8) + UY  |  PM = PY + Month  |  PD = PM + Day",
        en: "2026 PY 9 closes cleanly into 2027 PY 1 (10/1 · 28/10/1) inside Master UY 11/2, leading to Master 2028 PY 11/2 & 2030 PY 13/4 (22/4).",
        vi: "Năm 2026 (Năm CN 9) khép lại để mở Năm 2027 (Năm CN 1) trong Năm TG 11/2, tiến tới 2028 (11/2) & 2030 (13/4 · 22/4)."
      },
      "chaldean-system": {
        en: "Full Name 55 → 10/1 Wheel of Fortune (Sub-9: 46/37); AN = 6 Venus; KIEU AN = 20/2 Awakening; NGUYEN AN = 31/4 Recluse.",
        vi: "Họ tên 55 → 10/1 Bánh Xe Vận Mệnh (Trừ 9: 46/37); AN = 6 Sao Kim; KIEU AN = 20/2 Thức Tỉnh; NGUYEN AN = 31/4 Ẩn Sĩ."
      },
      "cross-system-invariance": {
        en: "Both letters of daily name AN (A=1, N=5) belong to the 10 invariant letters—producing identical 6, 1, and 5 totals across East & West!",
        vi: "Cả hai chữ cái của tên AN (A=1, N=5) đều thuộc nhóm 10 chữ bất biến—cho kết quả 6, 1, 5 giống hệt 100% ở cả Đông và Tây!"
      }
    }
  };
  global.REPORT_DATA = REPORT_DATA;
})(window);
