import type { PortfolioCardItem } from '../src/data/portfolioItems';
import type { CaseStudyItem } from '../src/types/caseStudy';

export function buildPortfolioMarkdown(
  experiences: PortfolioCardItem[],
  projects: PortfolioCardItem[],
  caseStudies: Record<string, CaseStudyItem>,
): string;
