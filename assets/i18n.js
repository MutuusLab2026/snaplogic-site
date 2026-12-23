/* Translations (ko / en / zh / ja / fr) and the language switch, shared by every page. */
/* =============================================================
   I18N — Translations
   ============================================================= */
const i18n = {
  ko: {
    // Nav
    nav_product: "제품",
    nav_workflow: "워크플로우",
    nav_ai: "AI",
    nav_gallery: "갤러리",
    nav_integrations: "연동",
    nav_demo: "도입 문의",
    skip_link: "메인 콘텐츠로 이동",

    // Hero
    hero_badge: "출시 — VegaFencer Logic v1.0",
    hero_cta_video: '<span class="material-symbols-outlined text-base align-middle mr-1" style="font-size:18px">play_circle</span> Watch Video',

    // Trust

    // Core Modules
    modules_label: "CORE MODULES",
    modules_title: "설계부터 검증, 협업까지 하나의 플랫폼에서 이어집니다.",
    modules_desc: "회로 설계부터 전원·규칙 검증, 팀 협업과 3D\u00a0CAD 연동까지 — 설계의 전 과정이 연결됩니다.",
    hcta1_title: "E/E 설계의 새로운 기준, VegaFencer와 함께 시작하세요.",
    hcta1_lead: "요금제 정보와 도입 상담을 통해, 현재 귀사의 설계\u00a0환경에 적합한 VegaFencer 구성을 확인하십시오.",
    hcta1_pricing: "요금제 보기",
    hcta1_contact: "제품 문의",
    hcta2_title: "팀 규모에 맞는 최적의 요금제를<br class=\"pl-br\"> 선택하세요.",
    pl_help: "플랜 선택을 위한 상담이 필요하신가요?",
    pl_pro_for: "설계자 개인과 소규모 팀",
    pl_inc: "포함 기능",
    pl_pro_1: "설계 모듈 3종",
    pl_pro_2: "검증 · 관리 모듈",
    pl_pro_3: "AI Assistant",
    pl_ent_for: "조직 전체 · 서버 설치형",
    pl_ent_inc: "Professional 기능 전체 +",
    pl_ent_1: "Multiuser Environment",
    pl_ent_2: "권한 · 핀 단위 잠금",
    pl_ent_3: "사내 LLM · Data Migration",
    hcta2_more: "요금제 자세히 보기",
    mod_logic_title: "Logic",
    mod_logic_desc: "핀 단위로 연결을 정의하고, 전기적 오류를 바로 검증합니다.",
    mod_logic_sub: "핀 단위 연결 정의와 전기적 검증",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    zoom_int: "Integrator 화면 크게 보기",   // key feature screen: opens the lightbox (site.js initShotZoom)
    zoom_hd: "Harness 화면 크게 보기",
    mod_integrator_title: "Integrator",
    mod_integrator_desc: "회로도를 3D 번들 설계와 동기화하고, 토폴로지를 검증합니다.",
    mod_integrator_sub: "회로도와 3D 번들 설계 동기화",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_harness_title: "Harness",
    mod_harness_desc: "하네스 도면을 자동 생성하고, 와이어 리스트와 번들 직경을 계산합니다.",
    mod_harness_sub: "하네스 도면 자동 생성",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_variant_title: "Variant / Option Configuration",
    mod_variant_desc: "Variant, Option, Configuration 별로 원하는 구성을 표시합니다.",
    mod_variant_sub: "사양·옵션별 구성 표시",   // phones only, short line under the name (2026-11-26, wording to be confirmed)

    // Feature: Logic
    feat_logic_label: "VEGAFENCER LOGIC",
    feat_logic_title: "전기적 설계 의도의 Source of Truth",
    feat_logic_desc: "Logic의 역할은 시스템의 전기적 의도(설계 의도)를 명확하게 정의하는 데 있습니다.",
    feat_logic_c1: "전기적 연결 정의 — 신호가 어떤 디바이스 핀에서 어디로 전달되는지",
    feat_logic_c2: "기능 설계 표현 — 회로도를 통해 시스템 동작을 표현",
    feat_logic_c3: "설계 규칙 및 전기적 제약 정의 — 전압, 전류, 신호 타입",
    feat_logic_c4: "단일 기준 데이터 역할 — 하네스 설계의 신뢰 가능한 소스",

    // Feature: Integrator
    feat_int_label: "VEGAFENCER INTEGRATOR",
    feat_int_title: "논리 설계와 3D 번들의 동기화",
    feat_int_desc: "회로도와 실제 3D 기하학적 번들 설계를 연결하여, 두 도메인 간의 데이터 일관성을 유지합니다.",
    feat_int_c1: "논리 설계 데이터 통합 — 회로도, 넷 정의, 디바이스/핀 정보",
    feat_int_c2: "하네스 생성 기초 데이터 — 와이어 라우팅, 번들 구성, 스플라이스",
    feat_int_c3: "설계 변경 & 데이터 일관성 — 회로도와 하네스 간 검증",
    feat_int_c4: "Configuration-based 토폴로지 필터링",

    // Feature: Harness
    feat_harness_label: "VEGAFENCER HARNESS DRAWING",
    feat_harness_title: "상세 하네스 도면 자동 생성",
    feat_harness_desc: "논리적 연결 정보, Integrator의 토폴로지, 하네스 설계 데이터를 기반으로 상세 도면을 생성하고 관리합니다.",
    feat_harness_c1: "하네스 도면 생성 및 시각화",
    feat_harness_c2: "플러그 심볼, 번들 길이, 와이어 리스트 테이블",
    feat_harness_c3: "번들 직경 계산 및 와이어 경로 추적",
    feat_harness_c4: "Variant/Option별 레이아웃 필터링",

    // Feature: Variant
    feat_variant_label: "VARIANT / DRC / BOM",
    feat_variant_title: "구성 관리와 품질 검증",
    feat_variant_desc: "Variant, Option, Vehicle Configuration별 다이어그램 필터링과 24개 DRC 규칙으로 설계 품질을 보장합니다.",
    feat_variant_c1: "Harness Level별 Variant/Option 구성",
    feat_variant_c2: "Vehicle Configuration — 하네스 조합 관리",
    feat_variant_c3: "DRC — Connectivity(6), Consistency(13), Naming(5)",
    feat_variant_c4: "BOM Report — Wire list, Connector list",

    // Workflow
    wf_label: "DESIGN WORKFLOW",
    wf_title: "설계에서 양산까지, 하나의 흐름.",
    wf_desc: "각 단계의 데이터가 자동으로 다음 단계에 전달되어, 수작업 변환 없이 일관된 설계를 보장합니다.",
    wf_step1_title: "회로 설계",
    wf_step1_desc: "Logic에서 전기적 설계 의도를 <br class=\"wf-br\">정의하고 기능 구조를 설계합니다.",
    wf_step2_title: "토폴로지 통합",
    wf_step2_desc: "Integrator가 논리 설계를 <br class=\"wf-br\">차량 토폴로지에 매핑합니다.",
    wf_step3_title: "하네스 도면",
    wf_step3_desc: "상세 도면과 와이어 리스트를 자동 생성합니다.",
    wf_step4_title: "검증 & 출력",
    wf_step4_desc: "DRC 24개 규칙 검증 후 <br class=\"wf-br\">BOM 리포트를 출력합니다.",

    // AI
    ai_label: "AI ASSISTANT",
    ai_title: "자연어로 설계를 탐색하다",
    ai_desc: "MCP<span class=\"ai-mcp\"> (Model Context Protocol)</span> 기반 AI\u00a0어시스턴트가 설계 데이터에 직접 접근하여, 복잡한 쿼리도 즉시 답변합니다.",
    ai_c1: "와이어 정보 즉시 조회 — 굵기, 색상, 재질, 연결 경로",
    ai_c2: "커넥터별 연결/미연결 와이어 자동 분석",
    ai_c3: "설계 오류 사전 탐지 및 수정 제안",
    ai_c4: "OpenAI API 연동 — 사내 LLM 교체 가능",
    chat_title: "VegaFencer AI",
    chat_status: "MCP Connected",
    chat_user1: "BA91 Wire 정보를 부탁해.",
    chat_ai1: 'BA91 와이어는 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">0.5mm\u00b2</code> 굵기이며, 색상은 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">녹색(G)</code>, <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">AVSS</code> 재질입니다.',
    chat_ai1_from: "출발",
    chat_ai1_to: "도착",
    chat_user2: 'UH_BOX에 연결된 Wire를 보여주고,<br>연결이 안 된 Wire를 알려줘.',
    chat_ai2: 'UH_BOX 연결 와이어 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">12개</code> 확인.<br>미연결 와이어 <code class="bg-error/10 px-1.5 py-0.5 rounded text-error font-label text-xs">3개</code> 발견<br>— BA95, BA97, BC01.',
    chat_btn_drc: "DRC 리포트 반영",
    chat_btn_detail: "상세 보기",

    // Stats
    stats_label: "IMPACT",
    stats_lead: "<b class=\"kf-name\">VegaFencer</b>가 <span class=\"kf-hl\">만드는 변화</span>, 숫자로 확인하세요.",
    stat1: "설계 시간<br class=\"kf-br\"> 단축",
    stat3: "논리-하네스<br class=\"kf-br\"> 일관성",
    stat4: "수동 데이터<br class=\"kf-br\"> 변환",
    stat5: "라이선스<br class=\"kf-br\"> 비용 절감",
    stats_note: "*2026년 ○월 기준, 동급 E/E 설계 툴 3종의 사용자 1인당 연간 라이선스 공개 가격 평균과 비교",

    // Gallery
    gallery_tagline: "열 개의 모듈을 실제 화면으로 확인합니다.",
    gallery_desc: "하네스 설계 전 과정의 화면입니다. 화면을 누르면 크게 볼 수 있습니다.",
    gallery_prev: "이전 화면", gallery_next: "다음 화면",

    // Integrations
    int_label: "ECOSYSTEM",
    int_title: "기존 도구와 완벽하게 연결",
    int_desc: "Git 버전 관리부터 CAD 브릿지까지 — 팀의 기존 워크플로우를 유지합니다.",
    int_git_desc: "버전 관리 & 협업",
    int_dxf_desc: "CAD 포맷 임포트",
    int_ai_desc: "LLM 연동 프로토콜",
    int_jira_desc: "프로젝트 관리",
    int_cad_desc: "3D CAD 브릿지",
    int_available: "Available",
    int_coming: "Coming soon",

    // CTA
    cta_badge: "Enterprise Ready",
    cta_title: 'E/E 설계 워크플로우를<br><em>혁신할 준비</em>가 되셨나요?',
    cta_subtitle: "<span class=\"cta3-lead1\">VegaFencer 상담을 신청하고, 맞춤형 솔루션을 경험하세요.<br class=\"cta3-br\"> </span>전문 엔지니어가 귀사의 E/E 설계 프로세스를 분석하여<br class=\"cta3-br\"> 최적의 워크플로우를 제안합니다.",
    cta_email_label: "업무 이메일",
    cta_next: "담당 엔지니어가 영업일 기준\u00a03일 안에<br class=\"cta3-nbr\"> 메일로 연락드립니다.",
    cta_placeholder: "업무 이메일을 입력하세요",
    cta_submit: '제품 문의 &rarr;',
    cta_success: "감사합니다! 곧 연락드리겠습니다.",
    cta_sending: "전송 중...",
    cta_error: "전송에 실패했습니다. 다시 시도해주세요.",
    cta_business_only: "업무용 이메일을 입력해주세요. (Gmail 등 개인 이메일 불가)",
    consent_label: "개인정보 수집·이용에 동의합니다. (필수)",
    consent_required: "개인정보 수집·이용에 동의해 주세요.",

    // Footer
    footer_tagline: "아키텍처 설계에서 양산까지.<br>차량 E/E 아키텍처·와이어링 하네스 설계 소프트웨어.",
    footer_platform: "플랫폼",
    footer_resources: "리소스",
    footer_company: "회사",
    footer_gallery: "갤러리",
    footer_workflow: "워크플로우",
    footer_integrations: "통합",
    footer_about: "소개",
    footer_contact: "문의",
    contact_title: "문의하기",
    contact_name: "이름",
    contact_company: "회사명",
    contact_email: "이메일",
    contact_message: "문의 내용",
    contact_submit: "문의하기",
    contact_success: "감사합니다! 곧 답변드리겠습니다.",
    contact_error: "전송에 실패했습니다. 다시 시도해주세요.",
    footer_copy: "&copy; 2026 VegaFencer. All rights reserved.",
    footer_legal: "<a href=\"privacy\">Privacy</a> &middot; Terms &middot; Security",
    ai_tab_chat: "AI Chat — 설계 질의",
    ai_tab_agent: "AI Agent — 설계 자동화",
    ai_tab_shot: "실제 화면",
    agent_title: "VegaFencer Agent",
    agent_status: "Design Automation 실행 중",
    agent_task: "C29 커넥터 2번 핀에 와이어를 연결하고 DRC를 실행해줘.",
    agent_step1: "와이어 연결 후보 검색 — 3개 발견",
    agent_step2: "최적 경로 결정 (AVSS 0.5mm²)",
    agent_step3: "핀 연결 실행 — UH_BOX 핀 88",
    agent_step4: "DRC 24개 규칙 검증 완료 — 이상 없음",
    ag_run1: "와이어 연결 후보 검색 중",
    ag_done1: "와이어 연결 후보 검색 — 3개 발견",
    ag_run2: "최적 경로 설정 중",
    ag_done2: "최적 경로 설정 완료",
    ag_run3: "핀 연결 실행 중",
    ag_done3: "핀 연결 실행 완료",
    ag_res3: "UH_BOX 핀 88",
    chat_ai1_pin: "UH_BOX 핀 18",
    ag_run4: "DRC 24개 규칙 검증 중",
    ag_done4: "DRC 24개 규칙 검증 완료",
    ag_res4: "이상 없음",
    mod_bridge_title: "3D CAD Bridge",
    mod_bridge_desc: "CATIA V5·NX와 와이어 리스트·번들 길이 데이터를 양방향으로 주고받습니다.",
    mod_bridge_sub: "CATIA V5·NX와 데이터 교환",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_library_title: "Library / Symbol Editor",
    mod_library_desc: "표준화된 라이브러리를 사용자화하고, 필드별 속성을 지정합니다.",
    mod_library_sub: "표준 라이브러리 사용자화",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_grp1: "설계",
    mod_grp2: "검증 · 관리",
    mod_grp3: "협업 · 연동",
    mod_power_title: "Power Check",
    mod_power_desc: "전원·퓨즈·부하·접지 역할과 전류값으로 회로의 전원 용량을 점검합니다.",
    mod_power_sub: "전원·퓨즈·부하 용량 점검",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_multiuser_title: "Multiuser Environment",
    mod_multiuser_desc: "Server/Client로 함께 설계합니다. 사용자별 권한, 편집 중 도면 자동 잠금.",
    mod_multiuser_sub: "서버 기반 동시 설계와 권한",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_ai_title: "AI Assistant",
    mod_ai_desc: "MCP 기반 AI 어시스턴트. 자연어로 설계 데이터를 조회·수정합니다.",
    mod_ai_sub: "자연어로 설계 데이터 조회·수정",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_drc_title: "DRC / BOM",
    mod_drc_desc: "24개 DRC 규칙으로 설계 오류를 찾고, 와이어·커넥터 BOM을 출력합니다.",
    mod_drc_sub: "24개 규칙 검증과 BOM 출력",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    feat_bridge_label: "VEGAFENCER BRIDGE",
    feat_bridge_title: "3D CAD와의 양방향 상호운용성",
    feat_bridge_desc: "Dassault Systèmes CATIA V5와 Siemens NX와의 상호운용성을 지원하여, 서로 다른 설계 환경 간에도 일관된 데이터 흐름을 유지합니다.",
    feat_bridge_c1: "와이어 리스트·번들 정보·번들 길이 데이터 양방향 교환",
    feat_bridge_c2: "설계 변경 사항의 정확한 반영으로 오류 최소화",
    feat_bridge_c3: "물리적 라우팅과 논리적 배선 정보의 연계 강화",
    feat_bridge_c4: "제조·조립 단계 오류 감소, 라이프사이클 데이터 일관성",
    story_tagline: "Vega; 별의 밝기에 대한 기준.",
    story_body1: "VegaFencer는 거문고자리의 Vega(직녀성)에서 이름을 따왔습니다. <br class=\"story-br\">천문학에서는 Vega의 밝기를 기준으로 삼아 다른 별들의 밝기를 재 왔습니다.",
    story_body2: "VegaFencer는 E/E 설계에서 그 기준점이 되고자 합니다. <br class=\"story-br\">회로도의 전기적 의도부터 하네스 도면의 물리적 형상까지, <br class=\"story-br\">모든 설계 데이터가 하나의 기준 아래에서 연결되고 검증됩니다.",
    story_body3: "흔들리지 않는 기준이 있을 때 방향도 분명해집니다. <br class=\"story-br\">VegaFencer는 당신의 설계가 그 기준에서 벗어나지 않도록 돕는 나침반입니다.",
    ent_label: "ENTERPRISE READY",
    ent_title: "팀 전체가 함께 설계하는 환경",
    ent_desc: "Server/Client 멀티유저 아키텍처 위에서 실시간 협업, 표준 라이브러리 공유, 기존 데이터 마이그레이션까지 지원합니다.",
    ent_sub_collab: "Server / Client 멀티유저 협업",
    ent_c1: "역할 & 설정 — Project 단위의 권한 부여 및 강제",
    ent_c2: "실시간 Diagram lock/unlock, Offpage Wire, 연계 작업 시간 공유",
    ent_c3: "Shared Connector의 Pin Level Lock — 중복 사용 원천 방지",
    ent_c4: "PostgreSQL + ASP.NET Core 서버 — Windows/Linux, Docker 배포",
    ent_sub_library: "Library Symbol Editor",
    ent_sub_library_desc: "표준화된 Library를 사용자별로 커스터마이즈하고, 필드별 속성을 지정하여 어드밴스드 모듈까지 지원합니다.",
    ent_sub_migration: "Data Migration",
    ent_sub_migration_desc: "기존 설계 데이터를 그대로 가져옵니다. Excel/CSV, Harness Code, DB 등 다양한 마이그레이션을 지원합니다.",
  },

  en: {
    // Nav
    nav_product: "Product",
    nav_workflow: "Workflow",
    nav_ai: "AI",
    nav_gallery: "Gallery",
    nav_integrations: "Integrations",
    nav_demo: "Contact Sales",
    skip_link: "Skip to main content",

    // Hero
    hero_badge: "Now Available — VegaFencer Logic v1.0",
    hero_cta_video: '<span class="material-symbols-outlined text-base align-middle mr-1" style="font-size:18px">play_circle</span> Watch Video',

    // Trust

    // Core Modules
    modules_label: "CORE MODULES",
    modules_title: "From design to verification and collaboration, it all connects on one platform.",
    modules_desc: "Circuit design, power and rule checks, collaboration and 3D\u00a0CAD — all connected.",
    hcta1_title: "Set a new standard for E/E design with VegaFencer.",
    hcta1_lead: "Through our pricing information and a consultation, find the VegaFencer setup that fits your current design environment.",
    hcta1_pricing: "View plans",
    hcta1_contact: "Ask about the product",
    hcta2_title: "Choose the right plan for your team.",
    pl_help: "Need help choosing a plan?",
    pl_pro_for: "For individual designers and small teams",
    pl_inc: "Includes",
    pl_pro_1: "3 design modules",
    pl_pro_2: "Verification and management modules",
    pl_pro_3: "AI Assistant",
    pl_ent_for: "Organization-wide, on-premises server",
    pl_ent_inc: "Everything in Professional, plus",
    pl_ent_1: "Multiuser Environment",
    pl_ent_2: "Permissions and pin-level locking",
    pl_ent_3: "In-house LLM and data migration",
    hcta2_more: "See plan details",
    mod_logic_title: "Logic",
    mod_logic_desc: "Define connections pin by pin and check for electrical errors right away.",
    mod_logic_sub: "Pin-level connections and electrical checks",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    zoom_int: "View the Integrator screen larger",   // key feature screen: opens the lightbox (site.js initShotZoom)
    zoom_hd: "View the Harness screen larger",
    mod_integrator_title: "Integrator",
    mod_integrator_desc: "Sync schematics with the 3D bundle design and verify the topology.",
    mod_integrator_sub: "Schematics synced with 3D bundle design",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_harness_title: "Harness",
    mod_harness_desc: "Generate harness drawings automatically, with wire lists and bundle diameters.",
    mod_harness_sub: "Automatic harness drawings",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_variant_title: "Variant / Option Configuration",
    mod_variant_desc: "Show just the build you need by variant, option and configuration.",
    mod_variant_sub: "Configurations by spec and option",   // phones only, short line under the name (2026-11-26, wording to be confirmed)

    // Feature: Logic
    feat_logic_label: "VEGAFENCER LOGIC",
    feat_logic_title: "The Source of Truth for electrical design intent",
    feat_logic_desc: "Logic's role is to clearly define the system's electrical intent (design intent).",
    feat_logic_c1: "Electrical connection definition — where signals travel from which device pin to where",
    feat_logic_c2: "Functional design representation — expressing system behavior through schematics",
    feat_logic_c3: "Design rules and electrical constraints — voltage, current, signal types",
    feat_logic_c4: "Single reference data role — a trusted source for harness design",

    // Feature: Integrator
    feat_int_label: "VEGAFENCER INTEGRATOR",
    feat_int_title: "Synchronizing logical design with 3D bundles",
    feat_int_desc: "Connect schematics with actual 3D geometric bundle designs to maintain data consistency across both domains.",
    feat_int_c1: "Logical design data integration — schematics, net definitions, device/pin information",
    feat_int_c2: "Harness generation base data — wire routing, bundle configuration, splices",
    feat_int_c3: "Design change & data consistency — verification between schematics and harnesses",
    feat_int_c4: "Configuration-based topology filtering",

    // Feature: Harness
    feat_harness_label: "VEGAFENCER HARNESS DRAWING",
    feat_harness_title: "Automatic detailed harness drawing generation",
    feat_harness_desc: "Generate and manage detailed drawings based on logical connection data, Integrator topology, and harness design data.",
    feat_harness_c1: "Harness drawing generation and visualization",
    feat_harness_c2: "Plug symbols, bundle lengths, wire list tables",
    feat_harness_c3: "Bundle diameter calculation and wire path tracing",
    feat_harness_c4: "Layout filtering by Variant/Option",

    // Feature: Variant
    feat_variant_label: "VARIANT / DRC / BOM",
    feat_variant_title: "Configuration management and quality verification",
    feat_variant_desc: "Ensure design quality with diagram filtering by Variant, Option, and Vehicle Configuration, along with 24 DRC rules.",
    feat_variant_c1: "Variant/Option configuration by Harness Level",
    feat_variant_c2: "Vehicle Configuration — harness combination management",
    feat_variant_c3: "DRC — Connectivity(6), Consistency(13), Naming(5)",
    feat_variant_c4: "BOM Report — Wire list, Connector list",

    // Workflow
    wf_label: "DESIGN WORKFLOW",
    wf_title: "From design to production, one flow.",
    wf_desc: "Data from each stage passes automatically to the next, keeping the design consistent without manual conversion.",
    wf_step1_title: "Circuit Design",
    wf_step1_desc: "Define the electrical design intent <br class=\"wf-br\">and the functional structure in Logic.",
    wf_step2_title: "Topology Integration",
    wf_step2_desc: "Integrator maps the logical design <br class=\"wf-br\">onto the vehicle topology.",
    wf_step3_title: "Harness Drawing",
    wf_step3_desc: "Generates detailed drawings <br class=\"wf-br\">and wire lists automatically.",
    wf_step4_title: "Verification & Output",
    wf_step4_desc: "Checks 24 DRC rules, <br class=\"wf-br\">then outputs the BOM report.",

    // AI
    ai_label: "AI ASSISTANT",
    ai_title: "Explore designs with natural language",
    ai_desc: "An MCP<span class=\"ai-mcp\"> (Model Context Protocol)</span> based AI assistant directly accesses design data, instantly answering even complex queries.",
    ai_c1: "Instant wire information lookup — gauge, color, material, connection path",
    ai_c2: "Automatic analysis of connected/unconnected wires per connector",
    ai_c3: "Proactive design error detection and correction suggestions",
    ai_c4: "OpenAI API integration — replaceable with in-house LLM",
    chat_title: "VegaFencer AI",
    chat_status: "MCP Connected",
    chat_user1: "Show me BA91 wire information.",
    chat_ai1: 'Wire BA91 has a gauge of <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">0.5mm\u00b2</code>, color is <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">Green(G)</code>, material is <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">AVSS</code>.',
    chat_ai1_from: "From",
    chat_ai1_to: "To",
    chat_user2: 'Show the wires connected to UH_BOX,<br>and tell me which wires are not connected.',
    chat_ai2: 'UH_BOX connected wires: <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">12</code> confirmed.<br>Unconnected wires: <code class="bg-error/10 px-1.5 py-0.5 rounded text-error font-label text-xs">3</code> found<br>— BA95, BA97, BC01.',
    chat_btn_drc: "Apply to DRC Report",
    chat_btn_detail: "View Details",

    // Stats
    stats_label: "IMPACT",
    stats_lead: "See the <span class=\"kf-hl\">difference</span> <b class=\"kf-name\">VegaFencer</b> makes, in numbers.",
    stat1: "Design time<br class=\"kf-br\"> reduction",
    stat3: "Logic-harness<br class=\"kf-br\"> consistency",
    stat4: "Manual data<br class=\"kf-br\"> conversion",
    stat5: "License cost<br class=\"kf-br\"> savings",
    stats_note: "*Compared with the average published annual per-seat price of three comparable E/E design tools, as of ○ 2026.",

    // Gallery
    gallery_tagline: "See all ten modules on their actual screens.",
    gallery_desc: "Screens from the entire harness design process. Click a screen to enlarge it.",
    gallery_prev: "Previous screens", gallery_next: "Next screens",

    // Integrations
    int_label: "ECOSYSTEM",
    int_title: "Seamlessly connected with existing tools",
    int_desc: "From Git version control to CAD bridges — maintain your team's existing workflows.",
    int_git_desc: "Version control & collaboration",
    int_dxf_desc: "CAD format import",
    int_ai_desc: "LLM integration protocol",
    int_jira_desc: "Project management",
    int_cad_desc: "3D CAD bridge",
    int_available: "Available",
    int_coming: "Coming soon",

    // CTA
    cta_badge: "Enterprise Ready",
    cta_title: 'Ready to <em>transform</em> your<br>E/E design workflow?',
    cta_subtitle: "<span class=\"cta3-lead1\">Request a VegaFencer consultation and experience a tailored solution.<br class=\"cta3-br\"> </span>Our engineers will analyze your E/E design process<br class=\"cta3-br\"> and propose the optimal workflow.",
    cta_email_label: "Work email",
    cta_next: "An engineer will reply by email within 3 business days.",
    cta_placeholder: "Enter your work email",
    cta_submit: 'Ask about the product &rarr;',
    cta_success: "Thank you! We will contact you soon.",
    cta_sending: "Sending...",
    cta_error: "Failed to send. Please try again.",
    cta_business_only: "Please enter a business email. (No personal email like Gmail)",
    consent_label: "I agree to the collection and use of my personal information. (Required)",
    consent_required: "Please agree to the collection and use of your personal information.",

    // Footer
    footer_tagline: "From architecture design to series production.<br>Vehicle E/E architecture and wiring harness design software.",
    footer_platform: "Platform",
    footer_resources: "Resources",
    footer_company: "Company",
    footer_gallery: "Gallery",
    footer_workflow: "Workflow",
    footer_integrations: "Integrations",
    footer_about: "About",
    footer_contact: "Contact",
    contact_title: "Contact Us",
    contact_name: "Name",
    contact_company: "Company",
    contact_email: "Email",
    contact_message: "Message",
    contact_submit: "Send",
    contact_success: "Thank you! We'll get back to you soon.",
    contact_error: "Failed to send. Please try again.",
    footer_copy: "&copy; 2026 VegaFencer. All rights reserved.",
    footer_legal: "<a href=\"privacy\">Privacy</a> &middot; Terms &middot; Security",
    ai_tab_chat: "AI Chat — Design Q&A",
    ai_tab_agent: "AI Agent — Design Automation",
    ai_tab_shot: "Screenshot",
    agent_title: "VegaFencer Agent",
    agent_status: "Design Automation Running",
    agent_task: "Connect a wire to pin 2 of connector C29 and run DRC.",
    agent_step1: "Searching wire candidates — 3 found",
    agent_step2: "Optimal route selected (AVSS 0.5mm²)",
    agent_step3: "Executing pin connection — UH_BOX pin 88",
    agent_step4: "DRC 24 rules verified — no issues",
    ag_run1: "Searching wire candidates",
    ag_done1: "Wire candidates found — 3",
    ag_run2: "Setting the optimal route",
    ag_done2: "Optimal route set",
    ag_run3: "Connecting the pin",
    ag_done3: "Pin connection complete",
    ag_res3: "UH_BOX pin 88",
    chat_ai1_pin: "UH_BOX pin 18",
    ag_run4: "Checking 24 DRC rules",
    ag_done4: "24 DRC rules checked",
    ag_res4: "No issues",
    mod_bridge_title: "3D CAD Bridge",
    mod_bridge_desc: "Exchange wire lists and bundle lengths both ways with CATIA V5 and NX.",
    mod_bridge_sub: "Data exchange with CATIA V5 and NX",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_library_title: "Library / Symbol Editor",
    mod_library_desc: "Customize the standard library for each user and set properties per field.",
    mod_library_sub: "Customizable standard libraries",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_grp1: "Design",
    mod_grp2: "Verification · Management",
    mod_grp3: "Collaboration · Integration",
    mod_power_title: "Power Check",
    mod_power_desc: "Check the circuit’s power capacity from source, fuse, load and ground roles and currents.",
    mod_power_sub: "Power, fuse and load capacity checks",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_multiuser_title: "Multiuser Environment",
    mod_multiuser_desc: "Design together on Server/Client, with per-user permissions and automatic locks on drawings in use.",
    mod_multiuser_sub: "Server-based concurrent design and roles",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_ai_title: "AI Assistant",
    mod_ai_desc: "An MCP-based assistant: query and edit design data in plain language.",
    mod_ai_sub: "Query and edit design data in plain language",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_drc_title: "DRC / BOM",
    mod_drc_desc: "Find design errors with 24 DRC rules and export wire and connector BOMs.",
    mod_drc_sub: "24 rule checks and BOM output",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    feat_bridge_label: "VEGAFENCER BRIDGE",
    feat_bridge_title: "Bidirectional interoperability with 3D CAD",
    feat_bridge_desc: "Interoperability with Dassault Systèmes CATIA V5 and Siemens NX keeps data flowing consistently across different design environments.",
    feat_bridge_c1: "Bidirectional exchange of wire lists, bundle info & bundle length",
    feat_bridge_c2: "Accurate reflection of design changes minimizes errors",
    feat_bridge_c3: "Strengthened linkage between physical routing and logical wiring",
    feat_bridge_c4: "Fewer manufacturing/assembly errors, lifecycle data consistency",
    story_tagline: "Vega; the reference for the brightness of stars.",
    story_body1: "VegaFencer is named after Vega, a star in the constellation Lyra. Astronomers have long measured the brightness of other stars against the brightness of Vega.",
    story_body2: "VegaFencer aims to be that reference point for E/E design. From the electrical intent of the schematic to the physical shape of the harness drawing, all design data is connected and verified against a single reference.",
    story_body3: "When the reference holds steady, the direction becomes clear. VegaFencer is the compass that keeps your design from drifting away from that reference.",
    ent_label: "ENTERPRISE READY",
    ent_title: "An environment where the whole team designs together",
    ent_desc: "Real-time collaboration on a Server/Client multi-user architecture, with shared standard libraries and data migration from legacy systems.",
    ent_sub_collab: "Server / Client Multi-user Collaboration",
    ent_c1: "Roles & Settings — project-level permission enforcement",
    ent_c2: "Real-time diagram lock/unlock, offpage wires, shared working time",
    ent_c3: "Pin-level lock on shared connectors — prevents duplicate use",
    ent_c4: "PostgreSQL + ASP.NET Core server — Windows/Linux, Docker",
    ent_sub_library: "Library Symbol Editor",
    ent_sub_library_desc: "Standardize libraries, customize per user, and assign field-level attributes — including advanced modules.",
    ent_sub_migration: "Data Migration",
    ent_sub_migration_desc: "Bring your existing design data as-is. Supports Excel/CSV, Harness Code, DB and more.",
  },

  zh: {
    // Nav
    nav_product: "产品",
    nav_workflow: "工作流",
    nav_ai: "AI",
    nav_gallery: "产品展示",
    nav_integrations: "集成",
    nav_demo: "联系销售",
    skip_link: "跳转到主要内容",

    // Hero
    hero_badge: "现已推出 — VegaFencer Logic v1.0",
    hero_cta_video: '<span class="material-symbols-outlined text-base align-middle mr-1" style="font-size:18px">play_circle</span> 观看视频',

    // Trust

    // Core Modules
    modules_label: "核心模块",
    modules_title: "从设计到验证、协作，在同一个平台上贯通。",
    modules_desc: "从电路设计到电源与规则检查、团队协作和3D\u00a0CAD联动 — 设计全过程紧密相连。",
    hcta1_title: "E/E 设计的新标准，与 VegaFencer 一起开启。",
    hcta1_lead: "通过价格信息与导入咨询，确认适合贵司当前设计环境的 VegaFencer 配置。",
    hcta1_pricing: "查看价格方案",
    hcta1_contact: "产品咨询",
    hcta2_title: "选择最适合团队规模的方案。",
    pl_help: "需要帮助选择方案吗？",
    pl_pro_for: "面向个人设计师和小型团队",
    pl_inc: "包含功能",
    pl_pro_1: "3 个设计模块",
    pl_pro_2: "验证与管理模块",
    pl_pro_3: "AI Assistant",
    pl_ent_for: "面向整个组织 · 服务器部署",
    pl_ent_inc: "Professional 全部功能 +",
    pl_ent_1: "Multiuser Environment",
    pl_ent_2: "权限管理 · 针脚级锁定",
    pl_ent_3: "企业内部 LLM · 数据迁移",
    hcta2_more: "查看方案详情",
    mod_logic_title: "Logic",
    mod_logic_desc: "按引脚定义连接，并即时检查电气错误。",
    mod_logic_sub: "引脚级连接定义与电气检查",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    zoom_int: "放大查看 Integrator 界面",   // key feature screen: opens the lightbox (site.js initShotZoom)
    zoom_hd: "放大查看 Harness 界面",
    mod_integrator_title: "Integrator",
    mod_integrator_desc: "将电路图与3D线束设计同步，并验证拓扑。",
    mod_integrator_sub: "原理图与3D线束设计同步",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_harness_title: "Harness",
    mod_harness_desc: "自动生成线束图纸，并计算导线清单与线束直径。",
    mod_harness_sub: "自动生成线束图纸",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_variant_title: "Variant / Option Configuration",
    mod_variant_desc: "按Variant、Option、Configuration显示所需配置。",
    mod_variant_sub: "按规格与选项显示配置",   // phones only, short line under the name (2026-11-26, wording to be confirmed)

    // Feature: Logic
    feat_logic_label: "VEGAFENCER LOGIC",
    feat_logic_title: "电气设计意图的唯一数据源",
    feat_logic_desc: "Logic的作用是明确定义系统的电气意图（设计意图）。",
    feat_logic_c1: "电气连接定义 — 信号从哪个器件引脚传输到哪里",
    feat_logic_c2: "功能设计表达 — 通过电路图表达系统行为",
    feat_logic_c3: "设计规则和电气约束定义 — 电压、电流、信号类型",
    feat_logic_c4: "单一基准数据角色 — 线束设计的可信来源",

    // Feature: Integrator
    feat_int_label: "VEGAFENCER INTEGRATOR",
    feat_int_title: "逻辑设计与3D线束的同步",
    feat_int_desc: "连接电路图与实际3D几何线束设计，维护两个领域之间的数据一致性。",
    feat_int_c1: "逻辑设计数据集成 — 电路图、网络定义、器件/引脚信息",
    feat_int_c2: "线束生成基础数据 — 线路布线、线束配置、接头",
    feat_int_c3: "设计变更与数据一致性 — 电路图与线束之间的验证",
    feat_int_c4: "基于Configuration的拓扑筛选",

    // Feature: Harness
    feat_harness_label: "VEGAFENCER HARNESS DRAWING",
    feat_harness_title: "自动生成详细线束图纸",
    feat_harness_desc: "基于逻辑连接信息、Integrator拓扑和线束设计数据，生成和管理详细图纸。",
    feat_harness_c1: "线束图纸生成与可视化",
    feat_harness_c2: "插头符号、线束长度、线列表表格",
    feat_harness_c3: "线束直径计算和线路路径追踪",
    feat_harness_c4: "按Variant/Option进行布局筛选",

    // Feature: Variant
    feat_variant_label: "VARIANT / DRC / BOM",
    feat_variant_title: "配置管理与质量验证",
    feat_variant_desc: "通过Variant、Option、Vehicle Configuration图表筛选和24条DRC规则确保设计质量。",
    feat_variant_c1: "按Harness Level的Variant/Option配置",
    feat_variant_c2: "Vehicle Configuration — 线束组合管理",
    feat_variant_c3: "DRC — Connectivity(6), Consistency(13), Naming(5)",
    feat_variant_c4: "BOM Report — Wire list, Connector list",

    // Workflow
    wf_label: "设计工作流",
    wf_title: "从设计到量产，一个流程。",
    wf_desc: "每个阶段的数据自动传递到下一阶段，无需手动转换即可确保一致的设计。",
    wf_step1_title: "电路设计",
    wf_step1_desc: "在Logic中定义电气设计意图<br class=\"wf-br\">并设计功能结构。",
    wf_step2_title: "拓扑集成",
    wf_step2_desc: "Integrator将逻辑设计<br class=\"wf-br\">映射到车辆拓扑。",
    wf_step3_title: "线束图纸",
    wf_step3_desc: "自动生成详细图纸和线列表。",
    wf_step4_title: "验证与输出",
    wf_step4_desc: "通过24条DRC规则验证后<br class=\"wf-br\">输出BOM报告。",

    // AI
    ai_label: "AI 助手",
    ai_title: "用自然语言探索设计",
    ai_desc: "基于MCP<span class=\"ai-mcp\">（Model Context Protocol）</span>的AI助手直接访问设计数据，即时回答复杂查询。",
    ai_c1: "即时查询线路信息 — 线径、颜色、材质、连接路径",
    ai_c2: "按连接器自动分析已连接/未连接的线路",
    ai_c3: "主动检测设计错误并建议修正",
    ai_c4: "OpenAI API集成 — 可替换为内部LLM",
    chat_title: "VegaFencer AI",
    chat_status: "MCP 已连接",
    chat_user1: "请告诉我BA91线路信息。",
    chat_ai1: 'BA91线路线径为 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">0.5mm\u00b2</code>，颜色为 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">绿色(G)</code>，材质为 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">AVSS</code>。',
    chat_ai1_from: "起点",
    chat_ai1_to: "终点",
    chat_user2: '显示连接到UH_BOX的线路，<br>并告诉我哪些线路未连接。',
    chat_ai2: 'UH_BOX已连接线路 <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">12条</code> 已确认。<br>未连接线路 <code class="bg-error/10 px-1.5 py-0.5 rounded text-error font-label text-xs">3条</code><br>— BA95、BA97、BC01。',
    chat_btn_drc: "应用到DRC报告",
    chat_btn_detail: "查看详情",

    // Stats
    stats_label: "影响力",
    stats_lead: "<b class=\"kf-name\">VegaFencer</b> <span class=\"kf-hl\">带来的改变</span>，用数字来见证。",
    stat1: "设计时间<br class=\"kf-br\">缩短",
    stat3: "逻辑-线束<br class=\"kf-br\">一致性",
    stat4: "手动数据<br class=\"kf-br\">转换",
    stat5: "许可费用<br class=\"kf-br\">节省",
    stats_note: "*以 2026 年 ○ 月为准，与 3 款同类 E/E 设计工具的每用户年度许可公开价格平均值相比。",

    // Gallery
    gallery_tagline: "通过真实界面了解全部十个模块。",
    gallery_desc: "涵盖线束设计全过程的界面。点击界面即可放大查看。",
    gallery_prev: "上一组界面", gallery_next: "下一组界面",

    // Integrations
    int_label: "生态系统",
    int_title: "与现有工具无缝连接",
    int_desc: "从Git版本管理到CAD桥接 — 保持团队现有的工作流程。",
    int_git_desc: "版本管理与协作",
    int_dxf_desc: "CAD格式导入",
    int_ai_desc: "LLM集成协议",
    int_jira_desc: "项目管理",
    int_cad_desc: "3D CAD桥接",
    int_available: "可用",
    int_coming: "即将推出",

    // CTA
    cta_badge: "企业级就绪",
    cta_title: '准备好<em>革新</em>您的<br>E/E设计工作流程了吗？',
    cta_subtitle: "<span class=\"cta3-lead1\">申请VegaFencer咨询，体验定制化解决方案。<br class=\"cta3-br\"> </span>我们的专业工程师将分析您的E/E设计流程，<br class=\"cta3-br\"> 提出最佳工作流方案。",
    cta_email_label: "工作邮箱",
    cta_next: "工程师将在 3 个工作日内通过邮件与您联系。",
    cta_placeholder: "请输入工作邮箱",
    cta_submit: '产品咨询 &rarr;',
    cta_success: "谢谢！我们将尽快与您联系。",
    cta_sending: "发送中...",
    cta_error: "发送失败，请重试。",
    cta_business_only: "请输入企业邮箱（不支持Gmail等个人邮箱）",
    consent_label: "我同意收集和使用我的个人信息。（必填）",
    consent_required: "请同意收集和使用个人信息。",

    // Footer
    footer_tagline: "从架构设计到量产。<br>车辆 E/E 架构与线束设计软件。",
    footer_platform: "平台",
    footer_resources: "资源",
    footer_company: "公司",
    footer_gallery: "产品展示",
    footer_workflow: "工作流",
    footer_integrations: "集成",
    footer_about: "关于",
    footer_contact: "联系我们",
    contact_title: "联系我们",
    contact_name: "姓名",
    contact_company: "公司",
    contact_email: "邮箱",
    contact_message: "留言内容",
    contact_submit: "发送",
    contact_success: "谢谢！我们会尽快回复。",
    contact_error: "发送失败，请重试。",
    footer_copy: "&copy; 2026 VegaFencer. All rights reserved.",
    footer_legal: "<a href=\"privacy\">隐私政策</a> &middot; 条款 &middot; 安全",
    ai_tab_chat: "AI Chat — 设计问答",
    ai_tab_agent: "AI Agent — 设计自动化",
    ai_tab_shot: "实际画面",
    agent_title: "VegaFencer Agent",
    agent_status: "设计自动化运行中",
    agent_task: "将导线连接到连接器C29的2号引脚并运行DRC。",
    agent_step1: "搜索导线候选 — 找到3个",
    agent_step2: "确定最优路径 (AVSS 0.5mm²)",
    agent_step3: "执行引脚连接 — UH_BOX 88号引脚",
    agent_step4: "DRC 24条规则验证完成 — 无异常",
    ag_run1: "正在搜索导线候选",
    ag_done1: "导线候选搜索 — 找到3个",
    ag_run2: "正在设置最优路径",
    ag_done2: "最优路径设置完成",
    ag_run3: "正在执行引脚连接",
    ag_done3: "引脚连接完成",
    ag_res3: "UH_BOX 88号引脚",
    chat_ai1_pin: "UH_BOX 18号引脚",
    ag_run4: "正在验证DRC 24条规则",
    ag_done4: "DRC 24条规则验证完成",
    ag_res4: "无异常",
    mod_bridge_title: "3D CAD Bridge",
    mod_bridge_desc: "与CATIA V5、NX双向交换导线清单和线束长度数据。",
    mod_bridge_sub: "与CATIA V5·NX交换数据",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_library_title: "Library / Symbol Editor",
    mod_library_desc: "按用户定制标准化Library，并按字段指定属性。",
    mod_library_sub: "标准库自定义",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_grp1: "设计",
    mod_grp2: "验证 · 管理",
    mod_grp3: "协作 · 联动",
    mod_power_title: "Power Check",
    mod_power_desc: "根据电源、保险丝、负载、接地角色和电流值检查电路的电源容量。",
    mod_power_sub: "电源·保险丝·负载容量检查",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_multiuser_title: "Multiuser Environment",
    mod_multiuser_desc: "在Server/Client环境中协同设计，按用户管理权限，编辑中的图纸自动锁定。",
    mod_multiuser_sub: "基于服务器的协同设计与权限",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_ai_title: "AI Assistant",
    mod_ai_desc: "基于MCP的AI助手，用自然语言查询和修改设计数据。",
    mod_ai_sub: "用自然语言查询·修改设计数据",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_drc_title: "DRC / BOM",
    mod_drc_desc: "用24条DRC规则查找设计错误，并输出导线与连接器BOM。",
    mod_drc_sub: "24条规则检查与BOM输出",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    feat_bridge_label: "VEGAFENCER BRIDGE",
    feat_bridge_title: "与3D CAD的双向互操作性",
    feat_bridge_desc: "支持与达索系统CATIA V5和西门子NX的互操作性，在不同设计环境之间保持数据流一致。",
    feat_bridge_c1: "双向交换导线清单、线束信息和线束长度数据",
    feat_bridge_c2: "准确反映设计变更，最大限度减少错误",
    feat_bridge_c3: "加强物理布线与逻辑布线信息的关联",
    feat_bridge_c4: "减少制造和装配阶段错误，保持生命周期数据一致",
    story_tagline: "Vega；星星亮度的基准。",
    story_body1: "VegaFencer的名字源于天琴座的织女星（Vega）。天文学一直以织女星的亮度为基准，测量其他恒星的亮度。",
    story_body2: "VegaFencer希望成为E/E设计中的那个基准点。从原理图的电气意图到线束图纸的物理形态，所有设计数据都在同一个基准下连接并得到验证。",
    story_body3: "有了坚定不移的基准，方向也随之清晰。VegaFencer是帮助您的设计不偏离这一基准的罗盘。",
    ent_label: "企业级就绪",
    ent_title: "整个团队共同设计的环境",
    ent_desc: "基于服务器/客户端多用户架构，支持实时协作、标准库共享以及现有数据迁移。",
    ent_sub_collab: "服务器/客户端多用户协作",
    ent_c1: "角色与设置 — 项目级权限授予与强制",
    ent_c2: "实时图锁/解锁、跨页导线、联动工作时间共享",
    ent_c3: "共享连接器的引脚级锁定 — 从源头防止重复使用",
    ent_c4: "PostgreSQL + ASP.NET Core 服务器 — 支持 Windows/Linux、Docker",
    ent_sub_library: "Library Symbol Editor",
    ent_sub_library_desc: "标准化库可按用户定制，指定字段级属性，并支持高级模块。",
    ent_sub_migration: "数据迁移",
    ent_sub_migration_desc: "直接迁移现有设计数据。支持Excel/CSV、Harness Code、DB等多种方式。",
  },

/* Japanese: \u2060 (word joiner, invisible) keeps a particle such as は or の on the same line as the English word or number before it. */
  ja: {
    // Nav
    nav_product: "製品",
    nav_workflow: "ワークフロー",
    nav_ai: "AI",
    nav_gallery: "ギャラリー",
    nav_integrations: "統合",
    nav_demo: "導入のご相談",
    skip_link: "メインコンテンツへスキップ",

    // Hero
    hero_badge: "リリース — VegaFencer Logic v1.0",
    hero_cta_video: '<span class="material-symbols-outlined text-base align-middle mr-1" style="font-size:18px">play_circle</span> 動画を見る',

    // Trust

    // Core Modules
    modules_label: "コアモジュール",
    modules_title: "設計から検証、コラボレーションまで、一つのプラットフォームでつながります。",
    modules_desc: "回路設計から電源・ルール検証、協業、3D\u00a0CAD連携まで — 設計全体が連携します。",
    hcta1_title: "E/E 設計の新しい基準を、VegaFencer とともに。",
    hcta1_lead: "料金情報と導入相談を通じて、貴社の現在の設計環境に適した VegaFencer の構成をご確認ください。",
    hcta1_pricing: "料金プランを見る",
    hcta1_contact: "製品のお問い合わせ",
    hcta2_title: "チームの規模に合った最適なプランをお選びください。",
    pl_help: "プラン選びについてご相談されますか？",
    pl_pro_for: "設計者個人と小規模チーム向け",
    pl_inc: "含まれる機能",
    pl_pro_1: "設計モジュール 3 種",
    pl_pro_2: "検証・管理モジュール",
    pl_pro_3: "AI Assistant",
    pl_ent_for: "組織全体・サーバー設置型",
    pl_ent_inc: "Professional の全機能 +",
    pl_ent_1: "Multiuser Environment",
    pl_ent_2: "権限・ピン単位のロック",
    pl_ent_3: "社内 LLM・データ移行",
    hcta2_more: "プランの詳細を見る",
    mod_logic_title: "Logic",
    mod_logic_desc: "ピン単位で接続を定義し、電気的なエラーをその場で検証します。",
    mod_logic_sub: "ピン単位の接続定義と電気的検証",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    zoom_int: "Integrator\u2060の画面を拡大",   // key feature screen: opens the lightbox (site.js initShotZoom)
    zoom_hd: "Harness\u2060の画面を拡大",
    mod_integrator_title: "Integrator",
    mod_integrator_desc: "回路図を3Dバンドル設計と同期し、トポロジーを検証します。",
    mod_integrator_sub: "回路図と3Dバンドル設計の同期",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_harness_title: "Harness",
    mod_harness_desc: "ハーネス図面を自動生成し、ワイヤーリストとバンドル径を計算します。",
    mod_harness_sub: "ハーネス図面の自動生成",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_variant_title: "Variant / Option Configuration",
    mod_variant_desc: "Variant、Option、Configurationごとに必要な構成を表示します。",
    mod_variant_sub: "仕様・オプション別の構成表示",   // phones only, short line under the name (2026-11-26, wording to be confirmed)

    // Feature: Logic
    feat_logic_label: "VEGAFENCER LOGIC",
    feat_logic_title: "電気設計意図のSource of Truth",
    feat_logic_desc: "Logic\u2060の役割はシステムの電気的意図（設計意図）\u2060を明確に定義することにあります。",
    feat_logic_c1: "電気的接続定義 — 信号がどのデバイスピンからどこへ伝達されるか",
    feat_logic_c2: "機能設計表現 — 回路図を通じてシステム動作を表現",
    feat_logic_c3: "設計ルールと電気的制約定義 — 電圧、電流、信号タイプ",
    feat_logic_c4: "単一基準データの役割 — ハーネス設計の信頼できるソース",

    // Feature: Integrator
    feat_int_label: "VEGAFENCER INTEGRATOR",
    feat_int_title: "論理設計と3Dバンドルの同期",
    feat_int_desc: "回路図と実際の3D幾何学的バンドル設計を接続し、2つのドメイン間のデータ一貫性を維持します。",
    feat_int_c1: "論理設計データ統合 — 回路図、ネット定義、デバイス/ピン情報",
    feat_int_c2: "ハーネス生成基礎データ — ワイヤールーティング、バンドル構成、スプライス",
    feat_int_c3: "設計変更とデータ一貫性 — 回路図とハーネス間の検証",
    feat_int_c4: "Configurationベースのトポロジーフィルタリング",

    // Feature: Harness
    feat_harness_label: "VEGAFENCER HARNESS DRAWING",
    feat_harness_title: "詳細ハーネス図面の自動生成",
    feat_harness_desc: "論理的接続情報、Integrator\u2060のトポロジー、ハーネス設計データに基づいて詳細図面を生成・管理します。",
    feat_harness_c1: "ハーネス図面の生成と可視化",
    feat_harness_c2: "プラグシンボル、バンドル長、ワイヤーリストテーブル",
    feat_harness_c3: "バンドル径計算とワイヤー経路追跡",
    feat_harness_c4: "Variant/Optionごとのレイアウトフィルタリング",

    // Feature: Variant
    feat_variant_label: "VARIANT / DRC / BOM",
    feat_variant_title: "構成管理と品質検証",
    feat_variant_desc: "Variant、Option、Vehicle Configurationごとのダイアグラムフィルタリングと24\u2060のDRCルールで設計品質を保証します。",
    feat_variant_c1: "Harness LevelごとのVariant/Option構成",
    feat_variant_c2: "Vehicle Configuration — ハーネス組み合わせ管理",
    feat_variant_c3: "DRC — Connectivity(6), Consistency(13), Naming(5)",
    feat_variant_c4: "BOM Report — Wire list, Connector list",

    // Workflow
    wf_label: "設計ワークフロー",
    wf_title: "設計から量産まで、一つの流れ。",
    wf_desc: "各段階のデータが自動的に次の段階に伝達され、手作業の変換なしで一貫した設計を保証します。",
    wf_step1_title: "回路設計",
    wf_step1_desc: "Logic\u2060で電気的な設計意図を定義し、<br class=\"wf-br\">機能構造を設計します。",
    wf_step2_title: "トポロジー統合",
    wf_step2_desc: "Integrator\u2060が論理設計を<br class=\"wf-br\">車両トポロジーにマッピングします。",
    wf_step3_title: "ハーネス図面",
    wf_step3_desc: "詳細図面とワイヤーリストを<br class=\"wf-br\">自動生成します。",
    wf_step4_title: "検証と出力",
    wf_step4_desc: "24\u2060のDRCルール検証後、<br class=\"wf-br\">BOMレポートを出力します。",

    // AI
    ai_label: "AIアシスタント",
    ai_title: "自然言語で設計を探索する",
    ai_desc: "MCP<span class=\"ai-mcp\">（Model Context Protocol）</span>ベースのAIアシスタントが設計データに直接アクセスし、複雑なクエリにも即座に回答します。",
    ai_c1: "ワイヤー情報の即時照会 — 太さ、色、材質、接続経路",
    ai_c2: "コネクタ別の接続/未接続ワイヤー自動分析",
    ai_c3: "設計エラーの事前検出と修正提案",
    ai_c4: "OpenAI API連携 — 社内LLM\u2060への置換可能",
    chat_title: "VegaFencer AI",
    chat_status: "MCP接続済み",
    chat_user1: "BA91ワイヤーの情報をお願い。",
    chat_ai1: 'BA91ワイヤーは <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">0.5mm\u00b2</code> の太さで、色は <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">緑(G)</code>、<code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">AVSS</code> 材質です。',
    chat_ai1_from: "出発",
    chat_ai1_to: "到着",
    chat_user2: 'UH_BOX\u2060に接続されたワイヤーを表示して、<br>接続されていないワイヤーを教えて。',
    chat_ai2: 'UH_BOX接続ワイヤー <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">12本</code> 確認。<br>未接続ワイヤー <code class="bg-error/10 px-1.5 py-0.5 rounded text-error font-label text-xs">3本</code> 検出<br>— BA95、BA97、BC01。',
    chat_btn_drc: "DRCレポートに反映",
    chat_btn_detail: "詳細を見る",

    // Stats
    stats_label: "インパクト",
    stats_lead: "<b class=\"kf-name\">VegaFencer</b> が<span class=\"kf-hl\">もたらす変化</span>を、数字でご確認ください。",
    stat1: "設計時間の<br class=\"kf-br\">短縮",
    stat3: "ロジック-<br class=\"kf-br\">ハーネス一貫性",
    stat4: "手動データ<br class=\"kf-br\">変換",
    stat5: "ライセンス<br class=\"kf-br\">費用の削減",
    stats_note: "*2026年○月時点、同等クラスの E/E 設計ツール3製品の1ユーザーあたり年間ライセンス公開価格の平均と比較。",

    // Gallery
    gallery_tagline: "10個のモジュールを、実際の画面でご確認いただけます。",
    gallery_desc: "ハーネス設計の全工程の画面です。画面をクリックすると拡大して表示します。",
    gallery_prev: "前の画面", gallery_next: "次の画面",

    // Integrations
    int_label: "エコシステム",
    int_title: "既存ツールとシームレスに連携",
    int_desc: "Gitバージョン管理からCADブリッジまで — チームの既存ワークフローを維持します。",
    int_git_desc: "バージョン管理と協業",
    int_dxf_desc: "CADフォーマットインポート",
    int_ai_desc: "LLM連携プロトコル",
    int_jira_desc: "プロジェクト管理",
    int_cad_desc: "3D CADブリッジ",
    int_available: "利用可能",
    int_coming: "近日公開",

    // CTA
    cta_badge: "エンタープライズ対応",
    cta_title: 'E/E設計ワークフローを<br><em>革新する準備</em>はできていますか？',
    cta_subtitle: "<span class=\"cta3-lead1\">VegaFencerにご相談いただき、最適なソリューションをご体験ください。<br class=\"cta3-br\"> </span>専門エンジニアが貴社のE/E設計プロセスを分析し、<br class=\"cta3-br\"> 最適なワークフローをご提案します。",
    cta_email_label: "業務用メールアドレス",
    cta_next: "担当エンジニアより 3 営業日以内にメールでご連絡します。",
    cta_placeholder: "業務用メールアドレス",
    cta_submit: '製品のお問い合わせ &rarr;',
    cta_success: "ありがとうございます！まもなくご連絡いたします。",
    cta_sending: "送信中...",
    cta_error: "送信に失敗しました。もう一度お試しください。",
    cta_business_only: "業務用メールアドレスを入力してください（Gmail等の個人メール不可）",
    consent_label: "個人情報の収集・利用に同意します。（必須）",
    consent_required: "個人情報の収集・利用に同意してください。",

    // Footer
    footer_tagline: "アーキテクチャ設計から量産まで。<br>車両 E/E アーキテクチャ・ワイヤーハーネス設計ソフトウェア。",
    footer_platform: "プラットフォーム",
    footer_resources: "リソース",
    footer_company: "会社情報",
    footer_gallery: "ギャラリー",
    footer_workflow: "ワークフロー",
    footer_integrations: "統合",
    footer_about: "概要",
    footer_contact: "お問い合わせ",
    contact_title: "お問い合わせ",
    contact_name: "お名前",
    contact_company: "会社名",
    contact_email: "メールアドレス",
    contact_message: "お問い合わせ内容",
    contact_submit: "送信",
    contact_success: "ありがとうございます！折り返しご連絡いたします。",
    contact_error: "送信に失敗しました。もう一度お試しください。",
    footer_copy: "&copy; 2026 VegaFencer. All rights reserved.",
    footer_legal: "<a href=\"privacy\">プライバシー</a> &middot; 利用規約 &middot; セキュリティ",
    ai_tab_chat: "AI Chat — 設計クエリ",
    ai_tab_agent: "AI Agent — 設計自動化",
    ai_tab_shot: "実際の画面",
    agent_title: "VegaFencer Agent",
    agent_status: "設計自動化 実行中",
    agent_task: "コネクタC29\u2060の2番ピンにワイヤを接続してDRC\u2060を実行してください。",
    agent_step1: "ワイヤ接続候補を検索 — 3件発見",
    agent_step2: "最適ルートを決定 (AVSS 0.5mm²)",
    agent_step3: "ピン接続を実行 — UH_BOX 88番ピン",
    agent_step4: "DRC 24ルール検証完了 — 問題なし",
    ag_run1: "ワイヤ接続候補を検索中",
    ag_done1: "ワイヤ接続候補を検索 — 3件発見",
    ag_run2: "最適ルートを設定中",
    ag_done2: "最適ルート設定完了",
    ag_run3: "ピン接続を実行中",
    ag_done3: "ピン接続完了",
    ag_res3: "UH_BOX 88番ピン",
    chat_ai1_pin: "UH_BOX 18番ピン",
    ag_run4: "DRC 24ルールを検証中",
    ag_done4: "DRC 24ルール検証完了",
    ag_res4: "問題なし",
    mod_bridge_title: "3D CAD Bridge",
    mod_bridge_desc: "CATIA V5・NXとワイヤーリスト・バンドル長データを双方向でやり取りします。",
    mod_bridge_sub: "CATIA V5・NX\u2060とのデータ交換",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_library_title: "Library / Symbol Editor",
    mod_library_desc: "標準化されたLibraryをユーザーごとにカスタマイズし、フィールドごとに属性を指定します。",
    mod_library_sub: "標準ライブラリのカスタマイズ",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_grp1: "設計",
    mod_grp2: "検証 · 管理",
    mod_grp3: "コラボレーション · 連携",
    mod_power_title: "Power Check",
    mod_power_desc: "電源・ヒューズ・負荷・グランドの役割と電流値から、回路の電源容量を点検します。",
    mod_power_sub: "電源・ヒューズ・負荷容量のチェック",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_multiuser_title: "Multiuser Environment",
    mod_multiuser_desc: "Server/Client環境で共同設計。ユーザーごとの権限と、編集中の図面の自動ロック。",
    mod_multiuser_sub: "サーバーベースの同時設計と権限",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_ai_title: "AI Assistant",
    mod_ai_desc: "MCPベースのAIアシスタント。自然な言葉で設計データを照会・修正します。",
    mod_ai_sub: "自然言語で設計データを照会・編集",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    mod_drc_title: "DRC / BOM",
    mod_drc_desc: "24のDRCルールで設計エラーを見つけ、ワイヤー・コネクタのBOMを出力します。",
    mod_drc_sub: "24\u2060のルール検証とBOM出力",   // phones only, short line under the name (2026-11-26, wording to be confirmed)
    feat_bridge_label: "VEGAFENCER BRIDGE",
    feat_bridge_title: "3D CAD\u2060との双方向相互運用性",
    feat_bridge_desc: "Dassault Systèmes CATIA V5およびSiemens NX\u2060との相互運用性をサポートし、異なる設計環境間でも一貫したデータフローを維持。",
    feat_bridge_c1: "ワイヤリスト・バンドル情報・バンドル長データの双方向交換",
    feat_bridge_c2: "設計変更の正確な反映でエラーを最小化",
    feat_bridge_c3: "物理ルーティングと論理配線情報の連携強化",
    feat_bridge_c4: "製造・組立段階のエラー削減、ライフサイクルデータの一貫性",
    story_tagline: "Vega；星の明るさの基準。",
    story_body1: "VegaFencer\u2060は、こと座のベガ（織女星）にちなんで名付けられました。天文学では、ベガの明るさを基準にほかの星の明るさを測ってきました。",
    story_body2: "VegaFencer\u2060は、E/E設計におけるその基準点を目指します。回路図の電気的な意図からハーネス図面の物理的な形状まで、すべての設計データがひとつの基準のもとでつながり、検証されます。",
    story_body3: "揺るがない基準があるとき、進むべき方向も明確になります。VegaFencer\u2060は、設計がその基準から外れないよう支えるコンパスです。",
    ent_label: "エンタープライズ対応",
    ent_title: "チーム全体が一緒に設計する環境",
    ent_desc: "Server/Clientマルチユーザーアーキテクチャ上でリアルタイムコラボレーション、標準ライブラリ共有、既存データ移行をサポート。",
    ent_sub_collab: "Server / Client マルチユーザー\u200bコラボレーション",
    ent_c1: "ロール＆設定 — プロジェクト単位の権限付与と強制",
    ent_c2: "Diagram ロック/アンロックと Offpage Wire のリアルタイム共有",
    ent_c3: "Shared Connector\u2060のPinレベルロック — 重複使用を根本的に防止",
    ent_c4: "PostgreSQL + ASP.NET Core サーバー — Windows/Linux、Docker",
    ent_sub_library: "Library Symbol Editor",
    ent_sub_library_desc: "標準化されたライブラリをユーザーごとにカスタマイズし、フィールド別属性を指定。アドバンスドモジュールにも対応。",
    ent_sub_migration: "データ移行",
    ent_sub_migration_desc: "既存の設計データをそのまま移行。Excel/CSV、Harness Code、DBなど多彩なマイグレーションをサポート。",
  },
  /* French (2026-12-23, for France, formal "vous"): \u00a0 is the no-break space French puts before : ; ! ? and inside « ». */
  fr: {
    // Nav
    nav_product: "Produit",
    nav_workflow: "Processus",
    nav_ai: "IA",
    nav_gallery: "Galerie",
    nav_integrations: "Intégrations",
    nav_demo: "Nous contacter",
    skip_link: "Aller au contenu principal",

    // Hero
    hero_badge: "Disponible — VegaFencer Logic v1.0",
    hero_cta_video: '<span class="material-symbols-outlined text-base align-middle mr-1" style="font-size:18px">play_circle</span> Voir la vidéo',

    // Core Modules
    modules_label: "CORE MODULES",
    modules_title: "De la conception à la vérification et à la collaboration, tout est relié sur une seule plateforme.",
    modules_desc: "Schémas électriques, contrôle de l'alimentation et des règles, travail d'équipe et CAO\u00a03D\u00a0: tout est relié.",
    hcta1_title: "Adoptez la nouvelle référence de la conception E/E avec VegaFencer.",
    hcta1_lead: "Consultez nos offres et échangez avec nous pour trouver la configuration VegaFencer adaptée à votre environnement de conception.",
    hcta1_pricing: "Voir les offres",
    hcta1_contact: "Nous interroger",
    hcta2_title: "Choisissez l'offre adaptée<br class=\"pl-br\"> à votre équipe.",
    pl_help: "Besoin d'aide pour choisir une offre\u00a0?",
    pl_pro_for: "Pour les concepteurs individuels et les petites équipes",
    pl_inc: "Inclus",
    pl_pro_1: "3 modules de conception",
    pl_pro_2: "Modules de vérification et de gestion",
    pl_pro_3: "AI Assistant",
    pl_ent_for: "Pour toute l'organisation, serveur sur site",
    pl_ent_inc: "Tout Professional, plus",
    pl_ent_1: "Multiuser Environment",
    pl_ent_2: "Droits d'accès et verrouillage par broche",
    pl_ent_3: "LLM interne et migration de données",
    hcta2_more: "Voir le détail des offres",
    mod_logic_title: "Logic",
    mod_logic_desc: "Définissez les connexions broche par broche et détectez aussitôt les erreurs électriques.",
    mod_logic_sub: "Connexions et contrôles par broche",   // phones only, short line under the name
    zoom_int: "Agrandir l'écran Integrator",   // key feature screen: opens the lightbox (site.js initShotZoom)
    zoom_hd: "Agrandir l'écran Harness",
    mod_integrator_title: "Integrator",
    mod_integrator_desc: "Synchronisez les schémas avec les torons 3D et vérifiez la topologie.",
    mod_integrator_sub: "Schémas et torons 3D synchronisés",   // phones only, short line under the name
    mod_harness_title: "Harness",
    mod_harness_desc: "Générez automatiquement les plans de faisceaux, avec listes de fils et diamètres de torons.",
    mod_harness_sub: "Plans de faisceaux automatiques",   // phones only, short line under the name
    mod_variant_title: "Variant / Option Configuration",
    mod_variant_desc: "Affichez uniquement la version voulue, par variante, option et configuration.",
    mod_variant_sub: "Configurations par variante et option",   // phones only, short line under the name

    // Feature: Logic
    feat_logic_label: "VEGAFENCER LOGIC",
    feat_logic_title: "La source de vérité de l'intention électrique",
    feat_logic_desc: "Logic a pour rôle de définir clairement l'intention de conception électrique du système.",
    feat_logic_c1: "Définition des connexions électriques — de quelle broche d'équipement part chaque signal, et vers où",
    feat_logic_c2: "Représentation fonctionnelle — le comportement du système exprimé par les schémas",
    feat_logic_c3: "Règles de conception et contraintes électriques — tension, courant, types de signaux",
    feat_logic_c4: "Données de référence uniques — une source fiable pour la conception des faisceaux",

    // Feature: Integrator
    feat_int_label: "VEGAFENCER INTEGRATOR",
    feat_int_title: "Synchroniser la conception logique et les torons 3D",
    feat_int_desc: "Reliez les schémas à la géométrie 3D réelle des torons pour garder des données cohérentes entre les deux domaines.",
    feat_int_c1: "Intégration des données logiques — schémas, définition des nets, équipements et broches",
    feat_int_c2: "Données de base du faisceau — cheminement des fils, composition des torons, épissures",
    feat_int_c3: "Modifications et cohérence des données — vérification entre schémas et faisceaux",
    feat_int_c4: "Filtrage de la topologie par configuration",

    // Feature: Harness
    feat_harness_label: "VEGAFENCER HARNESS DRAWING",
    feat_harness_title: "Génération automatique des plans détaillés de faisceaux",
    feat_harness_desc: "Générez et gérez des plans détaillés à partir des connexions logiques, de la topologie Integrator et des données de faisceau.",
    feat_harness_c1: "Génération et visualisation des plans de faisceaux",
    feat_harness_c2: "Symboles de connecteurs, longueurs de torons, tableaux de fils",
    feat_harness_c3: "Calcul du diamètre des torons et suivi du trajet des fils",
    feat_harness_c4: "Filtrage du plan par variante et option",

    // Feature: Variant
    feat_variant_label: "VARIANT / DRC / BOM",
    feat_variant_title: "Gestion des configurations et contrôle qualité",
    feat_variant_desc: "Assurez la qualité de la conception grâce au filtrage des schémas par variante, option et configuration véhicule, et à 24 règles DRC.",
    feat_variant_c1: "Variantes et options définies par niveau de faisceau",
    feat_variant_c2: "Vehicle Configuration — gestion des combinaisons de faisceaux",
    feat_variant_c3: "DRC — Connectivity (6), Consistency (13), Naming (5)",
    feat_variant_c4: "Rapport BOM — liste de fils, liste de connecteurs",

    // Workflow
    wf_label: "DESIGN WORKFLOW",
    wf_title: "De la conception à la production, un seul flux.",
    wf_desc: "Les données de chaque étape passent automatiquement à la suivante\u00a0: la conception reste cohérente, sans conversion manuelle.",
    wf_step1_title: "Conception des circuits",
    wf_step1_desc: "Intention électrique et structure <br class=\"wf-br\">fonctionnelle définies dans Logic.",
    wf_step2_title: "Intégration topologique",
    wf_step2_desc: "Integrator applique le schéma logique <br class=\"wf-br\">à la topologie du véhicule.",
    wf_step3_title: "Plan de faisceau",
    wf_step3_desc: "Plans détaillés et listes de fils <br class=\"wf-br\">générés automatiquement.",
    wf_step4_title: "Vérification et sortie",
    wf_step4_desc: "Contrôle de 24 règles DRC, <br class=\"wf-br\">puis édition du rapport BOM.",

    // AI
    ai_label: "AI ASSISTANT",
    ai_title: "Explorez vos conceptions en langage naturel",
    ai_desc: "Un assistant IA fondé sur MCP<span class=\"ai-mcp\"> (Model Context Protocol)</span> accède aux données de conception et répond aussitôt, même aux requêtes complexes.",
    ai_c1: "Informations sur les fils en un instant — section, couleur, matériau, trajet",
    ai_c2: "Analyse automatique des fils connectés et non connectés par connecteur",
    ai_c3: "Détection anticipée des erreurs et propositions de correction",
    ai_c4: "Intégration de l'API OpenAI — remplaçable par un LLM interne",
    chat_title: "VegaFencer AI",
    chat_status: "MCP connecté",
    chat_user1: "Affiche les informations du fil BA91.",
    chat_ai1: 'Le fil BA91 a une section de <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">0.5mm\u00b2</code>, sa couleur est <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">Green(G)</code> et son matériau <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">AVSS</code>.',
    chat_ai1_from: "De",
    chat_ai1_to: "Vers",
    chat_user2: 'Affiche les fils reliés à UH_BOX<br>et indique ceux qui ne sont pas connectés.',
    chat_ai2: 'Fils connectés à UH_BOX\u00a0: <code class="bg-primary-container/10 px-1.5 py-0.5 rounded text-primary-container font-label text-xs">12</code> confirmés.<br>Fils non connectés\u00a0: <code class="bg-error/10 px-1.5 py-0.5 rounded text-error font-label text-xs">3</code> trouvés<br>— BA95, BA97, BC01.',
    chat_btn_drc: "Ajouter au rapport DRC",
    chat_btn_detail: "Voir le détail",

    // Stats
    stats_label: "IMPACT",
    stats_lead: "La <span class=\"kf-hl\">différence</span> <b class=\"kf-name\">VegaFencer</b>, en chiffres.",
    stat1: "Temps d'étude<br class=\"kf-br\"> en moins",
    stat3: "Cohérence<br class=\"kf-br\"> des données",
    stat4: "Conversion<br class=\"kf-br\"> manuelle",
    stat5: "Coût annuel<br class=\"kf-br\"> de licence",
    stats_note: "*Par rapport au prix public annuel moyen par utilisateur de trois outils de conception E/E comparables, en ○ 2026.",

    // Gallery
    gallery_tagline: "Découvrez les dix modules sur leurs écrans réels.",
    gallery_desc: "Les écrans de tout le processus de conception des faisceaux. Cliquez sur un écran pour l'agrandir.",
    gallery_prev: "Écrans précédents", gallery_next: "Écrans suivants",

    // Integrations
    int_label: "ECOSYSTEM",
    int_title: "Relié sans rupture à vos outils existants",
    int_desc: "De la gestion de versions Git aux passerelles CAO, conservez les méthodes de travail de votre équipe.",
    int_git_desc: "Gestion de versions et collaboration",
    int_dxf_desc: "Import de formats CAO",
    int_ai_desc: "Protocole d'intégration LLM",
    int_jira_desc: "Gestion de projet",
    int_cad_desc: "Passerelle CAO 3D",
    int_available: "Disponible",
    int_coming: "Bientôt disponible",

    // CTA
    cta_badge: "Enterprise Ready",
    cta_title: 'Prêts à <em>transformer</em> votre<br>conception E/E\u00a0?',
    cta_subtitle: "<span class=\"cta3-lead1\">Demandez un échange avec notre équipe et découvrez une solution sur mesure.<br class=\"cta3-br\"> </span>Nos ingénieurs analysent votre processus de conception E/E<br class=\"cta3-br\"> et vous proposent le flux de travail optimal.",
    cta_email_label: "E-mail professionnel",
    cta_next: "Un ingénieur vous répondra par e-mail sous 3 jours ouvrés.",
    cta_placeholder: "Votre e-mail professionnel",
    cta_submit: 'Nous interroger &rarr;',
    cta_success: "Merci\u00a0! Nous vous contacterons rapidement.",
    cta_sending: "Envoi en cours...",
    cta_error: "L'envoi a échoué. Veuillez réessayer.",
    cta_business_only: "Veuillez saisir un e-mail professionnel. (Pas d'adresse personnelle de type Gmail)",
    consent_label: "J'accepte la collecte et l'utilisation de mes données personnelles. (Obligatoire)",
    consent_required: "Veuillez accepter la collecte et l'utilisation de vos données personnelles.",

    // Footer
    footer_tagline: "De l'architecture à la production en série.<br>Logiciel de conception d'architectures E/E et de faisceaux électriques automobiles.",
    footer_platform: "Plateforme",
    footer_resources: "Ressources",
    footer_company: "Entreprise",
    footer_gallery: "Galerie",
    footer_workflow: "Processus",
    footer_integrations: "Intégrations",
    footer_about: "À propos",
    footer_contact: "Contact",
    contact_title: "Nous contacter",
    contact_name: "Nom",
    contact_company: "Entreprise",
    contact_email: "E-mail",
    contact_message: "Message",
    contact_submit: "Envoyer",
    contact_success: "Merci\u00a0! Nous vous répondrons rapidement.",
    contact_error: "L'envoi a échoué. Veuillez réessayer.",
    footer_copy: "&copy; 2026 VegaFencer. Tous droits réservés.",
    footer_legal: "<a href=\"privacy\">Confidentialité</a> &middot; Conditions &middot; Sécurité",
    ai_tab_chat: "AI Chat — Questions",
    ai_tab_agent: "AI Agent — Automatisation",
    ai_tab_shot: "Capture d'écran",
    agent_title: "VegaFencer Agent",
    agent_status: "Automatisation en cours",
    agent_task: "Connecte un fil à la broche 2 du connecteur C29 et lance le DRC.",
    agent_step1: "Recherche de fils candidats — 3 trouvés",
    agent_step2: "Trajet optimal sélectionné (AVSS 0.5mm²)",
    agent_step3: "Connexion de la broche — UH_BOX, broche 88",
    agent_step4: "24 règles DRC vérifiées — aucun problème",
    ag_run1: "Recherche de fils candidats",
    ag_done1: "Fils candidats trouvés — 3",
    ag_run2: "Définition du trajet optimal",
    ag_done2: "Trajet optimal défini",
    ag_run3: "Connexion de la broche",
    ag_done3: "Broche connectée",
    ag_res3: "UH_BOX, broche 88",
    chat_ai1_pin: "UH_BOX, broche 18",
    ag_run4: "Contrôle des 24 règles DRC",
    ag_done4: "24 règles DRC contrôlées",
    ag_res4: "Aucun problème",
    mod_bridge_title: "3D CAD Bridge",
    mod_bridge_desc: "Échangez listes de fils et longueurs de torons dans les deux sens avec CATIA V5 et NX.",
    mod_bridge_sub: "Échanges avec CATIA V5 et NX",   // phones only, short line under the name
    mod_library_title: "Library / Symbol Editor",
    mod_library_desc: "Adaptez la bibliothèque standard à chaque utilisateur et définissez les propriétés champ par champ.",
    mod_library_sub: "Bibliothèques personnalisables",   // phones only, short line under the name
    mod_grp1: "Conception",
    mod_grp2: "Vérification · Gestion",
    mod_grp3: "Collaboration · Intégration",
    mod_power_title: "Power Check",
    mod_power_desc: "Contrôlez la capacité électrique du circuit d'après les rôles (source, fusible, charge, masse) et les courants.",
    mod_power_sub: "Alimentation, fusibles et charges",   // phones only, short line under the name
    mod_multiuser_title: "Multiuser Environment",
    mod_multiuser_desc: "Concevez ensemble en mode Server/Client, avec droits par utilisateur et verrouillage automatique des plans ouverts.",
    mod_multiuser_sub: "Conception simultanée et droits",   // phones only, short line under the name
    mod_ai_title: "AI Assistant",
    mod_ai_desc: "Un assistant fondé sur MCP\u00a0: consultez et modifiez les données de conception en langage naturel.",
    mod_ai_sub: "Vos données en langage naturel",   // phones only, short line under the name
    mod_drc_title: "DRC / BOM",
    mod_drc_desc: "Repérez les erreurs de conception avec 24 règles DRC et exportez la BOM des fils et connecteurs.",
    mod_drc_sub: "24 règles de contrôle et export BOM",   // phones only, short line under the name
    feat_bridge_label: "VEGAFENCER BRIDGE",
    feat_bridge_title: "Interopérabilité bidirectionnelle avec la CAO 3D",
    feat_bridge_desc: "L'interopérabilité avec CATIA V5 de Dassault Systèmes et Siemens NX assure la cohérence des données entre des environnements de conception différents.",
    feat_bridge_c1: "Échange bidirectionnel des listes de fils, des torons et de leurs longueurs",
    feat_bridge_c2: "Moins d'erreurs grâce au report exact des modifications",
    feat_bridge_c3: "Lien renforcé entre cheminement physique et câblage logique",
    feat_bridge_c4: "Moins d'erreurs en fabrication, données cohérentes sur tout le cycle de vie",
    story_tagline: "Véga, la référence de l'éclat des étoiles.",
    story_body1: "VegaFencer tire son nom de Véga, une étoile de la constellation de la Lyre. Les astronomes ont longtemps mesuré l'éclat des autres étoiles par rapport à celui de Véga.",
    story_body2: "VegaFencer veut être ce point de référence pour la conception E/E. De l'intention électrique du schéma à la forme physique du plan de faisceau, toutes les données de conception sont reliées et vérifiées selon une seule et même référence.",
    story_body3: "Quand la référence est stable, la direction devient claire. VegaFencer est la boussole qui empêche votre conception de s'en écarter.",
    ent_label: "ENTERPRISE READY",
    ent_title: "Un environnement où toute l'équipe conçoit ensemble",
    ent_desc: "Collaboration en temps réel sur une architecture multi-utilisateur Server/Client, avec bibliothèques standard partagées et migration des données de vos anciens systèmes.",
    ent_sub_collab: "Collaboration multi-utilisateur Server / Client",
    ent_c1: "Rôles et paramètres — droits d'accès imposés au niveau du projet",
    ent_c2: "Verrouillage des schémas en temps réel, fils inter-folios, temps de travail partagé",
    ent_c3: "Verrouillage par broche des connecteurs partagés — aucune double utilisation",
    ent_c4: "Serveur PostgreSQL + ASP.NET Core — Windows/Linux, Docker",
    ent_sub_library: "Library Symbol Editor",
    ent_sub_library_desc: "Standardisez les bibliothèques, adaptez-les à chaque utilisateur et définissez les attributs champ par champ, modules avancés compris.",
    ent_sub_migration: "Data Migration",
    ent_sub_migration_desc: "Reprenez vos données de conception telles quelles. Excel/CSV, Harness Code, bases de données, etc.",
  },
};

