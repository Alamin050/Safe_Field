import { FacilityZone, Permit, PermitType, SimopsConflict, ZoneId } from "@/types/ptw";

export interface PermitTypeMeta {
  id: PermitType;
  label: string;
  shortLabel: string;
  badgeColor: string;
  cardTint: string;
  riskTier: "Critical Risk" | "High Risk" | "Controlled";
  requiresGasTest: boolean;
  requiresLoto: boolean;
  imagePath: string;
  defaultChecklist: string[];
}

export const PERMIT_TYPE_META: Record<PermitType, PermitTypeMeta> = {
  "hot-work": {
    id: "hot-work",
    label: "Hot Work (Welding / Grinding)",
    shortLabel: "Hot Work",
    badgeColor: "bg-amber-100 text-amber-900 border-amber-300",
    cardTint: "bg-[#FDE68A]/55",
    riskTier: "Critical Risk",
    requiresGasTest: true,
    requiresLoto: true,
    imagePath: "/images/safefield/gasdetector-3D.jfif",
    defaultChecklist: [
      "Continuous 4-gas monitoring active (LEL 0.0%, H2S 0 ppm)",
      "Fire blankets & 2x ABC dry chemical extinguishers staged",
      "Adjacent drains, vents & cable trays sealed within 15m radius",
      "Dedicated Fire Watch assigned for duration + 30 min post-work",
    ],
  },
  "line-opening": {
    id: "line-opening",
    label: "Line Opening / Flange Break",
    shortLabel: "Line Opening",
    badgeColor: "bg-rose-100 text-rose-900 border-rose-300",
    cardTint: "bg-rose-100/70",
    riskTier: "Critical Risk",
    requiresGasTest: true,
    requiresLoto: true,
    imagePath: "/images/safefield/pipeline-gauge-3d.jpg",
    defaultChecklist: [
      "Double block & bleed isolation verified at zero PSI gauge reading",
      "Line depressurized, drained & nitrogen purged to safe LEL",
      "Splash/H2S breathing apparatus & containment drip tray in place",
      "Barricade perimeter established 15m downwind",
    ],
  },
  "confined-space": {
    id: "confined-space",
    label: "Confined Space Entry",
    shortLabel: "Confined Space",
    badgeColor: "bg-sky-100 text-sky-900 border-sky-300",
    cardTint: "bg-[#DCEEFF]/75",
    riskTier: "Critical Risk",
    requiresGasTest: true,
    requiresLoto: true,
    imagePath: "/images/safefield/hardhat-3D.jfif",
    defaultChecklist: [
      "Forced mechanical ventilation running & O2 verified 20.5% - 21.4%",
      "All vessel process nozzles blinded/spaded & tagged",
      "Standby Entrant Attendant & rescue tripod/winch positioned",
      "Intrinsically safe UHF radio check completed with CCR",
    ],
  },
  "loto-isolation": {
    id: "loto-isolation",
    label: "Electrical / LOTO Isolation",
    shortLabel: "LOTO Isolation",
    badgeColor: "bg-lime-100 text-lime-950 border-lime-300",
    cardTint: "bg-[#C6F264]/45",
    riskTier: "High Risk",
    requiresGasTest: false,
    requiresLoto: true,
    imagePath: "/images/safefield/pipelineguage-3D.jfif",
    defaultChecklist: [
      "Zero-energy state verified via calibrated multimeter / bleed valve",
      "Personal padlocks & multi-lock hasp applied to MCC/isolation valve",
      "Try-out bump test performed with local & CCR confirmation",
      "Isolation certificate number logged on CCR status board",
    ],
  },
  "cold-work": {
    id: "cold-work",
    label: "Cold Work / Mechanical",
    shortLabel: "Cold Work",
    badgeColor: "bg-zinc-100 text-zinc-900 border-zinc-300",
    cardTint: "bg-zinc-100/80",
    riskTier: "Controlled",
    requiresGasTest: true,
    requiresLoto: false,
    imagePath: "/images/safefield/hardhat-3D.jfif",
    defaultChecklist: [
      "Non-sparking brass/beryllium tools confirmed for hydrocarbon area",
      "Work area housekeeping & escape route clearance verified",
      "Mandatory FR coveralls, H2S personal monitor & PPE worn",
    ],
  },
};

