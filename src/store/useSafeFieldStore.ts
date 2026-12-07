"use client";

import { create } from "zustand";
import {
  CreatePermitInput,
  Permit,
  PermitFilter,
  RoleMode,
  ZoneId,
} from "@/types/ptw";
import { evaluateSimopsConflicts, PERMIT_TYPE_META } from "@/lib/simops-engine";

const INITIAL_PERMITS: Permit[] = [
  {
    id: "PTW-2026-084",
    title: "2nd Stage Scrubber Suction Flange Break & Gasket Replacement",
    description:
      "Isolate, depressurize, and open 8-inch ANSI 600 suction flange on Gas Compression Train B scrubber V-204 to replace spiral-wound gasket.",
    type: "line-opening",
    zoneId: "gas-compression-b",
    status: "active",
    performingAuthority: "Chinedu Okafor",
    performingRole: "Lead Mechanical Tech",
    crewCount: 4,
    crewInitials: ["CO", "AB", "KM", "TO"],
    approvingAuthority: "Engr. Tunde Bakare (AA)",
    lotoLocks: 4,
    isolationTag: "LOTO-GCB-204B",
    validFrom: "07:00 WAT",
    validUntil: "19:00 WAT",
    gasReadings: {
      o2: 20.9,
      lel: 0.0,
      h2s: 0.0,
      co: 0.0,
      testedBy: "I. Musa (AGT)",
      testedAt: "06:42 WAT",
    },
    checklist: PERMIT_TYPE_META["line-opening"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-084-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: false,
    mitigationNote: null,
    holdReason: null,
    qrToken: "SF-PTW-2026-084-GCB-VERIFIED",
    createdAt: "2026-12-01T06:30:00Z",
    updatedAt: "2026-12-01T06:55:00Z",
  },
  {
    id: "PTW-2026-085",
    title: "TIG Weld Repair on Discharge Pipe Support Bracket",
    description:
      "Weld gusset reinforcement on compressor discharge pipe rack support adjacent to Train B west walkway.",
    type: "hot-work",
    zoneId: "gas-compression-b",
    status: "pending",
    performingAuthority: "Emeka Nwosu",
    performingRole: "Certified Coded Welder",
    crewCount: 3,
    crewInitials: ["EN", "DA", "SO"],
    approvingAuthority: null,
    lotoLocks: 1,
    isolationTag: "LOTO-GCB-FW09",
    validFrom: "10:00 WAT",
    validUntil: "17:00 WAT",
    gasReadings: {
      o2: 20.9,
      lel: 0.0,
      h2s: 0.0,
      co: 0.0,
      testedBy: "I. Musa (AGT)",
      testedAt: "09:15 WAT",
    },
    checklist: PERMIT_TYPE_META["hot-work"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-085-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: true,
    mitigationNote:
      "Pending AA resolution: overlaps with active Line Opening PTW-2026-084 in Gas Compression Train B.",
    holdReason: null,
    qrToken: "SF-PTW-2026-085-GCB-PENDING",
    createdAt: "2026-12-01T09:18:00Z",
    updatedAt: "2026-12-01T09:18:00Z",
  },
  {
    id: "PTW-2026-082",
    title: "Export Booster Pump P-402B MCC Breaker LOTO Isolation",
    description:
      "Rack out 4.16kV breaker cubicle 4B, apply personal safety padlocks, and verify zero-energy state prior to motor bearing inspection.",
    type: "loto-isolation",
    zoneId: "export-metering-skid",
    status: "active",
    performingAuthority: "Sadiq Abubakar",
    performingRole: "Senior Electrical Tech",
    crewCount: 2,
    crewInitials: ["SA", "FO"],
    approvingAuthority: "Engr. Tunde Bakare (AA)",
    lotoLocks: 6,
    isolationTag: "LOTO-EMS-402B",
    validFrom: "06:30 WAT",
    validUntil: "18:30 WAT",
    gasReadings: {
      o2: 20.9,
      lel: 0.0,
      h2s: 0.0,
      co: 0.0,
      testedBy: "CCR Telemetry",
      testedAt: "06:20 WAT",
    },
    checklist: PERMIT_TYPE_META["loto-isolation"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-082-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: false,
    mitigationNote: null,
    holdReason: null,
    qrToken: "SF-PTW-2026-082-EMS-VERIFIED",
    createdAt: "2026-12-01T06:10:00Z",
    updatedAt: "2026-12-01T06:28:00Z",
  },
  {
    id: "PTW-2026-086",
    title: "Internal Weir Inspection & Sludge Desanding — Skim Tank T-102",
    description:
      "Confined space entry into drained Produced Water Skim Tank T-102 via 24-inch lower manway for ultrasonic baffle thickness check.",
    type: "confined-space",
    zoneId: "produced-water-tank",
    status: "active",
    performingAuthority: "Grace Eze",
    performingRole: "Asset Integrity Inspector",
    crewCount: 5,
    crewInitials: ["GE", "UB", "JA", "PO", "NT"],
    approvingAuthority: "Amaka Obi (HSE Lead)",
    lotoLocks: 3,
    isolationTag: "LOTO-PWT-102",
    validFrom: "08:00 WAT",
    validUntil: "16:00 WAT",
    gasReadings: {
      o2: 20.8,
      lel: 0.0,
      h2s: 0.0,
      co: 0.0,
      testedBy: "I. Musa (AGT)",
      testedAt: "07:45 WAT",
    },
    checklist: PERMIT_TYPE_META["confined-space"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-086-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: false,
    mitigationNote: null,
    holdReason: null,
    qrToken: "SF-PTW-2026-086-PWT-VERIFIED",
    createdAt: "2026-12-01T07:20:00Z",
    updatedAt: "2026-12-01T07:55:00Z",
  },
  {
    id: "PTW-2026-087",
    title: "Wellhead Choke Valve Stem Packing Torque Adjustment",
    description:
      "Cold-work mechanical tightening and gland follower adjustment on Crude Manifold Alpha header slot A-04.",
    type: "cold-work",
    zoneId: "crude-manifold-a",
    status: "pending",
    performingAuthority: "Kelechi Iheanacho",
    performingRole: "Production Operator",
    crewCount: 2,
    crewInitials: ["KI", "MO"],
    approvingAuthority: null,
    lotoLocks: 0,
    isolationTag: null,
    validFrom: "11:00 WAT",
    validUntil: "15:00 WAT",
    gasReadings: {
      o2: 20.8,
      lel: 0.0,
      h2s: 1.0,
      co: 0.0,
      testedBy: "K. Iheanacho (AGT)",
      testedAt: "10:15 WAT",
    },
    checklist: PERMIT_TYPE_META["cold-work"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-087-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: false,
    mitigationNote: null,
    holdReason: null,
    qrToken: "SF-PTW-2026-087-CMA-PENDING",
    createdAt: "2026-12-01T10:18:00Z",
    updatedAt: "2026-12-01T10:18:00Z",
  },
  {
    id: "PTW-2026-079",
    title: "Turbine Prover Loop Pressure Transmitter Calibration",
    description:
      "Zero/span HART calibration on Custody Transfer Skid PT-410A completed with CCR loop-check sign-off.",
    type: "cold-work",
    zoneId: "export-metering-skid",
    status: "completed",
    performingAuthority: "Bola Adeyemi",
    performingRole: "Instrumentation Tech",
    crewCount: 2,
    crewInitials: ["BA", "EY"],
    approvingAuthority: "Engr. Tunde Bakare (AA)",
    lotoLocks: 1,
    isolationTag: "LOTO-EMS-PT410",
    validFrom: "06:00 WAT",
    validUntil: "10:00 WAT",
    gasReadings: {
      o2: 20.9,
      lel: 0.0,
      h2s: 0.0,
      co: 0.0,
      testedBy: "B. Adeyemi (AGT)",
      testedAt: "05:50 WAT",
    },
    checklist: PERMIT_TYPE_META["cold-work"].defaultChecklist.map(
      (label, idx) => ({
        id: `chk-079-${idx}`,
        label,
        required: true,
        checked: true,
      })
    ),
    simopsFlagged: false,
    mitigationNote: null,
    holdReason: null,
    qrToken: "SF-PTW-2026-079-EMS-CLOSED",
    createdAt: "2026-12-01T05:45:00Z",
    updatedAt: "2026-12-01T09:50:00Z",
  },
];

interface SafeFieldState {
  role: RoleMode;
  selectedZoneId: ZoneId;
  activeFilter: PermitFilter;
  searchQuery: string;
  selectedPermitId: string | null;
  builderOpen: boolean;
  builderPresetZoneId: ZoneId;
  builderPresetType: Permit["type"];
  permits: Permit[];
  nextPermitNumber: number;
  setRole: (role: RoleMode) => void;
  setSelectedZoneId: (zoneId: ZoneId) => void;
  setActiveFilter: (filter: PermitFilter) => void;
  setSearchQuery: (query: string) => void;
  setSelectedPermitId: (id: string | null) => void;
  openBuilder: (presetZoneId?: ZoneId, presetType?: Permit["type"]) => void;
  closeBuilder: () => void;
  submitPermit: (input: CreatePermitInput) => Permit;
  approvePermit: (id: string, supervisorName?: string) => void;
  holdPermit: (id: string, reason: string) => void;
  rejectPermit: (id: string, reason: string) => void;
  completePermit: (id: string) => void;
  resetDemoData: () => void;
}

function getInitials(name: string): string[] {
  const parts = name.trim().split(/\s+/);
  const lead =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  return [lead, "FS", "AG"];
}

export const useSafeFieldStore = create<SafeFieldState>((set, get) => ({
  role: "technician",
  selectedZoneId: "gas-compression-b",
  activeFilter: "all",
  searchQuery: "",
  selectedPermitId: null,
  builderOpen: false,
  builderPresetZoneId: "gas-compression-b",
  builderPresetType: "hot-work",
  permits: INITIAL_PERMITS,
  nextPermitNumber: 88,

  setRole: (role) => set({ role }),
  setSelectedZoneId: (selectedZoneId) => set({ selectedZoneId }),
  setActiveFilter: (activeFilter) => set({ activeFilter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedPermitId: (selectedPermitId) => set({ selectedPermitId }),

  openBuilder: (presetZoneId, presetType) =>
    set((state) => ({
      builderOpen: true,
      builderPresetZoneId: presetZoneId ?? state.selectedZoneId,
      builderPresetType: presetType ?? state.builderPresetType,
    })),

  closeBuilder: () => set({ builderOpen: false }),

  submitPermit: (input) => {
    const state = get();
    const num = String(state.nextPermitNumber).padStart(3, "0");
    const newId = `PTW-2026-${num}`;
    const conflicts = evaluateSimopsConflicts(
      input.zoneId,
      input.type,
      state.permits
    );
    const nowIso = new Date().toISOString();

    const newPermit: Permit = {
      id: newId,
      title: input.title,
      description: input.description,
      type: input.type,
      zoneId: input.zoneId,
      status: "pending",
      performingAuthority: input.performingAuthority,
      performingRole: input.performingRole,
      crewCount: input.crewCount,
      crewInitials: getInitials(input.performingAuthority),
      approvingAuthority: null,
      lotoLocks: input.lotoLocks,
      isolationTag: input.isolationTag,
      validFrom: input.validFrom,
      validUntil: input.validUntil,
      gasReadings: input.gasReadings,
      checklist: input.checklist,
      simopsFlagged: conflicts.length > 0,
      mitigationNote:
        input.mitigationNote ??
        (conflicts.length > 0
          ? `${conflicts.length} SIMOPS overlap(s) detected at submission`
          : null),
      holdReason: null,
      qrToken: `SF-${newId}-${input.zoneId.toUpperCase()}-PENDING`,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    set({
      permits: [newPermit, ...state.permits],
      nextPermitNumber: state.nextPermitNumber + 1,
      selectedZoneId: input.zoneId,
      builderOpen: false,
      activeFilter: "all",
    });

    return newPermit;
  },

  approvePermit: (id, supervisorName = "Engr. Tunde Bakare (AA)") =>
    set((state) => ({
      permits: state.permits.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "active",
              approvingAuthority: supervisorName,
              holdReason: null,
              qrToken: `SF-${p.id}-CLEARED-${Date.now().toString().slice(-4)}`,
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    })),

  holdPermit: (id, reason) =>
    set((state) => ({
      permits: state.permits.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "hold",
              holdReason: reason,
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    })),

  rejectPermit: (id, reason) =>
    set((state) => ({
      permits: state.permits.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "rejected",
              holdReason: reason,
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    })),

  completePermit: (id) =>
    set((state) => ({
      permits: state.permits.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "completed",
              updatedAt: new Date().toISOString(),
            }
          : p
      ),
    })),

  resetDemoData: () =>
    set({
      permits: INITIAL_PERMITS,
      nextPermitNumber: 88,
      selectedZoneId: "gas-compression-b",
      activeFilter: "all",
      searchQuery: "",
      selectedPermitId: null,
    }),
}));