/* Keys for the separate pages (product / gallery / pricing) and the new menu. */
Object.assign(i18n.ko, {
  menu_modules: "모듈", menu_platform: "플랫폼",
  form_fallback: "아래 주소로 직접 메일을 보내주셔도 됩니다:",
  nav_resources: "자료실", nav_contact: "문의",
  res_title: "자료실", res_desc: "VegaFencer의 실제 제품 화면과 구동 영상, 문서를 모아 두었습니다.",
  sub_screens: "제품 화면", sub_videos: "구동 영상",
  ct_type_purchase: "구매 상담", ct_type_support: "기술 지원", ct_type_partner: "협력 제안", ct_type_other: "기타",
  ct_phone_n: "전화번호", ct_send: "보내기",
  ct_info: "연락처", ct_email: "이메일", ct_tel: "전화", ct_address: "주소",
  ct_company: "회사 정보", ct_name: "상호", ct_ceo: "대표자", ct_bizno: "사업자등록번호", ct_ecom: "통신판매업 신고번호", ct_tbd: "준비 중",
  ct_email_hint: "업무용 이메일을 입력해 주세요. Gmail 등 개인 이메일은 사용할 수 없습니다.",
  ct_copy: "이메일 주소 복사", ct_copied: "복사했습니다",
  ct_prog: "진행 단계", ct_p1: "문의 종류", ct_p2: "연락처", ct_p3: "문의 내용", ct_q1: "어떤 문의인가요?", ct_q2: "연락받으실 곳을 알려 주세요", ct_q3: "문의 내용을 남겨 주세요", ct_td_purchase: "구성과 도입 조건 상담", ct_td_support: "사용 중 문제와 설정 문의", ct_td_partner: "제휴와 연동 협력", ct_td_other: "그 밖의 문의", ct_btn_prev: "이전", ct_btn_next: "다음", ct_optional: "(선택)", ct_required: "* 표시는 필수 입력 항목입니다.",
  ct_tagline: "구매, 기술 지원, 협력 등 무엇이든 문의해 주세요.", ct_lead: "남겨 주신 내용은 담당 엔지니어가 확인하고 회신드립니다.",
  ct_next: "문의 과정", ct_s1: "문의 접수", ct_s1d: "남겨 주신 내용을 담당 엔지니어가 확인합니다.", ct_s2: "담당 엔지니어 회신", ct_s2d: "영업일 기준 3일 안에 메일로 연락드립니다.", ct_s3: "환경 분석과 구성 제안", ct_s3d: "귀사의 E/E 설계 환경을 분석해 알맞은 구성을 제안합니다.",
  nav_pricing: "구매",
  sub_modules: "핵심 모듈", sub_workflow: "워크플로우", sub_ai: "AI 어시스턴트", sub_integrations: "CAD 연동", sub_team: "팀 협업",
  video_title: "구동 영상", video_soon: "제품 구동 영상을 준비하고 있습니다.",
  pricing_label: "PRICING", pricing_title: "요금제", pricing_desc: "요금제는 곧 공개됩니다. 지금은 문의해 주시면 조건에 맞춰 안내해 드립니다.",
  plan_tbd: "준비 중", plan_price_ask: "가격 문의", plan_contact: "구매 문의"
});
Object.assign(i18n.en, {
  menu_modules: "Modules", menu_platform: "Platform",
  form_fallback: "You can also email us directly:",
  nav_resources: "Resources", nav_contact: "Contact",
  res_title: "Resources", res_desc: "Product screens, videos and documents for VegaFencer, in one place.",
  sub_screens: "Product screens", sub_videos: "Videos",
  ct_type_purchase: "Purchasing", ct_type_support: "Technical support", ct_type_partner: "Partnership", ct_type_other: "Other",
  ct_phone_n: "Phone", ct_send: "Send",
  ct_info: "Contact details", ct_email: "Email", ct_tel: "Phone", ct_address: "Address",
  ct_company: "Company information", ct_name: "Company name", ct_ceo: "Representative", ct_bizno: "Business registration no.", ct_ecom: "E-commerce registration no.", ct_tbd: "Coming soon",
  ct_email_hint: "Please use a business email. Personal email such as Gmail is not accepted.",
  ct_copy: "Copy email address", ct_copied: "Copied",
  ct_prog: "Progress", ct_p1: "Type", ct_p2: "Contact", ct_p3: "Message", ct_q1: "What is your inquiry about?", ct_q2: "How can we reach you?", ct_q3: "Leave your message", ct_td_purchase: "Configuration and adoption terms", ct_td_support: "Problems and settings in use", ct_td_partner: "Partnership and integration", ct_td_other: "Anything else", ct_btn_prev: "Back", ct_btn_next: "Next", ct_optional: "(optional)", ct_required: "* Required fields",
  ct_tagline: "Questions about purchasing, technical support, partnerships or anything else — we're here to help.", ct_lead: "An engineer in charge will review your message and reply.",
  ct_next: "Inquiry process", ct_s1: "Inquiry received", ct_s1d: "An engineer in charge reviews your message.", ct_s2: "Reply from an engineer", ct_s2d: "An engineer will reply by email within 3 business days.", ct_s3: "Environment analysis and proposal", ct_s3d: "We analyze your E/E design environment and propose a suitable configuration.",
  nav_pricing: "Pricing",
  sub_modules: "Core Modules", sub_workflow: "Workflow", sub_ai: "AI Assistant", sub_integrations: "Integrations", sub_team: "Collaboration",
  video_title: "Product videos", video_soon: "Product videos are on the way.",
  pricing_label: "PRICING", pricing_title: "Plans & pricing", pricing_desc: "Pricing will be published soon. Contact us and we will tailor an offer to your needs.",
  plan_tbd: "Coming soon", plan_price_ask: "Contact for pricing", plan_contact: "Contact sales"
});
Object.assign(i18n.zh, {
  menu_modules: "模块", menu_platform: "平台",
  form_fallback: "您也可以直接发送邮件至：",
  nav_resources: "资源中心", nav_contact: "联系我们",
  res_title: "资源中心", res_desc: "汇集 VegaFencer 的产品界面、演示视频和文档。",
  sub_screens: "产品界面", sub_videos: "演示视频",
  ct_type_purchase: "购买咨询", ct_type_support: "技术支持", ct_type_partner: "合作洽谈", ct_type_other: "其他",
  ct_phone_n: "电话", ct_send: "发送",
  ct_info: "联系方式", ct_email: "邮箱", ct_tel: "电话", ct_address: "地址",
  ct_company: "公司信息", ct_name: "公司名称", ct_ceo: "代表人", ct_bizno: "营业执照号", ct_ecom: "电子商务备案号", ct_tbd: "准备中",
  ct_email_hint: "请填写企业邮箱，不支持 Gmail 等个人邮箱。",
  ct_copy: "复制邮箱地址", ct_copied: "已复制",
  ct_prog: "进度", ct_p1: "咨询类型", ct_p2: "联系方式", ct_p3: "咨询内容", ct_q1: "您想咨询什么？", ct_q2: "请告诉我们如何联系您", ct_q3: "请留下您的咨询内容", ct_td_purchase: "配置与导入条件咨询", ct_td_support: "使用中的问题与设置咨询", ct_td_partner: "合作与对接", ct_td_other: "其他咨询", ct_btn_prev: "上一步", ct_btn_next: "下一步", ct_optional: "（选填）", ct_required: "* 为必填项",
  ct_tagline: "关于购买、技术支持、合作或其他任何问题，欢迎咨询。", ct_lead: "负责的工程师会查看您留下的内容并回复您。",
  ct_next: "咨询流程", ct_s1: "收到咨询", ct_s1d: "负责的工程师会查看您留下的内容。", ct_s2: "工程师回复", ct_s2d: "工程师将在 3 个工作日内通过邮件与您联系。", ct_s3: "环境分析与方案建议", ct_s3d: "我们将分析贵公司的 E/E 设计环境，并提出合适的配置方案。",
  nav_pricing: "购买",
  sub_modules: "核心模块", sub_workflow: "工作流程", sub_ai: "AI 助手", sub_integrations: "集成", sub_team: "团队协作",
  video_title: "产品演示视频", video_soon: "产品演示视频正在准备中。",
  pricing_label: "PRICING", pricing_title: "价格方案", pricing_desc: "价格方案即将公布。欢迎联系我们，我们将根据您的需求提供方案。",
  plan_tbd: "即将推出", plan_price_ask: "价格咨询", plan_contact: "购买咨询"
});
Object.assign(i18n.ja, {
  menu_modules: "モジュール", menu_platform: "プラットフォーム",
  form_fallback: "下記アドレスへ直接メールでもお問い合わせいただけます：",
  nav_resources: "リソース", nav_contact: "お問い合わせ",
  res_title: "リソース", res_desc: "VegaFencer\u2060の実際の製品画面、動画、ドキュメントをまとめています。",
  sub_screens: "製品画面", sub_videos: "動画",
  ct_type_purchase: "購入のご相談", ct_type_support: "技術サポート", ct_type_partner: "協業のご提案", ct_type_other: "その他",
  ct_phone_n: "電話番号", ct_send: "送信",
  ct_info: "連絡先", ct_email: "メール", ct_tel: "電話", ct_address: "所在地",
  ct_company: "会社情報", ct_name: "商号", ct_ceo: "代表者", ct_bizno: "事業者登録番号", ct_ecom: "通信販売業届出番号", ct_tbd: "準備中",
  ct_email_hint: "業務用メールアドレスをご入力ください。Gmailなどの個人メールはご利用いただけません。",
  ct_copy: "メールアドレスをコピー", ct_copied: "コピーしました",
  ct_prog: "進行状況", ct_p1: "種類", ct_p2: "連絡先", ct_p3: "お問い合わせ内容", ct_q1: "どのようなお問い合わせですか？", ct_q2: "ご連絡先をお知らせください", ct_q3: "お問い合わせ内容をご記入ください", ct_td_purchase: "構成・導入条件のご相談", ct_td_support: "ご利用中の問題・設定のお問い合わせ", ct_td_partner: "提携・連携のご提案", ct_td_other: "その他のお問い合わせ", ct_btn_prev: "戻る", ct_btn_next: "次へ", ct_optional: "（任意）", ct_required: "* は必須項目です",
  ct_tagline: "購入、技術サポート、協業など、お気軽にお問い合わせください。", ct_lead: "ご記入いただいた内容は担当エンジニアが確認し、ご返信します。",
  ct_next: "お問い合わせの流れ", ct_s1: "お問い合わせの受付", ct_s1d: "ご記入いただいた内容を担当エンジニアが確認します。", ct_s2: "担当エンジニアから返信", ct_s2d: "担当エンジニアより 3 営業日以内にメールでご連絡します。", ct_s3: "環境の分析と構成のご提案", ct_s3d: "貴社のE/E設計環境を分析し、最適な構成をご提案します。",
  nav_pricing: "購入",
  sub_modules: "コアモジュール", sub_workflow: "ワークフロー", sub_ai: "AIアシスタント", sub_integrations: "連携", sub_team: "コラボレーション",
  video_title: "製品動画", video_soon: "製品動画は現在準備中です。",
  pricing_label: "PRICING", pricing_title: "料金プラン", pricing_desc: "料金プランは近日公開予定です。お問い合わせいただければ、ご要件に合わせてご案内します。",
  plan_tbd: "準備中", plan_price_ask: "価格はお問い合わせ", plan_contact: "購入のお問い合わせ"
});
Object.assign(i18n.fr, {
  menu_modules: "Modules", menu_platform: "Plateforme",
  form_fallback: "Vous pouvez aussi nous écrire directement\u00a0:",
  nav_resources: "Ressources", nav_contact: "Contact",
  res_title: "Ressources", res_desc: "Écrans, vidéos et documents VegaFencer réunis au même endroit.",
  sub_screens: "Écrans du produit", sub_videos: "Vidéos",
  ct_type_purchase: "Achat", ct_type_support: "Support technique", ct_type_partner: "Partenariat", ct_type_other: "Autre",
  ct_phone_n: "Téléphone", ct_send: "Envoyer",
  ct_info: "Coordonnées", ct_email: "E-mail", ct_tel: "Téléphone", ct_address: "Adresse",
  ct_company: "Informations sur l'entreprise", ct_name: "Raison sociale", ct_ceo: "Représentant", ct_bizno: "N° d'enregistrement de l'entreprise", ct_ecom: "N° de déclaration de vente en ligne", ct_tbd: "À venir",
  ct_email_hint: "Veuillez utiliser un e-mail professionnel. Les adresses personnelles (Gmail, etc.) ne sont pas acceptées.",
  ct_copy: "Copier l'adresse e-mail", ct_copied: "Copié",
  ct_prog: "Progression", ct_p1: "Type", ct_p2: "Coordonnées", ct_p3: "Message", ct_q1: "Quel est l'objet de votre demande\u00a0?", ct_q2: "Comment pouvons-nous vous joindre\u00a0?", ct_q3: "Laissez-nous votre message", ct_td_purchase: "Configuration et conditions d'achat", ct_td_support: "Problèmes d'utilisation et réglages", ct_td_partner: "Partenariat et intégration", ct_td_other: "Toute autre demande", ct_btn_prev: "Retour", ct_btn_next: "Suivant", ct_optional: "(facultatif)", ct_required: "* Champs obligatoires",
  ct_tagline: "Achat, support technique, partenariat ou autre question\u00a0: écrivez-nous.", ct_lead: "Un ingénieur étudiera votre message et vous répondra.",
  ct_next: "Déroulement", ct_s1: "Réception de la demande", ct_s1d: "Un ingénieur prend connaissance de votre message.", ct_s2: "Réponse d'un ingénieur", ct_s2d: "Un ingénieur vous répond par e-mail sous 3 jours ouvrés.", ct_s3: "Analyse et proposition", ct_s3d: "Nous analysons votre environnement de conception E/E et vous proposons une configuration adaptée.",
  nav_pricing: "Tarifs",
  sub_modules: "Modules principaux", sub_workflow: "Processus", sub_ai: "Assistant IA", sub_integrations: "Intégrations", sub_team: "Collaboration",
  video_title: "Vidéos du produit", video_soon: "Les vidéos du produit arrivent bientôt.",
  pricing_label: "PRICING", pricing_title: "Offres et tarifs", pricing_desc: "Les tarifs seront bientôt publiés. Contactez-nous pour une proposition adaptée à vos besoins.",
  plan_tbd: "À venir", plan_price_ask: "Tarif sur demande", plan_contact: "Nous contacter"
});

