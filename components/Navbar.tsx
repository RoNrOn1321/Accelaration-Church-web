"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { churchConfig } from "@/config/church";
import { InquiryCtaButton } from "@/components/InquiryCtaButton";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const visibleSectionsRef = useRef<Set<string>>(new Set());
  const prefersReducedMotion = useReducedMotion();

  const navItems: NavItem[] = useMemo(
    () => [
      { id: "visit", label: "Visit", href: "#visit" },
      { id: "about", label: "About", href: "#about" },
      { id: "ministries", label: "Ministries", href: "#ministries" },
      { id: "watch", label: "Watch Live", href: "#watch" },
      ...(churchConfig.features.showUpcomingEvents
        ? [{ id: "events", label: "Events", href: "#events" }]
        : []),
      ...(churchConfig.features.showGiving
        ? [{ id: "giving", label: "Giving", href: "#giving" }]
        : []),
      { id: "contact", label: "Prayer & Contact", href: "#contact" },
    ],
    []
  );

  // Close mobile menu on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll-spy via IntersectionObserver + sticky frosted transition past Hero
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const resolveActiveFromVisible = () => {
      const heroEl = document.getElementById("top");
      const heroBottom = heroEl
        ? heroEl.getBoundingClientRect().bottom
        : 520 - window.scrollY;
      setScrolledPastHero(heroBottom <= 84);

      // Clear active state when back near the top of the Hero
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      // Highlight final section if scrolled all the way to the bottom
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const visible = visibleSectionsRef.current;
      if (visible.size > 0) {
        // Choose the visible section closest to the upper-middle focus band (~35% viewport height)
        const targetY = window.innerHeight * 0.35;
        let bestId = "";
        let bestDistance = Number.POSITIVE_INFINITY;

        for (const id of sectionIds) {
          if (!visible.has(id)) continue;
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const clampedCenter = Math.max(
            rect.top,
            Math.min(rect.bottom, targetY)
          );
          const dist = Math.abs(clampedCenter - targetY);
          if (dist < bestDistance) {
            bestDistance = dist;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleSectionsRef.current.add(id);
          } else {
            visibleSectionsRef.current.delete(id);
          }
        }
        resolveActiveFromVisible();
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => resolveActiveFromVisible();
    window.addEventListener("scroll", handleScroll, { passive: true });
    resolveActiveFromVisible();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navItems]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection("");
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolledPastHero
          ? "border-stone-200/90 bg-[#FAF9F6]/90 shadow-sm backdrop-blur-md"
          : "border-stone-200/70 bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={handleLogoClick}
          className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label={`${churchConfig.identity.name} — Back to top`}
        >
          <Image
            src="/logo-nav.png"
            alt={churchConfig.identity.name}
            width={196}
            height={74}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </a>

        {/* Desktop Nav with Scroll-Spy Active Highlight */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  isActive
                    ? "font-semibold text-brand-600"
                    : "font-medium text-charcoal-800 hover:text-brand-600"
                }`}
              >
                {item.label}
                {isActive &&
                  (prefersReducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
                    />
                  ) : (
                    <motion.span
                      layoutId="navbar-active-underline"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center lg:flex">
          <InquiryCtaButton
            topic="Plan Your Visit"
            onClickAfter={() => setActiveSection("contact")}
            className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Plan Your Visit
          </InquiryCtaButton>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-charcoal-950 transition-colors hover:bg-warm-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-stone-200 bg-[#FAF9F6] px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-stone-200/70"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`py-3 text-base transition-colors ${
                    isActive
                      ? "border-l-2 border-brand-500 pl-3 font-semibold text-brand-600"
                      : "font-medium text-charcoal-950 hover:text-brand-600"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-stone-200 pt-4 text-xs text-warm-600">
            <p className="font-semibold uppercase tracking-[0.14em] text-warm-500">
              Weekly Gatherings
            </p>
            <p className="mt-1 font-medium text-charcoal-950">
              Sundays at 7:00 AM &middot; Wednesdays at 7:00 PM
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <InquiryCtaButton
              topic="Plan Your Visit"
              onClickAfter={() => {
                setActiveSection("contact");
                setMobileOpen(false);
              }}
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              Plan Your Visit
            </InquiryCtaButton>
            <a
              href="#prayer"
              onClick={() => {
                setActiveSection("contact");
                setMobileOpen(false);
              }}
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-charcoal-950 transition-colors hover:bg-warm-50"
            >
              Submit Prayer Request
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
