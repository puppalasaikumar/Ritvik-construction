"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { SocialIcon } from "@/components/icons/ServiceIcons";
import { NAV_LINKS, SERVICES, SITE, SOCIAL_LINKS } from "@/data/site";

interface SiteHeaderProps {
  onOpenQuote: (service?: string) => void;
}

export function SiteHeader({ onOpenQuote }: SiteHeaderProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ["home", "services", "about", "projects", "process", "contact"];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#051122]/95 shadow-[0_6px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "bg-[#051122]"
      }`}
    >
      {/* Top utility bar */}
      <div className="border-b border-white/[0.08] bg-[#040E1D]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-[12.5px] text-[#DCE6F2] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#F5B82E]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
              <span>{SITE.locationShort}</span>
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium transition hover:text-[#F5B82E]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
            <a
              href={SITE.emailHref}
              className="hidden items-center gap-1.5 transition hover:text-[#F5B82E] sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#F5B82E]" aria-hidden="true" />
              <span>{SITE.email}</span>
            </a>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ritvik House Construction on ${item.label}`}
                className="inline-flex items-center justify-center"
              >
                <SocialIcon id={item.id} variant="light" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="border-b border-white/[0.06]">
        <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            aria-label={`${SITE.name} Home`}
            onClick={() => handleNavClick("home")}
            className="shrink-0"
          >
            <BrandLogo />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                if ("hasDropdown" in link && link.hasDropdown) {
                  return (
                    <li
                      key={link.id}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls="desktop-services-submenu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className={`relative inline-flex items-center gap-1 py-2 text-[15px] font-medium transition ${
                          isActive ? "text-white" : "text-white/90 hover:text-[#F5B82E]"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180 text-[#F5B82E]" : ""
                          }`}
                          aria-hidden="true"
                        />
                        {isActive && (
                          <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#F5B82E]" />
                        )}
                      </button>

                      {servicesOpen && (
                        <div className="absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-2">
                          <ul
                            id="desktop-services-submenu"
                            className="rounded-xl border border-white/15 bg-[#08172C] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
                          >
                            {SERVICES.map((svc) => (
                              <li key={svc.id}>
                                <Link
                                  href={`/services/${svc.id}`}
                                  onClick={() => handleNavClick("services")}
                                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/[0.07] hover:text-[#F5B82E]"
                                >
                                  {svc.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => handleNavClick(link.id)}
                      className={`relative inline-block py-2 text-[15px] font-medium transition ${
                        isActive ? "text-white" : "text-white/90 hover:text-[#F5B82E]"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#F5B82E]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="hidden min-h-[42px] items-center justify-center rounded-lg bg-[#F5B82E] px-5 py-2 text-[14.5px] font-bold text-[#081426] shadow-[0_6px_20px_rgba(245,184,46,0.22)] transition hover:bg-[#FFC94D] sm:inline-flex"
            >
              Get a Quote
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:border-[#F5B82E] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-b border-white/10 bg-[#07162B] px-4 py-5 shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                if ("hasDropdown" in link && link.hasDropdown) {
                  return (
                    <li key={link.id}>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="flex min-h-[46px] w-full items-center justify-between rounded-lg px-3 text-base font-medium text-white hover:bg-white/5"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#F5B82E] transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <ul className="mt-1 ml-3 space-y-1 border-l border-[#F5B82E]/35 pl-3">
                          {SERVICES.map((svc) => (
                            <li key={svc.id}>
                              <Link
                                href={`/services/${svc.id}`}
                                onClick={() => handleNavClick("services")}
                                className="flex min-h-[40px] items-center rounded-md px-2 text-sm text-[#B0C0D4] hover:text-[#F5B82E]"
                              >
                                {svc.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex min-h-[46px] items-center rounded-lg px-3 text-base font-medium transition ${
                        activeId === link.id
                          ? "bg-[#F5B82E]/12 text-[#F5B82E]"
                          : "text-white hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#F5B82E] px-5 text-sm font-bold text-[#081426] hover:bg-[#FFC94D]"
            >
              Get a Free Quote
            </button>
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-[#F5B82E]" />
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
