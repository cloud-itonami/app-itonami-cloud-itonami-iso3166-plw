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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-plw under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An incorporated business entity (cloud-itonami fork) seeking market-entry compliance services in Palau.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryStatute = defineObject({
  apiName: "RegulatoryStatute",
  displayName: "Regulatory Statute",
  pluralDisplayName: "Regulatory Statutes",
  description: "A Palau statute or regulation (e.g., Foreign Investment Act PNCA Title 28 Ch 1) governing market-entry compliance.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteName: str(),
    chapterReference: str(),
    effectiveDate: ts(),
    amendmentCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow (registration, licensing, procurement qualification).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    entityId: str(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit-ledger entry produced by the Market-Entry Compliance Governor tracking decisions and state transitions.",
  primaryKeyPropertyApiName: "governanceId",
  titlePropertyApiName: "governanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    governorVersion: str(),
    isFinal: bool(),
    phaseId: str(),
    cultureFactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryEntry = defineObject({
  apiName: "ProcurementRegistryEntry",
  displayName: "Procurement Registry Entry",
  pluralDisplayName: "Procurement Registry Entrys",
  description: "A registration record in Palau's public-procurement vendor registry for an operator entity.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    vendorClassification: str(),
    registrationDate: ts(),
    expiryDate: ts(),
    isRenewable: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactRecord = defineObject({
  apiName: "CultureFactRecord",
  displayName: "Culture Fact Record",
  pluralDisplayName: "Culture Fact Records",
  description: "A structured fact about Palau's cultural and regulatory context used by the compliance governor for contextual reasoning.",
  primaryKeyPropertyApiName: "cultureFactId",
  titlePropertyApiName: "cultureFactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureFactId: str(),
    factCategory: str(),
    sourceReference: str(),
    confidenceScore: dbl(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasCompliancePhase = defineLink({
  apiName: "operatorHasCompliancePhase",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompliancePhaseGovernedByRecord = defineLink({
  apiName: "compliancePhaseGovernedByRecord",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "compliancePhase",
      displayName: "compliancePhase",
      pluralDisplayName: "compliancePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkOperatorHasRegistryEntry = defineLink({
  apiName: "operatorHasRegistryEntry",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryStatuteAppliesToPhase = defineLink({
  apiName: "regulatoryStatuteAppliesToPhase",
  one: {
    object: objRegulatoryStatute,
    metadata: {
      apiName: "applicablePhases",
      displayName: "applicablePhases",
      pluralDisplayName: "applicablePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "regulatoryStatute",
      displayName: "regulatoryStatute",
      pluralDisplayName: "regulatoryStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkCultureFactInformsGovernance = defineLink({
  apiName: "cultureFactInformsGovernance",
  one: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "informingRecords",
      displayName: "informingRecords",
      pluralDisplayName: "informingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "cultureFactRecord",
      displayName: "cultureFactRecord",
      pluralDisplayName: "cultureFactRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cultureFactId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Creates a new operator entity record in the ontology when a business entity initiates market-entry compliance services for Palau.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions an operator's compliance workflow to the next mandatory phase, validating prerequisites and generating a governance record.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileProcurementRegistry = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "file-procurement-registry",
  displayName: "File Procurement Registry Entry",
  description: "Submits a vendor registration to Palau's public-procurement registry on behalf of an operator entity.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    vendorClassification: reqStr(),
    registrationDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Appends an immutable audit-ledger entry capturing a compliance governor decision for a given phase.",
  status: "active",
  parameterConfiguration: {
    governanceId: reqStr(),
    decisionType: reqStr(),
    decisionTimestamp: reqTs(),
    governorVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureFact = defineCreateObjectAction({
  objectType: objCultureFactRecord,
  apiName: "verify-culture-fact",
  displayName: "Verify Culture Fact",
  description: "Updates the verification timestamp and confidence score of a cultural or regulatory fact after source re-validation.",
  status: "active",
  parameterConfiguration: {
    cultureFactId: reqStr(),
    factCategory: reqStr(),
    sourceReference: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
