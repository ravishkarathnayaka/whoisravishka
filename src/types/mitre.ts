export type MitreTactic =
  | 'Initial Access'
  | 'Execution'
  | 'Persistence'
  | 'Privilege Escalation'
  | 'Defense Evasion'
  | 'Credential Access'
  | 'Discovery'
  | 'Lateral Movement'
  | 'Exfiltration';

export interface MitreMapping {
  techniqueId: string;
  name: string;
  tactic: MitreTactic;
  detectionLayer: string;
  mitigation: string;
  coveragePercent: number;
}