/* Product page, Logic section (from the 2026-11 product deck). The home page keeps its own feat_logic_* text. */
Object.assign(i18n.ko, {
  ui_title: "세 가지의 모듈, 한 가지의 화면 구성",
  ui_desc: "VegaFencer의 Logic, Integrator, Harness 모듈은 E/E 엔지니어에게 최적화된 화면구성을 제공합니다.<br>화면에 마우스를 올려 각 영역을 직접 살펴보세요.",
  lg_label: "VEGAFENCER LOGIC",
  lg_title: "전기적 설계 의도의 Source of Truth",
  lg_lead: "Logic은 시스템의 구성 요소들이 서로 어떤 관계로 연결되어야 하는지를 정의합니다. <br>하네스 설계의 기준이 되는 전기적 의도를 한곳에서 관리합니다.",
  lg_r1_t: "전기적 연결 정의",
  lg_r2_t: "기능 설계 표현",
  lg_r3_t: "설계 규칙과 전기적 제약",
  lg_r4_t: "단일 기준 데이터",
  lg_a1_t: "리본 메뉴", lg_a1_d: "생성·편집·검사·설정 명령의 탭별 구성",
  lg_a2_t: "프로젝트 / 심볼 트리", lg_a2_d: "다이어그램과 라이브러리 심볼 관리",
  lg_a3_t: "오브젝트 / 공유 트리", lg_a3_d: "오브젝트 검색과 공유 오브젝트 관리",
  lg_a4_t: "에디터", lg_a4_d: "다이어그램 작성 및 연결 편집",
  lg_a5_t: "메시지", lg_a5_d: "DRC·찾기 결과와 AI 대화",
  lg_a6_t: "속성 창", lg_a6_d: "파트 번호·공급사 등 속성 편집",
  in_title: "논리 설계와 3D 번들의 동기화",
  in_lead: "Integrator는 회로도의 논리적 연결을 실제 차량의 번들 경로와 연결합니다. <br>두 설계 사이의 데이터 일관성을 유지하고, 변경 사항을 서로 반영합니다.",
  in_r1_t: "논리 설계 데이터 통합",
  in_r2_t: "와이어 라우팅과 번들 구성",
  in_r3_t: "번들 직경과 길이 산출",
  in_r4_t: "회로도와 하네스 간 일관성 검증",
  hd_title: "상세 하네스 도면 자동 생성",
  hd_lead: "Harness는 Logic과 Integrator의 데이터로 상세\u00a0도면을 만듭니다. <br>플러그 심볼, 번들 길이, 와이어 리스트를 한 장의 도면에 정리합니다.",
  hd_r1_t: "하네스 도면 생성과 시각화",
  hd_r2_t: "플러그 심볼과 와이어 리스트 테이블",
  hd_r3_t: "번들 직경 계산과 와이어 경로 추적",
  hd_r4_t: "Variant·Option별 레이아웃 필터링",
});
Object.assign(i18n.en, {
  ui_title: "Three modules, one screen layout",
  ui_desc: "The VegaFencer Logic, Integrator and Harness modules offer a screen layout built for E/E engineers.<br>Hover over the screen to explore each area.",
  lg_label: "VEGAFENCER LOGIC",
  lg_title: "The Source of Truth for electrical design intent",
  lg_lead: "Logic defines how the components of a system must relate to one another. <br>It keeps the electrical intent that harness design builds on in one place.",
  lg_r1_t: "Define electrical connectivity",
  lg_r2_t: "Represent functional design",
  lg_r3_t: "Design rules and electrical constraints",
  lg_r4_t: "Single source of truth",
  lg_a1_t: "Ribbon menus", lg_a1_d: "Commands grouped by tab",
  lg_a2_t: "Project / symbol tree", lg_a2_d: "Diagrams and library symbols",
  lg_a3_t: "Object / shared tree", lg_a3_d: "Find objects and manage shared ones",
  lg_a4_t: "Editor", lg_a4_d: "Diagram drawing and connection editing",
  lg_a5_t: "Messages", lg_a5_d: "DRC results, search results and AI chat",
  lg_a6_t: "Property window", lg_a6_d: "Part number, vendor and more",
  in_title: "Logical design and 3D bundles, in sync",
  in_lead: "Integrator links schematic connections to the vehicle's bundle routes. <br>It keeps both designs consistent and syncs changes between them.",
  in_r1_t: "Logical design data integration",
  in_r2_t: "Wire routing and bundle configuration",
  in_r3_t: "Bundle diameter and length calculation",
  in_r4_t: "Consistency checks between schematic and harness",
  hd_title: "Automatic detailed harness drawings",
  hd_lead: "Harness creates detailed drawings from Logic and Integrator data. <br>Plug symbols, bundle lengths and wire lists share one drawing.",
  hd_r1_t: "Harness drawing creation and visualization",
  hd_r2_t: "Plug symbols and wire list tables",
  hd_r3_t: "Bundle diameter calculation and wire path tracing",
  hd_r4_t: "Layout filtering by variant and option",
});
Object.assign(i18n.zh, {
  ui_title: "三个模块，一种界面布局",
  ui_desc: "VegaFencer 的 Logic、Integrator 和 Harness 模块提供专为 E/E 工程师优化的界面布局。<br>将鼠标移到界面上，亲自查看各个区域。",
  lg_label: "VEGAFENCER LOGIC",
  lg_title: "电气设计意图的唯一数据源",
  lg_lead: "Logic 定义系统各组成部分之间应当如何连接。<br>线束设计所依据的电气意图集中在一处管理。",
  lg_r1_t: "定义电气连接",
  lg_r2_t: "表达功能设计",
  lg_r3_t: "设计规则与电气约束",
  lg_r4_t: "唯一基准数据",
  lg_a1_t: "功能区菜单", lg_a1_d: "各类命令按选项卡分组",
  lg_a2_t: "项目 / 符号树", lg_a2_d: "管理图纸和库符号",
  lg_a3_t: "对象 / 共享树", lg_a3_d: "查找对象，管理共享对象",
  lg_a4_t: "编辑器", lg_a4_d: "图纸绘制与连接编辑",
  lg_a5_t: "消息", lg_a5_d: "DRC 结果、查找结果与 AI 对话",
  lg_a6_t: "属性窗口", lg_a6_d: "编辑零件号、供应商等属性",
  in_title: "逻辑设计与3D线束同步",
  in_lead: "Integrator 将电路图中的逻辑连接与实际车辆的线束路径关联起来。<br>它保持两种设计之间的数据一致，并相互同步变更。",
  in_r1_t: "逻辑设计数据整合",
  in_r2_t: "导线布线与线束组成",
  in_r3_t: "计算线束直径与长度",
  in_r4_t: "电路图与线束之间的一致性验证",
  hd_title: "自动生成详细线束图纸",
  hd_lead: "Harness 根据 Logic 和 Integrator 的数据生成详细图纸。<br>插头符号、线束长度和导线清单汇总在同一张图纸上。",
  hd_r1_t: "线束图纸生成与可视化",
  hd_r2_t: "插头符号与导线清单表",
  hd_r3_t: "线束直径计算与导线路径追踪",
  hd_r4_t: "按 Variant、Option 筛选布局",
});
/* Japanese: ⁠ keeps a particle on the same line as the Latin word before it. */
Object.assign(i18n.ja, {
  ui_title: "三つのモジュール、ひとつの画面構成",
  ui_desc: "VegaFencer\u2060の Logic、Integrator、Harness\u2060モジュールは、E/E\u2060エンジニアに最適化された画面構成を提供します。<br>画面にマウスを合わせて、各エリアを実際に確かめてみてください。",
  lg_label: "VEGAFENCER LOGIC",
  lg_title: "電気設計意図のSource of Truth",
  lg_lead: "Logic\u2060は、システムの構成要素が互いにどう接続されるべきかを定義します。<br>ハーネス設計の基準となる電気的意図を一か所で管理します。",
  lg_r1_t: "電気的接続の定義",
  lg_r2_t: "機能設計の表現",
  lg_r3_t: "設計ルールと電気的制約",
  lg_r4_t: "単一の基準データ",
  lg_a1_t: "リボンメニュー", lg_a1_d: "各種コマンドのタブ別構成",
  lg_a2_t: "プロジェクト / シンボルツリー", lg_a2_d: "ダイアグラムとシンボルの管理",
  lg_a3_t: "オブジェクト / 共有ツリー", lg_a3_d: "オブジェクトの検索と共有",
  lg_a4_t: "エディター", lg_a4_d: "ダイアグラムの作成と接続の編集",
  lg_a5_t: "メッセージ", lg_a5_d: "DRC⁠・検索の結果と AI⁠との対話",
  lg_a6_t: "プロパティウィンドウ", lg_a6_d: "部品番号・ベンダーなどの属性を編集",
  in_title: "論理設計と3D\u2060バンドルの同期",
  in_lead: "Integrator\u2060は、回路図の論理接続を車両のバンドル経路と結び付けます。<br>二つの設計のデータの一貫性を保ち、変更を相互に反映します。",
  in_r1_t: "論理設計データの統合",
  in_r2_t: "ワイヤルーティングとバンドル構成",
  in_r3_t: "バンドル径と長さの算出",
  in_r4_t: "回路図とハーネスの整合性検証",
  hd_title: "詳細ハーネス図面の自動生成",
  hd_lead: "Harness\u2060は、Logic\u2060と Integrator\u2060のデータで詳細図面を作ります。<br>プラグシンボル、バンドル長、ワイヤリストを一枚にまとめます。",
  hd_r1_t: "ハーネス図面の生成と可視化",
  hd_r2_t: "プラグシンボルとワイヤリストテーブル",
  hd_r3_t: "バンドル径の計算とワイヤ経路の追跡",
  hd_r4_t: "Variant\u2060・Option\u2060ごとのレイアウトフィルタリング",
});
Object.assign(i18n.fr, {
  ui_title: "Trois modules, une seule disposition d'écran",
  ui_desc: "Les modules Logic, Integrator et Harness de VegaFencer offrent une disposition d'écran pensée pour les ingénieurs E/E.<br>Survolez l'écran pour découvrir chaque zone.",
  lg_label: "VEGAFENCER LOGIC",
  lg_title: "La source de vérité de l'intention électrique",
  lg_lead: "Logic définit les relations entre les composants d'un système. <br>L'intention électrique y est gérée en un seul endroit.",
  lg_r1_t: "Définition des connexions électriques",
  lg_r2_t: "Représentation fonctionnelle",
  lg_r3_t: "Règles de conception et contraintes électriques",
  lg_r4_t: "Données de référence uniques",
  lg_a1_t: "Ruban", lg_a1_d: "Commandes regroupées par onglet",
  lg_a2_t: "Arborescence projet / symboles", lg_a2_d: "Schémas et symboles de la bibliothèque",
  lg_a3_t: "Arborescence objets / partage", lg_a3_d: "Recherche d'objets et gestion des objets partagés",
  lg_a4_t: "Éditeur", lg_a4_d: "Tracé des schémas et édition des connexions",
  lg_a5_t: "Messages", lg_a5_d: "Résultats DRC, recherches et chat IA",
  lg_a6_t: "Propriétés", lg_a6_d: "Référence, fournisseur, etc.",
  in_title: "Conception logique et torons 3D synchronisés",
  in_lead: "Integrator relie le schéma au cheminement réel des torons. <br>Les deux restent cohérents et chaque modification est reportée.",
  in_r1_t: "Intégration des données de conception logique",
  in_r2_t: "Cheminement des fils et composition des torons",
  in_r3_t: "Calcul du diamètre et de la longueur des torons",
  in_r4_t: "Contrôle de cohérence entre schéma et faisceau",
  hd_title: "Plans de faisceaux détaillés automatiques",
  hd_lead: "Harness crée des plans détaillés depuis Logic et Integrator. <br>Connecteurs, longueurs de torons et listes de fils sur un même plan.",
  hd_r1_t: "Création et visualisation des plans de faisceaux",
  hd_r2_t: "Symboles de connecteurs et tableaux de fils",
  hd_r3_t: "Calcul du diamètre des torons et suivi des fils",
  hd_r4_t: "Filtrage du plan par variante et option",
});

