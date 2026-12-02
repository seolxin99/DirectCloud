const contact = "guide.html#contact";
const trial = "guide.html#trial";
const storageGuide = "guide.html#storage-guide";
const aiGuide = "guide.html#ai-guide";
const partner = "guide.html#partner";
const recruit = "guide.html#careers";
const trust = "guide.html#trust";
const setup = "ai.html#setup";
const support = "guide.html#support";
const prices = "guide.html#plans";
const migrationPage = "migration.html";
const storageMetrics = { companies: "3,300", users: "160", retention: "95" };
const page = document.body.dataset.page ?? "home";

const link = (label, url, type = "text-link") =>
  `<a class="${type}" href="${url}">${label}<span aria-hidden="true">→</span></a>`;
const brand = () => `<a class="brand" href="index.html"><img src="assets/directcloud-logo.png" alt="DirectCloud" width="440" height="68"></a>`;
const sectionHead = (label, title, copy = "") =>
  `<div class="section-head"><p class="kicker">${label}</p><h2>${title}</h2>${copy ? `<p class="lead">${copy}</p>` : ""}</div>`;
const actions = (primary, mainUrl, secondary, secondUrl) =>
  `<div class="actions">${link(primary, mainUrl, "button primary")}${link(secondary, secondUrl, "button outline")}</div>`;
const route = (label, url, current) =>
  `<a href="${url}"${page === current ? ' aria-current="page"' : ""}>${label}</a>`;
const navItems = [
  ["활용·솔루션", "index.html#storage-operations"],
  ["도입 사례", "index.html#cases"],
  ["자료", "guide.html", "guide"],
  ["기업정보", "company.html", "company"],
];
const productMenu = `<details class="product-menu"><summary>제품·서비스 <span aria-hidden="true">⌄</span></summary><div>
  ${route("DirectCloud AI · MCP", "ai.html", "ai")}
  ${route("전체 제품·서비스", "index.html#storage", "home")}
  ${route("파일 서버 이전", migrationPage, "migration")}
  ${route("스토리지 요금", migrationPage + "#migration-plans")}
</div></details>`;
const customerNames = [
  "메이지", "다카시마야", "초야", "키쿠마사", "TKP", "그랜트손턴",
  "베네핏 원", "SMS", "메이코 네트워크 재팬", "야나세", "에어로 토요타",
  "JR 도카이 테크노 크리에이트", "Residential Real Estate", "폴루스", "닛폰 빌콘",
  "마쓰다 전기", "일본정보경제사회추진협회", "홋카이도 공항", "사이세이카이", "키 커피",
  "지바현 변호사회", "가시와시", "히타치나카", "브라더공업", "구와자와 홀딩스"
];
const vectorLogoNumbers = new Set([6, 8, 9, 15, 17, 18, 22, 23, 25]);
const featuredCustomerNumbers = [1, 2, 3, 5, 6, 24];
const customerLogo = number => `<img src="assets/customers/${number}.${vectorLogoNumbers.has(number) ? "svg" : "webp"}" alt="${customerNames[number - 1]}">`;

document.querySelector("#header").innerHTML = `
  <div class="wrap header-row">
    ${brand()}
    <nav class="desktop-nav" aria-label="주 메뉴">${productMenu}${navItems.map(item => route(...item)).join("")}</nav>
    <div class="header-tools">
      <details class="language"><summary aria-label="언어 선택">KO <span aria-hidden="true">⌄</span></summary>
        <div><strong>한국어</strong><span lang="ja">日本語 · 준비 중</span><span lang="en">English · 준비 중</span></div>
      </details>
      ${link("도입 상담", contact, "button primary desktop-contact")}
      <button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button>
    </div>
  </div>
  <nav id="mobile-nav" class="mobile-nav wrap" aria-label="모바일 주 메뉴" hidden>${productMenu}${navItems.map(item => route(...item)).join("")}<a href="${support}">고객 지원</a><a href="${partner}">파트너</a><a href="${contact}">도입 상담</a></nav>`;

document.querySelector("#footer").innerHTML = `
  <div class="wrap">
    <div class="footer-main">
      <div>${brand()}<p>일본 시장을 중심으로 서비스하는<br>법인용 클라우드 스토리지</p></div>
      <div class="footer-links"><strong>서비스</strong><a href="index.html">클라우드 스토리지</a><a href="ai.html">DirectCloud AI</a><a href="${trust}">Trust Center ↗</a></div>
      <div class="footer-links"><strong>회사</strong><a href="company.html">회사소개</a><a href="${recruit}">채용 정보 ↗</a><a href="${partner}">파트너 프로그램 ↗</a></div>
      <div class="footer-links"><strong>문의 및 지원</strong><a href="${contact}">도입 상담</a><a href="${trial}">무료 체험</a><a href="${support}">고객 지원</a><a href="guide.html#policies">서비스 정책</a></div>
    </div>
    <div class="footer-end"><small>© DirectCloud, Inc.</small><small>디자인 시안</small></div>
  </div>`;

const documentExample = (question, source) => `
  <div class="window document-example">
    <div class="window-bar"><b>문서 검색 예시</b></div>
    <dl><div><dt>질문</dt><dd>${question}</dd></div><div><dt>참조 문서</dt><dd>${source}</dd></div></dl>
  </div>`;

const flow = `
  <figure class="flow">
    <ol>
      <li><small>01 · 요청</small><strong>사용 중인 AI</strong><span>ChatGPT · Claude · Copilot</span></li>
      <li><small>02 · 인증·권한 확인</small><strong>DirectCloud MCP 서버</strong><span>DirectCloud 계정 인증 · 파일 접근 범위 확인</span></li>
      <li><small>03 · 조회</small><strong>DirectCloud 스토리지</strong><span>권한이 있는 폴더와 파일</span></li>
    </ol>
    <figcaption>제안 도식 · MCP를 통한 파일 검색 및 조회 흐름</figcaption>
  </figure>`;

const governance = `
  <div class="rule-list">
    <article><span>01</span><div><h3>접근 권한</h3><p>사용자에게 접근 권한이 부여된 파일을 검색하고 조회합니다.</p></div></article>
    <article><span>02</span><div><h3>사용자·도구 제어</h3><p>지원 플랜의 관리자는 MCP 사용자와 허용할 작업을 지정할 수 있습니다.</p></div></article>
    <article><span>03</span><div><h3>작업 기록</h3><p>관리 페이지에서 누가 언제 어떤 작업을 했는지 확인합니다. 보관 기간은 플랜마다 다릅니다.</p></div></article>
  </div>`;

const productDirectory = [
  ["사내 문서를 AI로 검색", "DirectCloud AI", "권한이 있는 자료를 검색하거나 MCP 서버로 외부 AI를 연결합니다.", "ai.html"],
  ["파일 서버를 클라우드로 이전", "파일 서버 이전", "부서와 거점에 흩어진 NAS·파일 서버를 클라우드에 모읍니다.", migrationPage],
  ["팀의 파일과 권한을 한곳에서 관리", "클라우드 스토리지", "팀별 폴더를 만들고 열람·편집 권한을 정합니다.", storageGuide],
  ["거래처와 파일 공유", "파일 공유·협업", "공유 링크와 게스트 초대로 필요한 파일을 주고받습니다.", "guide.html#fileshare"]
];

