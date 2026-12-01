"use client";

import { useSyncExternalStore } from "react";
import { toISODate } from "./schedule";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => toISODate(new Date());
const getServerSnapshot = () => null;

/**
 * Today's local date as "YYYY-MM-DD", or null during prerender.
 * The page is a static export, so anything date-based renders in the browser only.
 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const getMinuteSnapshot = () => {
  const d = new Date();
  return `${toISODate(d)} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

/** Local "YYYY-MM-DD HH:MM", refreshed every minute, or null during prerender. */
export function useMinute(): string | null {
  return useSyncExternalStore(subscribe, getMinuteSnapshot, getServerSnapshot);
}
