import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSectorRuleCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeRuleCount: {
      displayName: 'ActiveRuleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sectorId: {
      displayName: 'SectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorName: {
      displayName: 'SectorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recalculates the active rule count for a regulatory sector after rule publication or retirement.
   */
  export interface Params {
    readonly activeRuleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly sectorId: ActionParam.PrimitiveType<'string'>;

    readonly sectorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the active rule count for a regulatory sector after rule publication or retirement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSectorRuleCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSectorRuleCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the active rule count for a regulatory sector after rule publication or retirement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeRuleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"string">} sectorId
 * @param {ActionParam.PrimitiveType<"string">} sectorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSectorRuleCount extends ActionDefinition<updateSectorRuleCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSectorRuleCount';
    description: 'Recalculates the active rule count for a regulatory sector after rule publication or retirement.';
    displayName: 'Update Sector Rule Count';
    modifiedEntities: {
      RegulatorySector: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSectorRuleCount.ParamsDefinition;
    rid: 'ri.action.update-sector-rule-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-sector-rule-count';

    signatures: updateSectorRuleCount.Signatures;
  };
  apiName: 'updateSectorRuleCount';
  type: 'action';
  unsanitizedApiName: 'update-sector-rule-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSectorRuleCount: updateSectorRuleCount = {
  apiName: 'updateSectorRuleCount',
  type: 'action',
  unsanitizedApiName: 'update-sector-rule-count',
  osdkMetadata: $osdkMetadata,
};
