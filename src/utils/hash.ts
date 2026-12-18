export function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function formatShortFingerprint(seed: string): string {
  const hex = fnv1aHash(seed).toUpperCase();
  return `${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}
