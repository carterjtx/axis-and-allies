/**
 * dates.ts - Date helper utilities for the weekly calendar.
 *
 * These functions work with plain Date objects and "YYYY-MM-DD" strings
 * so we don't need a heavy library like moment or date-fns.
 */

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FULL_DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/** Format a Date as "YYYY-MM-DD" for use as storage keys. */
export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse a "YYYY-MM-DD" string back into a Date (local timezone). */
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Get the Monday of the week that contains the given date. */
export function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sun, 1 = Mon, …
  // Shift so Monday = 0.  If it's Sunday (0), go back 6 days.
  const diff = day === 0 ? 6 : day - 1;
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Return an array of 7 Dates for Mon–Sun of the week starting at `monday`. */
export function getWeekDays(monday: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

/** Move one week forward or backward. */
export function shiftWeek(monday: Date, direction: 1 | -1): Date {
  const d = new Date(monday);
  d.setDate(d.getDate() + 7 * direction);
  return d;
}

/** Short day name, e.g. "Mon" */
export function getShortDayName(date: Date): string {
  return DAY_NAMES[date.getDay()];
}

/** Full day name, e.g. "Monday" */
export function getFullDayName(date: Date): string {
  return FULL_DAY_NAMES[date.getDay()];
}

/** Day of month number, e.g. 14 */
export function getDayNumber(date: Date): number {
  return date.getDate();
}

/** Month abbreviation, e.g. "Jan" */
export function getMonthName(date: Date): string {
  return MONTH_NAMES[date.getMonth()];
}

/** Check if two dates are the same calendar day. */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Human-readable week range, e.g. "Mar 3 – Mar 9, 2025" */
export function formatWeekRange(monday: Date): string {
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const startMonth = getMonthName(monday);
  const endMonth = getMonthName(sunday);
  const year = sunday.getFullYear();

  if (startMonth === endMonth) {
    return `${startMonth} ${monday.getDate()} – ${sunday.getDate()}, ${year}`;
  }
  return `${startMonth} ${monday.getDate()} – ${endMonth} ${sunday.getDate()}, ${year}`;
}
