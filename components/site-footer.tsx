import { clinic } from "@/lib/clinic";
import { Container } from "./layout";
import { navItems } from "@/lib/nav";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-slate-deep text-enamel">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5">
              <Wordmark tone="light" />
            </p>
            <p className="mt-4 max-w-[22rem] text-[0.9375rem] text-enamel/70">{clinic.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-[0.9375rem] sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-enamel/80 transition-colors hover:text-enamel">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-[0.9375rem] text-enamel/80">
            <p>{clinic.address.line1}</p>
            <p className="mt-1">
              <a href={clinic.phone.href} className="hover:text-enamel">
                {clinic.phone.display}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-enamel/15 pt-6">
          <p className="text-[0.9375rem] font-medium text-buff">{clinic.demoNotice}</p>
        </div>
      </Container>
    </footer>
  );
}
