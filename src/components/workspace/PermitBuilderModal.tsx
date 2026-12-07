"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  evaluateSimopsConflicts,
  FACILITY_ZONES,
  PERMIT_TYPE_META,
} from "@/lib/simops-engine";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { ChecklistItem, PermitType, ZoneId } from "@/types/ptw";

const PERMIT_TYPES: PermitType[] = [
  "hot-work",
  "line-opening",
  "confined-space",
  "loto-isolation",
  "cold-work",
];

export function PermitBuilderModal() {
  const builderOpen = useSafeFieldStore((s) => s.builderOpen);
  const closeBuilder = useSafeFieldStore((s) => s.closeBuilder);
  const presetZoneId = useSafeFieldStore((s) => s.builderPresetZoneId);
  const presetType = useSafeFieldStore((s) => s.builderPresetType);
  const permits = useSafeFieldStore((s) => s.permits);
  const submitPermit = useSafeFieldStore((s) => s.submitPermit);
  const setRole = useSafeFieldStore((s) => s.setRole);
  const setSelectedPermitId = useSafeFieldStore((s) => s.setSelectedPermitId);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [permitType, setPermitType] = useState<PermitType>(presetType);
  const [zoneId, setZoneId] = useState<ZoneId>(presetZoneId);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [performingAuthority, setPerformingAuthority] =
    useState("Chinedu Okafor");
  const performingRole = "Lead Field Technician";
  const [crewCount, setCrewCount] = useState(3);
  const validFrom = "10:30 WAT";
  const [validUntil, setValidUntil] = useState("18:30 WAT");
  const [lotoLocks, setLotoLocks] = useState(2);
  const [isolationTag, setIsolationTag] = useState("LOTO-OML34-112");

  const [o2, setO2] = useState(20.9);
  const [lel, setLel] = useState(0.0);
  const [h2s, setH2s] = useState(0.0);
  const [co, setCo] = useState(0.0);
  const [mitigationNote, setMitigationNote] = useState("");
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);

  useEffect(() => {
    if (builderOpen) {
      setStep(1);
      setPermitType(presetType);
      setZoneId(presetZoneId);
      setTitle("");
      setDescription("");
      setMitigationNote("");
      const meta = PERMIT_TYPE_META[presetType];
      setChecklist(
        meta.defaultChecklist.map((label, idx) => ({
          id: `builder-chk-${idx}`,
          label,
          required: true,
          checked: true,
        }))
      );
    }
  }, [builderOpen, presetType, presetZoneId]);

  const handleTypeChange = (nextType: PermitType) => {
    setPermitType(nextType);
    const meta = PERMIT_TYPE_META[nextType];
    setChecklist(
      meta.defaultChecklist.map((label, idx) => ({
        id: `builder-chk-${idx}`,
        label,
        required: true,
        checked: true,
      }))
    );
  };

  if (!builderOpen) return null;

  const typeMeta = PERMIT_TYPE_META[permitType];
  const zoneMeta =
    FACILITY_ZONES.find((z) => z.id === zoneId) ?? FACILITY_ZONES[0];
  const conflicts = evaluateSimopsConflicts(zoneId, permitType, permits);

  const gasSafe = o2 >= 19.5 && o2 <= 23.5 && lel === 0 && h2s <= 5 && co <= 25;
  const allChecksDone = checklist.every((item) => item.checked);

  const defaultTitleFallback = `${typeMeta.shortLabel} — ${zoneMeta.name}`;

  const handleSubmit = () => {
    const created = submitPermit({
      title: title.trim() || defaultTitleFallback,
      description:
        description.trim() ||
        `Field execution of ${typeMeta.label} inside ${zoneMeta.name} following tailgate JSA & pre-entry gas checks.`,
      type: permitType,
      zoneId,
      performingAuthority: performingAuthority.trim() || "Field Crew Lead",
      performingRole: performingRole.trim() || "Performing Authority",
      crewCount,
      lotoLocks,
      isolationTag: lotoLocks > 0 ? isolationTag : null,
      validFrom,
      validUntil,
      gasReadings: {
        o2,
        lel,
        h2s,
        co,
        testedBy: `${performingAuthority} (AGT)`,
        testedAt: "Just now",
      },
      checklist,
      mitigationNote:
        conflicts.length > 0
          ? mitigationNote.trim() ||
            `SIMOPS overlap acknowledged; requires AA sign-off against ${conflicts[0].conflictingPermitId}.`
          : null,
    });

    setRole("supervisor");
    setSelectedPermitId(created.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="permit-builder-title"
    >
      <div
        data-lenis-prevent
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[32px] bg-white p-5 sf-surface-shadow-lg sm:p-7"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4">
          <div>
            <p className="font-handwritten text-lg font-semibold leading-none text-zinc-500">
              Step {step} of 3 · Guided Permit Builder
            </p>
            <h2
              id="permit-builder-title"
              className="mt-1 font-display text-xl font-bold text-[#111827] sm:text-2xl"
            >
              Create Digital Permit-to-Work
            </h2>
          </div>

          <button
            type="button"
            onClick={closeBuilder}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAFAFA] text-zinc-600 sf-control-shadow hover:bg-zinc-100 hover:text-[#111827]"
            aria-label="Close permit builder"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper Progress */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { num: 1, label: "Type & Zone" },
            { num: 2, label: "SIMOPS & 4-Gas" },
            { num: 3, label: "Review & Submit" },
          ].map((s) => (
            <div
              key={s.num}
              className={`rounded-xl px-3 py-2 text-center text-xs font-semibold ${
                step === s.num
                  ? "bg-[#111827] text-white"
                  : step > s.num
                  ? "bg-[#C6F264]/70 text-[#111827]"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {s.num}. {s.label}
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                1. Permit Category
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {PERMIT_TYPES.map((t) => {
                  const meta = PERMIT_TYPE_META[t];
                  const active = permitType === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleTypeChange(t)}
                      className={`flex items-center gap-2.5 rounded-2xl p-3 text-left transition-colors ${
                        active
                          ? "bg-[#F7FEE7] ring-2 ring-[#BCE852] sf-surface-shadow"
                          : "bg-[#FAFAFA] sf-control-shadow hover:bg-white"
                      }`}
                    >
                      <Image
                        src={meta.imagePath}
                        alt={meta.shortLabel}
                        width={40}
                        height={40}
                        className="asset-3d-blend h-10 w-10 shrink-0 object-contain"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#111827]">
                          {meta.shortLabel}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {meta.riskTier}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                2. Facility Zone
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FACILITY_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZoneId(z.id)}
                    className={`rounded-2xl px-4 py-3 text-left transition-colors ${
                      zoneId === z.id
                        ? "bg-[#ECFCCB] ring-2 ring-[#BCE852] sf-surface-shadow"
                        : "bg-[#FAFAFA] sf-control-shadow hover:bg-white"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-semibold text-zinc-500">
                      {z.code}
                    </span>
                    <p className="text-sm font-bold text-[#111827]">{z.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700">
                  Job Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={defaultTitleFallback}
                  className="mt-1.5 h-11 w-full rounded-xl bg-[#FAFAFA] px-4 text-sm text-[#111827] sf-control-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  Performing Authority (Crew Lead)
                </label>
                <input
                  type="text"
                  value={performingAuthority}
                  onChange={(e) => setPerformingAuthority(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl bg-[#FAFAFA] px-4 text-sm text-[#111827] sf-control-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Crew Size
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={crewCount}
                    onChange={(e) =>
                      setCrewCount(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="mt-1.5 h-11 w-full rounded-xl bg-[#FAFAFA] px-3 font-mono text-sm text-[#111827] sf-control-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Shift End
                  </label>
                  <input
                    type="text"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl bg-[#FAFAFA] px-3 font-mono text-sm text-[#111827] sf-control-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700">
                  Work Scope &amp; Equipment Tag
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe equipment tag, tools, and isolation boundary"
                  className="mt-1.5 w-full rounded-xl bg-[#FAFAFA] p-3 text-sm text-[#111827] sf-control-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="mt-6 space-y-5">
            {/* Automated SIMOPS Check */}
            <div className="rounded-3xl bg-[#FAFAFA] p-4 sf-surface-shadow">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {conflicts.length > 0 ? (
                    <AlertTriangle className="h-5 w-5 text-amber-700" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  )}
                  <h3 className="text-sm font-bold text-[#111827]">
                    {conflicts.length > 0
                      ? `SIMOPS Conflict Flagged (${conflicts.length} active overlap)`
                      : "SIMOPS Radar Clear for Selected Zone"}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-zinc-700">
                  {zoneMeta.code}
                </span>
              </div>

              {conflicts.length > 0 ? (
                <div className="mt-3 space-y-2.5">
                  <p className="text-xs text-zinc-700">
                    Overlaps{" "}
                    <strong className="font-mono">
                      {conflicts[0].conflictingPermitId}
                    </strong>{" "}
                    ({conflicts[0].conflictingTitle}). {conflicts[0].reason}
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
                      Mitigation / Sequencing Note for HSE Supervisor
                    </label>
                    <input
                      type="text"
                      value={mitigationNote}
                      onChange={(e) => setMitigationNote(e.target.value)}
                      placeholder="Stagger hot work until flange blind & LEL = 0.0% confirmed"
                      className="mt-1 h-10 w-full rounded-xl bg-white px-3 text-xs text-[#111827] sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                    />
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-xs text-zinc-600">
                  No simultaneous operations hazards detected against active
                  permits in {zoneMeta.name}.
                </p>
              )}
            </div>

            {/* 4-Gas Readings */}
            <div className="rounded-3xl bg-[#FAFAFA] p-4 sf-surface-shadow">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#111827]">
                  Pre-Job 4-Gas Test Readings
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setO2(20.9);
                    setLel(0.0);
                    setH2s(0.0);
                    setCo(0.0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-[#111827] sf-control-shadow hover:bg-zinc-100"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-emerald-600" />
                  Reset Safe Calibration
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block font-mono text-[11px] font-semibold text-zinc-600">
                    O₂ % (19.5–23.5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={o2}
                    onChange={(e) => setO2(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl bg-white px-3 font-mono text-sm font-bold sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-semibold text-zinc-600">
                    LEL % (0.0)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={lel}
                    onChange={(e) => setLel(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl bg-white px-3 font-mono text-sm font-bold sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-semibold text-zinc-600">
                    H₂S ppm (≤ 5)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={h2s}
                    onChange={(e) => setH2s(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl bg-white px-3 font-mono text-sm font-bold sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-semibold text-zinc-600">
                    CO ppm (≤ 25)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={co}
                    onChange={(e) => setCo(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl bg-white px-3 font-mono text-sm font-bold sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                  />
                </div>
              </div>

              {!gasSafe && (
                <p className="mt-2.5 text-xs font-bold text-rose-600">
                  Warning: Atmosphere reading is outside safe entry band. Permit
                  cannot be cleared until LEL = 0.0% and O₂/H₂S are safe.
                </p>
              )}
            </div>

            {/* LOTO & Safety Checklist */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="rounded-3xl bg-[#FAFAFA] p-4 sf-surface-shadow sm:col-span-4">
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                  <Lock className="h-3.5 w-3.5" />
                  LOTO Padlocks
                </label>
                <input
                  type="number"
                  min={0}
                  max={24}
                  value={lotoLocks}
                  onChange={(e) =>
                    setLotoLocks(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="mt-2 h-10 w-full rounded-xl bg-white px-3 font-mono text-sm font-bold sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                />
                <label className="mt-3 block text-[11px] font-semibold text-zinc-600">
                  Isolation Certificate Tag
                </label>
                <input
                  type="text"
                  value={isolationTag}
                  onChange={(e) => setIsolationTag(e.target.value)}
                  className="mt-1 h-9 w-full rounded-xl bg-white px-3 font-mono text-xs sf-control-shadow focus:outline-none focus:ring-2 focus:ring-[#BCE852]"
                />
              </div>

              <div className="rounded-3xl bg-[#FAFAFA] p-4 sf-surface-shadow sm:col-span-8">
                <p className="text-xs font-bold text-[#111827]">
                  Mandatory Field Controls
                </p>
                <div className="mt-2.5 space-y-2">
                  {checklist.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white p-2.5 text-xs text-zinc-800 sf-control-shadow"
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() =>
                          setChecklist((prev) =>
                            prev.map((c) =>
                              c.id === item.id
                                ? { ...c, checked: !c.checked }
                                : c
                            )
                          )
                        }
                        className="mt-0.5 h-4 w-4 rounded accent-[#111827]"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-[#FAFAFA] p-5 sf-surface-shadow">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#111827]">
                  {typeMeta.shortLabel}
                </span>
                <span className="font-mono text-xs font-semibold text-zinc-500">
                  {zoneMeta.code} · {validFrom} – {validUntil}
                </span>
              </div>

              <h3 className="mt-2 font-display text-lg font-bold text-[#111827]">
                {title.trim() || defaultTitleFallback}
              </h3>
              <p className="mt-1 text-xs text-zinc-600">
                {description.trim() ||
                  `Field execution of ${typeMeta.label} inside ${zoneMeta.name}.`}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-white p-3.5 text-xs sf-control-shadow sm:grid-cols-4">
                <div>
                  <span className="block text-[11px] font-medium text-zinc-400">
                    Lead (PA)
                  </span>
                  <span className="font-bold text-[#111827]">
                    {performingAuthority}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-zinc-400">
                    Crew Size
                  </span>
                  <span className="font-mono font-bold text-[#111827]">
                    {crewCount} techs
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-zinc-400">
                    4-Gas Check
                  </span>
                  <span className="font-mono font-bold text-emerald-700">
                    O₂ {o2}% · LEL {lel}%
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-zinc-400">
                    LOTO Locks
                  </span>
                  <span className="font-mono font-bold text-[#111827]">
                    {lotoLocks} applied
                  </span>
                </div>
              </div>

              {conflicts.length > 0 && (
                <div className="mt-3 rounded-2xl bg-white p-3 text-xs font-semibold text-[#111827] sf-control-shadow">
                  Note: Submitting with {conflicts.length} SIMOPS flag(s) will
                  route this permit to the HSE Supervisor queue for formal
                  resolution before QR clearance.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-6 flex items-center justify-between pt-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#FAFAFA] px-5 text-xs font-semibold text-zinc-700 sf-control-shadow hover:bg-zinc-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <button
              type="button"
              onClick={closeBuilder}
              className="inline-flex h-11 items-center rounded-xl bg-[#FAFAFA] px-5 text-xs font-semibold text-zinc-600 sf-control-shadow hover:bg-zinc-100"
            >
              Cancel
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              disabled={step === 2 && (!gasSafe || !allChecksDone)}
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#111827] px-6 text-xs font-bold text-[#C6F264] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#C6F264] px-6 text-xs font-bold text-[#111827] hover:bg-[#B8E954]"
            >
              <ShieldCheck className="h-4 w-4" />
              Submit to HSE Queue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
