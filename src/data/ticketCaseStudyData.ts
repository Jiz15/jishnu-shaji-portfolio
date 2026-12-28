export interface FrictionPoint {
  index: string;
  title: string;
  description: string;
}

export interface ProductEnvironment {
  name: string;
  scope: string;
  isolatedAssets: string[];
}

import type { CaseStudyDocument } from './notionCaseStudyTypes';

export interface FlowStep {
  step: string;
  title: string;
  detail: string;
  tag?: string;
  highlight?: 'friction' | 'human-gate' | 'reuse';
}

export interface ActionStateScenario {
  id: 'proposed' | 'awaiting' | 'executing' | 'verified' | 'escalate';
  label: string;
  badgeColor: string;
  summary: string;
  aiAction: string;
  evidenceSource: string;
  agentControl: string;
  uncertaintyNote: string;
}

export interface ArchitectureLayer {
  layer: string;
  title: string;
  responsibility: string;
}

export interface DirectionOption {
  index: string;
  title: string;
  summary: string;
  limitationOrOpportunity: string;
  isSelected?: boolean;
}

export const TICKET_METADATA = [
  { label: 'Role', value: 'UX/UI Designer · UX Research & AI Exploration' },
  { label: 'Product', value: 'Enterprise Ticket Management System' },
  { label: 'Domain', value: 'School ERP & Multi-Product Support' },
  { label: 'Project Type', value: 'Existing Product Design + Proposed AI Concept' },
];

export const PROJECT_STATUS_SUMMARY = [
  {
    heading: 'Completed / Explored in Original Work',
    tone: 'completed' as const,
    items: [
      'Initial product context & stakeholder discussions',
      'Requirements exploration & support-process mapping',
      'Competitor & secondary market research (incl. Zoho Desk)',
      'Original ticket management UI/UX product design',
    ],
  },
  {
    heading: 'Proposed / Concept Exploration',
    tone: 'proposed' as const,
    items: [
      'Agentic AI-assisted ticket-resolution concept',
      'Product-isolated AI workflow & approval controls',
      'Interactive Antigravity prototype demonstration',
      'Planned exploratory usability evaluation',
    ],
  },
  {
    heading: 'Not Yet Established',
    tone: 'pending' as const,
    items: [
      'Direct contextual research with live support agents',
      'Production AI integration & API feasibility audit',
      'Measured workload or resolution-time reduction',
      'Validated usability outcomes from real usage',
    ],
  },
];

export const KEY_FRICTION_POINTS: FrictionPoint[] = [
  {
    index: '01',
    title: 'Repeated Issue Resolution',
    description:
      'Support teams repeatedly solved similar problems because historical resolutions were buried inside closed tickets.',
  },
  {
    index: '02',
    title: 'Context Switching',
    description:
      'Agents jumped across multiple screens to gather conversation threads, attachments, customer context, and guides.',
  },
  {
    index: '03',
    title: 'Knowledge Loss',
    description:
      'Successful fixes remained isolated inside individual tickets instead of becoming reusable organizational knowledge.',
  },
  {
    index: '04',
    title: 'Ticket Overload',
    description:
      'Growing queues across multiple departments reduced visibility, slowed prioritization, and increased cognitive strain.',
  },
];

export const PRODUCT_ENVIRONMENTS: ProductEnvironment[] = [
  {
    name: 'School ERP',
    scope: 'Academic, attendance, fee & parent-portal support',
    isolatedAssets: ['School Support Team', 'School KB & Guides', 'Escalation Rules & Data'],
  },
  {
    name: 'Fleet Management',
    scope: 'Touchtraks vehicle telemetry & route support',
    isolatedAssets: ['Fleet Operations Team', 'Telemetry Diagnostics', 'Tenant Permissions'],
  },
  {
    name: 'Queue Management',
    scope: 'QueueTraks kiosk & branch counter workflows',
    isolatedAssets: ['Service Branch Team', 'Hardware & SLA Docs', 'Branch Access Scope'],
  },
];

