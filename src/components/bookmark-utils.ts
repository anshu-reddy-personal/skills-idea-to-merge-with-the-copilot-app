export function normalizeBookmarkUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error('URL is required');
  }

  const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('Please enter a valid URL');
  }

  if (!parsed.hostname) {
    throw new Error('Please enter a valid URL');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http and https URLs are supported');
  }

  return parsed.toString();
}

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function toBase62(value: number): string {
  if (!Number.isFinite(value) || value < 0) {
    return '0';
  }

  const safeInteger = Math.floor(value);
  if (safeInteger === 0) {
    return '0';
  }

  let result = '';
  let remainder = safeInteger;

  while (remainder > 0) {
    const index = remainder % 62;
    result = BASE62[index] + result;
    remainder = Math.floor(remainder / 62);
  }

  return result;
}

export function createBookmarkSlug(now: number = Date.now()): string {
  return `mona-${toBase62(now).slice(-4)}`;
}

export interface Bookmark {
  url: string;
  slug: string;
}

function isBookmarkRecord(value: unknown): value is Bookmark {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.url === 'string' && typeof candidate.slug === 'string';
}

export function parseBookmarks(raw: string | null): Bookmark[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isBookmarkRecord);
  } catch {
    return [];
  }
}

export function formatBookmark(bookmark: Bookmark): string {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
