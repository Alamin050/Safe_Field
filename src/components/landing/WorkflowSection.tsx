"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Select Zone & Run SIMOPS Check",
    description:
      "Choose a permit type and zone; check active work for SIMOPS conflicts.",
  },
  {
    step: "02",
    title: "Log 4-Gas & LOTO Isolation",
    description:
      "Record O₂, LEL, H₂S and CO readings, then confirm LOTO controls.",
  },
  {
    step: "03",
    title: "Supervisor Sign-off & QR Pass",
    description:
      "Area Authority approves or holds. Cleared permits receive a QR gate pass.",
  },
];

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="w-full max-w-none px-4 py-12 sm:px-6 md:px-8 lg:px-10 xl:px-12"
    >
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#faf9f7] p-6 shadow-[0_8px_24px_rgba(65,53,31,0.1)] sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, transparent 26px, rgba(83, 109, 124, 0.10  ) 27px), linear-gradient(to right, transparent 18px, rgba(185, 88, 76, 0.28) 18px, rgba(185, 88, 76, 0.28) 19px, transparent 19px)",
            backgroundSize: "100% 28px, 100% 100%",
          }}
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#111827]">
            From tailgate briefing to QR gate pass
          </h2>
          <Link
            href="/workspace"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#111827] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(17,24,39,0.22)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
          >
            Start demo
            <ArrowUpRight className="h-4 w-4 text-[#C6F264]" />
          </Link>
        </div>

        <ol className="relative z-10 mt-6 divide-y divide-[#6B675C]/15">
          {STEPS.map((item) => {
            return (
              <li
                key={item.step}
                className="flex items-start gap-4 py-5 sm:gap-5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E4EDCF] text-[#436222]">
                  <Check className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg font-bold text-[#111827]">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
