"use client";

import React from "react";
import Link from "next/link";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import { Reveal } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/site";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="section-band-services relative overflow-x-clip border-t border-white/[0.06] py-14 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <div className="mx-auto mb-3 h-[3px] w-14 rounded-full bg-[#F5B82E]" aria-hidden="true" />
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-[34px]">
            Our Services
          </h2>
          <p className="mt-1.5 text-[15px] text-[#DCE6F2]/90">
            Complete construction solutions from design to handover.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {SERVICES.map((service, index) => {
            const isFeatured = index === 0;
            return (
              <Reveal key={service.id} delay={index * 0.04} y={14}>
                <Link
                  href={`/services/${service.id}`}
                  aria-label={`Explore ${service.title} service details and photos`}
                  className={`group flex h-full min-h-[140px] w-full flex-col items-center justify-center rounded-xl border px-3 py-5 text-center transition-all duration-200 ${
                    isFeatured
                      ? "border-[#F5B82E] bg-[#0B1D36]/90 shadow-[0_0_24px_rgba(245,184,46,0.16)] hover:bg-[#102646]"
                      : "border-white/25 bg-[#08172B]/80 hover:border-[#F5B82E]/80 hover:bg-[#102646]/90"
                  }`}
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    <ServiceIcon id={service.id} className="h-11 w-11" />
                  </span>
                  <span className="mt-3.5 font-heading text-[15px] leading-snug font-semibold text-white group-hover:text-[#F5B82E] transition-colors">
                    {service.title}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
