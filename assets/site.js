/* ============================================================
   사이트 전체 메뉴는 이 파일 한 곳에서만 관리합니다.
   새 도구를 만들면 아래 SECTIONS 의 items 에 한 줄만 추가하세요.
   (생활 글은 g:"생활" 옆에 k:"날짜" 또는 k:"건강" 도 꼭 적습니다. 날짜 계산기 밑에는 날짜 글만, 건강 계산기 밑에는 건강 글만 보입니다.)
   새 글은 정보나누기 items 맨 위에 한 줄 추가하고 t:"연결할계산기.html" 을 적으면
   그 계산기 아래 '관련 글' 목록에 자동으로 맨 앞에 붙습니다.
   상단·좌측·하단 메뉴에 자동으로 반영됩니다.
   ============================================================ */

var SITE = { name: "참새방앗간", tagline: "오늘 필요한 계산과 조회" };

var SECTIONS = [
  {
    id: "money", name: "금융계산기", home: "money.html",
    desc: "월급, 대출, 차량처럼 돈이 걸린 계산",
    items: [
      { href: "salary.html",    name: "연봉계산기",    desc: "세금과 4대보험 떼고 월 얼마" },
      { href: "car.html",       name: "차량할부계산기",        desc: "월 납입금과 총 비용" },
      { href: "loan.html",      name: "대출이자계산기",        desc: "상환방식별 월 상환액" },
      { href: "retire.html",    name: "퇴직금계산기",           desc: "근무기간과 평균임금으로" },
      { href: "savings.html",   name: "적금이자계산기",   desc: "세금 떼고 만기 수령액" },
      { href: "prepay.html",    name: "중도상환수수료 계산기",   desc: "미리 갚을 때 드는 돈" },
      { href: "jeonse.html",    name: "전월세 전환율 계산기",      desc: "전세와 월세 바꿔보기" },
      { href: "insurance.html", name: "4대보험 계산기",        desc: "근로자와 회사 부담액" },
      { href: "compound.html",  name: "복리계산기",        desc: "매달 넣으면 얼마가 되는지" },
      { href: "vat.html",       name: "부가세 계산기",           desc: "공급가액과 합계금액을 갈라서" },
      { href: "cartax.html",    name: "자동차세 계산기",         desc: "배기량과 연식으로, 취득세까지" },
      { href: "rehab-calc.html", name: "개인회생 변제금 계산기", desc: "월 가용소득과 변제 총액 추정" },
      { href: "wedding.html", name: "결혼 예산 계산기", desc: "항목별 견적과 월 저축액" }
    ]
  },
  {
    id: "estate", name: "부동산", home: "estate.html",
    desc: "집 살 때 드는 돈을 미리 계산",
    items: [
      { href: "acquisition.html", name: "취득세 계산기",      desc: "집 살 때 내는 세금" },
      { href: "ltv.html",         name: "주택담보대출 계산기",   desc: "LTV와 DSR로 얼마까지" },
      { href: "broker.html",      name: "부동산 중개수수료 계산기",  desc: "법정 상한요율로 계산" },
      { href: "pyeong.html",      name: "평수 계산기",   desc: "제곱미터와 평을 서로 바꾸기" }
    ]
  },
  {
    id: "date", name: "날짜계산기", home: "date.html",
    desc: "나이와 날짜를 한 번에",
    items: [
      { href: "birthday.html", name: "생년월일 계산기",    desc: "생일 하나로 여러 답을 한 번에" },
      { href: "age.html",      name: "만나이계산기",          desc: "오늘 기준으로 몇 살인지" },
      { href: "dday.html",     name: "디데이계산기",           desc: "남은 날과 지나온 날" },
      { href: "datecalc.html", name: "날짜 더하기·빼기 계산기", desc: "며칠 뒤가 언제인지" },
      { href: "baby.html",     name: "아기 100일 계산기",    desc: "백일과 돌 날짜" }
    ]
  },
  {
    id: "health", name: "건강계산기", home: "health.html",
    desc: "몸 상태를 숫자로 확인",
    items: [
      { href: "bmi.html",     name: "BMI 계산기", desc: "키와 몸무게로 비만도" },
      { href: "bp.html",      name: "혈압 계산기", desc: "학회 기준으로 어느 구간인지" },
      { href: "walk.html",    name: "운동별 칼로리 계산기", desc: "하루 필요 칼로리와 운동별 소모량" }
    ]
  },
  {
    id: "lotto", name: "로또", home: "lotto.html",
    desc: "역대 당첨번호 조회와 번호 생성기",
    items: [
      { href: "lotto.html",      name: "로또당첨번호 조회", desc: "회차별 번호와 등수별 당첨금" },
      { href: "lotto-gen.html",  name: "로또번호 생성기", desc: "조건을 정해서 번호를 뽑습니다" },
      { href: "lotto-stat.html", name: "로또번호 통계",     desc: "출현 횟수와 미출현 기간" },
      { href: "lotto-my.html",   name: "내 로또번호 저장",       desc: "저장해 두면 자동으로 대조" },
      { href: "lotto-tax.html",  name: "로또 당첨금 계산기", desc: "세금 떼고 얼마를 받는지" }
    ]
  },
  {
    id: "info", name: "정보나누기", home: "info.html",
    desc: "알아두면 도움이 되는 이야기",
    catOnly: true,
    cats: [
      { href: "money.html",  name: "금융",   desc: "보험료, 대출, 부가세, 연말정산" },
      { href: "estate.html", name: "부동산", desc: "집 살 때 드는 돈, 평수, 대출 한도, 전세" },
      { href: "date.html",   name: "날짜",   desc: "나이, 기념일, 디데이, 날짜 계산 기준" },
      { href: "health.html", name: "건강",   desc: "BMI, 혈압, 칼로리, 걷기" },
      { href: "lotto.html",  name: "로또",   desc: "확률, 당첨금과 세금, 수령 방법" }
    ],
    items: [
      { g:"금융", d:"2026-12-19", t:"retire.html,salary.html", href:"info-retire-pay.html", name:"퇴직금 계산법 정리: 평균임금과 통상임금, 1년 미만·주 15시간 미만 대상 여부", desc:"퇴직금은 1일 평균임금 × 30일 × 재직일수 ÷ 365로 계산합니다. 평균임금과 통상임금의 차이, 1년 미만·주 15시간 미만 대상 여부, 지급기한과 지연이자를 예시로 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"insurance.html,salary.html", href:"info-insurance-rate.html", name:"2026년 4대보험 요율표와 월급 공제 계산, 근로자·사업주 부담 구분", desc:"2026년 국민연금 9.5%, 건강보험 7.19%, 장기요양, 고용보험 요율과 근로자·사업주 몫을 나누고, 월 300만원 예시로 공제액을 단계별로 계산해 봅니다." },
      { g:"부동산", d:"2026-12-19", t:"jeonse.html", href:"info-jeonse-conversion.html", name:"전월세 전환율 상한 5.25%, 보증금 2억을 월세로 바꾸면 월 87만 5천원", desc:"전월세 전환율 상한은 기준금리+2%와 연 10% 중 낮은 쪽입니다. 2026년 12월 기준 5.25%로 보증금 2억원을 월세로 돌리면 월 87만 5천원이며, 초과 시 대처법도 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"prepay.html,loan.html", href:"info-prepay-switch.html", name:"중도상환수수료 계산식과 갈아타기 손익분기 계산법, 2026년 기준", desc:"중도상환수수료는 상환금액 × 요율 × 잔존일수 ÷ 3년으로 계산합니다. 3억원 가상 사례로 수수료와 갈아타기 손익분기 개월 수를 단계별로 풀고, 2025·2026년 제도 변화를 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"savings.html,compound.html", href:"info-savings-tax.html", name:"예금·적금 이자 계산법: 단리·월복리 차이부터 세후 실수령까지", desc:"예금과 적금 이자가 왜 다르게 느껴지는지 평균 예치기간으로 풀고, 단리와 월복리 차이, 이자소득세 15.4% 구성, 종합과세 2천만원 기준, 세후 실수령 계산을 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"cartax.html,car.html", href:"info-cartax-guide.html", name:"자동차세 계산법: cc당 세율, 차령 경감, 연납 공제까지 정리", desc:"비영업용 승용차의 cc당 세율, 지방교육세 30%, 차령 3년부터 5%씩 줄어드는 경감, 6월·12월 납기와 1월 연납 공제를 가상 사례 계산과 함께 풀어 정리했습니다." },
      { g:"부동산", d:"2026-12-19", t:"ltv.html,loan.html", href:"info-ltv-limit.html", name:"주택담보대출 한도는 LTV와 DSR 중 낮은 쪽이 정합니다 (2026.12 기준)", desc:"LTV와 DSR의 정의와 계산식, 2026년 12월 19일 확인한 지역별 LTV 40%·70%와 스트레스 DSR 가산 기준, 소득과 기존 대출이 한도를 줄이는 가상 사례를 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"compound.html,savings.html", href:"info-compound-rule.html", name:"72의 법칙은 어디까지 맞을까요? 오차 검증표와 적립식 복리 공식", desc:"원금이 두 배 되는 햇수를 72÷수익률로 어림하는 법칙을 연 1~20%에서 직접 계산해 검증하고, 이자 주기별 차이와 적립식 복리 공식, 세금·물가의 영향까지 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"vat.html", href:"info-vat-invoice.html", name:"부가세 신고 흐름 정리: 매입세액 공제, 일반·간이과세자 차이", desc:"합계금액에서 공급가액을 나누는 법부터 세금계산서와 현금영수증, 일반·간이과세자 차이, 개인사업자 신고 일정과 매입세액 공제를 가상 사례 계산으로 차근차근 정리했습니다." },
      { g:"부동산", d:"2026-12-19", t:"pyeong.html,acquisition.html", href:"info-pyeong-area.html", name:"아파트 면적 표기 읽는 법: 전용·공급·계약면적과 건축물대장 확인", desc:"전용면적, 공급면적, 계약면적, 서비스면적(발코니)의 차이와 1평 3.305785㎡ 환산, 전용률 계산, 정부24·세움터에서 건축물대장 면적을 확인하는 순서를 정리했습니다." },
      { g:"금융", d:"2026-12-19", t:"wedding.html,savings.html", href:"info-wedding-budget.html", name:"결혼 준비 예산 짜는 순서와 예식장·스드메 계약 전 확인할 것", desc:"예식장 위약금은 계약금이 아닌 총비용에 곱합니다. 예산을 쪼개는 순서, 표준약관과 소비자분쟁해결기준, 2026년 12월 기준 신혼부부 지원, 월 저축액 계산 예시를 정리했습니다." },
      { g:"생활", k:"건강", d:"2026-12-19", t:"walk.html,bmi.html", href:"info-energy-need.html", name:"하루 필요 칼로리 추정법: 기초대사량부터 활동 계수, 2025 섭취기준까지", desc:"기초대사량과 활동대사량으로 하루 에너지를 어림하는 방법을 정리했습니다. 2025 한국인 영양소 섭취기준, 미플린 식과 해리스-베네딕트 식, 활동 계수, 저열량의 한계까지 다룹니다." },
      { g:"생활", k:"건강", d:"2026-12-19", t:"walk.html,bmi.html,bp.html", href:"info-activity-guide.html", name:"성인 신체활동 권고량 정리: 주 150분의 의미와 걷기 칼로리 계산법", desc:"WHO와 보건복지부 지침의 주당 중강도 150~300분, 근력운동 주 2일, 65세 이상 균형 운동을 정리하고 MET 공식으로 걷기 칼로리를 계산하는 법을 알려 드립니다." },
      { g:"생활", k:"건강", d:"2026-11-27", t:"bmi.html,walk.html", href:"info-bmi.html", name:"BMI 아시아 태평양 기준 차이점: 서양 기준과 다른 비만 판정 수치 총정리", desc:"세계보건기구 기준은 BMI 25부터 과체중이지만 아시아·태평양 기준은 23부터입니다. 170cm 68kg이면 23.5로 한국에서는 과체중입니다. 기준이 다른 이유와 BMI의 한계를 정리했습니다." },
      { g:"생활", k:"건강", d:"2026-11-25", t:"bp.html,walk.html", href:"info-bp.html", name:"혈압 120에 80은 정상이 아닙니다", desc:"혈압 120/80은 정상이 아니라 고혈압 전단계입니다. 대한고혈압학회 기준에서 '미만 그리고 미만'이 무슨 뜻인지, 두 숫자 중 어느 쪽을 봐야 하는지 정리했습니다." },
      { g:"로또", d:"2026-10-25", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"info-lotto-combinatorics.html", name:"조합론으로 풀어보는 로또: 연속 번호와 홀짝 비율, 당첨 확률은 달라질까?", desc:"조합론으로 로또 홀짝 비율과 연속 번호 포함 조합의 개수를 계산하고, 특정 패턴이 당첨 확률을 바꾸지 않는 이유를 설명합니다." },
      { g:"로또", d:"2026-10-25", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"guide-odds.html", name:"로또 1등 확률 계산법: 814만 분의 1 수학적 구조와 조합 원리 분석", desc:"로또 1등 확률 8,145,060분의 1은 45개 중 6개를 고르는 조합의 수입니다. 계산 과정과 등수별 확률, 독립시행의 뜻을 정리했습니다." },
      { g:"생활", k:"날짜", d:"2026-10-22", t:"age.html,birthday.html", href:"info-age.html", name:"만 나이 계산법 총정리: 세는나이·연나이 차이점과 술·담배 연나이 예외 기준", desc:"만 나이는 태어날 때 0세, 생일마다 한 살입니다. 생일이 안 지났으면 세는나이와 두 살 차이가 납니다. 연 나이를 그대로 쓰는 술·담배, 병역, 초등학교 입학 기준도 정리했습니다." },
      { g:"생활", k:"날짜", d:"2026-10-20", t:"dday.html", href:"info-dday.html", name:"디데이 계산법 총정리: 기념일 100일 세는 법과 당일 포함 기준", desc:"시작일이 2026년 10월 5일이면 100일째는 2027년 1월 12일, 100일 뒤는 2027년 1월 13일입니다. 당일을 포함하느냐에 따라 하루가 달라지는 이유를 정리합니다." },
      { g:"부동산", d:"2026-10-18", t:"broker.html,vat.html", href:"info-broker-fee-rate.html", name:"부동산 중개수수료는 어떻게 정해질까? 거래금액과 요율 계산 방법", desc:"주택 매매 중개수수료(중개보수)의 상한요율표와 한도액 계산 방법, 3억·5억·10억 아파트 계산 사례와 계산기 사용 시 주의점을 정리했습니다." },
      { g:"부동산", d:"2026-10-17", t:"acquisition.html", href:"info-acquisition.html", name:"6억 집과 6억 1천만원 집, 취득세가 다릅니다", desc:"주택 취득세는 6억과 9억을 경계로 세율이 달라집니다. 6억 이하 1%, 6~9억은 공식으로 계산, 9억 초과 3%. 85㎡ 기준과 다주택 중과까지 정리했습니다." },
      { g:"금융", d:"2026-10-16", t:"salary.html,insurance.html", href:"info-salary.html", name:"연봉 4,000만 원인데 통장엔 왜 이것뿐일까? 4대보험과 세금 공제 원리 파악하기", desc:"연봉 4,000만 원이면 월 333만 원인데 통장에는 약 291만 원이 들어옵니다. 매달 빠지는 4대보험과 세금의 원리를 정리했습니다." },
      { g:"금융", d:"2026-10-14", t:"loan.html", href:"info-loan.html", name:"대출 이자 계산기 활용법: 원리금균등 vs 원금균등 상환방식 완벽 비교", desc:"1억 원을 연 4%로 10년 갚을 때 원금균등이 원리금균등보다 총이자를 약 133만 원 적게 냅니다. 두 상환 방식의 차이를 계산기로 비교했습니다." },
      { g:"로또", d:"2026-10-13", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"guide-avoid.html", name:"절대 피해야 할 로또 당첨 번호 조합과 비효율적인 선택 패턴", desc:"모든 로또 번호 조합의 출현 확률은 같지만, 당첨금을 나눠 갖게 되는 불리한 선택 패턴이 있습니다. 연속 번호, 등차수열, 마킹 모양, 31 이하 숫자 조합을 정리했습니다." },
      { g:"로또", d:"2026-09-07", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"guide-prize.html", name:"로또 1등 당첨금 세금 계산법: 20억 당첨 시 실제 수령하는 실수령액은 얼마일까?", desc:"로또 당첨금은 200만원 이하 비과세, 3억원 이하 22%, 3억 초과분 33%입니다. 20억 당첨 시 세금 6억 2,700만원을 떼고 13억 7,300만원을 받습니다." },
      { g:"로또", d:"2026-09-07", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"guide-stats.html", name:"로또 번호 통계 분석: 1,244회 출현 횟수로 보는 수학적 무작위성", desc:"로또 번호별 출현 횟수에 차이가 나는 것은 무작위 추출에서 자연스럽게 생기는 흔들림입니다. 독립시행과 큰 수의 법칙으로 통계를 바르게 읽는 법을 정리했습니다." },
      { g:"로또", d:"2026-09-07", t:"lotto.html,lotto-gen.html,lotto-stat.html,lotto-my.html,lotto-tax.html", href:"guide-claim.html", name:"로또 당첨금 수령방법 완벽 정리: 금액별 수령 장소와 필수 준비물", desc:"로또 당첨금은 5만원 이하 판매점, 200만원 이하 NH농협은행 지점, 200만원 초과는 서울 본점에서 받습니다. 지급 기한은 추첨일 다음 날부터 1년입니다." }
    ]
  }
];

/* ---------- 공용 도구 ---------- */
var U = {
  won: function (v) { return Math.round(v).toLocaleString() + "원"; },
  manwon: function (v) {
    v = Math.round(v);
    if (Math.abs(v) >= 100000000) {
      var eok = Math.floor(v / 100000000), rest = Math.round((v % 100000000) / 10000);
      return eok + "억" + (rest ? " " + rest.toLocaleString() + "만" : "") + "원";
    }
    if (Math.abs(v) >= 10000) return Math.round(v / 10000).toLocaleString() + "만원";
    return v.toLocaleString() + "원";
  },
  comma: function (el) {
    if (!el) return;
    el.addEventListener("input", function () {
      var pos = el.value.length - el.selectionStart;
      var n = el.value.replace(/[^0-9]/g, "");
      el.value = n ? Number(n).toLocaleString() : "";
      var np = el.value.length - pos;
      try { el.setSelectionRange(np, np); } catch (e) {}
    });
  },
  num: function (el) { return Number(String(el.value).replace(/[^0-9.-]/g, "")) || 0; },
  saveState: function (obj) {
    try {
      var q = Object.keys(obj).map(function (k) { return k + "=" + encodeURIComponent(obj[k]); }).join("&");
      history.replaceState(null, "", location.pathname + "?" + q);
    } catch (e) {}
  },
  loadState: function () {
    var o = {};
    location.search.replace(/^\?/, "").split("&").forEach(function (p) {
      if (!p) return;
      var i = p.indexOf("="); if (i < 0) return;
      o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1));
    });
    return o;
  },
  store: {
    get: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  },
  /* 구글 애널리틱스로 "이 버튼이 눌렸다"를 보냅니다.
     gtag 가 없는 환경(광고차단·오프라인)에서도 오류가 나지 않도록 감쌉니다.
     쓰는 법: U.track("share_click", { page: "loan.html" }) */
  track: function (name, params) {
    try {
      if (typeof gtag !== "function") return;
      var p = params || {};
      p.page_path = location.pathname.replace(/^\//, "") || "index.html";
      gtag("event", name, p);
    } catch (e) {}
  },
  toast: function (msg) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(U._tt); U._tt = setTimeout(function () { t.classList.remove("on"); }, 1800);
  }
};

