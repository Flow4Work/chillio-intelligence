export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Diagnose & baseline",
    "진단·베이스라인"
  ],
  [
    "Process redesign",
    "프로세스 재설계"
  ],
  [
    "AI-first automation",
    "AI 우선 자동화"
  ],
  [
    "Goal system & scale",
    "목표 체계·확장"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Explore the Chillio product",
    "ko": "칠리오 제품 살펴보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Play the onboarding, paywall and core habit loop.",
      "Note every manual operations touchpoint in the journey."
    ],
    "stepsKo": [
      "온보딩·페이월·핵심 습관 루프를 직접 사용해 봅니다.",
      "여정의 수동 운영 접점을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "cost-baseline",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Map the P&L cost lines",
    "ko": "P&L 비용 항목 지도 만들기",
    "channels": [
      "docs",
      "analytics",
      "slack"
    ],
    "steps": [
      "List every cost line by platform, vendor and month.",
      "Flag the five largest and fastest-growing cost items."
    ],
    "stepsKo": [
      "플랫폼·벤더·월별 비용 항목을 한 장에 정리합니다.",
      "가장 크고 빠르게 늘어난 항목 다섯 개를 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "mktops-baseline",
    "phase": 0,
    "start": 6,
    "end": 22,
    "kind": "analytics",
    "en": "Baseline marketing operations spend",
    "ko": "마케팅 운영 지출 베이스라인 잡기",
    "channels": [
      "googleads",
      "analytics",
      "docs"
    ],
    "steps": [
      "Split ad, tool and agency spend by channel.",
      "Compare each channel's cost per paid subscriber."
    ],
    "stepsKo": [
      "채널별 광고·툴·에이전시 지출을 나눠 봅니다.",
      "채널별 유료 구독자당 비용을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "cost-baseline"
    ]
  },
  {
    "id": "support-audit",
    "phase": 0,
    "start": 2,
    "end": 17,
    "kind": "research",
    "en": "Audit customer support workflows",
    "ko": "고객지원 업무 흐름 진단",
    "channels": [
      "gmail",
      "slack",
      "docs"
    ],
    "steps": [
      "Sample recent tickets and tag every contact reason.",
      "Measure first reply time, handle time and reopen rate."
    ],
    "stepsKo": [
      "최근 티켓을 표본으로 문의 사유를 태깅합니다.",
      "첫 응답·처리 시간과 재오픈율을 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "reputation-listening",
    "phase": 0,
    "start": 5,
    "end": 11,
    "kind": "monitoring",
    "en": "Set up app-store review monitoring",
    "ko": "앱스토어 리뷰 모니터링 세팅",
    "channels": [
      "appstore",
      "docs"
    ],
    "steps": [
      "Track new App Store and Play reviews every week.",
      "Tag rating, topic and store for each new review."
    ],
    "stepsKo": [
      "앱스토어·플레이 신규 리뷰를 매주 수집합니다.",
      "별점·주제·스토어별로 태그를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "compliance-register",
    "phase": 0,
    "start": 6,
    "end": 20,
    "kind": "documentation",
    "en": "Build a compliance obligations register",
    "ko": "컴플라이언스 의무 목록 작성",
    "channels": [
      "docs",
      "gmail",
      "slack"
    ],
    "steps": [
      "List every recurring legal, tax and store duty.",
      "Assign an owner, due date and evidence link to each."
    ],
    "stepsKo": [
      "법적·세무·스토어 의무를 모두 목록화합니다.",
      "항목마다 담당자와 기한, 증빙 링크를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "support-playbook",
    "phase": 1,
    "start": 15,
    "end": 30,
    "kind": "documentation",
    "en": "Rebuild the support playbook",
    "ko": "고객지원 플레이북 재정비",
    "channels": [
      "docs",
      "slack",
      "gmail"
    ],
    "steps": [
      "Merge macros, SLAs and escalation paths into one doc.",
      "Cut duplicate replies and set a 24-hour first response SLA."
    ],
    "stepsKo": [
      "매크로·SLA·에스컬레이션 경로를 한 문서로 통합합니다.",
      "중복 답변을 줄이고 첫 응답 목표를 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "support-audit"
    ]
  },
  {
    "id": "refund-flow",
    "phase": 1,
    "start": 24,
    "end": 45,
    "kind": "conversion",
    "en": "Redesign the refund and cancel flow",
    "ko": "환불·해지 처리 흐름 재설계",
    "channels": [
      "docs",
      "product",
      "gmail"
    ],
    "steps": [
      "Map every refund reason and cut handling time.",
      "Add a clear cancel path and a 30-day money-back note."
    ],
    "stepsKo": [
      "환불 사유를 모두 정리하고 처리 시간을 줄입니다.",
      "해지 경로와 30일 환불 보장 안내를 명확히 합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "support-audit",
      "cost-baseline"
    ]
  },
  {
    "id": "reputation-response",
    "phase": 1,
    "start": 18,
    "end": 40,
    "kind": "conversion",
    "en": "Standardize app-store review replies",
    "ko": "앱스토어 리뷰 대응 표준화",
    "channels": [
      "appstore",
      "docs",
      "reddit"
    ],
    "steps": [
      "Write reply templates for billing, refund and bug reviews.",
      "Route low-star reviews to support within one day."
    ],
    "stepsKo": [
      "결제·환불·버그 리뷰용 답변 템플릿을 만듭니다.",
      "저별점 리뷰는 하루 안에 지원팀으로 넘깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reputation-listening",
      "support-playbook"
    ],
    "repeatEvery": 7
  },
  {
    "id": "cost-dashboard",
    "phase": 1,
    "start": 28,
    "end": 50,
    "kind": "building",
    "en": "Ship a monthly cost dashboard",
    "ko": "월간 비용 대시보드 구축",
    "channels": [
      "analytics",
      "docs",
      "slack"
    ],
    "steps": [
      "Show cost lines, margin and variance in one view.",
      "Refresh it monthly and share with C-level owners."
    ],
    "stepsKo": [
      "비용 항목·마진·차이를 한 화면에 보여줍니다.",
      "매월 갱신해 C레벨 담당자와 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cost-baseline",
      "mktops-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "vendor-renewals",
    "phase": 1,
    "start": 24,
    "end": 48,
    "kind": "partner",
    "en": "Review vendor contracts for savings",
    "ko": "벤더 계약 갱신·절감 검토",
    "channels": [
      "docs",
      "gmail",
      "slack"
    ],
    "steps": [
      "List renewal dates, usage and owners for paid tools.",
      "Cancel, downgrade or renegotiate the least used ones."
    ],
    "stepsKo": [
      "유료 툴의 갱신일·사용량·담당자를 정리합니다.",
      "사용이 적은 툴은 해지·축소·재협상합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cost-baseline",
      "mktops-baseline"
    ]
  },
  {
    "id": "n8n-support-triage",
    "phase": 2,
    "start": 32,
    "end": 55,
    "kind": "building",
    "en": "Automate ticket triage in n8n",
    "ko": "n8n으로 티켓 분류 자동화",
    "channels": [
      "claude",
      "slack",
      "gmail"
    ],
    "steps": [
      "Route new tickets to the right queue with n8n.",
      "Auto-tag billing, refund and bug intents before reply."
    ],
    "stepsKo": [
      "n8n으로 새 티켓을 맞는 큐로 자동 배분합니다.",
      "결제·환불·버그 의도를 먼저 자동 태깅합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "support-playbook",
      "refund-flow"
    ]
  },
  {
    "id": "video-walkthrough",
    "phase": 2,
    "start": 58,
    "end": 66,
    "kind": "video",
    "en": "Record an n8n workflow walkthrough",
    "ko": "n8n 자동화 사용법 영상 제작",
    "channels": [
      "youtube",
      "docs",
      "claude"
    ],
    "steps": [
      "Film a short how-to for the internal team library.",
      "Show how to monitor, retry and edit each automation."
    ],
    "stepsKo": [
      "사내 팀 라이브러리용 짧은 사용법 영상을 찍습니다.",
      "자동화 점검·재시도·수정 방법을 보여줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "n8n-support-triage"
    ]
  },
  {
    "id": "ai-reply-test",
    "phase": 2,
    "start": 38,
    "end": 52,
    "kind": "experiment",
    "en": "Test AI-drafted review replies",
    "ko": "AI 리뷰 답변 초안 테스트",
    "channels": [
      "chatgpt",
      "appstore",
      "docs"
    ],
    "steps": [
      "Draft replies with AI and score them against manual ones.",
      "Keep the prompt that matches tone and speeds up replies."
    ],
    "stepsKo": [
      "AI 초안과 수동 답변을 같은 기준으로 비교합니다.",
      "톤이 맞고 응답을 빠르게 하는 프롬프트를 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reputation-response"
    ]
  },
  {
    "id": "okr-tree",
    "phase": 2,
    "start": 40,
    "end": 65,
    "kind": "planning",
    "en": "Roll out a company OKR tree",
    "ko": "전사 OKR 트리 도입",
    "channels": [
      "docs",
      "slack",
      "analytics"
    ],
    "steps": [
      "Set company, team and individual goals in one place.",
      "Link each team key result to a cost or margin goal."
    ],
    "stepsKo": [
      "전사·팀·개인 목표를 한곳에 정렬합니다.",
      "팀별 핵심 결과를 비용·마진 목표에 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cost-dashboard",
      "cost-baseline"
    ]
  },
  {
    "id": "weekly-report",
    "phase": 2,
    "start": 40,
    "end": 62,
    "kind": "building",
    "en": "Automate the weekly ops report",
    "ko": "주간 운영 리포트 자동화",
    "channels": [
      "analytics",
      "slack",
      "docs"
    ],
    "steps": [
      "Send a Monday KPI digest to Slack automatically.",
      "Cover cost lines, support load and review rating."
    ],
    "stepsKo": [
      "월요일마다 KPI 요약을 슬랙으로 자동 발송합니다.",
      "비용 항목, 지원 업무량, 리뷰 평점을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cost-dashboard"
    ],
    "repeatEvery": 7
  },
  {
    "id": "automation-qa",
    "phase": 2,
    "start": 48,
    "end": 68,
    "kind": "testing",
    "en": "Test automation output against manual logs",
    "ko": "자동화 결과 수동 대조 검증",
    "channels": [
      "analytics",
      "claude",
      "docs"
    ],
    "steps": [
      "Compare automated outputs with manual logs for 4 weeks.",
      "Fix mismatches before the automations touch more work."
    ],
    "stepsKo": [
      "4주 동안 자동화 결과와 수동 기록을 대조합니다.",
      "불일치를 먼저 고친 뒤 자동화 범위를 넓힙니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "n8n-support-triage",
      "weekly-report"
    ]
  },
  {
    "id": "kpi-reporting",
    "phase": 2,
    "start": 58,
    "end": 78,
    "kind": "analytics",
    "en": "Automate OKR progress reporting",
    "ko": "OKR 진행률 보고 자동화",
    "channels": [
      "analytics",
      "slack",
      "docs"
    ],
    "steps": [
      "Update each key result weekly and ping its owner.",
      "Escalate any key result that is off track two weeks running."
    ],
    "stepsKo": [
      "핵심 결과를 매주 갱신하고 담당자에게 알립니다.",
      "2주 연속 지연된 목표는 에스컬레이션합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "okr-tree",
      "weekly-report"
    ],
    "repeatEvery": 7
  },
  {
    "id": "ops-review",
    "phase": 3,
    "start": 80,
    "end": 88,
    "kind": "documentation",
    "en": "Write the 90-day operations review",
    "ko": "90일 운영 리뷰 보고서 작성",
    "channels": [
      "docs",
      "slack",
      "analytics"
    ],
    "steps": [
      "Summarize savings, cycle times and OKR progress.",
      "Present it to C-level with next quarter's asks."
    ],
    "stepsKo": [
      "절감액, 처리 시간, OKR 성과를 한 장으로 정리합니다.",
      "다음 분기 요청사항과 함께 C레벨에 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "okr-tree",
      "kpi-reporting",
      "cost-dashboard"
    ]
  },
  {
    "id": "next-quarter-roadmap",
    "phase": 3,
    "start": 86,
    "end": 90,
    "kind": "planning",
    "en": "Plan next quarter's ops roadmap",
    "ko": "다음 분기 운영 로드맵 수립",
    "channels": [
      "docs",
      "slack",
      "analytics"
    ],
    "steps": [
      "Pick the automations and cost moves to scale next.",
      "Assign one owner and one KPI to every initiative."
    ],
    "stepsKo": [
      "다음 분기에 확장할 자동화와 비용 개선을 고릅니다.",
      "과제마다 담당자 한 명과 KPI 하나를 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ops-review",
      "kpi-reporting"
    ]
  }
];

const roadmapVersion = "20261226-chillio-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'chillio-growth-strategy-v1';
    const revisionKey = 'chillio-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use the iOS, Android and web versions like a new subscriber: onboarding quiz, paywall, first habits, Chi the companion. Write down every place a human still does operational work.",
    "briefKo": "신규 구독자처럼 iOS·Android·웹을 써 보며 온보딩 퀴즈, 페이월, 첫 습관, 펫 캐릭터 Chi를 확인합니다. 사람이 직접 처리하는 운영 접점을 모두 적어 둡니다.",
    "kpi": "Touchpoint map covering onboarding, paywall, support and billing.",
    "kpiKo": "온보딩·페이월·고객지원·결제 접점 지도 1장.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "cost-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull every cost line from finance and store reports: store fees, ad spend, vendors, tools, payment fees, refunds. Group by platform and vendor so the biggest levers are visible.",
    "briefKo": "스토어 수수료, 광고비, 벤더, 툴, 결제 수수료, 환불 등 모든 비용 항목을 재무·스토어 리포트에서 모아 플랫폼·벤더별로 묶습니다. 가장 큰 레버가 보이게 정리합니다.",
    "kpi": "Cost baseline with top 5 levers ranked by monthly amount and growth.",
    "kpiKo": "월 금액·증가율 기준 상위 5개 레버가 표시된 비용 베이스라인.",
    "gate": "Signed-off cost map covering 100% of P&L cost lines.",
    "gateKo": "P&L 비용 항목 100%를 담은 비용 지도 승인.",
    "url": "/"
  },
  "mktops-baseline": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Baseline marketing operations: ad spend by channel, agency and tool fees, and cost per paid subscriber. This feeds the margin view and the vendor review.",
    "briefKo": "채널별 광고비, 에이전시·툴 비용, 유료 구독자당 비용을 기준선으로 잡습니다. 이후 마진 화면과 벤더 검토의 입력값이 됩니다.",
    "kpi": "CAC by channel for the last 3 months.",
    "kpiKo": "최근 3개월 채널별 고객 획득 비용(CAC).",
    "gate": "Spend per paid subscriber known for every paid channel.",
    "gateKo": "모든 유료 채널의 구독자당 지출 파악.",
    "url": "/market-research/channels"
  },
  "support-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sample recent support tickets, tag contact reasons and measure first reply time, handle time and reopen rate. Mark which replies are copy-paste macros today.",
    "briefKo": "최근 고객지원 티켓을 표본 조사해 문의 사유를 태깅하고 첫 응답·처리 시간·재오픈율을 측정합니다. 현재 복사·붙여넣기 매크로로 처리되는 답변을 표시합니다.",
    "kpi": "Share of tickets by reason, median first reply time, reopen rate.",
    "kpiKo": "사유별 티켓 비중, 첫 응답 시간 중앙값, 재오픈율.",
    "gate": "Contact reasons tagged for at least the last 60 days of tickets.",
    "gateKo": "최근 60일 이상 티켓의 문의 사유 태깅 완료.",
    "url": "/market-research/search"
  },
  "reputation-listening": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set a weekly loop that pulls new App Store and Google Play reviews, tags rating and topic, and flags billing, refund and bug mentions for the support queue.",
    "briefKo": "앱스토어·구글플레이 신규 리뷰를 매주 모아 별점·주제를 태그하고, 결제·환불·버그 언급은 고객지원 큐로 표시하는 루프를 만듭니다.",
    "kpi": "Reviews captured per week and tagging coverage.",
    "kpiKo": "주당 수집 리뷰 수와 태깅 커버리지.",
    "gate": "Weekly review digest arriving in Slack with tagged topics.",
    "gateKo": "주제 태그가 붙은 주간 리뷰 다이제스트가 슬랙에 도착.",
    "url": "/market-research/search"
  },
  "compliance-register": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build one register of recurring obligations: store policy and data-safety declarations, privacy policy updates, subscription and refund disclosure rules, tax and invoicing duties. Give each an owner, a due date and a link to the evidence.",
    "briefKo": "스토어 정책·데이터 안전 신고, 개인정보 처리방침 갱신, 구독·환불 고지 규칙, 세무·인보이스 의무를 한 목록으로 만듭니다. 항목마다 담당자, 기한, 증빙 링크를 붙입니다.",
    "kpi": "Number of obligations tracked, overdue items, evidence coverage.",
    "kpiKo": "관리 의무 수, 기한 초과 항목, 증빙 보유율.",
    "gate": "Register with owner and due date for every obligation.",
    "gateKo": "모든 의무에 담당자·기한이 지정된 목록 승인.",
    "url": "/"
  },
  "support-playbook": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the audit into one playbook: macros per contact reason, escalation paths for billing and store disputes, and a first response SLA. Remove duplicate macros.",
    "briefKo": "진단 결과를 하나의 플레이북으로 정리합니다. 사유별 매크로, 결제·스토어 분쟁 에스컬레이션 경로, 첫 응답 SLA를 담고 중복 매크로를 정리합니다.",
    "kpi": "Median first reply time, handle time, macro reuse rate.",
    "kpiKo": "첫 응답 시간 중앙값, 처리 시간, 매크로 재사용률.",
    "gate": "Playbook live and used for all new replies.",
    "gateKo": "플레이북 배포 후 모든 신규 답변에 적용.",
    "url": "/"
  },
  "refund-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map why subscribers ask for refunds and where the cancel path is unclear. Simplify the steps, add clear cancel instructions and state the 30-day money-back guarantee the web paywall already mentions.",
    "briefKo": "구독자가 환불을 요청하는 이유와 해지 경로가 불명확한 지점을 정리합니다. 단계를 줄이고 해지 방법을 명확히 안내하며, 웹 결제 화면에 이미 있는 30일 환불 보장을 분명히 표시합니다.",
    "kpi": "Refund requests per 100 paid subscribers, median handling time.",
    "kpiKo": "유료 구독자 100명당 환불 요청 수, 처리 시간 중앙값.",
    "gate": "Refund reason codes in place and handling time cut by 30%.",
    "gateKo": "환불 사유 코드 도입 및 처리 시간 30% 단축.",
    "url": "/market-research/opportunities"
  },
  "reputation-response": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write reply templates for the review themes that repeat: billing and charges, refunds, bugs and sync issues between iOS, Android and web. Route low-star reviews to support the same day and run a weekly triage.",
    "briefKo": "반복되는 리뷰 주제인 결제·청구, 환불, 버그, iOS·Android·웹 간 동기화 문제에 대한 답변 템플릿을 만듭니다. 저별점 리뷰는 당일 고객지원으로 넘기고 매주 트리아지를 돌립니다.",
    "kpi": "Reply rate within 48 hours and average store rating.",
    "kpiKo": "48시간 내 답변율과 스토어 평균 별점.",
    "gate": "Every new review answered within 48 hours.",
    "gateKo": "모든 신규 리뷰 48시간 내 답변.",
    "url": "/market-research/search"
  },
  "cost-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship one dashboard that shows cost lines, margin and month-over-month variance, refreshed every month from the baseline. Share it with the C-level owners of each cost line.",
    "briefKo": "비용 항목, 마진, 전월 대비 차이를 한 화면에 보여 주는 대시보드를 만듭니다. 매월 갱신해 비용 항목별 C레벨 담당자와 공유합니다.",
    "kpi": "Margin and variance reported monthly, with an owner per cost line.",
    "kpiKo": "월별 마진·차이 보고, 비용 항목별 담당자 지정.",
    "gate": "Monthly dashboard reviewed with C-level owners.",
    "gateKo": "월간 대시보드를 C레벨 담당자와 리뷰.",
    "url": "/"
  },
  "vendor-renewals": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "List renewal dates, seats, usage and owners for every paid tool and vendor. Cancel, downgrade or renegotiate the least used ones and record the saving.",
    "briefKo": "유료 툴과 벤더의 갱신일, 좌석 수, 사용량, 담당자를 정리합니다. 사용이 적은 것은 해지·축소·재협상하고 절감액을 기록합니다.",
    "kpi": "Annualised savings identified and realised.",
    "kpiKo": "발굴·실현한 연간 절감액.",
    "gate": "Every paid tool has a renew, downgrade or cancel decision.",
    "gateKo": "모든 유료 툴에 갱신·축소·해지 결정 기록.",
    "url": "/market-research/opportunities"
  },
  "n8n-support-triage": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the first AI-first automation in n8n: classify each new ticket by intent, route it to the right queue, apply the matching macro and log handling time.",
    "briefKo": "n8n으로 첫 AI 우선 자동화를 만듭니다. 새 티켓의 의도를 분류해 맞는 큐로 보내고, 맞는 매크로를 붙이며 처리 시간을 기록합니다.",
    "kpi": "Share of tickets auto-triaged and minutes saved per ticket.",
    "kpiKo": "자동 분류 티켓 비중과 티켓당 절감 시간.",
    "gate": "New tickets auto-routed with above 90% intent accuracy.",
    "gateKo": "신규 티켓 자동 배분 정확도 90% 이상.",
    "url": "/market-research/opportunities"
  },
  "video-walkthrough": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record a short internal walkthrough of the n8n automations so support and marketing ops can monitor runs, retry failures and request edits without the builder.",
    "briefKo": "n8n 자동화를 지원·마케팅 운영 담당자가 직접 점검하고 실패를 재시도하며 수정 요청을 할 수 있도록 짧은 사내 사용법 영상을 찍습니다.",
    "kpi": "Team members who can run and edit an automation unassisted.",
    "kpiKo": "자동화를 단독 점검·수정할 수 있는 팀원 수.",
    "gate": "Walkthrough published in the internal library.",
    "gateKo": "사내 라이브러리에 영상 게시 완료.",
    "url": "/"
  },
  "ai-reply-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test whether AI-drafted replies to app-store reviews match the brand tone and cut reply time. Score drafts against manual replies before any wider rollout.",
    "briefKo": "앱스토어 리뷰 답변을 AI로 초안 작성했을 때 브랜드 톤에 맞고 응답 시간이 줄어드는지 시험합니다. 전면 도입 전에 수동 답변과 품질을 비교합니다.",
    "kpi": "Reply time saved and tone score versus manual replies.",
    "kpiKo": "절감된 응답 시간과 수동 답변 대비 톤 점수.",
    "gate": "AI drafts match or beat manual replies on tone score.",
    "gateKo": "AI 초안이 톤 평가에서 수동 답변과 동등 이상.",
    "url": "/market-research/opportunities"
  },
  "okr-tree": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a transparent goal system from company level down to team and individual goals. Start from the cost, margin and customer-experience goals this role owns.",
    "briefKo": "전사 목표에서 팀·개인 목표까지 내려가는 투명한 목표 체계를 만듭니다. 이 역할이 맡은 비용·마진·고객 경험 목표에서 출발합니다.",
    "kpi": "Share of key results with an owner, a metric and a weekly update.",
    "kpiKo": "담당자·지표·주간 업데이트가 있는 핵심 결과 비중.",
    "gate": "OKR tree published with one KPI owner per key result.",
    "gateKo": "핵심 결과별 KPI 담당자가 지정된 OKR 트리 공개.",
    "url": "/"
  },
  "weekly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Automate a Monday KPI digest to Slack that covers cost lines, support load, review rating and OKR progress. No manual copy-paste from spreadsheets.",
    "briefKo": "비용 항목, 고객지원 업무량, 리뷰 평점, OKR 진행률을 담은 월요일 KPI 요약을 슬랙으로 자동 발송합니다. 스프레드시트 수동 복사를 없앱니다.",
    "kpi": "Hours of manual reporting saved per week.",
    "kpiKo": "주당 절감된 수동 리포트 작성 시간.",
    "gate": "Monday digest sent automatically for four weeks in a row.",
    "gateKo": "월요일 다이제스트 4주 연속 자동 발송.",
    "url": "/"
  },
  "automation-qa": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run automated outputs next to manual logs for four weeks and fix mismatches before the automations take on more volume. Document the checks as a test sheet.",
    "briefKo": "4주 동안 자동화 결과와 수동 기록을 나란히 두고 불일치를 고친 뒤 자동화 범위를 넓힙니다. 점검 항목은 테스트 시트로 남깁니다.",
    "kpi": "Mismatch rate between automated outputs and manual logs.",
    "kpiKo": "자동화 결과와 수동 기록 간 불일치율.",
    "gate": "Automated outputs match manual logs for four weeks.",
    "gateKo": "4주간 자동화 결과와 수동 기록 일치 확인.",
    "url": "/"
  },
  "kpi-reporting": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Connect each key result to a live metric and send a weekly progress update with automated reporting. Escalate key results that are off track two weeks in a row.",
    "briefKo": "핵심 결과를 실시간 지표에 연결하고 자동 보고로 주간 진행 상황을 보냅니다. 2주 연속 지연된 목표는 에스컬레이션합니다.",
    "kpi": "On-time weekly KPI updates and off-track results escalated.",
    "kpiKo": "제때 갱신된 주간 KPI 비율과 에스컬레이션된 지연 목표 수.",
    "gate": "Weekly KPI updates sent to every owner automatically.",
    "gateKo": "모든 담당자에게 주간 KPI 업데이트 자동 발송.",
    "url": "/"
  },
  "ops-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Package what changed in 90 days: cost savings, margin movement, support cycle times, review rating and OKR progress. Present it to C-level with the next quarter's asks.",
    "briefKo": "90일간 달라진 점을 정리합니다. 절감액, 마진 변화, 고객지원 처리 시간, 리뷰 평점, OKR 성과를 담아 다음 분기 요청사항과 함께 C레벨에 보고합니다.",
    "kpi": "Savings, cycle-time reduction and OKR attainment versus day 1.",
    "kpiKo": "1일차 대비 절감액, 처리 시간 단축, OKR 달성률.",
    "gate": "90-day review presented to C-level.",
    "gateKo": "90일 리뷰 C레벨 보고 완료.",
    "url": "/"
  },
  "next-quarter-roadmap": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Choose the automations and cost moves to scale next quarter, and park the ones that did not prove value. Give every initiative one owner and one KPI.",
    "briefKo": "다음 분기에 확장할 자동화와 비용 개선 과제를 고르고, 성과가 없던 과제는 보류합니다. 과제마다 담당자 한 명과 KPI 하나를 지정합니다.",
    "kpi": "Approved roadmap with owner and KPI per initiative.",
    "kpiKo": "과제별 담당자·KPI가 지정된 승인 로드맵.",
    "gate": "Roadmap approved with owner and KPI per initiative.",
    "gateKo": "과제별 담당자·KPI가 지정된 로드맵 승인.",
    "url": "/market-research/opportunities"
  }
};
