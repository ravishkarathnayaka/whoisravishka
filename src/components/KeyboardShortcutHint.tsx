import React from 'react';

interface KeyboardShortcutHintProps {
  keys: string[];
  description: string;
}

export const KeyboardShortcutHint: React.FC<KeyboardShortcutHintProps> = ({
  keys,
  description,
}) => {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-mono text-white/60">
      <span className="inline-flex items-center gap-1">
        {keys.map((key) => (
          <kbd
            key={key}
            className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-[10px] text-white/90"
          >
            {key}
          </kbd>
        ))}
      </span>
      <span>{description}</span>
    </div>
  );
};