/* ---------- 공통 렌더링 ---------- */
(function () {
  "use strict";
  var cur = document.body.dataset.section || "";
  var page = (location.pathname.split("/").pop() || "index.html");
  var sec = SECTIONS.filter(function (s) { return s.id === cur; })[0];
  var item = sec ? sec.items.filter(function (i) { return i.href === page; })[0] : null;

  function h(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ===== 상단 (하위 메뉴 펼침) ===== */
  var gnb = SECTIONS.map(function (s) {
    var sub = "";
    var list = s.catOnly ? s.cats : s.items;
    list.forEach(function (it) {
      var n = "";
      if (s.catOnly) {
        var c = s.items.filter(function (x) { return (x.k || x.g) === it.name; }).length;
        n = ' <em>' + c + '</em>';
      }
      sub += '<a href="' + it.href + '"><b>' + esc(it.name) + n + '</b><span>' + esc(it.desc) + '</span></a>';
    });
    return '<div class="gitem' + (s.id === cur ? ' on' : '') + '' + '">' +
      '<a class="glink" href="' + s.home + '">' + esc(s.name) +
      '<svg class="cv" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>' +
      '<div class="drop"><div class="dropin' + '' + '">' + sub + '</div></div></div>';
  }).join("");

  document.body.insertBefore(h(
    '<header class="topbar"><div class="topin">' +
      '<a class="brand" href="index.html">' +
        '<svg class="bird" viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">' +
          '<defs><radialGradient id="bgd" cx="34%" cy="28%">' +
            '<stop offset="0" stop-color="#FFE063"/><stop offset="46%" stop-color="#FBC400"/>' +
            '<stop offset="100%" stop-color="#D79B00"/></radialGradient></defs>' +
          '<circle cx="13" cy="13" r="13" fill="url(#bgd)"/>' +
          '<circle cx="13" cy="13" r="13" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1"/>' +
        '</svg>' +
        '<b>참새<em>방앗간</em></b></a>' +
      '<nav class="gnb" id="gnb">' + gnb + '</nav>' +
      '<button class="menubtn" id="menubtn" aria-label="메뉴 열기">' +
      '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '</div></header>'
  ), document.body.firstChild);

  if (sec && page === sec.home) {
    var g = document.querySelector(".gitem.on");
    if (g) g.classList.add("nodrop");
  }

  document.getElementById("menubtn").onclick = function () {
    document.getElementById("gnb").classList.toggle("open");
  };
  [].forEach.call(document.querySelectorAll(".gitem > .glink"), function (a) {
    a.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width:900px)").matches) {
        e.preventDefault();
        a.parentNode.classList.toggle("open");
      }
    });
  });

  /* ===== 뒤로 가기 줄 ===== */
  var main = document.querySelector("main");
  if (main && sec) {
    var backHref = (page === sec.home) ? "index.html" : sec.home;
    var backName = (page === sec.home) ? "홈" : sec.name;
    if (sec.catOnly && item) {
      var c2 = sec.cats.filter(function (c) { return c.name === (item.k || item.g); })[0];
      if (c2) { backHref = c2.href; backName = sec.name + " · " + c2.name; }
    }
    main.insertBefore(h(
      '<div class="crumb">' +
        '<a class="back" href="' + backHref + '">' + esc(backName) +
        (page === sec.home ? '' : ' 목록') + '</a>' +
        (item ? '<span class="sep">›</span><span class="here">' + esc(item.name) + '</span>' : '') +
      '</div>'
    ), main.firstChild);
  }

  /* ===== 좌측 ===== */
  var sideEl = document.querySelector("aside.side");
  if (sideEl && sec) {
    var links = "";
    if (sec.catOnly) {
      /* 지금 보고 있는 글의 분류를 찾습니다 */
      var here = sec.items.filter(function (x) { return x.href === page; })[0];
      var curCat = here ? (here.k || here.g) : (
        { "money.html":"금융", "estate.html":"부동산",
          "date.html":"날짜", "health.html":"건강", "lotto.html":"로또" }[page] || null);
      sec.cats.forEach(function (c) {
        var on = (c.name === curCat);
        links += '<a href="' + c.href + '"' + (on ? ' class="on"' : '') + '>' + esc(c.name) + '</a>';
        /* 가운데 목록과 같아서, 분류 아래 글 제목 나열은 뺐습니다 */
      });
    } else {
      sec.items.forEach(function (it) {
        links += '<a href="' + it.href + '"' + (it.href === page ? ' class="on"' : '') + '>' + esc(it.name) + '</a>';
      });
    }
    sideEl.innerHTML = '<div class="sidebox"><h3>' + esc(sec.name) + '</h3>' + links + '</div>' + sideEl.innerHTML;
  }

  /* 운영자 채널 (왼쪽 목록 아래) */
  if (sideEl) {
    sideEl.insertAdjacentHTML("beforeend",
      '<div class="sidebox chbox"><h3>운영자 채널</h3>' +
      '<a class="ch" href="https://blog.naver.com/qnssh_zmfrl" target="_blank" rel="noopener">' +
        '<span class="ic nv">N</span><span><b>힐링마스터</b><em>4060 건강·생활 정보 블로그</em></span></a>' +
      '<a class="ch" href="https://www.youtube.com/@JapHakDaSik777" target="_blank" rel="noopener">' +
        '<span class="ic yt"><svg viewBox="0 0 24 24"><path d="M9 8l7 4-7 4z"/></svg></span>' +
        '<span><b>잡학다식의 지식창고</b><em>생활 정보 유튜브</em></span></a>' +
      '</div>');
  }

  function renderFav() {
    if (!sideEl) return;
    var old = sideEl.querySelector(".favbox");
    if (old) old.remove();
    var favs = U.store.get("favs", []);
    if (!favs.length) return;
    var all = [];
    SECTIONS.forEach(function (s) { s.items.forEach(function (i) { all.push(i); }); });
    var list = favs.map(function (f) {
      var it = all.filter(function (i) { return i.href === f; })[0];
      if (!it) return "";
      return '<span class="favrow' + (it.href === page ? ' cur' : '') + '">' +
        '<a href="' + it.href + '"' + (it.href === page ? ' class="on"' : '') + '>' + esc(it.name) + '</a>' +
        '<button class="favdel" data-href="' + it.href + '" title="빼기" aria-label="빼기">×</button></span>';
    }).join("");
    var box = h('<div class="sidebox favbox"><h3>자주 쓰는 것</h3>' + list + '</div>');
    sideEl.insertBefore(box, sideEl.firstChild);
    [].forEach.call(box.querySelectorAll(".favdel"), function (b) {
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        var f = U.store.get("favs", []), i = f.indexOf(b.dataset.href);
        if (i > -1) { f.splice(i, 1); U.store.set("favs", f); }
        renderFav();
        var fb = document.getElementById("fabFav");
        if (fb) fb.classList.toggle("act", U.store.get("favs", []).indexOf(page) > -1);
        U.toast("자주 쓰는 것에서 뺐습니다");
      };
    });
  }
  renderFav();

  /* 홈에는 좌측 목록이 없으므로 카드로 보여 줍니다 */
  (function homeFav(){
    if (sideEl || page !== "index.html") return;
    var favs = U.store.get("favs", []);
    if (!favs.length) return;
    var all = [];
    SECTIONS.forEach(function (s) { s.items.forEach(function (i) { all.push(i); }); });
    var cards = favs.map(function (f) {
      var it = all.filter(function (i) { return i.href === f; })[0];
      return it ? '<a href="' + it.href + '"><b>' + esc(it.name) + '</b><span>' + esc(it.desc) + '</span></a>' : "";
    }).join("");
    if (!cards) return;
    var m = document.querySelector("main");
    if (!m) return;
    var card = h('<div class="card"><h2>자주 쓰는 것</h2><div class="toolgrid">' + cards + '</div></div>');
    var first = m.querySelector(".card");
    if (first) m.insertBefore(card, first); else m.appendChild(card);
  })();

  /* ===== 날짜 입력 =====
     달력에서 고르거나, 19960909처럼 여덟 자리를 그대로 칠 수 있습니다.
     원래의 input[type=date]는 값 보관용으로 숨겨 두고, 기존 계산 코드는 그대로 씁니다. */
  (function () {
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var iso = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
    var today = new Date();
    var far = new Date(today.getFullYear() + 30, 11, 31);

    [].forEach.call(document.querySelectorAll('input[type="date"]'), function (dt) {
      if (!dt.getAttribute("min")) dt.setAttribute("min", "1900-01-01");
      if (!dt.getAttribute("max")) {
        dt.setAttribute("max", dt.dataset.max === "today" ? iso(today) : iso(far));
      }

      var box = dt.parentElement;                 /* .inbox */
      var wrap = document.createElement("div");
      wrap.className = "dateln";

      var txt = document.createElement("input");
      txt.type = "text";
      txt.className = "datetxt";
      txt.setAttribute("inputmode", "numeric");
      txt.setAttribute("placeholder", "1996-09-09");
      txt.setAttribute("autocomplete", "off");

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "datebtn";
      btn.setAttribute("aria-label", "달력에서 고르기");
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9">' +
        '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';

      box.insertBefore(wrap, dt);
      wrap.appendChild(txt);
      wrap.appendChild(btn);
      dt.classList.add("datehide");

      /* 숫자만 남겨 1996-09-09 꼴로 다듬습니다 */
      function shape(v) {
        var n = String(v).replace(/[^0-9]/g, "").slice(0, 8);
        if (n.length > 6) return n.slice(0, 4) + "-" + n.slice(4, 6) + "-" + n.slice(6);
        if (n.length > 4) return n.slice(0, 4) + "-" + n.slice(4);
        return n;
      }
      function valid(v) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
        var a = v.split("-"), y = +a[0], m = +a[1], d = +a[2];
        if (m < 1 || m > 12 || d < 1 || d > 31) return false;
        var dd = new Date(y, m - 1, d);
        return dd.getFullYear() === y && dd.getMonth() === m - 1 && dd.getDate() === d;
      }

      txt.addEventListener("input", function () {
        var before = txt.value, pos = txt.selectionStart;
        txt.value = shape(before);
        if (pos === before.length) txt.selectionStart = txt.selectionEnd = txt.value.length;
        if (valid(txt.value)) {
          dt.value = txt.value;
          txt.classList.remove("bad");
        } else {
          dt.value = "";
          txt.classList.toggle("bad", txt.value.length === 10);
        }
      });
      txt.addEventListener("blur", function () {
        if (txt.value && !valid(txt.value)) txt.classList.add("bad");
      });

      btn.addEventListener("click", function () {
        if (typeof dt.showPicker === "function") { try { dt.showPicker(); return; } catch (e) {} }
        dt.classList.remove("datehide");
        dt.focus();
        dt.click();
      });

      dt.addEventListener("change", function () {
        if (dt.value) { txt.value = dt.value; txt.classList.remove("bad"); }
        dt.classList.add("datehide");
      });

      if (dt.value) txt.value = dt.value;
    });

    /* 직접 칠 수 있다는 것을 모르는 분이 많아 한 줄 안내를 답니다 */
    var first = document.querySelector('input[type="date"]');
    if (first) {
      var card = first.closest(".card");
      var btn = card && card.querySelector("button.btn");
      if (card && btn && !card.querySelector(".datetip")) {
        var tip = h('<div class="tipbox datetip">달력에서 고르거나, <b>19960909</b>처럼 숫자 여덟 자리를 그대로 쳐도 됩니다.</div>');
        btn.parentNode.insertBefore(tip, btn);
      }
    }
  })();

  /* ===== 오류 신고 줄 (도구 페이지 본문 맨 아래) ===== */
  (function () {
    var m = document.querySelector("main");
    if (!m || !item) return;
    var h1 = document.querySelector("h1");
    var pageName = h1 ? h1.textContent.trim() : (item.name || "");
    var subj = encodeURIComponent("[참새방앗간] " + pageName + " — 의견 보내기");
    var body = encodeURIComponent(
      "어떤 점이 이상한지, 또는 무엇이 있으면 좋겠는지 편하게 적어 주세요.\n\n" +
      "페이지: " + pageName + "\n" +
      "주소: " + location.href + "\n\n" +
      "내용:\n"
    );
    m.appendChild(h(
      '<div class="report">' +
        '<span>계산이 이상하거나 정보가 틀렸나요. 이런 기능이 있으면 좋겠다는 의견도 좋습니다. 읽고 반영하겠습니다.</span>' +
        '<a href="mailto:escort2023@naver.com?subject=' + subj + '&body=' + body + '">의견 보내기</a>' +
        '<em>escort2023@naver.com</em>' +
      '</div>'
    ));
  })();

  /* ===== 하단 ===== */
  var fcols = SECTIONS.map(function (s) {
    var list = s.catOnly ? s.cats : s.items;
    return '<div><h4>' + esc(s.name) + '</h4>' +
      list.map(function (it) { return '<a href="' + it.href + '">' + esc(it.name) + '</a>'; }).join("") +
      '</div>';
  }).join("");

  document.body.appendChild(h(
    '<footer><div class="footin">' +
      '<details class="fcols-wrap"' + (window.matchMedia && window.matchMedia("(min-width:901px)").matches ? ' open' : '') + '>' +
        '<summary>전체 계산기 목록 보기</summary>' +
        '<div class="fcols">' + fcols + '</div>' +
      '</details>' +
      '<div class="fnote">' +
        '<a href="about.html">사이트 소개</a><a href="privacy.html">개인정보처리방침</a>' +
        '<a href="terms.html">이용약관</a><a href="contact.html">문의하기</a>' +
        '' +
        '' +
        '<div style="margin-top:12px">계산 결과는 참고용 추정치입니다.<br>' +
        '실제 금액은 개인의 조건과 관련 법령에 따라<br>달라질 수 있으므로, 중요한 판단은<br>' +
        '해당 기관이나 전문가의 확인을 거치시기 바랍니다.<br>' +
        '로또 관련 정보는 공개된 과거 당첨 결과이며, 다음 회차 결과와 관련이 없고 당첨을 보장하지 않습니다. 복권 구매는 만 19세 이상만 가능합니다. 도박 문제 상담은 국번 없이 1336입니다.</div>' +
      '</div>' +
    '</div></footer>'
  ));

  /* ===== 떠 있는 버튼 (모든 페이지) ===== */
  {
    document.body.appendChild(h(
      '<div class="fab">' +
        (item ? '<button id="fabFav" title="홈 화면 추가"><svg viewBox="0 0 24 24">' +
          '<path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5"/></svg>' +
          '<em>홈 화면 추가</em></button>' : '') +
        '<button id="fabShare" title="공유"><svg viewBox="0 0 24 24">' +
          '<path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M12 15V3M8 7l4-4 4 4"/></svg>' +
          '<em>공유</em></button>' +
        '<button id="fabBack" title="이전 페이지"><svg viewBox="0 0 24 24">' +
          '<path d="M15 6l-6 6 6 6"/></svg><em>이전</em></button>' +
      '</div>'
    ));

    var favBtn = document.getElementById("fabFav");
    function syncFav() {
      if (favBtn) favBtn.classList.toggle("act", U.store.get("favs", []).indexOf(page) > -1);
    }
    syncFav();
    var deferredInstall = null;
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredInstall = e; });
    window.addEventListener("appinstalled", function () { deferredInstall = null; U.toast("홈 화면에 추가했습니다"); });
    /* 설치 팝업을 지원하는 브라우저는 바로 띄우고, 그 밖의 환경은 방법을 안내합니다 */
    function showInstallGuide() {
      var old = document.getElementById("sharebox");
      if (old) old.remove();
      var box = document.createElement("div");
      box.id = "sharebox";
      box.className = "sharebox";
      box.innerHTML =
        '<div class="sbin">' +
          '<h3>홈 화면에 추가하기</h3>' +
          '<p>아이폰 사파리: 공유 버튼 → "홈 화면에 추가"</p>' +
          '<p>아이폰·안드로이드 네이버 앱: 메뉴 → "홈 화면에 추가"</p>' +
          '<p>안드로이드 삼성 브라우저: 우측 하단 ≡ → 현재 페이지 추가 → "홈 화면"</p>' +
          '<p>안드로이드 크롬: 우측 상단 ⋮ → "홈 화면에 추가"</p>' +
          '<div class="sbbtn"><button class="btn sm" id="sbClose2">닫기</button></div>' +
        '</div>';
      document.body.appendChild(box);
      box.onclick = function (e) { if (e.target === box) box.remove(); };
      document.getElementById("sbClose2").onclick = function () { box.remove(); };
    }
    if (favBtn) favBtn.onclick = function () {
      U.track("home_add_click", { tool: (item ? item.name : page) });
      if (deferredInstall) {
        deferredInstall.prompt();
        deferredInstall.userChoice.then(function () { deferredInstall = null; }).catch(function () {});
        return;
      }
      showInstallGuide();
    };

    document.getElementById("fabShare").onclick = function () {
      var url = location.href;
      /* 홈·소개처럼 도구가 아닌 화면에는 item이 없습니다. 없으면 문서 제목을 씁니다 */
      var h1 = document.querySelector("h1");
      var title = item ? item.name + " · 참새방앗간"
                : (h1 ? h1.textContent.trim() + " · 참새방앗간" : document.title);
      U.track("share_click", { tool: (item ? item.name : (h1 ? h1.textContent.trim() : page)) });
      function fallback() { showShareBox(title, url); }
      try {
        if (navigator.share) {
          navigator.share({ title: document.title, text: title, url: url })
            .then(function () {})
            .catch(function (e) { if (!e || e.name !== "AbortError") fallback(); });
          return;
        }
        if (navigator.clipboard && location.protocol !== "file:") {
          navigator.clipboard.writeText(url)
            .then(function () { U.toast("주소를 복사했습니다"); })
            .catch(fallback);
          return;
        }
      } catch (e) {}
      fallback();
    };

    /* 공유가 막힌 환경에서는 주소를 직접 보여 줍니다 */
    function showShareBox(title, url) {
      var old = document.getElementById("sharebox");
      if (old) old.remove();
      var box = document.createElement("div");
      box.id = "sharebox";
      box.className = "sharebox";
      box.innerHTML =
        '<div class="sbin">' +
          '<h3>주소 공유하기</h3>' +
          '<p>아래 주소를 길게 눌러 복사하시면 됩니다.</p>' +
          '<textarea readonly rows="3"></textarea>' +
          '<div class="sbbtn">' +
            '<button class="btn ghost sm" id="sbCopy">복사하기</button>' +
            '<button class="btn sm" id="sbClose">닫기</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(box);
      var ta = box.querySelector("textarea");
      ta.value = url;
      box.onclick = function (e) { if (e.target === box) box.remove(); };
      document.getElementById("sbClose").onclick = function () { box.remove(); };
      document.getElementById("sbCopy").onclick = function () {
        ta.select();
        ta.setSelectionRange(0, 99999);
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        U.toast(ok ? "복사했습니다" : "주소를 길게 눌러 직접 복사해 주세요");
      };
    }
    document.getElementById("fabBack").onclick = function () {
      if (history.length > 1) history.back();
      else location.href = sec ? sec.home : "index.html";
    };
  }
})();


