import { Check } from "lucide-react";
import { clinic, policies } from "@/lib/clinic";
import { BookingForm } from "./booking-form";
import { Container, SectionIntro } from "./layout";

const reassurances = [
  "Same-week appointments",
  `Free to cancel up to ${policies.cancellationFreeHours} hours before`,
  "New patients: arrive 10 minutes early with your ID and insurance card",
];

export function BookingSection() {
  return (
    <section aria-labelledby="booking-title" id="booking" className="on-dark bg-slate py-20 text-enamel sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pr-6">
          <SectionIntro id="booking-title" title="Book a visit" tone="light">
            <p>Send a request and we&apos;ll call you to confirm a time.</p>
          </SectionIntro>

          <ul className="mt-9 space-y-4 border-t border-enamel/15 pt-7">
            {reassurances.map((line) => (
              <li key={line} className="flex items-start gap-3 text-[1rem] leading-snug text-enamel/85">
                <Check className="mt-0.5 size-[1.05rem] shrink-0 text-buff" strokeWidth={2.5} aria-hidden />
                {line}
              </li>
            ))}
          </ul>

          <p className="mt-9 text-[1rem] text-enamel/75">
            Rather talk to someone? Call{" "}
            <a
              href={clinic.phone.href}
              className="font-medium text-buff underline decoration-buff/40 underline-offset-4 hover:decoration-buff"
            >
              {clinic.phone.display}
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-7">
          {/* The form card is a light surface, so focus rings go back to chestnut inside it. */}
          <div className="rounded-[1.75rem] bg-porcelain p-6 text-slate [--focus:var(--color-chestnut)] sm:p-10">
            <BookingForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
