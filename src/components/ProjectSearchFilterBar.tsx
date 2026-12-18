import React from 'react';
import { Search, X } from 'lucide-react';

interface ProjectSearchFilterBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  totalCount: number;
  filteredCount: number;
}

export const ProjectSearchFilterBar: React.FC<ProjectSearchFilterBarProps> = ({
  query,
  onQueryChange,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl border border-white/10 bg-[#0A0E17]/70 backdrop-blur-md">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Filter by technology, MITRE tactic, eBPF, Kubernetes, LLM..."
          className="w-full pl-9 pr-8 py-2 bg-black/40 border border-white/10 rounded-lg text-sm font-mono text-white placeholder:text-white/35 focus:outline-none focus:border-cyan-400/60"
          aria-label="Filter projects"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/45 hover:text-white"
            aria-label="Clear search query"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="text-xs font-mono text-white/55 px-2 whitespace-nowrap">
        Showing <span className="text-[#00F2FE]">{filteredCount}</span> of {totalCount} systems
      </div>
    </div>
  );
};
