"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  QrCode,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";
import {
  evaluateSimopsConflicts,
  FACILITY_ZONES,
  PERMIT_TYPE_META,
} from "@/lib/simops-engine";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { Permit, PermitFilter } from "@/types/ptw";
import { DogEarBadge, DogEarTone } from "@/components/shared/DogEarBadge";
import { HseStatusMark } from "@/components/workspace/HseStatusMark";

const FILTERS: { id: PermitFilter; label: string }[] = [
  { id: "all", label: "All Permits" },
  { id: "pending", label: "Pending Approval" },
  { id: "active", label: "Active" },
  { id: "simops", label: "SIMOPS Flagged" },
  { id: "hold-completed", label: "Hold / Completed" },
];

const STATUS_BADGE: Record<
  Permit["status"],
  { label: string; tone: DogEarTone }
> = {
  active: {
    label: "CLEARED",
    tone: "emerald",
  },
  pending: {
    label: "PENDING",
    tone: "amber",
  },
  hold: {
    label: "ON HOLD",
    tone: "rose",
  },
  completed: {
    label: "CLOSED",
    tone: "zinc",
  },
  rejected: {
    label: "Rejected",
    tone: "rose",
  },
};

const CREW_DIRECTORY: Record<string, { name: string; role: string }> = {
  AB: { name: "Amina Bello", role: "Authorized Gas Tester" },
  KM: { name: "Kunle Martins", role: "Mechanical Pipefitter" },
  TO: { name: "Tobi Ojo", role: "Dedicated Fire Watch" },
  DA: { name: "Daniel Ade", role: "Coded Welder Mate" },
  SO: { name: "Samuel Obi", role: "Safety Watch" },
  FO: { name: "Femi Ogun", role: "HV Electrical Tech" },
  UB: { name: "Uche Bassey", role: "Rescue Standby" },
  JA: { name: "Jide Alabi", role: "Vessel Technician" },
  PO: { name: "Peter Okon", role: "Ventilation Tech" },
  NT: { name: "Ngozi Tunde", role: "HSE Observer" },
  MO: { name: "Musa Okafor", role: "Field Operator" },
  EY: { name: "Eze Yakubu", role: "Instrument Tech" },
  FS: { name: "Favour Sani", role: "Field Crew Tech" },
  AG: { name: "Adamu Garba", role: "Gas Monitor Tech" },
};

const AVATAR_TONES = [
  "bg-[#ECFCCB] text-[#111827]",
  "bg-[#DCEEFF] text-sky-950",
  "bg-[#FEF3C7] text-amber-950",
  "bg-zinc-200 text-[#111827]",
];

interface PersonAvatar {
  id: string;
  initials: string;
  name: string;
  roleLabel: string;
  toneClass: string;
}

