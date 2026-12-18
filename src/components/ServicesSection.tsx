"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import { Reveal } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/site";

interface ServicesSectionProps {
  onOpenQuote: (service: string) => void;
}

export function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const [showDetail, setShowDetail] = useState(false);

  const selectedService = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  const handleCardClick = (id: string) => {
    if (selectedId === id && showDetail) {
      setShowDetail(false);
    } else {
      setSelectedId(id);
      setShowDetail(true);
    }
  };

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
            const isSelected = service.id === selectedId;
            return (
              <Reveal key={service.id} delay={index * 0.04} y={14}>
                <button
                  type="button"
                  onClick={() => handleCardClick(service.id)}
                  aria-pressed={isSelected && showDetail}
                  className={`group flex h-full min-h-[136px] w-full flex-col items-center justify-center rounded-xl border px-3 py-5 text-center transition-all duration-200 ${
                    isSelected
                      ? "border-[#F5B82E] bg-[#0B1D36]/90 shadow-[0_0_24px_rgba(245,184,46,0.16)]"
                      : "border-white/25 bg-[#08172B]/80 hover:border-[#F5B82E]/70 hover:bg-[#102646]/90"
                  }`}
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    <ServiceIcon id={service.id} className="h-11 w-11" />
                  </span>
                  <span className="mt-3.5 font-heading text-[15px] leading-snug font-semibold text-white">
                    {service.title}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Progressive disclosure detail strip when a user actively clicks a service card */}
        {showDetail && (
          <div className="mt-6 rounded-xl border border-[#F5B82E]/35 bg-[#0A1D36]/90 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <h3 className="font-heading text-lg font-bold text-[#F5B82E]">
                  {selectedService.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#DCE6F2]">
                  {selectedService.shortDesc}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#B0C0D4]">
                  {selectedService.highlights.map((h) => (
                    <li key={h} className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E]" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(selectedService.title)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-5 py-2.5 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D]"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
