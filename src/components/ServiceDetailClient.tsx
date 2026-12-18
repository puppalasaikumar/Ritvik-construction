"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import { QuoteModal } from "@/components/QuoteModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES, ServiceItem, SITE } from "@/data/site";

interface ServiceDetailClientProps {
  service: ServiceItem;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="flex min-h-screen flex-col bg-[#051122] text-white">
      {/* Top Utility Bar */}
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
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#051122]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={`${SITE.name} Home`} className="shrink-0">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/#services"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:border-[#F5B82E] hover:text-[#F5B82E] sm:px-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">All Services</span>
              <span className="sm:hidden">Services</span>
            </Link>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="hidden min-h-[42px] items-center justify-center rounded-lg bg-[#F5B82E] px-5 py-2 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D] sm:inline-flex"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero Split */}
        <section className="section-band-services relative overflow-x-clip border-b border-white/[0.08] py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#B0C0D4]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition hover:text-[#F5B82E]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#services" className="transition hover:text-[#F5B82E]">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5B82E]" aria-current="page">
                  {service.title}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5B82E]/35 bg-[#F5B82E]/10 px-3.5 py-1.5">
                  <ServiceIcon id={service.id} className="h-5 w-5" />
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#F5B82E] uppercase">
                    Ritvik Service
                  </span>
                </div>

                <h1 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-[44px]">
                  {service.title}
                </h1>
                <p className="mt-2 font-heading text-lg font-medium text-[#F5B82E] sm:text-xl">
                  {service.tagline}
                </p>

                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#DCE6F2]/90">
                  {service.overviewParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setQuoteOpen(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-6 py-2.5 text-sm font-bold text-[#081426] shadow-[0_8px_24px_rgba(245,184,46,0.24)] transition hover:bg-[#FFC94D] active:scale-[0.98]"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={SITE.phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#F5B82E] hover:text-[#F5B82E]"
                  >
                    <Phone className="h-4 w-4 text-[#F5B82E]" aria-hidden="true" />
                    <span>{SITE.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20 bg-[#08172C] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                  <Image
                    src={service.heroImage}
                    alt={service.heroAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051122]/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Quick Facts Strip */}
            <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {service.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/10 bg-[#08172B]/85 px-5 py-4"
                >
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F5B82E] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 font-heading text-[16px] font-bold text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-3 h-[3px] w-12 rounded-full bg-[#F5B82E]" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-white sm:text-[32px]">
                What&apos;s Included in {service.title}
              </h2>
              <p className="mt-2 text-[15px] text-[#B0C0D4]">
                Clear deliverables and dependable quality at every stage of your project in Nirmal.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {service.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#08172B]/80 p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 fill-[#F5B82E] text-[#051122]"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] leading-relaxed text-white/95">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="section-band-projects border-y border-white/[0.06] py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mx-auto mb-3 h-[3px] w-12 rounded-full bg-[#F5B82E]" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-white sm:text-[32px]">
                Work &amp; Design Showcase
              </h2>
              <p className="mt-1.5 text-[15px] text-[#B0C0D4]">
                Representative architectural photos illustrating our {service.title.toLowerCase()} quality.
              </p>
            </div>

            <div
              className={`mt-9 grid grid-cols-1 gap-5 ${
                service.gallery.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {service.gallery.map((photo) => (
                <figure
                  key={`${photo.image}-${photo.caption}`}
                  className="overflow-hidden rounded-2xl border border-white/15 bg-[#08172B] shadow-[0_14px_38px_rgba(0,0,0,0.4)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-4 py-3.5 text-sm font-medium text-[#DCE6F2]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="section-band-process py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-heading text-2xl font-bold text-white sm:text-[32px]">
                How We Deliver {service.title}
              </h2>
              <p className="mt-1.5 text-[15px] text-[#B0C0D4]">
                A clear four-step workflow designed for transparency and peace of mind.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-white/10 bg-[#08172B]/85 p-5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B82E] font-heading text-sm font-extrabold text-[#081426]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-heading text-[17px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B0C0D4]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-white/[0.06] py-12 sm:py-16">
          <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-heading text-2xl font-bold text-white sm:text-[32px]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-xl border transition ${
                      isOpen
                        ? "border-[#F5B82E]/50 bg-[#0A1D36]"
                        : "border-white/10 bg-[#08172B]/80"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[16px] font-semibold text-white"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#F5B82E] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/[0.08] px-5 py-4 text-[14.5px] leading-relaxed text-[#DCE6F2]/90">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="border-t border-white/[0.06] bg-[#040E1D]/60 py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-heading text-2xl font-bold text-white sm:text-[28px]">
              Explore Our Other Services
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.id}`}
                  className="group flex flex-col items-center justify-center rounded-xl border border-white/15 bg-[#08172B]/85 px-3 py-5 text-center transition hover:border-[#F5B82E] hover:bg-[#102646]"
                >
                  <ServiceIcon id={other.id} className="h-9 w-9 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span className="mt-3 font-heading text-sm font-semibold text-white">
                    {other.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <QuoteModal
        isOpen={quoteOpen}
        initialService={service.title}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