function extractInitials(fullName: string): string {
  const cleaned = fullName.replace(/\(.*?\)/g, "").replace(/^Engr\.\s+/i, "").trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

function buildPermitAvatars(permit: Permit): PersonAvatar[] {
  const people: PersonAvatar[] = [
    {
      id: `${permit.id}-pa`,
      initials: permit.crewInitials[0] ?? extractInitials(permit.performingAuthority),
      name: permit.performingAuthority,
      roleLabel: `${permit.performingRole} (PA)`,
      toneClass: "bg-[#BCE852] text-[#111827]",
    },
  ];

  permit.crewInitials.slice(1, 4).forEach((initials, idx) => {
    const entry = CREW_DIRECTORY[initials];
    people.push({
      id: `${permit.id}-crew-${initials}-${idx}`,
      initials,
      name: entry?.name ?? `Field Tech (${initials})`,
      roleLabel: entry?.role ?? "Assigned Field Crew",
      toneClass: AVATAR_TONES[(idx + 1) % AVATAR_TONES.length],
    });
  });

  if (permit.approvingAuthority) {
    people.push({
      id: `${permit.id}-aa`,
      initials: extractInitials(permit.approvingAuthority),
      name: permit.approvingAuthority,
      roleLabel: "Approving Authority",
      toneClass: "bg-[#111827] text-[#BCE852]",
    });
  }

  return people;
}

export function PermitQueueBoard() {
  const role = useSafeFieldStore((s) => s.role);
  const permits = useSafeFieldStore((s) => s.permits);
  const activeFilter = useSafeFieldStore((s) => s.activeFilter);
  const setActiveFilter = useSafeFieldStore((s) => s.setActiveFilter);
  const searchQuery = useSafeFieldStore((s) => s.searchQuery);
  const setSearchQuery = useSafeFieldStore((s) => s.setSearchQuery);
  const setSelectedPermitId = useSafeFieldStore((s) => s.setSelectedPermitId);
  const approvePermit = useSafeFieldStore((s) => s.approvePermit);
  const holdPermit = useSafeFieldStore((s) => s.holdPermit);
  const completePermit = useSafeFieldStore((s) => s.completePermit);
  const openBuilder = useSafeFieldStore((s) => s.openBuilder);

  const [searchExpanded, setSearchExpanded] = useState(false);
  const [holdTargetId, setHoldTargetId] = useState<string | null>(null);
  const [holdNote, setHoldNote] = useState(
    "Resolve active SIMOPS overlap & re-verify 4-gas reading."
  );

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchExpanded) {
      searchInputRef.current?.focus();
    }
  }, [searchExpanded]);

  const filteredPermits = permits.filter((permit) => {
    if (activeFilter === "pending" && permit.status !== "pending") return false;
    if (activeFilter === "active" && permit.status !== "active") return false;
    if (activeFilter === "simops" && !permit.simopsFlagged) return false;
    if (
      activeFilter === "hold-completed" &&
      permit.status !== "hold" &&
      permit.status !== "completed" &&
      permit.status !== "rejected"
    ) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const zoneName =
        FACILITY_ZONES.find((z) => z.id === permit.zoneId)?.name.toLowerCase() ??
        "";
      return (
        permit.id.toLowerCase().includes(q) ||
        permit.title.toLowerCase().includes(q) ||
        permit.performingAuthority.toLowerCase().includes(q) ||
        zoneName.includes(q)
      );
    }

    return true;
  });

  return (
    <section className="rounded-[32px] bg-[#ecf7db] p-5 sf-surface-shadow sm:p-7">
      {/* Header + Compact Search Cube */}
      <div className="flex flex-col justify-between gap-4 pb-5 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
            Live Permit Queue &amp; Digital Safety Passes
          </h2>
          <p className="font-handwritten mt-0.5 text-lg leading-snug text-zinc-500">
            {role === "supervisor"
              ? "Review pending requests, resolve SIMOPS overlaps, and issue QR passes."
              : "Track active permits and open scannable QR Safety Passes at the gate."}
          </p>
        </div>

        {/* Compact Search Cube + Hover Tooltip (Expands on Click) */}
        <div className="flex items-center gap-2 self-start lg:self-auto">
          {(searchExpanded || searchQuery.trim().length > 0) && (
            <div className="relative flex items-center">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ID, zone, or crew..."
                aria-label="Search permits by ID, zone, or crew"
                className="h-10 w-56 rounded-xl bg-[#FAFAFA] pr-8 pl-3.5 text-sm text-[#111827] sf-control-shadow placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852] sm:w-64"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchExpanded(false);
                }}
                aria-label="Clear and close search"
                className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-200/70 hover:text-[#111827]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="group relative">
            <button
              type="button"
              onClick={() => setSearchExpanded((prev) => !prev)}
              aria-label="Toggle permit search"
              aria-expanded={searchExpanded}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl sf-control-shadow transition-colors ${
                searchExpanded || searchQuery.trim().length > 0
                  ? "bg-[#BCE852] text-[#111827]"
                  : "bg-[#FAFAFA] text-zinc-700 hover:bg-zinc-100 hover:text-[#111827]"
              }`}
            >
              <Search className="h-4 w-4" />
              {searchQuery.trim().length > 0 && !searchExpanded && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#111827]" />
              )}
            </button>

            <div
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 z-30 mt-2 w-56 translate-y-1 rounded-xl bg-[#111827] px-3 py-2 text-left text-xs text-white opacity-0 sf-surface-shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
            >
              <p className="font-semibold text-white">Filter &amp; Search</p>
              <p className="mt-0.5 text-[11px] text-zinc-300">
                Search by permit ID, facility zone, or crew lead name.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs (No Grey Borders) */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold sf-control-shadow transition-colors ${
                isActive
                  ? "bg-[#111827] text-white"
                  : "bg-[#FAFAFA] text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filteredPermits.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-[#FAFAFA] p-10 text-center sf-surface-shadow">
          <p className="font-display text-base font-bold text-[#111827]">
            No permits match this filter
          </p>
          <p className="font-handwritten mt-1 text-lg text-zinc-500">
            Clear your search or create a new field permit.
          </p>
          <button
            type="button"
            onClick={() => openBuilder()}
            className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#BCE852] px-5 text-xs font-bold text-[#111827] sf-control-shadow hover:bg-[#A8DC38]"
          >
            + Create New Permit
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredPermits.map((permit) => {
            const typeMeta = PERMIT_TYPE_META[permit.type];
            const zone = FACILITY_ZONES.find((z) => z.id === permit.zoneId);
            const statusBadge = STATUS_BADGE[permit.status];
            const liveConflicts =
              permit.status === "pending" || permit.status === "active"
                ? evaluateSimopsConflicts(
                    permit.zoneId,
                    permit.type,
                    permits,
                    permit.id
                  )
                : [];
            const avatars = buildPermitAvatars(permit);
            const hasWarning =
              (liveConflicts.length > 0 || permit.simopsFlagged) &&
              permit.status !== "completed";

            return (
              <article
                key={permit.id}
                className="group relative flex flex-col justify-between rounded-[26px] bg-white p-5 sf-surface-shadow transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:sf-surface-shadow-lg sm:p-6"
              >
                {/* Clipped Folded Dog-ear Top-Right Status Badge (clip wrapper preserves avatar tooltips!) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]">
                  <DogEarBadge
                    label={statusBadge.label}
                    tone={statusBadge.tone}
                  />
                </div>

                {/* Top Content Row */}
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2 pr-20 sm:pr-24">
                    <span className="rounded-lg bg-[#111827] px-2.5 py-1 font-mono text-xs font-bold text-[#BCE852]">
                      {permit.id}
                    </span>
                    <span className="text-xs font-semibold text-zinc-600">
                      {typeMeta.shortLabel}
                    </span>
                    {hasWarning && (
                      <HseStatusMark
                        kind="critical"
                        title={
                          liveConflicts.length > 0
                            ? `SIMOPS overlap with ${liveConflicts[0].conflictingPermitId}`
                            : "SIMOPS flagged at submission"
                        }
                        className="h-4 w-4"
                      />
                    )}
                  </div>

                  {/* Zone + Title + Bigger 3D Safety Illustration */}
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500">
                          {zone?.code}
                        </span>
                        <span className="font-handwritten text-base leading-none text-zinc-500">
                          {zone?.name} · {permit.validFrom}–{permit.validUntil}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#111827] sm:text-lg">
                        {permit.title}
                      </h3>
                    </div>

                    <Image
                      src={typeMeta.imagePath}
                      alt={typeMeta.shortLabel}
                      width={116}
                      height={116}
                      className="asset-3d-blend h-24 w-24 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-28 sm:w-28"
                    />
                  </div>

                  {/* Clean White SIMOPS Callout (No Red/Amber Card Tints or Red Borders) */}
                  {hasWarning && (
                    <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-[#FAFAFA] p-3 text-xs sf-control-shadow">
                      <HseStatusMark kind="critical" className="mt-0.5 h-4 w-4" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#111827]">
                          {liveConflicts.length > 0
                            ? `SIMOPS Overlap: ${liveConflicts[0].conflictingPermitId}`
                            : "SIMOPS Flagged at Submission"}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-600">
                          {liveConflicts[0]?.reason ??
                            permit.mitigationNote ??
                            "Requires Area Authority mitigation verification."}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Clean White Hold Reason Callout (No Rose Tint or Border) */}
                  {permit.status === "hold" && permit.holdReason && (
                    <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-[#FAFAFA] p-3 text-xs sf-control-shadow">
                      <HseStatusMark kind="caution" className="mt-0.5 h-4 w-4" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#111827]">
                          Safety Hold Placed
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-600">
                          {permit.holdReason}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Inline Hold Reason Prompt if Supervisor clicked Hold */}
                {holdTargetId === permit.id && (
                  <div className="relative z-10 mt-4 rounded-2xl bg-[#FAFAFA] p-3.5 sf-control-shadow">
                    <label className="block text-xs font-bold text-[#111827]">
                      Specify hold reason for crew
                    </label>
                    <input
                      type="text"
                      value={holdNote}
                      onChange={(e) => setHoldNote(e.target.value)}
                      className="mt-1.5 h-9 w-full rounded-xl bg-white px-3 text-xs text-[#111827] sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                    />
                    <div className="mt-2.5 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setHoldTargetId(null)}
                        className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 sf-control-shadow hover:bg-zinc-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          holdPermit(
                            permit.id,
                            holdNote.trim() ||
                              "Safety hold placed by Area Authority."
                          );
                          setHoldTargetId(null);
                        }}
                        className="rounded-lg bg-[#111827] px-3.5 py-1.5 text-xs font-bold text-[#BCE852] sf-control-shadow hover:bg-zinc-800"
                      >
                        Confirm Hold
                      </button>
                    </div>
                  </div>
                )}

                {/* Bottom Row: Crew & Approver Avatars (Replacing Horizontal Rules) + Actions */}
                <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
                  {/* Crew & Approver Avatars with Name Hover Tooltips */}
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                      {avatars.map((person) => (
                        <div key={person.id} className="group/avatar relative">
                          <button
                            type="button"
                            aria-label={`${person.name} — ${person.roleLabel}`}
                            className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold ring-2 ring-white sf-control-shadow transition-transform duration-150 hover:z-20 hover:scale-110 focus:z-20 focus:outline-none ${person.toneClass}`}
                          >
                            {person.initials}
                          </button>
                          <div
                            role="tooltip"
                            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-xl bg-[#111827] px-2.5 py-1.5 text-left opacity-0 sf-surface-shadow-lg transition-[opacity,transform] duration-150 group-hover/avatar:translate-y-0 group-hover/avatar:opacity-100 group-focus-within/avatar:translate-y-0 group-focus-within/avatar:opacity-100"
                          >
                            <p className="text-[11px] font-semibold text-white">
                              {person.name}
                            </p>
                            <p className="font-handwritten text-sm leading-none text-[#BCE852]">
                              {person.roleLabel}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <span className="font-handwritten ml-2.5 text-base text-zinc-500">
                      {permit.crewCount} on crew
                    </span>
                  </div>

                  {/* Role-Aware Action Controls */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPermitId(permit.id)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sf-control-shadow transition-colors ${
                        permit.status === "active"
                          ? "bg-[#BCE852] text-[#111827] hover:bg-[#A8DC38]"
                          : "bg-[#FAFAFA] text-[#111827] hover:bg-zinc-100"
                      }`}
                    >
                      <QrCode className="h-4 w-4" />
                      {permit.status === "active" ? "QR Pass" : "Inspect"}
                    </button>

                    {role === "supervisor" && (
                      <>
                        {(permit.status === "pending" ||
                          permit.status === "hold") && (
                          <>
                            <button
                              type="button"
                              onClick={() => approvePermit(permit.id)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#111827] px-3.5 text-xs font-bold text-[#BCE852] sf-control-shadow transition-colors hover:bg-zinc-800"
                            >
                              <ShieldCheck className="h-4 w-4" />
                              Approve
                            </button>
                            {permit.status === "pending" && (
                              <button
                                type="button"
                                onClick={() => setHoldTargetId(permit.id)}
                                className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#FAFAFA] px-3 text-xs font-semibold text-zinc-700 sf-control-shadow hover:bg-zinc-100 hover:text-[#111827]"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Hold
                              </button>
                            )}
                          </>
                        )}

                        {permit.status === "active" && (
                          <button
                            type="button"
                            onClick={() => completePermit(permit.id)}
                            className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#FAFAFA] px-3.5 text-xs font-semibold text-zinc-700 sf-control-shadow hover:bg-zinc-100"
                          >
                            Close Out
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
