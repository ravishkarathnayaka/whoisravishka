export type TelemetrySeverity = 'low' | 'medium' | 'high' | 'critical';
export type ContainmentAction = 'blocked' | 'quarantined' | 'verified' | 'escalated';

export interface TelemetryAlert {
  id: string;
  timestamp: string;
  sensor: string;
  severity: TelemetrySeverity;
  mitreId: string;
  summary: string;
  action: ContainmentAction;
  latencyMs?: number;
}
