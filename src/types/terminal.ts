export type TerminalLineTone = 'info' | 'success' | 'warning' | 'error' | 'command' | 'accent';

export interface TerminalOutputLine {
  id: string;
  text: string;
  tone: TerminalLineTone;
  timestamp?: string;
}

export interface ParsedTerminalCommand {
  raw: string;
  command: string;
  args: string[];
  flags: Record<string, string | boolean>;
}
