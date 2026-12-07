"use client";

import { AlertTriangle, CheckCircle2, Clock, Lock } from "lucide-react";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { FACILITY_ZONES, getZoneReadiness } from "@/lib/simops-engine";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";

interface FolderCardItem {
  id: string;
  tabLabel: string;
  title: string;
  metric: number;
  badgeLabel: string;
  badgeToneClass: string;
  tooltipSummary: string;
  tooltipMeta: string;
  colSpanClass: string;
  icon: React.ReactNode;
}

export function FacilityKpiStrip() {
  const permits = useSafeFieldStore((s) => s.permits);

  const activePermits = permits.filter((p) => p.status === "active");
  const pendingPermits = permits.filter((p) => p.status === "pending");
  const activeCrew = activePermits.reduce((sum, p) => sum + p.crewCount, 0);
  const totalLocks = permits
    .filter((p) => p.status === "active" || p.status === "pending")
    .reduce((sum, p) => sum + p.lotoLocks, 0);

  const conflictZones = FACILITY_ZONES.filter(
    (z) => getZoneReadiness(z.id, permits).conflictCount > 0
  ).length;

  const cards: FolderCardItem[] = [
    {
      id: "active-permits",
      tabLabel: "Folder 01 · Live",
      title: "Active Field Permits",
      metric: activePermits.length,
      badgeLabel: "Cleared",
      badgeToneClass: "bg-[#ECFCCB] text-[#111827]",
      tooltipSummary: `${activeCrew} personnel currently deployed in field zones`,
      tooltipMeta: "QR safety passes verified for active shift",
      colSpanClass: "lg:col-span-4",
      icon: (
        <RoundedTriangle fill="#D1FAE5" className="h-9 w-9">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-800" />
        </RoundedTriangle>
      ),
    },
    {
      id: "pending-signoff",
      tabLabel: "Folder 02 · Queue",
      title: "Pending Sign-off",
      metric: pendingPermits.length,
      badgeLabel: pendingPermits.length > 0 ? "Review" : "Clear",
      badgeToneClass: "bg-[#FEF3C7] text-amber-950",
      tooltipSummary: "Awaiting Area Authority clearance & QR activation",
      tooltipMeta: `${pendingPermits.filter((p) => p.simopsFlagged).length} flagged for SIMOPS check`,
      colSpanClass: "lg:col-span-3",
      icon: (
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDE68A] text-amber-900">
          <Clock className="h-4 w-4" />
        </span>
      ),
    },
    {
      id: "simops-alerts",
      tabLabel: "Folder 03 · Radar",
      title: "SIMOPS Alerts",
      metric: conflictZones,
      badgeLabel: conflictZones > 0 ? "Overlap" : "Nominal",
      badgeToneClass:
        conflictZones > 0
          ? "bg-rose-100 text-rose-900"
          : "bg-emerald-100 text-emerald-900",
      tooltipSummary:
        conflictZones > 0
          ? "Simultaneous work overlap requires mitigation before release"
          : "All 4 facility zones clear of critical overlap",
      tooltipMeta: `${FACILITY_ZONES.length} monitored OML 34 process zones`,
      colSpanClass: "lg:col-span-3",
      icon: (
        <RoundedTriangle
          fill={conflictZones > 0 ? "#FECDD3" : "#D1FAE5"}
          className="h-9 w-9"
        >
          <AlertTriangle
            className={`h-3.5 w-3.5 ${
              conflictZones > 0 ? "text-rose-900" : "text-emerald-800"
            }`}
          />
        </RoundedTriangle>
      ),
    },
    {
      id: "loto-locks",
      tabLabel: "Folder 04 · LOTO",
      title: "LOTO Locks",
      metric: totalLocks,
      badgeLabel: "Tagged",
      badgeToneClass: "bg-[#DCEEFF] text-sky-950",
      tooltipSummary: "Zero-energy isolation padlocks applied across active jobs",
      tooltipMeta: "MCC breakers & process valves verified",
      colSpanClass: "lg:col-span-2",
      icon: (
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DCEEFF] text-[#111827]">
          <Lock className="h-4 w-4" />
        </span>
      ),
    },
  ];

  return (
    <section
      aria-label="Facility summary folders"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
    >
      {cards.map((card) => (
        <div
          key={card.id}
          tabIndex={0}
          className={`group relative focus:outline-none ${card.colSpanClass}`}
        >
          {/* Unified Folder Silhouette (Top Tab + Folder Body sharing subtle bottom drop-shadow) */}
          <div className="transition-transform duration-200 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 drop-shadow-[0_6px_12px_rgba(17,24,39,0.07)]">
            {/* Offset Top Folder Tab */}
            <div className="ml-4 inline-flex h-7 items-center rounded-t-xl bg-white px-3.5 pt-0.5">
              <span className="font-handwritten text-base font-semibold leading-none text-zinc-500">
                {card.tabLabel}
              </span>
            </div>

            {/* Clean White Folder Body (No Grey Borders) */}
            <div className="rounded-[24px] bg-white p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-600">
                  {card.title}
                </span>
                {card.icon}
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <p className="font-mono text-2xl font-bold tabular-nums text-[#111827] sm:text-3xl">
                  {card.metric}
                </p>
                <span
                  className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold ${card.badgeToneClass}`}
                >
                  {card.badgeLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Hover / Focus Tooltip for Secondary Metadata */}
          <div
            role="tooltip"
            className="pointer-events-none absolute top-full right-2 left-2 z-30 mt-2 translate-y-1 rounded-2xl bg-[#111827] p-3 text-white opacity-0 sf-surface-shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            <p className="text-xs font-medium leading-snug text-zinc-100">
              {card.tooltipSummary}
            </p>
            <p className="font-handwritten mt-1 text-base leading-none text-[#BCE852]">
              {card.tooltipMeta}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
