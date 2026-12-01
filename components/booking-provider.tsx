"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from "react";
import {
  ANY_TIME,
  emptyBooking,
  fieldOrder,
  validateAll,
  validateField,
  type BookingErrors,
  type BookingField,
  type BookingValues,
} from "@/lib/booking";
import { startTimesFor, weekdayOf } from "@/lib/schedule";
import { useToday } from "@/lib/use-today";

type Status = "editing" | "submitted";

type State = {
  values: BookingValues;
  errors: BookingErrors;
  touched: Partial<Record<BookingField, boolean>>;
  status: Status;
  notice: string | null;
  /** Increments on every failed submit so the summary is re-announced. */
  failedSubmits: number;
};

type Action =
  | { type: "change"; field: BookingField; value: string; today: string | null }
  | { type: "blur"; field: BookingField; today: string | null }
  | { type: "prefill"; patch: Partial<BookingValues>; notice: string; today: string | null }
  | { type: "submit"; today: string | null }
  | { type: "reset" };

const initialState: State = {
  values: emptyBooking,
  errors: {},
  touched: {},
  status: "editing",
  notice: null,
  failedSubmits: 0,
};

function withFieldError(errors: BookingErrors, field: BookingField, message: string | undefined): BookingErrors {
  const next = { ...errors };
  if (message) next[field] = message;
  else delete next[field];
  return next;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change": {
      const values = { ...state.values, [action.field]: action.value };
      let errors = state.errors;

      // Revalidate as you type only once a field has been visited, so errors never shout early.
      if (state.touched[action.field] || state.errors[action.field]) {
        errors = withFieldError(errors, action.field, validateField(action.field, values, action.today));
      }

      // A new day can rule out the chosen time (Saturdays close at 14:00).
      if (action.field === "date" && values.time && values.time !== ANY_TIME) {
        const day = weekdayOf(values.date);
        if (day !== null && day !== 0 && !startTimesFor(day).includes(values.time)) {
          values.time = "";
          errors = withFieldError(
            errors,
            "time",
            "Saturday hours are 9:00 to 14:00, so pick a new time.",
          );
        }
      }
      return { ...state, values, errors };
    }
    case "blur": {
      // Tabbing past an empty field is not a mistake yet: missing answers are flagged on submit.
      if (!state.values[action.field].trim() && !state.errors[action.field]) return state;
      const touched = { ...state.touched, [action.field]: true };
      const errors = withFieldError(
        state.errors,
        action.field,
        validateField(action.field, state.values, action.today),
      );
      return { ...state, touched, errors };
    }
    case "prefill": {
      const base = state.status === "submitted" ? emptyBooking : state.values;
      const values = { ...base, ...action.patch };
      let errors = state.status === "submitted" ? {} : { ...state.errors };
      for (const key of Object.keys(action.patch) as BookingField[]) {
        errors = withFieldError(errors, key, undefined);
      }
      if (values.time && values.date) {
        errors = withFieldError(errors, "time", validateField("time", values, action.today));
      }
      return {
        ...state,
        values,
        errors,
        touched: state.status === "submitted" ? {} : state.touched,
        status: "editing",
        notice: action.notice,
      };
    }
    case "submit": {
      const errors = validateAll(state.values, action.today);
      const touched = Object.fromEntries(fieldOrder.map((f) => [f, true]));
      if (Object.keys(errors).length > 0) {
        return { ...state, errors, touched, failedSubmits: state.failedSubmits + 1 };
      }
      // Demo only: the request stays in this browser tab and is never sent anywhere.
      return { ...state, errors: {}, touched, status: "submitted", notice: null };
    }
    case "reset":
      return initialState;
  }
}

type BookingContextValue = State & {
  today: string | null;
  change: (field: BookingField, value: string) => void;
  blur: (field: BookingField) => void;
  submit: () => BookingErrors;
  reset: () => void;
  /** Fill part of the form from elsewhere on the page, then bring the form into view. */
  requestBooking: (patch: Partial<BookingValues>, notice: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function fieldId(field: BookingField) {
  return `booking-${field}`;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const today = useToday();

  const change = useCallback(
    (field: BookingField, value: string) => dispatch({ type: "change", field, value, today }),
    [today],
  );
  const blur = useCallback((field: BookingField) => dispatch({ type: "blur", field, today }), [today]);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);

  const submit = useCallback(() => {
    dispatch({ type: "submit", today });
    return validateAll(state.values, today);
  }, [state.values, today]);

  const requestBooking = useCallback(
    (patch: Partial<BookingValues>, notice: string) => {
      const base = state.status === "submitted" ? emptyBooking : state.values;
      const next = { ...base, ...patch };
      dispatch({ type: "prefill", patch, notice, today });

      const firstEmpty = fieldOrder.find((f) => f !== "note" && !next[f].trim()) ?? "name";
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.requestAnimationFrame(() => {
        document.getElementById("booking")?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        document.getElementById(fieldId(firstEmpty))?.focus({ preventScroll: true });
      });
    },
    [state.status, state.values, today],
  );

  const value = useMemo<BookingContextValue>(
    () => ({ ...state, today, change, blur, submit, reset, requestBooking }),
    [state, today, change, blur, submit, reset, requestBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
