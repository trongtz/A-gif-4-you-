/** The writing/gift season. Times are ISO strings; the database is the authority. */
export type EventWindow = { opensAt: string; closesAt: string };
export type EventPhase = "before" | "open" | "after";

/** Where `now` falls in the window. An unknown window counts as open: the server still refuses outside it. */
export function eventPhase(window: EventWindow | null, now: number): EventPhase {
  if (!window) return "open";
  if (now < Date.parse(window.opensAt)) return "before";
  if (now > Date.parse(window.closesAt)) return "after";
  return "open";
}

/** Milliseconds until the phase next changes, or null when it never will. */
export function nextBoundaryMs(window: EventWindow | null, now: number): number | null {
  if (!window) return null;
  const opens = Date.parse(window.opensAt);
  const closes = Date.parse(window.closesAt);
  if (now < opens) return opens - now;
  if (now <= closes) return closes - now + 1; // "after" starts just past the closing time
  return null;
}

// Asia/Ho_Chi_Minh is UTC+7 all year (no daylight saving), so a fixed offset is exact.
const HCM_OFFSET_MS = 7 * 60 * 60 * 1000;

/** "2026-12-10T00:00" (a datetime-local value, read as Vietnam time) → "2026-12-10T00:00:00+07:00". */
export function hcmLocalToIso(value: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, mo, d, h, mi] = match.map(Number);
  const date = new Date(Date.UTC(y, mo - 1, d, h, mi));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d || h > 23 || mi > 59) return null;
  return `${value}:00+07:00`;
}

/** Any ISO time → its Vietnam wall-clock time as a datetime-local value. */
export function isoToHcmLocal(iso: string): string {
  return new Date(Date.parse(iso) + HCM_OFFSET_MS).toISOString().slice(0, 16);
}
