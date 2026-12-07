export type RoleMode = "technician" | "supervisor";

export type PermitType =
  | "hot-work"
  | "cold-work"
  | "confined-space"
  | "loto-isolation"
  | "line-opening";

export type PermitStatus =
  | "pending"
  | "active"
  | "hold"
  | "completed"
  | "rejected";

export type ZoneId =
  | "gas-compression-b"
  | "crude-manifold-a"
  | "produced-water-tank"
  | "export-metering-skid";

export interface GasReadings {
  o2: number;
  lel: number;
  h2s: number;
  co: number;
  testedBy: string;
  testedAt: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  required: boolean;
  checked: boolean;
}

export interface FacilityZone {
  id: ZoneId;
  code: string;
  name: string;
  sector: string;
  operatingPressurePsi: number;
  ambientH2sPpm: number;
  ambientLelPercent: number;
  ambientO2Percent: number;
  hazardNote: string;
  imagePath: string;
  radarPosition: {
    x: number;
    y: number;
  };
}

export interface SimopsConflict {
  id: string;
  severity: "critical" | "warning";
  conflictingPermitId: string;
  conflictingPermitType: PermitType;
  conflictingTitle: string;
  reason: string;
  mitigations: string[];
}

export interface Permit {
  id: string;
  title: string;
  description: string;
  type: PermitType;
  zoneId: ZoneId;
  status: PermitStatus;
  performingAuthority: string;
  performingRole: string;
  crewCount: number;
  crewInitials: string[];
  approvingAuthority: string | null;
  lotoLocks: number;
  isolationTag: string | null;
  validFrom: string;
  validUntil: string;
  gasReadings: GasReadings;
  checklist: ChecklistItem[];
  simopsFlagged: boolean;
  mitigationNote: string | null;
  holdReason: string | null;
  qrToken: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePermitInput {
  title: string;
  description: string;
  type: PermitType;
  zoneId: ZoneId;
  performingAuthority: string;
  performingRole: string;
  crewCount: number;
  lotoLocks: number;
  isolationTag: string | null;
  validFrom: string;
  validUntil: string;
  gasReadings: GasReadings;
  checklist: ChecklistItem[];
  mitigationNote: string | null;
}

export type PermitFilter =
  | "all"
  | "pending"
  | "active"
  | "simops"
  | "hold-completed";
