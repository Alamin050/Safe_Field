"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Flame, Lock, ShieldCheck } from "lucide-react";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";

const CREW_AVATARS = [
  { initials: "CO", bg: "bg-amber-200 text-amber-950" },
  { initials: "AB", bg: "bg-sky-200 text-sky-950" },
  { initials: "GE", bg: "bg-lime-200 text-lime-950" },
  { initials: "SA", bg: "bg-emerald-200 text-emerald-950" },
  { initials: "EN", bg: "bg-orange-200 text-orange-950" },
];

export function HeroBento() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".hero-stagger", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="overview"
      ref={containerRef}
      className="w-full max-w-none px-4 pt-6 pb-8 sm:px-6 md:px-8 lg:px-10 lg:pt-8 xl:px-12"
    >
      {/* Hidden SVG ClipPath definition for the L-shaped right visual panel on lg+ */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="sf-bento-right-clip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.3488 0
                L 0.9638 0
                Q 1 0, 1 0.0467
                L 1 0.9533
                Q 1 1, 0.9638 1
                L 0.0362 1
                Q 0 1, 0.0090 0.9567
                L 0.0607 0.7133
                Q 0.0698 0.6700, 0.1059 0.6700
                L 0.1292 0.6700
                C 0.1667 0.6700, 0.1783 0.6400, 0.1873 0.5933
                L 0.3036 0.0450
                Q 0.3133 0, 0.3488 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* Outer White Rounded Bento Frame */}
      <div className="rounded-[28px] bg-white p-4 shadow-[0_14px_34px_-12px_rgba(17,24,39,0.10)] sm:p-5 lg:rounded-[36px] lg:p-6">
        {/* Mobile/Tablet: clean vertical stack; Desktop lg+: precision 1200x600 interlocking SVG bento stage */}
        <div className="relative flex flex-col gap-4 lg:block lg:h-[580px] xl:h-[600px]">
          {/* 1. TOP-LEFT LIME HERO CARD */}
          <div className="hero-stagger relative z-20 flex flex-col justify-between rounded-[24px] bg-[#C2EE59] p-6 sm:p-8 lg:absolute lg:top-0 lg:left-0 lg:h-[64%] lg:w-[54.17%] lg:rounded-none lg:bg-transparent lg:p-8 xl:p-9">
            {/* Scalable SVG Lime Shape for Desktop lg+ */}
            <svg
              viewBox="0 0 650 384"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              aria-hidden="true"
            >
              <path
                d="
                  M 28 0
                  L 622 0
                  Q 650 0, 642.5 27
                  L 552 356
                  Q 544.5 384, 515 384
                  L 28 384
                  Q 0 384, 0 356
                  L 0 28
                  Q 0 0, 28 0
                  Z
                "
                fill="#C2EE59"
              />
            </svg>

            <div className="relative z-10 lg:max-w-[88%]">
              <h1 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-[#111827] sm:text-4xl xl:text-[2.75rem]">
                Clear{" "}
                <span className="inline-block -rotate-1 rounded-xl bg-white px-3 py-0.5 text-[#111827] shadow-2xs">
                  field permits
                </span>{" "}
                for safer upstream ops.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed font-medium text-[#111827]/80 sm:text-base">
                Instant SIMOPS conflict radar, 4-gas pre-entry verification, and
                QR safety passes built for OML 34 crews and Area Authorities.
              </p>
            </div>

            <div className="relative z-10 mt-7 flex flex-wrap items-center gap-4 lg:mt-0">
              <Link
                href="/workspace"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#111827] shadow-[0_6px_16px_-6px_rgba(17,24,39,0.18)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                Get started
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#simops-preview"
                className="text-sm font-semibold text-[#111827]/80 underline decoration-[#111827]/30 underline-offset-4 transition-colors hover:text-[#111827]"
              >
                Explore SIMOPS radar
              </a>
            </div>
          </div>

          {/* 2. BOTTOM-LEFT MINIMAL METRIC CARD (418+ Days Zero LTI Streak) */}
          <div className="hero-stagger relative z-10 flex flex-col justify-between gap-3 rounded-[24px] bg-[#F7F8FA] p-5 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)] lg:absolute lg:top-[67%] lg:left-0 lg:h-[33%] lg:w-[38.5%] lg:rounded-none lg:bg-transparent lg:p-6 lg:shadow-none">
            {/* Scalable SVG Minimal Shape for Desktop lg+ */}
            <svg
              viewBox="0 0 462 198"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full drop-shadow-[0_6px_14px_rgba(17,24,39,0.08)] lg:block"
              aria-hidden="true"
            >
              <path
                d="
                  M 28 0
                  L 434 0
                  Q 462 0, 454.5 27
                  L 414 171
                  Q 407 198, 379 198
                  L 28 198
                  Q 0 198, 0 170
                  L 0 28
                  Q 0 0, 28 0
                  Z
                "
                fill="#F7F8FA"
              />
            </svg>

            <div className="relative z-10 pr-4">
              <p className="font-mono text-3xl font-bold tracking-tight text-[#111827] sm:text-[2.15rem]">
                418+
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-700">
                Days Zero LTI Streak
              </p>
            </div>

            <div className="relative z-10 flex -space-x-2.5">
              {CREW_AVATARS.map((member) => (
                <span
                  key={member.initials}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold ${member.bg}`}
                >
                  {member.initials}
                </span>
              ))}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#111827] font-mono text-[11px] font-bold text-[#C2EE59]">
                +18
              </span>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-zinc-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span className="truncate">
                Active shift crews · Ughelli Flow Station
              </span>
            </div>
          </div>

          {/* 3. RIGHT ASYMMETRIC VISUAL PANEL & FLOATING GEO-BADGES */}
          <div className="hero-stagger sf-hero-right-clip relative min-h-[430px] overflow-hidden rounded-[24px] bg-[#E8F1E4] p-5 sm:p-6 lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-[64.5%] lg:rounded-none lg:p-7">
            {/* Sunlit Aerial Oil & Gas Flow-Station Backdrop */}
            <Image
              src="/images/safefield/flowstation-backdrop.jpg"
              alt="Aerial view of sunlit upstream oil and gas flow station"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="pointer-events-none object-cover object-center"
            />

            {/* Soft sunlit contrast overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/20"
            />

            {/* Floating Geo-Badges Composition */}
            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
              {/* Top Row (shifted right on lg+ to sit cleanly in the visible sky cutout) */}
              <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 lg:pt-2 lg:pl-[34%]">
                {/* Pure White Card with Blended 3D Multi-Gas Detector */}
                <div className="group col-span-1 rounded-3xl bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(17,24,39,0.22)] transition-transform duration-200 hover:-translate-y-0.5 sm:col-span-8 sm:p-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/safefield/gasdetector-3D.jfif"
                      alt="3D Multi-Gas Detector"
                      width={84}
                      height={84}
                      className="asset-3d-blend h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#111827]">
                        Pre-Entry Gas Test
                      </p>
                      <p className="mt-1 font-mono text-xs font-semibold text-emerald-700">
                        O₂ 20.9% · LEL 0.0%
                      </p>
                      <p className="mt-1 text-[11px] text-zinc-500 opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
                        H₂S 0 ppm · CO 0 ppm · Train B
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tilted Lime Rounded Square: Hot Work */}
                <div className="col-span-1 flex justify-end sm:col-span-4">
                  <div className="flex h-28 w-28 -rotate-3 flex-col items-center justify-center rounded-3xl bg-[#C2EE59] p-4 text-center shadow-[0_14px_30px_-10px_rgba(17,24,39,0.24)] transition-transform duration-200 hover:rotate-0 sm:h-32 sm:w-32">
                    <Flame className="h-6 w-6 text-[#111827]" />
                    <p className="mt-2 font-display text-sm font-bold leading-tight text-[#111827]">
                      Hot Work
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Row (expands across lower L-step on lg+) */}
              <div className="grid grid-cols-2 items-end gap-3.5 sm:grid-cols-12 lg:pb-1 lg:pl-[8%]">
                {/* Deep Forest Circle: LOTO Verified */}
                <div className="col-span-1 flex justify-center sm:col-span-4">
                  <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#0F3D24] p-4 text-center text-white shadow-[0_18px_36px_-10px_rgba(15,61,36,0.45)] transition-transform duration-200 hover:scale-[1.03] sm:h-36 sm:w-36">
                    <Lock className="h-5 w-5 text-[#C2EE59]" />
                    <p className="mt-1.5 font-display text-sm font-bold leading-tight">
                      LOTO Verified
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#C2EE59]">
                      4 Locks
                    </p>
                  </div>
                </div>

                {/* Center Stack: Tilted White Capsule + QR Gate Pass Card */}
                <div className="col-span-1 flex flex-col items-center justify-end gap-3 sm:col-span-5">
                  <div className="w-full -rotate-2 rounded-full bg-white px-4 py-2.5 text-center shadow-[0_12px_28px_-10px_rgba(17,24,39,0.25)] transition-transform duration-200 hover:rotate-0">
                    <p className="font-mono text-xs font-bold text-[#111827] sm:text-sm">
                      PTW-2026-084
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Scrubber V-204 · Line Open
                    </p>
                  </div>

                  <div className="group flex w-full items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_12px_28px_-10px_rgba(17,24,39,0.22)]">
                    <Image
                      src="/images/safefield/hardhat-3D.jfif"
                      alt="3D Safety Hard Hat"
                      width={48}
                      height={48}
                      className="asset-3d-blend h-11 w-11 shrink-0 object-contain"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#111827]">
                        QR Gate Pass Ready
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500 transition-colors group-hover:text-[#111827]">
                        07:00 – 19:00 WAT
                      </p>
                    </div>
                  </div>
                </div>

                {/* Lime Rounded Triangle: 4-Gas OK */}
                <div className="col-span-2 flex justify-center sm:col-span-3">
                  <RoundedTriangle
                    fill="#C2EE59"
                    rotate={-8}
                    className="h-28 w-28 drop-shadow-[0_12px_22px_rgba(17,24,39,0.22)] transition-transform duration-200 hover:scale-[1.03] sm:h-32 sm:w-32"
                  >
                    <span className="font-display text-xs leading-none font-bold tracking-tight whitespace-nowrap text-[#111827] sm:text-[13px]">
                      4-Gas OK
                    </span>
                  </RoundedTriangle>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
