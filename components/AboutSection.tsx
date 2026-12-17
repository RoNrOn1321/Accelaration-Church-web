import React from "react";
import Image from "next/image";
import { churchConfig } from "@/config/church";
import { ScrollReveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  const { seniorPastor } = churchConfig.leadership;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story & Core Beliefs */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                Our Story
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
              >
                Heart for God. Heart for Tandag City.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-warm-600 sm:text-lg">
                {churchConfig.identity.aboutParagraphs.map(
                  (paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  )
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Core Beliefs — staggered 2x2 editorial grid with hairline top rules */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-warm-500">
                What We Believe
              </p>
            </ScrollReveal>
            <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {churchConfig.identity.coreBeliefs.map((belief, idx) => (
                <ScrollReveal
                  key={belief.title}
                  delay={idx * 0.08}
                  className="border-t border-stone-200 pt-5"
                >
                  <h3 className="font-display text-lg font-medium text-charcoal-950">
                    {belief.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-600">
                    {belief.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* G12 Vision 4-Column Editorial Strip */}
        <div className="mt-20 border-t border-stone-200 pt-16 sm:mt-24 sm:pt-20">
          <ScrollReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              {churchConfig.identity.affiliation}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-charcoal-950 sm:text-3xl">
              The G12 Discipleship Journey
            </h3>
            <p className="mt-3 text-base leading-relaxed text-warm-600">
              Following Jesus&apos; model of investing deeply in twelve
              disciples, our church family walks through four intentional stages
              of spiritual growth and leadership multiplication.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {churchConfig.identity.g12Pillars.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.step}
                delay={idx * 0.09}
                className="border-t-2 border-stone-200 pt-6"
              >
                <p className="font-display text-2xl font-normal text-brand-600">
                  {pillar.step}
                </p>
                <h4 className="mt-3 font-display text-2xl font-medium text-charcoal-950">
                  {pillar.title}
                </h4>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-warm-500">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-warm-600">
                  {pillar.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Senior Pastor Editorial Feature */}
        <div className="mt-20 border-t border-stone-200 pt-16 sm:mt-24 sm:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Clean 4:5 Portrait Frame with subtle image scale reveal */}
            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
              <ScrollReveal variant="image">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-stone-100">
                  <Image
                    src={seniorPastor.photoUrl}
                    alt={`${seniorPastor.name}, ${seniorPastor.role} of Acceleration Church`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.1}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                  Church Leadership
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl">
                  {seniorPastor.name}
                </h3>
                <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-warm-500">
                  {seniorPastor.role}
                </p>

                <p className="mt-6 text-base leading-relaxed text-warm-600 sm:text-lg">
                  {seniorPastor.bio}
                </p>

                <blockquote className="mt-8 border-l-2 border-brand-500 pl-5">
                  <p className="font-display text-xl font-normal italic leading-relaxed text-charcoal-950">
                    &ldquo;{churchConfig.identity.tagline}&rdquo;
                  </p>
                </blockquote>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
