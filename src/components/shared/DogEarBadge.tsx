import React from "react";

export type DogEarTone =
  | "emerald"
  | "amber"
  | "rose"
  | "zinc"
  | "lime"
  | "sky";

interface DogEarBadgeProps {
  label: string;
  tone?: DogEarTone;
  className?: string;
}

const TONE_STYLES: Record<
  DogEarTone,
  {
    face: string;
    fold: string;
    text: string;
    edge: string;
  }
> = {
  emerald: {
    face: "#10B981",
    fold: "#047857",
    text: "text-white",
    edge: "rgba(4, 120, 87, 0.25)",
  },
  amber: {
    face: "#FDE68A",
    fold: "#D97706",
    text: "text-amber-950",
    edge: "rgba(180, 83, 9, 0.22)",
  },
  rose: {
    face: "#FB7185",
    fold: "#BE123C",
    text: "text-white",
    edge: "rgba(190, 18, 60, 0.25)",
  },
  zinc: {
    face: "#E4E4E7",
    fold: "#A1A1AA",
    text: "text-zinc-800",
    edge: "rgba(82, 82, 91, 0.18)",
  },
  lime: {
    face: "#C6F264",
    fold: "#65A30D",
    text: "text-[#111827]",
    edge: "rgba(17, 24, 39, 0.14)",
  },
  sky: {
    face: "#BAE6FD",
    fold: "#0284C7",
    text: "text-sky-950",
    edge: "rgba(2, 132, 199, 0.2)",
  },
};

/**
 * Folded dog-ear corner status badge for cards with `relative overflow-hidden`.
 * Respects parent border-radius and keeps the label centered on the folded edge.
 */
export function DogEarBadge({
  label,
  tone = "zinc",
  className = "",
}: DogEarBadgeProps) {
  const palette = TONE_STYLES[tone];

  return (
    <div
      aria-label={label}
      className={`pointer-events-none absolute top-0 right-0 z-10 h-20 w-20 select-none ${className}`}
    >
      {/* Folded paper corner with a shaded crease and a fine edge highlight */}
      <svg
        viewBox="0 0 80 80"
        className="h-full w-full drop-shadow-[0_2px_3px_rgba(17,24,39,0.22)]"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 0 H80 V80 Z" fill={palette.face} />

        <path
          d="M0 0 L80 80 L80 74 L6 0 Z"
          fill={palette.fold}
          fillOpacity="0.28"
        />
        <path
          d="M0 0 L80 80"
          stroke={palette.edge}
          strokeWidth="1.5"
        />
        <path
          d="M3 0 L80 77"
          stroke="white"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <path
          d="M64 64 L80 80 V61 Z"
          fill={palette.fold}
          fillOpacity="0.18"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`block w-[108px] rotate-45 -translate-y-[12px] text-center font-sans text-[8px] font-extrabold uppercase tracking-[0.03em] leading-none whitespace-nowrap ${palette.text}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
