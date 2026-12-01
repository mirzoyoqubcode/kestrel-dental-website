import { CalendarX, CreditCard, PhoneCall, ShieldCheck, Wallet } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { clinic, policies } from "@/lib/clinic";
import { Container, SectionIntro } from "./layout";

type Row = {
  title: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  body: ReactNode;
};

function joinOr(items: readonly string[]) {
  return `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;
}

export function Insurance() {
  const rows: Row[] = [
    { title: "Insurance", icon: ShieldCheck, body: policies.insurance },
    { title: "Ways to pay", icon: CreditCard, body: `${joinOr(policies.paymentMethods)}.` },
    {
      title: "0% payment plans",
      icon: Wallet,
      body: `Spread treatment over $${policies.paymentPlanThreshold} into smaller payments, with no interest.`,
    },
    {
      title: "Cancellations",
      icon: CalendarX,
      body: `Free up to ${policies.cancellationFreeHours} hours before your visit. Later cancellations cost $${policies.lateCancellationFee}.`,
    },
    {
      title: "Emergencies",
      icon: PhoneCall,
      body: (
        <>
          Call{" "}
          <a
            href={clinic.phone.href}
            className="font-medium text-slate underline decoration-line underline-offset-4 hover:decoration-slate"
          >
            {clinic.phone.display}
          </a>
          . Same-day slots are kept every morning.
        </>
      ),
    },
  ];

  return (
    <section aria-labelledby="insurance-title" id="insurance" className="border-t border-mist py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionIntro id="insurance-title" title="Insurance and payment">
            <p>Bring your insurance card to your first visit. We handle the paperwork with your plan.</p>
          </SectionIntro>
        </div>

        <dl className="lg:col-span-8">
          {rows.map(({ title, icon: Icon, body }) => (
            <div
              key={title}
              className="grid gap-2 border-t border-mist py-6 first:border-t-0 first:pt-0 sm:grid-cols-[15rem_1fr] sm:items-baseline sm:gap-8 lg:first:pt-1"
            >
              <dt className="flex items-center gap-3 font-display text-[1.4rem] leading-tight text-slate">
                <Icon className="size-5 shrink-0 text-chestnut" aria-hidden />
                {title}
              </dt>
              <dd className="text-[1.0625rem] text-slate-2 sm:pt-0.5">
                <p>{body}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