/* Home: Explore the Workspace tagline (the title itself stays in English in every language). */
Object.assign(i18n.ko, {
  tour_tagline: "회로도부터 하네스 도면까지, 통합 E/E 엔지니어링 플랫폼",
});
Object.assign(i18n.en, {
  tour_tagline: "From schematics to harness drawings, one integrated E/E engineering platform",
});
Object.assign(i18n.zh, {
  tour_tagline: "从原理图到线束图纸的一体化 E/E 工程平台",
});
Object.assign(i18n.ja, {
  tour_tagline: "回路図からハーネス図面まで、統合 E/E\u2060エンジニアリングプラットフォーム",
});
Object.assign(i18n.fr, {
  tour_tagline: "Des schémas aux plans de faisceaux, une plateforme d'ingénierie E/E intégrée",
});

/* Home hero, hero motion labels and the product page's drawing captions (fig_*). Used by engineering.js. */
Object.assign(i18n.ko, {
  hero_title: '모든 연결에,<br>설계의 확신을.',
  hero_subtitle: '전기적 설계 의도에서 실제 와이어링 하네스까지. VegaFencer는 차량 E/E 아키텍처의 모든 연결을 하나의 일관된 데이터로 이어줍니다.',
  hero_cta_demo: '데모 신청하기', motion_kicker: 'VegaFencer / 차량 E/E 엔지니어링',
  motion_explore: '설계 흐름 살펴보기',
  motion_drawing: 'E/E 아키텍처 · 개념도', motion_pause: '모션 일시정지', motion_resume: '모션 재생',
  motion_static: '모션 감소 적용', motion_model: '논리적 연결에서 물리적 배선으로', motion_concept: '개념 시각화',
  motion_power: '전원 분배', motion_data: '데이터 연결', motion_control: '제어 신호',
  motion_scroll: '플랫폼 살펴보기', motion_interface_label: 'VegaFencer 작업 환경',
  motion_interface_title: '복잡한 설계도,<br>명확한 하나의 화면으로.',
  motion_interface_desc: '회로 설계, 토폴로지 통합, 하네스 도면과 검증까지. 실제 제품 화면에서 연결된 워크플로우를 확인하세요.',
  fig_logic: '핀 단위 연결 의도와 신호 타입', fig_int: '회로 넷과 토폴로지 세그먼트의 동기화', fig_harness: '번들 길이·직경 자동 산출', fig_drc: '24개 DRC 규칙 일괄 검증'
});
Object.assign(i18n.en, {
  hero_title: 'Every connection.<br>Engineered with intent.',
  hero_subtitle: 'From electrical intent to the physical wiring harness. VegaFencer connects every part of your vehicle E/E architecture through one consistent data model.',
  hero_cta_demo: 'Request a demo', motion_kicker: 'VegaFencer / Vehicle E/E engineering',
  motion_explore: 'Explore the workflow',
  motion_drawing: 'E/E architecture · concept', motion_pause: 'Pause motion', motion_resume: 'Play motion',
  motion_static: 'Reduced motion', motion_model: 'From logical connections to physical wiring', motion_concept: 'Concept visualization',
  motion_power: 'Power distribution', motion_data: 'Data connection', motion_control: 'Control signal',
  motion_scroll: 'Explore the platform', motion_interface_label: 'Inside VegaFencer',
  motion_interface_title: 'Complex engineering.<br>One clear workspace.',
  motion_interface_desc: 'Circuit design, topology integration, harness drawings and verification. Explore the connected workflow in the actual product interface.',
  fig_logic: 'Pin-level intent and signal types', fig_int: 'Circuit nets and topology segments, in sync', fig_harness: 'Bundle lengths and diameters, calculated', fig_drc: '24 DRC rules, checked in one pass'
});
Object.assign(i18n.zh, {
  hero_title: '每一处连接，<br>皆有设计依据。',
  hero_subtitle: '从电气设计意图到实际线束。VegaFencer 通过一致的数据模型，连接车辆 E/E 架构的每一个环节。',
  hero_cta_demo: '申请演示', motion_kicker: 'VegaFencer / 车辆 E/E 工程',
  motion_explore: '探索设计流程',
  motion_drawing: 'E/E 架构 · 概念图', motion_pause: '暂停动画', motion_resume: '播放动画',
  motion_static: '已减少动态效果', motion_model: '从逻辑连接到物理布线', motion_concept: '概念可视化',
  motion_power: '电源分配', motion_data: '数据连接', motion_control: '控制信号',
  motion_scroll: '探索平台', motion_interface_label: 'VegaFencer 工作环境',
  motion_interface_title: '复杂工程，<br>清晰呈现。',
  motion_interface_desc: '从电路设计、拓扑集成到线束图纸与验证，在实际产品界面中探索连贯的工作流程。',
  fig_logic: '引脚级连接意图与信号类型', fig_int: '电路网络与拓扑段同步', fig_harness: '自动计算线束长度与直径', fig_drc: '24 条 DRC 规则一次性校验'
});
Object.assign(i18n.ja, {
  hero_title: 'すべての接続に、<br>確かな設計意図を。',
  hero_subtitle: '電気的な設計意図から実際のワイヤーハーネスまで。VegaFencer\u2060は、一貫したデータモデルで車両E/Eアーキテクチャのすべてをつなぎます。',
  hero_cta_demo: 'デモを申し込む', motion_kicker: 'VegaFencer / 車両E/Eエンジニアリング',
  motion_explore: '設計フローを見る',
  motion_drawing: 'E/Eアーキテクチャ · 概念図', motion_pause: 'モーションを停止', motion_resume: 'モーションを再生',
  motion_static: '動きを抑える設定', motion_model: '論理的な接続から物理的な配線へ', motion_concept: '概念ビジュアライゼーション',
  motion_power: '電源分配', motion_data: 'データ接続', motion_control: '制御信号',
  motion_scroll: 'プラットフォームを見る', motion_interface_label: 'VegaFencer\u2060の作業環境',
  motion_interface_title: '複雑な設計を、<br>明確なワークスペースに。',
  motion_interface_desc: '回路設計、トポロジー統合、ハーネス図面、検証まで。実際の製品画面でつながるワークフローをご覧ください。',
  fig_logic: 'ピン単位の接続意図と信号タイプ', fig_int: '回路ネットとトポロジーセグメントの同期', fig_harness: 'バンドル長・径を自動算出', fig_drc: '24\u2060のDRCルールを一括検証'
});
Object.assign(i18n.fr, {
  hero_title: 'Chaque connexion.<br>Conçue avec intention.',
  hero_subtitle: "De l'intention électrique au faisceau physique. VegaFencer relie toute votre architecture E/E véhicule par un modèle de données unique et cohérent.",
  hero_cta_demo: 'Demander une démo',
  motion_kicker: 'VegaFencer / Ingénierie E/E automobile', motion_explore: 'Découvrir le processus',
  motion_drawing: 'Architecture E/E · concept', motion_pause: "Suspendre l'animation", motion_resume: "Lancer l'animation", motion_static: 'Animations réduites',
  motion_model: 'Des connexions logiques au câblage physique', motion_concept: 'Visualisation du concept',
  motion_power: "Distribution d'énergie", motion_data: 'Liaison de données', motion_control: 'Signal de commande', motion_scroll: 'Découvrir la plateforme',
  motion_interface_label: 'Au cœur de VegaFencer', motion_interface_title: 'Une ingénierie complexe.<br>Un espace de travail clair.',
  motion_interface_desc: "Conception des circuits, intégration de la topologie, plans de faisceaux et vérification\u00a0: découvrez le flux complet dans l'interface réelle du produit.",
  fig_logic: 'Connexions par broche et types de signaux', fig_int: 'Nets et segments de topologie synchronisés',
  fig_harness: 'Longueurs et diamètres de torons calculés', fig_drc: '24 règles DRC contrôlées en une passe',
});

