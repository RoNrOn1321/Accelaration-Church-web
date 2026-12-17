import React from "react";
import { ArrowUpRight } from "lucide-react";
import { churchConfig } from "@/config/church";
import { ScrollReveal } from "@/components/MotionPrimitives";

export function WatchConnectSection() {
  const showYouTube =
    churchConfig.features.showYouTube &&
    churchConfig.mediaAndSocial.youtubeUrl.trim().length > 0;

  return (
    <section
      id="watch"
      aria-labelledby="watch-heading"
      className="scroll-mt-24 bg-charcoal-950 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
                Watch &amp; Connect Online
              </p>
              <h2
                id="watch-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Join us live on Facebook.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
                Unable to join us in Brgy. Mabua or catching up on messages
                during the week? Follow{" "}
                <span className="font-semibold text-white">
                  {churchConfig.mediaAndSocial.facebookLabel}
                </span>{" "}
                ({churchConfig.mediaAndSocial.facebookHandle}) for livestreams,
                weekly encouragement, and church announcements.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={churchConfig.mediaAndSocial.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  <span>
                    Watch on Facebook (
                    {churchConfig.mediaAndSocial.facebookHandle})
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={churchConfig.mediaAndSocial.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                >
                  <span>Message on Messenger</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                {showYouTube && (
                  <a
                    href={churchConfig.mediaAndSocial.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                  >
                    <span>{churchConfig.mediaAndSocial.youtubeLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Clean Hairline Schedule List */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
                Weekly Broadcast &amp; Gatherings
              </p>
              <div className="mt-4 divide-y divide-white/15 border-y border-white/15">
                {churchConfig.services.map((service) => (
                  <div key={service.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-medium text-white">
                        {service.name}
                      </h3>
                      <span className="text-sm font-semibold text-brand-400">
                        {service.day} &middot; {service.time}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
