import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { churchConfig } from "@/config/church";
import { InquiryCtaButton } from "@/components/InquiryCtaButton";
import { ScrollReveal } from "@/components/MotionPrimitives";

export function PlanYourVisitSection() {
  const hasMapEmbed =
    churchConfig.location.googleMapsEmbedUrl.trim().length > 0;

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-24 border-b border-stone-200 bg-warm-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Editorial Copy & Borderless Hairline Rows */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                First-Time Guests
              </p>
              <h2
                id="visit-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
              >
                Plan your visit this week.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-warm-600 sm:text-lg">
                Walking into a church for the first time can feel unfamiliar. We
                want your Sunday morning or Wednesday evening with us in Brgy.
                Mabua to feel warm, unhurried, and genuinely welcoming.
              </p>
            </ScrollReveal>

            {/* Clean borderless editorial rows separated by hairline dividers */}
            <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
              {churchConfig.planYourVisit.map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  delay={idx * 0.09}
                  className="py-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-medium text-brand-600">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-charcoal-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-warm-600 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right: Sanctuary Photo + Understated Address & Directions Block */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="image">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-200">
                <Image
                  src={churchConfig.identity.visitPhotoUrl}
                  alt={churchConfig.identity.visitPhotoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>

            {hasMapEmbed && (
              <div className="mt-6 aspect-video w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                <iframe
                  src={churchConfig.location.googleMapsEmbedUrl}
                  title="Acceleration Church Location Map"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            )}

            <ScrollReveal delay={0.1}>
              <div className="mt-7 border-t border-stone-200 pt-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                      Church Address
                    </p>
                    <p className="mt-2 font-display text-lg font-medium text-charcoal-950">
                      {churchConfig.location.venueLabel}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-warm-600">
                      {churchConfig.location.cityLine}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                      Service Times
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-charcoal-950">
                      {churchConfig.services.map((service) => (
                        <li key={service.id}>
                          <span className="font-semibold">{service.name}:</span>{" "}
                          <span className="text-warm-600">
                            {service.day} at {service.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={churchConfig.location.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-charcoal-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-charcoal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  >
                    Get Directions in Google Maps
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <InquiryCtaButton
                    topic="Plan Your Visit"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600"
                  >
                    Let us know you&apos;re coming
                    <ArrowRight className="h-4 w-4" />
                  </InquiryCtaButton>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
