import React from "react";

export function ServiceIcon({ id, className = "w-10 h-10" }: { id: string; className?: string }) {
  switch (id) {
    case "house-construction":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 22L24 9L40 22"
            stroke="#F5B82E"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 18.5V37C13 38.1 13.9 39 15 39H33C34.1 39 35 38.1 35 37V18.5"
            stroke="#F5B82E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 39V28C20 26.9 20.9 26 22 26H26C27.1 26 28 26.9 28 28V39"
            fill="rgba(245, 184, 46, 0.22)"
            stroke="#F5B82E"
            strokeWidth="2.4"
          />
          <path d="M31 11V14.5" stroke="#F5B82E" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case "architectural-designs":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="8"
            width="24"
            height="32"
            rx="2.5"
            fill="rgba(245, 184, 46, 0.14)"
            stroke="#F5B82E"
            strokeWidth="2.5"
          />
          <path d="M15 16H26M15 22H23M15 28H21M15 34H25" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 14V24" stroke="#F5B82E" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M27 33L37.5 19.5C38.4 18.4 40 18.3 41 19.2C42 20.1 42.1 21.7 41.2 22.7L30.8 36.2L25.5 38L27 33Z"
            fill="#F5B82E"
            stroke="#081426"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "building-approval":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="11"
            y="7"
            width="22"
            height="31"
            rx="2.5"
            fill="rgba(245, 184, 46, 0.15)"
            stroke="#F5B82E"
            strokeWidth="2.5"
          />
          <path d="M16 15H27M16 21H27M16 27H23" stroke="#F5B82E" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="32" cy="31" r="8.5" fill="#081426" stroke="#F5B82E" strokeWidth="2.5" />
          <path
            d="M28.2 31L30.9 33.7L36 28.4"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "renovation-remodeling":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 34L30.5 18.5C29.5 15.6 30.3 12.2 32.6 10C34.8 7.9 38 7.4 40.5 8.8L36.5 12.8L37.8 14.1L41.8 10.1C43.2 12.6 42.7 15.8 40.5 18C38.3 20.3 34.9 21 32 20L16.5 35.5C15.5 36.5 13.8 36.5 12.8 35.5C11.8 34.5 11.8 32.8 12.8 31.8L15 34Z"
            fill="rgba(245, 184, 46, 0.18)"
            stroke="#F5B82E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 14.5L15.5 9.5L21 15L16 20L10.5 14.5Z"
            fill="#F5B82E"
          />
          <path
            d="M18 18L35 35C36.1 36.1 36.1 37.9 35 39C33.9 40.1 32.1 40.1 31 39L14 22"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "interior-works":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 24V17C11 14.8 12.8 13 15 13H33C35.2 13 37 14.8 37 17V24"
            fill="rgba(245, 184, 46, 0.14)"
            stroke="#F5B82E"
            strokeWidth="2.5"
          />
          <path
            d="M7 25C7 23.3 8.3 22 10 22C11.7 22 13 23.3 13 25V30H35V25C35 23.3 36.3 22 38 22C39.7 22 41 23.3 41 25V33C41 34.7 39.7 36 38 36H10C8.3 36 7 34.7 7 33V25Z"
            fill="rgba(245, 184, 46, 0.22)"
            stroke="#F5B82E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M12 36V39M36 36V39" stroke="#F5B82E" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case "turnkey-projects":
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 9L40 17.5L24 26L8 17.5L24 9Z"
            fill="rgba(245, 184, 46, 0.26)"
            stroke="#F5B82E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 24.5L24 33L40 24.5"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 31.5L24 40L40 31.5"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ProcessIcon({ id, className = "w-10 h-10" }: { id: string; className?: string }) {
  switch (id) {
    case "consultation":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="18" r="6" fill="rgba(245,184,46,0.22)" stroke="#F5B82E" strokeWidth="2.6" />
          <path d="M13 36C13 30.5 17.9 26.5 24 26.5C30.1 26.5 35 30.5 35 36" stroke="#F5B82E" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="13" cy="21" r="4" stroke="#F5B82E" strokeWidth="2.2" />
          <path d="M6 34C6 30.4 8.6 27.6 12.2 27.2" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="35" cy="21" r="4" stroke="#F5B82E" strokeWidth="2.2" />
          <path d="M42 34C42 30.4 39.4 27.6 35.8 27.2" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="10" width="22" height="28" rx="2.5" fill="rgba(245,184,46,0.18)" stroke="#F5B82E" strokeWidth="2.5" />
          <path d="M16 18H27M16 24H24M16 30H22" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M27 31L36.5 19.5C37.3 18.5 38.8 18.4 39.8 19.2C40.7 20 40.8 21.5 40 22.5L30.5 34L25.5 35.5L27 31Z"
            fill="#F5B82E"
          />
        </svg>
      );
    case "construction":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 28C11 20.3 16.8 14 24 14C31.2 14 37 20.3 37 28H11Z"
            fill="rgba(245,184,46,0.22)"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M21 14V22M27 14V22" stroke="#F5B82E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M21 14H27V11.5C27 10.7 26.3 10 25.5 10H22.5C21.7 10 21 10.7 21 11.5V14Z" fill="#F5B82E" />
          <rect x="8" y="28" width="32" height="5" rx="2.5" fill="#F5B82E" />
        </svg>
      );
    case "handover":
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 22L24 12L36 22" stroke="#F5B82E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 19V32C16 33.1 16.9 34 18 34H30C31.1 34 32 33.1 32 32V19" fill="rgba(245,184,46,0.18)" stroke="#F5B82E" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="24" cy="25" r="3" fill="#F5B82E" />
          <path d="M24 28V31" stroke="#F5B82E" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SocialIcon({ id, variant = "light" }: { id: string; variant?: "light" | "color" }) {
  const isColor = variant === "color";

  if (id === "instagram") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 ${
          isColor
            ? "h-7 w-7 bg-[linear-gradient(135deg,#F58529_0%,#DD2A7B_55%,#515BD4_100%)] text-white"
            : "h-6 w-6 text-white/85 hover:text-[#F5B82E]"
        }`}
      >
        <svg viewBox="0 0 24 24" className={isColor ? "h-4 w-4" : "h-4 w-4"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </span>
    );
  }

  if (id === "facebook") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 ${
          isColor ? "h-7 w-7 bg-[#1877F2] text-white" : "h-6 w-6 text-white/85 hover:text-[#F5B82E]"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </span>
    );
  }

  if (id === "youtube") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md transition-transform duration-200 hover:scale-110 ${
          isColor ? "h-7 w-7 rounded-lg bg-[#FF0000] text-white" : "h-6 w-6 text-white/85 hover:text-[#F5B82E]"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.1 22 12 22 12s0-3.1-.42-4.81ZM10 15.15V8.85L15.45 12 10 15.15Z" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md transition-transform duration-200 hover:scale-110 ${
        isColor ? "h-7 w-7 rounded-lg bg-[#0A66C2] text-white" : "h-6 w-6 text-white/85 hover:text-[#F5B82E]"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.13 8.22 13.24 9.29 12.76 10.05V8.5H9.39C9.43 9.57 9.39 19.5 9.39 19.5H12.76V13.36C12.76 13.02 12.79 12.69 12.89 12.45C13.16 11.77 13.78 11.08 14.82 11.08C16.19 11.08 17.07 12.12 17.07 13.64V19.5H20.44V13.02Z" />
      </svg>
    </span>
  );
}
