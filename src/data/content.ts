/* ==========================================================================
   NEBTRA — Studio Content & Portfolio Data (Single Editable Source)
   ========================================================================== */

export interface VentureCaseStudy {
  id: string;
  num: string;
  category: string;
  title: string;
  tagline: string;
  model: 'Shared Venture' | 'Fixed Sprint';
  timeline: string;
  metrics: { label: string; value: string }[];
  summary: string;
  highlights: string[];
  stack: string[];
  visualType: 'kestrel' | 'verdict' | 'pulse';
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  checks: string[];
  outcome: string;
}

export interface PartnershipOption {
  id: 'shared' | 'fixed';
  name: string;
  badge: string;
  headline: string;
  summary: string;
  idealFor: string[];
  terms: { label: string; value: string }[];
  guarantee: string;
  cta: string;
}

export interface TeamRole {
  index: string;
  initials: string;
  role: string;
  focus: string;
  deliverable: string;
}

export const BRAND = {
  name: 'NEBTRA',
  email: 'hello@nebtra.tech',
  handle: '@nebtra',
  location: 'Remote-First · Suite 402',
  identityUrl: 'https://nebtra.github.io/Nebtra-identity/',
  availability: 'Accepting 2 new ventures for Q1',
  marqueeItems: [
    'Custom Web Platforms',
    'Production AI Systems',
    'Shared-Revenue Ventures',
    'Real Intelligence, Not Decoration',
    'Modular Systems, Built To Ship',
    'Clean Code, Yours To Scale',
  ],
};