/* ---------- 선택 상자를 버튼으로 바꿔 줍니다 (어두운 화면에서 잘 보이도록) ---------- */
(function(){
  function toButtons(sel){
    if(!sel || sel.dataset.done) return;
    sel.dataset.done = "1";
    var wrap = document.createElement("div");
    wrap.className = "pick" + (sel.options.length > 3 ? " col" : "");
    var opts = [].map.call(sel.options, function(o){ return o; });
    opts.forEach(function(o){
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = o.textContent;
      b.dataset.value = o.value;
      if (o.selected) b.className = "on";
      b.onclick = function(){
        sel.value = o.value;
        [].forEach.call(wrap.children, function(c){ c.classList.remove("on"); });
        b.classList.add("on");
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      };
      wrap.appendChild(b);
    });
    var box = sel.closest(".inbox") || sel;
    box.parentNode.replaceChild(wrap, box);
    wrap.appendChild(sel);
    sel.style.display = "none";
  }
  document.addEventListener("DOMContentLoaded", function(){
    convert();
  });
  function convert(){
    [].forEach.call(document.querySelectorAll("select"), function(sel){
      /* 항목이 적은 선택만 버튼으로. 연도·월·일처럼 긴 목록은 그대로 둡니다 */
      if (sel.id === "selDraw" || sel.options.length > 6) return;
      toButtons(sel);
    });
  }
  if (document.readyState !== "loading") convert();
})();

