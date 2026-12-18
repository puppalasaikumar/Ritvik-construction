"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Home, ShieldCheck, Users } from "lucide-react";
import { MotionProvider, Reveal } from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { SiteFooter } from "@/components/SiteFooter";
import { QuoteModal } from "@/components/QuoteModal";
import { InfoModal, InfoModalState } from "@/components/InfoModal";
import { ProcessIcon } from "@/components/icons/ServiceIcons";
import {
  HERO_STATS,
  PROCESS_STEPS,
  WHY_CHOOSE_POINTS,
} from "@/data/site";

function StatIcon({ id }: { id: string }) {
  if (id === "projects") {
    return <Home className="h-7 w-7 shrink-0 fill-[#F5B82E]/20 text-[#F5B82E]" aria-hidden="true" />;
  }
  if (id === "families") {
    return <Users className="h-7 w-7 shrink-0 fill-[#F5B82E]/20 text-[#F5B82E]" aria-hidden="true" />;
  }
  return <ShieldCheck className="h-7 w-7 shrink-0 fill-[#F5B82E]/20 text-[#F5B82E]" aria-hidden="true" />;
}

export function LandingPageClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string>("");
  const [infoModal, setInfoModal] = useState<InfoModalState>({ type: "none" });

  const openQuote = (service?: string) => {
    setQuoteService(service ?? "");
    setQuoteOpen(true);
  };

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-[#051122] text-white">
        <SiteHeader onOpenQuote={openQuote} />

        <main id="main-content" className="flex-1">
          {/* 1. HERO SECTION */}
          <section
            id="home"
            className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-[#051122] lg:min-h-[620px]"
          >
            {/* Hero background image */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <Image
                src="/images/hero-house.jpg"
                alt="Illuminated modern two-story luxury house built by Ritvik House Construction in Nirmal at twilight"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[72%_65%] sm:object-[right_62%] 2xl:object-[right_32%]"
              />
              {/* Left-to-right navy gradient matching reference */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#051122_0%,rgba(5,17,34,0.92)_24%,rgba(5,17,34,0.62)_43%,rgba(5,17,34,0.06)_66%,rgba(5,17,34,0.02)_100%)]" />
              {/* Subtle top/bottom vignette */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,17,34,0.3)_0%,transparent_20%,transparent_80%,#07172D_100%)]" />
              {/* Extra readability scrim on mobile only */}
              <div className="absolute inset-0 bg-[#051122]/55 sm:hidden" />
            </div>

            <div className="mx-auto w-full max-w-[1220px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
              <div className="max-w-[540px]">
                <p className="text-[12.5px] font-semibold tracking-[0.2em] text-white/90 uppercase sm:text-[13.5px]">
                  BUILD <span className="mx-2 text-white/45">|</span> DESIGN{" "}
                  <span className="mx-2 text-white/45">|</span> CONSTRUCT
                </p>

                <h1 className="mt-3 font-heading text-[34px] leading-[1.08] font-bold tracking-tight text-white min-[375px]:text-[40px] sm:text-[52px] lg:text-[56px]">
                  Your Dream Home
                  <br />
                  Built with Trust
                  <br />
                  in <span className="text-[#F5B82E]">Nirmal</span>
                </h1>

                <p className="mt-4 max-w-[430px] text-[16px] leading-relaxed font-medium text-[#E6EEF8] sm:text-[17.5px]">
                  High-Quality, Affordable &amp; Modern House Construction Services
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openQuote("House Construction")}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-6 py-2.5 text-[14.5px] font-bold text-[#081426] shadow-[0_8px_24px_rgba(245,184,46,0.28)] transition hover:bg-[#FFC94D] active:scale-[0.98]"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/75 bg-[#051122]/45 px-6 py-2.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition hover:border-[#F5B82E] hover:text-[#F5B82E]"
                  >
                    Our Projects
                  </a>
                </div>

                {/* Stats bar */}
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.id} className="inline-flex items-center gap-2.5">
                      <StatIcon id={stat.id} />
                      <div className="leading-tight">
                        <p className="font-heading text-[21px] font-bold text-white">
                          {stat.value}
                        </p>
                        <p className="text-[12px] font-medium text-[#DCE6F2]/90">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 2. OUR SERVICES */}
          <ServicesSection onOpenQuote={openQuote} />

          {/* 3. WHY CHOOSE RITVIK HOUSE CONSTRUCTION? */}
          <section
            id="about"
            className="relative isolate overflow-hidden bg-[#051122] py-14 sm:py-16 lg:min-h-[510px] lg:py-24"
          >
            {/* Full-bleed angled villa backdrop fading right into navy */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute inset-y-0 left-0 w-full lg:w-[70%]">
                <Image
                  src="/images/why-choose-house.jpg"
                  alt="Modern cantilevered white box villa with warm wood soffits and glass balcony railings at dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover object-[18%_42%] lg:object-[left_36%]"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,17,34,0.04)_0%,rgba(5,17,34,0.12)_32%,rgba(5,17,34,0.88)_55%,#051122_70%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#051122_0%,transparent_14%,transparent_84%,#051122_100%)]" />
              {/* Extra dark wash on mobile so text stays razor sharp */}
              <div className="absolute inset-0 bg-[#051122]/65 lg:hidden" />
            </div>

            <div className="mx-auto flex max-w-[1220px] items-center justify-end px-4 sm:px-6 lg:px-8">
              <Reveal className="w-full lg:w-[46%] xl:w-[44%]">
                <h2 className="font-heading text-3xl leading-[1.16] font-bold tracking-tight text-white sm:text-[34px]">
                  Why Choose
                  <span className="block">Ritvik House Construction?</span>
                </h2>

                <ul className="mt-6 space-y-3">
                  {WHY_CHOOSE_POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-[15.5px] font-medium text-white/95">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 fill-[#F5B82E] text-[#051122]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => setInfoModal({ type: "about" })}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-6 py-2.5 text-[14.5px] font-bold text-[#081426] shadow-[0_8px_22px_rgba(245,184,46,0.22)] transition hover:bg-[#FFC94D] active:scale-[0.98]"
                  >
                    <span>Learn More About Us</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            </div>
          </section>

          {/* 4. OUR COMPLETED PROJECTS */}
          <ProjectsSection
            onSelectProject={(project) => setInfoModal({ type: "project", project })}
            onViewAll={() => setInfoModal({ type: "all-projects" })}
          />

          {/* 5. HOW WE WORK */}
          <section
            id="process"
            className="section-band-process relative overflow-x-clip border-t border-white/[0.04] py-14 sm:py-16 lg:py-[72px]"
          >
            <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-[34px]">
                  How We Work
                </h2>
                <p className="mt-1.5 text-[15px] text-[#DCE6F2]/90">
                  A simple and transparent process to build your dream home.
                </p>
              </Reveal>

              <div className="mt-11 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                {PROCESS_STEPS.map((step, index) => (
                  <Reveal
                    key={step.id}
                    delay={index * 0.06}
                    y={16}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* Connector arrow on desktop */}
                    {index < PROCESS_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none hidden lg:flex lg:items-center lg:absolute lg:top-[38px] lg:-right-[38px] lg:w-[68px] lg:justify-center"
                      >
                        <svg
                          viewBox="0 0 68 16"
                          fill="none"
                          className="h-4 w-full text-white/80"
                        >
                          <path
                            d="M2 8H63M57 2.5L63.5 8L57 13.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}

                    {/* White circle with gold icon & step number badge */}
                    <div className="relative z-0 flex h-[80px] w-[80px] items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                      <ProcessIcon id={step.id} className="h-11 w-11" />
                    </div>
                    <span className="relative z-10 -mt-2.5 inline-flex items-center justify-center rounded-full border border-[#F5B82E]/35 bg-[#061428] px-2.5 py-0.5 text-[12px] leading-none font-bold tracking-wider text-white shadow-sm">
                      {step.number}
                    </span>

                    <h3 className="mt-1.5 font-heading text-[18px] font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[190px] text-[13.5px] leading-snug text-[#DCE6F2]/85">
                      {step.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 6. TESTIMONIALS */}
          <TestimonialsCarousel />
        </main>

        {/* 7. PRE-FOOTER CTA & FOOTER */}
        <SiteFooter onOpenLegal={(type) => setInfoModal({ type })} />

        {/* Interactive Modals (native <dialog>) */}
        <QuoteModal
          isOpen={quoteOpen}
          initialService={quoteService}
          onClose={() => setQuoteOpen(false)}
        />
        <InfoModal
          state={infoModal}
          onClose={() => setInfoModal({ type: "none" })}
          onOpenQuote={openQuote}
          onSelectProject={(project) => setInfoModal({ type: "project", project })}
        />
      </div>
    </MotionProvider>
  );
}
