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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-chl-sofofa under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by SOFOFA governing member conduct within a specific industry sector.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    sectorId: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "A company or entity that holds membership in SOFOFA and is subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    legalName: str(),
    rutNumber: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualRevenueMclp: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation derived from an industry rule that a member organization must fulfill.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadlineDays: int(),
    penaltyAmountMclp: dbl(),
    isMandatory: bool(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementRecord = defineObject({
  apiName: "EnforcementRecord",
  displayName: "Enforcement Record",
  pluralDisplayName: "Enforcement Records",
  description: "An audit-ledger entry documenting a compliance check, violation, or sanction against a member organization.",
  primaryKeyPropertyApiName: "enforcementId",
  titlePropertyApiName: "enforcementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enforcementId: str(),
    violationType: str(),
    sanctionLevel: str(),
    occurredAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    memberId: str(),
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
  description: "An immutable, append-only record in the audit ledger capturing state transitions and governance decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    enforcementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatorySector = defineObject({
  apiName: "RegulatorySector",
  displayName: "Regulatory Sector",
  pluralDisplayName: "Regulatory Sectors",
  description: "A defined industry sector within SOFOFA's scope that groups related rules and member organizations.",
  primaryKeyPropertyApiName: "sectorId",
  titlePropertyApiName: "sectorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectorId: str(),
    sectorName: str(),
    isicCode: str(),
    memberCount: int(),
    activeRuleCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSectorContainsRules = defineLink({
  apiName: "sectorContainsRules",
  one: {
    object: objRegulatorySector,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "sector",
      displayName: "sector",
      pluralDisplayName: "sector",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sectorId",
});

export const linkMemberSubjectToObligations = defineLink({
  apiName: "memberSubjectToObligations",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkObligationDerivedFromRule = defineLink({
  apiName: "obligationDerivedFromRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRules",
      displayName: "sourceRules",
      pluralDisplayName: "sourceRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkMemberHasEnforcement = defineLink({
  apiName: "memberHasEnforcement",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "enforcementRecords",
      displayName: "enforcementRecords",
      pluralDisplayName: "enforcementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementRecord,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkEnforcementLoggedInLedger = defineLink({
  apiName: "enforcementLoggedInLedger",
  one: {
    object: objEnforcementRecord,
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
      apiName: "enforcement",
      displayName: "enforcement",
      pluralDisplayName: "enforcement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enforcementId",
});

export const actionPublishIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "publish-industry-rule",
  displayName: "Publish Industry Rule",
  description: "Publishes a new self-regulatory rule into the SOFOFA catalog and creates an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberOrganization = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "register-member-organization",
  displayName: "Register Member Organization",
  description: "Registers a new member organization in SOFOFA and links it to its regulatory sector.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    legalName: reqStr(),
    rutNumber: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "issue-compliance-obligation",
  displayName: "Issue Compliance Obligation",
  description: "Creates a compliance obligation derived from an existing industry rule and assigns it to a member.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationDescription: reqStr(),
    deadlineDays: reqInt(),
    penaltyAmountMclp: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementRecord,
  apiName: "record-enforcement-action",
  displayName: "Record Enforcement Action",
  description: "Logs a compliance violation or sanction against a member organization and appends to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    violationType: reqStr(),
    sanctionLevel: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementRecord,
  apiName: "resolve-enforcement-action",
  displayName: "Resolve Enforcement Action",
  description: "Marks an enforcement record as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    violationType: reqStr(),
    sanctionLevel: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSectorRuleCount = defineCreateObjectAction({
  objectType: objRegulatorySector,
  apiName: "update-sector-rule-count",
  displayName: "Update Sector Rule Count",
  description: "Recalculates the active rule count for a regulatory sector after rule publication or retirement.",
  status: "active",
  parameterConfiguration: {
    sectorId: reqStr(),
    sectorName: reqStr(),
    isicCode: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
