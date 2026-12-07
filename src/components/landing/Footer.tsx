"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, FileCheck2, ShieldCheck } from "lucide-react";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".footer-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative mt-8 w-full overflow-hidden bg-[#C2EE59] text-[#111827] min-h-105 lg:min-h-130"
    >
      {/* Hidden SVG ClipPath for slanted diagonal bento cut on lg+ */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="sf-footer-bento-clip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.195 0
                L 0.956 0
                Q 1 0, 1 0.055
                L 1 0.945
                Q 1 1, 0.956 1
                L 0.044 1
                Q 0.002 1, 0.012 0.945
                L 0.148 0.055
                Q 0.158 0, 0.195 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* Main Bento Split Wrapper */}
      <div className="relative flex min-h-105 w-full flex-col justify-between gap-6 px-4 py-6 sm:px-6 sm:py-7 md:px-8 lg:min-h-130 lg:flex-row lg:items-stretch lg:gap-0 lg:p-5">
        {/* LEFT SIDE: Scaled-Up Brand, Copy & Navigation on Signature Lime Base */}
        <div className="footer-reveal relative z-10 flex flex-col justify-between py-2 sm:py-3 lg:w-[50%] lg:py-10 lg:pr-12 lg:pl-5 xl:pl-7">
          <div>
            {/* Scaled-Up Logomark + Wordmark */}
            <Link
              href="/"
              className="group inline-flex items-center gap-4 focus:outline-none sm:gap-5"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-[0_8px_22px_-6px_rgba(17,24,39,0.18)] transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-20 sm:w-20 sm:rounded-3xl sm:p-2">
                <Image
                  src="/images/safefield/Gemini_Generated_Image_6vr9iz6vr9iz6vr9.jfif"
                  alt="SafeField emblem"
                  width={80}
                  height={80}
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.75rem] lg:leading-none">
                  SafeField
                </span>
                <span className="mt-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#111827]/70 sm:text-sm">
                  Digital ePTW &amp; SIMOPS Platform
                </span>
              </div>
            </Link>

            {/* Supporting Copy */}
            <p className="mt-6 max-w-lg text-base leading-relaxed font-medium text-[#111827]/85 sm:text-lg">
              Field-proof Permit-to-Work control, real-time SIMOPS conflict
              radar, and 4-gas atmosphere verification engineered for upstream
              flow stations and high-consequence turnaround crews.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/workspace"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-[#111827] shadow-[0_8px_20px_-6px_rgba(17,24,39,0.18)] transition-all duration-150 hover:-translate-y-0.5"
              >
                Open Workspace
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/workspace?role=supervisor"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#111827] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(17,24,39,0.24)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                Supervisor Mode
              </Link>
            </div>
          </div>

          {/* Footer Links & Metadata */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-[#111827]/80 sm:text-sm">
            <Link
              href="/workspace?role=technician"
              className="transition-colors hover:text-[#111827]"
            >
              Technician Mode
            </Link>
            <a
              href="#simops-preview"
              className="transition-colors hover:text-[#111827]"
            >
              SIMOPS Radar
            </a>
            <a
              href="#equipment"
              className="transition-colors hover:text-[#111827]"
            >
              Field Controls
            </a>
            <a
              href="https://alaminmuhammad.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111827]"
            >
              Built by Alamin
            </a>
            <span className="font-mono text-xs text-[#111827]/65">
              © {new Date().getFullYear()} SafeField
            </span>
          </div>
        </div>

        {/* RIGHT SIDE: Slanted Diagonal Bento Oil & Gas HSE Visual + Floating Rounded Pills */}
        <div className="footer-reveal sf-footer-right-clip relative min-h-80 overflow-hidden rounded-[28px] bg-[#0F3D24] shadow-[0_14px_34px_-12px_rgba(17,24,39,0.18)] sm:min-h-90 lg:absolute lg:top-5 lg:right-5 lg:bottom-5 lg:min-h-0 lg:w-[51%] lg:rounded-none lg:shadow-none">
          {/* Upstream Flow Station Safety Operations Backdrop */}
          <Image
            src="/images/safefield/footerimage.jfif"
            alt="Upstream oil and gas flow station pipeline and safety operations"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="pointer-events-none object-cover"
          />

          {/* Balanced Contrast Scrim for Crisp Floating Pills */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-tr from-[#0F3D24]/60 via-[#111827]/25 to-[#0F3D24]/20"
          />

          {/* Floating Rounded Shapes Composition */}
          <div className="relative z-10 flex h-full min-h-80 flex-col justify-between gap-6 p-5 sm:min-h-90 sm:p-7 lg:min-h-full lg:py-8 lg:pr-8 lg:pl-[19%]">
            {/* Top Row: SIMOPS Verified Capsule + Digital PTW Rounded Square */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="-rotate-2 rounded-full bg-white px-5 py-3 shadow-[0_12px_26px_-8px_rgba(17,24,39,0.28)] transition-transform duration-200 hover:rotate-0">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="font-display text-sm font-bold text-[#111827] sm:text-base">
                    SIMOPS Verified
                  </span>
                </div>
                <p className="mt-0.5 pl-5 font-mono text-[11px] font-medium text-zinc-500">
                  Live Zone Matrix
                </p>
              </div>

              <div className="flex rotate-3 flex-col items-center justify-center rounded-3xl bg-[#C2EE59] px-5 py-4 text-center shadow-[0_14px_28px_-8px_rgba(17,24,39,0.28)] transition-transform duration-200 hover:rotate-0">
                <FileCheck2 className="h-6 w-6 text-[#111827]" />
                <span className="mt-1.5 font-display text-sm font-bold text-[#111827] sm:text-base">
                  Digital PTW
                </span>
              </div>
            </div>

            {/* Bottom Row: Zero LTI Focus Circle + Field Ready Card + RoundedTriangle Accent */}
            <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-12">
              <div className="flex justify-start sm:col-span-4">
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#0F3D24] p-4 text-center text-white shadow-[0_16px_32px_-8px_rgba(15,61,36,0.52)] transition-transform duration-200 hover:scale-[1.03] sm:h-36 sm:w-36">
                  <ShieldCheck className="h-6 w-6 text-[#C2EE59]" />
                  <p className="mt-1.5 font-display text-sm font-bold leading-tight">
                    Zero LTI Focus
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-[#C2EE59]">
                    418+ Days
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:col-span-8 sm:justify-end">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_26px_-8px_rgba(17,24,39,0.26)] transition-transform duration-200 hover:-translate-y-0.5">
                  <Image
                    src="/images/safefield/hardhat-3D.jfif"
                    alt="Field Safety Hard Hat"
                    width={48}
                    height={48}
                    className="asset-3d-blend h-11 w-11 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#111827]">
                      Field Ready
                    </p>
                    <p className="font-mono text-[11px] text-zinc-500">
                      OML 34 · QR Pass
                    </p>
                  </div>
                </div>

                <RoundedTriangle
                  fill="#BCE852"
                  rotate={-8}
                  className="hidden h-24 w-24 shrink-0 drop-shadow-[0_12px_22px_rgba(17,24,39,0.26)] transition-transform duration-200 hover:scale-[1.04] sm:inline-flex xl:h-28 xl:w-28"
                >
                  <span className="font-display text-[11px] leading-none font-bold tracking-tight whitespace-nowrap text-[#111827] xl:text-xs">
                    4-Gas OK
                  </span>
                </RoundedTriangle>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
