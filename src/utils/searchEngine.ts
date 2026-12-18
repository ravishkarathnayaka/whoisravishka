import { Project } from '../types/project';
import { ScoredResult } from '../types/search';

export function searchProjects(projects: Project[], rawQuery: string): ScoredResult<Project>[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return projects.map((item) => ({ item, score: 1, matchedFields: [] }));
  }

  const terms = query.split(/\s+/).filter(Boolean);
  const scored: ScoredResult<Project>[] = [];

  for (const project of projects) {
    let score = 0;
    const matchedFields = new Set<string>();

    const titleLower = project.title.toLowerCase();
    const descLower = project.description.toLowerCase();
    const categoryLower = project.categoryLabel.toLowerCase();
    const tagsLower = project.tags.map((t) => t.toLowerCase());

    for (const term of terms) {
      if (titleLower.includes(term)) {
        score += 10;
        matchedFields.add('title');
      }
      if (tagsLower.some((tag) => tag.includes(term))) {
        score += 7;
        matchedFields.add('tags');
      }
      if (categoryLower.includes(term)) {
        score += 5;
        matchedFields.add('category');
      }
      if (descLower.includes(term)) {
        score += 3;
        matchedFields.add('description');
      }
    }

    if (score > 0) {
      scored.push({
        item: project,
        score,
        matchedFields: Array.from(matchedFields),
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score);
}
