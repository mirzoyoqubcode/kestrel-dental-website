"use client";

import { hours, hoursFor, type Weekday } from "@/lib/clinic";
import { fromISODate, toMinutes } from "@/lib/schedule";
import { useMinute } from "@/lib/use-today";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function openStatus(minuteKey: string): { open: boolean; text: string } {
  const date = fromISODate(minuteKey.slice(0, 10));
  if (!date) return { open: false, text: "" };
  const day = date.getDay() as Weekday;
  const now = toMinutes(minuteKey.slice(11));
  const today = hoursFor(day);

  if (today.open && today.close && now >= toMinutes(today.open) && now < toMinutes(today.close)) {
    return { open: true, text: `Open now until ${today.close}.` };
  }
  for (let i = 0; i < 8; i++) {
    const d = ((day + i) % 7) as Weekday;
    const h = hoursFor(d);
    if (!h.open) continue;
    if (i === 0 && now >= toMinutes(h.open)) continue;
    const when = i === 0 ? "today" : i === 1 ? "tomorrow" : WEEKDAYS[d];
    return { open: false, text: `Closed now. Opens ${when} at ${h.open}.` };
  }
  return { open: false, text: "Closed now." };
}

export function OpeningHours() {
  const minute = useMinute();
  const todayDay = minute ? (fromISODate(minute.slice(0, 10))?.getDay() as Weekday | undefined) : undefined;
  const status = minute ? openStatus(minute) : null;

  return (
    <div>
      <table className="w-full border-collapse text-left text-[1rem]">
        <caption className="pb-3 text-left">
          <p className="text-[0.9375rem] font-semibold text-slate">Opening hours</p>
        </caption>
        <tbody className="divide-y divide-mist border-y border-mist">
          {hours.map((h) => {
            const isToday = todayDay !== undefined && h.days.includes(todayDay);
            return (
              <tr key={h.label} aria-current={isToday ? "date" : undefined}>
                <th scope="row" className="py-3 pr-4 font-normal text-slate">
                  {h.label}
                  {isToday ? (
                    <span className="ml-2 rounded-full bg-buff/60 px-2 py-0.5 text-[0.8125rem] font-medium text-slate">
                      Today
                    </span>
                  ) : null}
                </th>
                <td className="tabular py-3 text-right text-slate-2">
                  {h.open ? `${h.open} to ${h.close}` : "Closed"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 flex min-h-6 items-center gap-2 text-[0.9375rem] text-slate-2">
        {status ? (
          <>
            <svg viewBox="0 0 8 8" className={`size-2 ${status.open ? "text-[#2f7d5b]" : "text-line"}`} aria-hidden="true">
              <circle cx="4" cy="4" r="4" fill="currentColor" />
            </svg>
            {status.text}
          </>
        ) : null}
      </p>
    </div>
  );
}
