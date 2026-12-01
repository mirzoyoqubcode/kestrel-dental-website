import { BookingProvider } from "@/components/booking-provider";
import { BookingSection } from "@/components/booking-section";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { FirstVisit } from "@/components/first-visit";
import { Hero } from "@/components/hero";
import { Insurance } from "@/components/insurance";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Team } from "@/components/team";

export default function Home() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <FirstVisit />
        <Team />
        <Insurance />
        <Faq />
        <BookingSection />
        <Contact />
      </main>
      <SiteFooter />
    </BookingProvider>
  );
}