export const FACILITY_ZONES: FacilityZone[] = [
  {
    id: "gas-compression-b",
    code: "ZONE-GCB",
    name: "Gas Compression Train B",
    sector: "High-Pressure Gas Compression",
    operatingPressurePsi: 1140,
    ambientH2sPpm: 0.0,
    ambientLelPercent: 0.0,
    ambientO2Percent: 20.9,
    hazardNote: "High-pressure sweet/sour gas compression scrubbers & flare header tie-in",
    imagePath: "/images/safefield/gasdetector-3D.jfif",
    radarPosition: { x: 24, y: 30 },
  },
  {
    id: "crude-manifold-a",
    code: "ZONE-CMA",
    name: "Crude Manifold Alpha",
    sector: "Wellhead Gathering Header",
    operatingPressurePsi: 425,
    ambientH2sPpm: 1.0,
    ambientLelPercent: 0.0,
    ambientO2Percent: 20.8,
    hazardNote: "Multi-well choke manifold & pig launcher receiver bay",
    imagePath: "/images/safefield/pipeline-gauge-3d.jpg",
    radarPosition: { x: 72, y: 28 },
  },
  {
    id: "produced-water-tank",
    code: "ZONE-PWT",
    name: "Produced Water Skim Tank",
    sector: "Separation & Treatment",
    operatingPressurePsi: 18,
    ambientH2sPpm: 2.0,
    ambientLelPercent: 0.5,
    ambientO2Percent: 20.7,
    hazardNote: "Low-pressure skim vessel with potential residual H2S vapor pocket",
    imagePath: "/images/safefield/hardhat-3D.jfif",
    radarPosition: { x: 30, y: 74 },
  },
  {
    id: "export-metering-skid",
    code: "ZONE-EMS",
    name: "Export Metering Skid 02",
    sector: "Custody Transfer & Booster Pumps",
    operatingPressurePsi: 680,
    ambientH2sPpm: 0.0,
    ambientLelPercent: 0.0,
    ambientO2Percent: 20.9,
    hazardNote: "Turbine prover loop, 4.16kV export booster pump MCC & ESD valves",
    imagePath: "/images/safefield/pipelineguage-3D.jfif",
    radarPosition: { x: 74, y: 72 },
  },
];

interface ConflictRule {
  pair: [PermitType, PermitType];
  severity: "critical" | "warning";
  reason: string;
  mitigations: string[];
}

const SIMOPS_RULES: ConflictRule[] = [
  {
    pair: ["hot-work", "line-opening"],
    severity: "critical",
    reason:
      "Ignition source (welding/grinding) inside the same process zone as an active hydrocarbon line break risks flash fire or vapor cloud ignition.",
    mitigations: [
      "Suspend Hot Work until flange break is blinded, purged, and gas-tested to 0.0% LEL",
      "Enforce minimum 30m physical vapor barrier & continuous perimeter LEL telemetry",
      "Require Area Authority + HSE Lead dual sign-off before re-authorizing",
    ],
  },
  {
    pair: ["hot-work", "hot-work"],
    severity: "warning",
    reason:
      "Multiple concurrent Hot Work permits in the same zone increase ignition density and split fire-watch & deluge monitoring coverage.",
    mitigations: [
      "Assign separate dedicated Fire Watches with independent dry-chemical extinguishers",
      "Confirm 15m horizontal & vertical spark-containment habitats",
      "Stagger grinding/arcing windows via CCR radio clearance",
    ],
  },
  {
    pair: ["hot-work", "confined-space"],
    severity: "critical",
    reason:
      "Welding sparks, slag, or engine exhaust near a Confined Space entry point can ignite interior vapors or contaminate breathing air intake.",
    mitigations: [
      "Relocate Confined Space air-blower intake upwind and clear of hot-work sparks",
      "Suspend Hot Work during active vessel entry or verify sealed positive-pressure barrier",
      "Maintain continuous 4-gas telemetry inside vessel & entry hatch",
    ],
  },
  {
    pair: ["line-opening", "confined-space"],
    severity: "critical",
    reason:
      "Potential hydrocarbon or H2S release from an open flange can migrate into low-lying confined spaces or open vessel manways.",
    mitigations: [
      "Evacuate confined space prior to initial bolt loosening / line break",
      "Verify positive isolation & zero pressure before resuming entry",
      "Monitor downwind H2S & LEL sensors continuously",
    ],
  },
  {
    pair: ["line-opening", "line-opening"],
    severity: "warning",
    reason:
      "Concurrent hydrocarbon line breaks in the same zone increase cumulative spill/vapor inventory and complicate emergency isolation.",
    mitigations: [
      "Confirm independent double-block-and-bleed boundaries on each spool",
      "Stage secondary spill containment & downwind muster clearance",
    ],
  },
  {
    pair: ["loto-isolation", "hot-work"],
    severity: "warning",
    reason:
      "Verify electrical LOTO isolation does not de-energize zone firewater deluge solenoids, gas detection loops, or local ESD beacons.",
    mitigations: [
      "Confirm fire & gas detection panel remains energized on UPS",
      "Verify isolation tag boundaries with Control Room Operator",
    ],
  },
  {
    pair: ["confined-space", "confined-space"],
    severity: "warning",
    reason:
      "Simultaneous confined space entries in one zone strain standby rescue crew response and breathing-air manifold capacity.",
    mitigations: [
      "Verify dedicated rescue attendant & retrieval tripod per entry point",
      "Confirm independent SCBA cascade air supply",
    ],
  },
];

