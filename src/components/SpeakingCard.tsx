import React from 'react';
import { Calendar, MapPin, Mic } from 'lucide-react';
import { SpeakingEngagement } from '../data/speakingEngagements';

interface SpeakingCardProps {
  session: SpeakingEngagement;
}

export const SpeakingCard: React.FC<SpeakingCardProps> = ({ session }) => {
  return (
    <div className="p-5 rounded-xl border border-white/10 bg-[#0A0E17]/70 hover:border-[#ff4d00]/40 transition-colors">
      <div className="flex items-center gap-2 text-xs font-mono text-[#ff4d00] mb-2">
        <Mic className="w-3.5 h-3.5" />
        <span>{session.event}</span>
      </div>
      <h4 className="text-base font-semibold text-white mb-2">{session.title}</h4>
      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/55 mb-3">
        <span className="inline-flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {session.date}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" />
          {session.location}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {session.topicTags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/5 border border-white/10 text-white/75"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
