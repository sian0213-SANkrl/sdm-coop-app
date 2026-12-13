(function () {
  "use strict";

  var STORAGE_KEY = "seodaemun_coop_v1";

  var DONGS = ["신촌동", "연희동", "창천동", "대현동", "홍제동", "홍은동", "남가좌동", "북가좌동"];
  var JOB_TYPES = ["수전·밸브", "변기·트랩·실리콘", "해빙·보온", "빈 방 묶음", "파트너 연결"];
  var JOB_SOURCES = ["부동산·건물주", "네이버 플레이스", "당근", "파트너 소개", "재주문"];
  var JOB_MODES = ["직접 완료", "품앗이 협업", "파트너 넘김"];

  var PRICE_CATALOG = [
    {
      id: "faucet",
      name: "수전·밸브 교체",
      range: "8만 ~ 15만 원",
      note: "싱크대·세면대·샤워 수전, 앵글밸브·고압호스 기준 (부속별 사전 확정)"
    },
    {
      id: "toilet_part",
      name: "변기 속 부속·트랩·실리콘",
      range: "8만 ~ 15만 원",
      note: "물통 부속, 냄새 차단 배수 트랩, 욕실·주방 실리콘 단품 기준"
    },
    {
      id: "one_room_pack",
      name: "원룸 입주 생활 점검팩",
      range: "9.9만 ~ 14.9만 원",
      note: "보급형 수전 또는 트랩 1개 교체 + 수압·배수 흐름 기초 점검"
    },
    {
      id: "empty_bundle",
      name: "빈 방 설비 묶음 점검",
      range: "15만 ~ 25만 원 / 실",
      note: "이사 전후 수전·변기부속·트랩·실리콘 일괄 점검 (다호실 할인 협의)"
    },
    {
      id: "thaw",
      name: "수도·배관 해빙·보온",
      range: "15만 ~ 30만 원",
      note: "실내·보일러 밑 노출 배관 기준 (한파·야간 할증 별도)"
    },
    {
      id: "partner_link",
      name: "보일러·매립누수·전기",
      range: "파트너 직접 견적",
      note: "조건부 파트너 연계 품목 — 정식 면허 제휴팀이 직접 계약·시공"
    }
  ];

  var DEFAULT_STATE = {
    settings: {
      shopName: "[확정 상호]",
      ownerName: "현장담당 기사",
      years: "OO",
      phone: "010-0000-0000",
      kakaoId: "@seodaemun_coop",
      insured: false
    },
    jobs: [
      {
        id: "j1",
        date: "2026-12-13",
        dong: "신촌동",
        type: "수전·밸브",
        source: "부동산·건물주",
        mode: "직접 완료",
        amount: 120000,
        photoDone: true,
        note: "원룸 싱크대 수전·앵글밸브 2개 교체"
      },
      {
        id: "j2",
        date: "2026-12-12",
        dong: "연희동",
        type: "빈 방 묶음",
        source: "부동산·건물주",
        mode: "직접 완료",
        amount: 180000,
        photoDone: true,
        note: "퇴실 후 수전·트랩·실리콘 묶음 점검"
      },
      {
        id: "j3",
        date: "2026-12-12",
        dong: "홍제동",
        type: "파트너 연결",
        source: "네이버 플레이스",
        mode: "파트너 넘김",
        amount: 0,
        photoDone: false,
        note: "보일러 교체 문의 → 면허 파트너 연계"
      },
      {
        id: "j4",
        date: "2026-12-11",
        dong: "홍은동",
        type: "변기·트랩·실리콘",
        source: "당근",
        mode: "품앗이 협업",
        amount: 110000,
        photoDone: true,
        note: "입주청소 파트너 소개 건 (변기부속·트랩)"
      }
    ],
    partners: [
      {
        id: "p1",
        name: "[모집] 보일러·가스 정식 면허팀 1곳",
        tier: "핵심 파트너",
        way: "면허 손님 직접 연결",
        status: "찾는 중",
        area: "서대문구",
        phone: "",
        agreed: false,
        given: 1,
        taken: 0,
        memo: "조건 충족 전까지 보일러·가스 연계 (손님 직접 계약·A/S)"
      },
      {
        id: "p2",
        name: "[모집] 바닥·벽 매립 누수·방수팀 1곳",
        tier: "핵심 파트너",
        way: "일감 맞교환 품앗이",
        status: "얘기 중",
        area: "서대문구",
        phone: "",
        agreed: false,
        given: 0,
        taken: 0,
        memo: "큰 누수 넘기고 귀찮은 잔설비(수전·트랩) 받아오기"
      },
      {
        id: "p3",
        name: "[모집] 입주청소·이사·도배 사장님 1~2곳",
        tier: "핵심 파트너",
        way: "일감 맞교환 품앗이",
        status: "협업 확정",
        area: "서대문구",
        phone: "",
        agreed: true,
        given: 0,
        taken: 1,
        memo: "빈 방 청소·도배 중 나오는 수전·트랩·실리콘 일감 유입 핵심"
      },
      {
        id: "p4",
        name: "[모집] 동네 1인 설비 품앗이 기사 1~2명",
        tier: "단짝 품앗이",
        way: "일감 맞교환 품앗이",
        status: "찾는 중",
        area: "서대문구",
        phone: "",
        agreed: false,
        given: 0,
        taken: 0,
        memo: "2명 필요한 무거운 일·한파/이사철 물량 몰릴 때 서로 백업"
      },
      {
        id: "p5",
        name: "[2단계] 하수구 고압세척·내시경팀",
        tier: "2단계 확장",
        way: "일감 맞교환 품앗이",
        status: "찾는 중",
        area: "인접구",
        phone: "",
        agreed: false,
        given: 0,
        taken: 0,
        memo: "단순 관통 안 되는 심한 막힘 연계"
      },
      {
        id: "p6",
        name: "[2단계] 220V 전기 면허 기사",
        tier: "2단계 확장",
        way: "면허 손님 직접 연결",
        status: "찾는 중",
        area: "서대문구",
        phone: "",
        agreed: false,
        given: 0,
        taken: 0,
        memo: "전기 배선·두꺼비집 조건부 연계 (손님 직접 계약)"
      }
    ],
    oxItems: [
      { id: "ox1", name: "난방배관 청소(세관)·분배기 청소", sub: "초반부터 받을지, 자리 잡은 뒤 추가할지", choice: "보류" },
      { id: "ox2", name: "변기 통교체 (도기 전체)", sub: "1층·E/V만 vs 계단 3층+ 추가비", choice: "보류" },
      { id: "ox3", name: "하수구·변기 막힘 뚫기", sub: "간단한 관통기까지만 vs 전문팀 넘김", choice: "보류" },
      { id: "ox4", name: "에어컨 재설치 (저층·베란다)", sub: "1층·베란다만 vs 초반 제외", choice: "보류" },
      { id: "ox5", name: "보일러 간단 점검 (에러·물보충)", sub: "대리점과 겹치므로 손 안 댈지", choice: "X" },
      { id: "ox6", name: "벽속·바닥속 누수 기초 진단", sub: "진단비만 받고 넘길지 vs 바로 연결", choice: "보류" },
      { id: "ox7", name: "타일 깨는 매립 수전·방수·미장", sub: "하자·시간 리스크로 제외 여부", choice: "X" },
      { id: "ox8", name: "밤 8시 이후 야간·휴일 출동", sub: "마감 시간 및 야간 할증 기준", choice: "보류" },
      { id: "ox9", name: "스마트 누수·동파 센서 (IoT)", sub: "설비 단골 확보 후 2단계 테스트", choice: "보류" }
    ],
    checklist: [
      { id: "c1", text: "현장 담당 1명 운영 방식 확정 (전업/병행) · 현직 2명 대외 비노출 약속", done: false },
      { id: "c2", text: "애매한 9가지 작업 O/X 선 긋기 확정", done: false },
      { id: "c3", text: "누수 배상보험(1억+) 가입 및 기본 결제·영수증 세팅", done: false },
      { id: "c4", text: "핵심 파트너 3곳(보일러 면허·매립 누수·입주청소) 연락처 확보", done: false },
      { id: "c5", text: "독립 가게 이름 확정 (제조사명 제외) & 3곳 홍보(플레이스·당근·부동산) 시작", done: false },
      { id: "c6", text: "계속할지/접을지 기준 3가지(기간·자체 문의 비율·손절선) 합의", done: false }
    ]
  };

  var state = loadState();
  var activeTab = "home";
  var homeFilter = "전체";
  var coopFilter = "전체";
  var selectedPriceId = PRICE_CATALOG[0].id;
  var jobDraft = {
    dong: DONGS[0],
    type: JOB_TYPES[0],
    source: JOB_SOURCES[0],
    mode: JOB_MODES[0]
  };
  var reportPhotos = [null, null, null, null];
  var SLOT_LABELS = ["1. 작업 전", "2. 부품 교체", "3. 작업 후", "4. 물기 0 확인"];
  var toastTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      var parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_STATE.settings, parsed.settings || {}),
        jobs: Array.isArray(parsed.jobs) ? parsed.jobs : clone(DEFAULT_STATE.jobs),
        partners: Array.isArray(parsed.partners) ? parsed.partners : clone(DEFAULT_STATE.partners),
        oxItems: Array.isArray(parsed.oxItems) ? parsed.oxItems : clone(DEFAULT_STATE.oxItems),
        checklist: Array.isArray(parsed.checklist) ? parsed.checklist : clone(DEFAULT_STATE.checklist)
      };
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors in private browsing
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatWon(num) {
    var n = Number(num) || 0;
    return n.toLocaleString("ko-KR") + "원";
  }

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg || "복사했습니다.");
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg || "복사했습니다.");
    } catch (e) {
      showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
    }
    document.body.removeChild(ta);
  }

  function openSheet(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeSheet(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }

  /* ---------------- RENDER: HEADER & HOME ---------------- */
  function renderHeader() {
    var titleEl = document.getElementById("header-shop-name");
    var subEl = document.getElementById("header-sub-line");
    if (titleEl) titleEl.textContent = state.settings.shopName || "[확정 상호]";
    if (subEl) {
      subEl.textContent = "서대문구 3인 코옵 · 영업시간 내 2시간 내 연락, 당일 출동";
    }
  }

  function renderHome() {
    var jobs = state.jobs;
    var directCount = 0;
    var totalRev = 0;
    for (var i = 0; i < jobs.length; i++) {
      if (jobs[i].mode !== "파트너 넘김") directCount++;
      totalRev += Number(jobs[i].amount) || 0;
    }

    var totalGiven = 0;
    var totalTaken = 0;
    for (var p = 0; p < state.partners.length; p++) {
      totalGiven += Number(state.partners[p].given) || 0;
      totalTaken += Number(state.partners[p].taken) || 0;
    }

    document.getElementById("kpi-count").textContent = jobs.length + "건";
    document.getElementById("kpi-direct-sub").textContent = "직접·품앗이 " + directCount + "건";
    document.getElementById("kpi-revenue").textContent = formatWon(totalRev);
    document.getElementById("kpi-coop").textContent = totalGiven + " / " + totalTaken;

    var filtered = jobs.filter(function (j) {
      if (homeFilter === "전체") return true;
      if (homeFilter === "직접 완료") return j.mode === "직접 완료";
      return j.mode === "파트너 넘김" || j.mode === "품앗이 협업";
    });

    document.getElementById("job-list-count").textContent = filtered.length + "건";
    var listEl = document.getElementById("job-feed-list");

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">아직 기록된 일감이 없습니다.<br />위 파란 버튼을 눌러 10초 만에 기록해 보세요.</div>';
      return;
    }

    var html = "";
    for (var k = 0; k < filtered.length; k++) {
      var job = filtered[k];
      var modeClass = job.mode === "직접 완료" ? "pill-direct" : (job.mode === "파트너 넘김" ? "pill-coop" : "pill-swap");
      var reportClass = job.photoDone ? "pill-direct" : "pill-amber";
      var reportLabel = job.photoDone ? "사진 보고서 완료" : "보고서 미전송";

      html += ''
        + '<article class="job-card">'
        + '  <div class="job-top">'
        + '    <div>'
        + '      <h3 class="job-title">[' + escapeHtml(job.dong) + '] ' + escapeHtml(job.type) + '</h3>'
        + '      <div class="job-meta">'
        + '        <span>' + escapeHtml(job.date) + '</span>'
        + '        <span>·</span>'
        + '        <span>' + escapeHtml(job.source) + '</span>'
        + '      </div>'
        + '    </div>'
        + '    <div class="job-amount">' + (job.amount > 0 ? formatWon(job.amount) : "파트너 연계") + '</div>'
        + '  </div>'
        + (job.note ? '<div style="font-size:12px;color:var(--text-sub);">' + escapeHtml(job.note) + '</div>' : '')
        + '  <div class="job-actions">'
        + '    <div style="display:flex;gap:6px;flex-wrap:wrap;">'
        + '      <span class="status-pill ' + modeClass + '">' + escapeHtml(job.mode) + '</span>'
        + '      <button type="button" class="status-pill ' + reportClass + '" style="border:none;cursor:pointer;" data-toggle-report="' + escapeHtml(job.id) + '">' + reportLabel + '</button>'
        + '    </div>'
        + '    <button type="button" class="btn btn-sm" style="color:var(--text-muted);" data-delete-job="' + escapeHtml(job.id) + '">삭제</button>'
        + '  </div>'
        + '</article>';
    }
    listEl.innerHTML = html;
  }

  /* ---------------- RENDER: JOB SHEET CHIPS ---------------- */
  function renderChipSelector(containerId, items, currentVal, onSelect) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var html = "";
    for (var i = 0; i < items.length; i++) {
      var val = items[i];
      var cls = val === currentVal ? "chip active" : "chip";
      html += '<button type="button" class="' + cls + '" data-chip-val="' + escapeHtml(val) + '">' + escapeHtml(val) + '</button>';
    }
    el.innerHTML = html;
    el.onclick = function (e) {
      var btn = e.target.closest("[data-chip-val]");
      if (!btn) return;
      onSelect(btn.getAttribute("data-chip-val"));
    };
  }

  function renderJobSheetChips() {
    renderChipSelector("job-dong-chips", DONGS, jobDraft.dong, function (val) {
      jobDraft.dong = val;
      renderJobSheetChips();
    });
    renderChipSelector("job-type-chips", JOB_TYPES, jobDraft.type, function (val) {
      jobDraft.type = val;
      if (val === "파트너 연결") {
        jobDraft.mode = "파트너 넘김";
        document.getElementById("job-amount-input").value = 0;
      }
      renderJobSheetChips();
    });
    renderChipSelector("job-source-chips", JOB_SOURCES, jobDraft.source, function (val) {
      jobDraft.source = val;
      renderJobSheetChips();
    });
    renderChipSelector("job-mode-chips", JOB_MODES, jobDraft.mode, function (val) {
      jobDraft.mode = val;
      if (val === "파트너 넘김") {
        document.getElementById("job-amount-input").value = 0;
      }
      renderJobSheetChips();
    });
  }

  /* ---------------- REPORT GENERATOR & CANVAS ---------------- */
  function drawCoverImage(ctx, img, x, y, w, h) {
    var iw = img.width || 1;
    var ih = img.height || 1;
    var scale = Math.max(w / iw, h / ih);
    var sw = w / scale;
    var sh = h / scale;
    var sx = (iw - sw) / 2;
    var sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderReportCanvas() {
    var canvas = document.getElementById("report-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var W = canvas.width;
    var H = canvas.height;

    var shop = state.settings.shopName || "[확정 상호]";
    var dong = document.getElementById("rep-dong").value || "서대문구";
    var task = document.getElementById("rep-task").value || "생활설비 작업";

    // Background
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, W, H);

    // Header Card
    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(0, 0, W, 175);

    ctx.fillStyle = "#93C5FD";
    ctx.font = "700 26px sans-serif";
    ctx.fillText(shop + " · 작업 완료 사진 보고서", 48, 66);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 38px sans-serif";
    ctx.fillText("서울 서대문구 " + dong + " — " + task.slice(0, 22), 48, 124);

    // 2x2 Photo Grid
    var pad = 42;
    var gap = 24;
    var topY = 205;
    var boxW = (W - pad * 2 - gap) / 2;
    var boxH = 440;

    for (var i = 0; i < 4; i++) {
      var col = i % 2;
      var row = Math.floor(i / 2);
      var x = pad + col * (boxW + gap);
      var y = topY + row * (boxH + gap);

      ctx.save();
      roundRectPath(ctx, x, y, boxW, boxH, 24);
      ctx.clip();

      if (reportPhotos[i]) {
        drawCoverImage(ctx, reportPhotos[i], x, y, boxW, boxH);
      } else {
        ctx.fillStyle = "#E2E8F0";
        ctx.fillRect(x, y, boxW, boxH);
        ctx.fillStyle = "#64748B";
        ctx.font = "700 28px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("사진 미등록", x + boxW / 2, y + boxH / 2 - 10);
        ctx.font = "600 21px sans-serif";
        ctx.fillText("위 칸에서 촬영 또는 샘플 채우기", x + boxW / 2, y + boxH / 2 + 28);
        ctx.textAlign = "left";
      }

      // Label pill on bottom-left of slot
      ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
      roundRectPath(ctx, x + 18, y + boxH - 64, 210, 46, 12);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 24px sans-serif";
      ctx.fillText(SLOT_LABELS[i], x + 34, y + boxH - 32);

      ctx.restore();

      // Subtle slot border
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 2;
      roundRectPath(ctx, x, y, boxW, boxH, 24);
      ctx.stroke();
    }

    // Footer Banner
    var footY = 1130;
    ctx.fillStyle = "#FFFFFF";
    roundRectPath(ctx, pad, footY, W - pad * 2, 175, 22);
    ctx.fill();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#0F172A";
    ctx.font = "800 26px sans-serif";
    ctx.fillText("✔ 직접 시공 부위 1년 무상 A/S" + (state.settings.insured ? "  ·  누수 배상보험 가입" : ""), pad + 32, footY + 56);

    ctx.fillStyle = "#475569";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("※ 오래된 집 옆 기존 낡은 배관 노후 누수 제외 / GPS 위치정보 제거됨", pad + 32, footY + 102);
    ctx.fillText("※ 특정 제조사 공식 서비스센터가 아닌 독립 설비 업체 (" + todayIso() + ")", pad + 32, footY + 140);
  }

  function buildKakaoReportText() {
    var shop = state.settings.shopName || "[확정 상호]";
    var owner = state.settings.ownerName || "담당 기사";
    var phone = state.settings.phone || "010-0000-0000";
    var kakaoId = state.settings.kakaoId || "@채널ID";
    var dong = document.getElementById("rep-dong").value || "서대문구";
    var client = document.getElementById("rep-client").value || "부동산 소장님";
    var task = document.getElementById("rep-task").value || "설비 교체·수리";
    var cause = document.getElementById("rep-cause").value || "기존 부품 노후";
    var amount = Number(document.getElementById("rep-amount").value) || 0;
    var pay = document.getElementById("rep-pay").value || "계좌이체";

    return [
      "====================================",
      "📋 [" + shop + "] 작업 완료 사진 보고서",
      "====================================",
      "■ 현장 정보",
      "- 의뢰처: " + client,
      "- 현장 위치: 서울 서대문구 " + dong + " (세부 호수 비공개)",
      "- 작업 일자: " + todayIso(),
      "- 담당 기사: " + owner + (state.settings.insured ? " (누수 배상보험 가입)" : ""),
      "",
      "■ 확인 내용 및 조치",
      "1) 확인 원인: " + cause,
      "2) 조치 내역: " + task + " 완료 및 물샘 테스트 확인",
      "",
      "■ 작업 전·후 사진 (첨부 이미지 확인)",
      "1. 작업 전  2. 부품 교체  3. 작업 후  4. 물기 0 확인",
      "",
      "■ 금액 및 증빙",
      "- 총 금액: " + formatWon(amount),
      "- 결제/증빙: " + pay,
      "",
      "■ 1년 무상 A/S 및 보증 기준 (사전 안내 완료)",
      "- 직접 교체·시공한 부위와 자재는 작업일로부터 1년간 무상 A/S 해드립니다.",
      "- 단, 오래된 건물 특성상 작업하지 않은 옆 기존 낡은 배관의 연쇄 누수, 동파 재발, 사용자 과실은 제외됩니다.",
      "====================================",
      "문의: " + phone + " / 카톡 " + kakaoId,
      "※ 특정 제조사 공식 서비스센터가 아닌 독립 설비 업체입니다."
    ].join("\n");
  }

  function updateReportPreviews() {
    renderReportCanvas();
    var previewEl = document.getElementById("kakao-report-preview");
    if (previewEl) {
      previewEl.textContent = buildKakaoReportText();
    }
  }

  function renderPhotoSlotsUI() {
    var grid = document.getElementById("photo-slots-grid");
    if (!grid) return;
    var slots = grid.querySelectorAll(".photo-slot");
    for (var i = 0; i < slots.length; i++) {
      var slotEl = slots[i];
      var idx = Number(slotEl.getAttribute("data-slot"));
      var oldImg = slotEl.querySelector("img.slot-preview-img");
      var oldClear = slotEl.querySelector(".photo-slot-clear");
      var oldTag = slotEl.querySelector(".photo-slot-tag");
      if (oldImg) oldImg.remove();
      if (oldClear) oldClear.remove();
      if (oldTag) oldTag.remove();

      if (reportPhotos[idx]) {
        slotEl.classList.add("filled");
        var img = document.createElement("img");
        img.className = "slot-preview-img";
        img.src = reportPhotos[idx].src;
        img.alt = SLOT_LABELS[idx];

        var tag = document.createElement("span");
        tag.className = "photo-slot-tag";
        tag.textContent = SLOT_LABELS[idx];

        var clr = document.createElement("button");
        clr.type = "button";
        clr.className = "photo-slot-clear";
        clr.textContent = "×";
        clr.setAttribute("data-clear-slot", String(idx));

        slotEl.appendChild(img);
        slotEl.appendChild(tag);
        slotEl.appendChild(clr);
      } else {
        slotEl.classList.remove("filled");
      }
    }
  }

  function makeDemoTileImage(index, title, bgHex, accentHex, callback) {
    var c = document.createElement("canvas");
    c.width = 640;
    c.height = 480;
    var ctx = c.getContext("2d");

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 640, 480);

    // Subtle pipe graphic
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(90, 290);
    ctx.lineTo(270, 290);
    ctx.lineTo(270, 175);
    ctx.lineTo(540, 175);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(270, 290, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = "#0F172A";
    ctx.font = "800 32px sans-serif";
    ctx.fillText(SLOT_LABELS[index], 46, 82);
    ctx.fillStyle = "#334155";
    ctx.font = "700 24px sans-serif";
    ctx.fillText(title, 46, 126);

    var img = new Image();
    img.onload = function () { callback(img); };
    img.src = c.toDataURL("image/png");
  }

  function fillDemoPhotos() {
    var specs = [
      ["기존 부식 밸브·누수 흔적", "#FEF2F2", "#DC2626"],
      ["낡은 부품 탈거·정품 준비", "#FFFBEB", "#D97706"],
      ["신규 수전·호스 체결 완료", "#EFF6FF", "#2563EB"],
      ["휴지 닦기 테스트 물기 0", "#ECFDF5", "#059669"]
    ];
    var doneCount = 0;
    specs.forEach(function (spec, idx) {
      makeDemoTileImage(idx, spec[0], spec[1], spec[2], function (img) {
        reportPhotos[idx] = img;
        doneCount++;
        if (doneCount === 4) {
          renderPhotoSlotsUI();
          updateReportPreviews();
          showToast("샘플 사진 4컷을 채웠습니다!");
        }
      });
    });
  }

  /* ---------------- RENDER: CO-OP PARTNERS ---------------- */
  function nextPartnerStatus(curr) {
    if (curr === "찾는 중") return "얘기 중";
    if (curr === "얘기 중") return "협업 확정";
    return "찾는 중";
  }

  function renderCoop() {
    var confirmed = 0;
    var givenSum = 0;
    var takenSum = 0;
    for (var i = 0; i < state.partners.length; i++) {
      if (state.partners[i].status === "협업 확정") confirmed++;
      givenSum += Number(state.partners[i].given) || 0;
      takenSum += Number(state.partners[i].taken) || 0;
    }

    document.getElementById("coop-summary-line").textContent =
      "협업 확정 " + confirmed + "곳 · 총 넘김 " + givenSum + " / 받음 " + takenSum;

    var list = state.partners.filter(function (p) {
      return coopFilter === "전체" || p.tier === coopFilter;
    });

    var container = document.getElementById("partner-list");
    if (list.length === 0) {
      container.innerHTML = '<div class="empty-state">해당 등급의 파트너가 없습니다.</div>';
      return;
    }

    var html = "";
    for (var k = 0; k < list.length; k++) {
      var pt = list[k];
      var statusCls = pt.status === "협업 확정" ? "pill-direct" : (pt.status === "얘기 중" ? "pill-amber" : "pill-gray");
      var diff = (Number(pt.given) || 0) - (Number(pt.taken) || 0);
      var diffText = diff === 0 ? "균형 맞춤" : (diff > 0 ? "우리가 " + diff + "건 더 넘김" : "우리가 " + Math.abs(diff) + "건 더 받음");

      html += ''
        + '<article class="partner-card">'
        + '  <div class="partner-header">'
        + '    <div>'
        + '      <h3 class="partner-name">' + escapeHtml(pt.name) + '</h3>'
        + '      <div class="job-meta">'
        + '        <span class="status-pill pill-swap">' + escapeHtml(pt.tier) + '</span>'
        + '        <span>' + escapeHtml(pt.way) + '</span>'
        + '        <span>· ' + escapeHtml(pt.area) + '</span>'
        + '      </div>'
        + '    </div>'
        + '    <button type="button" class="status-cycle-btn ' + statusCls + '" data-cycle-partner="' + escapeHtml(pt.id) + '" title="눌러서 상태 변경">' + escapeHtml(pt.status) + '</button>'
        + '  </div>'
        + (pt.memo ? '<div style="font-size:12px;color:var(--text-sub);">' + escapeHtml(pt.memo) + '</div>' : '')
        + '  <label class="check-item" style="padding:4px 0;border:none;">'
        + '    <input type="checkbox" data-agree-partner="' + escapeHtml(pt.id) + '" ' + (pt.agreed ? "checked" : "") + ' />'
        + '    <span class="check-text" style="font-size:12px;">누수 보험 · 거래처 뒷거래 금지 동의</span>'
        + '  </label>'
        + '  <div class="balance-row">'
        + '    <div class="balance-text">넘김 <b>' + (pt.given || 0) + '</b> · 받음 <b>' + (pt.taken || 0) + '</b> <span style="color:var(--text-muted);">(' + diffText + ')</span></div>'
        + '    <div class="balance-btns">'
        + '      <button type="button" class="btn btn-sm btn-soft-indigo" data-give-partner="' + escapeHtml(pt.id) + '">넘김 +1</button>'
        + '      <button type="button" class="btn btn-sm btn-soft-emerald" data-take-partner="' + escapeHtml(pt.id) + '">받음 +1</button>'
        + '    </div>'
        + '  </div>'
        + '  <div class="grid-2">'
        + (pt.phone
          ? '<a class="btn btn-sm" style="text-decoration:none;" href="tel:' + escapeHtml(pt.phone.replace(/[^0-9+]/g, "")) + '">📞 전화걸기</a>'
          : '<button type="button" class="btn btn-sm" data-edit-phone="' + escapeHtml(pt.id) + '">📞 번호 미등록</button>')
        + '    <button type="button" class="btn btn-sm btn-soft-blue" data-copy-handoff="' + escapeHtml(pt.id) + '">💬 연계 카톡 복사</button>'
        + '  </div>'
        + '</article>';
    }
    container.innerHTML = html;
  }

  /* ---------------- RENDER: GUIDE TAB ---------------- */
  function renderPriceCalculator() {
    var chipsEl = document.getElementById("price-calc-chips");
    var resEl = document.getElementById("price-calc-result");
    if (!chipsEl || !resEl) return;

    var selected = PRICE_CATALOG[0];
    var chipHtml = "";
    for (var i = 0; i < PRICE_CATALOG.length; i++) {
      var item = PRICE_CATALOG[i];
      if (item.id === selectedPriceId) selected = item;
      var cls = item.id === selectedPriceId ? "chip active" : "chip";
      chipHtml += '<button type="button" class="' + cls + '" data-price-id="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + '</button>';
    }
    chipsEl.innerHTML = chipHtml;

    resEl.innerHTML = ''
      + '<div style="font-size:12px;font-weight:700;color:var(--text-sub);">' + escapeHtml(selected.name) + ' 참고 안내가</div>'
      + '<div class="price-range">' + escapeHtml(selected.range) + '</div>'
      + '<div style="font-size:12px;color:var(--text-sub);">' + escapeHtml(selected.note) + '</div>'
      + '<button type="button" class="btn btn-sm btn-primary" style="margin-top:4px;align-self:flex-start;" id="btn-copy-quote">📋 사전 견적 안내 카톡 복사</button>';

    document.getElementById("btn-copy-quote").onclick = function () {
      var shop = state.settings.shopName || "[확정 상호]";
      var msg = "[" + shop + " 사전 안내]\n"
        + "• 작업 항목: " + selected.name + "\n"
        + "• 예상 범위: " + selected.range + " (" + selected.note + ")\n"
        + "• 안내: 영업시간 내 2시간 내 연락·일정 시 당일 출동하며, 현장 확인 후 최종 금액 동의 없이는 진행하지 않습니다.\n"
        + "• 보증: 직접 시공 부위 1년 무상 A/S (옆 기존 낡은 배관 노후 누수 제외)\n"
        + "※ 특정 제조사 공식 서비스센터가 아닌 독립 설비 업체입니다.";
      copyText(msg, "사전 견적 안내 문구를 복사했습니다.");
    };
  }

  function renderOxList() {
    var el = document.getElementById("ambiguous-ox-list");
    if (!el) return;
    var html = "";
    for (var i = 0; i < state.oxItems.length; i++) {
      var it = state.oxItems[i];
      html += ''
        + '<div class="ox-row">'
        + '  <div>'
        + '    <div class="ox-label">' + (i + 1) + '. ' + escapeHtml(it.name) + '</div>'
        + '    <div class="ox-sub">' + escapeHtml(it.sub) + '</div>'
        + '  </div>'
        + '  <div class="seg-group">'
        + '    <button type="button" class="seg-btn ' + (it.choice === "O" ? "active-o" : "") + '" data-ox-id="' + escapeHtml(it.id) + '" data-ox-val="O">O</button>'
        + '    <button type="button" class="seg-btn ' + (it.choice === "보류" ? "active-hold" : "") + '" data-ox-id="' + escapeHtml(it.id) + '" data-ox-val="보류">보류</button>'
        + '    <button type="button" class="seg-btn ' + (it.choice === "X" ? "active-x" : "") + '" data-ox-id="' + escapeHtml(it.id) + '" data-ox-val="X">X</button>'
        + '  </div>'
        + '</div>';
    }
    el.innerHTML = html;
  }

  function renderChecklist() {
    var el = document.getElementById("prep-checklist");
    var progEl = document.getElementById("checklist-progress");
    if (!el) return;
    var doneCnt = 0;
    var html = "";
    for (var i = 0; i < state.checklist.length; i++) {
      var ck = state.checklist[i];
      if (ck.done) doneCnt++;
      html += ''
        + '<label class="check-item">'
        + '  <input type="checkbox" data-check-id="' + escapeHtml(ck.id) + '" ' + (ck.done ? "checked" : "") + ' />'
        + '  <span class="check-text ' + (ck.done ? "done" : "") + '">' + escapeHtml(ck.text) + '</span>'
        + '</label>';
    }
    el.innerHTML = html;
    if (progEl) progEl.textContent = doneCnt + "/" + state.checklist.length;
  }

  function renderAll() {
    renderHeader();
    renderHome();
    renderCoop();
    renderPriceCalculator();
    renderOxList();
    renderChecklist();
    updateReportPreviews();
  }

  /* ---------------- EVENT BINDINGS ---------------- */
  function switchTab(tabName) {
    activeTab = tabName;
    var views = document.querySelectorAll(".tab-view");
    for (var i = 0; i < views.length; i++) {
      views[i].classList.toggle("active", views[i].id === "view-" + tabName);
    }
    var navs = document.querySelectorAll(".nav-item");
    for (var j = 0; j < navs.length; j++) {
      navs[j].classList.toggle("active", navs[j].getAttribute("data-tab") === tabName);
    }
    if (tabName === "report") {
      updateReportPreviews();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    // Bottom nav
    document.querySelector(".bottom-nav").addEventListener("click", function (e) {
      var btn = e.target.closest(".nav-item");
      if (!btn) return;
      switchTab(btn.getAttribute("data-tab"));
    });

    // Close sheets
    document.addEventListener("click", function (e) {
      var closeId = e.target.getAttribute("data-close-sheet");
      if (closeId) {
        closeSheet(closeId);
        return;
      }
      if (e.target.classList.contains("sheet-backdrop")) {
        e.target.classList.remove("open");
      }
    });

    // Home filter chips & job actions
    document.getElementById("home-filter-chips").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      homeFilter = btn.getAttribute("data-filter");
      var all = this.querySelectorAll(".chip");
      for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === btn);
      renderHome();
    });

    document.getElementById("job-feed-list").addEventListener("click", function (e) {
      var toggleId = e.target.getAttribute("data-toggle-report");
      if (toggleId) {
        for (var i = 0; i < state.jobs.length; i++) {
          if (state.jobs[i].id === toggleId) {
            state.jobs[i].photoDone = !state.jobs[i].photoDone;
            saveState();
            renderHome();
            showToast(state.jobs[i].photoDone ? "사진 보고서 완료로 표시했습니다." : "보고서 미전송으로 변경했습니다.");
            return;
          }
        }
      }
      var delId = e.target.getAttribute("data-delete-job");
      if (delId) {
        state.jobs = state.jobs.filter(function (j) { return j.id !== delId; });
        saveState();
        renderHome();
        showToast("일감 기록을 삭제했습니다.");
      }
    });

    // Open Job Sheet
    document.getElementById("btn-open-job-sheet").addEventListener("click", function () {
      renderJobSheetChips();
      openSheet("sheet-job");
    });

    // Quick amount buttons
    document.getElementById("form-add-job").addEventListener("click", function (e) {
      var amtBtn = e.target.closest("[data-quick-amt]");
      if (!amtBtn) return;
      document.getElementById("job-amount-input").value = amtBtn.getAttribute("data-quick-amt");
    });

    // Submit Job
    document.getElementById("form-add-job").addEventListener("submit", function (e) {
      e.preventDefault();
      var amt = Number(document.getElementById("job-amount-input").value) || 0;
      var note = document.getElementById("job-note-input").value.trim();
      var photoDone = document.getElementById("job-photo-done").checked;

      state.jobs.unshift({
        id: "j_" + Date.now(),
        date: todayIso(),
        dong: jobDraft.dong,
        type: jobDraft.type,
        source: jobDraft.source,
        mode: jobDraft.mode,
        amount: amt,
        photoDone: photoDone,
        note: note
      });

      saveState();
      renderHome();
      document.getElementById("job-note-input").value = "";
      closeSheet("sheet-job");
      showToast("일감 기록을 저장했습니다!");
    });

    // Report inputs
    ["rep-dong", "rep-client", "rep-task", "rep-amount", "rep-cause", "rep-pay"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateReportPreviews);
        el.addEventListener("change", updateReportPreviews);
      }
    });

    // Report photo inputs & clear
    document.getElementById("photo-slots-grid").addEventListener("change", function (e) {
      var idxAttr = e.target.getAttribute("data-slot-input");
      if (idxAttr == null) return;
      var idx = Number(idxAttr);
      var file = e.target.files && e.target.files[0];
      if (!file) return;

      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          reportPhotos[idx] = img;
          renderPhotoSlotsUI();
          updateReportPreviews();
          showToast(SLOT_LABELS[idx] + " 사진 등록 (위치정보 제거됨)");
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("photo-slots-grid").addEventListener("click", function (e) {
      var clearIdx = e.target.getAttribute("data-clear-slot");
      if (clearIdx == null) return;
      e.preventDefault();
      e.stopPropagation();
      reportPhotos[Number(clearIdx)] = null;
      renderPhotoSlotsUI();
      updateReportPreviews();
    });

    document.getElementById("btn-fill-demo-photos").addEventListener("click", fillDemoPhotos);

    document.getElementById("btn-download-report").addEventListener("click", function () {
      var canvas = document.getElementById("report-canvas");
      var link = document.createElement("a");
      var dong = document.getElementById("rep-dong").value || "서대문구";
      link.download = "설비보고서_" + dong + "_" + todayIso() + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("비교 사진(PNG)을 저장했습니다.");
    });

    document.getElementById("btn-copy-kakao").addEventListener("click", function () {
      copyText(buildKakaoReportText(), "카톡 보고서 문구를 복사했습니다!");
    });

    document.getElementById("btn-share-report").addEventListener("click", function () {
      var text = buildKakaoReportText();
      var canvas = document.getElementById("report-canvas");
      if (navigator.share && canvas && canvas.toBlob) {
        canvas.toBlob(function (blob) {
          var files = blob ? [new File([blob], "설비보고서.png", { type: "image/png" })] : [];
          if (files.length && navigator.canShare && navigator.canShare({ files: files })) {
            navigator.share({ title: "작업 완료 사진 보고서", text: text, files: files }).catch(function () {});
          } else {
            navigator.share({ title: "작업 완료 사진 보고서", text: text }).catch(function () {});
          }
        }, "image/png");
      } else {
        copyText(text, "공유 미지원 환경이라 카톡 문구를 복사했습니다!");
      }
    });

    // Co-op filter & partner actions
    document.getElementById("coop-filter-chips").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tier]");
      if (!btn) return;
      coopFilter = btn.getAttribute("data-tier");
      var all = this.querySelectorAll(".chip");
      for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === btn);
      renderCoop();
    });

    document.getElementById("partner-list").addEventListener("click", function (e) {
      var cycId = e.target.getAttribute("data-cycle-partner");
      if (cycId) {
        for (var i = 0; i < state.partners.length; i++) {
          if (state.partners[i].id === cycId) {
            state.partners[i].status = nextPartnerStatus(state.partners[i].status);
            saveState();
            renderCoop();
            showToast("상태 변경: " + state.partners[i].status);
            return;
          }
        }
      }

      var giveId = e.target.getAttribute("data-give-partner");
      if (giveId) {
        for (var g = 0; g < state.partners.length; g++) {
          if (state.partners[g].id === giveId) {
            state.partners[g].given = (Number(state.partners[g].given) || 0) + 1;
            saveState();
            renderCoop();
            renderHome();
            showToast("넘김 +1 기록했습니다.");
            return;
          }
        }
      }

      var takeId = e.target.getAttribute("data-take-partner");
      if (takeId) {
        for (var t = 0; t < state.partners.length; t++) {
          if (state.partners[t].id === takeId) {
            state.partners[t].taken = (Number(state.partners[t].taken) || 0) + 1;
            saveState();
            renderCoop();
            renderHome();
            showToast("받음 +1 기록했습니다.");
            return;
          }
        }
      }

      var editPhoneId = e.target.getAttribute("data-edit-phone");
      if (editPhoneId) {
        var phoneInput = window.prompt("파트너 전화번호를 입력하세요 (예: 010-1234-5678)");
        if (phoneInput != null) {
          for (var p = 0; p < state.partners.length; p++) {
            if (state.partners[p].id === editPhoneId) {
              state.partners[p].phone = phoneInput.trim();
              saveState();
              renderCoop();
              showToast("연락처를 저장했습니다.");
              return;
            }
          }
        }
      }

      var copyId = e.target.getAttribute("data-copy-handoff");
      if (copyId) {
        for (var c = 0; c < state.partners.length; c++) {
          if (state.partners[c].id === copyId) {
            var pt = state.partners[c];
            var shop = state.settings.shopName || "[확정 상호]";
            var handoffMsg = "안녕하세요 사장님, " + shop + "입니다.\n"
              + "서대문구 현장에서 [" + pt.name + "] 관련 문의가 들어와 바로 연결해 드리려고 합니다.\n"
              + "• 진행 방식: " + pt.way + " (손님과 직접 일정·견적·A/S 안내)\n"
              + "• 거래처 보호 약속: 기존 거래처 뒷거래 없이 상호 일감만 깔끔하게 주고받겠습니다.\n"
              + "지금 일정 가능하실까요?";
            copyText(handoffMsg, "파트너 연계 카톡 문구를 복사했습니다!");
            return;
          }
        }
      }
    });

    document.getElementById("partner-list").addEventListener("change", function (e) {
      var agreeId = e.target.getAttribute("data-agree-partner");
      if (!agreeId) return;
      for (var i = 0; i < state.partners.length; i++) {
        if (state.partners[i].id === agreeId) {
          state.partners[i].agreed = e.target.checked;
          saveState();
          showToast(e.target.checked ? "보험·뒷거래 금지 동의 체크됨" : "동의 체크 해제됨");
          return;
        }
      }
    });

    // Add Partner Sheet
    document.getElementById("btn-open-partner-sheet").addEventListener("click", function () {
      openSheet("sheet-partner");
    });

    document.getElementById("form-add-partner").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("pt-name").value.trim();
      if (!name) return;
      state.partners.unshift({
        id: "p_" + Date.now(),
        name: name,
        tier: document.getElementById("pt-tier").value,
        way: document.getElementById("pt-way").value,
        status: "얘기 중",
        area: document.getElementById("pt-area").value,
        phone: document.getElementById("pt-phone").value.trim(),
        agreed: false,
        given: 0,
        taken: 0,
        memo: document.getElementById("pt-memo").value.trim()
      });
      saveState();
      renderCoop();
      this.reset();
      closeSheet("sheet-partner");
      showToast("새 파트너를 추가했습니다!");
    });

    // Guide tab events
    document.getElementById("price-calc-chips").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-price-id]");
      if (!btn) return;
      selectedPriceId = btn.getAttribute("data-price-id");
      renderPriceCalculator();
    });

    document.getElementById("ambiguous-ox-list").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ox-id]");
      if (!btn) return;
      var id = btn.getAttribute("data-ox-id");
      var val = btn.getAttribute("data-ox-val");
      for (var i = 0; i < state.oxItems.length; i++) {
        if (state.oxItems[i].id === id) {
          state.oxItems[i].choice = val;
          saveState();
          renderOxList();
          showToast(state.oxItems[i].name + " → " + val);
          return;
        }
      }
    });

    document.getElementById("prep-checklist").addEventListener("change", function (e) {
      var id = e.target.getAttribute("data-check-id");
      if (!id) return;
      for (var i = 0; i < state.checklist.length; i++) {
        if (state.checklist[i].id === id) {
          state.checklist[i].done = e.target.checked;
          saveState();
          renderChecklist();
          return;
        }
      }
    });

    // Settings & Backup Sheet
    document.getElementById("btn-open-settings").addEventListener("click", function () {
      document.getElementById("set-shop").value = state.settings.shopName || "";
      document.getElementById("set-owner").value = state.settings.ownerName || "";
      document.getElementById("set-years").value = state.settings.years || "";
      document.getElementById("set-phone").value = state.settings.phone || "";
      document.getElementById("set-kakao").value = state.settings.kakaoId || "";
      document.getElementById("set-insured").checked = !!state.settings.insured;
      openSheet("sheet-settings");
    });

    document.getElementById("form-settings").addEventListener("submit", function (e) {
      e.preventDefault();
      state.settings.shopName = document.getElementById("set-shop").value.trim() || "[확정 상호]";
      state.settings.ownerName = document.getElementById("set-owner").value.trim() || "현장담당 기사";
      state.settings.years = document.getElementById("set-years").value.trim() || "OO";
      state.settings.phone = document.getElementById("set-phone").value.trim() || "010-0000-0000";
      state.settings.kakaoId = document.getElementById("set-kakao").value.trim() || "@채널ID";
      state.settings.insured = document.getElementById("set-insured").checked;
      saveState();
      renderHeader();
      updateReportPreviews();
      closeSheet("sheet-settings");
      showToast("가게 정보를 저장했습니다.");
    });

    document.getElementById("btn-export-json").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "설비코옵_백업_" + todayIso() + ".json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("백업 파일을 저장했습니다.");
    });

    document.getElementById("input-import-json").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var imported = JSON.parse(ev.target.result);
          if (!imported || !Array.isArray(imported.jobs)) throw new Error("invalid");
          state = Object.assign(clone(DEFAULT_STATE), imported);
          saveState();
          renderAll();
          closeSheet("sheet-settings");
          showToast("백업 데이터를 불러왔습니다.");
        } catch (err) {
          showToast("올바른 백업 JSON 파일이 아닙니다.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-reset-demo").addEventListener("click", function () {
      if (!window.confirm("샘플 초기 데이터로 되돌릴까요?")) return;
      state = clone(DEFAULT_STATE);
      saveState();
      renderAll();
      closeSheet("sheet-settings");
      showToast("샘플 데이터로 초기화했습니다.");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
    renderAll();
  });
})();