export const VENTURES: VentureCaseStudy[] = [
  {
    id: 'kestrel',
    num: '01',
    category: 'Shared Venture',
    title: 'Kestrel Ops',
    tagline: 'AI-Assisted Procurement & Vendor Quote Triage',
    model: 'Shared Venture',
    timeline: '6 weeks to launch',
    metrics: [
      { label: 'Triage Time', value: '−74%' },
      { label: 'P95 Latency', value: '310ms' },
      { label: 'Uptime', value: '99.96%' },
    ],
    summary:
      'Co-built with a logistics founder under our shared-revenue model. Kestrel extracts multi-format supplier quotes, normalizes line-item pricing, and surfaces margin risks in real time.',
    highlights: [
      'Structured extraction pipeline with schema checks and human-in-the-loop review',
      'Multi-tenant PostgreSQL workspace built for rapid keyboard triage',
      'Onboarded 14 supply teams in the first 45 days with zero critical incidents',
    ],
    stack: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'LLM Evals'],
    visualType: 'kestrel',
  },
  {
    id: 'verdictflow',
    num: '02',
    category: 'AI Product',
    title: 'VerdictFlow',
    tagline: 'Clause-Level Contract Risk & Playbook Workbench',
    model: 'Fixed Sprint',
    timeline: '5 weeks to launch',
    metrics: [
      { label: 'Clause Recall', value: '96.4%' },
      { label: 'Review Speed', value: '4.2×' },
      { label: 'Eval Suite', value: '180 cases' },
    ],
    summary:
      'Engineered for a legal-ops team that needed verifiable AI contract review without hallucinations. Every flag links straight back to the source paragraph and internal policy rule.',
    highlights: [
      'Hybrid retrieval grounded exclusively in client policy playbooks',
      'Side-by-side redline diff view with instant DOCX and PDF export',
      'Automated 180-case evaluation suite executed on every model update',
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'pgvector', 'Playwright'],
    visualType: 'verdict',
  },
  {
    id: 'pulseledger',
    num: '03',
    category: 'Web Platform',
    title: 'PulseLedger',
    tagline: 'Usage Metering & Billing Console for AI Startups',
    model: 'Shared Venture',
    timeline: '7 weeks to launch',
    metrics: [
      { label: 'Events / sec', value: '12.4k' },
      { label: 'Billing Drift', value: '0.00%' },
      { label: 'Ship Cadence', value: 'Daily' },
    ],
    summary:
      'A developer-first metering engine and billing dashboard for AI API teams that need exact credit burn tracking, anomaly alerts, and automated Stripe reconciliation.',
    highlights: [
      'Idempotent ingestion pipeline with dead-letter recovery and exact ledgers',
      'Embeddable customer usage panel with sub-second metric rollups',
      'Powering live usage billing across 6 early-stage AI products',
    ],
    stack: ['Vite', 'React', 'Node.js', 'ClickHouse', 'Stripe'],
    visualType: 'pulse',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    duration: 'Days 1–4',
    summary:
      'We cut straight to the core problem. Together we define what v1 must prove, lock commercial terms, and trim everything that delays real user traction.',
    deliverables: [
      'One-page product & technical brief',
      'User flow map and core scope lock',
      'Shared-revenue or fixed-sprint agreement',
    ],
    checks: [
      'Clear measurable v1 success metrics',
      'Explicit non-goals to avoid scope creep',
      'Direct founder alignment before coding',
    ],
    outcome: 'Locked scope with zero ambiguity.',
  },
  {
    id: 'blueprint',
    number: '02',
    title: 'Architect',
    duration: 'Days 5–9',
    summary:
      'We map the database schema, AI evaluation pipeline, and visual direction upfront so design and engineering ship in parallel without costly rewrites.',
    deliverables: [
      'System topology & API contracts',
      'Interactive high-contrast UI direction',
      'AI routing, latency & cost guardrails',
    ],
    checks: [
      'Accessible typography & color contrast',
      'Migration-safe relational data model',
      'Zero unresolved external API blockers',
    ],
    outcome: 'Clickable direction ready for rapid build.',
  },
  {
    id: 'build',
    number: '03',
    title: 'Build in Slices',
    duration: 'Weeks 2–5',
    summary:
      'No black-box months. You get live staging URLs every week with real UI, real data, and real AI inference so you can test and steer immediately.',
    deliverables: [
      'Weekly live staging releases',
      'Automated test & type-safety suites',
      'Short async demos and clear changelogs',
    ],
    checks: [
      'Strict TypeScript & clean modular boundaries',
      'Verified latency on AI workflows',
      'Real founder feedback folded into each slice',
    ],
    outcome: 'Feature-complete v1 running on staging.',
  },
  {
    id: 'launch',
    number: '04',
    title: 'Launch & Scale',
    duration: 'Week 6+',
    summary:
      'We ship to production with real-time monitoring, error alerts, and clean repository handoff — then keep iterating alongside Shared Venture partners.',
    deliverables: [
      'Production deployment & custom SSL',
      'Live observability & alerting setup',
      'Full repo ownership and clean runbooks',
    ],
    checks: [
      'Desktop & mobile visual QA sign-off',
      'Performance & Core Web Vitals verified',
      'Rollback and backup workflows tested',
    ],
    outcome: 'Live product ready to grow and scale.',
  },
];

