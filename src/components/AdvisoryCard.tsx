import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { SecurityAdvisoryCase } from '../data/advisories';
import { SeverityPill } from './SeverityPill';
import { classifyCvssScore } from '../utils/cvss';

interface AdvisoryCardProps {
  advisory: SecurityAdvisoryCase;
}

export const AdvisoryCard: React.FC<AdvisoryCardProps> = ({ advisory }) => {
  const rating = classifyCvssScore(advisory.cvssScore);
  const severity =
    rating === 'Critical'
      ? 'critical'
      : rating === 'High'
      ? 'high'
      : rating === 'Medium'
      ? 'medium'
      : 'low';

  return (
    <article className="p-5 rounded-xl border border-white/10 bg-[#0A0E17]/75 hover:border-cyan-400/40 transition-all duration-300">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60">
          <AlertTriangle className="w-3.5 h-3.5 text-[#ff4d00]" />
          {advisory.id}
        </span>
        <SeverityPill severity={severity} score={advisory.cvssScore} />
      </div>
      <h4 className="text-base font-semibold text-white mb-2">{advisory.title}</h4>
      <p className="text-sm text-white/70 mb-3 leading-relaxed">{advisory.summary}</p>
      <div className="pt-3 border-t border-white/10 text-xs font-mono text-emerald-400/90">
        Remediation: {advisory.remediation}
      </div>
    </article>
  );
};
