/* ==========================================================================
   js/report-data.js — SWAPPABLE Subject Dossier Data (Zero-Build Static)
   Replace ONLY this file when generating a dossier for a new subject.
   Active Subject: ROBERT DALE BECKER (ROBERT D BECKER) · Born 1965-03-17.
   Validated automatically by npm run lint (scripts/validate-dossier.mjs).
   ========================================================================== */

(function (global) {
  "use strict";
  var REPORT_DATA = {
    documentMeta: {
      pageTitle: "ROBERT DALE BECKER · ROBERT D BECKER — Illuminated Numerological Dossier",
      metaDescription: "An interactive bilingual (English / Vietnamese) Modern Pythagorean, Chaldean, Lo Shu, and Male Kua 8 Feng Shui numerological dossier & life compass for Robert Dale Becker (Robert D Becker).",
      brandTitle: "Robert D Becker",
      brandAriaLabel: "Robert Dale Becker Numerological Dossier Home",
      shortTitleSuffix: "ROBERT D BECKER — Numerological Dossier"
    },
    meta: {
      schemaVersion: "1.0.0",
      referenceDate: "2026-12-31",
      forecastWindow: "2026-2031",
      primarySystem: "Modern Pythagorean (Hans Decoz / Matthew Oliver Goodwin)",
      secondarySystem: "Chaldean (Cheiro / Linda Goodman) & Lo Shu / Kua 8 Gen Mountain Feng Shui",
      gridOrientation: "Pythagorean Birth Chart (David A. Phillips: Top 3-6-9, Mid 2-5-8, Bottom 1-4-7)",
      normalizationRule: "Unaccented Latin uppercase (A–Z); Vowels A, E, I, O, U (letter Y does not appear). Master Numbers (11, 22, 33) preserved at intermediate component stages.",
      storageKey: "robert_dale_becker_illuminated_dossier_v1",
      exportAppName: "Robert Dale Becker Illuminated Numerological Dossier",
      backupFilename: "Robert_Dale_Becker_Reflections_Backup.json",
      disclaimer: {
        en: "This illuminated numerological dossier is crafted as a structured symbolic framework for self-reflection, strategic timing, and spatial design—never deterministic prediction or a substitute for medical, legal, or financial counsel.",
        vi: "Hồ sơ Thần số học này được biên soạn như một hệ khung biểu tượng phục vụ tự chiêm nghiệm, định nhịp chiến lược và bài trí không gian cho Robert Dale Becker—không mang tính bói toán định mệnh hay thay thế tư vấn y khoa, pháp lý, tài chính."
      }
    },
    subject: {
      birthName: "ROBERT DALE BECKER",
      dailyName: "ROBERT D BECKER",
      dailyShortTag: "RDB",
      birthDate: "1965-03-17",
      birthDateVi: "17/03/1965",
      birthMonth: 3,
      birthDay: 17,
      birthYear: 1965,
      birthYearReduced: "21/3",
      birthdayShort: { en: "Mar 17", vi: "17/03" },
      gender: "Male",
      currentAge: 61,
      lifePathHorizontal: "32/5",
      lifePathComponent: "14/5",
      chartLabelShort: { en: "Robert’s Chart:", vi: "Hồ sơ Robert:" },
      chartLabelLong: { en: "In Robert Dale Becker’s Chart:", vi: "Trong Hồ Sơ Robert Dale Becker:" },
      lifeStageIntegrationLabel: { en: "2027–2029 Pivot (Ages 61–64):", vi: "Bước Ngoặt 2027–2029 (Tuổi 61–64):" }
    },
    defaults: {
      selectedGridDigit: 4,
      selectedMaster: "33",
      selectedAge: 61,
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
        descEn: "Executive portrait, live daily alignment & Birth-to-Daily Signature Matrix.",
        descVi: "Chân dung tổng quan, nhịp hôm nay & Ma trận Chữ ký Khai sinh – Hằng ngày."
      },
      {
        id: "blueprint",
        num: "02",
        navEn: "Big Six",
        navVi: "Lục Trụ",
        en: "The Big Six Blueprint",
        vi: "Lục Trụ Cốt Lõi",
        descEn: "Life Path 14/5, Birthday 17/8, Expression 45/9, Daily Soul 12/3 & Pers 33/6.",
        descVi: "Đường Đời 14/5, Ngày Sinh 17/8, Sứ Mệnh 45/9, Linh Hồn 12/3 & Nhân Cách 33/6."
      },
      {
        id: "name-shift",
        num: "03",
        navEn: "Name Shift",
        navVi: "Cấu trúc Tên",
        en: "Deep Name Architecture",
        vi: "Cấu Trúc Tên Chuyên Sâu",
        descEn: "16→13 letter workbench, Inclusion 1–9, Planes, Bridges & DALE→D audit.",
        descVi: "Bàn soi 16→13 chữ cái, Tần suất 1–9, Mặt phẳng, Cầu nối & kiểm chứng DALE→D."
      },
      {
        id: "grid",
        num: "04",
        navEn: "3×3 Grid",
        navVi: "Biểu đồ 3×3",
        en: "Pythagorean 3×3 & Lo Shu",
        vi: "Lưới 3×3 & Lo Shu Kua 8",
        descEn: "Phillips 3×3 natal arrows, Lo Shu Central Cross & Male Kua 8 Gen Mountain.",
        descVi: "Lưới Phillips 3×3, Chữ Thập Trung Tâm Lo Shu & Phong thủy Nam Kua 8 Quẻ Cấn."
      },
      {
        id: "karmic-masters",
        num: "05",
        navEn: "Masters",
        navVi: "Số Chủ đạo",
        en: "Master Dial & Karmic Audit",
        vi: "Bậc Thầy & Nợ Nghiệp",
        descEn: "Master 33/6 · 22/4 · 11/2 Voltage Dial and 14/5 · 13/4 · 16/7 mastery keys.",
        descVi: "Đồng hồ điện áp 33/6 · 22/4 · 11/2 & chìa khóa chuyển hóa 14/5 · 13/4 · 16/7."
      },
      {
        id: "timeline",
        num: "06",
        navEn: "Timeline",
        navVi: "Vận trình",
        en: "Lifespan Timeline",
        vi: "Dòng Thời Gian Cuộc Đời",
        descEn: "Age 0–80 scrubber, Harvest 21/3, Pinnacle 6 & Ages 60–66 Essence Transits.",
        descVi: "Thanh tuổi 0–80, Thu hoạch 21/3, Đỉnh Cao 6 & Chuyển vận Tinh Chất tuổi 60–66."
      },
      {
        id: "calendar",
        num: "07",
        navEn: "Calendar",
        navVi: "Lịch 2027",
        en: "Calendar & 2027 Compass",
        vi: "Lịch Vận Trình & 2027",
        descEn: "Real-time 2026–2031 calendar, PY 4→5→6 runway & 2027 .ics milestone export.",
        descVi: "Lịch thực tế 2026–2031, đường băng Năm CN 4→5→6 & xuất lịch mốc 2027 (.ics)."
      },
      {
        id: "chaldean",
        num: "08",
        navEn: "Chaldean",
        navVi: "Chaldean",
        en: "East-Meets-West Chaldean",
        vi: "Lăng Kính Chaldean",
        descEn: "54/9 → 45/9 “The Sceptre” lock, BECKER 19/1 Prince of Heaven & ROBERT 22/4.",
        descVi: "Nâng cấp 54/9 → 45/9 “Quyền Trượng”, BECKER 19/1 & đối chiếu ROBERT 22/4."
      },
      {
        id: "playbook",
        num: "09",
        navEn: "Playbook",
        navVi: "Cẩm nang",
        en: "Playbook & Private Journal",
        vi: "Cẩm Nang & Nhật Ký",
        descEn: "Four paradoxes, the Four-Wheeled Chariot, 90-day 2027 launch & Kua 8 remedies.",
        descVi: "Bốn nghịch lý, Cỗ Xe Bốn Bánh, lộ trình 90 ngày đầu 2027 & hóa giải Kua 8."
      }
    ],
    letterTables: {
      birthName: [
        { position: 1, wordIndex: 1, word: "ROBERT", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" },
        { position: 2, wordIndex: 1, word: "ROBERT", letter: "O", type: "Vowel", pythagorean: 6, chaldean: 7, plane: "Emotional", mode: "Grounded" },
        { position: 3, wordIndex: 1, word: "ROBERT", letter: "B", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Emotional", mode: "Vacillating" },
        { position: 4, wordIndex: 1, word: "ROBERT", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 5, wordIndex: 1, word: "ROBERT", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" },
        { position: 6, wordIndex: 1, word: "ROBERT", letter: "T", type: "Consonant", pythagorean: 2, chaldean: 4, plane: "Emotional", mode: "Vacillating" },
        { position: 7, wordIndex: 2, word: "DALE", letter: "D", type: "Consonant", pythagorean: 4, chaldean: 4, plane: "Physical", mode: "Grounded" },
        { position: 8, wordIndex: 2, word: "DALE", letter: "A", type: "Vowel", pythagorean: 1, chaldean: 1, plane: "Mental", mode: "Creative" },
        { position: 9, wordIndex: 2, word: "DALE", letter: "L", type: "Consonant", pythagorean: 3, chaldean: 3, plane: "Mental", mode: "Vacillating" },
        { position: 10, wordIndex: 2, word: "DALE", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 11, wordIndex: 3, word: "BECKER", letter: "B", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Emotional", mode: "Vacillating" },
        { position: 12, wordIndex: 3, word: "BECKER", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 13, wordIndex: 3, word: "BECKER", letter: "C", type: "Consonant", pythagorean: 3, chaldean: 3, plane: "Intuitive", mode: "Grounded" },
        { position: 14, wordIndex: 3, word: "BECKER", letter: "K", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Intuitive", mode: "Creative" },
        { position: 15, wordIndex: 3, word: "BECKER", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 16, wordIndex: 3, word: "BECKER", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" }
      ],
      dailyName: [
        { position: 1, wordIndex: 1, word: "ROBERT", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" },
        { position: 2, wordIndex: 1, word: "ROBERT", letter: "O", type: "Vowel", pythagorean: 6, chaldean: 7, plane: "Emotional", mode: "Grounded" },
        { position: 3, wordIndex: 1, word: "ROBERT", letter: "B", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Emotional", mode: "Vacillating" },
        { position: 4, wordIndex: 1, word: "ROBERT", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 5, wordIndex: 1, word: "ROBERT", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" },
        { position: 6, wordIndex: 1, word: "ROBERT", letter: "T", type: "Consonant", pythagorean: 2, chaldean: 4, plane: "Emotional", mode: "Vacillating" },
        { position: 7, wordIndex: 2, word: "D", letter: "D", type: "Consonant", pythagorean: 4, chaldean: 4, plane: "Physical", mode: "Grounded" },
        { position: 8, wordIndex: 3, word: "BECKER", letter: "B", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Emotional", mode: "Vacillating" },
        { position: 9, wordIndex: 3, word: "BECKER", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 10, wordIndex: 3, word: "BECKER", letter: "C", type: "Consonant", pythagorean: 3, chaldean: 3, plane: "Intuitive", mode: "Grounded" },
        { position: 11, wordIndex: 3, word: "BECKER", letter: "K", type: "Consonant", pythagorean: 2, chaldean: 2, plane: "Intuitive", mode: "Creative" },
        { position: 12, wordIndex: 3, word: "BECKER", letter: "E", type: "Vowel", pythagorean: 5, chaldean: 5, plane: "Physical", mode: "Creative" },
        { position: 13, wordIndex: 3, word: "BECKER", letter: "R", type: "Consonant", pythagorean: 9, chaldean: 2, plane: "Emotional", mode: "Creative" }
      ]
    },
    hero: {
      en: {
        kicker: "The Sovereign Catalyst & Mountain Architect · Born March 17, 1965 (Yin Wood Snake)",
        title: "Built for Disciplined Reinvention, Not Passive Retirement",
        subtitle: "Age 61 on Dec 31, 2026 · Modern Pythagorean, Chaldean, Lo Shu & Male Kua 8 Gen Mountain Compass",
        p1: 'Born March 17, 1965 (<strong>Yi Si · Yin Wood Snake</strong>), <strong>ROBERT DALE BECKER</strong> fuses the agile, freedom-seeking intelligence of a double <button type="button" class="term-link" data-term="life-path">Life Path 14/5</button> and <button type="button" class="term-link" data-term="maturity">Maturity 14/5</button> (now in full bloom past age 61) with the executive stature of <button type="button" class="term-link" data-term="birthday">Birthday 17/8</button> (“Star of the Magi”) and the immovable, value-compounding stillness of a <strong>Male Kua 8 (Gen Mountain)</strong> Earth profile.',
        p2: 'Condensing his daily operating signature from <strong>ROBERT DALE BECKER</strong> to <strong>ROBERT D BECKER</strong> preserves his humanitarian <button type="button" class="term-link" data-term="expression">Expression 45/9</button>, sheds middle-name <strong>DALE (13/4)</strong> drag, awakens an expressive <button type="button" class="term-link" data-term="soul-urge">Soul Urge 12/3</button> (`21/3` straight—mirroring his active Harvest Cycle), elevates his public aura to <button type="button" class="term-link" data-term="master-numbers">Master 33/6 Personality</button>, and locks his <button type="button" class="term-link" data-term="chaldean-system">Chaldean compound</button> directly onto <strong>45/9 (“The Sceptre”)</strong>.',
        p3: 'Transitioning out of 2026 (`PY 3`) into a crisp three-year <strong>4 → 5 → 6</strong> build–launch–harvest runway across <strong>2027–2029</strong> (ages 61–64), his active <strong>Harvest Cycle 21/3</strong>, <strong>Fourth Pinnacle 6</strong>, and <strong>Challenge 0</strong> converge with two years of <button type="button" class="term-link" data-term="essence-cycle">Essence 16/7</button> (`Mar 2027–Mar 2029`) to strip away ego clutter in 2027 (`PY 13/4`), ignite full Life-Path expansion in 2028 (`PY 14/5`), and crown sovereign stewardship in 2029 (`PY 15/6 · 33/6`).'
      },
      vi: {
        kicker: "Nhà Xúc Tác Tự Chủ & Kiến Trúc Sư Sơn Nhạc · Sinh 17/03/1965 (Ất Tỵ · Mộc)",
        title: "Kiến Tạo Để Tái Sinh Có Kỷ Luật, Không Phải Nghỉ Hưu Thụ Động",
        subtitle: "61 tuổi tại mốc 31/12/2026 · La bàn Pythagoras, Chaldean, Lo Shu & Phong Thủy Nam Kua 8 Quẻ Cấn",
        p1: 'Sinh ngày 17/03/1965 (<strong>Ất Tỵ · Âm Mộc</strong>), <strong>ROBERT DALE BECKER</strong> hội tụ trí tuệ linh hoạt, ưa đột phá của bộ đôi <button type="button" class="term-link" data-term="life-path">Đường Đời 14/5</button> và <button type="button" class="term-link" data-term="maturity">Trưởng Thành 14/5</button> (đang nở rộ toàn phần sau tuổi 61) cùng tầm vóc điều hành của <button type="button" class="term-link" data-term="birthday">Ngày Sinh 17/8</button> (“Ngôi Sao Hiền Triết”) và khí chất tĩnh tại, tích lũy giá trị bền bỉ của <strong>Nam Kua 8 (Quẻ Cấn · Núi · Hành Thổ)</strong>.',
        p2: 'Tinh gọn chữ ký hằng ngày từ <strong>ROBERT DALE BECKER</strong> sang <strong>ROBERT D BECKER</strong> giữ nguyên trọn vẹn <button type="button" class="term-link" data-term="expression">Sứ Mệnh 45/9</button> nhân văn, gỡ bỏ lực cản <strong>DALE (13/4)</strong>, đánh thức <button type="button" class="term-link" data-term="soul-urge">Linh Hồn 12/3</button> sáng tạo (`21/3` cộng thẳng—khớp Giai đoạn Thu hoạch), nâng tầm diện mạo công chúng lên <button type="button" class="term-link" data-term="master-numbers">Nhân Cách Bậc Thầy 33/6</button>, và khóa thẳng <button type="button" class="term-link" data-term="chaldean-system">hợp số Chaldean</button> vào <strong>45/9 (“Quyền Trượng”)</strong>.',
        p3: 'Rời năm 2026 (`Năm CN 3`) để bước vào đường băng 3 năm cực sắc nét <strong>4 → 5 → 6</strong> (kiến thiết – bứt phá – thu hoạch) giai đoạn <strong>2027–2029</strong> (tuổi 61–64), <strong>Giai Đoạn Thu Hoạch 21/3</strong>, <strong>Đỉnh Cao Thứ Tư 6</strong> và <strong>Thử Thách 0</strong> gặp hai năm <button type="button" class="term-link" data-term="essence-cycle">Tinh Chất 16/7</button> (`03/2027–03/2029`) giúp tinh lọc bản ngã trong năm 2027 (`Năm CN 13/4`), bùng nổ đúng tần số Đường Đời năm 2028 (`14/5`), và kết trái thịnh vượng năm 2029 (`15/6 · 33/6`).'
      }
    },
    overview: {
      resonanceConnector: {
        ariaLabel: "ROBERT D BECKER Cross-System 45/9 Lock: Pythagorean Expression 45/9 matches Chaldean 45/9 The Sceptre",
        bannerTitle: {
          en: "Exact East–West 45/9 Convergence of ROBERT D BECKER:",
          vi: "Hội Tụ Tuyệt Đối 45/9 Đông – Tây Của ROBERT D BECKER:"
        },
        bannerBody: {
          en: "Condensing DALE → D drops exactly 9 in both systems, locking Pythagorean Component Expression (33+4+8 = 45/9) and Chaldean Daily Compound (22+4+19 = 45/9 “The Sceptre”) onto the exact same compound while elevating Personality to Master 33/6!",
          vi: "Rút gọn DALE → D bớt đúng 9 ở cả hai hệ, khóa chặt Sứ Mệnh Pythagoras (33+4+8 = 45/9) và Hợp số Chaldean Hằng Ngày (22+4+19 = 45/9 “Quyền Trượng”) vào cùng một con số đồng thời nâng Nhân Cách lên Bậc Thầy 33/6!"
        },
        leftLabel: { en: "PYTHAGOREAN EXPR", vi: "SỨ MỆNH PYTHAGORAS" },
        leftValue: "45/9 (63/9)",
        centerBadge: "45/9",
        rightLabel: { en: "CHALDEAN DAILY", vi: "CHALDEAN HẰNG NGÀY" },
        rightValue: "45/9 Sceptre"
      }
    },
    signatureMatrix: [
      {
        id: "lifepath",
        metricEn: "Life Path Number",
        metricVi: "Số Đường Đời",
        natal: { label: "14/5 · 32/5 · 23/5", auditId: "life-path", tone: "indigo" },
        birth: null,
        daily: null,
        synthesisEn: "Karmic Debt 14/5 disciplined freedom; unanimous Root 5 across all 4 methods (23/5 full echo)",
        synthesisVi: "Nợ Nghiệp 14/5 tự do trong kỷ luật; cả 4 cách tính đều quy về gốc 5 (23/5 cộng đầy đủ)"
      },
      {
        id: "birthday",
        metricEn: "Birthday / Sun Attitude",
        metricVi: "Ngày Sinh / Thái Độ",
        natal: { label: "17/8 Magi · Sun 11/2", auditId: "birthday-sun", tone: "indigo" },
        birth: null,
        daily: null,
        resonance: true,
        synthesisEn: "Executive Star of the Magi (17/8) & financial instinct paired with intuitive Sun 11/2",
        synthesisVi: "Ngôi Sao Hiền Triết (17/8) giàu bản lĩnh tài chính song hành cùng Thái Độ trực giác 11/2"
      },
      {
        id: "expression",
        metricEn: "Expression (Destiny)",
        metricVi: "Số Sứ Mệnh",
        natal: null,
        birth: { label: "45/9 (Straight 72/9)", auditId: "expression-birth", tone: "gold" },
        daily: { label: "45/9 (Straight 63/9)", auditId: "expression-daily", tone: "jade" },
        resonance: true,
        synthesisEn: "Preserved 45/9 humanitarian strategist; drops DALE 13/4 drag and locks with Chaldean 45/9",
        synthesisVi: "Bảo toàn Sứ Mệnh 45/9 nhân văn thực tiễn; gỡ lực cản DALE 13/4 và trùng khớp Chaldean 45/9"
      },
      {
        id: "soulurge",
        metricEn: "Soul Urge (Vowels)",
        metricVi: "Số Linh Hồn",
        natal: null,
        birth: { label: "18/9 (Straight 27/9)", auditId: "soul-birth", tone: "gold" },
        daily: { label: "12/3 (Straight 21/3)", auditId: "soul-daily", tone: "jade" },
        resonance: true,
        synthesisEn: "Major Shift (9 → 3): Breaks triple-9 heaviness; activates voice, joy & Harvest Cycle 21/3",
        synthesisVi: "Chuyển Dịch Lớn (9 → 3): Phá thế ba số 9 nặng nề; kích hoạt tiếng nói, niềm vui & Thu hoạch 21/3"
      },
      {
        id: "personality",
        metricEn: "Personality (Consonants)",
        metricVi: "Số Nhân Cách",
        natal: null,
        birth: { label: "36/9 (Straight 45/9)", auditId: "personality-birth", tone: "gold" },
        daily: { label: "Master 33/6 (42/6)", auditId: "personality-daily", tone: "indigo" },
        resonance: true,
        synthesisEn: "Major Shift (9 → 33/6): Elevates elder-statesman aura to Master Teacher & trusted steward",
        synthesisVi: "Chuyển Dịch Lớn (9 → 33/6): Nâng phong thái chính khách lên Bậc Thầy Cố Vấn đáng tin cậy"
      },
      {
        id: "maturity",
        metricEn: "Maturity (Age 61+ Peak)",
        metricVi: "Số Trưởng Thành (61+)",
        natal: null,
        birth: { label: "14/5 (LP 5 + Expr 9)", auditId: "maturity-birth", tone: "terracotta" },
        daily: { label: "14/5 (Anti-Retirement)", auditId: "maturity-daily", tone: "terracotta" },
        synthesisEn: "Active in full bloom past age 61: mirrors Life Path 14/5 for agile, structured reinvention",
        synthesisVi: "Đang nở rộ toàn phần sau tuổi 61: lặp lại Đường Đời 14/5 cho hành trình tái sinh năng động"
      },
      {
        id: "balance",
        metricEn: "Balance / Rational Thought",
        metricVi: "Cân Bằng / Tư Duy Lý Trí",
        natal: null,
        birth: { label: "Bal 15/6 (R.D.B.)", auditId: "balance-rt", tone: "gold" },
        daily: { label: "RT 5 (14/5 · 50/5)", auditId: "balance-rt", tone: "jade" },
        synthesisEn: "Calm mediator under stress (15/6); lateral, fox-like strategic intellect (RT 5)",
        synthesisVi: "Người hòa giải điềm tĩnh khi áp lực (15/6); tư duy chiến lược nhanh nhạy, sắc bén (TD 5)"
      },
      {
        id: "cycles",
        metricEn: "2026–2029 Pivot Runway",
        metricVi: "Đường Băng 2026–2029",
        natal: { label: "Harv 21/3 · Pin 6 · Ch 0", auditId: "temporal-cycles", tone: "indigo" },
        birth: { label: "Ess 17/8 → 16/7 → 12/3", auditId: "essence-cycle", tone: "terracotta" },
        daily: { label: "PY 3 → 13/4 → 14/5 → 15/6", auditId: "forecast-cycles", tone: "jade" },
        synthesisEn: "Build-launch-harvest escalation: forge the Chariot in 2027 (PY 4), scale in 2028 (PY 5), harvest 2029 (PY 6)",
        synthesisVi: "Nấc thang kiến thiết–bứt phá–thu hoạch: đóng khung 2027 (CN 4), tăng tốc 2028 (CN 5), gặt hái 2029 (CN 6)"
      },
      {
        id: "chaldean",
        metricEn: "Chaldean & Kua 8",
        metricVi: "Chaldean & Kua 8",
        natal: { label: "Kua 8 Gen ☶ (West)", auditId: "chaldean-audit", tone: "gold" },
        birth: { label: "54/9 (22+13+19)", auditId: "chaldean-audit", tone: "gold" },
        daily: { label: "45/9 The Sceptre ★", auditId: "chaldean-audit", tone: "jade" },
        resonance: true,
        synthesisEn: "Classical upgrade to 45/9 “The Sceptre” + BECKER 19/1 Prince of Heaven + Gen Mountain stillness",
        synthesisVi: "Nâng cấp lên 45/9 “Quyền Trượng” + họ BECKER 19/1 Hoàng Tử Thiên Đàng + tĩnh tại Quẻ Cấn"
      }
    ],
    bigSix: [
      {
        id: "life-path",
        auditId: "life-path",
        tone: "indigo",
        interactiveType: "lifepath-toggle",
        displayHoriz: "32/5",
        displayComp: "14/5",
        displayVert: "1985→23/5",
        en: {
          kicker: "01 · Natal Axis · 1965-03-17",
          title: "Life Path Number (14/5 Catalyst)",
          summary: 'Under <button type="button" class="term-link" data-term="horizontal-vs-component">component reduction</button> (`3 + 8 + 3`), Robert’s birth date resolves to <button type="button" class="term-link" data-term="karmic-debts">Karmic Debt 14/5</button>—freedom mastered through chosen structure—while horizontal addition yields <strong>32/5</strong>, full calendar addition echoes <strong>1985 → 23/5</strong> (“Royal Star of the Lion”), and semi-reduced gives <strong>41/5</strong>. Every pathway locks onto Root <strong>5</strong>.',
          light: "Rapid lateral synthesis, persuasive diplomacy, adaptability, high vitality, and catalyzing bold reinventions where rigid peers stall.",
          shadow: "Restless impatience with stagnant cages, scattered commitments, or moving on before a high-potential venture compounds fully.",
          integration: "Entering age 61–64, honor the highest octave of 14/5: freedom powered by self-chosen structure (Bridge 4 & 2027 PY 13/4)."
        },
        vi: {
          kicker: "01 · Trục Ngày Sinh · 17/03/1965",
          title: "Số Đường Đời (14/5 Nhà Xúc Tác)",
          summary: 'Theo <button type="button" class="term-link" data-term="horizontal-vs-component">rút gọn từng phần</button> (`3 + 8 + 3`), ngày sinh cho ra <button type="button" class="term-link" data-term="karmic-debts">Nợ Nghiệp 14/5</button>—tự do bền vững qua giới hạn tự chọn—trong khi cộng ngang ra <strong>32/5</strong>, cộng đầy đủ vang vọng <strong>1985 → 23/5</strong> (“Ngôi Sao Hoàng Gia”), và bán rút gọn ra <strong>41/5</strong>. Mọi nhánh đều quy về Số Gốc <strong>5</strong>.',
          light: "Tổng hợp đa chiều cực nhanh, giao tiếp thuyết phục, thích nghi linh hoạt, sức sống cao và khả năng khởi xướng tái định vị sắc bén.",
          shadow: "Bồn chồn trước khuôn khổ cứng nhắc, dễ phân tán cam kết hoặc rời cuộc chơi trước khi tài sản kịp cộng hưởng trọn vẹn.",
          integration: "Bước vào chặng 61–64 tuổi, sống đúng quãng cao nhất của 14/5: tự do được nâng đỡ bởi cấu trúc do chính mình chọn (Cầu nối 4 & Năm 2027)."
        }
      },
      {
        id: "expression",
        auditId: "expression-birth",
        auditIdAlt: "expression-daily",
        tone: "gold",
        interactiveType: "talent-slider",
        birthVal: "45/9 (72/9)",
        dailyVal: "45/9 (63/9)",
        sliderConfig: {
          leftLabel: "45/9 (72/9) · ROBERT DALE BECKER",
          rightLabel: "45/9 (63/9) · ROBERT D BECKER",
          ariaLabel: "Expression Preservation Spectrum Birth 72/9 to Daily 63/9",
          lowReadout: {
            en: "Birth 72/9 (Broad humanitarian strategist with DALE 13/4 grit)",
            vi: "Khai sinh 72/9 (Chiến lược gia nhân văn kèm độ tôi luyện DALE 13/4)"
          },
          midReadout: {
            en: "Unified 45/9 Core (Pragmatic, results-focused humanitarian leadership)",
            vi: "Lõi 45/9 Đồng Nhất (Lãnh đạo nhân văn thực tiễn, định hướng kết quả)"
          },
          highReadout: {
            en: "Daily 63/9 + Chaldean 45/9 Sceptre (Streamlined voice, zero 13/4 drag)",
            vi: "Hằng ngày 63/9 + Chaldean 45/9 Quyền Trượng (Tiếng nói thanh thoát, hết cản 13/4)"
          }
        },
        en: {
          kicker: "02 · Innate Toolkit · Preserved 45/9",
          title: "Expression (Destiny) Number",
          summary: 'Both birth (`33+4+8 = 45/9`, straight `72/9`) and daily (`33+4+8 = 45/9`, straight `63/9`) signatures preserve <button type="button" class="term-link" data-term="expression">Expression 45/9</button>—a “pragmatic, results-focused 9” uniting humanitarian breadth (`9`) with methodical craft (`4`) and agile curiosity (`5`). Dropping `DALE` sheds `13/4` intermediate drag and locks straight into Chaldean <strong>45/9 (“The Sceptre”)</strong>.',
          light: "Systems-scale judgment, broad-view statesmanship, results-driven generosity, and elevating standards across teams and ventures.",
          shadow: "Carrying heavy unspoken obligations for others or dispersing broad vision without anchoring one flagship vehicle at a time.",
          integration: "Channel 45/9 into executive advisory, deal-bridging, and mentoring where seasoned judgment—not manual grind—is the product."
        },
        vi: {
          kicker: "02 · Bộ Công Cụ Bẩm Sinh · Bảo Toàn 45/9",
          title: "Số Sứ Mệnh (45/9)",
          summary: 'Cả tên khai sinh (`33+4+8 = 45/9`, thẳng `72/9`) lẫn tên hằng ngày (`33+4+8 = 45/9`, thẳng `63/9`) đều giữ nguyên <button type="button" class="term-link" data-term="expression">Sứ Mệnh 45/9</button>—“số 9 thực tiễn trọng kết quả” kết hợp tầm nhìn nhân văn (`9`), kỷ luật (`4`) và trí tò mò (`5`). Bỏ `DALE` giúp gỡ lực cản `13/4` và khóa trùng khớp Chaldean <strong>45/9 (“Quyền Trượng”)</strong>.',
          light: "Tư duy ở tầm hệ thống, cốt cách dẫn dắt bao dung, rộng lượng mà thực tế và nâng chuẩn mực chung cho tổ chức lẫn cộng sự.",
          shadow: "Dễ âm thầm gánh vác kỳ vọng lớn cho người khác hoặc mở tầm nhìn quá rộng mà chưa neo gọn vào một cỗ xe chủ lực.",
          integration: "Đưa 45/9 vào cố vấn cấp cao, kết nối thương vụ và truyền nghề—nơi bản lĩnh thẩm định chứ không phải lao động tay chân tạo ra giá trị."
        }
      },
      {
        id: "soul-urge",
        auditId: "soul-birth",
        auditIdAlt: "soul-daily",
        tone: "jade",
        interactiveType: "vowel-highlight",
        birthVal: "18/9 (27/9)",
        dailyVal: "12/3 (21/3)",
        vowelStripLabel: {
          en: "Birth Vowels (O·E·A·E·E·E = 18/9) → Daily Vowels (O·E·E·E = 12/3 · 21/3):",
          vi: "Nguyên âm Khai sinh (O·E·A·E·E·E = 18/9) → Hằng ngày (O·E·E·E = 12/3 · 21/3):"
        },
        en: {
          kicker: "03 · Heart’s Desire · Major Shift 9 → 3",
          title: "Soul Urge Number",
          summary: 'Condensing `DALE` to `D` drops vowels `A(1)+E(5)=6`, shifting Robert’s <button type="button" class="term-link" data-term="soul-urge">Soul Urge</button> from weighty triple-9 idealism (<strong>18/9</strong> / `27/9`) to joyful, communicative <strong>12/3</strong> (straight <strong>21/3</strong>)—mirroring his active <strong>Harvest Period Cycle 21/3</strong> (`2024+`) digit for digit!',
          light: "Moral integrity and universal meaning (`18/9`) now liberated into storytelling, teaching, wit, visibility, and joyful creative voice (`12/3`).",
          shadow: "Under triple-9 birth heaviness, silently over-carrying burdens; under active `3`, scattering verbal sparkle across too many channels.",
          integration: "Let fulfillment flow through sharing earned wisdom aloud—essays, talks, advisory dialogues—rather than carrying responsibility in silence."
        },
        vi: {
          kicker: "03 · Khát Vọng Nội Tâm · Chuyển Dịch 9 → 3",
          title: "Số Linh Hồn",
          summary: 'Rút gọn `DALE` thành `D` bỏ hai nguyên âm `A(1)+E(5)=6`, chuyển <button type="button" class="term-link" data-term="soul-urge">Số Linh Hồn</button> từ cụm ba số 9 nặng gánh lý tưởng (<strong>18/9</strong> / `27/9`) sang <strong>12/3</strong> tươi sáng, giàu biểu đạt (cộng thẳng <strong>21/3</strong>)—trùng khớp tuyệt đối với <strong>Giai Đoạn Thu Hoạch 21/3</strong> (`từ 2024`)!',
          light: "Chính trực và khát vọng cống hiến (`18/9`) nay được giải phóng thành nghệ thuật kể chuyện, truyền dạy, dí dỏm và tiếng nói truyền cảm hứng (`12/3`).",
          shadow: "Ở nền khai sinh ba số 9 dễ ôm trách nhiệm trong im lặng; ở số `3` năng động cần tránh dàn trải ý tưởng sang quá nhiều kênh cùng lúc.",
          integration: "Hãy để niềm vui sống đến từ việc cất tiếng chia sẻ trí tuệ tích lũy—viết, diễn thuyết, cố vấn—thay vì gánh nặng âm thầm."
        }
      },
      {
        id: "personality",
        auditId: "personality-birth",
        auditIdAlt: "personality-daily",
        tone: "indigo",
        interactiveType: "resonance-link",
        birthVal: "36/9 (45/9)",
        dailyVal: "Master 33/6",
        resonanceStripText: {
          en: "Outer Upgrade: Cultivated Statesman (36/9) → Master Teacher & Steward Aura (33/6 · 42/6)",
          vi: "Nâng Tầm Diện Mạo: Chính Khách Đĩnh Đạc (36/9) → Hào Quang Bậc Thầy Cố Vấn (33/6 · 42/6)"
        },
        en: {
          kicker: "04 · Outer Persona · Master 33/6 Upgrade",
          title: "Personality Number",
          summary: 'Dropping consonant `L(3)` shifts his outer interface from dignified, slightly self-contained <strong>36/9</strong> (`45/9`) directly to <button type="button" class="term-link" data-term="master-numbers">Master 33/6</button> (`ROBERT 22 + D 4 + BECKER 7 = 33`; single-digit `15/6`, straight `42/6`)—locking step with <strong>Balance 15/6</strong> and active <strong>Fourth Pinnacle 6</strong>.',
          light: "Immediate room credibility, protective stewardship, warm mentor magnetism (`33/6`), and calm executive gravitas.",
          shadow: "Growing so accommodating or protective of others’ crises (`6` + Hidden Passion `2`) that his own flagship priority slides to second place.",
          integration: "Pair your unmistakable 33/6 trusted-counselor aura with protected morning solo blocks (`Lo Shu 11`) so warmth never erodes authorship."
        },
        vi: {
          kicker: "04 · Diện Mạo Bên Ngoài · Nâng Cấp Bậc Thầy 33/6",
          title: "Số Nhân Cách",
          summary: 'Bỏ phụ âm `L(3)` chuyển diện mạo từ vẻ điềm đạm có phần kín kẽ của <strong>36/9</strong> (`45/9`) thẳng lên <button type="button" class="term-link" data-term="master-numbers">Bậc Thầy 33/6</button> (`ROBERT 22 + D 4 + BECKER 7 = 33`; rút gọn `15/6`, thẳng `42/6`)—đồng bộ hoàn hảo với <strong>Số Cân Bằng 15/6</strong> và <strong>Đỉnh Cao 6</strong>.',
          light: "Tạo uy tín tin cậy ngay lập tức, phong thái người dẫn đường ấm áp (`33/6`), bản lĩnh bảo trợ và sự đĩnh đạc tự nhiên.",
          shadow: "Dễ trở nên quá chiều lòng hay lo liệu thay người khác (`6` + Đam mê ẩn `2`) khiến ưu tiên chiến lược của chính mình bị lùi lại.",
          integration: "Kết hợp hào quang cố vấn 33/6 cùng 90 phút đầu ngày dành riêng cho dự án cốt lõi (`Lo Shu 11`) để sự ấm áp luôn đi cùng tự chủ."
        }
      },
      {
        id: "birthday",
        auditId: "birthday-sun",
        tone: "gold",
        interactiveType: "pair-pill",
        birthVal: "17/8 Magi",
        dailyVal: "Sun 11/2",
        en: {
          kicker: "05 · Innate Executive Sub-Talent · Born 17th",
          title: "Birthday 17/8 (“Star of the Magi”) & Sun 11/2",
          summary: 'Born on the <strong>17th</strong>, Robert carries <button type="button" class="term-link" data-term="birthday">Birthday 17/8</button>—fusing `1` initiative, `7` penetration, and `8` material mastery to counterbalance Karmic Lesson `8`—paired with <button type="button" class="term-link" data-term="sun-attitude">Sun Attitude 11/2</button> (`3+8 = 11`, root `2`), granting sharp intuitive reading of people and timing.',
          light: "Sound financial instinct, executive judgment, enduring legacy ambition (`17/8`), softened by perceptive intuitive timing (`11/2`).",
          shadow: "Drifting into “benevolent dictator” control when stakes rise, or becoming overly dramatic about money and external status.",
          integration: "Practice Decoz’s 17/8 key—<em>success through detachment</em>: build boldly, delegate cleanly, and share credit and rewards generously."
        },
        vi: {
          kicker: "05 · Thiên Phú Điều Hành Bẩm Sinh · Sinh Ngày 17",
          title: "Ngày Sinh 17/8 (“Ngôi Sao Hiền Triết”) & Thái Độ 11/2",
          summary: 'Sinh ngày <strong>17</strong>, Robert sở hữu <button type="button" class="term-link" data-term="birthday">Ngày Sinh 17/8</button>—hợp nhất tiên phong (`1`), chiều sâu (`7`) và năng lực tài chính (`8`) để cân bằng Bài học `8`—đi cùng <button type="button" class="term-link" data-term="sun-attitude">Số Thái Độ 11/2</button> (`3+8 = 11`, gốc `2`) giúp đọc vị con người và thời điểm sắc sảo.',
          light: "Nhạy bén kinh doanh và tài chính, phán đoán độc lập, tầm nhìn để lại di sản (`17/8`), được làm mềm bởi trực giác tinh tế (`11/2`).",
          shadow: "Dễ rơi vào tâm thế “nhà lãnh đạo độc đoán thiện chí” khi áp lực cao, hoặc quá căng thẳng trước địa vị và kết quả vật chất.",
          integration: "Thực hành bí quyết 17/8 của Decoz—<em>thành công nhờ sự ung dung</em>: kiến tạo mạnh mẽ, ủy quyền gọn gàng và hào phóng chia sẻ thành quả."
        }
      },
      {
        id: "maturity",
        auditId: "maturity-birth",
        auditIdAlt: "maturity-daily",
        tone: "terracotta",
        interactiveType: "activated-meter",
        birthVal: "14/5",
        dailyVal: "Age 61+ Full Bloom",
        activationPct: 92,
        activationStripLeft: {
          en: "Midlife Ignition (Ages 35–50)",
          vi: "Khởi Kích Trung Niên (35–50)"
        },
        activationStripRight: {
          en: "Age 61+ · Peak 14/5 Flywheel",
          vi: "Tuổi 61+ · Đỉnh Cao 14/5"
        },
        en: {
          kicker: "06 · Active Mature Flywheel · LP 5 + Expr 9 = 14/5",
          title: "Maturity Number 14/5 (Anti-Retirement)",
          summary: 'Summing Life Path (`5`) + Expression (`9`) duplicates his exact natal compound: <button type="button" class="term-link" data-term="maturity">Maturity 14/5</button>. Past age 61, this energy is in full bloom—wired for intellectual renewal, geographic or commercial agility, and active contribution rather than passive slowing down.',
          light: "Contagious vitality, cultural relevance, fresh horizons, and fearless late-career reinvention backed by decades of earned wisdom.",
          shadow: "Over-extending commitments or neglecting physical conditioning while chasing exciting new frontiers.",
          integration: "Keep the body strong and flexible (`14/5` discipline) and focus every bold 2027–2029 pivot inside one disciplined structure."
        },
        vi: {
          kicker: "06 · Bánh Đà Trưởng Thành · ĐĐ 5 + SM 9 = 14/5",
          title: "Số Trưởng Thành 14/5 (Không Nghỉ Hưu Thụ Động)",
          summary: 'Cộng Đường Đời (`5`) + Sứ Mệnh (`9`) tái hiện đúng hợp số gốc: <button type="button" class="term-link" data-term="maturity">Trưởng Thành 14/5</button>. Sau tuổi 61, nguồn lực này đang nở rộ toàn phần—sinh ra cho sự đổi mới trí tuệ, mở rộng chân trời và đóng góp sôi nổi thay vì thu mình lại.',
          light: "Năng lượng lan tỏa mạnh mẽ, tư duy luôn cập nhật, mở rộng địa bàn và bản lĩnh tái định vị sự nghiệp trên nền kinh nghiệm dày dặn.",
          shadow: "Ôm đồm quá nhiều cam kết mới hoặc xem nhẹ việc rèn luyện thể lực khi mải mê chinh phục chân trời mới.",
          integration: "Duy trì thể chất dẻo dai (`kỷ luật 14/5`) và dồn mọi cú xoay trục 2027–2029 vào một cấu trúc tập trung duy nhất."
        }
      }
    ],
    deepName: {
      subtitle: {
        en: "Click any letter tile to inspect its Pythagorean, Chaldean, Plane & Mode signature—and audit every delta from ROBERT DALE BECKER (16) to ROBERT D BECKER (13).",
        vi: "Nhấn từng ô chữ cái để xem giá trị Pythagoras, Chaldean, Mặt phẳng & Hành vi—và kiểm chứng mọi thay đổi từ ROBERT DALE BECKER (16) sang ROBERT D BECKER (13)."
      },
      divergentFilterLabel: {
        en: "Chaldean Divergences (O·R·T · 5 Tiles)",
        vi: "Chữ Khác Chaldean (O·R·T · 5 Ô)"
      },
      birthRowSummary: {
        en: "16 letters (6V · 10C · No Y)",
        vi: "16 chữ cái (6 NÂ · 10 PÂ · Không có Y)"
      },
      birthRowBadge: "Expr 45/9 · SU 18/9 · Pers 36/9",
      dailyRowSummary: {
        en: "13 letters (4V · 9C · Drops A·L·E = 9)",
        vi: "13 chữ cái (4 NÂ · 9 PÂ · Bỏ A·L·E = 9)"
      },
      dailyRowBadge: "Expr 45/9 · SU 12/3 · Pers 33/6 ★",
      inclusionMetaLine: {
        en: "Birth HP: 2 & 5 (4×) → Daily Sole HP: 2 (4×) · Daily Lessons: 1, 7, 8 · Subconscious Self: 7 → 6",
        vi: "Đam mê Khai sinh: 2 & 5 (4×) → Hằng ngày: Duy nhất 2 (4×) · Bài học: 1, 7, 8 · Tiềm thức: 7 → 6"
      },
      inclusionLegendBirth: {
        en: "Birth (16 · HP 2 & 5)",
        vi: "Khai sinh (16 · ĐM 2, 5)"
      },
      inclusionLegendDaily: {
        en: "Daily (13 · Sole HP 2)",
        vi: "Hằng ngày (13 · ĐM 2)"
      },
      planesTakeaway: {
        en: "Emotional Plane leads both signatures (43.8% → 53.8%, sum 39/3), followed by Physical Plane (31.3% → 30.8%, 24/6 → 19/1) and Intuitive Plane (12.5% → 15.4%, sum 5). Dropping A and L removes both Mental Plane letters (12.5% → 0.0%)—reinforcing why written Bridge-4 checklists and NE Fu Wei study rituals sharpen his naturally warm, heart-and-action-led Creative mode (56.3% → 53.8%)!",
        vi: "Mặt phẳng Cảm xúc dẫn đầu ở cả hai tên (43,8% → 53,8%, tổng 39/3), kế đến là Thể chất (31,3% → 30,8%, 24/6 → 19/1) và Trực giác (12,5% → 15,4%, tổng 5). Bỏ A và L rút hết 2 chữ Trí tuệ (12,5% → 0,0%)—lý giải vì sao checklist Cầu nối 4 và góc nghiên cứu Đông Bắc (Phục Vị) cực kỳ quan trọng để neo vững chế độ Sáng tạo (56,3% → 53,8%) đầy nhiệt huyết!"
      },
      karmicLessonsHeading: {
        en: "Karmic Lessons (7, 8 → Daily 1, 7, 8) — Compensation & Blind-Spot Audit",
        vi: "Bài Học Nghiệp Quả (7, 8 → Hằng Ngày 1, 7, 8) — Bù Đắp & Điểm Mù"
      },
      baseline: { 1: 2, 2: 1, 3: 1, 4: 1, 5: 2, 6: 1, 7: 1, 8: 1, 9: 2 },
      birthInclusion: { 1: 1, 2: 4, 3: 2, 4: 1, 5: 4, 6: 1, 7: 0, 8: 0, 9: 3 },
      dailyInclusion: { 1: 0, 2: 4, 3: 1, 4: 1, 5: 3, 6: 1, 7: 0, 8: 0, 9: 3 },
      birthHiddenPassion: [2, 5],
      dailyHiddenPassion: [2],
      birthElevated: [2, 3, 5, 9],
      dailyElevated: [2, 5, 9],
      karmicLessons: [
        {
          digit: 7,
          en: {
            title: "Lesson 7 · Deep Quiet Research Over Surface Speed",
            desc: "Absent across both names (0×) and absent from his Pythagorean core—challenging Robert to resist skimming surfaces in kinetic 5 motion and honor quiet, unhurried due diligence before committing.",
            comp: "Directly supported by natal Lo Shu 7, Birth Subconscious Self 7, BECKER Consonants 16/7 & Ages 62–63 Essence 16/7"
          },
          vi: {
            title: "Bài học 7 · Chiều Sâu Tĩnh Lặng Thay Vì Lướt Nhanh",
            desc: "Vắng mặt ở cả hai tên (0×) và không nằm trong lõi Pythagoras—thử thách Robert không để tốc độ số 5 khiến mình lướt qua bề mặt mà cần ưu tiên tĩnh tâm thẩm định sâu trước khi chốt.",
            comp: "Được nâng đỡ bởi số 7 bẩm sinh trên Lo Shu, Tiềm thức khai sinh 7, Phụ âm BECKER 16/7 & Tinh Chất 16/7 (Tuổi 62–63)"
          }
        },
        {
          digit: 8,
          en: {
            title: "Lesson 8 · Disciplined Material & Cash-Flow Stewardship",
            desc: "Zero 8 letters in both names (0×) and empty in the base Lo Shu grid—rewarding clean monthly financial tracking, firm boundaries, and structured asset compounding.",
            comp: "Decisively counterbalanced by Birthday 17/8 (Star of the Magi), Kua 8 Gen Mountain, BECKER total 26/8 & Productive Period 17/8"
          },
          vi: {
            title: "Bài học 8 · Quản Trị Tài Chính & Ranh Giới Vật Chất",
            desc: "Không có chữ số 8 ở cả hai tên (0×) và trống ở lưới Lo Shu gốc—khuyến khích theo dõi dòng tiền định kỳ gọn gàng, đặt ranh giới rõ và tích lũy tài sản bền vững.",
            comp: "Được bù đắp rất mạnh bởi Ngày Sinh 17/8 (Ngôi Sao Hiền Triết), Kua 8 Quẻ Cấn, họ BECKER 26/8 & Giai đoạn Kiến tạo 17/8"
          }
        },
        {
          digit: 1,
          en: {
            title: "Daily Lesson 1 · Protecting Solo Authorship (Drops A)",
            desc: "Condensing DALE → D removes his sole A(1), adding 1 as an active daily lesson alongside strong 2 (HP) and 6 (Pers/Bal/Pin 4). Guard against over-accommodating others’ agendas before your own flagship priority.",
            comp: "Effortlessly counterbalanced by natal Lo Shu double-11 (articulate independence), Birthday 17/8 & protected 90-minute morning solo blocks"
          },
          vi: {
            title: "Bài học Hằng Ngày 1 · Bảo Vệ Quyền Chủ Đạo (Bỏ A)",
            desc: "Rút gọn DALE → D bỏ chữ A(1) duy nhất, thêm bài học số 1 bên cạnh số 2 (Đam mê) và số 6 (Nhân cách/Đỉnh 4) rất mạnh. Tránh quá chiều theo lịch người khác mà chậm đẩy dự án mũi nhọn của mình.",
            comp: "Cân bằng tự nhiên bằng cặp 11 trên Lo Shu (độc lập hoạt ngôn), Ngày Sinh 17/8 & khung 90 phút đầu ngày dành riêng cho việc cốt lõi"
          }
        }
      ],
      planes: [
        { key: "emotional", labelEn: "Emotional (Lead)", labelVi: "Cảm xúc (Chủ đạo)", birthPct: 43.8, birthSum: "39/3", birthCount: 7, dailyPct: 53.8, dailySum: "39/3", dailyCount: 7, color: "terracotta" },
        { key: "physical", labelEn: "Physical (Strong)", labelVi: "Thể chất (Mạnh)", birthPct: 31.3, birthSum: "24/6", birthCount: 5, dailyPct: 30.8, dailySum: "19/1", dailyCount: 4, color: "jade" },
        { key: "intuitive", labelEn: "Intuitive (Poised)", labelVi: "Trực giác (Sắc)", birthPct: 12.5, birthSum: "5", birthCount: 2, dailyPct: 15.4, dailySum: "5", dailyCount: 2, color: "gold" },
        { key: "mental", labelEn: "Mental (12.5% → 0%)", labelVi: "Trí tuệ (12,5% → 0%)", birthPct: 12.5, birthSum: "4", birthCount: 2, dailyPct: 0, dailySum: "0", dailyCount: 0, color: "indigo" }
      ],
      modes: [
        { key: "creative", labelEn: "Creative (Initiating)", labelVi: "Sáng tạo (Khởi xướng)", birthPct: 56.3, birthSum: "50/5", birthCount: 9, dailyPct: 53.8, dailySum: "44/8", dailyCount: 7, color: "jade" },
        { key: "vacillating", labelEn: "Vacillating (Adaptable)", labelVi: "Dao động (Linh hoạt)", birthPct: 25.0, birthSum: "9", birthCount: 4, dailyPct: 23.1, dailySum: "6", dailyCount: 3, color: "indigo" },
        { key: "grounded", labelEn: "Grounded (Steady)", labelVi: "Vững chãi (Kiên định)", birthPct: 18.8, birthSum: "13/4", birthCount: 3, dailyPct: 23.1, dailySum: "13/4", dailyCount: 3, color: "terracotta" }
      ],
      culturalLenses: {
        cultural: {
          labelEn: "First Name Core: ROBERT (Master 11V · 22C · 33 All)",
          labelVi: "Lõi Tên Chính: ROBERT (Bậc Thầy 11 NÂ · 22 PÂ · 33 Tổng)",
          btnEn: "First Name: ROBERT",
          btnVi: "Tên Chính: ROBERT",
          targetName: "birth",
          specialPositions: [1, 2, 6],
          cornerstone: "R (9)",
          firstVowel: "O (6)",
          capstone: "T (2)",
          en: "Few given names match the symmetry of <strong>ROBERT</strong>: vowels `O(6)+E(5)` = <strong>Master 11</strong>, consonants `R(9)+B(2)+R(9)+T(2)` = <strong>Master 22</strong>, and total = <strong>Master 33</strong> (`11+22`). <strong>Cornerstone R (9)</strong> launches with intense drive and generosity; <strong>First Vowel O (6)</strong> anchors principled moral boundaries; and <strong>Capstone T (2)</strong> moves briskly—calling for conscious pauses to close loose ends cleanly.",
          vi: "Rất hiếm tên chính nào cân đối hình học như <strong>ROBERT</strong>: nguyên âm `O(6)+E(5)` = <strong>Bậc Thầy 11</strong>, phụ âm `R(9)+B(2)+R(9)+T(2)` = <strong>Bậc Thầy 22</strong>, tổng = <strong>Bậc Thầy 33</strong> (`11+22`). <strong>Chữ đầu R (9)</strong> khởi sự mạnh mẽ, hào phóng; <strong>Nguyên âm đầu O (6)</strong> giữ cốt cách đạo đức vững vàng; <strong>Chữ cuối T (2)</strong> hành động nhanh—chỉ cần chủ động dừng nhẹ để khóa gọn đầu việc."
        },
        literal: {
          labelEn: "Full Birth Blueprint: ROBERT DALE BECKER (16 Letters)",
          labelVi: "Họ Tên Khai Sinh: ROBERT DALE BECKER (16 Chữ)",
          btnEn: "Birth: DALE (13/4)",
          btnVi: "Khai sinh: DALE (13/4)",
          targetName: "birth",
          specialPositions: [1, 2, 7, 8, 9, 10, 16],
          cornerstone: "R (9)",
          firstVowel: "O (6)",
          capstone: "T (2) / R (9)",
          en: "Full birth name <strong>ROBERT DALE BECKER</strong> creates a heavyweight triple-9 core (`Expr 45/9 · SU 18/9 · Pers 36/9`) with middle name <strong>DALE</strong> carrying <strong>13/4</strong> friction and surname <strong>BECKER</strong> (`26/8`, Consonants `16/7`) closing on relentless <strong>R (9)</strong>—meaning once his public surname is attached to a commitment, formidable work ethic carries it across the finish line.",
          vi: "Họ tên khai sinh <strong>ROBERT DALE BECKER</strong> tạo lõi ba số 9 nặng ký (`SM 45/9 · LH 18/9 · NC 36/9`), tên đệm <strong>DALE</strong> mang ma sát <strong>13/4</strong>, còn họ <strong>BECKER</strong> (`26/8`, Phụ âm `16/7`) khép lại bằng chữ <strong>R (9)</strong> bền bỉ—nghĩa là hễ đã gắn danh dự họ BECKER vào một cam kết, nội lực kiên cường sẽ đưa nó về đích."
        },
        daily: {
          labelEn: "Daily Operating Signature: ROBERT D BECKER (13 Letters)",
          labelVi: "Chữ Ký Hằng Ngày: ROBERT D BECKER (13 Chữ)",
          btnEn: "Daily: D (4) · 33/6",
          btnVi: "Hằng ngày: D (4) · 33/6",
          targetName: "daily",
          specialPositions: [1, 2, 6, 7, 13],
          cornerstone: "R (9)",
          firstVowel: "O (6)",
          capstone: "T (2) / R (9)",
          en: "Condensing <strong>DALE → D (4)</strong> drops `A(1)+L(3)+E(5) = 9`, preserving <strong>45/9</strong> Expression while unlocking the classical <strong>3–6–9 harmonic triad</strong> (`Soul Urge 12/3 · Master 33/6 Personality · Expression 45/9`) and locking Chaldean <strong>45/9 (“The Sceptre”)</strong>. Keep spelling uniform (`Robert D. Becker` / `ROBERT D BECKER`) across all professional assets.",
          vi: "Tinh gọn <strong>DALE → D (4)</strong> bớt đúng `A(1)+L(3)+E(5) = 9`, bảo toàn Sứ Mệnh <strong>45/9</strong> đồng thời mở khóa <strong>tam giác hài hòa 3–6–9</strong> (`Linh Hồn 12/3 · Nhân Cách 33/6 · Sứ Mệnh 45/9`) và chốt Chaldean <strong>45/9 (“Quyền Trượng”)</strong>. Hãy dùng nhất quán trên mọi hồ sơ, chữ ký email và danh thiếp."
        }
      },
      subCards: [
        {
          id: "bridges",
          auditId: "bridges-audit",
          en: {
            kicker: "Inner Harmonizers · Decoz Bridges",
            title: "Bridges: LP–Expr (4) · SU–Pers (0 → Daily 3)",
            body: '<button type="button" class="term-link" data-term="bridges">LP–Expression Bridge 4</button> (`|9−5|`) is the master key across both names: written systems, fixed routines, and methodical follow-through turn `5` agility into lasting `9` legacy. Meanwhile, shifting to `ROBERT D BECKER` opens <strong>SU–Personality Bridge 3</strong> (`|6−3|`, up from `0`)—making storytelling, teaching, and visible voice the exact bridge uniting his `3` heart and `33/6` mentor aura.'
          },
          vi: {
            kicker: "Nhịp Cầu Dung Hòa · Chỉ Số Cầu Nối",
            title: "Cầu Nối: ĐĐ–SM (4) · LH–NC (0 → Hằng Ngày 3)",
            body: '<button type="button" class="term-link" data-term="bridges">Cầu Nối Đường Đời–Sứ Mệnh 4</button> (`|9−5|`) là chìa khóa chung của cả hai tên: hệ thống viết ra giấy, nhịp sinh hoạt cố định và kỷ luật hoàn tất sẽ chuyển hóa sự linh hoạt số `5` thành di sản số `9`. Đổi sang `ROBERT D BECKER` mở ra <strong>Cầu Nối Linh Hồn–Nhân Cách 3</strong> (`|6−3|`, thay vì `0`)—đưa diễn đạt, giảng dạy và hiện diện công khai thành nhịp cầu hòa điệu trái tim số `3` với hào quang `33/6`.'
          }
        },
        {
          id: "balance",
          auditId: "balance-rt",
          en: {
            kicker: "Stress-Response Anchor · Initials R-D-B",
            title: "Balance Number 15/6 (Calm Steward Under Pressure)",
            body: 'Identical across both names, <button type="button" class="term-link" data-term="balance">Balance 15/6</button> (`R9+D4+B2`) stabilizes acute tension through calm human ownership, eloquent mediation (`15`), and principled care—keeping double-`5` from bolting and natal `7` from over-detaching. Watch only against over-functioning by absorbing others’ emergencies at the expense of your own reserves.'
          },
          vi: {
            kicker: "La Bàn Ứng Biến · Chữ Đầu R-D-B",
            title: "Số Cân Bằng 15/6 (Người Điều Hòa Điềm Tĩnh)",
            body: 'Giữ nguyên ở cả hai tên, <button type="button" class="term-link" data-term="balance">Số Cân Bằng 15/6</button> (`R9+D4+B2`) giúp Robert hóa giải khủng hoảng bằng sự bình tĩnh nhận trách nhiệm, khả năng thuyết phục ấm áp (`15`) và cái nhìn thấu tình đạt lý—giữ bộ đôi `5` khỏi nóng vội rút lui. Chỉ cần tránh ôm luôn việc khẩn cấp của người khác làm cạn nguồn lực bản thân.'
          }
        },
        {
          id: "rational-thought",
          auditId: "balance-rt",
          en: {
            kicker: "Cognitive Architecture · ROBERT (33/6) + Day 17 (8)",
            title: "Rational Thought 5 (Lateral Fox-Like Strategist)",
            body: 'Every variant (`6+8=14/5`, `33+17=50/5`, `33+8=41/5`) resolves to <button type="button" class="term-link" data-term="rational-thought">Rational Thought 5</button>—which Decoz describes as having “the cunning of a fox”: fast, unconventional, and skilled at finding angles linear planners miss. Anchor this swift intellect with concise written decision memos (`Bridge 4`) so debate never outruns dull operational verification.'
          },
          vi: {
            kicker: "Cấu Trúc Tư Duy · ROBERT (33/6) + Ngày 17 (8)",
            title: "Tư Duy Lý Trí 5 (Chiến Lược Gia Đa Chiều Nhanh Nhạy)",
            body: 'Mọi phép kiểm chứng (`6+8=14/5`, `33+17=50/5`, `33+8=41/5`) đều cho ra <button type="button" class="term-link" data-term="rational-thought">Tư Duy Lý Trí 5</button>—được Decoz ví như “sự tinh anh của cáo”: sắc bén dưới áp lực, dám thử góc nhìn phi tuyến và xoay xở cực tốt trong tình huống hẹp. Neo trí tuệ nhanh nhạy này bằng bản ghi nhớ quyết định ngắn (`Cầu nối 4`) để không bỏ sót chi tiết vận hành.'
          }
        },
        {
          id: "subconscious-self",
          auditId: "inclusion-audit",
          en: {
            kicker: "Crisis Reflex Shift · Birth 7 → Daily 6",
            title: "Subconscious Self: 7 (Analyst) → 6 (Protective Guardian)",
            body: 'Under `ROBERT DALE BECKER` (`9 − 2`), <button type="button" class="term-link" data-term="subconscious-self">Subconscious Self 7</button> steps back coolly to diagnose root mechanics privately before speaking. Under `ROBERT D BECKER` (`9 − 3`), the active crisis reflex warms to <strong>6</strong>—steadying the room, rallying trusted allies, and taking protective stewardship in lockstep with Balance `15/6` and Fourth Pinnacle `6`.'
          },
          vi: {
            kicker: "Chuyển Dịch Phản Xạ Khủng Hoảng · Khai Sinh 7 → Hằng Ngày 6",
            title: "Số Tiềm Thức: 7 (Phân Tích) → 6 (Người Che Chở Vững Vàng)",
            body: 'Ở tên khai sinh (`9 − 2`), <button type="button" class="term-link" data-term="subconscious-self">Số Tiềm Thức 7</button> phản xạ bằng cách lùi lại quan sát lạnh lùng để phân tích gốc rễ trước khi lên tiếng. Ở tên hằng ngày (`9 − 3`), phản xạ làm ấm lên thành <strong>6</strong>—trấn an tập thể, quy tụ đồng minh tin cậy và đứng ra bảo trợ, đồng nhịp hoàn toàn với Cân Bằng `15/6` và Đỉnh Cao `6`.'
          }
        }
      ]
    },
    grid: {
      subtitle: {
        en: "Phillips 3×3 (1965-03-17) · Three Complete Natal Arrows (3–6–9, 1–5–9, 3–5–7) & Zero Empty Arrows · Plus Lo Shu Central Cross & Male Kua 8 Gen Mountain (West Group).",
        vi: "Lưới Phillips 3×3 (17/03/1965) · Ba Mũi Tên Bẩm Sinh Đầy Đủ (3–6–9, 1–5–9, 3–5–7) & Không Có Mũi Tên Trống · Đối Chiếu Lo Shu & Nam Kua 8 Quẻ Cấn (Tây Tứ Mệnh)."
      },
      svgFooter: {
        en: "Tap any cell to inspect · 7 natal digits (no zeros)",
        vi: "Nhấn từng ô để xem · 7 chữ số ngày sinh (không số 0)"
      },
      arrowsCardHeading: {
        en: "Arrows of Individuality & Lo Shu / Kua 8 Alignment",
        vi: "Các Mũi Tên Cá Tính & Phong Thủy Lo Shu / Kua 8"
      },
      arrowsAbsenceBadge: {
        en: "0 Absence Arrows · Kua 8 (West)",
        vi: "0 Mũi Tên Trống · Kua 8 (Tây)"
      },
      loadGaugeHeading: {
        en: "Grid Load Relief Gauge (ROBERT DALE BECKER → ROBERT D BECKER)",
        vi: "Thước Giảm Tải Năng Lượng (ROBERT DALE BECKER → ROBERT D BECKER)"
      },
      loadGaugeSummary: {
        en: "Overlaying his full birth name fills missing cells 2 and 4 (unlocking Planner 1–2–3, Practicality 1–4–7, and Willpower 4–5–6) while pushing digit 5 to 5×. Condensing DALE → D keeps all six arrows intact while relieving 5 (5×→4×), 3 (3×→2×), and 1 (3×→2×).",
        vi: "Chồng tên khai sinh lấp đầy ô 2 và 4 (mở khóa Mũi tên Kế hoạch 1–2–3, Thực tiễn 1–4–7 và Ý chí 4–5–6) nhưng đẩy ô 5 lên 5×. Rút gọn DALE → D vẫn giữ nguyên cả sáu mũi tên đồng thời giảm tải ô 5 (5×→4×), ô 3 (3×→2×) và ô 1 (3×→2×)."
      },
      loadReliefMetrics: [
        {
          label: { en: "Digit 5 Load (Kinetic Restlessness)", vi: "Cường độ số 5 (Nhịp Biến Động)" },
          fromCount: 5,
          toCount: 4,
          maxCount: 6,
          readout: { en: "5× → 4× (Steadier)", vi: "5× → 4× (Vững hơn)" },
          fromTone: "terracotta",
          toTone: "jade"
        },
        {
          label: { en: "Digit 3 Load (Creative Scatter)", vi: "Cường độ số 3 (Phân Tán Ý Tưởng)" },
          fromCount: 3,
          toCount: 2,
          maxCount: 6,
          readout: { en: "3× → 2× (Crisper)", vi: "3× → 2× (Sắc gọn)" },
          fromTone: "gold",
          toTone: "jade"
        },
        {
          label: { en: "Digit 1 Load (Solo Friction)", vi: "Cường độ số 1 (Căng Thẳng Cá Nhân)" },
          fromCount: 3,
          toCount: 2,
          maxCount: 6,
          readout: { en: "3× → 2× (Pure 11)", vi: "3× → 2× (Đẹp 11)" },
          fromTone: "gold",
          toTone: "jade"
        }
      ],
      cells: {
        1: {
          natal: 2,
          birthAdded: 1,
          dailyAdded: 0,
          plane: "Practical",
          en: { title: "Digit 1 · Balanced Double-11 Articulate Authority", natalDesc: "Double 1 (11 — 2×) sits at the classical optimum: articulate oral communication, poised independence, and grounded self-direction—anchored in both the 1–5–9 Determination Arrow and Lo Shu 9–5–1 Will Plane.", overlayDesc: "Birth name adds A (+1 → 3×); daily ROBERT D BECKER preserves the pristine natal 11 balance (2×), counterbalancing Daily Karmic Lesson 1." },
          vi: { title: "Số 1 · Cặp Đôi 11 Hoạt Ngôn & Độc Lập Cân Bằng", natalDesc: "Hai số 1 (11 — 2×) là điểm cân bằng vàng: giao tiếp mạch lạc, tự chủ vững vàng và bản lĩnh rõ ràng—neo trọn trong Mũi tên Quyết tâm 1–5–9 lẫn Trục Ý chí 9–5–1.", overlayDesc: "Tên khai sinh thêm A (+1 → 3×); tên hằng ngày giữ nguyên cặp 11 bẩm sinh (2×) rất đẹp, bù đắp tự nhiên cho Bài học số 1 hằng ngày." }
        },
        2: {
          natal: 0,
          birthAdded: 4,
          dailyAdded: 4,
          plane: "Emotional",
          en: { title: "Digit 2 · Unlocked Diplomacy & Hidden Passion Anchor", natalDesc: "Absent in raw birthdate digits (0×) and empty in Southwest Lo Shu (Earth)—inviting deliberate 3-second pauses and diplomatic listening before replying.", overlayDesc: "Both ROBERT DALE BECKER and ROBERT D BECKER add B, T, B, K (+4 → 4×), elevating 2 to his sole daily Hidden Passion and unlocking the 1–2–3 Planner Arrow." },
          vi: { title: "Số 2 · Ngoại Giao & Đam Mê Ẩn Giấu Từ Tên Gọi", natalDesc: "Khuyết trên chữ số ngày sinh (0×) và trống tại cung Tây Nam Lo Shu (Thổ)—nhắc nhở thực hành khoảng dừng 3 giây lắng nghe tinh tế trước khi phản hồi.", overlayDesc: "Cả hai tên đều bổ sung B, T, B, K (+4 → 4×), đưa số 2 lên thành Đam mê Ẩn giấu duy nhất ở tên hằng ngày và mở Mũi tên Kế hoạch 1–2–3." }
        },
        3: {
          natal: 1,
          birthAdded: 2,
          dailyAdded: 1,
          plane: "Mental",
          en: { title: "Digit 3 · Creative Ideation & Buoyancy", natalDesc: "Single 3 (1×) anchors his complete 3–6–9 Intellect and 3–5–7 Spirituality/Emotional Balance Arrows—supplying buoyant conceptual clarity and verbal wit.", overlayDesc: "Birth name adds L, C (+2 → 3×); daily ROBERT D BECKER trims L (+1 → 2×), refining creative output to match Daily Soul Urge 12/3 and Harvest 21/3." },
          vi: { title: "Số 3 · Tư Duy Sáng Tạo & Sự Nhanh Nhạy", natalDesc: "Một số 3 (1×) giữ vai trò trụ cột cho cả Mũi tên Trí tuệ 3–6–9 lẫn Cân bằng Cảm xúc 3–5–7—mang lại sự minh mẫn, lạc quan và duyên ăn nói.", overlayDesc: "Tên khai sinh thêm L, C (+2 → 3×); tên hằng ngày bỏ L (+1 → 2×), giúp tiếng nói sáng tạo gọn sắc hơn và đồng nhịp Linh Hồn 12/3 – Thu hoạch 21/3." }
        },
        4: {
          natal: 0,
          birthAdded: 1,
          dailyAdded: 1,
          plane: "Practical",
          en: { title: "Digit 4 · The Unlocking Key (One Digit From Golden Raj Yog)", natalDesc: "Absent in raw birthdate digits (0×) and empty in Southeast Lo Shu—one digit shy of completing Golden Raj Yog (4–5–6). Directly bridged by Bridge 4 and 2027 Personal Year 13/4.", overlayDesc: "Both names add D (+1 → 1×), unlocking Practicality (1–4–7) and Willpower (4–5–6)—while dropping DALE releases 13/4 drag and preserves clean 4 structure." },
          vi: { title: "Số 4 · Chìa Khóa Mở Mạch Thịnh Vượng (Thiếu 1 Bước Đến 4–5–6)", natalDesc: "Khuyết ở ngày sinh (0×) và trống cung Đông Nam Lo Shu—chỉ thiếu đúng 1 chữ số để khép kín trục Hoàng Kim 4–5–6. Được nối trực tiếp bằng Cầu nối 4 và Năm CN 2027 (13/4).", overlayDesc: "Cả hai tên đều thêm D (+1 → 1×), mở khóa Thực tiễn (1–4–7) và Ý chí (4–5–6)—riêng rút gọn DALE→D giữ vững nền 4 sạch gọn mà gỡ lực cản 13/4." }
        },
        5: {
          natal: 1,
          birthAdded: 4,
          dailyAdded: 3,
          plane: "Emotional",
          en: { title: "Digit 5 · Centered Hub of the Cross", natalDesc: "Single 5 (1×) sits at the exact center—enabling both 1–5–9 Determination and 3–5–7 Emotional Balance, reinforced to 55* under Life Path 14/5.", overlayDesc: "Birth name adds four E’s (+4 → 5× restless overload); daily ROBERT D BECKER drops one E (+3 → 4×), stabilizing momentum ahead of 2028 PY 14/5." },
          vi: { title: "Số 5 · Trục Tâm Chữ Thập Năng Lượng", natalDesc: "Một số 5 (1×) tọa ngay chính tâm—kích hoạt đồng thời Mũi tên Quyết tâm 1–5–9 và Cảm xúc 3–5–7, được nhân đôi thành 55* qua Đường Đời 14/5.", overlayDesc: "Tên khai sinh thêm bốn chữ E (+4 → 5× dễ bồn chồn); tên hằng ngày giảm một chữ E (+3 → 4×), giữ nhịp ổn định trước năm bứt tốc 2028 (14/5)." }
        },
        6: {
          natal: 1,
          birthAdded: 1,
          dailyAdded: 1,
          plane: "Mental",
          en: { title: "Digit 6 · Steward & Mentor Anchor", natalDesc: "Single 6 (1×) anchors his natal 3–6–9 Intellect Arrow and echoes Northwest Metal stewardship, active Fourth Pinnacle 6, and Balance 15/6.", overlayDesc: "Both names supply First Vowel O (+1 → 2×), reinforcing principled moral boundaries and mentor-grade reliability (Daily Personality 33/6)." },
          vi: { title: "Số 6 · Điểm Neo Bảo Trợ & Cố Vấn", natalDesc: "Một số 6 (1×) khóa chặt Mũi tên Trí tuệ 3–6–9 bẩm sinh và cộng hưởng cùng cung Tây Bắc (Kim), Đỉnh Cao 6 và Số Cân Bằng 15/6.", overlayDesc: "Cả hai tên đều thêm Nguyên âm đầu O (+1 → 2×), củng cố chuẩn mực đạo đức vững vàng và độ tin cậy bậc thầy (Nhân Cách 33/6)." }
        },
        7: {
          natal: 1,
          birthAdded: 0,
          dailyAdded: 0,
          plane: "Practical",
          en: { title: "Digit 7 · Natal Reflective Discernment", natalDesc: "Single 7 (1×) from birth day 17 completes the 3–5–7 Arrow and softens Pythagorean Karmic Lesson 7—granting quiet analytical resilience earned through real experience.", overlayDesc: "Zero 7 letters appear in either name (stays 1×)—making deliberate quiet audits (2027–2029 Essence 16/7) his sharpest wisdom edge." },
          vi: { title: "Số 7 · Minh Triết Chiêm Nghiệm Bẩm Sinh", natalDesc: "Một số 7 (1×) từ ngày sinh 17 khép kín Mũi tên 3–5–7 và làm dịu Bài học Nghiệp quả 7—ban tặng chiều sâu phân tích được tôi luyện qua trải nghiệm.", overlayDesc: "Cả hai tên không có chữ số 7 (giữ nguyên 1×)—khiến các nhịp tĩnh lặng rà soát (Tinh Chất 16/7 giai đoạn 2027–2029) trở thành lợi thế lớn nhất." }
        },
        8: {
          natal: 0,
          birthAdded: 0,
          dailyAdded: 0,
          plane: "Emotional",
          en: { title: "Digit 8 · Empty in Grid (0×) · Balanced by 17/8 & Kua 8", natalDesc: "Absent in raw birthdate digits (17/3/1965 → 0×) and absent from both names (Karmic Lesson 8), so cell 8 stays empty on the Pythagorean 3×3 Grid.", overlayDesc: "Still 0× with either name overlay—yet strongly compensated externally by Birthday 17/8 (1+7=8), surname BECKER (26/8), and Male Kua 8 (shown as 8* in the Lo Shu Overlay below)." },
          vi: { title: "Số 8 · Trống Trên Lưới (0×) · Bù Bởi 17/8 & Kua 8", natalDesc: "Vắng mặt ở các chữ số ngày sinh rời (17/3/1965 → 0×) và cả hai tên (Bài học 8), nên ô số 8 luôn trống trên Biểu đồ Pythagoras 3×3.", overlayDesc: "Vẫn là 0× khi chồng cả hai tên—nhưng được bù đắp mạnh từ bên ngoài bởi Ngày Sinh 17/8 (1+7=8), họ BECKER (26/8) và Nam Kua 8 (ký hiệu 8* ở Lớp phủ Lo Shu bên dưới)." }
        },
        9: {
          natal: 1,
          birthAdded: 3,
          dailyAdded: 3,
          plane: "Mental",
          en: { title: "Digit 9 · Humanitarian Vision & Finisher Drive", natalDesc: "Single 9 (1×) crowns both the 3–6–9 Intellect and 1–5–9 Determination Arrows—bringing high-altitude perspective and dignified humanitarian reach.", overlayDesc: "Three R’s (+3 → 4×) supply Cornerstone & full-name Capstone stamina—channel into broad Expression 45/9 impact without over-carrying minor battles." },
          vi: { title: "Số 9 · Tầm Nhìn Nhân Văn & Nội Lực Về Đích", natalDesc: "Một số 9 (1×) đứng đỉnh cả Mũi tên Trí tuệ 3–6–9 lẫn Quyết tâm 1–5–9—mang lại tầm nhìn bao quát và giá trị phụng sự cao đẹp.", overlayDesc: "Ba chữ R (+3 → 4×) tiếp sức cho cả Chữ đầu lẫn Chữ cuối họ tên—hãy hướng vào tầm ảnh hưởng Sứ Mệnh 45/9 thay vì ôm những tranh chấp nhỏ." }
        }
      },
      arrows: [
        {
          id: "3-6-9",
          cells: [3, 6, 9],
          alwaysActive: true,
          tone: "gold",
          en: { name: "Arrow of the Intellect (Natal 3–6–9)", desc: "Natal Strength (3, 6, 9): Sharp conceptual memory, strategic synthesis, and natural leadership across big-picture advisory domains." },
          vi: { name: "Mũi Tên Trí Tuệ (Bẩm Sinh 3–6–9)", desc: "Sức mạnh bẩm sinh (3, 6, 9): Trí nhớ chiến lược sắc bén, năng lực tổng hợp hệ thống và bản lĩnh cố vấn ở tầm cao." }
        },
        {
          id: "1-5-9",
          cells: [1, 5, 9],
          alwaysActive: true,
          tone: "indigo",
          en: { name: "Arrow of Determination (Natal · Lo Shu 9–5–1 Willpower)", desc: "Natal Strength (11, 5, 9): Unites articulate initiative (11), centered adaptability (5), and ambitious vision (9) into sustained follow-through." },
          vi: { name: "Mũi Tên Quyết Tâm (Bẩm Sinh · Lo Shu 9–5–1 Ý Chí)", desc: "Sức mạnh bẩm sinh (11, 5, 9): Kết nối khởi xướng mạch lạc (11), tự do trung tâm (5) và tầm nhìn lớn (9) thành sức bền thực thi." }
        },
        {
          id: "3-5-7",
          cells: [3, 5, 7],
          alwaysActive: true,
          tone: "jade",
          en: { name: "Arrow of Emotional Balance / Spirituality (Natal · Lo Shu 3–5–7)", desc: "Natal Strength (3, 5, 7): Deep emotional intelligence, relational empathy, and intuitive poise—humanizing his 17/8 executive authority." },
          vi: { name: "Mũi Tên Cân Bằng Cảm Xúc / Tâm Linh (Bẩm Sinh · Lo Shu 3–5–7)", desc: "Sức mạnh bẩm sinh (3, 5, 7): Trí tuệ cảm xúc sâu sắc, sự thấu cảm và phong thái điềm tĩnh—làm mềm uy quyền 17/8." }
        },
        {
          id: "1-2-3",
          cells: [1, 2, 3],
          alwaysActive: false,
          tone: "jade",
          en: { name: "Arrow of the Planner (Unlocked by Name +2)", desc: "Unlocked via B, T, B, K (2×4): Connects articulate self-direction (11), diplomatic listening (2), and creative synthesis (3) into structured planning." },
          vi: { name: "Mũi Tên Kế Hoạch (Mở Qua Tên +2)", desc: "Kích hoạt nhờ B, T, B, K (2×4): Nối liền tự chủ (11), ngoại giao tinh tế (2) và sáng tạo (3) thành khả năng hoạch định rõ ràng." }
        },
        {
          id: "1-4-7",
          cells: [1, 4, 7],
          alwaysActive: false,
          tone: "indigo",
          en: { name: "Arrow of Practicality (Unlocked by Name D = 4)", desc: "Unlocked via D (4): Joins natal 11 and 7 along the Phillips bottom row into hands-on execution, operational follow-through, and grounded craft." },
          vi: { name: "Mũi Tên Thực Tiễn (Mở Nhờ Chữ D = 4)", desc: "Kích hoạt nhờ chữ D (4): Nối liền cặp 11 và số 7 ở hàng đáy lưới Phillips thành năng lực thực thi cụ thể và tính thực tế vững vàng." }
        },
        {
          id: "4-5-6",
          cells: [4, 5, 6],
          alwaysActive: false,
          tone: "gold",
          en: { name: "Arrow of Willpower (Unlocked by Name D = 4)", desc: "Unlocked via D (4) on the Phillips middle column: closes the missing 4 link (note: in the Lo Shu square below, 4 stays absent in birthdate digits, 1 step from the 4–5–6 Golden Raj Yog diagonal)." },
          vi: { name: "Mũi Tên Ý Chí (Mở Nhờ Chữ D = 4)", desc: "Kích hoạt nhờ chữ D (4) trên cột giữa lưới Phillips: khép đúng mắt xích số 4 (lưu ý: trên lưới Lo Shu ngày sinh bên dưới, số 4 vẫn khuyết, cách đường chéo Hoàng Kim 4–5–6 đúng 1 bước)." }
        }
      ],
      loShu: {
        heading: {
          en: "Lo Shu Magic Square & Male Kua 8 Gen Mountain (Ba Zhai) Compass",
          vi: "Lưới Ma Phương Lo Shu & La Bàn Bát Trạch Nam Kua 8 (Quẻ Cấn · Thổ)"
        },
        subtitle: {
          en: "Chinese–Vedic spatial geometry uniting Driver 8 (17/8), Conductor 5 (14/5), 1965 Yin Wood Snake (Yi Si · post-Feb 4 Li Chun), and West-Group Male Kua 8 (Gen ☶ Mountain).",
          vi: "Hình học không gian Đông phương kết hợp Driver 8 (17/8), Conductor 5 (14/5), năm 1965 Ất Tỵ (Âm Mộc · sau Lập Xuân 04/02) và Nam Kua 8 (Quẻ Cấn ☶ · Tây Tứ Mệnh)."
        },
        auditId: "chaldean-audit",
        auditBtnLabel: { en: "Lo Shu & Kua 8 Math", vi: "Kiểm Chứng Lo Shu & Kua 8" },
        mulankLabel: { en: "Driver 8 (Birthday 17/8 · Authority)", vi: "Driver 8 (Ngày Sinh 17/8 · Bản Lĩnh)" },
        bhagyankLabel: { en: "Conductor 5 (Life Path 14/5 · Agility)", vi: "Conductor 5 (Đường Đời 14/5 · Linh Hoạt)" },
        kuaNumber: 8,
        kuaBadge: { en: "Male Kua 8 · Gen ☶ Mountain (Earth · West Group)", vi: "Nam Kua 8 · Quẻ Cấn ☶ Núi (Thổ · Tây Tứ Mệnh)" },
        kuaCenter: {
          trigram: "GEN ☶",
          kuaTitle: "KUA 8",
          elementGroup: { en: "Earth · West", vi: "Thổ · Tây" },
          ariaLabel: "Male Kua 8 Gen Mountain Eight Mansions Compass Rose",
          tone: "gold"
        },
        kuaFormula: "1965 → 6+5=11→2; 10−2 = Kua 8 (Check: 11−3 = 8)",
        birthPillarLabel: {
          en: "1965 Yin Wood Snake (乙巳 / Ất Tỵ) · Li Chun Verified Feb 4, 1965 (00:46 UTC)",
          vi: "1965 Ất Tỵ (Âm Mộc · Rắn) · Xác Thực Lập Xuân 04/02/1965 (08:46 CST)"
        },
        synergySummary: {
          en: "Rare Double-Win Alignment: Two of Robert’s three missing Lo Shu squares—2 (Southwest · Earth) and 8 (Northeast · Earth)—sit directly inside his Auspicious West Group palaces (SW = Sheng Qi #1 Wealth, NE = Fu Wei #4 Study)! Meanwhile, keep Southeast (Jue Ming · missing 4) serene with calm Water accents, and feed Wood 4 via a timber desk, fixed weekly ledger, and one healthy green plant in the East (draining Liu Sha).",
          vi: "Lợi Thế Kép Hiếm Có: Hai trong ba ô Lo Shu khuyết—số 2 (Tây Nam · Thổ) và số 8 (Đông Bắc · Thổ)—nằm trọn ngay hai cung Cát Tây Tứ Mệnh (Tây Nam = Sinh Khí #1 Tài Lộc, Đông Bắc = Phục Vị #4 Nghiên Cứu)! Riêng Đông Nam (Tuyệt Mệnh · khuyết 4) giữ yên tĩnh với sắc Thủy (xanh navy/xám đá), còn Mộc số 4 được nuôi qua bàn gỗ tự nhiên, sổ kế hoạch tuần và một chậu cây xanh hướng Đông (hóa giải Lục Sát)."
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
          { type: "row", index: 1, status: "complete", tone: "jade" },
          { type: "col", index: 1, status: "complete", tone: "indigo" },
          { type: "row", index: 2, status: "complete", tone: "gold" }
        ],
        svgFooter: {
          en: "* +LP 5 & +Kua/Drv 8 · 3–5–7 & 9–5–1 Cross · 0 Empty",
          vi: "* +ĐĐ 5 & +Kua/Drv 8 · Đủ 3–5–7 & 9–5–1 · 0 Trống"
        },
        completePlaneLabel: {
          en: "Central Cross (3–5–7 Emotional + 9–5–1 Will) & Overlay 8–1–6 Practical",
          vi: "Chữ Thập Trung Tâm (3–5–7 Cảm Xúc + 9–5–1 Ý Chí) & Lớp Phủ 8–1–6 Thực Tiễn"
        },
        emptyPlaneLabel: {
          en: "0 Empty Arrows · Missing 2 (SW), 4 (SE), 8 (NE) — 1 Digit Shy of Golden 4–5–6",
          vi: "0 Mũi Tên Trống · Khuyết 2 (TN), 4 (ĐN), 8 (ĐB) — Thiếu 1 Bước Đến Hoàng Kim 4–5–6"
        },
        cells: {
          4: { cell: 4, display: "", noteEn: "Missing 4 (Wood)", noteVi: "Khuyết 4 (Mộc)" },
          9: { cell: 9, display: "9", noteEn: "DOB Vision", noteVi: "Tầm nhìn 9" },
          2: { cell: 2, display: "", noteEn: "Missing 2 (Earth)", noteVi: "Khuyết 2 (Thổ)" },
          3: { cell: 3, display: "3", noteEn: "DOB Creative", noteVi: "Sáng tạo 3" },
          5: { cell: 5, display: "55*", noteEn: "DOB + LP 5", noteVi: "NS + ĐĐ 5" },
          7: { cell: 7, display: "7", noteEn: "DOB Depth", noteVi: "Chiều sâu 7" },
          8: { cell: 8, display: "8*", noteEn: "+Kua/Drv 8", noteVi: "+Kua/Drv 8" },
          1: { cell: 1, display: "11", noteEn: "Double-11", noteVi: "Cặp đôi 11" },
          6: { cell: 6, display: "6", noteEn: "Steward 6", noteVi: "Bảo trợ 6" }
        },
        directions: [
          { code: "SW", dirEn: "Southwest (202.5°–247.5°)", dirVi: "Tây Nam (202.5°–247.5°)", star: "Sheng Qi", starSubEn: "#1 Desk/Wealth", starSubVi: "#1 Sinh Khí", useEn: "Primary Executive Desk Facing & Pivot Command Hub (2027: 6 White star; angle 218°–247.5° to avoid narrow SW1 Tai Sui). Earth/paired accents replenish missing Lo Shu 2.", useVi: "Hướng bàn làm việc #1 & Trung tâm điều hành (2027 có sao 6 Bạch; xoay 218°–247.5° tránh cung Thái Tuế hẹp). Chất liệu Thổ/đồ đôi bổ sung Lo Shu số 2.", auspicious: true, rank: 1 },
          { code: "NW", dirEn: "Northwest (292.5°–337.5°)", dirVi: "Tây Bắc (292.5°–337.5°)", star: "Tian Yi", starSubEn: "#2 Bed/Health", starSubVi: "#2 Thiên Y", useEn: "Primary Bed Headboard & Recovery Vault — 2027 Double Synergy with auspicious annual 1 White star protecting physical vitality across PY 4.", useVi: "Hướng đầu giường chính & Phục hồi thể lực — Cộng hưởng kép 2027 cùng sao 1 Bạch cát lành bảo vệ sức bền suốt Năm CN 4.", auspicious: true, rank: 2 },
          { code: "W", dirEn: "West (247.5°–292.5°)", dirVi: "Tây (247.5°–292.5°)", star: "Yan Nian", starSubEn: "#3 Allies", starSubVi: "#3 Hợp tác", useEn: "Couples Bed Option, Dining Table & Key Negotiations (sit east facing West). 2027 Note: avoid noisy wall drilling/renovation in West (Three Killings).", useVi: "Hướng phòng ăn, đàm phán đối tác & tình cảm (ngồi phía Đông nhìn về Tây). Lưu ý 2027: tránh khoan đục sửa chữa ồn ào hướng Tây (Tam Sát).", auspicious: true, rank: 3 },
          { code: "NE", dirEn: "Northeast (22.5°–67.5°)", dirVi: "Đông Bắc (22.5°–67.5°)", star: "Fu Wei", starSubEn: "#4 Study/Gen", starSubVi: "#4 Phục Vị", useEn: "Deep-Work Writing Desk & Monthly Financial Ledger (personal Gen palace; stone/quartz cue replenishes Lo Shu 8). 2027 Note: keep undisturbed from heavy construction (Year Breaker).", useVi: "Góc viết lách sâu & Sổ tài chính hằng tháng (bản cung Quẻ Cấn; đá thạch anh/gốm bổ sung Lo Shu 8). Lưu ý 2027: không động thổ/sửa lớn hướng ĐB (Tuế Phá).", auspicious: true, rank: 4 },
          { code: "S", dirEn: "South (157.5°–202.5°)", dirVi: "Nam (157.5°–202.5°)", star: "Huo Hai", starSubEn: "Avoid (Metal)", starSubVi: "Họa Hại", useEn: "Mildest inauspicious (Earth star: minor administrative drag) — assign to pantry or utility; drain gently with Metal (white, gray, brass).", useVi: "Họa Hại (sao Thổ: chậm trễ nhỏ) — bố trí kho, tủ phụ; tiết giảm nhẹ nhàng bằng hành Kim (trắng, xám, đồng).", auspicious: false },
          { code: "E", dirEn: "East (67.5°–112.5°)", dirVi: "Đông (67.5°–112.5°)", star: "Liu Sha", starSubEn: "Avoid (Wood)", starSubVi: "Lục Sát", useEn: "Moderate inauspicious (Water star: office politics/distractions) — drain peacefully with one thriving green indoor plant (Wood), which also feeds missing 4!", useVi: "Lục Sát (sao Thủy: thị phi/phân tâm) — hóa giải êm ái bằng một chậu cây xanh tươi (Mộc), đồng thời nuôi dưỡng năng lượng số 4 khuyết!", auspicious: false },
          { code: "N", dirEn: "North (337.5°–22.5°)", dirVi: "Bắc (337.5°–22.5°)", star: "Wu Gui", starSubEn: "Avoid (Earth)", starSubVi: "Ngũ Quỷ", useEn: "Severe inauspicious (Fire star: sudden friction/mistrust) — keep bed headboard and stove away from North; drain steadily with Earth (ceramic, stone, beige).", useVi: "Ngũ Quỷ (sao Hỏa: xung đột bất ngờ) — tránh kê đầu giường/bếp hướng Bắc; tiết giảm ổn định bằng hành Thổ (gốm, đá, màu be ấm).", auspicious: false },
          { code: "SE", dirEn: "Southeast (112.5°–157.5°)", dirVi: "Đông Nam (112.5°–157.5°)", star: "Jue Ming", starSubEn: "Avoid (Water)", starSubVi: "Tuyệt Mệnh", useEn: "Most severe (Metal star) — never face SE for desk or bed; assign to tidy storage/bath and drain with calm Water (navy/slate textiles), excluding Metal.", useVi: "Tuyệt Mệnh (sao Kim) — tuyệt đối tránh quay bàn làm việc/đầu giường về ĐN; giữ gọn làm kho/nhà tắm và tiết giảm bằng Thủy (xanh navy/xám đá), bỏ đồ Kim loại.", auspicious: false }
        ],
        spatialNote: {
          en: "Form School First: Solid wall behind chair and headboard, clear doorway sightline, natural light, and clean airflow always precede compass tuning.",
          vi: "Ưu Tiên Loan Đầu Trước: Tựa lưng tường vững cho ghế và giường, tầm nhìn thoáng ra cửa, ánh sáng tự nhiên và thông gió tốt luôn đứng trước việc xoay hướng la bàn."
        }
      }
    },
    mastersAndKarmic: {
      subtitle: {
        en: "ROBERT encodes a rare 11–22–33 Master Triad inside a single given name—culminating in Daily Personality Master 33/6—balanced by three high-leverage Karmic Debt mastery keys (14/5, 13/4, 16/7).",
        vi: "Tên chính ROBERT mang bộ ba Bậc Thầy cực hiếm 11–22–33—đỉnh điểm ở Nhân Cách Hằng Ngày 33/6—được cân bằng bởi ba chìa khóa Nợ Nghiệp đòn bẩy cao (14/5, 13/4, 16/7)."
      },
      masterOrder: ["33", "22", "11"],
      masters: {
        "33": {
          compound: "33/6",
          root: 6,
          auditId: "personality-daily",
          tone: "indigo",
          shortLabel: { en: "Teacher", vi: "Bậc Thầy Dẫn Dắt" },
          en: {
            name: "Master Teacher & Steward (33/6)",
            locations: "First Name ROBERT Total (33) · Daily Personality ROBERT D BECKER (22+4+7 = 33/6) · 2029 Unreduced Personal Year (33/6)",
            lowTitle: "0% · Grounded Daily Anchor (Root 6)",
            lowGuidance: "Protect simple domestic harmony and honest boundaries: say no cleanly to unaligned emergencies so your generosity always flows from genuine fullness rather than duty.",
            midTitle: "50% · Balanced Synthesis (6 ↔ 33)",
            midGuidance: "Step comfortably into advisory leadership, executive mentorship, and family stewardship—using your calm Balance 15/6 composure to steady high-stakes rooms.",
            highTitle: "100% · High-Voltage Octave (Master 33)",
            highGuidance: "Radiate the crown octave of ROBERT D BECKER: guiding leaders and enterprises through reinvention with discriminating love, zero ego martyrdom, and lasting institutional impact (peaking in 2029!)."
          },
          vi: {
            name: "Bậc Thầy Cố Vấn & Bảo Trợ (33/6)",
            locations: "Tổng Tên Chính ROBERT (33) · Nhân Cách Hằng Ngày ROBERT D BECKER (22+4+7 = 33/6) · Năm Cá Nhân 2029 Chưa Rút Gọn (33/6)",
            lowTitle: "0% · Điểm Neo Thường Nhật (Số Gốc 6)",
            lowGuidance: "Giữ tổ ấm hài hòa và ranh giới rõ ràng: từ chối khéo những việc khẩn cấp ngoài trọng tâm để lòng tốt luôn xuất phát từ sự sung mãn chứ không phải gánh nặng.",
            midTitle: "50% · Nhịp Điều Hòa Cân Bằng (6 ↔ 33)",
            midGuidance: "Đảm nhận tự nhiên vai trò cố vấn chiến lược, người dẫn dắt và trụ cột tin cậy—dùng sự điềm tĩnh của Số Cân Bằng 15/6 để trấn an những bàn đàm phán lớn.",
            highTitle: "100% · Quãng Cao Áp Dẫn Dắt (Bậc Thầy 33)",
            highGuidance: "Tỏa sáng quãng đỉnh cao của ROBERT D BECKER: dẫn dắt con người và doanh nghiệp vượt qua chuyển đổi bằng tình yêu thương tỉnh thức, không tự hy sinh cực đoan (đỉnh điểm năm 2029!)."
          }
        },
        "22": {
          compound: "22/4",
          root: 4,
          auditId: "expression-daily",
          tone: "gold",
          shortLabel: { en: "Builder", vi: "Kiến Tạo" },
          en: {
            name: "Master Builder (22/4)",
            locations: "ROBERT Consonants (22) · Chaldean ROBERT (22/4) · 3rd Pinnacle (Ages 41–49, 2006–2014) · 2027 Latent 11+11=22 Harmonic",
            lowTitle: "0% · Grounded Daily Anchor (Root 4)",
            lowGuidance: "Honor one fixed morning routine, one clean monthly cash-flow sheet, and finishing foundational deliverables cleanly without shortcuts (Bridge 4 & 2027 PY 4).",
            midTitle: "50% · Balanced Synthesis (4 ↔ 22)",
            midGuidance: "Translate decades of 3rd-Pinnacle 22/4 executive lessons into lean, repeatable advisory frameworks—verifying every adviser’s facts cleanly (Chaldean 22 caution).",
            highTitle: "100% · High-Voltage Octave (Master 22)",
            highGuidance: "Harness 2027’s latent Sun 11 + UY 11 = 22 harmonic to forge the steel chassis of your Chariot—turning visionary 45/9 ideas into scalable, durable structures."
          },
          vi: {
            name: "Kiến Trúc Sư Bậc Thầy (22/4)",
            locations: "Phụ Âm ROBERT (22) · Chaldean ROBERT (22/4) · Đỉnh Cao 3 (Tuổi 41–49, 2006–2014) · Cộng Hưởng Ẩn 2027 (11+11=22)",
            lowTitle: "0% · Điểm Neo Thường Nhật (Số Gốc 4)",
            lowGuidance: "Giữ một khung giờ sáng cố định, một bảng dòng tiền gọn gàng mỗi tháng và hoàn tất trọn vẹn nền móng không đi đường tắt (Cầu nối 4 & Năm CN 2027).",
            midTitle: "50% · Nhịp Điều Hòa Cân Bằng (4 ↔ 22)",
            midGuidance: "Đóng gói kinh nghiệm điều hành từ Đỉnh Cao 3 (22/4) thành quy trình cố vấn tinh gọn, dễ lặp lại—và luôn kiểm chứng dữ kiện thực tế kỹ lưỡng (lưu ý Chaldean 22).",
            highTitle: "100% · Quãng Cao Áp Kiến Tạo (Bậc Thầy 22)",
            highGuidance: "Tận dụng cộng hưởng ẩn Thái Độ 11 + Năm TG 11 = 22 trong năm 2027 để rèn khung thép cho Cỗ Xe Chuyển Đổi—biến tầm nhìn 45/9 thành cấu trúc trường tồn."
          }
        },
        "11": {
          compound: "11/2",
          root: 2,
          auditId: "birthday-sun",
          tone: "jade",
          shortLabel: { en: "Illuminator", vi: "Khai Sáng" },
          en: {
            name: "Master Illuminator (11/2)",
            locations: "ROBERT Vowels (11) · Sun Attitude (11/2) · 1st & 2nd Pinnacles (Ages 0–40) · 2027 Universal Year (11/2) · Jul 2027 PM (11/2) · Age 65 Essence (11/2)",
            lowTitle: "0% · Grounded Daily Anchor (Root 2)",
            lowGuidance: "Use Hidden Passion 2’s diplomatic listening and a 3-second pause before replying—letting calm patience prevent nervous static.",
            midTitle: "50% · Balanced Synthesis (2 ↔ 11)",
            midGuidance: "Align your intuitive radar with 2027’s cooperative Universal Year 11/2 to spot high-trust joint ventures, mentors, and strategic alliances (peaking July 2027).",
            highTitle: "100% · High-Voltage Octave (Master 11)",
            highGuidance: "Synthesize forty years of Master 11 Pinnacle training into effortless room-reading and visionary counsel—turning flashes of insight into concrete action steps."
          },
          vi: {
            name: "Người Khai Sáng Bậc Thầy (11/2)",
            locations: "Nguyên Âm ROBERT (11) · Thái Độ (11/2) · Đỉnh Cao 1 & 2 (Tuổi 0–40) · Năm TG 2027 (11/2) · Tháng 7/2027 (11/2) · Tinh Chất Tuổi 65 (11/2)",
            lowTitle: "0% · Điểm Neo Thường Nhật (Số Gốc 2)",
            lowGuidance: "Phát huy khả năng lắng nghe ngoại giao của Đam mê 2 cùng khoảng dừng 3 giây trước khi trả lời—giữ hệ thần kinh êm dịu, sáng suốt.",
            midTitle: "50% · Nhịp Điều Hòa Cân Bằng (2 ↔ 11)",
            midGuidance: "Hòa nhịp trực giác vào Năm Thế Giới hợp tác 11/2 (2027) để nhận diện chuẩn xác đối tác chiến lược và liên minh tin cậy (nổi bật vào Tháng 7/2027).",
            highTitle: "100% · Quãng Cao Áp Khai Sáng (Bậc Thầy 11)",
            highGuidance: "Chưng cất bốn thập kỷ rèn luyện qua hai Đỉnh Cao 11 thành khả năng đọc vị sắc bén—chuyển hóa từng tia sáng trực giác thành bước đi thực tế rõ ràng."
          }
        }
      },
      natalAuditHeading: {
        en: "High-Leverage Mastery Tests — Karmic Debts (14/5 · 13/4 · 16/7) & Chaldean 19/1 Contrast",
        vi: "Các Bài Thi Đòn Bẩy Cao — Nợ Nghiệp (14/5 · 13/4 · 16/7) & Đối Chiếu Chaldean 19/1"
      },
      natalAuditBody: {
        en: "Audited transparently across Robert’s core numbers, name segments, and 2027–2029 timing: Karmic Debts are never punitive fate—they are recurring mastery levers that yield outsized sovereignty when met directly with chosen limits (14/5), zero-shortcut craft (13/4), and voluntary ego pruning (16/7).",
        vi: "Kiểm chứng minh bạch trên lõi số, từng phần tên và vận trình 2027–2029: Nợ Nghiệp không bao giờ là định mệnh trừng phạt—mà là đòn bẩy trưởng thành mang lại tự chủ vượt trội khi đối diện thẳng bằng giới hạn tự chọn (14/5), làm chuẩn không đi tắt (13/4) và buông bỏ bản ngã chủ động (16/7)."
      },
      karmicDebts: [
        {
          compound: "14/5",
          tierEn: "Primary Core · Life Path, Maturity & 2028 PY",
          tierVi: "Cốt Lõi Chính · Đường Đời, Trưởng Thành & Năm 2028",
          auditId: "life-path",
          en: {
            archetype: "Mastery of Chosen Limits (Structured Freedom)",
            locations: "Life Path (14/5) · Maturity (14/5) · Rational Thought sum (6+8=14) · 2028 PY (14/5) · Oct 2027 Peak Month (14/5)",
            body: "Install deliberate boundaries before external circumstances impose them. Practicing moderation across commitments, energy, and appetites turns agile 5 versatility into compounding leverage—especially during Oct 2027 and full-throttle 2028."
          },
          vi: {
            archetype: "Làm Chủ Giới Hạn Tự Chọn (Tự Do Có Kỷ Luật)",
            locations: "Đường Đời (14/5) · Trưởng Thành (14/5) · Tổng Tư Duy Lý Trí (14) · Năm CN 2028 (14/5) · Tháng 10/2027 (14/5)",
            body: "Chủ động thiết lập ranh giới trước khi hoàn cảnh bên ngoài buộc phải làm vậy. Điều độ trong cam kết và nhịp sống sẽ biến sự linh hoạt số 5 thành đòn bẩy sinh lời bền vững—đặc biệt vào Tháng 10/2027 và năm bứt tốc 2028."
          }
        },
        {
          compound: "13/4",
          tierEn: "Transitional Build · Lifted by DALE→D · 2027 PY",
          tierVi: "Chuyển Giao Kiến Thiết · Gỡ Nhờ DALE→D · Năm 2027",
          auditId: "expression-birth",
          en: {
            archetype: "Mastery of No-Shortcut Execution",
            locations: "Birth Middle DALE (13/4 — lifted by D) · 2027 Personal Year (13/4) · Sep 2027 Personal Month (13/4)",
            body: "Focus on one core foundation at a time and honor unglamorous follow-through. Condensing DALE → D lifts active 13/4 drag from his daily signature right as 2027 PY 13/4 arrives to forge his new Chariot cleanly without shortcuts."
          },
          vi: {
            archetype: "Làm Chủ Thực Thi Không Đường Tắt",
            locations: "Tên đệm khai sinh DALE (13/4 — gỡ bằng D) · Năm CN 2027 (13/4) · Tháng 9/2027 (13/4)",
            body: "Tập trung vào một nền móng cốt lõi tại một thời điểm và tôn trọng từng bước hoàn thiện vững chắc. Rút gọn DALE → D gỡ lực cản 13/4 khỏi chữ ký hằng ngày ngay lúc Năm CN 2027 (13/4) đến để đóng khung cỗ xe mới."
          }
        },
        {
          compound: "16/7",
          tierEn: "Active Timing & Lineage · Ages 62–63 Essence",
          tierVi: "Đang Kích Hoạt · Tinh Chất Tuổi 62–63 & Họ BECKER",
          auditId: "essence-cycle",
          en: {
            archetype: "Mastery of Voluntary Reinvention (Ego-Free Audit)",
            locations: "BECKER Consonants (16/7) · Ages 62–63 Essence (Mar 2027 – Mar 2029) · Dec 2027 Month (16/7)",
            body: "Practice proactive humility—inviting candid counsel and retiring outdated titles, illusions, or ego attachments voluntarily before upheaval forces a reset. Paired with Kua 8 stillness, 16/7 keeps 2028’s rapid expansion completely ego-proof."
          },
          vi: {
            archetype: "Làm Chủ Tái Sinh Tự Nguyện (Rà Soát Không Bản Ngã)",
            locations: "Phụ âm họ BECKER (16/7) · Tinh Chất Tuổi 62–63 (03/2027–03/2029) · Tháng 12/2027 (16/7)",
            body: "Chủ động khiêm tốn—lắng nghe góp ý thẳng thắn và tự nguyện khép lại danh xưng hay thói quen cũ trước khi biến cố ép phải thay đổi. Đi cùng sự tĩnh tại Kua 8, 16/7 giúp cú tăng tốc 2028 hoàn toàn vững tâm, không lệch hướng."
          }
        },
        {
          compound: "19/1",
          tierEn: "East–West Chaldean Contrast Only (BECKER)",
          tierVi: "Đối Chiếu Đông–Tây Chaldean (Họ BECKER)",
          auditId: "chaldean-audit",
          en: {
            archetype: "“The Prince of Heaven” (Honor Through Shared Credit)",
            locations: "Absent in Pythagorean core · Chaldean Surname BECKER (19/10/1)",
            body: "Cheiro’s Chaldean system celebrates 19 as “The Prince of Heaven” (honor, esteem, triumph), while Western Pythagorean lore warns 19/1 against stubborn isolation. Pair natural leadership with clean delegation and generous credit-sharing."
          },
          vi: {
            archetype: "“Hoàng Tử Thiên Đàng” (Danh Dự Qua Sẻ Chia)",
            locations: "Không có trong lõi Pythagoras · Họ BECKER theo Chaldean (19/10/1)",
            body: "Chaldean của Cheiro tôn vinh 19 là “Hoàng Tử Thiên Đàng” (uy tín, vinh quang, thắng lợi), còn Pythagoras nhắc tránh sự cô độc cố chấp. Hãy kết hợp uy thế lãnh đạo tự nhiên với ủy quyền sáng suốt và chia sẻ công trạng hào phóng."
          }
        }
      ]
    },
    temporal: {
      kicker: {
        en: "Section 06 · Macro & Micro Clocks (1965–2045)",
        vi: "Phần 06 · Dòng Thời Gian & Chu Kỳ Chữ Cái (1965–2045)"
      },
      subtitle: {
        en: "Scrub from birth through age 80 to explore his rare triple-Master Pinnacle ascent (11 → 11 → 22), active Fourth Pinnacle 6, Harvest Cycle 21/3 (2024+), and Ages 60–66 Essence Transits.",
        vi: "Kéo thanh tuổi từ 0 đến 80 để theo dõi chuỗi ba Đỉnh Cao Bậc Thầy hiếm có (11 → 11 → 22), Đỉnh Cao 6 đang hoạt động, Giai đoạn Thu hoạch 21/3 (từ 2024) và Chuyển vận Tinh Chất tuổi 60–66."
      },
      maxAge: 80,
      ageTicks: [0, 15, 31, 40, 49, 59, 62, 70, 80],
      essenceBandStartAge: 60,
      essenceBandEndAge: 67,
      essenceBandLabel: "16/7→3",
      preEssenceBarLabel: {
        en: "Ages 0–59 · Triple Master Pinnacles (11→11→22) → Harvest 21/3",
        vi: "Tuổi 0–59 · Ba Đỉnh Cao Bậc Thầy (11→11→22) → Thu Hoạch 21/3"
      },
      essenceTableHeading: {
        en: "Progressive Letter Transits & Essence Cycles (Ages 60–66 · 2025–2032)",
        vi: "Bảng Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 60–66 · 2025–2032)"
      },
      essenceTableNote: {
        en: "Toggle Classical Birth Blueprint (ROBERT / DALE / BECKER) ↔ Daily Undertone Overlay (ROBERT / D / BECKER) above to inspect the D(4) harmonic (15/6 at 62–63 & Master 11 at 64)!",
        vi: "Chuyển đổi giữa Bản Khai Sinh Chuẩn (ROBERT / DALE / BECKER) ↔ Lớp Phủ Hằng Ngày (ROBERT / D / BECKER) phía trên để xem cộng hưởng D(4) (15/6 tuổi 62–63 & Bậc Thầy 11 tuổi 64)!"
      },
      presets: [
        { age: 32, en: "Age 32 (Prod 17/8)", vi: "Tuổi 32 (Kiến tạo 17/8)" },
        { age: 45, en: "Age 45 (Pin 22/4)", vi: "Tuổi 45 (Đỉnh 22/4)" },
        { age: 59, en: "Age 59 (Harvest 21/3)", vi: "Tuổi 59 (Thu hoạch 21/3)" },
        { age: 61, en: "Age 61 (Now · Dec 2026)", vi: "Tuổi 61 (Hiện tại · 12/2026)" },
        { age: 62, en: "Age 62 (2027 · Ess 16/7)", vi: "Tuổi 62 (2027 · TC 16/7)" },
        { age: 64, en: "Age 64 (2029 · Ess 12/3)", vi: "Tuổi 64 (2029 · TC 12/3)" }
      ],
      transitConfig: {
        cultural: {
          label: {
            en: "Classical Birth Blueprint (ROBERT / DALE / BECKER)",
            vi: "Bản Khai Sinh Chuẩn (ROBERT / DALE / BECKER)"
          },
          physical: [
            { letter: "R", value: 9 },
            { letter: "O", value: 6 },
            { letter: "B", value: 2 },
            { letter: "E", value: 5 },
            { letter: "R", value: 9 },
            { letter: "T", value: 2 }
          ],
          mental: [
            { letter: "D", value: 4 },
            { letter: "A", value: 1 },
            { letter: "L", value: 3 },
            { letter: "E", value: 5 }
          ],
          spiritual: [
            { letter: "B", value: 2 },
            { letter: "E", value: 5 },
            { letter: "C", value: 3 },
            { letter: "K", value: 2 },
            { letter: "E", value: 5 },
            { letter: "R", value: 9 }
          ]
        },
        literal: {
          label: {
            en: "Daily Undertone Overlay (ROBERT / D / BECKER)",
            vi: "Lớp Phủ Hằng Ngày (ROBERT / D / BECKER)"
          },
          physical: [
            { letter: "R", value: 9 },
            { letter: "O", value: 6 },
            { letter: "B", value: 2 },
            { letter: "E", value: 5 },
            { letter: "R", value: 9 },
            { letter: "T", value: 2 }
          ],
          mental: [
            { letter: "D", value: 4 }
          ],
          spiritual: [
            { letter: "B", value: 2 },
            { letter: "E", value: 5 },
            { letter: "C", value: 3 },
            { letter: "K", value: 2 },
            { letter: "E", value: 5 },
            { letter: "R", value: 9 }
          ]
        }
      },
      periods: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "3",
          years: "1965–1996",
          nameEn: "Formative Period (Month 03)",
          nameVi: "Giai Đoạn Hình Thành (Tháng 03)",
          descEn: "Social agility, imagination, creative exploration, and learning to channel verbal energy and curiosity without scattering.",
          descVi: "Sự linh hoạt xã hội, trí tưởng tượng phong phú, thử nghiệm sáng tạo và bài học định hướng năng lượng giao tiếp không bị dàn trải."
        },
        {
          id: 2,
          start: 32,
          end: 58,
          num: "17/8",
          years: "1997–2023",
          nameEn: "Productive Period (Day 17 → 8)",
          nameVi: "Giai Đoạn Kiến Tạo (Ngày 17 → 8)",
          descEn: "27-year executive climb (PY 1 entry in 1997 at age 32): commercial risk, financial testing, leadership authority, and earning durable stature.",
          descVi: "27 năm đỉnh cao thực chiến (mở từ Năm CN 1 năm 1997, tuổi 32): tôi luyện bản lĩnh kinh doanh, thử thách tài chính và dựng vị thế bền vững."
        },
        {
          id: 3,
          start: 59,
          end: 80,
          num: "21/3",
          years: "2024 onward",
          isHighlight: true,
          nameEn: "Harvest Period (Year 1965 → 21/3 · ACTIVE)",
          nameVi: "Giai Đoạn Thu Hoạch (Năm 1965 → 21/3 · HIỆN TẠI)",
          descEn: "Opened at age 59 in 2024 (PY 1): Creative Legacy and Voice! Reaping prior decades’ wisdom through teaching, visible expression, and joyful vitality—mirrored identically by Daily Soul Urge 21/3.",
          descVi: "Mở từ tuổi 59 năm 2024 (Năm CN 1): Di Sản Sáng Tạo & Tiếng Nói! Gặt hái trí tuệ tích lũy qua cố vấn, diễn đạt, truyền cảm hứng và sức sống rạng rỡ—khớp tuyệt đối Linh Hồn Hằng Ngày 21/3."
        }
      ],
      pinnacles: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "11/2",
          years: "1965–1996",
          formula: "M(3) + D(8) = 11 (Master)",
          descEn: "First Master 11/2 crucible: high-voltage intuitive awakening tempered by restless Challenge 5 testing freedom’s boundaries.",
          descVi: "Đỉnh Cao Bậc Thầy 11/2 đầu tiên: thức tỉnh trực giác cường độ cao đi cùng Thử Thách 5 thử nghiệm ranh giới tự do."
        },
        {
          id: 2,
          start: 32,
          end: 40,
          num: "11/2",
          years: "1997–2005",
          formula: "D(8) + Y(3) = 11 (Master)",
          descEn: "Second consecutive Master 11/2 phase: converting heightened intuition and sensitivity into steady commercial direction.",
          descVi: "Đỉnh Cao 11/2 thứ hai liên tiếp: chuyển hóa trực giác nhạy bén thành định hướng nghề nghiệp vững chắc."
        },
        {
          id: 3,
          start: 41,
          end: 49,
          num: "22/4",
          years: "2006–2014",
          formula: "P1(11) + P2(11) = 22 (Master)",
          descEn: "Master Builder 22/4 culmination (triple-Master sequence 11→11→22!): translating ambitious vision into tangible systems under high responsibility.",
          descVi: "Đỉnh Cao Kiến Tạo 22/4 (chuỗi ba Bậc Thầy hiếm gặp 11→11→22!): hiện thực hóa tầm nhìn lớn thành hệ thống thực tế dưới áp lực trách nhiệm cao."
        },
        {
          id: 4,
          start: 50,
          end: 80,
          num: "6",
          years: "2015 onward",
          isHighlight: true,
          formula: "M(3) + Y(3) = 6 (ACTIVE)",
          descEn: "Resolution chord of his symphony: Discriminating Stewardship! Centering on trusted advisory service, home harmony, financial steadiness, and giving from earned fullness.",
          descVi: "Hợp âm viên mãn của bản giao hưởng cuộc đời: Bảo Trợ Tỉnh Thức! Quy tụ cố vấn uy tín, tổ ấm bình yên, tài chính vững vàng và trao đi từ sự sung mãn."
        }
      ],
      challenges: [
        {
          id: 1,
          start: 0,
          end: 31,
          num: "5",
          formula: "|M(3) − D(8)| = 5",
          descEn: "Learning self-directed freedom versus impulsive escape across early adulthood.",
          descVi: "Bài học phân biệt tự do có chủ đích với sự bốc đồng thoát ly trong giai đoạn trẻ."
        },
        {
          id: 2,
          start: 32,
          end: 40,
          num: "5",
          formula: "|D(8) − Y(3)| = 5",
          descEn: "Second Challenge 5: anchoring rapid career pivoting with disciplined focus.",
          descVi: "Thử Thách 5 lần hai: giữ kỷ luật tập trung giữa những bước chuyển nghề nghiệp nhanh."
        },
        {
          id: 3,
          start: 41,
          end: 49,
          num: "0",
          formula: "|C1(5) − C2(5)| = 0",
          descEn: "Main Challenge 0 (Challenge of Sovereign Choice): full-spectrum awareness across digits 1–9 where conscious steering replaces autopilot.",
          descVi: "Thử Thách Chính số 0 (Thử Thách Của Lựa Chọn Tự Chủ): toàn phổ nhận thức 1–9, nơi sự cầm lái tỉnh thức thay thế phản xạ cũ."
        },
        {
          id: 4,
          start: 50,
          end: 80,
          num: "0",
          isHighlight: true,
          formula: "|M(3) − Y(3)| = 0 (ACTIVE)",
          descEn: "Doubled Challenge 0 paired with Fourth Pinnacle 6: complete free-will latitude—and full accountability—to design his mature legacy intentionally.",
          descVi: "Thử Thách 0 thứ hai song hành Đỉnh Cao 6: toàn quyền tự do lựa chọn—và trách nhiệm trọn vẹn—để chủ động thiết kế di sản giai đoạn chín muồi."
        }
      ],
      essenceWindow: [
        {
          age: 60,
          span: "Mar 2025 – Mar 2026",
          essence: "17/8",
          titleEn: "Executive Peak (17/8 · Birthday Echo)",
          titleVi: "Đỉnh Điều Hành (17/8 · Vang Vọng Ngày Sinh)",
          descEn: "R(9)+E(5)+C(3) = 17/8: Mirrors Birthday 17/8; consolidating prior commercial achievements as Harvest Cycle 21/3 takes root.",
          descVi: "R(9)+E(5)+C(3) = 17/8: Trùng Ngày Sinh 17/8; củng cố thành quả thương mại trước đó khi Giai đoạn Thu hoạch 21/3 bén rễ."
        },
        {
          age: 61,
          span: "Mar 2026 – Mar 2027",
          essence: "17/8",
          titleEn: "Closing Prior Commercial Era (17/8 · Anchor Age)",
          titleVi: "Khép Chương Thương Mại Cũ (17/8 · Tuổi Hiện Tại)",
          descEn: "R(9 Yr 7/9)+E(5 Yr 2/5)+C(3 Yr 3/3) = 17/8 (Daily D4 undertone: 16/7): High executive drive wrapping up legacy chapters and selecting 2027’s flagship vehicle.",
          descVi: "R(9 Năm 7/9)+E(5 Năm 2/5)+C(3 Năm 3/3) = 17/8 (Lớp phủ D4: 16/7): Nội lực điều hành cao gói gọn chương cũ và chọn cỗ xe chủ lực cho 2027."
        },
        {
          age: 62,
          span: "Mar 2027 – Mar 2028",
          essence: "16/7",
          isKarmic: true,
          titleEn: "Deep Strategic Recalibration (16/7 · Yr 1/2)",
          titleVi: "Tái Cân Chỉnh Chiến Lược Sâu (16/7 · Năm 1/2)",
          descEn: "R(9 Yr 8/9)+E(5 Yr 3/5)+K(2 Yr 1/2) = 16/7 (Daily D4 undertone: 15/6): Intuitive K replaces social C! Harmonizes cleanly with 2027 PY 13/4 to strip ego clutter and forge durable craft.",
          descVi: "R(9 Năm 8/9)+E(5 Năm 3/5)+K(2 Năm 1/2) = 16/7 (Lớp phủ D4: 15/6): Chữ K trực giác thay chữ C! Hòa nhịp cực đẹp với Năm CN 2027 (13/4) để tinh lọc bản ngã và rèn nền móng."
        },
        {
          age: 63,
          span: "Mar 2028 – Mar 2029",
          essence: "16/7",
          isKarmic: true,
          titleEn: "Humble Discernment Amid Expansion (16/7 · Yr 2/2)",
          titleVi: "Sáng Suốt Khiêm Nhường Giữa Bứt Phá (16/7 · Năm 2/2)",
          descEn: "R(9 Yr 9/9)+E(5 Yr 4/5)+K(2 Yr 2/2) = 16/7 (Daily D4 undertone: 15/6): Final year of 9-year physical R and spiritual K—keeps 2028’s full-throttle PY 14/5 expansion completely ego-proof.",
          descVi: "R(9 Năm 9/9)+E(5 Năm 4/5)+K(2 Năm 2/2) = 16/7 (Lớp phủ D4: 15/6): Năm cuối chu kỳ 9 năm chữ R và chữ K—giữ cú tăng tốc Năm CN 2028 (14/5) sáng suốt, không mạo hiểm mù quáng."
        },
        {
          age: 64,
          span: "Mar 2029 – Mar 2030",
          essence: "12/3",
          titleEn: "Joyful Creative Breakout (12/3 · Harvest Sync ★)",
          titleVi: "Bùng Nổ Sáng Tạo Hân Hoan (12/3 · Khớp Thu Hoạch ★)",
          descEn: "T(2 Yr 1/2)+E(5 Yr 5/5)+E(5 Yr 1/5) = 12/3 (Daily D4 undertone: Master 11/2!): Double-E renewal meets T forward motion—mirroring Daily Soul Urge 12/3 and Harvest Cycle 21/3 inside 2029 PY 15/6!",
          descVi: "T(2 Năm 1/2)+E(5 Năm 5/5)+E(5 Năm 1/5) = 12/3 (Lớp phủ D4: Bậc Thầy 11/2!): Cặp E đổi mới gặp chữ T tiến bước—khớp tuyệt đối Linh Hồn 12/3 và Thu Hoạch 21/3 ngay trong Năm CN 2029 (15/6)!"
        },
        {
          age: 65,
          span: "Mar 2030 – Mar 2031",
          essence: "11/2",
          isMaster: true,
          titleEn: "Master 11/2 Illuminated Counsel ★",
          titleVi: "Cố Vấn Khai Sáng Bậc Thầy 11/2 ★",
          descEn: "T(2 Yr 2/2)+D(4 Yr 1/4)+E(5 Yr 2/5) = 11/2 (Both birth & daily converge on 11/2!): Mental transit enters grounded D(4)—uniting calm mastery with intuitive authority during 2030 PY 16/7.",
          descVi: "T(2 Năm 2/2)+D(4 Năm 1/4)+E(5 Năm 2/5) = 11/2 (Cả hai hệ hội tụ 11/2!): Chuyển vận Trí tuệ bước vào D(4) vững vàng—kết hợp chiều sâu 2030 (Năm CN 16/7) với trực giác bậc thầy."
        },
        {
          age: 66,
          span: "Mar 2031 – Mar 2032",
          essence: "18/9",
          titleEn: "Humanitarian Crown & New R(9) Arc (18/9)",
          titleVi: "Đỉnh Cao Nhân Văn & Vòng R(9) Mới (18/9)",
          descEn: "R(9 Yr 1/9)+D(4 Yr 2/4)+E(5 Yr 3/5) = 18/9: Opens a fresh 9-year physical R cycle echoing Expression 45/9 alongside executive 2031 PY 17/8—broadening legacy and philanthropic reach.",
          descVi: "R(9 Năm 1/9)+D(4 Năm 2/4)+E(5 Năm 3/5) = 18/9: Mở chu kỳ 9 năm chữ R mới vang vọng Sứ Mệnh 45/9 song hành Năm CN 2031 (17/8)—mở rộng tầm ảnh hưởng và di sản lâu dài."
        }
      ]
    },
    forecast: {
      kicker: {
        en: "Section 07 · Live Cosmic Weather & 2027–2029 Reinvention Runway",
        vi: "Phần 07 · Lịch Vận Trình Thực Tế & Đường Băng 2027–2029"
      },
      title: {
        en: "Real-Time Calendar, 2027 Twelve-Month Matrix & 2026–2031 Trajectory",
        vi: "Lịch Vận Trình Hằng Ngày, 12 Tháng 2027 & Quỹ Đạo 2026–2031"
      },
      windowStartYear: 2026,
      windowEndYear: 2031,
      focusYear: 2027,
      trajectoryHeading: {
        en: "2026–2031 Strategic Trajectory (Personal Year vs. Universal Year)",
        vi: "Quỹ Đạo Chiến Lược 2026–2031 (Năm Cá Nhân vs. Năm Thế Giới)"
      },
      trajectoryLegendPY: {
        en: "Personal Year (3→13/4→14/5→15/6→16/7→17/8)",
        vi: "Năm Cá Nhân (3→13/4→14/5→15/6→16/7→17/8)"
      },
      trajectoryLegendUY: {
        en: "Universal Year (1 → 11/2 → 3 → 4 → 5 → 6)",
        vi: "Năm Thế Giới (1 → 11/2 → 3 → 4 → 5 → 6)"
      },
      focusMonthsHeading: {
        en: "2027 Tactical Month-by-Month Matrix (Personal Year 13/4 · UY 11/2)",
        vi: "Ma Trận Chiến Thuật 12 Tháng Năm 2027 (Năm Cá Nhân 13/4 · Năm TG 11/2)"
      },
      focusMonthFilters: [
        { id: "all", label: { en: "All 12 Months", vi: "Cả 12 Tháng" } },
        { id: "build", label: { en: "Build & Systems", vi: "Xây Nền & Hệ Thống" } },
        { id: "launch", label: { en: "Launch & Peak", vi: "Khởi Chạy & Đỉnh Cao" } },
        { id: "audit", label: { en: "Audit & Prune", vi: "Rà Soát & Tinh Gọn" } },
        { id: "milestone", label: { en: "Portals & Masters", vi: "Cổng Bậc Thầy" } }
      ],
      calendarPresets: [
        { value: "today", label: { en: "Anchor: Dec 31, 2026", vi: "Mốc: 31/12/2026" } },
        { value: "2027-01-01", label: { en: "New Year PY 4 (Jan 1)", vi: "Mở Năm CN 4 (01/01)" } },
        { value: "2027-03-17", label: { en: "62nd Birthday ★ (Mar 17)", vi: "Sinh nhật 62 ★ (17/03)" } },
        { value: "2027-10-01", label: { en: "Oct Peak 14/5 (10/10)", vi: "Tháng 10 Đỉnh 14/5" } }
      ],
      icsButtonLabel: {
        en: "Export 2027 Milestones (.ics)",
        vi: "Tải Lịch Mốc 2027 (.ics)"
      },
      icsFilename: "Robert_D_Becker_2027_Numerology_Compass.ics",
      icsProdId: "-//Robert Dale Becker Numerological Dossier//2027 Compass//EN",
      icsCalendarName: {
        en: "Robert D Becker — 2027 Numerological Compass",
        vi: "Robert D Becker — Lịch Vận Trình 2027"
      },
      icsUidPrefix: "robert-becker",
      icsMilestones: [
        {
          uid: "robert-becker-2027-ny@illuminated-dossier",
          dtStart: "20270101",
          dtEnd: "20270102",
          summary: {
            en: "2027 Kickoff: Personal Year 13/4 in Universal Year 11/2 (PM 5)",
            vi: "Khởi Động 2027: Năm Cá Nhân 13/4 trong Năm Thế Giới 11/2 (Tháng 5)"
          },
          description: {
            en: "Standardize ROBERT D BECKER across all assets (45/9 Sceptre · Master 33/6 Personality) and install your Bridge-4 morning 90-minute Solo Sovereign Block.",
            vi: "Đồng bộ chữ ký ROBERT D BECKER (Chaldean 45/9 Quyền Trượng · Nhân Cách 33/6) và thiết lập khung 90 phút đầu ngày theo Cầu nối 4."
          }
        },
        {
          uid: "robert-becker-2027-bday@illuminated-dossier",
          dtStart: "20270317",
          dtEnd: "20270318",
          summary: {
            en: "62nd Birthday Ego-Audit ★ (PM 7 · Essence 16/7 Begins)",
            vi: "Cổng Sinh Nhật 62 & Rà Soát Bản Ngã ★ (Tháng 7 · Mở Tinh Chất 16/7)"
          },
          description: {
            en: "Hold a 48-hour quiet strategic retreat. Voluntarily retire outdated titles/obligations and lock the single flagship offer to structure in April (PM 8) and launch in June (PM 1).",
            vi: "Nghỉ chiến lược tĩnh lặng 48 giờ. Chủ động khép lại nghĩa vụ cũ và khóa một sản phẩm cố vấn mũi nhọn để dựng khung Tháng 4 (8) và ra mắt Tháng 6 (1)."
          }
        },
        {
          uid: "robert-becker-2027-jun-launch@illuminated-dossier",
          dtStart: "20270601",
          dtEnd: "20270602",
          summary: {
            en: "Flagship Launch Month (Jun 2027 · PM 10/1 · Momentum 9/10)",
            vi: "Tháng Ra Mắt Mũi Nhọn (06/2027 · Tháng 10/1 · Động Lực 9/10)"
          },
          description: {
            en: "Launch flagship advisory offer or venture; counter Daily Karmic Lesson 1 with decisive top-billing authority.",
            vi: "Ra mắt dự án hoặc gói cố vấn chủ lực; chủ động cầm lái để cân bằng Bài học Hằng ngày số 1."
          }
        },
        {
          uid: "robert-becker-2027-oct-peak@illuminated-dossier",
          dtStart: "20271001",
          dtEnd: "20271002",
          summary: {
            en: "Peak Pivot Preview (Oct 2027 · PM 14/5 · Momentum 10/10)",
            vi: "Đỉnh Cao Chuyển Trục (10/2027 · Tháng 14/5 · Động Lực 10/10)"
          },
          description: {
            en: "Highest-momentum month of 2027! Execute marquee deal, expansion, or strategic travel previewing 2028 PY 14/5—while reading every contract clause twice.",
            vi: "Tháng động lực cao nhất 2027! Chốt thương vụ lớn, mở rộng địa bàn hoặc đi công tác chiến lược—tiền đề cho Năm CN 2028 (14/5), nhớ kiểm tra kỹ điều khoản."
          }
        }
      ],
      rollingTrajectory: [
        {
          year: 2026,
          ageTurning: 61,
          uy: "10/1",
          uyRoot: 1,
          pyComp: "12/3",
          pyHoriz: "21/3",
          pyRoot: 3,
          essence: "17/8",
          en: {
            theme: "Creative Ideation & Closing Spark (PY 3)",
            focus: "Graduate from wide-angle 2026 brainstorming into decisive selection: choose the one or two highest-conviction vehicles worthy of disciplined 2027 construction.",
            watchOut: "Carrying too many half-formed side ideas into January instead of committing cleanly to your flagship Chariot."
          },
          vi: {
            theme: "Khơi Nguồn Ý Tưởng & Khép Chu Kỳ Cũ (Năm CN 3)",
            focus: "Chuyển từ giai đoạn lên ý tưởng rộng năm 2026 sang lựa chọn dứt khoát: chốt một hoặc hai cỗ xe giá trị nhất để xây nền bài bản trong năm 2027.",
            watchOut: "Mang quá nhiều ý tưởng dang dở sang Tháng 1 thay vì dồn lực cho cỗ xe chủ lực duy nhất."
          }
        },
        {
          year: 2027,
          ageTurning: 62,
          uy: "11/2",
          uyRoot: 2,
          pyComp: "13/4",
          pyHoriz: "31/4",
          pyRoot: 4,
          essence: "16/7",
          en: {
            theme: "Blueprinting & Building the Chariot (PY 13/4 · UY 11/2)",
            focus: "Harmonious PY 4 × Essence 16/7 duality: strip ego clutter, standardize ROBERT D BECKER, optimize SW/NW/NE sanctuary, and build repeatable offers & cash-flow rails.",
            watchOut: "Shortcuts, impatience during March/September audits, or trying to force 2028 velocity before Q1–Q2 foundations are bolted down."
          },
          vi: {
            theme: "Vẽ Bản Thiết Kế & Đóng Khung Cỗ Xe (Năm CN 13/4 · TG 11/2)",
            focus: "Cặp đôi cực hài hòa Năm CN 4 × Tinh Chất 16/7: gỡ bỏ bản ngã thừa, đồng bộ ROBERT D BECKER, chỉnh hướng Tây Nam/Tây Bắc/Đông Bắc và dựng quy trình vững.",
            watchOut: "Đi đường tắt, nóng ruột trong nhịp lắng Tháng 3/Tháng 9 hoặc ép tốc độ kiểu 2028 khi nền móng Quý 1–2 chưa khóa chặt."
          }
        },
        {
          year: 2028,
          ageTurning: 63,
          uy: "12/3",
          uyRoot: 3,
          pyComp: "14/5",
          pyHoriz: "32/5",
          pyRoot: 5,
          essence: "16/7",
          en: {
            theme: "Peak Pivot, Liberation & Expansion (PY 14/5 Matches LP 14/5!)",
            focus: "Compound-for-compound Life Path & Maturity resonance in expressive UY 3: open the throttle on calculated risks, geographic/market expansion, visibility, and exits from legacy limits.",
            watchOut: "Over-extending 5 enthusiasm—rely on active Essence 16/7 discernment and written Bridge-4 guardrails to vet every deal cleanly."
          },
          vi: {
            theme: "Đỉnh Cao Chuyển Trục, Giải Phóng & Mở Rộng (14/5 Trùng ĐĐ!)",
            focus: "Trùng khớp hợp số Đường Đời & Trưởng Thành trong Năm TG 3 rạng rỡ: tăng tốc mở rộng thị trường, di chuyển chiến lược, truyền thông và thoát khỏi khuôn khổ cũ.",
            watchOut: "Ôm đồm quá nhiều lời mời số 5—hãy dùng độ sắc của Tinh Chất 16/7 và quy tắc Cầu nối 4 để thẩm định kỹ từng thương vụ."
          }
        },
        {
          year: 2029,
          ageTurning: 64,
          uy: "13/4",
          uyRoot: 4,
          pyComp: "15/6",
          pyHoriz: "33/6",
          pyRoot: 6,
          essence: "12/3",
          en: {
            theme: "Sovereign Harvest, Mastery & Stewardship (PY 15/6 · 33/6)",
            focus: "Locks directly with Fourth Pinnacle 6, Balance 15/6 & Daily Personality 33/6 right as Essence shifts Mar 17 to joyful 12/3: consolidate wealth, home harmony, and mentor legacy.",
            watchOut: "Taking on draining obligations out of duty—lead from Pinnacle 6’s discriminating stewardship."
          },
          vi: {
            theme: "Thu Hoạch Tự Chủ, Bảo Trợ & Di Sản (Năm CN 15/6 · 33/6)",
            focus: "Khóa chặt cùng Đỉnh Cao 6, Cân Bằng 15/6 & Nhân Cách 33/6 đúng lúc Tinh Chất 17/03 chuyển sang 12/3 rực rỡ: củng cố tài sản, tổ ấm và vị thế cố vấn.",
            watchOut: "Nhận thêm trách nhiệm gây hao mòn vì cả nể—hãy dẫn dắt bằng tình thương tỉnh thức của Đỉnh Cao 6."
          }
        },
        {
          year: 2030,
          ageTurning: 65,
          uy: "5",
          uyRoot: 5,
          pyComp: "16/7",
          pyHoriz: "25/7",
          pyRoot: 7,
          essence: "11/2",
          en: {
            theme: "Sage Distillation & Master 11/2 Counsel (PY 16/7)",
            focus: "Quiet specialist authority meets Master 11/2 Essence (age 65): codify signature intellectual property, mentor selectively, and deepen spiritual and analytical clarity.",
            watchOut: "Forcing noisy volume growth in a reflective 7 year instead of elevating prestige, margins, and quality."
          },
          vi: {
            theme: "Chưng Cất Trí Tuệ & Cố Vấn Bậc Thầy 11/2 (Năm CN 16/7)",
            focus: "Chiều sâu chuyên gia gặp Tinh Chất Bậc Thầy 11/2 (tuổi 65): hệ thống hóa tri thức độc bản, cố vấn chọn lọc và nuôi dưỡng sự sáng suốt nội tâm.",
            watchOut: "Ép tăng trưởng số lượng ồn ào trong năm 7 trầm tĩnh thay vì nâng cao uy tín, biên lợi nhuận và chiều sâu."
          }
        },
        {
          year: 2031,
          ageTurning: 66,
          uy: "6",
          uyRoot: 6,
          pyComp: "17/8",
          pyHoriz: "26/8",
          pyRoot: 8,
          essence: "18/9",
          en: {
            theme: "Executive Crown & Legacy Scale (PY 17/8 Echoes Birthday!)",
            focus: "Personal Year 17/8 mirrors Birthday 17/8 alongside humanitarian Essence 18/9: harvest commercial stature, institutionalize wealth, and direct enduring philanthropic impact.",
            watchOut: "Micromanaging mature structures—exercise 17/8 “success through detachment” and empower trusted successors."
          },
          vi: {
            theme: "Vương Miện Điều Hành & Quy Mô Di Sản (17/8 Trùng Ngày Sinh!)",
            focus: "Năm Cá Nhân 17/8 vang vọng Ngày Sinh 17/8 song hành Tinh Chất 18/9 nhân văn: thu hoạch thành quả thương mại lớn, bảo toàn tài sản và mở rộng ảnh hưởng xã hội.",
            watchOut: "Kiểm soát chi tiết các hệ thống đã trưởng thành—hãy vận dụng tinh thần 17/8 ung dung và trao quyền cho lớp kế cận."
          }
        }
      ],
      monthlyFocus: [
        {
          m: 1,
          nameEn: "January",
          nameVi: "Tháng 1",
          formula: "PY(4) + 1 = 5 · Momentum 8/10",
          pm: "5",
          pmRoot: 5,
          um11: "12/3",
          um2: "3",
          tags: ["launch", "build"],
          themeEn: "Catalyst Kickoff & Identity Shift (8/10)",
          themeVi: "Khởi Động Xúc Tác & Đổi Chữ Ký (8/10)",
          actionEn: "Standardize ROBERT D BECKER across all brand assets (Jan 1–15); install your 90-min Bridge-4 Solo Sovereign Block; frame 2027 pivot scope.",
          actionVi: "Đồng bộ ROBERT D BECKER trên mọi hồ sơ/chữ ký (01–15/01); thiết lập khung 90 phút sáng theo Cầu nối 4; chốt phạm vi xoay trục 2027.",
          watchEn: "Avoid impulsive outlays or shiny tangents before the written blueprint is locked.",
          watchVi: "Tránh chi tiêu bốc đồng hoặc rẽ sang nhánh phụ trước khi khóa bản thiết kế bằng văn bản."
        },
        {
          m: 2,
          nameEn: "February",
          nameVi: "Tháng 2",
          formula: "PY(4) + 2 = 6 · Momentum 8/10",
          pm: "6",
          pmRoot: 6,
          um11: "13/4",
          um2: "4",
          tags: ["build"],
          themeEn: "Workspace Alignment & Value Anchor (8/10)",
          themeVi: "Căn Chỉnh Không Gian & Neo Giá Trị (8/10)",
          actionEn: "Post-Feb 4 Li Chun, rotate desk to SW Sheng Qi (218°–247.5°) & bed headboard NW Tian Yi; convene roadmap dialogues with spouse & top allies facing West.",
          actionVi: "Sau Lập Xuân 04/02, xoay bàn hướng Tây Nam (218°–247.5°) & đầu giường Tây Bắc; họp định hướng cùng gia đình và 3–5 cộng sự thân tín nhìn hướng Tây.",
          watchEn: "Do not over-commit to rescuing others’ errands at the cost of Q1 foundation work.",
          watchVi: "Không ôm việc vặt của người khác làm ảnh hưởng tiến độ dựng nền Quý 1."
        },
        {
          m: 3,
          nameEn: "March",
          nameVi: "Tháng 3",
          formula: "PY(4) + 3 = 7 · Momentum 5/10 ★",
          pm: "7",
          pmRoot: 7,
          isBirthday: true,
          um11: "14/5",
          um2: "5",
          tags: ["audit", "milestone"],
          themeEn: "62nd Birthday Ego-Audit & Essence 16/7 Shift (5/10)",
          themeVi: "Sinh Nhật 62 & Chuyển Sang Tinh Chất 16/7 (5/10)",
          actionEn: "Hold a 48-hour solo strategy retreat around Mar 17 (age 62); audit offers, margins, and outdated titles ready for voluntary retirement; lock your flagship offer.",
          actionVi: "Nghỉ chiến lược tĩnh lặng 48 giờ quanh ngày 17/03 (tuổi 62); rà soát sản phẩm, biên lợi nhuận và các vai trò cũ sẵn sàng buông bỏ; chốt một mũi nhọn duy nhất.",
          watchEn: "Expect quieter external traction; never misread restorative reflection as stalled progress.",
          watchVi: "Nhịp bên ngoài trầm hơn là hoàn toàn tự nhiên; đừng nhầm sự tĩnh tại tái tạo với việc bị chững lại."
        },
        {
          m: 4,
          nameEn: "April",
          nameVi: "Tháng 4",
          formula: "PY(4) + 4 = 8 · Momentum 9/10",
          pm: "8",
          pmRoot: 8,
          um11: "15/6",
          um2: "6",
          tags: ["build", "launch"],
          themeEn: "Executive Architecture & Commercial Power (9/10)",
          themeVi: "Kiến Trúc Điều Hành & Sức Mạnh Thương Mại (9/10)",
          actionEn: "Set pricing, contracts, capital budgets, and delivery rails; engage full Birthday 17/8 executive authority.",
          actionVi: "Chốt bảng giá, hợp đồng, ngân sách vốn và đường ray vận hành; phát huy trọn bản lĩnh điều hành của Ngày Sinh 17/8.",
          watchEn: "Guard against authoritarian tone or over-controlling collaborators.",
          watchVi: "Tránh giọng điệu áp đặt hoặc kiểm soát quá chặt các cộng sự."
        },
        {
          m: 5,
          nameEn: "May",
          nameVi: "Tháng 5",
          formula: "PY(4) + 5 = 9 · Momentum 6/10",
          pm: "9",
          pmRoot: 9,
          um11: "16/7",
          um2: "7",
          tags: ["audit"],
          themeEn: "Strategic Pruning & Clean Closure (6/10)",
          themeVi: "Cắt Tỉa Chiến Lược & Khép Gọn (6/10)",
          actionEn: "Sunset low-ROI obligations, stale subscriptions, and finished legacy roles cleanly to clear full bandwidth for June.",
          actionVi: "Chấm dứt gọn gàng các nghĩa vụ hiệu quả thấp, gói dịch vụ thừa và vai trò cũ để giải phóng toàn lực cho Tháng 6.",
          watchEn: "Resist emotional nostalgia for expired chapters; let completions stay complete.",
          watchVi: "Đừng níu kéo vì hoài niệm với những chương đã hết hạn; khép gọn để bước tới nhẹ nhàng."
        },
        {
          m: 6,
          nameEn: "June",
          nameVi: "Tháng 6",
          formula: "PY(4) + 6 = 10/1 · Momentum 9/10",
          pm: "10/1",
          pmRoot: 1,
          um11: "17/8",
          um2: "8",
          tags: ["launch", "milestone"],
          themeEn: "Breakthrough Launch & Pioneer Ignition (9/10)",
          themeVi: "Khởi Chạy Đột Phá & Tiên Phong Dẫn Đầu (9/10)",
          actionEn: "Launch your flagship advisory offer or venture; execute bold outreach and claim top-billing authority.",
          actionVi: "Ra mắt chính thức dịch vụ cố vấn hoặc dự án mũi nhọn; chủ động tiếp cận thị trường và khẳng định vị thế dẫn đầu.",
          watchEn: "Do not wait for universal permission; counter Daily Karmic Lesson 1 with decisive initiative.",
          watchVi: "Đừng chờ tất cả đồng thuận; chủ động ra quyết định để hóa giải Bài học Hằng ngày số 1."
        },
        {
          m: 7,
          nameEn: "July",
          nameVi: "Tháng 7",
          formula: "PY(4) + 7 = 11/2 (Master) · Momentum 8/10",
          pm: "11/2",
          pmRoot: 2,
          isMaster: true,
          um11: "18/9",
          um2: "9",
          tags: ["milestone"],
          themeEn: "Master 11 Illumination & Key Alliances (8/10)",
          themeVi: "Khai Sáng Bậc Thầy 11 & Liên Minh Chủ Chốt (8/10)",
          actionEn: "Cultivate strategic joint ventures, mentors, and high-trust partnerships; trust heightened intuitive cues inside UY 11/2.",
          actionVi: "Xây dựng liên doanh chiến lược, kết nối cố vấn và đối tác tin cậy; lắng nghe tín hiệu trực giác sắc bén trong Năm TG 11/2.",
          watchEn: "Avoid nervous tension or passive waiting; turn inspiration into concrete next steps.",
          watchVi: "Tránh căng thẳng thần kinh hoặc chờ đợi thụ động; biến cảm hứng thành bước hành động rõ ràng."
        },
        {
          m: 8,
          nameEn: "August",
          nameVi: "Tháng 8",
          formula: "PY(4) + 8 = 12/3 · Momentum 9/10",
          pm: "12/3",
          pmRoot: 3,
          um11: "19/1",
          um2: "10/1",
          tags: ["launch"],
          themeEn: "Voice, Visibility & Creative Surge (9/10)",
          themeVi: "Tiếng Nói, Hiện Diện & Sáng Tạo Thăng Hoa (9/10)",
          actionEn: "Publish, speak, pitch, and teach—resonating directly with Daily Soul Urge 12/3, Bridge 3, and Harvest Cycle 21/3.",
          actionVi: "Xuất bản, diễn thuyết, thuyết trình và chia sẻ tri thức—cộng hưởng trực tiếp Linh Hồn 12/3, Cầu nối 3 và Giai đoạn Thu hoạch 21/3.",
          watchEn: "Curb off-the-cuff remarks or scattering energy across too many channels at once.",
          watchVi: "Tiết chế phát ngôn ngẫu hứng và tránh dàn trải năng lượng lên quá nhiều kênh cùng lúc."
        },
        {
          m: 9,
          nameEn: "September",
          nameVi: "Tháng 9",
          formula: "PY(4) + 9 = 13/4 (Karmic) · Momentum 6/10",
          pm: "13/4",
          pmRoot: 4,
          isKarmic: true,
          um11: "20/2",
          um2: "11/2",
          tags: ["build", "audit"],
          themeEn: "Double-4 Systems Audit & Discipline Test (6/10)",
          themeVi: "Kiểm Toán Hệ Thống Kép Số 4 (6/10)",
          actionEn: "Stress-test SOPs, accounting, delivery quality, and physical routines; clear administrative bottlenecks before October’s surge.",
          actionVi: "Kiểm thử quy trình SOP, sổ sách kế toán, chất lượng bàn giao và nhịp tập luyện; giải tỏa mọi nút thắt hành chính trước cú bứt phá Tháng 10.",
          watchEn: "Zero shortcuts tolerated; friction peaks wherever foundational steps were rushed in August.",
          watchVi: "Không có ngoại lệ cho đường tắt; mọi khâu làm vội trong Tháng 8 sẽ đòi hỏi chỉnh lại kỹ càng."
        },
        {
          m: 10,
          nameEn: "October",
          nameVi: "Tháng 10",
          formula: "PY(4) + 10 = 14/5 (Peak!) · Momentum 10/10",
          pm: "14/5",
          pmRoot: 5,
          isKarmic: true,
          um11: "21/3",
          um2: "12/3",
          tags: ["launch", "milestone"],
          themeEn: "Peak Pivot Preview & Market Acceleration (10/10 ★)",
          themeVi: "Đỉnh Cao Chuyển Trục & Tăng Tốc Thị Trường (10/10 ★)",
          actionEn: "Execute 2027’s boldest expansion, strategic travel, or marquee deal—previewing 2028’s full-throttle PY 14/5 velocity!",
          actionVi: "Triển khai cú mở rộng táo bạo nhất năm 2027, chuyến công tác chiến lược hoặc thương vụ điểm nhấn—bước chạy đà cho Năm CN 2028 (14/5)!",
          watchEn: "Maintain 14/5 guardrails—read every contract clause twice and pace nervous energy.",
          watchVi: "Giữ kỷ luật 14/5—đọc kỹ mọi điều khoản hợp đồng hai lần và điều tiết nhịp thần kinh."
        },
        {
          m: 11,
          nameEn: "November",
          nameVi: "Tháng 11",
          formula: "PY(4) + 11 = 15/6 · Momentum 8/10",
          pm: "15/6",
          pmRoot: 6,
          um11: "22/4",
          um2: "13/4",
          tags: ["build", "milestone"],
          themeEn: "Community Harvest & Trusted Stewardship (8/10)",
          themeVi: "Gặt Hái Cộng Đồng & Bảo Trợ Tin Cậy (8/10)",
          actionEn: "Strengthen client and family bonds, host appreciation gatherings, and lock recurring retainers as PM 15/6 meets Master UM 22/4.",
          actionVi: "Gắn kết khách hàng và gia đình, tổ chức tri ân ấm cúng và khóa các hợp đồng duy trì dài hạn khi Tháng 15/6 gặp Tháng TG 22/4.",
          watchEn: "Avoid rescuing others’ crises or slipping into rigidity during domestic conversations.",
          watchVi: "Tránh gánh thay khủng hoảng của người khác hoặc quá cứng nhắc trong chuyện gia đình."
        },
        {
          m: 12,
          nameEn: "December",
          nameVi: "Tháng 12",
          formula: "PY(4) + 12 = 16/7 (Karmic) · Momentum 5/10",
          pm: "16/7",
          pmRoot: 7,
          isKarmic: true,
          um11: "23/5",
          um2: "14/5",
          tags: ["audit"],
          themeEn: "Deep Refinement Before 2028 Liftoff (5/10)",
          themeVi: "Tinh Lọc Sâu Trước Cú Cất Cánh 2028 (5/10)",
          actionEn: "Conduct an ego-free annual audit (mirroring Essence 16/7), polish your 2028 launch kit, and restore physical vitality.",
          actionVi: "Thực hiện tổng kết năm trung thực không bản ngã (khớp Tinh Chất 16/7), hoàn thiện bộ công cụ 2028 và nạp đầy thể lực.",
          watchEn: "Avoid forcing aggressive year-end sales in quiet energy; prepare calmly for Jan 2028 liftoff.",
          watchVi: "Đừng ép doanh số gấp gáp giữa nhịp trầm cuối năm; chuẩn bị bình tĩnh cho cú bứt tốc Tháng 1/2028."
        }
      ],
      dailyGuidance: {
        1: {
          en: {
            title: "Sovereign Initiation (Counter Daily Lesson 1)",
            aff: "I claim my morning priority first and lead with decisive clarity.",
            prompt: "What flagship action deserves your first 90 uninterrupted minutes today before answering others?"
          },
          vi: {
            title: "Khởi Xướng Tự Chủ (Cân Bằng Bài Học 1)",
            aff: "Mình bảo vệ ưu tiên hàng đầu buổi sáng và dẫn dắt bằng sự dứt khoát rõ ràng.",
            prompt: "Hành động mũi nhọn nào xứng đáng nhận 90 phút tập trung đầu tiên hôm nay trước khi mở tin nhắn?"
          }
        },
        2: {
          en: {
            title: "Diplomatic Listening (Hidden Passion 2)",
            aff: "A calm three-second pause reveals the deeper truth in every room.",
            prompt: "Which key ally or negotiation today benefits more from thoughtful listening than rapid persuasion?"
          },
          vi: {
            title: "Lắng Nghe Ngoại Giao (Đam Mê Ẩn 2)",
            aff: "Khoảng dừng ba giây điềm tĩnh giúp mình đọc thấu điều cốt lõi trong mọi căn phòng.",
            prompt: "Cuộc trao đổi hay đối tác nào hôm nay sẽ tiến xa hơn nhờ sự lắng nghe tinh tế thay vì vội thuyết phục?"
          }
        },
        3: {
          en: {
            title: "Voice of the Harvest (Soul Urge 12/3 & Bridge 3)",
            aff: "I share hard-won wisdom aloud with warmth, wit, and clarity.",
            prompt: "What insight, essay, or candid counsel is ready to be spoken or published today?"
          },
          vi: {
            title: "Tiếng Nói Mùa Thu Hoạch (Linh Hồn 12/3 & Cầu Nối 3)",
            aff: "Mình cất tiếng chia sẻ trí tuệ tích lũy bằng sự ấm áp, sắc sảo và hào sảng.",
            prompt: "Góc nhìn, bài viết hay lời cố vấn giá trị nào hôm nay cần được chia sẻ rộng rãi?"
          }
        },
        4: {
          en: {
            title: "Forging the Chariot (Bridge 4 & 2027 PY 4)",
            aff: "Chosen daily structure liberates my energy and compounds lasting wealth.",
            prompt: "Which single workflow, financial line item, or unfinished detail will you bolt down cleanly today?"
          },
          vi: {
            title: "Rèn Khung Cỗ Xe (Cầu Nối 4 & Năm CN 2027)",
            aff: "Cấu trúc kỷ luật tự chọn giải phóng năng lượng và tích lũy thành quả bền vững.",
            prompt: "Quy trình, khoản mục tài chính hay chi tiết tồn đọng nào hôm nay bạn sẽ khóa gọn hoàn chỉnh?"
          }
        },
        5: {
          en: {
            title: "Disciplined Freedom (Double 14/5 Alignment)",
            aff: "I move with agile curiosity while honoring my chosen boundaries.",
            prompt: "Where can you pivot smartly or test a fresh angle today without scattering your core focus?"
          },
          vi: {
            title: "Tự Do Trong Kỷ Luật (Bộ Đôi 14/5)",
            aff: "Mình xoay chuyển linh hoạt đầy hứng khởi trong khi vẫn giữ vững ranh giới đã chọn.",
            prompt: "Bạn có thể thử một góc tiếp cận mới mẻ nào hôm nay mà không làm loãng mục tiêu trọng tâm?"
          }
        },
        6: {
          en: {
            title: "Discriminating Stewardship (Pinnacle 6 & Balance 15/6)",
            aff: "I give from genuine fullness and protect the sanctuary that sustains me.",
            prompt: "How can you anchor home harmony or trusted counsel today without absorbing someone else’s crisis?"
          },
          vi: {
            title: "Bảo Trợ Tỉnh Thức (Đỉnh Cao 6 & Cân Bằng 15/6)",
            aff: "Mình trao đi từ nguồn lực sung mãn và giữ gìn bình yên cho tổ ấm của chính mình.",
            prompt: "Làm sao để vun đắp sự ấm áp cho gia đình hoặc cộng sự hôm nay mà không ôm việc thay họ?"
          }
        },
        7: {
          en: {
            title: "Mountain Stillness (Kua 8 & Essence 16/7)",
            aff: "Quiet due diligence sharpens my judgment and keeps my path ego-free.",
            prompt: "What assumption, offer, or habit deserves 30 minutes of honest, unhurried review in Northeast stillness today?"
          },
          vi: {
            title: "Tĩnh Tại Sơn Nhạc (Kua 8 & Tinh Chất 16/7)",
            aff: "Sự tĩnh lặng thẩm định sâu giúp phán đoán của mình sắc bén và không bị bản ngã chi phối.",
            prompt: "Giả định, kế hoạch hay thói quen nào hôm nay cần 30 phút soi chiếu trung thực trong tĩnh lặng?"
          }
        },
        8: {
          en: {
            title: "Executive Detachment (Birthday 17/8 · Star of the Magi)",
            aff: "I exercise mature financial command with calm judgment and generous credit.",
            prompt: "What high-leverage pricing decision, contract, or asset move calls for crisp 17/8 authority today?"
          },
          vi: {
            title: "Bản Lĩnh Điều Hành Ung Dung (Ngày Sinh 17/8)",
            aff: "Mình điều hành tài chính và chiến lược bằng sự điềm tĩnh, chuẩn xác và hào phóng ghi nhận.",
            prompt: "Quyết định định giá, hợp đồng hay nước cờ tài sản nào hôm nay cần sự dứt khoát của 17/8?"
          }
        },
        9: {
          en: {
            title: "The Sceptre’s Horizon (Expression & Chaldean 45/9)",
            aff: "I release what has served its season so higher-impact leadership can rise.",
            prompt: "What legacy commitment or minor distraction can you gracefully close today to serve your wider 45/9 mission?"
          },
          vi: {
            title: "Tầm Nhìn Quyền Trượng (Sứ Mệnh & Chaldean 45/9)",
            aff: "Mình buông nhẹ những điều đã tròn vai để nhường chỗ cho tầm ảnh hưởng lớn lao hơn.",
            prompt: "Cam kết cũ hay bận tâm nhỏ nào hôm nay đã sẵn sàng khép lại để phục vụ sứ mệnh 45/9?"
          }
        },
        11: {
          en: {
            title: "Master 11/2 Day · Illuminated Timing",
            aff: "I honor intuitive precision and translate every flash of insight into practical action.",
            prompt: "What subtle pattern or alliance opportunity caught your eye today—and what concrete next step locks it in?"
          },
          vi: {
            title: "Ngày Bậc Thầy 11/2 · Thời Điểm Khai Sáng",
            aff: "Mình trân trọng trực giác sắc bén và chuyển hóa mỗi tia sáng thành hành động cụ thể.",
            prompt: "Tín hiệu tinh tế hay cơ hội hợp tác nào xuất hiện hôm nay—và bước đi thực tế nào sẽ chốt gọn nó?"
          }
        },
        22: {
          en: {
            title: "Master 22/4 Day · Architectural Scale",
            aff: "I verify the facts and build enduring structures one disciplined stone at a time.",
            prompt: "What visionary 45/9 goal can you translate into a repeatable system or written blueprint today?"
          },
          vi: {
            title: "Ngày Bậc Thầy 22/4 · Quy Mô Kiến Tạo",
            aff: "Mình kiểm chứng dữ kiện rõ ràng và dựng nên công trình bền vững từ từng viên đá kỷ luật.",
            prompt: "Mục tiêu tầm cỡ 45/9 nào hôm nay có thể được phác thảo thành một quy trình chuẩn hoặc bản thiết kế cụ thể?"
          }
        }
      }
    },
    chaldean: {
      subtitle: {
        en: "Cheiro’s ancient 1–8 phonetic vibration audit: condensing ROBERT DALE BECKER (54/9) → ROBERT D BECKER (45/9 “The Sceptre”) locks East and West onto the exact same 45/9 harmonic.",
        vi: "Kiểm chứng âm vị Chaldean 1–8 của Cheiro: rút gọn ROBERT DALE BECKER (54/9) → ROBERT D BECKER (45/9 “Quyền Trượng”) khóa chặt Đông và Tây vào cùng một tần số 45/9."
      },
      comparisonBanner: {
        birthBannerSuffix: {
          en: "Chaldean 54/9 (22+13+19) · 5 Divergent Tiles (O, R, T)",
          vi: "Chaldean 54/9 (22+13+19) · 5 Ô Khác Giá Trị (O, R, T)"
        },
        dailyBannerSuffix: {
          en: "Chaldean 45/9 “The Sceptre” (22+4+19) · Drops DALE",
          vi: "Chaldean 45/9 “Quyền Trượng” (22+4+19) · Bỏ DALE"
        },
        summaryHeader: {
          en: "EAST = WEST 45/9 LOCK",
          vi: "ĐỒNG NHẤT ĐÔNG–TÂY 45/9"
        },
        summaryValue: "45/9 Sceptre",
        summarySubtext: {
          en: "Pyth 45/9 · Chald 45/9",
          vi: "Pyth 45/9 · Chald 45/9"
        }
      },
      compounds: [
        {
          num: "45/9",
          nameEn: "“The Sceptre” — Command & Intellectual Reward ★",
          nameVi: "“Quyền Trượng” — Uy Quyền & Thành Quả Trí Tuệ ★",
          whereEn: "Daily Operating Signature ROBERT D BECKER (22 + 4 + 19 = 45 → 9)",
          whereVi: "Chữ Ký Hằng Ngày ROBERT D BECKER (22 + 4 + 19 = 45 → 9)",
          cheiroEn: "Belonging to Cheiro’s prestigious 27/36/45 “Sceptre” series, 45/9 signifies authority, strategic command, and rich intellectual and commercial reward for executing one’s own original ideas.",
          cheiroVi: "Thuộc chuỗi “Quyền Trượng” 27/36/45 danh giá của Cheiro, hợp số 45/9 biểu trưng cho uy thế lãnh đạo, bản lĩnh chiến lược và phần thưởng xứng đáng khi triển khai ý tưởng của chính mình.",
          goodmanEn: "Remarkably, 45/9 locks identically onto his Pythagorean Component Expression (45/9)—confirming clean East–West signal alignment for contracts, advisory leadership, and scale.",
          goodmanVi: "Đặc biệt hiếm có, 45/9 trùng khớp tuyệt đối với Sứ Mệnh Pythagoras (45/9)—xác nhận tín hiệu Đông–Tây trong trẻo cho hợp đồng, cố vấn cấp cao và mở rộng quy mô."
        },
        {
          num: "54/9",
          nameEn: "Persuasive Mercury–Rahu Power (Above 52 Canon)",
          nameVi: "Sức Thuyết Phục Thủy–La Hầu (Vượt Chuẩn 52)",
          whereEn: "Full Birth Name ROBERT DALE BECKER (22 + 13 + 19 = 54 → 9)",
          whereVi: "Họ Tên Khai Sinh ROBERT DALE BECKER (22 + 13 + 19 = 54 → 9)",
          cheiroEn: "Because Cheiro’s classical compound lexicon concludes at 52 (for the 52 weeks of the year), 54 sits outside the classical table—read in modern Chaldean practice as persuasive Mercury (5) + Rahu (4) energy demanding steady consistency and humility.",
          cheiroVi: "Do bảng hợp số cổ điển của Cheiro kết thúc ở 52 (tương ứng 52 tuần trong năm), 54 nằm ngoài chuẩn cổ—được Chaldean hiện đại đọc là sức thuyết phục kết hợp Sao Thủy (5) và La Hầu (4), đòi hỏi sự bền bỉ và khiêm nhường.",
          goodmanEn: "Retaining 54/9 for legal records while deploying 45/9 daily lifts DALE’s 13/4 turbulence and steps cleanly inside Cheiro’s classical command series.",
          goodmanVi: "Giữ 54/9 trên giấy tờ pháp lý trong khi dùng 45/9 hằng ngày giúp bỏ qua nhiễu động 13/4 của DALE và bước gọn vào chuỗi Quyền Trượng cổ điển."
        },
        {
          num: "19/1",
          nameEn: "“The Prince of Heaven” (Honor & Triumph)",
          nameVi: "“Hoàng Tử Thiên Đàng” (Danh Dự & Vinh Quang)",
          whereEn: "Surname BECKER (B2+E5+C3+K2+E5+R2 = 19 → 10/1)",
          whereVi: "Họ BECKER (2+5+3+2+5+2 = 19 → 10/1)",
          cheiroEn: "Symbolized by the Sun and Mars, Cheiro hails 19 as one of the most fortunate compounds in Chaldean lore—promising honor, esteem, leadership, and triumph over trials.",
          cheiroVi: "Mang biểu tượng Mặt Trời và Sao Hỏa, Cheiro xếp 19 vào nhóm hợp số cát tường bậc nhất—hứa hẹn uy tín, sự kính trọng, bản lĩnh dẫn dắt và thắng lợi sau thử thách.",
          goodmanEn: "Creates a rich East–West contrast with Western Pythagorean 19/1 cautions: claim your natural BECKER authority boldly while sharing credit and delegating generously.",
          goodmanVi: "Tạo đối chiếu Đông–Tây thú vị với lưu ý 19/1 của phương Tây: hãy khẳng định uy tín họ BECKER mạnh mẽ đi cùng sự chia sẻ công trạng và ủy quyền rộng rãi."
        },
        {
          num: "22/4",
          nameEn: "Visionary Scale & Clear-Eyed Verification",
          nameVi: "Quy Mô Kiến Tạo & Thẩm Định Tỉnh Táo",
          whereEn: "First Name ROBERT (R2+O7+B2+E5+R2+T4 = 22 → 4)",
          whereVi: "Tên Chính ROBERT (2+7+2+5+2+4 = 22 → 4)",
          cheiroEn: "Cheiro’s classical text cautions 22 against illusion, daydreaming, or placing blind trust in poor advisers; modern Chaldean business guides read 22 as Master Builder scale once grounded in facts.",
          cheiroVi: "Văn bản cổ của Cheiro nhắc 22 tránh ảo tưởng hoặc đặt niềm tin mù quáng vào cố vấn thiếu chuẩn; còn Chaldean kinh doanh hiện đại xem 22 là tầm vóc Kiến tạo Bậc Thầy khi có kiểm chứng thực tế.",
          goodmanEn: "Reinforces Robert’s 16/7 due-diligence rule: verify every partner’s numbers firsthand before committing capital or reputation.",
          goodmanVi: "Củng cố nguyên tắc thẩm định 16/7 của Robert: luôn tự kiểm chứng số liệu và cam kết của đối tác trước khi đặt vốn hoặc uy tín."
        },
        {
          num: "13/4 → 4",
          nameEn: "Transformative Disruption → Grounded Anchor",
          nameVi: "Biến Động Chuyển Hóa → Điểm Neo Vững Chắc",
          whereEn: "Middle Segment Shift: DALE (4+1+3+5 = 13/4) → Daily D (4)",
          whereVi: "Chuyển Đổi Tên Đệm: DALE (4+1+3+5 = 13/4) → Hằng Ngày D (4)",
          cheiroEn: "Cheiro explicitly notes 13 is “not unlucky, as often supposed,” yet links it to upheaval and sudden changes of plans—demanding strict wisdom to harness its transformative force.",
          cheiroVi: "Cheiro nhấn mạnh 13 “không hề xui xẻo như lời đồn”, nhưng gắn liền với sự xáo trộn và thay đổi kế hoạch đột ngột—đòi hỏi bản lĩnh cao để chế ngự.",
          goodmanEn: "Condensing DALE to pure D (4) keeps the stabilizing Rahu/Uranus structural anchor intact while removing 13’s recurring detour friction from everyday business.",
          goodmanVi: "Rút gọn DALE thành chữ D (4) thuần khiết giúp giữ trọn điểm neo cấu trúc vững vàng mà loại bỏ ma sát rẽ ngang của 13 khỏi giao dịch hằng ngày."
        }
      ]
    },
    playbook: {
      paradoxMasteryLabel: {
        en: "Integration Strategy:",
        vi: "Chiến Lược Dung Hòa:"
      },
      journalPlaceholder: {
        en: "Record your 2027–2029 Chariot blueprint, ego-audit notes, or daily reflections here (stored privately in this browser)...",
        vi: "Ghi lại bản thiết kế Cỗ Xe 2027–2029, nhật ký rà soát bản ngã hoặc chiêm nghiệm hằng ngày của bạn tại đây (chỉ lưu riêng trên trình duyệt này)..."
      },
      paradoxes: [
        {
          id: "freedom-structure",
          numbers: "Double 14/5 + RT 5 ↔ Bridge 4 + Missing Lo Shu 4 + 2027 PY 13/4",
          en: {
            title: "The Structure-Unlocks-Freedom Paradox",
            friction: "Double 14/5 (Life Path & Maturity) plus lateral Rational Thought 5 resist cages and crave fresh horizons, yet Bridge 4, missing Lo Shu 4 (1 digit shy of Golden Raj Yog), and 2027 PY 13/4 demand methodical systems without shortcuts.",
            strategy: "Treat structure as the steel chassis of your Chariot—not a cage. Lock a fixed 90-minute morning Solo Sovereign Block and one monthly cash-flow sheet so repeatable order multiplies your 5 agility into 2028 liftoff."
          },
          vi: {
            title: "Nghịch Lý Kỷ Luật Mở Khóa Tự Do",
            friction: "Bộ đôi 14/5 (Đường Đời & Trưởng Thành) cùng Tư duy Lý trí 5 dị ứng với khuôn khổ gò bó và khao khát đột phá, nhưng Cầu nối 4, ô Lo Shu 4 khuyết và Năm CN 2027 (13/4) lại đòi hỏi hệ thống bài bản không đi đường tắt.",
            strategy: "Hãy xem kỷ luật là khung thép của Cỗ Xe Chuyển Đổi—không phải chiếc lồng. Giữ cố định 90 phút sáng tự chủ và một bảng dòng tiền định kỳ hằng tháng để sự ngăn nắp nhân đôi sức bật số 5 cho năm 2028."
          }
        },
        {
          id: "steward-sovereign",
          numbers: "Daily Lesson 1 + HP 2 + Pers 33/6 ↔ Lo Shu 11 + Birthday 17/8",
          en: {
            title: "The Generous Mentor vs. Lead Author Paradox",
            friction: "Condensing DALE → D drops his lone A(1) while amplifying diplomatic Hidden Passion 2 and protective 6/33/6 stewardship—risking over-accommodating others’ agendas before his own flagship venture.",
            strategy: "Draw deliberately on immutable Lo Shu double-11 and Birthday 17/8: complete your own top pioneering deliverable in the first 90 minutes of every workday before stepping into counsel or mediation."
          },
          vi: {
            title: "Nghịch Lý Cố Vấn Hào Phóng vs. Người Cầm Lái",
            friction: "Rút gọn DALE → D bỏ chữ A(1) duy nhất đồng thời tăng mạnh ngoại giao số 2 và bảo trợ 6/33/6—dễ khiến Robert ưu tiên giải quyết việc của người khác trước dự án mũi nhọn của chính mình.",
            strategy: "Kích hoạt cặp 11 bẩm sinh trên Lo Shu và Ngày Sinh 17/8: luôn hoàn thành ưu tiên tiên phong của bản thân trong 90 phút đầu ngày trước khi nhận lời cố vấn hay hòa giải."
          }
        },
        {
          id: "southeast-paradox",
          numbers: "Missing Lo Shu 4 (SE Wood) ↔ Male Kua 8 SE Jue Ming (Metal)",
          en: {
            title: "The Southeast (4) Feng Shui Paradox",
            friction: "Missing Lo Shu digit 4 belongs to Southeast (Wood), yet for Male Kua 8, Southeast is Jue Ming (Total Loss — Metal star), meaning aggressive Southeast activation would backfire.",
            strategy: "Keep Southeast quiet, spotless, and low-traffic, drained calmly with navy/slate Water accents (zero Metal). Feed missing Wood 4 personally through a solid timber desk, wooden pen, fixed weekly ledger, and one thriving green plant in the East (simultaneously draining East’s Liu Sha)!"
          },
          vi: {
            title: "Nghịch Lý Phong Thủy Cung Đông Nam (Số 4)",
            friction: "Ô Lo Shu số 4 khuyết thuộc cung Đông Nam (hành Mộc), nhưng với Nam Kua 8 thì Đông Nam lại là Tuyệt Mệnh (sao Kim)—nên kích hoạt mạnh ở Đông Nam sẽ phản tác dụng.",
            strategy: "Giữ cung Đông Nam yên tĩnh, gọn sạch, tiết giảm nhẹ bằng sắc Thủy (xanh navy/xám đá, bỏ đồ Kim loại). Nuôi hành Mộc số 4 qua bàn làm việc gỗ tự nhiên, bút gỗ, sổ tuần cố định và một chậu cây xanh hướng Đông (tiện hóa giải luôn Lục Sát)!"
          }
        },
        {
          id: "ego-humility",
          numbers: "Birthday 17/8 + Cornerstone R(9) ↔ Essence 16/7 + Kua 8 Stillness",
          en: {
            title: "The Executive Drive vs. Ego-Free Audit Paradox",
            friction: "Formidable 17/8 command and fast Capstone T(2) drive can tempt control or impatience when external traction feels slower during reflective 7 months and 2027’s build phase.",
            strategy: "Embrace 16/7 voluntary reinvention and Decoz’s 17/8 key (“success through detachment”): invite candid feedback, retire outdated titles voluntarily in March 2027, and trust that quiet steel-forging powers 2028’s effortless surge."
          },
          vi: {
            title: "Nghịch Lý Uy Quyền Điều Hành vs. Rà Soát Không Bản Ngã",
            friction: "Uy thế 17/8 cùng nhịp nhanh của Chữ cuối T(2) dễ tạo cảm giác muốn kiểm soát hoặc nóng ruột trong các tháng số 7 trầm lắng và năm xây nền 2027.",
            strategy: "Đón nhận tinh thần tái sinh tự nguyện 16/7 và bí quyết 17/8 (“thành công nhờ sự ung dung”): lắng nghe phản biện thẳng thắn, tự nguyện buông vai trò cũ vào Tháng 3/2027 để khung thép sẵn sàng cho cú bứt tốc 2028."
          }
        }
      ],
      domains: [
        {
          id: "four-wheeled-chariot",
          en: {
            title: "The Four-Wheeled Chariot & Name-Shift Protocol",
            summary: "North Star: Operate as a Sovereign Catalyst & Trusted Mentor-Architect—monetizing discernment, voice (3), and strategic reach (45/9) rather than exhaustive manual labor.",
            checks: [
              "Wheel 1 · Engine (Superpowers): Lead with your Lo Shu Central Cross (3–5–7 Empathy + 9–5–1 Will), Birthday 17/8 judgment, Rational Thought 5 agility, and Hidden Passion 2 diplomacy.",
              "Wheel 2 · Chassis (Identity): Use ROBERT D BECKER / Robert D. Becker uniformly across email, LinkedIn, domain, cards, and contracts to lock Chaldean 45/9 (“The Sceptre”) & Master 33/6 Personality.",
              "Wheel 3 · Gearbox (Timing): Honor 2027 Build (PY 13/4 × Ess 16/7) → 2028 Open Throttle (PY 14/5) → 2029 Sovereign Harvest (PY 15/6 × Ess 12/3).",
              "Wheel 4 · Road Grip (Kua 8 Sanctuary): Face SW (218°–247.5°) at your command desk, sleep crown NW, audit ledgers in NE, and negotiate facing West."
            ]
          },
          vi: {
            title: "Cỗ Xe Bốn Bánh & Giao Thức Chuyển Đổi Chữ Ký",
            summary: "Sao Bắc Đẩu: Vận hành như Nhà Xúc Tác Tự Chủ & Kiến Trúc Sư Cố Vấn—biến bản lĩnh thẩm định, tiếng nói (3) và tầm ảnh hưởng (45/9) thành giá trị thay vì lao động nặng nhọc.",
            checks: [
              "Bánh 1 · Động Cơ (Nội Lực): Dẫn dắt bằng Chữ Thập Trung Tâm Lo Shu (3–5–7 Thấu cảm + 9–5–1 Ý chí), tầm nhìn 17/8, tốc độ Tư duy 5 và ngoại giao số 2.",
              "Bánh 2 · Khung Xe (Nhận Diện): Dùng nhất quán ROBERT D BECKER / Robert D. Becker trên email, hồ sơ, tên miền, danh thiếp và hợp đồng để khóa Chaldean 45/9 & Nhân Cách 33/6.",
              "Bánh 3 · Hộp Số (Thời Điểm): Tôn trọng đúng nhịp 2027 Đóng Khung (CN 13/4 × TC 16/7) → 2028 Tăng Tốc (CN 14/5) → 2029 Thu Hoạch (CN 15/6 × TC 12/3).",
              "Bánh 4 · Độ Bám Đường (Không Gian Kua 8): Quay bàn hướng Tây Nam (218°–247.5°), đầu giường Tây Bắc, góc sổ sách Đông Bắc và đàm phán nhìn hướng Tây."
            ]
          }
        },
        {
          id: "launch-90-days",
          en: {
            title: "90-Day Launch Checklist (January – March 2027)",
            summary: "Execute five high-leverage foundation moves across Q1 2027 before April’s executive architecture (PM 8) and June’s flagship launch (PM 10/1).",
            checks: [
              "Jan 1–15 (PM 5): Standardize Robert D. Becker / ROBERT D BECKER uniformly across email signatures, advisory letterhead, bios, and domain assets.",
              "Jan 15–31 (PM 5): Install your fixed 90-minute morning Solo Sovereign Block (countering Daily Lesson 1 & missing Lo Shu 4) plus a single monthly cash-flow/KPI sheet (Lo Shu 8).",
              "Feb 4–28 (Post-Li Chun, PM 6): Take clean compass readings; rotate desk SW (218°–247.5°), bed headboard NW (or W), tidy NE & SE (navy/slate Water), and place one green plant in East.",
              "Feb 15–28 (PM 6): Convene 2027–2029 alignment dialogues with spouse, family, and top 3–5 trusted allies seated facing West (Yan Nian).",
              "Mar 15–24 (PM 7 → Essence 16/7): Take a 48-hour Age-62 Birthday Ego-Audit retreat around Mar 17; retire outdated titles and lock the one flagship offer for April–June."
            ]
          },
          vi: {
            title: "Danh Mục Khởi Động 90 Ngày (Tháng 1 – Tháng 3/2027)",
            summary: "Thực hiện năm bước kiến tạo đòn bẩy cao trong Quý 1/2027 trước khi chốt kiến trúc thương mại Tháng 4 (8) và ra mắt mũi nhọn Tháng 6 (10/1).",
            checks: [
              "01–15/01 (Tháng 5): Đồng bộ Robert D. Becker / ROBERT D BECKER trên chữ ký email, hồ sơ cố vấn, tiêu đề thư và tài sản số.",
              "15–31/01 (Tháng 5): Thiết lập khung 90 phút sáng tự chủ (cân bằng Bài học 1 & khuyết Lo Shu 4) cùng một bảng dòng tiền/KPI cố định hằng tháng (Lo Shu 8).",
              "04–28/02 (Sau Lập Xuân, Tháng 6): Đo la bàn chuẩn; xoay bàn hướng TN (218°–247.5°), đầu giường TB (hoặc T), dọn gọn ĐB & ĐN (thêm sắc Thủy xanh navy) và đặt một cây xanh hướng Đông.",
              "15–28/02 (Tháng 6): Chia sẻ lộ trình 2027–2029 cùng bạn đời, gia đình và 3–5 đồng minh chủ chốt khi ngồi nhìn hướng Tây (Diên Niên).",
              "15–24/03 (Tháng 7 → Tinh Chất 16/7): Nghỉ chiến lược 48 giờ quanh sinh nhật 62 (17/03); tự nguyện khép lại vai trò cũ và chốt đúng một gói cố vấn chủ lực cho Tháng 4–6."
            ]
          }
        },
        {
          id: "kua8-remedies",
          en: {
            title: "Kua 8 Gen Mountain Sanctuary & Lo Shu Elemental Remedies",
            summary: "Behavior first, clean uncluttered spatial cues second—leveraging the rare overlap where missing Lo Shu Earth squares (2 & 8) sit inside Auspicious West Group palaces.",
            checks: [
              "Southwest (Sheng Qi #1 · Missing Lo Shu 2): Angle command desk 218°–247.5° with warm stone, ceramic vessels, sand/ochre accents & paired lamps; pair with a 3-second listening pause.",
              "Northwest (Tian Yi #2 · 2027 1 White Double Synergy): Point bed headboard NW and anchor morning hydration/conditioning here to keep your double-14/5 body strong.",
              "Northeast (Fu Wei #4 · Missing Lo Shu 8): Keep study shelf and financial ledger spotless with raw quartz or stone; avoid heavy NE construction in 2027 (Year Breaker).",
              "East (Liu Sha) & Southeast (Jue Ming · Missing Lo Shu 4): Keep SE quiet with navy/slate Water accents (zero Metal); feed Wood 4 via a solid timber desk, wooden pen, and a vibrant green plant in the East."
            ]
          },
          vi: {
            title: "Không Gian Quẻ Cấn (Kua 8) & Hóa Giải Ngũ Hành Lo Shu",
            summary: "Thói quen là gốc, bài trí gọn sạch là trợ lực—tận dụng lợi thế hiếm có khi hai ô Thổ khuyết (2 & 8) nằm ngay trong hai cung Cát Tây Tứ Mệnh.",
            checks: [
              "Tây Nam (Sinh Khí #1 · Khuyết Lo Shu 2): Xoay bàn điều hành 218°–247.5° cùng đá tự nhiên, đồ gốm, màu cát/vàng đất và cặp đèn đôi; kết hợp thói quen dừng 3 giây lắng nghe.",
              "Tây Bắc (Thiên Y #2 · Cộng Hưởng Sao 1 Bạch 2027): Kê đầu giường hướng Tây Bắc và neo thói quen rèn thể lực/phục hồi tại đây để giữ cơ thể 14/5 luôn sung sức.",
              "Đông Bắc (Phục Vị #4 · Khuyết Lo Shu 8): Giữ kệ sách và sổ tài chính gọn sạch với đá thạch anh thô; tránh động thổ/sửa chữa lớn ở ĐB trong 2027 (Tuế Phá).",
              "Đông (Lục Sát) & Đông Nam (Tuyệt Mệnh · Khuyết Lo Shu 4): Giữ ĐN tĩnh sạch với sắc Thủy xanh navy (không để Kim loại); nuôi Mộc số 4 qua bàn gỗ thật, bút gỗ và chậu cây xanh hướng Đông."
            ]
          }
        },
        {
          id: "horizon-2027-2029",
          en: {
            title: "3-Year Horizon Milestones (2027–2029 Reinvention Arc)",
            summary: "Respect the exact PY 4 → 5 → 6 cadence across ages 61–64 so every quarter compounds cleanly into durable mentor-architect legacy.",
            checks: [
              "2027 · Build the Chariot (PY 13/4 · Ess 16/7 · Ages 61→62): Complete shift to ROBERT D BECKER; launch flagship offer in June (PM 10/1); amplify voice in August (PM 12/3); execute marquee Oct peak (PM 14/5, 10/10).",
              "2028 · Open the Throttle (PY 14/5 · Ess 16/7 · Ages 62→63): Ride exact Life Path 14/5 resonance in UY 3; scale geographic reach, speaking/publishing, and high-trust partnerships while Essence 16/7 vets every deal.",
              "2029 · Harvest & Crown the Legacy (PY 15/6 · 33/6 · Ess 12/3 · Ages 63→64): Enter joyful 12/3 flow on Mar 17 matching Harvest 21/3 & Daily Soul 12/3; consolidate wealth, domestic peace, and institutional mentorship."
            ]
          },
          vi: {
            title: "Cột Mốc 3 Năm Tái Sinh (2027–2029)",
            summary: "Tôn trọng chính xác nhịp tăng tiến Năm Cá Nhân 4 → 5 → 6 qua độ tuổi 61–64 để mỗi quý cộng hưởng thành di sản cố vấn bền vững.",
            checks: [
              "2027 · Đóng Khung Cỗ Xe (CN 13/4 · TC 16/7 · Tuổi 61→62): Hoàn tất chuyển đổi ROBERT D BECKER; ra mắt mũi nhọn Tháng 6 (10/1); khuếch đại tiếng nói Tháng 8 (12/3); chốt đỉnh cao Tháng 10 (14/5, 10/10).",
              "2028 · Mở Hết Tốc Lực (CN 14/5 · TC 16/7 · Tuổi 62→63): Hưởng trọn cộng hưởng Đường Đời 14/5 trong Năm TG 3; mở rộng thị trường, diễn thuyết và liên minh tin cậy dưới màng lọc tỉnh táo 16/7.",
              "2029 · Thu Hoạch & Đăng Quang Di Sản (CN 15/6 · 33/6 · TC 12/3 · Tuổi 63→64): Bước vào dòng sáng tạo 12/3 từ 17/03 khớp Thu Hoạch 21/3 & Linh Hồn 12/3; củng cố tài sản, tổ ấm và vị thế cố vấn."
            ]
          }
        }
      ]
    },
    auditEntries: {
      "life-path": {
        titleEn: "Life Path Number · 1965-03-17",
        titleVi: "Kiểm Chứng Số Đường Đời · 17/03/1965",
        steps: [
          "3-Cycle Component Reduction (Primary · Decoz/Goodwin): Month 03 (3) + Day 17 (1+7 = 8) + Year 1965 (1+9+6+5 = 21 → 3) = 3 + 8 + 3 = 14 → 14/5 (Karmic Debt 14/5 · Root 5)",
          "Straight Horizontal Digit Addition: 0 + 3 + 1 + 7 + 1 + 9 + 6 + 5 = 32 → 32/5 (Root 5)",
          "Full Calendar Addition: 3 + 17 + 1965 = 1985 → 1 + 9 + 8 + 5 = 23 → 23/5 (Royal Star echo · Root 5)",
          "Semi-Reduced Check: 3 + 17 + 21 = 41 → 41/5 (Root 5)"
        ],
        noteEn: "All four reduction methods converge unanimously on Root 5, while component reduction preserves the defining 14/5 Karmic Debt compound (disciplined freedom).",
        noteVi: "Cả bốn phương pháp đều hội tụ tuyệt đối về Số Gốc 5, trong đó cộng từng phần bảo toàn hợp số Nợ Nghiệp 14/5 cốt lõi (tự do trong kỷ luật)."
      },
      "birthday-sun": {
        titleEn: "Birthday 17/8 (“Star of the Magi”) & Sun / Attitude Number 11/2",
        titleVi: "Ngày Sinh 17/8 (“Ngôi Sao Hiền Triết”) & Thái Độ 11/2",
        steps: [
          "Birthday Number: Calendar Day 17 → 1 + 7 = 8 → Birthday 17/8 (Executive vision, financial instinct, enduring legacy)",
          "Sun / Attitude Number: Birth Month (3) + Reduced Birth Day (8) = 11 → Master 11/2 (Full day check: 3 + 17 = 20 → Root 2)",
          "Annual Personal Year Anchor: Sun Root 2 (= 3 + 8 → 11 → 2) combines with each Universal Year root; in 2027, Sun 11 + UY 11 also yields a latent 22 harmonic"
        ],
        noteEn: "Birthday 17/8 directly counterbalances Karmic Lesson 8 and base Lo Shu missing 8, while Sun 11/2 infuses sharp intuitive timing.",
        noteVi: "Ngày Sinh 17/8 cân bằng trực tiếp Bài học 8 và ô 8 khuyết trên Lo Shu gốc, còn Thái Độ 11/2 bồi đắp trực giác đọc thời điểm sắc bén."
      },
      "expression-birth": {
        titleEn: "Expression (Destiny) · ROBERT DALE BECKER (Birth Name)",
        titleVi: "Số Sứ Mệnh · ROBERT DALE BECKER (Tên Khai Sinh)",
        showLetters: "birth",
        steps: [
          "Segment Totals: ROBERT = 9+6+2+5+9+2 = 33 (Master 33) | DALE = 4+1+3+5 = 13 → 4 (Karmic 13/4) | BECKER = 2+5+3+2+5+9 = 26 → 8",
          "Decoz Master-Preserving Component Sum: 33 + 4 + 8 = 45 → 45/9 (Single-digit check: 6 + 4 + 8 = 18/9)",
          "Straight Horizontal Sum: 33 + 13 + 26 = 72 → 72/9 (Root 9)"
        ],
        noteEn: "Establishes his overarching humanitarian strategist mission (45/9), though birth middle DALE injects intermediate 13/4 disruption friction.",
        noteVi: "Xác lập sứ mệnh chiến lược gia nhân văn (45/9), nhưng tên đệm khai sinh DALE tạo lực cản chuyển tiếp 13/4."
      },
      "expression-daily": {
        titleEn: "Expression (Destiny) · ROBERT D BECKER (Daily Operating Name)",
        titleVi: "Số Sứ Mệnh · ROBERT D BECKER (Tên Hằng Ngày)",
        showLetters: "daily",
        steps: [
          "Segment Totals: ROBERT = 33 (Master 33) | D = 4 (Pure root 4; drops A1+L3+E5 = 9) | BECKER = 26 → 8",
          "Decoz Master-Preserving Component Sum: 33 + 4 + 8 = 45 → 45/9 (Preserved identically!)",
          "Straight Horizontal Sum: 33 + 4 + 26 = 63 → 63/9 (Drops 9 cleanly modulo 9; locks with Chaldean Daily 45/9!)"
        ],
        noteEn: "Dropping A(1)+L(3)+E(5) = 9 leaves Expression 45/9 intact, sheds DALE’s 13/4 drag, and locks identically onto Chaldean 45/9 (“The Sceptre”).",
        noteVi: "Bỏ A(1)+L(3)+E(5) = 9 giữ trọn Sứ Mệnh 45/9, gỡ ma sát 13/4 của DALE và khóa trùng khớp Chaldean 45/9 (“Quyền Trượng”)."
      },
      "soul-birth": {
        titleEn: "Soul Urge (Vowels) · ROBERT DALE BECKER",
        titleVi: "Số Linh Hồn (Nguyên Âm) · ROBERT DALE BECKER",
        showLetters: "birth",
        steps: [
          "Vowels (6 total · no Y): ROBERT(O6+E5 = 11 Master) + DALE(A1+E5 = 6) + BECKER(E5+E5 = 10 → 1)",
          "Component Sum: 11 + 6 + 1 = 18 → 18/9 (Root 9)",
          "Straight Horizontal Sum: 11 + 6 + 10 = 27 → 27/9 (Root 9)"
        ],
        noteEn: "Forms part of his heavy triple-9 birth stack (Expr 9 · SU 9 · Pers 9), driven by moral integrity and universal contribution.",
        noteVi: "Tạo nên cụm ba số 9 khai sinh giàu lý tưởng và đạo đức (SM 9 · LH 9 · NC 9), nhưng đôi khi nặng trách nhiệm."
      },
      "soul-daily": {
        titleEn: "Soul Urge (Vowels) · ROBERT D BECKER (Major Shift 9 → 3)",
        titleVi: "Số Linh Hồn (Nguyên Âm) · ROBERT D BECKER (Chuyển 9 → 3)",
        showLetters: "daily",
        steps: [
          "Vowels (4 total · drops A1+E5 = 6): ROBERT(O6+E5 = 11 Master) + D(0) + BECKER(E5+E5 = 10 → 1)",
          "Component Sum: 11 + 0 + 1 = 12 → 12/3 (Root 3)",
          "Straight Horizontal Sum: 11 + 0 + 10 = 21 → 21/3 (Mirrors active Harvest Period Cycle 21/3!)"
        ],
        noteEn: "Breaks triple-9 heaviness and tunes daily fulfillment directly to his Harvest Cycle 21/3 through voice, teaching, and creative joy.",
        noteVi: "Phá vỡ sự nặng nề của bộ ba số 9 và hòa nhịp trực tiếp với Giai đoạn Thu hoạch 21/3 qua tiếng nói, giảng dạy và niềm vui sáng tạo."
      },
      "personality-birth": {
        titleEn: "Personality (Consonants) · ROBERT DALE BECKER",
        titleVi: "Số Nhân Cách (Phụ Âm) · ROBERT DALE BECKER",
        showLetters: "birth",
        steps: [
          "Consonants (10 total): ROBERT(R9+B2+R9+T2 = 22 Master) + DALE(D4+L3 = 7) + BECKER(B2+C3+K2+R9 = 16 → 7, Karmic 16/7)",
          "Master-Preserving Component Sum: 22 + 7 + 7 = 36 → 36/9 (Single-digit check: 4 + 7 + 7 = 18/9)",
          "Straight Horizontal Sum: 22 + 7 + 16 = 45 → 45/9 (Root 9)"
        ],
        noteEn: "Projects a dignified, cultivated elder-statesman 36/9 aura that can occasionally feel slightly self-contained.",
        noteVi: "Tạo phong thái chính khách đĩnh đạc, sâu rộng (36/9) nhưng đôi lúc hơi kín kẽ với người mới gặp."
      },
      "personality-daily": {
        titleEn: "Personality (Consonants) · ROBERT D BECKER (Master 33/6 Upgrade)",
        titleVi: "Số Nhân Cách (Phụ Âm) · ROBERT D BECKER (Nâng Cấp 33/6)",
        showLetters: "daily",
        steps: [
          "Consonants (9 total · drops L3): ROBERT(22 Master) + D(4) + BECKER(16 → 7)",
          "Decoz Master-Preserving Component Sum: 22 + 4 + 7 = 33 → Master 33/6!",
          "Cross-Checks: Single-digit component (4 + 4 + 7 = 15/6) | Straight sum (22 + 4 + 16 = 42/6) — All variants lock on Root 6!"
        ],
        noteEn: "Upgrades his outer presence to Master Teacher & Trusted Steward (33/6), aligning lockstep with Balance 15/6 and active Fourth Pinnacle 6.",
        noteVi: "Nâng tầm diện mạo công chúng lên Bậc Thầy Cố Vấn & Bảo Trợ (33/6), đồng bộ tuyệt đối với Cân Bằng 15/6 và Đỉnh Cao 6."
      },
      "maturity-birth": {
        titleEn: "Maturity / Realization Number · 14/5 (Active Full Bloom)",
        titleVi: "Số Trưởng Thành · 14/5 (Nở Rộ Toàn Phần Tuổi 61+)",
        steps: [
          "Formula: Life Path (5) + Expression (9) = 14 → 14/5 (Karmic Debt 14/5 · Root 5)",
          "Identical across both ROBERT DALE BECKER and ROBERT D BECKER",
          "Lifecycle Status: Past age 61, Maturity 14/5 operates as his primary reinvention flywheel"
        ],
        noteEn: "Duplicates his natal Life Path 14/5—signaling agile intellectual renewal and active late-career impact rather than passive retirement.",
        noteVi: "Lặp lại đúng hợp số Đường Đời 14/5—khẳng định hành trình đổi mới trí tuệ năng động và đóng góp sôi nổi thay vì nghỉ hưu thụ động."
      },
      "maturity-daily": {
        titleEn: "Daily Maturity Confirmation · ROBERT D BECKER (14/5)",
        titleVi: "Xác Nhận Trưởng Thành Hằng Ngày · ROBERT D BECKER (14/5)",
        steps: [
          "Daily Formula: Life Path (5) + Daily Expression (45/9 → 9) = 14 → 14/5",
          "Strategic Pairing: Maturity 14/5 + Daily Soul 12/3 + Daily Personality 33/6 = Agile, Articulate Mentor-Architect"
        ],
        noteEn: "Preserves his anti-retirement 14/5 drive while wrapping it in warmer 3–6–9 voice and stewardship.",
        noteVi: "Bảo toàn xung lực tái sinh 14/5 đồng thời khoác thêm lớp áo biểu đạt và bảo trợ 3–6–9 ấm áp."
      },
      "bridges-audit": {
        titleEn: "Bridge Numbers Audit (Birth vs. Daily Shift)",
        titleVi: "Kiểm Chứng Chỉ Số Cầu Nối (Khai Sinh vs. Hằng Ngày)",
        steps: [
          "Life Path ↔ Expression Bridge (Both Names): |Expr(9) − LP(5)| = 4 (Systems, routines & checklists)",
          "Soul Urge ↔ Personality Bridge (Birth): |Pers(9) − SU(9)| = 0 (Seamless 9/9 internal-external parity)",
          "Soul Urge ↔ Personality Bridge (Daily): |Pers root(6) − SU(3)| = 3 (Communication, storytelling & visibility)"
        ],
        noteEn: "Reducing Master 33 to root 6 aligns consistently with single-digit 15/6 and straight 42/6—revealing Bridge 3 as the expressive spark of ROBERT D BECKER.",
        noteVi: "Rút gọn Bậc Thầy 33 về gốc 6 đồng nhất với 15/6 và 42/6—chỉ rõ Cầu nối 3 là tia lửa truyền thông của ROBERT D BECKER."
      },
      "balance-rt": {
        titleEn: "Balance (15/6), Rational Thought (5) & Special Letters",
        titleVi: "Cân Bằng (15/6), Tư Duy Lý Trí (5) & Chữ Cái Đặc Biệt",
        steps: [
          "Balance Number (Initials R.D.B. — Unchanged): R(9) + D(4) + B(2) = 15 → 15/6 (Calm mediator & steward)",
          "Rational Thought (ROBERT + Day 17): Single-digit 6+8 = 14/5 | Unreduced 33+17 = 50/5 | Semi 33+8 = 41/5 → Unanimous 5",
          "Special Letters: Cornerstone R(9) · First Name Capstone T(2) · Full-Name Closer R(9) · First Vowel O(6)"
        ],
        noteEn: "All three cognitive and stress anchors stay invariant across the DALE → D shift, guaranteeing operational continuity.",
        noteVi: "Cả ba chỉ số tư duy, ứng biến và chữ cái nền tảng đều bất biến khi rút gọn DALE → D, bảo đảm sự nhất quán tuyệt đối."
      },
      "inclusion-audit": {
        titleEn: "Inclusion Table (1–9), Planes & Modes Checksum",
        titleVi: "Bảng Tần Suất (1–9), Kiểm Chứng Mặt Phẳng & Hành Vi",
        showLetters: "both",
        steps: [
          "Birth (16 letters · Sum 72): 1:1(A) | 2:4(B,T,B,K) | 3:2(L,C) | 4:1(D) | 5:4(E×4) | 6:1(O) | 7:0 | 8:0 | 9:3(R×3) → HP [2,5], KL [7,8], SS 7",
          "Daily (13 letters · Sum 63): 1:0 | 2:4 | 3:1(C) | 4:1(D) | 5:3(E×3) | 6:1(O) | 7:0 | 8:0 | 9:3(R×3) → Sole HP [2], KL [1,7,8], SS 6",
          "Planes Checksum: Birth Emotional(39)+Physical(24)+Intuitive(5)+Mental(4) = 72 | Daily 39+19+5+0 = 63",
          "Modes Checksum: Birth Creative(50)+Vacillating(9)+Grounded(13) = 72 | Daily 44+6+13 = 63"
        ],
        noteEn: "Every horizontal and vertical sum across Letters, Vowels+Consonants, Planes, and Modes reproduces 72 (Birth) and 63 (Daily) with 100% parity.",
        noteVi: "Mọi tổng ngang và dọc từ Chữ cái, Nguyên âm+Phụ âm, Mặt phẳng đến Hành vi đều khớp chính xác 72 (Khai sinh) và 63 (Hằng ngày)."
      },
      "temporal-cycles": {
        titleEn: "Life Periods, Pinnacles & Challenges (M=3, D=17/8, Y=21/3)",
        titleVi: "Giai Đoạn Cuộc Đời, Đỉnh Cao & Thử Thách (T=3, N=17/8, N=21/3)",
        steps: [
          "Period Cycles (PY 1 at Ages 32 [1997] & 59 [2024]): Formative 3 (0–31) | Productive 17/8 (32–58) | Harvest 21/3 (59+ · ACTIVE)",
          "Four Pinnacles (36 − LP 5 = 31): P1 11/2 (0–31) | P2 11/2 (32–40) | P3 22/4 (41–49) | P4 6 (50+ · ACTIVE)",
          "Four Challenges: C1 |3−8|=5 | C2 |8−3|=5 | Main C3 |5−5|=0 | C4 |3−3|=0 (ACTIVE)"
        ],
        noteEn: "After a rare triple-Master Pinnacle ascent (11→11→22), Robert now operates in Fourth Pinnacle 6 + Challenge 0 + Harvest Cycle 21/3.",
        noteVi: "Sau chuỗi ba Đỉnh Cao Bậc Thầy hiếm có (11→11→22), Robert đang sống trong Đỉnh Cao 6 + Thử Thách 0 + Giai đoạn Thu hoạch 21/3."
      },
      "essence-cycle": {
        titleEn: "Progressive Letter Transits & Essence Cycles (Ages 60–66)",
        titleVi: "Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất (Tuổi 60–66)",
        steps: [
          "Birth Loops (Mar 17–Mar 16): Physical ROBERT (33y) | Mental DALE (13y) | Spiritual BECKER (26y)",
          "Age 61 (2026–27): R(9)+E(5)+C(3) = 17/8 | Ages 62–63 (2027–29): R(9)+E(5)+K(2) = 16/7 (Karmic 16 ego-audit)",
          "Age 64 (2029–30): T(2)+E(5)+E(5) = 12/3 (Harvest Sync!) | Age 65 (2030–31): T(2)+D(4)+E(5) = Master 11/2 | Age 66: 18/9",
          "Daily D(4) Undertone Overlay: Age 61 (16/7) · Ages 62–63 (15/6) · Ages 64–65 (Master 11/2) · Age 66 (18/9)"
        ],
        noteEn: "Classical Transits always track full birth name ROBERT DALE BECKER; adopting ROBERT D BECKER layers a warm D(4) harmonic across 2027–2029.",
        noteVi: "Chuyển vận cổ điển luôn tính theo tên khai sinh ROBERT DALE BECKER; dùng ROBERT D BECKER phủ thêm nhịp D(4) hài hòa suốt 2027–2029."
      },
      "forecast-cycles": {
        titleEn: "2026–2031 Personal Years & 2027 Tactical Months (PY 13/4)",
        titleVi: "Năm Cá Nhân 2026–2031 & 12 Tháng Chiến Thuật 2027 (Năm CN 13/4)",
        steps: [
          "Component Formula: Month(3) + Reduced Day(8) + UY Root (Sun-root check: 2 + UY Root → same Roots 3, 4, 5, 6, 7, 8)",
          "2026: UY 10/1 → PY 12/3 (3+17+1 = 21/3; raw UY 10 → 30/3) | 2027: UY 11/2 → PY 13/4 (3+17+11 = 31/4; latent 11+11=22)",
          "2028: UY 12/3 → PY 14/5 (3+17+12 = 32/5; w/ UY 3 → 23/5) | 2029: UY 13/4 → PY 15/6 (3+17+13 = 33/6; w/ UY 4 → 24/6)",
          "2030: UY 5 → PY 16/7 (25/7) | 2031: UY 6 → PY 17/8 (26/8) | 2027 Peaks: Apr PM 8 · Jun 10/1 · Jul 11/2 · Aug 12/3 · Oct 14/5"
        ],
        noteEn: "Follows Hans Decoz’s calendar-year Personal Year convention (Jan 1–Dec 31) paired with birthday-to-birthday Essence Cycles (Mar 17–Mar 16).",
        noteVi: "Áp dụng chuẩn Năm Cá Nhân theo năm dương lịch của Hans Decoz (01/01–31/12) kết hợp Chu kỳ Tinh Chất theo sinh nhật (17/03–16/03)."
      },
      "chaldean-audit": {
        titleEn: "Chaldean 1–8 Phonetic, Lo Shu & 1965 Yi Si / Male Kua 8 Audit",
        titleVi: "Kiểm Chứng Chaldean 1–8, Lo Shu & Ất Tỵ 1965 / Nam Kua 8",
        showLetters: "both",
        steps: [
          "Chaldean Parts: ROBERT(2+7+2+5+2+4 = 22/4) | DALE(4+1+3+5 = 13/4) → D(4) | BECKER(2+5+3+2+5+2 = 19/1 Prince of Heaven)",
          "Full Totals: Birth 22+13+19 = 54/9 (above 52 canon) → Daily 22+4+19 = 45/9 (“The Sceptre” — Exact lock with Pyth 45/9!)",
          "Lo Shu (17/03/1965): Present 11, 3, 5, 6, 7, 9 | Missing 2(SW), 4(SE), 8(NE) | Overlay +LP 5 & +Kua/Driver 8 completes 8–1–6 Practical Plane",
          "Male Kua 8 (1965 Yi Si, post-Feb 4 Li Chun): 6+5=11→2; 10−2 = 8 (Gen ☶ Mountain · West Group) | Auspicious: SW, NW, W, NE"
        ],
        noteEn: "All four traditions converge on one cohesive mandate: disciplined structure (4) unlocking agile reinvention (14/5), mature voice (3), and trusted command (45/9 · 33/6 · Kua 8).",
        noteVi: "Cả bốn hệ thống cùng hội tụ về một thông điệp nhất quán: kỷ luật chọn lọc (4) mở khóa tái sinh linh hoạt (14/5), tiếng nói chín muồi (3) và uy quyền tin cậy (45/9 · 33/6 · Kua 8)."
      }
    },
    glossarySubjectNotes: {
      "horizontal-vs-component": {
        formula: "Component: 3+8+3 = 14/5  |  Horiz: 32/5  |  Full: 1985→23/5",
        en: "In Robert Dale Becker’s birthdate (1965-03-17), all four methods resolve to Root 5; component reduction preserves critical Karmic Debt 14/5 while full addition echoes 23/5.",
        vi: "Với ngày sinh 17/03/1965 của Robert, cả 4 cách đều về gốc 5; rút gọn từng phần giữ nguyên Nợ Nghiệp 14/5 còn cộng đầy đủ vang vọng 23/5."
      },
      "birth-vs-daily": {
        formula: "Birth: 45/9 · 18/9 · 36/9 (Chald 54/9)  |  Daily: 45/9 · 12/3 · 33/6 (Chald 45/9)",
        en: "Shortening DALE → D drops A(1)+L(3)+E(5)=9, preserving Expression 45/9 while unlocking Soul Urge 12/3, Master 33/6 Personality, and Chaldean 45/9 (“The Sceptre”).",
        vi: "Rút gọn DALE → D bớt đúng 9, bảo toàn Sứ Mệnh 45/9 đồng thời mở Linh Hồn 12/3, Nhân Cách Bậc Thầy 33/6 và Chaldean 45/9 (“Quyền Trượng”)."
      },
      "light-shadow": {
        en: "For Double 14/5 + Expression 45/9, Light is disciplined reinvention and mentor-architect stature; Shadow is restless scattering or over-controlling 17/8 expectations.",
        vi: "Với bộ đôi 14/5 + Sứ Mệnh 45/9, Ánh sáng là tái sinh có kỷ luật và tầm vóc cố vấn; Bóng tối là phân tán bồn chồn hoặc kiểm soát quá chặt."
      },
      "life-path": {
        en: "14/5 (Component) / 32/5 (Horizontal) / 23/5 (Full): The Sovereign Catalyst mastering freedom through chosen limits.",
        vi: "14/5 (Từng phần) / 32/5 (Cộng ngang) / 23/5 (Đầy đủ): Nhà Xúc Tác Tự Chủ làm chủ tự do nhờ giới hạn tự chọn."
      },
      expression: {
        en: "45/9 preserved across both Birth (72/9) and Daily (63/9): Pragmatic, results-focused humanitarian strategist locked identically onto Chaldean 45/9.",
        vi: "45/9 bảo toàn trên cả tên Khai sinh (72/9) và Hằng ngày (63/9): Chiến lược gia nhân văn thực tiễn, trùng khớp tuyệt đối Chaldean 45/9."
      },
      "soul-urge": {
        en: "Shifts from weighty 18/9 (27/9) in birth name to expressive 12/3 (21/3) in ROBERT D BECKER—syncing directly with his active Harvest Cycle 21/3.",
        vi: "Chuyển từ 18/9 (27/9) nặng lý tưởng sang 12/3 (21/3) giàu tiếng nói ở ROBERT D BECKER—khớp trực tiếp Giai đoạn Thu hoạch 21/3."
      },
      personality: {
        en: "Upgrades from elder-statesman 36/9 to Master 33/6 (single 15/6, straight 42/6) in ROBERT D BECKER—projecting trusted counselor and mentor warmth.",
        vi: "Nâng từ phong thái chính khách 36/9 lên Bậc Thầy 33/6 (rút gọn 15/6, thẳng 42/6) ở ROBERT D BECKER—tỏa hào quang cố vấn đáng tin cậy."
      },
      birthday: {
        en: "Born on the 17th → 17/8 (“Star of the Magi”): Executive vision, sound financial instinct, and legacy durability counterbalancing Karmic Lesson 8.",
        vi: "Sinh ngày 17 → 17/8 (“Ngôi Sao Hiền Triết”): Bản lĩnh điều hành, trực giác tài chính sắc bén và sức bền di sản bù cho Bài học 8."
      },
      maturity: {
        en: "14/5 (LP 5 + Expr 9), operating in full bloom past age 61—an anti-retirement flywheel engineered for intellectual renewal and active legacy.",
        vi: "14/5 (ĐĐ 5 + SM 9), đang nở rộ toàn phần sau tuổi 61—bánh đà không nghỉ hưu thụ động, kiến tạo cho sự đổi mới trí tuệ bền bỉ."
      },
      "sun-attitude": {
        en: "Month 3 + Reduced Day 8 = 11/2 (Full 20/2, root 2): Sharp intuitive timing and diplomatic room-reading supporting his 17/8 drive.",
        vi: "Tháng 3 + Ngày rút gọn 8 = 11/2 (Đầy đủ 20/2, gốc 2): Trực giác đọc thời điểm và ngoại giao tinh tế nâng đỡ uy thế 17/8."
      },
      cornerstone: {
        en: "Cornerstone R(9) launches with high drive; First Vowel O(6) anchors principled boundaries; Capstone T(2) moves briskly while surname closer R(9) finishes strong.",
        vi: "Chữ đầu R(9) khởi sự mạnh mẽ; Nguyên âm đầu O(6) giữ chuẩn đạo đức; Chữ cuối T(2) tiến nhanh còn R(9) cuối họ đưa cam kết về đích."
      },
      bridges: {
        en: "LP–Expr Bridge 4 (written systems & routines); SU–Pers Bridge shifts from 0 (birth) to 3 (daily)—activating creative voice and visibility.",
        vi: "Cầu nối ĐĐ–SM 4 (hệ thống viết & nền nếp); Cầu nối LH–NC chuyển từ 0 (khai sinh) sang 3 (hằng ngày)—mở khóa tiếng nói và hiện diện."
      },
      balance: {
        en: "Initials R(9)+D(4)+B(2) = 15/6 (invariant): Restores high-stakes equilibrium through calm ownership, eloquence, and protective care.",
        vi: "Chữ đầu R(9)+D(4)+B(2) = 15/6 (bất biến): Hóa giải áp lực bằng sự điềm tĩnh nhận trách nhiệm, lời nói thuyết phục và sự che chở."
      },
      "rational-thought": {
        en: "ROBERT (33/6) + Day 17 (8) = 14/5 (50/5, 41/5) → 5: Lateral, fox-like strategic intellect that thrives when anchored by written Bridge-4 checklists.",
        vi: "ROBERT (33/6) + Ngày 17 (8) = 14/5 (50/5, 41/5) → 5: Tư duy chiến lược nhanh nhạy, sắc sảo—phát huy tối đa khi đi cùng checklist Cầu nối 4."
      },
      "hidden-passion": {
        en: "Birth carries dual 2 (4×) & 5 (4×); Daily ROBERT D BECKER trims 5 to 3×, elevating 2 (diplomacy & high-trust alliances) into his sole Hidden Passion.",
        vi: "Khai sinh có cặp đôi 2 (4×) & 5 (4×); tên hằng ngày giảm 5 còn 3×, đưa số 2 (ngoại giao & liên minh tin cậy) thành Đam mê Ẩn giấu duy nhất."
      },
      "karmic-lessons": {
        en: "Birth misses 7 & 8; Daily drops lone A(1) to miss 1, 7, 8—counterbalanced by natal Lo Shu double-11, Lo Shu 7, Birthday 17/8 & Kua 8.",
        vi: "Khai sinh khuyết 7 & 8; Hằng ngày bỏ chữ A(1) thành khuyết 1, 7, 8—được cân bằng bởi cặp 11 Lo Shu, số 7 Lo Shu, Ngày Sinh 17/8 & Kua 8."
      },
      "subconscious-self": {
        en: "Shifts from 7 (9−2, cool detached analyst) in birth name to 6 (9−3, calm protective guardian) in daily ROBERT D BECKER.",
        vi: "Chuyển từ 7 (9−2, phân tích điềm tĩnh) ở tên khai sinh sang 6 (9−3, người bảo trợ ấm áp) ở tên hằng ngày ROBERT D BECKER."
      },
      "planes-of-expression": {
        en: "Emotional leads (43.8%→53.8%, 39/3), Physical strong (31.3%→30.8%), Creative mode dominant (56.3%→53.8%); dropping A & L clears Mental letters (12.5%→0%).",
        vi: "Cảm xúc dẫn đầu (43,8%→53,8%, 39/3), Thể chất mạnh (31,3%→30,8%), chế độ Sáng tạo nổi trội; bỏ A & L rút hết chữ Trí tuệ (12,5%→0%)."
      },
      "pythagorean-grid": {
        en: "1965-03-17 plots 11, 3, 5, 6, 7, 9 (0 Empty Arrows!) with three natal arrows; name overlay adds 2 & 4, while Lo Shu +Kua 8 completes 8–1–6.",
        vi: "17/03/1965 có 11, 3, 5, 6, 7, 9 (0 Mũi tên Trống!) với ba mũi tên bẩm sinh; lớp phủ tên thêm 2 & 4, còn Lo Shu +Kua 8 khép 8–1–6."
      },
      "arrows-of-individuality": {
        en: "Complete natal Intellect (3–6–9), Determination (1–5–9) & Emotional Balance (3–5–7); name overlay unlocks Planner (1–2–3), Practicality (1–4–7) & Willpower (4–5–6).",
        vi: "Đủ bẩm sinh Trí tuệ (3–6–9), Quyết tâm (1–5–9) & Cảm xúc (3–5–7); lớp phủ tên mở thêm Kế hoạch (1–2–3), Thực tiễn (1–4–7) và Ý chí (4–5–6)."
      },
      "master-numbers": {
        en: "ROBERT holds a rare 11V · 22C · 33All triad; Daily Personality elevates to Master 33/6; past Pinnacles ran 11→11→22; 2027 brings UY 11/2 & Jul PM 11/2.",
        vi: "Tên ROBERT chứa bộ ba cực hiếm 11 NÂ · 22 PÂ · 33 Tổng; Nhân Cách hằng ngày đạt Bậc Thầy 33/6; Đỉnh Cao 1–3 chạy 11→11→22; 2027 gặp Năm TG 11/2."
      },
      "karmic-debts": {
        en: "Core 14/5 (LP, Maturity, 2028 PY), transitional 13/4 (lifted from DALE→D; 2027 PY), active 16/7 (BECKER consonants & Ages 62–63 Essence), plus Chaldean 19/1 contrast.",
        vi: "Cốt lõi 14/5 (ĐĐ, Trưởng thành, 2028), chuyển tiếp 13/4 (gỡ DALE→D; 2027), đang kích hoạt 16/7 (BECKER & Tinh Chất 62–63), và đối chiếu Chaldean 19/1."
      },
      "life-path-periods": {
        en: "Formative 3 (0–31, 1965–96) → Productive 17/8 (32–58, 1997–2023) → Active Harvest 21/3 (Age 59+, 2024 onward — matched by Daily Soul Urge 21/3!).",
        vi: "Hình thành 3 (0–31) → Kiến tạo 17/8 (32–58) → Thu hoạch 21/3 đang hoạt động (từ tuổi 59, năm 2024 — khớp tuyệt đối Linh Hồn Hằng Ngày 21/3!)."
      },
      pinnacles: {
        en: "Rare triple Master sequence 11/2 (0–31) → 11/2 (32–40) → 22/4 (41–49), now resolved in Fourth Pinnacle 6 (50+) paired with Sovereign Choice Challenge 0.",
        vi: "Chuỗi ba Bậc Thầy hiếm có 11/2 → 11/2 → 22/4, nay viên mãn ở Đỉnh Cao 6 (50+) song hành Thử Thách Lựa Chọn Tự Chủ số 0."
      },
      "essence-cycle": {
        formula: "Birth ROBERT / DALE / BECKER (Mar 17 → Mar 16)",
        en: "Age 61 (17/8) → Ages 62–63 (16/7 Ego-Free Audit across 2027–2029) → Age 64 (12/3 Harvest Sync) → Age 65 (Master 11/2).",
        vi: "Tuổi 61 (17/8) → Tuổi 62–63 (16/7 Rà soát Bản ngã suốt 2027–2029) → Tuổi 64 (12/3 Khớp Thu Hoạch) → Tuổi 65 (Bậc Thầy 11/2)."
      },
      "personal-year": {
        formula: "PY = M(3) + D(8) + UY  |  2027 PY 13/4 → 2028 PY 14/5 → 2029 PY 15/6",
        en: "Clean 4 → 5 → 6 build–launch–harvest escalation across 2027–2029, advancing into sage 2030 (16/7) and executive 2031 (17/8).",
        vi: "Nấc thang kiến thiết–bứt phá–thu hoạch cực đẹp 4 → 5 → 6 suốt 2027–2029, nối tiếp bằng năm 2030 sâu sắc (16/7) và 2031 đỉnh cao (17/8)."
      },
      "chaldean-system": {
        en: "Birth 54/9 (22+13+19) upgrades to Daily 45/9 “The Sceptre” (22+4+19), backed by BECKER 19/1 “Prince of Heaven” and exact lock with Pythagorean 45/9.",
        vi: "Khai sinh 54/9 nâng cấp lên Hằng ngày 45/9 “Quyền Trượng”, hậu thuẫn bởi họ BECKER 19/1 “Hoàng Tử Thiên Đàng” và trùng khớp Pythagoras 45/9."
      },
      "cross-system-invariance": {
        en: "Eight of 13 letters in ROBERT D BECKER (B, E, D, B, E, C, K, E) are invariant across systems, culminating in an exact East–West 45/9 compound convergence!",
        vi: "8 trên 13 chữ cái của ROBERT D BECKER (B, E, D, B, E, C, K, E) bất biến giữa hai hệ, hội tụ thành tổng 45/9 đồng nhất tuyệt đối Đông–Tây!"
      }
    }
  };
  global.REPORT_DATA = REPORT_DATA;
})(window);
