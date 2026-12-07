"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckCircle2,
  Lock,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react";
import { FACILITY_ZONES, PERMIT_TYPE_META } from "@/lib/simops-engine";
import { useSafeFieldStore } from "@/store/useSafeFieldStore";
import { DogEarBadge } from "@/components/shared/DogEarBadge";

export function DigitalQrPassModal() {
  const selectedPermitId = useSafeFieldStore((s) => s.selectedPermitId);
  const setSelectedPermitId = useSafeFieldStore((s) => s.setSelectedPermitId);
  const permits = useSafeFieldStore((s) => s.permits);
  const role = useSafeFieldStore((s) => s.role);
  const approvePermit = useSafeFieldStore((s) => s.approvePermit);

  const [scanVerifiedAt, setScanVerifiedAt] = useState<string | null>(null);

  const permit = permits.find((p) => p.id === selectedPermitId);
  if (!permit) return null;

  const zone = FACILITY_ZONES.find((z) => z.id === permit.zoneId);
  const typeMeta = PERMIT_TYPE_META[permit.type];
  const isCleared = permit.status === "active";

  const qrPayload = JSON.stringify({
    platform: "SafeField-ePTW",
    id: permit.id,
    zone: zone?.code,
    type: permit.type,
    status: permit.status,
    lotoLocks: permit.lotoLocks,
    token: permit.qrToken,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-pass-title"
    >
      <div
        data-lenis-prevent
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[32px] bg-white p-5 sf-surface-shadow-lg sm:p-6"
      >
        <div className="flex items-center justify-between">
          <span className="font-handwritten text-xl font-semibold text-zinc-600">
            Digital Safety Pass
          </span>
          <button
            type="button"
            onClick={() => {
              setScanVerifiedAt(null);
              setSelectedPermitId(null);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAFAFA] text-zinc-600 sf-control-shadow hover:bg-zinc-100"
            aria-label="Close QR safety pass"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Gate Pass Card with Dog-Ear Status Badge */}
        <div
          className={`relative mt-4 overflow-hidden rounded-[26px] p-5 sf-surface-shadow ${
            isCleared ? "bg-[#F7FEE7]" : "bg-[#FAFAFA]"
          }`}
        >
          <DogEarBadge
            label={isCleared ? "CLEARED" : "NO ENTRY"}
            tone={isCleared ? "emerald" : "amber"}
          />

          <div className="pr-20 sm:pr-24">
            <span className="inline-block rounded-lg bg-[#111827] px-3 py-1 font-mono text-xs font-bold text-[#C6F264]">
              {permit.id}
            </span>

            <h2
              id="qr-pass-title"
              className="mt-3 font-display text-lg font-bold leading-snug text-[#111827]"
            >
              {permit.title}
            </h2>
            <p className="mt-1 font-mono text-xs font-semibold text-zinc-600">
              {zone?.code} · {zone?.name} · {typeMeta.shortLabel}
            </p>
          </div>

          {/* QR Container */}
          <div className="mt-5 flex flex-col items-center rounded-3xl bg-white p-5 sf-surface-shadow">
            <QRCodeSVG
              value={qrPayload}
              size={168}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#111827"
            />
            <p className="mt-3 font-mono text-[11px] font-bold tracking-wider text-zinc-500">
              {permit.qrToken}
            </p>
          </div>

          {/* Metadata Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-2xl bg-white p-3">
              <span className="block text-[11px] font-semibold text-zinc-400">
                Performing Authority
              </span>
              <span className="font-bold text-[#111827]">
                {permit.performingAuthority}
              </span>
              <span className="block text-[11px] text-zinc-500">
                Crew of {permit.crewCount}
              </span>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <span className="block text-[11px] font-semibold text-zinc-400">
                Validity Window
              </span>
              <span className="font-mono font-bold text-[#111827]">
                {permit.validFrom} – {permit.validUntil}
              </span>
              <span className="block text-[11px] text-zinc-500">
                {permit.approvingAuthority ?? "Pending AA Sign-off"}
              </span>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <span className="block text-[11px] font-semibold text-zinc-400">
                LOTO Isolation
              </span>
              <span className="inline-flex items-center gap-1 font-mono font-bold text-[#111827]">
                <Lock className="h-3.5 w-3.5 text-zinc-500" />
                {permit.lotoLocks} Locks
              </span>
              <span className="block font-mono text-[11px] text-zinc-500">
                {permit.isolationTag ?? "No LOTO required"}
              </span>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <span className="block text-[11px] font-semibold text-zinc-400">
                4-Gas Verified
              </span>
              <span className="font-mono font-bold text-emerald-700">
                O₂ {permit.gasReadings.o2}% · LEL {permit.gasReadings.lel}%
              </span>
              <span className="block font-mono text-[11px] text-zinc-500">
                H₂S {permit.gasReadings.h2s} ppm · CO {permit.gasReadings.co} ppm
              </span>
            </div>
          </div>
        </div>

        {/* Gate Scan / Supervisor Action */}
        <div className="mt-4 space-y-2.5">
          {scanVerifiedAt && (
            <div className="flex items-center gap-2 rounded-2xl bg-[#ECFCCB] px-4 py-2.5 text-xs font-bold text-[#111827] sf-control-shadow">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              Gate scanner verified {permit.id} at {scanVerifiedAt}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            {isCleared ? (
              <button
                type="button"
                onClick={() =>
                  setScanVerifiedAt(
                    new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })
                  )
                }
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 text-xs font-bold text-[#C6F264] hover:bg-zinc-800"
              >
                <ScanLine className="h-4 w-4" />
                Simulate Gate QR Scan Verify
              </button>
            ) : role === "supervisor" ? (
              <button
                type="button"
                onClick={() => approvePermit(permit.id)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#C6F264] px-5 text-xs font-bold text-[#111827] hover:bg-[#B8E954]"
              >
                <ShieldCheck className="h-4 w-4" />
                Approve Permit &amp; Activate QR Pass
              </button>
            ) : (
              <p className="flex-1 text-center text-xs font-medium text-zinc-500">
                Switch to <strong>HSE Supervisor</strong> mode in the top bar to
                approve this pass.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
