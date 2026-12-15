/**
 * 인쇄_* 시트 부품번호 칸 잘림 보정
 *
 * 문제: 접수 1건 = 5행 고정 칸. 부품 칸(R열, 블록 4~5번째 행 병합)이
 *       가로 169px x 세로 20px(10+10), 9pt 라서 한 줄(부품 2개)만 보인다.
 *       부품이 3개 이상이면 둘째 줄이 잘린다. 병합 셀이라 자동 높이도 안 된다.
 * 해결: 인쇄 시트를 다 채운 뒤 fitPrintPartsRows_(sheet) 를 호출하면
 *       부품이 많은 건의 4~5번째 행만 필요한 만큼 높인다. 나머지 건은 그대로.
 *
 * 사용법 (둘 중 하나)
 *  1) 기존 인쇄 시트 생성 함수 맨 끝에  fitPrintPartsRows_(인쇄시트);  한 줄 추가
 *  2) 생성 코드를 건드리지 않고, 인쇄 전에 fitAllPrintSheets() 를 실행
 *     (onOpen 메뉴에 등록해도 됨 — 아래 addPrintFitMenu_ 참고)
 *
 * 시트 레이아웃 가정 (2026-12-15 인쇄_조성근 실측)
 *  - 첫 블록 6행, 블록당 5행 (6, 11, 16, ... )
 *  - 블록 1번째 행 P열 = "유상:"  → 블록 판별
 *  - 블록 4번째 행 P열 = "부품:" (취소 건은 "취소:") / R열 = 부품 문자열
 *  - 4·5번째 행 기본 높이 = 10px
 */

var PRINT_FIT = {
  SHEET_PREFIX: '인쇄_',
  FIRST_ROW: 6,
  BLOCK_ROWS: 5,
  PARTS_OFFSET: 3,      // 블록 시작행 + 3 = 부품 행 (그 아래 행과 병합)
  LABEL_COL: 16,        // P
  PARTS_COL: 18,        // R
  BLOCK_MARK: '유상:',
  PARTS_LABEL: '부품:',
  DEFAULT_ROW_PX: 10,   // 부품 행 2개 각각의 기본 높이
  PARTS_PER_LINE: 2,    // 169px / 9pt 기준 한 줄에 들어가는 부품 수
  CHARS_PER_LINE: 26,   // 부품 수와 별개로 글자 수로도 줄 수 추정 (x10 처럼 긴 수량 대비)
  LINE_PX: 12,          // 9pt 한 줄 높이
  PAD_PX: 4             // 위아래 여백
};

/** 부품 문자열 → 부품 행 2개 각각의 높이(px). 순수 함수라 따로 테스트 가능. */
function calcPartsRowPx_(text) {
  var s = String(text || '').trim();
  if (!s) return PRINT_FIT.DEFAULT_ROW_PX;
  var parts = s.split(',').filter(function (p) { return p.trim() !== ''; }).length;
  var lines = Math.max(
    Math.ceil(parts / PRINT_FIT.PARTS_PER_LINE),
    Math.ceil(s.length / PRINT_FIT.CHARS_PER_LINE),
    1
  );
  if (lines <= 1) return PRINT_FIT.DEFAULT_ROW_PX;
  var total = lines * PRINT_FIT.LINE_PX + PRINT_FIT.PAD_PX;
  return Math.max(PRINT_FIT.DEFAULT_ROW_PX, Math.ceil(total / 2));
}

/** 인쇄 시트 하나 보정. 바꾼 블록 수를 돌려준다. */
function fitPrintPartsRows_(sheet) {
  var C = PRINT_FIT;
  var lastRow = sheet.getLastRow();
  if (lastRow < C.FIRST_ROW) return 0;

  var n = lastRow - C.FIRST_ROW + 1;
  var labels = sheet.getRange(C.FIRST_ROW, C.LABEL_COL, n, 1).getDisplayValues();
  var parts = sheet.getRange(C.FIRST_ROW, C.PARTS_COL, n, 1).getDisplayValues();

  var changed = 0;
  for (var i = 0; i + C.BLOCK_ROWS <= n; i += C.BLOCK_ROWS) {
    if (String(labels[i][0]).trim() !== C.BLOCK_MARK) break;      // 블록 영역 끝 (합계표 등)
    var pi = i + C.PARTS_OFFSET;
    if (String(labels[pi][0]).trim() !== C.PARTS_LABEL) continue; // 취소 건 등은 건드리지 않음
    var text = parts[pi][0];
    if (!String(text).trim()) continue;                            // 빈 칸(숨긴 블록 포함)은 그대로

    var row = C.FIRST_ROW + pi;
    var px = calcPartsRowPx_(text);
    if (sheet.getRowHeight(row) !== px || sheet.getRowHeight(row + 1) !== px) {
      sheet.setRowHeightsForced(row, 2, px);
      changed++;
    }
  }
  return changed;
}

/** 이름이 "인쇄_" 로 시작하는 모든 시트 보정. */
function fitAllPrintSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var msg = [];
  ss.getSheets().forEach(function (sh) {
    if (sh.getName().indexOf(PRINT_FIT.SHEET_PREFIX) !== 0) return;
    var c = fitPrintPartsRows_(sh);
    if (c) msg.push(sh.getName() + ' ' + c + '건');
  });
  ss.toast(msg.length ? '부품 칸 높이 조정: ' + msg.join(', ') : '조정할 칸 없음', '인쇄 보정', 5);
}

/** (선택) 기존 onOpen 안에서 호출하면 메뉴에 "부품 칸 맞추기"가 생긴다. */
function addPrintFitMenu_() {
  SpreadsheetApp.getUi()
    .createMenu('인쇄 보정')
    .addItem('부품 칸 맞추기', 'fitAllPrintSheets')
    .addToUi();
}
