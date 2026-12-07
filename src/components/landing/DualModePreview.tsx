"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { DogEarBadge } from "@/components/shared/DogEarBadge";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";

const SHIFT_DAYS = [
  { day: "Mon", num: "30", dot: true },
  { day: "Tue", num: "01", dot: true, active: true },
  { day: "Wed", num: "02", dot: true },
  { day: "Thu", num: "03", dot: false },
  { day: "Fri", num: "04", dot: true },
];

export function DualModePreview() {
  const [previewRole, setPreviewRole] = useState<"technician" | "supervisor">(
    "technician"
  );
  const [simopsCandidate, setSimopsCandidate] = useState<
    "hot-work" | "cold-work"
  >("hot-work");

  return (
    <section
      id="simops-preview"
      className="w-full max-w-none px-4 py-10 sm:px-6 md:px-8 lg:px-10 xl:px-12"
    >
      {/* Asymmetric 5 / 7 bento split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT (5 cols): Mobile-First Field App Card */}
        <div className="rounded-[32px] bg-white p-6 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)] sm:p-7 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                One workspace, two field roles.
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Switch between Performing Authority and HSE Supervisor views.
              </p>
            </div>

            <div className="inline-flex w-fit rounded-xl bg-zinc-100 p-1">
              <button
                type="button"
                onClick={() => setPreviewRole("technician")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  previewRole === "technician"
                    ? "bg-[#111827] text-white shadow-[0_4px_12px_-4px_rgba(17,24,39,0.22)]"
                    : "text-zinc-600 hover:text-[#111827]"
                }`}
              >
                Field Tech (PA)
              </button>
              <button
                type="button"
                onClick={() => setPreviewRole("supervisor")}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  previewRole === "supervisor"
                    ? "bg-[#111827] text-white shadow-[0_4px_12px_-4px_rgba(17,24,39,0.22)]"
                    : "text-zinc-600 hover:text-[#111827]"
                }`}
              >
                Supervisor (AA)
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-[26px] bg-[#FAFAFA] p-4 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.08)] sm:p-5">
            <div className="flex items-center gap-3">
              <RoundedTriangle fill="#C6F264" className="h-10 w-10">
                <span className="font-mono text-[11px] font-bold text-[#111827]">
                  {previewRole === "technician" ? "CO" : "TB"}
                </span>
              </RoundedTriangle>
              <div>
                <p className="text-sm font-bold text-[#111827]">
                  {previewRole === "technician"
                    ? "Chinedu Okafor (PA)"
                    : "Engr. Tunde Bakare (AA)"}
                </p>
                <p className="text-xs text-zinc-500">
                  {previewRole === "technician"
                    ? "Gas Compression Train B · Day Shift"
                    : "Area Authority · OML 34 Control"}
                </p>
              </div>
            </div>

            {/* Shift Calendar Strip */}
            <div className="mt-5 grid grid-cols-5 gap-2">
              {SHIFT_DAYS.map((d) => (
                <div
                  key={d.day}
                  className={`flex flex-col items-center rounded-2xl py-2 text-center ${
                    d.active
                      ? "bg-[#111827] text-white shadow-[0_6px_14px_-4px_rgba(17,24,39,0.22)]"
                      : "bg-white text-zinc-700 shadow-[0_4px_12px_-4px_rgba(17,24,39,0.08)]"
                  }`}
                >
                  <span className="text-[11px] font-medium opacity-75">
                    {d.day}
                  </span>
                  <span className="mt-0.5 font-mono text-sm font-bold">
                    {d.num}
                  </span>
                </div>
              ))}
            </div>

            {/* 2 Pastel Task Cards with Dog-Ear Corner Badges */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="group relative overflow-hidden rounded-3xl bg-[#FDE68A] p-4 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)]">
                <DogEarBadge label="Critical Risk" tone="amber" />
                <div className="pr-16 sm:pr-20">
                  <p className="font-mono text-[11px] font-semibold text-amber-950/75">
                    PTW-2026-084
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-[#111827]">
                    Scrubber V-204
                  </p>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-xs font-medium text-amber-950/80 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    {previewRole === "technician" ? "QR Pass ready" : "Active line break"}
                  </span>
                  <Image
                    src="/images/safefield/pipeline-gauge-3d.jpg"
                    alt="Pressure Gauge"
                    width={56}
                    height={56}
                    className="asset-3d-blend h-14 w-14 object-contain"
                  />
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-3xl bg-[#DCEEFF] p-4 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.10)]">
                <DogEarBadge
                  label={
                    previewRole === "technician"
                      ? "LOTO OK"
                      : "PENDING"
                  }
                  tone={previewRole === "technician" ? "emerald" : "sky"}
                />
                <div className="pr-16 sm:pr-20">
                  <p className="font-mono text-[11px] font-semibold text-sky-950/75">
                    PTW-2026-082
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-[#111827]">
                    Booster Pump 4B
                  </p>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-xs font-medium text-sky-950/80 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    6 LOTO padlocks
                  </span>
                  <Image
                    src="/images/safefield/pipelineguage-3D.jfif"
                    alt="LOTO Padlock"
                    width={56}
                    height={56}
                    className="asset-3d-blend h-14 w-14 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT (7 cols): Interactive SIMOPS Conflict Radar Teaser */}
        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[32px] bg-[#faf9f7] p-6 text-[#24241F] shadow-[0_8px_24px_rgba(65,53,31,0.1)] sm:p-8 lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, transparent 26px, rgba(83, 109, 124, 0.16) 27px), linear-gradient(to right, transparent 18px, rgba(185, 88, 76, 0.28) 18px, rgba(185, 88, 76, 0.28) 19px, transparent 19px)",
              backgroundSize: "100% 28px, 100% 100%",
            }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span
                className="text-base text-zinc-700"
                style={{ fontFamily: '"Segoe Print", "Bradley Hand", cursive' }}
              >
                Field note · Train B
              </span>
            </div>

            <h2 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Two permits. One shared zone.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-700">
              PTW-2026-084 is open at Train B. What should the next crew do?
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setSimopsCandidate("hot-work")}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  simopsCandidate === "hot-work"
                    ? "bg-[#C6F264] text-[#111827] shadow-[0_6px_16px_-6px_rgba(17,24,39,0.16)]"
                    : "bg-white/85 text-zinc-700 shadow-[0_4px_12px_-4px_rgba(17,24,39,0.09)] hover:bg-white"
                }`}
              >
                Hot work
              </button>
              <button
                type="button"
                onClick={() => setSimopsCandidate("cold-work")}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  simopsCandidate === "cold-work"
                    ? "bg-[#C6F264] text-[#111827] shadow-[0_6px_16px_-6px_rgba(17,24,39,0.16)]"
                    : "bg-white/85 text-zinc-700 shadow-[0_4px_12px_-4px_rgba(17,24,39,0.09)] hover:bg-white"
                }`}
              >
                Cold work
              </button>
            </div>

            <div className="mt-5 rounded-2xl bg-white/75 p-5 shadow-[0_3px_10px_rgba(65,53,31,0.08)]">
              {simopsCandidate === "hot-work" ? (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-rose-700">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-semibold">Conflict found</span>
                  </div>
                  <p className="font-display text-base font-bold text-[#24241F]">
                    Hot work paused
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-700">
                    The active line opening could release vapour. Area Authority review is needed.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-semibold">Low interaction</span>
                  </div>
                  <p className="font-display text-base font-bold text-[#24241F]">
                    Cold work may proceed
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-700">
                    Keep the barricade, standard PPE and personal H₂S monitor in place.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-end justify-between gap-4">
            <div className="relative max-w-64 rounded-2xl rounded-bl-md bg-white px-4 py-3 text-xs leading-relaxed text-zinc-700 shadow-[0_5px_14px_rgba(65,53,31,0.12)] before:absolute before:-bottom-1 before:left-5 before:h-3 before:w-3 before:rotate-45 before:bg-white before:content-['']">
              Test all 4 zones and 5 permit types
            </div>
            <Link
              href="/workspace"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#111827] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(17,24,39,0.22)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
            >
              Launch SIMOPS Radar
              <ArrowUpRight className="h-4 w-4 text-[#C6F264]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
