import { Car, Languages, Mail, MapPin, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { Container, SectionIntro } from "./layout";
import { MapIllustration } from "./map-illustration";
import { OpeningHours } from "./opening-hours";

const linkClass = "font-medium text-slate underline decoration-line underline-offset-4 hover:decoration-slate";

export function Contact() {
  const languages = clinic.languages;
  const spoken = `${languages.slice(0, -1).join(", ")} and ${languages[languages.length - 1]}`;

  return (
    <section aria-labelledby="contact-title" id="contact" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionIntro id="contact-title" title="Visit the studio" />

          <address className="mt-8 space-y-4 not-italic text-[1.0625rem] text-slate">
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 size-[1.1rem] shrink-0 text-chestnut" aria-hidden />
              {clinic.address.line1}
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-1 size-[1.1rem] shrink-0 text-chestnut" aria-hidden />
              <a href={clinic.phone.href} className={linkClass}>
                {clinic.phone.display}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-1 size-[1.1rem] shrink-0 text-chestnut" aria-hidden />
              <a href={`mailto:${clinic.email}`} className={`${linkClass} break-all`}>
                {clinic.email}
              </a>
            </p>
          </address>

          <div className="mt-10">
            <OpeningHours />
          </div>

          <ul className="mt-8 space-y-3 text-[1rem] text-slate-2">
            <li className="flex items-start gap-3">
              <Car className="mt-0.5 size-[1.1rem] shrink-0 text-chestnut" aria-hidden />
              {clinic.parking}
            </li>
            <li className="flex items-start gap-3">
              <Languages className="mt-0.5 size-[1.1rem] shrink-0 text-chestnut" aria-hidden />
              We speak {spoken}
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7 lg:pt-3">
          <MapIllustration />
        </div>
      </Container>
    </section>
  );
}
