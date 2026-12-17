import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { churchConfig } from "@/config/church";
import { InquiryCtaButton } from "@/components/InquiryCtaButton";
import { ScrollReveal } from "@/components/MotionPrimitives";

export function MinistriesSection() {
  return (
    <section
      id="ministries"
      aria-labelledby="ministries-heading"
      className="scroll-mt-24 border-y border-stone-200 bg-warm-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            Ministries
          </p>
          <h2
            id="ministries-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950 sm:text-4xl"
          >
            Grow, worship, and serve together.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-warm-600 sm:text-lg">
            Life at Acceleration Church flows from heartfelt corporate worship
            into G12 small-group fellowship and mentoring the next generation
            across Tandag City campuses.
          </p>
        </ScrollReveal>

        {/* Balanced 3-Column Editorial Grid with staggered reveals & subtle photo hover zoom */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {churchConfig.ministries.map((ministry, idx) => (
            <ScrollReveal
              key={ministry.id}
              delay={idx * 0.09}
              className="flex flex-col"
            >
              <article className="group flex flex-1 flex-col">
                {/* Clean 4:3 Photo Frame with gentle image reveal + subtle hover scale */}
                <ScrollReveal variant="image" delay={idx * 0.09}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-200">
                    <Image
                      src={ministry.imageUrl}
                      alt={ministry.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </ScrollReveal>

                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-charcoal-950">
                      {ministry.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-warm-600 sm:text-base">
                      {ministry.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-stone-200 pt-4">
                    <InquiryCtaButton
                      topic={ministry.inquiryTopic}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    >
                      <span>{ministry.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </InquiryCtaButton>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
