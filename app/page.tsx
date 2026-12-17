import React from "react";
import { ArrowUpRight } from "lucide-react";
import { churchConfig } from "@/config/church";
import { HeroSection } from "@/components/HeroSection";
import { PlanYourVisitSection } from "@/components/PlanYourVisitSection";
import { AboutSection } from "@/components/AboutSection";
import { MinistriesSection } from "@/components/MinistriesSection";
import { WatchConnectSection } from "@/components/WatchConnectSection";
import {
  UpcomingEventsSection,
  GivingSection,
} from "@/components/OptionalSections";
import { PrayerRequestForm } from "@/components/PrayerRequestForm";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  const showPhone =
    churchConfig.features.showPhone &&
    churchConfig.contact.phone.trim().length > 0;

  return (
    <>
      <HeroSection />
      <PlanYourVisitSection />
      <AboutSection />
      <MinistriesSection />
      <WatchConnectSection />

      {/* Optional sections controlled via churchConfig.features flags */}
      <UpcomingEventsSection />
      <GivingSection />

      {/* Prayer Request & Contact Forms Section */}
      <section
        id="contact"
        aria-labelledby="connect-forms-heading"
        className="scroll-mt-24 bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                Reach Out Anytime
              </p>
              <h2
                id="connect-forms-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
              >
                Prayer &amp; Contact
              </h2>
              <p className="mt-3 text-base leading-relaxed text-warm-600 sm:text-lg">
                Whether you&apos;d like our pastors to pray for a specific need
                or you&apos;re planning your visit to Brgy. Mabua, Tandag City,
                we would love to hear from you.
              </p>
            </div>

            {/* Clean Borderless Direct Contact Strip */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-stone-200 border-y border-stone-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-5 sm:pr-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                  Email
                </p>
                <a
                  href={`mailto:${churchConfig.contact.email}`}
                  className="mt-1 inline-block text-sm font-semibold text-charcoal-950 transition-colors hover:text-brand-600"
                >
                  {churchConfig.contact.email}
                </a>
              </div>

              <div className="py-5 sm:px-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                  Facebook &amp; Messenger
                </p>
                <a
                  href={churchConfig.mediaAndSocial.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-charcoal-950 transition-colors hover:text-brand-600"
                >
                  <span>{churchConfig.mediaAndSocial.messengerLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-600" />
                </a>
              </div>

              <div className="py-5 sm:pl-6">
                {showPhone ? (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                      Call / Text
                    </p>
                    <a
                      href={`tel:${churchConfig.contact.phone}`}
                      className="mt-1 inline-block text-sm font-semibold text-charcoal-950 transition-colors hover:text-brand-600"
                    >
                      {churchConfig.contact.phone}
                    </a>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-500">
                      Location
                    </p>
                    <a
                      href={churchConfig.location.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-charcoal-950 transition-colors hover:text-brand-600"
                    >
                      <span>Brgy. Mabua, Tandag City</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-600" />
                    </a>
                  </>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Forms Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <ScrollReveal delay={0.05}>
              <ContactForm />
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <PrayerRequestForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