function findRule(a: PermitType, b: PermitType): ConflictRule | undefined {
  return SIMOPS_RULES.find(
    (rule) =>
      (rule.pair[0] === a && rule.pair[1] === b) ||
      (rule.pair[0] === b && rule.pair[1] === a)
  );
}

/**
 * Evaluates all active/pending permits in a zone against a candidate permit type
 * and returns any SIMOPS conflicts with engineering reasons and mitigations.
 */
export function evaluateSimopsConflicts(
  zoneId: ZoneId,
  candidateType: PermitType,
  permits: Permit[],
  excludePermitId?: string
): SimopsConflict[] {
  const relevantPermits = permits.filter(
    (p) =>
      p.zoneId === zoneId &&
      p.id !== excludePermitId &&
      (p.status === "active" || p.status === "pending")
  );

  const conflicts: SimopsConflict[] = [];

  for (const existing of relevantPermits) {
    const rule = findRule(candidateType, existing.type);
    if (rule) {
      conflicts.push({
        id: `SIMOPS-${existing.id}-${candidateType}`,
        severity: rule.severity,
        conflictingPermitId: existing.id,
        conflictingPermitType: existing.type,
        conflictingTitle: existing.title,
        reason: rule.reason,
        mitigations: rule.mitigations,
      });
    }
  }

  return conflicts.sort((a, b) =>
    a.severity === b.severity ? 0 : a.severity === "critical" ? -1 : 1
  );
}

export type ZoneReadiness = "clear" | "caution" | "conflict";

/**
 * Computes live SIMOPS readiness for a zone based on its current active/pending permits.
 */
export function getZoneReadiness(
  zoneId: ZoneId,
  permits: Permit[]
): {
  readiness: ZoneReadiness;
  activeCount: number;
  pendingCount: number;
  conflictCount: number;
} {
  const zonePermits = permits.filter(
    (p) => p.zoneId === zoneId && (p.status === "active" || p.status === "pending")
  );
  const activeCount = zonePermits.filter((p) => p.status === "active").length;
  const pendingCount = zonePermits.filter((p) => p.status === "pending").length;

  let hasCritical = false;
  let conflictPairs = 0;

  for (let i = 0; i < zonePermits.length; i++) {
    for (let j = i + 1; j < zonePermits.length; j++) {
      const rule = findRule(zonePermits[i].type, zonePermits[j].type);
      if (rule) {
        conflictPairs++;
        if (rule.severity === "critical") {
          hasCritical = true;
        }
      }
    }
  }

  const flaggedCount = zonePermits.filter((p) => p.simopsFlagged).length;
  const totalConflicts = Math.max(conflictPairs, flaggedCount > 0 && zonePermits.length > 1 ? 1 : 0);

  let readiness: ZoneReadiness = "clear";
  if (hasCritical || totalConflicts > 0) {
    readiness = hasCritical ? "conflict" : "caution";
  } else if (activeCount >= 2 || pendingCount > 0) {
    readiness = "caution";
  }

  return {
    readiness,
    activeCount,
    pendingCount,
    conflictCount: totalConflicts,
  };
}
