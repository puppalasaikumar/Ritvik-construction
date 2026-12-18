import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 42 : 52}
        height={compact ? 36 : 44}
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Dynamic gold architectural ribbon arcs */}
        <path
          d="M4 38C10 26 20 14 36 8C27 14 19 23 13 38H4Z"
          fill="#F5B82E"
        />
        <path
          d="M8 44C20 35 38 30 60 33C42 34 25 39 14 48L8 44Z"
          fill="#FFC94D"
        />
        {/* Modern tower silhouettes */}
        <path
          d="M21 37V19L28 15V37H21Z"
          fill="#F5B82E"
          stroke="#051122"
          strokeWidth="1.2"
        />
        <path
          d="M29 37V10L38 6V37H29Z"
          fill="#FFD166"
          stroke="#051122"
          strokeWidth="1.2"
        />
        <path
          d="M39 37V16L47 20V37H39Z"
          fill="#F5B82E"
          stroke="#051122"
          strokeWidth="1.2"
        />
        {/* Crisp building windows */}
        <rect x="23.5" y="22" width="2" height="3" fill="#051122" />
        <rect x="23.5" y="27.5" width="2" height="3" fill="#051122" />
        <rect x="32" y="13" width="2.2" height="3.2" fill="#051122" />
        <rect x="32" y="19" width="2.2" height="3.2" fill="#051122" />
        <rect x="32" y="25" width="2.2" height="3.2" fill="#051122" />
        <rect x="42" y="22.5" width="2" height="3" fill="#051122" />
        <rect x="42" y="28" width="2" height="3" fill="#051122" />
        {/* Baseline swoop */}
        <path
          d="M17 41.5C29 37 44 36 58 38.5"
          stroke="#F5B82E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight text-white ${
            compact ? "text-[19px]" : "text-[22px]"
          }`}
        >
          RITVIK
        </span>
        <span className="mt-0.5 text-[8.5px] font-bold tracking-[0.14em] text-white/95 uppercase">
          House Construction
        </span>
        <span className="mt-0.5 inline-flex items-center gap-1 text-[8px] font-semibold tracking-[0.18em] text-[#B0C0D4] uppercase">
          <span className="text-[#F5B82E]" aria-hidden="true">
            ★
          </span>
          Nirmal
        </span>
      </span>
    </span>
  );
}