/* About page: Brand Story label under the Vega star (story.js). */
Object.assign(i18n.ko, {
  story_vega_sub: '직녀성 · α Lyrae', story_vega_line: '별의 밝기에 대한 기준',
  story_aria: '항해사의 나침반이 가리키는 별 Vega가 VegaFencer 로고로 바뀌고, Install · Logic · Library · Symbol 네 로고로 펼쳐지는 애니메이션',
  story_pause: "일시정지", story_play: "재생", story_replay: "다시 보기",
});
Object.assign(i18n.en, {
  story_vega_sub: 'α Lyrae', story_vega_line: 'The reference for the brightness of stars',
  story_aria: 'Animation: Vega, the star a navigator’s compass points to, becomes the VegaFencer logo and opens into the four logos Install, Logic, Library and Symbol',
  story_pause: "Pause", story_play: "Play", story_replay: "Replay",
});
Object.assign(i18n.zh, {
  story_vega_sub: '织女星 · α Lyrae', story_vega_line: '星星亮度的基准',
  story_aria: '动画：航海者罗盘所指的织女星（Vega）变成VegaFencer标志，并展开为Install、Logic、Library、Symbol四个标志',
  story_pause: "暂停", story_play: "播放", story_replay: "重播",
});
Object.assign(i18n.ja, {
  story_vega_sub: 'ベガ（織女星）· α Lyrae', story_vega_line: '星の明るさの基準',
  story_aria: 'アニメーション：航海士のコンパスが指す星ベガがVegaFencerのロゴに変わり、Install・Logic・Library・Symbolの4つのロゴに広がります',
  story_pause: "一時停止", story_play: "再生", story_replay: "もう一度見る",
});
Object.assign(i18n.fr, {
  story_vega_sub: 'α Lyrae', story_vega_line: "Étoile de référence",
  story_aria: "Animation\u00a0: Véga, l'étoile que désigne la boussole du navigateur, devient le logo VegaFencer puis se déploie en quatre logos, Install, Logic, Library et Symbol",
  story_pause: 'Pause', story_play: 'Lecture', story_replay: 'Revoir',
});

