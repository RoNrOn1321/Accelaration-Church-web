import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { churchConfig } from "@/config/church";
import { InquiryCtaButton } from "@/components/InquiryCtaButton";
import { HeroEntrance } from "@/components/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-charcoal-950 sm:min-h-[43rem] lg:min-h-[46rem]"
    >
      {/* Full-bleed authentic Sunday worship photograph */}
      <Image
        src={churchConfig.identity.heroPhotoUrl}
        alt={churchConfig.identity.heroPhotoAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Natural editorial dark scrims — strengthened along the bottom for effortless legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1816]/95 via-[#1A1816]/55 to-[#1A1816]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A1816]/80 via-[#1A1816]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1A1816]/90 via-[#1A1816]/55 to-transparent sm:h-48"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <HeroEntrance delay={0.05}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300 sm:text-sm">
              {churchConfig.identity.affiliation} &middot; Tandag City
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Welcome home to {churchConfig.identity.name}.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
              {churchConfig.identity.tagline} Join our church family in Brgy.
              Mabua for heartfelt worship, biblical teaching, and genuine
              community.
            </p>
          </HeroEntrance>

          {/* Primary & Secondary Actions */}
          <HeroEntrance delay={0.16}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <InquiryCtaButton
                topic="Plan Your Visit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950 sm:text-base"
              >
                Plan Your Visit
                <ArrowRight className="h-4 w-4" />
              </InquiryCtaButton>

              <a
                href={churchConfig.mediaAndSocial.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/55 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
              >
                Watch on Facebook Live
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </HeroEntrance>
        </div>

        {/* Clean editorial service times & location bar separated by subtle hairline dividers */}
        <HeroEntrance delay={0.26}>
          <div className="mt-12 border-t border-white/30 pt-6 sm:mt-14">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/25">
              {churchConfig.services.map((service, idx) => (
                <div
                  key={service.id}
                  className={idx === 0 ? "sm:pr-8" : "sm:px-8"}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-200">
                    {service.name}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-white sm:text-2xl">
                    {service.day} &middot; {service.time}
                  </p>
                </div>
              ))}
              <div className="sm:pl-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-200">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-white sm:text-base">
                  {churchConfig.location.venueLabel}
                  <span className="block text-stone-200">
                    Tandag City, Surigao del Sur
                  </span>
                </p>
              </div>
            </div>
          </div>
        </HeroEntrance>
      </div>
    </section>
  );
}
