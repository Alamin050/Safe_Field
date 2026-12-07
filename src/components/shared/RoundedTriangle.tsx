import React from "react";

interface RoundedTriangleProps {
  children?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotate?: number;
}

/**
 * Smooth G1-continuous rounded equilateral triangle SVG container
 * inspired by the geometric accent tiles in area-bento-hero.
 */
export function RoundedTriangle({
  children,
  className = "h-12 w-12",
  contentClassName = "",
  fill = "#C6F264",
  stroke,
  strokeWidth = 0,
  rotate = 0,
}: RoundedTriangleProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
    >
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
      >
        <svg
          viewBox="0 0 100 92"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 58.1 20 L 85.9 68 Q 94 82 77.8 82 L 22.2 82 Q 6 82 14.1 68 L 41.9 20 Q 50 6 58.1 20 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </svg>
        {children && (
          <div
            className={`absolute inset-x-[12%] top-[42%] bottom-[12%] z-10 flex flex-col items-center justify-center text-center ${contentClassName}`}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
