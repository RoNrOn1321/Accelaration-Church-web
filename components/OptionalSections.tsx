import React from "react";
import { churchConfig } from "@/config/church";

/**
 * Optional Upcoming Events & Announcements section.
 * Hidden cleanly by default (`churchConfig.features.showUpcomingEvents === false`)
 * until events are added in `config/church.ts`.
 */
export function UpcomingEventsSection() {
  if (
    !churchConfig.features.showUpcomingEvents ||
    churchConfig.upcomingEvents.length === 0
  ) {
    return null;
  }

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="scroll-mt-24 border-b border-stone-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            Mark Your Calendar
          </p>
          <h2
            id="events-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
          >
            Upcoming Events &amp; Announcements
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {churchConfig.upcomingEvents.map((event) => (
            <article
              key={`${event.title}-${event.dateTime}`}
              className="border-t border-stone-200 pt-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                {event.dateTime}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium text-charcoal-950">
                {event.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-600">
                {event.description}
              </p>
              <p className="mt-4 text-xs font-medium text-warm-500">
                {event.location}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Optional Giving / Tithes & Offerings section.
 * Hidden cleanly by default (`churchConfig.features.showGiving === false`)
 * until giving channels or preferences are finalized in `config/church.ts`.
 */
export function GivingSection() {
  if (!churchConfig.features.showGiving) {
    return null;
  }

  return (
    <section
      id="giving"
      aria-labelledby="giving-heading"
      className="scroll-mt-24 border-b border-stone-200 bg-warm-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
          Generosity
        </p>
        <h2
          id="giving-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
        >
          {churchConfig.giving.heading}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-warm-600">
          {churchConfig.giving.subtitle}
        </p>

        <p className="mt-6 border-l-2 border-brand-500 pl-5 text-sm leading-relaxed text-charcoal-900 sm:text-base">
          {churchConfig.giving.inPersonNote}
        </p>

        {churchConfig.giving.channels.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {churchConfig.giving.channels.map((channel) => (
              <div
                key={`${channel.method}-${channel.accountNumber}`}
                className="rounded-xl border border-stone-200 bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                  {channel.method}
                </p>
                <p className="mt-2 font-display text-xl font-medium text-charcoal-950">
                  {channel.accountNumber}
                </p>
                <p className="mt-0.5 text-sm text-warm-600">
                  {channel.accountName}
                </p>
                {channel.instructions && (
                  <p className="mt-2 text-xs text-warm-500">
                    {channel.instructions}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
