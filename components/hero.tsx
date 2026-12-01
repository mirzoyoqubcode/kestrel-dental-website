import { Check, Phone } from "lucide-react";
import { clinic, trustPoints } from "@/lib/clinic";
import { OpeningsBoard } from "./openings-board";
import { delay } from "@/lib/style";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div className="mx-auto grid max-w-[78rem] gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-12 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7 lg:pb-2">
          <h1
            id="hero-title"
            className="rise font-display text-[clamp(3.1rem,10.5vw,6.4rem)] font-light leading-[0.98] tracking-[-0.03em] text-slate"
          >
            Calm, modern <br className="hidden sm:inline" />
            dentistry.
          </h1>
          <p
            className="rise mt-6 max-w-[34rem] text-[1.1875rem] leading-relaxed text-slate-2 sm:text-[1.25rem]"
            style={delay(120)}
          >
            A small dental studio for adults and kids from age 3. Clear prices, unhurried visits, and same-day
            slots for emergencies.
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={delay(200)}
          >
            <a
              href="#booking"
              className="inline-flex min-h-13 items-center justify-center rounded-full bg-slate px-7 text-[1.0625rem] font-medium text-enamel transition-colors hover:bg-slate-deep"
            >
              Book a visit
            </a>
            <a
              href={clinic.phone.href}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-line px-7 text-[1.0625rem] font-medium text-slate transition-colors hover:border-slate hover:bg-porcelain"
            >
              <Phone className="size-[1.1rem]" aria-hidden />
              Call {clinic.phone.display}
            </a>
          </div>

          <ul
            className="rise mt-12 grid gap-3 border-t border-mist pt-6 sm:grid-cols-3 sm:gap-6"
            style={delay(280)}
            aria-label="Why patients choose us"
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[0.9875rem] font-medium leading-snug text-slate">
                <Check className="mt-0.5 size-[1.05rem] shrink-0 text-chestnut" strokeWidth={2.5} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-[34rem] lg:col-span-5 lg:max-w-none">
          <OpeningsBoard />
        </div>
      </div>
    </section>
  );
}
