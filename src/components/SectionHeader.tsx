import React from 'react';

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <header className={`flex flex-col gap-2 mb-10 ${alignment}`}>
      <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#ff4d00]">
        {kicker}
      </span>
      <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#f4f1eb] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-white/65 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
};
