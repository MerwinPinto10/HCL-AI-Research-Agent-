export interface SearchResult {
  id: string;
  title: string;
  url: string;
  snippet: string;
  domain: string;
  publishDate: string;
}

export interface ResearchSummary {
  overview: string;
  keyFindings: string[];
  trends: string[];
  gaps: string[];
}

export interface Source {
  id: string;
  title: string;
  authors: string[];
  publication: string;
  date: string;
  url: string;
  type: 'journal' | 'news' | 'blog' | 'conference' | 'review';
}

export type ResearchPhase = 'input' | 'searching' | 'extracting' | 'summarizing' | 'completed' | 'error';

export interface ResearchState {
  query: string;
  phase: ResearchPhase;
  results: SearchResult[];
  summary: ResearchSummary | null;
  sources: Source[];
  isLoading: boolean;
  error: string | null;
}