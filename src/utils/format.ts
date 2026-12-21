/**
 * Small formatting helpers. Everything the dashboard shows is Arabic-first,
 * so numbers stay in Western digits (what Egyptian school platforms use) while
 * dates and counts are worded in Arabic.
 */

export function toPercent(part: number, total: number): number {
  if (total <= 0) return 0;
  const raw = (part / total) * 100;
  return Math.min(100, Math.max(0, Math.round(raw)));
}

export function formatArabicDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function formatShortDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(date);
}

/** Arabic-aware wording for a number of days, used by the subscription card. */
export function describeDays(days: number): string {
  if (days <= 0) return 'ينتهي النهارده';
  if (days === 1) return 'يوم واحد';
  if (days === 2) return 'يومين';
  if (days <= 10) return `${days} أيام`;
  return `${days} يوم`;
}

export function scoreTone(score: number, maxScore: number): 'good' | 'ok' | 'weak' {
  const percent = toPercent(score, maxScore);
  if (percent >= 80) return 'good';
  if (percent >= 50) return 'ok';
  return 'weak';
}

/** "أ. محمود عبد الرحمن" -> "م ع" so avatars never need an image. */
export function initialsFromName(name: string): string {
  const words = name
    .replace(/^أ\.\s*/, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const [first, second] = words;
  if (!first) return '';
  if (!second) return first.slice(0, 2);
  return `${first.charAt(0)} ${second.charAt(0)}`;
}
