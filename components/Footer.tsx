import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { churchConfig } from "@/config/church";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const showPhone =
    churchConfig.features.showPhone &&
    churchConfig.contact.phone.trim().length > 0;

  return (
    <footer className="border-t border-white/10 bg-charcoal-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Emblem & Vision */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-block">
              <Image
                src="/logo-footer.png"
                alt={churchConfig.identity.name}
                width={108}
                height={102}
                className="h-24 w-auto"
              />
            </a>
            <p className="mt-4 font-display text-lg font-medium text-white">
              {churchConfig.identity.name}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-brand-400">
              {churchConfig.identity.affiliation}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-400">
              {churchConfig.identity.tagline}
            </p>
          </div>

          {/* Service Times & Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Gatherings &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {churchConfig.services.map((service) => (
                <li key={service.id}>
                  <span className="font-semibold text-white">
                    {service.name}:
                  </span>{" "}
                  <span className="text-stone-300">{service.fullLabel}</span>
                </li>
              ))}
              <li className="pt-1 leading-relaxed">
                <a
                  href={churchConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 transition-colors hover:text-brand-300"
                >
                  {churchConfig.location.fullAddress}
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#visit"
                  className="transition-colors hover:text-brand-300"
                >
                  Plan Your Visit
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="transition-colors hover:text-brand-300"
                >
                  About &amp; G12 Vision
                </a>
              </li>
              <li>
                <a
                  href="#ministries"
                  className="transition-colors hover:text-brand-300"
                >
                  Ministries
                </a>
              </li>
              <li>
                <a
                  href="#watch"
                  className="transition-colors hover:text-brand-300"
                >
                  Facebook Live
                </a>
              </li>
              <li>
                <a
                  href="#prayer"
                  className="transition-colors hover:text-brand-300"
                >
                  Prayer Request
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-brand-300"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Connect — generous width + whitespace-nowrap so email never breaks mid-word */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${churchConfig.contact.email}`}
                  className="inline-block whitespace-nowrap text-stone-200 transition-colors hover:text-brand-300"
                >
                  {churchConfig.contact.email}
                </a>
              </li>
              {showPhone && (
                <li>
                  <a
                    href={`tel:${churchConfig.contact.phone}`}
                    className="inline-block whitespace-nowrap text-stone-200 transition-colors hover:text-brand-300"
                  >
                    {churchConfig.contact.phone}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={churchConfig.mediaAndSocial.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-stone-200 transition-colors hover:text-brand-300"
                >
                  <span>
                    Facebook ({churchConfig.mediaAndSocial.facebookHandle})
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-400" />
                </a>
              </li>
              <li className="text-stone-400">
                Messenger: {churchConfig.mediaAndSocial.messengerLabel}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {churchConfig.identity.name}. All rights
            reserved.
          </p>
          <p>
            Led by {churchConfig.leadership.seniorPastor.name} &middot; Tandag
            City, Surigao del Sur
          </p>
        </div>
      </div>
    </footer>
  );
}
