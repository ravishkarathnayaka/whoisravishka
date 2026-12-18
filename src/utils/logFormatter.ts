import { TelemetryAlert } from '../types/telemetry';

export function formatTelemetryLine(alert: TelemetryAlert): string {
  const timePart = alert.timestamp.includes('T')
    ? alert.timestamp.split('T')[1].slice(0, 8)
    : alert.timestamp;
  const sev = alert.severity.toUpperCase().padEnd(8, ' ');
  const act = alert.action.toUpperCase();
  return `[${timePart}Z] [${sev}] [${alert.mitreId}] ${alert.sensor} :: ${alert.summary} => ${act}`;
}

export function groupAlertsBySeverity(alerts: TelemetryAlert[]): Record<string, number> {
  return alerts.reduce<Record<string, number>>(
    (acc, alert) => {
      acc[alert.severity] = (acc[alert.severity] || 0) + 1;
      return acc;
    },
    { critical: 0, high: 0, medium: 0, low: 0 }
  );
}
