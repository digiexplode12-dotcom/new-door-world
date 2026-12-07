const RAW_R2_BASE =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_R2_PUBLIC_URL
    ? String(import.meta.env.VITE_R2_PUBLIC_URL).trim().replace(/\/+$/, '')
    : '';

function isSafeHttpBase(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const VALIDATED_R2_BASE = isSafeHttpBase(RAW_R2_BASE) ? RAW_R2_BASE : '';

/**
 * Resolves `/images/...` and `/videos/...` paths against `VITE_R2_PUBLIC_URL`
 * when configured, while keeping local paths intact when unset.
 */
export function resolveMediaUrl(src?: string): string {
  if (!src) return '';
  const trimmed = src.trim();
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  if (
    VALIDATED_R2_BASE &&
    (trimmed.startsWith('/images/') || trimmed.startsWith('/videos/'))
  ) {
    return `${VALIDATED_R2_BASE}${trimmed}`;
  }

  return trimmed;
}
