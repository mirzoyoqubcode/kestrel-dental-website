"use client";

import { CircleCheck, Info } from "lucide-react";
import { useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { ANY_TIME, NOTE_MAX, NOT_SURE, fieldOrder, serviceLabel, type BookingField } from "@/lib/booking";
import { clinic, formatPrice, hours, services } from "@/lib/clinic";
import { formatDay, startTimesFor, weekdayOf } from "@/lib/schedule";
import { fieldId, useBooking } from "./booking-provider";

const openingHint = hours
  .filter((h) => h.open)
  .map((h) => `${h.label} ${h.open} to ${h.close}`)
  .join(", ");

type ControlProps = {
  id: string;
  name: BookingField;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  "aria-required"?: boolean;
  onBlur: () => void;
};

type FieldProps = {
  field: BookingField;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  after?: ReactNode;
  className?: string;
  children: (props: ControlProps) => ReactNode;
};

function Field({ field, label, optional, hint, after, className = "", children }: FieldProps) {
  const { errors, blur } = useBooking();
  const id = fieldId(field);
  const error = errors[field];
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold text-slate">
        {label}
        {optional ? <span className="text-[0.875rem] font-normal text-slate-2">Optional</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="mt-1 text-[0.875rem] leading-snug text-slate-2">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          name: field,
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy,
          "aria-required": optional ? undefined : true,
          onBlur: () => blur(field),
        })}
      </div>
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-[0.9rem] font-medium leading-snug text-error">
          <Info className="mt-[0.15rem] size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
      {after}
    </div>
  );
}

function SuccessPanel() {
  const { values, reset } = useBooking();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const when =
    values.time === ANY_TIME
      ? `${formatDay(values.date, "long")}, first available time`
      : `${formatDay(values.date, "long")} at ${values.time}`;

  return (
    <div className="settle">
      <CircleCheck className="size-10 text-chestnut" strokeWidth={1.5} aria-hidden />
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-normal leading-tight text-slate"
      >
        Request received. We&apos;ll call you to confirm.
      </h3>
      <dl className="mt-8 divide-y divide-mist border-y border-mist text-[1rem]">
        {[
          ["Service", serviceLabel(values.service)],
          ["Preferred time", when],
          ["We'll call", values.phone],
        ].map(([term, detail]) => (
          <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5">
            <dt className="text-slate-2">{term}</dt>
            <dd className="font-medium text-slate">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-[0.9375rem] text-slate-2">
        This is a demo form, so nothing was sent or stored.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex min-h-12 items-center rounded-full border border-line px-6 font-medium text-slate transition-colors hover:border-slate hover:bg-enamel"
      >
        Send another request
      </button>
    </div>
  );
}

export function BookingForm() {
  const { values, errors, status, notice, today, failedSubmits, change, submit } = useBooking();

  if (status === "submitted") return <SuccessPanel />;

  const day = weekdayOf(values.date);
  const times = startTimesFor(day === 0 ? null : day);
  const errorCount = Object.keys(errors).length;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = submit();
    const first = fieldOrder.find((f) => found[f]);
    if (first) document.getElementById(fieldId(first))?.focus();
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="booking-form-note">
      {notice ? (
        <p role="status" className="mb-7 flex items-start gap-2.5 rounded-xl bg-buff/45 px-4 py-3 text-[0.9375rem] leading-snug text-slate">
          <CircleCheck className="mt-0.5 size-[1.05rem] shrink-0 text-chestnut" aria-hidden />
          {notice}
        </p>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {failedSubmits > 0 && errorCount > 0
          ? `${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} attention before the request can be sent.`
          : ""}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field field="name" label="Full name" className="sm:col-span-2">
          {(p) => (
            <input
              {...p}
              type="text"
              autoComplete="name"
              className="field-input"
              value={values.name}
              onChange={(e) => change("name", e.target.value)}
            />
          )}
        </Field>

        <Field field="phone" label="Phone">
          {(p) => (
            <input
              {...p}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="field-input"
              value={values.phone}
              onChange={(e) => change("phone", e.target.value)}
            />
          )}
        </Field>

        <Field field="email" label="Email">
          {(p) => (
            <input
              {...p}
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              className="field-input"
              value={values.email}
              onChange={(e) => change("email", e.target.value)}
            />
          )}
        </Field>

        <Field
          field="service"
          label="Service"
          className="sm:col-span-2"
          after={
            values.service === "emergency" ? (
              <p className="mt-3 rounded-xl border border-chestnut/30 bg-porcelain px-4 py-3 text-[0.9375rem] leading-snug text-slate">
                In pain right now? Call{" "}
                <a href={clinic.phone.href} className="font-semibold text-chestnut underline underline-offset-4">
                  {clinic.phone.display}
                </a>{" "}
                for a same-day slot. They are kept every morning.
              </p>
            ) : null
          }
        >
          {(p) => (
            <select
              {...p}
              className="field-input"
              value={values.service}
              onChange={(e) => change("service", e.target.value)}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}, {formatPrice(s.price)}
                </option>
              ))}
              <option value={NOT_SURE}>Not sure yet</option>
            </select>
          )}
        </Field>

        <fieldset className="sm:col-span-2" aria-describedby="booking-when-hint">
          <legend className="text-[0.9375rem] font-semibold text-slate">When suits you</legend>
          <p id="booking-when-hint" className="mt-1 text-[0.875rem] leading-snug text-slate-2">
            {openingHint}. Closed Sundays. We confirm the exact time by phone.
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <Field field="date" label="Preferred day">
              {(p) => (
                <input
                  {...p}
                  type="date"
                  min={today ?? undefined}
                  className="field-input"
                  value={values.date}
                  onChange={(e) => change("date", e.target.value)}
                />
              )}
            </Field>

            <Field
              field="time"
              label="Preferred time"
              after={
                day === 6 && !errors.time ? (
                  <p className="mt-2 text-[0.875rem] text-slate-2">On Saturdays the last start time is 13:30.</p>
                ) : null
              }
            >
              {(p) => (
                <select
                  {...p}
                  className="field-input tabular"
                  value={values.time}
                  onChange={(e) => change("time", e.target.value)}
                >
                  <option value="">Choose a time</option>
                  <option value={ANY_TIME}>First available</option>
                  {times.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
        </fieldset>

        <Field
          field="note"
          label="Note"
          optional
          className="sm:col-span-2"
          after={
            <p className="mt-1.5 text-right text-[0.8125rem] text-slate-2 tabular">
              {values.note.length} of {NOTE_MAX} characters
            </p>
          }
        >
          {(p) => (
            <textarea
              {...p}
              rows={4}
              maxLength={NOTE_MAX + 50}
              placeholder="Anything we should know, like nerves or a tooth that hurts."
              className="field-input"
              value={values.note}
              onChange={(e) => change("note", e.target.value)}
            />
          )}
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-13 items-center justify-center rounded-full bg-slate px-8 text-[1.0625rem] font-medium text-enamel transition-colors hover:bg-slate-deep"
        >
          Send request
        </button>
        <p id="booking-form-note" className="text-[0.875rem] leading-snug text-slate-2 sm:max-w-[17rem] sm:text-right">
          Demo form: nothing you type is sent or stored.
        </p>
      </div>
    </form>
  );
}
