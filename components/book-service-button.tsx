"use client";

import { useBooking } from "./booking-provider";

export function BookServiceButton({ serviceId, serviceName }: { serviceId: string; serviceName: string }) {
  const { requestBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={() => requestBooking({ service: serviceId }, `${serviceName} is selected. Pick a day and time below.`)}
      className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-[0.9375rem] font-medium text-slate transition-colors hover:border-slate hover:bg-slate hover:text-enamel"
    >
      Book<span className="sr-only"> {serviceName}</span>
    </button>
  );
}
