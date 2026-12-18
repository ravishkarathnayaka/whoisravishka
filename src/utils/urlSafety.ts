const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

export function getExternalLinkProps(url: string): {
  href: string;
  target?: '_blank';
  rel?: string;
} {
  if (!isSafeExternalUrl(url)) {
    return { href: '#' };
  }
  if (url.startsWith('mailto:')) {
    return { href: url };
  }
  return {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer nofollow',
  };
}
