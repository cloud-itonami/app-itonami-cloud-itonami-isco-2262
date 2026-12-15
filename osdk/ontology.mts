import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2262 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPharmacistPractitioner = defineObject({
  apiName: "PharmacistPractitioner",
  displayName: "Licensed Pharmacist",
  pluralDisplayName: "Licensed Pharmacists",
  description: "A licensed pharmacist who governs dispensing actions and maintains patient care records.",
  primaryKeyPropertyApiName: "practitionerId",
  titlePropertyApiName: "practitionerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    practitionerId: str(),
    licenseNumber: str(),
    iscoCode: str(),
    practiceStatus: str(),
    lastActiveAt: ts(),
    gateId: str(),
    prescriptionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispensingRobot = defineObject({
  apiName: "DispensingRobot",
  displayName: "Dispensing Robot",
  pluralDisplayName: "Dispensing Robots",
  description: "An autonomous robotic unit that performs pill counting, packaging, and labeling under governor supervision.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    calibrationStatus: bool(),
    lastCalibratedAt: ts(),
    operationalHours: int(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrescriptionRecord = defineObject({
  apiName: "PrescriptionRecord",
  displayName: "Prescription Record",
  pluralDisplayName: "Prescription Records",
  description: "A patient prescription entry that drives dispensing workflow and is subject to governor gating.",
  primaryKeyPropertyApiName: "prescriptionId",
  titlePropertyApiName: "prescriptionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    prescriptionId: str(),
    patientRef: str(),
    drugCode: str(),
    dosageInstructions: str(),
    controlledSubstance: bool(),
    issuedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Pharmacist Governor Gate",
  pluralDisplayName: "Pharmacist Governor Gates",
  description: "A governance checkpoint that gates high-risk or safety-critical dispensing actions requiring human sign-off.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateLevel: str(),
    requiresSignOff: bool(),
    governedByPractitionerId: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispensingBatch = defineObject({
  apiName: "DispensingBatch",
  displayName: "Dispensing Batch",
  pluralDisplayName: "Dispensing Batchs",
  description: "A batch of dispensing operations executed by the robot, tracked through the governor gate pipeline.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    robotId: str(),
    itemCount: int(),
    packagingCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing governance decisions, dispensing events, and robot actions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorRef: str(),
    occurredAt: ts(),
    immutable: bool(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernedByPractitioner = defineLink({
  apiName: "governedByPractitioner",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "governedGates",
      displayName: "governedGates",
      pluralDisplayName: "governedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmacistPractitioner,
    metadata: {
      apiName: "governingPractitioner",
      displayName: "governingPractitioner",
      pluralDisplayName: "governingPractitioner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkExecutedByRobot = defineLink({
  apiName: "executedByRobot",
  one: {
    object: objDispensingBatch,
    metadata: {
      apiName: "executedBatches",
      displayName: "executedBatches",
      pluralDisplayName: "executedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispensingRobot,
    metadata: {
      apiName: "executingRobot",
      displayName: "executingRobot",
      pluralDisplayName: "executingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkCoversPrescription = defineLink({
  apiName: "coversPrescription",
  one: {
    object: objDispensingBatch,
    metadata: {
      apiName: "coveredPrescriptions",
      displayName: "coveredPrescriptions",
      pluralDisplayName: "coveredPrescriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrescriptionRecord,
    metadata: {
      apiName: "coveringBatch",
      displayName: "coveringBatch",
      pluralDisplayName: "coveringBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedGate",
      displayName: "loggedGate",
      pluralDisplayName: "loggedGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkPrescribedByPractitioner = defineLink({
  apiName: "prescribedByPractitioner",
  one: {
    object: objPrescriptionRecord,
    metadata: {
      apiName: "prescriptions",
      displayName: "prescriptions",
      pluralDisplayName: "prescriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmacistPractitioner,
    metadata: {
      apiName: "prescribingPractitioner",
      displayName: "prescribingPractitioner",
      pluralDisplayName: "prescribingPractitioner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "prescriptionId",
});

export const actionApproveDispensingGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-dispensing-gate",
  displayName: "Approve Dispensing Gate",
  description: "Pharmacist approves a high or safety-critical dispensing gate, allowing the robot to proceed.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateLevel: reqStr(),
    requiresSignOff: reqBool(),
    governedByPractitionerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDispensingBatch = defineCreateObjectAction({
  objectType: objDispensingBatch,
  apiName: "initiate-dispensing-batch",
  displayName: "Initiate Dispensing Batch",
  description: "Creates a new dispensing batch linked to a prescription and assigns it to an available robot.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    robotId: reqStr(),
    itemCount: reqInt(),
    packagingCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateDispensingRobot = defineCreateObjectAction({
  objectType: objDispensingRobot,
  apiName: "calibrate-dispensing-robot",
  displayName: "Calibrate Dispensing Robot",
  description: "Triggers a calibration cycle for the robot and updates calibration status and timestamp.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    calibrationStatus: reqBool(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagControlledSubstance = defineCreateObjectAction({
  objectType: objPrescriptionRecord,
  apiName: "flag-controlled-substance",
  displayName: "Flag Controlled Substance",
  description: "Marks a prescription as involving a controlled substance, escalating it to safety-critical governance.",
  status: "active",
  parameterConfiguration: {
    prescriptionId: reqStr(),
    patientRef: reqStr(),
    drugCode: reqStr(),
    dosageInstructions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable audit entry to the ledger for a governance or dispensing event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorRef: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
