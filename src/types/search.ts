import { ProjectCategory } from './project';

export interface ProjectSearchState {
  query: string;
  category: ProjectCategory | 'all';
  selectedTags: string[];
  sortBy: 'relevance' | 'title';
}

export interface ScoredResult<T> {
  item: T;
  score: number;
  matchedFields: string[];
}
