import { type ClassValue, clsx } from 'clsx';

// ─── Class Name Utility (simple version) ────────────────────────────────────

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

// ─── Format Hours ───────────────────────────────────────────────────────────

export function formatHours(hours: number): string {
  if (hours < 1) return '< 1 hour';
  if (hours === 1) return '1 hour';
  if (hours < 24) return `${hours} hours`;
  const days = Math.round(hours / 8);
  return `~${days} day${days > 1 ? 's' : ''} (${hours}h)`;
}

// ─── Fuzzy Search ───────────────────────────────────────────────────────────

export function fuzzySearch(query: string, text: string): boolean {
  const lowerQuery = query.toLowerCase();
  const lowerText = text.toLowerCase();

  if (lowerText.includes(lowerQuery)) return true;

  let queryIndex = 0;
  for (let i = 0; i < lowerText.length && queryIndex < lowerQuery.length; i++) {
    if (lowerText[i] === lowerQuery[queryIndex]) {
      queryIndex++;
    }
  }
  return queryIndex === lowerQuery.length;
}

// ─── Debounce ───────────────────────────────────────────────────────────────

export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// ─── Generate Unique Key ────────────────────────────────────────────────────

export function generateEdgeId(source: string, target: string): string {
  return `e-${source}-${target}`;
}