export const PARTNERSHIP_OPTIONS: PartnershipOption[] = [
  {
    id: 'shared',
    name: 'Shared Venture',
    badge: 'Signature Model',
    headline: 'We invest our engineering. We share the upside.',
    summary:
      'Built for domain-expert founders with real demand who want a technical co-builder with skin in the game — not an agency billing hours regardless of outcome.',
    idealFor: [
      'Founders with industry insight, distribution, or pilot customers',
      'AI tools and vertical SaaS products aiming for fast launch',
      'Long-term partners wanting continuous post-launch shipping',
    ],
    terms: [
      { label: 'Upfront Cost', value: 'Reduced build retainer' },
      { label: 'Alignment', value: 'Agreed revenue-share %' },
      { label: 'Typical Launch', value: '5–8 weeks to v1' },
      { label: 'Codebase', value: 'Clean & buyout-ready' },
    ],
    guarantee:
      'Transparent terms from Day 1 — full repository access, zero vendor lock-in, and clear buyout clauses.',
    cta: 'Pitch a Shared Venture',
  },
  {
    id: 'fixed',
    name: 'Fixed Sprint',
    badge: '100% Client IP',
    headline: 'Clear scope. Locked milestones. Every line is yours.',
    summary:
      'Ideal for businesses and funded teams that need a custom web platform or internal AI workflow delivered on a crisp schedule with zero revenue sharing.',
    idealFor: [
      'Established businesses automating core operations with AI',
      'Funded startups needing senior-grade execution velocity',
      'Custom portals, dashboards, or zero-to-one MVP builds',
    ],
    terms: [
      { label: 'Pricing', value: 'Fixed milestone fee' },
      { label: 'Acceptance', value: 'Verified slice by slice' },
      { label: 'Typical Launch', value: '4–6 week sprint' },
      { label: 'Ownership', value: '100% client IP on handoff' },
    ],
    guarantee:
      'Clean Code, Yours To Scale — full Git history, CI/CD pipelines, and architecture docs handed over cleanly.',
    cta: 'Scope a Fixed Sprint',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CORE_TEAM: TeamRole[] = [
  {
    index: '01',
    initials: 'SA',
    role: 'Systems Architect',
    focus: 'Product scoping, database design, API boundaries, and engineering quality reviews.',
    deliverable: 'Spec & Architecture',
  },
  {
    index: '02',
    initials: 'AI',
    role: 'AI & LLM Engineer',
    focus: 'Production model routing, retrieval pipelines, evals, and inference cost control.',
    deliverable: 'AI Pipelines & Evals',
  },
  {
    index: '03',
    initials: 'FS',
    role: 'Product Engineer',
    focus: 'End-to-end web features, auth, billing flows, and high-throughput SaaS apps.',
    deliverable: 'Core Web Platforms',
  },
  {
    index: '04',
    initials: 'DS',
    role: 'Design Engineer',
    focus: 'Art-directed interfaces, fluid motion, design systems, and crisp accessibility.',
    deliverable: 'UI & Design System',
  },
  {
    index: '05',
    initials: 'OP',
    role: 'Infra & Quality',
    focus: 'Automated CI/CD, real-time monitoring, visual QA, and zero-downtime releases.',
    deliverable: 'Deploy & Telemetry',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'shared-vs-fixed',
    question: 'How does the Shared Venture model compare to a Fixed Sprint?',
    answer:
      'In a Fixed Sprint you pay a predictable milestone fee and own 100% of the IP from handoff. In a Shared Venture we lower the upfront build fee and pair it with an agreed revenue-share percentage so our incentives stay tied to your product growing.',
  },
  {
    id: 'code-ownership',
    question: 'Do we keep access to the repository and own the codebase?',
    answer:
      'Yes, from Day 1. Every project lives in a clean Git repository with typed APIs, modular boundaries, CI/CD checks, and documentation. Shared Venture agreements include clear buyout terms with zero vendor lock-in.',
  },
  {
    id: 'student-agency',
    question: 'You are a student software agency — how do you guarantee production quality?',
    answer:
      'Our 5-engineer core team ships through four strict gates: written discovery spec, architecture blueprint, weekly live staging slices, and automated telemetry verification. You speak directly with the engineers writing and testing your code.',
  },
  {
    id: 'timeline',
    question: 'How quickly can we launch a real v1?',
    answer:
      'Most custom web applications and focused AI tools launch in 4 to 7 weeks. You receive clickable direction inside the first 9 days and a live staging URL every single week after that.',
  },
  {
    id: 'ai-reliability',
    question: 'How do you keep AI features accurate instead of brittle prompt wrappers?',
    answer:
      'We design retrieval grounded in your own data, enforce structured JSON schemas, track token cost and P95 latency, and build automated evaluation suites run before every prompt or model update.',
  },
];