/* ---------- 빈칸 안내 ---------- */
U.man = function(el){ return (Number(String(el.value).replace(/[^0-9.]/g,'')) || 0) * 10000; };

/* 만원 단위 칸에 원 단위로 넣은 것 같으면 알려 줍니다 */
U.manOk = function(el, name){
  var v = Number(String(el.value).replace(/[^0-9.]/g,'')) || 0;
  if (v >= 10000000) {   /* 만원 단위로 1천만(=1천억) 이상이면 잘못 넣었을 가능성이 큼 */
    var guess = Math.round(v / 10000);
    U.toast(name + "은(는) 만원 단위입니다. " + guess.toLocaleString() + " 정도가 맞는지 확인해 주세요");
    var box = el.closest(".inbox");
    if (box) { box.classList.add("warn"); el.focus();
      setTimeout(function(){ box.classList.remove("warn"); }, 3000); }
    return false;
  }
  return true;
};

U.need = function(el, name){
  var v = String(el.value || "").replace(/[^0-9.]/g, "");
  if (!v || Number(v) === 0) {
    U.toast(name + "을(를) 입력해 주세요");
    var box = el.closest(".inbox");
    if (box) {
      box.classList.add("warn");
      el.focus();
      setTimeout(function(){ box.classList.remove("warn"); }, 2200);
    }
    return false;
  }
  return true;
};
U.needDate = function(el, name){
  if (!el.value) {
    U.toast(name + "을(를) 입력해 주세요");
    var box = el.closest(".inbox");
    if (box) { box.classList.add("warn"); el.focus();
      setTimeout(function(){ box.classList.remove("warn"); }, 2200); }
    return false;
  }
  return true;
};


