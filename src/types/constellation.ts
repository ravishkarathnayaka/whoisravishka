export interface ConstellationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  category: string;
  tools: string[];
  summary: string;
  description: string;
  connectedTo: string[];
}

export interface ConstellationEdge {
  sourceId: string;
  targetId: string;
  weight?: number;
}