/* About page (about.html) and its menu tab. */
Object.assign(i18n.ko, { nav_about: '회사 소개', about_title: '회사 소개', about_desc: 'VegaFencer라는 이름에 담긴 이야기와 회사 정보를 소개합니다.' });
Object.assign(i18n.en, { nav_about: 'About', about_title: 'About', about_desc: 'The story behind the name VegaFencer, and our company details.' });
Object.assign(i18n.zh, { nav_about: '关于我们', about_title: '关于我们', about_desc: '介绍VegaFencer名字背后的故事与公司信息。' });
Object.assign(i18n.ja, { nav_about: '会社概要', about_title: '会社概要', about_desc: 'VegaFencer\u2060という名前に込めた思いと会社情報をご紹介します。' });
Object.assign(i18n.fr, { nav_about: 'À propos', about_title: 'À propos', about_desc: "L'histoire du nom VegaFencer et les informations sur notre entreprise." });

/* Home: Explore the Workspace (index.html #gallery, assets/gallery.js). */
Object.assign(i18n.ko, {
  tour_lead: 'VegaFencer의 실제 제품 화면을 직접 확인하세요.',
  gal_logic: '회로도에서 핀 단위로 연결을 정의하고, 전기적 오류를 바로 검증합니다.',
  gal_integrator: '회로 설계를 차량 토폴로지와 3D 번들 경로에 연결합니다.',
  gal_harness: '번들 길이와 직경을 계산해 하네스 도면과 와이어 리스트를 만듭니다.',
  gal_power: '전원·퓨즈·부하·접지 역할과 전류값을 지정해 회로의 전원 용량을 점검합니다.',
  gal_multiuser: '서버에서 사용자별 권한을 관리하고, 다른 사람이 편집 중인 도면은 자동으로 잠깁니다.',
  gal_more: '자세히 보기',
  gal_prev: '이전 화면',
  gal_next: '다음 화면',
  gal_track: '제품 화면, 좌우 화살표 키로 넘기기',
  gal_pause: '자동 넘김 멈춤', gal_play: '자동 넘김 시작', gal_dot: '{n}번 화면'
});
Object.assign(i18n.en, {
  tour_lead: 'See the real VegaFencer product screens for yourself.',
  gal_logic: 'Define connections pin by pin in the schematic and check for electrical errors right away.',
  gal_integrator: 'Link the circuit design to the vehicle topology and 3D bundle routes.',
  gal_harness: 'Calculate bundle lengths and diameters to produce harness drawings and wire lists.',
  gal_power: 'Assign source, fuse, load and ground roles with current values to check the circuit’s power capacity.',
  gal_multiuser: 'Manage permissions per user on the server; drawings someone else is editing lock automatically.',
  gal_more: 'Learn more',
  gal_prev: 'Previous screen',
  gal_next: 'Next screen',
  gal_track: 'Product screens; use the left and right arrow keys',
  gal_pause: 'Pause slideshow', gal_play: 'Play slideshow', gal_dot: 'Screen {n}'
});
Object.assign(i18n.zh, {
  tour_lead: '亲自查看 VegaFencer 的实际产品界面。',
  gal_logic: '在原理图中按引脚定义连接，并即时检查电气错误。',
  gal_integrator: '将电路设计与车辆拓扑和3D线束路径关联。',
  gal_harness: '计算线束长度与直径，生成线束图纸和导线清单。',
  gal_power: '为器件指定电源、保险丝、负载和接地角色及电流值，检查电路的电源容量。',
  gal_multiuser: '在服务器上按用户管理权限，他人正在编辑的图纸会自动锁定。',
  gal_more: '详细了解',
  gal_prev: '上一张',
  gal_next: '下一张',
  gal_track: '产品界面，可用左右方向键切换',
  gal_pause: '暂停自动播放', gal_play: '开始自动播放', gal_dot: '第{n}张'
});
Object.assign(i18n.ja, {
  tour_lead: 'VegaFencer\u2060の実際の製品画面をご覧ください。',
  gal_logic: '回路図でピン単位の接続を定義し、電気的なエラーをその場で検証します。',
  gal_integrator: '回路設計を車両トポロジーと3D\u2060バンドル経路に結び付けます。',
  gal_harness: 'バンドルの長さと径を計算し、ハーネス図面とワイヤーリストを作成します。',
  gal_power: '電源・ヒューズ・負荷・グランドの役割と電流値を設定し、回路の電源容量を点検します。',
  gal_multiuser: 'サーバー上でユーザーごとの権限を管理し、他のユーザーが編集中の図面は自動でロックされます。',
  gal_more: '詳しく見る',
  gal_prev: '前の画面',
  gal_next: '次の画面',
  gal_track: '製品画面（左右の矢印キーで切り替え）',
  gal_pause: '自動再生を停止', gal_play: '自動再生を開始', gal_dot: '画面{n}'
});
Object.assign(i18n.fr, {
  tour_lead: 'Découvrez par vous-même les écrans réels de VegaFencer.',
  gal_logic: 'Définissez les connexions broche par broche dans le schéma et détectez aussitôt les erreurs électriques.',
  gal_integrator: 'Reliez la conception des circuits à la topologie du véhicule et au cheminement des torons 3D.',
  gal_harness: 'Calculez longueurs et diamètres des torons pour produire plans de faisceaux et listes de fils.',
  gal_power: 'Attribuez les rôles (source, fusible, charge, masse) et les courants pour contrôler la capacité électrique du circuit.',
  gal_multiuser: "Gérez les droits de chaque utilisateur sur le serveur\u00a0; les plans en cours d'édition par un autre se verrouillent automatiquement.",
  gal_more: 'En savoir plus',
  gal_prev: 'Écran précédent', gal_next: 'Écran suivant',
  gal_track: 'Écrans du produit\u00a0; utilisez les flèches gauche et droite',
  gal_pause: 'Arrêter le défilement', gal_play: 'Lancer le défilement', gal_dot: 'Écran {n}',
});

