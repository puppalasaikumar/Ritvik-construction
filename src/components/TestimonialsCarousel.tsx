"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { TESTIMONIALS } from "@/data/site";

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];

  const goTo = useCallback(
    (nextIndex: number, dir?: number) => {
      const normalized = (nextIndex + count) % count;
      setDirection(dir ?? (normalized >= activeIndex ? 1 : -1));
      setActiveIndex(normalized);
    },
    [activeIndex, count]
  );

  const handleNext = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const handlePrev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || isHovering) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [count, isHovering, isPaused]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="section-band-testimonials relative overflow-x-clip py-14 sm:py-16 lg:py-[72px]"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsHovering(true)}
      onBlurCapture={() => setIsHovering(false)}
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-[34px]">
            What Our Clients Say
          </h2>
          <p className="mt-1.5 text-[15px] text-[#DCE6F2]/90">
            Trusted by homeowners across Nirmal.
          </p>
        </Reveal>

        <div className="relative mt-8 flex items-center justify-center gap-3 sm:gap-6 lg:gap-10">
          {/* Prev arrow (desktop/tablet flanking) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] text-[#081426] shadow-md transition hover:scale-105 hover:bg-[#FFC94D] active:scale-95 sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.6]" aria-hidden="true" />
          </button>

          {/* Quote card */}
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            style={{ touchAction: "pan-y" }}
            className="relative w-full max-w-[820px] overflow-hidden rounded-2xl border border-white/25 bg-[#0A1D36]/80 px-5 py-6 shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:px-8 sm:py-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -20 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-7"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-[3px] border-white/85 shadow-lg sm:h-[106px] sm:w-[106px]">
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    sizes="106px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 items-start gap-3 text-center sm:text-left">
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 font-heading text-6xl leading-[0.8] font-black text-[#F5B82E] select-none sm:inline-block"
                  >
                    &ldquo;
                  </span>
                  <div className="min-w-0">
                    <blockquote className="text-[15.5px] leading-relaxed font-medium text-white/95 sm:text-[17px]">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                    <footer className="mt-3">
                      <p className="font-heading text-[16px] font-bold text-white">
                        &ndash; {active.author}
                      </p>
                      <p className="text-[12.5px] text-[#B0C0D4]">{active.location}</p>
                    </footer>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next arrow (desktop/tablet flanking) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] text-[#081426] shadow-md transition hover:scale-105 hover:bg-[#FFC94D] active:scale-95 sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5 stroke-[2.6]" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile arrows + centered pagination dots + WCAG Pause/Play control */}
        <div className="relative mx-auto mt-5 flex max-w-[820px] items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] text-[#081426] shadow-md transition active:scale-95 sm:hidden"
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.6]" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a testimonial">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show testimonial ${idx + 1} from ${item.author}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "w-5 bg-[#F5B82E]"
                      : "w-2.5 bg-[#6E8096]/70 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] text-[#081426] shadow-md transition active:scale-95 sm:hidden"
          >
            <ChevronRight className="h-5 w-5 stroke-[2.6]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Play testimonial slideshow" : "Pause testimonial slideshow"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#B0C0D4] transition hover:border-[#F5B82E]/70 hover:text-white sm:absolute sm:right-0"
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
        </div>
      </div>
    </section>
  );
}
