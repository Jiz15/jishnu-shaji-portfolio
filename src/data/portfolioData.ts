export type SectionId = 'home' | 'studio' | 'works' | 'capabilities' | 'timeline' | 'connect' | 'art';

export type PortfolioView = 'portfolio' | 'art' | 'case-study';

export type ArtMedium = 'All' | 'Pencil Drawing' | 'Painting' | 'Digital Art';

export interface ArtPiece {
  id: string;
  index: string;
  title: string;
  medium: Exclude<ArtMedium, 'All'>;
  surface: string;
  year: string;
  notes: string;
  imageSrc?: string;
  palette: [string, string, string];
}

export interface NavItem {
  index: string;
  id: SectionId;
  label: string;
  count?: number;
}

export interface PracticeMetric {
  value: string;
  accentSuffix?: string;
  label: string;
}

export type PreviewVariant = 'fleet' | 'school-erp' | 'queue' | 'logistics' | 'ticket';

export interface CaseStudySlide {
  eyebrow: string;
  headline: string;
  body: string;
  visualType: 'overview' | 'screens' | 'outcome';
  stats?: { label: string; value: string }[];
}

export interface CaseStudy {
  id: string;
  index: string;
  badge: string;
  category: string;
  year: string;
  title: string;
  stylizedTitle: string;
  summary: string;
  categoryLabel: string;
  previewVariant: PreviewVariant;
  previewImage?: string;
  role: string;
  industry: string;
  services: string[];
  takeoverBg: string;
  takeoverSurface: string;
  takeoverText: string;
  takeoverMuted: string;
  accentColor: string;
  capsuleBg: string;
  highlights: string[];
  outcome: string;
  hasDedicatedPage?: boolean;
  slides: CaseStudySlide[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  shortDescription: string;
  expandedDescription: string;
  coreSkills: string[];
  relatedWorkIds: string[];
}

export interface CareerRole {
  title: string;
  badge: string;
  isCurrent: boolean;
  period: string;
  description: string;
  delayMs: number;
}

export interface ContactRow {
  code: string;
  label: string;
  value: string;
  href?: string;
  isCopyable?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { index: '01', id: 'home', label: 'Home' },
  { index: '02', id: 'works', label: 'Work' },
  { index: '03', id: 'capabilities', label: 'Capabilities' },
  { index: '04', id: 'timeline', label: 'Timeline' },
  { index: '05', id: 'art', label: 'Art' },
];

export const ART_MEDIUMS: ArtMedium[] = ['All', 'Pencil Drawing', 'Painting', 'Digital Art'];

export const ART_PIECES: ArtPiece[] = [
  {
    id: 'arjun-ashokan-portrait',
    index: '01',
    title: 'Arjun Ashokan Portrait',
    medium: 'Pencil Drawing',
    surface: 'Graphite & Charcoal on Drawing Paper',
    year: '2024',
    notes: 'Detailed realism portrait studying expressive eye highlights, beard texture, and soft tonal shading.',
    imageSrc: './art/1000223197.jpg',
    palette: ['#D4D4D4', '#525252', '#171717'],
  },
  {
    id: 'thechikkotukav-raman',
    index: '02',
    title: 'Thechikkotukav Raman',
    medium: 'Pencil Drawing',
    surface: 'Pencil & Stipple Shading on Paper',
    year: '2024',
    notes: 'Observational study in layered graphite and fine stippling capturing skin folds, contrast, and stance.',
    imageSrc: './art/1000301064.jpg',
    palette: ['#F4F4F5', '#52525B', '#18181B'],
  },
  {
    id: 'surya-retro',
    index: '03',
    title: 'Surya - Retro',
    medium: 'Painting',
    surface: 'Gouache & Ink in Sketchbook',
    year: '2024',
    notes: 'Bold warm-toned character painting combining flat shadow planes, brush linework, and fiery yellow highlights.',
    imageSrc: './art/1000301062.jpg',
    palette: ['#C85A32', '#FACC15', '#1C1917'],
  },
  {
    id: 'amsham',
    index: '04',
    title: 'Amsham',
    medium: 'Digital Art',
    surface: 'Digital Illustration · Procreate',
    year: '2025',
    notes: 'Stylized portrait illustration exploring warm burnt-orange backlighting, clean ink contours, and expressive gaze.',
    imageSrc: './art/1000456770.jpg',
    palette: ['#D96B27', '#8D4925', '#141110'],
  },
  {
    id: 'yaaradi-nee-mohini',
    index: '05',
    title: 'Yaaradi Nee Mohini',
    medium: 'Digital Art',
    surface: 'Digital Illustration · Procreate',
    year: '2024',
    notes: 'Stylized digital group portrait balancing deep cobalt drapery against a glowing golden-chartreuse backdrop.',
    imageSrc: './art/1000465168.jpg',
    palette: ['#EAB308', '#1D4ED8', '#1E1B18'],
  },
  {
    id: 'zenitsu-demon-slayer',
    index: '06',
    title: 'Zenitsu - Demon Slayer',
    medium: 'Digital Art',
    surface: 'Digital Painting · Procreate',
    year: '2024',
    notes: 'High-contrast nocturnal character lighting study focusing on rim light and glowing amber highlights.',
    imageSrc: './art/1000387490.jpg',
    palette: ['#F59E0B', '#FEF3C7', '#09090B'],
  },
  {
    id: 'falguni-pathak',
    index: '07',
    title: 'Falguni Pathak',
    medium: 'Digital Art',
    surface: 'Digital Portrait Illustration',
    year: '2025',
    notes: 'Vibrant editorial digital portrait blending crisp ink line art, vivid yellow and teal blocking, and hand-drawn soundwave strokes.',
    imageSrc: './art/IMG-20260602-WA0017.jpg',
    palette: ['#FACC15', '#10B981', '#111827'],
  },
];

export const PRACTICE_METRICS: PracticeMetric[] = [
  { value: '04', accentSuffix: '+', label: 'Years Experience' },
  { value: '18', accentSuffix: '+', label: 'Shipped Products' },
  { value: '99.4', accentSuffix: '%', label: 'Usability Score' },
  { value: '140', accentSuffix: '+', label: 'System Tokens' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'touchtraks',
    index: '01',
    badge: '01 / FLEET MANAGEMENT',
    category: 'FLEET TELEMETRY',
    year: '2024',
    title: 'Touchtraks',
    stylizedTitle: 'Touchtraks',
    summary:
      'Real-time vehicle tracking, route optimization, and driver telemetry designed for high-efficiency multi-tenant fleet operations.',
    categoryLabel: 'Fleet Management Solutions',
    previewVariant: 'fleet',
    previewImage: './case-studies/touchtraks/cover.png',
    role: 'Team Lead UX Designer',
    industry: 'Fleet & Mobility SaaS',
    services: ['Product Architecture', 'Design System', 'Telemetry UI'],
    takeoverBg: '#0B3B2E',
    takeoverSurface: '#12503F',
    takeoverText: '#F8FAF8',
    takeoverMuted: '#A7D7C5',
    accentColor: '#34D399',
    capsuleBg: '#10B981',
    hasDedicatedPage: true,
    highlights: [
      'Unified multi-tenant live dispatch map and telemetry timeline',
      'Alert triage hierarchy for driver safety and route anomalies',
      'Tokenized dark/light component architecture across desktop & mobile',
    ],
    outcome: 'Streamlined dispatcher response workflows across enterprise fleet operators.',
    slides: [
      {
        eyebrow: '01 / OVERVIEW',
        headline: 'Turning high-frequency vehicle telemetry into calm operational clarity.',
        body: 'Touchtraks serves fleet dispatchers monitoring hundreds of active vehicles simultaneously. I re-architected the core workspace around progressive disclosure, separating ambient map awareness from urgent driver-safety triage.',
        visualType: 'overview',
      },
      {
        eyebrow: '02 / INTERFACE SYSTEM',
        headline: 'Multi-tenant command canvas across dispatch & mobile telemetry.',
        body: 'Built a unified 140+ token design system enabling rapid white-label theming without sacrificing contrast compliance in night-shift control rooms.',
        visualType: 'screens',
      },
      {
        eyebrow: '03 / MEASURED IMPACT',
        headline: 'Faster exception resolution with zero cognitive clutter.',
        body: 'Consolidating fragmented event logs into a single spatial timeline cut dispatcher triage steps while lifting overall task usability.',
        visualType: 'outcome',
        stats: [
          { label: 'Usability Score', value: '99.4%' },
          { label: 'Design Tokens', value: '140+' },
          { label: 'Platforms', value: 'Web & iOS' },
        ],
      },
    ],
  },
  {
    id: 'school-erp',
    index: '02',
    badge: '02 / HABITAT — SCHOOL ERP',
    category: 'EDUCATION MOBILE ERP',
    year: '2024–2025',
    title: 'School ERP',
    stylizedTitle: 'School ERP',
    summary:
      'Habitat School ERP — A connected mobile experience for parents and teachers, simplifying academic activities, classroom workflows, and school communication.',
    categoryLabel: 'Mobile School Management Solution',
    previewVariant: 'school-erp',
    previewImage: './case-studies/school-erp/cover.png',
    role: 'UI/UX Designer',
    industry: 'Education · Habitat Schools',
    services: ['Requirement Analysis', 'Parent & Teacher UX', 'Prototyping'],
    takeoverBg: '#2A1810',
    takeoverSurface: '#3D2317',
    takeoverText: '#FFF9F5',
    takeoverMuted: '#FED7AA',
    accentColor: '#FDBA74',
    capsuleBg: '#E85D04',
    hasDedicatedPage: true,
    highlights: [
      'Multi-role architecture separating admin governance, faculty workflows, and parent portals',
      'Streamlined daily attendance, timetable, and examination workflows at institutional scale',
      'Structured fee billing, concession rules, and audit-ready financial reconciliation',
    ],
    outcome: 'Unified fragmented academic and administrative workflows into one coherent ERP system.',
    slides: [
      {
        eyebrow: '01 / OVERVIEW',
        headline: 'Organizing complex institutional operations around clear user roles.',
        body: 'School operations span principals, coordinators, teachers, accountants, and parents—each with distinct permissions and daily rhythms. I structured the ERP around role-focused workspaces to keep routine workflows calm and error-free.',
        visualType: 'overview',
      },
      {
        eyebrow: '02 / SYSTEM ARCHITECTURE',
        headline: 'Scalable modules across academics, attendance, fees, and communication.',
        body: 'Full case study, UX research, and design screens ready to expand from Notion documentation into a dedicated page.',
        visualType: 'screens',
      },
      {
        eyebrow: '03 / MEASURED IMPACT',
        headline: 'Consistent component patterns across complex institutional workflows.',
        body: 'Standardized navigation, form patterns, and permission-aware views across every school department.',
        visualType: 'outcome',
        stats: [
          { label: 'User Roles', value: '5+ Portals' },
          { label: 'Core Modules', value: 'Academics & Finance' },
          { label: 'Architecture', value: 'Enterprise ERP' },
        ],
      },
    ],
  },
  {
    id: 'hastenway',
    index: '03',
    badge: '03 / LOGISTICS MANAGEMENT',
    category: 'SUPPLY CHAIN',
    year: '2022–2024',
    title: 'Hastenway',
    stylizedTitle: 'Hastenway',
    summary:
      'End-to-end freight dispatch, warehouse coordination, and shipment milestone visibility across interconnected supply chain networks.',
    categoryLabel: 'Logistics Management Solution',
    previewVariant: 'logistics',
    previewImage: './case-studies/hastenway/cover.png',
    role: 'UX Designer → Team Lead',
    industry: 'Freight & Supply Chain',
    services: ['Workflow UX', 'Data Tables', 'Design Leadership'],
    takeoverBg: '#173E8A',
    takeoverSurface: '#1E4EA8',
    takeoverText: '#F8FAFF',
    takeoverMuted: '#BFDBFE',
    accentColor: '#93C5FD',
    capsuleBg: '#2157A4',
    hasDedicatedPage: true,
    highlights: [
      'Carrier assignment workflows and multi-stop manifest planning',
      'Warehouse dock scheduling with live shipment milestone tracking',
      'Exception-first operational tables for high-density dispatch teams',
    ],
    outcome: 'Connected dispatch, warehouse, and carrier visibility in one cohesive system.',
    slides: [
      {
        eyebrow: '01 / OVERVIEW',
        headline: 'Unifying freight dispatch, dock scheduling, and carrier handoffs.',
        body: 'Supply chain coordinators relied on disconnected spreadsheets to track multi-stop shipments. I led the UX evolution from core workflows through team-wide system governance.',
        visualType: 'overview',
      },
      {
        eyebrow: '02 / WORKFLOW CRAFT',
        headline: 'High-density manifest tables built for speed and zero ambiguity.',
        body: 'Engineered keyboard-friendly exception tables and timeline drawers that surface delayed legs before dock bottlenecks cascade.',
        visualType: 'screens',
      },
      {
        eyebrow: '03 / MEASURED IMPACT',
        headline: 'Cohesive visibility across every shipment milestone.',
        body: 'Dispatchers, warehouse leads, and carriers share a single source of truth from pickup allocation to final proof of delivery.',
        visualType: 'outcome',
        stats: [
          { label: 'Role Growth', value: 'IC → Lead' },
          { label: 'Timeline', value: '2022–24' },
          { label: 'Architecture', value: 'End-to-End' },
        ],
      },
    ],
  },
  {
    id: 'ticket-management',
    index: '04',
    badge: '04 / ENTERPRISE SUPPORT & AI',
    category: 'TICKET MANAGEMENT & AI EXPLORATION',
    year: '2024–2026',
    title: 'Ticket Management',
    stylizedTitle: 'Ticket Management',
    summary:
      'Enterprise ticket management system for School ERP and multi-product support teams—paired with an AI-assisted resolution concept reducing cognitive and operational workload.',
    categoryLabel: 'Resolution System & AI Case Study',
    previewVariant: 'ticket',
    previewImage: './case-studies/ticket/cover.png',
    role: 'UX/UI Designer · UX Research & AI Concept Exploration',
    industry: 'School ERP & Enterprise Support',
    services: ['Product Design', 'UX Research', 'AI Workflow Exploration'],
    takeoverBg: '#1E1B4B',
    takeoverSurface: '#282461',
    takeoverText: '#F8FAFF',
    takeoverMuted: '#C7D2FE',
    accentColor: '#A78BFA',
    capsuleBg: '#6366F1',
    hasDedicatedPage: true,
    highlights: [
      'Multi-product ticketing with strict workspace, knowledge, and permission isolation',
      'Reusable resolution knowledge loop turning closed tickets into searchable guidance',
      'Human-controlled Agentic AI concept with explicit approval, verification, and escalation states',
    ],
    outcome:
      'Dedicated case study covering base product design, multi-product architecture, and proposed AI-assisted evaluation plan.',
    slides: [],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Research & Problem Solving',
    shortDescription: 'Problem framing, requirement analysis and workflow exploration.',
    expandedDescription:
      'Understanding complex requirements, identifying usability challenges and exploring opportunities to improve product experiences through structured problem-solving.',
    coreSkills: [
      'Requirement analysis',
      'Problem framing',
      'Workflow analysis',
      'User needs identification',
      'Design exploration',
    ],
    relatedWorkIds: ['touchtraks', 'school-erp'],
  },
  {
    index: '02',
    title: 'Product & System Thinking',
    shortDescription:
      'Scalable solutions, complex workflows and interconnected product experiences.',
    expandedDescription:
      'Approaching design beyond individual screens by considering the entire product ecosystem, operational dependencies, scalability, user roles and edge cases.',
    coreSkills: [
      'Information architecture',
      'Complex workflow design',
      'Enterprise UX',
      'System scalability',
      'Role-based experiences',
    ],
    relatedWorkIds: ['touchtraks', 'school-erp', 'hastenway'],
  },
  {
    index: '03',
    title: 'Interface & Interaction Design',
    shortDescription:
      'Intuitive interfaces, consistent design patterns and cross-platform experiences.',
    expandedDescription:
      'Translating complex requirements into clear, functional and visually consistent interfaces while maintaining usability across different platforms and interaction scenarios.',
    coreSkills: [
      'UI design',
      'Interaction design',
      'Component-based design',
      'Responsive interfaces',
      'Design consistency',
    ],
    relatedWorkIds: ['touchtraks', 'school-erp'],
  },
  {
    index: '04',
    title: 'Prototyping & Design Technology',
    shortDescription: 'Rapid experimentation, AI-assisted workflows and functional prototyping.',
    expandedDescription:
      'Bridging the gap between design concepts and implementation by exploring emerging technologies, AI-assisted design workflows and interactive prototypes to communicate and validate ideas.',
    coreSkills: [
      'Rapid prototyping',
      'AI-assisted design',
      'Design-to-code workflows',
      'Frontend fundamentals',
      'Interactive experimentation',
    ],
    relatedWorkIds: ['ticket-management'],
  },
  {
    index: '05',
    title: 'Design Leadership & Collaboration',
    shortDescription: 'Team guidance, design quality and cross-functional collaboration.',
    expandedDescription:
      'Supporting design teams through mentoring, design reviews, workflow improvements and collaboration with developers and stakeholders to maintain consistent product experiences.',
    coreSkills: [
      'Team mentoring',
      'Design reviews',
      'Design quality management',
      'Developer collaboration',
      'Design workflow improvements',
    ],
    relatedWorkIds: [],
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    title: 'Team Lead UX Designer',
    badge: 'Current',
    isCurrent: true,
    period: '2024 — Present',
    description:
      'Leading UX design strategy, mentoring designers, and overseeing end-to-end product architecture.',
    delayMs: 0,
  },
  {
    title: 'UX Designer',
    badge: 'Core Product',
    isCurrent: false,
    period: 'Dec 2022 — Feb 2024',
    description:
      'Designed intuitive user flows, interactive prototypes, and scalable interface components for enterprise products.',
    delayMs: 120,
  },
];

export const CONTACT_INDEX: ContactRow[] = [
  {
    code: 'L',
    label: 'LinkedIn',
    value: 'linkedin.com/in/jishnu-shaji-0a35b1224',
    href: 'https://www.linkedin.com/in/jishnu-shaji-0a35b1224',
  },
  {
    code: 'N',
    label: 'Notion',
    value: 'Notion · Jishnu Shaji',
    href: 'https://app.notion.com/p/Jishnu-Shaji-UX-Designer-Design-Lead-4d321f5f64e7833ebea78181b06ccd1d?source=copy_link',
  },
  {
    code: 'I',
    label: 'Instagram',
    value: 'artofjiz',
    href: 'https://www.instagram.com/artofjiz?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==',
  },
];
