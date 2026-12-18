"use client";

import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, Phone, X } from "lucide-react";
import { PROJECTS, ProjectItem, SITE } from "@/data/site";

export type InfoModalState =
  | { type: "none" }
  | { type: "project"; project: ProjectItem }
  | { type: "all-projects" }
  | { type: "about" }
  | { type: "privacy" }
  | { type: "terms" };

interface InfoModalProps {
  state: InfoModalState;
  onClose: () => void;
  onOpenQuote: (service?: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function InfoModal({
  state,
  onClose,
  onOpenQuote,
  onSelectProject,
}: InfoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const isOpen = state.type !== "none";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) dialog.close();
      pressedOutsideRef.current = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const isWide = state.type === "all-projects" || state.type === "project";

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      onClose={onClose}
      className={`${isWide ? "w-[min(94vw,860px)]" : "w-[min(92vw,600px)]"} rounded-2xl shadow-2xl`}
    >
      {state.type !== "none" && (
        <div className="max-h-[88dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#08172C] p-6 sm:p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              {state.type === "project" && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B82E]">
                    {state.project.type}
                  </p>
                  <h1 id={titleId} className="mt-1 font-heading text-2xl font-bold">
                    {state.project.title}
                  </h1>
                </>
              )}
              {state.type === "all-projects" && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B82E]">
                    Completed Portfolio
                  </p>
                  <h1 id={titleId} className="mt-1 font-heading text-2xl font-bold">
                    Homes Built in &amp; Around Nirmal
                  </h1>
                </>
              )}
              {state.type === "about" && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B82E]">
                    About Us
                  </p>
                  <h1 id={titleId} className="mt-1 font-heading text-2xl font-bold">
                    {SITE.name}
                  </h1>
                </>
              )}
              {state.type === "privacy" && (
                <h1 id={titleId} className="font-heading text-2xl font-bold">
                  Privacy Policy
                </h1>
              )}
              {state.type === "terms" && (
                <h1 id={titleId} className="font-heading text-2xl font-bold">
                  Terms &amp; Conditions
                </h1>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#F5B82E]/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {state.type === "project" && (
            <div className="mt-5 space-y-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/15">
                <Image
                  src={state.project.image}
                  alt={state.project.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 92vw, 800px"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Location", value: state.project.location },
                  { label: "Built-up Area", value: state.project.area },
                  { label: "Configuration", value: state.project.floors },
                  { label: "Timeline", value: state.project.duration },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border border-white/10 bg-[#051122]/80 px-3.5 py-2.5"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-[#B0C0D4]">
                      {spec.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{spec.value}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm leading-relaxed text-[#B0C0D4]">{state.project.summary}</p>

              <ul className="space-y-2">
                {state.project.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/95">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B82E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onOpenQuote("House Construction");
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F5B82E] px-5 py-2.5 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D]"
                >
                  Request a Similar Home Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#F5B82E]"
                >
                  <Phone className="h-4 w-4 text-[#F5B82E]" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          )}

          {state.type === "all-projects" && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group overflow-hidden rounded-xl border border-white/15 bg-[#051122] text-left transition hover:border-[#F5B82E]/70"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 90vw, 400px"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-base font-bold text-white">
                        {project.title}
                      </h2>
                      <span className="shrink-0 text-xs font-semibold text-[#F5B82E]">
                        {project.area}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#B0C0D4]">
                      <MapPin className="h-3.5 w-3.5 text-[#F5B82E]" />
                      {project.location} &bull; {project.floors}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {state.type === "about" && (
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#B0C0D4]">
              <p>
                <strong className="text-white">{SITE.name}</strong> is a dedicated residential
                construction partner based in {SITE.locationFull}. For over 10 years, we have
                helped families across Nirmal design, approve, and build strong, modern homes
                tailored to local soil conditions, climate, and Vastu preferences.
              </p>
              <p>
                With 100+ completed projects and 100+ happy families, our approach focuses on
                honest material specifications, transparent stage-wise pricing without hidden
                charges, and dependable on-time delivery.
              </p>
              <div className="rounded-xl border border-[#F5B82E]/30 bg-[#051122] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                  Visit or Call Our Nirmal Team
                </p>
                <p className="mt-1 text-white">{SITE.locationFull}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <a href={SITE.phoneHref} className="font-semibold text-[#F5B82E] hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                  <a href={SITE.emailHref} className="text-white/90 hover:text-[#F5B82E]">
                    {SITE.email}
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onOpenQuote("House Construction");
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F5B82E] px-5 py-2.5 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D]"
                >
                  Schedule a Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {state.type === "privacy" && (
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#B0C0D4]">
              <p>
                {SITE.name} respects your privacy. This informational website does not collect,
                sell, or store personal information on third-party tracking servers.
              </p>
              <p>
                When you choose to contact us via phone ({SITE.phoneDisplay}) or email (
                {SITE.email}), your details are used solely to respond to your construction
                enquiry, provide project estimates, and coordinate consultations in Nirmal,
                Telangana.
              </p>
              <p>
                For any questions regarding this notice, please email us at{" "}
                <a href={SITE.emailHref} className="text-[#F5B82E] hover:underline">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          )}

          {state.type === "terms" && (
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#B0C0D4]">
              <p>
                All content on this website is provided for general information about residential
                construction services offered by {SITE.name} in {SITE.locationFull}.
              </p>
              <p>
                Project estimates, timelines, architectural designs, and material specifications
                are finalized exclusively through a signed written agreement following site
                inspection and consultation.
              </p>
              <p>
                Representative architectural imagery is used to illustrate design styles and build
                finishes available to homeowners.
              </p>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
