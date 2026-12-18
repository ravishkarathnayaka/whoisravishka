import { Project } from '../types/project';
import { Credential } from '../types/credential';

export interface ResumeExportPayload {
  fullName: string;
  headline: string;
  website: string;
  projects: Project[];
  credentials: Credential[];
}

export function generateMarkdownResume(payload: ResumeExportPayload): string {
  const lines: string[] = [
    `# ${payload.fullName}`,
    `**${payload.headline}**`,
    `Portfolio: ${payload.website}`,
    '',
    '## Featured Cybersecurity & AI Systems',
    ...payload.projects.slice(0, 8).map(
      (p) => `- **${p.title}** (${p.categoryLabel}) — ${p.description} _[${p.metrics}]_`
    ),
    '',
    '## Verified Credentials & Certifications',
    ...payload.credentials.map(
      (c) => `- **${c.title}** — ${c.issuer} (${c.issueDate})`
    ),
    '',
  ];
  return lines.join('\n');
}
