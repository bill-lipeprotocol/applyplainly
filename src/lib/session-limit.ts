export const GENERATION_COUNT_KEY = 'applyplainly_generation_count';

export function getSessionGenerationCount(): number {
  if (typeof window === 'undefined') {
    return 0;
  }

  const rawCount = window.sessionStorage.getItem(GENERATION_COUNT_KEY);
  const count = Number.parseInt(rawCount ?? '0', 10);

  return Number.isFinite(count) && count > 0 ? count : 0;
}

export function incrementSessionGenerationCount(): number {
  if (typeof window === 'undefined') {
    return 0;
  }

  const nextCount = getSessionGenerationCount() + 1;
  window.sessionStorage.setItem(GENERATION_COUNT_KEY, String(nextCount));

  return nextCount;
}

export function canGenerateInSession(): boolean {
  return getSessionGenerationCount() < 1;
}
