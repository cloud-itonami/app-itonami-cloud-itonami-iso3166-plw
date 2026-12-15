export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-plw" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.palaumarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Plw" as const;
export const ONTOLOGY_DISPLAY_NAME = "Palau Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Palau's foreign-investment registration, business licensing, and government procurement workflows under ISO 3166 code" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/palau-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "RegulatoryStatute": "statuteId",
  "CompliancePhase": "phaseId",
  "GovernanceRecord": "governanceId",
  "ProcurementRegistryEntry": "registryEntryId",
  "CultureFactRecord": "cultureFactId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "file-procurement-registry": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "governanceId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFactRecord",
    "primaryKey": "cultureFactId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