/* Home hero (index.html #hero). The product name and the English category line are not translated. */
Object.assign(i18n.ko, { hero_sub: 'VegaFencer는 물리 레이아웃과 설계 의도를 하나로 맞춰, 설계부터 구현까지 신뢰할 수 있는 연결을 완성합니다.', hero_btn_product: '제품 살펴보기', hero_btn_contact: '문의하기' });
Object.assign(i18n.en, { hero_sub: 'VegaFencer brings the physical layout and the design intent together, so every connection holds from design through to build.', hero_btn_product: 'Explore the product', hero_btn_contact: 'Contact us' });
Object.assign(i18n.zh, { hero_sub: 'VegaFencer将物理布局与设计意图统一起来，从设计到实施，打造值得信赖的连接。', hero_btn_product: '了解产品', hero_btn_contact: '联系我们' });
Object.assign(i18n.ja, { hero_sub: 'VegaFencer\u2060は、物理レイアウトと設計意図をひとつにそろえ、設計から実装まで信頼できる接続を実現します。', hero_btn_product: '製品を見る', hero_btn_contact: 'お問い合わせ' });
Object.assign(i18n.fr, { hero_sub: "VegaFencer réunit l'implantation physique et l'intention de conception, pour des connexions fiables de l'étude à la réalisation.", hero_btn_product: 'Découvrir le produit', hero_btn_contact: 'Nous contacter' });

/* =============================================================
   switchLanguage — Update all translatable elements
   ============================================================= */
