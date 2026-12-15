export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-chl-sofofa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sofofaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411ChlSo" as const;
export const ONTOLOGY_DISPLAY_NAME = "SOFOFA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Chilean industry-association self-regulatory rules, compliance obligations, and enforcement history for SOFOFA (Sociedad de Fomento Fabril) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sofofa-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceObligation": "obligationId",
  "EnforcementRecord": "enforcementId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RegulatorySector": "sectorId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "register-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "issue-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "record-enforcement-action": {
    "objectType": "EnforcementRecord",
    "primaryKey": "enforcementId"
  },
  "resolve-enforcement-action": {
    "objectType": "EnforcementRecord",
    "primaryKey": "enforcementId"
  },
  "update-sector-rule-count": {
    "objectType": "RegulatorySector",
    "primaryKey": "sectorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
