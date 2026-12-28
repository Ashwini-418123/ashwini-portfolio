export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  {
    title: 'Programming',
    subtitle: 'Languages used across app logic',
    skills: ['Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    subtitle: 'Component UIs & styling',
    skills: ['React', 'Angular', 'HTML', 'CSS'],
  },
  {
    title: 'Backend & Database',
    subtitle: 'Endpoints & relational queries',
    skills: ['REST APIs', 'PostgreSQL', 'SQL'],
  },
  {
    title: 'Testing & Workflow',
    subtitle: 'Version control, API checks & E2E',
    skills: ['Git', 'Postman', 'Playwright'],
  },
]

export const projects = [
  {
    id: 'sky-view',
    title: 'Sky View',
    subtitle: 'Multi-Tenant SaaS · Nordic Restaurants · NDA',
    architecture: [
      'Tenant isolation: Multi-tenant architecture keeping restaurant company data strictly separated.',
      'Delivery & stock integrity: Receiving checklists with auto-save across web and mobile, plus stock-update edge cases resolved on approved deliveries.',
      'Invoice & accounting pipeline: OCR invoice extraction, multi-file handling, batch queues, per-line VAT alignment, and Fortnox accounting sync.',
      'Operational controls: Food-cost, wastage, sales, and profitability reporting, with multi-channel alerts, quiet hours, digest summaries, GDPR export/deletion, 2FA, and impersonation audit trails.',
    ],
    ownership:
      'Contributed to web and mobile workflows, delivery receiving checklists, analytics views, UI fixes, and Playwright end-to-end checks.',
  },
  {
    id: 'byggmax-rma',
    title: 'Byggmax RMA',
    subtitle: 'Claims & Returns Platform · Nordics · NDA',
    architecture: [
      'Cross-portal RBAC & privacy: Role-scoped access across admin, store, supplier, warehouse, customer, and mobile surfaces, with customer personal details masked by portal role.',
      'Claim resolution workflow: Structured handling for damaged, missing, or incorrect items—including split approvals, partial/full decisions, rejection reasons, and in-app messaging.',
      'External sync & localization: Webhook/sync integrations (ISCAN, ServIT) with English and Swedish support across Nordic markets.',
      'Guidance & reduced email overhead: Contextual help content, centralized claim tracking, and notifications instead of repetitive support tickets and manual email threads.',
    ],
    ownership:
      'Contributed to portal interfaces, role-scoped views, Swedish/English localization, defect fixes, and E2E test coverage.',
  },
  {
    id: 'attano',
    title: 'Attano',
    subtitle: 'Workplace Wellbeing · Web & Mobile · NDA',
    architecture: [
      'Org & assessment lifecycle: Multi-organization setup with departments, roles, scheduled questionnaires, participation tracking, and CSV employee imports.',
      'Decision dashboards: Scorecards, charts, department drill-downs, filters, AI-assisted insights, and an action center linked to follow-up actions.',
      'Mobile parity & alerts: iOS/Android participation, unit scores, anonymous feedback, push notifications, and cross-device stability fixes.',
      'Multi-region readiness: Localization and responsive UI fixes across web and mobile viewports.',
    ],
    ownership:
      'Built and refined admin/settings UI, analytics dashboards, AI/action-center UI, mobile responsiveness fixes, and Playwright tests.',
  },
]

