import { firstVisitSteps } from "@/lib/clinic";
import { Container, SectionIntro } from "./layout";

export function FirstVisit() {
  return (
    <section aria-labelledby="first-visit-title" id="first-visit" className="border-y border-mist bg-porcelain py-20 sm:py-28">
      <Container>
        <div className="max-w-[40rem]">
          <SectionIntro id="first-visit-title" title="Your first visit">
            <p>What to expect, from your first message to the end of your checkup.</p>
          </SectionIntro>
        </div>

        {/* On wide screens a single line runs through the step markers to show the order. */}
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:before:absolute lg:before:inset-x-0 lg:before:top-[1.625rem] lg:before:h-px lg:before:bg-mist lg:before:content-['']">
          {firstVisitSteps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[3.25rem_1fr] gap-x-4 lg:block">
              <p
                aria-hidden="true"
                className="relative flex size-[3.25rem] items-center justify-center rounded-full border border-mist bg-porcelain font-display text-[1.75rem] font-light leading-none text-chestnut"
              >
                {i + 1}
              </p>
              <div className="lg:mt-7">
                <h3 className="text-[1.1875rem] font-semibold leading-snug text-slate">{step.title}</h3>
                <p className="mt-2 max-w-[22rem] text-[1rem] text-slate-2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
