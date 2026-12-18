export interface TerminalCommandSpec {
  command: string;
  aliases: string[];
  description: string;
  usage: string;
  category: 'navigation' | 'security' | 'system';
}

export const terminalCommandRegistry: TerminalCommandSpec[] = [
  {
    command: 'help',
    aliases: ['?', 'man'],
    description: 'Display all supported interactive security console commands',
    usage: 'help [command]',
    category: 'system',
  },
  {
    command: 'whoami',
    aliases: ['about', 'bio'],
    description: 'Print executive profile summary and core cybersecurity specializations',
    usage: 'whoami',
    category: 'navigation',
  },
  {
    command: 'projects',
    aliases: ['ls', 'work'],
    description: 'List featured AI security, eBPF, Kubernetes, and Zero-Trust systems',
    usage: 'projects [--category cybersecurity]',
    category: 'navigation',
  },
  {
    command: 'mitre',
    aliases: ['attack', 'matrix'],
    description: 'Show MITRE ATT&CK enterprise technique coverage across defense tooling',
    usage: 'mitre [technique-id]',
    category: 'security',
  },
  {
    command: 'owasp',
    aliases: ['llm', 'guardrails'],
    description: 'Inspect OWASP Top 10 for LLM Applications guardrail latency and defense rates',
    usage: 'owasp',
    category: 'security',
  },
  {
    command: 'credentials',
    aliases: ['certs', 'edu'],
    description: 'Display verified security certifications, degrees, and OpenSSF credentials',
    usage: 'credentials',
    category: 'navigation',
  },
  {
    command: 'status',
    aliases: ['health', 'uptime'],
    description: 'Display live system posture, SLSA verification state, and telemetry feeds',
    usage: 'status',
    category: 'system',
  },
  {
    command: 'clear',
    aliases: ['cls'],
    description: 'Clear the terminal output buffer',
    usage: 'clear',
    category: 'system',
  },
];
