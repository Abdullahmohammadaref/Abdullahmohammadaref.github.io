export type CaseStudySection = 'experience' | 'project';

export type DiagramId =
  | 'code-chat-pipeline'
  | 'flow-pipeline'
  | 'cars-pipeline'
  | 'drivebase-architecture'
  | 'drivebase-domain-map'
  | 'ecommerce-architecture'
  | 'ecommerce-erd'
  | 'fairshare-sync'
  | 'fairshare-erd'
  | 'airline-uml'
  | 'airline-concurrency';

export type EvalWidgetId = 'flow-eval' | 'cars-eval';

export interface HighlightCard {
  index: string;
  title: string;
  body: string;
}

export interface DecisionItem {
  index: string;
  title: string;
  body: string;
  tradeoff: string;
}

export interface NumberedRow {
  num: string;
  title: string;
  body: string;
  subpoints?: Array<{
    label: string;
    body: string;
  }>;
}

export interface MediaSlot {
  label: string;
  title: string;
  placeholder: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface CodeBlockSpec {
  label: string;
  code: string;
}

export interface CaseStudyItem {
  slug: string;
  section: CaseStudySection;
  breadcrumbParent: string;
  backLabel: string;
  backHash: '#experience' | '#projects';
  title: string;
  hook: string;
  statusLabel?: string;
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
  videoUrl?: string;
  reportUrl?: string;
  screenshots?: ProjectScreenshot[];
  problemParagraphs: string[];
  buildParagraphs: string[];
  diagrams?: Array<{
    id: DiagramId;
    title: string;
    caption?: string;
  }>;
  mediaSlots?: MediaSlot[];
  highlights: HighlightCard[];
  codePreview?: CodeBlockSpec;
  decisions: DecisionItem[];
  evalWidget?: EvalWidgetId;
  challenges: NumberedRow[];
  nextSteps: NumberedRow[];
}
