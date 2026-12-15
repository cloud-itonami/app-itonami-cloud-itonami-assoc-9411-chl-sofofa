import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberOrganization } from './MemberOrganization.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EnforcementRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResolved'
    | 'memberId'
    | 'occurredAt'
    | 'resolvedAt'
    | 'sanctionLevel'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationType';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly member: $SingleLinkAccessor<MemberOrganization>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcementId'
     */
    readonly enforcementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanctionLevel'
     */
    readonly sanctionLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViolationType'
     */
    readonly violationType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EnforcementRecord, EnforcementRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnforcementRecord.Props = keyof EnforcementRecord.Props,
  > = $Osdk.Instance<EnforcementRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnforcementRecord.Props = keyof EnforcementRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnforcementRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnforcementRecord';
  primaryKeyApiName: 'enforcementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnforcementRecord.ObjectSet;
    props: EnforcementRecord.Props;
    linksType: EnforcementRecord.Links;
    strictProps: EnforcementRecord.StrictProps;
    requiredProps: 'enforcementId';
    apiName: 'EnforcementRecord';
    description: 'An audit-ledger entry documenting a compliance check, violation, or sanction against a member organization.';
    displayName: 'Enforcement Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      member: $ObjectMetadata.Link<MemberOrganization, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'enforcementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementId'
       */
      enforcementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanctionLevel'
       */
      sanctionLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViolationType'
       */
      violationType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EnforcementRecord';
    status: 'ACTIVE';
    titleProperty: 'enforcementId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnforcementRecord = {
  type: 'object',
  apiName: 'EnforcementRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'enforcementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnforcementRecord',
  },
} satisfies EnforcementRecord & { internalDoNotUseMetadata: { rid: string } } as EnforcementRecord;
