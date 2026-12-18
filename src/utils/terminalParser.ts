import { ParsedTerminalCommand } from '../types/terminal';

const CONTROL_CHARS_REGEX = /[\x00-\x1F\x7F<>]/g;

export function sanitizeTerminalInput(raw: string): string {
  return raw.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, 256);
}

export function parseTerminalCommand(raw: string): ParsedTerminalCommand {
  const cleaned = sanitizeTerminalInput(raw);
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const command = (tokens[0] || '').toLowerCase();
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 1; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.startsWith('--')) {
      const [key, inlineVal] = token.slice(2).split('=');
      if (inlineVal !== undefined) {
        flags[key] = inlineVal;
      } else if (tokens[i + 1] && !tokens[i + 1].startsWith('-')) {
        flags[key] = tokens[i + 1];
        i += 1;
      } else {
        flags[key] = true;
      }
    } else if (token.startsWith('-') && token.length === 2) {
      flags[token.slice(1)] = true;
    } else {
      args.push(token);
    }
  }

  return { raw: cleaned, command, args, flags };
}