export const TRADITIONAL_RESOLUTION_FLOW: FlowStep[] = [
  {
    step: '01',
    title: 'Issue Raised',
    detail: 'User reports a recurring issue from School ERP or another product channel.',
  },
  {
    step: '02',
    title: 'Ticket Assigned',
    detail: 'Agent reviews incoming queue and manually identifies the affected module.',
  },
  {
    step: '03',
    title: 'Manual Search & Context Switch',
    detail: 'Agent searches scattered docs, past closed tickets, or asks senior staff.',
    tag: 'Friction Point',
    highlight: 'friction',
  },
  {
    step: '04',
    title: 'Investigation & Escalation',
    detail: 'Troubleshooting across screens; unresolved cases bounce to engineering teams.',
    tag: 'Repeated Effort',
    highlight: 'friction',
  },
  {
    step: '05',
    title: 'Conversation & Approval',
    detail: 'Agent communicates fix to user, awaits verification/approval, and closes ticket.',
  },
  {
    step: '06',
    title: 'Save as Resolution Article',
    detail: 'Core opportunity: convert verified fixes into reusable knowledge for future tickets.',
    tag: 'Knowledge Loop',
    highlight: 'reuse',
  },
];

export const PROPOSED_AI_FLOW: FlowStep[] = [
  {
    step: '01',
    title: 'Receive & Understand Ticket',
    detail: 'AI interprets ticket intent, identifies likely category, and flags missing context.',
    tag: 'Editable by Agent',
  },
  {
    step: '02',
    title: 'Retrieve Scoped Knowledge',
    detail:
      'Searches only approved guides and resolved articles inside that product’s isolated boundary.',
    tag: 'Evidence Cited',
    highlight: 'reuse',
  },
  {
    step: '03',
    title: 'Investigate & Propose Action',
    detail:
      'Presents diagnostic check or draft reply, explaining why and flagging any uncertainty.',
  },
  {
    step: '04',
    title: 'Permissions & Approval Gate',
    detail:
      'Checks authorization rules; sensitive or uncertain actions pause for explicit human approval.',
    tag: 'Human Control',
    highlight: 'human-gate',
  },
  {
    step: '05',
    title: 'Execute & Verify Result',
    detail: 'Invokes permitted diagnostic tool/API and verifies the returned state—never assumes.',
  },
  {
    step: '06',
    title: 'Resolve or Safe Escalation',
    detail:
      'Agent completes resolution or escalates with full diagnostic & evidence history attached.',
    tag: 'Safe Fallback',
    highlight: 'human-gate',
  },
];

export const THREE_DIRECTIONS: DirectionOption[] = [
  {
    index: '01',
    title: 'Improve Ticket Organization',
    summary: 'Better categorization, priority filters, and queue visibility.',
    limitationOrOpportunity:
      'Helps manage the queue, but does not reduce the investigation effort per ticket.',
  },
  {
    index: '02',
    title: 'Conventional Rule Automation',
    summary: 'Predefined templates, routing rules, and static workflow triggers.',
    limitationOrOpportunity:
      'Effective for predictable cases, but brittle when issues require multi-step diagnosis.',
  },
  {
    index: '03',
    title: 'Human-Controlled Agentic AI',
    summary:
      'Context-aware interpretation, evidence retrieval, and gated assistance with permitted actions.',
    limitationOrOpportunity:
      'Selected for exploration—paired with strict transparency, approval rules, and failure handling.',
    isSelected: true,
  },
];

