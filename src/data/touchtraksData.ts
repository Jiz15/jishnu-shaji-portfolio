import type { CaseStudyDocument } from './notionCaseStudyTypes';

export const TOUCHTRAKS_CASE_STUDY: CaseStudyDocument = {
  id: 'touchtraks',
  caseNumber: 'CASE STUDY 01',
  eyebrow: 'Touchtraks · B2B Fleet Management & Telematics',
  title: 'Designing a Scalable Fleet Management Experience',
  subtitle:
    'Transforming a traditional GPS tracking application into an organised, scalable and context-driven fleet management platform that connects real-time monitoring, historical analysis and operational decision-making.',
  accentColor: '#10B981',
  heroBgTint: '#0B3B2E',
  coverImage: {
    src: './case-studies/touchtraks/cover.png',
    caption: 'Touchtraks fleet management and telematics platform cover',
  },
  metadata: [
    { label: 'Product & Organisation', value: 'Touchtraks · Touchworld Technology LLC' },
    { label: 'Role', value: 'UI/UX Designer → Design Team Lead' },
    { label: 'Industry & Platform', value: 'Fleet Management & Telematics · Web & Mobile' },
    {
      label: 'Design Scope',
      value: 'Discovery, IA, UX/UI, Interaction Design, Prototyping & Leadership',
    },
  ],
  nextProject: { id: 'school-erp', label: 'Next: School ERP' },
  sections: [
    {
      id: 'tt-01',
      navLabel: '01 Overview',
      number: '01–02',
      title: 'Project Overview, Ecosystem & Role',
      blocks: [
        {
          type: 'paragraph',
          text: 'Touchtraks is a fleet management and GPS tracking platform designed to help businesses monitor, manage and optimise their vehicle operations. While the traditional version provided core GPS tracking, it struggled with scalability, readability, scannability and information organisation as fleets grew to hundreds or thousands of vehicles.',
        },
        {
          type: 'paragraph',
          text: 'My involvement began with independently designing the mobile application and gradually expanded into redesigning the web platform, complex operational workflows and taking on design leadership responsibilities alongside the product owner, project manager and developers.',
        },
        {
          type: 'video',
          kind: 'youtube',
          src: 'https://youtu.be/5NU4uvgBLKo?si=wIHoe44B0MpjO2-Y',
          embedUrl: 'https://www.youtube.com/embed/5NU4uvgBLKo',
          caption: 'Touchtraks product walkthrough video',
        },
        {
          type: 'cards',
          columns: 3,
          items: [
            { badge: 'APP 01', title: 'Web Application', description: 'Live dispatch workspace, historical playback, fuel & fleet admin.' },
            { badge: 'APP 02', title: 'Admin Mobile App', description: 'On-the-go fleet status, vehicle details, alerts & maintenance approvals.' },
            { badge: 'APP 03', title: 'Driver Mobile App', description: 'Inspection checklists, assigned jobs, punch in/out & defect logging.' },
          ],
        },
        {
          type: 'list',
          title: 'Core product capabilities covered across the ecosystem',
          items: [
            'Live vehicle tracking, historical route playback and route comparison.',
            'Fleet, driver, vehicle allocation, maintenance and expense management.',
            'Fuel monitoring, temperature monitoring, camera integration and sensor event configuration.',
            'Alerts, notifications, operational exceptions and PDF reports & analytics.',
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/touchtraks/ecosystem-diagram.png',
              caption: 'Touchtraks product ecosystem overview',
            },
          ],
        },
      ],
    },
    {
      id: 'tt-03',
      navLabel: '03 Legacy Audit',
      number: '03–04',
      title: 'Understanding the Existing Product & Mobile First Steps',
      blocks: [
        {
          type: 'paragraph',
          text: 'Before proposing solutions, I audited the legacy Touchtraks application across live tracking, fleet tables, vehicle details and map controls. The existing interface did not lack functionality—its primary challenge was information presentation, dense tables, fragmented toolbars and poor scannability for large fleets (1,000+ vehicles).',
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/legacy-1.png', caption: 'Legacy Touchtraks interface 01' },
            { src: './case-studies/touchtraks/legacy-2.png', caption: 'Legacy Touchtraks interface 02' },
            { src: './case-studies/touchtraks/legacy-3.png', caption: 'Legacy Touchtraks interface 03' },
            { src: './case-studies/touchtraks/legacy-4.png', caption: 'Legacy Touchtraks interface 04' },
          ],
        },
        {
          type: 'cards',
          columns: 4,
          items: [
            { badge: 'A', title: 'Limited Scalability', description: 'Built for small fleets; finding vehicles among 1,000+ units was slow.' },
            { badge: 'B–C', title: 'Readability & Scannability', description: 'Dense tables blurred primary status, location, and exception cues.' },
            { badge: 'D–F', title: 'Fragmented Navigation', description: 'Controls split across toolbars, icon bars, and disconnected pages.' },
            { badge: 'G–H', title: 'Map vs. Data Tension', description: 'Needed persistent map visibility alongside rich telemetry expansion.' },
          ],
        },
        { type: 'subheading', title: 'Starting with the Mobile Experience' },
        {
          type: 'flow',
          label: 'Initial Mobile Workflow',
          steps: ['Login', 'Dashboard', 'Fleet List', 'Live Tracking Map', 'Vehicle Details'],
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/mobile-designs.png', caption: 'Initial mobile application UI exploration' },
            { src: './case-studies/touchtraks/mobile-live-tracking.png', caption: 'Mobile live tracking prototype flow' },
          ],
        },
        {
          type: 'callout',
          label: 'Research Note',
          tone: 'muted',
          text: 'These findings reflect product and interaction assessment of the existing system; formal end-user usability evidence is tracked separately.',
        },
      ],
    },
    {
      id: 'tt-05',
      navLabel: '05–07 Research & Hierarchy',
      number: '05–07',
      title: 'Discovery, Modular Business Model & Hierarchy',
      blocks: [
        {
          type: 'paragraph',
          text: 'As my work expanded into the web platform, discovery combined legacy product analysis, stakeholder discussions, workflow mapping and competitor studies (Forward GPS, Trakzee, Locator.ae) across fleet lists, live maps, historical playback and reporting.',
        },
        {
          type: 'images',
          columns: 3,
          items: [
            { src: './case-studies/touchtraks/competitor-1.png', caption: 'Competitor study reference 01' },
            { src: './case-studies/touchtraks/competitor-2.png', caption: 'Competitor study reference 02' },
            { src: './case-studies/touchtraks/competitor-3.png', caption: 'Competitor study reference 03' },
          ],
        },
        { type: 'subheading', title: 'Designing for Modular Subscriptions & Multi-Tenant Hierarchies' },
        {
          type: 'paragraph',
          text: 'Customers subscribe only to the modules they need (Fuel, Temperature, Cameras, Maintenance, Delivery, Expenses, Alerts). Simultaneously, the platform serves Super Admins (Touchworld), Distributors/Resellers, Company Admins, Fleet Operators, Ops Staff, and Drivers—requiring role-based navigation and dynamic vehicle capabilities without UI bloat.',
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/modular-structure.png', caption: 'Modular subscription product architecture' },
            { src: './case-studies/touchtraks/org-hierarchy.png', caption: 'Multi-level organisational & reseller hierarchy' },
          ],
        },
      ],
    },
    {
      id: 'tt-08',
      navLabel: '08–10 Problem & Concepts',
      number: '08–10',
      title: 'Problem Definition & Early Design Explorations',
      blocks: [
        {
          type: 'callout',
          label: 'Primary Problem Statement',
          tone: 'accent',
          text: 'How might we transform a traditional GPS tracking interface into an organised, scalable and information-rich operational workspace that enables fleet operators to monitor, investigate and analyse vehicle activities without overwhelming them with information or unnecessary navigation?',
        },
        { type: 'subheading', title: 'Concept A — Visual Modernisation' },
        {
          type: 'paragraph',
          text: 'Explored an expressive dashboard with gradients, automotive imagery and graphical cards covering fleet status, alerts, maintenance and attendance—later critiqued because decorative treatments competed with dense operational data.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            { src: './case-studies/touchtraks/concept-a-visual.png', caption: 'Concept A — Visual modernisation dashboard' },
          ],
        },
        { type: 'subheading', title: 'Concept B — Operational Analytics Dashboard' },
        {
          type: 'paragraph',
          text: 'Expanded analytics covering overspeeding, excessive idling, distance, fuel consumption, tolls, maintenance costs and delivery summaries—highlighting the need for stronger visual hierarchy.',
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/concept-b-analytics-1.png', caption: 'Concept B — Analytics dashboard view 01' },
            { src: './case-studies/touchtraks/concept-b-analytics-2.png', caption: 'Concept B — Analytics dashboard view 02' },
          ],
        },
        { type: 'subheading', title: 'Concept C — Map-Centric Tracking' },
        {
          type: 'paragraph',
          text: 'Maximised map visibility via a compact vertical vehicle selector and floating panel, revealing a trade-off where reduced card metadata made scanning large fleets slower.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            { src: './case-studies/touchtraks/concept-c-map.jpg', caption: 'Concept C — Early map-centric tracking exploration' },
          ],
        },
        {
          type: 'table',
          headers: ['Concept', 'Strength', 'Potential Trade-off'],
          rows: [
            ['Visual modernisation', 'Distinct visual identity', 'Decorative complexity'],
            ['Analytics dashboard', 'Comprehensive operational overview', 'High information density'],
            ['Map-centric tracking', 'Greater geographical visibility', 'Limited at-a-glance vehicle information'],
          ],
        },
      ],
    },
    {
      id: 'tt-11',
      navLabel: '11–14 Live Tracking System',
      number: '11–14',
      title: 'Live Tracking Architecture, Progressive Disclosure & Scalability',
      blocks: [
        {
          type: 'paragraph',
          text: 'Live tracking was restructured into a single contextual workspace balancing three activities: Monitor (Fleet List), Contextualise (Central Map), and Investigate/Analyse (Vehicle Detail Panel).',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            { src: './case-studies/touchtraks/live-tracking-ia.png', caption: 'Live tracking information architecture diagram' },
          ],
        },
        { type: 'subheading', title: 'Exploring Alternative Workspace Layouts' },
        {
          type: 'images',
          columns: 3,
          items: [
            { src: './case-studies/touchtraks/layout-vertical.png', caption: 'Vertical fleet list iteration' },
            { src: './case-studies/touchtraks/layout-horizontal.png', caption: 'Horizontal fleet list iteration' },
            { src: './case-studies/touchtraks/layout-compact.png', caption: 'Compact vehicle selector iteration' },
          ],
        },
        {
          type: 'table',
          headers: ['Layout', 'Advantage', 'Potential Limitation'],
          rows: [
            ['Vertical fleet list', 'Improved information scanning', 'Reduced map space'],
            ['Horizontal fleet list', 'Greater horizontal map visibility', 'Limited simultaneous vehicle visibility'],
            ['Compact vehicle selector', 'Maximum map visibility', 'Limited immediate vehicle information'],
            ['Expandable fleet list + detail panel', 'Flexible information access', 'Requires careful panel and interaction management'],
          ],
        },
        { type: 'subheading', title: 'Key Design Decision — 3-Level Progressive Disclosure' },
        {
          type: 'paragraph',
          text: 'Level 1 surfaces at-a-glance identity, status, duration, speed and fuel; Level 2 expands in-place for driver, ignition and odometer details; Level 3 opens the dedicated tabbed Vehicle Details panel without losing map context.',
        },
        {
          type: 'images',
          columns: 3,
          items: [
            { src: './case-studies/touchtraks/card-default.png', caption: 'Level 1 — Default scannable vehicle card' },
            { src: './case-studies/touchtraks/card-expanded.png', caption: 'Level 2 — Expandable in-list vehicle details' },
            { src: './case-studies/touchtraks/detail-panel.png', caption: 'Level 3 — Contextual right-hand vehicle detail panel' },
          ],
        },
        {
          type: 'video',
          kind: 'mp4',
          src: './case-studies/touchtraks/card-expansion.mp4',
          caption: 'Interactive expandable vehicle card transition',
        },
        { type: 'subheading', title: 'Scalability (1,000+ Vehicles) & Final Three-Part Workspace' },
        {
          type: 'paragraph',
          text: 'Supported large fleets via zoom-level vehicle clustering, fast search, operational status filters (Moving, Idling, Stopped, Inactive, No data, Garage), fleet groups, collapsible panels and unified contextual navigation.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            { src: './case-studies/touchtraks/vehicle-clustering.png', caption: 'Map clustering across zoom levels for large fleets' },
          ],
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/refined-live-tracking.png', caption: 'Refined three-part live tracking workspace' },
            { src: './case-studies/touchtraks/refined-live-tracking-angled.jpg', caption: 'Final live tracking presentation showcase' },
          ],
        },
      ],
    },
    {
      id: 'tt-15',
      navLabel: '15–19 Ops & Mobile Ecosystem',
      number: '15–19',
      title: 'Historical Analysis, Operational Modules & Evolving Scale',
      blocks: [
        { type: 'subheading', title: '15. Historical Tracking, Route Playback & Fuel Analysis' },
        {
          type: 'paragraph',
          text: 'Operators switch directly from a vehicle’s detail panel to view historical routes annotated with idle, excessive idle, stoppage and trip markers, inspect journeys via interactive route playback, and compare historical routes for potential efficiency insights.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            { src: './case-studies/touchtraks/historical-route.png', caption: 'Historical route visualisation with idle and stoppage markers' },
          ],
        },
        {
          type: 'video',
          kind: 'mp4',
          src: './case-studies/touchtraks/route-playback.mp4',
          caption: 'Interactive historical route playback demonstration',
        },
        { type: 'subheading', title: '16–17. Expanding Workflows & Reusable Sensor Profiles' },
        {
          type: 'paragraph',
          text: 'The platform grew to connect Fleet Maintenance approvals, Vehicle & Driver Allocation, Fuel Monitoring, Alerts, PDF Analytics, Expenses, Vehicle Camera Integration, and proposed Reusable Sensor Configuration Profiles with bulk assignment across 1,000+ vehicles.',
        },
        {
          type: 'flow',
          label: 'Maintenance Workflow',
          steps: [
            'Maintenance Request',
            'Approval',
            'Garage Assignment',
            'Quotation & Approval',
            'Execution',
            'Billing & History',
          ],
        },
        {
          type: 'images',
          columns: 2,
          items: [
            { src: './case-studies/touchtraks/maintenance-workflow.png', caption: 'Fleet maintenance approval & billing workflow' },
            { src: './case-studies/touchtraks/allocation-workflow.png', caption: 'Vehicle and driver project allocation workflow' },
            { src: './case-studies/touchtraks/sensor-config-profile.png', caption: 'Reusable sensor parameter & event configuration profiles' },
            { src: './case-studies/touchtraks/evolving-requirements.png', caption: 'Iterative architecture adapting to evolving module requirements' },
          ],
        },
        {
          type: 'callout',
          label: '18. Mobile Ecosystem Scope (Admin & Driver)',
          tone: 'muted',
          text: 'Admin mobile supports monitoring, alerts, renewals, expenses and reports. Driver mobile supports Punch In → Vehicle Inspection → Assigned Job → Job Execution → Post-trip Inspection → Punch Out.',
        },
      ],
    },
    {
      id: 'tt-20',
      navLabel: '20–25 Leadership, Eval & Conclusion',
      number: '20–25',
      title: 'Leadership, Validation Plan, Outcomes & Reflection',
      blocks: [
        {
          type: 'paragraph',
          text: 'Touchtraks marked my progression from sole independent product designer on mobile and web into a Design Team Lead mentoring designers, running reviews, aligning cross-functional teams and shaping system-level product decisions.',
        },
        {
          type: 'table',
          headers: ['Method', 'Available Evidence'],
          rows: [
            ['Existing product assessment', 'Original application screenshots'],
            ['Stakeholder collaboration', 'Handwritten research documentation'],
            ['Competitor analysis', 'Competitors identified; detailed findings pending'],
            ['Design exploration', 'Original dashboard and tracking concepts'],
            ['Stakeholder validation', 'Internal prototype reviews'],
            ['End-user usability testing', 'Proposed — not yet established'],
          ],
        },
        {
          type: 'table',
          headers: ['Evaluation Metric', 'Purpose'],
          rows: [
            ['Time to locate & inspect vehicle', 'Evaluate fleet search & readability efficiency'],
            ['Interactions per task & task completion', 'Evaluate contextual workspace navigation'],
            ['Historical event & playback comprehension', 'Evaluate route investigation clarity'],
            ['Bulk vehicle configuration time', 'Evaluate administrative scalability'],
          ],
        },
        {
          type: 'callout',
          label: 'Key Learnings & Reflection',
          tone: 'accent',
          text: 'Designing for scale changes the nature of the problem. Visual modernisation alone is insufficient—context, scannability, progressive disclosure and systems thinking turn fragmented GPS tracking into an understandable operational workspace. Measured business outcomes remain separated as future validation benchmarks.',
        },
      ],
    },
  ],
};
