import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndustryRule } from './IndustryRule.js';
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

export namespace RegulatorySector {
  export type PropertyKeys =
    | 'activeRuleCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'memberCount'
    | 'sectorId'
    | 'sectorName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rules: IndustryRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveRuleCount'
     */
    readonly activeRuleCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectorName'
     */
    readonly sectorName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatorySector, RegulatorySector.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySector.Props = keyof RegulatorySector.Props,
  > = $Osdk.Instance<RegulatorySector, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySector.Props = keyof RegulatorySector.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatorySector extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatorySector';
  primaryKeyApiName: 'sectorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatorySector.ObjectSet;
    props: RegulatorySector.Props;
    linksType: RegulatorySector.Links;
    strictProps: RegulatorySector.StrictProps;
    requiredProps: 'sectorId';
    apiName: 'RegulatorySector';
    description: "A defined industry sector within SOFOFA's scope that groups related rules and member organizations.";
    displayName: 'Regulatory Sector';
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
      rules: $ObjectMetadata.Link<IndustryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveRuleCount'
       */
      activeRuleCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorName'
       */
      sectorName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RegulatorySector';
    status: 'ACTIVE';
    titleProperty: 'sectorId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatorySector = {
  type: 'object',
  apiName: 'RegulatorySector',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatorySector',
  },
} satisfies RegulatorySector & { internalDoNotUseMetadata: { rid: string } } as RegulatorySector;
