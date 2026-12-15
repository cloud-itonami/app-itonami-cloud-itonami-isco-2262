export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2262" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-226-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pharmacypracticeisco2262" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2262" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Pharmacy Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 2262 independent pharmacy practice where a dispensing robot performs physical work under a pharmacist governor gate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pharmacy-practice-isco-2262-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PharmacistPractitioner": "practitionerId",
  "DispensingRobot": "robotId",
  "PrescriptionRecord": "prescriptionId",
  "GovernorGate": "gateId",
  "DispensingBatch": "batchId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-dispensing-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "initiate-dispensing-batch": {
    "objectType": "DispensingBatch",
    "primaryKey": "batchId"
  },
  "calibrate-dispensing-robot": {
    "objectType": "DispensingRobot",
    "primaryKey": "robotId"
  },
  "flag-controlled-substance": {
    "objectType": "PrescriptionRecord",
    "primaryKey": "prescriptionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
