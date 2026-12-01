import { services } from "./clinic";
import { startTimesFor, weekdayOf } from "./schedule";

export type BookingField = "name" | "phone" | "email" | "service" | "date" | "time" | "note";

export type BookingValues = Record<BookingField, string>;

export type BookingErrors = Partial<Record<BookingField, string>>;

export const NOTE_MAX = 500;
export const ANY_TIME = "any";
export const NOT_SURE = "not-sure";

export const emptyBooking: BookingValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  note: "",
};

/** Order used to move focus to the first problem after submit. */
export const fieldOrder: BookingField[] = ["name", "phone", "email", "service", "date", "time", "note"];

export function serviceLabel(id: string): string {
  if (id === NOT_SURE) return "Not sure yet";
  return services.find((s) => s.id === id)?.name ?? id;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: BookingField, values: BookingValues, todayISO: string | null): string | undefined {
  const v = values[field].trim();
  switch (field) {
    case "name":
      if (!v) return "Enter your full name.";
      if (v.length < 2) return "Your name needs at least 2 letters.";
      return;
    case "phone": {
      if (!v) return "Enter a phone number so we can call you.";
      if (/[^\d\s()+.\-]/.test(v)) return "Use only digits, spaces, brackets, + or -.";
      const digits = v.replace(/\D/g, "").length;
      if (digits < 7 || digits > 15) return "Enter a phone number with 7 to 15 digits.";
      return;
    }
    case "email":
      if (!v) return "Enter your email address.";
      if (!EMAIL_RE.test(v)) return "Enter an email address like name@example.com.";
      return;
    case "service":
      if (!v) return "Choose a service, or pick Not sure yet.";
      return;
    case "date": {
      if (!v) return "Pick a preferred day.";
      const day = weekdayOf(v);
      if (day === null) return "Enter the date as day, month and year.";
      if (todayISO && v < todayISO) return "Pick today or a later date.";
      if (day === 0) return "We're closed on Sundays. Pick another day.";
      return;
    }
    case "time": {
      if (!v) return "Pick a preferred time, or choose First available.";
      if (v === ANY_TIME) return;
      const day = values.date ? weekdayOf(values.date) : null;
      if (day !== null && day !== 0 && !startTimesFor(day).includes(v)) {
        return day === 6
          ? "On Saturdays our last start time is 13:30. Pick an earlier time."
          : "Pick a time between 8:00 and 17:30.";
      }
      return;
    }
    case "note":
      if (v.length > NOTE_MAX) return `Keep the note under ${NOTE_MAX} characters.`;
      return;
  }
}

export function validateAll(values: BookingValues, todayISO: string | null): BookingErrors {
  const errors: BookingErrors = {};
  for (const field of fieldOrder) {
    const message = validateField(field, values, todayISO);
    if (message) errors[field] = message;
  }
  return errors;
}
