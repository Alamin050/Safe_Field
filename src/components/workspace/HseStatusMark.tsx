import React from "react";

export type HseMarkKind = "critical" | "caution" | "clear" | "loto" | "flame";

interface HseStatusMarkProps {
  kind: HseMarkKind;
  title?: string;
  className?: string;
}

/**
 * Static, non-blinking HSE micro-illustration vector mark.
 * Replaces pulsing dots with domain-specific safety glyphs.
 */
export function HseStatusMark({
  kind,
  title,
  className = "h-4 w-4",
}: HseStatusMarkProps) {
  if (kind === "critical") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label={title ?? "Critical SIMOPS hazard"}
        role="img"
      >
        {title && <title>{title}</title>}
        <path
          d="M9.14 3.1a1 1 0 0 1 1.72 0l6.3 10.8A1 1 0 0 1 16.3 15.4H3.7a1 1 0 0 1-.86-1.5l6.3-10.8Z"
          fill="#FFE4E6"
          stroke="#E11D48"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M10 7.4v3.4"
          stroke="#BE123C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="10" cy="13" r="0.9" fill="#BE123C" />
      </svg>
    );
  }

  if (kind === "flame") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label={title ?? "Hot work ignition control"}
        role="img"
      >
        {title && <title>{title}</title>}
        <path
          d="M10.4 2.5c.3 2.5-1.4 3.8-2.2 5.2-.6 1-.4 2.1.3 2.8.1-1 .7-1.8 1.5-2.3.5 1.8 2.1 2.7 2.5 4.7.3 1.7-.7 3.6-2.5 4.3-2.5.9-5.2-.9-5.3-3.6-.1-2.4 1.5-4.4 2.8-6.1 1-1.3 2.1-2.8 2.9-5Z"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === "caution") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label={title ?? "Pending supervisor verification"}
        role="img"
      >
        {title && <title>{title}</title>}
        <path
          d="M10 2.5 16 5v4.6c0 3.7-2.5 6.8-6 7.9-3.5-1.1-6-4.2-6-7.9V5l6-2.5Z"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M10 7v3.2"
          stroke="#92400E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="10" cy="12.5" r="0.85" fill="#92400E" />
      </svg>
    );
  }

  if (kind === "loto") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`shrink-0 ${className}`}
        aria-label={title ?? "LOTO isolation lock"}
        role="img"
      >
        {title && <title>{title}</title>}
        <rect
          x="4.5"
          y="8.5"
          width="11"
          height="8"
          rx="2.2"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="1.4"
        />
        <path
          d="M7 8.5V6.5a3 3 0 1 1 6 0v2"
          stroke="#0369A1"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="10" cy="12.5" r="1" fill="#0369A1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-label={title ?? "Cleared safe status"}
      role="img"
    >
      {title && <title>{title}</title>}
      <path
        d="M10 2.5 16 5v4.6c0 3.7-2.5 6.8-6 7.9-3.5-1.1-6-4.2-6-7.9V5l6-2.5Z"
        fill="#DCFCE7"
        stroke="#059669"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m7.4 10.1 1.7 1.7 3.5-3.6"
        stroke="#047857"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
