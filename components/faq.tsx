"use client";

import { Plus } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { clinic, faqs } from "@/lib/clinic";
import { Container, SectionIntro } from "./layout";

/**
 * Accordion following the WAI-ARIA pattern: each question is a button inside a heading,
 * with aria-expanded and aria-controls. Up, Down, Home and End move between questions.
 */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = faqs.length - 1;
    const target =
      e.key === "ArrowDown"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowUp"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (target === null) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  }

  return (
    <section aria-labelledby="faq-title" id="faq" className="border-t border-mist py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionIntro id="faq-title" title="Questions">
            <p>
              Something else on your mind? Call{" "}
              <a
                href={clinic.phone.href}
                className="font-medium text-slate underline decoration-line underline-offset-4 hover:decoration-slate"
              >
                {clinic.phone.display}
              </a>{" "}
              or write to{" "}
              <a
                href={`mailto:${clinic.email}`}
                className="font-medium text-slate underline decoration-line underline-offset-4 hover:decoration-slate"
              >
                {clinic.email}
              </a>
              .
            </p>
          </SectionIntro>
        </div>

        <div className="border-b border-mist lg:col-span-8">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            const buttonId = `faq-q-${i}`;
            const panelId = `faq-a-${i}`;
            return (
              <div key={item.question} className="border-t border-mist">
                <h3>
                  <button
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[1.375rem] leading-snug text-slate transition-colors hover:text-chestnut sm:text-[1.5rem]"
                  >
                    {item.question}
                    <Plus
                      aria-hidden
                      className={`size-5 shrink-0 text-chestnut transition-transform duration-300 motion-reduce:transition-none ${
                        open ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="accordion-panel"
                  data-open={open}
                  inert={!open}
                >
                  <div>
                    <p className="max-w-[36rem] pb-7 pr-10 text-[1.0625rem] text-slate-2">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
