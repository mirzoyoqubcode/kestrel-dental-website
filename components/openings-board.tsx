"use client";

import { useMemo } from "react";
import { clinic } from "@/lib/clinic";
import { formatDay, upcomingOpenings } from "@/lib/schedule";
import { useBooking } from "./booking-provider";
import { KestrelMark } from "./kestrel-mark";
import { delay } from "@/lib/style";

const SKELETON_ROWS = [3, 2, 3, 2, 2];

export function OpeningsBoard() {
  const { today, values, status, requestBooking } = useBooking();
  const days = useMemo(() => (today ? upcomingOpenings(today, 5) : []), [today]);

  return (
    <section
      aria-labelledby="openings-title"
      className="on-dark settle relative overflow-hidden rounded-[1.75rem] bg-slate p-6 text-enamel shadow-[0_30px_60px_-30px_rgb(21_36_44/0.55)] sm:p-8"
      style={delay(250)}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 id="openings-title" className="font-display text-[1.875rem] font-normal leading-tight tracking-[-0.01em]">
            Next openings
          </h2>
          <p className="mt-1.5 max-w-[30ch] text-[0.9375rem] leading-snug text-enamel/70">
            Pick a time to start your request. We call you to confirm.
          </p>
        </div>
        <KestrelMark className="mt-1 size-10 shrink-0 text-buff" />
      </div>

      {days.length === 0 ? (
        <ul className="mt-6 divide-y divide-enamel/10 border-y border-enamel/10" aria-hidden="true">
          {SKELETON_ROWS.map((n, i) => (
            <li key={i} className="grid grid-cols-[4.75rem_1fr] items-center gap-3 py-3.5 sm:grid-cols-[6.5rem_1fr]">
              <div className="h-4 w-16 rounded bg-enamel/10" />
              <div className="flex gap-2">
                {Array.from({ length: n }).map((_, j) => (
                  <div key={j} className="h-9 w-16 rounded-full bg-enamel/10" />
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 divide-y divide-enamel/10 border-y border-enamel/10">
          {days.map((day, i) => (
            <li
              key={day.date}
              className="settle grid grid-cols-[4.75rem_1fr] items-center gap-3 py-3 sm:grid-cols-[6.5rem_1fr]"
              style={delay(420 + i * 70)}
            >
              <p className={`text-[0.9375rem] font-medium ${day.closed ? "text-enamel/60" : ""}`}>
                {formatDay(day.date)}
              </p>
              {day.closed ? (
                <p className="text-[0.9375rem] text-enamel/60">Closed</p>
              ) : (
                <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                  {day.times.map((time) => {
                    const chosen = status === "editing" && values.date === day.date && values.time === time;
                    return (
                      <li key={time}>
                        <button
                          type="button"
                          aria-pressed={chosen}
                          aria-label={`Request ${formatDay(day.date, "long")} at ${time}`}
                          onClick={() =>
                            requestBooking(
                              { date: day.date, time },
                              `${formatDay(day.date, "long")} at ${time} is filled in. Add your details to send the request.`,
                            )
                          }
                          className={`tabular min-h-10 rounded-full border px-2.5 py-1.5 text-[0.9375rem] sm:px-3.5 font-medium transition-colors duration-200 ${
                            chosen
                              ? "border-buff bg-buff text-slate"
                              : "border-enamel/25 text-enamel hover:border-buff hover:bg-buff hover:text-slate"
                          }`}
                        >
                          {time}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-5 text-[0.9375rem] leading-snug text-enamel/75">
        Toothache or a broken tooth? Same-day slots are kept every morning.{" "}
        <a href={clinic.phone.href} className="font-medium text-buff underline decoration-buff/40 underline-offset-4 hover:decoration-buff">
          Call {clinic.phone.display}
        </a>
      </p>
    </section>
  );
}
