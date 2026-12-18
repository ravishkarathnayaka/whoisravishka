import { useEffect, useState } from 'react';

export interface LiveTelemetryEvent {
  id: string;
  timestamp: string;
  sensor: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  mitreId: string;
  summary: string;
  status: 'blocked' | 'quarantined' | 'verified';
}

export function useTelemetryStream(
  templates: Omit<LiveTelemetryEvent, 'id' | 'timestamp'>[],
  intervalMs: number = 3500,
  maxItems: number = 12,
  paused: boolean = false
): LiveTelemetryEvent[] {
  const [events, setEvents] = useState<LiveTelemetryEvent[]>([]);

  useEffect(() => {
    if (paused || templates.length === 0) return;
    let cursor = 0;

    const pushEvent = () => {
      const tpl = templates[cursor % templates.length];
      cursor += 1;
      const now = new Date().toISOString();
      const entry: LiveTelemetryEvent = {
        ...tpl,
        id: `evt-${Date.now()}-${cursor}`,
        timestamp: now,
      };
      setEvents((prev) => [entry, ...prev].slice(0, maxItems));
    };

    pushEvent();
    const timer = window.setInterval(pushEvent, intervalMs);
    return () => window.clearInterval(timer);
  }, [templates, intervalMs, maxItems, paused]);

  return events;
}
