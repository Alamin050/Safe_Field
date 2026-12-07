"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: "< 4 min",
    label: "Permit Clearance",
    detail: "Guided request to AA sign-off",
    span: "lg:col-span-4",
    tint: "bg-[#FFF1CF]",
    tab: "bg-[#E8C27B]",
    hoverShadow: "hover:shadow-[0_14px_26px_rgba(185,129,42,0.2)]",
  },
  {
    value: "100%",
    label: "4-Gas Logged",
    detail: "O₂, LEL, H₂S & CO threshold gate",
    span: "lg:col-span-3",
    tint: "bg-[#EAF3D4]",
    tab: "bg-[#B9D47B]",
    hoverShadow: "hover:shadow-[0_14px_26px_rgba(115,153,47,0.2)]",
  },
  {
    value: "Live",
    label: "SIMOPS Radar",
    detail: "Auto-flags overlapping zone work",
    span: "lg:col-span-3",
    tint: "bg-[#E6F0EE]",
    tab: "bg-[#91BEB5]",
    hoverShadow: "hover:shadow-[0_14px_26px_rgba(61,131,117,0.2)]",
  },
  {
    value: "QR Pass",
    label: "Gate Ready",
    detail: "Scannable CCR & field check",
    span: "lg:col-span-2",
    tint: "bg-[#E5EEF8]",
    tab: "bg-[#9DB7D8]",
    hoverShadow: "hover:shadow-[0_14px_26px_rgba(79,123,178,0.2)]",
  },
];

export function SafetyStatsStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".stat-tile", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="w-full max-w-none px-4 py-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        {STATS.map((item) => (
          <article
            key={item.label}
            tabIndex={0}
            className={`stat-tile group relative isolate ${item.span} outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111827]`}
          >
            <span
              aria-hidden="true"
              className={`absolute left-5 top-0 z-0 h-4 w-20 -translate-y-1/2 rounded-t-lg ${item.tab} transition-transform duration-300 ease-out group-hover:-translate-y-2 group-focus-visible:-translate-y-2`}
            />
            <div
              className={`relative z-10 min-h-36 rounded-2xl ${item.tint} px-5 pt-6 pb-5 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)] transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1 ${item.hoverShadow}`}
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#111827]">
                {item.label}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 opacity-100 transition-[opacity,transform] duration-200 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100">
                {item.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
