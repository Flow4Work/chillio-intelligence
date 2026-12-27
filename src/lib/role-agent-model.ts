type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "cost-margin",
    "name": [
      "Cost & margin review",
      "비용·마진 리뷰"
    ],
    "steps": [
      "Pull every cost line from finance, store and ad reports each month, split it by platform and vendor, and rank the levers by amount and growth.",
      "매월 재무·스토어·광고 리포트에서 비용 항목을 모아 플랫폼·벤더별로 나누고, 금액과 증가율 순으로 개선 레버를 정렬합니다."
    ],
    "measurement": [
      "Monthly cost baseline, margin, variance and annualised savings realised per lever.",
      "월별 비용 베이스라인, 마진, 차이, 레버별 실현 절감액."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  {
    "id": "support-reputation",
    "name": [
      "Support & reputation loop",
      "고객지원·평판 루프"
    ],
    "steps": [
      "Tag new tickets and store reviews by reason, route billing and refund cases to the right queue, apply the matching reply template and escalate anything unresolved within the SLA.",
      "새 티켓과 스토어 리뷰를 사유별로 태그하고 결제·환불 건은 맞는 큐로 보내며, 맞는 답변 템플릿을 적용하고 SLA 안에 해결되지 않은 건은 에스컬레이션합니다."
    ],
    "measurement": [
      "First reply time, handle time, reopen rate, reply rate within 48 hours and average store rating.",
      "첫 응답 시간, 처리 시간, 재오픈율, 48시간 내 답변율, 스토어 평균 별점."
    ],
    "channels": [
      "gmail",
      "appstore",
      "slack"
    ]
  },
  {
    "id": "automation",
    "name": [
      "AI-first automation pipeline",
      "AI 우선 자동화 파이프라인"
    ],
    "steps": [
      "Pick one manual routine, map its steps, build it in n8n or Make, test the output against manual logs for four weeks, then scale or rewrite it.",
      "수동 반복 업무 하나를 골라 단계를 정리하고 n8n 또는 Make로 구현한 뒤, 4주 동안 수동 기록과 대조해 검증하고 확장하거나 다시 만듭니다."
    ],
    "measurement": [
      "Automation run success rate, mismatch rate versus manual logs and hours saved per week.",
      "자동화 실행 성공률, 수동 기록 대비 불일치율, 주당 절감 시간."
    ],
    "channels": [
      "claude",
      "slack",
      "docs"
    ]
  },
  {
    "id": "okr-report",
    "name": [
      "OKR & KPI reporting loop",
      "OKR·KPI 보고 루프"
    ],
    "steps": [
      "Set company, team and individual goals with one metric and one owner each, then send a weekly automated progress digest and escalate key results that are off track two weeks in a row.",
      "전사·팀·개인 목표마다 지표 하나와 담당자 하나를 정하고, 주간 진행 요약을 자동 발송하며 2주 연속 지연된 핵심 결과를 에스컬레이션합니다."
    ],
    "measurement": [
      "Key results with an owner and weekly update, on-time reporting rate and OKR attainment.",
      "담당자·주간 업데이트가 있는 핵심 결과 비율, 보고 기한 준수율, OKR 달성률."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  {
    "id": "compliance-watch",
    "name": [
      "Compliance watch",
      "컴플라이언스 점검"
    ],
    "steps": [
      "Keep one register of recurring legal, tax and store obligations, check the status of each item against its due date and collect the evidence link before the deadline.",
      "법적·세무·스토어 의무를 한 목록으로 관리하고, 기한 대비 진행 상태를 점검하며 마감 전에 증빙 링크를 확보합니다."
    ],
    "measurement": [
      "Overdue obligations, evidence coverage and time to close each obligation.",
      "기한 초과 의무 수, 증빙 보유율, 의무별 처리 소요 시간."
    ],
    "channels": [
      "docs",
      "gmail"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "cost-margin",
  "cost-baseline": "cost-margin",
  "mktops-baseline": "cost-margin",
  "cost-dashboard": "cost-margin",
  "vendor-renewals": "cost-margin",
  "refund-flow": "cost-margin",
  "support-audit": "support-reputation",
  "reputation-listening": "support-reputation",
  "support-playbook": "support-reputation",
  "reputation-response": "support-reputation",
  "ai-reply-test": "support-reputation",
  "n8n-support-triage": "automation",
  "video-walkthrough": "automation",
  "automation-qa": "automation",
  "okr-tree": "okr-report",
  "weekly-report": "okr-report",
  "kpi-reporting": "okr-report",
  "ops-review": "okr-report",
  "next-quarter-roadmap": "okr-report",
  "compliance-register": "compliance-watch"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
