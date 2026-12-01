/**
 * Every business fact on the page lives here.
 * Source: ../clinic.md (Kestrel Dental Studio is a fictional demo business).
 */

export type Price =
  | { kind: "fixed"; amount: number }
  | { kind: "from"; amount: number }
  | { kind: "free" };

export type Service = {
  id: string;
  name: string;
  price: Price;
  duration: string;
};

export type TeamMember = {
  name: string;
  credentials?: string;
  role: string;
  initials: string;
};

export type Faq = {
  question: string;
  answer: string;
};

/** 0 = Sunday ... 6 = Saturday, matching Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type OpeningHours = {
  label: string;
  days: Weekday[];
  /** 24-hour "H:MM" strings, or null when closed. */
  open: string | null;
  close: string | null;
};

export const clinic = {
  name: "Kestrel Dental Studio",
  shortName: "Kestrel",
  tagline: "Calm, modern dentistry. Same-week appointments.",
  address: {
    line1: "120 Example Avenue, Suite 4",
    note: "Demo address",
  },
  phone: {
    display: "(555) 014-2290",
    href: "tel:+15550142290",
  },
  email: "hello@kestrel-dental.example",
  parking: "Free parking behind the building",
  languages: ["English", "Spanish", "Russian"],
  demoNotice: "Demo project by Mirzoyoqub R. Not a real clinic.",
} as const;

export const hours: OpeningHours[] = [
  { label: "Monday to Friday", days: [1, 2, 3, 4, 5], open: "8:00", close: "18:00" },
  { label: "Saturday", days: [6], open: "9:00", close: "14:00" },
  { label: "Sunday", days: [0], open: null, close: null },
];

export const services: Service[] = [
  { id: "checkup", name: "Checkup and cleaning", price: { kind: "fixed", amount: 89 }, duration: "45 min" },
  { id: "kids-checkup", name: "Kids' checkup (under 12)", price: { kind: "fixed", amount: 69 }, duration: "30 min" },
  { id: "filling", name: "Tooth-coloured filling", price: { kind: "from", amount: 120 }, duration: "30 to 60 min" },
  { id: "whitening", name: "Teeth whitening (in clinic)", price: { kind: "fixed", amount: 249 }, duration: "75 min" },
  { id: "aligner-consult", name: "Clear aligner consultation", price: { kind: "free" }, duration: "30 min" },
  { id: "emergency", name: "Emergency visit (same day)", price: { kind: "fixed", amount: 150 }, duration: "30 min" },
  { id: "root-canal", name: "Root canal", price: { kind: "from", amount: 690 }, duration: "90 min" },
  { id: "crown", name: "Crown", price: { kind: "from", amount: 950 }, duration: "2 visits" },
];

export const policies = {
  insurance: "Most PPO plans accepted. We file the claim for you.",
  paymentMethods: ["Card", "Apple Pay", "Google Pay"],
  paymentPlanThreshold: 500,
  paymentPlan: "0% payment plans on treatment over $500.",
  newPatients: "Arrive 10 minutes early and bring your ID and insurance card.",
  cancellationFreeHours: 24,
  lateCancellationFee: 25,
  emergencies: "Call us. Same-day slots are kept every morning.",
} as const;

export const team: TeamMember[] = [
  { name: "Dr. Elena Marsh", credentials: "DDS", role: "General and cosmetic dentistry", initials: "EM" },
  { name: "Dr. Omar Haddad", credentials: "DMD", role: "Root canals and crowns", initials: "OH" },
  { name: "Priya N.", role: "Hygienist", initials: "PN" },
  { name: "Sam K.", role: "Front desk", initials: "SK" },
];

export const faqs: Faq[] = [
  {
    question: "Does a cleaning hurt?",
    answer:
      "Most patients feel only light pressure. Tell us if you're nervous: we go slowly and can numb sensitive areas.",
  },
  {
    question: "How often should I come?",
    answer: "Every 6 months for most adults.",
  },
  {
    question: "Do you treat kids?",
    answer: "Yes, from age 3.",
  },
  {
    question: "Can I get whitening if I have fillings?",
    answer: "Yes, but fillings won't change colour. We check first at a free consultation.",
  },
  {
    question: "Do you do weekend appointments?",
    answer: "Yes, on Saturdays from 9:00 to 14:00.",
  },
];

/** Steps shown in "Your first visit". Built from the policies above. */
export const firstVisitSteps = [
  {
    title: "Send a request",
    body: "Use the form below or call us. Appointments are usually available the same week.",
  },
  {
    title: "We call to confirm",
    body: "We agree a time that suits you. Cancelling is free up to 24 hours before.",
  },
  {
    title: "Arrive 10 minutes early",
    body: "Bring your ID and insurance card. Parking behind the building is free.",
  },
  {
    title: "Checkup and cleaning",
    body: "Your first visit takes about 45 minutes. Nervous? Tell us, and we go slowly.",
  },
] as const;

export const trustPoints = [
  "Same-week appointments",
  "Most PPO plans accepted",
  "0% payment plans over $500",
] as const;

export function formatPrice(price: Price): string {
  switch (price.kind) {
    case "free":
      return "Free";
    case "from":
      return `from $${price.amount}`;
    case "fixed":
      return `$${price.amount}`;
  }
}

export function hoursFor(day: Weekday): OpeningHours {
  return hours.find((h) => h.days.includes(day)) ?? hours[hours.length - 1];
}

/** Treatments whose starting price is over the 0% plan threshold. */
export function planEligibleServices(): Service[] {
  return services.filter(
    (s) => s.price.kind !== "free" && s.price.amount >= policies.paymentPlanThreshold,
  );
}