function switchLanguage(lang) {
  // Update html lang attribute
  document.documentElement.lang = lang;

  // Update all data-i18n elements (textContent)
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Update all data-i18n-html elements (innerHTML)
  document.querySelectorAll('[data-i18n-html]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-html');
    if (i18n[lang] && i18n[lang][key]) {
      el.innerHTML = i18n[lang][key];
    }
  });

  // Update all data-i18n-placeholder elements
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (i18n[lang] && i18n[lang][key]) {
      el.placeholder = i18n[lang][key];
    }
  });

  // Update all data-i18n-aria elements (aria-label)
  document.querySelectorAll('[data-i18n-aria]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-aria');
    if (i18n[lang] && i18n[lang][key]) {
      el.setAttribute('aria-label', i18n[lang][key]);
    }
  });

  // Update active button in both desktop and mobile switchers
  document.querySelectorAll('.lang-btn').forEach(function(b) {
    var on = b.getAttribute('data-lang') === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  // Save preference
  try { localStorage.setItem('lang', lang); } catch (err) { /* storage blocked: the choice lasts for this page only */ }
  if (window.loadWebFonts) window.loadWebFonts(lang);
}

/* Product page modules 04–10 (2026-11-28, from the 2026-11 product deck). Bridge, Variant (c1–c2) and Multiuser
   (ent_title, ent_c1–c4) reuse the older feat_bridge_*, feat_variant_* and ent_* lines. */
Object.assign(i18n.ko, {
  drc_title: "설계 규칙 검증과 BOM 리포트",
  drc_lead: "DRC는 24개 설계 규칙으로 연결 누락과 데이터 불일치를 찾아냅니다. <br>BOM 리포트는 구성별 와이어·커넥터 리스트를 출력합니다.",
  drc_r1: "Connectivity — 끊긴 연결과 미연결 오브젝트 검사",
  drc_r2: "Consistency — 부품 번호·하네스 코드·옵션 일관성 검사",
  drc_r3: "Naming — 이름 없는 와이어·커넥터·디바이스 검사",
  drc_r4: "Variant·Option·Configuration별 와이어·커넥터 리스트",
  pw_title: "퓨즈 적합성과 전압 강하 검증",
  pw_lead: "Power Check는 전원에서 접지까지 회로 연결을 추적해 전원 분배를 검증합니다. <br>번들 길이와 허용 전류를 반영해 퓨즈 적합성과 전압 강하를 확인합니다.",
  pw_r1: "와이어 리스트·넷 리스트로 전원에서 접지까지 회로 추적",
  pw_r2: "부하 타입과 전류값 일괄 설정",
  pw_r3: "번들 내 와이어 수에 따른 허용 전류(Ampacity) 반영",
  pw_r4: "DRC 메시지 창에서 검증 근거와 회로 추적",
  va_title: "사양·옵션별 구성 관리",
  va_lead: "하네스 레벨마다 Variant·Option을 구성하고, 하네스 조합으로 차량 구성을 정의합니다. <br>Worst-case 설계 안에서 선택한 구성에 해당하는 내용만 화면에 표시합니다.",
  va_r3: "선택한 구성으로 다이어그램과 토폴로지 필터링",
  va_r4: "구성별 BOM 리포트와 Power Check 적용",
  lb_title: "표준 라이브러리와 심볼 공유",
  lb_lead: "서버에 접속한 모든 사용자가 표준화된 라이브러리와 심볼을 공유합니다. <br>수정과 변경은 Librarian 권한을 가진 사용자만 할 수 있습니다.",
  lb_r1: "핀·캐비티 속성 지정",
  lb_r2: "DXF/DWG 포맷 가져오기",
  lb_r3: "서버에서 심볼 검색",
  lb_r4: "기존 라이브러리에 파트 추가 마이그레이션",
  mu_lead: "Server/Client 환경에서 여러 사용자가 한 프로젝트를 동시에 설계합니다. <br>편집 중인 도면과 공유 커넥터의 핀 정보는 실시간으로 잠기고 공유됩니다.",
});
Object.assign(i18n.en, {
  drc_title: "Design rule checks and BOM reports",
  drc_lead: "DRC checks 24 design rules for missing links and mismatched data. <br>BOM reports list wires and connectors for each configuration.",
  drc_r1: "Connectivity — open connections and unconnected objects",
  drc_r2: "Consistency — part numbers, harness codes and options",
  drc_r3: "Naming — wires, connectors and devices with no name",
  drc_r4: "Wire and connector lists by variant, option and configuration",
  pw_title: "Fuse sizing and voltage drop checks",
  pw_lead: "Power Check traces every circuit from power source to ground. <br>It checks fuse sizing and voltage drop using bundle lengths.",
  pw_r1: "Circuit tracing from power to ground through wire and net lists",
  pw_r2: "Load types and current values set in one step",
  pw_r3: "Ampacity derated by the number of wires in a bundle",
  pw_r4: "Results with their reasons and circuit trace in the DRC message window",
  va_title: "Configuration by variant and option",
  va_lead: "Set variants and options per harness, then combine them per vehicle. <br>Only the selected configuration is shown from the worst-case design.",
  va_r3: "Diagrams and topology filtered by the selected configuration",
  va_r4: "BOM reports and Power Check per configuration",
  lb_title: "Shared standard libraries and symbols",
  lb_lead: "Standard libraries and symbols are shared with every server user. <br>Only users with the Librarian role can change them.",
  lb_r1: "Attributes for pins and cavities",
  lb_r2: "DXF/DWG import",
  lb_r3: "Symbol search on the server",
  lb_r4: "Migration that adds parts to an existing library",
  mu_lead: "Several users design the same project at once on a shared server. <br>Diagrams in use and shared connector pins lock in real time.",
});
Object.assign(i18n.zh, {
  drc_title: "设计规则检查与 BOM 报告",
  drc_lead: "DRC 通过 24 条设计规则找出遗漏的连接和不一致的数据。<br>BOM 报告按 Variant、Option、Configuration 输出导线清单和连接器清单。",
  drc_r1: "Connectivity — 检查断开的连接和未连接的对象",
  drc_r2: "Consistency — 检查零件号、线束代码和选项的一致性",
  drc_r3: "Naming — 检查未命名的导线、连接器和设备",
  drc_r4: "按 Variant、Option、Configuration 输出导线与连接器清单",
  pw_title: "保险丝匹配与压降验证",
  pw_lead: "Power Check 从电源到接地追踪电路连接，验证电源分配。<br>结合线束长度和载流量，检查保险丝是否匹配以及压降是否超限。",
  pw_r1: "通过导线清单和网络清单从电源追踪到接地",
  pw_r2: "批量设置负载类型和电流值",
  pw_r3: "按线束内导线数量折算载流量（Ampacity）",
  pw_r4: "在 DRC 消息窗口中查看验证依据并追踪电路",
  va_title: "按配置和选项管理构成",
  va_lead: "按线束层级配置 Variant 和 Option，并以线束组合定义整车配置。<br>在 Worst-case 设计中，只显示所选配置对应的内容。",
  va_r3: "按所选配置筛选图纸和拓扑",
  va_r4: "按配置生成 BOM 报告并执行 Power Check",
  lb_title: "共享标准库与符号",
  lb_lead: "Library / Symbol Editor 向所有连接服务器的用户共享标准化的库和符号。<br>只有拥有 Librarian 角色的用户才能修改。",
  lb_r1: "为引脚和腔位指定属性",
  lb_r2: "导入 DXF/DWG 格式",
  lb_r3: "在服务器上搜索符号",
  lb_r4: "向现有库追加零件的迁移",
  mu_lead: "在 Server/Client 环境中，多名用户可同时设计同一项目。<br>正在编辑的图纸和共享连接器的引脚信息会实时锁定并共享。",
});
Object.assign(i18n.ja, {
  drc_title: "設計ルールチェックと BOM レポート",
  drc_lead: "DRC は 24 の設計ルールで、接続漏れやデータの不整合を検出します。<br>BOM レポートは構成ごとのワイヤ・コネクタリストを出力します。",
  drc_r1: "Connectivity — 途切れた接続と未接続オブジェクトのチェック",
  drc_r2: "Consistency — 部品番号・ハーネスコード・オプションの整合性チェック",
  drc_r3: "Naming — 名前のないワイヤ・コネクタ・デバイスのチェック",
  drc_r4: "Variant・Option・Configuration ごとのワイヤ・コネクタリスト",
  pw_title: "ヒューズ適合性と電圧降下の検証",
  pw_lead: "Power Check は電源からグランドまでの回路を追跡・検証します。<br>バンドル長と許容電流から、ヒューズ適合性と電圧降下を確認します。",
  pw_r1: "ワイヤリスト・ネットリストで電源からグランドまで回路を追跡",
  pw_r2: "負荷タイプと電流値の一括設定",
  pw_r3: "バンドル内のワイヤ本数に応じた許容電流（Ampacity）の反映",
  pw_r4: "DRC メッセージ画面で検証の根拠と回路を追跡",
  va_title: "仕様・オプションごとの構成管理",
  va_lead: "ハーネスレベルごとに Variant・Option を構成し、車両構成を定義します。<br>Worst-case 設計から、選んだ構成の内容だけを表示します。",
  va_r3: "選んだ構成で図面とトポロジーをフィルタリング",
  va_r4: "構成ごとの BOM レポートと Power Check",
  lb_title: "標準ライブラリとシンボルの共有",
  lb_lead: "サーバーの標準ライブラリとシンボルを、全ユーザーで共有します。<br>修正・変更は Librarian 権限のユーザーだけが行えます。",
  lb_r1: "ピン・キャビティの属性設定",
  lb_r2: "DXF/DWG 形式のインポート",
  lb_r3: "サーバー上でのシンボル検索",
  lb_r4: "既存ライブラリへの部品追加移行",
  mu_lead: "Server/Client 環境で、複数のユーザーが同時に設計できます。<br>編集中の図面と共有コネクタのピンは、リアルタイムでロックされます。",
});
Object.assign(i18n.fr, {
  drc_title: "Contrôle des règles de conception et rapports BOM",
  drc_lead: "Le DRC repère liaisons manquantes et incohérences selon 24 règles. <br>Les rapports BOM listent fils et connecteurs pour chaque configuration.",
  drc_r1: "Connectivity — connexions ouvertes et objets non reliés",
  drc_r2: "Consistency — références, codes faisceau et options",
  drc_r3: "Naming — fils, connecteurs et équipements sans nom",
  drc_r4: "Listes de fils et de connecteurs par variante, option et configuration",
  pw_title: "Calibre des fusibles et chute de tension",
  pw_lead: "Power Check suit chaque circuit de l'alimentation à la masse. <br>Il vérifie fusibles et chute de tension selon la longueur des torons.",
  pw_r1: "Suivi des circuits, de l'alimentation à la masse, par listes de fils et de nets",
  pw_r2: "Types de charge et courants définis en une seule fois",
  pw_r3: "Courant admissible (ampacity) ajusté au nombre de fils du toron",
  pw_r4: "Justification des résultats et suivi du circuit dans la fenêtre de messages DRC",
  va_title: "Configurations par variante et option",
  va_lead: "Définissez variantes et options par faisceau, puis combinez par véhicule. <br>Seule la configuration choisie s'affiche, issue du modèle worst-case.",
  va_r3: "Schémas et topologie filtrés selon la configuration choisie",
  va_r4: "Rapports BOM et Power Check par configuration",
  lb_title: "Bibliothèques standard et symboles partagés",
  lb_lead: "Bibliothèques et symboles standard sont partagés sur le serveur. <br>Seuls les utilisateurs ayant le rôle Librarian peuvent les modifier.",
  lb_r1: "Attributs des broches et des alvéoles",
  lb_r2: "Import DXF/DWG",
  lb_r3: "Recherche de symboles sur le serveur",
  lb_r4: "Migration par ajout de pièces à une bibliothèque existante",
  mu_lead: "Plusieurs utilisateurs conçoivent ensemble le même projet sur un serveur. <br>Schémas ouverts et broches partagées se verrouillent en temps réel.",
});

/* Module screens open large on click (site.js initShotZoom), 2026-11-28 */
Object.assign(i18n.ko, {
  zoom_logic: "Logic 화면 크게 보기",
  zoom_power: "Power Check 화면 크게 보기",
  zoom_variant: "Variant / Option Configuration 화면 크게 보기",
  zoom_library: "Library / Symbol Editor 화면 크게 보기",
  zoom_ai: "AI Assistant 화면 크게 보기",
  zoom_multi: "Multiuser Environment 화면 크게 보기",
  zoom_bridge: "3D CAD Bridge 화면 크게 보기",
  zoom_drc: "DRC / BOM 화면 크게 보기",
});
Object.assign(i18n.en, {
  zoom_logic: "View the Logic screen larger",
  zoom_power: "View the Power Check screen larger",
  zoom_variant: "View the Variant / Option Configuration screen larger",
  zoom_library: "View the Library / Symbol Editor screen larger",
  zoom_ai: "View the AI Assistant screen larger",
  zoom_multi: "View the Multiuser Environment screen larger",
  zoom_bridge: "View the 3D CAD Bridge screen larger",
  zoom_drc: "View the DRC / BOM screen larger",
});
Object.assign(i18n.zh, {
  zoom_logic: "放大查看 Logic 界面",
  zoom_power: "放大查看 Power Check 界面",
  zoom_variant: "放大查看 Variant / Option Configuration 界面",
  zoom_library: "放大查看 Library / Symbol Editor 界面",
  zoom_ai: "放大查看 AI Assistant 界面",
  zoom_multi: "放大查看 Multiuser Environment 界面",
  zoom_bridge: "放大查看 3D CAD Bridge 界面",
  zoom_drc: "放大查看 DRC / BOM 界面",
});
Object.assign(i18n.ja, {
  zoom_logic: "Logic\u2060の画面を拡大",
  zoom_power: "Power Check\u2060の画面を拡大",
  zoom_variant: "Variant / Option Configuration\u2060の画面を拡大",
  zoom_library: "Library / Symbol Editor\u2060の画面を拡大",
  zoom_ai: "AI Assistant\u2060の画面を拡大",
  zoom_multi: "Multiuser Environment\u2060の画面を拡大",
  zoom_bridge: "3D CAD Bridge\u2060の画面を拡大",
  zoom_drc: "DRC / BOM\u2060の画面を拡大",
});
Object.assign(i18n.fr, {
  zoom_logic: "Agrandir l'écran Logic",
  zoom_power: "Agrandir l'écran Power Check",
  zoom_variant: "Agrandir l'écran Variant / Option Configuration",
  zoom_library: "Agrandir l'écran Library / Symbol Editor",
  zoom_ai: "Agrandir l'écran AI Assistant",
  zoom_multi: "Agrandir l'écran Multiuser Environment",
  zoom_bridge: "Agrandir l'écran 3D CAD Bridge",
  zoom_drc: "Agrandir l'écran DRC / BOM",
});

/* Product page: floating section menu (site.js initSideNav) */
i18n.ko.sidenav_label = "제품 페이지 섹션";
i18n.en.sidenav_label = "Product page sections";
i18n.zh.sidenav_label = "产品页面章节";
i18n.ja.sidenav_label = "製品ページのセクション";
i18n.fr.sidenav_label = "Sections de la page produit";

/* Notice on personal information (privacy.html) and the consent line's link to it, 2026-11-28 */
Object.assign(i18n.ko, {
  consent_more: "안내 보기",
  priv_title: "개인정보 수집·이용 안내",
  priv_lead: "VegaFencer 웹사이트의 문의 양식에 입력하신 정보는 아래와 같이 수집·이용되며, 해외 서버를 거쳐 전달됩니다.",
  priv_s1_t: "수집 항목", priv_s1_d: "문의 양식: 이름, 회사명, 이메일, 전화번호(선택), 문의 내용. 상담 신청(이메일 입력): 이메일.",
  priv_s2_t: "이용 목적", priv_s2_d: "문의 응대와 상담 연락.",
  priv_s3_t: "해외 서버를 통한 전달", priv_s3_d: "입력하신 정보는 양식 전송 서비스 Formspree(미국)의 서버를 거쳐 담당자에게 전달됩니다.",
  priv_s4_t: "동의", priv_s4_d: "동의는 문의 접수에 필요합니다. 동의하지 않으시면 양식을 보내실 수 없습니다.",
});
Object.assign(i18n.en, {
  consent_more: "Details",
  priv_title: "Notice on personal information",
  priv_lead: "The information you enter in the contact forms on the VegaFencer website is collected and used as described below, and is passed through a server abroad.",
  priv_s1_t: "What we collect", priv_s1_d: "Contact form: name, company, email, phone number (optional) and message. Consultation request (email field): email address.",
  priv_s2_t: "What we use it for", priv_s2_d: "Replying to your inquiry and contacting you about it.",
  priv_s3_t: "Passed through a server abroad", priv_s3_d: "The information you enter is passed to our team through the servers of the form service Formspree (USA).",
  priv_s4_t: "Consent", priv_s4_d: "Consent is needed to receive your inquiry. Without it the form cannot be sent.",
});
Object.assign(i18n.zh, {
  consent_more: "查看说明",
  priv_title: "个人信息收集与使用说明",
  priv_lead: "您在 VegaFencer 网站咨询表单中填写的信息将按下列方式收集和使用，并经由境外服务器传送。",
  priv_s1_t: "收集项目", priv_s1_d: "咨询表单：姓名、公司名称、电子邮箱、电话号码（选填）、咨询内容。咨询申请（填写邮箱）：电子邮箱。",
  priv_s2_t: "使用目的", priv_s2_d: "答复咨询并就咨询与您联系。",
  priv_s3_t: "经由境外服务器传送", priv_s3_d: "您填写的信息将经由表单发送服务 Formspree（美国）的服务器传送给负责人。",
  priv_s4_t: "同意", priv_s4_d: "接收咨询需要您的同意。未同意则无法发送表单。",
});
Object.assign(i18n.ja, {
  consent_more: "詳細を見る",
  priv_title: "個人情報の収集・利用について",
  priv_lead: "VegaFencer\u2060ウェブサイトのお問い合わせフォームに入力された情報は、以下のとおり収集・利用され、海外のサーバーを経由して送信されます。",
  priv_s1_t: "収集する項目", priv_s1_d: "お問い合わせフォーム：お名前、会社名、メールアドレス、電話番号（任意）、お問い合わせ内容。ご相談のお申し込み（メール入力）：メールアドレス。",
  priv_s2_t: "利用目的", priv_s2_d: "お問い合わせへの対応とご連絡。",
  priv_s3_t: "海外サーバーを経由した送信", priv_s3_d: "入力された情報は、フォーム送信サービス Formspree（米国）のサーバーを経由して担当者に届けられます。",
  priv_s4_t: "同意", priv_s4_d: "お問い合わせの受け付けには同意が必要です。同意いただけない場合、フォームは送信できません。",
});
Object.assign(i18n.fr, {
  consent_more: "En savoir plus",
  priv_title: "Informations sur les données personnelles",
  priv_lead: "Les informations saisies dans les formulaires de contact du site VegaFencer sont collectées et utilisées comme indiqué ci-dessous, et transitent par un serveur à l'étranger.",
  priv_s1_t: "Données collectées", priv_s1_d: "Formulaire de contact\u00a0: nom, entreprise, e-mail, téléphone (facultatif) et message. Demande d'échange (champ e-mail)\u00a0: adresse e-mail.",
  priv_s2_t: "Finalité", priv_s2_d: "Répondre à votre demande et vous contacter à ce sujet.",
  priv_s3_t: "Transit par un serveur à l'étranger", priv_s3_d: "Les informations saisies sont transmises à notre équipe par les serveurs du service de formulaires Formspree (États-Unis).",
  priv_s4_t: "Consentement", priv_s4_d: "Votre consentement est nécessaire pour recevoir votre demande. Sans lui, le formulaire ne peut pas être envoyé.",
});