const news = [
  ["2026.11.25", "제품 업데이트", "AI 어시스턴트 추가 및 MCP 도구별 제어", "guide.html#assistant-update"],
  ["2026.10.27", "보도자료", "사용 중인 AI와 연결하는 MCP 서버 무료 제공", "guide.html#mcp-update"]
];

function conversion(guide) {
  return `<section class="conversion"><div class="wrap conversion-inner">
    <div><p class="kicker">도입 안내</p><h2>DirectCloud 도입 검토</h2></div>
    <div class="conversion-links">${link("서비스 자료 보기", guide)}${link("무료 체험 안내", trial)}${link("도입 상담 안내", contact)}</div>
  </div></section>`;
}

const home = `
  <section class="hero hero-home"><div class="wrap home-masthead">
    <div class="home-intro">
      <p class="kicker">기업을 위한 클라우드 스토리지</p>
      <h1>기업 파일은 한곳에.<br><em>공유부터 AI까지.</em></h1>
      <p class="lead">기업 파일을 한곳에서 관리하고 권한에 따라 공유하세요. 보관한 문서는 DirectCloud AI와 MCP로 연결한 외부 AI에서도 활용할 수 있습니다.</p>
      ${actions("제품·서비스 보기", "#storage", "AI·MCP 알아보기", "#ai")}
    </div>
    <figure class="home-visual" aria-label="기업 문서에서 접근 권한을 거쳐 AI로 이어지는 도식">
      <div class="visual-rail" aria-hidden="true"></div>
      <div class="visual-source">
        <span class="visual-label">DirectCloud 스토리지</span>
        <div class="document-row"><b>PDF</b><span>제품 사양서.pdf</span></div>
        <div class="document-row"><b>PPT</b><span>영업 제안서.pptx</span></div>
      </div>
      <div class="visual-access"><span aria-hidden="true">✓</span> 사용자 권한 확인</div>
      <div class="visual-output"><span class="visual-label">DirectCloud AI · MCP</span><strong>열람 가능한 문서 참조</strong></div>
      <figcaption>문서 활용 흐름</figcaption>
    </figure>
  </div></section>
  <nav class="local-nav home-nav" aria-label="메인 페이지 바로가기"><div class="wrap">
    <a href="#ai">AI·MCP</a><a href="#security">보안</a><a href="#storage">제품·서비스</a><a href="#cases">도입 사례</a><a href="#home-pricing">요금</a>
  </div></nav>
  <section class="customer-strip" aria-labelledby="customer-title"><div class="wrap">
    <div class="customer-featured"><h2 id="customer-title">DirectCloud 스토리지 도입 기업</h2><div class="customer-logos">${featuredCustomerNumbers.map(customerLogo).join("")}</div></div>
    <details class="customer-details"><summary>도입 기업 목록 더 보기</summary>
      <ul>${customerNames.map((name, index) => `<li>${customerLogo(index + 1)}<span aria-hidden="true">${name}</span></li>`).join("")}</ul>
    </details>
  </div></section>
  <section class="wrap evidence-strip" aria-label="DirectCloud 스토리지 도입 실적">
    <dl><div><dt>누계 도입 기업</dt><dd>${storageMetrics.companies}<span>개사 이상</span></dd></div><div><dt>이용자</dt><dd>${storageMetrics.users}<span>만 명 이상</span></dd></div><div><dt>이용 지속률</dt><dd>${storageMetrics.retention}<span>%</span></dd></div></dl>
    <p>이용 지속률은 2025년 11월~2026년 10월 월간 반복 매출(MRR) 해지율 평균을 기준으로 산정했습니다.</p>
  </section>
  <section id="ai" class="section ai-feature"><div class="wrap feature-spread">
    <div>${sectionHead("DirectCloud AI · MCP 서버", "같은 자료를 쓰는 두 가지 방법", "DirectCloud 안에서는 문서에 질문하고 참조 파일을 함께 확인합니다. 평소 쓰던 AI에서 작업한다면 MCP를 통해 열람 권한이 있는 자료를 검색합니다.")}${link("직무별 질문과 답변 보기", "ai.html#use", "button primary")}</div>
    <div class="feature-example">${documentExample("이전 제안서에서 유지보수 범위를 찾습니다.", "제조업 서비스 제안서")}</div>
  </div></section>
  <section id="security" class="section"><div class="wrap">
    <div class="section-heading-row">${sectionHead("보안·거버넌스", "AI 연결 후에도 폴더 권한은 유지됩니다")}${link("보안 및 데이터 취급 안내", trust)}</div>
    ${governance}
  </div></section>
  <section id="storage" class="section wash product-section"><div class="wrap split">
    ${sectionHead("제품·서비스", "어디서 시작하면 될까요?", "서버에 파일이 흩어져 있다면 이전부터, 이미 정리된 자료가 있다면 공유와 AI 활용부터 검토할 수 있습니다.")}
    <div class="service-list">${productDirectory.map(([need, title, copy, url]) => `<a href="${url}"><div><h3>${need}</h3><small>${title}</small><p>${copy}</p></div><span aria-hidden="true">→</span></a>`).join("")}</div>
  </div></section>
  <section id="storage-operations" class="section wrap split">
    <div>${sectionHead("스토리지 운영", "옮긴 뒤에도 파일을 관리할 수 있어야 합니다", "기존 폴더를 옮기는 데서 끝나지 않습니다. 새 저장소에서는 파일을 누가 쓰는지, 얼마나 자주 쓰는지, 어떻게 복구할지를 정합니다.")}${link("파일 서버 이전 절차", migrationPage + "#migration-start")}</div>
    <dl class="editorial-list">
      <div><dt>팀의 자료 모으기</dt><dd>거점별 NAS와 파일 서버에서 옮길 폴더와 권한을 먼저 정리합니다.</dd></div>
      <div><dt>공유 범위 정하기</dt><dd>사내 업무는 폴더 권한으로, 거래처와 주고받는 자료는 공유 링크나 게스트 초대로 관리합니다.</dd></div>
      <div><dt>보관과 복구 계획 세우기</dt><dd>이용 빈도에 따라 저장 계층을 선택하고, 필요한 보관·복구 기능이 플랜에 포함되는지 확인합니다.</dd></div>
    </dl>
  </section>
  <section id="cases" class="section wash"><div class="wrap">
    ${sectionHead("스토리지 도입 사례", "파일 공유를 바꾼 기업들")}
    <div class="case-grid">
      <article><small>브라더공업 · DirectCloud 스토리지</small><h3>기판 데이터 공유 절차 간소화</h3><p>FTP 서버 운영 과제를 해결하고 기판 데이터의 공유 절차를 간소화했습니다.</p>${link("사례 요약", "guide.html#brother")}</article>
      <article><small>다카시마야 · DirectCloud 스토리지</small><h3>거래처 파일 공유와 예산 관리 개선</h3><p>거래처와 데이터를 안전하게 공유하고 예산 관리 업무를 개선했습니다.</p>${link("사례 요약", "guide.html#takashimaya")}</article>
    </div>
    <aside class="review-note"><small>사용자 평가 · ITreview</small><p>설비 업체의 정보시스템 담당자는 이전 후에도 기존 파일 서버와 비슷한 방식으로 작업할 수 있었다고 평가했습니다.</p><small>DirectCloud Trust Center에 게시된 ITreview 후기 요약</small></aside>
  </div></section>
  <section class="section wrap pricing-summary" id="home-pricing" aria-labelledby="home-pricing-title">
    <div><p class="kicker">스토리지 요금</p><h2 id="home-pricing-title">용량과 필요한 기능으로 선택하세요</h2><p class="lead">자주 쓰는 파일은 핫, 이용 빈도가 낮은 파일은 웜, 장기 보관은 콜드 계층을 검토할 수 있습니다.</p>
    ${link("용량과 플랜 비교", migrationPage + "#migration-plans")}</div>
  </section>
  <section class="section company-crosslink"><div class="wrap split"><div>
    ${sectionHead("회사소개", "파일 공유에서 지식 공유로", "다이렉트클라우드는 클라우드에 보관한 자료가 다음 제안서, 업무 판단, 고객 답변에 다시 쓰일 수 있도록 제품을 개발합니다.")}
    <div class="resource-links">${link("회사소개", "company.html")}${link("기업 철학", "company.html#mission")}${link("사업 및 기술", "company.html#technology")}${link("경영진", "company.html#people")}${link("채용 정보", recruit)}</div>
  </div><div class="company-summary"><p>DirectCloud, Inc.</p><strong>2004<small>년 설립</small></strong><span>일본 도쿄</span></div></div></section>
  <section id="resources" class="section wash"><div class="wrap split">
    <div>${sectionHead("뉴스·자료", "DirectCloud 소식")}
      <div class="resource-links">${link("제품 소개 자료", storageGuide)}${link("세미나 주제", "guide.html#seminars")}${link("운영·지원 안내", support)}</div></div>
    <div class="news-list">${news.map(([date, category, title, url]) => `<article><small>${date} · ${category}</small>${link(title, url)}</article>`).join("")}
    <article><small>기업 소식</small>${link("DirectCloud 주요 연혁", "company.html#history")}</article></div>
  </div></section>
  ${conversion(storageGuide)}`;

