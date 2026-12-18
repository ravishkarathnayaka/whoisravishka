import React from 'react';
import { TelemetrySeverity } from '../types/telemetry';

interface SeverityPillProps {
  severity: TelemetrySeverity;
  score?: number;
}

const SEVERITY_STYLES: Record<TelemetrySeverity, string> = {
  critical: 'text-rose-400 bg-rose-950/40 border-rose-500/40',
  high: 'text-amber-400 bg-amber-950/40 border-amber-500/40',
  medium: 'text-cyan-400 bg-cyan-950/40 border-cyan-500/40',
  low: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/40',
};

export const SeverityPill: React.FC<SeverityPillProps> = ({ severity, score }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono uppercase tracking-wider ${SEVERITY_STYLES[severity]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      <span>{severity}</span>
      {typeof score === 'number' && <span className="opacity-80">({score.toFixed(1)})</span>}
    </span>
  );
};