export const SCENARIO_ACTION_STATES: ActionStateScenario[] = [
  {
    id: 'proposed',
    label: '01 · Proposed by AI',
    badgeColor: '#6366F1',
    summary:
      'AI classifies the ticket under School ERP → Attendance Module and surfaces matching KB guidance.',
    aiAction:
      'Suggests running a read-only check on Academic Term Lock & Teacher Section Mapping for Class 8B.',
    evidenceSource: 'School ERP KB #142 · "Attendance Lock & Section Permission Checklist"',
    agentControl: 'Agent can inspect source excerpt, adjust parameters, or dismiss suggestion.',
    uncertaintyNote:
      'Confidence: Moderate — cannot confirm whether issue is permission-based or term-date cutoff without diagnostic check.',
  },
  {
    id: 'awaiting',
    label: '02 · Awaiting Approval',
    badgeColor: '#E85D04',
    summary:
      'Action requires human confirmation before querying tenant attendance configuration.',
    aiAction:
      'Queued: Read-only diagnostic query `checkClassAttendanceLock(teacherId, classId="8B")`.',
    evidenceSource: 'Policy Rule: Teacher account state checks require support-agent sign-off.',
    agentControl: 'Explicit controls: [Approve Check] · [Edit Scope] · [Take Over Manually]',
    uncertaintyNote: 'No changes have been executed; waiting on support agent decision.',
  },
  {
    id: 'executing',
    label: '03 · Executing Check',
    badgeColor: '#0284C7',
    summary: 'Scoped diagnostic request running inside isolated School ERP environment.',
    aiAction: 'Calling permitted read-only endpoint; write operations remain locked.',
    evidenceSource: 'Audit Log #9042 · Authorized by Agent at 10:14 IST',
    agentControl: 'Cancel or switch to manual investigation at any moment without losing context.',
    uncertaintyNote: 'Pending verification of API response—result not yet confirmed.',
  },
  {
    id: 'verified',
    label: '04 · Succeeded & Verified',
    badgeColor: '#10B981',
    summary:
      'Diagnostic verified: Section 8B attendance window was closed after timetable rollover.',
    aiAction:
      'Drafts clear response for teacher & links reopened-window request workflow for School Admin.',
    evidenceSource: 'Verified System State: Term Rollover Flag = TRUE (10:14:02 IST)',
    agentControl: 'Agent reviews draft reply, confirms resolution, and saves fix as reusable KB article.',
    uncertaintyNote: 'Verified against live diagnostic output; human agent sends final reply.',
  },
  {
    id: 'escalate',
    label: '05 · Failed / Uncertain → Escalate',
    badgeColor: '#DC2626',
    summary:
      'Diagnostic endpoint timed out or returned conflicting role data—AI halts rather than guessing.',
    aiAction:
      'Packages ticket summary, attempted check, KB links, and error code for Tier-2 Engineering.',
    evidenceSource: 'Diagnostic Error: `PERMISSION_SCOPE_MISMATCH` · Logged to Ticket History',
    agentControl: 'One-click Escalate to Tier-2 with full investigation trace preserved.',
    uncertaintyNote:
      'Explicitly marks failure state so the agent never mistakes an unverified attempt for a fix.',
  },
];

export const SEVEN_LAYER_ARCHITECTURE: ArchitectureLayer[] = [
  {
    layer: 'L1',
    title: 'Ticket Interface',
    responsibility: 'Unified queue, ticket detail, evidence panel, and human intervention controls.',
  },
  {
    layer: 'L2',
    title: 'AI Orchestration Layer',
    responsibility: 'Interprets ticket intent, selects diagnostic paths, and surfaces uncertainty.',
  },
  {
    layer: 'L3',
    title: 'Scoped Knowledge Retrieval',
    responsibility: 'Queries approved guides & closed resolutions strictly within the product tenant.',
  },
  {
    layer: 'L4',
    title: 'Tool & API Layer',
    responsibility: 'Exposes only explicitly permitted product diagnostics and safe actions.',
  },
  {
    layer: 'L5',
    title: 'Policy & Approval Gate',
    responsibility: 'Enforces role permissions, risk tiers, and mandatory human approval rules.',
  },
  {
    layer: 'L6',
    title: 'Execution & Verification',
    responsibility: 'Runs authorized actions and validates returned outcomes before reporting success.',
  },
  {
    layer: 'L7',
    title: 'Audit & Escalation',
    responsibility: 'Records proposals, approvals, outcomes, and structured handoffs in ticket history.',
  },
];

export const RESEARCH_LIMITATIONS = [
  'Initial discovery relied on stakeholder discussions and secondary competitor analysis—direct contextual inquiry with support agents had not yet been conducted.',
  'Need to observe which ticket types actually generate the highest repeated effort and where delays or handoffs occur.',
  'Must evaluate whether AI assistance reduces effort overall or introduces extra verification work for agents.',
];

export const EVALUATION_QUESTIONS = [
  'Can support agents understand the AI’s interpretation of an incoming ticket?',
  'Can they quickly inspect and evaluate the evidence behind a proposed resolution?',
  'Do they clearly distinguish a recommendation from a verified, completed action?',
  'Can they identify when approval or human escalation is required—and recover cleanly on failure?',
];

