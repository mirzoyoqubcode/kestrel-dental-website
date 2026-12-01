import { hoursFor, type Weekday } from "./clinic";

/** Local date as "YYYY-MM-DD" (the value format of <input type="date">). */
export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parses "YYYY-MM-DD" as a local date (not UTC). */
export function fromISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

export function weekdayOf(iso: string): Weekday | null {
  const d = fromISODate(iso);
  return d ? (d.getDay() as Weekday) : null;
}

export function toMinutes(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

/**
 * Half-hour start times for a weekday, so a 30-minute visit ends by closing time.
 * With no day chosen, weekday hours are used.
 */
export function startTimesFor(day: Weekday | null): string[] {
  const h = hoursFor(day ?? 1);
  if (!h.open || !h.close) return [];
  const times: string[] = [];
  for (let t = toMinutes(h.open); t <= toMinutes(h.close) - 30; t += 30) {
    times.push(fromMinutes(t));
  }
  return times;
}

export function formatDay(iso: string, style: "short" | "long" = "short"): string {
  const d = fromISODate(iso);
  if (!d) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    weekday: style === "short" ? "short" : "long",
    day: "numeric",
    month: style === "short" ? "short" : "long",
  }).format(d);
}

/** Small deterministic hash so a given date always shows the same sample openings. */
function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export type OpenDay = { date: string; times: string[]; closed: boolean };

/**
 * Sample openings for the next `count` open days, starting tomorrow.
 * Closed days that fall in between are included (with no times) so the week reads honestly.
 * Demo data: a real build would read these from the practice's booking system.
 */
export function upcomingOpenings(todayISO: string, count = 5): OpenDay[] {
  const today = fromISODate(todayISO);
  if (!today) return [];
  const days: OpenDay[] = [];
  const cursor = new Date(today);
  let open = 0;
  while (open < count) {
    cursor.setDate(cursor.getDate() + 1);
    const iso = toISODate(cursor);
    const all = startTimesFor(cursor.getDay() as Weekday);
    if (all.length === 0) {
      // Skip a closed day at the very start; show it once the list has begun.
      if (days.length > 0) days.push({ date: iso, times: [], closed: true });
      continue;
    }
    let seed = hash(iso);
    const picks = new Set<string>();
    const wanted = 2 + (seed % 2);
    while (picks.size < wanted) {
      picks.add(all[seed % all.length]);
      seed = hash(String(seed));
    }
    days.push({
      date: iso,
      times: [...picks].sort((a, b) => toMinutes(a) - toMinutes(b)),
      closed: false,
    });
    open++;
  }
  return days;
}
