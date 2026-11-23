"use client";

import { useState } from "react";
import { eventTypes, timeSlots } from "@/config/venue";
import { type ParsedSpace } from "@/lib/spaces";
import { Button } from "@/components/ui/Button";

export function BookingForm({
  spaces,
  preselectedSpaceSlug,
}: {
  spaces: ParsedSpace[];
  preselectedSpaceSlug?: string;
}) {
  const [selectedSpaceIds, setSelectedSpaceIds] = useState<string[]>(() => {
    const preselected = spaces.find((s) => s.slug === preselectedSpaceSlug);
    return preselected ? [preselected.id] : [];
  });

  function toggleSpace(id: string) {
    setSelectedSpaceIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <form className="space-y-8">
      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <Field label="Full Name" htmlFor="name">
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Your full name" />
        </Field>
        <Field label="Phone Number" htmlFor="phone">
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="98765 43210" />
        </Field>
        <Field label="Email Address" htmlFor="email" className="sm:col-span-2">
          <input id="email" name="email" type="email" required className={inputClass} placeholder="you@example.com" />
        </Field>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">Event details</legend>
        <Field label="Event Type" htmlFor="eventType">
          <select id="eventType" name="eventType" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Select an event type
            </option>
            {eventTypes.map((et) => (
              <option key={et.value} value={et.value}>
                {et.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Expected Guest Count" htmlFor="guestCount">
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min={1}
            required
            className={inputClass}
            placeholder="e.g. 400"
          />
        </Field>
        <Field label="Event Date" htmlFor="eventDate">
          <input id="eventDate" name="eventDate" type="date" required className={inputClass} />
        </Field>
        <Field label="Time Slot" htmlFor="timeSlot">
          <select id="timeSlot" name="timeSlot" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a time slot
            </option>
            {timeSlots.map((ts) => (
              <option key={ts.value} value={ts.value}>
                {ts.label}
              </option>
            ))}
          </select>
        </Field>
      </fieldset>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-charcoal/80">Space(s) Needed</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {spaces.map((space) => (
            <label
              key={space.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                selectedSpaceIds.includes(space.id)
                  ? "border-maroon-600 bg-maroon-50"
                  : "border-maroon-100 bg-white"
              }`}
            >
              <input
                type="checkbox"
                name="spaceIds"
                value={space.id}
                checked={selectedSpaceIds.includes(space.id)}
                onChange={() => toggleSpace(space.id)}
                className="h-4 w-4 accent-maroon-600"
              />
              <span>
                <span className="font-medium text-charcoal">{space.name}</span>
                <span className="block text-xs text-charcoal/60">Capacity {space.capacity}</span>
              </span>
            </label>
          ))}
        </div>
        {selectedSpaceIds.length === 0 && (
          <p className="mt-2 text-xs text-charcoal/50">Select one, or both, spaces.</p>
        )}
      </fieldset>

      <Field label="Message / Special Requirements" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="Tell us a bit about your event, decor preferences, or anything else we should know."
        />
      </Field>

      {/* Honeypot field — hidden from real visitors, left blank by them */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="rounded-xl border border-gold-300 bg-gold-100 p-4 text-sm text-maroon-700">
        Online submission (availability check, confirmation email, and reference number) goes
        live in the next build phase. For now, please call or WhatsApp us to submit a request.
      </div>

      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled>
        Submit Booking Request
      </Button>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-maroon-100 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-maroon-400 focus:outline-none focus:ring-2 focus:ring-maroon-100";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-charcoal/80">
        {label}
      </label>
      {children}
    </div>
  );
}
