"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { DogEarBadge, DogEarTone } from "@/components/shared/DogEarBadge";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";

gsap.registerPlugin(ScrollTrigger);

interface EquipmentCard {
  badge: string;
  badgeTone: DogEarTone;
  title: string;
  description: string;
  image: string;
  alt: string;
  bg: string;
  span: string;
  presetType: string;
}

const EQUIPMENT_CARDS: EquipmentCard[] = [
  {
    badge: "Gas Gate",
    badgeTone: "sky",
    title: "Multi-Gas Atmosphere Gate",
    description:
      "Logs O₂, LEL, H₂S, and CO thresholds before issuance—blocking entry if readings drift.",
    image: "/images/safefield/gasdetector-3D.jfif",
    alt: "3D Multi-Gas Detector",
    bg: "bg-[#DCEEFF]",
    span: "lg:col-span-5",
    presetType: "hot-work",
  },
  {
    badge: "Zero Energy",
    badgeTone: "lime",
    title: "LOTO & Zero-Energy Locks",
    description:
      "Tracks group padlock counts, MCC breaker tags, and isolation certificates directly on every permit.",
    image: "/images/safefield/pipelineguage-3D.jfif",
    alt: "3D LOTO Hasp and Padlock",
    bg: "bg-[#C6F264]/75",
    span: "lg:col-span-7",
    presetType: "loto-isolation",
  },
  {
    badge: "Integrity",
    badgeTone: "amber",
    title: "Line Break & Pressure Check",
    description:
      "Verifies double-block-and-bleed depressurization to 0 PSI before flange breaking or hydrocarbon opening.",
    image: "/images/safefield/pipeline-gauge-3d.jpg",
    alt: "3D Pipeline Pressure Gauge",
    bg: "bg-[#FDE68A]/75",
    span: "lg:col-span-7",
    presetType: "line-opening",
  },
  {
    badge: "Crew PPE",
    badgeTone: "emerald",
    title: "Confined Space & Readiness",
    description:
      "Confirms standby rescue attendants, SCBA air supply, and mandatory crew PPE compliance.",
    image: "/images/safefield/hardhat-3D.jfif",
    alt: "3D Industrial Safety Hard Hat",
    bg: "bg-emerald-100/80",
    span: "lg:col-span-5",
    presetType: "confined-space",
  },
];

export function EquipmentShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".equip-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="equipment"
      ref={sectionRef}
      className="w-full max-w-none px-4 py-12 sm:px-6 md:px-8 lg:px-10 xl:px-12"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Safety controls built for the pad, not the back office.
          </h2>
        </div>
        <Link
          href="/workspace"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#111827] underline decoration-[#C6F264] decoration-2 underline-offset-4 hover:text-emerald-800"
        >
          Open Permit Builder
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Asymmetric 5+7 / 7+5 Bento Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {EQUIPMENT_CARDS.map((card) => (
          <Link
            key={card.title}
            href={`/workspace?new=${card.presetType}`}
            className={`equip-card group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[28px] ${card.bg} ${card.span} p-6 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-8px_rgba(17,24,39,0.15)]`}
          >
            <DogEarBadge label={card.badge} tone={card.badgeTone} />

            <div className="pr-20 sm:pr-24">
              <h3 className="font-display text-xl font-bold leading-snug text-[#111827] sm:text-2xl">
                {card.title}
              </h3>
              {/* Details shown cleanly on hover on desktop, concise on mobile */}
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#111827]/75 transition-all duration-200 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                {card.description}
              </p>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <div className="flex items-center gap-2.5">
                <RoundedTriangle
                  fill="#FFFFFF"
                  className="h-10 w-10 drop-shadow-[0_4px_10px_rgba(17,24,39,0.10)]"
                >
                  <ArrowUpRight className="h-4 w-4 text-[#111827] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </RoundedTriangle>
                <span className="text-xs font-semibold text-[#111827] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  Start permit
                </span>
              </div>
              <Image
                src={card.image}
                alt={card.alt}
                width={128}
                height={128}
                className="asset-3d-blend h-28 w-28 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
