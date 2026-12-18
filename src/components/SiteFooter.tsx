import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { SocialIcon } from "@/components/icons/ServiceIcons";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  SERVICES,
  SITE,
  SOCIAL_LINKS,
} from "@/data/site";

export function SiteFooter() {
  return (
    <div id="contact">
      {/* Pre-footer CTA Banner */}
      <section className="relative overflow-hidden border-y border-white/[0.08] bg-[#040E1D]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/cta-construction.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_48%] opacity-95"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#051122_0%,rgba(5,17,34,0.82)_26%,rgba(5,17,34,0.06)_52%,rgba(5,17,34,0.72)_78%,#051122_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/65 via-transparent to-[#051122]/35" />
        </div>

        <div className="relative mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-7 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-14">
          <div className="max-w-lg">
            <h2 className="font-heading text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-[36px]">
              Let&apos;s Build Your Dream Home
              <span className="block">in Nirmal</span>
            </h2>
            <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#DCE6F2]/95">
              Get in touch with our team today for a free consultation and project estimate.
            </p>
          </div>

          <a
            href={SITE.phoneHref}
            className="group inline-flex min-h-[62px] shrink-0 items-center gap-3.5 rounded-xl bg-[#F5B82E] px-6 py-3 text-[#081426] shadow-[0_12px_32px_rgba(245,184,46,0.28)] transition hover:bg-[#FFC94D] active:scale-[0.98]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#081426]/10">
              <Phone className="h-5 w-5 fill-[#081426] stroke-[#081426]" aria-hidden="true" />
            </span>
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[12px] font-semibold text-[#081426]/85">Call Now</span>
              <span className="font-heading text-[21px] font-extrabold tracking-tight">
                {SITE.phoneDisplay}
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-[#040D1B] text-[#DCE6F2]">
        <div className="mx-auto max-w-[1220px] px-4 pt-12 pb-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_0.95fr_1.35fr] lg:gap-8">
            {/* Brand column */}
            <div>
              <Link href="/" aria-label={`${SITE.name} Home`}>
                <BrandLogo compact />
              </Link>
              <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-[#B0C0D4]">
                Your trusted construction partner in Nirmal for quality, affordable and modern
                homes.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-heading text-[16px] font-bold text-white">Quick Links</h3>
              <ul className="mt-3.5 space-y-2 text-[14px]">
                {FOOTER_QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                      className="text-[#DCE6F2]/90 transition hover:text-[#F5B82E]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="font-heading text-[16px] font-bold text-white">Our Services</h3>
              <ul className="mt-3.5 space-y-2 text-[14px]">
                {FOOTER_SERVICES.map((label) => {
                  const match = SERVICES.find((s) => s.title === label);
                  return (
                    <li key={label}>
                      <Link
                        href={match ? `/services/${match.id}` : "/#services"}
                        className="text-[#DCE6F2]/90 transition hover:text-[#F5B82E]"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="font-heading text-[16px] font-bold text-white">Contact Us</h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#F5B82E]"
                  >
                    {SITE.locationFull}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                  <a href={SITE.phoneHref} className="transition hover:text-[#F5B82E]">
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                  <a href={SITE.emailHref} className="whitespace-nowrap transition hover:text-[#F5B82E] max-sm:break-all max-sm:whitespace-normal">
                    {SITE.email}
                  </a>
                </li>
              </ul>

              <div className="mt-4 flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ritvik House Construction on ${item.label}`}
                  >
                    <SocialIcon id={item.id} variant="color" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Location Card */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#08172B]/80">
            <div className="flex flex-col items-start justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5B82E]" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">
                  Find Us on Google Maps{" "}
                  <span className="font-normal text-[#B0C0D4]">
                    &bull; {SITE.locationFull}
                  </span>
                </p>
              </div>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-[#F5B82E] px-4 py-1.5 text-xs font-bold text-[#081426] transition hover:bg-[#FFC94D]"
              >
                <span>Open Exact Location</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="relative h-[220px] w-full sm:h-[250px]">
              <iframe
                title={`${SITE.name} location map in ${SITE.locationShort}`}
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.04]"
              />
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-[13px] text-[#B0C0D4] sm:flex-row">
            <p>
              &copy; {SITE.copyrightYear} {SITE.name}. All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/privacy-policy"
                className="transition hover:text-[#F5B82E]"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <Link
                href="/terms-and-conditions"
                className="transition hover:text-[#F5B82E]"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