const useCases = [
  { label: "영업·기술영업", title: "옥외 배관 교체안 비교", task: "부식 대책이 필요한 현장에 맞춰 제품 사양과 과거 납품 조건을 대조합니다.",
    question: "옥외 공업용수 배관에 적합한 제품 세 가지와 선정 근거를 제안서로 정리해 주세요.", sources: ["제품 카탈로그·사양서", "제품 비교표", "유사 현장 납품 실적"], format: "PPTX", result: "공업용수 배관 교체 제안서", outcome: "스테인리스 강관과 라이닝 강관 등 후보별 부식 대책, 적용 조건, 추가 확인 항목을 비교합니다." },
  { label: "총무·경리", title: "신규 거래처 등록 절차 확인", task: "필요 서류와 결재 순서가 어느 규정에 있는지 찾아 담당자에게 안내합니다.",
    question: "신규 거래처 등록에 필요한 서류와 승인자, 처리 순서를 알려 주세요.", sources: ["신규 거래처 등록 절차서 Rev.3.0", "거래처 등록 신청서"], format: "답변", result: "필요 서류와 결재 순서", outcome: "등록 신청서와 증빙 서류를 확인하고 기안 → 경리 심사 → 부장 승인 → 시스템 등록 순으로 안내합니다." },
  { label: "설비보전", title: "점검 보고서에 넣을 사진 선별", task: "현장 사진에서 설비 모델을 확인해 보고서에 쓸 사진을 고릅니다.",
    question: "X-200 모델 번호가 보이고 사람 얼굴이 찍히지 않은 사진으로 점검 보고서를 만들어 주세요.", sources: ["X-200 설비 전경 사진", "명판과 배관 접속부 사진"], format: "DOCX", result: "X-200 점검 보고서", outcome: "조건에 맞는 사진과 확인 위치를 정리합니다. 녹이나 명판 손상은 현장 확인 대상으로 표시합니다." },
  { label: "경영기획", title: "분기 매출 흐름 파악", task: "월별 판매 파일을 모아 실적 검토 회의에 필요한 지표를 정리합니다.",
    question: "7~9월 판매 데이터를 집계해서 분기 실적을 HTML 보고서로 정리해 주세요.", sources: ["DirectCloud 매출 집계 폴더", "7~9월 판매 데이터"], format: "HTML", result: "3분기 판매 보고서", outcome: "신규·갱신 수주를 나눠 월별 추이를 보여 주고, 리드 출처가 비어 있는 건은 추가 확인 대상으로 표시합니다." },
  { label: "고객 지원", title: "접속 문의에 확인 순서 안내", task: "반복 문의에 일관된 답을 주고, 해결되지 않은 건은 지원 담당자에게 연결합니다.", chatbot: true,
    question: "DirectCloud에 접속할 수 없습니다. 무엇부터 확인해야 하나요?", sources: ["사용자·관리자 웹 매뉴얼", "고객 지원 FAQ"], format: "답변", result: "접속 문제 확인 절차", outcome: "접속 환경, 네트워크, 드라이브 상태를 차례로 확인합니다. 문제가 계속되면 발생 시각과 로그를 준비해 문의하도록 안내합니다." }
];

const caseExample = ({ question, sources, format, result, outcome }) => `
  <div class="case-example">
    <dl class="case-process">
      <div><dt>요청</dt><dd>${question}</dd></div>
      <div><dt>참조 자료</dt><dd><ul>${sources.map(source => `<li>${source}</li>`).join("")}</ul></dd></div>
    </dl>
    <div class="case-result"><span class="case-format">${format}</span><div><strong>${result}</strong><p>${outcome}</p></div></div>
  </div>`;

const bundledAiPlans = [
  ["Standard", "57,200", "100 GB", "125,000", "500 GB"],
  ["Advanced", "93,600", "300 GB", "250,000", "1 TB"],
  ["Business", "169,000", "300 GB", "250,000", "4 TB"],
  ["Premium", "338,000", "1 TB", "750,000", "12 TB"],
  ["Enterprise", "510,000", "1 TB", "750,000", "35 TB"]
];
const standaloneAiPlans = [
  ["Basic", "30,000", "100 GB", "250,000"],
  ["Value", "50,000", "300 GB", "500,000"],
  ["Elite", "100,000", "1 TB", "1,500,000"],
  ["Elite+", "200,000", "2 TB", "3,500,000"]
];

const aiPlanTable = (plans, label, bundled = false) => `
  <div class="ai-plan-scroll" role="region" aria-label="${label} 요금표" tabindex="0"><table>
    <caption>${label}</caption>
    <thead><tr><th scope="col">플랜</th><th scope="col">월 요금</th>${bundled ? '<th scope="col">스토리지</th>' : ''}<th scope="col">AI 용량</th><th scope="col">월 크레딧</th></tr></thead>
    <tbody>${plans.map(([name, fee, capacity, credits, storage]) => `<tr><th scope="row">${name}</th><td>${fee}엔</td>${bundled ? `<td>${storage}</td>` : ''}<td>${capacity}</td><td>${credits}</td></tr>`).join("")}</tbody>
  </table></div>`;