/* ---------- 목록이 긴 선택은 직접 그린 창으로 바꿉니다 (브라우저 기본 목록은 어두운 화면에서 안 보임) ---------- */
(function(){
  function build(sel){
    if(!sel || sel.dataset.picker) return;
    sel.dataset.picker = "1";
    var box = sel.closest(".inbox");
    var host = document.createElement("div");
    host.className = "dsel";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dselbtn";
    var cur = sel.options[sel.selectedIndex];
    btn.innerHTML = '<span>' + (cur ? cur.textContent : '') + '</span>' +
      '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
    var list = document.createElement("div");
    list.className = "dsellist";
    [].forEach.call(sel.options, function(o){
      var it = document.createElement("button");
      it.type = "button";
      it.textContent = o.textContent;
      it.dataset.value = o.value;
      if (o.selected) it.className = "on";
      it.onclick = function(e){
        e.stopPropagation();
        sel.value = o.value;
        [].forEach.call(list.children, function(c){ c.classList.remove("on"); });
        it.classList.add("on");
        btn.firstChild.textContent = o.textContent;
        close();
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      };
      list.appendChild(it);
    });
    function open(){
      closeAll();
      host.classList.add("open");
      var on = list.querySelector(".on");
      if (on) list.scrollTop = on.offsetTop - list.clientHeight / 2 + on.clientHeight / 2;
    }
    function close(){ host.classList.remove("open"); }
    btn.onclick = function(e){
      e.stopPropagation();
      if (host.classList.contains("open")) close(); else open();
    };
    host.appendChild(btn);
    host.appendChild(list);
    if (box) { box.parentNode.replaceChild(host, box); }
    else { sel.parentNode.insertBefore(host, sel); }
    host.appendChild(sel);
    sel.style.display = "none";
    /* 값이 코드로 바뀌어도 표시가 따라가도록 */
    sel.addEventListener("change", function(){
      var o = sel.options[sel.selectedIndex];
      if (o) {
        btn.firstChild.textContent = o.textContent;
        [].forEach.call(list.children, function(c){
          c.classList.toggle("on", c.dataset.value === sel.value);
        });
      }
    });
  }
  function closeAll(){
    [].forEach.call(document.querySelectorAll(".dsel.open"), function(d){ d.classList.remove("open"); });
  }
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeAll(); });

  function run(){
    [].forEach.call(document.querySelectorAll("select"), function(sel){
      if (sel.dataset.done) return;      /* 이미 버튼으로 바뀐 것은 건너뜀 */
      if (sel.options.length <= 6) return;
      build(sel);
    });
  }
  document.addEventListener("DOMContentLoaded", run);
  if (document.readyState !== "loading") run();
  /* 페이지 스크립트가 나중에 목록을 채우는 경우를 위해 한 번 더 */
  setTimeout(run, 60);
  setTimeout(run, 400);
})();


