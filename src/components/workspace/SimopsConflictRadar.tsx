"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Plus,
  Radio,
} from "lucide-react";
import {
  evaluateSimopsConflicts,
  FACILITY_ZONES,
  getZoneReadiness,
  PERMIT_TYPE_META,
} from "@/lib/simops-engine";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { PermitType } from "@/types/ptw";
import { RoundedTriangle } from "@/components/shared/RoundedTriangle";
import { HseMarkKind, HseStatusMark } from "@/components/workspace/HseStatusMark";

type DropdownPermitFilter = "all" | PermitType;

const CANDIDATE_TYPES: PermitType[] = [
  "hot-work",
  "line-opening",
  "confined-space",
  "loto-isolation",
  "cold-work",
];

function getPermitMarkKind(type: PermitType, hasConflict: boolean): HseMarkKind {
  if (hasConflict) return "critical";
  if (type === "hot-work") return "flame";
  if (type === "loto-isolation") return "loto";
  if (type === "confined-space" || type === "line-opening") return "caution";
  return "clear";
}

export function SimopsConflictRadar() {
  const permits = useSafeFieldStore((s) => s.permits);
  const selectedZoneId = useSafeFieldStore((s) => s.selectedZoneId);
  const setSelectedZoneId = useSafeFieldStore((s) => s.setSelectedZoneId);
  const setSelectedPermitId = useSafeFieldStore((s) => s.setSelectedPermitId);
  const openBuilder = useSafeFieldStore((s) => s.openBuilder);

  const [permitFilter, setPermitFilter] = useState<DropdownPermitFilter>("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

  const activeZone =
    FACILITY_ZONES.find((z) => z.id === selectedZoneId) ?? FACILITY_ZONES[0];

  const zonePermits = permits.filter(
    (p) =>
      p.zoneId === activeZone.id &&
      (p.status === "active" || p.status === "pending") &&
      (permitFilter === "all" || p.type === permitFilter)
  );

  const candidateTypeForSim: PermitType =
    permitFilter === "all" ? "hot-work" : permitFilter;

  const conflicts =
    permitFilter === "all"
      ? []
      : evaluateSimopsConflicts(activeZone.id, candidateTypeForSim, permits);

  const selectedFilterLabel =
    permitFilter === "all"
      ? "All Permit Types"
      : PERMIT_TYPE_META[permitFilter].shortLabel;

  const selectedFilterTier =
    permitFilter === "all"
      ? "Live Triage View"
      : PERMIT_TYPE_META[permitFilter].riskTier;

  return (
    <section className="rounded-4xl bg-white p-5 sf-surface-shadow sm:p-7">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 pb-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <RoundedTriangle fill="#BCE852" className="mt-0.5 h-10 w-10">
            <Radio className="h-4 w-4 text-[#111827]" />
          </RoundedTriangle>
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
              SIMOPS Conflict Radar
            </h2>
            <p className="font-handwritten mt-0.5 text-lg leading-snug text-zinc-500">
              Click a process zone to reveal live status &amp; inspect permit
              triage.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-zinc-600">
          <span className="inline-flex items-center gap-1.5">
            <HseStatusMark kind="clear" className="h-4 w-4" />
            Clear
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HseStatusMark kind="caution" className="h-4 w-4" />
            Caution
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HseStatusMark kind="critical" className="h-4 w-4" />
            Conflict
          </span>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT (7 cols): Facility Zones with Large 3D Equipment & Click-to-Reveal Status */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
          {FACILITY_ZONES.map((zone, idx) => {
            const status = getZoneReadiness(zone.id, permits);
            const isSelected = zone.id === activeZone.id;
            const spanClass =
              idx === 0 || idx === 3 ? "sm:col-span-7" : "sm:col-span-5";

            const statusLabel =
              status.readiness === "conflict"
                ? "Conflict"
                : status.readiness === "caution"
                ? "Caution"
                : "Clear";

            const markKind: HseMarkKind =
              status.readiness === "conflict"
                ? "critical"
                : status.readiness === "caution"
                ? "caution"
                : "clear";

            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  setSelectedZoneId(zone.id);
                  setExpandedCardId(null);
                }}
                aria-pressed={isSelected}
                className={`group relative flex flex-col justify-between rounded-[26px] bg-white p-5 text-left transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 ${spanClass} ${
                  isSelected
                    ? "ring-2 ring-[#BCE852] sf-surface-shadow-lg"
                    : "sf-surface-shadow"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-zinc-500">
                      {zone.code}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#111827] sm:text-lg">
                      {zone.name}
                    </h3>
                    <p className="font-handwritten mt-0.5 text-base leading-none text-zinc-500">
                      {zone.sector}
                    </p>
                  </div>

                  <HseStatusMark
                    kind={markKind}
                    title={`${zone.name} (${statusLabel})`}
                    className="h-5 w-5"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  {/* Click-to-Reveal Active Status Text */}
                  <div className="min-w-0 flex-1">
                    {isSelected ? (
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECFCCB] px-2.5 py-1 text-[11px] font-bold text-[#111827]">
                          <HseStatusMark kind={markKind} className="h-3.5 w-3.5" />
                          {statusLabel}
                        </span>
                        <p className="text-xs font-semibold text-[#111827]">
                          {status.activeCount} active · {status.pendingCount}{" "}
                          pending
                        </p>
                        <p className="font-mono text-[11px] font-medium text-zinc-500">
                          {zone.operatingPressurePsi} PSI · LEL{" "}
                          {zone.ambientLelPercent.toFixed(1)}%
                        </p>
                      </div>
                    ) : (
                      <span className="font-handwritten text-base text-zinc-400 transition-colors group-hover:text-zinc-600">
                        Tap to inspect zone
                      </span>
                    )}
                  </div>

                  {/* Larger Prominent 3D Equipment Illustration */}
                  <Image
                    src={zone.imagePath}
                    alt={zone.name}
                    width={120}
                    height={120}
                    className="asset-3d-blend h-24 w-24 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-28 sm:w-28"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* RIGHT (5 cols): Clean Permit Triage & Dropdown Filter */}
        <div className="flex flex-col justify-between rounded-[26px] bg-[#F7F8FA] p-5 sf-surface-shadow lg:col-span-5">
          <div>
            {/* Top Zone Title (No "2 open" badge) */}
            <div>
              <p className="font-handwritten text-lg font-semibold leading-none text-zinc-500">
                Permit Triage · {activeZone.code}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#111827]">
                {activeZone.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                {activeZone.hazardNote}
              </p>
            </div>

            {/* Clean Permit Type Dropdown Filter */}
            <div ref={dropdownRef} className="relative mt-4">
              <label
                id="permit-type-filter-label"
                className="font-handwritten mb-1 block text-base font-medium text-zinc-500"
              >
                Permit Type Filter
              </label>
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-labelledby="permit-type-filter-label"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex h-11 w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 text-left sf-control-shadow transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BCE852]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-[#111827]">
                    {selectedFilterLabel}
                  </span>
                  <span className="font-handwritten text-base text-zinc-500">
                    · {selectedFilterTier}
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Filter by permit type"
                  className="absolute right-0 left-0 z-30 mt-2 rounded-2xl bg-white p-1.5 sf-surface-shadow-lg"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={permitFilter === "all"}
                    onClick={() => {
                      setPermitFilter("all");
                      setDropdownOpen(false);
                      setExpandedCardId(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      permitFilter === "all"
                        ? "bg-[#ECFCCB] text-[#111827]"
                        : "text-zinc-700 hover:bg-[#FAFAFA]"
                    }`}
                  >
                    <span>All Permit Types</span>
                    <span className="font-handwritten text-sm text-zinc-500">
                      Triage queue
                    </span>
                  </button>

                  {CANDIDATE_TYPES.map((type) => {
                    const meta = PERMIT_TYPE_META[type];
                    const active = permitFilter === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setPermitFilter(type);
                          setDropdownOpen(false);
                          setExpandedCardId(null);
                        }}
                        className={`mt-0.5 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[#ECFCCB] text-[#111827]"
                            : "text-zinc-700 hover:bg-[#FAFAFA]"
                        }`}
                      >
                        <span>{meta.shortLabel}</span>
                        <span className="font-mono text-[11px] font-medium text-zinc-500">
                          {meta.riskTier}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Clean White Expandable Triage Cards (No Red/Yellow/Green Tints, No Red Borders) */}
            <div className="mt-4 space-y-2.5">
              {/* Simulated SIMOPS conflict check card when a specific permit type is filtered */}
              {permitFilter !== "all" && (
                <div className="rounded-2xl bg-white p-3.5 sf-surface-shadow">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCardId((prev) =>
                        prev === "simops-check" ? null : "simops-check"
                      )
                    }
                    className="flex w-full items-center justify-between gap-3 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <HseStatusMark
                        kind={conflicts.length > 0 ? "critical" : "clear"}
                        className="h-4 w-4"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#111827]">
                          {conflicts.length > 0
                            ? `${conflicts.length} SIMOPS Overlap Detected`
                            : `Clear for ${PERMIT_TYPE_META[candidateTypeForSim].shortLabel}`}
                        </p>
                        <p className="font-handwritten text-sm leading-none text-zinc-500">
                          {conflicts.length > 0
                            ? "Tap to view mitigation controls"
                            : "Standard 4-gas & PPE controls"}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        expandedCardId === "simops-check" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedCardId === "simops-check" && (
                    <div className="mt-3 space-y-2 pt-2 text-xs text-zinc-600">
                      {conflicts.length === 0 ? (
                        <p className="leading-relaxed">
                          No active permit conflicts found for{" "}
                          <strong className="text-[#111827]">
                            {PERMIT_TYPE_META[candidateTypeForSim].shortLabel}
                          </strong>{" "}
                          inside {activeZone.name}.
                        </p>
                      ) : (
                        conflicts.slice(0, 2).map((conflict) => (
                          <div
                            key={conflict.id}
                            className="rounded-xl bg-[#FAFAFA] p-3"
                          >
                            <p className="font-mono text-[11px] font-bold text-[#111827]">
                              Overlaps {conflict.conflictingPermitId} (
                              {
                                PERMIT_TYPE_META[conflict.conflictingPermitType]
                                  .shortLabel
                              }
                              )
                            </p>
                            <p className="mt-1 leading-relaxed text-zinc-600">
                              {conflict.reason}
                            </p>
                            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-zinc-500">
                              {conflict.mitigations.slice(0, 2).map((m) => (
                                <li key={m}>{m}</li>
                              ))}
                            </ul>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Zone Permits in Triage List (Clean White Cards + Static HSE Micro-Mark) */}
              {zonePermits.length === 0 ? (
                <div className="rounded-2xl bg-white p-4 text-center sf-surface-shadow">
                  <p className="text-xs font-semibold text-[#111827]">
                    No active or pending {selectedFilterLabel} permits here
                  </p>
                  <p className="font-handwritten mt-0.5 text-base text-zinc-500">
                    Ready for new permit request below
                  </p>
                </div>
              ) : (
                zonePermits.map((permit) => {
                  const permitConflicts = evaluateSimopsConflicts(
                    permit.zoneId,
                    permit.type,
                    permits,
                    permit.id
                  );
                  const hasOverlap =
                    permitConflicts.length > 0 || permit.simopsFlagged;
                  const markKind = getPermitMarkKind(permit.type, hasOverlap);
                  const isExpanded = expandedCardId === permit.id;

                  return (
                    <div
                      key={permit.id}
                      className="rounded-2xl bg-white p-3.5 sf-surface-shadow transition-shadow hover:sf-surface-shadow-lg"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCardId((prev) =>
                            prev === permit.id ? null : permit.id
                          )
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-start justify-between gap-3 text-left"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <HseStatusMark
                              kind={markKind}
                              title={
                                hasOverlap
                                  ? "SIMOPS attention required"
                                  : PERMIT_TYPE_META[permit.type].shortLabel
                              }
                              className="h-4 w-4"
                            />
                            <span className="font-mono text-[11px] font-bold text-[#111827]">
                              {permit.id}
                            </span>
                            <span className="text-[11px] font-medium text-zinc-500">
                              {PERMIT_TYPE_META[permit.type].shortLabel}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs font-semibold text-[#111827]">
                            {permit.title}
                          </p>
                        </div>

                        <ChevronDown
                          className={`mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-2 rounded-xl bg-[#FAFAFA] p-3 text-xs">
                          <p className="leading-relaxed text-zinc-600">
                            {permitConflicts[0]?.reason ??
                              permit.mitigationNote ??
                              permit.description}
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="font-mono text-[11px] text-zinc-500">
                              PA: {permit.performingAuthority} ·{" "}
                              {permit.validFrom}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedPermitId(permit.id)}
                              className="font-semibold text-[#111827] underline decoration-[#BCE852] decoration-2 underline-offset-4 hover:text-zinc-700"
                            >
                              Inspect Pass
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openBuilder(activeZone.id, candidateTypeForSim)}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#BCE852] px-4 text-sm font-bold text-[#111827] sf-control-shadow transition-colors hover:bg-[#A8DC38]"
          >
            <Plus className="h-4 w-4" />
            Request {PERMIT_TYPE_META[candidateTypeForSim].shortLabel} in{" "}
            {activeZone.code}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