const ai = `
  <section class="hero hero-ai"><div class="wrap ai-masthead">
    <div class="ai-intro"><p class="kicker">DirectCloud AI</p><h1>사내 자료를 찾아,<br>다음 업무에 쓰다.</h1>
    <p class="lead">제안서에 쓸 문서부터 고객 문의의 답변까지, 사내 자료에서 찾고 근거를 확인하세요. 외부 AI를 연결할 때도 기존 파일 접근 권한이 적용됩니다.</p>
    <div class="actions">${link("AI 소개 자료", aiGuide, "button primary")}${link("도입 상담", contact, "button secondary")}${link("무료 체험", trial, "button secondary")}</div></div>
    <figure class="ai-hero-example">
      <figcaption>활용 예시 · 제안 자료 검색</figcaption>
      ${caseExample(useCases[0])}
      ${link("직무별 활용 보기", "#use")}
    </figure>
  </div></section>
  <nav class="local-nav" aria-label="페이지 바로가기"><div class="wrap"><a href="#use">직무별 활용</a><a href="#features">주요 기능</a><a href="#connection">MCP 연동</a><a href="#controls">보안</a><a href="#setup">도입 절차</a><a href="#plans">요금·조건</a><a href="#faq">FAQ</a></div></nav>
  <section class="section wrap ai-use" id="use" aria-labelledby="ai-use-title">
    <h2 id="ai-use-title">직무별 DirectCloud AI 활용</h2>
    <p class="lead">제안 자료 검색, 설비 사진 선별, 고객 문의 대응에 DirectCloud AI를 어떻게 쓰는지 살펴보세요.</p>
    <div class="ai-workbench">
      <div class="tabs" role="tablist" aria-label="직무 선택">${useCases.map(({ label }, i) => `<button type="button" id="case-${i}" role="tab" aria-controls="case-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join("")}</div>
      ${useCases.map((entry, i) => `<div class="scenario" id="case-panel-${i}" role="tabpanel" aria-labelledby="case-${i}"${i ? " hidden" : ""}><div class="scenario-copy"><h3>${entry.title}</h3><p>${entry.task}</p>${entry.chatbot ? link("AI 챗봇", "#chatbot") : link("외부 AI + DirectCloud MCP 서버", "#connection")}</div>${caseExample(entry)}</div>`).join("")}
    </div>
    <p class="security-note">답변과 결과물은 활용 예시이며 참조 자료, 연결한 AI, 계약 플랜에 따라 달라집니다.</p>
  </section>
  <section id="features" class="section wash"><div class="wrap">
    ${sectionHead("주요 기능", "업무에 필요한 기능부터")}
    <dl class="feature-grid ai-features">
      <div><dt>쓰던 AI에서 사내 자료 찾기</dt><dd><strong>MCP 서버</strong><p>지원되는 AI 도구를 DirectCloud에 연결해 권한이 있는 파일을 검색하고 가져옵니다.</p>${link("MCP 연결 방식", "#connection")}</dd></div>
      <div id="chatbot"><dt>반복 문의에 답하기</dt><dd><strong>AI 챗봇</strong><p>FAQ와 매뉴얼을 바탕으로 사내 문의에 답하거나 웹사이트에서 사용 방법을 안내합니다.</p>${link("챗봇 지원 플랜", "#plans")}</dd></div>
      <div><dt>문서와 이미지에서 근거 찾기</dt><dd><strong>VLM + RAG</strong><p>VLM은 사진과 도면, 표가 들어간 문서를 해석합니다. RAG는 관련 자료를 찾아 답변에 근거를 더합니다.</p></dd></div>
    </dl>
    <p class="security-note">공개 정보는 웹 검색으로 확인할 수 있습니다. AI 어시스턴트의 파일 생성 기능과 제공 조건은 도입 상담에서 확인해 주세요.</p>
  </div></section>
  <section id="connection" class="section wrap">
    ${sectionHead("MCP 연동", "AI 도구에서 질문하면<br>저장소에서 자료를 조회합니다", "외부 AI의 연결 화면에서 DirectCloud 계정으로 인증합니다. MCP로 보낸 요청은 해당 사용자의 파일 접근 권한과 허용된 작업 범위에 따라 처리됩니다.")}
    ${flow}
    <div class="connection-notes">
      <article><h3>원본이 있는 곳</h3><p>문서 원본은 DirectCloud에 둡니다. AI 활용을 위해 다른 저장소로 미리 복사할 필요가 없습니다.</p></article>
      <article><h3>외부 AI에 전달되는 범위</h3><p>요청에 필요한 검색 결과, 파일 정보 또는 조회한 파일이 권한 범위 안에서 연결 AI에 전달됩니다.</p></article>
    </div>${link("연동 설정 안내", setup)}
  </section>
  <section id="controls" class="section wash"><div class="wrap">
    <div class="section-heading-row">${sectionHead("보안·거버넌스", "권한과 처리 범위를 확인하세요")}${link("데이터 취급 안내", trust)}</div>
    ${governance}
    <figure class="mcp-admin-preview">
      <img src="assets/mcp-user-controls.webp" width="842" height="170" alt="DirectCloud 관리자 화면의 MCP 사용자 및 API 작업 이력 탭과 사용자 허용 메뉴">
      <figcaption><strong>MCP 관리자 화면</strong><span>사용자 탭에서 허용 범위를 정하고, API 작업 이력 탭에서 실행 내역을 확인합니다. DirectCloud 공식 설정 가이드 화면 일부입니다.</span></figcaption>
    </figure>
    <div class="data-policy">
      <article><h3>DirectCloud AI에서 처리</h3><p>원본 파일은 일본 내 데이터센터에 보관합니다. DirectCloud AI는 고객 데이터를 모델 학습에 사용하지 않습니다.</p></article>
      <article><h3>MCP로 연결한 외부 AI에서 처리</h3><p>외부 AI가 가져온 자료의 저장과 학습 이용은 해당 서비스의 계약·약관·설정을 확인해 주세요.</p></article>
    </div>
  </div></section>
  <section class="section wrap split" id="setup">
    <div>${sectionHead("도입 절차", "첫 연결은 검증용 폴더부터", "신규 고객은 저장소와 AI를 함께 도입할지, AI부터 시작할지 선택합니다. 기존 고객은 계약 플랜과 시험할 폴더를 관리자와 확인합니다.")}${link("MCP 설정 체크리스트", "guide.html#mcp-setup")}</div>
    <div class="rule-list">
      <article><span>01</span><div><h3>이용 조건 확인</h3><p>DirectCloud AI 플랜과 연결할 AI 서비스의 MCP 지원 조건을 확인합니다.</p></div></article>
      <article><span>02</span><div><h3>관리자 설정</h3><p>시험할 폴더의 접근 권한을 확인합니다. 지원 플랜에서는 MCP 사용자와 도구 범위도 지정합니다.</p></div></article>
      <article><span>03</span><div><h3>조회 결과 검증</h3><p>외부 AI에서 인증한 뒤, 허용한 문서는 조회되고 권한 밖의 폴더는 조회되지 않는지 점검합니다.</p></div></article>
    </div>
  </section>
  <section id="plans" class="section wash"><div class="wrap">
    ${sectionHead("요금·이용 조건", "스토리지와 함께, 또는 AI부터", "일본 공개 요금입니다. 월 표시액은 연간 계약 기준이며 세금은 별도입니다.")}
    <p class="plan-scroll-hint">표를 좌우로 밀어 비교할 수 있습니다.</p>
    ${aiPlanTable(bundledAiPlans, "DirectCloud AI · 스토리지와 AI", true)}
    ${aiPlanTable(standaloneAiPlans, "DirectCloud AI Plus · AI 중심 도입")}
    <ul class="ai-plan-conditions">
      <li><strong>MCP 서버 연결</strong>은 표의 모든 플랜에 포함됩니다. 이용자·도구 제어는 AI의 Premium·Enterprise, AI Plus의 Elite·Elite+에서 지원합니다.</li>
      <li><strong>AI 챗봇</strong>은 AI의 Advanced 이상, AI Plus의 Value 이상에서 지원합니다.</li>
      <li><strong>외부 AI 연결</strong>에는 해당 서비스의 MCP 지원 환경, 계약 조건, 조직 관리자 설정이 적용됩니다.</li>
    </ul>
    <div>${link("스토리지 요금 안내", prices)}</div>
  </div></section>
  <section id="faq" class="section wrap split">
    ${sectionHead("자주 묻는 질문", "도입 전에<br>확인할 사항")}
    <div class="faq">
      <details open><summary>MCP 연동에는 어떤 설정이 필요한가요?</summary><p>DirectCloud 계정의 폴더 권한을 확인한 뒤 AI 도구에서 연결을 설정하고 인증하세요. <a href="guide.html#mcp-setup">설정 체크리스트</a>를 확인할 수 있습니다.</p></details>
      <details><summary>모든 사내 파일에 접근할 수 있나요?</summary><p>사용자에게 권한이 있는 폴더와 파일을 이용할 수 있습니다. 지원 플랜에서는 관리자가 MCP 사용 대상과 도구 기능을 설정할 수 있습니다.</p></details>
      <details><summary>연결된 AI가 문서를 저장하거나 학습에 사용하나요?</summary><p>DirectCloud AI는 고객 데이터를 모델 학습에 사용하지 않습니다. 외부 AI로 전송한 자료의 저장과 학습 조건은 해당 서비스의 약관과 설정을 따릅니다.</p></details>
      <details><summary>사용 중인 AI 도구를 연결할 수 있나요?</summary><p>외부 MCP 연결을 지원하는 환경에서 사용할 수 있습니다. AI 도구의 계약 조건과 조직 관리자의 설정을 함께 확인하세요.</p></details>
      <details><summary>MCP 연결과 사용자 제어는 같은 플랜에서 제공되나요?</summary><p>공개된 모든 플랜에 MCP 연결이 포함됩니다. 사용자·도구 제어를 지원하는 플랜은 <a href="#plans">요금과 이용 조건</a>에서 확인하세요.</p></details>
      <details><summary>도입 전에 무엇을 시험해 볼 수 있나요?</summary><p><a href="${trial}">무료 체험 안내</a>에서 공유, 권한, AI 참조 범위의 점검 항목을 확인하세요.</p></details>
    </div>
  </section>
  ${conversion(aiGuide)}`;

const company = `
  <section class="hero hero-company"><div class="wrap company-masthead">
    <p class="kicker">회사소개</p><h1>기업의 지식이<br>필요한 사람에게 닿도록.</h1>
    <div class="company-intro"><p class="lead">다이렉트클라우드는 기업 내 파일이 한곳에 쌓이고 필요한 사람에게 전달되도록 스토리지를 개발해 왔습니다. 이제 그 자료를 업무에 다시 활용할 수 있도록 AI와 연결합니다.</p>
    ${actions("기업 개요", "#profile", "채용 안내", recruit)}</div>
    <dl class="company-facts"><div><dt>도쿄에서 회사 설립</dt><dd>2004</dd></div><div><dt>DirectCloud 출시</dt><dd>2015</dd></div><div><dt>스토리지 도입 기업</dt><dd>${storageMetrics.companies}<small>개사 이상</small></dd></div></dl>
  </div></section>
  <nav class="local-nav" aria-label="페이지 바로가기"><div class="wrap"><a href="#mission">기업 철학</a><a href="#people">경영진</a><a href="#profile">기업 개요</a><a href="#history">연혁</a><a href="#careers">채용·파트너</a></div></nav>
  <section id="mission" class="section wrap mission-section">
    ${sectionHead("기업 철학", "다이렉트클라우드가 일하는 기준")}
    <div class="manifesto">
      <article><p class="kicker">미션</p><h3>클라우드로 실현하는 새로운 근무 방식</h3><p>보안과 신뢰성을 갖춘 환경에서 기업이 자료에 접근하고 협업하도록 지원합니다.</p></article>
      <article><p class="kicker">비전</p><h3>누구나 창조적인 업무에 몰두할 수 있는 사회</h3><p>현장과 경영진이 필요한 지식을 쉽게 공유하고 다음 업무에 활용할 수 있도록 합니다.</p></article>
      <article><p class="kicker">가치</p><h3>고객의 입장을 우선하는 서비스</h3><p>실제 업무에서 겪는 문제를 살피고, 고객과 파트너의 의견을 제품과 지원에 반영합니다.</p></article>
    </div>
  </section>
  <section id="people" class="section wash"><div class="wrap">
    ${sectionHead("경영진", "대표 인사말과 임원 소개")}
    <div class="leadership"><div><p class="kicker">대표 메시지 요약</p><h3>기업에 쌓인 정보가 의사결정에 쓰이는 지식이 되도록 돕겠습니다.</h3><p>안정선 · 대표이사</p><details class="ceo-message"><summary>대표 메시지 더 읽기</summary><p>데이터가 사내 여러 곳에 나뉘어 있으면 AI를 도입해도 업무에 활용하기 어렵습니다. 다이렉트클라우드는 자료를 안전하게 모으고, 조직 안에서 그 자료를 바탕으로 지식을 나눌 수 있는 환경을 지향합니다.</p><p>일본 기업이 클라우드 전환과 AI 도입 과정에서 겪는 문제를 해결할 수 있도록, 파일 공유부터 데이터 활용까지 지원하겠습니다.</p></details></div>
    <dl><div><dt>안정선</dt><dd>대표이사 · 창업 및 사업 총괄</dd></div><div><dt>오노 도모카쓰</dt><dd>최고전략책임자 겸 최고마케팅책임자</dd></div><div><dt>가마타 다쿠지</dt><dd>최고재무책임자</dd></div></dl></div>
  </div></section>
  <section id="culture" class="section wrap split">
    <div>${sectionHead("일하는 방식", "기술과 고객을 대하는 기준")}${link("채용 안내", recruit)}</div>
    <dl class="editorial-list">
      <div><dt>전문성</dt><dd>제품의 완성도와 맡은 일에 대한 책임을 중요하게 봅니다.</dd></div>
      <div><dt>고객 지향</dt><dd>새 기능을 정할 때 고객이 실제로 겪는 업무 문제부터 살핍니다.</dd></div>
      <div><dt>안전한 AI</dt><dd>기업이 데이터를 활용할 때 믿고 쓸 수 있는 기반을 지킵니다.</dd></div>
      <div><dt>빠른 학습과 개선</dt><dd>환경이 바뀌면 업무 방식을 점검하고 개선을 이어갑니다.</dd></div>
    </dl>
  </section>
  <section id="technology" class="section company-business"><div class="wrap split"><div>
    ${sectionHead("사업 및 기술", "보관에서 공유로,<br>공유에서 업무 활용으로", "보관은 파일을 모으는 일입니다. 공유는 누가 그 파일을 볼지 정하는 일입니다. 저희는 AI를 연결할 때도 이 기준이 유지되도록 제품을 설계합니다.")}
    ${link("DirectCloud AI", "ai.html")} ${link("Trust Center", trust)}
  </div><div class="company-summary"><p>DirectCloud 스토리지</p><strong>${storageMetrics.users}<small>만 명 이상</small></strong><span>기업·기관의 임직원이 사용합니다.</span></div></div></section>
  <section id="profile" class="section wash"><div class="wrap">
    ${sectionHead("기업 개요", "도쿄와 서울")}
    <div class="office-grid"><article><h3>일본 본사</h3><dl class="profile-table">
      <div><dt>회사명</dt><dd>株式会社ダイレクトクラウド<br>DirectCloud, Inc.</dd></div>
      <div><dt>설립</dt><dd>2004년 5월 12일</dd></div>
      <div><dt>대표이사</dt><dd>안정선</dd></div>
      <div><dt>사업 분야</dt><dd>법인용 클라우드 스토리지 DirectCloud 개발 및 판매</dd></div>
      <div><dt>소재지</dt><dd>도쿄도 미나토구 히가시신바시 2-12-1, PMO 히가시신바시 7층</dd></div>
      <div><dt>대표번호</dt><dd>+81 3-4405-3668</dd></div>
    </dl>
    </article>
    <article><h3>한국 법인</h3><dl class="profile-table">
      <div><dt>회사명</dt><dd>주식회사 다이렉트클라우드랩<br>DirectCloudLAB Inc.</dd></div>
      <div><dt>설립</dt><dd>2014년 7월 25일</dd></div>
      <div><dt>대표이사</dt><dd>안정선</dd></div>
      <div><dt>사업 분야</dt><dd>법인용 클라우드 스토리지 개발 및 판매</dd></div>
      <div><dt>소재지</dt><dd>서울특별시 강남구 선릉로92길 36, 대동빌딩 6층</dd></div>
      <div><dt>대표번호</dt><dd>070-7794-6634</dd></div>
    </dl></article></div>
    <details class="office-visit"><summary>오시는 길 · 방문 전 확인</summary><p>일본 본사는 PMO 히가시신바시 7층, 한국 법인은 대동빌딩 6층입니다. 방문 일정은 위 대표번호로 확인해 주세요.</p></details>
  </div></section>
  <section id="history" class="section wrap">
    ${sectionHead("주요 연혁", "다이렉트클라우드의 발자취")}
    <ol class="timeline">
      <li><strong>2004</strong><span>법인 설립</span></li>
      <li><strong>2015</strong><span>DirectCloud 서비스 시작</span></li>
      <li><strong>2026</strong><span>DirectCloud MCP 서버 제공 시작</span></li>
    </ol>
  </section>
  <section id="careers" class="section wash"><div class="wrap">
    ${sectionHead("채용·파트너", "DirectCloud와 함께 일하는 방법")}
    <div class="case-grid">
      <article><h3>채용</h3><p>다이렉트클라우드에서 일하는 사람과 업무 분야를 확인하세요.</p>${link("채용 안내 보기", recruit)}</article>
      <article><h3>파트너 프로그램</h3><p>고객 소개, 판매, 도입 지원 등 협력 방식과 참여 조건을 확인하세요.</p>${link("파트너 안내 보기", partner)}</article>
      <article><h3>보안 정보</h3><p>접근 권한과 외부 공유, AI 데이터 취급 기준을 확인하세요.</p>${link("보안 안내 보기", trust)}</article>
    </div>
  </div></section>
  <section class="conversion"><div class="wrap conversion-inner">
    <div><p class="kicker">문의</p><h2>DirectCloud에 문의하기</h2></div>
    <div class="conversion-links">${link("도입 상담 안내", contact)}${link("파트너 안내", partner)}</div>
  </div></section>`;

const guideGroups = [
  { id: "products", title: "서비스 자료", entries: [
    ["storage-guide", "클라우드 스토리지", "부서와 거점별 파일을 하나의 저장소에서 관리합니다. 먼저 폴더 구조와 열람·편집·공유 권한을 정리해 보세요."],
    ["fileshare", "파일 공유·협업", "거래처와 파일을 주고받을 때 공유 링크나 게스트 초대를 사용할 수 있습니다. 공유 대상과 기간은 조직의 기준에 맞춰 정합니다."],
    ["migration", "파일 서버 이전", "서버와 NAS의 목록, 전체 용량, 기존 권한을 확인합니다. 일부 파일로 사전 점검한 뒤 이전 순서와 기간을 정합니다.", migrationPage, "파일 서버 이전 자세히 보기"],
    ["ai-guide", "DirectCloud AI 자료", "문서 질의응답과 외부 AI 연동을 검토할 때는, 사용할 자료와 접근 가능 범위를 먼저 정합니다.", "ai.html", "AI 제품소개 보기"],
    ["plans", "스토리지 요금 안내", "저장 용량, 이전 규모, 필요한 관리 기능에 따라 플랜을 검토할 수 있습니다.", migrationPage + "#migration-plans", "스토리지 플랜 비교"]
  ] },
  { id: "getting-started", title: "도입·지원", entries: [
    ["contact", "도입 상담 안내", "이용 인원, 사용 중인 파일 서버나 NAS, 이전할 데이터 용량, 먼저 적용할 부서를 정리해 두면 상담이 수월합니다. 온라인 접수 기능은 준비 중입니다."],
    ["trial", "무료 체험 안내", "체험 중에는 샘플 문서로 공유 링크와 폴더 권한을 설정하고, AI가 어떤 파일을 읽을 수 있는지 확인해 보세요. 온라인 접수 기능은 준비 중입니다."],
    ["support", "고객 지원", "권한이나 연동에 문제가 있다면 사용자 계정의 폴더 권한, MCP 사용 허용 여부, 연결 서비스의 인증 상태를 확인해 보세요.", "ai.html#faq", "자주 묻는 질문"],
    ["mcp-setup", "MCP 설정 체크리스트", "① DirectCloud 관리자가 AI와 MCP를 활성화하고 참조할 폴더와 사용자 권한을 설정합니다. ② AI 도구 관리자가 MCP 서버 주소를 커넥터로 등록합니다. ③ 이용자가 본인의 DirectCloud 계정으로 인증합니다. ④ 허용된 파일만 검색되는지 확인합니다. 문서 내용 질의·요약에는 대상 폴더의 AI 설정과 파일 처리 상태도 확인합니다.", "ai.html#setup", "AI 도입 절차 보기"],
    ["trust", "보안 및 데이터 취급", "폴더 권한, MCP 사용 허용, 작업 기록을 통해 접근과 사용을 관리합니다. 외부 AI를 연결할 때는 해당 서비스의 데이터 취급 조건도 별도로 확인합니다.", "ai.html#controls", "AI 권한·통제 보기"],
    ["policies", "서비스 정책 안내", "도입 검토 시 계약 플랜, 개인정보 처리·보관 범위, 외부 공유의 승인 기준을 함께 확인하세요. 이 페이지는 정책 확인 항목을 정리한 안내입니다.", "guide.html#trust", "보안 및 데이터 취급"]
  ] },
  { id: "stories", title: "도입 사례·업데이트", entries: [
    ["brother", "브라더공업 · 스토리지 도입", "FTP 서버 운용 문제를 해결하고 기판 데이터 공유 절차를 간소화한 스토리지 사례입니다."],
    ["takashimaya", "다카시마야 · 스토리지 도입", "거래처와 안전하게 파일을 주고받고 예산 관리 업무를 개선한 스토리지 사례입니다."],
    ["assistant-update", "AI 어시스턴트 및 MCP 제어 업데이트", "2026년 11월 제품 안내에서는 AI 어시스턴트 소개와 함께 관리자가 MCP 기능을 제어하는 방법을 공개했습니다.", "ai.html#features", "AI 기능 보기"],
    ["mcp-update", "MCP 서버 이용 안내", "일본 공개 DirectCloud AI와 DirectCloud AI Plus의 각 플랜에서 MCP 서버에 연결할 수 있습니다. 연결할 AI 서비스의 이용 조건은 별도로 적용됩니다.", "ai.html#connection", "연동 방식 보기"],
    ["seminars", "세미나에서 다룬 MCP 연동", "기존 세미나에서는 사용 중인 AI를 사내 문서에 연결하는 흐름과 보안 적용을 소개했습니다. AI 제품소개에서 연동 절차와 권한 설정을 확인할 수 있습니다.", "ai.html#connection", "세미나 주제 살펴보기"]
  ] },
  { id: "working-together", title: "채용·파트너", entries: [
    ["careers", "채용 안내", "다이렉트클라우드는 클라우드 스토리지와 AI 제품을 개발하고 기업의 도입을 지원합니다. 이 페이지에서 지원서를 받지 않습니다.", "company.html#people", "회사와 경영진 보기"],
    ["partner", "파트너 프로그램", "고객 소개, 판매, 도입 지원 등 협업 범위를 먼저 정리해 주세요. 함께 지원할 고객군과 필요한 지원 범위를 검토할 수 있습니다.", "guide.html#contact", "도입 상담 안내"]
  ] }
];

const guide = `
  <section class="guide-hero"><div class="wrap"><p class="kicker">DirectCloud</p>
    <h1>이용 안내</h1><p class="lead">제품 자료, 도입 준비, 고객 지원과 협업 정보를 한곳에서 확인하세요.</p>
  </div></section>
  <nav class="local-nav" aria-label="이용 안내 바로가기"><div class="wrap">
    ${guideGroups.map(({id, title}) => `<a href="#${id}">${title}</a>`).join("")}
  </div></nav>
  ${guideGroups.map(({id, title, entries}) => `<section class="section wrap guide-section" id="${id}">
    <h2>${title}</h2><div class="guide-entries">
      ${entries.map(([anchor, heading, copy, url, label]) => `<article id="${anchor}">
        <h3>${heading}</h3><p>${copy}</p>${url ? link(label, url) : ""}
      </article>`).join("")}
    </div>
  </section>`).join("")}`;

const migrationStrengths = [
  ["migration-security", "보안", "인증 → 폴더별 접근 권한 → 공유 및 작업 기록 순서로 통제 항목을 확인합니다. Trust Center 공개 인증은 ISO/IEC 27001과 ISO/IEC 27017입니다.", ["인증 방식과 이용자 설정", "부서·그룹별 폴더 권한", "사용자 및 관리자 작업 기록"]],
  ["migration-drive", "드라이브 사용성", "탐색기와 Finder에서 파일을 열고 정리할 수 있습니다.", ["Windows 드라이브 문자 할당", "동시 편집 충돌 방지를 위한 배타 제어", "전송이 중단된 파일의 이어 올리기"]],
  ["migration-quality", "품질 관리", "AWS 도쿄 리전 기준 서버 평균 가동률 99.997%(2022~2025년 회사 공개 실측치). 이 수치는 SLA 보장치와 별개입니다.", ["대량 파일·폴더 환경 구성", "실제 사용 상황을 가정한 동작 확인", "테스트 결과와 서비스 운영 상태 점검"]],
  ["migration-flexibility", "관리 기능", "보관·복구 및 감사 기능은 선택한 플랜과 옵션에 따라 달라집니다.", ["파일 버전 확인", "휴지통의 삭제 파일 복원", "감사에 필요한 작업 이력 확인"]],
  ["migration-users", "사용자 수와 요금", "사용자 수 무제한이 명시된 플랜은 저장 용량과 필요한 옵션을 기준으로 비교합니다."],
  ["migration-record", "도입 실적", "거점에 흩어진 파일을 모아 부서 간 공유를 개선한 사례를 확인할 수 있습니다."]
];

const storagePlans = [
  ["스탠다드", "500 GB", "외부 파일 공유", "44,000", "핫 500 GB"], ["어드밴스드", "1 TB", "공동 작업", "72,000", "핫 1 TB"],
  ["비즈니스", "4 TB", "파일 서버 이전", "130,000", "핫 3 TB · 웜 1 TB"], ["프리미엄", "12 TB", "데이터 활용", "260,000", "핫 10 TB · 웜 2 TB"],
  ["엔터프라이즈", "35 TB", "데이터 통제", "432,000", "핫 30 TB · 웜 5 TB"], ["Enterprise Plus 50", "50 TB", "스토리지 계층 운영", "720,000", "핫 30 TB · 웜 20 TB"],
  ["Enterprise Plus 100", "100 TB", "대용량 데이터 통합", "1,200,000", "핫 30 TB · 웜 70 TB"]
];

const migrationScenes = [
  ["본사·부서", "본사에서 관리 기준을 정합니다", "팀별 공유 폴더의 열람·편집 범위를 정하고, 부서마다 작업 기록을 확인합니다.", "본사 / 부서 공용", "공유 정책.xlsx"],
  ["거점·현장", "현장에서 최신 자료를 엽니다", "현장 담당자는 권한이 있는 폴더에서 최신 작업 지침과 도면을 확인합니다.", "거점 / 작업 지침", "현장 작업 지침.pdf"],
  ["사외 공유", "거래처에 필요한 자료만 공유합니다", "공유 링크나 게스트 초대를 사용하고 열람 대상과 범위를 확인합니다.", "외부 협업 / 전달 자료", "납품 사양서.pdf"]
];
const migrationChecklist = [
  "서버와 NAS 목록 및 이전할 총 용량",
  "기존 폴더 권한과 사외 공유 대상",
  "시험 이전 일정과 운영 전환 기준"
];

const migration = `
  <section class="guide-hero"><div class="wrap">
    <p class="kicker">클라우드 스토리지 · 파일 서버 이전</p><h1>흩어진 파일 서버를<br>하나의 클라우드로.</h1>
    <p class="lead">본사와 거점의 NAS·파일 서버를 통합하고, 기존 작업 환경에서 파일을 찾고 공유하세요.</p>
    ${actions("주요 기능 보기", "#migration-strengths", "도입 상담 안내", contact)}
    <div class="service-relation" aria-label="파일 서버 이전 흐름"><strong>NAS·파일 서버</strong><span aria-hidden="true">→</span><strong>DirectCloud로 이전</strong><span aria-hidden="true">→</span><strong>본사·거점·외부 협업</strong></div>
  </div></section>
  <nav class="local-nav" aria-label="파일 서버 이전 바로가기"><div class="wrap">
    <a href="#migration-strengths">주요 기능</a><a href="#migration-plans">플랜 비교</a><a href="#migration-material">검토 자료</a><a href="#migration-scenes">이용 장면</a><a href="#migration-cases">도입 사례</a><a href="#migration-start">도입 절차</a>
  </div></nav>
  <section class="wrap evidence-strip migration-evidence" aria-label="파일 서버 이전 공개 사례">
    <div class="customer-logos">${[1, 2, 5, 15, 24, 25].map(customerLogo).join("")}</div>
    <p>DirectCloud 스토리지 도입 기업 ${storageMetrics.companies}개사 이상</p>
  </section>
  <section class="section wrap" id="migration-strengths">
    ${sectionHead("주요 기능", "파일 서버 이전 전 점검 항목", "파일을 여는 방식부터 폴더 권한과 복구 기능까지 확인할 수 있습니다.")}
    <div class="challenge-links">${link("거점마다 파일이 흩어져 있어요", "#migration-scenes")}${link("서버 관리 부담을 줄이고 싶어요", "#migration-drive")}${link("파일 유출과 권한이 걱정돼요", "#migration-security")}</div>
    <div class="migration-index">${migrationStrengths.map(([id, title]) => link(title, "#" + id)).join("")}</div>
    <div class="faq migration-faq">${migrationStrengths.map(([id, title, copy, items], i) => `<details id="${id}"${i === 0 ? " open" : ""}><summary>${title}</summary><p>${copy}</p>${items ? `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>` : ""}</details>`).join("")}</div>
    <p class="security-note">보안 기능과 인증 범위는 계약 시 확인할 항목입니다. ${link("데이터 취급 안내", trust)}</p>
  </section>
  <section class="section wash" id="migration-plans"><div class="wrap">
    ${sectionHead("스토리지 플랜", "필요한 용량과 쓰임을 비교하세요", "아래 7개 플랜은 사용자 수 무제한이 명시된 일본 요금제입니다. 옵션 및 실제 계약 조건은 도입 시 확인이 필요합니다.")}
    <div class="storage-plans">${storagePlans.map(([name, capacity, purpose, fee, tiers]) => `<article><h3>${name}</h3><strong>${capacity}</strong><b>¥${fee}<small> / 월</small></b><span>${tiers}</span><span>${purpose}</span></article>`).join("")}</div>
    <p class="security-note">DirectCloud 일본 서비스 요금표 · 2026년 12월 2일 확인 · 원화 환산 미적용</p>
  </div></section>
  <section class="section wrap split" id="migration-material"><div>${sectionHead("이전 검토 자료", "이전 범위를 정리하는 체크리스트")}<button class="button primary checklist-button" type="button" id="download-checklist">체크리스트 내려받기</button></div><ul>${migrationChecklist.map(item => `<li>${item}</li>`).join("")}</ul></section>
  <section class="section wrap" id="migration-scenes">
    ${sectionHead("이용 장면", "이전 후에도 각 팀의 업무는 이어집니다")}
    <div class="tabs" role="tablist" aria-label="파일 서버 이전 후 이용 장면">${migrationScenes.map(([label], i) => `<button type="button" id="migration-tab-${i}" role="tab" aria-controls="migration-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join("")}</div>
    ${migrationScenes.map(([, title, copy, folder, file], i) => `<div class="scenario" id="migration-panel-${i}" role="tabpanel" aria-labelledby="migration-tab-${i}"${i ? " hidden" : ""}><div><h3>${title}</h3><p>${copy}</p></div><div class="window"><div class="window-bar"><b>DirectCloud 드라이브</b><span class="sample">제안 UI</span></div><div class="data-node"><strong>${folder}</strong><div class="hero-documents"><div>${file}</div></div></div></div></div>`).join("")}
  </section>
  <section class="section wash" id="migration-cases"><div class="wrap">
    ${sectionHead("파일 서버 이전 사례", "분산된 데이터를 한곳에 모은 기업")}
    <div class="case-grid">
      <article><small>닛폰 빌콘 · 설비 유지보수</small><h3>약 60대 NAS에 분산된 데이터 통합</h3><p><strong>이전 전</strong> 지점·부서별 NAS에 자료가 흩어져 외부에서 필요한 파일을 열기 어려웠습니다.</p><p><strong>이전 후</strong> DirectCloud로 데이터를 모아 거점 간 파일 공유가 가능해졌습니다.</p></article>
      <article><small>리뉴어블 재팬 · 재생에너지</small><h3>익숙한 파일 작업 방식 유지</h3><p><strong>검토 과제</strong> 기존 파일 서버의 사용성을 유지하면서 보안을 개선할 방법이 필요했습니다.</p><p><strong>이전 후</strong> DirectCloud 드라이브로 기존과 유사한 파일 작업 방식을 유지했습니다.</p></article>
    </div>
  </div></section>
  <section class="section wrap" id="migration-start">
    ${sectionHead("도입 절차", "작은 범위부터 이전을 검증하세요")}
    <ol class="migration-steps"><li><strong>현황 파악</strong><span>서버 목록·용량·권한을 정리합니다.</span></li><li><strong>사전 시험</strong><span>샘플 파일로 이전과 접근을 확인합니다.</span></li><li><strong>순차 이전</strong><span>부서별 순서와 검증 기준을 정합니다.</span></li><li><strong>운영 점검</strong><span>이전 후 권한과 사용자 접근을 점검합니다.</span></li></ol>
  </section>
  ${conversion(storageGuide)}`;

document.querySelector("#main").innerHTML = { home, ai, company, guide, migration }[page];
document.getElementById("download-checklist")?.addEventListener("click", () => {
  const contents = ["DirectCloud 파일 서버 이전 체크리스트", "", ...migrationChecklist.map(item => "□ " + item)].join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", contents], { type: "text/plain;charset=utf-8" }));
  const download = document.createElement("a");
  download.href = url;
  download.download = "DirectCloud-이전-체크리스트.txt";
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
function revealLinkedDetails() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
revealLinkedDetails();
window.addEventListener("hashchange", revealLinkedDetails);

const menu = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
function setMenu(open) {
  mobileNav.hidden = !open;
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
menu.addEventListener("click", () => setMenu(mobileNav.hidden));
mobileNav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !mobileNav.hidden) {
    setMenu(false);
    menu.focus();
  }
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const destinations = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    const next = tabs[destinations[event.key]];
    selectTab(next);
    next.focus();
  });
});
