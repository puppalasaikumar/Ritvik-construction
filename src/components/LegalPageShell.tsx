import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { SITE } from "@/data/site";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  activePath: "/privacy-policy" | "/terms-and-conditions";
  sections: LegalSection[];
}

export function LegalPageShell({
  eyebrow,
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
  activePath,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#051122] text-white">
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
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#051122]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={`${SITE.name} Home`} className="shrink-0">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition hover:border-[#F5B82E] hover:text-[#F5B82E] sm:px-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Home</span>
            </Link>
            <a
              href={SITE.phoneHref}
              className="hidden min-h-[42px] items-center gap-2 rounded-lg bg-[#F5B82E] px-4 py-2 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D] sm:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main */}
      <main id="main-content" className="flex-1">
        {/* Page Title Banner */}
        <section className="section-band-services border-b border-white/[0.08] py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#B0C0D4]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="transition hover:text-[#F5B82E]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5B82E]" aria-current="page">
                  {title}
                </li>
              </ol>
            </nav>

            <p className="text-xs font-semibold tracking-[0.18em] text-[#F5B82E] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-[42px]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#DCE6F2]/90">
              {subtitle}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B0C0D4]">
              <span>
                <strong className="font-semibold text-white">Effective Date:</strong> {effectiveDate}
              </span>
              <span>
                <strong className="font-semibold text-white">Last Updated:</strong> {lastUpdated}
              </span>
              <span>
                <strong className="font-semibold text-white">Location:</strong> {SITE.locationFull}
              </span>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[260px_1fr] lg:gap-12 lg:px-8">
            {/* Sticky Table of Contents */}
            <aside className="lg:sticky lg:top-[98px] lg:self-start">
              <div className="rounded-xl border border-white/10 bg-[#08172B]/85 p-5">
                <h2 className="font-heading text-sm font-bold tracking-wide text-[#F5B82E] uppercase">
                  On This Page
                </h2>
                <nav aria-label="Page sections" className="mt-3">
                  <ul className="space-y-1.5 text-[13.5px]">
                    {sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex items-start gap-2 rounded-md px-2 py-1.5 text-[#B0C0D4] transition hover:bg-white/[0.05] hover:text-white"
                        >
                          <span className="shrink-0 font-mono text-xs text-[#F5B82E]/85">
                            {String(idx + 1).padStart(2, "0")}.
                          </span>
                          <span className="leading-snug">{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Legal Sections */}
            <article className="min-w-0 max-w-[78ch] space-y-8">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-[#08172B]/70 p-6 sm:p-8"
                >
                  <h2 className="flex items-baseline gap-3 font-heading text-xl font-bold text-white sm:text-2xl">
                    <span className="font-mono text-sm font-bold text-[#F5B82E]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </h2>

                  <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-[#DCE6F2]/90">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-[#DCE6F2]/90">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B82E]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Contact Callout Card */}
              <div className="rounded-2xl border border-[#F5B82E]/35 bg-[#0A1D36] p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-white">
                  Questions About This Document?
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#B0C0D4]">
                  Reach out to the {SITE.name} team directly for clarifications regarding this
                  policy, your enquiry, or a written project agreement.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                  <div className="rounded-lg border border-white/10 bg-[#051122]/80 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5B82E]">
                      Office Address
                    </p>
                    <a
                      href={SITE.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-white transition hover:text-[#F5B82E]"
                    >
                      {SITE.locationFull}
                    </a>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#051122]/80 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5B82E]">
                      Phone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 inline-block font-semibold text-white hover:text-[#F5B82E]"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#051122]/80 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5B82E]">
                      Email
                    </p>
                    <a
                      href={SITE.emailHref}
                      className="mt-1 inline-block break-all text-white hover:text-[#F5B82E]"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Compact Footer */}
      <footer className="border-t border-white/[0.08] bg-[#040D1B] py-7 text-[13px] text-[#B0C0D4]">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {SITE.copyrightYear} {SITE.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/" className="transition hover:text-[#F5B82E]">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <Link
              href="/privacy-policy"
              className={`transition hover:text-[#F5B82E] ${
                activePath === "/privacy-policy" ? "font-semibold text-[#F5B82E]" : ""
              }`}
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <Link
              href="/terms-and-conditions"
              className={`transition hover:text-[#F5B82E] ${
                activePath === "/terms-and-conditions" ? "font-semibold text-[#F5B82E]" : ""
              }`}
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