/* ---------- 도구 카드에 아이콘 넣기 ---------- */
(function(){
  var P = window.__ICONS = {
    /* 금융 */
    "salary.html":    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    "car.html":       '<path d="M3 13l2-5a2 2 0 012-1h10a2 2 0 012 1l2 5v5h-3M6 18H3v-5M3 13h18"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
    "loan.html":      '<path d="M3 9l9-6 9 6M5 9v11h14V9M9 20v-6h6v6"/>',
    "retire.html":    '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><circle cx="12.5" cy="15" r="3"/>',
    "savings.html":   '<path d="M12 3v18M8 7h6a3 3 0 010 6H9a3 3 0 000 6h7"/>',
    "prepay.html":    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "jeonse.html":    '<path d="M4 10l8-6 8 6v10H4z"/><path d="M9 20v-6h6v6"/><path d="M2 12l10-7 10 7"/>',
    "insurance.html": '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    "compound.html":  '<path d="M3 18l5-6 4 3 6-8"/><path d="M14 7h5v5"/>',
    /* 부동산 */
    "acquisition.html":'<path d="M4 10l8-6 8 6v10H4z"/><path d="M12 12v5M10 14h4"/>',
    "ltv.html":       '<path d="M3 20h18M6 20V9l6-5 6 5v11"/><path d="M9 20v-5h6v5"/>',
    "vat.html": '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    "insurance.html": '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
    "savings.html": '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.500-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
    "money.html": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "estate.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "info-acquisition.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "info-acquisition.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "info-acquisition.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "pyeong.html": '<path d="M3 3h18v18H3z"/><path d="M3 9h6M3 15h4M9 3v6M15 3v4"/>',
    "pyeong.html": '<path d="M3 3h18v18H3z"/><path d="M3 9h6M3 15h4M9 3v6M15 3v4"/>',
    "pyeong.html": '<path d="M3 3h18v18H3z"/><path d="M3 9h6M3 15h4M9 3v6M15 3v4"/>',
    "info-broker-fee-rate.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "broker.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "info-broker-fee-rate.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "loan.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "loan.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "ltv.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "estate.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "estate.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "money.html": '<path d="M4 7h16M4 12h16M4 17h10"/><path d="M18 15l2 2 2-2"/>',
    "info-salary.html": '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 10v4M17 10v4"/>',
    "info-bp.html": '<path d="M12 20s-7-4.5-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.5-7 9-7 9z"/><path d="M4 13h4l1.5-3 2 6 1.5-3h5"/>',
    "cartax.html": '<path d="M4 16v-3l2-5h12l2 5v3"/><path d="M4 16h16v3h-3v-3M7 19H4v-3"/><circle cx="7.5" cy="16.5" r="1"/><circle cx="16.5" cy="16.5" r="1"/>',
    "info-acquisition.html": '<path d="M4 10l8-6 8 6v10H4z"/><path d="M12 12v5M10 14h4"/>',
    "vat.html": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M12 15v3"/>',
    "baby.html": '<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M12 10V6M9 6a3 3 0 013-3 3 3 0 013 3M3 15h18"/>',
    "compound.html": '<path d="M3 18l5-6 4 3 6-8"/><path d="M14 7h5v5"/>',
    "broker.html": '<path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/><circle cx="12" cy="10" r="1.5"/>',
    "prepay.html": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "info-bmi.html": '<path d="M4 8h16l1 12H3z"/><path d="M8 8V6a4 4 0 018 0v2"/><path d="M12 12v4M10 14h4"/>',
    "info-salary.html": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "info-bmi.html": '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8"/><path d="M12 8v4"/>',
    "loan.html": '<path d="M4 20V10l8-6 8 6v10z"/><path d="M9 20v-6h6v6"/><path d="M12 9v2"/>',
    "salary.html": '<path d="M4 18l6-6 4 4 6-8"/><path d="M15 8h5v5"/>',
    "salary.html": '<path d="M3 7h15a3 3 0 013 3v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 7l12-3v3"/><circle cx="16.5" cy="14" r="1.4"/>',
    "cartax.html": '<path d="M3 15l2-6h14l2 6"/><path d="M3 15h18v4H3z"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    "jeonse.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-5h6v5"/>',
    "cartax.html": '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    "compound.html": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M8 4l-2 2M16 4l2 2"/>',
    "loan.html": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 15h8"/>',
    "car.html": '<path d="M5 16l1.5-5a2 2 0 011.9-1.4h7.2a2 2 0 011.9 1.4L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="18" r=".8"/><circle cx="16.5" cy="18" r=".8"/>',
    "ltv.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-5h6v5"/><path d="M9 13h6"/>',
    "retire.html": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
    "info-bp.html": '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
    "info-bmi.html": '<path d="M4 9h16M4 15h16"/><path d="M8 9v3M12 9v3M16 9v3"/>',
    "walk.html": '<path d="M12 3c3 4 6 5 6 9a6 6 0 01-12 0c0-2 1-3 2-4 1 2 2 2 0 0-2 1-4 2-5z"/>',
    "walk.html": '<circle cx="13" cy="4" r="2"/><path d="M11 21l2-6-3-3 1-5 3 3 3 1M10 12l-3 3-1 6"/>',
    "money.html": '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    "pyeong.html": '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    "info-salary.html": '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 7v10M7 12h10"/>',
    "money.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 14h6M9 17h6"/>',
    "info-salary.html": '<circle cx="12" cy="12" r="9"/><path d="M8 9l1.5 6 2.5-5 2.5 5L16 9M7 12h10"/>',
    "info-acquisition.html": '<path d="M3 11l5-4 5 4"/><path d="M4.5 10v8h7v-8"/><path d="M11 8l5-4 5 4"/><path d="M12.5 7v11h7V7"/>',
    "cartax.html": '<path d="M5 16l1.5-5a2 2 0 011.9-1.4h7.2a2 2 0 011.9 1.4L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="18" r=".8"/><circle cx="16.5" cy="18" r=".8"/><path d="M12 3v4M10 5h4"/>',
    "insurance.html": '<path d="M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 7l12-3v3"/><circle cx="17" cy="13.5" r="1"/>',
    "broker.html": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    "birthday.html": '<path d="M4 11h16v9H4z"/><path d="M12 11v9M4 15.5h16"/><path d="M12 11c-2-3-5-3-5-1s3 1 5 1zM12 11c2-3 5-3 5-1s-3 1-5 1z"/>',
    "datecalc.html": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
    "info-dday.html": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    "walk.html": '<path d="M8 4c-2 0-3 2-3 4 0 3 2 4 3 7v3h3v-3c0-3 1-4 1-7 0-2-1-4-4-4z"/><path d="M16 9c-1.5 0-2.5 1.5-2.5 3 0 2.5 1.5 3.5 2 5.5v2h2.5v-2c0-2.5 1-3 1-5.5 0-1.5-1-3-3-3z"/>',
    "walk.html": '<path d="M7 3v8M5 3v5a2 2 0 004 0V3"/><path d="M7 11v10"/><path d="M17 3c-2 1-3 4-3 7h3v11"/>',
    "walk.html": '<path d="M12 3s5 4 5 9a5 5 0 01-10 0c0-5 5-9 5-9z"/><path d="M12 20v-5"/>',
    "car.html": '<path d="M5 16l1.5-5a2 2 0 011.9-1.4h7.2a2 2 0 011.9 1.4L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="18" r=".8"/><circle cx="16.5" cy="18" r=".8"/>',
    "savings.html": '<path d="M3 7h18v12H3z"/><path d="M3 11h18M7 15h4"/>',
    "vat.html":     '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M12 15v3"/>',
    "pyeong.html":      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M11 10v10M15 14h3"/>',
    "savings.html":     '<path d="M3 7h18v12H3z"/><path d="M3 11h18M7 15h4"/>',
    "retire.html":      '<path d="M4 20v-2a5 5 0 015-5h6a5 5 0 015 5v2"/><circle cx="12" cy="7" r="4"/>',
    "jeonse.html": '<path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-6h6v6"/>',
    "vat.html":       '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    "cartax.html":    '<path d="M4 16v-3l2-5h12l2 5v3"/><path d="M4 16h16v3h-3v-3M7 19H4v-3"/><circle cx="7.5" cy="16.5" r="1"/><circle cx="16.5" cy="16.5" r="1"/>',
    "rehab-calc.html": '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    "wedding.html":   '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    "pyeong.html":    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M11 10v10"/>',
    "broker.html":    '<path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/><circle cx="12" cy="10" r="1.5"/>',
    /* 날짜 */
    "birthday.html":  '<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M12 10V6M9 6a3 3 0 013-3 3 3 0 013 3M3 15h18"/>',
    "age.html":       '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    "dday.html":      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M9 15h6"/>',
    "datecalc.html":  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M9 14h6M12 12v5"/>',
    "baby.html":      '<circle cx="12" cy="9" r="5"/><path d="M9 8.5h.01M15 8.5h.01M10 11.5a3 3 0 004 0"/><path d="M5 21c1.5-4 4-6 7-6s5.5 2 7 6"/>',
    /* 건강 */
    "bmi.html":       '<path d="M3 12h4l2-6 3 12 3-9 2 3h4"/>',
    "walk.html":       '<path d="M12 3s5 4 5 9a5 5 0 01-10 0c0-5 5-9 5-9z"/><path d="M12 20v-5"/>',
    "walk.html":   '<path d="M12 3c3 4 6 5 6 9a6 6 0 01-12 0c0-2 1-3 2-4 1 2 2 2 2 0 0-2 1-4 2-5z"/>',
    "bp.html":        '<path d="M3 12h4l2-4 3 8 2-4h7"/><path d="M20 6v4M18 8h4"/>',
    "walk.html":      '<circle cx="13" cy="4" r="2"/><path d="M11 21l2-6-3-3 1-5 3 3 3 1M10 12l-3 3-1 6"/>',
    /* 로또 */
    "lotto.html":     '<circle cx="9" cy="9" r="5"/><circle cx="16" cy="15" r="5"/>',
    "lotto-gen.html": '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    "lotto-stat.html":'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "lotto-my.html":  '<path d="M6 3h12v18l-6-4-6 4z"/>',
    "lotto-tax.html": '<path d="M12 3v18M8 7h6a3 3 0 010 6H9a3 3 0 000 6h7"/>',
    /* 정보 */
    "insurance.html":'<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    "info-loan.html":'<path d="M3 9l9-6 9 6M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
    "info-salary.html":'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>',
    "info-salary.html":'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
    "info-salary.html":'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    "info-acquisition.html":'<path d="M4 10l8-6 8 6v10H4z"/><path d="M12 12v5M10 14h4"/>',
    "ltv.html":'<path d="M3 20h18M6 20V9l6-5 6 5v11"/><path d="M9 20v-5h6v5"/>',
    "jeonse.html":'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 10h10M7 14h6"/>',
    "info-age.html":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    "lotto-gen.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "guide-odds.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "guide-odds.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto-my.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "info-lotto-combinatorics.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "lotto.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "guide-odds.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "walk.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "walk.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "health.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "health.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "walk.html":'<path d="M4 20l4-8 4 3 4-6"/><circle cx="18" cy="5" r="1.5"/>',
    "health.html":'<path d="M6 4v7a6 6 0 0012 0V4"/><path d="M9 21h6"/><path d="M12 17v4"/>',
    "info-bmi.html":'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    "health.html":'<path d="M3 17l6-6 4 4 8-8"/>',
    "info-bp.html":'<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>',
    "info-bp.html":'<path d="M3 12h4l2 4 3-9 2 5h7"/><circle cx="12" cy="20" r="1"/>',
    "info-bp.html":'<path d="M3 12h4l2-5 3 10 2.5-7 1.5 4h5"/>',
    "walk.html":'<circle cx="12" cy="5" r="2"/><path d="M10 22l2-7 3 3v4M7 13l3-4 4 2 3-3"/>',
    "health.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "date.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "dday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "datecalc.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "info-age.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "datecalc.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "dday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "baby.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "datecalc.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "datecalc.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "datecalc.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "dday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "dday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "info-dday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "birthday.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "info-age.html":'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "money.html":'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-5 4.5-7 8-7s6.5 2 8 7"/>',
    "guide-odds.html":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    "guide-prize.html":'<path d="M12 3v18M8 7h6a3 3 0 010 6H9a3 3 0 000 6h7"/>',
    "guide-avoid.html":'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    "guide-stats.html":'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "guide-claim.html":'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'
  };
  function icon(href){
    var d = P[href];
    if (!d) return "";
    return '<span class="tico"><svg viewBox="0 0 24 24">' + d + '</svg></span>';
  }
  function decorate(){
    [].forEach.call(document.querySelectorAll(".toolgrid a, .next a"), function(a){
      if (a.dataset.ico) return;
      var href = (a.getAttribute("href") || "").split("?")[0];
      var svg = icon(href);
      if (!svg) return;
      a.dataset.ico = "1";
      a.classList.add("hasico");
      a.insertAdjacentHTML("afterbegin", svg);
    });
  }
  document.addEventListener("DOMContentLoaded", decorate);
  if (document.readyState !== "loading") decorate();
  setTimeout(decorate, 100);
  setTimeout(decorate, 500);
  /* 계산 후 새로 그려지는 추천 카드도 처리 */
  var mo = new MutationObserver(function(){ decorate(); });
  document.addEventListener("DOMContentLoaded", function(){
    var t = document.querySelector("#nextTools");
    if (t) mo.observe(t, { childList: true });
  });
})();