export const PROPOSED_MEASURES = [
  'Time spent handling a ticket (alongside baseline comparison)',
  'Resolution quality & repeat-contact rate',
  'Escalation & rework rates',
  'Perceived cognitive effort & verification workload',
  'Incorrect or unauthorized action rate',
  'Share of cases safely assisted without compromising trust',
];

export const TICKET_MANAGEMENT_CASE_STUDY: CaseStudyDocument = {
  id: 'ticket-management',
  caseNumber: 'CASE STUDY 04',
  eyebrow: 'Ticket Management · Existing Product + AI Concept Exploration',
  title:
    'How might we reduce the cognitive and operational workload of support teams handling large volumes of tickets?',
  subtitle:
    'A UX case study exploring the evolution of an existing ticket management system—built initially for School ERP and reusable across products—into a more intelligent, human-controlled support experience.',
  accentColor: '#6366F1',
  heroBgTint: '#1E1B4B',
  coverImage: {
    src: './case-studies/ticket/cover.png',
    caption: 'Enterprise Ticket Management + Human-Controlled AI Concept Cover',
  },
  metadata: [
    { label: 'Role', value: 'UX/UI Designer · UX Research & AI concept exploration' },
    { label: 'Product', value: 'Enterprise ticket management system' },
    { label: 'Domain', value: 'School ERP and other enterprise products' },
    { label: 'Tools & Status', value: 'Figma, Antigravity · Original Product + AI Exploration' },
  ],
  nextProject: { id: 'touchtraks', label: 'Next: Touchtraks' },
  sections: [
    {
      id: 'tm-01',
      navLabel: '01 Overview',
      number: '01',
      title: 'Overview & Project Transparency',
      blocks: [
        {
          type: 'paragraph',
          text: 'Support teams handle incoming issues, investigate problems, search for solutions, communicate with users and coordinate resolutions. As ticket volumes and operational complexity grow, managing tickets alone may not be enough to help teams work efficiently.',
        },
        {
          type: 'paragraph',
          text: 'This project began with a client requirement for a ticket management system to support its School ERP product, with a broader goal of building a reusable ticketing capability serving Fleet Management and Queue Management too. Revisiting the project led to exploring Agentic AI to help agents investigate recurring issues while keeping people informed and in control.',
        },
        {
          type: 'callout',
          label: 'Project status',
          tone: 'accent',
          text: 'The original product work and the proposed AI-assisted direction are distinct. The AI experience is a design exploration; its implementation, usability and operational impact must be validated before they can be claimed as outcomes.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/ticket/overview.png',
              caption: '01 · Ticket Management Overview & Evolution',
            },
          ],
        },
      ],
    },
    {
      id: 'tm-02',
      navLabel: '02 Context',
      number: '02',
      title: 'Background and Product Context',
      blocks: [
        {
          type: 'paragraph',
          text: 'An important requirement was reusability across multiple product environments without sharing a single merged workspace. Each product operates in its own dedicated ticketing environment with isolated support teams, ticket histories, knowledge bases, escalation rules, and permissions.',
        },
        {
          type: 'ticket-interactive',
          widget: 'environments',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/ticket/product-envs.png',
              caption: '02 · Reusable Core with Isolated Product Environments',
            },
          ],
        },
      ],
    },
    {
      id: 'tm-03',
      navLabel: '03 Problem',
      number: '03–05',
      title: 'Problem, Discovery & Design Opportunity',
      blocks: [
        {
          type: 'paragraph',
          text: 'In a traditional resolution workflow, support agents manually review tickets, search documentation or closed issues, troubleshoot, communicate, and escalate. Each recurring ticket repeats parts of that investigation.',
        },
        {
          type: 'images',
          columns: 2,
          items: [
            {
              src: './case-studies/ticket/traditional-workflow.png',
              caption: '03 · Traditional Manual Ticket Resolution Process',
            },
            {
              src: './case-studies/ticket/zoho-desk.png',
              caption: '04 · Competitor Reference — Zoho Desk Helpdesk Exploration',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Discovery combined stakeholder discussions with secondary competitor analysis (including Zoho Desk). Direct contextual inquiry with support agents remains an open research step to validate which ticket types generate the greatest repeated workload.',
        },
        {
          type: 'images',
          columns: 2,
          items: [
            {
              src: './case-studies/ticket/research-limitations.png',
              caption: '04 · Discovery Research Limitations & Open Questions',
            },
            {
              src: './case-studies/ticket/directions-hypothesis.png',
              caption: '05 · Strategic Directions & Agentic AI Hypothesis',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Design Hypothesis (To Be Evaluated)',
          tone: 'note',
          text: 'If support agents receive context-aware investigation, evidence-backed recommendations and controlled assistance with permitted actions, they might spend less effort on repetitive tasks while retaining control over important decisions.',
        },
      ],
    },
    {
      id: 'tm-06',
      navLabel: '06 Workflow',
      number: '06',
      title: 'Proposed Solution: AI-Assisted Support Workflow',
      blocks: [
        {
          type: 'paragraph',
          text: 'Compare the traditional ticket-resolution loop against the proposed six-step Agentic AI workflow—moving from ticket interpretation and scoped knowledge retrieval through explicit approval gates, verified tool execution, and safe escalation.',
        },
        {
          type: 'ticket-interactive',
          widget: 'flow-toggle',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/ticket/proposed-ai-workflow.png',
              caption: '06 · Proposed Six-Step Human-Controlled AI Support Workflow',
            },
          ],
        },
      ],
    },
    {
      id: 'tm-07',
      navLabel: '07–08 Scenario',
      number: '07–08',
      title: 'Example Scenario & Designing for Trust, Control and Failure',
      blocks: [
        {
          type: 'paragraph',
          text: 'To ground the concept in a realistic School ERP workflow, a teacher submits a ticket: “I am unable to mark attendance for my class in School ERP.” Because AI outputs can be uncertain or require authorization, the interface separates five non-interchangeable action states:',
        },
        {
          type: 'ticket-interactive',
          widget: 'scenario-states',
        },
      ],
    },
    {
      id: 'tm-09',
      navLabel: '09–10 Architecture & Prototype',
      number: '09–10',
      title: 'Product Architecture & Live Interactive Prototype',
      blocks: [
        {
          type: 'paragraph',
          text: 'A conceptual seven-layer architecture separates ticket UI oversight from AI orchestration, tenant-scoped knowledge retrieval, policy/approval checks, verified API execution, and audit logs.',
        },
        {
          type: 'ticket-interactive',
          widget: 'architecture',
        },
        {
          type: 'prototype',
          title: 'Touchworld Ticketing Demo — Live Interactive Prototype',
          description:
            'Built as a research and design artifact to test whether support agents can inspect AI evidence, approve or reject actions, understand uncertainty, and retain control of resolution.',
          src: './case-studies/ticket/Touchworld_ticketing_demo.html',
        },
      ],
    },
    {
      id: 'tm-11',
      navLabel: '11–13 Evaluation & Status',
      number: '11–13',
      title: 'Evaluation Plan, Reflection & Status Summary',
      blocks: [
        {
          type: 'list',
          title: 'Research limitations before claiming outcomes',
          items: RESEARCH_LIMITATIONS,
        },
        {
          type: 'list',
          title: 'Usability evaluation research questions',
          ordered: true,
          items: EVALUATION_QUESTIONS,
        },
        {
          type: 'cards',
          columns: 3,
          items: PROJECT_STATUS_SUMMARY.map((bucket) => ({
            badge:
              bucket.tone === 'completed'
                ? 'COMPLETED'
                : bucket.tone === 'proposed'
                  ? 'IN PROGRESS'
                  : 'PENDING EVIDENCE',
            title: bucket.heading,
            description: bucket.items.join(' · '),
          })),
        },
        {
          type: 'callout',
          label: 'Reflection and learnings',
          tone: 'accent',
          text: 'Introducing AI does not automatically improve a workflow. A useful AI experience depends on selecting an appropriate problem, respecting isolated tenant boundaries, designing for failure as carefully as for success, and validating directly with support agents.',
        },
      ],
    },
  ],
};
