import { clinic, planEligibleServices, policies, services } from "@/lib/clinic";
import { BookServiceButton } from "./book-service-button";
import { Container, SectionIntro } from "./layout";

function PriceCell({ price }: { price: (typeof services)[number]["price"] }) {
  if (price.kind === "free") {
    return <span className="font-display text-[1.5rem] leading-none">Free</span>;
  }
  return (
    <>
      {price.kind === "from" ? <span className="mr-1.5 text-[0.875rem] text-slate-2">from</span> : null}
      <span className="font-display tabular text-[1.5rem] leading-none">${price.amount}</span>
    </>
  );
}

export function Services() {
  const planExamples = planEligibleServices()
    .map((s) => s.name.toLowerCase())
    .join(" or a ");

  return (
    <section aria-labelledby="services-title" id="services" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionIntro id="services-title" title="Services and prices">
              <p>Prices are listed up front, so you know the cost before you book.</p>
              <p>{policies.insurance}</p>
            </SectionIntro>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-[1.25rem] border border-mist bg-porcelain px-4 sm:px-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Services with price and typical visit length</caption>
              <thead>
                <tr className="border-b border-mist text-[0.875rem] text-slate-2">
                  <th scope="col" className="py-4 pr-4 font-medium">
                    Service
                  </th>
                  <th scope="col" className="hidden py-4 pr-4 font-medium sm:table-cell">
                    Time
                  </th>
                  <th scope="col" className="py-4 text-right font-medium sm:pr-4">
                    Price
                  </th>
                  <th scope="col" className="hidden py-4 text-right font-medium sm:table-cell">
                    <span className="sr-only">Book</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist">
                {services.map((service) => (
                  <tr key={service.id} className="align-top sm:align-middle">
                    <th scope="row" className="py-5 pr-4 text-[1.0625rem] font-medium text-slate">
                      {service.name}
                      <p className="mt-1 text-[0.9375rem] font-normal text-slate-2 sm:hidden">{service.duration}</p>
                    </th>
                    <td className="hidden whitespace-nowrap py-5 pr-4 text-[0.9375rem] text-slate-2 sm:table-cell">
                      {service.duration}
                    </td>
                    <td className="whitespace-nowrap py-5 text-right text-slate sm:pr-4">
                      <PriceCell price={service.price} />
                      {/* Phones: the button sits under the price so the service name keeps its width. */}
                      <div className="mt-2.5 sm:hidden">
                        <BookServiceButton serviceId={service.id} serviceName={service.name} />
                      </div>
                    </td>
                    <td className="hidden py-5 text-right sm:table-cell">
                      <BookServiceButton serviceId={service.id} serviceName={service.name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <p className="text-[0.9875rem] text-slate-2">
              <span className="font-medium text-slate">Bigger treatment?</span> {policies.paymentPlan} Treatment
              like a {planExamples} qualifies.
            </p>
            <p className="text-[0.9875rem] text-slate-2">
              <span className="font-medium text-slate">In pain today?</span> Call{" "}
              <a href={clinic.phone.href} className="font-medium text-slate underline decoration-line underline-offset-4 hover:decoration-slate">
                {clinic.phone.display}
              </a>
              . Same-day slots are kept every morning.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
