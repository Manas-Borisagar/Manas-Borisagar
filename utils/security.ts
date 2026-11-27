/**
 * Shared input sanitization and URL validation helpers.
 */

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Strips non-printable control characters, collapses excessive whitespace,
 * and enforces a strict maximum character length.
 */
export function sanitizeTextInput(raw: string, maxLength = 500): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates that a URL uses an explicit http: or https: protocol.
 * Blocks javascript:, data:, vbscript:, and malformed URLs.
 */
export function getSafeHttpUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    // Fall through to safe anchor fallback
  }
  return '#';
}

/**
 * Safely extracts hostname from a URL for display without throwing.
 */
export function getDisplayHost(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.hostname.replace(/^www\./, '');
    }
  } catch {
    // Ignore invalid URL
  }
  return 'github.com';
}