/* ---------- 페이지 제목 옆에 아이콘과 빛을 넣습니다 ---------- */
(function(){
  var TONE = { money:"#E3B75B", estate:"#5FC9C0", date:"#7FA9F0", health:"#7FD06A", lotto:"#F0A64E", info:"#B49BE8" };
  function run(){
    var h1 = document.querySelector("main > .page-h");
    if (!h1 || h1.dataset.deco) return;
    var sec = document.body.dataset.section || "";
    var page = (location.pathname.split("/").pop() || "index.html");
    var ico = document.querySelector('.tico');   /* 아이콘 정의는 카드 쪽과 공유 */
    var svg = "";
    var card = document.querySelector('a[href^="' + page + '"] .tico svg');
    /* 카드가 없는 페이지를 위해 아이콘 표를 다시 참조 */
    if (window.__ICONS && window.__ICONS[page]) svg = window.__ICONS[page];
    h1.dataset.deco = "1";
    var wrap = document.createElement("div");
    wrap.className = "pagehead";
    wrap.style.setProperty("--tone", TONE[sec] || "#E3B75B");
    h1.parentNode.insertBefore(wrap, h1);
    var lead = h1.nextElementSibling;
    wrap.appendChild(h1);
    if (lead && lead.classList.contains("page-lead")) wrap.appendChild(lead);
    if (svg) {
      wrap.insertAdjacentHTML("beforeend",
        '<span class="phico"><svg viewBox="0 0 24 24">' + svg + '</svg></span>');
    }
  }
  document.addEventListener("DOMContentLoaded", run);
  if (document.readyState !== "loading") run();
  setTimeout(run, 120);
})();

/* ============================================================
   어떤 버튼이 실제로 눌리는지 기록합니다 (구글 애널리틱스)

   페이지마다 코드를 넣지 않고, 문서 전체에서 클릭을 한 번에 받아
   버튼의 id 를 보고 종류를 가립니다. 새 계산기를 만들 때
   실행 버튼 id 를 'go' 로 두면 따로 손댈 필요가 없습니다.
   ============================================================ */
(function () {
  /* id → 보낼 사건 이름 */
  var MAP = {
    go:       "calc_run",      goA:  "calc_run",   goB: "calc_run",
    goSum:    "calc_run",
    goFast:   "lotto_draw_fast",
    btnCopy:  "lotto_copy",    btnSave: "lotto_save",
    btnClear: "lotto_clear",   btnWipe: "lotto_wipe"
  };

  function toolName() {
    var page = (location.pathname.split("/").pop() || "index.html");
    if (typeof SECTIONS !== "undefined") {
      for (var i = 0; i < SECTIONS.length; i++) {
        var it = SECTIONS[i].items;
        for (var j = 0; j < it.length; j++) if (it[j].href === page) return it[j].name;
      }
    }
    return page;
  }

  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!b) return;

    var name = MAP[b.id];

    /* 로또 번호 뽑기 버튼은 페이지마다 id 가 'go' 라서 따로 가립니다 */
    if (b.id === "go" && b.classList.contains("gbtn")) name = "lotto_draw";

    if (!name) return;
    U.track(name, { tool: toolName() });
  }, true);
})();

/* ============================================================
   첫 화면 그림: 좁은 화면에서 방앗간이 잘리지 않게 합니다

   그림은 세로에 맞춰 확대되므로(slice), 상자가 세로로 길어지면
   좌우가 잘려 나갑니다. 글자가 많을수록 상자가 길어져 더 잘립니다.
   방앗간은 오른쪽 끝(x 636~806)에 있어서 폰에서는 통째로 잘렸습니다.

   고치는 방법: 폰에서는 자르는 기준을 가운데(xMid)가 아니라
   오른쪽(xMax)으로 바꾸고, viewBox 오른쪽 끝을 840으로 당깁니다.
   그러면 잘리는 쪽은 왼쪽 하늘이 되고, 방앗간은 늘 오른쪽에 남습니다.
   ★ 가운데로 옮기지 말 것. 방앗간은 오른쪽 구석에 있어야 합니다.

   ★ 719px 은 style.css 와 반드시 같아야 합니다. 한쪽만 고치면
     참새가 안 보이는 자리를 날아다니게 됩니다.
   ============================================================ */
(function () {
  var WIDE   = { vb: "0 0 900 260", par: "xMidYMid slice" };  /* 넓은 화면: 그림 전체 */
  var NARROW = { vb: "0 0 840 260", par: "xMaxYMid slice" };  /* 좁은 화면: 오른쪽에 붙임 */

  function fit() {
    var svg = document.querySelector(".heroart");
    if (!svg) return;
    var m = window.matchMedia("(max-width:719px)").matches ? NARROW : WIDE;
    if (svg.getAttribute("viewBox") !== m.vb) svg.setAttribute("viewBox", m.vb);
    if (svg.getAttribute("preserveAspectRatio") !== m.par) svg.setAttribute("preserveAspectRatio", m.par);
  }

  document.addEventListener("DOMContentLoaded", fit);
  if (document.readyState !== "loading") fit();
  window.addEventListener("resize", fit);
})();

/* ---------- 계산기 아래 '관련 글' 목록 (검색 + 번호 넘기기) ----------
   정보나누기 items 에서 t 가 이 계산기와 같은 글을 모아 최신순으로 보여줍니다.
   글이 하나도 없는 계산기에는 아무것도 붙이지 않습니다. */
