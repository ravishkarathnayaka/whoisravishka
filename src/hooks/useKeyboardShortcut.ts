import { useEffect } from 'react';

export interface ShortcutOptions {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  preventDefault?: boolean;
}

export function useKeyboardShortcut(
  options: ShortcutOptions,
  callback: (event: KeyboardEvent) => void,
  enabled: boolean = true
): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (isEditable && !options.ctrlKey && !options.metaKey) {
        return;
      }

      const matchesKey = event.key.toLowerCase() === options.key.toLowerCase();
      const matchesCtrl = options.ctrlKey ? event.ctrlKey || event.metaKey : true;
      const matchesMeta = options.metaKey ? event.metaKey : true;
      const matchesShift = options.shiftKey ? event.shiftKey : true;

      if (matchesKey && matchesCtrl && matchesMeta && matchesShift) {
        if (options.preventDefault !== false) {
          event.preventDefault();
        }
        callback(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [options.key, options.ctrlKey, options.metaKey, options.shiftKey, options.preventDefault, callback, enabled]);
}
