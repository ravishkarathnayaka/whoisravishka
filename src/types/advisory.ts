export type CvssRating = 'None' | 'Low' | 'Medium' | 'High' | 'Critical';

export interface CvssVectorMetrics {
  attackVector: 'N' | 'A' | 'L' | 'P';
  attackComplexity: 'L' | 'H';
  privilegesRequired: 'N' | 'L' | 'H';
  userInteraction: 'N' | 'R';
  scope: 'U' | 'C';
  confidentiality: 'N' | 'L' | 'H';
  integrity: 'N' | 'L' | 'H';
  availability: 'N' | 'L' | 'H';
}

export interface CvssEvaluation {
  score: number;
  rating: CvssRating;
  vectorString: string;
}
