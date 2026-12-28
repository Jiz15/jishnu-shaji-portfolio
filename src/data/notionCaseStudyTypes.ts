export interface CaseStudyImageRef {
  src: string;
  caption?: string;
}

export type CaseStudyBlock =
  | { type: 'subheading'; title: string; subtitle?: string }
  | { type: 'paragraph'; text: string; italic?: boolean; emphasisPrefix?: string }
  | { type: 'list'; title?: string; ordered?: boolean; items: string[] }
  | { type: 'callout'; label: string; text: string; tone?: 'accent' | 'note' | 'muted' }
  | { type: 'flow'; label?: string; steps: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'cards'; columns?: 2 | 3 | 4; items: { title: string; description: string; badge?: string }[] }
  | { type: 'images'; columns?: 1 | 2 | 3 | 4 | 5; items: CaseStudyImageRef[] }
  | {
      type: 'video';
      kind: 'mp4' | 'youtube';
      src: string;
      caption: string;
      embedUrl?: string;
    }
  | {
      type: 'prototype';
      title: string;
      description: string;
      src: string;
    }
  | {
      type: 'ticket-interactive';
      widget: 'environments' | 'flow-toggle' | 'scenario-states' | 'architecture';
    };

export interface CaseStudySection {
  id: string;
  navLabel: string;
  number: string;
  title: string;
  muted?: boolean;
  blocks: CaseStudyBlock[];
}

export interface CaseStudyDocument {
  id: 'touchtraks' | 'school-erp' | 'hastenway' | 'ticket-management';
  caseNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  accentColor: string;
  heroBgTint: string;
  coverImage: CaseStudyImageRef;
  metadata: { label: string; value: string }[];
  sections: CaseStudySection[];
  nextProject: {
    id: 'touchtraks' | 'school-erp' | 'hastenway' | 'ticket-management';
    label: string;
  };
}