(function () {
  "use strict";
  var PER = 20;
  var page = (location.pathname.split("/").pop() || "index.html");
  var main = document.querySelector("main");
  if (!main || typeof SECTIONS === "undefined") return;

  var posts = [], isTool = false;
  SECTIONS.forEach(function (s) {
    if (s.id !== "info" && s.items.some(function (x) { return x.href === page; })) isTool = true;
    if (s.id !== "info") return;
    s.items.forEach(function (it, i) {
      if (!it.t) return;
      var ts = String(it.t).split(",").map(function (x) { return x.trim(); });
      if (ts.indexOf(page) < 0) return;
      if (it.href === page) return;  /* 자기 자신을 가리키는 글은 뺍니다 */
      posts.push({ it: it, i: i });
    });
  });
  if (!isTool) return;

  /* 로또 계산기 5곳은 예전 방식 그대로(글이 바로 다 보임).
     나머지 계산기는 모두 똑같이 '분류 버튼'만 보이고, 누르면 그 분류 글이 최신순으로 나옵니다.
     글마다 t(연결 계산기)를 적을 필요가 없습니다. 새 글은 items 에 g(분류)만 맞게 넣으면 됩니다. */
  var LOTTO_TOOLS = { "lotto.html": 1, "lotto-gen.html": 1, "lotto-stat.html": 1, "lotto-my.html": 1, "lotto-tax.html": 1 };
  /* 새 방식(계산기 바로 아래에 글이 펼쳐지고, 번호·고정글이 붙음): 먼저 시범으로 취득세 계산기만 */
  var NEWLIST = {
    "salary.html": "금융",
    "rehab-calc.html": "금융",
    "wedding.html": "금융",
    "car.html": "금융",
    "loan.html": "금융",
    "retire.html": "금융",
    "savings.html": "금융",
    "insurance.html": "금융",
    "prepay.html": "금융",
    "compound.html": "금융",
    "vat.html": "금융",
    "cartax.html": "금융",
    "pyeong.html": "부동산",
    "acquisition.html": "부동산",
    "ltv.html": "부동산",
    "broker.html": "부동산",
    "jeonse.html": "부동산",
    "bmi.html": "건강",
    "walk.html": "건강",
    "walk.html": "건강",
    "bp.html": "건강",
    "walk.html": "건강",
    "birthday.html": "날짜",
    "age.html": "날짜",
    "dday.html": "날짜",
    "datecalc.html": "날짜",
    "baby.html": "날짜",
    "lotto.html": "로또",
    "lotto-gen.html": "로또",
    "lotto-stat.html": "로또",
    "lotto-my.html": "로또",
    "lotto-tax.html": "로또"
  };  /* 값 = 이 계산기 아래에 보여줄 글 분류 */
  var PINS = {};
  /* 필독 글: 계산기 페이지를 떠나지 않고 아래쪽 창으로 펼쳐서, 계산기를 보면서 읽게 함 */
  function closeGuide() {
    var g = document.getElementById("guideSheet");
    if (g) g.remove();
    document.body.classList.remove("gsOn");
  }
  function openGuide(href, title) {
    closeGuide();
    var sheet = document.createElement("div");
    sheet.id = "guideSheet";
    sheet.innerHTML = '<div class="gsHead"><b></b><a class="gsOpen" href="">새 창</a>' +
      '<button type="button" class="gsClose" aria-label="닫기">닫기 ✕</button></div>' +
      '<div class="gsBody"><div class="prose"><p>불러오는 중…</p></div></div>';
    sheet.querySelector("b").textContent = title;
    sheet.querySelector(".gsOpen").href = href;
    document.body.appendChild(sheet);
    document.body.classList.add("gsOn");
    sheet.querySelector(".gsClose").addEventListener("click", closeGuide);
    var cc = document.querySelector("main .card");   /* 계산기 칸이 창 위쪽에 보이도록 */
    window.scrollTo({ top: cc ? Math.max(0, cc.getBoundingClientRect().top + window.scrollY - 76) : 0, behavior: "smooth" });
    fetch(href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, "text/html");
      var parts = [];
      doc.querySelectorAll("main .card").forEach(function (c) {
        var p = c.querySelector(".prose");
        if (!p || c.classList.contains("rposts")) return;
        parts.push(c.classList.contains("faqbox") ? "<h3>자주 묻는 질문</h3>" + p.innerHTML : p.innerHTML);
      });
      if (!parts.length) throw 0;
      sheet.querySelector(".gsBody .prose").innerHTML = parts.join("");
    }).catch(function () { location.href = href; });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("#rposts a.rpin");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openGuide(a.getAttribute("href"), (a.querySelector("b") || {}).textContent || "");
  });
  if (!LOTTO_TOOLS[page] && !NEWLIST[page]) { buildTabs(); return; }
  if (NEWLIST[page]) PER = 10;  /* 폰에서 길어 보이지 않게 한 쪽에 10개씩 */
  if (NEWLIST[page]) {
    /* 같은 분류 글만 모아 보여줍니다 (부동산 계산기에는 부동산 글만) */
    posts = [];
    SECTIONS.forEach(function (s) {
      if (s.id !== "info") return;
      s.items.forEach(function (it, i) {
        if ((it.k || it.g) !== NEWLIST[page]) return;
        /* 이 계산기와 연결된 글(t)만 넣습니다. 연결 글이 없으면 목록 자체를 숨깁니다. */
        var ts = String(it.t || "").split(",").map(function (x) { return x.trim(); });
        if (ts.indexOf(page) < 0) return;
        if (it.href === page) return;  /* 자기 자신을 가리키는 글은 뺍니다 */
        posts.push({ it: it, i: i });
      });
    });
  }

  /* 번호 넘기기: ‹ 1 2 3 4 5 … 마지막 › 모양. 쪽이 많아도 길어지지 않게 가운데는 … 로 줄입니다. */
  function pagerHtml(cur, pages) {
    if (pages <= 1) return "";
    var show = {}, i;
    show[1] = show[pages] = show[cur - 1] = show[cur] = show[cur + 1] = true;
    if (cur <= 3) for (i = 1; i <= 5; i++) show[i] = true;
    if (cur >= pages - 2) for (i = pages - 4; i <= pages; i++) show[i] = true;
    var nums = [];
    for (i = 1; i <= pages; i++) if (show[i]) nums.push(i);
    var h = cur > 1 ? '<button type="button" data-p="' + (cur - 1) + '" aria-label="이전 쪽">‹</button>' : "";
    var prev = 0;
    nums.forEach(function (n) {
      if (prev && n - prev > 1) h += '<span class="gap">…</span>';
      h += '<button type="button" data-p="' + n + '"' + (n === cur ? ' class="on" aria-current="page"' : "") + ">" + n + "</button>";
      prev = n;
    });
    if (cur < pages) h += '<button type="button" data-p="' + (cur + 1) + '" aria-label="다음 쪽">›</button>';
    return h;
  }

  function buildTabs() {
    var CATS = ["금융", "부동산", "날짜", "건강", "로또"];
    var BLURB = {
      "금융": "연봉·세금·대출·보험 이야기",
      "부동산": "집 사고 팔 때, 전월세 이야기",
      "날짜": "나이·기념일·날짜 계산 이야기",
      "건강": "BMI·혈압·칼로리 이야기",
      "로또": "확률·당첨금·수령 방법"
    };
    var every = [];
    SECTIONS.forEach(function (s) {
      if (s.id !== "info") return;
      s.items.forEach(function (it, i) { if (it.href !== page) every.push({ it: it, i: i }); });
    });
    every.sort(function (a, b) {
      return a.it.d < b.it.d ? 1 : a.it.d > b.it.d ? -1 : a.i - b.i;
    });
    var by = {};
    every.forEach(function (p) { var kk = p.it.k || p.it.g; (by[kk] = by[kk] || []).push(p.it); });
    var cats = CATS.filter(function (g) { return by[g] && by[g].length; });
    if (!cats.length) return;

    var box = document.createElement("div");
    box.className = "card rtabbox";
    box.id = "rposts";
    box.innerHTML =
      '<h2>관련 글 모아보기 <span class="rcount">전체 ' + every.length + '편</span></h2>' +
      '<p class="rhint">분류를 누르면 글이 펼쳐지고, 다시 누르면 접힙니다.</p>' +
      '<div class="rcats">' +
      cats.map(function (g) {
        return '<div class="racc" data-g="' + esc(g) + '">' +
          '<button type="button" class="modecard rcat" aria-expanded="false">' +
          '<div class="mt">' + esc(g) + ' <span class="rn">' + by[g].length + '편</span></div>' +
          '<div class="mdz">' + esc(BLURB[g] || "") + '</div></button>' +
          '<div class="rpanel" hidden><div class="postlist"></div><nav class="pager" aria-label="글 목록 페이지"></nav></div>' +
          '</div>';
      }).join("") + '</div>';
    main.appendChild(box);

    [].forEach.call(box.querySelectorAll(".racc"), function (acc) {
      var g = acc.dataset.g, arr = by[g], pg = 1;
      var $btn = acc.querySelector(".rcat"), $panel = acc.querySelector(".rpanel"),
          $list = acc.querySelector(".postlist"), $pager = acc.querySelector(".pager");
      function draw(scroll) {
        var pages = Math.max(1, Math.ceil(arr.length / PER));
        if (pg > pages) pg = pages;
        var from = (pg - 1) * PER;
        $list.innerHTML = arr.slice(from, from + PER).map(function (it) {
          return '<a class="post rrow" href="' + esc(it.href) + '"><b>' + esc(it.name) +
            '</b><i>' + esc(it.d.slice(2).replace(/-/g, ".")) + '</i></a>';
        }).join("");
        $pager.innerHTML = pagerHtml(pg, pages);
        if (scroll) acc.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      $btn.addEventListener("click", function () {
        var willOpen = $panel.hidden;
        if (willOpen) { pg = 1; draw(false); }
        $panel.hidden = !willOpen;
        acc.classList.toggle("on", willOpen);
        $btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
      $pager.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-p]");
        if (!b) return;
        pg = Number(b.dataset.p); draw(true);
      });
    });
  }

  posts.sort(function (a, b) {
    return a.it.d < b.it.d ? 1 : a.it.d > b.it.d ? -1 : a.i - b.i;
  });
  posts = posts.map(function (p, n) { p.it.no = posts.length - n; return p.it; });
  if (NEWLIST[page] && !posts.length) return;

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function norm(t) { return String(t).toLowerCase().replace(/\s+/g, " ").trim(); }

  var card = document.createElement("div");
  card.className = "card rposts";
  card.id = "rposts";
  card.innerHTML =
    '<h2>관련 글 <span class="rcount" id="rcount"></span></h2>' +
    '<div class="rsearch"><input type="search" id="rq" placeholder="글 제목으로 찾기 (예: 연말정산, 세금)" ' +
    'autocomplete="off" enterkeyhint="search" aria-label="관련 글 검색"></div>' +
    '<div class="postlist" id="rlist"></div>' +
    '<div class="rempty" id="rempty" hidden>검색어와 맞는 글이 없습니다. 다른 단어로 찾아보세요.</div>' +
    '<nav class="pager" id="rpager" aria-label="글 목록 페이지"></nav>';
  var upAd = NEWLIST[page] && main.querySelector(".ad.wide");
  if (upAd) main.insertBefore(card, upAd); else main.appendChild(card);

  if (!posts.length || (NEWLIST[page] && posts.length <= 20)) {
    card.querySelector(".rsearch").hidden = true;
  }
  var $q = card.querySelector("#rq"), $list = card.querySelector("#rlist"),
      $pager = card.querySelector("#rpager"), $empty = card.querySelector("#rempty"),
      $count = card.querySelector("#rcount");
  var cur = 1, shown = posts;

  function render(scroll) {
    var pages = Math.max(1, Math.ceil(shown.length / PER));
    if (cur > pages) cur = pages;
    var from = (cur - 1) * PER;
    var pin = PINS[page], showPin = pin && cur === 1 && (!$q.value.trim() || norm(pin.name).indexOf(norm($q.value)) >= 0);
    $list.innerHTML = (showPin ? '<a class="post rrow rpin" href="' + esc(pin.href) + '"><em class="rno pin">필독</em><b>' + esc(pin.name) + '</b></a>' : "") +
      shown.slice(from, from + PER).map(function (it) {
      return '<a class="post rrow" href="' + esc(it.href) + '">' + (NEWLIST[page] ? '<em class="rno">' + it.no + '</em>' : "") + '<b>' + esc(it.name) +
        '</b><i>' + esc((NEWLIST[page] ? it.d.slice(5) : it.d.slice(2)).replace(/-/g, ".")) + '</i></a>';
    }).join("");
    $empty.hidden = shown.length > 0;
    if (!posts.length) $empty.textContent = "이 계산기와 관련된 글을 준비하고 있습니다.";
    $count.textContent = !posts.length ? "" : shown.length === posts.length ? posts.length + "편" : shown.length + "/" + posts.length + "편";
    var h = "";
    if (pages > 1) {
      if (cur > 1) h += '<button type="button" data-p="' + (cur - 1) + '">‹ 이전</button>';
      for (var n = 1; n <= pages; n++)
        h += '<button type="button" data-p="' + n + '"' + (n === cur ? ' class="on" aria-current="page"' : "") + ">" + n + "</button>";
      if (cur < pages) h += '<button type="button" data-p="' + (cur + 1) + '">다음 ›</button>';
    }
    $pager.innerHTML = h;
    if (scroll) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $q.addEventListener("input", function () {
    var words = norm($q.value).split(" ").filter(Boolean);
    shown = !words.length ? posts : posts.filter(function (it) {
      var hay = norm(it.name + " " + (it.desc || "") + " " + it.g);
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
    cur = 1; render(false);
  });
  $pager.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-p]");
    if (!b) return;
    cur = Number(b.dataset.p); render(true);
  });
  render(false);
})();


/* asof-notice: 글 맨 끝에 기준 변경 안내를 자동으로 붙입니다 (문구는 여기 한 곳만 고치면 됩니다) */
(function () {
  var p = location.pathname.split("/").pop() || "";
  if (!/^(info|guide)-.+\.html$/.test(p)) return;
  function run() {
    var pr = document.querySelector(".prose");
    if (!pr || pr.querySelector(".asof")) return;
    var d = document.createElement("div");
    d.className = "callout asof";
    d.innerHTML = "<b>📅 기준일 안내</b><br>이 글의 요율·한도·금액은 작성 시점 기준입니다. 법령이나 제도가 바뀌면 숫자가 달라질 수 있으니, 신고·가입·계약 전에는 국세청·금융위원회·관련 공단·금융기관에서 최신 기준을 확인하세요. 계산 결과는 참고용입니다.";
    pr.appendChild(d);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

;(function(){function mvFab(){var f=document.querySelector('.fab'),ft=document.querySelector('footer');if(f&&ft&&ft.parentNode&&f.nextSibling!==ft){ft.parentNode.insertBefore(f,ft);}}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mvFab);}else{mvFab();}setTimeout(mvFab,0);})();
