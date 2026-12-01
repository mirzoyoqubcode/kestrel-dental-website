"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clinic } from "@/lib/clinic";
import { navItems } from "@/lib/nav";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-b border-mist bg-enamel/90 backdrop-blur-md supports-[backdrop-filter]:bg-enamel/80"
          : "border-b border-transparent bg-enamel"
      }`}
    >
      <a
        href="#main"
        className="skip-link rounded-full bg-slate px-4 py-2 text-sm font-medium text-enamel"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-h)] max-w-[78rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-md text-slate"
          aria-label={`${clinic.name}, back to top`}
        >
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[0.9375rem] font-medium text-slate-2 transition-colors hover:bg-mist/60 hover:text-slate"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#booking"
            className="hidden rounded-full bg-slate px-5 py-2.5 text-[0.9375rem] font-medium text-enamel transition-colors hover:bg-slate-deep sm:inline-flex"
          >
            Book a visit
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-slate transition-colors hover:bg-mist/70 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-mist bg-enamel lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-[78rem] px-5 pb-8 pt-3 sm:px-8">
          <ul className="divide-y divide-mist">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center py-4 font-display text-[1.75rem] leading-tight text-slate"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="inline-flex justify-center rounded-full bg-slate px-6 py-3.5 font-medium text-enamel"
            >
              Book a visit
            </a>
            <a
              href={clinic.phone.href}
              className="inline-flex justify-center rounded-full border border-line px-6 py-3.5 font-medium text-slate"
            >
              Call {clinic.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
