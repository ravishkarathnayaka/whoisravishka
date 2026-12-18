import React from 'react';
import { Shield } from 'lucide-react';

interface MitreTechniqueChipProps {
  techniqueId: string;
  name: string;
  tactic?: string;
}

export const MitreTechniqueChip: React.FC<MitreTechniqueChipProps> = ({
  techniqueId,
  name,
  tactic,
}) => {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyan-500/25 bg-[#0A0E17]/80 text-xs font-mono"
      title={tactic ? `Tactic: ${tactic}` : undefined}
    >
      <Shield className="w-3.5 h-3.5 text-[#00F2FE] shrink-0" />
      <span className="text-[#00F2FE] font-semibold">{techniqueId}</span>
      <span className="text-white/40">|</span>
      <span className="text-white/85 truncate max-w-[200px]">{name}</span>
    </div>
  );
};
