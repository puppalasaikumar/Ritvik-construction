"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Mail, Phone, X } from "lucide-react";
import { SERVICES, SITE } from "@/data/site";

interface QuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
  }
  if (field === "phone") {
    if (!trimmed) return "Please enter your phone number.";
    const digits = trimmed.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return "Please enter a valid 10-digit Indian phone number.";
    }
  }
  if (field === "service") {
    if (!trimmed) return "Please select a service type.";
  }
  if (field === "message") {
    if (trimmed.length > 0 && trimmed.length < 10) {
      return "Please share a few more details (at least 10 characters).";
    }
  }
  return undefined;
}

export function QuoteModal({ isOpen, initialService = "", onClose }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const pressedOutsideRef = useRef(false);

  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();
  const serviceId = useId();
  const messageId = useId();

  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    service: initialService || SERVICES[0].title,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Track service prop changes without setState inside useEffect
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [prevService, setPrevService] = useState(initialService);
  if (isOpen !== prevOpen || initialService !== prevService) {
    setPrevOpen(isOpen);
    setPrevService(initialService);
    if (isOpen && initialService) {
      setValues((prev) => ({
        ...prev,
        service: initialService,
      }));
    }
  }

  // Sync modal open state with native <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    setTouched({});
    onClose();
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const err = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField("name", values.name),
      phone: validateField("phone", values.phone),
      service: validateField("service", values.service),
      message: validateField("message", values.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, phone: true, service: true, message: true });

    const firstInvalid = (Object.keys(nextErrors) as (keyof FormValues)[]).find(
      (k) => Boolean(nextErrors[k])
    );
    if (firstInvalid) {
      if (firstInvalid === "name") nameRef.current?.focus();
      else if (firstInvalid === "phone") phoneRef.current?.focus();
      else if (firstInvalid === "service") serviceRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Quote Request: ${values.service} - ${values.name.trim()}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Ritvik House Construction,\n\nI would like a quote for: ${values.service}\nName: ${values.name.trim()}\nPhone: ${values.phone.trim()}\n\nProject Details:\n${values.message.trim() || "Looking to discuss plot size, timeline, and budget in Nirmal."}\n\nThank you.`
  );
  const mailtoHref = `mailto:${SITE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="w-[min(92vw,540px)] rounded-2xl shadow-2xl"
    >
      <div className="relative overflow-y-auto rounded-2xl border border-white/15 bg-[#08172C] p-6 sm:p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] max-h-[90dvh]">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B82E]">
              Free Consultation &amp; Estimate
            </p>
            <h1 id={titleId} className="mt-1 font-heading text-2xl font-bold text-white">
              Get a Free Quote
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close quote modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#F5B82E]/60 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {submitted ? "Your quote request has been prepared. You can call us directly or send it by email." : ""}
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5B82E]/15 text-[#F5B82E]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-white">
              Thank You, {values.name.trim()}!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B0C0D4]">
              Your enquiry for <span className="font-semibold text-white">{values.service}</span> is
              ready. Since this website doesn&apos;t store form data on a server, please send it
              directly by email or call our Nirmal office right away.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-5 py-3 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D]"
              >
                <Phone className="h-4 w-4" />
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={mailtoHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#F5B82E]/70 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#F5B82E]" />
                Send via Email
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setValues({
                  name: "",
                  phone: "",
                  service: initialService || SERVICES[0].title,
                  message: "",
                });
                setErrors({});
                setTouched({});
              }}
              className="mt-5 text-xs font-medium text-[#B0C0D4] underline-offset-4 hover:text-white hover:underline"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor={nameId} className="mb-1.5 block text-sm font-medium text-white">
                Full Name <span className="text-[#F5B82E]" aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id={nameId}
                name="name"
                type="text"
                autoComplete="name"
                enterKeyHint="next"
                required
                autoFocus
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                aria-invalid={touched.name && Boolean(errors.name)}
                aria-describedby={touched.name && errors.name ? `${nameId}-err` : undefined}
                placeholder="e.g., Ramesh Goud"
                className="form-field min-h-[48px] w-full rounded-lg border border-white/15 bg-[#051122] px-4 py-2.5 text-base text-white placeholder:text-[#7E92AA] transition focus:border-[#F5B82E]"
              />
              {touched.name && errors.name && (
                <p id={`${nameId}-err`} className="mt-1.5 text-xs font-medium text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={phoneId} className="mb-1.5 block text-sm font-medium text-white">
                Phone Number <span className="text-[#F5B82E]" aria-hidden="true">*</span>
              </label>
              <input
                ref={phoneRef}
                id={phoneId}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                required
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={touched.phone && Boolean(errors.phone)}
                aria-describedby={touched.phone && errors.phone ? `${phoneId}-err` : undefined}
                placeholder="+91 98765 43210"
                className="form-field min-h-[48px] w-full rounded-lg border border-white/15 bg-[#051122] px-4 py-2.5 text-base text-white placeholder:text-[#7E92AA] transition focus:border-[#F5B82E]"
              />
              {touched.phone && errors.phone && (
                <p id={`${phoneId}-err`} className="mt-1.5 text-xs font-medium text-red-400">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={serviceId} className="mb-1.5 block text-sm font-medium text-white">
                Service Type <span className="text-[#F5B82E]" aria-hidden="true">*</span>
              </label>
              <select
                ref={serviceRef}
                id={serviceId}
                name="service"
                required
                value={values.service}
                onChange={(e) => handleChange("service", e.target.value)}
                onBlur={() => handleBlur("service")}
                aria-invalid={touched.service && Boolean(errors.service)}
                aria-describedby={touched.service && errors.service ? `${serviceId}-err` : undefined}
                className="form-field min-h-[48px] w-full rounded-lg border border-white/15 bg-[#051122] px-4 py-2.5 text-base text-white transition focus:border-[#F5B82E]"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.title} className="bg-[#051122] text-white">
                    {svc.title}
                  </option>
                ))}
              </select>
              {touched.service && errors.service && (
                <p id={`${serviceId}-err`} className="mt-1.5 text-xs font-medium text-red-400">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={messageId} className="mb-1.5 block text-sm font-medium text-white">
                Project Details <span className="text-xs font-normal text-[#B0C0D4]">(Optional)</span>
              </label>
              <textarea
                ref={messageRef}
                id={messageId}
                name="message"
                rows={3}
                enterKeyHint="done"
                value={values.message}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                aria-invalid={touched.message && Boolean(errors.message)}
                aria-describedby={touched.message && errors.message ? `${messageId}-err` : undefined}
                placeholder="Tell us about your plot size, location in Nirmal, floors planned, or preferred timeline..."
                className="form-field min-h-[96px] w-full resize-y rounded-lg border border-white/15 bg-[#051122] px-4 py-3 text-base text-white placeholder:text-[#7E92AA] transition focus:border-[#F5B82E]"
              />
              {touched.message && errors.message && (
                <p id={`${messageId}-err`} className="mt-1.5 text-xs font-medium text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-[#F5B82E] px-6 py-3 text-sm font-bold text-[#081426] transition hover:bg-[#FFC94D] active:scale-[0.99]"
            >
              Request Free Quote
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#B0C0D4]">
              <span>Prefer speaking directly?</span>
              <div className="flex items-center gap-4">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F5B82E] hover:text-[#FFC94D]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.emailHref}
                  className="inline-flex items-center gap-1.5 font-medium text-white/90 hover:text-[#F5B82E]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Us
                </a>
              </div>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
